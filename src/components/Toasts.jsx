import { useCallback, useRef, useState } from 'react'
import { ABILITY_BY_ID } from '../data/abilities'
import { useGameEvents } from '../hooks/useGame'
import { fmt } from '../game/format'

const LIFETIME = 4200

export default function Toasts() {
  const [toasts, setToasts] = useState([])
  const seq = useRef(0)

  const push = useCallback((toast) => {
    const key = ++seq.current
    setToasts((l) => [...l.slice(-3), { ...toast, key }])
    setTimeout(() => setToasts((l) => l.filter((t) => t.key !== key)), LIFETIME)
  }, [])

  useGameEvents((e) => {
    if (e.type === 'achievement') {
      push({
        kind: 'achievement',
        icon: e.achievement.icon,
        title: 'Achievement unlocked!',
        text: e.achievement.name,
        sub: `+${fmt(e.coins)} coins · +${e.achievement.reward.dmgPct}% damage`,
      })
    } else if (e.type === 'levelup') {
      push({ kind: 'level', icon: '⭐', title: 'LEVEL UP!', text: `You reached level ${e.level}`, sub: '+3% damage' })
    } else if (e.type === 'unlock') {
      const a = ABILITY_BY_ID[e.id]
      push({ kind: 'unlock', icon: a.icon, title: 'Spell unlocked!', text: a.name, sub: `Hotkey ${a.hotkey}` })
    }
  })

  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.key} className={`toast ${t.kind}`}>
          <span className="toast-icon">{t.icon}</span>
          <div>
            <b>{t.title}</b>
            <span>{t.text}</span>
            <small>{t.sub}</small>
          </div>
        </div>
      ))}
    </div>
  )
}
