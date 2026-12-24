'use client';
// App ki yaaddaasht: progress, code, tasks, bhasha. Sab isi browser ke localStorage mein.
import { useSyncExternalStore } from 'react';
import { today } from './text';

const KEY = 'zero-se-ai:v1';
const EMPTY = { lang: 'hi', done: {}, code: {}, gym: {}, days: {}, tasks: [], maths: { at: {}, best: {} } };
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);

let state = null, timer = 0;
const subs = new Set();

// Kharab ya purana data mile to bhi app na gire.
function clean(raw) {
  const s = isObj(raw) ? raw : {};
  return {
    lang: s.lang === 'en' ? 'en' : 'hi',
    done: isObj(s.done) ? s.done : {},
    code: isObj(s.code) ? s.code : {},
    gym: isObj(s.gym) ? s.gym : {},
    days: isObj(s.days) ? s.days : {},
    tasks: Array.isArray(s.tasks) ? s.tasks.filter(t => isObj(t) && typeof t.text === 'string' && !t.gone) : [],
    maths: { at: isObj(s.maths?.at) ? s.maths.at : {}, best: isObj(s.maths?.best) ? s.maths.best : {} }     // lesson mein kahan the, sprint ka best
  };
}
function read() {
  try { return clean(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { return clean({}); }
}
function write() {
  clearTimeout(timer); timer = 0;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode ya jagah khatam: app phir bhi chale */ }
}
const emit = () => subs.forEach(f => f());

if (typeof window !== 'undefined') {
  // Doosre tab mein kuch badla to yahan bhi dikhe.
  addEventListener('storage', e => { if (e.key === KEY || e.key === null) { clearTimeout(timer); timer = 0; state = read(); emit(); } });
  addEventListener('pagehide', () => { if (timer) write(); });
}

export const getState = () => typeof window === 'undefined' ? EMPTY : (state ??= read());
export function setState(patch, { lazy = false } = {}) {
  const s = getState();
  state = { ...s, ...(typeof patch === 'function' ? patch(s) : patch) };
  if (lazy) { clearTimeout(timer); timer = setTimeout(write, 300); } else write();
  emit();
}
export const subscribe = f => { subs.add(f); return () => { subs.delete(f); }; };
export const useStore = pick => useSyncExternalStore(subscribe, () => pick(getState()), () => pick(EMPTY));
const never = () => () => {};
export const useReady = () => useSyncExternalStore(never, () => true, () => false);   // browser mein aa gaye?
export const useLang = () => useStore(s => s.lang);

/* ---- kaam ---- */
export function setLang(lang) {
  document.documentElement.dataset.l = lang;
  document.documentElement.lang = lang === 'hi' ? 'hi-Latn' : 'en';
  setState({ lang });
}
export const setCode = (id, value, start) => setState(s => {
  const code = { ...s.code };
  if (value === start) delete code[id]; else code[id] = value;
  return { code };
}, { lazy: true });
export const markDone = id => setState(s => ({ done: { ...s.done, [id]: 1 }, days: { ...s.days, [today()]: 1 } }));
export const markDay = () => setState(s => ({ days: { ...s.days, [today()]: 1 } }));
export const addTask = text => setState(s => ({ tasks: [...s.tasks, { id: Math.max(Date.now(), ...s.tasks.map(t => t.id + 1)), text: String(text).trim().slice(0, 140), done: 0 }] }));
export const setTask = (id, done) => setState(s => ({ tasks: s.tasks.map(t => t.id === id ? { ...t, done: done ? 1 : 0 } : t) }));
export const removeTask = id => setState(s => ({ tasks: s.tasks.filter(t => t.id !== id) }));
export const resetAll = () => setState({ done: {}, code: {}, gym: {}, days: {}, tasks: [], maths: { at: {}, best: {} } });
export const setMaths = patch => setState(s => ({ maths: { ...s.maths, ...patch(s.maths) } }));

export const gymOf = (s, game) => ({ level: 1, best: 0, n: 0, ...(isObj(s.gym[game]) ? s.gym[game] : {}) });
export const setGym = (game, patch) => setState(s => ({ gym: { ...s.gym, [game]: { ...gymOf(s, game), ...patch } } }));

export function streak(days) {
  let n = 0;
  const d = new Date();
  if (!days[today(d)]) d.setDate(d.getDate() - 1);
  while (days[today(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
