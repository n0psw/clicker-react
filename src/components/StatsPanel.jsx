import { BOSSES } from '../data/bosses'
import { fmt, fmtInt, fmtTime, fmtSeconds } from '../game/format'
import BossArt from './BossArt'

const MEDALS = ['🥇', '🥈', '🥉']

export default function StatsPanel({ state }) {
  const s = state.stats
  const total = s.damageBy.click + s.damageBy.auto + s.damageBy.ability || 1

  // leaderboard-style personal records, best first
  const records = [
    { label: 'Total damage dealt', value: fmt(s.totalDamage), icon: '💥' },
    { label: 'Highest boss defeated', value: s.highestStage ? `Lv ${s.highestStage}` : '—', icon: '👑' },
    { label: 'Biggest single hit', value: fmt(s.biggestHit), icon: '🔨' },
    { label: 'Best combo', value: `×${s.maxCombo}`, icon: '🔗' },
    { label: 'Bosses defeated', value: fmtInt(s.bossesDefeated), icon: '☠️' },
    { label: 'Total clicks', value: fmtInt(s.totalClicks), icon: '👆' },
    { label: 'Fastest kill', value: s.fastestKill === null ? '—' : fmtSeconds(s.fastestKill), icon: '⏱️' },
    { label: 'Critical hits', value: fmtInt(s.crits), icon: '✨' },
    { label: 'Coins earned (all time)', value: fmt(s.totalCoins), icon: '🪙' },
    { label: 'Spells cast', value: fmtInt(s.abilitiesUsed), icon: '🔮' },
    { label: 'Upgrades bought', value: fmtInt(s.upgradesBought), icon: '🛒' },
    { label: 'Time played', value: fmtTime(s.playTime), icon: '⌛' },
  ]

  const shares = [
    { id: 'click', label: 'Clicks', color: '#ef4444' },
    { id: 'auto', label: 'Familiar', color: '#8b5cf6' },
    { id: 'ability', label: 'Spells', color: '#fbbf24' },
  ]

  return (
    <div className="panel-content stats">
      <section>
        <h4 className="group-title">Hero Records</h4>
        <ol className="records">
          {records.map((r, i) => (
            <li key={r.label} className={i < 3 ? `top top-${i + 1}` : ''}>
              <span className="rec-rank">{i < 3 ? MEDALS[i] : i + 1}</span>
              <span className="rec-icon">{r.icon}</span>
              <span className="rec-label">{r.label}</span>
              <b className="rec-value">{r.value}</b>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h4 className="group-title">Damage Sources</h4>
        <div className="share-bar">
          {shares.map((sh) => (
            <i key={sh.id} style={{ width: `${(s.damageBy[sh.id] / total) * 100}%`, background: sh.color }} />
          ))}
        </div>
        <div className="share-legend">
          {shares.map((sh) => (
            <span key={sh.id}>
              <i style={{ background: sh.color }} />
              {sh.label} <b>{fmt(s.damageBy[sh.id])}</b>
            </span>
          ))}
        </div>
      </section>

      <section>
        <h4 className="group-title">Bestiary</h4>
        <ul className="bestiary">
          {BOSSES.map((b, i) => {
            const rec = state.bossKills[i]
            const met = state.stage >= i
            return (
              <li key={b.id} className={met ? '' : 'unknown'}>
                <div className="bestiary-art">
                  <BossArt id={b.id} />
                </div>
                <div className="bestiary-info">
                  <b>{met ? b.name : '???'}</b>
                  <small>
                    {rec ? `${fmtInt(rec.kills)} slain${rec.best !== null ? ` · best ${fmtSeconds(rec.best)}` : ''}` : met ? 'not yet defeated' : 'undiscovered'}
                  </small>
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
