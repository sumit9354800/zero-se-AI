import { LessonLink, Meter } from '@/components/Progress';
import T from '@/components/T';
import Tile from '@/components/Tile';
import WarmLink from '@/components/WarmLink';
import { LESSONS, MODULES } from '@/content';

export const metadata = { title: 'Course' };

export default function Course() {
  const hours = Math.round(LESSONS.reduce((a, l) => a + l.m, 0) / 60);
  return (
    <main id="course" className="page">
      <h1><T t={['Poora course', 'The whole course']} /></h1>
      <p className="lead"><T t={[`${LESSONS.length} lessons, lagbhag ${hours} ghante padhai. Order mein karo, par jo aata hai use chhod sakte ho.`, `${LESSONS.length} lessons, about ${hours} hours of study. Go in order, but skip what you know.`]} /></p>
      {MODULES.map((m, i) => (
        <section className="cm" id={`m${i + 1}`} key={i}>
          <Tile seed={i * 17 + 3} n={3} />
          <div>
            <header><h2>{i + 1}. <T t={m.t} /></h2><p><T t={m.d} />{i === 3 && <> <WarmLink href="/maths"><T t={['Maths kamzor hai to pehle yahan aao.', 'If maths is hard for you, come here first.']} /></WarmLink></>}</p><Meter ids={m.lessons.map(l => l.id)} /></header>
            <ol>{m.lessons.map(l => <li key={l.id}><LessonLink id={l.id}><span><T t={l.t} /></span><small>{l.m} min</small></LessonLink></li>)}</ol>
          </div>
        </section>
      ))}
    </main>
  );
}
