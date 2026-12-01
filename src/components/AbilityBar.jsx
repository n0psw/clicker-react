import { ABILITIES } from '../data/abilities'

// Quick-cast buttons shown directly under the boss.
export default function AbilityBar({ state, onCast, onLocked }) {
  return (
    <div className="ability-bar">
      {ABILITIES.map((a) => {
        const st = state.abilities[a.id]
        const cd = state.cooldowns[a.id]
        const max = state.cooldownMax[a.id] || 1
        const ready = st.unlocked && cd <= 0 && state.phase === 'fight'
        const pct = st.unlocked ? Math.min(100, (cd / max) * 100) : 100
        return (
          <button
            key={a.id}
            className={`skill ${ready ? 'ready' : ''} ${st.unlocked ? '' : 'locked'}`}
            style={{ '--c': a.color, '--p': pct }}
            onClick={() => (st.unlocked ? onCast(a.id) : onLocked())}
            aria-label={st.unlocked ? `${a.name} (key ${a.hotkey})` : `${a.name} — locked`}
            title={a.name}
          >
            <span className="skill-icon">{st.unlocked ? a.icon : '🔒'}</span>
            <span className="skill-cd" />
            {st.unlocked && cd > 0 && <span className="skill-time">{(cd / 1000).toFixed(cd > 9900 ? 0 : 1)}</span>}
            <span className="skill-key">{a.hotkey}</span>
            <span className="skill-name">{a.name}</span>
          </button>
        )
      })}
    </div>
  )
}
