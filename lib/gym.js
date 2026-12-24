'use client';
// Dimaag Gym ke sawaal. Har game ka f(level) ek naya sawaal banata hai. Khelne wali screen: components/GymPlay.jsx
import { getState } from './store';
import { esc, pick, say, two } from './text';

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  mix = a => {
    a = [...a];
    for (let i = a.length; i > 1;) {
      const j = Math.floor(Math.random() * i--);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
const opts = (ans, near) => {
  const s = new Set([ans]);
  for (const n of mix(near)) if (s.size < 4 && Number.isFinite(n)) s.add(n);
  let k = 1;
  while (s.size < 4) {
    s.add(ans + (k % 2 ? k + 1 : -k));
    k++;
  }
  return mix([...s]);
};
const code = l => `<pre>${l.map(esc).join('\n')}</pre>`;

function pattern(lv) {
  const a = R(1, 9),
    d = R(2, 4 + lv),
    kinds = [
      () => {
        const s = [0, 1, 2, 3, 4, 5].map(i => a + d * i);
        return [s, `har baar +${d}`, `+${d} each time`];
      },
      () => {
        const k = R(2, 3),
          s = [0, 1, 2, 3, 4, 5].map(i => a * k ** i);
        return [s, `har baar ×${k}`, `×${k} each time`];
      },
      () => {
        const s = [1, 2, 3, 4, 5, 6].map(i => i * i + a);
        return [s, `n² + ${a}`, `n² + ${a}`];
      },
      () => {
        const e = R(1, d - 1),
          s = [a];
        for (let i = 0; i < 6; i++) s.push(s[i] + (i % 2 ? -e : d + 3));
        return [s, `+${d + 3}, phir −${e}`, `+${d + 3}, then −${e}`];
      },
      () => {
        const s = [a, a + d];
        for (let i = 0; i < 4; i++) s.push(s[i] + s[i + 1]);
        return [s, 'pichhle do ka jod', 'the sum of the last two'];
      },
      () => {
        const s = [a];
        for (let i = 0; i < 5; i++) s.push(s[i] + d + i * 2);
        return [s, `fark +2 badhta hai (${d}, ${d + 2}, ...)`, `the gap grows by 2 (${d}, ${d + 2}, ...)`];
      },
      () => {
        const s = [a];
        for (let i = 0; i < 5; i++) s.push(s[i] * 2 + (i % 2 ? -1 : 1));
        return [s, '×2 +1, phir ×2 −1', '×2 +1, then ×2 −1'];
      },
      () => {
        const b = R(20, 40),
          s = [];
        for (let i = 0; i < 4; i++) s.push(a + i * d, b - i * 3);
        return [s, `do line mili hui: +${d} aur −3`, `two mixed sequences: +${d} and −3`];
      }
    ];
  const [s, hi, en] = kinds[R(Math.max(0, Math.min(lv, 8) - 4), Math.min(kinds.length - 1, lv + 1))](),
    ans = s.pop(),
    g = s.at(-1) - s.at(-2);
  return {
    q: say('Agla number?', 'What comes next?'),
    big: s.join(', ') + ', ?',
    o: opts(ans, [s.at(-1) + g, ans + 1, ans - 2, ans + d, ans - d, ans + 10]),
    a: ans,
    why: [hi, en],
    sec: 25
  };
}
function trace(lv) {
  const a = R(2, 9),
    b = R(2, 9),
    n = R(3, 5),
    K = [
      () => [
        [`a = ${a}`, `b = ${b}`, 'a = b', 'b = a', 'print(a + b)'],
        2 * b,
        [a + b, 2 * a, b],
        ['a mein b aaya, phir b mein wahi wapas.', 'a took b, then b took the same value back.']
      ],
      () => [
        [`x = ${a * 7 + 3}`, 'print(x % 7 + x // 7)'],
        3 + a,
        [a, 3, a + 4],
        ['bacha hua + poora hissa.', 'The remainder + the whole part.']
      ],
      () => {
        let t = 0;
        for (let i = 0; i < n; i++) t += i;
        return [
          ['t = 0', `for i in range(${n}):`, '    t += i', 'print(t)'],
          t,
          [t + n, t - 1, n],
          [`0 se ${n - 1} tak ka jod. ${n} shaamil nahi.`, `The sum of 0 to ${n - 1}. ${n} is not included.`]
        ];
      },
      () => {
        let t = 0;
        for (let i = 1; i <= 6; i++) if (i % 2 === 0) t += i * a;
        return [
          ['t = 0', 'for i in range(1, 7):', '    if i % 2 == 0:', `        t += i * ${a}`, 'print(t)'],
          t,
          [t + a, t - 2 * a, 21 * a],
          [`2, 4, 6 hi judte hain: 12 × ${a}.`, `Only 2, 4, 6 count: 12 × ${a}.`]
        ];
      },
      () => {
        const s = [a, b, a + b, 1];
        return [
          [`n = [${s}]`, 'n.append(n[0])', 'n.pop(1)', 'print(n[1] + n[-1])'],
          a + b + a,
          [b + a, a + 1, a + b + 1],
          ['pop(1) ke baad n[1] teesra wala ban gaya.', 'After pop(1), n[1] is the old third item.']
        ];
      },
      () => {
        let x = a,
          c = 0;
        while (x < 50) {
          x *= 2;
          c++;
        }
        return [
          [`x = ${a}`, 'c = 0', 'while x < 50:', '    x *= 2', '    c += 1', 'print(c)'],
          c,
          [c + 1, c - 1, c + 2],
          [`x akhir mein ${x} hua.`, `x ends at ${x}.`]
        ];
      },
      () => [
        ['def f(n):', '    if n <= 1:', '        return 1', '    return n + f(n - 2)', `print(f(${n * 2 - 1}))`],
        n * n,
        [n * n - 1, n * 2, n * n + n],
        ['Odd numbers ka jod = n².', 'The sum of odd numbers is n².']
      ],
      () => {
        let t = 0;
        for (let i = 0; i < n; i++) for (let j = i; j < n; j++) t++;
        return [
          ['t = 0', `for i in range(${n}):`, `    for j in range(i, ${n}):`, '        t += 1', 'print(t)'],
          t,
          [n * n, t - 1, t + n],
          [`${n} + ${n - 1} + ... + 1.`, `${n} + ${n - 1} + ... + 1.`]
        ];
      }
    ];
  const [l, ans, near, why] = K[R(Math.max(0, Math.min(lv, 8) - 4), Math.min(K.length - 1, lv + 1))]();
  return {
    q: say('Bina chalaye: kya chhapega?', 'Without running it: what prints?'),
    html: code(l),
    o: opts(ans, near),
    a: ans,
    why,
    sec: 40
  };
}
function estimate(lv) {
  const K = [
    () => {
      const a = R(11, 29),
        b = R(11, 29);
      return [`${a} × ${b}`, a * b];
    },
    () => {
      const p = pick([5, 15, 20, 25, 30]),
        n = R(4, 30) * 20;
      return [getState().lang === 'hi' ? `${n} ka ${p}%` : `${p}% of ${n}`, (n * p) / 100];
    },
    () => {
      const a = R(31, 99),
        b = R(31, 99);
      return [`${a} × ${b}`, a * b];
    },
    () => {
      const b = R(6, 19),
        a = R(200, 2000);
      return [`${a} ÷ ${b}`, a / b];
    },
    () => {
      const n = pick([20, 30, 50, 70, 90, 120, 200, 300]);
      return [`√${n}`, Math.sqrt(n)];
    },
    () => {
      const n = R(7, 12);
      return [`2^${n}`, 2 ** n];
    }
  ];
  const [t, v] = K[R(0, Math.min(K.length - 1, lv))](),
    r = x => (x >= 100 ? Math.round(x / 10) * 10 : x >= 20 ? Math.round(x) : Math.round(x * 10) / 10),
    sp = Math.max(0.14, 0.4 - lv * 0.035),
    sh = R(0, 3),
    o = [0, 1, 2, 3].map(i => r(v * (1 + (i - sh) * sp)));
  return {
    q: say('Jaldi: sabse paas kaunsa?', 'Quick: which is closest?'),
    big: t,
    o: [...new Set(o)],
    a: r(v),
    why: [
      `Asli: ${+v.toFixed(2)}. Pehle gol numbers mein badlo, phir theek karo.`,
      `Exact: ${+v.toFixed(2)}. Round first, then correct.`
    ],
    sec: Math.max(7, 14 - lv)
  };
}
function memory(lv) {
  const names = mix(['chai', 'roti', 'aam', 'dosa', 'kela']).slice(0, Math.min(5, 2 + (lv >> 1))),
    v = {},
    seq = [];
  for (const n of names) {
    v[n] = R(1, 9);
    seq.push(`${n} = ${v[n]}`);
  }
  for (let i = 0; i < 1 + lv; i++) {
    const n = pick(names),
      k = R(1, 5),
      c = R(0, lv > 3 ? 2 : 1);
    if (c === 0) {
      v[n] += k;
      seq.push(`${n} += ${k}`);
    } else if (c === 1) {
      v[n] -= k;
      seq.push(`${n} -= ${k}`);
    } else {
      const m = pick(names);
      v[n] = v[m];
      seq.push(`${n} = ${m}`);
    }
  }
  const n = pick(names);
  return {
    q: say(`Yaad se: ‹${n}› ab kitna?`, `From memory: what is ‹${n}› now?`),
    seq,
    o: opts(v[n], [v[n] + 1, v[n] - 1, v[n] + 2, v[n] - 3]),
    a: v[n],
    why: [seq.join('  →  '), seq.join('  →  ')],
    sec: 15
  };
}
const BUGS = [
  [
    ['1 se n tak ka jod', 'Sum of 1 to n'],
    ['total = 0', 'for i in range(1, n):', '    total += i', 'print(total)'],
    1,
    ['n chhoot gaya: ‹range(1, n + 1)›.', 'n is left out: ‹range(1, n + 1)›.']
  ],
  [
    ['List ka sabse bada', 'Largest in the list'],
    ['best = 0', 'for x in nums:', '    if x > best:', '        best = x'],
    0,
    ['Sab minus hon to 0 galat jawab dega. ‹best = nums[0]›.', 'If all are negative, 0 is wrong. Use ‹best = nums[0]›.']
  ],
  [
    ['n ka factorial', 'Factorial of n'],
    ['r = 0', 'for i in range(1, n + 1):', '    r *= i', 'print(r)'],
    0,
    ['0 se guna karke sab 0. ‹r = 1›.', 'Multiplying from 0 gives 0. Use ‹r = 1›.']
  ],
  [
    ['Average nikaalo', 'Find the average'],
    ['s = 0', 'for x in nums:', '    s += x', '    avg = s / len(nums)', '    return avg'],
    4,
    [
      'return loop ke andar hai: pehle hi chakkar mein bahar.',
      'return is inside the loop: it leaves on the first pass.'
    ]
  ],
  [
    ['Even numbers hatao', 'Remove even numbers'],
    ['for x in nums:', '    if x % 2 == 0:', '        nums.remove(x)', 'print(nums)'],
    2,
    [
      'Jis list par ghoom rahe ho usi se hataoge to kuch chhoot jaate hain. Nayi list banao.',
      'Removing from the list you loop over skips items. Build a new list.'
    ]
  ],
  [
    ['Weekend hai kya?', 'Is it the weekend?'],
    ['d = input("din? ")', 'if d == "sat" or "sun":', '    print("chhutti")', 'else:', '    print("kaam")'],
    1,
    ['Hamesha True. ‹d == "sat" or d == "sun"›.', 'Always True. ‹d == "sat" or d == "sun"›.']
  ],
  [
    ['Umar mein 5 jodo', 'Add 5 to the age'],
    ['umar = input("umar? ")', 'nayi = umar + 5', 'print(nayi)'],
    1,
    ['input text deta hai. ‹int(umar) + 5›.', 'input returns text. ‹int(umar) + 5›.']
  ],
  [
    ['n se 1 tak ulti ginti', 'Count down from n to 1'],
    ['while n > 0:', '    print(n)', '    n + 1', 'print("done")'],
    2,
    ['n badla hi nahi (aur ulta bhi hai). ‹n -= 1›.', 'n never changes (and the sign is wrong). ‹n -= 1›.']
  ],
  [
    ['Gradient descent', 'Gradient descent'],
    ['for step in range(100):', '    p = w * x', '    g = 2 * (p - y) * x', '    w = w + lr * g'],
    3,
    ['Upar chadh rahe ho. Minus chahiye: ‹w - lr * g›.', 'That climbs uphill. It needs a minus: ‹w - lr * g›.']
  ],
  [
    ['PyTorch training', 'PyTorch training'],
    ['for x, y in data:', '    loss = f(model(x), y)', '    loss.backward()', '    opt.step()'],
    2,
    [
      '‹opt.zero_grad()› nahi hai, purane gradients judte jaayenge.',
      'No ‹opt.zero_grad()› before it, so old gradients pile up.'
    ]
  ],
  [
    ['Softmax', 'Softmax'],
    ['e = [math.exp(x) for x in z]', 's = sum(z)', 'p = [x / s for x in e]', 'print(p)'],
    1,
    ['Jod ‹e› ka chahiye, ‹z› ka nahi.', 'The sum must be of ‹e›, not ‹z›.']
  ],
  [
    ['Data taiyaar karo', 'Prepare the data'],
    ['s = StandardScaler()', 'X = s.fit_transform(X)', 'a, b = train_test_split(X)', 'model.fit(a)'],
    1,
    ['Data leakage: split se pehle fit kar diya.', 'Data leakage: it fits before the split.']
  ],
  [
    ['b ko a ki copy banao', 'Make b a copy of a'],
    ['a = [1, 2]', 'b = a', 'b.append(3)', 'print(a)'],
    1,
    ['Dono ek hi list hain. ‹b = a.copy()›.', 'Both are the same list. ‹b = a.copy()›.']
  ],
  [
    ['Binary search', 'Binary search'],
    [
      'while lo <= hi:',
      '    mid = (lo + hi) // 2',
      '    if a[mid] == t: return mid',
      '    if a[mid] < t: lo = mid',
      '    else: hi = mid - 1'
    ],
    3,
    ['‹lo = mid + 1› chahiye, warna loop atak sakta hai.', 'It needs ‹lo = mid + 1›, or the loop can hang.']
  ]
];
const CATCH = [
  [
    ['Python mein list', 'Lists in Python'],
    [
      ['Index 0 se shuru hota hai.', 'Indexes start at 0.'],
      ['‹nums[-1]› aakhri item hai.', '‹nums[-1]› is the last item.'],
      ['‹range(1, 5)› 1, 2, 3, 4, 5 deta hai.', '‹range(1, 5)› gives 1, 2, 3, 4, 5.']
    ],
    2,
    ['5 shaamil nahi hota.', '5 is not included.']
  ],
  [
    ['₹100 ka saaman, 20% badha phir 20% ghata', 'A price of 100, up 20% then down 20%'],
    [
      ['Badhne ke baad 120.', 'After the rise it is 120.'],
      ['120 ka 20% = 24.', '20% of 120 is 24.'],
      ['Isliye wapas 100 ho gaya.', 'So it is back to 100.']
    ],
    2,
    ['120 − 24 = 96.', '120 − 24 = 96.']
  ],
  [
    ['60 km/h se gaye, 40 km/h se wapas', 'Going at 60 km/h, back at 40 km/h'],
    [
      ['Dono taraf doori same hai.', 'The distance is the same both ways.'],
      ['Wapasi mein zyada time laga.', 'The return took longer.'],
      ['Average speed 50 km/h thi.', 'The average speed was 50 km/h.']
    ],
    2,
    ['48 km/h. Dheemi speed par zyada time bita.', '48 km/h. More time was spent at the slower speed.']
  ],
  [
    ['Computer aur decimals', 'Computers and decimals'],
    [
      ['Computer decimals binary mein rakhta hai.', 'Computers store decimals in binary.'],
      ['Python mein ‹0.1 + 0.2 == 0.3› True hai.', 'In Python ‹0.1 + 0.2 == 0.3› is True.'],
      ['‹0.5 + 0.25 == 0.75› True hai.', '‹0.5 + 0.25 == 0.75› is True.']
    ],
    1,
    [
      '0.30000000000000004 aata hai. 0.5 aur 0.25 binary mein poore aate hain.',
      'It gives 0.30000000000000004. 0.5 and 0.25 are exact in binary.'
    ]
  ],
  [
    ['Mera model kaisa hai?', 'How good is my model?'],
    [
      ['Training accuracy 99% hai.', 'Training accuracy is 99%.'],
      ['Isliye naye data par bhi lagbhag 99% dega.', 'So it will give about 99% on new data.'],
      ['Test data alag rakhna chahiye.', 'Test data should be kept apart.']
    ],
    1,
    ['Overfitting ho sakta hai. Naye data par naapo.', 'It may be overfitting. Measure on new data.']
  ],
  [
    ['LLM ka temperature', 'LLM temperature'],
    [
      ['Kam temperature par jawab kam badalta hai.', 'At low temperature answers vary less.'],
      ['Temperature 0 par model jhooth nahi bolta.', 'At temperature 0 a model never says false things.'],
      ['Zyada temperature par ajeeb shabd aate hain.', 'High temperature brings odd words.']
    ],
    1,
    ['Pakka ≠ sahi.', 'Certain ≠ correct.']
  ],
  [
    ['Coin toss', 'Coin toss'],
    [
      ['Coin barabar hai: heads 50%.', 'The coin is fair: heads 50%.'],
      ['8 baar lagataar heads aaya.', 'Heads came 8 times in a row.'],
      ['Ab tails ka chance zyada hai.', 'So tails is now more likely.']
    ],
    2,
    ['Coin ko yaad nahi rehta: 50%.', 'A coin has no memory: 50%.']
  ],
  [
    ['Ice cream aur doobna', 'Ice cream and drowning'],
    [
      ['Garmi mein ice cream zyada bikti hai.', 'More ice cream sells in summer.'],
      ['Garmi mein log zyada tairte hain.', 'More people swim in summer.'],
      ['Isliye ice cream khaane se doobna badhta hai.', 'So eating ice cream causes drowning.']
    ],
    2,
    ['Dono ki wajah garmi hai. Saath hona, wajah hona nahi.', 'Summer causes both. Correlation is not causation.']
  ],
  [
    ['Binary search', 'Binary search'],
    [
      ['Ye O(log n) hai.', 'It is O(log n).'],
      ['Ye kisi bhi list par chal jaata hai.', 'It works on any list.'],
      ['Har baar aadha hissa phenkta hai.', 'It discards half each time.']
    ],
    1,
    ['List sorted honi chahiye.', 'The list must be sorted.']
  ],
  [
    ['2 GB file, 100 Mbps internet', 'A 2 GB file on 100 Mbps internet'],
    [
      ['1 byte = 8 bits.', '1 byte = 8 bits.'],
      ['2 GB = 16,000 megabits.', '2 GB = 16,000 megabits.'],
      ['Lagbhag 20 second lagenge.', 'It takes about 20 seconds.']
    ],
    2,
    ['16000 / 100 = 160 second.', '16000 / 100 = 160 seconds.']
  ],
  [
    ['Leap years', 'Leap years'],
    [
      ['2024 leap year tha.', '2024 was a leap year.'],
      ['2000 leap year tha.', '2000 was a leap year.'],
      ['1900 leap year tha.', '1900 was a leap year.']
    ],
    2,
    ['100 se divide ho to 400 se bhi hona chahiye.', 'Years divisible by 100 must also divide by 400.']
  ],
  [
    ['5 machine, 5 minute, 5 khilone', '5 machines, 5 minutes, 5 toys'],
    [
      ['Ek machine ek khilona 5 minute mein banati hai.', 'One machine makes one toy in 5 minutes.'],
      ['100 machine 100 khilone 100 minute mein banayengi.', '100 machines make 100 toys in 100 minutes.'],
      ['10 machine 5 minute mein 10 khilone banayengi.', '10 machines make 10 toys in 5 minutes.']
    ],
    1,
    ['Sab saath kaam karti hain: 5 minute.', 'They all work at once: 5 minutes.']
  ],
  [
    ['LLM kaise jaanta hai?', 'How does an LLM know things?'],
    [
      ['Training mein weights badle gaye.', 'Its weights changed in training.'],
      ['Jawab ek database mein save hain, wahan se nikaalta hai.', 'Answers are stored in a database and looked up.'],
      ['Wo agla token predict karta hai.', 'It predicts the next token.']
    ],
    1,
    ['Koi database nahi, sirf weights.', 'There is no database, only weights.']
  ],
  [
    ['Gym ka survey', 'A gym survey'],
    [
      ['Gym ke 90% members fit nikle.', '90% of gym members were fit.'],
      ['Survey sirf gym ke andar hua.', 'The survey was done only inside the gym.'],
      ['Isliye gym join karne walon mein 90% fit ho jaate hain.', 'So 90% of those who join become fit.']
    ],
    2,
    [
      'Jo chhod gaye wo gine hi nahi gaye (survivorship bias).',
      'Those who quit were never counted (survivorship bias).'
    ]
  ],
  [
    ['Bimaari ka test', 'A disease test'],
    [
      ['1000 mein 1 ko bimaari hai.', '1 in 1000 has the disease.'],
      ['Test 99% sahi hai.', 'The test is 99% accurate.'],
      ['Positive aaya to bimaari 99% pakki.', 'A positive result means 99% surely ill.']
    ],
    2,
    ['Lagbhag 9%. Galat alarm asli mareezon se zyada hain.', 'About 9%. False alarms outnumber real cases.']
  ],
  [
    ['Chaand par', 'On the Moon'],
    [
      ['Gravity prithvi ka lagbhag 1/6 hai.', "Gravity is about 1/6 of the Earth's."],
      ['Tumhara weight kam ho jaayega.', 'Your weight will be less.'],
      ['Tumhara mass bhi kam ho jaayega.', 'Your mass will be less too.']
    ],
    2,
    ['Mass wahi rehta hai, sirf weight badalta hai.', 'Mass stays the same; only weight changes.']
  ],
  [
    ['Softmax', 'Softmax'],
    [
      ['Outputs ka jod 1 hota hai.', 'The outputs add up to 1.'],
      ['Sab logits double kar do to chances same rehte hain.', 'Doubling all logits leaves the chances the same.'],
      ['Sabse bada logit, sabse bada chance.', 'The largest logit has the largest chance.']
    ],
    1,
    [
      'Double karne se fark badhta hai, chances aur nukeele. Same tab rehte hain jab sab mein ek number <b>jodo</b>.',
      'Doubling widens the gaps and sharpens the chances. They stay the same when you <b>add</b> one number to all.'
    ]
  ],
  [
    ['SQL aur suraksha', 'SQL and safety'],
    [
      ['‹?› wale placeholder use karo.', 'Use ‹?› placeholders.'],
      [
        'f-string se user ka text query mein jodna bhi theek hai.',
        'Putting user text in the query with an f-string is fine too.'
      ],
      ['Password hash karke rakho.', 'Store passwords hashed.']
    ],
    1,
    ['SQL injection.', 'SQL injection.']
  ]
];
const deck = {};
const draw = (k, list) => {
  if (!deck[k]?.length) deck[k] = mix(list.keys());
  return list[deck[k].pop()];
};
const bug = () => {
  const [t, l, a, why] = draw('bug', BUGS);
  return {
    q: say('Galat line pakdo. Kaam: ', 'Tap the wrong line. Goal: ') + two(t),
    lines: l.map(x => `<code>${esc(x)}</code>`),
    a,
    why,
    sec: 35
  };
};
const aicatch = () => {
  const [t, l, a, why] = draw('aicatch', CATCH);
  return {
    q: say('AI ne ye kaha. Kaunsi baat galat hai? ', 'The AI said this. Which line is wrong? ') + `<b>${two(t)}</b>`,
    lines: l.map(two),
    a,
    why,
    sec: 35
  };
};

export const MAKE = {
  aicatch: aicatch,
  pattern: pattern,
  trace: trace,
  bug: bug,
  memory: memory,
  estimate: estimate
};
