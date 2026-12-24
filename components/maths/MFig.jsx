'use client';
// Naam se figure chunta hai. 'old:' wale AI course ke purane figures hain.
import dynamic from 'next/dynamic';
import Figure from '../Figure';
import * as A from './figs1';

const later = pick => dynamic(() => import('./figs2').then(m => pick(m)), { ssr: false, loading: () => <div className="mwait" /> });
const more = pick => dynamic(() => import('./figs3').then(m => pick(m)), { ssr: false, loading: () => <div className="mwait" /> });
const F = {
  blocks: A.Blocks, line: A.NumberLine, area: A.Area, sieve: A.Sieve, euclid: A.Euclid, frac: A.Frac, fracmul: A.FracMul, hundred: A.Hundred, ratio: A.Ratio, powers: A.Powers, balance: A.Balance, square: A.Square, plot: A.Plot, lines2: A.Lines2, stairs: A.Stairs, pyth: A.Pyth, tri: A.Tri, wheel: A.Wheel, coord: A.Coord, circle: A.Circle,
  venn: later(m => m.Venn), truth: later(m => m.Truth), relation: later(m => m.Relation), bits: later(m => m.Bits), perm: later(m => m.Perm), pascal: later(m => m.Pascal), domino: later(m => m.Domino), graph: later(m => m.GraphToy), matmul: later(m => m.MatMul), transform: later(m => m.Transform), eigen: later(m => m.Eigen), dots: later(m => m.Dots), dice: later(m => m.Dice), binom: later(m => m.Binom), normal: later(m => m.Normal), scatter: later(m => m.Scatter), limit: later(m => m.Limit), secant: later(m => m.Secant), riemann: later(m => m.Riemann), hill: later(m => m.Hill), newton: later(m => m.Newton), motion: later(m => m.Motion),
  order: more(m => m.Order), boxes: more(m => m.Boxes), given: more(m => m.Given), people: more(m => m.People), monty: more(m => m.Monty), subst: more(m => m.Subst), parts: more(m => m.Parts)
};
export default function MFig({ id, p }) {
  if (id.startsWith('old:')) return <Figure id={id.slice(4)} eager />;
  const C = F[id];
  if (!C) throw new Error('Maths figure nahi mila: ' + id);
  return <div className="mfig"><C {...p} /></div>;
}
