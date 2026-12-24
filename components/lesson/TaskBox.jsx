'use client';
// Practice: user ka code tests par chalta hai. Sab pass to lesson poora.
import { useEffect, useRef, useState } from 'react';
import { useCode } from '../Editor';
import PythonBox, { ErrorText } from '../PythonBox';
import T from '../T';
import { checkTask, explain } from '@/lib/python';
import { paint } from '@/lib/paint';
import { markDone } from '@/lib/store';
import { lastEditor } from '@/lib/ui';

function Verdict({ r }) {
  if (!r) return null;
  if (r.wait) return <T t={['Check ho raha hai...', 'Checking...']} />;
  if (r.ok) return <T t={['Sahi hai! Saare test pass.', 'Correct! All tests pass.']} />;
  if (r.err) return <ErrorText err={r.err} />;
  if (r.miss) return <T t={[`Upar ki line ‹${r.miss}› rehne do, checker usi se test karta hai.`, `Keep the line ‹${r.miss}›; the checker uses it to test.`]} />;
  return (
    <>
      {r.inp && <><code>{r.inp}</code> </>}<T t={['par chahiye tha: ', 'should give: ']} /><code>{r.want}</code>{', '}
      <T t={['tumhara aaya: ', 'yours gave: ']} /><code>{r.got || '-'}</code>
    </>
  );
}

export default function TaskBox({ id, lesson, task }) {
  const [value] = useCode(id, task.start), [r, setR] = useState(null), [hint, setHint] = useState(false), [sol, setSol] = useState(false), ctl = useRef(null);
  useEffect(() => () => ctl.current?.abort(), []);
  const check = async () => {
    if (ctl.current) return;
    lastEditor.current = { id, start: task.start };
    const me = ctl.current = new AbortController();
    setR({ wait: true });
    try {
      const bad = await checkTask(task, value, me.signal);
      setR(bad ?? { ok: true });
      if (!bad) markDone(lesson);
    } catch (e) { if (!me.signal.aborted) setR({ err: explain(e) }); }
    ctl.current = null;
  };
  return (
    <>
      <PythonBox id={id} start={task.start} extra={<>
        <button className="ck" disabled={Boolean(r?.wait)} onClick={check}><T t={['Jawab check karo', 'Check answer']} /></button>
        <button aria-expanded={hint} onClick={() => setHint(!hint)}>Hint</button>
        <button aria-expanded={sol} onClick={() => setSol(!sol)}>Solution</button>
      </>} />
      <div className={`msg ${r?.ok ? 'y' : r && !r.wait ? 'x' : ''}`} role="status"><Verdict r={r} /></div>
      {hint && <div className="hint"><T t={task.hint} /></div>}
      {sol && <pre className="sol" dangerouslySetInnerHTML={{ __html: paint(task.sol) }} />}
    </>
  );
}
