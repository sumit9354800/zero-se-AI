// Sawaal banane ke chhote auzaar.
export const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const NZ = (a, b) => R(a, b) || (b > 0 ? 1 : -1);                    // 0 kabhi nahi
export const any = a => a[Math.floor(Math.random() * a.length)];
export const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
export const lcm = (a, b) => a / gcd(a, b) * b;
export const fact = n => n < 2 ? 1 : n * fact(n - 1);
export const nCr = (n, r) => fact(n) / fact(r) / fact(n - r);
export const fr = (n, d) => { const g = gcd(n, d) * (d < 0 ? -1 : 1); return [n / g, d / g]; };             // sabse chhota roop
export const tf = ([n, d]) => d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
export const dec = x => String(Math.round(x * 1e6) / 1e6);
export const pm = n => n < 0 ? `- ${-n}` : `+ ${n}`;                        // "+ 3" ya "- 3"
export const br = n => n < 0 ? `(${n})` : String(n);                        // guna mein minus ko bracket
// "3x^2 - x + 4": poly([3,-1,4])
export const poly = (c, x = 'x') => {
  const n = c.length - 1;
  const s = c.map((k, i) => { if (!k) return ''; const p = n - i, m = Math.abs(k), v = p ? (p > 1 ? `${x}^{${p}}` : x) : ''; return (k < 0 ? ' - ' : ' + ') + (m === 1 && p ? '' : m) + v; }).join('').trim();
  return s ? s.replace(/^\+ /, '').replace(/^- /, '-') : '0';
};
export const val = (c, x) => c.reduce((s, k) => s * x + k, 0);
export const tri = () => { const t = any([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26]]); return Math.random() < .5 ? t : [t[1], t[0], t[2]]; };

// Jawab ka number: 12, -3, 0.5, 3/4, "2 1/2", "= 5"
export function readAnswer(s) {
  s = String(s).trim().replace(/[,\s]+(?=\d{3}\b)/g, m => m.includes(',') ? '' : m).replace(/[−–]/g, '-').replace(/^=\s*/, '');
  let m;
  if ((m = s.match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/)) && +m[4]) return { v: (m[1] ? -1 : 1) * (+m[2] + m[3] / m[4]) };
  if ((m = s.match(/^(-?\d+)\s*\/\s*(-?\d+)$/)) && +m[2]) return { v: m[1] / m[2], n: +m[1], d: +m[2] };
  if (/^-?(\d+\.?\d*|\.\d+)%?$/.test(s)) return { v: parseFloat(s) };
  return null;
}
export const valueOf = a => Array.isArray(a) ? a[0] / a[1] : a;
// 'ok' | 'no' | 'simp' (sahi par chhota karna baaki) | null (samajh nahi aaya)
export function judge(q, text) {
  const r = readAnswer(text);
  if (!r) return null;
  const want = valueOf(q.a);
  if (Math.abs(r.v - want) > Math.max(1e-9, Math.abs(want) * 1e-9, q.tol ?? 0)) return 'no';
  return q.simp && r.d && gcd(r.n, r.d) !== 1 ? 'simp' : 'ok';
}
export const showAnswer = q => q.o ? q.o[q.a] : Array.isArray(q.a) ? tf(q.a) : dec(q.a);
