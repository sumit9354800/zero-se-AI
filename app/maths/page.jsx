import Link from 'next/link';
import Nok from '@/components/maths/Nok';
import { StartButton, TrailLink } from '@/components/maths/Trail';
import { Meter } from '@/components/Progress';
import T from '@/components/T';
import { MATHS, PARTS, mkey } from '@/content/maths';

export const metadata = { title: { absolute: 'Maths | Zero se AI' }, description: 'Maths bilkul zero se: ginti se calculus tak, BCA aur ML ki poori maths, figures aur shortcuts ke saath.' };
const X = [16, 40, 64, 80, 60, 34], H = 104;                 // raste ke mod (% mein) aur ek kadam ki unchai
const path = n => Array.from({ length: n }, (_, i) => [X[i % 6], i * H + H / 2]).reduce((d, [x, y], i, a) => d + (i ? `C${a[i - 1][0]} ${a[i - 1][1] + H / 2} ${x} ${y - H / 2} ${x} ${y}` : `M${x} ${y}`), '');
const TOOLS = [
  ['/maths/shortcuts', ['Shortcuts', 'Shortcuts'], ['16 tareeke, apne number daal kar dekho', '16 tricks; try your own numbers']],
  ['/maths/sprint', ['60 second', '60 seconds'], ['Pahade aur tez hisaab', 'Tables and fast sums']],
  ['/maths/formulas', ['Formula sheet', 'Formula sheet'], ['Exam se pehle ek nazar', 'One look before an exam']],
  ['/maths/test', ['Kahan se shuru karun?', 'Where do I start?'], ['Chhota sa test, 5 minute', 'A short test, 5 minutes']]
];

export default function MathsHome() {
  const all = MATHS.map(({ id, t }) => ({ id, t }));
  return (
    <main id="maths" className="page">
      <header className="mhero">
        <Nok />
        <div>
          <h1><T t={['Maths, bilkul zero se', 'Maths, from absolute zero']} /></h1>
          <p className="lead"><T t={['Main Nok hoon. Haath pakad kar chalenge: ek baar mein ek kadam, aur har baat figure hila kar. Tez hona zaroori nahi, bas rukna nahi hai.', 'I am Nok. We go hand in hand: one step at a time, with figures you can move. You need not be fast. Just do not stop.']} /></p>
          <StartButton lessons={all} />
        </div>
      </header>
      <nav className="mtools" aria-label="Maths tools">{TOOLS.map(([href, t, d]) => <Link key={href} href={href}><b><T t={t} /></b><small><T t={d} /></small></Link>)}</nav>
      <div className="mmap">
        <nav className="mparts" aria-label="Maths parts">{PARTS.map((p, i) => <a key={i} href={`#p${i + 1}`}><span>{i + 1}</span><T t={p.t} /></a>)}</nav>
        <div>
          {PARTS.map((p, i) => (
            <section key={i} id={`p${i + 1}`} className="mpart">
              <header><h2>{i + 1}. <T t={p.t} /></h2><p><T t={p.d} /></p><Meter ids={p.lessons.map(l => mkey(l.id))} /></header>
              <ol className="trail" style={{ height: p.lessons.length * H }}>
                <svg viewBox={`0 0 100 ${p.lessons.length * H}`} preserveAspectRatio="none" aria-hidden="true"><path d={path(p.lessons.length)} vectorEffect="non-scaling-stroke" /></svg>
                {p.lessons.map((l, j) => <li key={l.id} style={{ '--x': X[j % 6] + '%', top: j * H }} className={X[j % 6] < 50 ? undefined : 'flip'}><TrailLink id={l.id} n={j + 1} all={all.map(x => x.id)}><b><T t={l.t} /></b><small>{l.m} min</small></TrailLink></li>)}
              </ol>
            </section>
          ))}
          <section className="mend"><h2><T t={['Yahan tak aa gaye?', 'Made it this far?']} /></h2><p><T t={['Ab AI ki maths tumhe apni lagegi. Course ka Module 4 kholo.', 'The maths of AI will now feel familiar. Open Module 4 of the course.']} /></p><Link className="btn" href="/course#m4"><T t={['AI ki maths', 'Maths for AI']} /></Link></section>
        </div>
      </div>
    </main>
  );
}
