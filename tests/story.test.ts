import { describe, expect, it } from "vitest";
import { arrivalHour, choose, CURTAIN, endingFor, familyMood, goBack, GOOD_ENDINGS, minutes, newGame, stuck, val, visibleChoices } from "../src/core/engine";
import type { Home, State } from "../src/core/types";
import { scenes, story } from "../src/story";
import { endings } from "../src/story/endings";
import { facts } from "../src/story/facts";
import { AIRLINES, flies } from "../src/story/network";
import { HOMES, play } from "./play";

const N = 3000;
const careful = HOMES.flatMap((h) => Array.from({ length: N }, (_, i) => play(h, i)));
const wild = HOMES.flatMap((h) => Array.from({ length: N }, (_, i) => play(h, i, false)));
const all = [...careful, ...wild];
const base = (home: Home, over: Partial<State> = {}): State => ({ ...newGame(home, 1, story), ...over });

describe("length and endings", () => {
  it("R-01: each home has its own last act", () => {
    for (const h of HOMES) expect(careful.some((r) => r.trail.some((t) => t.scene === `home_${h}`) && r.end.home === h)).toBe(true);
  });
  it("R-02: a full playthrough is estimated at 8 to 12 minutes", () => {
    const m = careful.map((r) => minutes(r.end)).sort((a, b) => a - b);
    console.log(`minutes: ${m[0].toFixed(1)} to ${m[m.length - 1].toFixed(1)}, middle ${m[m.length >> 1].toFixed(1)}`);
    expect(m[0]).toBeGreaterThanOrEqual(8);
    expect(m[m.length - 1]).toBeLessThanOrEqual(12);
  });
  it("R-03: there are 8 endings and 5 dead ends, and every one is reached", () => {
    expect(endings.filter((e) => !e.dead)).toHaveLength(8);
    expect(endings.filter((e) => e.dead)).toHaveLength(5);
    const tally: Record<string, number> = {};
    for (const r of all) tally[r.end.scene] = (tally[r.end.scene] ?? 0) + 1;
    console.log(tally);
    expect(Object.keys(tally).sort()).toEqual(endings.map((e) => e.id).sort());
  });
  it("R-04: the pageant can be reached from every home, employed or laid off", () => {
    for (const h of HOMES) for (const e of ["front_row", "laid_landed"]) expect(careful.some((r) => r.end.home === h && r.end.scene === e), `${h} ${e}`).toBe(true);
  });
  it("R-04: even the last flight can make the pageant, from every home", () => {
    for (const h of HOMES) expect(careful.some((r) => r.end.home === h && r.end.slot === 2 && GOOD_ENDINGS.includes(r.end.scene)), h).toBe(true);
  });
  it("R-17: only arriving by six counts as making it", () => {
    for (const { end } of careful) expect(GOOD_ENDINGS.includes(end.scene)).toBe(!stuck(end) && arrivalHour(end) <= CURTAIN);
    for (const e of endings.filter((x) => !x.dead)) {
      const opening = val(e.text, base("buf"));
      expect(opening).toMatch(GOOD_ENDINGS.includes(e.id) ? /^You slide into a pew/ : /^(The church is dark|There's no seat until morning|There's one lamp on, and a pair of cardboard wings)/);
    }
  });
});

describe("fairness", () => {
  it("R-05: there is always a choice the player can afford", () => {
    const stuckIn = all.flatMap((r) => r.trail).filter((t) => !visibleChoices(t.state, story).some((c) => c.affordable));
    expect(stuckIn.map((t) => t.scene)).toEqual([]);
  });
  it("R-05: a broke, exhausted player always has a choice in every scene", () => {
    for (const home of HOMES) for (const s of scenes) {
      if (s.id === "fares") continue; // Always reached with the full $800.
      const state = base(home, { scene: s.id, money: 0, spirits: 1, hub: "dtw", flags: [] });
      expect(visibleChoices(state, story).some((c) => c.affordable && !c.choice.warn), s.id).toBe(true);
    }
  });
  it("R-06: job security decides who is laid off when the list locks", () => {
    for (const r of all) for (const t of r.trail) {
      if (t.scene === "verdict_kept") expect(t.state.job).toBeGreaterThanOrEqual(50);
      if (t.scene === "verdict_laid") expect(t.state.job).toBeLessThan(50);
    }
  });
  it("R-07: running out of spirits costs a flight and gives some back", () => {
    const s = choose(base("buf", { scene: "door", spirits: 10 }), "run", story);
    const after = choose({ ...s, spirits: 10 }, "back", story);
    expect(after.spirits).toBe(35);
    expect(after.slot).toBe(1);
  });
  it("R-08: a choice that costs too much can't be taken", () => {
    const s = base("tvc", { scene: "last_tvc", money: 100 });
    expect(visibleChoices(s, story).find((c) => c.choice.id === "ride")).toMatchObject({ cost: 140, affordable: false });
    expect(() => choose(s, "ride", story)).toThrow();
  });
  it("R-10: dead ends take two reckless choices in a row", () => {
    for (const r of wild.filter((x) => story.endings[x.end.scene].dead)) {
      const [a, b] = r.trail.slice(-2);
      expect(story.scenes[a.scene].choices.find((c) => c.id === a.choice)?.warn).toBe(true);
      expect(b.scene).toMatch(/^warn_/);
    }
    for (const r of careful) expect(story.endings[r.end.scene].dead).toBeFalsy();
  });
  it("R-11: every warning has a way out that carries on", () => {
    for (const s of scenes.filter((x) => x.id.startsWith("warn_"))) {
      const out = s.choices.map((c) => val(c.to, base("buf", { hub: "dtw" })));
      expect(out.some((to) => !story.endings[to]?.dead), s.id).toBe(true);
      expect(out.some((to) => story.endings[to]?.dead), s.id).toBe(true);
    }
  });
  it("R-12, R-13: going back restores the moment before the first reckless choice, and is counted", () => {
    for (const r of wild.filter((x) => story.endings[x.end.scene].dead).slice(0, 500)) {
      const before = r.trail[r.trail.length - 2].state;
      expect(goBack(r.end)).toEqual({ ...before, snapshot: null, rewinds: before.rewinds + 1 });
    }
  });
});

describe("family and tone", () => {
  it("R-14: every ending reads differently when the family is close, strained or distant", () => {
    for (const e of endings.filter((x) => !x.dead)) for (const flags of [[], ["promised"]]) {
      const texts = [80, 50, 10].map((family) => val(e.text, base("buf", { family, flags })));
      expect(new Set(texts).size, e.id).toBe(3);
    }
  });
  it("R-14: if you break a promise, Sam remembers it and June doesn't", () => {
    for (const id of ["laid_late", "promoted", "folded_wings"]) {
      for (const family of [80, 50, 10]) expect(val(story.endings[id].text, base("buf", { family, flags: ["promised"] }))).toMatch(/“You promised her.*She's forgotten/s);
      expect(val(story.endings[id].text, base("buf"))).not.toContain("promised");
    }
  });
  it("R-15: Sam or June is in touch in every act", () => {
    for (const r of careful) {
      const seen = r.trail.map((t) => t.scene);
      for (const act of [["second"], ["sync"], ["deadline"], ["watch"], ["home_atl", "home_buf", "home_tvc", "standby_day"]]) expect(act.some((x) => seen.includes(x))).toBe(true);
    }
  });
  it("R-34: Dana's message depends on the page you sent, kept or laid off", () => {
    for (const id of ["verdict_kept", "verdict_laid"]) {
      const said = ["wrote", "chipwrote", "console", "owned_up", "blank"].map((f) => val(story.scenes[id].text, base("buf", { flags: [f] })));
      expect(new Set(said).size, id).toBe(5);
    }
  });
  it("R-34: the pageant remembers the bar, the unplayed message, the call you dropped and who drove you", () => {
    const at = (home: Home, ...flags: string[]) => val(story.endings.front_row.text, base(home, { flags, family: 50 }));
    expect(at("buf", "bar")).toContain("I could hear a bar last night");
    expect(at("buf", "unplayed")).toMatch(/Did you get my message\?.*hold Him till we get home/s);
    expect(at("buf", "wrote")).toContain("call me right back");
    expect(at("buf", "by_gus")).toContain("Gus");
    expect(at("buf")).not.toMatch(/bar last night|my message|right back|Gus/);
    expect(new Set(HOMES.map((h) => at(h))).size).toBe(3);
  });
  it("R-34: the layoff you hid can be admitted by phone, and only then does the pew let it go", () => {
    const seen = careful.filter((r) => r.end.scene === "laid_landed");
    expect(seen.some((r) => r.trail.some((t) => t.choice === "job"))).toBe(true);
    expect(seen.some((r) => r.trail.some((t) => t.choice === "bank"))).toBe(true);
    for (const { end } of seen) {
      const open = end.flags.includes("lied") && !end.flags.includes("owned");
      expect(val(story.endings.laid_landed.text, end).includes("bank thing")).toBe(open);
    }
  });
  it("R-36: putting work first all trip means missing June's line, but not June", () => {
    const busy = ["w_sync", "w_hub", "covered"];
    const text = val(story.endings.front_row.text, base("buf", { flags: busy }));
    expect(text).toContain("You missed it. I was loud.");
    expect(text).not.toContain("DO NOT BE AFRAID");
    expect(val(story.endings.front_row.text, base("buf", { flags: busy.slice(1) }))).toContain("DO NOT BE AFRAID");
    expect(careful.some((r) => val(story.endings[r.end.scene].title, r.end) === "The last hymn")).toBe(true);
  });
  it("R-58: the angel speaks Luke 2:10 as the NKJV has it", () => {
    const verse = "do not be afraid, for behold, i bring you good tidings of great joy which will be to all people.";
    const [june, rest] = [verse.slice(0, 16), verse.slice(18)];
    for (const home of HOMES) {
      const text = val(story.endings.front_row.text, base(home)).toLowerCase();
      expect(text).toContain(`“${june}!”`);
      expect(text).toContain(`“${rest}”`);
    }
    for (const e of Object.values(story.endings)) expect(val(e.text, base("buf"))).not.toMatch(/fear not/i);
  });
  it("R-36: putting family first gets you there more often than putting work first", () => {
    const rate = (want: "family" | "job") => {
      const runs = HOMES.flatMap((h) => Array.from({ length: 400 }, (_, i) => play(h, i, true, want)));
      return runs.filter((r) => GOOD_ENDINGS.includes(r.end.scene)).length / runs.length;
    };
    const [family, job] = [rate("family"), rate("job")];
    console.log(`on time: family first ${family.toFixed(2)}, work first ${job.toFixed(2)}`);
    expect(family).toBeGreaterThan(job + 0.1);
    expect(family).toBeGreaterThan(0.85);
  });
  it("R-34: two games in a row never have the same strangers", () => {
    for (const id of ["cabin", "hub_ord", "hub_dtw", "noroom", "overnight"]) {
      const read = [7, 8, 9].map((seed) => val(story.scenes[id].text, base("buf", { seed, hub: id === "hub_ord" ? "ord" : "dtw" })));
      expect(new Set(read).size, id).toBe(3);
    }
  });
  it("R-35: nobody who has landed is stranded again, and a rental car is never handed back", () => {
    const gate = all.filter((r) => r.end.scene === "gate");
    expect(gate.filter((r) => r.trail.some((t) => /^home_/.test(t.scene)) || r.end.flags.includes("drive"))).toEqual([]);
    for (const home of ["buf", "tvc"] as const) {
      const text = val(story.scenes[`home_${home}`].text, base(home, { flags: ["drive"] }));
      expect(text).toContain("the car");
      expect(text).not.toContain("rental");
    }
  });
  it("R-18: earned choices need high spirits, and appear in every act from the airport on", () => {
    for (const s of scenes) for (const c of s.choices.filter((x) => x.earned)) {
      for (const hub of ["ord", "dtw"] as const) expect(c.when!(base("atl", { spirits: 64, hub })), `${s.id}.${c.id}`).toBe(false);
    }
    const earned = scenes.filter((s) => s.choices.some((c) => c.earned)).map((s) => s.id);
    for (const id of ["oversold", "reroute", "hub_ord", "hub_dtw", "noroom", "verdict_laid", "overnight", "home_atl", "home_buf", "home_tvc"]) expect(earned).toContain(id);
  });
  it("R-19: anything that raises job security costs family or spirits, unless Chip does the work", () => {
    for (const s of scenes) for (const c of s.choices) {
      const fx = val(c.fx ?? {}, base("buf", { hub: "dtw" }));
      if ((fx.job ?? 0) > 0 && c.id !== "chip") expect((fx.family ?? 0) < 0 || (fx.spirits ?? 0) < 0, `${s.id}.${c.id}`).toBe(true);
    }
  });
  it("R-27: every playthrough meets the act's Incarnation image", () => {
    const text = (id: string) => val(story.scenes[id].text, base("buf", { hub: "dtw" }));
    expect(text("second")).toContain("He came Himself");
    expect(text("sync")).toContain("hug people");
    expect(text("noroom")).toMatch(/hotels are full/);
    expect(text("overnight")).toContain("somebody else's parka");
    for (const id of GOOD_ENDINGS) expect(val(story.endings[id].text, base("buf"))).toContain("‘And they shall call His name Immanuel,’ which is translated, ‘God with us.’");
  });
});

describe("truth", () => {
  const used = new Set([...all.flatMap((r) => r.end.facts), ...endings.map((e) => e.truth)]);
  it("R-20, R-21: every fact the story meets has a source, and every fact is met", () => {
    expect([...used].sort()).toEqual(facts.map((f) => f.id).sort());
    for (const f of facts) {
      for (const url of [f.url, f.also?.url ?? f.url]) expect(url).toMatch(/^https:\/\//);
      expect(f.checked).toMatch(/^2026-12-\d\d$/);
    }
  });
  it("R-22: every flight is a real year-round route", () => {
    const flown = new Set(all.flatMap((r) => r.trail.flatMap((t) => t.state.legs.map((l) => `${l.airline} ${l.from} ${l.to}`))));
    expect(flown.size).toBeGreaterThan(8);
    for (const leg of flown) {
      const [airline, from, to] = leg.split(" ") as Parameters<typeof flies>;
      expect(flies(airline, from, to), leg).toBe(true);
    }
  });
  it("R-24: real airline names appear only in the notes", () => {
    const real = /\b(Delta|United|American Airlines|Southwest|Frontier|Spirit Airlines|JetBlue|Allegiant|Alaska Airlines)\b/;
    const seen = new Set<string>();
    for (const r of all) for (const t of r.trail) {
      const sc = story.scenes[t.scene];
      const words = [val(sc.title, t.state), val(sc.text, t.state), t.state.outcome, ...sc.choices.map((c) => val(c.label, { ...t.state, hub: t.state.hub }))].join(" ");
      seen.add(words);
    }
    for (const w of seen) expect(w).not.toMatch(real);
    expect(Object.keys(AIRLINES)).toHaveLength(4);
  });
  it("shows no broken text", () => {
    const words = new Set(all.flatMap((r) => r.trail.flatMap((t) => [val(story.scenes[t.scene].text, t.state), t.state.outcome])));
    for (const w of words) expect(w).not.toMatch(/undefined|NaN|\[object/);
    for (const r of all) expect(["close", "strained", "distant"]).toContain(familyMood(r.end));
    expect(endingFor(base("buf"))).toBe("front_row");
  });
});
