// Cafe-tile pattern: ek hi seed hamesha wahi pattern deta hai.
const SETS = [['--tom', '--pink'], ['--cob', '--pink'], ['--ink', '--tom'], ['--pink', '--cob'], ['--tom', '--ink'], ['--pink', '--tom']];
const SHAPES = [
  '<path d="M0 0H40A40 40 0 0 1 0 40Z"/>',
  '<circle cx="20" cy="20" r="14"/>',
  '<path d="M0 0H40L0 40Z"/>',
  '<path d="M0 20A20 20 0 0 1 40 20Z"/><path d="M0 40A20 20 0 0 1 40 40Z"/>',
  '<path d="M0 0A20 20 0 0 0 0 40ZM40 0A20 20 0 0 0 40 40Z"/>'
];

export function tileSvg(seed, n = 2) {
  let r = seed * 9301 + 49297, out = '';
  const next = k => { r = (r * 9301 + 49297) % 233280; return Math.floor(r / 233280 * k); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const [bg, fg] = SETS[next(6)], shape = SHAPES[next(5)], turn = next(4) * 90;
    out += `<g transform="translate(${x * 40} ${y * 40})"><path d="M0 0H40V40H0Z" fill="var(${bg})"/><g fill="var(${fg})" transform="rotate(${turn} 20 20)">${shape}</g></g>`;
  }
  return out;
}
