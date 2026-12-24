'use client';
// 60 second mein jitne ho sakein. Sahi likhte hi agla sawaal.
import { useCallback, useEffect, useRef, useState } from 'react';
import T from '../T';
import Nok from './Nok';
import { AnswerBox } from './Practice';
import { R, any, readAnswer } from '@/lib/maths/kit';
import { markDay, setMaths, useStore } from '@/lib/store';

const MAKE = {
  table: () => { const a = R(2, 12), b = R(2, 10); return [`${a} × ${b}`, a * b]; },
  add: () => { const a = R(6, 60), b = R(5, 40); return [`${a} + ${b}`, a + b]; },
  sub: () => { const a = R(12, 90), b = R(4, a - 2); return [`${a} − ${b}`, a - b]; },
  div: () => { const a = R(2, 12), b = R(2, 10); return [`${a * b} ÷ ${a}`, b]; },
  minus: () => { const a = R(-9, 9), b = R(1, 9), s = R(0, 1); return [`${a < 0 ? '−' + -a : a} ${s ? '+' : '−'} ${b}`, s ? a + b : a - b]; },
  square: () => { const a = R(2, 25); return [`${a}²`, a * a]; },
  pct: () => { const p = any([10, 20, 25, 50, 5, 75]), n = R(1, 20) * 20; return [`${n} × ${p}%`, n * p / 100]; }
};
const KINDS = { table: ['Pahade', 'Tables'], add: ['Jod', 'Add'], sub: ['Ghatav', 'Subtract'], div: ['Bhaag', 'Divide'], minus: ['Minus', 'Negatives'], square: ['Square', 'Squares'], pct: ['Percent', 'Percent'], mix: ['Sab mila kar', 'Mixed'] };
const make = (k, old) => { let q; do q = MAKE[k === 'mix' ? any(Object.keys(MAKE)) : k](); while (old && q[0] === old[0]); return q; };

export default function Sprint() {
  const [kind, setKind] = useState('table'), [run, setRun] = useState(null), [left, setLeft] = useState(60), [v, setV] = useState(''), best = useStore(s => Number(s.maths.best[kind]) || 0), end = useRef(0), root = useRef(null), again = useRef(null), live = run && !run.over;
  const start = () => { end.current = Date.now() + 60_000; setLeft(60); setV(''); setRun({ q: make(kind), n: 0, miss: [], over: false, best }); requestAnimationFrame(() => root.current?.querySelector('.ans input')?.focus()); };
  const finish = useCallback(() => setRun(r => r && { ...r, over: true }), []);
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => { const s = Math.max(0, Math.ceil((end.current - Date.now()) / 1000)); setLeft(s); if (!s) finish(); }, 200);
    return () => clearInterval(t);
  }, [live, finish]);
  const over = Boolean(run?.over), score = run?.n ?? 0, shown = useRef(false);
  useEffect(() => {
    if (!over) { shown.current = false; return; }
    if (shown.current) return;
    shown.current = true;
    if (score) { markDay(); setMaths(m => ({ best: { ...m.best, [kind]: Math.max(score, Number(m.best[kind]) || 0) } })); }
    again.current?.focus({ preventScroll: true });
  }, [over, score, kind]);
  const type = t => { const a = readAnswer(t); if (a && Math.abs(a.v - run.q[1]) < 1e-9) { setRun({ ...run, q: make(kind, run.q), n: run.n + 1 }); setV(''); } else setV(t); };
  const skip = () => { setRun({ ...run, q: make(kind, run.q), miss: [...run.miss, run.q] }); setV(''); root.current?.querySelector('.ans input')?.focus(); };
  return (
    <div className="card sprint" ref={root}>
      {!live && <div className="mpick">{Object.entries(KINDS).map(([k, t]) => <button key={k} aria-pressed={k === kind} onClick={() => { setKind(k); setRun(null); }}><T t={t} /></button>)}</div>}
      {live ? <>
        <div className="clock"><i style={{ width: `${left / 60 * 100}%` }} /></div>
        <p className="sinfo"><span>{left}s</span><b>{run.n}</b></p>
        <p className="big" aria-live="polite">{run.q[0]}</p>
        <AnswerBox value={v} set={type} onSubmit={() => {}}><button type="button" onClick={skip}><T t={['Chhodo', 'Skip']} /></button></AnswerBox>
      </> : <div className="sres">
        <Nok mood={over ? score > run.best ? 'yes' : 'hi' : 'hi'} />
        <div>{over && <><p className="big">{score}</p><p><T t={score > run.best ? ['Naya record!', 'A new record!'] : [`Tumhara best: ${best}`, `Your best: ${best}`]} /></p></>}
          {!over && best > 0 && <p><T t={[`Tumhara best: ${best}`, `Your best: ${best}`]} /></p>}
          <button className="go" ref={again} onClick={start}><T t={over ? ['Phir se', 'Again'] : ['Shuru', 'Start']} /></button></div>
        {over && run.miss.length > 0 && <div className="miss"><b><T t={['Inhe dekh lo', 'Look at these']} /></b>{run.miss.map((q, i) => <span key={i}>{q[0]} = {q[1] < 0 ? '−' + -q[1] : q[1]}</span>)}</div>}
      </div>}
    </div>
  );
}

export function Tables() {
  const [n, set] = useState(7);
  return (
    <section className="ptable"><h2><T t={['Pahada dekho', 'See a table']} /></h2>
      <div className="mpick nums">{Array.from({ length: 19 }, (_, i) => i + 2).map(k => <button key={k} aria-pressed={k === n} onClick={() => set(k)}>{k}</button>)}</div>
      <div className="card tcols">{Array.from({ length: 10 }, (_, i) => <p key={i}>{n} × {i + 1} = <b>{n * (i + 1)}</b></p>)}</div>
    </section>
  );
}
