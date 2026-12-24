'use client';
// Live figures. Each FIGS[name](box) draws into box; components/Figure.jsx mounts and removes it.
// AI figures run the real Nanha GPT from lib/nanogpt.js.
import { Nano } from './nanogpt';
import { getState, subscribe } from './store';
import { esc, pick, say, two } from './text';

export const FIGS = {};
const F = FIGS,
  $ = (s, r) => r.querySelector(s),
  $$ = (s, r) => [...r.querySelectorAll(s)];
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const slider = (id, lab, min, max, step, val) =>
  `<label class="sl"><span>${lab}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><output></output></label>`;
let uid = 0;
const fit = (el, draw) => {
  let w = -1;
  const ro = new ResizeObserver(() => {
    if (!el.isConnected) return ro.disconnect();
    if (el.clientWidth !== w) {
      w = el.clientWidth;
      draw();
    }
  });
  ro.observe(el);
  w = el.clientWidth;
  draw();
}; // redraw only when the width changes
const T = (x, y, s, a = '') => `<text x="${x}" y="${y}" ${a}>${esc(s)}</text>`;
const L = t => t[getState().lang === 'hi' ? 0 : 1];
const onLang = (box, f) => {
  let was = getState().lang;
  const off = subscribe(() => {
    if (!box.isConnected) return off();
    if (getState().lang !== was) {
      was = getState().lang;
      f();
    }
  });
}; // figures with language inside SVG

/* ---------- X-ray of one prediction ---------- */
F.xray = box => {
  const PRE = ['riya roz garam chai', 'main roz python', 'aasman neela', 'suraj poorab se', 'hum shaam cricket'];
  let words = PRE[0].split(' '),
    step = 0,
    timer = 0,
    chosen = null;
  box.className = 'fig xray';
  box.innerHTML = `<div class="chips">${PRE.map((p, i) => `<button data-p="${i}">${p}</button>`).join('')}</div>
<div class="stage"><svg class="net" role="img" aria-label="Tokens, vectors and attention inside Nanha GPT"></svg><div class="pr"></div></div>
<p class="cap" aria-live="polite"></p>
<div class="ctl"><button class="go nx">${say('Agla step', 'Next step')}</button><button class="au"></button><span class="dots">${'<i></i>'.repeat(5)}</span></div>`;
  const svg = $('.net', box),
    cap = $('.cap', box),
    pr = $('.pr', box);
  const SAY = [
    [
      '<b>1. Tokens.</b> Text ko tukdon mein toda. Har tukde ka ek number hai. Model sirf numbers dekhta hai.',
      '<b>1. Tokens.</b> The text is split into pieces, each with a number. Numbers are all the model sees.'
    ],
    [
      '<b>2. Vectors.</b> Har token 48 numbers ban gaya. Har tile ek number hai: laal plus, neela minus.',
      '<b>2. Vectors.</b> Each token becomes 48 numbers. Every tile is one number: red is plus, blue is minus.'
    ],
    [
      '<b>3. Attention.</b> Aakhri token peeche dekhta hai: kaun kaam ka hai? Moti line = zyada dhyaan.',
      '<b>3. Attention.</b> The last token looks back: who matters? A thicker line means more attention.'
    ],
    [
      '<b>4. Chances.</b> Poori vocabulary ke 173 shabdon ko chance mila. Ye sabse upar wale hain.',
      '<b>4. Chances.</b> All 173 words in the vocabulary get a chance. These are the top ones.'
    ],
    [
      '<b>5. Chuno aur jodo.</b> Shabd text mein jud gaya. Ab yehi sab phir se. Poora jawab aise hi banta hai.',
      '<b>5. Pick and append.</b> The word joins the text, and it all repeats. That is how a whole answer is made.'
    ]
  ];
  function draw() {
    const W = svg.clientWidth || 600,
      max = W < 420 ? 4 : W < 560 ? 6 : 7,
      ids = words.map(w => Nano.ix[w]),
      out = Nano.run(ids);
    const from = Math.max(0, words.length - max),
      vis = words.slice(from),
      n = vis.length,
      cw = Math.min(104, (W - 8) / n),
      x0 = (W - cw * n) / 2,
      H = 330;
    svg.setAttribute('height', H);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const cols = 4,
      c = Math.min(14, (cw - 14) / cols),
      vecs = step >= 2 ? out.last : out.first,
      ty = 112;
    let o = '';
    if (step >= 2) {
      const last = words.length - 1,
        w = Array.from(
          { length: words.length },
          (_, j) => out.att[1].reduce((a, h) => a + h[last][j], 0) / Nano.N.heads
        ),
        xe = x0 + cw * (n - 0.5);
      for (let j = from; j < last; j++) {
        const xs = x0 + cw * (j - from + 0.5),
          h = 24 + Math.min(70, (xe - xs) * 0.28);
        o +=
          `<path d="M${xe} ${ty - 4}C${xe} ${ty - h},${xs} ${ty - h},${xs} ${ty - 4}" fill="none" stroke="var(--xp)" stroke-width="${(1 + w[j] * 14).toFixed(1)}" stroke-linecap="round" opacity="${(0.35 + w[j]).toFixed(2)}"/>` +
          T(xs, 20, Math.round(w[j] * 100) + '%', 'text-anchor="middle" class="pc"');
      }
    }
    vis.forEach((w, k) => {
      const x = x0 + cw * k,
        isNew = chosen !== null && k === n - 1 && step === 4;
      o +=
        `<rect x="${x + 4}" y="${ty}" width="${cw - 8}" height="46" rx="9" fill="${isNew ? 'var(--tom)' : '#fff'}"/>` +
        T(
          x + cw / 2,
          ty + 21,
          w,
          `text-anchor="middle" class="w"${w.length * 8.4 > cw - 14 ? ` textLength="${cw - 14}" lengthAdjust="spacingAndGlyphs"` : ''}`
        ) +
        T(x + cw / 2, ty + 38, 'id ' + Nano.ix[w], 'text-anchor="middle" class="id"');
      if (step >= 1) {
        const v = vecs[from + k],
          m = Math.max(...Array.from(v, Math.abs)),
          gx = x + (cw - cols * c) / 2;
        for (let i = 0; i < 48; i++) {
          const a = Math.min(1, (Math.abs(v[i]) / m) * 1.5),
            r = [0, 90, 180, 270][(i * 7 + (i >> 2)) % 4],
            cx = gx + (i % cols) * c,
            cy = ty + 56 + (i >> 2) * 13;
          o += `<path transform="translate(${cx.toFixed(1)} ${cy}) scale(${(c / 14).toFixed(2)} .93) rotate(${r} 6.5 6.5)" d="M0 0H13A13 13 0 0 1 0 13Z" fill="${v[i] > 0 ? 'var(--tom)' : 'var(--xb)'}" opacity="${(0.12 + a * 0.88).toFixed(2)}"/>`;
        }
      }
    });
    svg.innerHTML = o;
    const show = step >= 3,
      tp = step === 4 ? chosen.top : Nano.top(out.logits, 6);
    pr.innerHTML = tp
      .map(
        t =>
          `<div class="b${step === 4 && t.w === chosen.w ? ' on' : ''}"><span>${show ? esc(t.w) : '?'}</span><i style="width:${show ? Math.max(1.5, t.p * 100) : 0}%"></i><em>${show ? (t.p * 100).toFixed(t.p < 0.1 ? 1 : 0) + '%' : ''}</em></div>`
      )
      .join('');
    cap.innerHTML = two(SAY[step]);
    $$('.dots i', box).forEach((d, i) => (d.className = i <= step ? 'on' : ''));
    $('.au', box).innerHTML = timer ? say('Roko', 'Pause') : say('Apne aap chalao', 'Auto play');
  }
  function next() {
    if (step === 3) {
      const o = Nano.run(words.map(w => Nano.ix[w]));
      chosen = { top: Nano.top(o.logits, 6) };
      chosen.w = Nano.V[Nano.choose(o.logits, 0.7, 6)];
      words = [...words, chosen.w];
      step = 4;
    } else if (step === 4) {
      chosen = null;
      if (words.at(-1) === '.' || words.length > 14) {
        words = pick(PRE).split(' ');
        step = 0;
      } else step = 2;
    } else step++;
    draw();
  }
  const stop = () => {
    clearInterval(timer);
    timer = 0;
  };
  $('.nx', box).onclick = () => {
    stop();
    next();
  };
  $('.au', box).onclick = () => {
    if (timer) {
      stop();
      draw();
      return;
    }
    timer = setInterval(() => (box.isConnected && !box.closest('[hidden]') ? next() : (stop(), draw())), 1700);
    next();
  };
  $$('[data-p]', box).forEach(
    b =>
      (b.onclick = () => {
        stop();
        words = PRE[b.dataset.p].split(' ');
        step = 0;
        chosen = null;
        draw();
      })
  );
  step = 3;
  fit(svg, draw);
};

/* ---------- attention explorer ---------- */
F.attn = box => {
  let layer = 1,
    head = 0,
    q = -1;
  const id = 'at' + ++uid;
  box.className = 'fig';
  box.innerHTML = `<div class="row"><input id="${id}" value="riya roz garam chai" aria-label="Sentence" autocomplete="off"><div class="seg ly"><button>Layer 1</button><button>Layer 2</button></div><div class="seg hd"><button>Head 1</button><button>Head 2</button><button>Head 3</button></div></div><p class="note"></p><div class="toks"></div><svg class="mx" role="img" aria-label="Attention matrix"></svg><p class="next"></p>`;
  const inp = $('input', box),
    svg = $('svg', box);
  {
    const a = Nano.run(Nano.encode(inp.value).ids).att;
    let m = -1;
    a.forEach((l, i) =>
      l.forEach((h, j) => {
        if (h.at(-1)[0] > m) {
          m = h.at(-1)[0];
          layer = i;
          head = j;
        }
      })
    );
  } // start on the head that looks at "riya" the most
  function draw() {
    const e = Nano.encode(inp.value),
      ids = e.ids.slice(0, 10);
    if (!ids.length) return;
    const o = Nano.run(ids),
      A = o.att[layer][head],
      Q = q < 0 || q >= ids.length ? ids.length - 1 : q;
    $('.note', box).innerHTML = e.unknown.length
      ? say('Ye shabd Nanha GPT ko nahi aate: ', 'Nanha GPT does not know: ') + esc(e.unknown.join(', '))
      : say('Kisi shabd ko dabao: wo kis ko dekh raha hai?', 'Tap a word: who is it looking at?');
    $('.toks', box).innerHTML = ids
      .map(
        (t, i) =>
          `<button data-i="${i}" class="${i === Q ? 'q' : ''}" style="--a:${i <= Q ? A[Q][i].toFixed(2) : 0}"><b>${esc(Nano.V[t])}</b><i></i><small>${i > Q ? '-' : Math.round(A[Q][i] * 100) + '%'}</small></button>`
      )
      .join('');
    $$('.toks button', box).forEach(
      b =>
        (b.onclick = () => {
          q = +b.dataset.i;
          draw();
        })
    );
    const W = svg.clientWidth || 500,
      n = ids.length,
      lab = 74,
      c = Math.min(44, (W - lab - 4) / n),
      H = c * n + 28;
    svg.setAttribute('height', H);
    svg.innerHTML = ids
      .map(
        (t, i) =>
          T(lab - 8, 28 + c * i + c / 2 + 5, Nano.V[t], 'text-anchor="end"') +
          (c > 30 ? T(lab + c * i + c / 2, 18, Nano.V[t].slice(0, Math.floor(c / 8)), 'text-anchor="middle"') : '') +
          ids
            .map(
              (_, j) =>
                `<rect x="${lab + c * j + 1}" y="${29 + c * i}" width="${c - 2}" height="${c - 2}" rx="4" fill="${j > i ? 'var(--line)' : 'var(--tom)'}" opacity="${j > i ? 0.35 : (0.06 + A[i][j] * 0.94).toFixed(2)}"/>`
            )
            .join('')
      )
      .join('');
    const tp = Nano.top(o.logits, 3);
    $('.next', box).innerHTML =
      say('Agla shabd: ', 'Next word: ') + tp.map(t => `<b>${esc(t.w)}</b> ${Math.round(t.p * 100)}%`).join(', ');
    $$('.ly button', box).forEach((b, i) => b.setAttribute('aria-pressed', i === layer));
    $$('.hd button', box).forEach((b, i) => b.setAttribute('aria-pressed', i === head));
  }
  inp.oninput = () => {
    q = -1;
    draw();
  };
  $$('.ly button', box).forEach(
    (b, i) =>
      (b.onclick = () => {
        layer = i;
        draw();
      })
  );
  $$('.hd button', box).forEach(
    (b, i) =>
      (b.onclick = () => {
        head = i;
        draw();
      })
  );
  fit(svg, draw);
};

/* ---------- embedding map ---------- */
F.embed = box => {
  const W0 = [
    'chai',
    'coffee',
    'juice',
    'doodh',
    'roti',
    'chawal',
    'dosa',
    'python',
    'maths',
    'film',
    'radio',
    'website',
    'riya',
    'zoya',
    'rani',
    'aman',
    'rahul',
    'raja',
    'main',
    'tum',
    'hum',
    'peeta',
    'peeti',
    'peete',
    'padhta',
    'padhti',
    'padhte',
    'dekhta',
    'dekhti',
    'dekhte',
    'garam',
    'thanda',
    'nayi',
    'roz',
    'subah',
    'shaam'
  ].filter(w => w in Nano.ix);
  const vs = W0.map(w => Array.from(Nano.vec(w))),
    mean = vs[0].map((_, i) => vs.reduce((a, v) => a + v[i], 0) / vs.length),
    C = vs.map(v => v.map((a, i) => a - mean[i]));
  const pc = prev => {
    let u = C[0].map((_, i) => Math.sin(i * 1.7 + 1));
    for (let k = 0; k < 80; k++) {
      if (prev) {
        const s = u.reduce((a, b, i) => a + b * prev[i], 0);
        u = u.map((a, i) => a - s * prev[i]);
      }
      const p = C.map(v => v.reduce((a, b, i) => a + b * u[i], 0));
      u = u.map((_, i) => C.reduce((a, v, j) => a + v[i] * p[j], 0));
      const m = Math.hypot(...u);
      u = u.map(a => a / m);
    }
    return u;
  };
  const u1 = pc(),
    u2 = pc(u1),
    P = C.map(v => [v.reduce((a, b, i) => a + b * u1[i], 0), v.reduce((a, b, i) => a + b * u2[i], 0)]);
  const cos = (a, b) => {
    let s = 0,
      x = 0,
      y = 0;
    for (let i = 0; i < a.length; i++) {
      s += a[i] * b[i];
      x += a[i] ** 2;
      y += b[i] ** 2;
    }
    return s / Math.sqrt(x * y);
  };
  let sel = W0.indexOf('riya');
  box.className = 'fig';
  box.innerHTML = `<svg class="map" height="400" role="group" aria-label="Embedding map"></svg><p class="nb"></p>`;
  const svg = $('svg', box);
  function draw() {
    const W = svg.clientWidth || 600,
      H = 400,
      xs = P.map(p => p[0]),
      ys = P.map(p => p[1]),
      sc = (v, a, lo, hi) => lo + ((v - Math.min(...a)) / (Math.max(...a) - Math.min(...a))) * (hi - lo);
    const pos = P.map(p => [sc(p[0], xs, 40, W - 40), sc(p[1], ys, 22, H - 18)]);
    for (let k = 0; k < 160; k++)
      for (let i = 0; i < pos.length; i++)
        for (let j = 0; j < i; j++) {
          const dx = pos[i][0] - pos[j][0],
            dy = pos[i][1] - pos[j][1],
            ox = (W0[i].length + W0[j].length) * 4 + 12 - Math.abs(dx),
            oy = 24 - Math.abs(dy);
          if (ox > 0 && oy > 0) {
            const s = ((dy < 0 ? -1 : 1) * oy) / 4,
              t = ((dx < 0 ? -1 : 1) * ox) / 14;
            pos[i][1] += s;
            pos[j][1] -= s;
            pos[i][0] += t;
            pos[j][0] -= t;
          }
        }
    pos.forEach((p, i) => {
      const h = W0[i].length * 4 + 8;
      p[0] = Math.max(h, Math.min(W - h, p[0]));
      p[1] = Math.max(14, Math.min(H - 12, p[1]));
    });
    const near = W0.map((w, i) => [i, cos(vs[sel], vs[i])])
        .filter(a => a[0] !== sel)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5),
      N = new Set(near.map(a => a[0]));
    svg.innerHTML =
      near
        .map(
          ([i]) =>
            `<line x1="${pos[sel][0]}" y1="${pos[sel][1]}" x2="${pos[i][0]}" y2="${pos[i][1]}" stroke="var(--tom)" stroke-width="2"/>`
        )
        .join('') +
      W0.map((w, i) => [w, i])
        .sort((a, b) => (a[1] === sel ? 2 : N.has(a[1]) ? 1 : 0) - (b[1] === sel ? 2 : N.has(b[1]) ? 1 : 0))
        .map(
          ([w, i]) =>
            `<g data-i="${i}" tabindex="0" role="button" aria-label="${w}" class="pt${i === sel ? ' sel' : N.has(i) ? ' nr' : ''}"><rect x="${pos[i][0] - w.length * 4 - 7}" y="${pos[i][1] - 12}" width="${w.length * 8 + 14}" height="24" rx="12"/>${T(pos[i][0], pos[i][1] + 5, w, 'text-anchor="middle"')}</g>`
        )
        .join('');
    $('.nb', box).innerHTML =
      `<b>${W0[sel]}</b> ${say('ke sabse paas: ', 'is closest to: ')}` +
      near.map(([i, c]) => `${W0[i]} (${c.toFixed(2)})`).join(', ');
    $$('[data-i]', svg).forEach(g => {
      g.onclick = () => {
        sel = +g.dataset.i;
        draw();
      };
      g.onkeydown = e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          sel = +g.dataset.i;
          draw();
          $(`[data-i="${sel}"]`, svg).focus();
        }
      };
    });
  }
  fit(svg, draw);
};

/* ---------- sampling ---------- */
F.sample = box => {
  const PRE = ['main subah', 'riya roz', 'ladka raat', 'hum'];
  let words = PRE[0].split(' '),
    timer = 0;
  const a = 'tp' + ++uid,
    b = 'tk' + uid;
  box.className = 'fig';
  box.innerHTML = `<div class="chips">${PRE.map((p, i) => `<button data-p="${i}">${p}</button>`).join('')}</div><p class="sent"></p><div class="pr big"></div>${slider(a, 'Temperature', 0.1, 2, 0.1, 1)}${slider(b, 'Top-k', 1, 40, 1, 40)}<div class="ctl"><button class="go one">${say('Ek shabd chuno', 'Pick one word')}</button><button class="all">${say('Poora likho', 'Write it all')}</button></div>`;
  const t = $('#' + a, box),
    k = $('#' + b, box);
  function draw() {
    const o = Nano.run(words.map(w => Nano.ix[w])),
      tp = Nano.top(o.logits, +k.value, +t.value),
      s = tp.reduce((x, y) => x + y.p, 0);
    $('.sent', box).innerHTML =
      words.map((w, i) => `<span${i === words.length - 1 ? ' class="hot"' : ''}>${esc(w)}</span>`).join(' ') + ' ___';
    $('.pr', box).innerHTML = Array.from({ length: 8 }, (_, i) => tp[i])
      .map(x =>
        x
          ? `<div class="b"><span>${esc(x.w)}</span><i style="width:${Math.max(1, (x.p / s) * 100)}%"></i><em>${((x.p / s) * 100).toFixed(1)}%</em></div>`
          : '<div class="b"><span>-</span><i></i><em>0%</em></div>'
      )
      .join('');
    t.nextElementSibling.textContent = (+t.value).toFixed(1);
    k.nextElementSibling.textContent = k.value;
    return o;
  }
  const one = () => {
    if (words.at(-1) === '.' || words.length > 20) words = words.slice(0, 2);
    const o = draw();
    words.push(Nano.V[Nano.choose(o.logits, +t.value, +k.value)]);
    draw();
  };
  $('.one', box).onclick = () => {
    clearInterval(timer);
    one();
  };
  $('.all', box).onclick = () => {
    clearInterval(timer);
    words = words.slice(0, 2);
    draw();
    timer = setInterval(() => {
      one();
      if (words.at(-1) === '.' || words.length > 14 || !box.isConnected) clearInterval(timer);
    }, 350);
  };
  t.oninput = k.oninput = draw;
  $$('[data-p]', box).forEach(
    x =>
      (x.onclick = () => {
        clearInterval(timer);
        words = PRE[x.dataset.p].split(' ');
        draw();
      })
  );
  draw();
};

/* ---------- base vs chat model ---------- */
F.basechat = box => {
  const Q = [
    'python kya hai ?',
    'tum kaun ho ?',
    'chai kaise banate hain ?',
    'japan ki rajdhani kya hai ?',
    'suraj kahan se nikalta hai ?',
    'aam kahan se nikalta hai ?',
    'mujhe bhookh lagi hai'
  ];
  let run = 0;
  const id = 'bc' + ++uid;
  box.className = 'fig';
  box.innerHTML = `<div class="chips">${Q.map((p, i) => `<button data-p="${i}">${p}</button>`).join('')}</div><form class="row"><input id="${id}" value="${Q[0]}" aria-label="Question" autocomplete="off"><button class="go">${say('Pucho', 'Ask')}</button></form><p class="note"></p><div class="duo"><div><h3>${say('Sirf pretrained', 'Pretrained only')}</h3><p class="o0"></p></div><div><h3>${say('Chat ke liye tuned', 'Tuned for chat')}</h3><p class="o1"></p></div></div>`;
  const inp = $('input', box);
  async function ask() {
    const me = ++run,
      e = Nano.encode(inp.value);
    $('.note', box).innerHTML = e.unknown.length
      ? say('Iski vocabulary mein nahi, chhod diye: ', 'Not in its vocabulary, skipped: ') + esc(e.unknown.join(', '))
      : '';
    if (!e.ids.length) return;
    const st = [e.ids.slice(-14), [1, ...e.ids.slice(-14), 2]],
      out = [[], []],
      end = [0, 0];
    for (let n = 0; n < 14; n++) {
      for (const m of [0, 1]) {
        if (end[m]) continue;
        const o = Nano.run(st[m].slice(-32), m ? 'chat' : 'base'),
          k = Nano.choose(o.logits, m ? 0.3 : 0.6, 5);
        if (k === 3) {
          end[m] = 1;
          continue;
        }
        st[m].push(k);
        out[m].push(Nano.V[k]);
        $('.o' + m, box).textContent = out[m].join(' ').replace(/ ([.?!])/g, '$1');
      }
      if (!calm()) await new Promise(r => setTimeout(r, 130));
      if (me !== run || !box.isConnected) return;
    }
  }
  $('form', box).onsubmit = e => {
    e.preventDefault();
    ask();
  };
  $$('[data-p]', box).forEach(
    b =>
      (b.onclick = () => {
        inp.value = Q[b.dataset.p];
        ask();
      })
  );
  ask();
};

/* ---------- BPE ---------- */
F.bpe = box => {
  const a = 'bt' + ++uid,
    b = 'bm' + uid;
  box.className = 'fig';
  box.innerHTML = `<input id="${a}" value="chai chaiwala chalo chalta chaand chai" aria-label="Text" autocomplete="off">${slider(b, 'Merges', 0, 24, 1, 6)}<div class="bp"></div><p class="note"></p>`;
  const inp = $('#' + a, box),
    m = $('#' + b, box);
  function draw() {
    let ws = inp.value
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 30)
        .map(w => [...w]),
      log = [];
    const start = ws.flat().length;
    for (let s = 0; s < +m.value; s++) {
      const c = new Map();
      for (const w of ws)
        for (let i = 0; i + 1 < w.length; i++) {
          const k = w[i] + '\u0001' + w[i + 1];
          c.set(k, (c.get(k) || 0) + 1);
        }
      const best = [...c].sort((x, y) => y[1] - x[1])[0];
      if (!best || best[1] < 2) break;
      const [x, y] = best[0].split('\u0001');
      log.push(`${x}+${y}`);
      ws = ws.map(w => {
        const o = [];
        for (let i = 0; i < w.length; i++)
          if (w[i] === x && w[i + 1] === y) {
            o.push(x + y);
            i++;
          } else o.push(w[i]);
        return o;
      });
    }
    m.nextElementSibling.textContent = log.length;
    const hue = {};
    let h = 0;
    $('.bp', box).innerHTML = ws
      .map(
        w =>
          `<span>${w
            .map(t => {
              hue[t] ??= h++ % 3;
              return `<b class="h${t.length > 1 ? hue[t] : 'x'}">${esc(t)}</b>`;
            })
            .join('')}</span>`
      )
      .join('');
    $('.note', box).innerHTML =
      say(`${start} akshar, ab ${ws.flat().length} tokens. `, `${start} letters, now ${ws.flat().length} tokens. `) +
      (log.length ? say('Jodiyan: ', 'Merges: ') + esc(log.join(', ')) : '');
  }
  inp.oninput = m.oninput = draw;
  draw();
};

/* ---------- model sizes ---------- */
F.sizes = box => {
  const D = [
    ['Nanha GPT', 66480, '66 thousand'],
    ['GPT-2', 124e6, '124 million'],
    ['GPT-2 XL', 1.5e9, '1.5 billion'],
    ['GPT-3', 175e9, '175 billion'],
    ['Llama 3.1', 405e9, '405 billion']
  ];
  box.className = 'fig';
  box.innerHTML = `<div class="pr big">${D.map(([n, v, l], i) => `<div class="b${i ? '' : ' on'}"><span>${n}</span><i style="width:${((Math.log10(v) - 3.5) / 8.3) * 100}%"></i><em>${l}</em></div>`).join('')}</div><p class="note">${say('Parameters. Har baar 10 guna badhne par bar barabar lambi hoti hai (log scale), warna Nanha GPT dikhta hi nahi.', 'Parameters. The bar grows equally for each 10 times (a log scale); otherwise Nanha GPT would be invisible.')}</p>`;
};

/* ---------- vectors ---------- */
F.vec = box => {
  const v = [
    [3, 1],
    [1, 3]
  ];
  box.className = 'fig';
  box.innerHTML = `<svg height="320" role="group" aria-label="Two arrows"></svg><p class="nb"></p>`;
  const svg = $('svg', box);
  let drag = -1;
  const geo = () => {
    const W = svg.clientWidth || 500;
    return { W, o: [W / 2, 160], u: 36 };
  };
  function draw() {
    const { W, o, u } = geo(),
      XY = p => [o[0] + p[0] * u, o[1] - p[1] * u];
    let g = '';
    for (let i = -Math.floor(W / 2 / u); i <= W / 2 / u; i++)
      g += `<path d="M${o[0] + i * u} 0V320" stroke="var(--line)" stroke-width="${i ? 1 : 2}"/>`;
    for (let i = -4; i <= 4; i++)
      g += `<path d="M0 ${o[1] + i * u}H${W}" stroke="var(--line)" stroke-width="${i ? 1 : 2}"/>`;
    svg.innerHTML =
      g +
      v
        .map((p, i) => {
          const [x, y] = XY(p),
            c = i ? 'var(--cob)' : 'var(--tom)';
          return (
            `<path d="M${o[0]} ${o[1]}L${x} ${y}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle data-i="${i}" cx="${x}" cy="${y}" r="13" fill="${c}" tabindex="0" role="button" aria-label="${'ab'[i]}: ${p}" style="cursor:grab"/>` +
            T(x + 18, y - 10, 'ab'[i], 'class="bigt"')
          );
        })
        .join('');
    const dot = v[0][0] * v[1][0] + v[0][1] * v[1][1],
      m = Math.hypot(...v[0]) * Math.hypot(...v[1]),
      c = m ? dot / m : 0;
    $('.nb', box).innerHTML =
      `a = [${v[0]}], b = [${v[1]}]<br>a · b = ${v[0][0]}×${v[1][0]} + ${v[0][1]}×${v[1][1]} = <b>${+dot.toFixed(2)}</b>, cosine = <b>${c.toFixed(2)}</b>. ` +
      (c > 0.7
        ? say('Kaafi sehmat.', 'Mostly agree.')
        : c < -0.3
          ? say('Ulte.', 'Opposed.')
          : Math.abs(c) < 0.15
            ? say('Koi lena-dena nahi.', 'Unrelated.')
            : say('Thode sehmat.', 'Partly agree.'));
    $$('circle', svg).forEach(
      e =>
        (e.onkeydown = k => {
          const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[k.key];
          if (!d) return;
          k.preventDefault();
          const i = +e.dataset.i;
          v[i] = [v[i][0] + d[0] * 0.5, v[i][1] + d[1] * 0.5];
          draw();
          $(`[data-i="${i}"]`, svg).focus();
        })
    );
  }
  svg.style.touchAction = 'pan-y';
  svg.addEventListener('pointerdown', e => {
    if (e.target.dataset?.i !== undefined) {
      drag = +e.target.dataset.i;
      svg.setPointerCapture(e.pointerId);
      e.preventDefault();
    }
  });
  svg.addEventListener(
    'touchstart',
    e => {
      if (e.target.dataset?.i !== undefined) e.preventDefault();
    },
    { passive: false }
  );
  svg.addEventListener('pointermove', e => {
    if (drag < 0) return;
    const r = svg.getBoundingClientRect(),
      { W, o, u } = geo(),
      lim = (W / 2 - 16) / u,
      cl = (a, m) => Math.max(-m, Math.min(m, Math.round(a * 2) / 2));
    v[drag] = [cl((e.clientX - r.left - o[0]) / u, Math.floor(lim)), cl((o[1] - e.clientY + r.top) / u, 4)];
    draw();
  });
  for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, () => (drag = -1));
  fit(svg, draw);
};

/* ---------- curves: tangent, descent, overfit, big-O ---------- */
F.tangent = box => {
  const a = 'tg' + ++uid;
  box.className = 'fig';
  box.innerHTML = `<svg height="300" role="img" aria-label="Curve and its slope"></svg>${slider(a, 'x', -3, 3, 0.1, 1.5)}<p class="nb"></p>`;
  const svg = $('svg', box),
    r = $('input', box);
  const draw = () => {
    const W = svg.clientWidth || 500,
      x = +r.value,
      X = v => W / 2 + (v * W) / 7,
      Y = v => 270 - v * 26,
      m = 2 * x;
    let d = '';
    for (let i = -3.3; i <= 3.31; i += 0.1) d += `${d ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(i * i).toFixed(1)}`;
    svg.innerHTML =
      `<path d="M0 ${Y(0)}H${W}M${W / 2} 0V300" stroke="var(--line)" stroke-width="2"/><path d="${d}" fill="none" stroke="var(--ink)" stroke-width="4"/><path d="M${X(x - 1.1)} ${Y(x * x - 1.1 * m)}L${X(x + 1.1)} ${Y(x * x + 1.1 * m)}" stroke="var(--tom)" stroke-width="5" stroke-linecap="round"/><circle cx="${X(x)}" cy="${Y(x * x)}" r="9" fill="var(--cob)"/>` +
      T(12, 22, 'y = x²', 'class="bigt"');
    r.nextElementSibling.textContent = x.toFixed(1);
    $('.nb', box).innerHTML =
      `x = ${x.toFixed(1)}, y = ${(x * x).toFixed(2)}, ${say('dhalaan', 'slope')} = 2x = <b>${m.toFixed(1)}</b>. ` +
      (Math.abs(m) < 0.15
        ? say('Sabse neeche, samtal.', 'The bottom: flat.')
        : m > 0
          ? say('Right jaoge to upar.', 'Going right climbs.')
          : say('Right jaoge to neeche.', 'Going right descends.'));
  };
  r.oninput = draw;
  fit(svg, draw);
};
F.descent = box => {
  const a = 'ds' + ++uid;
  let path = [-3],
    timer = 0;
  box.className = 'fig';
  box.innerHTML = `<svg height="300" role="img" aria-label="Ball rolling down a loss curve"></svg>${slider(a, 'Learning rate', 0.02, 1.1, 0.02, 0.1)}<p class="nb"></p><div class="ctl"><button class="go st">${say('Ek kadam', 'One step')}</button><button class="au">${say('20 kadam', '20 steps')}</button><button class="rs">${say('Phir se', 'Restart')}</button></div>`;
  const svg = $('svg', box),
    r = $('input', box),
    f = w => (w - 1) ** 2;
  const draw = () => {
    const W = svg.clientWidth || 500,
      X = v => W / 2 + (v * W) / 9,
      Y = v => 272 - Math.min(v, 22) * 13;
    let d = '';
    for (let i = -4.3; i <= 4.31; i += 0.1) d += `${d ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(f(i)).toFixed(1)}`;
    const w = path.at(-1),
      pts = path.filter(v => Math.abs(v) < 4.4);
    svg.innerHTML =
      `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="4"/><polyline points="${pts.map(v => X(v) + ',' + Y(f(v))).join(' ')}" fill="none" stroke="var(--tom)" stroke-width="2"/>${pts.map(v => `<circle cx="${X(v)}" cy="${Y(f(v))}" r="4" fill="var(--tom)"/>`).join('')}${Math.abs(w) < 4.4 ? `<circle cx="${X(w)}" cy="${Y(f(w)) - 9}" r="11" fill="var(--cob)"/>` : ''}` +
      T(12, 22, 'loss', 'class="bigt"');
    r.nextElementSibling.textContent = (+r.value).toFixed(2);
    $('.nb', box).innerHTML =
      say('kadam', 'step') +
      ` ${path.length - 1}: w = <b>${Math.abs(w) > 1e4 ? w.toExponential(1) : w.toFixed(3)}</b>, loss = <b>${f(w) > 1e5 ? f(w).toExponential(1) : f(w).toFixed(3)}</b> ` +
      (f(w) > 30
        ? say('Phat gaya! Learning rate kam karo.', 'It exploded! Lower the learning rate.')
        : f(w) < 0.001
          ? say('Pahunch gaye.', 'Arrived.')
          : '');
  };
  const step = () => {
    const w = path.at(-1);
    if (Math.abs(w) < 1e8) path.push(w - +r.value * 2 * (w - 1));
    draw();
  };
  $('.st', box).onclick = () => {
    clearInterval(timer);
    step();
  };
  $('.rs', box).onclick = () => {
    clearInterval(timer);
    path = [-3];
    draw();
  };
  $('.au', box).onclick = () => {
    clearInterval(timer);
    let n = 0;
    timer = setInterval(() => {
      step();
      if (++n >= 20 || !box.isConnected) clearInterval(timer);
    }, 160);
  };
  r.oninput = () => {
    clearInterval(timer);
    path = [-3];
    draw();
  };
  fit(svg, draw);
};
F.overfit = box => {
  const a = 'of' + ++uid,
    g = x => Math.sin(x * 2.6) * 0.8 + x * 0.3,
    no = [0.22, -0.3, 0.18, 0.32, -0.26, 0.1, -0.34, 0.28, -0.2, 0.3, -0.12],
    tr = no.map((n, i) => [-1 + i * 0.2, g(-1 + i * 0.2) + n]),
    va = [0.2, -0.15, -0.25, 0.12, 0.22, -0.2, 0.15, -0.1, 0.2, -0.22].map((n, i) => [
      -0.9 + i * 0.2,
      g(-0.9 + i * 0.2) + n
    ]);
  const basis = (x, n) => {
    const c = [1, x];
    for (let i = 2; i <= n; i++) c.push(2 * x * c[i - 1] - c[i - 2]);
    return c.slice(0, n + 1);
  };
  const solve = n => {
    const m = n + 1,
      A = Array.from({ length: m }, () => Array(m + 1).fill(0));
    for (const [x, y] of tr) {
      const b = basis(x, n);
      for (let i = 0; i < m; i++) {
        for (let j = 0; j < m; j++) A[i][j] += b[i] * b[j];
        A[i][m] += b[i] * y;
      }
    }
    for (let i = 0; i < m; i++) A[i][i] += 1e-9;
    for (let i = 0; i < m; i++) {
      let p = i;
      for (let k = i + 1; k < m; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k;
      [A[i], A[p]] = [A[p], A[i]];
      for (let k = 0; k < m; k++)
        if (k !== i) {
          const f = A[k][i] / A[i][i];
          for (let j = i; j <= m; j++) A[k][j] -= f * A[i][j];
        }
    }
    return A.map((r, i) => r[m] / r[i]);
  };
  const err = (w, d) =>
      d.reduce((s, [x, y]) => s + (basis(x, w.length - 1).reduce((t, b, i) => t + b * w[i], 0) - y) ** 2, 0) / d.length,
    all = Array.from({ length: 10 }, (_, i) => {
      const w = solve(i + 1);
      return { w, t: err(w, tr), v: err(w, va) };
    }),
    best = all.reduce((b, o, i) => (o.v < all[b].v ? i : b), 0);
  F.overfit.data = all;
  box.className = 'fig';
  box.innerHTML = `<svg height="300" role="img" aria-label="Curve fitted to points"></svg>${slider(a, say('Model ki taaqat', 'Model power'), 1, 10, 1, 3)}<div class="pr big"><div class="b"><span>${say('Train', 'Train')}</span><i></i><em></em></div><div class="b on"><span>${say('Naya data', 'New data')}</span><i></i><em></em></div></div><p class="nb"></p>`;
  const svg = $('svg', box),
    r = $('input', box);
  const draw = () => {
    const W = svg.clientWidth || 500,
      o = all[r.value - 1],
      X = v => W / 2 + (v * W) / 2.15,
      Y = v => 150 - v * 85;
    let d = '';
    for (let x = -1.03; x <= 1.031; x += 0.01) {
      const y = basis(x, +r.value).reduce((t, b, i) => t + b * o.w[i], 0);
      d += `${d ? 'L' : 'M'}${X(x).toFixed(1)} ${Math.max(-40, Math.min(340, Y(y))).toFixed(1)}`;
    }
    svg.innerHTML =
      `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="4"/>` +
      tr.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="7" fill="var(--soft)"/>`).join('') +
      va
        .map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="7" fill="none" stroke="var(--tom)" stroke-width="3"/>`)
        .join('');
    const M = Math.max(all[0].t, all[0].v);
    [o.t, o.v].forEach((e, i) => {
      const b = $$('.b', box)[i];
      $('i', b).style.width = Math.max(1, Math.min(100, (e / M) * 60)) + '%';
      $('em', b).textContent = e.toFixed(3);
    });
    r.nextElementSibling.textContent = r.value;
    $('.nb', box).innerHTML =
      +r.value < best
        ? say(
            'Abhi kamzor: pattern poora nahi pakda (underfit).',
            'Too weak: it has not caught the pattern (underfit).'
          )
        : +r.value === best + 1 || +r.value === best
          ? say('Achha santulan.', 'A good balance.')
          : say(
              'Rat raha hai: har bhare gole ke peeche mud raha hai, par khaali gole (naya data) chhoot rahe hain.',
              'Memorising: it bends to every filled dot but misses the hollow ones (new data).'
            );
  };
  r.oninput = draw;
  fit(svg, draw);
};
F.bigo = box => {
  const a = 'bo' + ++uid;
  box.className = 'fig';
  box.innerHTML = `${slider(a, 'n', 1, 6, 0.5, 3)}<div class="pr big"></div><p class="note">${say('Maana: computer 1 second mein 10 crore kadam karta hai. Bars log scale par hain.', 'Assumes 100 million steps a second. Bars are on a log scale.')}</p>`;
  const r = $('input', box),
    time = s =>
      s < 1e-3
        ? '< 1 ms'
        : s < 1
          ? (s * 1e3).toFixed(0) + ' ms'
          : s < 90
            ? s.toFixed(0) + ' s'
            : s < 5400
              ? (s / 60).toFixed(0) + ' min'
              : s < 172800
                ? (s / 3600).toFixed(1) + ' h'
                : (s / 86400).toFixed(0) + ' days';
  const draw = () => {
    const n = Math.round(10 ** r.value);
    r.nextElementSibling.textContent = n.toLocaleString('en-IN');
    $('.pr', box).innerHTML = [
      ['log n', Math.log2(n)],
      ['n', n],
      ['n log n', n * Math.log2(n)],
      ['n²', n * n]
    ]
      .map(
        ([l, v], i) =>
          `<div class="b${i === 3 ? ' on' : ''}"><span>O(${l})</span><i style="width:${Math.max(1, (Math.log10(v) / 12) * 100)}%"></i><em>${time(v / 1e8)}</em></div>`
      )
      .join('');
  };
  r.oninput = draw;
  draw();
};

/* ---------- one neuron ---------- */
F.neuron = box => {
  const i = ++uid;
  box.className = 'fig';
  box.innerHTML = `<div class="duo"><svg height="230" role="img" aria-label="A neuron with two inputs"></svg><canvas width="240" height="240" role="img" aria-label="Output for every input"></canvas></div>${slider('w1' + i, 'w1', -3, 3, 0.1, 1.2)}${slider('w2' + i, 'w2', -3, 3, 0.1, -0.8)}${slider('bb' + i, 'bias', -3, 3, 0.1, 0.3)}<p class="nb"></p>`;
  const svg = $('svg', box),
    cv = $('canvas', box),
    R = $$('input', box);
  const draw = () => {
    const [a, b, c] = R.map(r => +r.value),
      W = svg.clientWidth || 300,
      sg = z => 1 / (1 + Math.exp(-z));
    R.forEach(r => (r.nextElementSibling.textContent = (+r.value).toFixed(1)));
    const ln = (y, w) =>
        `<path d="M52 ${y}L${W * 0.55} 115" stroke="${w > 0 ? 'var(--tom)' : 'var(--cob)'}" stroke-width="${(1 + Math.abs(w) * 3.5).toFixed(1)}"/>`,
      z = a - b * 0.5 + c;
    svg.innerHTML =
      ln(50, a) +
      ln(180, b) +
      `<path d="M${W * 0.55} 115H${W - 40}" stroke="var(--ink)" stroke-width="3"/>` +
      [
        [36, 50, 'x1'],
        [36, 180, 'x2']
      ]
        .map(
          p =>
            `<circle cx="${p[0]}" cy="${p[1]}" r="24" fill="var(--pale)" stroke="var(--ink)" stroke-width="2"/>` +
            T(p[0], p[1] + 5, p[2], 'text-anchor="middle"')
        )
        .join('') +
      `<circle cx="${W * 0.55}" cy="115" r="38" fill="var(--ink)"/>` +
      T(W * 0.55, 121, 'Σ + b', 'text-anchor="middle" style="fill:var(--bg)"') +
      T(W - 34, 121, 'out');
    const g = cv.getContext('2d'),
      im = g.createImageData(240, 240);
    for (let y = 0; y < 240; y++)
      for (let x = 0; x < 240; x++) {
        const p = sg((a * (x - 120)) / 40 + (b * (120 - y)) / 40 + c),
          k = (y * 240 + x) * 4,
          A = [35, 64, 255],
          B = [255, 75, 38];
        for (let q = 0; q < 3; q++) im.data[k + q] = A[q] * (1 - p) + B[q] * p;
        im.data[k + 3] = 255;
      }
    g.putImageData(im, 0, 0);
    $('.nb', box).innerHTML =
      say('Example: ', 'Example: ') + `x1 = 1, x2 = -0.5 → z = ${z.toFixed(2)}, sigmoid = <b>${sg(z).toFixed(2)}</b>`;
  };
  R.forEach(r => (r.oninput = draw));
  fit(svg, draw);
};

/* ---------- train a network in the browser ---------- */
F.net = box => {
  const i = ++uid;
  let raf = 0,
    net,
    data,
    kind = 0,
    ep = 0;
  box.className = 'fig';
  box.innerHTML = `<div class="row"><div class="seg kd"><button>${say('Gola', 'Circle')}</button><button>XOR</button><button>${say('Do dher', 'Two piles')}</button></div></div><div class="duo"><canvas width="300" height="300" role="img" aria-label="Decision map of the network"></canvas><div><div class="lossbox"><svg height="150" role="img" aria-label="Loss curve"></svg></div><p class="nb"></p></div></div>${slider('nn' + i, 'Neurons', 1, 10, 1, 6)}${slider('nl' + i, 'Learning rate', 0.005, 0.1, 0.005, 0.03)}<div class="ctl"><button class="go tr"></button><button class="rs">${say('Bhool jao', 'Forget all')}</button></div>`;
  const cv = $('canvas', box),
    svg = $('svg', box),
    hn = $('#nn' + i, box),
    lr = $('#nl' + i, box);
  let loss = [];
  const make = () => {
    data = [];
    for (let k = 0; k < 160; k++) {
      let x, y, t;
      if (kind === 0) {
        t = k % 2;
        const r = t ? Math.random() * 0.42 : 0.62 + Math.random() * 0.34,
          a = Math.random() * 6.283;
        x = Math.cos(a) * r;
        y = Math.sin(a) * r;
      } else if (kind === 1) {
        x = (Math.random() * 0.85 + 0.1) * (Math.random() < 0.5 ? -1 : 1);
        y = (Math.random() * 0.85 + 0.1) * (Math.random() < 0.5 ? -1 : 1);
        t = x * y > 0 ? 1 : 0;
      } else {
        t = k % 2;
        x = (t ? 0.45 : -0.45) + (Math.random() - 0.5) * 0.7;
        y = (t ? 0.35 : -0.35) + (Math.random() - 0.5) * 0.7;
      }
      data.push([x * 2, y * 2, t]);
    }
  };
  const init = () => {
    const h = +hn.value,
      n = h * 4 + 1;
    ep = 0;
    loss = [];
    net = {
      h,
      w: Float64Array.from({ length: n }, () => (Math.random() - 0.5) * 2),
      m: new Float64Array(n),
      v: new Float64Array(n)
    };
  };
  const fwd = (x, y) => {
    const { h, w } = net,
      a = [];
    let z = w[4 * h];
    for (let j = 0; j < h; j++) {
      a[j] = Math.tanh(w[3 * j] * x + w[3 * j + 1] * y + w[3 * j + 2]);
      z += w[3 * h + j] * a[j];
    }
    return [1 / (1 + Math.exp(-z)), a];
  };
  function epoch() {
    const { h, w, m, v } = net,
      g = new Float64Array(w.length);
    let L = 0;
    for (const [x, y, t] of data) {
      const [p, a] = fwd(x, y),
        e = (p - t) / data.length;
      L -= Math.log(Math.max(1e-9, t ? p : 1 - p)) / data.length;
      for (let j = 0; j < h; j++) {
        g[3 * h + j] += e * a[j];
        const q = e * w[3 * h + j] * (1 - a[j] ** 2);
        g[3 * j] += q * x;
        g[3 * j + 1] += q * y;
        g[3 * j + 2] += q;
      }
      g[4 * h] += e;
    }
    ep++;
    for (let k = 0; k < w.length; k++) {
      m[k] = 0.9 * m[k] + 0.1 * g[k];
      v[k] = 0.999 * v[k] + 0.001 * g[k] ** 2;
      w[k] -= (+lr.value * (m[k] / (1 - 0.9 ** ep))) / (Math.sqrt(v[k] / (1 - 0.999 ** ep)) + 1e-8);
    }
    if (ep % 5 === 0 || ep === 1) loss.push(L);
    return L;
  }
  function draw() {
    const g = cv.getContext('2d'),
      s = 6;
    for (let y = 0; y < 300; y += s)
      for (let x = 0; x < 300; x += s) {
        const p = fwd((x + 3 - 150) / 65, (150 - y - 3) / 65)[0],
          A = [170, 182, 255],
          B = [255, 160, 140];
        g.fillStyle = `rgb(${A.map((a, q) => Math.round(a * (1 - p) + B[q] * p))})`;
        g.fillRect(x, y, s, s);
      }
    for (const [x, y, t] of data) {
      g.beginPath();
      g.arc(150 + x * 65, 150 - y * 65, 4.5, 0, 7);
      g.fillStyle = t ? '#d92f0c' : '#2340ff';
      g.fill();
      g.strokeStyle = '#fff';
      g.stroke();
    }
    const W = svg.clientWidth || 260,
      ok = data.filter(([x, y, t]) => fwd(x, y)[0] > 0.5 == t).length / data.length,
      M = Math.max(0.7, ...loss);
    svg.innerHTML =
      T(0, 14, 'loss') +
      `<path d="M0 146H${W}" stroke="var(--line)" stroke-width="2"/><polyline fill="none" stroke="var(--tom)" stroke-width="3" points="${loss.map((l, k) => `${((k / Math.max(1, loss.length - 1)) * W).toFixed(1)},${(144 - (l / M) * 120).toFixed(1)}`).join(' ')}"/>`;
    $('.nb', box).innerHTML =
      `epoch ${ep}<br>loss <b>${loss.length ? loss.at(-1).toFixed(3) : '-'}</b><br>${say('sahi', 'correct')} <b>${Math.round(ok * 100)}%</b>`;
    $('.tr', box).innerHTML = raf ? say('Roko', 'Pause') : say('Train karo', 'Train');
    $$('.kd button', box).forEach((b, k) => b.setAttribute('aria-pressed', k === kind));
  }
  const loop = () => {
      if (!box.isConnected || ep > 3000) {
        raf = 0;
        draw();
        return;
      }
      for (let k = 0; k < 6; k++) epoch();
      draw();
      raf = requestAnimationFrame(loop);
    },
    stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
  $('.tr', box).onclick = () => {
    if (raf) {
      stop();
      draw();
    } else {
      if (ep > 3000) init();
      raf = requestAnimationFrame(loop);
      draw();
    }
  };
  $('.rs', box).onclick = () => {
    stop();
    init();
    draw();
  };
  hn.oninput = () => {
    hn.nextElementSibling.textContent = hn.value;
    stop();
    init();
    draw();
  };
  lr.oninput = () => (lr.nextElementSibling.textContent = (+lr.value).toFixed(3));
  $$('.kd button', box).forEach(
    (b, k) =>
      (b.onclick = () => {
        kind = k;
        stop();
        make();
        init();
        draw();
      })
  );
  F.net.test = (h, k) => {
    hn.value = h;
    kind = k;
    make();
    init();
    for (let q = 0; q < 1500; q++) epoch();
    return data.filter(([x, y, t]) => fwd(x, y)[0] > 0.5 == t).length / data.length;
  };
  hn.nextElementSibling.textContent = hn.value;
  lr.nextElementSibling.textContent = (+lr.value).toFixed(3);
  make();
  init();
  fit(svg, draw);
};

/* ---------- flow diagrams with a stepper ---------- */
function flow(box, nodes, steps) {
  let s = 0;
  box.className = 'fig';
  box.innerHTML = `<svg role="img" aria-label="Flow diagram"></svg><p class="cap" aria-live="polite"></p><div class="ctl"><button class="go nx">${say('Agla step', 'Next step')}</button><button class="bk">${say('Peeche', 'Back')}</button><span class="cnt"></span></div>`;
  const svg = $('svg', box);
  const draw = () => {
    const W = svg.clientWidth || 600,
      wide = W >= 560,
      H = wide ? 270 : 400,
      st = steps[s],
      bw = wide ? 136 : 128,
      P = k => {
        const n = nodes[k];
        return wide
          ? [n[1] * (W - bw - 8) + bw / 2 + 4, n[2] * (H - 66) + 33]
          : [n[3] * (W - bw - 8) + bw / 2 + 4, n[4] * (H - 66) + 33];
      };
    svg.setAttribute('height', H);
    const seen = new Set();
    let o = `<defs><marker id="ar${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="var(--tom)"/></marker></defs>`;
    for (const t of steps) {
      if (t.a === t.b) continue;
      const k = [t.a, t.b].sort().join();
      if (seen.has(k)) continue;
      seen.add(k);
      const [x, y] = P(t.a),
        [X, Y] = P(t.b);
      o += `<path d="M${x} ${y}L${X} ${Y}" stroke="var(--line)" stroke-width="3"/>`;
    }
    let lab = '';
    if (st.a !== st.b) {
      const [x, y] = P(st.a),
        [X, Y] = P(st.b),
        dx = X - x,
        dy = Y - y,
        k = Math.min(Math.abs((bw / 2 + 8) / (dx || 1e-9)), Math.abs(36 / (dy || 1e-9)));
      o += `<path d="M${x} ${y}L${X - dx * k} ${Y - dy * k}" stroke="var(--tom)" stroke-width="5" marker-end="url(#ar${uid})"/>`;
      const t = L(st.d),
        mx = (x + X) / 2,
        my = (y + Y) / 2,
        tw = t.length * 7.4 + 20,
        cx = Math.max(tw / 2 + 2, Math.min(W - tw / 2 - 2, mx));
      lab =
        `<rect x="${cx - tw / 2}" y="${my - 14}" width="${tw}" height="28" rx="14" fill="var(--tom)"/>` +
        T(cx, my + 5, t, 'text-anchor="middle" style="fill:#161213;font-weight:700"');
    }
    for (const k in nodes) {
      const [x, y] = P(k),
        on = k === st.b;
      o +=
        `<rect x="${x - bw / 2}" y="${y - 28}" width="${bw}" height="56" rx="12" fill="${on ? 'var(--ink)' : 'var(--bg)'}" stroke="var(--ink)" stroke-width="2"/>` +
        T(x, y + 5, L(nodes[k][0]), `text-anchor="middle" style="font-weight:700;fill:var(${on ? '--bg' : '--ink'})"`);
    }
    svg.innerHTML = o + lab;
    $('.cap', box).innerHTML = two(st.t);
    $('.cnt', box).textContent = `${s + 1} / ${steps.length}`;
    $('.nx', box).innerHTML = s === steps.length - 1 ? say('Shuru se', 'Start over') : say('Agla step', 'Next step');
    $('.bk', box).disabled = !s;
  };
  $('.nx', box).onclick = () => {
    s = (s + 1) % steps.length;
    draw();
  };
  $('.bk', box).onclick = () => {
    s--;
    draw();
  };
  onLang(box, draw);
  fit(svg, draw);
}
F.agent = box => {
  ++uid;
  flow(
    box,
    {
      u: [['Tum', 'You'], 0, 0.5, 0, 0],
      m: [['LLM', 'LLM'], 0.5, 0.5, 0, 0.5],
      c: [['Tumhara code', 'Your code'], 1, 0.5, 1, 0.5],
      w: [['Mausam API', 'Weather API'], 1, 0, 1, 0],
      n: [['Notes file', 'Notes file'], 1, 1, 1, 1]
    },
    [
      {
        a: 'u',
        b: 'm',
        d: ['Pune jaana hai', 'Going to Pune'],
        t: [
          'Tumhara sawaal, aur saath mein tools ki list: ‹mausam(city)›, ‹note(text)›.',
          'Your question, along with the list of tools: ‹mausam(city)›, ‹note(text)›.'
        ]
      },
      {
        a: 'm',
        b: 'c',
        d: ['mausam("pune")', 'mausam("pune")'],
        t: [
          'LLM jawab nahi deta. Wo likhta hai ki use kaunsa tool chahiye.',
          'The LLM does not answer yet. It writes which tool it needs.'
        ]
      },
      {
        a: 'c',
        b: 'w',
        d: ['request', 'request'],
        t: [
          'Tumhara code jaanchta hai ki ye tool allowed hai, phir chalata hai.',
          'Your code checks the tool is allowed, then runs it.'
        ]
      },
      {
        a: 'w',
        b: 'c',
        d: ['baarish', 'rain'],
        t: ['Asli duniya se jawab aaya.', 'The answer from the real world arrives.']
      },
      {
        a: 'c',
        b: 'm',
        d: ['result: baarish', 'result: rain'],
        t: [
          'Result history mein jud kar LLM ko wapas. Ab wo sochta hai: chhata!',
          'The result joins the history and goes back to the LLM. It thinks: umbrella!'
        ]
      },
      {
        a: 'm',
        b: 'c',
        d: ['note("chhata")', 'note("umbrella")'],
        t: ['Doosra tool maanga. Loop chal raha hai.', 'It asks for a second tool. The loop goes on.']
      },
      {
        a: 'c',
        b: 'n',
        d: ['save', 'save'],
        t: [
          'Note likha gaya. Paisa ya delete hota to yahan pehle tumse poochna chahiye.',
          'The note is written. For money or deletion, it should ask you first here.'
        ]
      },
      {
        a: 'm',
        b: 'u',
        d: ['Chhata le jaana!', 'Take an umbrella!'],
        t: [
          'Ab koi tool nahi chahiye, to LLM tumhe jawab deta hai. Loop khatam.',
          'No more tools needed, so the LLM answers you. The loop ends.'
        ]
      }
    ]
  );
};
F.chatflow = box => {
  ++uid;
  flow(
    box,
    {
      b: [['Browser (React)', 'Browser (React)'], 0, 0.5, 0, 0],
      s: [['Server (FastAPI)', 'Server (FastAPI)'], 0.5, 0.5, 0.5, 0.5],
      d: [['Database', 'Database'], 0.5, 0, 1, 0.22],
      v: [['Vector search', 'Vector search'], 0.5, 1, 0, 1],
      m: [['Model (LLM)', 'Model (LLM)'], 1, 0.5, 1, 1]
    },
    [
      {
        a: 'b',
        b: 's',
        d: ['POST /chat', 'POST /chat'],
        t: [
          'Tumne "Bhejo" dabaya. Message server tak gaya. API key browser mein nahi hoti.',
          'You press Send. The message goes to the server. The API key is never in the browser.'
        ]
      },
      {
        a: 's',
        b: 'd',
        d: ['purani chat', 'old chat'],
        t: [
          'Server login jaanchta hai aur purani baatcheet nikaalta hai.',
          'The server checks your login and fetches the earlier conversation.'
        ]
      },
      {
        a: 's',
        b: 'v',
        d: ['milte-julte notes', 'similar notes'],
        t: ['RAG: sawaal se judi jaankari dhoondhi.', 'RAG: find information related to the question.']
      },
      {
        a: 's',
        b: 'm',
        d: ['system + history + sawaal', 'system + history + question'],
        t: ['Sab jod kar ek lamba prompt model ko.', 'All of it joined into one long prompt for the model.']
      },
      {
        a: 'm',
        b: 's',
        d: ['token, token...', 'token, token...'],
        t: [
          'Model ek-ek token wapas bhejta hai. Tool maange to server agent loop chalata hai.',
          'The model sends back one token at a time. If it wants a tool, the server runs the agent loop.'
        ]
      },
      {
        a: 's',
        b: 'b',
        d: ['stream', 'stream'],
        t: [
          'Har token aate hi browser ko. Isliye jawab type hota hua dikhta hai.',
          'Each token goes straight to the browser. That is why the answer appears to be typed.'
        ]
      },
      {
        a: 's',
        b: 'd',
        d: ['save', 'save'],
        t: ['Poora jawab save hua, taaki kal bhi dikhe.', 'The full answer is saved so it is there tomorrow.']
      }
    ]
  );
};

/* ---------- transformer block, tap a part ---------- */
F.blocks = box => {
  const P = [
    [
      ['Token + jagah', 'Token + position'],
      [
        'Har id ka vector, aur uski jagah ka vector, dono jude: ‹tok(idx) + pos(...)›.',
        'The vector of each id plus the vector of its position: ‹tok(idx) + pos(...)›.'
      ],
      0
    ],
    [
      ['LayerNorm', 'LayerNorm'],
      [
        'Numbers ko kaabu mein laata hai taaki training na bigde.',
        'Keeps the numbers in range so that training stays stable.'
      ],
      1
    ],
    [
      ['Attention', 'Attention'],
      [
        'Tokens baat karte hain: har token peeche walon se kaam ki baat leta hai.',
        'Tokens talk: each takes what it needs from those before it.'
      ],
      1
    ],
    [
      ['+ residual', '+ residual'],
      [
        '‹x + attention(x)›: purani jaankari bhi saath chalti hai, aur gradient ko seedhi sadak milti hai.',
        '‹x + attention(x)›: the old information travels along, and gradients get a straight road.'
      ],
      1
    ],
    [
      ['LayerNorm + MLP', 'LayerNorm + MLP'],
      [
        'Har token akele sochta hai: 48 se 192 numbers, GELU, phir wapas 48. Facts zyadatar yahin rehte hain.',
        'Each token thinks alone: 48 to 192 numbers, GELU, then back to 48. Facts mostly live here.'
      ],
      1
    ],
    [
      ['+ residual', '+ residual'],
      [
        'Phir se jod. Itna ek block hua. Nanha GPT mein 2 block hain, GPT-3 mein 96.',
        'Added again. That is one block. Nanha GPT has 2 blocks, GPT-3 has 96.'
      ],
      1
    ],
    [
      ['Linear + softmax', 'Linear + softmax'],
      [
        'Aakhri vector ko har shabd ke vector se milao: 173 scores, phir chances.',
        'Compare the final vector with that of each word: 173 scores, then chances.'
      ],
      0
    ]
  ];
  let s = 2;
  box.className = 'fig blk';
  const draw = () => {
    box.innerHTML = `<div class="stack">${P.map((p, i) => `${i === 1 ? `<div class="blockbox"><em>× 2 blocks</em>` : ''}<button data-i="${i}" aria-pressed="${i === s}">${two(p[0])}</button>${i === 5 ? '</div>' : ''}`).join('')}</div><p class="cap">${two(P[s][1])}</p>`;
    $$('button', box).forEach(
      b =>
        (b.onclick = () => {
          s = +b.dataset.i;
          draw();
        })
    );
  };
  draw();
};

/* ---------- RAG ---------- */
F.rag = box => {
  const D = [
      [
        'Chhutti ke liye 3 din pehle manager ko email karo. Saal mein 18 chhutti milti hain.',
        'chhutti leave holiday manager'
      ],
      ['Office ka time subah 10 se shaam 7 baje tak hai. Shaniwar aur Ravivar band.', 'time office kab khulta timing'],
      ['Laptop kharab ho to IT helpdesk, extension 204 par call karo.', 'laptop computer kharab repair IT'],
      ['Salary har mahine ki 1 tareekh ko aati hai.', 'salary paisa kab mahine'],
      ['Canteen mein chai muft hai, khaana 60 rupaye ka.', 'canteen chai khaana lunch price']
    ],
    Q = ['chhutti kaise lun?', 'laptop kharab ho gaya', 'chai kitne ki hai?', 'salary kab aati hai?'],
    id = 'rg' + ++uid;
  const st = new Set(
      'ka ke ki ko se hai ho to kya kab par mein aur tak har lun gaya kitne kaise aati main mujhe karo'.split(' ')
    ),
    ws = t =>
      t
        .toLowerCase()
        .replace(/[.,?!]/g, '')
        .split(/\s+/)
        .filter(w => w && !st.has(w)),
    docs = D.map(d => ws(d[0])),
    df = w => docs.filter(d => d.includes(w)).length,
    vec = a => {
      const v = {};
      for (const w of a) v[w] = (v[w] || 0) + Math.log(6 / (1 + df(w))) + 1;
      return v;
    },
    nm = v => Math.hypot(...Object.values(v)),
    cos = (a, b) => {
      let s = 0;
      for (const w in a) s += a[w] * (b[w] || 0);
      return s ? s / nm(a) / nm(b) : 0;
    };
  box.className = 'fig';
  box.innerHTML = `<div class="chips">${Q.map((q, i) => `<button data-p="${i}">${q}</button>`).join('')}</div><input id="${id}" value="${Q[0]}" aria-label="Question" autocomplete="off"><div class="docs"></div><p class="note">${say('Model ko ye jaata hai:', 'What the model receives:')}</p><pre class="pmt"></pre>`;
  const inp = $('input', box);
  const draw = () => {
    const q = vec(ws(inp.value)),
      sc = docs.map(d => cos(q, vec(d))),
      b = sc.indexOf(Math.max(...sc)),
      ok = sc[b] > 0.05;
    $('.docs', box).innerHTML = D.map(
      (d, i) =>
        `<div class="${ok && i === b ? 'on' : ''}"><i style="width:${Math.round(sc[i] * 100)}%"></i><span>${esc(d[0])}</span><em>${sc[i].toFixed(2)}</em></div>`
    ).join('');
    $('.pmt', box).textContent = ok
      ? `Sirf is text se jawab do. Na mile to bolo "nahi pata".\n\nText: ${D[b][0]}\n\nSawaal: ${inp.value}`
      : `(koi panna nahi mila)\n\nSawaal: ${inp.value}`;
  };
  inp.oninput = draw;
  $$('[data-p]', box).forEach(
    b =>
      (b.onclick = () => {
        inp.value = Q[b.dataset.p];
        draw();
      })
  );
  draw();
};

/* ---------- slider that fits a line ---------- */
F.fit = box => {
  box.className = 'fig';
  box.innerHTML = `<svg height="280" role="img" aria-label="Hours against marks"></svg><label class="sl"><span>w</span><input id="fit-w${++uid}" type="range" min="0" max="20" step="0.5" value="4"><output></output></label><p class="nb"></p>`;
  const svg = $('svg', box),
    r = $('input', box),
    X = [1, 2, 3, 4],
    Y = [10, 20, 30, 40];
  const draw = () => {
    const W = svg.clientWidth || 600,
      H = 280,
      w = +r.value,
      x = v => 50 + (v * (W - 80)) / 4.5,
      y = v => H - 36 - (v * (H - 60)) / 90,
      e = X.reduce((a, v, i) => a + (w * v - Y[i]) ** 2, 0) / 4;
    svg.innerHTML = `<path d="M50 14V${H - 36}H${W - 16}" fill="none" stroke="var(--ink)" stroke-width="2"/><line x1="${x(0)}" y1="${y(0)}" x2="${x(4.4)}" y2="${y(4.4 * w)}" stroke="var(--cob)" stroke-width="5" stroke-linecap="round"/>${X.map((v, i) => `<line x1="${x(v)}" x2="${x(v)}" y1="${y(Y[i])}" y2="${y(w * v)}" stroke="var(--tom)" stroke-width="3" stroke-dasharray="5 4"/><circle cx="${x(v)}" cy="${y(Y[i])}" r="9" fill="var(--tom)"/><text x="${x(v)}" y="${H - 14}" text-anchor="middle">${v} h</text>`).join('')}<text x="58" y="26">marks</text>`;
    r.nextElementSibling.textContent = w;
    $('.nb', box).innerHTML = `error <b>${e.toFixed(1)}</b>`;
  };
  r.oninput = draw;
  fit(svg, draw);
};
