// Text ke chhote helper. Har text ya to string hai, ya ['Hinglish', 'English'].
const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = s => String(s).replace(/[&<>"']/g, c => MAP[c]);

// ‹x› ko <code>x</code> banata hai. Sirf course ke apne text ke liye, user ke text ke liye nahi.
export const fmt = s => s.replace(/‹([^›]*)›/g, (_, c) => `<code>${esc(c)}</code>`);

// Dono bhashayein ek saath HTML mein jaati hain; <html data-l> tay karta hai kaunsi dikhe.
export const two = t => Array.isArray(t)
  ? `<span class="hi" lang="hi-Latn">${fmt(t[0])}</span><span class="en" lang="en">${fmt(t[1])}</span>`
  : fmt(esc(t));
export const say = (hi, en) => two([hi, en]);

export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const pick = a => a[Math.floor(Math.random() * a.length)];
