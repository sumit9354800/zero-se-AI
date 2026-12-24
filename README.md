# Zero se AI

Zero coding se apna GPT aur AI assistant banane tak ka course. Next.js 16, React 19. Hinglish aur English.

## Chalao

Node.js 20.9 ya naya chahiye ([nodejs.org](https://nodejs.org)).

```bash
npm install
npm run dev
```

Phir http://localhost:3000 kholo. Code badloge to page khud badal jaayega.

## Saathi (assistant) chalu karo

Iske bina bhi poori website chalti hai. Koi ek raasta chuno:

**Google Gemini (free tier, Vercel par bhi):** [Google AI Studio](https://aistudio.google.com/api-keys) se key banao aur `.env.local` mein `GEMINI_API_KEY=` ke aage daalo. Free tier mein likhi baatein Google apne products sudharne mein use karta hai.

**Free, apne computer par:** [Ollama](https://ollama.com) install karo, phir

```bash
ollama pull qwen3.5:4b
```

**Behtar jawab, Claude API se (paisa lagta hai):** `.env.example` ki copy `.env.local` naam se banao, usme `ANTHROPIC_API_KEY` daalo (`GEMINI_API_KEY` khaali ho), aur `npm run dev` dobara chalao. Key [platform.claude.com](https://platform.claude.com) se milti hai.

**Ollama Cloud (Vercel par bhi chalta hai):** Vercel tumhare laptop wale Ollama tak nahi pahunch sakta. Isliye [ollama.com](https://ollama.com) se API key banao aur `OLLAMA_API_KEY` mein daalo. Claude ki key khaali rakho.

## Maths

`/maths` ka apna alag rang aur layout hai (din mein squared copy, raat mein blackboard). 55 lessons, ginti se calculus aur ML ki maths tak. Har lesson mein ek baar mein ek kadam dikhta hai, aur aakhir mein naye-naye sawaal bante rehte hain.

| Kya badalna hai | Kahan |
| --- | --- |
| Maths ka lesson | `content/maths/` ki us part wali file. `$...$` ke andar formula (LaTeX) |
| Us lesson ke practice sawaal | `lib/maths/gen.js` mein **usi id** se. Bina iske lesson ka "Ab tum karo" nahi chalega |
| Shortcut | `lib/maths/tricks.js` |
| Figure | `components/maths/figs1.jsx`, `figs2.jsx` ya `figs3.jsx`, phir naam `MFig.jsx` mein |
| Rang aur layout | `app/maths/maths.css` (sabse upar ke variables) |

Formula sheet lessons se apne aap banti hai.

## Nayi cheezein kahan jodni hain

| Kya jodna hai | Kahan |
| --- | --- |
| AI course ka lesson | `content/modules/` ki us module wali file mein |
| Naya module | `content/modules/11-naam.js` banao, `content/index.js` mein import karo |
| Gym ka sawaal | `lib/gym.js` |
| Live figure | `lib/figs.js` |
| Rang, font, spacing | `app/globals.css` (sabse upar ke variables) |
| Saathi ka tool | `lib/saathi-tools.js` (naam) aur `components/Saathi.jsx` ka `TOOL` (kaam) |
| Naya page | `app/naam/page.jsx`, link `components/Shell.jsx` ke `NAV` mein |

Ek chhota lesson aisa dikhta hai:

```js
{ id: 'mera-lesson', t: ['Hinglish title', 'English title'], m: 20,
  g: ['Kya seekhoge', 'What you will learn'], b: [
  p('Yahan ‹code› aur <b>mota</b> text.', 'Here is ‹code› and <b>bold</b> text.'),
  run(R`print("Namaste")`),
  quiz(['2 + 2?', '2 + 2?'], ['3', '4'], 1, ['Seedha jod.', 'Simple addition.']),
  task({ q: ['‹n› ka double chhaapo.', 'Print double of ‹n›.'], start: R`n = 4`,
    vars: [[{ n: '4' }, '8'], [{ n: '10' }, '20']],
    hint: ['‹n * 2›', '‹n * 2›'], sol: R`
n = 4
print(n * 2)` })
]}
```

`id` ek baar rakh kar mat badalna: user ki progress aur code isi naam se save hote hain. Saare helper `content/blocks.js` mein hain. Aise lesson mein jo helper use karo, use file ke upar wale `import` mein bhi likhna.

## Internet par daalo

1. Pehle `npm run build` chala kar dekho ki sab theek hai.
2. Code GitHub par daalo, phir [vercel.com](https://vercel.com) par us repo ko import karo.
3. Saathi chahiye to Vercel ki Environment Variables mein `GEMINI_API_KEY` (ya `ANTHROPIC_API_KEY`) **aur** `SAATHI_CODE` dono daalo. `SAATHI_CODE` na ho to koi bhi tumhari key ka paisa kharch kar sakta hai. Claude Console mein kharche ki limit bhi lagao.

## Folder

```
app/          pages aur api/saathi (server)
components/   React ke tukde
content/      saare lessons (maths/ alag), games ke naam, recorded output
lib/          Python engine, Nanha GPT, figures, progress ka store
public/       browser wala Python (Skulpt)
```

Progress sirf usi browser mein save hoti hai (localStorage). Browser wale Python mein NumPy, Pandas ya PyTorch nahi hain; wo lessons apne computer par chalane ke liye hain.
