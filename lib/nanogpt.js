'use client';
// Runs the trained Nanha GPT in plain JavaScript. Same maths as model.py, one row at a time.
import N from './nano-weights.json';

export const Nano = (() => {
  const d = N.d,
    H = N.heads,
    hd = d / H,
    V = N.vocab,
    ix = Object.fromEntries(V.map((w, i) => [w, i])),
    cache = {};
  const load = kind =>
    (cache[kind] ??= Object.fromEntries(
      Object.entries(N[kind]).map(([k, t]) => {
        const b = atob(t.b),
          a = new Float32Array(b.length);
        for (let i = 0; i < b.length; i++) a[i] = ((b.charCodeAt(i) << 24) >> 24) * t.s;
        return [k, a];
      })
    ));
  const lin = (x, W, b, n) => {
    const m = x.length,
      o = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let s = b ? b[i] : 0;
      for (let j = 0; j < m; j++) s += W[i * m + j] * x[j];
      o[i] = s;
    }
    return o;
  };
  const ln = (x, w, b) => {
    let m = 0,
      v = 0;
    for (const a of x) m += a;
    m /= x.length;
    for (const a of x) v += (a - m) ** 2;
    v = Math.sqrt(v / x.length + 1e-5);
    return x.map((a, i) => ((a - m) / v) * w[i] + b[i]);
  };
  const gelu = x => 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * x ** 3)));
  const softmax = (z, t = 1) => {
    let m = -Infinity;
    for (const a of z) if (a > m) m = a;
    const e = Array.from(z, a => Math.exp((a - m) / t)),
      s = e.reduce((a, b) => a + b, 0);
    return e.map(a => a / s);
  };
  function run(ids, kind = 'base') {
    const M = load(kind),
      T = ids.length,
      att = [];
    let X = ids.map((t, p) =>
      Float32Array.from({ length: d }, (_, i) => M['tok.weight'][t * d + i] + M['pos.weight'][p * d + i])
    );
    const first = X;
    for (let l = 0; l < N.layers; l++) {
      const k = 'blocks.' + l + '.',
        q = X.map(x =>
          lin(ln(x, M[k + 'ln1.weight'], M[k + 'ln1.bias']), M[k + 'qkv.weight'], M[k + 'qkv.bias'], 3 * d)
        ),
        A = [];
      const out = X.map(() => new Float32Array(d));
      for (let h = 0; h < H; h++) {
        const rows = [];
        for (let i = 0; i < T; i++) {
          const s = [];
          for (let j = 0; j <= i; j++) {
            let a = 0;
            for (let c = 0; c < hd; c++) a += q[i][h * hd + c] * q[j][d + h * hd + c];
            s.push(a / Math.sqrt(hd));
          }
          const w = softmax(s);
          rows.push(w);
          for (let j = 0; j <= i; j++)
            for (let c = 0; c < hd; c++) out[i][h * hd + c] += w[j] * q[j][2 * d + h * hd + c];
        }
        A.push(rows);
      }
      att.push(A);
      X = X.map((x, i) => {
        const p = lin(out[i], M[k + 'proj.weight'], M[k + 'proj.bias'], d);
        return x.map((a, c) => a + p[c]);
      });
      X = X.map(x => {
        const m = lin(
          lin(ln(x, M[k + 'ln2.weight'], M[k + 'ln2.bias']), M[k + 'mlp.0.weight'], M[k + 'mlp.0.bias'], 4 * d).map(
            gelu
          ),
          M[k + 'mlp.2.weight'],
          M[k + 'mlp.2.bias'],
          d
        );
        return x.map((a, c) => a + m[c]);
      });
    }
    const logits = lin(ln(X[T - 1], M['ln.weight'], M['ln.bias']), M['tok.weight'], null, V.length);
    return { logits, att, first, last: X };
  }
  const split = s =>
    s
      .toLowerCase()
      .replace(/([.?!])/g, ' $1 ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  const encode = s => {
    const w = split(s);
    return { ids: w.filter(x => x in ix).map(x => ix[x]), unknown: w.filter(x => !(x in ix)) };
  };
  const top = (logits, n, t = 1) =>
    softmax(logits, t)
      .map((p, i) => ({ i, w: V[i], p }))
      .sort((a, b) => b.p - a.p)
      .slice(0, n);
  function choose(logits, t = 1, k = 0) {
    let c = top(logits, k || V.length, t);
    const s = c.reduce((a, b) => a + b.p, 0);
    let r = Math.random() * s;
    for (const o of c) if ((r -= o.p) <= 0) return o.i;
    return c[0].i;
  }
  return {
    N,
    V,
    ix,
    d,
    run,
    encode,
    top,
    choose,
    softmax,
    vec: (w, kind = 'base') => load(kind)['tok.weight'].subarray(ix[w] * d, ix[w] * d + d)
  };
})();
