import { notFound } from 'next/navigation';
import GymStage from '@/components/GymStage';
import { GAMES } from '@/content/games';

export const generateStaticParams = () => ['mix', ...Object.keys(GAMES)].map(game => ({ game }));
export async function generateMetadata({ params }) { const { game } = await params; return { title: (Object.hasOwn(GAMES, game) ? GAMES[game].t[1] : undefined) ?? 'Brain Gym' }; }

export default async function Game({ params }) {
  const { game } = await params;
  if (game !== 'mix' && !Object.hasOwn(GAMES, game)) notFound();
  return <main id="gym" className="page"><GymStage game={game} /></main>;
}
