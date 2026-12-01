function Pauldron() {
  return (
    <g>
      <path d="M46 176 Q50 128 102 138 L116 188 Q76 202 46 176 Z" fill="url(#dk-steel)" stroke="#0a0a14" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M58 168 Q70 144 102 148" fill="none" stroke="#a78bfa" strokeWidth="3" opacity=".7" />
      <path d="M58 146 L48 112 L78 136 Z M84 138 L82 100 L100 138 Z" fill="#4b4b66" stroke="#0a0a14" strokeWidth="2.5" strokeLinejoin="round" />
    </g>
  )
}

function Horn() {
  return <path d="M106 74 C62 82 34 54 34 8 C58 38 82 40 114 52 Z" fill="#9ca3af" stroke="#0a0a14" strokeWidth="3" strokeLinejoin="round" />
}

export default function DarkKnight() {
  return (
    <svg viewBox="0 0 300 300" className="boss-svg" aria-hidden="true">
      <defs>
        <linearGradient id="dk-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6d6d8f" />
          <stop offset=".55" stopColor="#2b2b3f" />
          <stop offset="1" stopColor="#101019" />
        </linearGradient>
        <linearGradient id="dk-cape" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b21b6" />
          <stop offset="1" stopColor="#1a0b30" />
        </linearGradient>
        <linearGradient id="dk-blade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e5e7eb" />
          <stop offset=".5" stopColor="#9ca3af" />
          <stop offset="1" stopColor="#4b5563" />
        </linearGradient>
        <linearGradient id="dk-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#b45309" />
        </linearGradient>
        <filter id="dk-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="150" cy="284" rx="104" ry="12" fill="#000" opacity=".5" />

      {/* cape */}
      <path d="M40 292 L64 154 Q150 118 236 154 L260 292 Q150 272 40 292 Z" fill="url(#dk-cape)" stroke="#0a0514" strokeWidth="3.5" strokeLinejoin="round" />

      <g className="fx-float-sm">
        {/* horns */}
        <Horn />
        <g transform="translate(300 0) scale(-1 1)"><Horn /></g>

        {/* plume */}
        <path d="M146 40 Q116 8 148 0 Q196 -6 212 30 Q172 18 156 44 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />

        {/* chest */}
        <path d="M90 168 Q150 148 210 168 L226 276 Q150 296 74 276 Z" fill="url(#dk-steel)" stroke="#0a0a14" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M150 160 V282 M104 200 Q150 214 196 200" fill="none" stroke="#0a0a14" strokeWidth="2.5" opacity=".7" />
        <path d="M150 188 L172 214 L150 256 L128 214 Z" fill="#7c3aed" stroke="url(#dk-gold)" strokeWidth="4" strokeLinejoin="round" />
        <circle className="fx-pulse" cx="150" cy="218" r="8" fill="#f0abfc" filter="url(#dk-glow)" />
        <rect x="92" y="262" width="116" height="9" rx="3" fill="url(#dk-gold)" stroke="#78350f" strokeWidth="1.5" />

        <Pauldron />
        <g transform="translate(300 0) scale(-1 1)"><Pauldron /></g>

        {/* helmet */}
        <path
          d="M102 136 L102 80 Q102 34 150 32 Q198 34 198 80 L198 136 Q198 166 150 178 Q102 166 102 136 Z"
          fill="url(#dk-steel)"
          stroke="#0a0a14"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M110 70 Q150 52 190 70" fill="none" stroke="#9ca3af" strokeWidth="2.5" opacity=".6" />
        <rect x="146.5" y="34" width="7" height="58" fill="#6b6b8c" stroke="#0a0a14" strokeWidth="2" />
        {/* visor */}
        <path d="M108 92 L192 92 L186 118 L114 118 Z" fill="#07030c" stroke="#0a0a14" strokeWidth="3" strokeLinejoin="round" />
        <path className="fx-pulse" d="M118 98 L144 101 L140 111 L121 108 Z" fill="#ff2d55" filter="url(#dk-glow)" />
        <path className="fx-pulse" d="M182 98 L156 101 L160 111 L179 108 Z" fill="#ff2d55" filter="url(#dk-glow)" />
        {/* vents */}
        {[128, 138, 148].map((y) => (
          <g key={y}>
            <path d={`M122 ${y} H142`} stroke="#07030c" strokeWidth="3.5" strokeLinecap="round" />
            <path d={`M158 ${y} H178`} stroke="#07030c" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        ))}

        {/* greatsword */}
        <g transform="rotate(-14 252 220)">
          <path d="M252 66 L268 96 L268 238 L236 238 L236 96 Z" fill="url(#dk-blade)" stroke="#111827" strokeWidth="3" strokeLinejoin="round" />
          <path d="M252 80 V232" stroke="#a78bfa" strokeWidth="3" filter="url(#dk-glow)" opacity=".9" />
          <rect x="216" y="236" width="72" height="12" rx="6" fill="url(#dk-gold)" stroke="#78350f" strokeWidth="2" />
          <rect x="246" y="248" width="12" height="30" rx="3" fill="#3b1d0f" />
          <circle cx="252" cy="282" r="8" fill="url(#dk-gold)" stroke="#78350f" strokeWidth="2" />
          <circle cx="252" cy="242" r="7" fill="url(#dk-steel)" stroke="#0a0a14" strokeWidth="2.5" />
        </g>
      </g>
    </svg>
  )
}
