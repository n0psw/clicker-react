function Horn() {
  return <path d="M108 80 C60 88 34 56 38 8 C62 38 90 40 122 58 Z" fill="#2a120b" stroke="#fbbf24" strokeWidth="2.5" strokeLinejoin="round" />
}

function Arm() {
  return (
    <g>
      <path d="M92 214 Q40 206 50 246" fill="none" stroke="#7a130a" strokeWidth="38" strokeLinecap="round" />
      <path d="M92 214 Q40 206 50 246" fill="none" stroke="url(#fd-skin)" strokeWidth="30" strokeLinecap="round" />
      <circle cx="46" cy="256" r="24" fill="url(#fd-skin)" stroke="#4a0a05" strokeWidth="3" />
      <path d="M28 270 L22 292 L36 276 Z M44 278 L42 298 L54 280 Z M60 270 L66 290 L68 268 Z" fill="#1a0503" stroke="#fbbf24" strokeWidth="1.5" strokeLinejoin="round" />
    </g>
  )
}

export default function FireDemon() {
  return (
    <svg viewBox="0 0 300 300" className="boss-svg" aria-hidden="true">
      <defs>
        <linearGradient id="fd-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7a45" />
          <stop offset=".6" stopColor="#d1260f" />
          <stop offset="1" stopColor="#6e0f06" />
        </linearGradient>
        <linearGradient id="fd-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ef4444" />
          <stop offset=".55" stopColor="#fb923c" />
          <stop offset="1" stopColor="#fde047" />
        </linearGradient>
        <filter id="fd-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="150" cy="284" rx="104" ry="12" fill="#000" opacity=".5" />

      {/* flame aura */}
      <g className="fx-flicker" style={{ transformOrigin: '150px 260px' }}>
        <path d="M150 6 C132 56 92 70 100 130 C60 108 34 156 46 214 C54 256 96 280 150 280 C204 280 246 256 254 214 C266 156 240 108 200 130 C208 70 168 56 150 6 Z" fill="url(#fd-flame)" opacity=".8" />
      </g>
      <g className="fx-flicker" style={{ transformOrigin: '150px 260px', animationDelay: '-.3s' }}>
        <path d="M150 52 C140 86 112 94 118 134 C92 128 78 160 88 196 L212 196 C222 160 208 128 182 134 C188 94 160 86 150 52 Z" fill="#fde047" opacity=".55" />
      </g>

      <g className="fx-float-sm">
        <Arm />
        <g transform="translate(300 0) scale(-1 1)"><Arm /></g>

        {/* torso */}
        <ellipse cx="150" cy="238" rx="84" ry="56" fill="url(#fd-skin)" stroke="#4a0a05" strokeWidth="3.5" />
        <path d="M112 212 L128 232 L118 258 M188 212 L172 232 L182 258 M150 200 L150 226 L140 246" fill="none" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#fd-glow)" />

        {/* horns */}
        <Horn />
        <g transform="translate(300 0) scale(-1 1)"><Horn /></g>

        {/* head */}
        <path d="M100 112 Q100 54 150 52 Q200 54 200 112 Q200 164 150 182 Q100 164 100 112 Z" fill="url(#fd-skin)" stroke="#4a0a05" strokeWidth="4" strokeLinejoin="round" />

        {/* flame hair */}
        <g className="fx-flicker" style={{ transformOrigin: '150px 70px' }}>
          <path d="M108 70 Q108 28 130 54 Q132 6 150 48 Q168 6 170 54 Q192 28 192 70 Q150 50 108 70 Z" fill="url(#fd-flame)" stroke="#b91c1c" strokeWidth="2" />
        </g>

        {/* brows */}
        <path d="M108 96 L144 112" stroke="#2a0502" strokeWidth="9" strokeLinecap="round" />
        <path d="M192 96 L156 112" stroke="#2a0502" strokeWidth="9" strokeLinecap="round" />
        {/* eyes */}
        <ellipse className="fx-pulse" cx="127" cy="116" rx="13" ry="8" transform="rotate(14 127 116)" fill="#fde047" filter="url(#fd-glow)" />
        <ellipse className="fx-pulse" cx="173" cy="116" rx="13" ry="8" transform="rotate(-14 173 116)" fill="#fde047" filter="url(#fd-glow)" />
        <ellipse cx="127" cy="117" rx="3" ry="8" transform="rotate(14 127 116)" fill="#1a0503" />
        <ellipse cx="173" cy="117" rx="3" ry="8" transform="rotate(-14 173 116)" fill="#1a0503" />
        {/* nose */}
        <circle cx="143" cy="140" r="3.5" fill="#2a0502" />
        <circle cx="157" cy="140" r="3.5" fill="#2a0502" />
        {/* mouth */}
        <path d="M112 148 Q150 190 188 148 Q150 164 112 148 Z" fill="#1a0503" stroke="#1a0503" strokeWidth="3" strokeLinejoin="round" />
        <path d="M122 152 Q150 176 178 152 Q150 160 122 152 Z" fill="#fb923c" opacity=".9" />
        <path d="M116 150 L124 168 L132 156 M168 156 L176 168 L184 150" fill="#fff7ed" stroke="#fff7ed" strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* embers */}
      <circle className="fx-float" cx="44" cy="110" r="4" fill="#fde047" />
      <circle className="fx-float" cx="258" cy="96" r="3.5" fill="#fb923c" style={{ animationDelay: '-1.4s' }} />
      <circle className="fx-float" cx="272" cy="180" r="3" fill="#fde047" style={{ animationDelay: '-.7s' }} />
    </svg>
  )
}
