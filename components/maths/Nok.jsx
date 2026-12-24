// Nok: maths wale hisse ki pencil. mood: hi, yes, no, think
const MOUTH = { hi: 'M41 78Q50 87 59 78', yes: 'M39 76Q50 93 61 76Z', no: 'M42 83Q50 77 58 83', think: 'M43 81H56' };
export default function Nok({ mood = 'hi' }) {
  return (
    <svg className={'nok ' + mood} viewBox="0 0 100 150" aria-hidden="true">
      <path d={mood === 'yes' ? 'M26 88L8 66M74 88L92 66' : mood === 'think' ? 'M26 92L12 106M74 92Q84 98 66 100' : 'M26 92L10 106M74 88L92 72'} stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M26 44H74V122H26Z" fill="var(--tom)" stroke="var(--ink)" strokeWidth="4" /><path d="M42 46V56M58 46V56" stroke="#161213" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" />
      <path d="M26 44L50 6L74 44Z" fill="#f8dcb4" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" /><path d="M42.5 18L50 6L57.5 18Q50 23 42.5 18Z" fill="var(--ink)" />
      <path d="M26 112H74V124H26Z" fill="var(--pink)" stroke="var(--ink)" strokeWidth="4" /><path d="M28 124H72V134Q72 144 62 144H38Q28 144 28 134Z" fill="var(--pen)" stroke="var(--ink)" strokeWidth="4" />
      <circle cx="40" cy="67" r="4.5" fill="#161213" /><circle cx="60" cy={mood === 'think' ? 64 : 67} r="4.5" fill="#161213" /><path d={MOUTH[mood]} fill={mood === 'yes' ? '#161213' : 'none'} stroke="#161213" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
