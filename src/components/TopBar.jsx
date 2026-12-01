import { useEffect, useState } from 'react'
import { fmt } from '../game/format'
import { xpForLevel } from '../data/bosses'
import { CoinIcon, SwordLogo, GearIcon, SoundIcon } from './Icons'

export default function TopBar({ state, onSettings, onToggleSound }) {
  const need = xpForLevel(state.level)
  const xpPct = Math.min(100, (state.xp / need) * 100)
  const [bump, setBump] = useState(0)
  useEffect(() => setBump((b) => b + 1), [state.coins])

  return (
    <header className="topbar">
      <div className="logo">
        <SwordLogo />
        <div className="logo-text">
          <span className="logo-main">BOSS SLAYER</span>
          <span className="logo-sub">Clicker RPG</span>
        </div>
      </div>

      <div className="level-box" title={`${fmt(state.xp)} / ${fmt(need)} XP`}>
        <div className="lvl-badge">
          <small>LV</small>
          <b>{state.level}</b>
        </div>
        <div className="xp-wrap">
          <div className="xp-bar">
            <i style={{ width: `${xpPct}%` }} />
          </div>
          <span className="xp-text">
            {fmt(state.xp)} / {fmt(need)} XP
          </span>
        </div>
      </div>

      <div className="topbar-right">
        <div className="coins" aria-label={`${state.coins} coins`}>
          <CoinIcon size={26} />
          <span key={bump} className="coins-val">
            {fmt(state.coins)}
          </span>
        </div>
        <button className="icon-btn" onClick={onToggleSound} aria-label={state.settings.muted ? 'Unmute' : 'Mute'} title="Sound">
          <SoundIcon muted={state.settings.muted} />
        </button>
        <button className="icon-btn" onClick={onSettings} aria-label="Settings" title="Settings">
          <GearIcon />
        </button>
      </div>
    </header>
  )
}
