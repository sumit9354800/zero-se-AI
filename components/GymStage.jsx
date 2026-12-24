'use client';
// Sawaal random hote hain, isliye khel sirf browser mein banta hai (server aur browser mein farq na aaye).
import dynamic from 'next/dynamic';
import T from './T';

const GymPlay = dynamic(() => import('./GymPlay'), { ssr: false, loading: () => <p className="lead"><T t={['Taiyaar ho jao...', 'Get ready...']} /></p> });
export default function GymStage({ game }) { return <div className="play"><GymPlay key={game} game={game} /></div>; }
