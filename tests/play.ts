import { choose, goBack, newGame, visibleChoices } from "../src/core/engine";
import { mulberry32 } from "../src/core/random";
import type { Home, State } from "../src/core/types";
import { story } from "../src/story";

export const HOMES: Home[] = ["atl", "buf", "tvc"];
export type Run = { end: State; trail: { scene: string; choice: string; state: State }[] };

/** Play one whole game with random choices. `careful` avoids reckless ones. */
export function play(home: Home, seed: number, careful = true): Run {
  const random = mulberry32(seed * 7919 + home.charCodeAt(0));
  let s = newGame(home, seed, story);
  const trail: Run["trail"] = [];
  while (!story.endings[s.scene]) {
    const open = visibleChoices(s, story).filter((c) => c.affordable && !(careful && c.choice.warn));
    if (!open.length) throw new Error(`stuck in ${s.scene}`);
    const { choice } = open[Math.floor(random() * open.length)];
    trail.push({ scene: s.scene, choice: choice.id, state: s });
    s = choose(s, choice.id, story);
    if (trail.length > 60) throw new Error("the story never ends");
  }
  return { end: s, trail };
}
export { goBack };
