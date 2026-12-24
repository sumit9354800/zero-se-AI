'use client';
import { useCallback, useState } from 'react';
import T from '../T';
import H from './H';
import Practice, { Lines, LoadFail, useTools } from './Practice';
import { TRICKS } from '@/lib/maths/tricks';
import { markDay } from '@/lib/store';

export default function Tricks() {
  const [id, set] = useState(TRICKS[0].id), k = TRICKS.find(t => t.id === id);
  return (
    <div className="tricks">
      <div className="tlist" role="group" aria-label="Shortcuts">{TRICKS.map(t => <button key={t.id} aria-pressed={t.id === id} onClick={() => set(t.id)}><b><T t={t.t} /></b><small>{t.ex}</small></button>)}</div>
      <Trick key={id} k={k} />
    </div>
  );
}

function Trick({ k }) {
  const nums = k.ex.match(/\d+/g).map(Number), [v, setV] = useState(() => k.in.map((_, i) => String(nums[k.id === 'sub1000' ? 1 : i]))), [drill, setDrill] = useState(false), [tools, retry] = useTools();
  const make = useCallback(() => { const a = k.make(); return { q: ['Is tareeke se karo:', 'Use the trick:'], tex: k.tex(...a), a: k.ans(...a), steps: k.steps(...a) }; }, [k]);
  if (retry) return <LoadFail retry={retry} />;
  if (!tools) return <div className="mwait tall" />;
  const a = v.map(Number), out = a.findIndex((x, i) => !/^\d+$/.test(v[i]) || x < k.in[i][0] || x > k.in[i][1]), odd = out < 0 && k.ok && !k.ok(...a);
  return (
    <div className="card trick">
      <h2><T t={k.t} /></h2>
      <div className="tin">{k.in.map((r, i) => <label key={i}><span>{k.names ? <T t={k.names[i]} /> : k.in.length > 1 ? <T t={[['Pehla', 'Doosra'][i], ['First', 'Second'][i]]} /> : <T t={['Number', 'Number']} />} <small>({r[0]}-{r[1]})</small></span><input inputMode="numeric" maxLength={6} value={v[i]} onChange={e => setV(v.map((x, j) => j === i ? e.target.value.trim() : x))} /></label>)}<button onClick={() => setV(k.make().map(String))}><T t={['Koi aur', 'Another']} /></button></div>
      {out >= 0 ? <p className="verdict no"><T t={[`${k.in[out][0]} se ${k.in[out][1]} ke beech ka number daalo.`, `Type a number from ${k.in[out][0]} to ${k.in[out][1]}.`]} /></p> : odd ? <p className="verdict no"><T t={k.bad} /></p>
        : <><div className="qt"><H t={tools.tex(k.tex(...a), true)} /></div><Lines rows={k.steps(...a).map(tools.row)} /></>}
      <div className="why"><b><T t={['Kyun chalta hai?', 'Why does it work?']} /></b> <H t={tools.both(k.why)} /></div>
      {drill ? <Practice make={make} onGoal={markDay} /> : <button className="go" onClick={() => setDrill(true)}><T t={['Ab mujhse pucho', 'Now test me']} /></button>}
    </div>
  );
}
