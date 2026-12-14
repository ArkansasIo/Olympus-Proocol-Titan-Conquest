# Olympus Protocol: Titan Conquest — Full Game Source
Build 6 · v0.6.0-prealpha.6 "Twelvefold Reliquary" (website/GitHub/ZIP/Aura variant)
Ninefold Forge · Worldroot Engine · Creator & Executive Producer: Stephen

## Run
- Game only: open `client/index.html` (or `client/dist-index.html` single-file)
- Full stack: `npm start` then http://127.0.0.1:8787  (plain Node, no dependencies to install)
- Cron: `npm run cron`  ·  run all jobs once: `npm run cron:once`
- Tests: `npm test`

## Layout
- `client/` index.html, src/game.js (full game code), src/styles.css, dist-index.html, assets/
- `server/server.js` backend: static client + /api/health /api/config /api/cron /api/save/:slot
- `database/` schema.sql + db.json runtime database
- `config/` game.config.json, server.config.json, cron.config.json (15 jobs)
- `cron/cron.js` scheduler with real job effects + log
- `docs/DESIGN.md`, `aura/` Aura setup, `screenshots/`, `tests/`, `tools/`
- `MANIFEST.json` every file with bytes + SHA-256

## Rules locked in config
New Game Level 1, max 720, 9 races, 18 classes, 54 specs, 12 equipment + 2 relic + 1 artifact slots.
Online mode is a local simulation until a real multiplayer server exists.

## Honest limits
Art/audio are generated/inlined in game code (assets/ ready for separate files).
The Muse server version's internal source is not exportable and its Build 6 numbers differ; canonical choice still open.
