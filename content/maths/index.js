// Maths ka poora hissa yahan judta hai. Naya part: file banao, import karo, PARTS mein daalo.
import p1 from './1-hisaab';
import p2 from './2-hisse';
import p3 from './3-algebra';
import p4 from './4-geometry';
import p5 from './5-discrete';
import p6 from './6-matrix';
import p7 from './7-stats';
import p8 from './8-calculus';
import p9 from './9-ml-science';

export const PARTS = [p1, p2, p3, p4, p5, p6, p7, p8, p9];
export const MATHS = PARTS.flatMap((p, i) => p.lessons.map((l, j) => ({ ...l, part: i + 1, pos: j + 1 })));
export const getMaths = id => MATHS.find(l => l.id === id);
// Progress isi naam se save hoti hai, taaki course ke lessons se na takraaye.
export const mkey = id => 'm-' + id;

const RESERVED = ['shortcuts', 'formulas', 'sprint', 'test'];
const seen = new Set(RESERVED);
for (const l of MATHS) {
  if (seen.has(l.id)) throw new Error(`Maths lesson ki id pehle se hai: "${l.id}"`);
  seen.add(l.id);
}
