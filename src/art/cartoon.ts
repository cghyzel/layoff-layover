/**
 * Cartoon art kit: flat colour, bold dark outlines, round shapes and big heads. Every helper returns SVG markup for a
 * 320×180 scene, so pictures stay crisp on any phone and need no image files.
 */
export const VIEW = { w: 320, h: 180 } as const;
export type Art = () => string;
/** Scenes set at home check this: it doesn't snow in Atlanta. Set it before drawing. */
export const weather = { snow: true };

export const C = {
  ink: "#2a2230", white: "#ffffff", cream: "#fbeed3", paper: "#f7f2e8",
  night: "#1d2550", dusk: "#4b4a8a", fog: "#b9c2dc", sky: "#9fd0ee", dawn: "#ffc9a3",
  snow: "#f4f8ff", snowShade: "#cfdcf2", ice: "#dcecfb",
  lamp: "#ffdf8c", gold: "#f3bd3a", orange: "#f08a3c", red: "#d9483b", seal: "#7a1f1f", pink: "#f6a6b8",
  green: "#4fa06a", pine: "#2f6b4a", teal: "#3bb3a6", blue: "#4a7fd1", navy: "#2b3f7a", purple: "#8a63b5",
  wood: "#b5753f", woodDark: "#7f4c28", stone: "#c4b39a", stoneDark: "#94836c",
  steel: "#8791a8", pale: "#dfe4ee", floor: "#cfcad6", floorShade: "#aea7ba",
  skin1: "#ffd7b5", skin2: "#d99a6c", skin3: "#96603f", hairDark: "#33231f", hairBrown: "#8a5630", hairGray: "#cfccd2", hairRed: "#c8622f",
} as const;

const n = (v: number) => Math.round(v * 100) / 100;
/** The house outline. Use `w` 1.5 for small details, 3 for the focal point. */
export const outline = (w = 2.2, c: string = C.ink) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

export const rect = (x: number, y: number, w: number, h: number, fill: string, o: { r?: number; line?: number; a?: number } = {}) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${o.r ?? 0}" fill="${fill}"${o.a !== undefined ? ` opacity="${o.a}"` : ""} ${o.line === 0 || o.line === undefined ? "" : outline(o.line)}/>`;
export const oval = (cx: number, cy: number, rx: number, ry: number, fill: string, o: { line?: number; a?: number } = {}) =>
  `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${o.a !== undefined ? ` opacity="${o.a}"` : ""} ${o.line ? outline(o.line) : ""}/>`;
/** Any path; prefer curves (Q, C) to straight corners. */
export const path = (d: string, fill: string, o: { line?: number; a?: number; stroke?: string } = {}) =>
  `<path d="${d}" fill="${fill}"${o.a !== undefined ? ` opacity="${o.a}"` : ""} ${o.line ? outline(o.line, o.stroke) : ""}/>`;
export const stroke = (d: string, c: string, w = 2, a = 1) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${a}"/>`;
export const text = (s: string, x: number, y: number, size: number, c: string, anchor: "start" | "middle" | "end" = "middle") =>
  `<text x="${x}" y="${y}" font-family="'Trebuchet MS', 'Segoe UI', sans-serif" font-weight="800" font-size="${size}" fill="${c}" text-anchor="${anchor}">${s}</text>`;
export const group = (inner: string, x = 0, y = 0, scale = 1, rotate = 0) =>
  `<g transform="translate(${n(x)} ${n(y)}) rotate(${rotate}) scale(${scale})">${inner}</g>`;

let ids = 0;
/** Full-scene vertical gradient, for skies and walls. */
export function gradient(colors: string[], x = 0, y = 0, w = 320, h = 180) {
  const id = `g${ids++}`;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${colors.map((c, i) => `<stop offset="${n(i / Math.max(1, colors.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>`;
}
/** Soft pool of light. */
export function glow(cx: number, cy: number, r: number, c: string = C.lamp, a = 0.7) {
  const id = `g${ids++}`;
  return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>`;
}
/** Darken what has been drawn so far; add lights after it. */
export const nightfall = (a = 0.4) => rect(0, 0, 320, 180, C.night, { a });
/** Fat, friendly snowflakes; the same every time for the same seed. */
export function snowfall(count: number, seed = 1, x = 0, y = 0, w = 320, h = 180) {
  if (!weather.snow) return "";
  let k = seed * 9301;
  const next = () => (k = (k * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  return Array.from({ length: count }, () => { const r = 1 + next() * 1.6; return oval(x + next() * w, y + next() * h, r, r, C.white, { a: 0.9 }); }).join("");
}

export type Face = "smile" | "grin" | "tired" | "worried" | "asleep" | "oh" | "flat";
const eye = (x: number, y: number) => oval(x, y, 1.7, 2.3, C.ink);
/** Features centred on (0, 0) for a head about 13 wide each side. */
export function face(f: Face, blush = true): string {
  const lids = (d: number) => stroke(`M-8 ${d} Q-5.5 ${d + 2.4} -3 ${d} M3 ${d} Q5.5 ${d + 2.4} 8 ${d}`, C.ink, 1.6);
  const cheeks = blush ? oval(-8, 5, 2.6, 1.7, C.pink, { a: 0.75 }) + oval(8, 5, 2.6, 1.7, C.pink, { a: 0.75 }) : "";
  const mouths: Record<Face, string> = {
    smile: stroke("M-4 6.5 Q0 10 4 6.5", C.ink, 1.7),
    grin: path("M-5 5.5 Q0 13 5 5.5 Z", C.red, { line: 1.5 }),
    tired: stroke("M-3.5 8 Q0 6.8 3.5 8", C.ink, 1.7),
    worried: stroke("M-3.5 8.5 Q0 5.5 3.5 8.5", C.ink, 1.7) + stroke("M-8.5 -5 L-3.5 -7 M8.5 -5 L3.5 -7", C.ink, 1.5),
    asleep: stroke("M-2 7.5 Q0 8.5 2 7.5", C.ink, 1.5),
    oh: oval(0, 8, 2.8, 3.4, C.red, { line: 1.5 }),
    flat: stroke("M-3.5 7.5 L3.5 7.5", C.ink, 1.7),
  };
  const eyes = f === "asleep" ? lids(0)
    : f === "tired" ? eye(-5.5, 1) + eye(5.5, 1) + stroke("M-8.6 0.2 Q-6 -2.4 -2.8 -2 M8.6 0.2 Q6 -2.4 2.8 -2", C.ink, 1.7) + stroke("M-7.5 4.6 Q-5.5 5.8 -3.5 4.6 M3.5 4.6 Q5.5 5.8 7.5 4.6", C.purple, 1.1, 0.7)
      : eye(-5.5, 0) + eye(5.5, 0);
  return cheeks + eyes + mouths[f];
}

export type HairStyle = "short" | "bun" | "long" | "curly" | "bald" | "bob" | "locs";
function hair(style: HairStyle, c: string, back: boolean): string {
  const cap = path("M-13.5 1 Q-15 -14.5 0 -15 Q15 -14.5 13.5 1 Q10 -6 3 -7 Q-6 -7.5 -13.5 1 Z", c, { line: 1.8 });
  const full = path("M-13.5 2 Q-15.5 -15 0 -15 Q15.5 -15 13.5 2 Q12 12 0 12 Q-12 12 -13.5 2 Z", c, { line: 1.8 });
  const extra: Record<HairStyle, string> = {
    short: "", bald: "", bun: oval(0, -17, 6.5, 5.5, c, { line: 1.8 }), long: "", bob: "", locs: "",
    curly: [-11, -5, 2, 9].map((x, i) => oval(x + 1, -11 - (i % 3), 5.5, 5, c, { line: 1.6 })).join(""),
  };
  if (style === "bald") return back ? "" : stroke("M-13 1 Q-13 -3 -12 -5 M13 1 Q13 -3 12 -5", c, 3);
  return extra[style] + (back ? full : cap);
}
function hairBehind(style: HairStyle, c: string): string {
  if (style === "long") return path("M-14 -4 Q-19 14 -13 23 L13 23 Q19 14 14 -4 Z", c, { line: 1.8 });
  if (style === "bob") return path("M-14 -4 Q-18 8 -13 14 L13 14 Q18 8 14 -4 Z", c, { line: 1.8 });
  if (style === "locs") return [-14, -9, 9, 14].map((x) => stroke(`M${x} -4 Q${x * 1.15} 9 ${x} 20`, C.ink, 6) + stroke(`M${x} -4 Q${x * 1.15} 9 ${x} 20`, c, 3.4)).join("");
  return "";
}

export type PersonOptions = {
  scale?: number; coat?: string; legs?: string; hair?: string; hairStyle?: HairStyle; skin?: string; face?: Face;
  /** Seen from behind. */
  back?: boolean;
  /** Seated, facing us; (x, y) is where the feet rest. */
  sit?: boolean;
  scarf?: string; hat?: string; glasses?: boolean; beard?: string;
  /** Rolling suitcase colour. */
  bag?: string;
  /** Raise an arm: "up" to wave, "out" to offer something. */
  arm?: "up" | "out";
  /** Extra markup drawn over the body, in the person's own coordinates (feet at 0, 0; head centre at 0, -47). */
  extra?: string;
};
/** A grown-up, about 62 units tall at scale 1, feet at (x, y). */
export function person(x: number, y: number, o: PersonOptions = {}): string {
  const coat = o.coat ?? C.blue, legs = o.legs ?? C.navy, skin = o.skin ?? C.skin1, hc = o.hair ?? C.hairDark, hs = o.hairStyle ?? "short";
  const drop = o.sit ? 8 : 0;
  const lower = o.sit
    ? path("M-10 -16 Q-13 -7 -8 -6 L-8 -1 L-2 -1 L-1 -8 L1 -8 L2 -1 L8 -1 L8 -6 Q13 -7 10 -16 Z", legs, { line: 2 })
    : path("M-9 -17 L-8.5 -2 L-1.5 -2 L0 -13 L1.5 -2 L8.5 -2 L9 -17 Z", legs, { line: 2 });
  const shoes = path("M-10.5 1 Q-10.5 -4 -5 -4 L-1 -2 L-1 1 Z M10.5 1 Q10.5 -4 5 -4 L1 -2 L1 1 Z", C.ink, { line: 1 });
  const body = path("M-9 -36 Q-15 -25 -13 -14 Q0 -10 13 -14 Q15 -25 9 -36 Q0 -39 -9 -36 Z", coat, { line: 2.2 });
  const limb = (d: string) => stroke(d, C.ink, 8.4) + stroke(d, coat, 4.6);
  const arms = o.arm === "up" ? limb("M-11 -31 Q-16 -25 -13 -18") + limb("M10 -32 Q19 -37 19 -47") + oval(19, -50, 3.2, 3.2, skin, { line: 1.6 })
    : o.arm === "out" ? limb("M-11 -31 Q-16 -25 -13 -18") + limb("M10 -31 Q17 -27 23 -28") + oval(26, -28, 3.2, 3.2, skin, { line: 1.6 })
      : limb("M-11 -31 Q-16 -25 -13 -18") + limb("M11 -31 Q16 -25 13 -18");
  const head = hairBehind(hs, hc) + oval(0, 0, 13, 13, skin, { line: 2.2 })
    + (o.back ? "" : face(o.face ?? "smile"))
    + (o.beard ? path("M-12 3 Q-11 16 0 16.5 Q11 16 12 3 Q8 6 0 5 Q-8 6 -12 3 Z", o.beard, { line: 1.8 }) + stroke("M-3 9 Q0 11 3 9", C.ink, 1.5) : "")
    + hair(hs, hc, !!o.back)
    + (o.glasses && !o.back ? `<g fill="none" ${outline(1.4)}><circle cx="-5.5" cy="0" r="4"/><circle cx="5.5" cy="0" r="4"/><path d="M-1.5 0 L1.5 0"/></g>` : "")
    + (o.hat ? path("M-13.5 -4 Q-14 -17 0 -18 Q14 -17 13.5 -4 Q0 -8 -13.5 -4 Z", o.hat, { line: 2 }) + oval(0, -19, 3.5, 3.5, C.white, { line: 1.6 }) : "");
  const bag = o.bag ? stroke("M23 -20 L23 -32 L31 -32 L31 -20", C.ink, 2) + rect(17, -22, 20, 21, o.bag, { r: 4, line: 2 }) + oval(21, 0, 2, 2, C.ink) + oval(33, 0, 2, 2, C.ink) : "";
  const upper = body + arms + (o.scarf ? path("M-9 -37 Q0 -31 9 -37 L9 -32 Q0 -27 -9 -32 Z", o.scarf, { line: 1.8 }) : "") + group(head, 0, -47);
  return group(lower + shoes + bag + group(upper, 0, drop) + (o.extra ? group(o.extra, 0, drop) : ""), x, y, o.scale ?? 1);
}

/** June's head and shoulders, centred on her face. Wings and halo unless told otherwise. */
function juneBust(f: Face, costume = true): string {
  const wing = "M10 16 Q24 -6 33 4 Q38 12 31 18 Q35 24 27 28 Q26 34 12 32 Z";
  const wings = costume ? path(wing, C.white, { line: 2.2 }) + group(path(wing, C.white, { line: 2.2 }), 0, 0, 1).replace("scale(1)", "scale(-1 1)") : "";
  return wings
    + path("M-15 -2 Q-21 10 -15 17 L-9 12 Z M15 -2 Q21 10 15 17 L9 12 Z", C.hairBrown, { line: 1.8 })
    + path("M-13 38 Q-13 13 0 12 Q13 13 13 38 Z", costume ? C.cream : C.pink, { line: 2.2 })
    + oval(0, 0, 15, 14, C.skin1, { line: 2.2 })
    + group(face(f), 0, 0, 1.1)
    + path("M-15.5 1 Q-17 -16 0 -16 Q17 -16 15.5 1 Q12 -7 5 -8 Q0 -4 -4 -8 Q-12 -7 -15.5 1 Z", C.hairBrown, { line: 2 })
    + (costume ? `<ellipse cx="0" cy="-23" rx="11" ry="3.6" fill="none" stroke="${C.ink}" stroke-width="5.4"/><ellipse cx="0" cy="-23" rx="11" ry="3.6" fill="none" stroke="${C.gold}" stroke-width="2.8"/>` : "");
}
/** June, 4 years old, standing with feet at (x, y); about 42 units tall at scale 1. `costume: false` puts her in pajamas. */
export function june(x: number, y: number, o: { scale?: number; face?: Face; costume?: boolean } = {}): string {
  const costume = o.costume ?? true;
  const legs = path("M-6 -8 L-6 0 L-1 0 L-1 -8 Z M6 -8 L6 0 L1 0 L1 -8 Z", costume ? C.white : C.pink, { line: 1.8 });
  const robe = path("M-7 -26 Q-14 -12 -13 -6 Q0 -2 13 -6 Q14 -12 7 -26 Z", costume ? C.cream : C.pink, { line: 2 });
  return group(legs + group(juneBust(o.face ?? "smile", costume), 0, -36, 0.8) + robe, x, y, o.scale ?? 1);
}
/** Sam, your wife: green cardigan, messy bun, tired eyes. Feet at (x, y). */
export const sam = (x: number, y: number, o: PersonOptions = {}) =>
  person(x, y, { coat: C.green, hair: C.hairRed, hairStyle: "bun", face: "tired", legs: C.steel, ...o });
/** You: seen from behind or in the distance where possible. Mustard coat, red suitcase. */
export const you = (x: number, y: number, o: PersonOptions = {}) =>
  person(x, y, { coat: C.gold, hair: C.hairDark, legs: C.navy, back: true, ...o });

/** Chip: a rounded screen with a face, floating, never touching anything. Centred on (x, y). */
export const chip = (x: number, y: number, scale = 1, mood: "happy" | "sad" = "happy") => group(
  stroke("M0 -17 L0 -24", C.ink, 2.4) + oval(0, -26, 3, 3, C.gold, { line: 1.8 }) + rect(-19, -17, 38, 31, C.teal, { r: 9, line: 2.4 })
  + rect(-14, -12, 28, 21, C.navy, { r: 6 }) + oval(-6, -3, 2.4, 3.2, C.white) + oval(6, -3, 2.4, 3.2, C.white)
  + stroke(mood === "happy" ? "M-4 3.5 Q0 7 4 3.5" : "M-4 6 Q0 3 4 6", C.white, 1.8), x, y, scale);

/** A big phone with a caller on it, top left at (x, y), 70×120 at scale 1. */
export function phone(who: "june" | "sam" | "chip", o: { x?: number; y?: number; scale?: number; face?: Face; costume?: boolean; tilt?: number } = {}): string {
  const inner = who === "june" ? group(juneBust(o.face ?? "smile", o.costume ?? true), 35, 66, 0.92)
    : who === "chip" ? chip(35, 60, 1.1)
      : group(path("M-24 56 Q-24 17 0 16 Q24 17 24 56 Z", C.green, { line: 2.2 }) + oval(0, 0, 17, 17, C.skin1, { line: 2.2 }) + group(face(o.face ?? "tired"), 0, 0, 1.3) + group(hair("bun", C.hairRed, false), 0, 0, 1.3), 35, 60);
  const id = `g${ids++}`;
  return group(`<defs><clipPath id="${id}"><rect x="5" y="10" width="60" height="98" rx="5"/></clipPath></defs>`
    + rect(0, 0, 70, 120, C.ink, { r: 11 }) + rect(5, 10, 60, 98, who === "chip" ? C.dusk : C.lamp, { r: 5 }) + `<g clip-path="url(#${id})">${inner}</g>` + oval(35, 114, 3, 3, C.steel),
  o.x ?? 238, o.y ?? 40, o.scale ?? 1, o.tilt ?? 4);
}

/** Wrap a scene for display. */
export const svg = (inner: string, label = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="${label.replace(/"/g, "&quot;")}">${inner}</svg>`;
