# Contingency

A rogue-lite study game for BCBA concepts. Every concept is a boss that behaves like the idea it stands for. Beat it, answer its question, and it becomes your weapon. Answer a concept right on 3 runs in a row and it starts unlocked.

## Files

| File | What's in it |
|---|---|
| `index.html` | Page layout: HUD, codex, question cards, menus |
| `css/style.css` | All styling |
| `js/concepts.js` | The concept bank: names, TCO items, boss descriptions, weapons, questions, "why" lines |
| `js/schedules.js` | Starting schedules (CRF, FR, VR, FI, VI) and their cumulative records |
| `js/core.js` | Shared helpers, saved mastery progress, codex, screen switching |
| `js/survive.js` | Survive mode: enemies, bosses, weapons, level-ups, drawing |
| `js/battle.js` | Battle mode: army, shop, concept cards, synergies, auto combat |
| `js/main.js` | Starts the game and runs the loop |

## Adding a chapter

1. Add entries to `C` in `js/concepts.js`, with `sec` set to a new section key.
2. Add the section to `SECS` so it appears as a focus option.
3. Add a `WHY` line for each new concept.
4. Give each new boss a behaviour in `bossAI()` and a weapon in `recalc()` in `js/survive.js`.

## Publishing on GitHub Pages

Settings > Pages > Deploy from a branch > `main`, folder `/ (root)`.
The game is then at `https://<your-username>.github.io/Contingency/`.

Mastery is saved in the browser. Any other game hosted under the same `github.io` address can read the same progress (key `contingency-prog`), so a separate Battle game would share it.

## Battle mode

Six rounds against generated armies of problem behaviors. Mastered concepts start in your hand; recruit others in the shop by answering their question (the card's name stays hidden until you do). Slot cards onto units; cards from the same group (Schedules, Consequences, Stimulus control, and so on) unlock bonuses. Each card's battle effect is in `EFF` in `js/battle.js`.
