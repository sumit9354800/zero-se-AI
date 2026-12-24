'use client';
// Maths ke figures ke liye saanjhe auzaar.
import { useEffect, useRef, useState } from 'react';
import T from '../T';

// SVG ki asli chaudai, taaki text phone par bhi padha jaaye.
export function useW(start = 600) {
  const ref = useRef(null), [w, setW] = useState(start);
  useEffect(() => {
    const ro = new ResizeObserver(es => setW(Math.max(260, Math.round(es[0].contentRect.width))));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}
export function Svg({ h, label, children, ...rest }) {
  const [ref, w] = useW();
  return <div ref={ref}><svg className="mf" width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="group" aria-label={label} {...rest}>{children(w)}</svg></div>;
}
export function Sl({ t, v, set, min, max, step = 1, show }) {
  return (
    <label className="msl"><span><T t={t} /></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={e => set(+e.target.value)} />
      <output>{show ? show(v) : v}</output></label>
  );
}
export const Say = ({ children }) => <p className="mcap" aria-live="polite">{children}</p>;
export const Pick = ({ items, v, set }) => <div className="mpick">{items.map(([k, t]) => <button key={k} aria-pressed={v === k} onClick={() => set(k)}>{Array.isArray(t) ? <T t={t} /> : t}</button>)}</div>;
export const line = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
export const n2 = x => String(Math.round(x * 100) / 100).replace('-0', x > -.005 && x < 0 ? '0' : '-0');

// Pakad kar hilane wala point. to(x, y) = SVG pixel se naya data point banakar set karta hai. move(dx, dy) = arrow keys.
export function Dot({ x, y, r = 12, fill = 'var(--pen)', label, to, move, children }) {
  const at = e => { const s = e.currentTarget.ownerSVGElement, b = s.getBoundingClientRect(); to((e.clientX - b.left) * s.viewBox.baseVal.width / b.width, (e.clientY - b.top) * s.viewBox.baseVal.height / b.height); };
  return (
    <g className="mdot" role="button" tabIndex={0} aria-label={label}
      onPointerDown={e => { e.preventDefault(); e.currentTarget.focus({ preventScroll: true }); e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) at(e); }}
      onKeyDown={e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); move(...d); } }}>
      <circle cx={x} cy={y} r={r + 12} fill="transparent" /><circle cx={x} cy={y} r={r} fill={fill} stroke="var(--bg)" strokeWidth="3" />{children}
    </g>
  );
}
// Grid + axes. sx, sy = data se pixel.
export function Axes({ w, h, x0, x1, y0, y1, step = 1 }) {
  const sx = v => (v - x0) / (x1 - x0) * w, sy = v => h - (v - y0) / (y1 - y0) * h, xs = [], ys = [];
  for (let v = Math.ceil(x0 / step) * step; v <= x1 + 1e-9; v += step) xs.push(v);
  for (let v = Math.ceil(y0 / step) * step; v <= y1 + 1e-9; v += step) ys.push(v);
  return (
    <g>
      <path d={xs.map(v => `M${sx(v)} 0V${h}`).join('') + ys.map(v => `M0 ${sy(v)}H${w}`).join('')} stroke="var(--grid)" />
      <path d={`M0 ${sy(0)}H${w}M${sx(0)} 0V${h}`} stroke="var(--ink)" strokeWidth="2" />
      {xs.filter(v => v && sx(v) > 10 && sx(v) < w - 10 && (xs.length < 14 || v % (2 * step) === 0)).map(v => <text key={v} x={sx(v)} y={Math.min(h - 5, Math.max(16, sy(0) + 17))} textAnchor="middle" className="tick">{+v.toFixed(2)}</text>)}
      {ys.filter(v => v && sy(v) > 10 && sy(v) < h - 10 && (ys.length < 12 || v % (2 * step) === 0)).map(v => <text key={v} x={sx(0) < 30 ? sx(0) + 6 : sx(0) - 6} y={sy(v) + 5} textAnchor={sx(0) < 30 ? 'start' : 'end'} className="tick">{+v.toFixed(2)}</text>)}
    </g>
  );
}
