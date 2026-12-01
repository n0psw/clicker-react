import { memo } from 'react'
import { fmt } from '../game/format'
import { CoinIcon } from './Icons'

function UpgradeCard({ def, level, current, next, cost, count, affordable, maxed, lockedReason, onBuy }) {
  const locked = Boolean(lockedReason)
  return (
    <article
      className={`card upgrade ${affordable ? 'can-buy' : ''} ${locked ? 'is-locked' : ''} ${maxed ? 'is-maxed' : ''}`}
      style={{ '--c': def.color }}
    >
      <div className="card-icon">{def.icon}</div>
      <div className="card-body">
        <div className="card-head">
          <h3>{def.name}</h3>
          <span className="lvl-pill">Lv {level}</span>
        </div>
        <p className="card-desc">{locked ? `🔒 Requires ${lockedReason}` : def.desc}</p>
        <div className="stat-line">
          <span className="stat-label">{def.statLabel}</span>
          <span className="stat-cur">{current}</span>
          {!maxed && !locked && (
            <>
              <span className="stat-arrow">→</span>
              <span className="stat-next">{next}</span>
            </>
          )}
        </div>
        {def.tip && !locked && <p className="card-tip">★ {def.tip}</p>}
      </div>
      <button className="buy-btn" disabled={!affordable || maxed || locked} onClick={onBuy}>
        {maxed ? (
          <span className="buy-max">MAX</span>
        ) : (
          <>
            <span className="buy-label">Buy{count > 1 ? ` ×${count}` : ''}</span>
            <span className="buy-cost">
              <CoinIcon size={15} />
              {fmt(cost)}
            </span>
          </>
        )}
      </button>
    </article>
  )
}

export default memo(UpgradeCard)
