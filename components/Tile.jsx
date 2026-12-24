import { tileSvg } from '@/lib/tile';

export default function Tile({ seed, n = 2 }) {
  return <svg className="tile" viewBox={`0 0 ${n * 40} ${n * 40}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: tileSvg(seed, n) }} />;
}
