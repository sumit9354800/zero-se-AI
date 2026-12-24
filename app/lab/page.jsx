import Link from 'next/link';
import Figure from '@/components/Figure';
import T from '@/components/T';
import { LAB } from '@/content/lab';

export const metadata = { title: 'AI Lab' };

export default function Lab() {
  return (
    <main id="lab" className="page">
      <h1><T t={['AI ke andar jhaanko', 'Look inside an AI']} /></h1>
      <p className="lead"><T t={['Sab kuch yahin, tumhare browser mein chal raha hai. Kuch bhi dabao, kuch nahi tootega.', 'All of this runs right here in your browser. Press anything; nothing will break.']} /></p>
      <div className="labs">
        {LAB.map(([fig, title, what, full, lesson]) => (
          <section key={fig} className={full ? 'full' : undefined}>
            <div><h2><T t={title} /></h2><p><T t={what} /></p><p><Link href={`/lesson/${lesson}`}><T t={['Iska lesson', 'Its lesson']} /></Link></p></div>
            <Figure id={fig} />
          </section>
        ))}
      </div>
    </main>
  );
}
