function Wing() {
  return (
    <g>
      <path d="M116 160 C84 100 38 70 4 26 C26 70 28 98 18 124 C34 112 44 118 52 134 C58 126 70 128 78 142 C84 142 92 150 98 168 Z" fill="url(#dl-wing)" stroke="#2a0510" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M116 160 L18 124 M116 160 L52 134 M116 160 L78 142" stroke="#12020a" strokeWidth="3" opacity=".7" strokeLinecap="round" />
    </g>
  )
}

function Horn() {
  return <path d="M110 84 C56 96 28 62 32 8 C54 42 84 46 120 60 Z" fill="url(#dl-horn)" stroke="#2a0510" strokeWidth="3.5" strokeLinejoin="round" />
}

function Pauldron() {
  return (
    <g>
      <path d="M50 196 Q50 160 100 168 L114 214 Q74 224 50 196 Z" fill="url(#dl-armor)" stroke="#2a0510" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M62 176 L52 146 L84 168 Z" fill="url(#dl-gold)" stroke="#78350f" strokeWidth="2" strokeLinejoin="round" />
    </g>
  )
}

export default function DemonLord() {
  return (
    <svg viewBox="0 0 300 300" className="boss-svg" aria-hidden="true">
      <defs>
        <linearGradient id="dl-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d62a3d" />
          <stop offset=".6" stopColor="#8a1020" />
          <stop offset="1" stopColor="#3b0610" />
        </linearGradient>
        <linearGradient id="dl-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7f1d2d" />
          <stop offset="1" stopColor="#1f0510" />
        </linearGradient>
        <linearGradient id="dl-horn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde7b0" />
          <stop offset=".5" stopColor="#c9a24d" />
          <stop offset="1" stopColor="#3a2a12" />
        </linearGradient>
        <linearGradient id="dl-armor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4b1220" />
          <stop offset="1" stopColor="#14040a" />
        </linearGradient>
        <linearGradient id="dl-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#b45309" />
        </linearGradient>
        <filter id="dl-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="150" cy="288" rx="108" ry="10" fill="#000" opacity=".5" />

      <g className="fx-wing-l"><Wing /></g>
      <g transform="translate(300 0) scale(-1 1)"><g className="fx-wing-l"><Wing /></g></g>

      <g className="fx-float-sm">
        {/* body */}
        <path d="M70 292 L80 206 Q150 178 220 206 L230 292 Q150 308 70 292 Z" fill="url(#dl-armor)" stroke="#2a0510" strokeWidth="3.5" strokeLinejoin="round" />
        <Pauldron />
        <g transform="translate(300 0) scale(-1 1)"><Pauldron /></g>
        {/* emblem */}
        <circle cx="150" cy="246" r="26" fill="#1a0408" stroke="url(#dl-gold)" strokeWidth="4" />
        <path className="fx-pulse" d="M150 224 L156 242 L174 242 L160 252 L166 270 L150 259 L134 270 L140 252 L126 242 L144 242 Z" fill="#fbbf24" filter="url(#dl-glow)" />

        {/* beard of flame */}
        <path d="M118 160 Q112 214 150 232 Q188 214 182 160 Z" fill="#8a1020" stroke="#2a0510" strokeWidth="3" strokeLinejoin="round" />
        <path d="M130 166 Q132 202 150 214 Q168 202 170 166" fill="none" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" opacity=".8" />

        <Horn />
        <g transform="translate(300 0) scale(-1 1)"><Horn /></g>

        {/* head */}
        <path d="M104 112 Q104 56 150 54 Q196 56 196 112 Q196 160 150 180 Q104 160 104 112 Z" fill="url(#dl-skin)" stroke="#2a0510" strokeWidth="4" strokeLinejoin="round" />

        {/* crown */}
        <path d="M106 76 L112 46 L130 64 L150 34 L170 64 L188 46 L194 76 Q150 66 106 76 Z" fill="url(#dl-gold)" stroke="#78350f" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="150" cy="58" r="6" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />

        {/* brows + eyes */}
        <path d="M110 98 L146 114 M190 98 L154 114" stroke="#1f0309" strokeWidth="10" strokeLinecap="round" />
        <path className="fx-pulse" d="M116 112 L144 118 L138 130 L118 124 Z" fill="#fff1f2" filter="url(#dl-glow)" />
        <path className="fx-pulse" d="M184 112 L156 118 L162 130 L182 124 Z" fill="#fff1f2" filter="url(#dl-glow)" />
        <circle cx="132" cy="122" r="4" fill="#be123c" />
        <circle cx="168" cy="122" r="4" fill="#be123c" />

        {/* nose + mouth */}
        <path d="M144 136 L150 152 L156 136" fill="none" stroke="#2a0510" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M122 160 Q150 152 178 160" fill="none" stroke="#1f0309" strokeWidth="5" strokeLinecap="round" />
        <path d="M126 162 L130 178 L136 164 M174 162 L170 178 L164 164" fill="#fff1f2" stroke="#fff1f2" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
