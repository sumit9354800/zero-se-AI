import localFont from 'next/font/local';
import Link from 'next/link';
import './globals.css';
import Logo from '@/components/Logo';
import Saathi from '@/components/Saathi';
import Search from '@/components/Search';
import { LangToggle, Rail, ResetButton, Streak } from '@/components/Shell';
import T from '@/components/T';
import { LESSONS } from '@/content';
import { MATHS } from '@/content/maths';

const gabarito = localFont({ src: './fonts/gabarito.woff2', weight: '400 900', variable: '--f-disp', display: 'swap' });
const figtree = localFont({ src: './fonts/figtree.woff2', weight: '300 900', variable: '--f-text', display: 'swap' });
// Maths wale hisse ke fonts: tabhi download hote hain jab koi maths kholta hai.
const fredoka = localFont({ src: './fonts/fredoka.woff2', weight: '300 700', variable: '--f-round', display: 'swap', preload: false });
const kalam = localFont({ src: [{ path: './fonts/kalam.woff2', weight: '400' }, { path: './fonts/kalam-bold.woff2', weight: '700' }], variable: '--f-hand', display: 'swap', preload: false });
const geistMono = localFont({ src: './fonts/geist-mono.woff2', weight: '100 900', variable: '--f-mono', display: 'swap' });

export const metadata = {
  title: { default: 'Zero se AI', template: '%s | Zero se AI' },
  description: 'Zero coding se apna GPT aur apna AI assistant banane tak ka course, Hinglish aur English mein. Learn to build your own AI from zero.'
};
export const viewport = {
  width: 'device-width', initialScale: 1,
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#ffffff' }, { media: '(prefers-color-scheme: dark)', color: '#151112' }]
};

// Pehle paint se pehle bhasha laga do, taaki galat bhasha ek pal ko bhi na dikhe.
const LANG = `try{if(JSON.parse(localStorage.getItem('zero-se-ai:v1')).lang==='en'){document.documentElement.dataset.l='en';document.documentElement.lang='en'}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="hi-Latn" data-l="hi" className={`${gabarito.variable} ${figtree.variable} ${geistMono.variable} ${fredoka.variable} ${kalam.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: LANG }} /></head>
      <body>
        <header className="top">
          <Link className="brand" href="/"><Logo />Zero se AI</Link>
          <Search />
          <Streak />
          <LangToggle />
        </header>
        <Rail />
        <div id="app">
          {children}
          <footer>
            <p><T t={['Progress isi browser mein save hoti hai.', 'Your progress is saved in this browser.']} /></p>
            <ResetButton />
          </footer>
        </div>
        <Saathi lessonIds={LESSONS.map(l => l.id)} mathsIds={MATHS.map(l => l.id)} />
      </body>
    </html>
  );
}
