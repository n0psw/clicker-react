import { ABILITIES, abilityUpgradeCost, ABILITY_MAX_LEVEL } from '../data/abilities'
import { abilityDamage, abilityCd } from '../game/formulas'
import { fmt, fmtDec } from '../game/format'
import { CoinIcon } from './Icons'

export default function AbilitiesPanel({ state, actions }) {
  return (
    <div className="panel-content">
      <p className="panel-hint">Powerful spells with long cooldowns. Cast them from the buttons under the boss or with keys 1 · 2 · 3.</p>
      <div className="cards">
        {ABILITIES.map((def) => {
          const a = state.abilities[def.id]
          const dmg = abilityDamage(state, def)
          const cd = abilityCd(state, def)
          const maxed = a.level >= ABILITY_MAX_LEVEL
          const upCost = abilityUpgradeCost(def, a.level)
          let nextDmg = 0
          let nextCd = 0
          if (a.unlocked && !maxed) {
            const next = { ...state, abilities: { ...state.abilities, [def.id]: { ...a, level: a.level + 1 } } }
            nextDmg = abilityDamage(next, def)
            nextCd = abilityCd(next, def)
          }
          const canUnlock = state.coins >= def.unlockCost
          const canUpgrade = state.coins >= upCost
          return (
            <article key={def.id} className={`card ability ${a.unlocked ? '' : 'is-locked'} ${(a.unlocked ? canUpgrade && !maxed : canUnlock) ? 'can-buy' : ''}`} style={{ '--c': def.color }}>
              <div className="card-icon big">{def.icon}</div>
              <div className="card-body">
                <div className="card-head">
                  <h3>{def.name}</h3>
                  <span className="lvl-pill">{a.unlocked ? `Lv ${a.level}` : 'Locked'}</span>
                </div>
                <p className="card-desc">{def.desc}</p>
                <div className="stat-line">
                  <span className="stat-label">damage{def.hits > 1 ? ` ×${def.hits}` : ''}</span>
                  <span className="stat-cur">{fmt(Math.round(dmg))}</span>
                  {a.unlocked && !maxed && (
                    <>
                      <span className="stat-arrow">→</span>
                      <span className="stat-next">{fmt(Math.round(nextDmg))}</span>
                    </>
                  )}
                </div>
                <div className="stat-line">
                  <span className="stat-label">cooldown</span>
                  <span className="stat-cur">{fmtDec(cd / 1000, 1)}s</span>
                  {a.unlocked && !maxed && (
                    <>
                      <span className="stat-arrow">→</span>
                      <span className="stat-next">{fmtDec(nextCd / 1000, 1)}s</span>
                    </>
                  )}
                </div>
              </div>
              {!a.unlocked ? (
                <button className="buy-btn unlock" disabled={!canUnlock} onClick={() => actions.unlockAbility(def.id)}>
                  <span className="buy-label">Unlock</span>
                  <span className="buy-cost">
                    <CoinIcon size={15} />
                    {fmt(def.unlockCost)}
                  </span>
                </button>
              ) : maxed ? (
                <button className="buy-btn" disabled>
                  <span className="buy-max">MAX</span>
                </button>
              ) : (
                <button className="buy-btn" disabled={!canUpgrade} onClick={() => actions.upgradeAbility(def.id)}>
                  <span className="buy-label">Upgrade</span>
                  <span className="buy-cost">
                    <CoinIcon size={15} />
                    {fmt(upCost)}
                  </span>
                </button>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
