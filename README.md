# NodeQuest

NodeQuest is a gamified circuit-learning prototype where students learn nodal analysis and LTspice-style circuit reasoning through progressive puzzle levels.

The first version focuses on turning basic circuit theory into a small game loop:

1. Read the circuit challenge.
2. Identify the node or equation.
3. Submit an answer.
4. Earn XP, badges, and cosmetic unlocks.
5. Move to harder circuit levels.

## Why This Exists

Circuit theory can feel abstract when students only see formulas. NodeQuest makes the concepts more active by giving learners immediate feedback, visible progress, and game-like rewards.

## Current Prototype

- Static web app, no build system required.
- Five playable circuit-learning levels.
- XP, streaks, badges, and avatar equipment.
- Hint system and LTspice-style netlist snippets.
- Responsive layout for desktop and mobile.

## Run Locally

Open `index.html` directly in a browser.

Or, if Node.js is installed:

```bash
npm start
```

## GitHub Pages

Because this is a static app, it can be hosted directly with GitHub Pages:

1. Push this folder to a GitHub repository.
2. Go to repository Settings.
3. Open Pages.
4. Set the source to the main branch root.
5. Visit the generated Pages URL.

## Roadmap

- Add drag-and-drop circuit building.
- Add more nodal, mesh, op-amp, diode, and filter levels.
- Add real SPICE simulation through ngspice/WebAssembly.
- Add teacher dashboards and class leaderboards.
- Add LTspice netlist import/export.

## Project Pitch

NodeQuest is Duolingo for circuit analysis: a game-like platform where electronics students progress from basic Ohm's law to advanced simulation by solving circuit puzzles, earning XP, and unlocking lab-themed rewards.
