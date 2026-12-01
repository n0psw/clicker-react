function Wing() {
  return (
    <g>
      <path d="M112 150 C84 108 46 84 8 66 L40 96 L18 124 L58 126 L46 162 L88 160 L100 196 Z" fill="url(#id-wing)" stroke="#1e4f8a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M112 150 L40 96 M112 150 L58 126 M112 150 L88 160" stroke="#cfeeff" strokeWidth="2.5" opacity=".7" strokeLinecap="round" />
    </g>
  )
}

function Horn() {
  return <path d="M98 84 Q50 80 34 26 Q70 48 112 66 Z" fill="url(#id-ice)" stroke="#1e4f8a" strokeWidth="3" strokeLinejoin="round" />
}

function Eye() {
  return (
    <g>
      <path className="fx-pulse" d="M110 102 L140 110 L134 124 L112 118 Z" fill="#7df9ff" filter="url(#id-glow)" />
      <ellipse cx="128" cy="115" rx="2.6" ry="7" transform="rotate(-20 128 115)" fill="#06223f" />
    </g>
  )
}

export default function IceDragon() {
  return (
    <svg viewBox="0 0 300 300" className="boss-svg" aria-hidden="true">
      <defs>
        <linearGradient id="id-ice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0fbff" />
          <stop offset=".5" stopColor="#7cc4f5" />
          <stop offset="1" stopColor="#2563b0" />
        </linearGradient>
        <linearGradient id="id-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9bd7ff" stopOpacity=".95" />
          <stop offset="1" stopColor="#1e4f9e" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="id-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9f2ff" />
          <stop offset=".45" stopColor="#5aa7e6" />
          <stop offset="1" stopColor="#1c3f87" />
        </linearGradient>
        <filter id="id-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="150" cy="288" rx="100" ry="10" fill="#000" opacity=".45" />

      <g className="fx-wing-l"><Wing /></g>
      <g transform="translate(300 0) scale(-1 1)"><g className="fx-wing-l"><Wing /></g></g>

      <g className="fx-float-sm">
        {/* neck */}
        <path d="M108 214 L84 292 L216 292 L192 214 Z" fill="url(#id-head)" stroke="#1e4f8a" strokeWidth="3.5" strokeLinejoin="round" />
        {[236, 256, 276].map((y) => (
          <path key={y} d={`M100 ${y} Q150 ${y + 14} 200 ${y}`} fill="none" stroke="#e0f5ff" strokeWidth="3" opacity=".6" />
        ))}

        <Horn />
        <g transform="translate(300 0) scale(-1 1)"><Horn /></g>

        {/* crest */}
        <path d="M118 56 L124 8 L140 44 L150 0 L160 44 L176 8 L182 56 Z" fill="url(#id-ice)" stroke="#1e4f8a" strokeWidth="3" strokeLinejoin="round" />

        {/* head */}
        <path
          d="M150 40 C194 40 214 80 208 120 C206 152 190 176 178 198 L170 232 Q150 246 130 232 L122 198 C110 176 94 152 92 120 C86 80 106 40 150 40 Z"
          fill="url(#id-head)"
          stroke="#1e4f8a"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M122 70 Q150 56 178 70 M118 86 Q150 72 182 86" fill="none" stroke="#f0fbff" strokeWidth="2.5" opacity=".6" strokeLinecap="round" />

        <Eye />
        <g transform="translate(300 0) scale(-1 1)"><Eye /></g>

        {/* nostrils + mouth */}
        <ellipse cx="139" cy="190" rx="4" ry="6" fill="#0c2547" />
        <ellipse cx="161" cy="190" rx="4" ry="6" fill="#0c2547" />
        <path d="M124 214 Q150 252 176 214 L170 236 Q150 266 130 236 Z" fill="#0c2547" stroke="#0c2547" strokeWidth="2" strokeLinejoin="round" />
        <path d="M130 216 L136 234 L142 220 M158 220 L164 234 L170 216" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* frost breath + crystals */}
      <g className="fx-float" opacity=".75">
        <circle cx="130" cy="262" r="14" fill="#e0f5ff" opacity=".7" />
        <circle cx="156" cy="272" r="18" fill="#e0f5ff" opacity=".55" />
        <circle cx="178" cy="258" r="10" fill="#fff" opacity=".6" />
      </g>
      <path d="M20 290 L34 232 L50 290 Z M44 290 L58 250 L72 290 Z" fill="url(#id-ice)" stroke="#1e4f8a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M230 290 L246 238 L260 290 Z M254 290 L268 256 L282 290 Z" fill="url(#id-ice)" stroke="#1e4f8a" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}
