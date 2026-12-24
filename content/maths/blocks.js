// Maths ke lesson likhne ke auzaar. Text do bhasha mein: ['Hinglish', 'English'].
// Text ke andar $...$ = maths (LaTeX), ‹x› = code, <b>x</b> = mota. JS mein \ ko \\ likhna.
export const S = (h, t, fig, p) => ({ k: 'S', h, t, fig, p });            // samjhao: heading, paragraphs, figure
export const W = (q, lines, v) => ({ k: 'W', q, lines, v });              // example, ek-ek line karke: [tex, hi, en]
export const K = (h, t, lines, v) => ({ k: 'K', h, t, lines, v });        // shortcut
export const Q = (q, a, why, v, o) => ({ k: 'Q', q, a, why, v, o });      // chhota sawaal. o = options ho to a = index
export const U = (...rows) => ({ k: 'U', rows });                         // kahan kaam aata hai: [jagah, hi, en]
// v = jaanch ke liye hisaab (tests ise alag se chala kar jawab milate hain).
