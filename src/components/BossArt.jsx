import { memo } from 'react'
import SlimeKing from './art/SlimeKing'
import SkeletonWarrior from './art/SkeletonWarrior'
import DarkKnight from './art/DarkKnight'
import FireDemon from './art/FireDemon'
import IceDragon from './art/IceDragon'
import ShadowBeast from './art/ShadowBeast'
import AncientGolem from './art/AncientGolem'
import DemonLord from './art/DemonLord'
import VoidTitan from './art/VoidTitan'
import FinalOverlord from './art/FinalOverlord'

const ART = {
  slime: SlimeKing,
  skeleton: SkeletonWarrior,
  knight: DarkKnight,
  fire: FireDemon,
  ice: IceDragon,
  shadow: ShadowBeast,
  golem: AncientGolem,
  demon: DemonLord,
  void: VoidTitan,
  overlord: FinalOverlord,
}

// Endless-mode bosses reuse the artwork with a shifted hue.
function BossArt({ id, hue = 0, className = '' }) {
  const Art = ART[id] ?? SlimeKing
  return (
    <div className={`boss-art ${className}`} style={hue ? { filter: `hue-rotate(${hue}deg) saturate(1.1)` } : undefined}>
      <Art />
    </div>
  )
}

export default memo(BossArt)
