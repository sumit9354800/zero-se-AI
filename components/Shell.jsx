'use client';
// App ka dhaancha: upar ki patti ke client hisse aur side/bottom navigation.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Icon from './Icon';
import T from './T';
import WarmLink from './WarmLink';
import { resetAll, setLang, streak, useLang, useStore } from '@/lib/store';
import { setTalk, useTalk } from '@/lib/ui';

const NAV = [
  ['/', 'home', 'Home'], ['/course', 'course', 'Course'], ['/maths', 'maths', 'Maths'], ['/lab', 'lab', 'AI Lab'], ['/gym', 'gym', 'Gym'], ['/playground', 'code', 'Code']
];

export function Rail() {
  const path = usePathname(), talk = useTalk();
  const on = href => href === '/' ? path === '/' : path.startsWith(href) || (href === '/course' && path.startsWith('/lesson'));
  return (
    <nav className="rail" aria-label="Main">
      {NAV.map(([href, icon, label]) => { const L = icon === 'maths' ? WarmLink : Link; return (
        <L key={href} href={href} className={icon === 'code' ? 'wide' : undefined} aria-current={on(href) ? 'page' : undefined}>
          <Icon name={icon} /><span>{label}</span>
        </L>
      ); })}
      <button className="say-btn" aria-expanded={talk} aria-controls="saathi" onClick={() => setTalk(v => !v)}>
        <Icon name="talk" /><span>Saathi</span>
      </button>
    </nav>
  );
}

export function LangToggle() {
  const lang = useLang();
  return (
    <div className="seg lang" role="group" aria-label="Language">
      <button id="l-hi" aria-pressed={lang === 'hi'} onClick={() => setLang('hi')}>Hinglish</button>
      <button id="l-en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button>
    </div>
  );
}

export function Streak() {
  const n = useStore(s => streak(s.days));
  return <span id="fire">{n > 0 && <T t={[`${n} din lagataar`, `${n}-day streak`]} />}</span>;
}

export function ResetButton() {
  const [sure, setSure] = useState(false);
  useEffect(() => {
    if (!sure) return;
    const t = setTimeout(() => setSure(false), 4000);
    return () => clearTimeout(t);
  }, [sure]);
  return (
    <button id="reset" onClick={() => { if (sure) resetAll(); setSure(!sure); }}>
      <T t={sure ? ['Pakka? Dobara dabao', 'Sure? Press again'] : ['Progress mitao', 'Clear progress']} />
    </button>
  );
}
