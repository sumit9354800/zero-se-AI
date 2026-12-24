'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import T from '../T';
import H from './H';
import Nok from './Nok';
import { AnswerBox, LoadFail, useTools } from './Practice';
import { judge } from '@/lib/maths/kit';

const make = (t, id) => { let q; do q = t.GEN[id](2); while (q.o); return { ...q, qh: t.both(q.q), th: q.tex && t.tex(q.tex, true) }; };
export default function Placement({ miles }) {
  const [t, retry] = useTools(), [s, set] = useState(null), [v, setV] = useState(''), [bad, setBad] = useState(false), root = useRef(null), focus = () => requestAnimationFrame(() => root.current?.querySelector('.ans input')?.focus({ preventScroll: true }));
  // eslint-disable-next-line react-hooks/set-state-in-effect -- sawaal random hai, isliye browser mein hi banta hai
  useEffect(() => { if (t) set({ i: 0, miss: [], q: make(t, miles[0].id) }); }, [t, miles]);
  if (retry) return <LoadFail retry={retry} />;
  if (!s) return <div className="mwait" />;
  const step = ok => { const miss = ok ? s.miss : [...s.miss, s.i], i = s.i + 1; setV(''); setBad(false); if (miss.length > 1 || i === miles.length) set({ ...s, miss, over: true }); else { set({ i, miss, q: make(t, miles[i].id) }); focus(); } };
  const check = () => { const r = judge(s.q, v); if (r === null || r === 'simp') setBad(r === null ? 'num' : 'simp'); else step(r === 'ok'); };
  if (s.over) {
    const l = miles[s.miss[0]] ?? null;
    return (
      <div className="card won" ref={root}><Nok mood="yes" /><div>
        {l ? <><h2><T t={['Yahan se shuru karo: ', 'Start here: ']} /><T t={l.t} /></h2><p><T t={s.miss[0] ? [`Isse pehle ke ${s.miss[0]} padaav tumhe aate hain. Bahut badhiya.`, `You already know the ${s.miss[0]} milestones before this. Very good.`] : ['Bilkul shuru se, aur ye achhi baat hai: neev pakki banegi.', 'Right from the start, and that is good: the base will be solid.']} /></p></>
          : <h2><T t={['Sab sahi! Seedha ML ki maths ya AI course par jao.', 'All right! Go straight to maths for ML, or the AI course.']} /></h2>}
        <div className="ctl"><Link className="btn" href={l ? (s.miss[0] ? `/maths/${l.id}` : '/maths/ginti') : '/maths/ml-vectors'}><T t={['Chalo', 'Let us go']} /></Link><button onClick={() => { set({ i: 0, miss: [], q: make(t, miles[0].id) }); }}><T t={['Test phir se', 'Take it again']} /></button></div>
      </div></div>
    );
  }
  return (
    <div className="prac" ref={root}>
      <div className="clock" role="img" aria-label={`${s.i + 1} / ${miles.length}`}><i style={{ width: `${s.i / miles.length * 100}%` }} /></div>
      <div className="card qcard" key={s.i}>
        <p className="qq"><H t={s.q.qh} /></p>{s.q.th && <div className="qt"><H t={s.q.th} /></div>}
        <AnswerBox value={v} set={x => { setV(x); setBad(false); }} onSubmit={check} wrong={Boolean(bad)}><button className="go"><T t={['Agla', 'Next']} /></button></AnswerBox>
        {bad && <p className="verdict no"><T t={bad === 'simp' ? ['Sahi hai, bas aur chhota karo.', 'Correct, now simplify it.'] : ['Sirf number likho, jaise 12, -3 ya 3/4.', 'Type only a number, like 12, -3 or 3/4.']} /></p>}
        <div className="ctl"><button className="hintb" onClick={() => step(false)}><T t={['Nahi aata', "I don't know"]} /></button></div>
      </div>
    </div>
  );
}
