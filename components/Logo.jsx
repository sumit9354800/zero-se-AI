export default function Logo() {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <path fill="var(--tom)" d="M0 0H40V40H0Z" /><path fill="var(--pink)" d="M0 0H40A40 40 0 0 1 0 40Z" />
      <path fill="var(--cob)" d="M40 0H80V40H40Z" /><circle cx="60" cy="20" r="13" fill="var(--pink)" />
      <path fill="var(--ink)" d="M0 40H40V80H0Z" /><path fill="var(--tom)" d="M0 80L40 40V80Z" />
      <path fill="var(--pink)" d="M40 40H80V80H40Z" /><path fill="var(--tom)" d="M40 80A40 40 0 0 1 80 40V80Z" />
    </svg>
  );
}
