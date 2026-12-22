# Your task: storyboard one scene

Work in this repository. Read `storyboard/BIBLE.md` and what it points to, plus `src/art/cartoon.ts`. Create exactly two files
and touch nothing else (other agents are working beside you; no git commands, no installs, no spawning agents):

1. `src/art/scenes/<id>.ts`: SVG cartoon art. `import { C, type Art, ... } from "../cartoon"; export const art: Record<string, Art> = { ... };`
   One entry per art name you were given; each returns markup for a 320×180 scene. Use the helpers in
   `src/art/cartoon.ts` (`person`, `june`, `sam`, `you`, `chip`, `phone`, `path`, `rect`, `oval`, `glow`, `gradient`,
   `snowfall`, `text`...) so every scene has the same outlines, palette and character designs. The old pixel kit is gone.

2. `storyboard/panels/<id>.json`, in this shape:

```json
{
  "id": "", "act": 1, "title": "", "time": "",
  "beat": "What happens, 50 words at most, present tense, 'you'.",
  "lines": [{ "who": "June", "line": "The 2 or 3 lines that carry the scene" }],
  "family": "One sentence: how Sam or June is present here",
  "motif": "One sentence: the act's Incarnation image as it appears in this scene (or an empty string)",
  "callbacks": "One sentence: what this sets up or pays off elsewhere",
  "decisions": [{
    "prompt": "The decision in a few words",
    "options": [{ "label": "Button text, 14 words at most", "leads": "What it leads to, 22 words at most",
                  "fx": { "family": 10, "spirits": -5, "job": 0, "money": -14, "time": 1 }, "kind": "normal" }]
  }],
  "question": "The one thing about this scene the author most needs to decide, as a short, concrete question"
}
```
`kind` is `normal`, `earned` or `reckless`. In `fx` list only meters that change; `time` counts flights slipped (negative
is a gain). 3 or 4 options per decision. Raising `job` must cost family or spirits, unless Chip does the work.
If the scene is already written in act1/act2, stay faithful to its choices and effects.

Then run `node storyboard/render.mjs <id>` and **Read each PNG it writes** in `storyboard/preview/`. Judge it hard: is the
place recognisable, is there one clear focal point, is anything floating, cropped or muddled? Improve it at least twice.
Also run `npx tsc --noEmit` and fix errors in your own file. If your scene is an airport, look at the photo named in
`specs/art-references.md` in words first (it is described there) and keep the real architecture.

Finish with three lines at most: what you made, and anything that doesn't fit the bible.
