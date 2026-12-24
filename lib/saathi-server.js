import 'server-only';
// Saathi ka dimaag. Raaste: Claude API, Google Gemini (GEMINI_API_KEY, free tier), Ollama apne computer par (free), ya Ollama Cloud (OLLAMA_API_KEY; Vercel par yehi).
import Anthropic from '@anthropic-ai/sdk';
import { LESSONS, getLesson } from '@/content';
import { MATHS, getMaths } from '@/content/maths';
import { TOOLS } from './saathi-tools';

const env = process.env;
export const OLLAMA_URL = (env.OLLAMA_URL || (env.OLLAMA_API_KEY ? 'https://ollama.com' : 'http://localhost:11434')).replace(/\/+$/, '');
export const provider = () => env.SAATHI_PROVIDER || (env.GEMINI_API_KEY ? 'gemini' : env.ANTHROPIC_API_KEY ? 'claude' : 'ollama');
const GEMINI_URL = (env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com').replace(/\/+$/, '');
const MODEL = { gemini: () => /^gemini/.test(env.SAATHI_MODEL ?? '') ? env.SAATHI_MODEL : 'gemini-3.8-flash', claude: () => env.SAATHI_MODEL || 'claude-sonnet-5-6', ollama: () => env.SAATHI_MODEL || (env.OLLAMA_API_KEY ? 'gemma4' : 'qwen3.5:4b') };

export class SaathiError extends Error { constructor(code, detail) { super(detail || code); this.code = code; } }

export async function isReady() {
  if (provider() === 'claude') return Boolean(env.ANTHROPIC_API_KEY);
  if (provider() === 'gemini') return Boolean(env.GEMINI_API_KEY);
  if (env.OLLAMA_API_KEY) return true;
  try { return (await fetch(`${OLLAMA_URL}/api/tags`, { signal: AbortSignal.timeout(1200), cache: 'no-store' })).ok; } catch { return false; }
}

/* ---- AI ko kya bataya jaata hai ---- */
const RULES = `You are Saathi, the personal study assistant inside "Zero se AI", a course that goes from zero coding to building LLMs and AI products, with a separate maths section from counting to calculus.
Be warm, short and concrete. Use a tiny example or a daily-life comparison.
For practice tasks give a hint first, then a bigger hint; show a full solution only if asked twice.
Check code with run_python before saying it works. If you are not sure, say so.
Use tools when the learner asks to open something, plan, or manage tasks.
Write plain text with short paragraphs, code in \`\`\` fences, no tables.
Write maths the way it is typed: x^2, sqrt(9), 3/4, 5 × 4. Never LaTeX. In maths the learner may be a complete beginner: go one small step at a time and never skip a step.
Check sums with run_python before giving a final number.
Course lessons as module:id - ${LESSONS.map(l => `${l.mod}:${l.id}`).join(', ')}.
Maths lessons - ${MATHS.map(l => 'maths-' + l.id).join(', ')}.`;

const blockText = b => b.t ? b.t[1] : b.k === 'run' || b.k === 'web' ? 'CODE:\n' + b.code : b.k === 'task' ? 'PRACTICE: ' + b.q[1] : b.k === 'quiz' ? 'QUIZ: ' + b.q[1] : b.k === 'list' ? b.rows.map(r => '- ' + r[1]).join('\n') : '';

const mathsText = l => l.s.map(s => s.k === 'S' || s.k === 'K' ? `${s.h[1]}: ${s.t.map(p => p[1]).join(' ')}` : s.k === 'W' ? `EXAMPLE: ${s.q[1]} -> ${s.lines.map(r => r[0]).join(' ; ')}` : s.k === 'Q' ? `QUESTION: ${s.q[1]}` : '').filter(Boolean).join('\n');

function situation({ lesson, page, lang, today, code }) {
  const l = getLesson(lesson), m = lesson.startsWith('maths-') ? getMaths(lesson.slice(6)) : null;
  return [
    `Reply in ${lang === 'en' ? 'simple English' : 'simple Hinglish (Hindi in Latin letters, English technical words)'}, unless the learner writes in another language.`,
    `Today: ${today}.`,
    l ? `They are on lesson "${l.t[1]}" (id ${l.id}). Lesson text:\n${l.b.map(blockText).filter(Boolean).join('\n').replace(/[‹›]/g, '`').replace(/<\/?b>/g, '').slice(0, 6000)}` : m ? `They are on the maths lesson "${m.t[1]}" (id maths-${m.id}). Lesson text (LaTeX is only for you):\n${mathsText(m).replace(/<\/?b>/g, '').slice(0, 6000)}` : `They are on the page ${page}.`,
    code && `Code in the editor they last used:\n${code}`
  ].filter(Boolean).join('\n');
}

/* ---- Claude ---- */
const KEEP = new Set(['text', 'thinking', 'redacted_thinking', 'tool_use']);
async function* claude({ history, steps, context }, signal) {
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, authToken: null, maxRetries: 1, ...(env.ANTHROPIC_BASE_URL ? { baseURL: env.ANTHROPIC_BASE_URL } : {}) });
  const messages = history.map(m => ({ role: m.role, content: m.text }));
  for (const s of steps) {
    // Claude ka pichhla jawab jaisa aaya tha waisa hi wapas dena zaroori hai (thinking blocks bhi).
    messages.push({ role: 'assistant', content: (s.content ?? []).filter(b => KEEP.has(b?.type)) });
    messages.push({ role: 'user', content: s.results.map(r => ({ type: 'tool_result', tool_use_id: r.id, content: r.text, is_error: Boolean(r.error) })) });
  }
  const stream = client.messages.stream({
    model: MODEL.claude(), max_tokens: 4096, messages,
    system: [{ type: 'text', text: RULES, cache_control: { type: 'ephemeral' } }, { type: 'text', text: situation(context) }],
    tools: TOOLS.map(({ name, description, input_schema }) => ({ name, description, input_schema }))
  }, { signal });
  for await (const e of stream) if (e.type === 'content_block_delta' && e.delta.type === 'text_delta') yield { type: 'text', text: e.delta.text };
  const m = await stream.finalMessage();
  if (m.stop_reason === 'refusal') throw new SaathiError('refused');
  yield { type: 'end', content: m.content, tools: m.stop_reason === 'tool_use' ? m.content.filter(b => b.type === 'tool_use').map(({ id, name, input }) => ({ id, name, input })) : [], cut: m.stop_reason === 'max_tokens' };
}

/* ---- Google Gemini ---- */
async function* gemini({ history, steps, context }, signal) {
  const contents = history.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] }));
  for (const s of steps) {
    // Gemini ka jawab jaisa aaya tha waisa hi wapas: thoughtSignature ke bina wo agli request nahi maanta.
    contents.push({ role: 'model', parts: (s.content ?? []).filter(p => typeof p?.text === 'string' || p?.functionCall) });
    contents.push({ role: 'user', parts: s.results.map((r, i) => { const id = s.content.filter(p => p?.functionCall)[i]?.functionCall.id; return { functionResponse: { ...(id ? { id } : {}), name: r.name, response: r.error ? { error: r.text } : { result: r.text } } }; }) });
  }
  const tools = [{ functionDeclarations: TOOLS.map(t => ({ name: t.name, description: t.description, ...(Object.keys(t.input_schema.properties).length ? { parameters: t.input_schema } : {}) })) }];
  let res;
  try {
    res = await fetch(`${GEMINI_URL}/v1beta/models/${encodeURIComponent(MODEL.gemini())}:streamGenerateContent?alt=sse`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY.trim() }, signal, cache: 'no-store',
      body: JSON.stringify({ systemInstruction: { parts: [{ text: RULES + '\n' + situation(context) }] }, contents, tools, generationConfig: { maxOutputTokens: 8192 } })
    });
  } catch (e) { throw signal.aborted ? e : new SaathiError('offline', e.message); }
  if (!res.ok) {
    const why = await res.text().catch(() => '');
    throw new SaathiError(/API[_ ]key/i.test(why) ? 'key' : { 401: 'key', 402: 'credit', 403: 'key', 404: 'model', 429: 'quota', 503: 'rate' }[res.status] ?? 'failed', `${res.status} ${why.slice(0, 300)}`);
  }
  const parts = [], reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = '', finish = '', blocked = false, wrote = false;
  const read = l => {
    if (!l.startsWith('data:')) return '';
    const d = JSON.parse(l.slice(5)), c = d.candidates?.[0];
    if (d.error) throw new SaathiError(d.error.code === 429 ? 'quota' : 'failed', d.error.message);
    if (d.promptFeedback?.blockReason) blocked = true;
    finish = c?.finishReason || finish;
    let text = '';
    for (const p of c?.content?.parts ?? []) { if (p.thought) continue; parts.push(p); text += p.text ?? ''; }
    return text;
  };
  for (;;) {
    const { value, done } = await reader.read();
    buf += value ?? '';
    const lines = buf.split(/\r?\n/);
    buf = done ? '' : lines.pop();
    for (const l of lines) { const text = read(l); if (text) { wrote = true; yield { type: 'text', text }; } }
    if (done) break;
  }
  const calls = parts.filter(p => p.functionCall).map((p, i) => ({ id: p.functionCall.id || `call_${steps.length}_${i}`, name: p.functionCall.name, input: p.functionCall.args ?? {} }));
  if (blocked || (!wrote && !calls.length && /SAFETY|PROHIBITED|BLOCKLIST|RECITATION/.test(finish))) throw new SaathiError('refused', finish);
  if (!wrote && !calls.length && finish !== 'MAX_TOKENS' && !steps.length) throw new SaathiError('failed', 'empty ' + finish);
  yield { type: 'end', content: parts, tools: calls, cut: finish === 'MAX_TOKENS' };
}

/* ---- Ollama ---- */
async function* ollama({ history, steps, context }, signal) {
  const messages = [{ role: 'system', content: RULES + '\n' + situation(context) }, ...history.map(m => ({ role: m.role, content: m.text }))];
  for (const s of steps) {
    messages.push({ role: 'assistant', content: s.text || '', tool_calls: s.tools.map(t => ({ function: { name: t.name, arguments: t.input } })) });
    for (const r of s.results) messages.push({ role: 'tool', tool_name: r.name, content: r.text });
  }
  let res;
  try {
    res = await fetch(`${OLLAMA_URL}/api/chat`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...(env.OLLAMA_API_KEY ? { Authorization: `Bearer ${env.OLLAMA_API_KEY.trim()}` } : {}) }, signal, cache: 'no-store',
      body: JSON.stringify({ model: MODEL.ollama(), messages, stream: true, options: { num_ctx: 8192 }, tools: TOOLS.map(t => ({ type: 'function', function: { name: t.name, description: t.description, parameters: t.input_schema } })) })
    });
  } catch (e) { throw signal.aborted ? e : new SaathiError('offline', e.message); }
  if (!res.ok) { const why = await res.text().catch(() => ''); throw new SaathiError({ 401: 'key', 402: 'credit', 403: 'credit', 404: 'model', 429: 'rate' }[res.status] ?? 'failed', why.slice(0, 300)); }
  const tools = [], reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = '';
  const line = s => {
    if (!s.trim()) return '';
    const d = JSON.parse(s);
    if (d.error) throw new SaathiError('failed', d.error);
    for (const c of d.message?.tool_calls ?? []) tools.push({ id: `call_${steps.length}_${tools.length}`, name: c.function.name, input: c.function.arguments ?? {} });
    return d.message?.content ?? '';
  };
  for (;;) {
    const { value, done } = await reader.read();
    buf += value ?? '';
    const lines = buf.split('\n');
    buf = done ? '' : lines.pop();
    for (const l of lines) { const text = line(l); if (text) yield { type: 'text', text }; }
    if (done) break;
  }
  yield { type: 'end', content: null, tools };
}

export const answer = (input, signal) => ({ claude, gemini }[provider()] ?? ollama)(input, signal);

// Andar ki galti ko chhote code mein badlo. Poori detail sirf server ke log mein.
export function codeOf(e) {
  if (e instanceof SaathiError) return e.code;
  if (e instanceof Anthropic.APIConnectionError) return 'offline';
  if (e instanceof Anthropic.APIError) {
    if (/credit balance/i.test(e.message)) return 'credit';
    return { 401: 'key', 403: 'key', 404: 'model', 429: 'rate', 529: 'rate' }[e.status] ?? 'failed';
  }
  return 'failed';
}
