import { ACHIEVEMENTS } from '../data/achievements'
import Shop from './Shop'
import AbilitiesPanel from './AbilitiesPanel'
import StatsPanel from './StatsPanel'
import AchievementsPanel from './AchievementsPanel'

const TABS = [
  { id: 'shop', label: 'Shop', icon: '🛒' },
  { id: 'skills', label: 'Spells', icon: '🔮' },
  { id: 'stats', label: 'Stats', icon: '📊' },
  { id: 'trophies', label: 'Trophies', icon: '🏆' },
]

export default function SidePanel({ tab, onTab, state, actions, hints }) {
  const done = ACHIEVEMENTS.filter((a) => state.achievements[a.id]).length
  return (
    <aside className="side">
      <nav className="tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={`tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => onTab(t.id)}
          >
            <span className="tab-icon">{t.icon}</span>
            <span className="tab-label">{t.label}</span>
            {hints[t.id] && <i className="tab-dot" />}
            {t.id === 'trophies' && <em className="tab-count">{done}</em>}
          </button>
        ))}
      </nav>
      <div className="side-scroll">
        {tab === 'shop' && <Shop state={state} actions={actions} />}
        {tab === 'skills' && <AbilitiesPanel state={state} actions={actions} />}
        {tab === 'stats' && <StatsPanel state={state} />}
        {tab === 'trophies' && <AchievementsPanel state={state} />}
      </div>
    </aside>
  )
}
