'use client';
import Link from 'next/link';
import { useState } from 'react';
import T from './T';
import { addTask, removeTask, setTask, useLang, useStore } from '@/lib/store';
import { today } from '@/lib/text';

export default function Today({ lessons }) {
  const [text, setText] = useState(''), lang = useLang(), tasks = useStore(s => s.tasks), done = useStore(s => s.done);
  const studied = useStore(s => Boolean(s.days[today()]));
  const next = lessons.find(l => !done[l.id]) ?? lessons[0];
  const submit = e => { e.preventDefault(); if (text.trim()) addTask(text); setText(''); };
  return (
    <div>
      <h2><T t={['Aaj ka kaam', 'Today']} /></h2>
      <ul id="tasks">
        <li className={studied ? 'd' : undefined}>
          <label><input type="checkbox" checked={studied} readOnly disabled /><span><Link href={`/lesson/${next.id}`}><T t={['Lesson: ' + next.t[0], 'Lesson: ' + next.t[1]]} /></Link></span></label>
        </li>
        {tasks.map(t => (
          <li key={t.id} className={t.done ? 'd' : undefined}>
            <label><input type="checkbox" checked={Boolean(t.done)} onChange={e => setTask(t.id, e.target.checked)} /><span>{t.text}</span></label>
            <button onClick={() => removeTask(t.id)}><T t={['Hatao', 'Remove']} /></button>
          </li>
        ))}
      </ul>
      <form id="tform" onSubmit={submit}>
        <input id="tnew" autoComplete="off" maxLength={140} value={text} onChange={e => setText(e.target.value)}
          aria-label={lang === 'hi' ? 'Naya kaam' : 'New task'}
          placeholder={lang === 'hi' ? 'Jaise: attention wala lesson dobara' : 'For example: redo the attention lesson'} />
        <button><T t={['Jodo', 'Add']} /></button>
      </form>
    </div>
  );
}
