import Sprint, { Tables } from '@/components/maths/Sprint';
import T from '@/components/T';

export const metadata = { title: '60 second' };
export default function SprintPage() {
  return (
    <main id="sprint" className="page">
      <h1><T t={['60 second ka hisaab', '60 seconds of sums']} /></h1>
      <p className="lead"><T t={['Roz ek baar. Kal wale apne score ko harao, kisi aur ko nahi.', "Once a day. Beat yesterday's score, nobody else's."]} /></p>
      <Sprint /><Tables />
    </main>
  );
}
