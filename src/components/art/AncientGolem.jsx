function Arm() {
  return (
    <g>
      <rect x="22" y="132" width="50" height="86" rx="16" fill="url(#ag-stone)" stroke="#1c1917" strokeWidth="3.5" />
      <rect x="10" y="206" width="72" height="68" rx="16" fill="url(#ag-stone)" stroke="#1c1917" strokeWidth="3.5" />
      <path d="M22 230 H70 M46 206 V230" stroke="#1c1917" strokeWidth="3" opacity=".7" />
      <path d="M20 156 L40 148 L36 172 Z" fill="#4d7c0f" opacity=".85" />
      <path className="fx-pulse" d="M34 246 L46 238 L58 250 L46 262 Z" fill="none" stroke="#fbbf24" strokeWidth="3" filter="url(#ag-glow)" />
    </g>
  )
}

export default function AncientGolem() {
  return (
    <svg viewBox="0 0 300 300" className="boss-svg" aria-hidden="true">
      <defs>
        <linearGradient id="ag-stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b6ada1" />
          <stop offset=".5" stopColor="#7c7367" />
          <stop offset="1" stopColor="#3a342d" />
        </linearGradient>
        <linearGradient id="ag-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e8579" />
          <stop offset="1" stopColor="#2d2823" />
        </linearGradient>
        <filter id="ag-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="150" cy="288" rx="118" ry="10" fill="#000" opacity=".5" />

      {/* floating rubble */}
      <g className="fx-float">
        <path d="M30 70 L52 60 L62 84 L40 94 Z" fill="url(#ag-stone)" stroke="#1c1917" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      <g className="fx-float" style={{ animationDelay: '-1.3s' }}>
        <path d="M240 60 L266 70 L260 96 L236 88 Z" fill="url(#ag-stone)" stroke="#1c1917" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      <g className="fx-float" style={{ animationDelay: '-2.1s' }}>
        <path d="M262 130 L278 126 L280 144 L264 148 Z" fill="url(#ag-stone)" stroke="#1c1917" strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* legs */}
      <rect x="94" y="244" width="48" height="42" rx="10" fill="url(#ag-dark)" stroke="#1c1917" strokeWidth="3.5" />
      <rect x="158" y="244" width="48" height="42" rx="10" fill="url(#ag-dark)" stroke="#1c1917" strokeWidth="3.5" />

      <g className="fx-float-sm">
        <Arm />
        <g transform="translate(300 0) scale(-1 1)"><Arm /></g>

        {/* torso */}
        <path d="M80 128 L220 128 L232 252 L68 252 Z" fill="url(#ag-stone)" stroke="#1c1917" strokeWidth="4" strokeLinejoin="round" />
        <path d="M80 190 H220 M150 128 V190 M116 190 V252 M184 190 V252" stroke="#1c1917" strokeWidth="3" opacity=".65" />
        <path d="M96 146 L112 168 L100 188 M206 140 L192 166 L204 190" fill="none" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* moss */}
        <path d="M72 238 Q96 222 118 240 L118 252 L68 252 Z" fill="#4d7c0f" opacity=".85" />
        <path d="M186 130 Q206 126 222 140 L222 150 Q200 144 186 150 Z" fill="#65a30d" opacity=".8" />
        {/* chest rune */}
        <g className="fx-pulse" filter="url(#ag-glow)" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round">
          <circle cx="150" cy="170" r="22" />
          <path d="M150 150 V190 M130 170 H170" />
          <path d="M136 156 L164 184" strokeWidth="2.5" />
        </g>

        {/* shoulders */}
        <circle cx="84" cy="136" r="32" fill="url(#ag-stone)" stroke="#1c1917" strokeWidth="3.5" />
        <circle cx="216" cy="136" r="32" fill="url(#ag-stone)" stroke="#1c1917" strokeWidth="3.5" />
        <path d="M66 120 L80 128 L72 142 M232 124 L220 132 L228 146" fill="none" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 128 Q74 108 96 112" fill="none" stroke="#65a30d" strokeWidth="6" strokeLinecap="round" opacity=".8" />

        {/* head */}
        <rect x="108" y="54" width="84" height="70" rx="12" fill="url(#ag-stone)" stroke="#1c1917" strokeWidth="4" />
        <rect x="108" y="54" width="84" height="22" rx="10" fill="url(#ag-dark)" stroke="#1c1917" strokeWidth="3" />
        <path d="M124 54 L132 40 L148 54 M156 54 L170 36 L178 54" fill="#65a30d" stroke="#3f6212" strokeWidth="2" strokeLinejoin="round" opacity=".9" />
        <rect className="fx-pulse" x="118" y="88" width="24" height="9" rx="3" fill="#fbbf24" filter="url(#ag-glow)" />
        <rect className="fx-pulse" x="158" y="88" width="24" height="9" rx="3" fill="#fbbf24" filter="url(#ag-glow)" />
        <path d="M122 110 H178 M134 106 V118 M150 106 V118 M166 106 V118" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" />
        <path d="M184 60 L176 80 L184 96" fill="none" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
