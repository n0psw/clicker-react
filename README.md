# BOSS SLAYER: Clicker RPG

Dark-fantasy boss-fighting clicker built with React + Vite (JavaScript, hooks, no backend).

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Controls
- Click / tap the arena, or press **SPACE**, to attack.
- **1 / 2 / 3** cast Fire Strike, Lightning Bolt, Meteor.

## Features
- 10 unique hand-drawn SVG bosses + endless mode (new epithets, shifted colours, exponentially stronger).
- Shop: Damage, Shadow Familiar (auto-attack) + Haste, Crit chance / damage, Coin multiplier, buy ×1 / ×10 / MAX.
- 3 upgradable spells with cooldowns, 29 achievements with rewards, combo system, player levels.
- Floating damage numbers, crit screen shake, canvas particles, boss intro + victory screens.
- Offline earnings (50% efficiency, up to 8h), autosave in localStorage, sound (Web Audio) with mute/volume, reset with confirmation.

## Structure
```
src/data/        bosses, upgrades, abilities, achievements (pure data + scaling formulas)
src/game/        engine.js (pure state transitions), formulas.js, storage.js, format.js
src/hooks/       useGame.js (loop, autosave, event bus)
src/components/  UI (BossArena, Shop, panels, modals) + components/art/ (boss SVGs)
src/styles/      CSS
```
