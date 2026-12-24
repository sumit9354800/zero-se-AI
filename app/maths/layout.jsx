// Maths ki apni duniya: alag theme (maths.css) isi wrapper se chalu hoti hai.
import 'katex/dist/katex.min.css';
import './maths.css';

export const metadata = { title: { default: 'Maths', template: '%s | Maths | Zero se AI' } };
export default function MathsLayout({ children }) {
  return <div className="ganit">{children}</div>;
}
