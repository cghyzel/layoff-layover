import type { Choice, Dyn, Ending, Home, Scene, State } from "./types";

/** The pageant starts at 6 pm on Dec 24. */
export const CURTAIN = 18;
export const LAYOFF_LINE = 50;
export const WORDS_PER_MINUTE = 230;
export const SECONDS_PER_CHOICE = 6;
/** R-07: what nodding off costs, which depends on whether you're still waiting for a seat. */
function nap(s: State): string {
  const again = has(s, "napped") ? " again" : "";
  s.spirits = 35;
  s.flags = [...new Set([...s.flags, "napped"])];
  if (s.scene === "standby_day") return "";
  if (/^(home_|last_|warn_road)/.test(s.scene)) {
    s.lost++;
    return `You sit down for a minute, and your eyes close${again}. It costs you an hour.`;
  }
  s.slot++;
  return `You sit down for a minute, and your eyes close${again}. ${has(s, "drive") ? "It costs you the early start." : "When you open them, there are fewer seats left than there were."}`;
}

export type Story = { scenes: Record<string, Scene>; endings: Record<string, Ending>; start: string };

export function val<T>(v: Dyn<T>, s: State): T {
  return typeof v === "function" ? (v as (s: State) => T)(s) : v;
}
export const has = (s: State, flag: string) => s.flags.includes(flag);
const clamp = (n: number) => Math.max(0, Math.min(100, n));
export const countWords = (t: string) => (t.match(/\S+/g) ?? []).length;

export function newGame(home: Home, seed: number, story: Story): State {
  return enter({
    version: 1, seed, home, airline: "peachline", hub: "dtw", legs: [], money: 800, spirits: 60, job: 45, family: 50,
    slot: 0, lost: 0, refund: 0, fare: 0, flags: ["miles"], facts: [], scene: story.start, outcome: "",
    steps: 0, words: 0, rewinds: 0, snapshot: null,
  }, story);
}

export function visibleChoices(s: State, story: Story): { choice: Choice; cost: number; affordable: boolean }[] {
  const scene = story.scenes[s.scene];
  if (!scene) return [];
  return scene.choices
    .filter((c) => !c.when || c.when(s))
    .map((choice) => {
      const cost = val(choice.cost ?? 0, s);
      return { choice, cost, affordable: cost <= s.money };
    });
}

/** Record what the player now reads: facts met and words on screen (R-02, R-21). Mutates and returns `s`. */
function enter(s: State, story: Story): State {
  const scene = story.scenes[s.scene];
  const ending = story.endings[s.scene];
  let text = s.outcome;
  if (scene) {
    text += ` ${val(scene.title, s)} ${val(scene.text, s)}`;
    for (const { choice } of visibleChoices(s, story)) text += ` ${val(choice.label, s)}`;
    const facts = typeof scene.facts === "function" ? scene.facts(s) : scene.facts ?? [];
    s.facts = [...new Set([...s.facts, ...facts])];
  } else if (ending) {
    text += ` ${val(ending.title, s)} ${val(ending.text, s)}`;
  } else {
    throw new Error(`unknown scene ${s.scene}`);
  }
  s.words += countWords(text);
  return s;
}

export function choose(prev: State, choiceId: string, story: Story): State {
  const option = visibleChoices(prev, story).find((c) => c.choice.id === choiceId);
  if (!option) throw new Error(`no choice ${choiceId} in ${prev.scene}`);
  if (!option.affordable) throw new Error(`cannot afford ${choiceId}`);
  const { choice, cost } = option;
  const s: State = { ...prev, legs: [...prev.legs], flags: [...prev.flags], facts: [...prev.facts] };
  const fx = val(choice.fx ?? {}, prev);

  s.money = Math.max(0, s.money - cost + (fx.money ?? 0));
  s.spirits = clamp(s.spirits + (fx.spirits ?? 0));
  s.job = clamp(s.job + (fx.job ?? 0));
  s.family = clamp(s.family + (fx.family ?? 0));
  s.slot += fx.slot ?? 0;
  s.lost += fx.lost ?? 0;
  s.flags = [...new Set([...s.flags, ...(fx.flags ?? [])])];
  s.facts = [...new Set([...s.facts, ...(choice.facts ?? [])])];
  choice.apply?.(s);
  const slept = s.spirits === 0 ? nap(s) : ""; // Before the text, which may depend on the seat it cost.
  s.outcome = `${val(choice.out ?? "", s)} ${slept}`.trim();
  s.steps++;

  s.scene = val(choice.to, s);
  if (choice.warn) s.snapshot = { ...prev, snapshot: null }; // R-12
  else if (!story.endings[s.scene]?.dead) s.snapshot = null;
  return enter(s, story);
}

/** R-12: back to before the first reckless choice. */
export function goBack(s: State): State {
  if (!s.snapshot) throw new Error("nothing to go back to");
  return { ...s.snapshot, rewinds: s.rewinds + 1 };
}

/** Hour of Dec 24 (24h clock) the player reaches the church. */
export function arrivalHour(s: State): number {
  const landed = [13, 15, 17][Math.min(Math.max(s.slot, 0), 2)];
  return landed + { atl: 0, buf: 0.5, tvc: 1 }[s.home] + s.lost;
}
export const onTime = (s: State) => !stuck(s) && arrivalHour(s) <= CURTAIN;
/** R-14: how the ending's last lines read. */
export const familyMood = (s: State) => (s.family >= 65 ? "close" : s.family >= 35 ? "strained" : "distant");
/** R-18: calm and hopeful enough that people go out of their way for you. */
export const upbeat = (s: State) => s.spirits >= 65;
/** No seat home until the 25th. With a rental car you don't need one. */
export const stuck = (s: State) => s.slot >= 3 && !has(s, "drive");

/** Work came first so often that it follows you to the church, and you miss June's line (R-36). */
export const workFirst = (s: State) => !has(s, "laidoff") && !has(s, "quit")
  && ["w_sync", "w_mail", "w_hub", "wrote", "covered"].filter((f) => has(s, f)).length >= 3;

/** The good endings: in the church for the pageant, whatever happened at work (R-04, R-17). */
export const GOOD_ENDINGS = ["front_row", "laid_landed", "quit", "chip"];

export function endingFor(s: State): string {
  if (stuck(s)) return "gate";
  if (onTime(s)) {
    if (has(s, "quit")) return "quit";
    if (has(s, "laidoff")) return "laid_landed";
    return has(s, "taught") && has(s, "chipwrote") ? "chip" : "front_row";
  }
  if (has(s, "laidoff")) return "laid_late";
  return s.job >= 85 && !has(s, "quit") ? "promoted" : "folded_wings";
}

export const minutes = (s: State) => s.words / WORDS_PER_MINUTE + (s.steps * SECONDS_PER_CHOICE) / 60;
