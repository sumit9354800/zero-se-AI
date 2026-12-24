'use client';
// Hisaab, hisse, algebra aur geometry ke figures.
import { useState } from 'react';
import T from '../T';
import { Axes, Dot, Say, Sl, Svg, line, n2 } from './parts';

const seq = n => Array.from({ length: n }, (_, i) => i);

export function Blocks({ n: n0 = 347 }) {
  const [n, set] = useState(n0), [s, t, o] = [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
  return (<>
    <Svg h={222} label={`${n}`}>{w => { const S = 76, u = S / 10, gap = Math.min(S + 8, (w - S - 8) / Math.max(1, s - 1)), y = 124; return (<>
      {seq(s).map(i => <g key={i} transform={`translate(${4 + i * gap} 4)`}><rect width={S} height={S} fill="var(--pink)" stroke="var(--cob)" strokeWidth="2" /><path d={seq(9).map(k => `M${(k + 1) * u} 0V${S}M0 ${(k + 1) * u}H${S}`).join('')} stroke="var(--cob)" opacity=".4" /></g>)}
      {seq(t).map(i => <rect key={i} x={4 + i * 14} y={y - 8} width={u + 2} height={S} fill="var(--tom)" stroke="var(--ink)" strokeWidth="1.5" />)}
      {seq(o).map(i => <rect key={i} x={166 + (i % 5) * 15} y={y + 30 + Math.floor(i / 5) * 15} width={u + 3} height={u + 3} fill="var(--pen)" />)}
      <text x={4} y={102} className="mb">{s} × 100</text><text x={4} y={y + 90} className="mb">{t} × 10</text><text x={166} y={y + 90} className="mb">{o} × 1</text></>); }}</Svg>
    <Sl t={['Number', 'Number']} v={n} set={set} min={0} max={999} />
    <Say><b>{n}</b> = {s * 100} + {t * 10} + {o}</Say></>);
}

export function NumberLine({ a: a0 = 3, b: b0 = 4 }) {
  const [a, sa] = useState(a0), [b, sb] = useState(b0), r = a + b;
  return (<>
    <Svg h={130} label="number line">{w => { const x = v => w / 2 + v * (w - 30) / 32, m = (x(a) + x(r)) / 2, hgt = Math.min(58, 14 + Math.abs(b) * 5); return (<>
      <path d={`M6 90H${w - 6}`} stroke="var(--ink)" strokeWidth="2.5" />{seq(33).map(i => i - 16).map(v => <g key={v}><path d={`M${x(v)} ${v % 5 ? 85 : 80}V${v % 5 ? 95 : 100}`} stroke="var(--ink)" strokeWidth={v ? 1.5 : 3} />{v % 5 === 0 && <text x={x(v)} y={119} textAnchor="middle" className="tick">{v}</text>}</g>)}
      {b !== 0 && <path d={`M${x(a)} 84Q${m} ${84 - hgt * 1.7} ${x(r)} 80`} fill="none" stroke={b > 0 ? 'var(--cob)' : 'var(--pen)'} strokeWidth="4" strokeLinecap="round" />}
      <circle cx={x(a)} cy={90} r="8" fill="var(--tom)" stroke="var(--ink)" strokeWidth="2" /><circle cx={x(r)} cy={90} r="9" fill={b >= 0 ? 'var(--cob)' : 'var(--pen)'} /><text x={m} y={Math.max(16, 78 - hgt)} textAnchor="middle" className="mb">{b >= 0 ? '+' : '−'}{Math.abs(b)}</text></>); }}</Svg>
    <Sl t={['Kahan se', 'Start']} v={a} set={sa} min={-8} max={8} /><Sl t={['Kitne kadam', 'Steps']} v={b} set={sb} min={-8} max={8} />
    <Say><b>{a} {b < 0 ? '−' : '+'} {Math.abs(b)} = {r}</b>. {b < 0 ? <T t={['Left gaye.', 'We went left.']} /> : <T t={['Right gaye.', 'We went right.']} />}</Say></>);
}

export function Area({ a: a0 = 4, b: b0 = 6 }) {
  const [a, sa] = useState(a0), [b, sb] = useState(b0), split = a > 10 || b > 10, A = split ? [Math.min(10, a), Math.max(0, a - 10)] : [a, 0], B = split ? [Math.min(10, b), Math.max(0, b - 10)] : [b, 0], C = ['var(--pink)', 'var(--tom)', 'var(--tom)', 'var(--pen)'];
  return (<>
    <Svg h={250} label={`${a} by ${b}`}>{w => { const u = Math.min(34, (w - 44) / Math.max(b, 9), 212 / Math.max(a, 6)), g = 6, x0 = (w - b * u - g) / 2 + 8; return seq(4).map(k => { const i = k >> 1, j = k & 1, ha = A[i], wb = B[j]; if (!ha || !wb) return null; const x = x0 + (j ? B[0] * u + g : 0), y = 22 + (i ? A[0] * u + g : 0); return (<g key={k}><rect x={x} y={y} width={wb * u} height={ha * u} fill={C[k]} fillOpacity={k === 3 ? .85 : 1} stroke="var(--ink)" strokeWidth="1.5" /><path d={seq(wb - 1).map(q => `M${x + (q + 1) * u} ${y}v${ha * u}`).join('') + seq(ha - 1).map(q => `M${x} ${y + (q + 1) * u}h${wb * u}`).join('')} stroke="var(--ink)" opacity=".22" />{ha * u > 16 && wb * u > 28 && <text x={x + wb * u / 2} y={y + ha * u / 2 + 6} textAnchor="middle" className={'mb ' + (k === 3 ? 'onp' : 'on')}>{ha * wb}</text>}{i === 0 && <text x={x + wb * u / 2} y={16} textAnchor="middle" className="mb">{wb}</text>}{j === 0 && <text x={x0 - 8} y={y + ha * u / 2 + 6} textAnchor="end" className="mb">{ha}</text>}</g>); }); }}</Svg>
    <Sl t={['Lines', 'Rows']} v={a} set={sa} min={1} max={18} /><Sl t={['Har line mein', 'In each row']} v={b} set={sb} min={1} max={18} />
    <Say><b>{a} × {b} = {a * b}</b>{split && <> = {[0, 1, 2, 3].map(k => A[k >> 1] * B[k & 1]).filter(Boolean).join(' + ')}</>}{a === b && <>. <T t={['Ye square hai.', 'It is a square.']} /></>}</Say></>);
}

export function Sieve() {
  const [cut, set] = useState([]), ps = [2, 3, 5, 7], dead = n => n === 1 || cut.some(p => n !== p && n % p === 0), left = seq(100).map(i => i + 1).filter(n => !dead(n));
  return (<>
    <div className="sieve">{seq(100).map(i => i + 1).map(n => <span key={n} className={dead(n) ? 'x' : cut.length === 4 ? 'p' : undefined}>{n}</span>)}</div>
    <div className="mpick">{ps.map(p => <button key={p} aria-pressed={cut.includes(p)} onClick={() => set(cut.includes(p) ? cut.filter(x => x !== p) : [...cut, p])}><T t={[`${p} ke guna kaato`, `Cross out ${p}s`]} /></button>)}</div>
    <Say>{cut.length === 4 ? <T t={[`Bache ${left.length}: ye sab prime hain!`, `${left.length} left: all of these are prime!`]} /> : <T t={[`Abhi ${left.length} bache.`, `${left.length} still standing.`]} />}</Say></>);
}

export function Euclid({ a: a0 = 18, b: b0 = 12 }) {
  const [a, sa] = useState(a0), [b, sb] = useState(b0), sq = []; let x = 0, y = 0, p = a, q = b;
  while (p && q) { if (p >= q) { sq.push([x, y, q]); x += q; p -= q; } else { sq.push([x, y, p]); y += p; q -= p; } }
  const g = sq.at(-1)[2], C = ['var(--pink)', 'var(--tom)', 'var(--pen)', 'var(--cob)'], sizes = [...new Set(sq.map(s => s[2]))];
  return (<>
    <Svg h={230} label={`HCF ${g}`}>{w => { const u = Math.min((w - 10) / a, 222 / b); return sq.map(([X, Y, s], i) => <g key={i}><rect x={(w - a * u) / 2 + X * u} y={4 + Y * u} width={s * u} height={s * u} fill={C[sizes.indexOf(s) % 4]} stroke="var(--ink)" strokeWidth="2" />{s * u > 22 && <text x={(w - a * u) / 2 + (X + s / 2) * u} y={10 + (Y + s / 2) * u} textAnchor="middle" className={'mb ' + (sizes.indexOf(s) % 4 > 1 ? 'onp' : 'on')}>{s}</text>}</g>); }}</Svg>
    <Sl t={['Lambai', 'Length']} v={a} set={sa} min={2} max={36} /><Sl t={['Chaudai', 'Width']} v={b} set={sb} min={2} max={36} />
    <Say><T t={[`Aakhri square ${g} ka: HCF(${a}, ${b}) = <b>${g}</b>`, `The last square is ${g}: HCF(${a}, ${b}) = <b>${g}</b>`]} /></Say></>);
}

export function Frac({ n: n0 = 3, d: d0 = 4, n2: m0, d2: e0 }) {
  const [n, sn] = useState(n0), [d, sd] = useState(d0), [m, sm] = useState(m0 ?? 1), [e, se] = useState(e0 ?? 2), pair = m0 !== undefined, bars = pair ? [[n, d, 'var(--tom)'], [m, e, 'var(--pink)']] : [[n, d, 'var(--tom)']], x = n / d, y = m / e;
  return (<>
    <Svg h={pair ? 150 : 84} label={`${n}/${d}`}>{w => bars.map(([k, q, c], i) => <g key={i}>{seq(q).map(j => <rect key={j} x={4 + j * (w - 8) / q} y={8 + i * 70} width={(w - 8) / q} height={52} fill={j < k ? c : 'var(--bg)'} stroke="var(--ink)" strokeWidth="2" />)}</g>)}</Svg>
    <Sl t={['Upar', 'Top']} v={n} set={v => sn(Math.min(v, d))} min={0} max={12} /><Sl t={['Neeche', 'Bottom']} v={d} set={v => { sd(v); sn(Math.min(n, v)); }} min={1} max={12} />
    {pair && <><Sl t={['Upar (2)', 'Top (2)']} v={m} set={v => sm(Math.min(v, e))} min={0} max={12} /><Sl t={['Neeche (2)', 'Bottom (2)']} v={e} set={v => { se(v); sm(Math.min(m, v)); }} min={1} max={12} /></>}
    <Say><b>{n}/{d}</b> = {n2(x)}{pair && <> {Math.abs(x - y) < 1e-9 ? '=' : x > y ? '>' : '<'} <b>{m}/{e}</b> = {n2(y)}. {Math.abs(x - y) < 1e-9 ? <T t={['Barabar!', 'Equal!']} /> : null}</>}</Say></>);
}

export function FracMul({ a: a0 = 2, b = 3, c: c0 = 3, d = 4 }) {
  const [a, sa] = useState(a0), [c, sc] = useState(c0);
  return (<>
    <Svg h={200} label={`${a}/${b} of ${c}/${d}`}>{w => { const W = Math.min(300, w - 20), x0 = (w - W) / 2; return seq(b).map(i => seq(d).map(j => <rect key={i + '-' + j} x={x0 + j * W / d} y={8 + i * 180 / b} width={W / d} height={180 / b} fill={i < a && j < c ? 'var(--pen)' : i < a ? 'var(--tom)' : j < c ? 'var(--pink)' : 'var(--bg)'} stroke="var(--ink)" strokeWidth="2" />)); }}</Svg>
    <Sl t={[`${b} mein se`, `Out of ${b}`]} v={a} set={sa} min={0} max={b} /><Sl t={[`${d} mein se`, `Out of ${d}`]} v={c} set={sc} min={0} max={d} />
    <Say><b>{a}/{b} × {c}/{d} = {a * c}/{b * d}</b>. <T t={['Laal = dono mein.', 'Red = in both.']} /></Say></>);
}

export function Hundred({ p: p0 = 35 }) {
  const [p, set] = useState(p0);
  return (<>
    <div className="hund" role="img" aria-label={`${p}%`}>{seq(100).map(i => <i key={i} className={i < p ? 'on' : undefined} />)}</div>
    <Sl t={['Khaane', 'Squares']} v={p} set={set} min={0} max={100} />
    <Say><b>{p}%</b> = {p}/100 = <b>{(p / 100).toFixed(2)}</b></Say></>);
}

export function Ratio({ a: a0 = 2, b: b0 = 3, total: t0 = 10 }) {
  const [a, sa] = useState(a0), [b, sb] = useState(b0), [t, st] = useState(t0), u = t / (a + b);
  return (<>
    <Svg h={92} label={`${a}:${b}`}>{w => { const W = (w - 8) / (a + b); return seq(a + b).map(i => <g key={i}><rect x={4 + i * W} y={6} width={W} height={52} fill={i < a ? 'var(--pink)' : 'var(--tom)'} stroke="var(--ink)" strokeWidth="2" /><text x={4 + (i + .5) * W} y={38} textAnchor="middle" className="mb on">{n2(u)}</text></g>); }}</Svg>
    <Sl t={['Pehla', 'First']} v={a} set={sa} min={1} max={6} /><Sl t={['Doosra', 'Second']} v={b} set={sb} min={1} max={6} /><Sl t={['Kul', 'Total']} v={t} set={st} min={5} max={60} step={5} />
    <Say>{a}:{b} → <b>{n2(a * u)}</b> + <b>{n2(b * u)}</b> = {t}. <T t={[`Ek hissa = ${n2(u)}`, `One part = ${n2(u)}`]} /></Say></>);
}

export function Powers() {
  const [b, sb] = useState(2), [n, sn] = useState(5), top = b ** 10;
  return (<>
    <Svg h={200} label={`${b}^${n}`}>{w => { const W = (w - 10) / 11; return seq(11).map(i => { const h = Math.max(2, b ** i / top * 150); return <g key={i}><rect x={5 + i * W + 2} y={168 - h} width={W - 4} height={h} fill={i === n ? 'var(--pen)' : i < n ? 'var(--cob)' : 'var(--pink)'} /><text x={5 + (i + .5) * W} y={188} textAnchor="middle" className="tick">{i}</text></g>; }); }}</Svg>
    <Sl t={['Base', 'Base']} v={b} set={sb} min={2} max={5} /><Sl t={['Power', 'Power']} v={n} set={sn} min={0} max={10} />
    <Say><b>{b}<sup>{n}</sup> = {(b ** n).toLocaleString('en-IN')}</b>{n > 0 && n < 7 && <> = {seq(n).map(() => b).join(' × ')}</>}</Say></>);
}

export function Balance({ a: a0 = 2, b: b0 = 3, x = 4 }) {
  const [a, sa] = useState(a0), [b, sb] = useState(b0), r = a * x + b, done = a === 1 && b === 0;
  const marbles = (n, cx, base) => seq(n).map(i => <circle key={i} cx={cx + (i % 4) * 17 - 25} cy={base - 9 - Math.floor(i / 4) * 17} r="7.5" fill="var(--cob)" />);
  return (<>
    <Svg h={190} label={`${a}x + ${b} = ${r}`}>{w => { const c = w / 2, L = w * .26, R = w * .74; return (<>
      <path d={`M${c} 178V64M${c - 40} 180H${c + 40}M${L} 64H${R}`} stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" /><circle cx={c} cy={62} r="9" fill="var(--pen)" />
      {[L, R].map(X => <path key={X} d={`M${X} 64L${X - 62} 140H${X + 62}Z`} fill="none" stroke="var(--ink)" strokeWidth="2" />)}{[L, R].map(X => <path key={X} d={`M${X - 68} 140H${X + 68}`} stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />)}
      {seq(a).map(i => <g key={i}><rect x={L - 58 + i * 28} y={112} width={25} height={25} rx="3" fill="var(--tom)" stroke="var(--ink)" strokeWidth="2" /><text x={L - 45.5 + i * 28} y={130} textAnchor="middle" className="mb on">x</text></g>)}
      <g transform={`translate(${a > 1 ? 32 : 12} 0)`}>{marbles(b, L, a > 1 && b ? 137 : 137)}</g>{marbles(r, R, 137)}</>); }}</Svg>
    <div className="mpick"><button disabled={!b} onClick={() => sb(0)}><T t={[`Dono taraf se ${b0} hatao`, `Take ${b0} from both sides`]} /></button><button disabled={b > 0 || a === 1} onClick={() => sa(1)}><T t={[`Dono taraf ${a0} se baanto`, `Divide both sides by ${a0}`]} /></button><button onClick={() => { sa(a0); sb(b0); }}><T t={['Phir se', 'Start again']} /></button></div>
    <Say><b>{a > 1 ? a : ''}x{b ? ` + ${b}` : ''} = {r}</b>. {done ? <T t={['Mil gaya! Ek dabbe mein itni goli.', 'Found it! That many marbles in a box.']} /> : b ? <T t={['Pehle akeli goliyan hatao.', 'First remove the loose marbles.']} /> : <T t={['Ab dabbon mein barabar baanto.', 'Now share equally between the boxes.']} />}</Say></>);
}

export function Square({ a: a0 = 5, b: b0 = 3 }) {
  const [a, sa] = useState(a0), [b, sb] = useState(b0);
  return (<>
    <Svg h={250} label="(a+b)²">{w => { const u = 220 / (a + b), x = (w - 220) / 2 + 8, y = 24, C = [[0, 0, a, a, 'var(--pink)', 'a²'], [a, 0, b, a, 'var(--tom)', 'ab'], [0, a, a, b, 'var(--tom)', 'ab'], [a, a, b, b, 'var(--pen)', 'b²']]; return (<>{C.map(([X, Y, W, H, f, t], i) => <g key={i}><rect x={x + X * u} y={y + Y * u} width={W * u} height={H * u} fill={f} stroke="var(--ink)" strokeWidth="2" />{Math.min(W, H) * u > 20 && <text x={x + (X + W / 2) * u} y={y + (Y + H / 2) * u + 6} textAnchor="middle" className={'mb ' + (i === 3 ? 'onp' : 'on')}>{t}</text>}</g>)}<text x={x + a * u / 2} y={16} textAnchor="middle" className="mb">a = {a}</text><text x={x + (a + b / 2) * u} y={16} textAnchor="middle" className="mb">b</text></>); }}</Svg>
    <Sl t={['a', 'a']} v={a} set={sa} min={1} max={9} /><Sl t={['b', 'b']} v={b} set={sb} min={1} max={9} />
    <Say><b>({a}+{b})² = {(a + b) ** 2}</b> = {a * a} + {a * b} + {a * b} + {b * b}</Say></>);
}

/* ---------- graph: ek hi figure, kai tarah ke function ---------- */
const KIND = {
  line: { box: [-6, 6, -6, 6], s: [['m', 'm (slope)', -4, 4, .5], ['c', 'c', -5, 5, .5]], f: (x, p) => p.m * x + p.c, say: p => `y = ${n2(p.m)}x ${p.c < 0 ? '−' : '+'} ${n2(Math.abs(p.c))}` },
  quad: { box: [-3, 8, -5, 9], s: [['a', 'a', -2, 2, .5], ['b', 'b', -8, 8, 1], ['c', 'c', -8, 8, 1]], f: (x, p) => p.a * x * x + p.b * x + p.c, say: p => { const D = p.b ** 2 - 4 * p.a * p.c; return !p.a ? 'a = 0: line' : D < 0 ? `D = ${n2(D)} < 0` : D === 0 ? `x = ${n2(-p.b / 2 / p.a)}` : `x = ${[-1, 1].map(s => (-p.b + s * Math.sqrt(D)) / 2 / p.a).sort((x, y) => x - y).map(n2).join(', ')}`; }, roots: p => { const D = p.b ** 2 - 4 * p.a * p.c; return p.a && D >= 0 ? [-1, 1].map(s => (-p.b + s * Math.sqrt(D)) / 2 / p.a) : []; } },
  log: { box: [-1, 17, -3, 5], step: 2, s: [['b', 'base', 1.5, 10, .5], ['x', 'x', .5, 16, .5]], f: (x, p) => x > 0 ? Math.log(x) / Math.log(p.b) : NaN, d: { x: 8 }, mark: p => p.x, say: p => <>log<sub>{p.b}</sub>({p.x}) = {n2(Math.log(p.x) / Math.log(p.b))}</> },
  exp: { box: [-3, 4, -1, 12], s: [['b', 'base', 1.2, 4, .1], ['x', 'x', -2, 3, .5]], f: (x, p) => p.b ** x, d: { x: 2 }, mark: p => p.x, say: p => <>{p.b}<sup>{p.x}</sup> = {n2(p.b ** p.x)}</> },
  sin: { box: [-1, 13, -4, 4], s: [['A', 'A', .5, 3.5, .5], ['w', 'ω', .5, 3, .5], ['p', 'φ', -3, 3, .5]], f: (x, p) => p.A * Math.sin(p.w * x + p.p), d: { p: 0 }, say: p => `y = ${p.A === 1 ? '' : p.A + ' '}sin(${p.w === 1 ? '' : p.w}x${p.p ? ` ${p.p < 0 ? '−' : '+'} ${Math.abs(p.p)}` : ''})` },
  cubic: { box: [-3, 5, -6, 8], s: [['x', 'x', -1.6, 4.4, .1]], f: x => x ** 3 / 2 - 2 * x * x + x + 3, df: x => 1.5 * x * x - 4 * x + 1, d: { x: 0 }, mark: p => p.x, say: p => { const m = 1.5 * p.x ** 2 - 4 * p.x + 1; return `slope = ${n2(m)}`; } },
  sigmoid: { box: [-7, 7, -.3, 1.3], step: 1, s: [['k', 'k', .5, 3, .5], ['x', 'z', -6, 6, .5]], f: (x, p) => 1 / (1 + Math.exp(-p.k * x)), d: { x: 2 }, mark: p => p.x, say: p => `σ = ${(1 / (1 + Math.exp(-p.k * p.x))).toFixed(3)}` },
  nll: { box: [-.1, 1.1, -.5, 5], step: 1, s: [['x', 'p', .01, 1, .01]], f: x => x > 0 && x <= 1 ? -Math.log(x) : NaN, d: { x: .5 }, mark: p => p.x, say: p => `−ln(${p.x}) = ${(-Math.log(p.x)).toFixed(2)}` },
  grow: { box: [-1, 8, -1, 12], s: [['k', 'k', -1, 1, .1], ['y', 'y₀', 1, 5, .5]], f: (x, p) => p.y * Math.exp(p.k * x), d: { y: 2 }, say: p => <>y = {p.y}·e<sup>{p.k}t</sup></> }
};
export function Plot({ kind = 'line', ...start }) {
  const K = KIND[kind], [p, set] = useState({ ...K.d, ...start }), [x0, x1, y0, y1] = K.box, m = K.mark?.(p);
  return (<>
    <Svg h={270} label={`graph: ${kind}`}>{w => { const sx = v => (v - x0) / (x1 - x0) * w, sy = v => 270 - (v - y0) / (y1 - y0) * 270, runs = [[]]; for (let i = 0; i <= 240; i++) { const x = x0 + (x1 - x0) * i / 240, y = K.f(x, p); if (!Number.isFinite(y) || y < y0 - 40 || y > y1 + 40) { if (runs.at(-1).length) runs.push([]); } else runs.at(-1).push([sx(x), sy(y)]); } const my = m !== undefined && K.f(m, p); return (<>
      <Axes w={w} h={270} x0={x0} x1={x1} y0={y0} y1={y1} step={K.step ?? 1} />{runs.map((r, i) => r.length > 1 && <path key={i} d={line(r)} fill="none" stroke="var(--cob)" strokeWidth="4" strokeLinejoin="round" />)}
      {K.roots?.(p).map((r, i) => <circle key={i} cx={sx(r)} cy={sy(0)} r="8" fill="var(--pen)" />)}
      {K.df && <path d={line([-1.3, 1.3].map(d => [sx(m + d), sy(my + d * K.df(m))]))} stroke="var(--pen)" strokeWidth="4" strokeLinecap="round" />}
      {m !== undefined && <><path d={`M${sx(m)} ${sy(0)}V${sy(my)}H${sx(0)}`} fill="none" stroke="var(--pen)" strokeWidth="2" strokeDasharray="5 5" /><circle cx={sx(m)} cy={sy(my)} r="8" fill="var(--pen)" /></>}</>); }}</Svg>
    {K.s.map(([k, t, a, b, s]) => <Sl key={k} t={[t, t]} v={p[k]} set={v => set({ ...p, [k]: v })} min={a} max={b} step={s} />)}
    <Say><b>{K.say(p)}</b>{kind === 'cubic' && Math.abs(K.df(p.x)) < .25 && <> <T t={['Yahan samtal: choti ya tal!', 'Flat here: a top or a bottom!']} /></>}</Say></>);
}

export function Lines2() {
  const [s, ss] = useState(7), [d, sd] = useState(1), x = (s + d) / 2, y = (s - d) / 2;
  return (<>
    <Svg h={260} label="two lines">{w => { const sx = v => (v + 1) / 11 * w, sy = v => 260 - (v + 3) / 12 * 260; return (<><Axes w={w} h={260} x0={-1} x1={10} y0={-3} y1={9} /><path d={line([[-1, s + 1], [10, s - 10]].map(([a, b]) => [sx(a), sy(b)]))} stroke="var(--cob)" strokeWidth="4" /><path d={line([[-1, -1 - d], [10, 10 - d]].map(([a, b]) => [sx(a), sy(b)]))} stroke="var(--tom)" strokeWidth="4" /><circle cx={sx(x)} cy={sy(y)} r="10" fill="var(--pen)" /></>); }}</Svg>
    <Sl t={['x + y =', 'x + y =']} v={s} set={ss} min={1} max={9} /><Sl t={['x − y =', 'x − y =']} v={d} set={sd} min={-4} max={5} />
    <Say><T t={['Dono milti hain:', 'They meet at:']} /> <b>x = {n2(x)}, y = {n2(y)}</b></Say></>);
}

export function Stairs({ n: n0 = 5 }) {
  const [n, set] = useState(n0);
  return (<>
    <Svg h={230} label={`1 to ${n}`}>{w => { const u = Math.min(26, 215 / n, (w - 10) / (n + 1)), x0 = (w - (n + 1) * u) / 2; return seq(n).map(i => seq(n + 1).map(j => <rect key={i + '-' + j} x={x0 + j * u} y={6 + i * u} width={u} height={u} fill={j <= i ? 'var(--tom)' : 'var(--pink)'} stroke="var(--ink)" strokeWidth="1.5" />)); }}</Svg>
    <Sl t={['n', 'n']} v={n} set={set} min={1} max={14} />
    <Say><b>1 + 2 + ... + {n} = {n} × {n + 1} ÷ 2 = {n * (n + 1) / 2}</b>. <T t={['Peeli seedhi = aadha rectangle.', 'The yellow stairs = half the rectangle.']} /></Say></>);
}

export function Pyth({ a: a0 = 3, b: b0 = 4 }) {
  const [a, sa] = useState(a0), [b, sb] = useState(b0), c = Math.hypot(a, b);
  return (<>
    <Svg h={300} label="Pythagoras">{w => { const u = Math.min(300 / (a + b + a * 1.0 + 1), (w - 10) / (a + b * 2 + 1), 26), ox = (w - (b - a) * u) / 2 - b * u * .1, oy = 300 - b * u - 6, P = [ox, oy], A = [ox, oy - a * u], B = [ox + b * u, oy], n = [a * u, b * u], sq = p => p.map(q => q.join()).join(' '); return (<>
      <polygon points={sq([P, B, [B[0], B[1] + b * u], [P[0], P[1] + b * u]])} fill="var(--pink)" stroke="var(--ink)" strokeWidth="2" /><polygon points={sq([P, A, [A[0] - a * u, A[1]], [P[0] - a * u, P[1]]])} fill="var(--tom)" stroke="var(--ink)" strokeWidth="2" /><polygon points={sq([A, B, [B[0] + n[0], B[1] - n[1]], [A[0] + n[0], A[1] - n[1]]])} fill="var(--pen)" fillOpacity=".85" stroke="var(--ink)" strokeWidth="2" /><polygon points={sq([P, A, B])} fill="var(--bg)" stroke="var(--ink)" strokeWidth="3" />
      <text x={P[0] + b * u / 2} y={P[1] + b * u / 2 + 6} textAnchor="middle" className="mb on">{b * b}</text><text x={P[0] - a * u / 2} y={P[1] - a * u / 2 + 6} textAnchor="middle" className="mb on">{a * a}</text><text x={(A[0] + B[0] + n[0]) / 2} y={(A[1] + B[1] - n[1]) / 2 + 6} textAnchor="middle" className="mb onp">{a * a + b * b}</text></>); }}</Svg>
    <Sl t={['Side 1', 'Side 1']} v={a} set={sa} min={1} max={6} /><Sl t={['Side 2', 'Side 2']} v={b} set={sb} min={1} max={6} />
    <Say><b>{a}² + {b}² = {a * a} + {b * b} = {a * a + b * b}</b> → √ = <b>{n2(c)}</b></Say></>);
}

export function Tri() {
  const [t, st] = useState(4), [b, sb] = useState(9), [h, sh] = useState(6);
  return (<>
    <Svg h={220} label="triangle in a rectangle">{w => { const u = Math.min(30, (w - 30) / 12), x0 = (w - b * u) / 2, y0 = 206, tx = x0 + t / 10 * b * u; return (<><rect x={x0} y={y0 - h * u} width={b * u} height={h * u} fill="var(--pink)" stroke="var(--ink)" strokeWidth="2" strokeDasharray="6 5" /><path d={`M${x0} ${y0}L${tx} ${y0 - h * u}L${x0 + b * u} ${y0}Z`} fill="var(--tom)" stroke="var(--ink)" strokeWidth="3" /><path d={`M${tx} ${y0 - h * u}V${y0}`} stroke="var(--pen)" strokeWidth="2" strokeDasharray="5 4" /></>); }}</Svg>
    <Sl t={['Nok khiskao', 'Slide the tip']} v={t} set={st} min={0} max={10} step={.5} /><Sl t={['Base', 'Base']} v={b} set={sb} min={2} max={11} /><Sl t={['Height', 'Height']} v={h} set={sh} min={1} max={6} />
    <Say><b>½ × {b} × {h} = {b * h / 2}</b>. <T t={['Nok kahin bhi ho, area wahi.', 'The area stays, wherever the tip is.']} /></Say></>);
}

export function Wheel() {
  const [t, set] = useState(35), f = t / 100;
  return (<>
    <Svg h={150} label="rolling wheel">{w => { const D = Math.min(74, (w - 90) / 4), r = D / 2, x0 = 12 + r, x = x0 + f * Math.PI * D, y = 118 - r, a = f * 2 * Math.PI; return (<><path d={`M4 120H${w - 4}`} stroke="var(--ink)" strokeWidth="3" />{seq(4).map(i => <g key={i}><path d={`M${x0 + i * D} 114V126`} stroke="var(--ink)" strokeWidth="2" /><text x={x0 + i * D} y={144} textAnchor="middle" className="tick">{i}</text></g>)}<path d={`M${x0} 120H${x}`} stroke="var(--pen)" strokeWidth="6" /><circle cx={x} cy={y} r={r} fill="var(--tom)" stroke="var(--ink)" strokeWidth="3" /><path d={`M${x} ${y}L${x - Math.sin(a) * r} ${y + Math.cos(a) * r}`} stroke="var(--pen)" strokeWidth="4" /><circle cx={x} cy={y} r="4" fill="var(--ink)" /></>); }}</Svg>
    <Sl t={['Ghumao', 'Roll it']} v={t} set={set} min={0} max={100} show={v => v + '%'} />
    <Say><T t={['Chaudai 1. Chala:', 'Width 1. Travelled:']} /> <b>{(f * Math.PI).toFixed(3)}</b>{t === 100 && <> = <b>π</b>!</>}</Say></>);
}

export function Coord({ p: p0 = [1, 1], q: q0 = [4, 5] }) {
  const [p, sp] = useState(p0), [q, sq] = useState(q0), dx = q[0] - p[0], dy = q[1] - p[1], cl = (v, a, b) => Math.max(a, Math.min(b, Math.round(v)));
  return (<>
    <Svg h={270} label="two points">{w => { const sx = v => (v + 1) / 9 * w, sy = v => 270 - (v + 1) / 8 * 270, inv = (x, y) => [cl(x / w * 9 - 1, 0, 7), cl((270 - y) / 270 * 8 - 1, 0, 6)]; return (<><Axes w={w} h={270} x0={-1} x1={8} y0={-1} y1={7} /><path d={`M${sx(p[0])} ${sy(p[1])}H${sx(q[0])}V${sy(q[1])}`} fill="none" stroke="var(--tom)" strokeWidth="4" /><path d={`M${sx(p[0])} ${sy(p[1])}L${sx(q[0])} ${sy(q[1])}`} stroke="var(--cob)" strokeWidth="4" />
      {[[p, sp, 'P'], [q, sq, 'Q']].map(([v, s, t]) => <Dot key={t} x={sx(v[0])} y={sy(v[1])} label={`${t} (${v})`} to={(x, y) => s(inv(x, y))} move={(a, b) => s([cl(v[0] + a, 0, 7), cl(v[1] + b, 0, 6)])}><text x={sx(v[0]) + 16} y={sy(v[1]) - 12} className="mb">({v.join(', ')})</text></Dot>)}</>); }}</Svg>
    <Say><T t={['Doori', 'Distance']} /> = √({Math.abs(dx)}² + {Math.abs(dy)}²) = <b>{n2(Math.hypot(dx, dy))}</b>. Slope = {dx ? <>{dy}/{dx} = <b>{n2(dy / dx)}</b></> : <T t={['nahi hai (khadi line)', 'none (vertical)']} />}</Say></>);
}

export function Circle({ deg: d0 = 30 }) {
  const [d, set] = useState(d0), a = d * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
  return (<>
    <Svg h={240} label="unit circle">{w => { const r = 92, cx = Math.min(w * .32, 130) + 8, cy = 120, x = cx + c * r, y = cy - s * r, wx = cx + r + 26, W = w - wx - 8, big = d > 180 ? 1 : 0; return (<><path d={`M${cx - r - 12} ${cy}H${w}M${cx} ${cy - r - 14}V${cy + r + 14}`} stroke="var(--grid)" strokeWidth="2" /><circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--ink)" strokeWidth="3" />{d > 0 && d < 360 && <path d={`M${cx + 26} ${cy}A26 26 0 ${big} 0 ${cx + 26 * c} ${cy - 26 * s}`} fill="none" stroke="var(--ink)" strokeWidth="2" />}<path d={`M${cx} ${cy}H${x}`} stroke="var(--tom)" strokeWidth="7" /><path d={`M${x} ${cy}V${y}`} stroke="var(--pen)" strokeWidth="7" /><path d={`M${cx} ${cy}L${x} ${y}`} stroke="var(--cob)" strokeWidth="4" /><circle cx={x} cy={y} r="8" fill="var(--cob)" />
      {W > 60 && <><path d={line(seq(73).map(i => [wx + i / 72 * W, cy - Math.sin(i * 5 * Math.PI / 180) * r]))} fill="none" stroke="var(--pen)" strokeWidth="3" opacity=".5" /><path d={`M${x} ${y}H${wx + d / 360 * W}`} stroke="var(--pen)" strokeWidth="2" strokeDasharray="4 4" /><circle cx={wx + d / 360 * W} cy={y} r="7" fill="var(--pen)" /></>}</>); }}</Svg>
    <Sl t={['Angle', 'Angle']} v={d} set={set} min={0} max={360} show={v => v + '°'} />
    <Say><b className="c-pen">sin = {s.toFixed(2)}</b> <T t={['(unchai)', '(height)']} />, <b>cos = {c.toFixed(2)}</b> <T t={['(right)', '(right)']} />. {d}° = {(a).toFixed(2)} rad</Say></>);
}

