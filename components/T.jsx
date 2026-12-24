import { esc, fmt } from '@/lib/text';

// Course ka apna text, dono bhasha mein. User ya AI ka likha text yahan kabhi mat do.
export default function T({ t }) {
  if (!Array.isArray(t)) return <span dangerouslySetInnerHTML={{ __html: fmt(esc(t)) }} />;
  return (
    <>
      <span className="hi" lang="hi-Latn" dangerouslySetInnerHTML={{ __html: fmt(t[0]) }} />
      <span className="en" lang="en" dangerouslySetInnerHTML={{ __html: fmt(t[1]) }} />
    </>
  );
}
