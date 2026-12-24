'use client';
// Lesson ka dhaancha: ek baar mein ek kadam. Kahan tak aaye the, yaad rehta hai.
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import T from '../T';
import H from './H';
import Nok from './Nok';
import Practice, { Lines } from './Practice';
import { judge } from '@/lib/maths/kit';
import { markDone, setMaths, useLang, useStore } from '@/lib/store';

// Hal ek-ek line khulta hai, jaise saath baith kar.
export function Worked({ rows, all }) {
  const [n, set] = useState(1), k = all ? rows.length : n;
  return (<><Lines rows={rows.slice(0, k)} />{k < rows.length && <button className="more" onClick={() => set(n + 1)}><T t={['Phir kya? Agli line', 'What next? The next line']} /></button>}</>);
}

export function Ask({ a, why, options }) {
  const [v, set] = useState(''), [r, setR] = useState(null), lang = useLang(), done = r === 'ok' || r === 'show';
  const check = e => { e.preventDefault(); if (v.trim()) setR(judge({ a }, v) ?? 'num'); };
  return (<>
    {options ? <div className="mopts">{options.map((o, i) => <button key={i} disabled={done} className={done && i === a ? 'ok' : r === i ? 'bad' : undefined} onClick={() => setR(i === a ? 'ok' : i)}><H t={o} /></button>)}</div>
      : <form className="ans one" onSubmit={check}><div className="arow"><input className={r === 'no' ? 'bad' : undefined} autoComplete="off" maxLength={18} disabled={done} value={v} onChange={e => { set(e.target.value); setR(null); }} aria-label={lang === 'hi' ? 'Tumhara jawab' : 'Your answer'} placeholder={lang === 'hi' ? 'Jawab' : 'Answer'} />{!done && <button className="go"><T t={['Jaancho', 'Check']} /></button>}</div></form>}
    <div aria-live="polite">{r !== null && <p className={'verdict ' + (r === 'ok' ? 'ok' : r === 'show' ? '' : 'no')}>{done ? <>{r === 'ok' && <b><T t={['Sahi! ', 'Right! ']} /></b>}<H t={why} /></> : r === 'num' ? <T t={['Sirf number likho, jaise 12, -3 ya 3/4.', 'Type only a number, like 12, -3 or 3/4.']} /> : <><T t={['Abhi nahi. Dobara socho.', 'Not yet. Think again.']} /> <button className="more" onClick={() => setR('show')}><T t={['Jawab dikhao', 'Show the answer']} /></button></>}</p>}</div></>);
}

export default function Steps({ id, doneKey, names, next, children }) {
  const N = children.length + 1, at = useStore(s => Math.min(N - 1, Math.max(0, Math.floor(Number(s.maths.at[id])) || 0))), done = useStore(s => Boolean(s.done[doneKey]));
  const [won, setWon] = useState(false), [all, setAll] = useState(false), [seen, setSeen] = useState({}), top = useRef(null), moved = useRef(false);
  const go = useCallback(i => { moved.current = true; setWon(false); setMaths(m => { const x = { ...m.at }; if (i) x[id] = i; else delete x[id]; return { at: x }; }); }, [id]);
  const make = useCallback((t, level) => t.GEN[id](level), [id]);
  // Jo kadam dekh liye, unhe yaad rakho: wapas aane par figure aur jawab waise hi milein.
  if (!seen[at]) setSeen({ ...seen, [at]: 1 });
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const el = top.current; el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    el.querySelector('.mstep:not([hidden]) h2')?.focus({ preventScroll: true });
  }, [at]);
  useEffect(() => {
    const key = e => {
      if (all || won || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input, textarea, select, .mdot, #saathi, dialog, .pascal')) return;
      if (e.key === 'ArrowRight' && at < N - 1) go(at + 1);
      if (e.key === 'ArrowLeft' && at > 0) go(at - 1);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [all, won, at, N, go]);
  const finish = () => { markDone(doneKey); setMaths(m => { const x = { ...m.at }; delete x[id]; return { at: x }; }); };
  const last = at === N - 1;
  return (
    <div className="steps" ref={top}>
      <div className="pips">
        <div role="group" aria-label="Steps">{names.map((n, i) => <button key={i} className={i < at || done ? 'past' : undefined} aria-current={!all && i === at && !won ? 'step' : undefined} aria-label={`${i + 1}/${N}`} title={n} onClick={() => { if (all) setAll(false); go(i); }} />)}</div>
        <button className="more" aria-pressed={all} onClick={() => setAll(!all)}><T t={all ? ['Ek-ek karke', 'One at a time'] : ['Sab ek saath', 'All at once']} /></button>
      </div>
      {[...children, <Final key="p" make={make} next={next} done={done} onGoal={() => { setWon(true); finish(); }} />].map((c, i) => (all || seen[i] || i === at) && <section key={i} className="mstep" hidden={!all && !(won ? i === N - 1 : i === at)}>{c}</section>)}
      {!all && !won && <div className={last ? 'movebar still' : 'movebar'}>
        <button disabled={!at} onClick={() => go(at - 1)}><T t={['Peeche', 'Back']} /></button><span>{at + 1} / {N}</span>
        {last ? <Link className="btn line" href={next ? `/maths/${next.id}` : '/maths'} prefetch={false}><T t={['Baad mein, aage chalo', 'Later, move on']} /></Link> : <button className="go" onClick={() => go(at + 1)}><T t={at === N - 2 ? ['Ab main karunga', 'Now my turn'] : ['Samajh gaya, aage', 'Got it, next']} /></button>}
      </div>}
    </div>
  );
}

function Final({ make, next, done, onGoal }) {
  const [won, set] = useState(false);
  return (<>
    <h2 tabIndex={-1}><T t={['Ab tum karo', 'Now you try']} /></h2>
    <p className="mlead"><T t={done && !won ? ['Ye lesson ho chuka hai. Haath saaf karne ke liye aur sawaal.', 'You have finished this lesson. More questions to keep in shape.'] : ['5 sahi karo aur lesson poora. Pehle aasaan, phir thode kathin. Galti se kuch nahi kat-ta.', 'Get 5 right to finish the lesson. Easy first, then harder. Mistakes cost nothing.']} /></p>
    {won && <div className="card won"><Nok mood="yes" /><div><h3><T t={['Lesson poora!', 'Lesson complete!']} /></h3><p><T t={['Ye topic ab tumhara hai.', 'This topic is yours now.']} /></p><Link className="btn" href={next ? `/maths/${next.id}` : '/course'}>{next ? <><T t={['Agla: ', 'Next: ']} /><T t={next.t} /></> : <T t={['Ab AI course par chalo', 'On to the AI course']} />}</Link></div></div>}
    <Practice make={make} onGoal={() => { set(true); onGoal(); }} /></>);
}
