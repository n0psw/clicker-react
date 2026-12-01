export default function SlimeKing() {
  return (
    <svg viewBox="0 0 300 300" className="boss-svg" aria-hidden="true">
      <defs>
        <radialGradient id="sk-body" cx="36%" cy="26%" r="90%">
          <stop offset="0" stopColor="#d4ff9e" />
          <stop offset=".4" stopColor="#4ade80" />
          <stop offset="1" stopColor="#09613a" />
        </radialGradient>
        <linearGradient id="sk-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3a8" />
          <stop offset=".5" stopColor="#ffc933" />
          <stop offset="1" stopColor="#b4690a" />
        </linearGradient>
        <filter id="sk-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="150" cy="274" rx="116" ry="14" fill="#000" opacity=".45" />

      <g className="fx-squish">
        {/* body */}
        <path
          d="M34 262 C14 170 60 92 150 92 C240 92 286 170 266 262 C238 282 62 282 34 262 Z"
          fill="url(#sk-body)"
          stroke="#07492b"
          strokeWidth="4"
        />
        {/* inner bubbles */}
        <circle cx="86" cy="220" r="11" fill="#b5ff9a" opacity=".35" />
        <circle cx="210" cy="232" r="8" fill="#b5ff9a" opacity=".3" />
        <circle cx="232" cy="188" r="6" fill="#b5ff9a" opacity=".35" />
        <circle cx="64" cy="180" r="5" fill="#b5ff9a" opacity=".35" />
        {/* shine */}
        <ellipse cx="96" cy="136" rx="30" ry="13" transform="rotate(-28 96 136)" fill="#fff" opacity=".45" />
        <ellipse cx="70" cy="168" rx="6" ry="4" fill="#fff" opacity=".4" />

        {/* eyes */}
        <g>
          <ellipse cx="112" cy="176" rx="19" ry="24" fill="#f7fff4" stroke="#07492b" strokeWidth="3" />
          <ellipse cx="188" cy="176" rx="19" ry="24" fill="#f7fff4" stroke="#07492b" strokeWidth="3" />
          <ellipse cx="116" cy="182" rx="9" ry="13" fill="#0a2418" />
          <ellipse cx="184" cy="182" rx="9" ry="13" fill="#0a2418" />
          <circle cx="119" cy="176" r="3.5" fill="#fff" />
          <circle cx="187" cy="176" r="3.5" fill="#fff" />
          <path d="M88 150 L132 166" stroke="#07492b" strokeWidth="7" strokeLinecap="round" />
          <path d="M212 150 L168 166" stroke="#07492b" strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* mouth */}
        <path d="M112 224 Q150 260 188 224 Q150 238 112 224 Z" fill="#06301d" stroke="#06301d" strokeWidth="3" strokeLinejoin="round" />
        <path d="M124 228 L130 238 L136 230 M164 230 L170 238 L176 228" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />

        {/* crown */}
        <g filter="url(#sk-glow)">
          <path
            d="M96 108 L100 56 L126 82 L150 44 L174 82 L200 56 L204 108 Q150 120 96 108 Z"
            fill="url(#sk-gold)"
            stroke="#8a4f06"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
        <circle cx="150" cy="86" r="7" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
        <circle cx="122" cy="96" r="4.5" fill="#60a5fa" />
        <circle cx="178" cy="96" r="4.5" fill="#60a5fa" />
        <circle cx="100" cy="56" r="4" fill="#fff3a8" />
        <circle cx="200" cy="56" r="4" fill="#fff3a8" />
        <circle cx="150" cy="44" r="4" fill="#fff3a8" />

        {/* drips */}
        <path d="M60 262 q-4 22 6 22 q10 0 6 -22 Z" fill="#4ade80" stroke="#07492b" strokeWidth="2" />
        <path d="M228 264 q-3 16 5 16 q8 0 5 -16 Z" fill="#4ade80" stroke="#07492b" strokeWidth="2" />
      </g>

      {/* mini slimes */}
      <g className="fx-float" style={{ animationDelay: '-1s' }}>
        <path d="M14 270 q0 -22 20 -22 q20 0 20 22 Z" fill="#7bec9a" stroke="#07492b" strokeWidth="3" />
        <circle cx="26" cy="262" r="3" fill="#07301d" />
        <circle cx="42" cy="262" r="3" fill="#07301d" />
      </g>
      <g className="fx-float" style={{ animationDelay: '-2.2s' }}>
        <path d="M250 272 q0 -18 16 -18 q16 0 16 18 Z" fill="#7bec9a" stroke="#07492b" strokeWidth="3" />
        <circle cx="260" cy="266" r="2.6" fill="#07301d" />
        <circle cx="273" cy="266" r="2.6" fill="#07301d" />
      </g>
    </svg>
  )
}
