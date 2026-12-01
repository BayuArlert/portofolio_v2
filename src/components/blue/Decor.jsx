// Ornamen SVG bertema biru

/** Bunga 5 kelopak kecil — dipakai di samping judul section */
export const Blossom = ({ size = 28, className = '', light = '#dbeafe', mid = '#60a5fa', core = '#1d4ed8' }) => (
  <svg style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }} viewBox="-50 -50 100 100" className={className} aria-hidden="true">
    <defs>
      <radialGradient id={`pet-${size}`} cx="0" cy="-20" r="40" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={light} />
        <stop offset="1" stopColor={mid} />
      </radialGradient>
    </defs>
    {[0, 72, 144, 216, 288].map((a) => (
      <path
        key={a}
        transform={`rotate(${a})`}
        d="M0 -6 C -18 -14 -20 -38 -7 -44 L 0 -38 L 7 -44 C 20 -38 18 -14 0 -6 Z"
        fill={`url(#pet-${size})`}
        stroke={mid}
        strokeWidth="1.2"
      />
    ))}
    <circle r="7" fill={core} />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 11} cy={Math.sin((a * Math.PI) / 180) * 11} r="2" fill="#bfdbfe" />
    ))}
  </svg>
);

/** Kelopak berjatuhan di background hero */
export const FallingPetals = ({ count = 14 }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => (
      <span
        key={i}
        className="pf-petal"
        style={{
          left: `${(i * 73) % 100}%`,
          animationDuration: `${9 + (i % 5) * 2}s`,
          animationDelay: `${(i * 1.3) % 10}s`,
        }}
      >
        <svg width={8 + (i % 3) * 4} height={8 + (i % 3) * 4} viewBox="0 0 20 20">
          <path d="M10 0 C 18 6 16 16 10 20 C 4 16 2 6 10 0 Z" fill={i % 2 ? '#93c5fd' : '#dbeafe'} opacity="0.75" />
        </svg>
      </span>
    ))}
  </div>
);
