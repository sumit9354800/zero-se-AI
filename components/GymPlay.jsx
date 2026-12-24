'use client';
// Dimaag Gym ka khel: 8 sawaal, har ek par ghadi. Do sahi = level upar, do galat = level neeche.
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import T from './T';
import Tile from './Tile';
import { GAMES } from '@/content/games';
import { MAKE } from '@/lib/gym';
import { getState, gymOf, markDay, setGym } from '@/lib/store';

const N = 8, KEYS = Object.keys(GAMES);
const make = (game, n) => {
  const key = game === 'mix' ? KEYS[(n - 1) % KEYS.length] : game, level = gymOf(getState(), key).level, card = MAKE[key](level);
  return { n, key, level, card, phase: card.seq ? 'show' : 'ask', picked: undefined };
};
const Html = ({ as: Tag = 'div', html, ...rest }) => <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;   // sirf lib/gym.js ka bana HTML

function Clock({ sec, onEnd }) {
  const bar = useRef(null), end = useRef(onEnd);
  useEffect(() => { end.current = onEnd; });
  useEffect(() => {
    const t0 = Date.now();
    const t = setInterval(() => {
      const left = 1 - (Date.now() - t0) / 1000 / sec;
      if (bar.current) bar.current.style.width = Math.max(0, left * 100) + '%';
      if (left <= 0) { clearInterval(t); end.current(); }
    }, 100);
    return () => clearInterval(t);
  }, [sec]);
  return <i ref={bar} />;
}

function Sequence({ items, ms, onEnd }) {
  const [i, setI] = useState(0), end = useRef(onEnd);
  useEffect(() => { end.current = onEnd; });
  useEffect(() => {
    const t = setTimeout(() => { if (i + 1 < items.length) setI(i + 1); else end.current(); }, ms);
    return () => clearTimeout(t);
  }, [i, items, ms]);
  return <div className="gbig">{items[i]}</div>;
}

export default function GymPlay({ game }) {
  const [r, setR] = useState(() => make(game, 1)), [sum, setSum] = useState({ ok: 0, spent: 0 }), [over, setOver] = useState(false);
  const run = useRef(0), t0 = useRef(0), next = useRef(null), { card, phase } = r;
  useEffect(() => {
    if (phase === 'ask') t0.current = Date.now();
    if (phase === 'done') next.current?.focus({ preventScroll: true });
  }, [phase, r.n]);

  const answer = v => {
    if (phase !== 'ask') return;
    const right = v === card.a, g = gymOf(getState(), r.key);
    let level = g.level;
    run.current = right ? Math.max(1, run.current + 1) : Math.min(-1, run.current - 1);
    if (run.current >= 2) { level = Math.min(9, level + 1); run.current = 0; } else if (run.current <= -2) { level = Math.max(1, level - 1); run.current = 0; }
    setGym(r.key, { n: g.n + 1, level });
    setSum(s => ({ ok: s.ok + (right ? 1 : 0), spent: s.spent + (Date.now() - t0.current) / 1000 }));
    setR({ ...r, phase: 'done', picked: v });
  };
  const go = () => {
    if (r.n < N) { setR(make(game, r.n + 1)); return; }
    if (game !== 'mix') setGym(game, { best: Math.max(gymOf(getState(), game).best, Math.round(sum.ok / N * 100)) });
    markDay(); setOver(true);
  };
  const again = () => { run.current = 0; setSum({ ok: 0, spent: 0 }); setR(make(game, 1)); setOver(false); };

  if (over) {
    const avg = (sum.spent / N).toFixed(1);
    return (
      <div className="gend">
        <Tile seed={sum.ok * 7 + 3} n={3} />
        <div>
          <h2>{sum.ok} / {N}</h2>
          <p><T t={[`Average ${avg} second har sawaal par.`, `An average of ${avg} seconds per question.`]} />{' '}
            <T t={sum.ok >= 7 ? ['Zabardast. Level upar ja raha hai.', 'Excellent. Your level is rising.'] : sum.ok >= 4 ? ['Achha. Jo galat hue unki wajah ek baar phir socho.', 'Good. Think once more about the ones you missed.'] : ['Mushkil tha. Roz 5 minute, hafte bhar mein farq dikhega.', 'That was hard. 5 minutes a day and you will notice within a week.']} /></p>
          <div className="ctl"><button className="go ag" onClick={again}><T t={['Phir se', 'Again']} /></button><Link href="/gym"><T t={['Saare games', 'All games']} /></Link></div>
        </div>
      </div>
    );
  }
  const mark = v => phase === 'done' ? (v === card.a ? 'yes' : v === r.picked ? 'no' : undefined) : undefined, off = phase === 'done', right = r.picked === card.a;
  return (
    <>
      <div className="gtop"><b><T t={GAMES[r.key].t} /></b><span>Level {r.level}</span><span>{r.n} / {N}</span></div>
      <div className="bar">{phase === 'ask' ? <Clock key={r.n} sec={card.sec} onEnd={() => answer(null)} /> : <i style={phase === 'done' ? { width: 0 } : undefined} />}</div>
      {phase === 'show' ? (
        <><p className="gq"><T t={['Yaad rakho...', 'Remember...']} /></p><div className="gbody"><Sequence key={r.n} items={card.seq} ms={Math.max(900, 1700 - r.level * 80)} onEnd={() => setR({ ...r, phase: 'ask' })} /></div></>
      ) : (
        <>
          <Html as="p" className="gq" html={card.q} />
          <div className="gbody">
            {card.big && <div className="gbig">{card.big}</div>}
            {card.html && <Html html={card.html} />}
            {card.lines
              ? <div className="glines">{card.lines.map((l, i) => <Html as="button" key={i} html={l} data-v={i} disabled={off} className={mark(i)} onClick={() => answer(i)} />)}</div>
              : <div className="gopts">{card.o.map(o => <button key={o} data-v={o} disabled={off} className={mark(o)} onClick={() => answer(o)}>{o}</button>)}</div>}
          </div>
        </>
      )}
      <div className="gans" role="status">
        {off && <>
          <p><b className={right ? 'ok' : 'er'}><T t={right ? ['Sahi!', 'Right!'] : r.picked === null ? ['Time khatam.', 'Time up.'] : ['Nahi.', 'No.']} /></b> <T t={card.why} /></p>
          <button className="go" ref={next} onClick={go}><T t={r.n === N ? ['Result dekho', 'See result'] : ['Agla', 'Next']} /></button>
        </>}
      </div>
    </>
  );
}
