import Link from 'next/link';
import { notFound } from 'next/navigation';
import Blocks from '@/components/lesson/Blocks';
import { DoneLink, LessonLink } from '@/components/Progress';
import T from '@/components/T';
import { LESSONS, MODULES, getLesson, lessonsOf } from '@/content';

// Saare lessons build par hi ban jaate hain. Jo id content mein nahi, wo neeche notFound() se 404.
export const generateStaticParams = () => LESSONS.map(l => ({ id: l.id }));

export async function generateMetadata({ params }) {
  const l = getLesson((await params).id);
  return l ? { title: l.t[1], description: l.g[1].replace(/[‹›]/g, '') } : {};
}

export default async function LessonPage({ params }) {
  const { id } = await params, l = getLesson(id);
  if (!l) notFound();
  const n = LESSONS.indexOf(l), prev = LESSONS[n - 1], next = LESSONS[n + 1];
  return (
    <main id="lesson" className="page">
      <article id="art">
        <p className="crumb"><Link href={`/course#m${l.mod}`}>Module {l.mod}</Link>, lesson {l.pos}, {l.m} min</p>
        <h1><T t={l.t} /></h1>
        <p className="goal"><T t={l.g} /></p>
        <Blocks lesson={l} />
        <div className="pn">
          {prev ? <Link href={`/lesson/${prev.id}`}><T t={prev.t} /></Link> : <span />}
          <DoneLink id={id} href={next ? `/lesson/${next.id}` : '/'}>
            <span>{next ? <><T t={['Ho gaya. Agla: ', 'Done. Next: ']} /><T t={next.t} /></> : <T t={['Course poora karo', 'Finish the course']} />}</span>
          </DoneLink>
        </div>
      </article>
      <aside id="side">
        <b><T t={MODULES[l.mod - 1].t} /></b>
        {lessonsOf(l.mod).map(x => <LessonLink key={x.id} id={x.id} current={x.id === id}><span><T t={x.t} /></span></LessonLink>)}
      </aside>
    </main>
  );
}
