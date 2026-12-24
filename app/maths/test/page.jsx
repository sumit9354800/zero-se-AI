import Placement from '@/components/maths/Placement';
import T from '@/components/T';
import { getMaths } from '@/content/maths';

export const metadata = { title: 'Kahan se shuru karun?' };
// Har padaav ka ek sawaal. Jahan atke, wahin se shuru.
const MILES = ['jod-ghatav', 'guna', 'minus', 'bodmas', 'fractions', 'fraction-hisaab', 'percent', 'powers', 'equation', 'functions', 'triangles', 'number-system', 'matrix', 'probability', 'derivative', 'integration', 'ml-gradient'];
export default function TestPage() {
  return (
    <main id="placement" className="page">
      <h1><T t={['Kahan se shuru karun?', 'Where do I start?']} /></h1>
      <p className="lead"><T t={['Ye exam nahi hai. Aasaan se kathin tak chalenge, jahan do baar atkoge wahan ruk jaayenge. Nahi aata to "Nahi aata" dabao, wahi sabse kaam ka jawab hai.', 'This is not an exam. We go from easy to hard and stop once you get stuck twice. If you do not know, press "I don\'t know": that is the most useful answer.']} /></p>
      <Placement miles={MILES.map(id => ({ id, t: getMaths(id).t }))} />
    </main>
  );
}
