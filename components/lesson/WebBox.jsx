'use client';
import { useState } from 'react';
import Editor, { useCode } from '../Editor';
import T from '../T';
import { useReady } from '@/lib/store';
import { lastEditor } from '@/lib/ui';

const HEAD = '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width">';

// sandbox: andar ka code is website ke data ko chhoo nahi sakta.
function Preview({ code }) {
  const [doc] = useState(HEAD + code);
  return <iframe sandbox="allow-scripts allow-forms" title="Preview" srcDoc={doc} />;
}

export default function WebBox({ id, start }) {
  const [value, set] = useCode(id, start), [n, setN] = useState(0), ready = useReady();
  const go = () => { lastEditor.current = { id, start }; setN(n + 1); };
  return (
    <div className="ed">
      <Editor id={id} start={start} html onRun={go} />
      <div className="bar">
        <button className="go run" onClick={go}>Run</button>
        <button className="rst" onClick={() => { set(start); setN(n + 1); }}><T t={['Shuru jaisa', 'Reset']} /></button>
      </div>
      <div className="view">{ready && <Preview key={n} code={value} />}</div>
    </div>
  );
}
