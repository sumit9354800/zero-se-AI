'use client';
// lib/figs.js ki kisi figure ko page par lagata hai: paas aane par load, jaane par saaf.
import { useEffect, useRef, useState } from 'react';
import T from './T';
import SIZES from '@/lib/fig-sizes.json';

export default function Figure({ id, eager = false }) {
  const slot = useRef(null), [state, setState] = useState('wait'), [tries, setTries] = useState(0);
  useEffect(() => {
    let el = null, dead = false;
    const start = () => import('@/lib/figs').then(({ FIGS }) => {
      if (dead) return;
      el = document.createElement('div');
      slot.current.append(el);
      FIGS[id](el);
      setState('on');
    }).catch(e => { console.error(e); if (!dead) setState('fail'); });
    const io = eager ? null : new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '500px' });
    if (io) io.observe(slot.current); else start();
    return () => { dead = true; io?.disconnect(); el?.remove(); };
  }, [id, eager, tries]);
  const [wide, narrow] = SIZES[id] ?? [300, 400];
  return (
    <div className="slot" style={state === 'on' ? undefined : { '--w': wide + 'px', '--n': narrow + 'px' }} data-fig={id} data-state={state}>
      {state === 'fail' && <p className="fig"><T t={['Ye figure load nahi hua.', 'This figure did not load.']} /> <button onClick={() => { setState('wait'); setTries(tries + 1); }}><T t={['Dobara', 'Try again']} /></button></p>}
      <div ref={slot} />
    </div>
  );
}
