// Lesson likhne ke chhote auzaar. Har text do bhasha mein hota hai: ['Hinglish', 'English'].
// Text ke andar code dikhana ho to ‹x› likho, aur mota karna ho to <b>x</b>.
export const R = String.raw;                                          // code ke liye: \n waisa hi rehta hai

export const p = (...t) => ({ k: 'p', t });                           // paragraph
export const h = (...t) => ({ k: 'h', t });                           // heading
export const tip = (...t) => ({ k: 'tip', t });                       // gulaabi tip
export const list = (...rows) => ({ k: 'list', rows });               // bullet list
export const bad = (...rows) => ({ k: 'bad', rows });                 // common galtiyan: [code, hinglish, english]
export const todo = (...rows) => ({ k: 'todo', rows });               // apne computer par karne wale kaam
export const run = code => ({ k: 'run', code: code.trim() });         // Python jo page par chalta hai
export const web = code => ({ k: 'web', code: code.trim() });         // HTML/CSS/JS, live preview ke saath
export const rec = id => ({ k: 'rec', id });                          // pehle se chala hua code: content/recorded.json
export const trace = id => ({ k: 'trace', id });                      // dabbon wala dry run: content/traces.json
export const fig = id => ({ k: 'fig', id });                          // live figure: lib/figs.js
export const quiz = (q, o, a, why) => ({ k: 'quiz', q, o, a, why });  // a = sahi option ka index, 0 se
export const task = x => ({ k: 'task', ...x, start: x.start.trim(), sol: x.sol.trim() });  // practice, khud check hoti hai
