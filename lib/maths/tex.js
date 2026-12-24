// $...$ wale text ko HTML banata hai. Sirf course ke apne text ke liye. Server par bhi chalta hai, browser mein bhi.
import katex from 'katex';
import { fmt } from '../text';

export const tex = (s, big = false) => katex.renderToString(s, { displayMode: big, throwOnError: false, strict: false });
export const math = s => String(s).split(/\$([^$]+)\$/).map((p, i) => i % 2 ? tex(p) : fmt(p)).join('');
export const both = t => t.map(math);
// Hal ki line: [tex, hi, en] se HTML
export const row = ([x, hi, en]) => [tex(x, true), math(hi), math(en)];
