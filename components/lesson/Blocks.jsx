import { Fragment } from 'react';
// Lesson ke har tukde ka roop. Naya tarah ka block jodna ho to: content/blocks.js mein helper, yahan uska roop.
import CopyButton from './CopyButton';
import DryRun from './DryRun';
import Langs from './Langs';
import Quiz from './Quiz';
import TaskBox from './TaskBox';
import WebBox from './WebBox';
import Figure from '../Figure';
import PythonBox from '../PythonBox';
import T from '../T';
import recorded from '@/content/recorded.json';
import traces from '@/content/traces.json';
import { paint } from '@/lib/paint';

function Recorded({ id }) {
  const r = recorded[id];
  if (!r) throw new Error(`content/recorded.json mein "${id}" nahi mila`);
  return (
    <div className="rec">
      <header>{r.file ? <code>{r.file}</code> : r.lang}<CopyButton text={r.code} /></header>
      <pre dangerouslySetInnerHTML={{ __html: paint(r.code, r.lang) }} />
      {r.out && <><div className="lab"><T t={['Asli run ka output', 'Output from a real run']} /></div><pre>{r.out}</pre></>}
    </div>
  );
}

const VIEW = {
  p: b => <p><T t={b.t} /></p>,
  h: b => <h2><T t={b.t} /></h2>,
  tip: b => <div className="tip"><T t={b.t} /></div>,
  list: b => <ul>{b.rows.map((r, i) => <li key={i}><T t={r} /></li>)}</ul>,
  todo: b => <div className="todo"><h3><T t={['Apne computer par karo', 'Do it on your computer']} /></h3><ol>{b.rows.map((r, i) => <li key={i}><T t={r} /></li>)}</ol></div>,
  bad: b => (
    <>
      <h2><T t={['Common galtiyan', 'Common mistakes']} /></h2>
      <div className="bad">{b.rows.map(([code, hi, en], i) => <div key={i}><pre>{code}</pre><p><T t={[hi, en]} /></p></div>)}</div>
    </>
  ),
  rec: b => <Recorded id={b.id} />,
  fig: b => <Figure id={b.id} />,
  trace: b => <DryRun {...traces[b.id]} />,
  langs: b => <Langs tabs={b.tabs} />,
  run: (b, id) => <PythonBox id={id} start={b.code} />,
  web: (b, id) => <WebBox id={id} start={b.code} />,
  quiz: (b, id, { firstQuiz }) => <>{firstQuiz && <h2><T t={['Samajh check karo', 'Check your understanding']} /></h2>}<Quiz q={b.q} options={b.o} answer={b.a} why={b.why} /></>,
  task: (b, id, { lesson, taskNo }) => <><h2>Practice{taskNo ? ` ${taskNo}` : ''}</h2><div className="task"><p><T t={b.q} /></p><TaskBox id={id} lesson={lesson} task={b} /></div></>
};

export default function Blocks({ lesson }) {
  const blocks = lesson.b, tasks = blocks.filter(b => b.k === 'task'), firstQuiz = blocks.findIndex(b => b.k === 'quiz');
  return blocks.map((b, i) => {
    const view = VIEW[b.k];
    if (!view) throw new Error(`Lesson "${lesson.id}" mein anjaan block: ${b.k}`);
    // id = lesson-index. Isi naam se user ka code save hota hai.
    return <Fragment key={i}>{view(b, `${lesson.id}-${i}`, { lesson: lesson.id, firstQuiz: i === firstQuiz, taskNo: tasks.length > 1 ? tasks.indexOf(b) + 1 : 0 })}</Fragment>;
  });
}
