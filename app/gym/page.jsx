import Link from 'next/link';
import { GymLevel } from '@/components/Progress';
import T from '@/components/T';
import Tile from '@/components/Tile';
import { GAMES } from '@/content/games';

export const metadata = { title: 'Dimaag Gym' };

export default function Gym() {
  return (
    <main id="gym" className="page">
      <h1><T t={['Dimaag Gym', 'Brain Gym']} /></h1>
      <p className="lead"><T t={['AI se zyada tez hisaab koi nahi karta. Par pattern pakadna, galti sunghna aur sahi shak karna: ye practice se badhta hai. Roz 5 minute.', 'Nobody out-calculates an AI. But spotting patterns, smelling mistakes and doubting well do grow with practice. 5 minutes a day.']} /></p>
      <div className="games">
        <Link className="mix" href="/gym/mix">
          <Tile seed={41} n={3} />
          <div><h2><T t={['Aaj ki kasrat', "Today's workout"]} /></h2><p><T t={['Saare games mila kar 8 sawaal. Tum behtar hoge to sawaal mushkil honge.', '8 questions from all the games. The better you do, the harder they get.']} /></p></div>
        </Link>
        {Object.entries(GAMES).map(([key, g], i) => (
          <Link key={key} href={`/gym/${key}`}>
            <Tile seed={i * 13 + 5} />
            <div><h3><T t={g.t} /></h3><p><T t={g.d} /></p><GymLevel game={key} /></div>
          </Link>
        ))}
      </div>
    </main>
  );
}
