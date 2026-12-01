import { COMBO_WINDOW, COMBO_MAX_BONUS } from '../game/formulas'

function tierOf(combo) {
  if (combo >= 100) return 4
  if (combo >= 50) return 3
  if (combo >= 25) return 2
  if (combo >= 10) return 1
  return 0
}

const LABELS = ['', 'NICE!', 'GREAT!', 'BRUTAL!', 'GODLIKE!']

export default function ComboMeter({ combo, timer }) {
  if (combo < 2) return null
  const tier = tierOf(combo)
  const bonus = Math.min(combo, COMBO_MAX_BONUS)
  return (
    <div className={`combo tier-${tier}`} aria-live="polite">
      <div className="combo-label">COMBO</div>
      <div className="combo-count" key={combo}>
        ×{combo}
      </div>
      <div className="combo-bonus">+{bonus}% DMG</div>
      {tier > 0 && <div className="combo-tier">{LABELS[tier]}</div>}
      <div className="combo-bar">
        <i style={{ width: `${Math.max(0, Math.min(1, timer / COMBO_WINDOW)) * 100}%` }} />
      </div>
    </div>
  )
}
