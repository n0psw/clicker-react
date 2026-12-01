import { memo } from 'react'
import { fmt } from '../game/format'

// Animated HP bar: the bright fill snaps to the new value, the pale "ghost" trails behind it.
function HpBar({ hp, max, color }) {
  const pct = Math.max(0, Math.min(100, (hp / max) * 100))
  const low = pct < 25
  return (
    <div className={`hpbar ${low ? 'low' : ''}`} style={{ '--hp-color': color }}>
      <div className="hpbar-track">
        <div className="hpbar-ghost" style={{ width: `${pct}%` }} />
        <div className="hpbar-fill" style={{ width: `${pct}%` }} />
        <div className="hpbar-gloss" />
        <div className="hpbar-text">
          {fmt(Math.max(0, Math.ceil(hp)))} <span>/ {fmt(max)}</span>
        </div>
      </div>
    </div>
  )
}

export default memo(HpBar)
