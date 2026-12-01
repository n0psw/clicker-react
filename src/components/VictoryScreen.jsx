import { CoinIcon } from './Icons'
import { fmt, fmtSeconds } from '../game/format'
import { VICTORY_MS } from '../game/engine'

export default function VictoryScreen({ victory, onNext }) {
  return (
    <div className="victory" onPointerDown={(e) => e.stopPropagation()}>
      <div className="victory-card">
        <div className="victory-ribbon">VICTORY</div>
        <div className="victory-name">{victory.name} defeated</div>
        {victory.campaignComplete && (
          <div className="victory-banner">🏆 Campaign complete! The Endless Realm opens…</div>
        )}
        <div className="victory-rewards">
          <div className="reward coin">
            <CoinIcon size={22} />
            <b>+{fmt(victory.coins)}</b>
            <span>coins</span>
          </div>
          <div className="reward xp">
            <span className="xp-orb">✦</span>
            <b>+{fmt(victory.xp)}</b>
            <span>XP</span>
          </div>
          <div className="reward time">
            <span className="xp-orb">⏱</span>
            <b>{fmtSeconds(victory.time)}</b>
            <span>{victory.newBest ? 'new best!' : 'kill time'}</span>
          </div>
        </div>
        {victory.levels > 0 && <div className="victory-level">⭐ LEVEL UP! +{victory.levels}</div>}
        <button className="btn btn-gold victory-btn" onClick={onNext}>
          Next Boss ▶
        </button>
        <div className="victory-timer">
          <i style={{ animationDuration: `${VICTORY_MS}ms` }} />
        </div>
      </div>
    </div>
  )
}
