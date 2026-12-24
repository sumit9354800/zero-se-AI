'use client';
// Kaun pehle, kahani ke dabbe, chhoti hoti duniya, Bayes ke log, Monty Hall aur integration ke figures.
import { useState } from 'react';
import T from '../T';
import { Pick, Say, Sl, Svg, line, n2 } from './parts';

const seq = n => Array.from({ length: n }, (_, i) => i);

/* ---------- BODMAS: sahi nishaan pehle dabao ---------- */
const DO = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b, '^': (a, b) => a ** b }, RANK = { '^': 0, '×': 1, '÷': 1, '+': 2, '−': 2 };
const cut = s => s.match(/\d+|[-+−×÷^()]/g).map(x => /\d/.test(x) ? +x : x);
function first(t) {
  let a = -1, b = t.length;
  for (let i = 0; i < t.length; i++) { if (t[i] === '(') a = i; if (t[i] === ')') { b = i; break; } }
  if (b === t.length) a = -1;
  let best = -1;
  for (let i = a + 1; i < b; i++) if (RANK[t[i]] !== undefined && (best < 0 || RANK[t[i]] < RANK[t[best]])) best = i;
  return [best, a, b];
}
export function Order({ list = ['2+3×4', '(2+3)×4', '12÷3×2', '20−2×(3+1)^2÷8'] }) {
  const [k, setK] = useState(0), [t, set] = useState(cut(list[0])), [msg, setMsg] = useState(null), [go, a, b] = first(t);
  const load = i => { setK(i); set(cut(list[i])); setMsg(null); };
  const tap = i => {
    if (i !== go) { setMsg(a >= 0 && (i < a || i > b) ? ['Ruko: pehle bracket ke andar.', 'Wait: inside the brackets first.'] : RANK[t[i]] > RANK[t[go]] ? [`Ruko: pehle ${t[go] === '^' ? 'power' : '× ya ÷'}.`, `Wait: ${t[go] === '^' ? 'the power' : '× or ÷'} first.`] : ['Dono barabar hain, to left wala pehle.', 'These two are equals, so the left one first.']); return; }
    const r = DO[t[i]](t[i - 1], t[i + 1]); let n = [...t.slice(0, i - 1), r, ...t.slice(i + 2)];
    const p = i - 1; if (n[p - 1] === '(' && n[p + 1] === ')') n = [...n.slice(0, p - 1), r, ...n.slice(p + 2)];
    set(n); setMsg([`${t[i - 1]} ${t[i] === '^' ? 'ki power' : t[i]} ${t[i + 1]} = ${r}. ${n.length === 1 ? 'Ho gaya!' : 'Ab agla?'}`, `${t[i - 1]} ${t[i] === '^' ? 'to the power' : t[i]} ${t[i + 1]} = ${r}. ${n.length === 1 ? 'Done!' : 'What next?'}`]);
  };
  return (<>
    <div className="order">{t.map((x, i) => RANK[x] !== undefined ? <button key={i} onClick={() => tap(i)}>{x === '^' ? 'x²' : x}</button> : <b key={i} className={typeof x === 'string' ? 'br' : undefined}>{x}</b>)}</div>
    <div className="mpick">{list.map((s, i) => <button key={s} aria-pressed={i === k} onClick={() => load(i)}>{s.replace('^2', '²')}</button>)}</div>
    <Say>{msg ? <T t={msg} /> : <T t={['Jo nishaan pehle karna chahiye, use dabao.', 'Press the sign that should go first.']} />}</Say></>);
}

/* ---------- Kahani: barabar dabbe ---------- */
export function Boxes({ k = 4, total = 48 }) {
  const [x, set] = useState(5), sum = k * x;
  return (<>
    <Svg h={130} label={`${k} boxes`}>{w => { const u = (w - 16) / (total * 1.3), W = x * u; return (<>
      {seq(k).map(i => <g key={i}><rect x={8 + i * W} y={26} width={W} height={56} fill={i ? 'var(--pink)' : 'var(--tom)'} stroke="var(--ink)" strokeWidth="2" /><text x={8 + (i + .5) * W} y={60} textAnchor="middle" className="mb on">{W > 16 ? 'x' : ''}</text></g>)}
      <path d={`M${8 + total * u} 12V96`} stroke="var(--pen)" strokeWidth="4" /><text x={8 + total * u} y={118} textAnchor="middle" className="mb">{total}</text></>); }}</Svg>
    <Sl t={['x (beta)', 'x (son)']} v={x} set={set} min={1} max={15} />
    <Say>x + {k - 1}x = {k}x = <b>{sum}</b>. {sum === total ? <b><T t={['Mil gaya! Beta x, papa 3x.', 'Got it! Son x, father 3x.']} /></b> : <T t={sum < total ? ['Abhi kam hai, x badhao.', 'Too small, raise x.'] : ['Zyada ho gaya, x ghatao.', 'Too big, lower x.']} />}</Say></>);
}

/* ---------- Conditional: duniya chhoti karo ---------- */
export function Given() {
  const [k, set] = useState('all'), ok = { all: () => true, even: n => n % 2 === 0, big: n => n > 3, odd: n => n % 2 === 1 }[k], n = [1, 2, 3, 4, 5, 6].filter(ok), hit = n.includes(6);
  return (<>
    <div className="faces">{[1, 2, 3, 4, 5, 6].map(i => <span key={i} className={!ok(i) ? 'off' : i === 6 ? 'six' : undefined}>{i}</span>)}</div>
    <Pick v={k} set={set} items={[['all', ['Kuch nahi pata', 'Know nothing']], ['even', ['Even aaya', 'It is even']], ['big', ['3 se bada', 'More than 3']], ['odd', ['Odd aaya', 'It is odd']]]} />
    <Say><T t={[`Duniya mein ${n.length} bache. 6 ka chance:`, `${n.length} left in the world. Chance of a 6:`]} /> <b>{hit ? `1/${n.length}` : '0'}</b></Say></>);
}

/* ---------- Bayes: 1000 log ---------- */
export function People() {
  const [sick, ss] = useState(10), [hit, sh] = useState(90), [fa, sf] = useState(9), tp = Math.round(sick * hit / 100), fp = Math.round((1000 - sick) * fa / 100), pct = tp + fp ? tp / (tp + fp) * 100 : 0;
  return (<>
    <Svg h={230} label="1000 people">{w => { const c = w > 420 ? 44 : 36, r = Math.ceil(1000 / c), g = Math.min((w - 4) / c, 226 / r), x0 = (w - c * g) / 2, box = (a, b) => seq(b - a).map(i => a + i).map(i => `M${(x0 + i % c * g + .8).toFixed(1)} ${(2 + Math.floor(i / c) * g + .8).toFixed(1)}h${(g - 1.6).toFixed(1)}v${(g - 1.6).toFixed(1)}h${(1.6 - g).toFixed(1)}z`).join(''); return (<><path d={box(0, tp)} fill="var(--pen)" /><path d={box(tp, sick)} fill="var(--cob)" /><path d={box(sick, sick + fp)} fill="var(--tom)" /><path d={box(sick + fp, 1000)} fill="var(--line)" /></>); }}</Svg>
    <Sl t={['Bimaar (1000 mein)', 'Ill (in 1000)']} v={sick} set={ss} min={1} max={200} /><Sl t={['Test pakde', 'Test catches']} v={hit} set={sh} min={50} max={100} show={v => v + '%'} /><Sl t={['Galat alarm', 'False alarm']} v={fa} set={sf} min={0} max={20} show={v => v + '%'} />
    <Say><b className="c-pen">{tp}</b> <T t={['sach mein bimaar +', 'truly ill +']} /> <b>{fp}</b> <T t={['galat alarm (peele). Positive walon mein bimaar:', 'false alarms (yellow). Ill among the positives:']} /> <b>{pct.toFixed(0)}%</b></Say></>);
}

/* ---------- Monty Hall ---------- */
const pick3 = () => Math.floor(Math.random() * 3), open = (car, mine) => { const o = [0, 1, 2].filter(i => i !== car && i !== mine); return o[Math.floor(Math.random() * o.length)]; };
export function Monty() {
  const [g, set] = useState(null), [n, setN] = useState({ stay: [0, 0], swap: [0, 0] }), bump = (k, win, by = 1) => setN(s => ({ ...s, [k]: [s[k][0] + win, s[k][1] + by] }));
  const choose = i => {
    if (!g || g.end !== undefined) { const car = pick3(); set({ car, mine: i, open: open(car, i) }); return; }
    if (i === g.open) return;
    bump(i === g.mine ? 'stay' : 'swap', i === g.car ? 1 : 0); set({ ...g, end: i });
  };
  const many = () => { let a = 0, b = 0; for (let i = 0; i < 1000; i++) if (pick3() === pick3()) a++; else b++; bump('stay', a, 1000); bump('swap', b, 1000); };
  const over = g && g.end !== undefined, rate = ([w, t]) => t ? Math.round(w / t * 100) + '%' : '-';
  return (<>
    <div className="doors">{[0, 1, 2].map(i => { const shown = g && (i === g.open || over); return <button key={i} disabled={Boolean(g && !over && i === g.open)} className={g && !over && i === g.mine ? 'mine' : over && i === g.end ? 'mine' : undefined} onClick={() => choose(i)}><b>{shown ? i === g.car ? '🚗' : '🐐' : i + 1}</b></button>; })}</div>
    <Say>{!g ? <T t={['Ek darwaza chuno.', 'Pick a door.']} /> : !over ? <T t={[`Tumne ${g.mine + 1} chuna. Host ne ${g.open + 1} khola: bakri! Ab wahi dabao ya badlo.`, `You picked ${g.mine + 1}. The host opened ${g.open + 1}: a goat! Press the same door again, or switch.`]} /> : <T t={g.end === g.car ? ['Gaadi! Phir khelne ke liye darwaza dabao.', 'The car! Press a door to play again.'] : ['Bakri. Phir khelne ke liye darwaza dabao.', 'A goat. Press a door to play again.']} />}</Say>
    <p className="tally"><span><T t={['Ruke rahe', 'Stayed']} />: <b>{rate(n.stay)}</b> ({n.stay[1]})</span><span><T t={['Badla', 'Switched']} />: <b>{rate(n.swap)}</b> ({n.swap[1]})</span></p>
    <div className="mpick"><button onClick={many}><T t={['1000 baar khelo', 'Play 1000 times']} /></button></div></>);
}

/* ---------- Integration: substitution aur parts ---------- */
export function Subst() {
  const [t, set] = useState(1), U = t * t + 1, A = (U * U - 1) / 2, f = x => 2 * x * (x * x + 1);
  return (<>
    <Svg h={284} label="same area twice">{w => { const u = Math.min(56, (w - 30) / 4.05), y = 236, a = 14, b = a + u * 1.6, X = v => a + v * u, V = v => b + v * u, Y = v => y - v * u, P = seq(31).map(i => i / 30); return (<>
      <path d={`M${X(0)} ${y}` + line(P.map(p => [X(p * t), Y(f(p * t))])).replace('M', 'L') + `L${X(t)} ${y}Z`} fill="var(--tom)" /><path d={line(P.map(p => [X(p * 1.02), Y(f(p * 1.02))]))} fill="none" stroke="var(--cob)" strokeWidth="4" />
      <path d={`M${V(1)} ${y}V${Y(1)}L${V(U)} ${Y(U)}V${y}Z`} fill="var(--tom)" /><path d={`M${V(0)} ${y}L${V(2.3)} ${Y(2.3)}`} stroke="var(--cob)" strokeWidth="4" />
      <path d={`M${a} 8V${y}H${X(1.2)}M${b} 8V${y}H${V(2.4)}`} fill="none" stroke="var(--ink)" strokeWidth="2.5" />
      {[[X(0), 0], [X(1), 1], [V(0), 0], [V(1), 1], [V(2), 2]].map(([x, l], i) => <text key={i} x={x} y={255} textAnchor="middle" className="tick">{l}</text>)}<text x={a - 6} y={278} className="mb">y = 2x(x²+1)</text><text x={V(1.1)} y={278} className="mb">y = u</text></>); }}</Svg>
    <Sl t={['x kahan tak', 'x up to']} v={t} set={set} min={0} max={1} step={.05} />
    <Say><T t={[`Left: x 0 se ${t}. Right: u 1 se ${n2(U)}. Dono peele area barabar:`, `Left: x from 0 to ${t}. Right: u from 1 to ${n2(U)}. Both yellow areas are equal:`]} /> <b>{A.toFixed(3)}</b></Say></>);
}
export function Parts() {
  const [t, set] = useState(1.4);
  return (<>
    <Svg h={236} label="integration by parts as areas">{w => { const s = Math.min(100, (w - 50) / 2.7), x0 = 34, y = 210, X = v => x0 + v * s, Y = v => y - v * s * 1.15, P = seq(31).map(i => i / 30 * t), C = P.map(p => [X(p * p), Y(p)]); return (<>
      <path d={line(C) + `L${X(t * t)} ${y}L${X(0)} ${y}Z`} fill="var(--tom)" stroke="var(--ink)" strokeWidth="1.5" /><path d={line(C) + `L${X(0)} ${Y(t)}Z`} fill="var(--pink)" stroke="var(--ink)" strokeWidth="1.5" />
      <path d={line(C)} fill="none" stroke="var(--cob)" strokeWidth="4" /><path d={`M${x0} 8V${y}H${w - 6}`} fill="none" stroke="var(--ink)" strokeWidth="2.5" /><text x={10} y={26} className="mb">u</text><text x={w - 16} y={y + 20} className="mb">v</text>
      {t > .9 && <><text x={X(t * t * .68)} y={Y(t * .3)} textAnchor="middle" className="mb on">∫u dv</text><text x={X(t * t * .2)} y={Y(t * .8)} textAnchor="middle" className="mb on">∫v du</text></>}</>); }}</Svg>
    <Sl t={['Kona', 'Corner']} v={t} set={set} min={.4} max={1.6} step={.1} />
    <Say><T t={['Poora rectangle', 'The whole rectangle']} /> uv = {n2(t ** 3)} = <b>{n2(2 * t ** 3 / 3)}</b> + <b>{n2(t ** 3 / 3)}</b>. <T t={['Isliye ∫u dv = uv − ∫v du.', 'So ∫u dv = uv − ∫v du.']} /></Say></>);
}
