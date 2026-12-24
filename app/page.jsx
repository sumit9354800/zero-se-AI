import Link from 'next/link';
import Figure from '@/components/Figure';
import { ContinueButton, Meter, ModuleLink } from '@/components/Progress';
import Nok from '@/components/maths/Nok';
import T from '@/components/T';
import Tile from '@/components/Tile';
import Today from '@/components/Today';
import WarmLink from '@/components/WarmLink';
import { LESSONS, MODULES } from '@/content';

const CAN = [
  ['Apna chhota GPT, poora scratch se', 'Your own small GPT, fully from scratch'],
  ['Open model ko apne data par fine-tune', 'An open model fine-tuned on your data'],
  ['ChatGPT jaisi app: screen, server, streaming', 'An app like ChatGPT: screen, server, streaming'],
  ['Awaaz, tools aur yaad wala Jarvis', 'A Jarvis with voice, tools and memory']
];

export default function Home() {
  const lessons = LESSONS.map(({ id, t }) => ({ id, t }));
  return (
    <main id="home">
      <section className="hero">
        <div className="htxt">
          <h1><T t={['Zero se apna AI banana seekho', 'Learn to build your own AI, from zero']} /></h1>
          <p><T t={['Pehla ‹print› se apna GPT, aur apne Jarvis tak. Ye kaala dabba ek asli AI model hai jo isi page par chal raha hai. Iske andar jhaanko.', 'From your first ‹print› to your own GPT and your own Jarvis. The dark panel is a real AI model running on this page. Look inside.']} /></p>
          <div className="ctl"><ContinueButton lessons={lessons} /><Link className="btn line" href="/lab"><T t={['AI Lab kholo', 'Open the AI Lab']} /></Link></div>
        </div>
        <Figure id="xray" eager />
      </section>

      <section className="band today">
        <Today lessons={lessons} />
        <Link className="gymcard" href="/gym/mix">
          <Tile seed={41} n={3} />
          <div>
            <h3><T t={['5 minute ki dimaagi kasrat', 'A 5-minute brain workout']} /></h3>
            <p><T t={['AI ki galti pakdo, pattern dhoondho, code dimaag mein chalao.', "Catch the AI's mistake, find patterns, run code in your head."]} /></p>
          </div>
        </Link>
      </section>

      <section className="band">
        <h2><T t={[`${MODULES.length} modules, ek ke upar ek`, `${MODULES.length} modules, each on top of the last`]} /></h2>
        <div className="mods">
          {MODULES.map((m, i) => {
            const ids = m.lessons.map(l => l.id);
            return (
              <ModuleLink key={i} ids={ids}>
                <Tile seed={i * 17 + 3} />
                <div><h3>{i + 1}. <T t={m.t} /></h3><p><T t={m.d} /></p><b><T t={m.out} /></b><Meter ids={ids} hideEmpty /></div>
              </ModuleLink>
            );
          })}
        </div>
      </section>

      <section className="mband">
        <Nok />
        <div>
          <h2><T t={['Maths kamzor hai?', 'Is maths your weak spot?']} /></h2>
          <p><T t={['Ginti se shuru, calculus tak. Ek baar mein ek kadam, haath se hilane wale figures, aur calculation ke shortcuts. BCA aur ML dono ki maths.', 'It starts at counting and goes up to calculus. One step at a time, figures you can move, and calculation shortcuts. Covers both BCA and ML.']} /></p>
          <WarmLink className="btn" href="/maths"><T t={['Maths kholo', 'Open maths']} /></WarmLink>
        </div>
      </section>

      <section className="band truth">
        <h2><T t={['Iske baad tum sach mein kya bana paoge?', 'What will you really be able to build?']} /></h2>
        <div><h3><T t={['Haan, akele', 'Yes, on your own']} /></h3><ul>{CAN.map(t => <li key={t[0]}><T t={t} /></li>)}</ul></div>
        <div><h3><T t={['Akele nahi', 'Not alone']} /></h3><p><T t={['ChatGPT ya Claude jitna bada model. Dhaancha wahi hai jo tum seekhoge, par training mein crores ke GPU lagte hain. Module 10 mein ye hisaab khud lagaoge.', 'A model as large as ChatGPT or Claude. The design is the one you will learn, but training takes millions in GPUs. In Module 10 you work out the sums yourself.']} /></p></div>
      </section>
    </main>
  );
}
