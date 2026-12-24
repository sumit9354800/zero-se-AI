import Link from 'next/link';
import T from '@/components/T';
import Tile from '@/components/Tile';

export const metadata = { title: 'Page nahi mila' };
export default function NotFound() {
  return (
    <main className="page"><div className="gend">
      <Tile seed={404} n={3} />
      <div><h1><T t={['Ye page nahi mila', 'This page does not exist']} /></h1><p><T t={['Link purana ya galat ho sakta hai.', 'The link may be old or mistyped.']} /></p><Link className="btn" href="/course"><T t={['Course dekho', 'See the course']} /></Link></div>
    </div></main>
  );
}
