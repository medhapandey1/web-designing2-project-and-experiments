// Reusable decorative SVG pieces for the hero's brass-and-botanicals scene.
// Kept separate from Hero.jsx so the composition stays readable.

export function BrassDiya({ className, scale = 1 }: { className?: string; scale?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      style={{ transform: `scale(${scale})` }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`brassBody-${scale}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6d998" />
          <stop offset="45%" stopColor="#e2a13d" />
          <stop offset="100%" stopColor="#8f5f14" />
        </linearGradient>
        <linearGradient id={`brassRim-${scale}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fdeecb" />
          <stop offset="50%" stopColor="#c9761e" />
          <stop offset="100%" stopColor="#fdeecb" />
        </linearGradient>
        <radialGradient id={`flame-${scale}`} cx="50%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="45%" stopColor="#ffd76a" />
          <stop offset="75%" stopColor="#f4a83a" />
          <stop offset="100%" stopColor="#c9761e" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* base + saucer */}
      <ellipse cx="100" cy="158" rx="72" ry="13" fill={`url(#brassBody-${scale})`} opacity="0.9" />
      <path d="M46 156 Q56 112 100 110 Q144 112 154 156 Z" fill={`url(#brassBody-${scale})`} />
      <ellipse cx="100" cy="110" rx="30" ry="9" fill={`url(#brassRim-${scale})`} />
      {/* petal etching detail on the bowl */}
      <path d="M70 150 Q100 138 130 150" stroke="#8a5a16" strokeWidth="1.4" fill="none" opacity="0.6" />
      <path d="M62 138 Q100 122 138 138" stroke="#8a5a16" strokeWidth="1.2" fill="none" opacity="0.45" />
      {/* wick + flame */}
      <path d="M96 110 Q98 90 100 78" stroke="#6b4611" strokeWidth="2.4" fill="none" />
      <ellipse cx="100" cy="66" rx="22" ry="30" fill={`url(#flame-${scale})`} />
      <path d="M100 96 C88 78 92 56 100 40 C108 56 112 78 100 96 Z" fill="#ffcf5c" />
      <path d="M100 90 C93 78 95 62 100 50 C105 62 107 78 100 90 Z" fill="#fff3cf" />
    </svg>
  );
}

export function MortarPestle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 140" aria-hidden="true">
      <defs>
        <linearGradient id="mortarBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a6a3a" />
          <stop offset="100%" stopColor="#4d3618" />
        </linearGradient>
        <linearGradient id="mortarRim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c9a15a" />
          <stop offset="50%" stopColor="#8a6a3a" />
          <stop offset="100%" stopColor="#c9a15a" />
        </linearGradient>
      </defs>
      {/* bowl */}
      <path d="M20 70 Q26 118 80 122 Q134 118 140 70 Z" fill="url(#mortarBody)" />
      <ellipse cx="80" cy="70" rx="60" ry="14" fill="url(#mortarRim)" />
      <ellipse cx="80" cy="70" rx="46" ry="9" fill="#2f2110" />
      {/* pestle, resting diagonally */}
      <g transform="rotate(-28 100 40)">
        <rect x="92" y="4" width="16" height="70" rx="8" fill="url(#mortarBody)" />
        <ellipse cx="100" cy="4" rx="11" ry="8" fill="#c9a15a" />
      </g>
      {/* a few scattered seeds/herb flecks */}
      <circle cx="66" cy="72" r="2.4" fill="#d8b46a" />
      <circle cx="90" cy="76" r="2" fill="#d8b46a" />
      <circle cx="78" cy="80" r="1.6" fill="#f0d896" />
    </svg>
  );
}

export function BrassPot({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 140 150" aria-hidden="true">
      <defs>
        <linearGradient id="potBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8632f" />
          <stop offset="100%" stopColor="#7a3616" />
        </linearGradient>
        <linearGradient id="potNeck" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e2a13d" />
          <stop offset="50%" stopColor="#a5651e" />
          <stop offset="100%" stopColor="#e2a13d" />
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="138" rx="42" ry="10" fill="url(#potBody)" opacity="0.85" />
      <path d="M30 130 Q20 90 34 66 Q22 50 34 34 Q50 18 70 18 Q90 18 106 34 Q118 50 106 66 Q120 90 110 130 Q70 148 30 130 Z" fill="url(#potBody)" />
      <ellipse cx="70" cy="34" rx="20" ry="7" fill="url(#potNeck)" />
      <path d="M40 70 Q70 82 100 70" stroke="#e2a13d" strokeWidth="2" fill="none" opacity="0.55" />
      <path d="M36 96 Q70 110 104 96" stroke="#e2a13d" strokeWidth="2" fill="none" opacity="0.4" />
    </svg>
  );
}

export function WickerBasket({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 130" aria-hidden="true">
      <defs>
        <linearGradient id="basketBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b98a4a" />
          <stop offset="100%" stopColor="#7a5323" />
        </linearGradient>
      </defs>
      <path d="M20 50 Q30 110 90 116 Q150 110 160 50 Z" fill="url(#basketBody)" />
      {/* weave lines */}
      {[58, 70, 82, 94].map((y) => (
        <path key={y} d={`M${24 + (y - 50) * 0.15} ${y} Q90 ${y + 10} ${156 - (y - 50) * 0.15} ${y}`} stroke="#5c3d17" strokeWidth="1.4" fill="none" opacity="0.5" />
      ))}
      <ellipse cx="90" cy="50" rx="70" ry="12" fill="#a5701c" />
      {/* herbs poking out of the basket */}
      <path d="M60 46 Q50 20 30 14" stroke="#4c7a3e" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M90 44 Q90 12 90 2" stroke="#3f6a34" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M120 46 Q132 22 152 16" stroke="#4c7a3e" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="28" cy="12" rx="9" ry="5" fill="#5d9a4a" transform="rotate(-30 28 12)" />
      <ellipse cx="90" cy="0" rx="8" ry="5" fill="#5d9a4a" transform="rotate(4 90 0)" />
      <ellipse cx="154" cy="14" rx="9" ry="5" fill="#5d9a4a" transform="rotate(28 154 14)" />
    </svg>
  );
}

export function LeafSprig({ className, hue = "#5d9a4a" }: { className?: string; hue?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 120" aria-hidden="true">
      <path d="M40 118 C40 80 40 40 40 4" stroke="#3f6a34" strokeWidth="2" fill="none" />
      {[18, 38, 58, 78].map((y, i) => (
        <g key={y}>
          <ellipse
            cx={40 - 16}
            cy={y}
            rx="14"
            ry="7"
            fill={hue}
            opacity={0.9 - i * 0.12}
            transform={`rotate(-35 ${40 - 16} ${y})`}
          />
          <ellipse
            cx={40 + 16}
            cy={y + 10}
            rx="14"
            ry="7"
            fill={hue}
            opacity={0.85 - i * 0.12}
            transform={`rotate(35 ${40 + 16} ${y + 10})`}
          />
        </g>
      ))}
    </svg>
  );
}

export function GoldBokeh({ className }: { className?: string }) {
  const dots = [
    { cx: 20, cy: 15, r: 3 },
    { cx: 60, cy: 40, r: 1.6 },
    { cx: 85, cy: 12, r: 2.2 },
    { cx: 35, cy: 65, r: 1.4 },
    { cx: 70, cy: 80, r: 2.6 },
    { cx: 10, cy: 55, r: 1.8 },
  ];
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#f4cf85" opacity={0.55} />
      ))}
    </svg>
  );
}

export function LeafBorder({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 30 Q120 0 240 26 Q360 52 480 24 Q600 -4 720 22 Q840 48 960 20 Q1080 -6 1200 24 Q1320 50 1440 18 L1440 90 L0 90 Z"
        fill="var(--cream)"
      />
      <path
        d="M0 30 Q120 0 240 26 Q360 52 480 24 Q600 -4 720 22 Q840 48 960 20 Q1080 -6 1200 24 Q1320 50 1440 18"
        stroke="#f4cf85"
        strokeWidth="2"
        fill="none"
        opacity="0.5"
      />
      {/* small leaf accents riding along the wave */}
      {[140, 420, 700, 980, 1260].map((x, i) => (
        <ellipse
          key={x}
          cx={x}
          cy={i % 2 === 0 ? 14 : 34}
          rx="10"
          ry="5"
          fill="#6fae57"
          opacity="0.7"
          transform={`rotate(${i % 2 === 0 ? -20 : 20} ${x} ${i % 2 === 0 ? 14 : 34})`}
        />
      ))}
    </svg>
  );
}
