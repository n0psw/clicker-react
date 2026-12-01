function Pauldron() {
  return (
    <g>
      <path d="M62 178 Q60 146 98 150 L118 184 Q86 196 62 178 Z" fill="url(#sw-steel)" stroke="#111827" strokeWidth="3" />
      <path d="M72 156 L66 128 L86 150 Z M90 148 L90 120 L104 150 Z" fill="#9aa4b2" stroke="#111827" strokeWidth="2" strokeLinejoin="round" />
    </g>
  )
}

export default function SkeletonWarrior() {
  return (
    <svg viewBox="0 0 300 300" className="boss-svg" aria-hidden="true">
      <defs>
        <linearGradient id="sw-bone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbf7e6" />
          <stop offset="1" stopColor="#b3ab8f" />
        </linearGradient>
        <linearGradient id="sw-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#cbd5e1" />
          <stop offset=".5" stopColor="#64748b" />
          <stop offset="1" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="sw-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#b45309" />
        </linearGradient>
        <filter id="sw-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="150" cy="282" rx="96" ry="12" fill="#000" opacity=".45" />

      {/* tattered cape */}
      <path d="M62 290 L84 166 Q150 138 216 166 L238 290 L212 272 L188 292 L160 270 L132 292 L106 270 Z" fill="#35194f" stroke="#150a24" strokeWidth="3" strokeLinejoin="round" />

      <g className="fx-float-sm">
        {/* ribcage */}
        <path d="M104 172 Q150 156 196 172 L190 252 Q150 266 110 252 Z" fill="url(#sw-bone)" stroke="#6b6450" strokeWidth="3" />
        <path d="M150 164 V258" stroke="#6b6450" strokeWidth="6" />
        {[186, 205, 224, 243].map((y) => (
          <path key={y} d={`M112 ${y} Q150 ${y + 15} 188 ${y}`} fill="none" stroke="#6b6450" strokeWidth="4.5" strokeLinecap="round" />
        ))}

        {/* arms */}
        <path d="M92 182 Q60 220 76 262" fill="none" stroke="url(#sw-bone)" strokeWidth="13" strokeLinecap="round" />
        <path d="M92 182 Q60 220 76 262" fill="none" stroke="#6b6450" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 14" />

        {/* shield */}
        <path d="M30 206 L74 196 L82 252 Q56 290 30 262 Z" fill="#4c1d95" stroke="#1e1b4b" strokeWidth="4" strokeLinejoin="round" />
        <path d="M44 214 L68 208 L72 248 Q56 268 42 254 Z" fill="#7c3aed" opacity=".55" />
        <circle cx="56" cy="236" r="8" fill="url(#sw-gold)" stroke="#78350f" strokeWidth="2" />

        <Pauldron />
        <g transform="translate(300 0) scale(-1 1)"><Pauldron /></g>

        {/* sword arm + sword */}
        <path d="M208 182 Q238 200 236 214" fill="none" stroke="url(#sw-bone)" strokeWidth="13" strokeLinecap="round" />
        <g transform="rotate(14 236 190)">
          <path d="M236 22 L248 48 L248 172 L224 172 L224 48 Z" fill="url(#sw-steel)" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
          <path d="M236 40 V166" stroke="#f1f5f9" strokeWidth="2" opacity=".7" />
          <rect x="204" y="170" width="64" height="10" rx="5" fill="url(#sw-gold)" stroke="#78350f" strokeWidth="2" />
          <rect x="231" y="180" width="10" height="30" rx="3" fill="#4a2a14" />
          <circle cx="236" cy="214" r="7" fill="url(#sw-gold)" stroke="#78350f" strokeWidth="2" />
          <circle cx="236" cy="195" r="9" fill="url(#sw-bone)" stroke="#6b6450" strokeWidth="2.5" />
        </g>

        {/* skull */}
        <path
          d="M150 34 C106 34 94 76 102 104 C105 118 116 124 118 134 L118 148 Q150 160 182 148 L182 134 C184 124 195 118 198 104 C206 76 194 34 150 34 Z"
          fill="url(#sw-bone)"
          stroke="#6b6450"
          strokeWidth="3.5"
        />
        <path d="M164 38 L152 62 L164 76 L154 94" fill="none" stroke="#7a735c" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="127" cy="94" rx="15" ry="18" fill="#080810" />
        <ellipse cx="173" cy="94" rx="15" ry="18" fill="#080810" />
        <circle className="fx-pulse" cx="127" cy="96" r="6" fill="#67e8f9" filter="url(#sw-glow)" />
        <circle className="fx-pulse" cx="173" cy="96" r="6" fill="#67e8f9" filter="url(#sw-glow)" />
        <path d="M150 110 L142 130 L158 130 Z" fill="#1c1917" />
        <path d="M124 144 H176" stroke="#1c1917" strokeWidth="3" />
        {[132, 141, 150, 159, 168].map((x) => (
          <path key={x} d={`M${x} 138 V152`} stroke="#1c1917" strokeWidth="2.5" />
        ))}
        {/* rusty helmet band */}
        <path d="M104 62 Q150 44 196 62 L194 76 Q150 60 106 76 Z" fill="url(#sw-steel)" stroke="#111827" strokeWidth="2.5" />
      </g>
    </svg>
  )
}
