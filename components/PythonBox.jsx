'use client';
// Editor + Run + output. "extra" mein practice ke buttons aate hain.
import { useEffect, useRef, useState } from 'react';
import Editor, { useCode } from './Editor';
import T from './T';
import { explain, pythonLoaded, runPython } from '@/lib/python';
import { lastEditor } from '@/lib/ui';

const IDLE = { on: false, open: false, out: '', err: null, ask: null, note: null };

export function ErrorText({ err }) {
  return (
    <>
      <span className={err.soft ? 'soft' : 'err'}>{Array.isArray(err.msg) ? <T t={err.msg} /> : err.msg}</span>
      {err.help && <span className="why"><T t={err.help} /></span>}
    </>
  );
}

function usePython() {
  const [st, setSt] = useState(IDLE), ctl = useRef(null);
  useEffect(() => () => ctl.current?.abort(), []);              // page badla to program bhi ruke
  const run = async code => {
    if (ctl.current) return;
    const me = ctl.current = new AbortController();
    let out = '', frame = 0;
    const show = () => { frame = 0; setSt(s => ({ ...s, out, note: out ? null : s.note })); };
    setSt({ ...IDLE, on: true, open: true, note: pythonLoaded() ? ['Chal raha hai...', 'Running...'] : ['Python load ho raha hai...', 'Loading Python...'] });
    let err = null;
    try {
      await runPython(code, {
        signal: me.signal,
        write: s => { out += s; frame ||= requestAnimationFrame(show); },
        ask: q => new Promise(ok => {
          setSt(s => ({ ...s, out, note: null, ask: { q: q || '?', send: v => { out += (q || '') + v + '\n'; setSt(s => ({ ...s, out, ask: null })); ok(v); } } }));
        })
      });
    } catch (e) { err = explain(e); }
    cancelAnimationFrame(frame);
    ctl.current = null;
    setSt({ ...IDLE, open: true, out, err, note: out || err ? null : ['Chal gaya, par kuch print nahi hua.', 'It ran, but nothing was printed.'] });
  };
  return { st, run, stop: () => ctl.current?.abort(), clear: () => { ctl.current?.abort(); setSt(IDLE); } };
}

function Ask({ ask, id }) {
  const [v, setV] = useState(''), input = useRef(null);
  useEffect(() => { input.current.focus({ preventScroll: true }); }, []);
  return (
    <form onSubmit={e => { e.preventDefault(); ask.send(v); }}>
      <label htmlFor={`in-${id}`}>{ask.q}</label>
      <input id={`in-${id}`} ref={input} value={v} onChange={e => setV(e.target.value)} autoComplete="off" /><button className="go">OK</button>
    </form>
  );
}

export default function PythonBox({ id, start, extra }) {
  const [value, set] = useCode(id, start), { st, run, stop, clear } = usePython(), box = useRef(null);
  const go = () => { lastEditor.current = { id, start }; run(value); };
  useEffect(() => { if (st.on && box.current) box.current.scrollTop = box.current.scrollHeight; }, [st.on, st.out]);
  return (
    <div className="ed">
      <Editor id={id} start={start} onRun={go} />
      <div className="bar">
        {st.on ? <button className="go run" onClick={stop}><T t={['Roko', 'Stop']} /></button> : <button className="go run" onClick={go}>Run</button>}
        {extra}
        <button className="rst" onClick={() => { clear(); set(start); }}><T t={['Shuru jaisa', 'Reset']} /></button>
      </div>
      <div className="res" ref={box} role="status" hidden={!st.open}>
        {st.out}{st.note && <span className="soft"><T t={st.note} /></span>}{st.ask && <Ask key={st.out.length} ask={st.ask} id={id} />}{st.err && <ErrorText err={st.err} />}
      </div>
    </div>
  );
}
