import { techFloaters } from "../data";

// Project successive cross-sections of a twisted loop onto the drawing plane.
const rings = Array.from({ length: 144 }, (_, i) => {
  const a = i * Math.PI / 72;
  const r = 142 + 30 * Math.cos(3 * a);
  const x = 270 + r * Math.cos(a);
  const y = 270 + r * Math.sin(a);
  return `translate(${x} ${y}) rotate(${a * 180 / Math.PI + 32 * Math.sin(3 * a)}) scale(1 ${0.48 + 0.36 * Math.cos(3 * a + 0.8)})`;
});

export default function Scene() {
  return <div className="sculpture">
    <svg aria-hidden="true" viewBox="0 0 540 540" fill="none">
      <defs>
        <linearGradient id="silk" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#69ecff"/><stop offset=".32" stopColor="#a49aff"/>
          <stop offset=".64" stopColor="#7452ff"/><stop offset=".86" stopColor="#e2bcff"/>
          <stop offset="1" stopColor="#89adff"/>
        </linearGradient>
      </defs>
      <circle cx="270" cy="270" r="255" stroke="currentColor" opacity=".14" strokeDasharray="2 6"/>
      <circle cx="270" cy="270" r="232" stroke="currentColor" opacity=".1"/>
      <g className="silk-loop">
        {rings.map(t => <ellipse key={t} transform={t} rx="78" ry="94" stroke="url(#silk)" strokeWidth="1.65" opacity=".86"/>)}
      </g>
    </svg>
    {techFloaters.map(t => <span key={t}>{t}</span>)}
  </div>;
}
