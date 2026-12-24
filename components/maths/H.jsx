// Pehle se bana HTML (lib/maths/tex.js se), dono bhasha mein.
export default function H({ t }) {
  if (!Array.isArray(t)) return <span dangerouslySetInnerHTML={{ __html: t }} />;
  return (<><span className="hi" lang="hi-Latn" dangerouslySetInnerHTML={{ __html: t[0] }} /><span className="en" lang="en" dangerouslySetInnerHTML={{ __html: t[1] }} /></>);
}
