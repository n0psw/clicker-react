import { ACHIEVEMENTS } from '../data/achievements'
import { killCoins } from '../data/bosses'
import { fmt } from '../game/format'
import { achievementDmgPct } from '../game/formulas'

export default function AchievementsPanel({ state }) {
  const done = ACHIEVEMENTS.filter((a) => state.achievements[a.id]).length
  const bonus = achievementDmgPct(state.achievements)
  const loot = killCoins(state.stage)

  // unlocked first, then by closest to completion
  const list = [...ACHIEVEMENTS].sort((a, b) => {
    const da = state.achievements[a.id] ? 1 : 0
    const db = state.achievements[b.id] ? 1 : 0
    if (da !== db) return da - db
    return Math.min(1, b.stat(state) / b.target) - Math.min(1, a.stat(state) / a.target)
  })

  return (
    <div className="panel-content">
      <div className="ach-summary">
        <div>
          <b>
            {done} / {ACHIEVEMENTS.length}
          </b>
          <small>unlocked</small>
        </div>
        <div className="ach-bar">
          <i style={{ width: `${(done / ACHIEVEMENTS.length) * 100}%` }} />
        </div>
        <div>
          <b>+{bonus}%</b>
          <small>bonus damage</small>
        </div>
      </div>

      <div className="ach-grid">
        {list.map((a) => {
          const unlocked = Boolean(state.achievements[a.id])
          const cur = Math.min(a.target, a.stat(state))
          return (
            <article key={a.id} className={`ach ${unlocked ? 'unlocked' : ''}`}>
              <div className="ach-icon">{a.icon}</div>
              <div className="ach-body">
                <h3>{a.name}</h3>
                <p>{a.desc}</p>
                {!unlocked && (
                  <div className="ach-progress">
                    <i style={{ width: `${(cur / a.target) * 100}%` }} />
                    <span>
                      {fmt(Math.floor(cur))} / {fmt(a.target)}
                    </span>
                  </div>
                )}
                <div className="ach-reward">
                  🎁 {fmt(a.reward.coins * loot)} coins · +{a.reward.dmgPct}% damage
                </div>
              </div>
              {unlocked && <span className="ach-check">✓</span>}
            </article>
          )
        })}
      </div>
    </div>
  )
}
