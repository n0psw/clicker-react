import { useEffect, useRef, useState } from 'react'
import { getBoss } from '../data/bosses'
import { useGameEvents } from '../hooks/useGame'

const SHOW_MS = 2100

// Cinematic banner shown when a new boss walks in.
export default function BossIntro({ initialStage }) {
  const [shown, setShown] = useState({ stage: initialStage, key: 0 })
  const [visible, setVisible] = useState(true)
  const timer = useRef(0)

  const show = (stage) => {
    clearTimeout(timer.current)
    setShown((s) => ({ stage, key: s.key + 1 }))
    setVisible(true)
    timer.current = setTimeout(() => setVisible(false), SHOW_MS)
  }

  useEffect(() => {
    timer.current = setTimeout(() => setVisible(false), SHOW_MS)
    return () => clearTimeout(timer.current)
  }, [])

  useGameEvents((e) => {
    if (e.type === 'intro') show(e.stage)
  })

  if (!visible) return null
  const boss = getBoss(shown.stage)
  const isFinal = boss.isFinal
  return (
    <div className={`intro ${isFinal ? 'final' : ''}`} key={shown.key} aria-hidden="true">
      <div className="intro-bars" />
      <div className="intro-text">
        <span className="intro-kicker">
          {boss.endless ? `ENDLESS · BOSS ${boss.level}` : isFinal ? 'FINAL BOSS' : `BOSS ${boss.level} / 10`}
        </span>
        <span className="intro-name">{boss.displayName}</span>
        <span className="intro-title">{boss.title}</span>
      </div>
    </div>
  )
}
