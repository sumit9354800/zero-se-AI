'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon';
import T from './T';
import { useLang } from '@/lib/store';

let cache = null;
const loadIndex = () => cache ??= fetch('/search-index.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { cache = null; throw e; });

function rank(index, query) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return index.map(o => {
    const title = (o.t.join(' ') + ' ' + o.href).toLowerCase(), rest = (o.d.join(' ') + ' ' + o.x).toLowerCase();
    return [words.reduce((s, w) => s + (title.includes(w) ? 10 : rest.includes(w) ? 1 : -50), 0), o];
  }).filter(a => a[0] >= 0).sort((a, b) => b[0] - a[0]).slice(0, 12).map(a => a[1]);
}

export default function Search() {
  const dlg = useRef(null), router = useRouter(), lang = useLang();
  const [q, setQ] = useState(''), [index, setIndex] = useState(null), [failed, setFailed] = useState(false);
  const results = useMemo(() => index ? rank(index, q) : [], [index, q]);
  const open = () => {
    if (dlg.current.open) return;
    setQ(''); setFailed(false); dlg.current.showModal();
    loadIndex().then(setIndex, () => setFailed(true));
  };
  const close = () => dlg.current.close();
  useEffect(() => {
    const key = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); } };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  const submit = e => { e.preventDefault(); if (results[0]) { close(); router.push(results[0].href); } };
  return (
    <>
      <button id="find" aria-label={lang === 'hi' ? 'Dhoondho' : 'Search'} onClick={open}><Icon name="search" /><T t={['Kuch bhi dhoondho', 'Search anything']} /></button>
      <dialog id="search" ref={dlg} aria-label="Search" onClick={e => { if (e.target === dlg.current) close(); }}>
        <form onSubmit={submit}><input id="sq" autoComplete="off" value={q} onChange={e => setQ(e.target.value)} aria-label="Search" placeholder={lang === 'hi' ? 'Lesson, topic ya game' : 'A lesson, topic or game'} /></form>
        <div id="sr">
          {results.map(o => <Link key={o.href} href={o.href} prefetch={false} onClick={close}><T t={o.t} /><small><T t={o.d} /></small></Link>)}
          {failed ? <p><T t={['Search load nahi hua. Internet dekho.', 'Search did not load. Check your internet.']} /></p>
            : index && !results.length ? <p><T t={['Kuch nahi mila. Saathi se pucho.', 'Nothing found. Ask Saathi.']} /></p> : null}
        </div>
      </dialog>
    </>
  );
}
