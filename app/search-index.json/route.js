// Search ki list. Build ke waqt ek baar banti hai, aur search kholne par hi download hoti hai.
import { LESSONS } from '@/content';
import { GAMES } from '@/content/games';
import { MATHS } from '@/content/maths';
import { LAB } from '@/content/lab';

export const dynamic = 'force-static';
const plain = s => s.replace(/<[^>]+>|[‹›$\\]/g, '');

export function GET() {
  return Response.json([
    ...LESSONS.map(l => ({ href: `/lesson/${l.id}`, t: l.t, d: l.g, x: plain(l.b.flatMap(b => b.t ?? b.q ?? []).join(' ')) })),
    ...MATHS.map(l => ({ href: `/maths/${l.id}`, t: l.t, d: l.g, x: 'maths math ' + plain(l.s.flatMap(s => [s.h, s.q].filter(Boolean).flat()).join(' ')) })),
    { href: '/maths', t: ['Maths', 'Maths'], d: ['Ginti se calculus tak', 'From counting to calculus'], x: 'maths math ganit bca' },
    { href: '/maths/shortcuts', t: ['Calculation ke shortcuts', 'Calculation shortcuts'], d: ['Tez hisaab ke tareeke', 'Ways to calculate fast'], x: 'maths trick vedic square root cube fast' },
    { href: '/maths/sprint', t: ['60 second ka hisaab', '60 seconds of sums'], d: ['Pahade aur tez hisaab', 'Tables and fast sums'], x: 'maths table pahada speed' },
    { href: '/maths/formulas', t: ['Formula sheet', 'Formula sheet'], d: ['Saare maths formulas', 'All maths formulas'], x: 'maths exam revision' },
    { href: '/maths/test', t: ['Maths kahan se shuru karun?', 'Where do I start in maths?'], d: ['Chhota sa test', 'A short test'], x: 'maths level placement' },
    ...Object.entries(GAMES).map(([k, g]) => ({ href: `/gym/${k}`, t: g.t, d: g.d, x: 'game gym dimaag brain' })),
    { href: '/lab', t: ['AI Lab', 'AI Lab'], d: ['Saare live figures', 'All live figures'], x: LAB.map(a => a[1].join(' ')).join(' ') },
    { href: '/playground', t: ['Playground', 'Playground'], d: ['Khula Python editor', 'A free Python editor'], x: 'code editor python' }
  ]);
}
