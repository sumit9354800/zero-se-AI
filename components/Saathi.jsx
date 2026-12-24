'use client';
// Saathi: personal assistant. Sawaal server ko jaata hai, tools yahin browser mein chalte hain.
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import T from './T';
import { markdown } from '@/lib/markdown';
import { pathOf } from '@/lib/nav';
import { explain, runPython } from '@/lib/python';
import { TOOLS } from '@/lib/saathi-tools';
import { addTask, getState, setTask, streak, useLang } from '@/lib/store';
import { today } from '@/lib/text';
import { lastEditor, setTalk, useTalk } from '@/lib/ui';

const MAX_STEPS = 6, CODE_KEY = 'zero-se-ai:saathi-code';
const DID = Object.fromEntries(TOOLS.map(t => [t.name, t.did]));
const SUGGEST = {
  lesson: [['Ye lesson aur aasaan karke samjhao', 'Explain this lesson more simply'], ['Mujhse 3 sawaal pucho', 'Ask me 3 questions'], ['Mera code dekho', 'Look at my code']],
  maths: [['Ye baat bilkul bachche ki tarah samjhao', 'Explain this as if I were a child'], ['Ek aur example karke dikhao', 'Show me one more example'], ['Mujhse 3 aasaan sawaal pucho', 'Ask me 3 easy questions']],
  other: [['Aaj mujhe kya padhna chahiye?', 'What should I study today?'], ['7 din ka plan banao aur list mein daalo', 'Make a 7-day plan and add it to my list'], ['Transformer 5 line mein samjhao', 'Explain transformers in 5 lines']]
};
const ERRORS = {
  key: ['API key galat hai. ‹.env.local› (ya Vercel ki settings) mein key dekho.', 'The API key is wrong. Check it in ‹.env.local› or your Vercel settings.'],
  credit: ['AI account mein credit khatam hai, ya is model ke liye credit chahiye.', 'The AI account is out of credit, or this model needs credit.'],
  model: ['Ye model nahi mila. ‹SAATHI_MODEL› dekho, ya Ollama ho to ‹ollama pull› karo.', 'That model was not found. Check ‹SAATHI_MODEL›, or run ‹ollama pull› for Ollama.'],
  quota: ['Free limit abhi ke liye khatam. Ek minute ruko; phir bhi na chale to roz wali limit khatam hai, kal aana.', 'The free limit is used up for now. Wait a minute; if it still fails, the daily limit is gone, so try tomorrow.'],
  rate: ['Abhi bahut saare sawaal ho gaye. Ek minute baad pucho.', 'Too many questions right now. Ask again in a minute.'],
  offline: ['AI tak pahunch nahi paaya. Internet dekho, ya Ollama chal raha hai ya nahi.', 'Could not reach the AI. Check your internet, or that Ollama is running.'],
  refused: ['Is sawaal ka jawab Saathi nahi de sakta.', 'Saathi cannot answer that one.'],
  long: ['Baat bahut lambi ho gayi. Nayi chat shuru karo.', 'This chat has grown too long. Start a new one.'],
  locked: ['Access code galat hai.', 'The access code is wrong.'],
  failed: ['Jawab nahi aa paya. Dobara bhejo.', 'No answer came through. Please send it again.']
};
const saved = { get: () => { try { return sessionStorage.getItem(CODE_KEY) ?? ''; } catch { return ''; } }, set: v => { try { sessionStorage.setItem(CODE_KEY, v); } catch { /* koi baat nahi */ } } };
const headers = () => ({ 'Content-Type': 'application/json', ...(saved.get() ? { 'x-saathi-code': encodeURIComponent(saved.get()) } : {}) });
class ReplyError extends Error { constructor(code) { super(code); this.code = code; } }

// Ek request: text aate hi onText, ant mein { content, tools, cut }.
async function request(body, signal, onText) {
  let res;
  try { res = await fetch('/api/saathi', { method: 'POST', headers: headers(), body: JSON.stringify(body), signal }); }
  catch (e) { if (signal.aborted) throw e; throw new ReplyError('offline'); }
  if (!res.ok) throw new ReplyError((await res.json().catch(() => ({}))).code ?? 'failed');
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) throw new ReplyError('failed');                 // 'end' se pehle hi connection toot gaya
    buf += value;
    const lines = buf.split('\n');
    buf = lines.pop();
    for (const l of lines.filter(Boolean)) {
      const o = JSON.parse(l);
      if (o.type === 'text') onText(o.text);
      if (o.type === 'error') throw new ReplyError(o.code);
      if (o.type === 'end') return o;
    }
  }
}

function useVoice(lang, onWords) {
  const rec = useRef(null), [on, setOn] = useState(false), [can, setCan] = useState({ mic: false, speak: false });
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser mein hi pata chalta hai
    setCan({ mic: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition), speak: 'speechSynthesis' in window });
    return () => { rec.current?.abort(); window.speechSynthesis?.cancel(); };
  }, []);
  const toggle = () => {
    if (on) { rec.current?.stop(); return; }
    const r = rec.current = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    r.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    r.onresult = e => onWords([...e.results].slice(e.resultIndex).map(x => x[0].transcript).join(' '));
    r.onend = () => setOn(false);
    r.onerror = e => { setOn(false); if (e.error === 'not-allowed' || e.error === 'service-not-allowed') setCan(c => ({ ...c, mic: false })); };
    try { r.start(); setOn(true); } catch { setOn(false); }
  };
  const speak = text => {
    const u = new SpeechSynthesisUtterance(text.replace(/```[\s\S]*?```/g, ' ').replace(/[*`#]/g, ''));
    u.lang = /[\u0900-\u097f]/.test(text) ? 'hi-IN' : 'en-IN';
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  };
  return { on, can, toggle, speak };
}

function Setup({ onRetry }) {
  return (
    <div className="m ai setup">
      <p><b><T t={['Saathi ko chalu karna baaki hai.', 'Saathi is not switched on yet.']} /></b> <T t={['Baaki poori website iske bina bhi chalti hai. Koi ek raasta chuno:', 'The rest of the site works without it. Pick one way:']} /></p>
      <div className="li">1. <T t={['<b>Free, sabse aasaan</b>: ‹GEMINI_API_KEY› mein Google Gemini ki key daalo (‹.env.local› ya Vercel ki settings mein)', '<b>Free and easiest</b>: put a Google Gemini key in ‹GEMINI_API_KEY› (in ‹.env.local› or Vercel settings)']} /></div>
      <div className="li">2. <T t={['<b>Behtar jawab</b>: ‹.env.local› mein apni Claude API key daalo aur server dobara chalao', '<b>Better answers</b>: put your Claude API key in ‹.env.local› and restart the server']} /></div>
      <div className="li">3. <T t={['<b>Free, sirf apne computer par</b>: Ollama install karo, phir ‹ollama pull qwen3.5:4b›', '<b>Free, on your computer only</b>: install Ollama, then ‹ollama pull qwen3.5:4b›']} /></div>
      <button className="spk" onClick={onRetry}><T t={['Dobara jaancho', 'Check again']} /></button>
    </div>
  );
}

function Unlock({ onDone }) {
  const [v, setV] = useState('');
  return (
    <form className="unlock" onSubmit={e => { e.preventDefault(); saved.set(v.trim()); onDone(); }}>
      <label htmlFor="scode"><T t={['Saathi ka access code', 'Access code for Saathi']} /></label>
      <input id="scode" type="password" autoComplete="off" value={v} onChange={e => setV(e.target.value)} /><button className="go">OK</button>
    </form>
  );
}

export default function Saathi({ lessonIds, mathsIds }) {
  const open = useTalk(), path = usePathname(), router = useRouter(), lang = useLang(), k = lang === 'hi' ? 0 : 1;
  const [state, setState] = useState('wait'), [msgs, setMsgs] = useState([]), [text, setText] = useState(''), [live, setLive] = useState(false);
  const ctl = useRef(null), list = useRef(null), stick = useRef(true), input = useRef(null), pathNow = useRef(path);
  const voice = useVoice(lang, w => setText(t => (t + ' ' + w).trim()));
  const lesson = path.startsWith('/lesson/') ? path.slice(8) : path.startsWith('/maths/') && mathsIds.includes(path.slice(7)) ? 'maths-' + path.slice(7) : '';

  const probe = useCallback(() => fetch('/api/saathi', { headers: headers() }).then(r => r.json())
    .then(s => setState(!s.ready ? 'off' : s.locked ? 'locked' : 'on'), () => setState('off')), []);
  useEffect(() => { if (open && state === 'wait') probe(); }, [open, state, probe]);
  useEffect(() => { document.body.classList.toggle('talk', open); if (open && innerWidth > 900) input.current?.focus({ preventScroll: true }); }, [open, state]);
  useEffect(() => { pathNow.current = path; lastEditor.current = null; if (innerWidth <= 900) setTalk(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const key = e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]') && !e.target.closest?.('.pad')) setTalk(false); };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open]);
  useEffect(() => { const l = list.current; if (l && stick.current) l.scrollTop = l.scrollHeight; }, [msgs, open]);
  useEffect(() => () => ctl.current?.abort(), []);

  const TOOL = {
    open_page: ({ id }) => { const to = pathOf(String(id), lessonIds, mathsIds); if (!to) throw new Error('no such page'); router.push(to); return `opened ${id}`; },
    run_python: async ({ code }, signal) => {
      let out = '';
      try { await runPython(String(code), { write: s => { out += s; }, ask: () => Promise.resolve(''), signal }); }
      catch (e) { const x = explain(e); out += '\n' + (Array.isArray(x.msg) ? x.msg[1] : x.msg); }
      return out.trim().slice(0, 1500) || '(nothing printed)';
    },
    add_task: ({ text }) => { if (!String(text ?? '').trim()) throw new Error('empty task'); addTask(text); return 'added'; },
    finish_task: ({ id }) => { if (!getState().tasks.some(t => t.id === Number(id))) throw new Error('no such task'); setTask(Number(id), true); return 'done'; },
    get_progress: () => { const s = getState(); return JSON.stringify({ finished: lessonIds.filter(i => s.done[i]), total: lessonIds.length, mathsFinished: mathsIds.filter(i => s.done['m-' + i]), mathsTotal: mathsIds.length, tasks: s.tasks.map(({ id, text, done }) => ({ id, text, done: Boolean(done) })), streakDays: streak(s.days), gym: s.gym }); }
  };

  async function ask(q) {
    q = q.trim();
    if (!q || ctl.current) return;
    const me = ctl.current = new AbortController(), ed = lastEditor.current;
    // Sirf poori baatein bhejo: jis sawaal ka jawab nahi aaya, wo jodi chhod do.
    const past = msgs.flatMap((m, i) => m.who === 'me' && msgs[i + 1]?.text && !msgs[i + 1].err ? [{ role: 'user', text: m.text }, { role: 'assistant', text: msgs[i + 1].text }] : []);
    const history = [...past.slice(-14), { role: 'user', text: q }];
    const context = { lesson, page: path, lang, today: today(), code: ed ? (getState().code[ed.id] ?? ed.start).slice(0, 4000) : '' };
    const last = patch => setMsgs(m => m.map((x, i) => i === m.length - 1 ? { ...x, ...(typeof patch === 'function' ? patch(x) : patch) } : x));
    stick.current = true; setText(''); setLive(true);
    setMsgs(m => [...m, { who: 'me', text: q }, { who: 'ai', text: '', acts: [] }]);
    let full = '', frame = 0;
    const paintNow = () => { frame = 0; last({ text: full }); };
    try {
      const steps = [];
      for (let i = 0; i <= MAX_STEPS; i++) {
        let part = '';
        const end = await request({ history, steps, context }, me.signal, t => { if (!part && full) full += '\n\n'; part += t; full += t; frame ||= requestAnimationFrame(paintNow); });
        if (!end.tools.length) break;
        const results = [];
        for (const t of end.tools) {
          let r;
          try { r = { text: await (TOOL[t.name] ?? (() => { throw new Error('unknown tool'); }))(t.input ?? {}, me.signal) }; if (DID[t.name]) last(x => ({ acts: [...x.acts, DID[t.name]] })); }
          catch (e) { r = { text: `error: ${e.message}`, error: true }; }
          me.signal.throwIfAborted();
          results.push({ id: t.id, name: t.name, ...r });
        }
        steps.push({ content: end.content, text: part, tools: end.tools, results });
      }
      if (!full.trim()) full = k ? 'Done.' : 'Ho gaya.';
      cancelAnimationFrame(frame); last({ text: full });
    } catch (e) {
      cancelAnimationFrame(frame);
      if (me.signal.aborted) last({ text: full, err: full ? null : ['Rok diya.', 'Stopped.'] });
      else { if (e.code === 'locked') setState('locked'); last({ text: full, err: ERRORS[e.code] ?? ERRORS.failed }); }
    }
    ctl.current = null; setLive(false);
  }
  const submit = e => { e?.preventDefault(); if (live) ctl.current?.abort(); else ask(text); };
  const suggest = SUGGEST[!lesson ? 'other' : path.startsWith('/maths') ? 'maths' : 'lesson'];

  return (
    <aside id="saathi" hidden={!open} aria-label="Saathi">
      <div className="shead">
        <b>Saathi</b>
        {msgs.length > 0 && !live && <button className="fresh" onClick={() => setMsgs([])}><T t={['Nayi chat', 'New chat']} /></button>}
        <button className="x" aria-label={k ? 'Close' : 'Band karo'} onClick={() => setTalk(false)}><Icon name="close" /></button>
      </div>
      <div className="list" ref={list} onScroll={e => { const l = e.currentTarget; stick.current = l.scrollHeight - l.scrollTop - l.clientHeight < 60; }}>
        {state === 'off' ? <Setup onRetry={() => setState('wait')} /> : (
          <div className="m ai"><T t={state === 'wait' ? ['Jud raha hoon...', 'Connecting...'] : ['Namaste! Main tumhara Saathi hoon. Samjhana, quiz lena, code dekhna, plan banana, page kholna: sab kar sakta hoon.', 'Hello! I am Saathi, your assistant. I can explain, quiz you, look at your code, make plans and open pages.']} /></div>
        )}
        {msgs.map((m, i) => m.who === 'me' ? <div key={i} className="m me pre">{m.text}</div> : (
          <div key={i} className="m ai">
            {m.acts.length > 0 && <div className="acts">{m.acts.map((a, n) => <span key={n}><T t={a} /></span>)}</div>}
            {m.text && <div dangerouslySetInnerHTML={{ __html: markdown(m.text) }} />}
            {!m.text && !m.err && <p className="think"><T t={['Soch raha hoon...', 'Thinking...']} /></p>}
            {m.err && <p className="er"><T t={m.err} /></p>}
            {voice.can.speak && m.text && !(live && i === msgs.length - 1) && <button className="spk" onClick={() => voice.speak(m.text)}><T t={['Suno', 'Listen']} /></button>}
          </div>
        ))}
      </div>
      {state === 'locked' && <Unlock onDone={() => setState('wait')} />}
      {state === 'on' && <>
        {!msgs.length && <div className="sugg">{suggest.map(s => <button key={s[1]} onClick={() => ask(s[k])}><T t={s} /></button>)}</div>}
        <form className="ask" onSubmit={submit}>
          <textarea id="ask" ref={input} rows={1} maxLength={4000} value={text} onChange={e => setText(e.target.value)} aria-label={k ? 'Message' : 'Message likho'} placeholder={k ? 'Ask anything' : 'Kuch bhi pucho'}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); if (!live) ask(text); } }} />
          {voice.can.mic && <button type="button" className="mic" aria-label="Mic" aria-pressed={voice.on} onClick={voice.toggle}><Icon name="mic" /></button>}
          <button className="go send"><T t={live ? ['Roko', 'Stop'] : ['Bhejo', 'Send']} /></button>
        </form>
      </>}
    </aside>
  );
}
