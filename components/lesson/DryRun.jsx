'use client';
// Dry run: har step par kaunsi line chali, aur dabbon (variables) mein kya hai.
import { useEffect, useState } from 'react';
import T from '../T';
import { paint } from '@/lib/paint';

export default function DryRun({ code, notes, steps }) {
  const [i, setI] = useState(0), [play, setPlay] = useState(false), last = steps.length - 1;
  const running = play && i < last;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setI(i + 1), 1300);
    return () => clearTimeout(t);
  }, [running, i]);
  const [line, vars, out, fn] = steps[i], old = i ? steps[i - 1] : [0, {}, '', ''], names = Object.entries(vars);
  return (
    <div className="dry">
      <div className="src">
        {code.split('\n').map((l, n) => <div key={n} data-n={n + 1} className={n + 1 === line ? 'on' : undefined} dangerouslySetInnerHTML={{ __html: paint(l) || ' ' }} />)}
      </div>
      <div className="shelf">
        <div className="say" aria-live="polite">{fn && <><code>{fn}()</code> </>}<T t={notes[line]} /></div>
        <div className="jars">
          {names.map(([k, v]) => (
            <div key={k} className={`jar${old[3] !== fn || old[1][k] !== v ? ' new' : ''}`}><div className="lid" /><div className="glass"><b className={v.length > 9 ? 'long' : undefined}>{v}</b><i>{k}</i></div></div>
          ))}
          {!names.length && <T t={['Abhi koi dabba nahi', 'No jars yet']} />}
        </div>
        <div className="out">Screen: {out.trim()}</div>
      </div>
      <div className="ctl">
        <button className="go nx" disabled={i === last} onClick={() => { setPlay(false); setI(i + 1); }}><T t={['Agla step', 'Next step']} /></button>
        <button className="bk" disabled={!i} onClick={() => { setPlay(false); setI(i - 1); }}><T t={['Peeche', 'Back']} /></button>
        <button className="pl" onClick={() => { if (running) setPlay(false); else { if (i === last) setI(0); setPlay(true); } }}><T t={running ? ['Roko', 'Pause'] : ['Apne aap chalao', 'Auto play']} /></button>
        <span>{i + 1} / {steps.length}</span>
      </div>
    </div>
  );
}
