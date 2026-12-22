export type Home = "atl" | "buf" | "tvc";
export type Hub = "ord" | "dtw";
export type Airport = "sfo" | Hub | Home | "mco";
export type AirlineId = "peachline" | "unison" | "amerigo" | "critter";
export type Leg = { airline: AirlineId; from: Airport; to: Airport };

/** Names of the pictures in `src/art/scenes`. */
export type Backdrop =
  | "apartment" | "map" | "manger" | "sfo" | "sfo-calls" | "cabin" | "ord" | "dtw" | "stranded" | "waiting-room" | "verdict"
  | "floor" | "bar" | "atl" | "buf" | "tvc" | "gate" | "church" | "pew" | "porch" | "police";

export type State = {
  version: 1;
  seed: number;
  home: Home;
  airline: AirlineId;
  hub: Hub;
  legs: Leg[];
  money: number;
  /** Energy and mood in one: staying calm and hopeful raises it, stress drains it (R-18). */
  spirits: number;
  job: number;
  /** How things stand with Sam and June (R-14). */
  family: number;
  /** Flights slipped; below zero is an earlier seat held in reserve. See specs/02-design.md. */
  slot: number;
  /** Hours lost on the last stretch home. */
  lost: number;
  /** Refund approved but not paid out yet. */
  refund: number;
  fare: number;
  flags: string[];
  facts: string[];
  scene: string;
  /** What the last choice led to, shown above the next scene. */
  outcome: string;
  steps: number;
  words: number;
  rewinds: number;
  /** State from before the first reckless choice. */
  snapshot: State | null;
};

export type Dyn<T> = T | ((s: State) => T);

export type Effects = {
  spirits?: number;
  job?: number;
  family?: number;
  money?: number;
  slot?: number;
  lost?: number;
  flags?: string[];
};

export type Choice = {
  id: string;
  label: Dyn<string>;
  /** Price in dollars; the choice is disabled if the player can't pay (R-08). */
  cost?: Dyn<number>;
  when?: (s: State) => boolean;
  fx?: Dyn<Effects>;
  /** For changes that effects can't express, such as booking flights. Mutates a copy. */
  apply?: (s: State) => void;
  out?: Dyn<string>;
  to: Dyn<string>;
  facts?: string[];
  /** Only offered to an upbeat player; the screen doesn't say so (R-18, R-29). */
  earned?: boolean;
  /** Reckless: opens a warning scene (R-10). */
  warn?: boolean;
};

export type Scene = {
  id: string;
  art: Dyn<Backdrop>;
  night?: boolean;
  time: Dyn<string>;
  title: Dyn<string>;
  text: Dyn<string>;
  choices: Choice[];
  facts?: string[] | ((s: State) => string[]);
};

export type Ending = {
  id: string;
  dead?: boolean;
  /** The fact in `facts.ts` that is this ending's own true story (R-21). */
  truth: string;
  art: Dyn<Backdrop>;
  title: Dyn<string>;
  text: Dyn<string>;
};
