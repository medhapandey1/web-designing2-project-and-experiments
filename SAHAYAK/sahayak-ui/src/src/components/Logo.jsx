export default function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="petalGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6d998" />
          <stop offset="55%" stopColor="#e2a13d" />
          <stop offset="100%" stopColor="#b5761c" />
        </linearGradient>
        <linearGradient id="petalGradCenter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdeecb" />
          <stop offset="100%" stopColor="#eab653" />
        </linearGradient>
      </defs>
      <g transform="translate(32,40)">
        <path d="M0 0 C-6 -14 -20 -18 -28 -10 C-20 -6 -10 -4 0 0 Z" fill="url(#petalGrad)" />
        <path d="M0 0 C6 -14 20 -18 28 -10 C20 -6 10 -4 0 0 Z" fill="url(#petalGrad)" />
        <path d="M0 0 C-4 -20 -14 -30 -22 -28 C-18 -18 -10 -8 0 0 Z" fill="url(#petalGrad)" />
        <path d="M0 0 C4 -20 14 -30 22 -28 C18 -18 10 -8 0 0 Z" fill="url(#petalGrad)" />
        <path d="M0 0 C-3 -18 -2 -30 0 -34 C2 -30 3 -18 0 0 Z" fill="url(#petalGradCenter)" />
        <path d="M0 0 C-3 -14 -8 -22 -14 -22 C-11 -14 -6 -6 0 0 Z" fill="url(#petalGradCenter)" />
        <path d="M0 0 C3 -14 8 -22 14 -22 C11 -14 6 -6 0 0 Z" fill="url(#petalGradCenter)" />
        <ellipse cx="0" cy="2" rx="24" ry="5" fill="#8a5a16" opacity="0.55" />
      </g>
    </svg>
  );
}
