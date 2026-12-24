// Har maths lesson ke naye-naye sawaal. GEN[lesson](level 1..3) deta hai:
// { q: [hi, en], tex, a, steps: [[tex, hi, en]...], v }  a = number, [upar, neeche], ya options (o) ka index.
// v = wahi sawaal ek alag bhasha (SymPy) mein. Sirf tests ke liye, jo jawab ko alag se jaanchte hain.
import { NZ, R, any, br, dec, fact, fr, gcd, lcm, mix, nCr, pm, poly, tf, tri, val } from './kit';

const Q = (q, tex, a, steps, v, more) => ({ q, tex, a, steps, v, ...more });
const ASK = ['Kitna hoga?', 'What is it?'], FIND = ['Nikaalo:', 'Work out:'], X = ['$x$ nikaalo:', 'Find $x$:'];
const opts = (right, wrong) => { const o = mix([right, ...wrong]); return { o, a: o.indexOf(right) }; };
const F = ([n, d]) => `Rational(${n},${d})`;

export const GEN = {
  /* ---------- hisaab ---------- */
  ginti: l => {
    const d = Array.from({ length: l + 2 }, () => R(1, 9)), i = R(0, d.length - 1), p = 10 ** (d.length - 1 - i), n = +d.join('');
    if (new Set(d).size < d.length) return GEN.ginti(l);
    return Q([`Is number mein <b>${d[i]}</b> ki asli keemat?`, `What is the <b>${d[i]}</b> really worth?`], n.toLocaleString('en-US').replace(/,/g, '{,}'), d[i] * p, [[`\\text{jagah}=${p}`, 'Right se gino: 1, 10, 100, 1000...', 'Count from the right: 1, 10, 100, 1000...'], [`${d[i]}\\times${p}=${d[i] * p}`, 'Digit × jagah', 'Digit × place']], `${d[i]}*${p}`);
  },
  'jod-ghatav': l => {
    const m = [20, 100, 1000][l - 1], a = R(m / 5, m), b = R(m / 10, a);
    if (R(0, 1)) { const t = 10 ** (l === 3 ? 2 : 1), A = Math.floor(a / t) * t, B = Math.floor(b / t) * t; return Q(FIND, `${a}+${b}`, a + b, [[`${A}+${B}=${A + B}`, 'Bade hisse pehle', 'Big parts first'], [`${a - A}+${b - B}=${a - A + b - B}`, 'Bacha hua', 'What is left'], [`${A + B}+${a - A + b - B}=${a + b}`, 'Jodo', 'Add']], `${a}+${b}`); }
    const r = Math.min(a, Math.ceil(b / 10) * 10);
    return Q(FIND, `${a}-${b}`, a - b, [[`${b}\\to${r}:\\;${r - b}`, 'Chhote se gol number tak', 'From the smaller up to a round number'], [`${r}\\to${a}:\\;${a - r}`, 'Wahan se bade tak', 'From there to the larger'], [`${r - b}+${a - r}=${a - b}`, 'Dono kadam jodo', 'Add both steps']], `${a}-${b}`);
  },
  guna: l => {
    const a = l === 1 ? R(2, 9) : R(12, l === 2 ? 49 : 39), b = l === 3 ? R(11, 29) : R(3, 9);
    if (l === 1) return Q(FIND, `${a}\\times${b}`, a * b, [[`${a}\\times${b - 1}=${a * (b - 1)}`, 'Ek kam wala yaad karo', 'Recall the one before'], [`${a * (b - 1)}+${a}=${a * b}`, `Ek ${a} aur`, `One more ${a}`]], `${a}*${b}`);
    const t = Math.floor(a / 10) * 10, u = a - t;
    return Q(FIND, `${a}\\times${b}`, a * b, [[`${t}\\times${b}=${t * b}`, 'Das wala hissa', 'The tens part'], [`${u}\\times${b}=${u * b}`, 'Ek wala hissa', 'The ones part'], [`${t * b}+${u * b}=${a * b}`, 'Jodo', 'Add']], `${a}*${b}`);
  },
  bhaag: l => {
    const b = R(3, 9), q = [R(3, 9), R(11, 29), R(31, 120)][l - 1], r = l === 2 ? R(1, b - 1) : 0, a = b * q + r;
    if (r) return Q([`<b>Bacha hua</b> kitna?`, 'What is the <b>remainder</b>?'], `${a}\\div${b}`, r, [[`${b}\\times${q}=${b * q}`, `${a} ke sabse paas, par usse kam`, `Closest to ${a} without going over`], [`${a}-${b * q}=${r}`, 'Jo bacha', 'What is left']], `${a}%${b}`);
    const t = Math.floor(q / 10) * 10;
    return Q(FIND, `${a}\\div${b}`, q, t ? [[`${b}\\times${t}=${b * t}`, 'Ek bada tukda nikaalo', 'Take out a big chunk'], [`${a}-${b * t}=${a - b * t}`, 'Bacha', 'Left over'], [`${a - b * t}\\div${b}=${q - t}`, '', ''], [`${t}+${q - t}=${q}`, 'Jodo', 'Add']] : [[`${b}\\times${q}=${a}`, 'Table ulti padho', 'Read the table backwards'], [`${a}\\div${b}=${q}`, '', '']], `${a}/${b}`);
  },
  minus: l => {
    if (l === 3 || (l === 2 && R(0, 1))) { const n = l === 3 ? 3 : 2, f = Array.from({ length: n }, () => NZ(-6, 6)), p = f.reduce((a, b) => a * b, 1), c = f.filter(x => x < 0).length; return Q(FIND, f.map(x => `(${x})`).join(''), p, [[`${f.map(Math.abs).join('\\times')}=${Math.abs(p)}`, 'Pehle bina nishaan', 'First without signs'], [`${p}`, `${c} minus: ${c % 2 ? 'odd, to minus' : 'even, to plus'}`, `${c} minus signs: ${c % 2 ? 'odd, so minus' : 'even, so plus'}`]], f.map(x => `(${x})`).join('*')); }
    const a = R(-9, 9), b = NZ(-9, 9), s = R(0, 1), r = s ? a - b : a + b, k = s ? -b : b;
    return Q(FIND, `${a} ${s ? '-' : '+'} ${br(b)}`, r, [[`${a} ${pm(k)}`, s && b < 0 ? 'Minus ka minus = plus' : 'Nishaan saaf karo', s && b < 0 ? 'Minus a minus = plus' : 'Tidy the signs'], [`${a} ${pm(k)}=${r}`, `${a} par khade ho, ${Math.abs(k)} kadam ${k > 0 ? 'right' : 'left'}`, `Stand on ${a}, walk ${Math.abs(k)} ${k > 0 ? 'right' : 'left'}`]], `(${a})${s ? '-' : '+'}(${b})`);
  },
  bodmas: l => {
    const a = R(2, 9), b = R(2, 6), c = R(2, 6), d = R(1, 5);
    if (l === 1) return Q(ASK, `${a}+${b}\\times${c}`, a + b * c, [[`${b}\\times${c}=${b * c}`, 'Guna pehle', 'Multiply first'], [`${a}+${b * c}=${a + b * c}`, 'Phir jod', 'Then add']], `${a}+${b}*${c}`);
    if (l === 2) return Q(ASK, `(${a}+${b})\\times${c}-${d}`, (a + b) * c - d, [[`${a}+${b}=${a + b}`, 'Bracket pehle', 'Brackets first'], [`${a + b}\\times${c}=${(a + b) * c}`, 'Phir guna', 'Then multiply'], [`${(a + b) * c}-${d}=${(a + b) * c - d}`, 'Aakhir mein ghatav', 'Subtract last']], `(${a}+${b})*${c}-${d}`);
    const k = R(2, 5), e = b * k, r = a + e / b * c ** 2;
    return Q(ASK, `${a}+${e}\\div${b}\\times${c}^2`, r, [[`${c}^2=${c * c}`, 'Power pehle', 'Powers first'], [`${e}\\div${b}=${k}`, 'Left se right', 'Left to right'], [`${k}\\times${c * c}=${k * c * c}`, '', ''], [`${a}+${k * c * c}=${r}`, 'Aakhir mein jod', 'Add last']], `${a}+${e}/${b}*${c}**2`);
  },
  factors: l => {
    const g = R(2, l === 1 ? 6 : 12), p = any([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6]]), a = g * p[0], b = g * p[1];
    return R(0, 1) ? Q(['HCF (sabse bada common) nikaalo', 'Find the HCF'], `${a},\\;${b}`, g, [[`${b}-${a}=${b - a}`, 'HCF fark ko bhi kaatta hai', 'The HCF also divides the difference'], [`${a}=${g}\\times${p[0]},\\;${b}=${g}\\times${p[1]}`, 'Dono ko kaatne wala sabse bada', 'The largest that divides both'], [`\\text{HCF}=${g}`, '', '']], `gcd(${a},${b})`)
      : Q(['LCM (sabse chhota common multiple) nikaalo', 'Find the LCM'], `${a},\\;${b}`, lcm(a, b), [[`\\text{HCF}=${g}`, 'Pehle HCF', 'HCF first'], [`\\frac{${a}\\times${b}}{${g}}=${lcm(a, b)}`, 'Guna ÷ HCF', 'Product ÷ HCF']], `lcm(${a},${b})`);
  },
  /* ---------- hisse ---------- */
  fractions: l => {
    const [n, d] = fr(R(1, 8), R(2, 9)), k = R(2, l + 4);
    if (d === 1 || n >= d) return GEN.fractions(l);
    if (l === 1) return Q(['Khaali jagah bharo', 'Fill in the blank'], `\\frac{${n}}{${d}}=\\frac{?}{${d * k}}`, n * k, [[`${d}\\times${k}=${d * k}`, `Neeche ${k} guna hua`, `The bottom was multiplied by ${k}`], [`${n}\\times${k}=${n * k}`, 'Upar bhi utna hi', 'Do the same on top']], `${n}*${d * k}/${d}`);
    return Q(['Sabse chhota karo (3/4 jaise likho)', 'Simplify (type like 3/4)'], `\\frac{${n * k}}{${d * k}}`, [n, d], [[`\\text{HCF}(${n * k},${d * k})=${k}`, 'Dono ko kaatne wala sabse bada', 'The largest that divides both'], [tf([n, d]), `Dono ko ${k} se kaato`, `Divide both by ${k}`]], `Rational(${n * k},${d * k})`, { simp: true });
  },
  'fraction-hisaab': l => {
    const b = R(2, l + 4), d = R(2, l + 5), a = R(1, b - 1), c = R(1, d - 1), op = any(l === 1 ? ['+', '*'] : ['+', '-', '*', '/']), A = `\\frac{${a}}{${b}}`, C = `\\frac{${c}}{${d}}`, v = `Rational(${a},${b})${op}Rational(${c},${d})`, q = ['Nikaalo (3/4 jaise likho)', 'Work out (type like 3/4)'];
    if (op === '*') { const r = fr(a * c, b * d); return Q(q, `${A}\\times${C}`, r, [[`\\frac{${a}\\times${c}}{${b}\\times${d}}=\\frac{${a * c}}{${b * d}}`, 'Seedha guna', 'Straight across'], [tf(r), 'Chhota karo', 'Simplify']], v); }
    if (op === '/') { const r = fr(a * d, b * c); return Q(q, `${A}\\div${C}`, r, [[`${A}\\times\\frac{${d}}{${c}}`, 'Doosre ko ulta karke guna', 'Flip the second, multiply'], [`\\frac{${a * d}}{${b * c}}=${tf(r)}`, '', '']], v); }
    const m = lcm(b, d), x = a * m / b, y = c * m / d, n = op === '+' ? x + y : x - y, r = fr(n, m);
    return Q(q, `${A}${op}${C}`, r, [[`\\text{LCM}(${b},${d})=${m}`, 'Tukde ek size ke karo', 'Make the pieces the same size'], [`\\frac{${x}}{${m}}${op}\\frac{${y}}{${m}}`, 'Dono badlo', 'Change both'], [`\\frac{${n}}{${m}}=${tf(r)}`, 'Sirf upar', 'Only the tops']], v);
  },
  decimals: l => {
    if (l === 1) { const a = R(11, 99), b = R(11, 99); return Q(FIND, `${dec(a / 10)}+${dec(b / 10)}`, (a + b) / 10, [[`${a}+${b}=${a + b}`, 'Point ke bina socho (dasve hisse)', 'Think without the point (in tenths)'], [dec((a + b) / 10), 'Point wapas, 1 digit', 'Put the point back, 1 digit']], `Rational(${a},10)+Rational(${b},10)`); }
    if (l === 2) { const a = R(2, 19), b = R(2, 9); return Q(FIND, `${dec(a / 10)}\\times${dec(b / 10)}`, a * b / 100, [[`${a}\\times${b}=${a * b}`, 'Point bhool jao', 'Forget the points'], [dec(a * b / 100), 'Kul 2 digit point ke baad', '2 digits after the point in total']], `Rational(${a},10)*Rational(${b},10)`); }
    const [n, d] = any([[1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [7, 20], [9, 25]]), k = 1000 / d;
    return Q(['Decimal mein badlo', 'Write as a decimal'], `\\frac{${n}}{${d}}`, n / d, [[`\\frac{${n}\\times${k}}{${d}\\times${k}}=\\frac{${n * k}}{1000}`, 'Neeche 1000 banao', 'Make the bottom 1000'], [dec(n / d), '3 digit point ke baad', '3 digits after the point']], `Rational(${n},${d})`);
  },
  percent: l => {
    const n = R(2, 30) * 20;
    if (l === 1) { const p = any([5, 10, 15, 20, 25, 30, 50]), t = n / 10; return Q([`${n} ka ${p}%?`, `${p}% of ${n}?`], null, n * p / 100, [[`10\\%=${dec(t)}`, 'Point ek ghar left', 'Point one place left'], [`${p}\\%=${dec(t)}\\times${p / 10}=${dec(n * p / 100)}`, '10% ka utna guna', 'That many times 10%']], `${n}*Rational(${p},100)`); }
    if (l === 2) { const p = any([10, 20, 25, 30, 40, 50]), up = R(0, 1), k = up ? 100 + p : 100 - p; return Q([`₹${n} mein ${p}% ${up ? 'badha' : 'chhoot'}. Naya daam?`, `${n} with ${p}% ${up ? 'added' : 'off'}. The new price?`], null, n * k / 100, [[`100\\%${up ? '+' : '-'}${p}\\%=${k}\\%`, 'Ab itna dena hai', 'This is what you pay'], [`${n}\\times${k / 100}=${dec(n * k / 100)}`, '', '']], `${n}*Rational(${k},100)`); }
    const t = any([20, 25, 40, 50, 80, 200]), p = any([10, 20, 30, 40, 60, 70, 80, 90]), g = t * p / 100;
    return Q([`${t} mein se ${dec(g)}. Kitne percent?`, `${dec(g)} out of ${t}. What percent?`], null, p, [[`\\frac{${dec(g)}}{${t}}`, 'Hissa ÷ poora', 'Part ÷ whole'], [`${dec(p / 100)}\\times100=${p}\\%`, '', '']], `Rational(${Math.round(g * 100)},100)/${t}*100`);
  },
  ratio: l => {
    if (l === 1) { const n = R(2, 6), u = R(3, 15), m = R(2, 12); return Q([`${n} kitaab ₹${n * u} ki. ${m} kitne ki?`, `${n} books cost ${n * u}. What do ${m} cost?`], null, u * m, [[`${n * u}\\div${n}=${u}`, 'Ek ki keemat', 'Price of one'], [`${u}\\times${m}=${u * m}`, '', '']], `${n * u}/${n}*${m}`); }
    if (l === 2) { const a = R(1, 5), b = R(1, 6), k = R(5, 40), t = (a + b) * k; return Q([`₹${t} ko ${a}:${b} mein baanto. Pehle ka hissa?`, `Split ${t} in the ratio ${a}:${b}. The first share?`], null, a * k, [[`${a}+${b}=${a + b}`, 'Kul hisse', 'Total parts'], [`${t}\\div${a + b}=${k}`, 'Ek hissa', 'One part'], [`${a}\\times${k}=${a * k}`, '', '']], `Rational(${t * a},${a + b})`); }
    const m = R(20, 80), d = [NZ(-9, 9), NZ(-9, 9), NZ(-9, 9)], z = d.reduce((x, y) => x + y, 0), v = [...d, -z].map(x => x + m);
    return Q(['Average nikaalo', 'Find the average'], v.join(',\\;'), m, [[`${v.join('+')}=${4 * m}`, 'Jodo', 'Add'], [`${4 * m}\\div4=${m}`, 'Kitne the, usse baanto', 'Divide by how many']], `Rational(${v.map(x => `(${x})`).join('+')},4)`);
  },
  powers: l => {
    if (l === 1) { const [b, n] = any([[2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [4, 3], [5, 3], [10, 4], [7, 2], [12, 2]]); return Q(FIND, `${b}^${n}`, b ** n, [[Array(n).fill(b).join('\\times'), `${b} ko ${n} baar`, `${b}, ${n} times`], [String(b ** n), '', '']], `${b}**${n}`); }
    const b = any([2, 3, 5, 'a', 'x']), m = R(2, 9), n = R(2, 6), k = R(0, 2), s = typeof b === 'string' ? 2 : b;
    if (l === 2) { const r = k === 0 ? m + n : k === 1 ? m - n : m * n; return Q(['? mein kya aayega?', 'What goes in place of ?'], `${k === 0 ? `${b}^{${m}}\\times ${b}^{${n}}` : k === 1 ? `${b}^{${m}}\\div ${b}^{${n}}` : `(${b}^{${m}})^{${n}}`}=${b}^{?}`, r, [[`${m}${k === 0 ? '+' : k === 1 ? '-' : '\\times'}${n}=${r}`, ['Guna: powers jodo', 'Bhaag: powers ghatao', 'Power ki power: guna'][k], ['Multiply: add powers', 'Divide: subtract powers', 'Power of a power: multiply'][k]]], `log(${k === 2 ? '(' : ''}Rational(${s})**${m}${k === 0 ? `*Rational(${s})**${n}` : k === 1 ? `/Rational(${s})**${n}` : `)**${n}`},${s})`); }
    const r = R(11, 35); return Q(FIND, `\\sqrt{${r * r}}`, r, [[`${Math.floor(r / 10) * 10}^2=${(Math.floor(r / 10) * 10) ** 2}`, 'Isse bada', 'It is larger than this'], [`\\ldots${r * r % 10}\\;\\Rightarrow\\;\\ldots${r % 10}\\text{ / }${(10 - r % 10) % 10}`, 'Aakhri digit se jawab ka aakhri digit', 'The last digit limits the answer'], [`${r}^2=${r * r}`, 'Jaanch', 'Check']], `sqrt(${r * r})`);
  },
  /* ---------- algebra ---------- */
  equation: l => {
    const x = l === 1 ? R(1, 9) : NZ(-8, 9), a = R(2, 7), b = NZ(-9, 12);
    if (l < 3) { const c = a * x + b; return Q(X, `${a}x ${pm(b)}=${c}`, x, [[`${a}x=${c} ${pm(-b)}=${c - b}`, `${pm(b)} us paar, nishaan palta`, `${pm(b)} crosses over, sign flips`], [`x=\\frac{${c - b}}{${a}}=${x}`, `${a} se baanto`, `Divide by ${a}`]], `solve(${a}*x+(${b})-(${c}),x)[0]`); }
    const c = R(1, a - 1), d = a * x + b - c * x;
    return Q(X, `${a}x ${pm(b)}=${c === 1 ? '' : c}x ${pm(d)}`, x, [[`${a}x-${c === 1 ? '' : c}x=${d} ${pm(-b)}`, 'x wale left, number right', 'x terms left, numbers right'], [`${a - c === 1 ? '' : a - c}x=${d - b}`, '', ''], [`x=${x}`, '', '']], `solve(${a}*x+(${b})-(${c}*x+(${d})),x)[0]`);
  },
  'word-problems': l => {
    const x = R(4, 20), k = R(2, 5), b = R(3, 20), t = R(0, 2);
    if (l === 1 || t === 0) return Q([`Ek number ka ${k} guna, phir ${b} jodo to ${k * x + b}. Number?`, `Multiply a number by ${k}, add ${b}, and you get ${k * x + b}. The number?`], null, x, [[`${k}x+${b}=${k * x + b}`, 'Kahani se equation', 'Story to equation'], [`${k}x=${k * x}`, '', ''], [`x=${x}`, '', '']], `solve(${k}*x+${b}-${k * x + b},x)[0]`);
    if (t === 1) return Q([`Maa beti se ${k} guna badi. Dono ka jod ${(k + 1) * x}. Beti ki umar?`, `A mother is ${k} times her daughter's age. Together ${(k + 1) * x}. The daughter's age?`], null, x, [[`x+${k}x=${(k + 1) * x}`, 'Beti $x$, maa ' + `$${k}x$`, 'Daughter $x$, mother ' + `$${k}x$`], [`${k + 1}x=${(k + 1) * x}`, '', ''], [`x=${x}`, '', '']], `solve((1+${k})*x-${(k + 1) * x},x)[0]`);
    return Q([`3 lagataar numbers ka jod ${3 * x + 3}. Sabse chhota?`, `Three numbers in a row add to ${3 * x + 3}. The smallest?`], null, x, [[`x+(x+1)+(x+2)=${3 * x + 3}`, '', ''], [`3x+3=${3 * x + 3}`, '', ''], [`x=${x}`, '', '']], `solve(3*x+3-${3 * x + 3},x)[0]`);
  },
  identities: l => {
    if (l === 1) { const m = any([20, 30, 40, 50, 60, 100]), d = R(1, 6); return Q(['$(m-d)(m+d)$ se nikaalo', 'Use $(m-d)(m+d)$'], `${m - d}\\times${m + d}`, m * m - d * d, [[`(${m}-${d})(${m}+${d})`, `Beech ${m}, fark ${d}`, `Middle ${m}, gap ${d}`], [`${m * m}-${d * d}=${m * m - d * d}`, '$m^2-d^2$', '$m^2-d^2$']], `${m - d}*${m + d}`); }
    if (l === 2) { const m = R(2, 9) * 10, d = NZ(-4, 4), n = m + d; return Q(['$(a\\pm b)^2$ se nikaalo', 'Use $(a\\pm b)^2$'], `${n}^2`, n * n, [[`(${m} ${pm(d)})^2`, '', ''], [`${m * m} ${pm(2 * m * d)} + ${d * d}`, '$a^2\\pm2ab+b^2$', '$a^2\\pm2ab+b^2$'], [String(n * n), '', '']], `${n}**2`); }
    const a = R(2, 5), b = NZ(-6, 6); return Q(['Kholne par $x$ ke aage kya hoga?', 'When expanded, what is in front of $x$?'], `(${a}x ${pm(b)})^2`, 2 * a * b, [[`2\\cdot(${a}x)\\cdot(${b})`, 'Beech wala $2ab$', 'The middle $2ab$'], [`${2 * a * b}x`, '', '']], `Poly(expand((${a}*x+(${b}))**2),x).coeff_monomial(x)`);
  },
  quadratic: l => {
    let p = NZ(l === 1 ? 1 : -7, 8), q = NZ(l === 1 ? 1 : -7, 8); if (p === q) return GEN.quadratic(l);
    const s = p + q, m = p * q, E = poly([1, -s, m]), hi = Math.max(p, q);
    if (l === 3 && R(0, 1)) { const a = R(1, 3), b = NZ(-7, 7), c = NZ(-5, 5); return Q(['Discriminant $D=b^2-4ac$ nikaalo', 'Find the discriminant $D=b^2-4ac$'], `${poly([a, b, c])}=0`, b * b - 4 * a * c, [[`(${b})^2-4(${a})(${c})`, '', ''], [`${b * b} ${pm(-4 * a * c)}=${b * b - 4 * a * c}`, b * b - 4 * a * c > 0 ? 'Plus: do jawab' : b * b === 4 * a * c ? '0: ek jawab' : 'Minus: koi real jawab nahi', b * b - 4 * a * c > 0 ? 'Plus: two answers' : b * b === 4 * a * c ? '0: one answer' : 'Minus: no real answer']], `discriminant(${a}*x**2+(${b})*x+(${c}),x)`); }
    return Q(['<b>Bada</b> jawab kya hai?', 'What is the <b>larger</b> answer?'], `${E}=0`, hi, [[`\\square\\times\\square=${m},\\;\\square+\\square=${-s}`, 'Do number dhoondho', 'Find two numbers'], [`${-p},\\;${-q}`, '', ''], [`(x ${pm(-p)})(x ${pm(-q)})=0`, '', ''], [`x=${Math.min(p, q)},\\;x=${hi}`, 'Nishaan palat jaata hai', 'The signs flip']], `max(solve(x**2+(${-s})*x+(${m}),x))`);
  },
  'do-equations': l => {
    const x = R(1, 9), y = l === 1 ? R(1, 9) : NZ(-6, 9);
    if (l === 1) return Q(X, `x+y=${x + y},\\quad x-y=${x - y}`, x, [[`2x=${2 * x}`, 'Dono jodo, $y$ gayab', 'Add both; $y$ vanishes'], [`x=${x}`, '', '']], `solve([x+y-${x + y},x-y-(${x - y})],[x,y])[x]`);
    const a = R(2, 5), b = R(2, 5), c = a * x + b * y, d = x + y; if (a === b) return GEN['do-equations'](l);
    return Q(X, `${a}x+${b}y=${c},\\quad x+y=${d}`, x, [[`${b}x+${b}y=${b * d}`, `Doosri ko ${b} se guna`, `Multiply the second by ${b}`], [`${a - b}x=${c - b * d}`, 'Pehli mein se ghatao', 'Subtract it from the first'], [`x=${x}`, '', '']], `solve([${a}*x+${b}*y-(${c}),x+y-(${d})],[x,y])[x]`);
  },
  functions: l => {
    const n = l === 1 ? R(1, 6) : NZ(-4, 5);
    if (l < 3) { const c = l === 1 ? [NZ(2, 6), NZ(-9, 9)] : [R(1, 3), NZ(-5, 5), NZ(-9, 9)]; return Q([`$f(${n})=$ ?`, `$f(${n})=$ ?`], `f(x)=${poly(c)}`, val(c, n), [[poly(c).replace(/x/g, `(${n})`), `$x$ ki jagah ${n}`, `Put ${n} for $x$`], [String(val(c, n)), '', '']], l === 1 ? `${c[0]}*(${n})+(${c[1]})` : `${c[0]}*(${n})**2+(${c[1]})*(${n})+(${c[2]})`); }
    const m = NZ(-4, 5), c = NZ(-9, 9), a = R(0, 3), b = a + R(1, 4); return Q([`Line (${a}, ${m * a + c}) aur (${b}, ${m * b + c}) se jaati hai. $m$ = ?`, `A line passes (${a}, ${m * a + c}) and (${b}, ${m * b + c}). $m$ = ?`], null, m, [[`\\frac{${m * b + c}-${br(m * a + c)}}{${b}-${a}}=\\frac{${m * (b - a)}}{${b - a}}`, 'Upar ÷ right', 'Up ÷ right'], [`m=${m}`, '', '']], `Rational((${m * b + c})-(${m * a + c}),${b}-${a})`);
  },
  logs: l => {
    const [b, n] = any([[2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3], [10, 2], [10, 3], [10, 5]]);
    if (l === 1) return Q(FIND, `\\log_{${b}}${b ** n}`, n, [[`${b}^{?}=${b ** n}`, 'Kitni power?', 'What power?'], [`${b}^{${n}}=${b ** n}\\;\\Rightarrow\\;${n}`, '', '']], `log(${b ** n},${b})`);
    if (l === 2) { const m = R(1, 3), e = n - m > 0 ? n - m : 1, A = b ** e; return Q(FIND, `\\log_{${b}}${A}+\\log_{${b}}${b ** m}`, e + m, [[`\\log_{${b}}(${A}\\times${b ** m})=\\log_{${b}}${A * b ** m}`, 'Jod = andar guna', 'Plus = multiply inside'], [`=${e + m}`, '', '']], `log(${A},${b})+log(${b ** m},${b})`); }
    return Q(X, `\\log_{${b}}x=${n > 4 ? 4 : n}`, b ** Math.min(n, 4), [[`x=${b}^{${Math.min(n, 4)}}`, 'Log ko power mein badlo', 'Turn the log into a power'], [String(b ** Math.min(n, 4)), '', '']], `solve(log(x,${b})-${Math.min(n, 4)},x)[0]`);
  },
  series: l => {
    const a = R(1, 9), d = R(2, 7), n = R(8, 20);
    if (l === 1) return Q([`${n}va number?`, `The ${n}th term?`], `${a},\\;${a + d},\\;${a + 2 * d},\\ldots`, a + (n - 1) * d, [[`d=${d}`, 'Har baar', 'Each time'], [`${a}+${n - 1}\\times${d}=${a + (n - 1) * d}`, `${n - 1} baar joda`, `Added ${n - 1} times`]], `[${a}+${d}*i for i in range(${n})][-1]`);
    if (l === 2) { const L = a + (n - 1) * d; return Q([`Pehle ${n} ka jod?`, `The sum of the first ${n}?`], `${a}+${a + d}+${a + 2 * d}+\\ldots`, n * (a + L) / 2, [[`a_{${n}}=${L}`, 'Aakhri number', 'The last term'], [`\\frac{${n}}2(${a}+${L})=${n * (a + L) / 2}`, 'Pehla + aakhri, guna aadhe', 'First + last, times half']], `sum([${a}+${d}*i for i in range(${n})])`); }
    if (R(0, 1)) { const m = R(3, 6), k = R(1, 3); return Q(FIND, `\\sum_{i=1}^{${m}}(${k === 1 ? '' : k}i^2)`, k * m * (m + 1) * (2 * m + 1) / 6, [[Array.from({ length: m }, (_, i) => k * (i + 1) ** 2).join('+'), 'For loop chalao', 'Run the for loop'], [String(k * m * (m + 1) * (2 * m + 1) / 6), '', '']], `sum([${k}*i**2 for i in range(1,${m + 1})])`); }
    const r = R(2, 3), s = R(1, 5), m = R(4, 7); return Q([`${m}va number?`, `The ${m}th term?`], `${s},\\;${s * r},\\;${s * r * r},\\ldots`, s * r ** (m - 1), [[`r=${r}`, 'Har baar guna', 'Multiply each time'], [`${s}\\times${r}^{${m - 1}}=${s * r ** (m - 1)}`, '', '']], `${s}*${r}**(${m}-1)`);
  },
  /* ---------- geometry ---------- */
  triangles: l => {
    if (l === 1) { const a = R(20, 90), b = R(20, 80); return Q([`Triangle ke do angle ${a}° aur ${b}°. Teesra?`, `Two angles are ${a}° and ${b}°. The third?`], null, 180 - a - b, [[`${a}+${b}=${a + b}`, '', ''], [`180-${a + b}=${180 - a - b}`, 'Teeno ka jod 180', 'All three add to 180']], `180-${a}-${b}`); }
    const [a, b, c] = tri();
    return l === 2 ? Q([`90° triangle, chhoti sides ${a} aur ${b}. Sabse lambi?`, `Right triangle, short sides ${a} and ${b}. The longest?`], null, c, [[`${a}^2+${b}^2=${a * a}+${b * b}=${c * c}`, '', ''], [`\\sqrt{${c * c}}=${c}`, '', '']], `sqrt(${a}**2+${b}**2)`)
      : Q([`Seedi ${c} m, pair deewar se ${a} m door. Kitni unchai tak?`, `A ${c} m ladder, foot ${a} m from the wall. How high does it reach?`], null, b, [[`${c}^2-${a}^2=${c * c}-${a * a}=${b * b}`, 'Lambi side pata hai, isliye ghatao', 'We know the longest side, so subtract'], [`\\sqrt{${b * b}}=${b}`, '', '']], `sqrt(${c}**2-${a}**2)`);
  },
  area: l => {
    const b = R(3, 15) * 2, h = R(3, 15);
    if (l === 1) return Q([`Triangle: base ${b}, height ${h}. Area?`, `Triangle: base ${b}, height ${h}. Area?`], null, b * h / 2, [[`\\frac12\\times${b}\\times${h}=${b * h / 2}`, 'Rectangle ka aadha', 'Half the rectangle']], `Rational(${b}*${h},2)`);
    const r = 7 * R(1, 4);
    if (l === 2) return R(0, 1) ? Q([`Circle, radius ${r}. Area? ($\\pi=\\frac{22}7$)`, `Circle, radius ${r}. Area? ($\\pi=\\frac{22}7$)`], null, 22 * r * r / 7, [[`\\frac{22}7\\times${r}\\times${r}`, '$\\pi r^2$', '$\\pi r^2$'], [`22\\times${r / 7}\\times${r}=${22 * r * r / 7}`, '7 kaat do', 'Cancel the 7']], `Rational(22,7)*${r}**2`) : Q([`Circle, radius ${r}. Gher (circumference)? ($\\pi=\\frac{22}7$)`, `Circle, radius ${r}. Circumference? ($\\pi=\\frac{22}7$)`], null, 44 * r / 7, [[`2\\times\\frac{22}7\\times${r}=${44 * r / 7}`, '$2\\pi r$', '$2\\pi r$']], `2*Rational(22,7)*${r}`);
    const t = R(2, 10); return Q([`Cylinder: radius ${r}, height ${t}. Volume? ($\\pi=\\frac{22}7$)`, `Cylinder: radius ${r}, height ${t}. Volume? ($\\pi=\\frac{22}7$)`], null, 22 * r * r / 7 * t, [[`\\pi r^2=${22 * r * r / 7}`, 'Neeche ka gola', 'The round base'], [`${22 * r * r / 7}\\times${t}=${22 * r * r / 7 * t}`, 'Guna height', 'Times height']], `Rational(22,7)*${r}**2*${t}`);
  },
  coordinate: l => {
    const x = R(-4, 5), y = R(-4, 5);
    if (l === 1) { const m = NZ(-3, 4), d = R(1, 4), X2 = x + d, Y = y + m * d; return Q([`(${x}, ${y}) aur (${X2}, ${Y}) ka slope?`, `Slope between (${x}, ${y}) and (${X2}, ${Y})?`], null, m, [[`\\frac{${Y}-${br(y)}}{${X2}-${br(x)}}=\\frac{${m * d}}{${d}}`, 'Upar ÷ right', 'Up ÷ right'], [`=${m}`, '', '']], `Rational((${Y})-(${y}),(${X2})-(${x}))`); }
    const [a, b, c] = tri(); if (l === 2) return Q([`(${x}, ${y}) aur (${x + a}, ${y + b}) ki doori?`, `Distance from (${x}, ${y}) to (${x + a}, ${y + b})?`], null, c, [[`${a}\\text{ right},\\;${b}\\text{ upar}`, 'right, up', 'right, up'], [`\\sqrt{${a * a}+${b * b}}=${c}`, 'Pythagoras', 'Pythagoras']], `sqrt((${x + a}-(${x}))**2+(${y + b}-(${y}))**2)`);
    const h = NZ(-6, 6), k = NZ(-6, 6), r = R(2, 9); return Q(['Is circle ka radius?', 'The radius of this circle?'], `(x ${pm(-h)})^2+(y ${pm(-k)})^2=${r * r}`, r, [[`r^2=${r * r}`, `Center (${h}, ${k})`, `Centre (${h}, ${k})`], [`r=${r}`, 'Root lo', 'Take the root']], `sqrt(${r * r})`);
  },
  trig: l => {
    if (l === 1) { const L = R(2, 20) * 2, [f, d, s] = any([['\\sin', 30, 'sin(pi/6)'], ['\\cos', 60, 'cos(pi/3)'], ['\\tan', 45, 'tan(pi/4)'], ['\\sin', 90, 'sin(pi/2)'], ['\\cos', 0, 'cos(0)']]), v = d === 30 || d === 60 ? .5 : 1; return Q(FIND, `${L}\\times${f}${d}^\\circ`, L * v, [[`${f}${d}^\\circ=${v === .5 ? '\\frac12' : 1}`, '', ''], [`${L}\\times${v === .5 ? '\\frac12' : 1}=${L * v}`, '', '']], `${L}*${s}`); }
    const [a, b, c] = tri(); if (l === 2) { const [f, n, d] = any([['sin', a, c], ['cos', b, c], ['tan', a, b]]); return Q([`Saamne ${a}, paas ${b}, lambi ${c}. $\\${f}\\theta$ = ? (3/5 jaise)`, `Opposite ${a}, adjacent ${b}, hypotenuse ${c}. $\\${f}\\theta$ = ? (like 3/5)`], null, fr(n, d), [[`\\${f}\\theta=\\frac{${n}}{${d}}`, { sin: 'saamne ÷ lambi', cos: 'paas ÷ lambi', tan: 'saamne ÷ paas' }[f], { sin: 'opposite ÷ hypotenuse', cos: 'adjacent ÷ hypotenuse', tan: 'opposite ÷ adjacent' }[f]], [tf(fr(n, d)), 'Chhota karo', 'Simplify']], `${f}(${f === 'tan' ? `atan(Rational(${a},${b}))` : f === 'sin' ? `asin(Rational(${a},${c}))` : `acos(Rational(${b},${c}))`})`); }
    const sw = R(0, 1), s = fr(sw ? b : a, c), k = fr(sw ? a : b, c); return Q([`$\\sin\\theta=${tf(s)}$ (0 se 90° ke beech). $\\cos\\theta$ = ?`, `$\\sin\\theta=${tf(s)}$ (between 0 and 90°). $\\cos\\theta$ = ?`], null, k, [[`\\cos^2\\theta=1-\\left(${tf(s)}\\right)^2`, '$\\sin^2+\\cos^2=1$', '$\\sin^2+\\cos^2=1$'], [tf(k), 'Root lo', 'Take the root']], `sqrt(1-(${F(s)})**2)`);
  },
  radian: l => {
    const d = any([2, 3, 4, 5, 6, 9, 10, 12]), n = l === 1 ? 1 : R(1, 2 * d - 1), g = gcd(n, d), N = n / g, D = d / g, deg = 180 * N / D, T = `\\frac{${N === 1 ? '' : N}\\pi}{${D}}`;
    if (D === 1) return GEN.radian(l);
    return l < 3 ? Q(['Degree mein badlo', 'Convert to degrees'], T, deg, [[`${T.replace('\\pi', '\\times180')}`.replace('{\\times', '{'), '$\\pi$ ki jagah 180', '180 for $\\pi$'], [`${deg}^\\circ`, '', '']], `Rational(${N},${D})*180`)
      : Q([`${deg}° $=$ ? $\\times\\pi$ (jaise 3/4)`, `${deg}° $=$ ? $\\times\\pi$ (like 3/4)`], null, [N, D], [[`\\frac{${deg}}{180}`, '180 se baanto', 'Divide by 180'], [tf([N, D]), 'Chhota karo', 'Simplify']], `Rational(${deg},180)`);
  },
  /* ---------- discrete ---------- */
  sets: l => {
    const c = R(3, 9), a = c + R(4, 15), b = c + R(3, 14), t = a + b - c;
    if (l === 1) return Q([`$n(A)=${a}$, $n(B)=${b}$, dono mein ${c}. $n(A\\cup B)$?`, `$n(A)=${a}$, $n(B)=${b}$, ${c} in both. $n(A\\cup B)$?`], null, t, [[`${a}+${b}-${c}=${t}`, 'Dono wale do baar gine, ek baar hatao', 'Those in both were counted twice']], `${a}+${b}-${c}`);
    if (l === 2) { const n = R(3, 9); return Q([`${n} cheezon ke set ke kitne subset?`, `How many subsets has a set of ${n}?`], null, 2 ** n, [[`2^{${n}}=${2 ** n}`, 'Har cheez: lo ya chhodo', 'Each item: take or leave']], `2**${n}`); }
    const u = t + R(2, 9); return Q([`Class mein ${u}. ${a} chai peete, ${b} coffee, ${c} dono. Kitne <b>kuch nahi</b>?`, `A class of ${u}. ${a} drink tea, ${b} coffee, ${c} both. How many <b>neither</b>?`], null, u - t, [[`${a}+${b}-${c}=${t}`, 'Kuch na kuch peene wale', 'Those who drink something'], [`${u}-${t}=${u - t}`, '', '']], `${u}-(${a}+${b}-${c})`);
  },
  logic: l => {
    if (l === 1 && R(0, 1)) { const n = R(2, 6); return Q([`${n} variables ki truth table mein kitni rows?`, `How many rows for ${n} variables?`], null, 2 ** n, [[`2^{${n}}=${2 ** n}`, 'Har variable 2 tarah ka', 'Each variable has 2 values']], `2**${n}`); }
    const p = R(0, 1), q = R(0, 1), B = b => b ? 'T' : 'F', E = [['p\\land q', p & q, 'And'], ['p\\lor q', p | q, 'Or'], ['p\\to q', (1 - p) | q, 'Implies'], ['\\lnot p\\lor q', (1 - p) | q, 'NP'], ['p\\leftrightarrow q', +(p === q), 'Equivalent'], ['\\lnot(p\\land q)', 1 - (p & q), 'Nand']], [t, r, f] = E[R(0, l === 1 ? 2 : 5)], o = opts(r ? '\\text{True}' : '\\text{False}', [r ? '\\text{False}' : '\\text{True}']), P = p ? 'true' : 'false', S = q ? 'true' : 'false';
    return Q([`$p=${B(p)}$, $q=${B(q)}$. Sach ya jhooth?`, `$p=${B(p)}$, $q=${B(q)}$. True or false?`], t, o.a, [[`${t.replace(/p/g, B(p)).replace(/q/g, B(q))}`, { And: 'Dono sach chahiye', Or: 'Ek bhi sach kaafi', Implies: 'Jhooth sirf $T\\to F$', NP: 'Pehle ulta, phir OR', Equivalent: 'Dono same hon to sach', Nand: 'Pehle AND, phir ulta' }[f], { And: 'Both must be true', Or: 'One is enough', Implies: 'False only for $T\\to F$', NP: 'Flip first, then OR', Equivalent: 'True when both match', Nand: 'AND first, then flip' }[f]], [r ? '\\text{True}' : '\\text{False}', '', '']], f === 'NP' ? `Or(Not(${P}),${S})` : `${f}(${P},${S})`, { o: o.o, truth: r });
  },
  boolean: l => {
    const [a, b, c] = [R(0, 1), R(0, 1), R(0, 1)], E = [['A+BC', a | (b & c), 'a|(b&c)'], ['(A+B)C', (a | b) & c, '(a|b)&c'], ["A'+B", (1 - a) | b, '(1-a)|b'], ["(AB)'", 1 - (a & b), '1-(a&b)'], ["AB+A'C", (a & b) | ((1 - a) & c), '(a&b)|((1-a)&c)'], ["(A+B)'+C", (1 - (a | b)) | c, '(1-(a|b))|c'], ['A\\oplus B', a ^ b, 'a^b']], [t, r, v] = E[R(l === 1 ? 0 : 1, l === 1 ? 2 : 6)];
    return Q([`$A=${a},\\;B=${b},\\;C=${c}$. Jawab 0 ya 1?`, `$A=${a},\\;B=${b},\\;C=${c}$. 0 or 1?`], t, r, [[t.replace('\\oplus', '#').replace(/A/g, a).replace(/B/g, b === 0 ? '0' : '1').replace(/C/g, c).replace(/(\d)(?=[\d(])/g, '$1\\cdot ').replace('#', '\\oplus '), 'Values daalo', 'Put in the values'], [`=${r}`, '+ = OR, · = AND, \' = ulta', '+ = OR, · = AND, \' = flip']], v.replace(/a/g, a).replace(/b/g, b).replace(/c/g, c));
  },
  relations: l => {
    const m = R(2, 6), n = R(2, 6);
    if (l === 1) return Q([`$|A|=${m}$, $|B|=${n}$. $A\\times B$ mein kitni jodiyan?`, `$|A|=${m}$, $|B|=${n}$. Pairs in $A\\times B$?`], null, m * n, [[`${m}\\times${n}=${m * n}`, 'Har ek ke saath har ek', 'Each with each']], `${m}*${n}`);
    if (l === 2) { const a = R(2, 6), b = NZ(-9, 9), x = R(1, 9); return Q([`$f(x)=${a}x ${pm(b)}$. $f^{-1}(${a * x + b})=$ ?`, `$f(x)=${a}x ${pm(b)}$. $f^{-1}(${a * x + b})=$ ?`], null, x, [[`${a}x ${pm(b)}=${a * x + b}`, 'Kaunsa $x$ ye deta hai?', 'Which $x$ gives this?'], [`x=${x}`, '', '']], `solve(${a}*x+(${b})-(${a * x + b}),x)[0]`); }
    const p = R(2, 4), q = R(2, 4); return Q([`${p} cheezon se ${q} cheezon tak kitne function ban sakte hain?`, `How many functions from ${p} items to ${q} items?`], null, q ** p, [[`${Array(p).fill(q).join('\\times')}=${q ** p}`, `${p} mein se har ek ke paas ${q} choice`, `Each of the ${p} has ${q} choices`]], `${q}**${p}`);
  },
  'number-system': l => {
    const n = R(l === 1 ? 5 : 18, l === 1 ? 31 : 100), b = n.toString(2);
    if (l === 1 || (l === 2 && R(0, 1))) return Q(['Decimal mein badlo', 'Convert to decimal'], `${b}_2`, n, [[[...b].map((d, i) => +d ? 2 ** (b.length - 1 - i) : null).filter(x => x !== null).join('+'), 'Jahan 1 hai wahan ki keemat', 'The places that hold a 1'], [String(n), '', '']], `int("${b}",2)`);
    if (l === 2) return Q(['Binary mein badlo (jaise 1011)', 'Convert to binary (like 1011)'], String(n), +b, [[`${n}=${[...b].map((d, i) => +d ? 2 ** (b.length - 1 - i) : null).filter(x => x !== null).join('+')}`, 'Badi keemat pehle nikaalo', 'Take out the largest first'], [b, 'Jo laga 1, jo nahi 0', '1 if used, 0 if not']], `int(bin(${n})[2:])`);
    const h = R(17, 250), H = h.toString(16).toUpperCase(); return Q(['Decimal mein badlo', 'Convert to decimal'], `\\text{${H}}_{16}`, h, [[`${parseInt(H[0], 16)}\\times16+${parseInt(H[1], 16)}`, 'A=10, B=11, ... F=15', 'A=10, B=11, ... F=15'], [String(h), '', '']], `int("${H}",16)`);
  },
  counting: l => {
    const n = R(4, 9), r = R(2, 3), top = Array.from({ length: r }, (_, i) => n - i).join('\\times');
    if (l === 1) { const a = R(2, 6), b = R(2, 5); return R(0, 1) ? Q([`${a} shirt, ${b} pant. Kitne jode?`, `${a} shirts, ${b} trousers. How many outfits?`], null, a * b, [[`${a}\\times${b}=${a * b}`, '"Aur phir" = guna', '"And then" = multiply']], `${a}*${b}`) : Q(FIND, `${r + 2}!`, fact(r + 2), [[Array.from({ length: r + 2 }, (_, i) => r + 2 - i).join('\\times'), '', ''], [String(fact(r + 2)), '', '']], `factorial(${r + 2})`); }
    return l === 2 || R(0, 1) ? Q([`${n} logon mein se ${r} ki <b>team</b>. Kitne tareeke?`, `A <b>team</b> of ${r} from ${n} people. How many ways?`], null, nCr(n, r), [[`{}^{${n}}C_{${r}}=\\frac{${top}}{${r}!}`, 'Order bekaar: C', 'Order does not matter: C'], [String(nCr(n, r)), '', '']], `binomial(${n},${r})`)
      : Q([`${n} daudne wale. ${['', '', '1st aur 2nd', '1st, 2nd, 3rd'][r]} kitne tareeke se?`, `${n} runners. In how many ways can ${['', '', '1st and 2nd', '1st, 2nd and 3rd'][r]} be filled?`], null, fact(n) / fact(n - r), [[`{}^{${n}}P_{${r}}=${top}`, 'Order zaroori: P', 'Order matters: P'], [String(fact(n) / fact(n - r)), '', '']], `ff(${n},${r})`);
  },
  induction: l => {
    const a = R(1, 5), d = R(2, 6), n = R(4, 8);
    if (l === 1) return Q([`$T(${n})=$ ?`, `$T(${n})=$ ?`], `T(1)=${a},\\;T(n)=T(n-1)+${d}`, a + d * (n - 1), [[`${a}+${d}\\times${n - 1}`, `${n - 1} baar joda`, `Added ${n - 1} times`], [String(a + d * (n - 1)), '', '']], `${a}+${d}*(${n}-1)`);
    const m = R(3, 5), k = l === 2 ? 2 : R(2, 3), c = R(1, 3), t = [a]; for (let i = 1; i < m; i++) t.push(t[i - 1] * k + c);
    return Q([`$T(${m})=$ ?`, `$T(${m})=$ ?`], `T(1)=${a},\\;T(n)=${k}T(n-1)+${c}`, t[m - 1], t.slice(1).map((x, i) => [`T(${i + 2})=${k}\\times${t[i]}+${c}=${x}`, '', '']), Array(m - 1).fill(0).reduce(s => `(${k}*${s}+${c})`, a));
  },
  'graph-theory': l => {
    if (l === 1) { const n = R(4, 15); return R(0, 1) ? Q([`Tree mein ${n} points. Kitni edges?`, `A tree with ${n} dots. How many edges?`], null, n - 1, [[`${n}-1=${n - 1}`, 'Tree: $V-1$', 'Tree: $V-1$']], `${n}-1`) : Q([`${n} log, sab ek-doosre se juda. Edges?`, `${n} people, all linked to each other. Edges?`], null, n * (n - 1) / 2, [[`\\frac{${n}\\times${n - 1}}2=${n * (n - 1) / 2}`, '', '']], `binomial(${n},2)`); }
    if (l === 2) { const d = Array.from({ length: 5 }, () => R(1, 4)); if (d.reduce((a, b) => a + b) % 2) d[0]++; const s = d.reduce((a, b) => a + b); return Q([`Degrees: ${d.join(', ')}. Edges?`, `Degrees: ${d.join(', ')}. Edges?`], null, s / 2, [[`${d.join('+')}=${s}`, '', ''], [`${s}\\div2=${s / 2}`, 'Har edge ke do sire', 'Each edge has two ends']], `Rational(${d.join('+')},2)`); }
    const v = R(5, 12), f = R(2, 6), e = v + f - 2; return Q([`Planar graph: $V=${v}$, $E=${e}$. Faces $F$?`, `Planar graph: $V=${v}$, $E=${e}$. Faces $F$?`], null, f, [[`F=2-V+E=2-${v}+${e}=${f}`, 'Euler', 'Euler']], `2-${v}+${e}`);
  },
  /* ---------- matrix ---------- */
  matrix: l => {
    if (l === 1) { const a = [R(1, 6), R(1, 6)], b = [R(1, 6), R(1, 6)]; return Q(FIND, `\\begin{bmatrix}${a.join('&')}\\end{bmatrix}\\begin{bmatrix}${b.join('\\\\')}\\end{bmatrix}`, a[0] * b[0] + a[1] * b[1], [[`${a[0]}\\times${b[0]}+${a[1]}\\times${b[1]}`, 'Jodi-jodi guna', 'Multiply in pairs'], [String(a[0] * b[0] + a[1] * b[1]), '', '']], `(Matrix([[${a}]])*Matrix([${b}]))[0]`); }
    const e = () => l === 2 ? R(0, 5) : R(-4, 5), A = [[e(), e()], [e(), e()]], B = [[e(), e()], [e(), e()]], i = R(0, 1), j = R(0, 1), m = M => `\\begin{bmatrix}${M.map(r => r.join('&')).join('\\\\')}\\end{bmatrix}`, r = A[i][0] * B[0][j] + A[i][1] * B[1][j];
    return Q([`Jawab ki row ${i + 1}, column ${j + 1} mein kya?`, `What is in row ${i + 1}, column ${j + 1} of the answer?`], m(A) + m(B), r, [[`(${A[i][0]})(${B[0][j]})+(${A[i][1]})(${B[1][j]})`, `Left ki row ${i + 1}, right ka column ${j + 1}`, `Row ${i + 1} of the left, column ${j + 1} of the right`], [String(r), '', '']], `(Matrix(${JSON.stringify(A)})*Matrix(${JSON.stringify(B)}))[${i},${j}]`);
  },
  determinant: l => {
    const e = () => l === 1 ? R(1, 7) : NZ(-5, 6), D = M => `\\begin{vmatrix}${M.map(r => r.join('&')).join('\\\\')}\\end{vmatrix}`;
    if (l < 3) { const M = [[e(), e()], [e(), e()]], r = M[0][0] * M[1][1] - M[0][1] * M[1][0]; return Q(FIND, D(M), r, [[`(${M[0][0]})(${M[1][1]})-(${M[0][1]})(${M[1][0]})`, '$ad-bc$', '$ad-bc$'], [`${M[0][0] * M[1][1]} ${pm(-M[0][1] * M[1][0])}=${r}`, '', '']], `Matrix(${JSON.stringify(M)}).det()`); }
    const z = () => R(0, 4), M = [[z(), z(), z()], [z(), z(), z()], [z(), z(), z()]], [a, b, c] = M[0], c1 = M[1][1] * M[2][2] - M[1][2] * M[2][1], c2 = M[1][0] * M[2][2] - M[1][2] * M[2][0], c3 = M[1][0] * M[2][1] - M[1][1] * M[2][0], r = a * c1 - b * c2 + c * c3;
    return Q(FIND, D(M), r, [[`${a}(${c1})-${b}(${c2})+${c}(${c3})`, 'Pehli row, nishaan + − +', 'First row, signs + − +'], [String(r), '', '']], `Matrix(${JSON.stringify(M)}).det()`);
  },
  eigen: l => {
    let p = R(1, 7), q = l === 1 ? R(1, 7) : NZ(-4, 7); if (p === q) return GEN.eigen(l);
    const hi = Math.max(p, q), a = l === 1 ? p : p + R(1, 3) * any([1, -1]), d = p + q - a, bc = a * d - p * q, b = l === 1 ? R(0, 4) : any([1, -1, 2].filter(x => bc % x === 0)), c = l === 1 ? 0 : bc / b;
    return Q(['<b>Bada</b> eigenvalue?', 'The <b>larger</b> eigenvalue?'], `\\begin{bmatrix}${a}&${b}\\\\${c}&${d}\\end{bmatrix}`, hi, l === 1 ? [[`\\lambda=${a},\\;${d}`, 'Neeche 0 hai: diagonal hi eigenvalues', '0 below: the diagonal gives them'], [String(hi), '', '']] : [[`\\text{jod}=${a} ${pm(d)}=${p + q}`, 'Diagonal ka jod', 'Sum of the diagonal'], [`\\text{guna}=${a * d} ${pm(-b * c)}=${p * q}`, 'Determinant', 'Determinant'], [`${Math.min(p, q)},\\;${hi}`, 'Do number jinka jod aur guna ye hai', 'Two numbers with that sum and product']], `max(Matrix([[${a},${b}],[${c},${d}]]).eigenvals())`);
  },
  /* ---------- stats ---------- */
  averages: l => {
    if (l === 1) { const v = mix([R(1, 4), R(5, 8), R(9, 12), R(13, 16), R(17, 20)]), s = [...v].sort((a, b) => a - b); return Q(['Median?', 'The median?'], v.join(',\\;'), s[2], [[s.join(',\\;'), 'Pehle line mein lagao', 'First put them in order'], [String(s[2]), 'Beech wala', 'The middle one']], `sorted([${v}])[2]`); }
    const m = R(4, 12), d = any([[1, -1, 2, -2], [3, -3, 1, -1], [2, 0, -2, 0], [4, -4, 0, 0], [1, 1, -1, -1], [3, -1, -1, -1]]), v = mix(d).map(x => x + m), sq = v.reduce((s, x) => s + (x - m) ** 2, 0);
    return l === 2 ? Q(['Mean?', 'The mean?'], v.join(',\\;'), m, [[`${v.join('+')}=${4 * m}`, '', ''], [`${4 * m}\\div4=${m}`, '', '']], `Rational(${v.join('+')},4)`)
      : Q(['Variance $\\sigma^2$ ($n$ se baanto)?', 'The variance $\\sigma^2$ (divide by $n$)?'], v.join(',\\;'), sq / 4, [[`\\bar x=${m}`, '', ''], [v.map(x => `(${x - m})^2`).join('+') + `=${sq}`, 'Fark ke square', 'Squares of the gaps'], [`${sq}\\div4=${dec(sq / 4)}`, '', '']], `sum([(i-Rational(${v.join('+')},4))**2 for i in [${v}]])/4`);
  },
  probability: l => {
    const r = R(2, 6), b = R(2, 6), t = r + b;
    if (l === 1) return Q([`${r} laal, ${b} neeli goli. Laal ka chance? (3/5 jaise)`, `${r} red, ${b} blue balls. Chance of red? (like 3/5)`], null, fr(r, t), [[`\\frac{${r}}{${r}+${b}}=\\frac{${r}}{${t}}`, 'Kaam ke ÷ kul', 'Favourable ÷ total'], [tf(fr(r, t)), 'Chhota karo', 'Simplify']], `Rational(${r},${r}+${b})`);
    if (l === 2) { const n = R(2, 5); if (R(0, 1)) { const m = R(1, 3), w = any([4, 6]), z = fr(w ** m - (w - 1) ** m, w ** m); return Q([`${w} mukh wala paasa ${m} baar. Kam se kam ek baar 1? (7/16 jaise)`, `A ${w}-sided die, ${m} ${m > 1 ? 'throws' : 'throw'}. At least one 1? (like 7/16)`], null, z, [[`1-\\left(\\frac{${w - 1}}{${w}}\\right)^{${m}}`, '1 − "ek bhi nahi"', '1 − "none"'], [tf(z), '', '']], `1-Rational(${w - 1},${w})**${m}`); } return Q([`${n} sikke. Kam se kam ek heads? (3/4 jaise)`, `${n} coins. At least one head? (like 3/4)`], null, [2 ** n - 1, 2 ** n], [[`1-\\left(\\frac12\\right)^{${n}}`, '1 − "ek bhi nahi"', '1 − "none"'], [tf([2 ** n - 1, 2 ** n]), '', '']], `1-Rational(1,2)**${n}`); }
    const f = fr(r * (r - 1), t * (t - 1)); return Q([`${r} laal, ${b} neeli. Do nikaali, wapas nahi rakhi. Dono laal?`, `${r} red, ${b} blue. Take two without putting back. Both red?`], null, f, [[`\\frac{${r}}{${t}}\\times\\frac{${r - 1}}{${t - 1}}`, 'Doosri baar ek laal kam, ek goli kam', 'The second time: one red fewer, one ball fewer'], [tf(f), '', '']], `Rational(${r},${t})*Rational(${r - 1},${t - 1})`);
  },
  bayes: l => {
    if (l === 1) { const k = R(1, 4), n = R(k + 1, 6), w = 6 - k; return Q([`Paasa: ${k} se bada aaya. ${n} hone ka chance? (1/3 jaise)`, `A die shows more than ${k}. Chance it is ${n}? (like 1/3)`], null, [1, w], [[`${Array.from({ length: w }, (_, i) => k + 1 + i).join(',')}`, 'Nayi chhoti duniya', 'The new smaller world'], [tf([1, w]), '', '']], `Rational(1,6)/Rational(${w},6)`); }
    const a = R(2, 9) * 2, b = R(2, 9) * 2, c = R(1, a - 1), d = R(1, b - 1), f = fr(c, c + d);
    return Q([`${a} ladke (${c} chashme wale), ${b} ladkiyan (${d} chashme wali). Chashma dikha. Ladka hone ka chance?`, `${a} boys (${c} wear glasses), ${b} girls (${d} wear glasses). You see glasses. Chance it is a boy?`], null, f, [[`${c}+${d}=${c + d}`, 'Duniya: sirf chashme wale', 'The world: only those with glasses'], [`\\frac{${c}}{${c + d}}${f[1] !== c + d ? '=' + tf(f) : ''}`, '', '']], `(Rational(${c},${a})*Rational(${a},${a + b}))/(Rational(${c},${a})*Rational(${a},${a + b})+Rational(${d},${b})*Rational(${b},${a + b}))`);
  },
  distributions: l => {
    if (l === 1) { const m = R(4, 10) * 10, s = R(2, 10), z = NZ(-3, 3); return Q([`$\\mu=${m}$, $\\sigma=${s}$. $x=${m + z * s}$ ka $z$?`, `$\\mu=${m}$, $\\sigma=${s}$. The $z$ of $x=${m + z * s}$?`], null, z, [[`\\frac{${m + z * s}-${m}}{${s}}=\\frac{${z * s}}{${s}}`, 'Fark ÷ SD', 'Gap ÷ SD'], [String(z), '', '']], `Rational(${m + z * s}-${m},${s})`); }
    if (l === 2) { const n = R(2, 20) * 10, p = any([1, 2, 3, 5]); return Q([`${n} koshish, safalta $p=${p / 10}$. Mean $np$?`, `${n} tries, success $p=${p / 10}$. The mean $np$?`], null, n * p / 10, [[`${n}\\times${p / 10}=${n * p / 10}`, '', '']], `${n}*Rational(${p},10)`); }
    const n = R(3, 5), r = R(1, n - 1), f = fr(nCr(n, r), 2 ** n); return Q([`${n} sikke. Theek ${r} heads? (3/8 jaise)`, `${n} coins. Exactly ${r} heads? (like 3/8)`], null, f, [[`{}^{${n}}C_{${r}}=${nCr(n, r)}`, 'Kaunse heads?', 'Which ones are heads?'], [`\\frac{${nCr(n, r)}}{2^{${n}}}=${tf(f)}`, '', '']], `binomial(${n},${r})*Rational(1,2)**${n}`);
  },
  correlation: l => {
    const m = NZ(-4, 5), c = R(1, 12), x = R(2, 9);
    if (l === 1) return Q([`Line $y=${m}x+${c}$. $x=${x}$ par andaaza?`, `Line $y=${m}x+${c}$. The prediction at $x=${x}$?`], null, m * x + c, [[`${m}\\times${x}+${c}=${m * x + c}`, '', '']], `${m}*${x}+${c}`);
    const a = R(2, 6), b = R(3, 12), k = NZ(-3, 4);
    if (l === 2) return Q([`$\\bar x=${a}$, $\\bar y=${b}$, $m=${k}$. $c$ = ?`, `$\\bar x=${a}$, $\\bar y=${b}$, $m=${k}$. $c$ = ?`], null, b - k * a, [[`c=\\bar y-m\\bar x=${b}-(${k})(${a})`, 'Line average se guzarti hai', 'The line passes through the averages'], [String(b - k * a), '', '']], `${b}-(${k})*${a}`);
    const y = [R(1, 9), R(1, 9), R(1, 9)], f = fr(y[2] - y[0], 2); return Q([`Points (1, ${y[0]}), (2, ${y[1]}), (3, ${y[2]}). Best line ka slope?`, `Points (1, ${y[0]}), (2, ${y[1]}), (3, ${y[2]}). Slope of the best line?`], null, f, [[`\\bar x=2:\\;x-\\bar x=-1,0,1`, '', ''], [`(-1)(${y[0]})+0+(1)(${y[2]})=${y[2] - y[0]}`, 'Upar wala', 'The top'], [`\\frac{${y[2] - y[0]}}{2}=${tf(f)}`, 'Neeche $1+0+1=2$', 'The bottom $1+0+1=2$']], `sum([(i-2)*j for i,j in zip([1,2,3],[${y}])])/Integer(2)`);
  },
  /* ---------- calculus ---------- */
  limits: l => {
    const a = R(1, 9);
    if (l === 1) return Q(FIND, `\\lim_{x\\to${a}}\\frac{x^2-${a * a}}{x-${a}}`, 2 * a, [[`\\frac{(x-${a})(x+${a})}{x-${a}}=x+${a}`, 'Factor, kaato', 'Factor and cancel'], [`${a}+${a}=${2 * a}`, '', '']], `limit((x**2-${a * a})/(x-${a}),x,${a})`);
    if (l === 2) { const p = R(1, 9), q = R(1, 9), f = fr(p, q), b = R(1, 9), c = R(1, 9); return Q([`Nikaalo (3/2 jaise)`, 'Work out (like 3/2)'], `\\lim_{x\\to\\infty}\\frac{${poly([p, b, 0])}}{${poly([q, 0, c])}}`, f, [[`\\frac{${p}x^2}{${q}x^2}`, 'Sirf sabse badi power', 'Only the biggest power'], [tf(f), '', '']], `limit((${p}*x**2+${b}*x)/(${q}*x**2+${c}),x,oo)`); }
    const k = R(2, 9), m = R(1, 5), f = fr(k, m); return Q(['Nikaalo (3/2 jaise)', 'Work out (like 3/2)'], `\\lim_{x\\to0}\\frac{\\sin ${k}x}{${m === 1 ? '' : m}x}`, f, [[`\\frac{\\sin ${k}x}{${k}x}\\times\\frac{${k}}{${m}}`, `$\\frac{\\sin u}{u}\\to1$`, `$\\frac{\\sin u}{u}\\to1$`], [tf(f), '', '']], `limit(sin(${k}*x)/(${m}*x),x,0)`);
  },
  derivative: l => {
    const c = l === 1 ? [R(1, 5), NZ(-6, 6), NZ(-9, 9)] : [R(1, 3), NZ(-4, 4), NZ(-6, 6), NZ(-9, 9)], n = l === 3 ? NZ(-3, 3) : R(1, 3), d = c.slice(0, -1).map((k, i) => k * (c.length - 1 - i));
    return Q([`$f'(${n})=$ ?`, `$f'(${n})=$ ?`], `f(x)=${poly(c)}`, val(d, n), [[`f'(x)=${poly(d)}`, 'Power aage, ek kam', 'Power in front, one less'], [`f'(${n})=${val(d, n)}`, `$x=${n}$ daalo`, `Put $x=${n}$`]], `diff(${c.map((k, i) => `(${k})*x**${c.length - 1 - i}`).join('+')},x).subs(x,${n})`);
  },
  'derivative-rules': l => {
    const a = R(2, 5), b = NZ(-3, 3), n = R(2, 4);
    if (l === 1) return Q(["$f'(0)=$ ?", "$f'(0)=$ ?"], `f(x)=(${a}x ${pm(b)})^{${n}}`, n * b ** (n - 1) * a, [[`${n}(${a}x ${pm(b)})^{${n - 1}}\\times${a}`, 'Bahar, phir andar', 'Outside, then inside'], [`${n}(${b})^{${n - 1}}\\times${a}=${n * b ** (n - 1) * a}`, '$x=0$', '$x=0$']], `diff((${a}*x+(${b}))**${n},x).subs(x,0)`);
    if (l === 2) { const k = R(1, 3), r = 2 * k * (a * k + b) + k * k * a; return Q([`$f'(${k})=$ ?`, `$f'(${k})=$ ?`], `f(x)=x^2(${a}x ${pm(b)})`, r, [[`2x(${a}x ${pm(b)})+x^2(${a})`, "$u'v+uv'$", "$u'v+uv'$"], [`${2 * k * (a * k + b)} + ${k * k * a}=${r}`, `$x=${k}$`, `$x=${k}$`]], `diff(x**2*(${a}*x+(${b})),x).subs(x,${k})`); }
    const m = NZ(-6, 7), T = any([[`e^{${m}x}`, m, `exp(${m}*x)`, `${m}e^{${m}x}`], [`\\sin(${m}x)`, m, `sin(${m}*x)`, `${m}\\cos(${m}x)`], [`x\\,e^{${m}x}`, 1, `x*exp(${m}*x)`, `e^{${m}x}+${m}xe^{${m}x}`]]); return Q(["$f'(0)=$ ?", "$f'(0)=$ ?"], `f(x)=${T[0]}`, T[1], [[T[3].replace('+-', '-'), 'Chain (aur product) rule', 'Chain (and product) rule'], [String(T[1]), '$x=0$', '$x=0$']], `diff(${T[2]},x).subs(x,0)`);
  },
  maxmin: l => {
    const h = NZ(l === 1 ? 1 : -6, 9), k = NZ(-9, 9), a = l === 1 ? 1 : R(1, 3);
    if (l < 3) return Q(['Kis $x$ par sabse chhota?', 'At which $x$ is it smallest?'], `f(x)=${poly([a, -2 * a * h, a * h * h + k])}`, h, [[`f'(x)=${poly([2 * a, -2 * a * h])}=0`, '', ''], [`x=${h}`, '', '']], `solve(diff(${a}*x**2+(${-2 * a * h})*x+(${a * h * h + k}),x),x)[0]`);
    const s = R(3, 15); return Q([`${4 * s} m taar se rectangle. Sabse bada area?`, `A rectangle from ${4 * s} m of wire. The largest area?`], null, s * s, [[`A=x(${2 * s}-x)`, 'Aadha gher', 'Half the perimeter'], [`A'=${2 * s}-2x=0\\Rightarrow x=${s}`, '', ''], [`${s}\\times${s}=${s * s}`, 'Square', 'A square']], `(${2 * s}*x-x**2).subs(x,solve(diff(${2 * s}*x-x**2,x),x)[0])`);
  },
  integration: l => {
    const b = R(1, 4), n = l === 1 ? 1 : R(1, 2), k = R(1, 4), c = l === 1 ? 0 : NZ(-3, 5), p = fr(k * b ** (n + 1), n + 1), r = fr(p[0] + c * b * p[1], p[1]);
    if (l < 3) return Q(['Nikaalo (fraction ho to 3/2 jaise)', 'Work out (fractions like 3/2)'], `\\int_0^{${b}}(${poly(n === 2 ? [k, 0, c] : [k, c])})\\,dx`, r, [[`\\left[\\frac{${k === 1 ? '' : k}x^{${n + 1}}}{${n + 1}}${c ? ` ${pm(c)}x` : ''}\\right]_0^{${b}}`, 'Power 1 badhao, naye se baanto', 'Raise the power, divide by it'], [tf(r), 'Upar − neeche', 'Upper − lower']], `integrate(${k}*x**${n}+(${c}),(x,0,${b}))`);
    const a = R(1, 2), e = a + R(1, 3), s = fr(e ** 3 - a ** 3, 3); return Q(['Nikaalo (7/3 jaise)', 'Work out (like 7/3)'], `\\int_{${a}}^{${e}}x^2\\,dx`, s, [[`\\frac{${e}^3-${a}^3}3=\\frac{${e ** 3 - a ** 3}}3`, '', ''], [tf(s), '', '']], `integrate(x**2,(x,${a},${e}))`);
  },
  'integration-tricks': l => {
    const n = R(1, l + 2), c = R(1, 2), A = c ** (n + 1), B = (c + 1) ** (n + 1), f = fr(B - A, n + 1);
    if (l < 3) return Q(['$u$ rakh kar nikaalo (3/2 jaise)', 'Use a substitution (like 3/2)'], `\\int_0^1 2x(x^2+${c})^{${n}}\\,dx`, f, [[`u=x^2+${c},\\;du=2x\\,dx`, `$u$: ${c} se ${c + 1}`, `$u$ from ${c} to ${c + 1}`], [`\\left[\\frac{u^{${n + 1}}}{${n + 1}}\\right]_{${c}}^{${c + 1}}=\\frac{${B}-${A}}{${n + 1}}`, '', ''], [tf(f), '', '']], `integrate(expand(2*x*(x**2+${c})**${n}),(x,0,1))`);
    const k = R(2, 9), [t, r, w, v] = any([[`\\int e^{${k}x}dx`, `\\frac{e^{${k}x}}{${k}}+C`, [`${k}e^{${k}x}+C`, `e^{${k}x}+C`, `\\frac{e^{${k + 1}x}}{${k + 1}}+C`], `diff(exp(${k}*x)/${k},x)-exp(${k}*x)`], [`\\int\\cos ${k}x\\,dx`, `\\frac{\\sin ${k}x}{${k}}+C`, [`${k}\\sin ${k}x+C`, `-\\frac{\\sin ${k}x}{${k}}+C`, `\\sin ${k}x+C`], `diff(sin(${k}*x)/${k},x)-cos(${k}*x)`], [`\\int\\frac{2x}{x^2+${k}}dx`, `\\ln(x^2+${k})+C`, [`\\frac{1}{x^2+${k}}+C`, `2\\ln(x^2+${k})+C`, `\\ln(2x)+C`], `simplify(diff(log(x**2+${k}),x)-2*x/(x**2+${k}))`], [`\\int xe^x\\,dx`, `e^x(x-1)+C`, [`xe^x+C`, `e^x(x+1)+C`, `\\frac{x^2e^x}2+C`], `simplify(diff(exp(x)*(x-1),x)-x*exp(x))`]]), o = opts(r, w);
    return Q(['Sahi jawab chuno', 'Choose the right answer'], t, o.a, [[r, 'Derivative lo: wapas sawaal aata hai', 'Differentiate it and the question comes back']], v, { o: o.o, zero: true });
  },
  partial: l => {
    const a = R(1, 5), b = NZ(-4, 5), p = R(1, 4), q = R(1, 4), wx = R(0, 1), f = l === 1 ? `${a === 1 ? '' : a}x^2 ${pm(b)}y` : `${a === 1 ? '' : a}x^2y ${pm(b)}y^2`, r = l === 1 ? (wx ? 2 * a * p : b) : (wx ? 2 * a * p * q : a * p * p + 2 * b * q);
    return Q([`(${p}, ${q}) par $\\frac{\\partial f}{\\partial ${wx ? 'x' : 'y'}}$ = ?`, `$\\frac{\\partial f}{\\partial ${wx ? 'x' : 'y'}}$ at (${p}, ${q})?`], `f=${f}`, r, [[wx ? (l === 1 ? `${2 * a}x` : `${2 * a}xy`) : (l === 1 ? `${b}` : `${a === 1 ? '' : a}x^2 ${pm(2 * b)}y`), wx ? '$y$ ko number maano' : '$x$ ko number maano', wx ? 'Treat $y$ as a number' : 'Treat $x$ as a number'], [String(r), 'Values daalo', 'Put in the values']], `diff(${l === 1 ? `${a}*x**2+(${b})*y` : `${a}*x**2*y+(${b})*y**2`},${wx ? 'x' : 'y'}).subs({x:${p},y:${q}})`);
  },
  numerical: l => {
    if (l === 1) { const x = R(2, 9), k = NZ(Math.max(-3, 1 - x), 4), N = x * x + k * x, g = (x + N / x) / 2; return Q([`$\\sqrt{${N}}$ ke liye $x=${x}$. Agla andaaza (average of $x$ aur $\\frac{N}x$)?`, `For $\\sqrt{${N}}$, $x=${x}$. The next guess (average of $x$ and $\\frac{N}x$)?`], null, g, [[`\\frac{${N}}{${x}}=${N / x}`, '', ''], [`\\frac{${x}+${N / x}}2=${dec(g)}`, '', '']], `(${x}+Rational(${N},${x}))/2`); }
    const y = [R(0, 9), R(1, 9), R(0, 9)]; if (l === 2) return Q([`$y$: ${y.join(', ')}, $h=2$. Trapezoidal se?`, `$y$: ${y.join(', ')}, $h=2$. By the trapezoidal rule?`], null, y[0] + 2 * y[1] + y[2], [[`\\frac22[${y[0]}+2(${y[1]})+${y[2]}]`, 'Kinaare ek baar, beech do baar', 'Ends once, middle twice'], [String(y[0] + 2 * y[1] + y[2]), '', '']], `Rational(2,2)*(${y[0]}+2*${y[1]}+${y[2]})`);
    const x = R(1, 4), c = R(1, 15), f = x * x - c, r = fr(2 * x * x - f, 2 * x); return Q([`Newton: $f(x)=x^2-${c}$, $x_0=${x}$. $x_1$ = ? (5/2 jaise)`, `Newton: $f(x)=x^2-${c}$, $x_0=${x}$. $x_1$ = ? (like 5/2)`], null, r, [[`f(${x})=${f},\\;f'(${x})=${2 * x}`, '', ''], [`${x}-\\frac{${f}}{${2 * x}}=${tf(r)}`, '', '']], `${x}-Rational(${f},${2 * x})`);
  },
  differential: l => {
    const a = R(1, 9) * 10, n = R(2, 6);
    if (l === 1) return Q([`Har ghante double. Abhi ${a}. ${n} ghante baad?`, `Doubles every hour. Now ${a}. After ${n} hours?`], null, a * 2 ** n, [[`${a}\\times2^{${n}}`, `${n} baar double`, `Doubled ${n} times`], [String(a * 2 ** n), '', '']], `${a}*2**${n}`);
    if (l === 2) { const k = R(2, 5), s = R(1, 9) * 2 ** k * 5; return Q([`Aadhi umar 3 saal. Abhi ${s} g. ${3 * k} saal baad?`, `The half-life is 3 years. Now ${s} g. After ${3 * k} years?`], null, s / 2 ** k, [[`${3 * k}\\div3=${k}`, 'Kitni baar aadha', 'How many halvings'], [`${s}\\div2^{${k}}=${dec(s / 2 ** k)}`, '', '']], `Rational(${s},2**${k})`); }
    const r = R(20, 30), g = R(1, 4) * 16, k = R(2, 3); return Q([`Kamra ${r}°C, chai ${r + g}°C. Fark har 10 min mein aadha. ${10 * k} min baad chai?`, `Room ${r}°C, tea ${r + g}°C. The gap halves every 10 min. The tea after ${10 * k} min?`], null, r + g / 2 ** k, [[`\\text{fark}:\\;${Array.from({ length: k + 1 }, (_, i) => g / 2 ** i).join('\\to')}`, 'Fark aadha hota hai, temperature nahi', 'The gap halves, not the temperature'], [`${r}+${g / 2 ** k}=${r + g / 2 ** k}`, '', '']], `${r}+Rational(${g},2**${k})`);
  },
  /* ---------- ml & science ---------- */
  'ml-vectors': l => {
    if (l === 2) { const [a, b, c] = tri(); return Q(['Vector ki lambai?', 'The length of the vector?'], `[${a},\\;${-b}]`, c, [[`\\sqrt{${a * a}+${b * b}}=\\sqrt{${c * c}}`, '', ''], [String(c), '', '']], `sqrt(${a}**2+(${-b})**2)`); }
    const n = l === 1 ? 2 : 3, a = Array.from({ length: n }, () => R(-4, 5)), b = Array.from({ length: n }, () => R(-4, 5)), r = a.reduce((s, x, i) => s + x * b[i], 0);
    return Q(['Dot product?', 'The dot product?'], `[${a.join(',')}]\\cdot[${b.join(',')}]`, r, [[a.map((x, i) => x * b[i]).join('+').replace(/\+-/g, '-'), 'Jodi-jodi guna', 'Multiply in pairs'], [String(r), '', '']], `Matrix([${a}]).dot(Matrix([${b}]))`);
  },
  'ml-gradient': l => {
    const w = R(-3, 6), g = NZ(-9, 9) * 2, e = any([1, 5]);
    if (l === 1) return Q([`$w=${w}$, gradient $=${g}$, $\\eta=${e / 10}$. Naya $w$?`, `$w=${w}$, gradient $=${g}$, $\\eta=${e / 10}$. The new $w$?`], null, (10 * w - g * e) / 10, [[`${w}-${e / 10}\\times(${g})`, 'Gradient ke ulte', 'Against the gradient'], [dec((10 * w - g * e) / 10), '', '']], `${w}-Rational(${e},10)*(${g})`);
    const x = [R(1, 3), R(1, 4)], y = [R(1, 9), R(1, 9)], k = R(1, 3), er = x.map((v, i) => k * v - y[i]);
    return l === 2 ? Q([`Andaaze ${x.map(v => k * v).join(', ')}, asli ${y.join(', ')}. MSE?`, `Guesses ${x.map(v => k * v).join(', ')}, actual ${y.join(', ')}. The MSE?`], null, (er[0] ** 2 + er[1] ** 2) / 2, [[`(${er[0]})^2+(${er[1]})^2=${er[0] ** 2 + er[1] ** 2}`, 'Galti ke square', 'Squared errors'], [`\\div2=${dec((er[0] ** 2 + er[1] ** 2) / 2)}`, '', '']], `Rational((${k * x[0]}-${y[0]})**2+(${k * x[1]}-${y[1]})**2,2)`)
      : Q([`Data (${x[0]}, ${y[0]}), (${x[1]}, ${y[1]}), $\\hat y=wx$, $w=${k}$. MSE ka gradient $\\frac{\\partial L}{\\partial w}$?`, `Data (${x[0]}, ${y[0]}), (${x[1]}, ${y[1]}), $\\hat y=wx$, $w=${k}$. The gradient $\\frac{\\partial L}{\\partial w}$ of the MSE?`], null, er[0] * x[0] + er[1] * x[1], [[`\\hat y-y=${er[0]},\\;${er[1]}`, 'Galtiyan', 'Errors'], [`\\frac22[(${er[0]})(${x[0]})+(${er[1]})(${x[1]})]=${er[0] * x[0] + er[1] * x[1]}`, '', '']], `diff(((x*${x[0]}-${y[0]})**2+(x*${x[1]}-${y[1]})**2)/2,x).subs(x,${k})`);
  },
  'ml-loss': l => {
    if (l === 1) { const e = [R(1, 9), R(1, 9), R(1, 9)], s = e[0] + e[1] + e[2], f = fr(e[0], s); return Q([`$e^{z}$ nikal chuke hain: ${e.join(', ')}. Pehle ki softmax probability? (2/5 jaise)`, `The $e^{z}$ are already worked out: ${e.join(', ')}. Softmax probability of the first? (like 2/5)`], null, f, [[`${e.join('+')}=${s}`, 'Jod', 'Total'], [`\\frac{${e[0]}}{${s}}${f[1] !== s ? '=' + tf(f) : ''}`, '', '']], `Rational(${e[0]},${e.join('+')})`); }
    if (l === 2) { const n = R(1, 8); return Q([`${2 ** n} barabar chance wale nateeje. Entropy kitne bits?`, `${2 ** n} equally likely outcomes. Entropy in bits?`], null, n, [[`\\log_2${2 ** n}=${n}`, 'Barabar chance: seedha $\\log_2$', 'Equal chances: just $\\log_2$']], `-${2 ** n}*Rational(1,${2 ** n})*log(Rational(1,${2 ** n}),2)`); }
    const s = R(1, 9); return Q([`$\\sigma(z)=${s / 10}$. $\\sigma'(z)=\\sigma(1-\\sigma)$ = ?`, `$\\sigma(z)=${s / 10}$. $\\sigma'(z)=\\sigma(1-\\sigma)$ = ?`], null, s * (10 - s) / 100, [[`${s / 10}\\times${(10 - s) / 10}=${dec(s * (10 - s) / 100)}`, '', '']], `Rational(${s},10)*(1-Rational(${s},10))`);
  },
  physics: l => {
    const u = R(0, 10), a = R(1, 5) * 2, t = R(2, 8);
    if (l === 1) return R(0, 1) ? Q([`$u=${u}$, $a=${a}$, $t=${t}$. $v$ = ?`, `$u=${u}$, $a=${a}$, $t=${t}$. $v$ = ?`], null, u + a * t, [[`${u}+${a}\\times${t}=${u + a * t}`, '$v=u+at$', '$v=u+at$']], `${u}+${a}*${t}`) : Q([`${18 * t} km/h = kitne m/s?`, `${18 * t} km/h = how many m/s?`], null, 5 * t, [[`${18 * t}\\times\\frac5{18}=${5 * t}`, '', '']], `${18 * t}*Rational(1000,3600)`);
    if (l === 2) return Q([`$u=${u}$, $a=${a}$, $t=${t}$. Doori $s$?`, `$u=${u}$, $a=${a}$, $t=${t}$. The distance $s$?`], null, u * t + a * t * t / 2, [[`${u}\\times${t}+\\frac12\\times${a}\\times${t * t}`, '$s=ut+\\frac12at^2$', '$s=ut+\\frac12at^2$'], [String(u * t + a * t * t / 2), '', '']], `integrate(${u}+${a}*x,(x,0,${t}))`);
    const m = R(1, 10) * 2, v = R(2, 12); return Q([`${m} kg, ${v} m/s. Kinetic energy (J)?`, `${m} kg at ${v} m/s. Kinetic energy (J)?`], null, m * v * v / 2, [[`\\frac12\\times${m}\\times${v}^2`, '$\\frac12mv^2$', '$\\frac12mv^2$'], [String(m * v * v / 2), '', '']], `Rational(${m},2)*${v}**2`);
  }
};
