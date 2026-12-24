'use client';
// Progress dikhane wale chhote tukde. Pages server par bante hain, sirf ye hisse browser mein badalte hain.
import Link from 'next/link';
import T from './T';
import { gymOf, markDone, useStore } from '@/lib/store';

export function ContinueButton({ lessons }) {
  const done = useStore(s => s.done);
  const next = lessons.find(l => !done[l.id]) ?? lessons[0], any = lessons.some(l => done[l.id]);
  return (
    <Link className="btn" id="cont" href={`/lesson/${next.id}`}>
      <T t={any ? ['Aage badho: ' + next.t[0], 'Continue: ' + next.t[1]] : ['Pehla lesson shuru karo', 'Start the first lesson']} />
    </Link>
  );
}

export function ModuleLink({ ids, children }) {
  const done = useStore(s => s.done);
  return <Link href={`/lesson/${ids.find(i => !done[i]) ?? ids[0]}`}>{children}</Link>;
}

export function Meter({ ids, hideEmpty = false }) {
  const n = useStore(s => ids.filter(i => s.done[i]).length);
  if (hideEmpty && !n) return null;
  return <div className="meter" role="img" aria-label={`${n} / ${ids.length}`}><i style={{ width: `${n / ids.length * 100}%` }} /></div>;
}

export function LessonLink({ id, current = false, children }) {
  const done = useStore(s => Boolean(s.done[id]));
  return (
    <Link href={`/lesson/${id}`} className={done ? 'done' : undefined} aria-current={current ? 'page' : undefined}>
      <i className="dot" />{children}{done && <span className="sr"><T t={['ho gaya', 'done']} /></span>}
    </Link>
  );
}

export function DoneLink({ id, href, children }) {
  return <Link className="btn" id="next" href={href} onClick={() => markDone(id)}>{children}</Link>;
}

export function GymLevel({ game }) {
  const level = useStore(s => gymOf(s, game).level), best = useStore(s => gymOf(s, game).best);
  return <small>Level {level}{best > 0 && `, best ${best}%`}</small>;
}
