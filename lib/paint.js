// Halka sa syntax highlighter. Server aur browser dono par chalta hai.
import { esc } from './text';

const PY = /(#[^\n]*)|([fr]?"""[\s\S]*?"""|[fr]?"(?:\\.|[^"\\\n])*"?|[fr]?'(?:\\.|[^'\\\n])*'?)|\b(def|return|yield|async|await|if|elif|else|for|while|in|and|or|not|break|continue|import|from|as|try|except|finally|raise|assert|class|pass|lambda|with|True|False|None|is|global)\b|\b(\d[\d_]*(?:\.\d+)?(?:e-?\d+)?)\b/g;
const JS = /(\/\/[^\n]*|<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`[^`]*`)|\b(const|let|var|function|return|if|else|for|while|of|in|new|async|await|yield|import|export|default|from|class|try|catch|finally|throw|break|true|false|null)\b|\b(\d+(?:\.\d+)?)\b/g;
const SH = /(#[^\n]*)|("(?:\\.|[^"\\\n])*")|\b(git|npm|npx|pip|python|ollama|uvicorn|cd|mkdir|source|FROM|WORKDIR|COPY|RUN|CMD)\b/g;

export function paint(s, lang = 'Python') {
  const rx = /React|JavaScript|HTML|Java|C\+\+/.test(lang) ? JS : /Terminal|Docker/.test(lang) ? SH : PY;
  let out = '', i = 0;
  for (const m of s.matchAll(rx)) {
    out += esc(s.slice(i, m.index)) + `<span class="${m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'n'}">${esc(m[0])}</span>`;
    i = m.index + m[0].length;
  }
  return out + esc(s.slice(i));
}
