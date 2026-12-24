'use client';
import { useState } from 'react';
import { paint } from '@/lib/paint';

export default function Langs({ tabs }) {
  const [i, setI] = useState(0);
  return (
    <div className="langs">
      <div className="seg">{tabs.map((t, n) => <button key={t[0]} aria-pressed={n === i} onClick={() => setI(n)}>{t[0]}</button>)}</div>
      <pre dangerouslySetInnerHTML={{ __html: paint(tabs[i][1], tabs[i][0]) }} />
    </div>
  );
}
