# 02 — Design

## Stack
Vite, TypeScript and Vitest, no framework, no runtime dependencies. Same palette as cghyzel.github.io.

## Files
| Path | Purpose |
|---|---|
| `src/core/types.ts` | State, scene, choice and effect types |
| `src/core/engine.ts` | Pure rules: new game, choose, go back, endings, reading time |
| `src/story/` | Scenes per act, endings, `facts.ts` (sourced facts), `network.ts` (airlines, hubs, routes) |
| `src/art/` | Pictures in the manner of 1940s travel posters, drawn in code as SVG on a 320×180 view. `poster.ts` holds the inks, figures and light; `scenes/` the pictures |
| `src/ui/`, `src/main.ts`, `src/storage.ts` | Screen, sharing, saves |

## Rules
- Tracked behind the scenes, with only money shown (R-28): money (starts at $800), spirits (60 of 100; energy and mood in one), job security (45 of 100),
  family (50 of 100; close from 65, distant below 35).
- `slot` is how many flights you have slipped: 0 is the first seat out on Dec 24, 1 is the next, 2 is the last
  flight, 3 or more means no flight until Christmas Day. Below 0 is an early seat held in reserve, which cancels out a
  later slip.
- Arrival home = the slot's arrival hour + a home offset + hours lost on the last stretch. The pageant starts at 18:00.
- Money never goes below zero, because unaffordable choices are disabled (R-08).
- A choice marked `warn` leads to a warning scene and stores a snapshot. A dead end keeps it, so going back restores the
  state from before the first reckless choice (R-10, R-12).

## Endings, first match wins
| Ending | When |
|---|---|
| **At the pageant: the good endings** | |
| You quit first | On time, kept your job, then resigned |
| Laid off, and home | On time, laid off |
| Chip gets laid off | On time, employed, taught Chip well and let it write your case |
| Front row | On time, employed |
| **Missed it** | |
| Christmas at the gate | No flight until Dec 25 |
| Laid off, and late | Late, laid off |
| Promoted | Late, employed, job security 85 or more: the promotion you missed it for |
| Folded wings | Late, otherwise |

An on-time ending becomes “The last hymn” if you put work first all the way: you arrive after June's line (R-36).
Every ending closes with lines for a close, strained or distant family (R-14), and remembers a promise made to June.

## The Incarnation motif (R-27)
The idea underneath: God came in person, in a body, to people who were tired and had no room. Presence can't be
delegated. Chip is the foil: helpful, everywhere at once, and never actually there.

| Act | Image | Where every player meets it |
|---|---|---|
| 1 | The empty manger | June: “He came Himself. He didn't just call. Are you coming yourself?” |
| 2 | Body and stand-in | Chip can be in any number of meetings at once; June: “How does it hug people?” “Great question!” |
| 3 | No room at the inn | Storm, full hotels, a couple with a newborn at the gate; Sam: “Don't find anything. Just stay on.” |
| 4 | The night watch | Strangers sharing coats, food and floor in the dark; Chip offers to send an e-card |
| 5 | God with us | June lays the baby in the manger; “Immanuel” is said aloud; you, cold and rumpled, are there |

The pageant belongs to the whole Sunday school: June is one angel in a row of them, and Mary lays the baby in the manger.
June's own wooden baby, from the empty stable in act 1, waits in her pocket for you. If you miss the pageant, He is in her
slipper until you get home, or, when things are distant, she has put Him in the manger without you.

## Flow
`intro → fares → Sam calls → two calls at once → oversold or rerouted → cabin → Chicago or Detroit → no room → lit plane →
deadline → verdict → night watch → 1 am → home airport → last stretch → ending`

A nonstop to Atlanta is always cancelled and rerouted through Detroit, so every player sees a connection city.
