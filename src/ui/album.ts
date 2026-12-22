import { newGame } from "../core/engine";
import type { Home, State } from "../core/types";
import { story } from "../story";

/** How each ending last went, by ending: the player's own trip, so it reads the way they met it (R-57). */
export type Album = Record<string, State>;

/** What must have happened for an ending to make sense, for endings found before the game kept the trips. */
const PREMISE: Record<string, string[]> = { quit: ["quit"], laid_landed: ["laidoff"], laid_late: ["laidoff"] };

/** Keep this trip as the latest way the player reached its ending. */
export const keep = (album: Album, s: State): Album => ({ ...album, [s.scene]: { ...s, snapshot: null } });

/** The trip to show for a found ending. */
export function recall(album: Album, id: string, home: Home): State {
  if (album[id]) return album[id];
  const s = newGame(home, 0, story);
  return { ...s, scene: id, facts: [], flags: [...s.flags, ...(PREMISE[id] ?? [])] };
}
