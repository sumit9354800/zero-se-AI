// AI ke jawab ko surakshit HTML mein badalta hai. Pehle sab kuch escape hota hai, phir thodi si formatting.
import { esc } from './text';
import { paint } from './paint';

const line = l => {
  const m = l.match(/^\s*(?:[-*] |(\d+)\. )(.*)/);
  return m ? `<div class="li">${m[1] ? m[1] + '.' : '•'} ${m[2]}</div>` : `<div>${l}</div>`;
};
const inline = s => s.replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');

export function markdown(text) {
  const parts = text.split(/```([\w+#-]*)\n?/);        // text, lang, code, lang, text ...
  let out = '';
  for (let i = 0; i < parts.length; i += 2) {
    if (i / 2 % 2) { out += `<pre>${paint(parts[i].trimEnd(), /js|html|jsx|ts/i.test(parts[i - 1]) ? 'JavaScript' : 'Python')}</pre>`; continue; }
    out += inline(esc(parts[i]).trim().split(/\n{2,}/).filter(Boolean).map(p =>
      /^\s*([-*] |\d+\. )/m.test(p) ? p.split('\n').map(line).join('') : `<p>${p.replace(/^#+ (.*)$/gm, '**$1**').replace(/\n/g, '<br>')}</p>`).join(''));
  }
  return out;
}
