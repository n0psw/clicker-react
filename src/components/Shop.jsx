import { useState } from 'react'
import { UPGRADES, bulkPurchase, bulkPreview } from '../data/upgrades'
import { statWith } from '../game/formulas'
import { formatStat } from '../game/format'
import UpgradeCard from './UpgradeCard'

const QTYS = [1, 10, 'max']
const GROUPS = [
  { id: 'offense', title: 'Offense' },
  { id: 'fortune', title: 'Fortune' },
]

export default function Shop({ state, actions }) {
  const [qty, setQty] = useState(1)

  return (
    <div className="panel-content shop">
      <div className="qty-toggle" role="group" aria-label="Purchase amount">
        <span>Buy</span>
        {QTYS.map((q) => (
          <button key={q} className={qty === q ? 'active' : ''} onClick={() => setQty(q)}>
            {q === 'max' ? 'MAX' : `×${q}`}
          </button>
        ))}
      </div>

      {GROUPS.map((g) => (
        <section key={g.id}>
          <h4 className="group-title">{g.title}</h4>
          <div className="cards">
            {UPGRADES.filter((u) => u.group === g.id).map((def) => {
              const level = state.upgrades[def.id]
              const maxed = level >= def.max
              const req = def.requires
              const lockedReason = req && state.upgrades[req.id] < req.level ? `${req.label} Lv ${req.level}` : null

              const buy = bulkPurchase(def, level, state.coins, qty)
              const preview = bulkPreview(def, level, qty)
              const count = buy.count > 0 ? buy.count : preview.count
              const cost = buy.count > 0 ? buy.total : preview.total
              const affordable = buy.count > 0 && !lockedReason

              const now = statWith(state, def.id, 0)[def.stat]
              const after = statWith(state, def.id, Math.max(1, count))[def.stat]

              return (
                <UpgradeCard
                  key={def.id}
                  def={def}
                  level={level}
                  current={formatStat(def.stat, now)}
                  next={formatStat(def.stat, after)}
                  cost={cost}
                  count={count}
                  affordable={affordable}
                  maxed={maxed}
                  lockedReason={lockedReason}
                  onBuy={() => actions.buyUpgrade(def.id, qty)}
                />
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
