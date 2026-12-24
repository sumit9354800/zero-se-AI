'use client';
import { useEffect } from 'react';
import T from '@/components/T';

export default function ErrorPage({ error, reset }) {
  useEffect(() => { console.error(error); }, [error]);
  // Site ka naya version aa gaya ho to purane tukde nahi milte: tab poora page taaza karo.
  const again = () => /chunk|dynamically imported/i.test(`${error?.name} ${error?.message}`) ? location.reload() : reset();
  return (
    <main className="page">
      <h1><T t={['Kuch toot gaya', 'Something broke']} /></h1>
      <p className="lead"><T t={['Tumhari progress surakshit hai. Dobara try karo.', 'Your progress is safe. Please try again.']} /></p>
      <p><button className="go" onClick={again}><T t={['Dobara', 'Try again']} /></button></p>
    </main>
  );
}
