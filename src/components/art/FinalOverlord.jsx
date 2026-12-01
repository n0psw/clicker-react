const RAYS = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2
  const b = a + 0.14
  const R = 168
  return `150,140 ${150 + Math.cos(a) * R},${140 + Math.sin(a) * R} ${150 + Math.cos(b) * R},${140 + Math.sin(b) * R}`
})

function Pauldron() {
  return (
    <g>
      <path d="M40 206 Q38 160 98 168 L116 220 Q70 234 40 206 Z" fill="url(#fo-armor)" stroke="url(#fo-gold)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M52 178 L38 138 L76 166 Z M76 168 L70 124 L98 166 Z" fill="url(#fo-gold)" stroke="#78350f" strokeWidth="2" strokeLinejoin="round" />
    </g>
  )
}

function Eye() {
  return <path className="fx-pulse" d="M112 104 L144 112 L138 126 L114 118 Z" fill="#ff3b3b" filter="url(#fo-glow)" />
}

export default function FinalOverlord() {
  return (
    <svg viewBox="0 0 300 300" className="boss-svg" aria-hidden="true">
      <defs>
        <linearGradient id="fo-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1a8" />
          <stop offset=".5" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#92400e" />
        </linearGradient>
        <linearGradient id="fo-armor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b3550" />
          <stop offset="1" stopColor="#0a0710" />
        </linearGradient>
        <linearGradient id="fo-cape" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b91c1c" />
          <stop offset="1" stopColor="#3b0764" />
        </linearGradient>
        <radialGradient id="fo-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fde68a" stopOpacity=".9" />
          <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
        <filter id="fo-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* sunburst + halo */}
      <circle cx="150" cy="140" r="150" fill="url(#fo-sun)" className="fx-pulse" />
      <g className="fx-spin" style={{ transformOrigin: '150px 140px' }}>
        {RAYS.map((pts, i) => (
          <polygon key={i} points={pts} fill="#fbbf24" opacity=".28" />
        ))}
      </g>
      <circle cx="150" cy="140" r="124" fill="none" stroke="url(#fo-gold)" strokeWidth="3" strokeDasharray="4 10" className="fx-ring" />
      <circle cx="150" cy="140" r="110" fill="none" stroke="#a855f7" strokeWidth="2" opacity=".7" />

      <ellipse cx="150" cy="290" rx="110" ry="9" fill="#000" opacity=".55" />

      {/* cape */}
      <path d="M26 296 L56 164 Q150 124 244 164 L274 296 Q150 270 26 296 Z" fill="url(#fo-cape)" stroke="url(#fo-gold)" strokeWidth="3" strokeLinejoin="round" />

      <g className="fx-float-sm">
        {/* torso */}
        <path d="M84 192 Q150 172 216 192 L230 292 L70 292 Z" fill="url(#fo-armor)" stroke="url(#fo-gold)" strokeWidth="4" strokeLinejoin="round" />
        <path d="M150 180 V292 M96 226 Q150 244 204 226" fill="none" stroke="url(#fo-gold)" strokeWidth="3" opacity=".8" />
        <path d="M150 214 L168 240 L150 270 L132 240 Z" fill="#a855f7" stroke="url(#fo-gold)" strokeWidth="3.5" strokeLinejoin="round" />
        <circle className="fx-pulse" cx="150" cy="242" r="8" fill="#f5d0fe" filter="url(#fo-glow)" />

        <Pauldron />
        <g transform="translate(300 0) scale(-1 1)"><Pauldron /></g>

        {/* helm */}
        <path
          d="M102 144 L102 90 Q102 52 150 50 Q198 52 198 90 L198 144 Q198 176 150 190 Q102 176 102 144 Z"
          fill="url(#fo-armor)"
          stroke="url(#fo-gold)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M110 96 L190 96 L186 130 L114 130 Z" fill="#05030a" stroke="url(#fo-gold)" strokeWidth="2.5" strokeLinejoin="round" />
        <Eye />
        <g transform="translate(300 0) scale(-1 1)"><Eye /></g>
        <path d="M150 112 L158 124 L150 136 L142 124 Z" fill="#c084fc" filter="url(#fo-glow)" className="fx-pulse" />
        <path d="M124 150 H176 M130 160 H170 M138 170 H162" stroke="url(#fo-gold)" strokeWidth="3" strokeLinecap="round" opacity=".8" />

        {/* crown */}
        <path d="M98 84 L102 28 L124 58 L138 14 L150 52 L162 14 L176 58 L198 28 L202 84 Q150 70 98 84 Z" fill="url(#fo-gold)" stroke="#78350f" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="150" cy="66" r="7" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
        <circle cx="122" cy="72" r="4.5" fill="#a855f7" />
        <circle cx="178" cy="72" r="4.5" fill="#a855f7" />
        <circle cx="102" cy="28" r="4" fill="#fff" />
        <circle cx="198" cy="28" r="4" fill="#fff" />
        <circle cx="138" cy="14" r="3.5" fill="#fff" />
        <circle cx="162" cy="14" r="3.5" fill="#fff" />
      </g>

      {/* orbiting shards */}
      <g className="fx-float">
        <path d="M26 96 L38 80 L50 96 L38 118 Z" fill="#c084fc" stroke="#f5d0fe" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
      <g className="fx-float" style={{ animationDelay: '-1.4s' }}>
        <path d="M250 84 L262 68 L274 84 L262 106 Z" fill="#fbbf24" stroke="#fff1a8" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
      <g className="fx-float" style={{ animationDelay: '-2.3s' }}>
        <path d="M262 176 L272 164 L282 176 L272 194 Z" fill="#ef4444" stroke="#fecaca" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
      <g className="fx-float" style={{ animationDelay: '-.8s' }}>
        <path d="M14 180 L24 168 L34 180 L24 198 Z" fill="#fbbf24" stroke="#fff1a8" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
