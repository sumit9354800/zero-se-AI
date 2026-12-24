import Tricks from '@/components/maths/Tricks';
import T from '@/components/T';

export const metadata = { title: 'Shortcuts' };
export default function Shortcuts() {
  return (
    <main id="shortcuts" className="page">
      <h1><T t={['Calculation ke shortcuts', 'Calculation shortcuts']} /></h1>
      <p className="lead"><T t={['Koi bhi chuno, apne number daalo, aur dekho kaise hota hai. Har shortcut ka "kyun" bhi hai: jadoo nahi, maths hai.', 'Pick one, type your own numbers and watch it work. Each has its "why" too: not magic, just maths.']} /></p>
      <Tricks />
    </main>
  );
}
