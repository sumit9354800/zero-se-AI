'use client';
import { useState } from 'react';
import T from '../T';

export default function Quiz({ q, options, answer, why }) {
  const [picked, setPicked] = useState(null), right = picked === answer;
  return (
    <div className="quiz">
      <p><b><T t={q} /></b></p>
      <div className="opts">
        {options.map((o, i) => (
          <button key={i} disabled={right} className={picked === i ? (right ? 'yes' : 'no') : undefined} onClick={() => setPicked(i)}><T t={o} /></button>
        ))}
      </div>
      <div role="status">
        {picked === null ? null : right
          ? <><span className="msg y"><T t={['Sahi!', 'Correct!']} /></span> <T t={why} /></>
          : <span className="msg x"><T t={['Nahi, dobara socho aur doosra chuno.', 'Not quite. Think again and pick another.']} /></span>}
      </div>
    </div>
  );
}
