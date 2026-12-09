/* Hand-drawn SVG illustrations. No image files needed. */
import type { EventId } from "@/lib/wedding";

export function Lotus() {
  return (
    <svg className="lotus" viewBox="0 0 74 56" aria-hidden="true" fill="none" stroke="#d8b46a" strokeWidth="1.4">
      <path d="M37 6c7 9 8 22 0 34-8-12-7-25 0-34z" fill="rgba(216,180,106,.18)" />
      <path d="M37 40C30 30 20 24 10 24c2 10 12 17 27 16zM37 40c7-10 17-16 27-16-2 10-12 17-27 16z" fill="rgba(216,180,106,.12)" />
      <path d="M37 40C26 36 12 38 3 44c12 4 24 2 34-4zM37 40c11-4 25-2 34 4-12 4-24 2-34-4z" />
      <path d="M14 50h46M22 54h30" />
    </svg>
  );
}

export function WaxSeal({ a, b }: { a: string; b: string }) {
  return (
    <svg viewBox="0 0 96 96" width="96" height="96" aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx=".38" cy=".32" r=".75">
          <stop offset="0" stopColor="#b5303a" />
          <stop offset=".6" stopColor="#861a24" />
          <stop offset="1" stopColor="#5a0c14" />
        </radialGradient>
      </defs>
      <circle cx="48" cy="48" r="38" fill="url(#wax)" stroke="#7c1720" strokeWidth="10" strokeDasharray="0 9.4" strokeLinecap="round" />
      <circle cx="48" cy="48" r="29" fill="none" stroke="#5b0f16" strokeWidth="2" opacity=".6" />
      <circle cx="48" cy="48" r="26" fill="none" stroke="#c99b5c" strokeWidth=".8" opacity=".7" />
      <text x="48" y="58" textAnchor="middle" className="f-script" fontSize="30" fill="#e7c47e">
        {a}
        <tspan fontSize="16" dy="-6">&amp;</tspan>
        <tspan dy="6">{b}</tspan>
      </text>
    </svg>
  );
}

export function Monogram({ a, b }: { a: string; b: string }) {
  const leaves: [number, number, number, number][] = [[30, 112, -35, 7], [22, 98, -60, 7], [17, 82, -80, 7], [40, 121, -15, 6]];
  return (
    <svg className="mono" viewBox="0 0 150 150" aria-hidden="true">
      <circle cx="75" cy="75" r="62" fill="none" stroke="#d8b46a" strokeWidth="1.3" strokeDasharray="300 90" transform="rotate(130 75 75)" />
      <g fill="#d8b46a">
        {leaves.map(([x, y, r, s]) => (
          <ellipse key={`${x}-${y}`} rx={s} ry={s * 0.43} transform={`translate(${x} ${y}) rotate(${r})`} />
        ))}
      </g>
      <g fill="#e7a3a9">
        <circle cx="118" cy="30" r="4" /><circle cx="126" cy="38" r="3" /><circle cx="111" cy="22" r="2.6" /><circle cx="131" cy="48" r="2.4" />
      </g>
      <text x="68" y="92" textAnchor="middle" className="f-script" fontSize="66" fill="#f3dfa6">{a}</text>
      <text x="96" y="110" textAnchor="middle" className="f-script" fontSize="50" fill="#d8b46a">{b}</text>
    </svg>
  );
}

function StampBand({ label, light }: { label: string; light?: boolean }) {
  return (
    <>
      <rect y="254" width="232" height="42" fill="#7b1d26" />
      <text x="116" y="281" textAnchor="middle" fill="#f3dfa6" className="f-serif" fontSize="15" letterSpacing="3">{label}</text>
      <text x="206" y="24" textAnchor="end" fill={light ? "#f3dfa6" : "#7b1d26"} className="f-deva" fontSize="16">५</text>
    </>
  );
}

export function StampCollege({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 232 296" role="img" aria-label="A college building">
      <defs>
        <linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6dcb4" /><stop offset="1" stopColor="#f2c79a" /></linearGradient>
        <path id="win" d="M0 30V10a9 9 0 0 1 18 0v20z" />
      </defs>
      <rect width="232" height="296" fill="url(#s1)" />
      <circle cx="176" cy="62" r="26" fill="#e9963f" opacity=".85" />
      <g fill="#6f8a4a"><circle cx="24" cy="206" r="22" /><circle cx="40" cy="190" r="20" /><circle cx="14" cy="184" r="16" /></g>
      <rect x="24" y="210" width="6" height="42" fill="#5b3a22" />
      <path d="M30 122 116 80l86 42z" fill="#a8553a" />
      <rect x="38" y="122" width="156" height="128" fill="#c97a52" />
      <circle cx="116" cy="106" r="10" fill="#f7eee0" stroke="#7b3a26" strokeWidth="2" />
      <path d="M116 106v-6m0 6h5" stroke="#7b3a26" strokeWidth="1.6" />
      <g fill="#5a1d14">
        {[[50, 136], [82, 136], [132, 136], [164, 136], [50, 186], [164, 186]].map(([x, y]) => <use key={`${x}-${y}`} href="#win" x={x} y={y} />)}
      </g>
      <path d="M100 250v-38a16 16 0 0 1 32 0v38z" fill="#4a160f" />
      <rect x="30" y="248" width="172" height="6" fill="#8f5a3c" />
      <StampBand label={label} />
    </svg>
  );
}

export function StampChai({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 232 296" role="img" aria-label="Two glasses of chai">
      <rect width="232" height="296" fill="#efd6b3" />
      <path d="M0 188h232v66H0z" fill="#7a4a2e" />
      <path d="M0 188h232" stroke="#5a3420" strokeWidth="3" />
      <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".75">
        <path d="M78 108c-8-10 8-18 0-30" /><path d="M92 112c-8-10 8-18 0-30" /><path d="M146 108c-8-10 8-18 0-30" /><path d="M160 112c-8-10 8-18 0-30" />
      </g>
      <path d="M116 66c-6-8-18-2-12 6l12 10 12-10c6-8-6-14-12-6z" fill="#b5303a" />
      <path d="M60 122h50l-6 64H66z" fill="rgba(255,255,255,.55)" stroke="#8a5a3a" strokeWidth="2" />
      <path d="M63 140h44l-4 44H67z" fill="#c47a3a" />
      <path d="M128 122h50l-6 64h-38z" fill="rgba(255,255,255,.55)" stroke="#8a5a3a" strokeWidth="2" />
      <path d="M131 140h44l-4 44h-36z" fill="#c47a3a" />
      <ellipse cx="190" cy="214" rx="20" ry="6" fill="#5a3420" />
      <StampBand label={label} />
    </svg>
  );
}

export function StampRing({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 232 296" role="img" aria-label="A ring box on a rainy night">
      <defs>
        <pattern id="rain" width="22" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
          <path d="M6 0v10M16 15v10" stroke="#8fa3d6" strokeWidth="1.4" strokeLinecap="round" opacity=".6" />
        </pattern>
      </defs>
      <rect width="232" height="296" fill="#1f2350" />
      <rect width="232" height="254" fill="url(#rain)" />
      <circle cx="178" cy="58" r="22" fill="#f3e6c4" />
      <circle cx="188" cy="52" r="20" fill="#1f2350" />
      <g fill="#f3dfa6"><circle cx="40" cy="40" r="1.6" /><circle cx="74" cy="72" r="1.2" /><circle cx="120" cy="34" r="1.5" /><circle cx="30" cy="110" r="1.1" /></g>
      <path d="M70 176h92v50H70z" fill="#8e1a24" />
      <path d="M70 176l8-46h76l8 46z" fill="#a8263a" />
      <path d="M78 136h76v36H78z" fill="#f3e6c4" />
      <circle cx="116" cy="168" r="15" fill="none" stroke="#e3b95c" strokeWidth="5" />
      <path d="M108 150l8-10 8 10-8 8z" fill="#cfe6f5" stroke="#fff" strokeWidth="1" />
      <path d="M60 226h112" stroke="#5a0c14" strokeWidth="4" />
      <StampBand label={label} light />
    </svg>
  );
}

export function StampMandap({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 232 296" role="img" aria-label="A wedding mandap with marigold garlands">
      <rect width="232" height="296" fill="#f6e4c6" />
      <path d="M26 92q90-70 180 0z" fill="#b5303a" />
      <rect x="22" y="90" width="188" height="10" fill="#c99b4c" />
      <g fill="#c99b4c">
        <rect x="34" y="100" width="10" height="150" /><rect x="188" y="100" width="10" height="150" />
        <rect x="62" y="100" width="7" height="150" opacity=".7" /><rect x="163" y="100" width="7" height="150" opacity=".7" />
      </g>
      <g fill="none" strokeLinecap="round" strokeDasharray="0 9.5" strokeWidth="9">
        <path d="M44 104q72 50 144 0" stroke="#f2a427" /><path d="M44 104q72 70 144 0" stroke="#e86f2c" /><path d="M39 104v120M193 104v120" stroke="#f2a427" />
      </g>
      <rect x="96" y="214" width="40" height="22" fill="#9c6a3a" />
      <path d="M116 214c-14-10-6-24 0-34 6 10 14 24 0 34z" fill="#f29a2c" />
      <path d="M116 212c-6-6-3-13 0-18 3 5 6 12 0 18z" fill="#fde08a" />
      <rect x="0" y="246" width="232" height="8" fill="#c99b4c" />
      <StampBand label={label} />
    </svg>
  );
}

export const STAMPS = [StampCollege, StampChai, StampRing, StampMandap];

export function GroomArt() {
  return (
    <svg viewBox="0 0 160 200" aria-hidden="true">
      <rect width="160" height="200" fill="#a9c2c0" />
      <circle cx="130" cy="34" r="40" fill="#c4d6d2" />
      <path d="M22 200c2-46 22-66 58-66s56 20 58 66z" fill="#f1e6d0" />
      <path d="M50 140c14 20 20 40 22 60h-16c-2-20-8-38-18-52z" fill="#8e1a24" />
      <path d="M110 140c-10 26-12 44-12 60h14c0-16 4-34 10-52z" fill="#8e1a24" />
      <g fill="#c99b4c"><circle cx="80" cy="156" r="2.4" /><circle cx="80" cy="170" r="2.4" /><circle cx="80" cy="184" r="2.4" /></g>
      <rect x="70" y="112" width="20" height="24" fill="#b47b52" />
      <ellipse cx="80" cy="88" rx="27" ry="31" fill="#c68a5e" />
      <path d="M53 84c-2-26 12-38 28-38s30 10 26 36c-4-12-10-18-26-18s-24 8-28 20z" fill="#2a1a14" />
      <path d="M56 96c2 20 12 30 24 30s22-10 24-30c-4 10-10 14-24 14s-20-4-24-14z" fill="#2a1a14" />
      <g fill="#2a1a14"><circle cx="70" cy="88" r="2.4" /><circle cx="90" cy="88" r="2.4" /></g>
      <path d="M74 104q6 4 12 0" stroke="#f1e6d0" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function BrideArt() {
  return (
    <svg viewBox="0 0 160 200" aria-hidden="true">
      <rect width="160" height="200" fill="#dcaab0" />
      <circle cx="28" cy="34" r="40" fill="#e8c0c4" />
      <path d="M20 200c4-44 24-64 60-64s56 20 60 64z" fill="#b0203a" />
      <path d="M98 140c18 6 30 28 34 60h-22c-2-22-8-40-20-54z" fill="#d9a441" />
      <path d="M28 200c4-30 14-48 30-56l6 8c-12 10-18 28-20 48z" fill="#d9a441" />
      <rect x="70" y="112" width="20" height="26" fill="#c08a64" />
      <path d="M48 86c-4-32 14-44 32-44s36 12 32 44c4 20-2 38-8 46l-6-40z" fill="#241510" />
      <circle cx="112" cy="64" r="14" fill="#241510" />
      <ellipse cx="80" cy="90" rx="25" ry="29" fill="#d39b72" />
      <path d="M56 84c2-18 12-28 24-28s22 8 24 26c-8-12-16-14-24-14s-16 4-24 16z" fill="#241510" />
      <g fill="#241510"><circle cx="71" cy="90" r="2.2" /><circle cx="89" cy="90" r="2.2" /></g>
      <circle cx="80" cy="76" r="2.2" fill="#b0203a" />
      <path d="M74 104q6 5 12 0" stroke="#8e1a24" strokeWidth="2" fill="none" strokeLinecap="round" />
      <g fill="#e3b95c"><circle cx="55" cy="102" r="3.4" /><circle cx="105" cy="102" r="3.4" /></g>
    </svg>
  );
}

export function EventIcon({ id }: { id: EventId }) {
  const common = { viewBox: "0 0 54 54", fill: "none", stroke: "currentColor", strokeWidth: 1.5, "aria-hidden": true } as const;
  if (id === "sangeet")
    return (
      <svg {...common}><path d="M20 38V14l20-5v24" /><circle cx="15" cy="38" r="5" /><circle cx="35" cy="33" r="5" /></svg>
    );
  if (id === "haldi")
    return (
      <svg {...common}><circle cx="27" cy="27" r="6" /><path d="M27 8v8M27 38v8M8 27h8M38 27h8M14 14l6 6M34 34l6 6M40 14l-6 6M20 34l-6 6" /></svg>
    );
  return (
    <svg {...common}><circle cx="21" cy="31" r="10" /><circle cx="33" cy="31" r="10" /><path d="M27 12l3 5h-6z" /></svg>
  );
}
