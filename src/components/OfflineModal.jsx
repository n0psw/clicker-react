import Modal from './Modal'
import { CoinIcon } from './Icons'
import { fmt, fmtTime, fmtInt } from '../game/format'
import { OFFLINE_CAP_MS, OFFLINE_EFFICIENCY } from '../game/engine'

export default function OfflineModal({ report, onClose }) {
  const capped = report.ms > OFFLINE_CAP_MS
  return (
    <Modal title="Welcome back, Slayer!" onClose={onClose}>
      <div className="offline">
        <p className="offline-lead">
          You were away for <b>{fmtTime(report.ms)}</b>. Your Shadow Familiar kept fighting at {Math.round(OFFLINE_EFFICIENCY * 100)}%
          strength{capped ? ` (capped at ${fmtTime(OFFLINE_CAP_MS)})` : ''}.
        </p>
        <div className="offline-grid">
          <div>
            <span className="offline-ic">☠️</span>
            <b>{fmtInt(report.kills)}</b>
            <small>bosses slain</small>
          </div>
          <div>
            <CoinIcon size={30} />
            <b>+{fmt(report.coins)}</b>
            <small>coins</small>
          </div>
          <div>
            <span className="offline-ic">✦</span>
            <b>+{fmt(report.xp)}</b>
            <small>XP{report.levels > 0 ? ` · +${report.levels} lvl` : ''}</small>
          </div>
        </div>
        <button className="btn btn-gold wide" onClick={onClose} autoFocus>
          Collect rewards
        </button>
      </div>
    </Modal>
  )
}
