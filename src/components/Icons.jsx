export function CoinIcon({ size = 20 }) {
  return (
    <svg className="coin-icon" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="coin-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3a8" />
          <stop offset=".5" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14" fill="url(#coin-g)" stroke="#78350f" strokeWidth="2" />
      <circle cx="16" cy="16" r="9.5" fill="none" stroke="#92400e" strokeWidth="1.6" opacity=".7" />
      <path d="M16 9 L18 14 L23 14.4 L19.2 17.6 L20.4 22.6 L16 19.9 L11.6 22.6 L12.8 17.6 L9 14.4 L14 14 Z" fill="#fff7d6" opacity=".85" />
    </svg>
  )
}

export function SwordLogo({ size = 38 }) {
  return (
    <svg className="logo-icon" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="lg-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f1f5f9" />
          <stop offset="1" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <g transform="rotate(45 32 32)">
        <path d="M32 2 L38 14 V40 H26 V14 Z" fill="url(#lg-steel)" stroke="#334155" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="16" y="40" width="32" height="6" rx="3" fill="url(#lg-gold)" stroke="#78350f" strokeWidth="1.2" />
        <rect x="29" y="46" width="6" height="12" fill="#7c3aed" />
        <circle cx="32" cy="60" r="3.5" fill="url(#lg-gold)" />
      </g>
      <g transform="rotate(-45 32 32)" opacity=".92">
        <path d="M32 2 L38 14 V40 H26 V14 Z" fill="url(#lg-steel)" stroke="#334155" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="16" y="40" width="32" height="6" rx="3" fill="url(#lg-gold)" stroke="#78350f" strokeWidth="1.2" />
        <rect x="29" y="46" width="6" height="12" fill="#ef4444" />
        <circle cx="32" cy="60" r="3.5" fill="url(#lg-gold)" />
      </g>
    </svg>
  )
}

export function GearIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  )
}

export function SoundIcon({ muted }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor" fillOpacity=".15" />
      {muted ? (
        <>
          <path d="m22 9-6 6" />
          <path d="m16 9 6 6" />
        </>
      ) : (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M19 5a10 10 0 0 1 0 14" />
        </>
      )}
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}
