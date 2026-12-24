// Saathi ka server. Browser sirf sawaal bhejta hai; key yahin rehti hai.
import { createHash, timingSafeEqual } from 'node:crypto';
import { answer, codeOf, isReady, provider } from '@/lib/saathi-server';

export const maxDuration = 60;
const fail = (code, status) => Response.json({ code }, { status });

/* Ek hi jagah se bahut saare sawaal roko. Ye ginti ek server ki memory mein hai; bade app ke liye Redis lagana. */
const hits = new Map();
function tooMany(ip) {
  const now = Date.now(), list = (hits.get(ip) ?? []).filter(t => now - t < 60_000);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v.at(-1) > 60_000) hits.delete(k);
  return list.length > 40;
}

const sent = req => { try { return decodeURIComponent(req.headers.get('x-saathi-code') ?? ''); } catch { return ''; } };
const hash = s => createHash('sha256').update(String(s)).digest();
const codeOk = req => !process.env.SAATHI_CODE || timingSafeEqual(hash(process.env.SAATHI_CODE), hash(sent(req)));

// Browser se aaya data kabhi seedha mat maano: shape aur lambai jaancho.
const str = (v, max) => typeof v === 'string' ? v.slice(0, max) : '';
function parse(b) {
  const history = (Array.isArray(b?.history) ? b.history : []).slice(-20)
    .filter(m => (m?.role === 'user' || m?.role === 'assistant') && typeof m.text === 'string' && m.text.trim())
    .map(m => ({ role: m.role, text: m.text.slice(0, 8000) }));
  while (history.length && history[0].role !== 'user') history.shift();
  if (history.at(-1)?.role !== 'user') return null;
  const steps = (Array.isArray(b.steps) ? b.steps : []).slice(0, 8);
  if (steps.some(s => !Array.isArray(s?.tools) || !s.tools.length || !Array.isArray(s.results) || s.results.length !== s.tools.length)) return null;
  const c = b.context ?? {};
  return {
    history,
    steps: steps.map(s => ({
      text: str(s.text, 8000), content: Array.isArray(s.content) ? s.content : [],
      tools: s.tools.map(t => ({ id: str(t.id, 100), name: str(t.name, 60), input: t.input && typeof t.input === 'object' ? t.input : {} })),
      results: s.results.map(r => ({ id: str(r.id, 100), name: str(r.name, 60), text: str(r.text, 4000) || '(empty)', error: Boolean(r.error) }))
    })),
    context: { lesson: str(c.lesson, 60), page: str(c.page, 80), lang: c.lang === 'en' ? 'en' : 'hi', today: str(c.today, 10), code: str(c.code, 4000) }
  };
}

export async function GET(req) {
  return Response.json({ ready: await isReady(), provider: provider(), locked: !codeOk(req) }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req) {
  if (req.headers.get('sec-fetch-site') === 'cross-site') return fail('blocked', 403);
  if (!codeOk(req)) return fail('locked', 401);
  if (tooMany(req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local')) return fail('rate', 429);
  const raw = await req.text();
  if (raw.length > 200_000) return fail('long', 413);
  let input = null;
  try { input = parse(JSON.parse(raw)); } catch { /* neeche 400 */ }
  if (!input) return fail('bad', 400);

  const stop = new AbortController();
  req.signal.addEventListener('abort', () => stop.abort(), { once: true });
  const enc = new TextEncoder();
  // Har line ek chhota JSON: {type:'text'}, {type:'end'} ya {type:'error'}
  const body = new ReadableStream({
    async start(out) {
      const send = o => out.enqueue(enc.encode(JSON.stringify(o) + '\n'));
      try { for await (const part of answer(input, stop.signal)) send(part); }
      catch (e) {
        if (stop.signal.aborted) return;
        console.error('[saathi]', e?.status ?? '', e?.message ?? e);
        send({ type: 'error', code: codeOf(e) });
      }
      try { out.close(); } catch { /* user ne pehle hi band kar diya */ }
    },
    cancel() { stop.abort(); }
  });
  return new Response(body, { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' } });
}
