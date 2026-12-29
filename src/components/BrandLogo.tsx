export function BrandLogo({size = 40, className = ''}: {size?: number; className?: string}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Royal maroon arched medallion */}
      <rect x="2" y="2" width="44" height="44" rx="12" fill="#681C32" />
      <rect x="5" y="5" width="38" height="38" rx="9.5" stroke="#C6A15B" strokeWidth="1.25" strokeOpacity="0.85" />

      {/* Subtle top lotus crest diamond */}
      <path d="M24 9.5L26.2 12L24 14.5L21.8 12L24 9.5Z" fill="#E8D7B2" />

      {/* Interlocking wedding bands symbolizing Bandhan */}
      <circle cx="19.5" cy="25.5" r="7.5" stroke="#E8D7B2" strokeWidth="2.1" />
      <circle cx="28.5" cy="25.5" r="7.5" stroke="#C6A15B" strokeWidth="2.1" />

      {/* Clean overlap highlight for true interlocking weave */}
      <path
        d="M24 19.65A7.5 7.5 0 0 1 26.85 25.5"
        stroke="#E8D7B2"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Base ornamental hairline */}
      <path d="M16 37.5H32" stroke="#C6A15B" strokeWidth="1.15" strokeLinecap="round" strokeOpacity="0.8" />
    </svg>
  );
}
