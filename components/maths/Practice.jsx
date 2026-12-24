'use client';
// Kabhi khatam na hone wale sawaal. Atak jao to hal ek-ek line khulta hai.
import { useCallback, useEffect, useRef, useState } from 'react';
import T from '../T';
import H from './H';
import Nok from './Nok';
import { judge, showAnswer } from '@/lib/maths/kit';
import { useLang } from '@/lib/store';

let tools = null;
const load = () => tools ??= Promise.all([import('@/lib/maths/tex'), import('@/lib/maths/gen')]).then(([t, g]) => ({ ...t, GEN: g.GEN })).catch(e => { tools = null; throw e; });
export function useTools() {
  const [t, set] = useState(null), [bad, setBad] = useState(false), [n, again] = useState(0);
  useEffect(() => { let on = true; load().then(x => on && set(x), () => on && setBad(true)); return () => { on = false; }; }, [n]);
  return [t, bad && !t ? () => { setBad(false); again(n + 1); } : null];
}
export const LoadFail = ({ retry }) => <p className="mwait"><T t={['Ye hissa load nahi hua. Internet dekho.', 'This part did not load. Check your internet.']} /> <button onClick={retry}><T t={['Dobara', 'Try again']} /></button></p>;

const KEYS = ['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', '/', '0', '.'];
export function AnswerBox({ value, set, onSubmit, disabled, wrong, children }) {
  const box = useRef(null), lang = useLang();
  const tap = k => {
    const i = box.current, a = i.selectionStart ?? value.length, b = i.selectionEnd ?? a;
    const [v, at] = k === '⌫' ? (a === b ? [value.slice(0, Math.max(0, a - 1)) + value.slice(b), Math.max(0, a - 1)] : [value.slice(0, a) + value.slice(b), a]) : [value.slice(0, a) + (k === '−' ? '-' : k) + value.slice(b), a + 1];
    set(v.slice(0, 18));
    requestAnimationFrame(() => i.setSelectionRange(at, at));
  };
  return (
    <form className="ans" onSubmit={e => { e.preventDefault(); onSubmit(); }}>
      <div className="arow"><input ref={box} className={wrong ? 'bad' : undefined} inputMode="none" autoComplete="off" maxLength={18} value={value} disabled={disabled} onChange={e => set(e.target.value)} aria-label={lang === 'hi' ? 'Tumhara jawab' : 'Your answer'} placeholder={lang === 'hi' ? 'Jawab' : 'Answer'} />{children}</div>
      <div className="keys">{KEYS.map(k => <button type="button" key={k} disabled={disabled} aria-label={k === '⌫' ? (lang === 'hi' ? 'Mitao' : 'Delete') : k === '−' ? 'Minus' : undefined} onPointerDown={e => e.preventDefault()} onClick={() => tap(k)}>{k}</button>)}</div>
    </form>
  );
}

const YES = [['Sahi!', 'Right!'], ['Ekdum sahi!', 'Spot on!'], ['Waah, aa gaya!', 'Well done!'], ['Bilkul theek!', 'Exactly!']];
// make(level) naya sawaal deta hai. goal sahi hone par onGoal ek baar chalta hai.
export default function Practice({ make, goal = 5, onGoal, after }) {
  const [t, retry] = useTools(), [q, setQ] = useState(null), [no, setNo] = useState(0), [text, setText] = useState(''), [got, setGot] = useState(0);
  const [say, setSay] = useState(null), [seen, setSeen] = useState(0), [state, setState] = useState('ask'), [picked, setPicked] = useState(-1);
  const root = useRef(null), next = useRef(null), last = useRef('');
  const fresh = useCallback((right, first) => {
    const level = right < 2 ? 1 : right < 4 ? 2 : 3;
    let n; for (let i = 0; i < 8; i++) { n = make(t, level); if (n.q[0] + n.tex !== last.current) break; }
    last.current = n.q[0] + n.tex;
    setQ({ ...n, qh: t.both(n.q), th: n.tex && t.tex(n.tex, true), oh: n.o?.map(o => t.tex(o)), sh: n.steps.map(t.row), level });
    setText(''); setSay(null); setSeen(0); setState('ask'); setPicked(-1); setNo(x => x + 1);
    if (!first) requestAnimationFrame(() => root.current?.querySelector('.ans input, .mopts button')?.focus({ preventScroll: true }));
  }, [t, make]);
  useEffect(() => { if (t) fresh(0, true); }, [t, fresh]);
  useEffect(() => { if (state !== 'ask') next.current?.focus({ preventScroll: true }); }, [state]);

  if (retry) return <LoadFail retry={retry} />;
  if (!q) return <div className="mwait" />;
  const win = () => {
    const n = got + 1;
    setGot(n); setState('won'); setSeen(q.sh.length); setSay(['yes', YES[n % YES.length]]);
    if (n === goal) onGoal?.();
  };
  const check = () => {
    if (state !== 'ask') { fresh(got); return; }
    if (!text.trim()) { setSay(['think', ['Pehle jawab likho. Atke ho to neeche se ek kadam dekh lo.', 'Type an answer first. Stuck? Open one step below.']]); return; }
    const r = judge(q, text);
    if (r === 'ok') win();
    else if (r === 'simp') setSay(['think', ['Sahi raste par ho! Bas ise aur chhota karo.', 'On the right track! Now simplify it.']]);
    else if (r === null) setSay(['think', ['Sirf number likho, jaise 12, -3, 0.5 ya 3/4.', 'Type only a number, like 12, -3, 0.5 or 3/4.']]);
    else setSay(['no', seen ? ['Abhi nahi. Upar wali line dhyan se dekho.', 'Not yet. Look closely at the line above.'] : ['Abhi nahi. Koi baat nahi, dobara socho ya pehla kadam dekho.', 'Not yet. No problem: think again, or open the first step.']]);
  };
  const choose = i => { setPicked(i); if (i === q.a) win(); else setSay(['no', ['Ye nahi. Ek kadam dekho, phir chuno.', 'Not this one. Open a step, then choose.']]); };
  const hint = () => { const n = seen + 1; setSeen(n); if (n >= q.sh.length) { setState('shown'); setSay(['hi', ['Samajh aaya? Ab waisa hi ek aur, khud se.', 'Got it? Now one more like it, on your own.']]); } else setSay(['think', ['Ise dekho, phir aage khud karo.', 'Look at this, then carry on yourself.']]); };
  return (
    <div className="prac" ref={root} data-n={no}>
      <div className="stars" role="img" aria-label={`${Math.min(got, goal)} / ${goal}`}>{Array.from({ length: goal }, (_, i) => <i key={i} className={i < got ? 'on' : undefined} />)}<span>{got < goal ? <T t={[`${got} sahi, ${goal - got} aur`, `${got} right, ${goal - got} to go`]} /> : <T t={[`${got} sahi!`, `${got} right!`]} />}</span></div>
      <div className="card qcard" key={no}>
        <p className="qq"><H t={q.qh} /></p>
        {q.th && <div className="qt"><H t={q.th} /></div>}
        {seen > 0 && <Lines rows={q.sh.slice(0, seen)} />}
        {q.oh ? <div className="mopts">{q.oh.map((o, i) => <button key={i} disabled={state !== 'ask'} className={state !== 'ask' && i === q.a ? 'ok' : picked === i ? 'bad' : undefined} onClick={() => choose(i)}><H t={o} /></button>)}</div>
          : <AnswerBox value={text} set={v => { setText(v); if (say?.[0] === 'no') setSay(null); }} onSubmit={check} disabled={state !== 'ask'} wrong={say?.[0] === 'no'}>{state === 'ask' && <button className="go"><T t={['Jaancho', 'Check']} /></button>}</AnswerBox>}
        <div className="ctl">
          {state === 'ask' ? <button className="hintb" onClick={hint}><T t={seen ? ['Agla kadam dikhao', 'Show the next step'] : ['Atak gaya, ek kadam dikhao', "I'm stuck, show one step"]} /></button>
            : <button className="go" ref={next} onClick={() => fresh(got)}><T t={state === 'won' ? ['Agla sawaal', 'Next question'] : ['Naya sawaal', 'A new question']} /></button>}
          {got >= goal && after}
        </div>
      </div>
      <div className="says" aria-live="polite"><Nok mood={say?.[0] ?? 'think'} /><p>{say ? <T t={say[1]} /> : <T t={['Aaram se. Copy par likh kar karo.', 'Take your time. Work it out on paper.']} />}{state === 'won' && !q.o && text.trim() !== showAnswer(q) && Array.isArray(q.a) && <> <H t={t.tex(showAnswer(q))} /></>}</p></div>
    </div>
  );
}
export function Lines({ rows }) {
  return <ol className="lines">{rows.map(([x, hi, en], i) => <li key={i}><div><H t={x} /></div>{(hi || en) && <p><H t={[hi, en]} /></p>}</li>)}</ol>;
}
