'use client';
import Link from 'next/link';
import T from '../T';
import WarmLink from '../WarmLink';
import { useStore } from '@/lib/store';

// Wahi lesson jo ab karna hai: sabse aage wale ke baad ka pehla adhoora.
const nextOf = (done, ids) => { let k = -1; ids.forEach((id, i) => { if (done['m-' + id]) k = i; }); return ids.slice(k + 1).find(id => !done['m-' + id]) ?? ids.find(id => !done['m-' + id]) ?? ids[0]; };

export function StartButton({ lessons }) {
  const id = useStore(s => nextOf(s.done, lessons.map(l => l.id))), any = useStore(s => lessons.some(l => s.done['m-' + l.id])), l = lessons.find(x => x.id === id);
  return <Link className="btn" href={`/maths/${id}`}><T t={any ? ['Aage badho: ' + l.t[0], 'Continue: ' + l.t[1]] : ['Pehla kadam: ' + l.t[0], 'First step: ' + l.t[1]]} /></Link>;
}
export function TrailLink({ id, n, all, children }) {
  const done = useStore(s => Boolean(s.done['m-' + id])), here = useStore(s => nextOf(s.done, all) === id);
  return (
    <WarmLink href={`/maths/${id}`} className={done ? 'done' : here ? 'here' : undefined}>
      <i>{done ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5L10 17.5L19 7" /></svg> : n}</i><span>{children}{done && <span className="sr"><T t={['ho gaya', 'done']} /></span>}</span>
    </WarmLink>
  );
}
