'use client';
// Browser mein Python (Skulpt). Engine /public/skulpt mein hai, isliye bahar ki kisi site par nirbhar nahi.
const LIMIT = 20000;      // itne ms ke baad program khud ruk jaata hai
let engine = null, busy = false;

const script = src => new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('LOAD')); };
  document.head.append(s);
});

// Is engine ke random module mein choices() nahi hai, isliye jod do.
const CHOICES = `(function (random) {
  var N = Sk.builtin.none.none$, nums = function (x) { return Sk.misceval.arrayFromIterable(x).map(Sk.builtin.asnum$); };
  var f = function (population, weights, cum, k) {
    var items = Sk.misceval.arrayFromIterable(population), w = weights === N ? items.map(function () { return 1; }) : nums(weights), total = 0, out = [];
    var c = cum === N ? w.map(function (x) { return total += x; }) : nums(cum);
    if (c.length !== items.length) throw new Sk.builtin.ValueError("The number of weights does not match the population");
    total = c[c.length - 1];
    if (!items.length) throw new Sk.builtin.IndexError("Cannot choose from an empty sequence");
    if (!(total > 0)) throw new Sk.builtin.ValueError("Total of weights must be greater than zero");
    for (var i = Sk.builtin.asnum$(k); i > 0; i--) {
      var r = Sk.builtin.asnum$(Sk.misceval.callsimArray(random, [])) * total, j = 0;
      while (j < c.length - 1 && r >= c[j]) j++;
      out.push(items[j]);
    }
    return new Sk.builtin.list(out);
  };
  f.co_varnames = ["population", "weights", "cum_weights", "k"]; f.co_numargs = 4; f.$defaults = [N, N, new Sk.builtin.int_(1)];
  return new Sk.builtin.func(f);
})`;

function load() {
  engine ??= script('/skulpt/skulpt.min.js').then(() => script('/skulpt/skulpt-stdlib.js')).then(() => {
    // Decimals asli Python jaise dikhao: 0.1 + 0.2 = 0.30000000000000004
    const Sk = window.Sk, F = Sk.builtin.float_.prototype, old = F.$r;
    F.$r = function () {
      const v = this.v, m = Math.abs(v);
      if (m !== 0 && (m < 1e-4 || m >= 1e16 || Number.isNaN(m))) return old.call(this);
      return new Sk.builtin.str(Object.is(v, -0) ? '-0.0' : Number.isInteger(v) ? v + '.0' : String(v));
    };
    const R = 'src/lib/random.js', files = Sk.builtinFiles.files;
    files[R] = files[R].replace(/,(\w+)\};?\s*$/, (_, m) => `,${m}.choices=${CHOICES}(${m}.random),${m}};`);
    return Sk;
  }).catch(e => { engine = null; throw e; });
  return engine;
}

export const pythonLoaded = () => typeof window !== 'undefined' && Boolean(window.Sk?.builtinFiles);

// write(text): output aaya. ask(prompt): input() ka jawab, Promise. signal: AbortSignal, rokne ke liye.
export async function runPython(code, { write, ask, signal }) {
  if (busy) throw new Error('BUSY');
  busy = true;
  try {
    const Sk = await load();
    signal?.throwIfAborted();
    const stopped = () => { if (signal?.aborted) throw new Error('STOPPED'); };
    let size = 0;
    Sk.configure({
      __future__: Sk.python3,
      output: s => { size += s.length; if (size > 60000) throw new Error('TOO_MUCH'); write(s); },
      read: f => { const t = Sk.builtinFiles.files[f]; if (t === undefined) throw new Error(`File not found: '${f}'`); return t; },
      inputfun: q => new Promise((ok, no) => {
        const cancel = () => no(new Error('STOPPED'));
        signal?.addEventListener('abort', cancel, { once: true });
        ask(q).then(v => { signal?.removeEventListener('abort', cancel); Sk.execStart = Date.now(); ok(v); }, no);
      }),
      inputfunTakesPrompt: true, execLimit: LIMIT, yieldLimit: 60
    });
    Sk.execStart = Date.now();
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true), { '*': stopped });
  } finally { busy = false; }
}

const HELP = {
  NameError: ['Ye naam Python ko nahi pata. Spelling dekho, ya text hai to quotes lagao.', 'Python does not know this name. Check the spelling, or add quotes if it is text.'],
  SyntaxError: ['Likhne ke tareeke mein galti. ‹:›, quotes ya bracket dekho, is line par ya upar wali par.', 'Something is written wrongly. Check for a missing ‹:›, quote or bracket on this line or the one above.'],
  IndentationError: ['Space ki galti. Block ke andar ki har line 4 space andar honi chahiye.', 'Spacing problem. Every line inside a block needs 4 spaces.'],
  TypeError: ['Galat type saath mein use hui, jaise text + number, ya function ne kuch return nahi kiya.', 'Types that do not go together, such as text + number, or a function that returned nothing.'],
  ValueError: ['Type sahi hai par value nahi chalegi, jaise ‹int("abc")›.', 'The type is right but the value does not work, such as ‹int("abc")›.'],
  IndexError: ['List mein itne items nahi hain. Ginti 0 se shuru hoti hai.', 'The list does not have that many items. Counting starts at 0.'],
  KeyError: ['Dictionary mein ye key nahi hai. ‹.get()› use karo.', 'This key is not in the dictionary. Use ‹.get()›.'],
  ZeroDivisionError: ['0 se divide nahi hota. Pehle check karo.', 'You cannot divide by 0. Check first.'],
  AttributeError: ['Is type ke paas ye method nahi hai. Spelling dekho.', 'This type has no such method. Check the spelling.'],
  UnboundLocalError: ['Function ke andar variable ko value dene se pehle use kiya.', 'The variable was used inside the function before it had a value.'],
  TimeLimitError: ['Code 20 second mein khatam nahi hua. Shayad loop kabhi nahi ruk raha.', 'The code did not finish in 20 seconds. A loop may never be ending.'],
  RecursionError: ['Function khud ko bulata hi ja raha hai. Base case dekho.', 'The function keeps calling itself. Check the base case.'],
  NotImplementedError: ['Ye library browser wale Python mein nahi hai. Ise apne computer par chalao.', 'This library is not in the browser version of Python. Run it on your own computer.'],
  ImportError: ['Ye library browser wale Python mein nahi hai. NumPy jaisi libraries apne computer par chalao.', 'This library is not in the browser version of Python. Run libraries like NumPy on your own computer.']
};

// Error ko { msg, help } mein badlo. msg: string ya [hi, en].
export function explain(err) {
  let m = String(err?.toString ? err.toString() : err);
  if (/STOPPED|AbortError|aborted/.test(m)) return { msg: ['Rok diya.', 'Stopped.'], soft: true };
  if (/BUSY/.test(m)) return { msg: ['Doosra program abhi chal raha hai. Pehle use poora hone do.', 'Another program is still running. Let it finish first.'], soft: true };
  if (/TOO_MUCH/.test(m)) return { msg: ['Bahut zyada output, isliye rok diya. Loop dekho.', 'Too much output, so it was stopped. Check your loop.'] };
  if (/^Error: LOAD$/.test(m)) return { msg: ['Python load nahi hua. Internet dekho aur dobara Run dabao.', 'Python did not load. Check your internet and press Run again.'] };
  if (/bad token|bad input|EOF|unindent/i.test(m) && !/^\w*(Name|Type|Value)Error/.test(m)) m = m.replace(/^\w+:/, 'SyntaxError:');
  if (/Maximum call stack|too much recursion/i.test(m)) m = 'RecursionError: maximum recursion depth exceeded';
  if (/^TimeLimitError/.test(m)) m = 'TimeLimitError: stopped';
  if (/No module named/.test(m)) m = m.replace(/^\w+:/, 'ImportError:');
  return { msg: m.replace(/ on line (\d+)$/, ' (line $1)'), help: HELP[m.match(/^\w+/)?.[0]] };
}

/* ---- practice checker ---- */
const norm = s => s.replace(/[ \t]+$/gm, '').trim();

// null = sab sahi. Warna { inp, want, got } ya { miss }.
export async function checkTask(task, code, signal) {
  const go = async c => { let o = ''; await runPython(c, { write: s => { o += s; }, ask: () => Promise.resolve(''), signal }); return norm(o); };
  if (task.tests) {
    const calls = task.tests.map(t => `\nprint("@@T" + repr(${t[0]}))`).join('');
    const got = (await go(code + '\n' + calls)).split('\n').filter(l => l.startsWith('@@T')).map(l => l.slice(3));
    for (const [i, [inp, want]] of task.tests.entries()) if (got[i] !== want) return { inp, want, got: got[i] };
    return null;
  }
  for (const [vars, want] of task.vars || [[{}, task.out]]) {
    let c = code;
    for (const k in vars) {
      const rx = new RegExp(`^${k}\\s*=(?!=)[^\\n]*`, 'm');
      if (!rx.test(c)) return { miss: `${k} = ${vars[k]}` };
      c = c.replace(rx, () => `${k} = ${vars[k]}`);
    }
    const got = await go(c);
    if (got !== want) return { inp: Object.entries(vars).map(([k, v]) => `${k} = ${v}`).join(', '), want, got };
  }
  return null;
}
