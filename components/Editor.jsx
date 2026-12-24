'use client';
// Code likhne ki jagah. Neeche rangeen <pre>, upar paardarshi <textarea>.
import { useRef } from 'react';
import { paint } from '@/lib/paint';
import { setCode, useStore } from '@/lib/store';
import { lastEditor } from '@/lib/ui';

export const useCode = (id, start) => [useStore(s => s.code[id] ?? start), v => setCode(id, v, start)];

// insertText se Ctrl+Z chalta rehta hai; purane browser ke liye setRangeText.
function type(ta, text) {
  ta.focus();
  if (document.execCommand?.('insertText', false, text)) return;
  ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end');
  ta.dispatchEvent(new Event('input', { bubbles: true }));
}

export default function Editor({ id, start, html = false, onRun }) {
  const [value, set] = useCode(id, start), esc = useRef(false), tab = html ? '  ' : '    ';
  const change = e => {
    const ta = e.target;
    if (/[“”‘’]/.test(ta.value)) {              // phone ke keyboard ke tedhe quotes seedhe karo
      const at = ta.selectionStart;
      ta.value = ta.value.replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
      ta.setSelectionRange(at, at);
    }
    set(ta.value);
  };
  const key = e => {
    const ta = e.currentTarget;
    if (e.key === 'Escape') { esc.current = true; return; }      // Esc, phir Tab: editor se bahar
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); onRun(); return; }
    if (e.nativeEvent.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    const a = ta.selectionStart, line = ta.value.slice(ta.value.lastIndexOf('\n', a - 1) + 1, a);
    if (e.key === 'Tab' && !e.shiftKey && !esc.current) { e.preventDefault(); type(ta, tab); }
    else if (e.key === 'Enter') { e.preventDefault(); type(ta, '\n' + line.match(/^ */)[0] + (!html && /:\s*(#.*)?$/.test(line) ? tab : '')); }
    else if (e.key === 'Backspace' && !html && a === ta.selectionEnd && /^( {4})+$/.test(line)) { e.preventDefault(); ta.setSelectionRange(a - 4, a); document.execCommand?.('delete') || type(ta, ''); }
    if (e.key !== 'Shift') esc.current = false;
  };
  return (
    <div className="pad">
      <pre aria-hidden="true" dangerouslySetInnerHTML={{ __html: paint(value, html ? 'HTML' : 'Python') + '\n ' }} />
      <textarea id={`code-${id}`} aria-label={html ? 'HTML code' : 'Python code'} value={value} onChange={change} onKeyDown={key}
        onFocus={() => { lastEditor.current = { id, start }; }} spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off" />
    </div>
  );
}
