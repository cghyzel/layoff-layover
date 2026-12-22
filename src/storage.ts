import type { State } from "./core/types";
import { story } from "./story";
import { flies } from "./story/network";
import { type Album, keep } from "./ui/album";

const KEY = "layoff-layover";
export type Store = Pick<Storage, "getItem" | "setItem">;
export type Save = { state: State | null; found: string[]; album: Album };

const NUMBERS = ["seed", "money", "spirits", "job", "family", "slot", "lost", "refund", "fare", "steps", "words", "rewinds"] as const;
const AIRLINE_IDS = ["peachline", "unison", "amerigo", "critter"];
const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((v) => typeof v === "string");
const known = (table: object, id: unknown) => typeof id === "string" && Object.hasOwn(table, id);

function validState(x: unknown, nested = false, kept = false): x is State {
  if (!x || typeof x !== "object") return false;
  const s = x as State;
  return s.version === 1
    && NUMBERS.every((k) => Number.isFinite(s[k]))
    && ["atl", "buf", "tvc"].includes(s.home) && ["ord", "dtw"].includes(s.hub) && AIRLINE_IDS.includes(s.airline)
    && strings(s.flags) && strings(s.facts) && typeof s.outcome === "string"
    && Array.isArray(s.legs) && s.legs.every((l) => l && AIRLINE_IDS.includes(l.airline) && flies(l.airline, l.from, l.to))
    && (known(story.scenes, s.scene) || (!nested && known(story.endings, s.scene)))
    && (s.snapshot === null || (!nested && validState(s.snapshot, true)))
    && (kept || !story.endings[s.scene]?.dead || s.snapshot !== null);
}

/** Trips that can't be read are dropped one by one; their endings stay found (R-57). */
const validAlbum = (x: unknown): Album => Object.fromEntries(Object.entries(x && typeof x === "object" ? x : {})
  .filter(([id, s]) => known(story.endings, id) && validState(s, false, true) && s.scene === id));

/** R-54: anything unreadable is dropped. The game, the list of endings and the trips are checked separately. */
export function load(store: Store | null): Save {
  try {
    const raw = JSON.parse(store?.getItem(KEY) ?? "null") as Partial<Save> | null;
    const state = validState(raw?.state) ? raw.state : null;
    const album = validAlbum(raw?.album);
    return {
      state,
      found: strings(raw?.found) ? [...new Set(raw.found)].filter((id) => known(story.endings, id)) : [],
      album: state && story.endings[state.scene] && !album[state.scene] ? keep(album, state) : album,
    };
  } catch {
    return { state: null, found: [], album: {} };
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
