import Link from 'next/link';
import { notFound } from 'next/navigation';
import H from '@/components/maths/H';
import MFig from '@/components/maths/MFig';
import Steps, { Ask, Worked } from '@/components/maths/Steps';
import T from '@/components/T';
import { MATHS, PARTS, getMaths, mkey } from '@/content/maths';
import { both, math, row, tex } from '@/lib/maths/tex';

export const generateStaticParams = () => MATHS.map(l => ({ id: l.id }));
export async function generateMetadata({ params }) {
  const l = getMaths((await params).id);
  return l ? { title: l.t[1], description: l.g[1] } : {};
}

const TAG = { W: ['Saath mein karte hain', 'Let us do one together'], K: ['Shortcut', 'Shortcut'], Q: ['Zara batao', 'Quick check'] };
const num = a => { if (typeof a !== 'string') return a; const [n, d = 1] = a.split('/').map(Number); return [n, d]; };

function Step({ s, f }) {
  if (s.k === 'S') return (<><h2 tabIndex={-1}><H t={both(s.h)} /></h2><div className={'sgrid' + (s.fig ? '' : ' solo')}><div className="stext">{s.t.map((p, i) => <p key={i}><H t={both(p)} /></p>)}</div>{s.fig && <MFig id={s.fig} p={s.p} />}</div></>);
  if (s.k === 'W') return (<><p className="mtag"><T t={TAG.W} /></p><h2 tabIndex={-1}><H t={both(s.q)} /></h2><div className="card"><Worked rows={s.lines.map(row)} /></div></>);
  if (s.k === 'K') return (<><p className="mtag k"><T t={TAG.K} /></p><h2 tabIndex={-1}><H t={both(s.h)} /></h2><div className="stext">{s.t.map((p, i) => <p key={i}><H t={both(p)} /></p>)}</div><div className="card k"><Worked rows={s.lines.map(row)} /></div></>);
  if (s.k === 'Q') return (<><p className="mtag"><T t={TAG.Q} /></p><h2 tabIndex={-1}><H t={both(s.q)} /></h2><div className="card"><Ask a={num(s.a)} why={both(s.why)} options={s.o?.map(o => Array.isArray(o) ? both(o) : math(o))} /></div></>);
  return (<><h2 tabIndex={-1}><T t={['Yaad rakhne wali baat', 'Worth remembering']} /></h2>
    <ul className="fsheet">{f.map(([x, hi, en], i) => <li key={i}><div><H t={tex(x, true)} /></div><p><H t={both([hi, en])} /></p></li>)}</ul>
    <h3 className="uses"><T t={['Kahan kaam aayega?', 'Where will you use it?']} /></h3><dl>{s.rows.map(([p, hi, en], i) => <div key={i}><dt>{p}</dt><dd><H t={both([hi, en])} /></dd></div>)}</dl></>);
}

export default async function MathsLesson({ params }) {
  const { id } = await params, l = getMaths(id);
  if (!l) notFound();
  const n = MATHS.indexOf(l), next = MATHS[n + 1], name = s => (s.h ?? s.q ?? ['', 'Remember'])[1].replace(/<[^>]+>|[‹›]/g, '');
  return (
    <main id="mlesson" className="page">
      <p className="crumb"><Link href={`/maths#p${l.part}`}><T t={PARTS[l.part - 1].t} /></Link>, lesson {l.pos}, {l.m} min</p>
      <h1><T t={l.t} /></h1>
      <p className="lead"><H t={both(l.g)} /></p>
      <Steps key={id} id={id} doneKey={mkey(id)} names={[...l.s.map(name), 'Practice']} next={next && { id: next.id, t: next.t }}>
        {l.s.map((s, i) => <Step key={i} s={s} f={l.f ?? []} />)}
      </Steps>
    </main>
  );
}
