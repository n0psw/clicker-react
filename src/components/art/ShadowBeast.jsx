function Paw() {
  return (
    <g>
      <ellipse cx="82" cy="274" rx="34" ry="16" fill="url(#sb-fur)" stroke="#6d28d9" strokeWidth="3" />
      <path d="M58 280 L50 296 L66 286 Z M78 286 L74 300 L88 288 Z M98 284 L100 298 L108 282 Z" fill="#f5d0fe" stroke="#6d28d9" strokeWidth="1.5" strokeLinejoin="round" />
    </g>
  )
}

function Eye({ cx, cy, r }) {
  return (
    <g>
      <ellipse className="fx-pulse" cx={cx} cy={cy} rx={r} ry={r * 0.62} transform={`rotate(18 ${cx} ${cy})`} fill="#f0abfc" filter="url(#sb-glow)" />
      <ellipse cx={cx} cy={cy} rx={r * 0.28} ry={r * 0.55} transform={`rotate(18 ${cx} ${cy})`} fill="#1a0033" />
    </g>
  )
}

export default function ShadowBeast() {
  return (
    <svg viewBox="0 0 300 300" className="boss-svg" aria-hidden="true">
      <defs>
        <linearGradient id="sb-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4c1d95" />
          <stop offset=".5" stopColor="#2a1050" />
          <stop offset="1" stopColor="#0c0518" />
        </linearGradient>
        <filter id="sb-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="sb-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* smoke */}
      <g filter="url(#sb-blur)" className="fx-flicker" style={{ transformOrigin: '150px 160px' }}>
        <circle cx="70" cy="150" r="52" fill="#6d28d9" opacity=".55" />
        <circle cx="236" cy="140" r="56" fill="#86198f" opacity=".5" />
        <circle cx="150" cy="260" r="70" fill="#4c1d95" opacity=".6" />
        <circle cx="150" cy="60" r="50" fill="#5b21b6" opacity=".45" />
      </g>

      <ellipse cx="150" cy="288" rx="108" ry="10" fill="#000" opacity=".5" />

      {/* smoky tendrils */}
      <g fill="none" strokeLinecap="round" className="fx-sway">
        <path d="M70 228 Q14 190 40 130 Q52 104 36 70" stroke="#a855f7" strokeWidth="7" opacity=".7" />
        <path d="M230 228 Q286 190 260 130 Q248 104 264 70" stroke="#a855f7" strokeWidth="7" opacity=".7" />
      </g>

      <Paw />
      <g transform="translate(300 0) scale(-1 1)"><Paw /></g>

      <g className="fx-float-sm">
        {/* ears + head */}
        <path
          d="M150 34 L180 68 L212 32 L214 100 Q232 150 194 204 L176 252 L150 266 L124 252 L106 204 Q68 150 86 100 L88 32 L120 68 Z"
          fill="url(#sb-fur)"
          stroke="#7c3aed"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M96 46 L112 70 L98 88 Z M204 46 L188 70 L202 88 Z" fill="#a21caf" opacity=".7" />
        {/* fur spikes */}
        <path d="M86 130 L66 138 L84 148 L68 160 L90 164 M214 130 L234 138 L216 148 L232 160 L210 164" fill="none" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {/* forehead mark */}
        <path d="M150 62 L158 90 L150 104 L142 90 Z" fill="#c026d3" opacity=".8" filter="url(#sb-glow)" />

        {/* eyes */}
        <Eye cx={118} cy={118} r={19} />
        <Eye cx={182} cy={118} r={19} />
        <circle className="fx-pulse" cx="128" cy="152" r="5.5" fill="#e879f9" filter="url(#sb-glow)" style={{ animationDelay: '-.5s' }} />
        <circle className="fx-pulse" cx="172" cy="152" r="5.5" fill="#e879f9" filter="url(#sb-glow)" style={{ animationDelay: '-.9s' }} />

        {/* snout */}
        <path d="M124 176 Q150 156 176 176 L168 220 Q150 234 132 220 Z" fill="#150826" stroke="#7c3aed" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M142 184 L158 184 L150 196 Z" fill="#05020a" />
        <path d="M132 218 Q150 240 168 218" fill="none" stroke="#c026d3" strokeWidth="3" strokeLinecap="round" />
        <path d="M134 218 L130 240 L142 224 M166 218 L170 240 L158 224 M146 226 L150 244 L154 226" fill="#fdf4ff" stroke="#fdf4ff" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
