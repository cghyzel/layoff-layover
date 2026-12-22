import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ALT, picture, PICTURES } from "../src/art";
import { choose, newGame, val } from "../src/core/engine";
import type { State } from "../src/core/types";
import { load, save, type Store } from "../src/storage";
import { scenes, story } from "../src/story";
import { endings } from "../src/story/endings";
import { AIRLINES } from "../src/story/network";
import { type Album, keep, recall } from "../src/ui/album";
import { DISCLAIMER, endingTruth, shareText, tripFacts } from "../src/ui/results";
import { shareOrCopy } from "../src/ui/share";
import { HOMES, play } from "./play";

const css = readFileSync("src/style.css", "utf8");
const html = readFileSync("index.html", "utf8");
const main = readFileSync("src/main.ts", "utf8");
const memory = (initial: string | null = null): Store & { data: string | null } => ({
  data: initial, getItem() { return this.data; }, setItem(_, v) { this.data = v; },
});
const fresh = { state: null, found: [], album: {} };
const base = (over: Partial<State> = {}): State => ({ ...newGame("buf", 1, story), ...over });

describe("saves", () => {
  it("R-53: every scene and ending of a game survives a save and reload", () => {
    for (const home of HOMES) for (let seed = 0; seed < 20; seed++) {
      const run = play(home, seed, seed % 2 === 0);
      for (const state of [...run.trail.map((t) => t.state), run.end]) {
        const store = memory();
        save(store, { ...fresh, state });
        expect(load(store).state).toEqual(state);
      }
    }
  });
  it("R-54: missing, corrupt or older saves start fresh", () => {
    const s = base();
    const bad = [null, "", "{", "null", "7", "[]", '{"state":7,"found":7}',
      ...[{ version: 0 }, { scene: "gone" }, { scene: "constructor" }, { scene: "dead_gate" }, { money: null }, { home: "lax" }, { legs: [null] }, { flags: [1] }, { snapshot: {} }]
        .map((over) => JSON.stringify({ state: { ...s, ...over }, found: [] }))];
    for (const raw of bad) expect(load(memory(raw)), String(raw)).toEqual(fresh);
    expect(load(null)).toEqual(fresh);
    expect(load({ getItem() { throw new Error("blocked"); }, setItem() {} })).toEqual(fresh);
    expect(() => save({ getItem: () => null, setItem() { throw new Error("full"); } }, fresh)).not.toThrow();
  });
  it("R-55: found endings are remembered, even when the game itself can't be read", () => {
    const store = memory(JSON.stringify({ state: { version: 0 }, found: ["quit", "quit", "nope", "gate"] }));
    expect(load(store)).toEqual({ state: null, found: ["quit", "gate"], album: {} });
  });
  it("R-57: a found ending reads the same when reopened, after a reload and another game", () => {
    let album: Album = {};
    const texts: Record<string, string> = {};
    for (const home of HOMES) for (let seed = 0; seed < 150; seed++) {
      const { end } = play(home, seed, seed % 2 === 0);
      album = keep(album, end);
      texts[end.scene] = val(story.endings[end.scene].text, end);
    }
    expect(Object.keys(texts).length).toBeGreaterThan(5);
    const store = memory();
    save(store, { state: base(), found: Object.keys(texts), album });
    const back = load(store);
    expect(back.state).toEqual(base());
    for (const [id, text] of Object.entries(texts)) expect(val(story.endings[id].text, recall(back.album, id, "atl"))).toBe(text);
  });
  it("R-57: endings found before trips were kept can still be opened, and a broken trip doesn't lose the rest", () => {
    for (const e of endings) for (const home of HOMES) {
      const s = recall({}, e.id, home);
      expect(s.scene).toBe(e.id);
      expect(`${val(e.title, s)} ${val(e.text, s)}`).not.toMatch(/undefined|NaN/);
    }
    const good = { ...base(), scene: "dead_gate" };
    const raw = JSON.stringify({ state: null, found: ["quit", "dead_gate"], album: { quit: { version: 0 }, nope: good, gate: good, dead_gate: good } });
    expect(load(memory(raw))).toEqual({ state: null, found: ["quit", "dead_gate"], album: { dead_gate: good } });
  });
  it("R-55, R-57: the list names only found endings and counts the rest", () => {
    expect(main).toContain("filter((id) => found.includes(id))");
    expect(main).toContain("more to find.");
  });
});

describe("results", () => {
  it("R-13: the shared text says how often the player went back", () => {
    expect(shareText(base({ scene: "front_row", rewinds: 2 }), "u")).toContain("Went back 2 times.");
    expect(shareText(base({ scene: "front_row", rewinds: 1 }), "u")).toContain("Went back once.");
    expect(shareText(base({ scene: "front_row" }), "u")).not.toContain("Went back");
  });
  it("R-29: earned choices aren't labelled, and endings have no score table", () => {
    expect(main).not.toMatch(/earned|Good spirits|"dl"|<table/);
  });
  it("R-21: every ending has its own true story, and the rest of the trip's are listed after it", () => {
    const truths = endings.map((e) => endingTruth(base({ scene: e.id })).id);
    expect(new Set(truths).size).toBe(endings.length);
    for (let seed = 0; seed < 50; seed++) {
      const { end } = play("tvc", seed, seed % 2 === 0);
      const rest = tripFacts(end).map((f) => f.id);
      expect(rest).not.toContain(endingTruth(end).id);
      expect(new Set([...rest, endingTruth(end).id])).toEqual(new Set([...end.facts, endingTruth(end).id]));
    }
  });
  it("R-25: the notes name each real airline and say what is made up", () => {
    for (const a of Object.values(AIRLINES)) expect(DISCLAIMER).toContain(`${a.name} stands in for ${a.real}`);
    expect(DISCLAIMER).toMatch(/storm, the people and everything they say are made up/);
  });
  it("R-56: the shared text ends with the address, and sharing always ends in something visible", async () => {
    const url = "https://example.test/layoff-layover/";
    for (const e of endings.filter((x) => !x.dead)) expect(shareText(base({ scene: e.id }), url).endsWith(`\n${url}`)).toBe(true);
    const no = () => Promise.reject(new Error("blocked"));
    expect(await shareOrCopy("x", { share: async () => {}, legacyCopy: () => false })).toBe("shared");
    expect(await shareOrCopy("x", { share: () => Promise.reject(Object.assign(new Error(), { name: "AbortError" })), legacyCopy: () => true })).toBe("cancelled");
    expect(await shareOrCopy("x", { share: no, writeClipboard: async () => {}, legacyCopy: () => false })).toBe("copied");
    expect(await shareOrCopy("x", { writeClipboard: no, legacyCopy: () => true })).toBe("copied");
    expect(await shareOrCopy("x", { writeClipboard: no, legacyCopy: () => { throw new Error(); } })).toBe("manual");
  });
});

describe("pictures", () => {
  it("R-30, R-61: every scene and ending has a picture with a description", () => {
    const used = new Set([...scenes, ...endings].flatMap((x) => HOMES.flatMap((home) =>
      ["ord", "dtw"].map((hub) => val(x.art, base({ home, hub: hub as State["hub"] }))))));
    for (const name of used) expect(PICTURES).toContain(name);
    expect(PICTURES.sort()).toEqual(Object.keys(ALT).sort());
    for (const name of Object.keys(ALT) as (keyof typeof ALT)[]) for (const home of HOMES) {
      const svg = picture(name, home);
      expect(svg).toContain("<svg");
      expect(svg).toContain('role="img"');
      expect(svg).not.toMatch(/NaN|undefined|https?:\/\/(?!www\.w3\.org)/);
    }
  });
});

describe("page", () => {
  const theme = (block: string) => Object.fromEntries([...block.matchAll(/--([\w-]+): (#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
  const [light, dark] = [...css.matchAll(/:root \{([^}]*)\}/g)].map((m) => theme(m[1]));
  const lum = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
  const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

  it("R-62: text has at least 4.5:1 contrast in both themes, and control edges 3:1", () => {
    const text = [["ink", "paper"], ["ink", "card"], ["ink", "line"], ["muted", "paper"], ["muted", "card"], ["link", "paper"], ["on-seal", "seal"]];
    for (const t of [light, dark]) {
      for (const [a, b] of text) expect(contrast(t[a], t[b]), `${a} on ${b}`).toBeGreaterThanOrEqual(4.5);
      for (const b of ["paper", "card"]) expect(contrast(t.edge, t[b]), `edge on ${b}`).toBeGreaterThanOrEqual(3);
    }
  });
  it("R-51, R-52: buttons are at least 48px tall, nothing needs hover, and notches are avoided", () => {
    expect(css).toMatch(/\.choice, \.primary, \.secondary \{ min-height: 52px/);
    expect(css).toMatch(/\.menu \{ min-height: 48px/);
    expect(css).not.toContain(":hover");
    for (const side of ["top", "right", "bottom", "left"]) expect(css).toContain(`env(safe-area-inset-${side})`);
    expect(html).toContain("viewport-fit=cover");
  });
  it("R-63: animation only runs when the visitor hasn't asked for less motion", () => {
    const outside = css.slice(0, css.indexOf("@media (prefers-reduced-motion: no-preference)"));
    expect(outside).not.toMatch(/animation|transition/);
  });
  it("R-41: the start screen carries a PG-13 note", () => {
    expect(main).toContain("Rated PG-13");
  });
  it("R-70, R-71: the page has its tags and loads nothing from other servers", () => {
    for (const tag of ["<title>", 'name="description"', 'rel="icon"', 'property="og:title"', 'property="og:image"', 'property="og:description"']) expect(html).toContain(tag);
    expect(html).not.toMatch(/(src|href)="(https?:)?\/\/[^"]*"/);
    expect(css).not.toMatch(/url\(|@import/);
    expect(main).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon/);
  });
  it("R-28: money is the only running total on screen", () => {
    expect(main).not.toMatch(/s\.(family|spirits|job)\b|s\[key\]|progressbar|<meter/);
    expect(main).toContain("dollars(s.money)");
  });
  it("R-08: prices are shown on the button", () => {
    const s = base({ scene: "last_tvc", money: 100 });
    expect(() => choose(s, "ride", story)).toThrow();
    expect(main).toContain("more than you have");
  });
});
