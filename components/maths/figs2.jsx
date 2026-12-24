'use client';
// Discrete maths, matrix, statistics, calculus aur science ke figures.
import { useEffect, useState } from 'react';
import T from '../T';
import { Axes, Dot, Pick, Say, Sl, Svg, line, n2 } from './parts';

const seq = n => Array.from({ length: n }, (_, i) => i);
const C = (n, r) => { let v = 1; for (let i = 0; i < r; i++) v = v * (n - i) / (i + 1); return Math.round(v); };

export function Venn() {
  const [k, set] = useState('u'), on = { u: [1, 1, 1, 0], i: [0, 1, 0, 0], a: [1, 0, 0, 0], x: [1, 0, 1, 0], n: [0, 0, 0, 1] }[k], n = [11, 7, 8, 4], f = i => on[i] ? 'var(--tom)' : 'var(--bg)';
  return (<>
    <Svg h={220} label="Venn">{w => { const c = w / 2, r = 82, d = 48, y = 108, h = Math.sqrt(r * r - d * d), L = `M${c} ${y - h}A${r} ${r} 0 1 0 ${c} ${y + h}`, lens = `M${c} ${y - h}A${r} ${r} 0 0 1 ${c} ${y + h}A${r} ${r} 0 0 1 ${c} ${y - h}Z`; return (<><rect x={3} y={3} width={w - 6} height={214} rx="10" fill={f(3)} stroke="var(--ink)" strokeWidth="2" /><circle cx={c - d} cy={y} r={r} fill={f(0)} /><circle cx={c + d} cy={y} r={r} fill={f(2)} /><path d={lens} fill={f(1)} /><circle cx={c - d} cy={y} r={r} fill="none" stroke="var(--cob)" strokeWidth="4" /><circle cx={c + d} cy={y} r={r} fill="none" stroke="var(--pen)" strokeWidth="4" /><path d={L} fill="none" />
      {[[c - 84, 0], [c, 1], [c + 84, 2], [w - 24, 3]].map(([x, i]) => <text key={i} x={x} y={i === 3 ? 205 : y + 7} textAnchor="middle" className={'mb' + (on[i] ? ' on' : '')}>{n[i]}</text>)}<text x={c - 112} y={34} className="mb">A</text><text x={c + 102} y={34} className="mb">B</text></>); }}</Svg>
    <Pick v={k} set={set} items={[['u', 'A ∪ B'], ['i', 'A ∩ B'], ['a', 'A − B'], ['x', 'A △ B'], ['n', "(A ∪ B)'"]]} />
    <Say><b>{n.reduce((s, v, i) => s + (on[i] ? v : 0), 0)}</b> <T t={{ u: ['kisi ek mein bhi', 'in at least one'], i: ['dono mein', 'in both'], a: ['sirf A mein', 'only in A'], x: ['sirf ek mein, dono mein nahi', 'in exactly one'], n: ['kisi mein nahi', 'in neither'] }[k]} /></Say></>);
}

export function Truth() {
  const [p, sp] = useState(1), [q, sq] = useState(0), R = [['AND', p & q], ['OR', p | q], ['XOR', p ^ q], ['NAND', 1 - (p & q)], ['NOR', 1 - (p | q)], ['p → q', (1 - p) | q]];
  return (<>
    <div className="mpick big"><button aria-pressed={!!p} onClick={() => sp(1 - p)}>p = {p}</button><button aria-pressed={!!q} onClick={() => sq(1 - q)}>q = {q}</button></div>
    <div className="bulbs">{R.map(([n, v]) => <div key={n} className={v ? 'on' : undefined}><i /><b>{n}</b><span>{v}</span></div>)}</div>
    <Say><T t={['1 = sach / chalu, 0 = jhooth / band.', '1 = true / on, 0 = false / off.']} /></Say></>);
}

export function Relation() {
  const [m, set] = useState([1, 0, 1]), miss = m.filter(x => x < 0).length, onto = new Set(m.filter(x => x >= 0)).size === 3, one = !miss && new Set(m).size === 3, names = ['Riya', 'Aman', 'Zoya'], days = ['1', '2', '3'];
  return (<>
    <Svg h={190} label="arrows from A to B">{w => { const L = Math.max(70, w * .24), R = Math.min(w - 60, w * .76); return (<><ellipse cx={L} cy={95} rx={58} ry={90} fill="var(--pink)" /><ellipse cx={R} cy={95} rx={48} ry={90} fill="var(--tom)" />{m.map((t, i) => t >= 0 && <path key={i} d={`M${L + 32} ${40 + i * 54}L${R - 26} ${40 + t * 54}`} stroke="var(--cob)" strokeWidth="4" markerEnd="url(#mar)" />)}<defs><marker id="mar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="var(--cob)" /></marker></defs>{names.map((n, i) => <text key={n} x={L} y={46 + i * 54} textAnchor="middle" className="mb on">{n}</text>)}{days.map((n, i) => <text key={n} x={R} y={46 + i * 54} textAnchor="middle" className="mb on">{n}</text>)}</>); }}</Svg>
    <div className="mpick">{names.map((n, i) => <button key={n} onClick={() => set(m.map((x, j) => j === i ? (x + 2) % 4 - 1 : x))}><T t={[`${n} ka teer badlo`, `Change ${n}'s arrow`]} /></button>)}</div>
    <Say>{miss ? <T t={['Function <b>nahi</b>: kisi ka teer hi nahi.', '<b>Not</b> a function: someone has no arrow.']} /> : <><T t={['Function hai.', 'It is a function.']} /> <T t={[one ? 'One-one ✓' : 'One-one nahi (do teer ek jagah)', one ? 'One-one ✓' : 'Not one-one (two arrows meet)']} />, <T t={[onto ? 'onto ✓' : 'onto nahi (koi khaali)', onto ? 'onto ✓' : 'not onto (one is empty)']} />. {one && onto && <b><T t={['Bijection!', 'A bijection!']} /></b>}</>}</Say></>);
}

export function Bits({ n: n0 = 13 }) {
  const [n, set] = useState(n0), b = seq(8).map(i => n >> (7 - i) & 1);
  return (<>
    <div className="bits">{b.map((v, i) => <button key={i} aria-pressed={!!v} aria-label={`${2 ** (7 - i)}`} onClick={() => set(n ^ 1 << (7 - i))}><small>{2 ** (7 - i)}</small><b>{v}</b></button>)}</div>
    <Say>{b.map((v, i) => v ? 2 ** (7 - i) : 0).filter(Boolean).join(' + ') || 0} = <b>{n}</b>. Hex: <b>{n.toString(16).toUpperCase().padStart(2, '0')}</b>, octal: <b>{n.toString(8)}</b></Say></>);
}

export function Perm({ n: n0 = 4, r: r0 = 2 }) {
  const [n, sn] = useState(n0), [r0_, sr] = useState(r0), [k, sk] = useState('p'), r = Math.min(r0_, n), L = 'ABCDE'.slice(0, n), out = [];
  const go = s => { if (s.length === r) { out.push(s); return; } for (const c of L) if (!s.includes(c) && (k === 'p' || !s || c > s.at(-1))) go(s + c); };
  go('');
  return (<>
    <Pick v={k} set={sk} items={[['p', ['P: order zaroori', 'P: order matters']], ['c', ['C: order bekaar', 'C: order ignored']]]} />
    <div className="ways">{out.map(s => <span key={s}>{s}</span>)}</div>
    <Sl t={['Kul (n)', 'Total (n)']} v={n} set={sn} min={2} max={5} /><Sl t={['Chune (r)', 'Chosen (r)']} v={r} set={sr} min={1} max={3} />
    <Say><b><sup>{n}</sup>{k.toUpperCase()}<sub>{r}</sub> = {out.length}</b></Say></>);
}

export function Pascal() {
  const [p, set] = useState([4, 2]);
  return (<>
    <div className="pascal">{seq(8).map(i => <div key={i}>{seq(i + 1).map(j => <button key={j} aria-pressed={p[0] === i && p[1] === j} className={(p[0] - 1 === i && (p[1] === j || p[1] - 1 === j)) ? 'up' : undefined} onClick={() => set([i, j])}>{C(i, j)}</button>)}</div>)}</div>
    <Say><b><sup>{p[0]}</sup>C<sub>{p[1]}</sub> = {C(...p)}</b>{p[1] > 0 && p[1] < p[0] && <> = {C(p[0] - 1, p[1] - 1)} + {C(p[0] - 1, p[1])}</>}</Say></>);
}

export function Domino() {
  const [k, set] = useState(0), [gap, sg] = useState(false), N = 9, stop = gap ? 5 : N, going = k > 0 && k < stop;
  useEffect(() => { if (!going) return; const t = setTimeout(() => set(k + 1), 170); return () => clearTimeout(t); }, [k, going]);
  return (<>
    <Svg h={130} label="dominoes">{w => { const s = (w - 60) / N; return (<><path d={`M4 112H${w - 4}`} stroke="var(--ink)" strokeWidth="3" />{seq(N).map(i => gap && i === 5 ? <text key={i} x={24 + i * s + 6} y={86} textAnchor="middle" className="mb">?</text> : <rect key={i} x={24 + i * s} y={40} width={13} height={70} rx="3" fill={i < k ? 'var(--pen)' : 'var(--tom)'} stroke="var(--ink)" strokeWidth="2" style={{ transformOrigin: `${24 + i * s + 13}px 110px`, transform: `rotate(${i < k ? Math.min(62, s * 1.5) : 0}deg)`, transition: 'transform .2s' }} />)}</>); }}</Svg>
    <div className="mpick"><button onClick={() => set(1)} disabled={going}><T t={['Pehla girao', 'Push the first']} /></button><button onClick={() => set(0)}><T t={['Khade karo', 'Stand them up']} /></button><button aria-pressed={gap} onClick={() => { sg(!gap); set(0); }}><T t={['Ek hata do', 'Remove one']} /></button></div>
    <Say>{gap ? <T t={['Kadam 2 toota (agla girna pakka nahi), to aage sab khade. Induction fail.', 'Step 2 is broken (the next need not fall), so the rest stand. Induction fails.']} /> : <T t={['Pehla gira + har ek agle ko girata hai = sab gire.', 'First falls + each topples the next = all fall.']} />}</Say></>);
}

export function GraphToy() {
  const V = 5, [e, set] = useState(['0-1', '1-2', '2-3', '3-4', '4-0']), [a, sa] = useState(-1), deg = seq(V).map(i => e.filter(x => x.split('-').includes(String(i))).length), odd = deg.filter(d => d % 2).length;
  const seen = new Set(), go = i => { if (seen.has(i)) return; seen.add(i); e.forEach(x => { const [p, q] = x.split('-').map(Number); if (p === i) go(q); if (q === i) go(p); }); };
  const s0 = deg.findIndex(d => d > 0); if (s0 >= 0) go(s0);
  const joined = deg.every((d, i) => !d || seen.has(i)), all = seen.size === V;
  const tap = i => { if (a < 0) return sa(i); if (a !== i) { const k = [a, i].sort().join('-'), r = [i, a].join('-'), l = [a, i].join('-'); const has = e.find(x => x === k || x === r || x === l); set(has ? e.filter(x => x !== has) : [...e, k]); } sa(-1); };
  return (<>
    <Svg h={250} label="graph">{w => { const P = seq(V).map(i => [w / 2 + 92 * Math.sin(i * 2 * Math.PI / V), 125 - 92 * Math.cos(i * 2 * Math.PI / V)]); return (<>{e.map(x => { const [p, q] = x.split('-').map(Number); return <path key={x} d={line([P[p], P[q]])} stroke="var(--cob)" strokeWidth="4" />; })}{P.map(([x, y], i) => <g key={i} role="button" tabIndex={0} aria-label={`${'ABCDE'[i]}, degree ${deg[i]}`} className="mdot" onClick={() => tap(i)} onKeyDown={k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); tap(i); } }}><circle cx={x} cy={y} r="22" fill={a === i ? 'var(--pen)' : deg[i] % 2 ? 'var(--pink)' : 'var(--tom)'} stroke="var(--ink)" strokeWidth="2" /><text x={x} y={y + 6} textAnchor="middle" className="mb on">{deg[i]}</text></g>)}</>); }}</Svg>
    <Say><T t={[`Degree ka jod ${deg.reduce((x, y) => x + y, 0)} = 2 × ${e.length} edges.`, `Degrees add to ${deg.reduce((x, y) => x + y, 0)} = 2 × ${e.length} edges.`]} /> {!joined ? <T t={['Tukdon mein bata hai.', 'It is in separate pieces.']} /> : e.length > 0 && <T t={odd === 0 || odd === 2 ? ['Bina pencil uthaye bana sakte ho!', 'You can draw it without lifting the pencil!'] : [`${odd} odd points: bina pencil uthaye nahi banega.`, `${odd} odd dots: you must lift the pencil.`]} />} {all && e.length === V - 1 && <b><T t={['Ye tree hai.', 'This is a tree.']} /></b>}</Say></>);
}

const M = ({ m, hi }) => <div className="mat">{m.map((r, a) => r.map((v, b) => <span key={a + '-' + b} className={hi(a, b)}>{v}</span>))}</div>;
export function MatMul() {
  const A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]], [k, set] = useState(0), i = k >> 1, j = k & 1;
  return (<>
    <div className="mats"><M m={A} hi={a => a === i ? 'row' : ''} /><M m={B} hi={(a, b) => b === j ? 'col' : ''} /><b>=</b><M m={A.map((r, a) => B[0].map((_, b) => a * 2 + b <= k ? r[0] * B[0][b] + r[1] * B[1][b] : '?'))} hi={(a, b) => a === i && b === j ? 'hit' : ''} /></div>
    <div className="mpick"><button onClick={() => set((k + 1) % 4)}><T t={['Agla khaana', 'Next cell']} /></button></div>
    <Say><T t={[`Row ${i + 1} × column ${j + 1}:`, `Row ${i + 1} × column ${j + 1}:`]} /> {A[i][0]}×{B[0][j]} + {A[i][1]}×{B[1][j]} = <b>{A[i][0] * B[0][j] + A[i][1] * B[1][j]}</b></Say></>);
}

export function Transform({ m: m0 = [2, 1, 0, 1] }) {
  const [m, set] = useState(m0), [a, b, c, d] = m, det = a * d - b * c;
  return (<>
    <Svg h={280} label="stretched square">{w => { const u = 34, ox = w / 2 - 20, oy = 170, P = (x, y) => [ox + (a * x + b * y) * u, oy - (c * x + d * y) * u], g = []; for (let i = -5; i <= 5; i++) g.push(line([P(i, -5), P(i, 5)]), line([P(-5, i), P(5, i)])); return (<><path d={g.join('')} stroke="var(--cob)" opacity=".28" strokeWidth="1.5" /><path d={`M0 ${oy}H${w}M${ox} 0V280`} stroke="var(--ink)" opacity=".5" /><rect x={ox} y={oy - u} width={u} height={u} fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="4 4" /><path d={line([P(0, 0), P(1, 0), P(1, 1), P(0, 1)]) + 'Z'} fill={det < 0 ? 'var(--pen)' : 'var(--tom)'} fillOpacity=".8" stroke="var(--ink)" strokeWidth="2" /><path d={line([P(0, 0), P(1, 0)])} stroke="var(--cob)" strokeWidth="5" /><path d={line([P(0, 0), P(0, 1)])} stroke="var(--pen)" strokeWidth="5" /></>); }}</Svg>
    {['a', 'b', 'c', 'd'].map((k, i) => <Sl key={k} t={[k, k]} v={m[i]} set={v => set(m.map((x, j) => j === i ? v : x))} min={-3} max={3} step={.5} />)}
    <Say>det = {a}×{d} − {b}×{c} = <b>{n2(det)}</b>. {det === 0 ? <T t={['Sab chapta! Inverse nahi.', 'All flat! No inverse.']} /> : det < 0 ? <T t={[`Area ${n2(-det)} guna, aur minus matlab tasveer palat gayi.`, `The area became ${n2(-det)} times as large, and the minus means it flipped over.`]} /> : <T t={[`Area ${n2(det)} guna ho gaya.`, `The area became ${n2(det)} times as large.`]} />}</Say></>);
}

export function Eigen() {
  const [d, set] = useState(20), a = d * Math.PI / 180, v = [Math.cos(a), Math.sin(a)], w2 = [2 * v[0] + v[1], v[0] + 2 * v[1]], hit = Math.abs(v[0] * w2[1] - v[1] * w2[0]) < .03, L = Math.hypot(...w2);
  return (<>
    <Svg h={280} label="eigenvector finder">{w => { const c = [w / 2, 140], u = 42, P = p => [c[0] + p[0] * u, c[1] - p[1] * u]; return (<><Axes w={w} h={280} x0={-w / 84} x1={w / 84} y0={-140 / 42} y1={140 / 42} /><circle cx={c[0]} cy={c[1]} r={u} fill="none" stroke="var(--ink)" opacity=".4" strokeWidth="2" /><path d={line([c, P(w2)])} stroke="var(--pen)" strokeWidth="6" strokeLinecap="round" /><path d={line([c, P(v)])} stroke="var(--cob)" strokeWidth="8" strokeLinecap="round" /><circle cx={P(w2)[0]} cy={P(w2)[1]} r="8" fill="var(--pen)" /><circle cx={P(v)[0]} cy={P(v)[1]} r="8" fill="var(--cob)" /></>); }}</Svg>
    <Sl t={['Teer ghumao', 'Turn the arrow']} v={d} set={set} min={0} max={180} show={v => v + '°'} />
    <Say>{hit ? <b><T t={[`Mil gaya! Ek hi line par, ${n2(L)} guna lamba. λ = ${n2(L)}`, `Found one! Same line, ${n2(L)} times longer. λ = ${n2(L)}`]} /></b> : <T t={['Neela = teer, laal = matrix [2 1; 1 2] ke baad. Dono ko ek line par lao.', 'Blue = the arrow, red = after the matrix [2 1; 1 2]. Bring them onto one line.']} />}</Say></>);
}

export function Dots({ v: v0 = [2, 4, 4, 6, 9] }) {
  const [v, set] = useState(v0), mean = v.reduce((a, b) => a + b, 0) / v.length, s = [...v].sort((a, b) => a - b), med = s.length % 2 ? s[s.length >> 1] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2, sd = Math.sqrt(v.reduce((a, x) => a + (x - mean) ** 2, 0) / v.length), cl = x => Math.max(0, Math.min(20, Math.round(x)));
  return (<>
    <Svg h={170} label="points on a line">{w => { const x = k => 20 + k / 20 * (w - 40), up = i => v.slice(0, i).filter(k => k === v[i]).length; return (<><path d={`M8 110H${w - 8}`} stroke="var(--ink)" strokeWidth="4" />{seq(21).map(k => k % 5 === 0 && <text key={k} x={x(k)} y={164} textAnchor="middle" className="tick">{k}</text>)}<rect x={x(mean - sd)} y={102} width={Math.max(0, x(mean + sd) - x(mean - sd))} height={16} fill="var(--tom)" opacity=".7" /><path d={`M${x(mean)} 114l-13 24h26Z`} fill="var(--pen)" /><path d={`M${x(med)} 20V108`} stroke="var(--cob)" strokeWidth="3" strokeDasharray="6 5" />{v.map((k, i) => <Dot key={i} x={x(k)} y={94 - up(i) * 27} r={12} fill="var(--cob)" label={`${k}`} to={px => set(v.map((a, j) => j === i ? cl((px - 20) / (w - 40) * 20) : a))} move={dx => set(v.map((a, j) => j === i ? cl(a + dx) : a))} />)}</>); }}</Svg>
    <Say><b className="c-pen">mean {n2(mean)}</b> (▲), <b>median {n2(med)}</b> (┊), SD {n2(sd)}. <T t={['Points pakad kar hilao.', 'Drag the points.']} /></Say></>);
}

export function Dice() {
  const [n, set] = useState([0, 0, 0, 0, 0, 0]), t = n.reduce((a, b) => a + b, 0), roll = k => { const m = [...n]; for (let i = 0; i < k; i++) m[Math.floor(Math.random() * 6)]++; set(m); };
  return (<>
    <Svg h={190} label="dice results">{w => { const W = (w - 10) / 6; return (<><path d={`M0 ${160 - 150 / 3}H${w}`} stroke="var(--pen)" strokeWidth="2" strokeDasharray="6 5" />{n.map((v, i) => { const h = t ? Math.min(150, v / t * 300) : 0; return <g key={i}><rect x={5 + i * W + 6} y={160 - h} width={W - 12} height={h} fill={i === 5 ? 'var(--tom)' : 'var(--cob)'} /><text x={5 + (i + .5) * W} y={182} textAnchor="middle" className="mb">{i + 1}</text></g>; })}</>); }}</Svg>
    <div className="mpick"><button onClick={() => roll(1)}>1×</button><button onClick={() => roll(10)}>10×</button><button onClick={() => roll(1000)}>1000×</button><button onClick={() => set([0, 0, 0, 0, 0, 0])}><T t={['Phir se', 'Reset']} /></button></div>
    <Say>{t ? <><T t={[`${t} baar phenka. 6 aaya ${n[5]} baar =`, `${t} throws. A 6 came ${n[5]} times =`]} /> <b>{(n[5] / t * 100).toFixed(1)}%</b> <T t={['(asli 16.7%, laal line)', '(expected 16.7%, the red line)']} /></> : <T t={['Phenko!', 'Throw!']} />}</Say></>);
}

export function Binom() {
  const [n, sn] = useState(10), [p, sp] = useState(.5), P = seq(n + 1).map(r => C(n, r) * p ** r * (1 - p) ** (n - r)), M = Math.max(...P), top = P.indexOf(M);
  return (<>
    <Svg h={190} label="binomial">{w => { const W = (w - 10) / (n + 1); return P.map((v, r) => <g key={r}><rect x={5 + r * W + 1} y={164 - v / M * 150} width={Math.max(1, W - 2)} height={v / M * 150} fill={r === top ? 'var(--pen)' : 'var(--cob)'} />{(n <= 15 || r % 5 === 0) && <text x={5 + (r + .5) * W} y={184} textAnchor="middle" className="tick">{r}</text>}</g>); }}</Svg>
    <Sl t={['Koshish n', 'Tries n']} v={n} set={sn} min={1} max={30} /><Sl t={['Chance p', 'Chance p']} v={p} set={sp} min={.05} max={.95} step={.05} />
    <Say><T t={[`Sabse zyada chance ${top} ka (${(M * 100).toFixed(1)}%). np =`, `Most likely: ${top} (${(M * 100).toFixed(1)}%). np =`]} /> <b>{n2(n * p)}</b>, σ = {n2(Math.sqrt(n * p * (1 - p)))}</Say></>);
}

export function Normal() {
  const [k, sk] = useState(1), [s, ss] = useState(1), f = x => Math.exp(-x * x / 2 / s / s) / s;
  return (<>
    <Svg h={210} label="normal curve">{w => { const x = v => w / 2 + v * w / 10, y = v => 180 - v * 82, pts = (a, b) => seq(81).map(i => a + (b - a) * i / 80).map(v => [x(v), y(f(v))]), a = Math.min(5, k * s); return (<><path d={line(pts(-a, a)) + `L${x(a)} 180L${x(-a)} 180Z`} fill="var(--tom)" /><path d={line(pts(-5, 5))} fill="none" stroke="var(--cob)" strokeWidth="4" /><path d={`M0 180H${w}`} stroke="var(--ink)" strokeWidth="2" />{seq(7).map(i => i - 3).map(i => Math.abs(i * s) < 4.8 && <text key={i} x={x(i * s)} y={201} textAnchor="middle" className="tick">{i ? `${i}σ` : 'μ'}</text>)}</>); }}</Svg>
    <Sl t={['Kitne σ', 'How many σ']} v={k} set={sk} min={1} max={3} /><Sl t={['σ (chaudai)', 'σ (width)']} v={s} set={ss} min={.6} max={1.6} step={.1} />
    <Say><T t={[`${k}σ ke andar`, `Within ${k}σ`]} />: <b>{[68, 95, 99.7][k - 1]}%</b>. <T t={['σ badlo: aakaar badla, percent nahi.', 'Change σ: the shape changes, the percent does not.']} /></Say></>);
}

export function Scatter() {
  const [P, set] = useState([[1, 2], [2, 3], [4, 4], [5, 6], [7, 6], [8, 8]]), n = P.length, mx = P.reduce((s, p) => s + p[0], 0) / n, my = P.reduce((s, p) => s + p[1], 0) / n, sxy = P.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0), sxx = P.reduce((s, p) => s + (p[0] - mx) ** 2, 0), syy = P.reduce((s, p) => s + (p[1] - my) ** 2, 0), m = sxx ? sxy / sxx : 0, c = my - m * mx, r = sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0, cl = v => Math.max(0, Math.min(9, Math.round(v * 2) / 2));
  return (<>
    <Svg h={280} label="scatter">{w => { const sx = v => (v + 1) / 11 * w, sy = v => 280 - (v + 1) / 11 * 280; return (<><Axes w={w} h={280} x0={-1} x1={10} y0={-1} y1={10} />{P.map((p, i) => <path key={i} d={`M${sx(p[0])} ${sy(p[1])}V${sy(m * p[0] + c)}`} stroke="var(--pen)" strokeWidth="2.5" strokeDasharray="4 3" />)}<path d={line([[-1, c - m], [10, 10 * m + c]].map(([a, b]) => [sx(a), sy(b)]))} stroke="var(--cob)" strokeWidth="4" />{P.map((p, i) => { const put = q => set(P.map((a, j) => j === i ? q : a)); return <Dot key={i} x={sx(p[0])} y={sy(p[1])} r={10} label={`(${p})`} to={(x, y) => put([cl(x / w * 11 - 1), cl((280 - y) / 280 * 11 - 1)])} move={(a, b) => put([cl(p[0] + a / 2), cl(p[1] + b / 2)])} />; })}</>); }}</Svg>
    <Say>y = <b>{n2(m)}x {c < 0 ? '−' : '+'} {n2(Math.abs(c))}</b>, r = <b>{r.toFixed(2)}</b>. {Math.abs(r) > .8 ? <T t={['Mazboot rishta.', 'A strong link.']} /> : Math.abs(r) < .3 ? <T t={['Koi khaas rishta nahi.', 'Hardly any link.']} /> : <T t={['Thoda rishta.', 'Some link.']} />}</Say></>);
}

export function Limit() {
  const [k, set] = useState(1), h = 10 ** -k;
  return (<>
    <Svg h={250} label="graph with a hole">{w => { const sx = v => (v + 1) / 6 * w, sy = v => 250 - (v + 1) / 8 * 250; return (<><Axes w={w} h={250} x0={-1} x1={5} y0={-1} y1={7} /><path d={line([[-1, 1], [5, 7]].map(([a, b]) => [sx(a), sy(b)]))} stroke="var(--cob)" strokeWidth="4" />{[-1, 1].map(s => <g key={s}><path d={`M${sx(2 + s * h)} ${sy(0)}V${sy(4 + s * h)}`} stroke="var(--pen)" strokeWidth="2" strokeDasharray="4 4" /><circle cx={sx(2 + s * h)} cy={sy(4 + s * h)} r="7" fill="var(--pen)" /></g>)}<circle cx={sx(2)} cy={sy(4)} r="9" fill="var(--bg)" stroke="var(--cob)" strokeWidth="4" /></>); }}</Svg>
    <Sl t={['Paas jao', 'Get closer']} v={k} set={set} min={0} max={5} />
    <Say>x = {(2 - h).toFixed(k)} → <b>{(4 - h).toFixed(k)}</b> &nbsp;|&nbsp; x = {(2 + h).toFixed(k)} → <b>{(4 + h).toFixed(k)}</b>. <T t={['Dono taraf se 4 ki taraf.', 'Heading to 4 from both sides.']} /></Say></>);
}

export function Secant() {
  const [x, sx_] = useState(1), [h, sh] = useState(2), f = v => v * v / 2, m = (f(x + h) - f(x)) / h;
  return (<>
    <Svg h={270} label="secant to tangent">{w => { const sx = v => (v + 1.5) / 6 * w, sy = v => 270 - (v + 1) / 9 * 270; return (<><Axes w={w} h={270} x0={-1.5} x1={4.5} y0={-1} y1={8} /><path d={line(seq(61).map(i => -1.5 + i / 10).map(v => [sx(v), sy(f(v))]))} fill="none" stroke="var(--cob)" strokeWidth="4" /><path d={line([-3, 6].map(v => [sx(v), sy(f(x) + m * (v - x))]))} stroke="var(--pen)" strokeWidth="3.5" /><path d={`M${sx(x)} ${sy(f(x))}H${sx(x + h)}V${sy(f(x + h))}`} fill="none" stroke="var(--tom)" strokeWidth="4" /><circle cx={sx(x)} cy={sy(f(x))} r="8" fill="var(--ink)" /><circle cx={sx(x + h)} cy={sy(f(x + h))} r="8" fill="var(--pen)" /></>); }}</Svg>
    <Sl t={['h (doori)', 'h (gap)']} v={h} set={sh} min={.01} max={2.5} step={.01} show={v => v.toFixed(2)} /><Sl t={['x', 'x']} v={x} set={sx_} min={-1} max={2} step={.5} />
    <Say>slope = {n2(f(x + h) - f(x))} ÷ {h.toFixed(2)} = <b>{m.toFixed(2)}</b>. <T t={[`h → 0 par ${n2(x)} (f(x) = x²/2, derivative x)`, `As h → 0 it becomes ${n2(x)} (f(x) = x²/2, derivative x)`]} /></Say></>);
}

export function Riemann() {
  const [n, set] = useState(6), f = x => x * x / 3 + 1, d = 4 / n, s = seq(n).reduce((a, i) => a + f((i + .5) * d) * d, 0), A = 64 / 9 + 4;
  return (<>
    <Svg h={250} label="area by strips">{w => { const sx = v => (v + .5) / 5 * w, sy = v => 230 - v * 32; return (<>{seq(n).map(i => <rect key={i} x={sx(i * d)} y={sy(f((i + .5) * d))} width={sx(d) - sx(0)} height={230 - sy(f((i + .5) * d))} fill="var(--tom)" stroke="var(--ink)" strokeWidth={n > 30 ? .4 : 1.5} />)}<path d={line(seq(51).map(i => -.5 + i / 10).map(v => [sx(v), sy(f(v))]))} fill="none" stroke="var(--cob)" strokeWidth="4" /><path d={`M0 230H${w}`} stroke="var(--ink)" strokeWidth="2.5" /></>); }}</Svg>
    <Sl t={['Kitni pattiyan', 'Strips']} v={n} set={set} min={1} max={60} />
    <Say><T t={['Pattiyon ka jod', 'Strips add to']} /> <b>{s.toFixed(3)}</b>. <T t={['Asli area', 'True area']} /> {A.toFixed(3)}. <T t={['Galti', 'Error']} /> {Math.abs(A - s).toFixed(3)}</Say></>);
}

export function Hill() {
  const [p, set] = useState([[3.4, 2.2]]), [e, se] = useState(.2), last = p.at(-1), f = ([x, y]) => x * x / 2 + 1.5 * y * y, step = () => { const [x, y] = last; if (Math.abs(x) + Math.abs(y) < 60) set([...p, [x - e * x, y - e * 3 * y]].slice(-40)); };
  return (<>
    <Svg h={270} label="hill map">{w => { const u = Math.min(56, w / 9), X = v => w / 2 + v * u, Y = v => 135 - v * u, inv = (x, y) => [Math.max(-4, Math.min(4, (x - w / 2) / u)), Math.max(-2.3, Math.min(2.3, (135 - y) / u))]; return (<>{seq(7).map(i => 9 - i * 1.3).map((c, i) => <ellipse key={i} cx={w / 2} cy={135} rx={Math.sqrt(2 * c) * u} ry={Math.sqrt(c / 1.5) * u} fill="var(--pink)" fillOpacity=".35" stroke="var(--cob)" strokeOpacity=".5" />)}<path d={line(p.map(([x, y]) => [X(x), Y(y)]))} fill="none" stroke="var(--pen)" strokeWidth="3" />{p.slice(0, -1).map(([x, y], i) => <circle key={i} cx={X(x)} cy={Y(y)} r="4" fill="var(--pen)" />)}<circle cx={w / 2} cy={135} r="6" fill="var(--ink)" /><Dot x={X(last[0])} y={Y(last[1])} label="position" to={(x, y) => set([inv(x, y)])} move={(a, b) => set([[last[0] + a / 4, last[1] + b / 4]])} /></>); }}</Svg>
    <Sl t={['η (kadam)', 'η (step)']} v={e} set={se} min={.05} max={.75} step={.05} /><div className="mpick"><button onClick={step}><T t={['Ek kadam neeche', 'One step down']} /></button><button onClick={() => set([[3.4, 2.2]])}><T t={['Phir se', 'Restart']} /></button></div>
    <Say>L = <b>{n2(f(last))}</b>, ∇ = ({n2(last[0])}, {n2(3 * last[1])}). {f(last) < .01 ? <b><T t={['Tal mein pahunch gaye!', 'You reached the bottom!']} /></b> : f(last) > 30 ? <T t={['Bhaag gaya! Kadam chhota karo.', 'It ran away! Take smaller steps.']} /> : <T t={['Ball ko pakad kar kahin bhi rakho.', 'Drag the ball anywhere.']} />}</Say></>);
}

export function Newton() {
  const [x, set] = useState([3]), a = x.at(-1), f = v => v * v - 2, n = a - f(a) / (2 * a);
  return (<>
    <Svg h={260} label="Newton's method">{w => { const sx = v => (v + .2) / 3.6 * w, sy = v => 215 - v * 27; return (<><path d={`M0 215H${w}M${sx(0)} 0V260`} stroke="var(--ink)" strokeWidth="2" /><path d={line(seq(73).map(i => -.2 + i / 20).map(v => [sx(v), sy(f(v))]))} fill="none" stroke="var(--cob)" strokeWidth="4" /><path d={line([[a, f(a)], [n, 0]].map(([p, q]) => [sx(p), sy(q)]))} stroke="var(--pen)" strokeWidth="3.5" /><path d={`M${sx(a)} 215V${sy(f(a))}`} stroke="var(--pen)" strokeWidth="2" strokeDasharray="4 4" /><circle cx={sx(a)} cy={sy(f(a))} r="8" fill="var(--pen)" /><circle cx={sx(n)} cy={215} r="8" fill="var(--tom)" stroke="var(--ink)" strokeWidth="2" /></>); }}</Svg>
    <div className="mpick"><button onClick={() => set([...x, n].slice(-7))} disabled={Math.abs(n - a) < 1e-12}><T t={['Tangent par phislo', 'Slide down the tangent']} /></button><button onClick={() => set([3])}><T t={['Phir se', 'Restart']} /></button></div>
    <Say>{x.map((v, i) => <span key={i}>{i ? ' → ' : ''}{v.toFixed(i > 2 ? 6 : 4)}</span>)}. <T t={['Asli √2 = 1.414214', 'True √2 = 1.414214']} /></Say></>);
}

export function Motion() {
  const [u, su] = useState(2), [a, sa] = useState(2), [t, st] = useState(4), v = u + a * t;
  return (<>
    <Svg h={250} label="speed-time graph">{w => { const sx = k => 34 + k / 6.4 * (w - 40), sy = k => 220 - k / 30 * 210; return (<><path d={`M${sx(0)} ${sy(0)}V${sy(u)}H${sx(t)}V${sy(0)}Z`} fill="var(--pink)" stroke="var(--ink)" strokeWidth="1.5" /><path d={`M${sx(0)} ${sy(u)}L${sx(t)} ${sy(v)}V${sy(u)}Z`} fill="var(--tom)" stroke="var(--ink)" strokeWidth="1.5" /><path d={line([[0, u], [6.4, u + a * 6.4]].map(([p, q]) => [sx(p), sy(q)]))} stroke="var(--cob)" strokeWidth="4" /><path d={`M${sx(0)} 0V${sy(0)}H${w}`} fill="none" stroke="var(--ink)" strokeWidth="2.5" />{seq(7).map(k => <text key={k} x={sx(k)} y={240} textAnchor="middle" className="tick">{k}</text>)}<text x={sx(0) + 8} y={16} className="mb">v (m/s)</text>{u * t > 6 && <text x={sx(t / 2)} y={sy(u / 2) + 6} textAnchor="middle" className="mb on">ut</text>}{a * t * t > 16 && <text x={sx(t * .7)} y={sy(u + a * t * .3)} textAnchor="middle" className="mb on">½at²</text>}</>); }}</Svg>
    <Sl t={['u', 'u']} v={u} set={su} min={0} max={8} /><Sl t={['a', 'a']} v={a} set={sa} min={0} max={3} step={.5} /><Sl t={['t', 't']} v={t} set={st} min={1} max={6} />
    <Say>s = {u * t} + {a * t * t / 2} = <b>{u * t + a * t * t / 2} m</b>, v = <b>{v} m/s</b></Say></>);
}
