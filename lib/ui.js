'use client';
// Chhoti UI state jo save nahi hoti: Saathi khula hai ya nahi, aur aakhri baar kaunsa editor use hua.
import { useSyncExternalStore } from 'react';

let talk = false;
const subs = new Set();
export const setTalk = v => { talk = typeof v === 'function' ? v(talk) : v; subs.forEach(f => f()); };
export const useTalk = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f); }; }, () => talk, () => false);

export const lastEditor = { current: null };     // { id, start }
