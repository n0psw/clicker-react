const STARS = [
  [30, 40, 2.2], [72, 18, 1.6], [250, 36, 2.4], [276, 92, 1.8], [18, 130, 1.8], [282, 200, 2.2],
  [40, 236, 2], [262, 262, 1.6], [112, 8, 1.4], [196, 12, 1.6], [12, 190, 1.4], [290, 150, 1.4],
]

export default function VoidTitan() {
  return (
    <svg viewBox="0 0 300 300" className="boss-svg" aria-hidden="true">
      <defs>
        <radialGradient id="vt-orb" cx="50%" cy="46%" r="55%">
          <stop offset="0" stopColor="#000000" />
          <stop offset=".62" stopColor="#12012b" />
          <stop offset=".88" stopColor="#4a0f94" />
          <stop offset="1" stopColor="#a855f7" />
        </radialGradient>
        <radialGradient id="vt-aura" cx="50%" cy="50%" r="50%">
          <stop offset=".5" stopColor="#7c3aed" stopOpacity=".5" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vt-iris" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fdf4ff" />
          <stop offset=".45" stopColor="#e879f9" />
          <stop offset="1" stopColor="#6b0f8a" />
        </radialGradient>
        <linearGradient id="vt-ring" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c084fc" stopOpacity="0" />
          <stop offset=".3" stopColor="#f0abfc" />
          <stop offset=".7" stopColor="#a855f7" />
          <stop offset="1" stopColor="#c084fc" stopOpacity="0" />
        </linearGradient>
        <filter id="vt-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {STARS.map(([x, y, r], i) => (
        <circle key={i} className="fx-twinkle" cx={x} cy={y} r={r} fill="#fff" style={{ animationDelay: `${-i * 0.37}s` }} />
      ))}

      <circle cx="150" cy="150" r="146" fill="url(#vt-aura)" className="fx-pulse" />

      {/* back half of the ring */}
      <ellipse cx="150" cy="156" rx="138" ry="34" transform="rotate(-18 150 156)" fill="none" stroke="url(#vt-ring)" strokeWidth="9" opacity=".55" />

      {/* tendrils */}
      <g fill="none" strokeLinecap="round" className="fx-sway" stroke="#7c3aed" strokeWidth="12" opacity=".9">
        <path d="M96 218 Q64 252 86 288" />
        <path d="M128 236 Q116 270 134 296" />
        <path d="M172 236 Q184 270 166 296" />
        <path d="M204 218 Q236 252 214 288" />
      </g>

      <g className="fx-float-sm">
        {/* orb */}
        <circle cx="150" cy="150" r="96" fill="url(#vt-orb)" stroke="#c084fc" strokeWidth="3" />
        <path d="M82 96 Q100 74 130 66 M206 104 Q222 124 226 150 M92 214 Q116 236 146 240" fill="none" stroke="#e9d5ff" strokeWidth="2.5" strokeLinecap="round" opacity=".5" />

        {/* eye */}
        <path d="M70 150 Q150 78 230 150 Q150 222 70 150 Z" fill="#fdf4ff" stroke="#3b0764" strokeWidth="3.5" strokeLinejoin="round" filter="url(#vt-glow)" />
        <circle cx="150" cy="150" r="36" fill="url(#vt-iris)" />
        <circle cx="150" cy="150" r="36" fill="none" stroke="#3b0764" strokeWidth="2.5" />
        <ellipse cx="150" cy="150" rx="8" ry="30" fill="#05000d" />
        <circle cx="140" cy="136" r="5" fill="#fff" opacity=".85" />
        <path d="M70 150 Q150 90 230 150" fill="none" stroke="#6b21a8" strokeWidth="3" opacity=".6" />
      </g>

      {/* front half of the ring */}
      <path d="M12 168 Q88 206 150 196 Q214 188 288 140" fill="none" stroke="url(#vt-ring)" strokeWidth="9" strokeLinecap="round" className="fx-ring" />
    </svg>
  )
}
