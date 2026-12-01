import { memo, useMemo } from 'react'

// Decorative floating embers behind the whole game (pure CSS animation).
function Embers({ count = 26 }) {
  const embers = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        dur: 9 + Math.random() * 12,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 120,
        hue: Math.random() < 0.6 ? 'ember-gold' : Math.random() < 0.5 ? 'ember-red' : 'ember-purple',
      })),
    [count],
  )
  return (
    <div className="embers" aria-hidden="true">
      {embers.map((e) => (
        <i
          key={e.id}
          className={e.hue}
          style={{
            left: `${e.left}%`,
            width: e.size,
            height: e.size,
            animationDuration: `${e.dur}s`,
            animationDelay: `${e.delay}s`,
            '--drift': `${e.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

export default memo(Embers)
