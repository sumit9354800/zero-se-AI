// Poora course yahan judta hai. Naya module jodna ho to: file banao, import karo, list mein daalo.
import m1 from './modules/01-logic-python';
import m2 from './modules/02-python-advanced';
import m3 from './modules/03-dsa';
import m4 from './modules/04-maths';
import m5 from './modules/05-data-tools';
import m6 from './modules/06-machine-learning';
import m7 from './modules/07-deep-learning';
import m8 from './modules/08-llm';
import m9 from './modules/09-ai-product';
import m10 from './modules/10-super-advanced';

export const MODULES = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10];

// Saare lessons ek line mein: har ek ko uska module number aur jagah pata hai.
export const LESSONS = MODULES.flatMap((m, i) => m.lessons.map((l, j) => ({ ...l, mod: i + 1, pos: j + 1 })));

const seen = new Set();
for (const l of LESSONS) {
  if (seen.has(l.id)) throw new Error(`Do lessons ki id same hai: "${l.id}"`);
  seen.add(l.id);
}

export const getLesson = id => LESSONS.find(l => l.id === id);
export const lessonsOf = mod => LESSONS.filter(l => l.mod === mod);
