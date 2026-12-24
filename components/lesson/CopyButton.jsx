'use client';
import { useEffect, useState } from 'react';
import T from '../T';

export default function CopyButton({ text }) {
  const [s, setS] = useState(null);
  useEffect(() => {
    if (!s) return;
    const t = setTimeout(() => setS(null), 1500);
    return () => clearTimeout(t);
  }, [s]);
  const copy = async () => { try { await navigator.clipboard.writeText(text); setS(['Copy ho gaya', 'Copied']); } catch { setS(['Copy nahi hua', 'Could not copy']); } };
  return <button onClick={copy}>{s ? <T t={s} /> : 'Copy'}</button>;
}
