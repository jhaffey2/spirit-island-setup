# Spirit Island Setup

A localhost web app to help facilitate variable setups in the Spirit Island board game.

Generate randomized game setups based on the expansions you own, your target difficulty, and designed weighting rules for boards, scenarios, adversaries, and spirit options.

## Features (v1)

- Expansion selection (Base Game always included)
- Target difficulty slider (1 to maximum possible difficulty)
- 2-player setup generation
- Difficulty breakdown showing each component's contribution
- "How it works" page explaining the randomizer

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)

## Usage

1. Start the dev server with `npm run dev` and open the URL shown in your terminal (typically `http://localhost:5173`).
2. Select any optional expansions you own (Branch and Claw, Jagged Earth).
3. Set your target difficulty using the slider.
4. Click **Generate Setup** to get a randomized board layout, scenario, adversary, and spirit options for each player.
5. Visit the **How it works** page in the app for details on weighting rules and the generation process.

## Commands

```bash
npm install      # install dependencies
npm run dev      # start local dev server
npm run build    # production build
npm run preview  # preview production build
npm test         # run Vitest unit tests
```

## Scope

This version supports **2 players only**. Other player counts are shown in the UI as "Not supported" because board configurations are only defined for 2 players.

## Tech stack

- React + Vite + TypeScript
- Local JSON game data (no backend)

## License

See [LICENSE](LICENSE).
