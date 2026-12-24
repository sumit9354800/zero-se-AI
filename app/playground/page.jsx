import PythonBox from '@/components/PythonBox';
import T from '@/components/T';

export const metadata = { title: 'Playground' };
const START = `import random

for i in range(3):
    print("Dice:", random.randint(1, 6))
`;

export default function Playground() {
  return (
    <main id="playground" className="page">
      <h1><T t={['Khula maidaan', 'Playground']} /></h1>
      <p className="lead"><T t={['Jo mann kare likho aur chalao. Code apne aap save hota hai.', 'Write anything and run it. Your code saves itself.']} /></p>
      <div id="pg"><PythonBox id="playground" start={START} /></div>
    </main>
  );
}
