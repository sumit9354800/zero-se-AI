import Link from 'next/link';
import H from '@/components/maths/H';
import T from '@/components/T';
import { PARTS } from '@/content/maths';
import { both, tex } from '@/lib/maths/tex';

export const metadata = { title: 'Formula sheet' };
// Lessons se apne aap banti hai: lesson mein f badlo, yahan bhi badal jaayega.
export default function Formulas() {
  return (
    <main id="formulas" className="page">
      <h1><T t={['Formula sheet', 'Formula sheet']} /></h1>
      <p className="lead"><T t={['Ratne ke liye nahi, yaad dilane ke liye. Kuch bhool gaye? Naam dabao, lesson khul jaayega.', 'Not to memorise, just to remind. Forgot why? Press the name to open its lesson.']} /></p>
      <nav className="mchips" aria-label="Parts">{PARTS.map((p, i) => <a key={i} href={`#f${i + 1}`}><T t={p.t} /></a>)}</nav>
      {PARTS.map((p, i) => (
        <section key={i} id={`f${i + 1}`}><h2><T t={p.t} /></h2>
          <div className="fcols">{p.lessons.filter(l => l.f?.length).map(l => (
            <div key={l.id} className="card fbox"><h3><Link href={`/maths/${l.id}`} prefetch={false}><T t={l.t} /></Link></h3><ul className="fsheet">{l.f.map(([x, hi, en], j) => <li key={j}><div><H t={tex(x, true)} /></div><p><H t={both([hi, en])} /></p></li>)}</ul></div>
          ))}</div>
        </section>
      ))}
    </main>
  );
}
