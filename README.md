# OLYMPUS PROTOCOL — Titan Conquest

**Ninefold Forge presents · Powered by Worldroot Engine**

A Destiny-inspired myth sci-fi action RPG set in 2378, when the Olympian gods return and challenge Earth. Earth's heroes face Titans across the galaxy — and ultimately the gods themselves.

- **Creator & Executive Producer:** Stephen
- **Studio:** Ninefold Forge
- **Engine:** Worldroot Engine
- **Current build:** v0.6.0-prealpha.6 · Build 6 "Twelvefold Reliquary"
- **Play in the browser:** https://olympus-proocol-titan-conquest-gp3b--preview.freemilk.app · https://arkansio.github.io/Olympus-Proocol-Titan-Conquest/ · Muse build: https://muse.ai/s/olympus-protocol-titan-conquest-xvxi718xmxjldxdd/YFPiYFXU5rAccrR64IQj06O-V_o5DnMDAwvAFATVnl0

> Pre-alpha. Single-player vs AI. Online, chat, market, and leaderboards are local simulations until a real server exists. All art, music, names, and text in this project are original.

## What's in the game

- **9 races × 18 classes** — 54 specializations, 162 combinations, stepped Race → Class → Name → Review character creation with live preview and original portraits
- **Levels 1–720** with Item Level, Power, and Combat Power
- **Talent trees** — 2,061 nodes: class + specialization trees, racial trees, PvP pick-3 talents, presets, loadouts, build codes
- **Campaign** — 6 chapters / 18 missions from Earth to Olympus, NPCs, lore codex, exotic quests
- **Universe** — 6 galaxies, 48 systems, 250 planets/bodies, 417 moons, starships, starbases, moon bases, space stations, cosmic locations; living world with populations, cities, and planet/moon size data
- **90 dungeons and raids**, Patrols, Explore story quests, Trials, Court of Twelve raid, Arena, Titan world bosses
- **288-entry Armoury** — named weapons and armor with titles, Rank I–IX, sub-stats, sets, Memories
- **Mastery, Tempering, Masterworks I–XII**, 18 professions, gathering
- **Rifts, Gates, Abyss Tokens, Abyss Depths**
- **Boons, Boon Stones, Skill Cores** (540 variants), **Toons** (18 alt slots, shared account progress)
- **320 Achievements**, Nemesis system, Auto Battle, Fast Travel waypoint network
- **Procedural WebAudio** — 18 tracks, SFX, mixer, jukebox

## Repository contents

- `docs/DESIGN.md` — the original game design document
- `index.html` — the playable Build 6 game as one self-contained page (also what GitHub Pages serves)
- `client/dist-index.html` — the same single-file build, next to the client source layout
- `client/index.html` — the client entry the server opens; it loads the single-file build at the repo root
- `client/src/game.js`, `client/src/styles.css` — the game code and styles in source form (the bundle has no mount call of its own: the playable entry is `index.html`)
- `prototype/index.html` — the first self-contained offline prototype (open it in any browser)
- `game/index.html` — the full playable game (Build 6, Web). Open it in any browser; saves are stored in your browser (localStorage).

## Credits

Developed and published by **Ninefold Forge**. Creator & Executive Producer: **Stephen**. Powered by **Worldroot Engine**. Full studio credits are in the game's Credits screen.
