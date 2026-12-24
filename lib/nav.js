// Page ke naam se uska path. Saathi aur search dono yahi use karte hain.
import { GAMES } from '@/content/games';

const PAGES = { home: '/', course: '/course', lab: '/lab', gym: '/gym', playground: '/playground', 'gym-mix': '/gym/mix', maths: '/maths' };
for (const p of ['shortcuts', 'sprint', 'formulas', 'test']) PAGES['maths-' + p] = '/maths/' + p;
for (const g of Object.keys(GAMES)) PAGES['gym-' + g] = '/gym/' + g;
export const PAGE_IDS = Object.keys(PAGES);
// Maths ke lesson 'maths-' se shuru hote hain, taaki course ke lessons se na takraayein.
export const pathOf = (id, lessonIds, mathsIds = []) => PAGES[id] ?? (lessonIds.includes(id) ? `/lesson/${id}` : mathsIds.includes(id.replace(/^maths-/, '')) ? `/maths/${id.replace(/^maths-/, '')}` : null);
