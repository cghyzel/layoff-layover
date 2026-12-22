import type { State } from "./core/types";
import { story } from "./story";
import { flies } from "./story/network";

const KEY = "layoff-layover";
export type Store = Pick<Storage, "getItem" | "setItem">;
export type Save = { state: State | null; found: string[] };

const NUMBERS = ["seed", "money", "spirits", "job", "family", "slot", "lost", "refund", "fare", "steps", "words", "rewinds"] as const;
const AIRLINE_IDS = ["peachline", "unison", "amerigo", "critter"];
const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((v) => typeof v === "string");
const known = (table: object, id: unknown) => typeof id === "string" && Object.hasOwn(table, id);

function validState(x: unknown, nested = false): x is State {
  if (!x || typeof x !== "object") return false;
  const s = x as State;
  return s.version === 1
    && NUMBERS.every((k) => Number.isFinite(s[k]))
    && ["atl", "buf", "tvc"].includes(s.home) && ["ord", "dtw"].includes(s.hub) && AIRLINE_IDS.includes(s.airline)
    && strings(s.flags) && strings(s.facts) && typeof s.outcome === "string"
    && Array.isArray(s.legs) && s.legs.every((l) => l && AIRLINE_IDS.includes(l.airline) && flies(l.airline, l.from, l.to))
    && (known(story.scenes, s.scene) || (!nested && known(story.endings, s.scene)))
    && (s.snapshot === null || (!nested && validState(s.snapshot, true)))
    && (!story.endings[s.scene]?.dead || s.snapshot !== null);
}

/** R-54: anything unreadable is dropped. The game and the list of endings are checked separately. */
export function load(store: Store | null): Save {
  try {
    const raw = JSON.parse(store?.getItem(KEY) ?? "null") as Partial<Save> | null;
    return {
      state: validState(raw?.state) ? raw.state : null,
      found: strings(raw?.found) ? [...new Set(raw.found)].filter((id) => known(story.endings, id)) : [],
    };
  } catch {
    return { state: null, found: [] };
  }
}

/** Private browsing can refuse to save; the game then simply isn't remembered. */
export function save(store: Store | null, data: Save): void {
  try {
    store?.setItem(KEY, JSON.stringify(data));
  } catch { /* full or blocked */ }
}

export function browserStore(): Store | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
