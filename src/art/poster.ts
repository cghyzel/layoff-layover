/**
 * Poster art kit, after 1940s screen-printed travel posters: no outlines, a few muted inks, natural proportions, and one
 * hard-edged light with a shadow side to everything. Helpers return SVG markup for a 320×180 scene.
 */
export type Art = () => string;
/** Scenes set at home check this: it doesn't snow in Atlanta. Set it before drawing. */
export const weather = { snow: true };

export const P = {
  ink: "#17202c", night: "#1b2b42", navy: "#27405e", slate: "#4d6579", mist: "#8fa7aa", sky: "#a9c4bb", pale: "#cfd6c4",
  cream: "#f3e5c3", paper: "#e8d5ab", snow: "#ece9da", snowShade: "#a7b7be",
  lamp: "#f6cf78", gold: "#dda43c", ochre: "#bd7f2c", orange: "#cc6a30", rust: "#a8472a", red: "#b43a2c", brick: "#7c2f26", wine: "#59262b",
  teal: "#2f6f72", sea: "#1f5058", sage: "#7f9a7c", olive: "#66683a", pine: "#2c4a3c",
  tan: "#c79c68", wood: "#8a5a35", brown: "#5b3a29", umber: "#38261f", steel: "#8b979b", rose: "#c98a78", plum: "#5c4358",
  fair: "#ecbd93", brownSkin: "#b97c50", deep: "#82513a", dark: "#5f3a2b",
  black: "#221c1e", brunette: "#553526", auburn: "#94472a", gray: "#b9b6aa",
} as const;

const n = (v: number) => Math.round(v * 100) / 100;
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a: string, b: string, t: number) => {
  const [p, q] = [hex(a), hex(b)];
  return `#${p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
};
/** The shadow side and the lit side of a colour: shadows go blue, lights go warm. */
export const dk = (c: string, t = 0.42) => mix(c, "#131d30", t);
export const lt = (c: string, t = 0.3) => mix(c, "#ffe9b8", t);

const op = (a?: number) => (a === undefined ? "" : ` opacity="${a}"`);
export const rect = (x: number, y: number, w: number, h: number, fill: string, a?: number, r = 0) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${r}"` : ""} fill="${fill}"${op(a)}/>`;
export const oval = (cx: number, cy: number, rx: number, ry: number, fill: string, a?: number) =>
  `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${op(a)}/>`;
export const path = (d: string, fill: string, a?: number) => `<path d="${d}" fill="${fill}"${op(a)}/>`;
export const line = (d: string, c: string, w = 1, a?: number, cap: "round" | "butt" = "round") =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round"${op(a)}/>`;
export const group = (inner: string, x = 0, y = 0, sx = 1, rotate = 0, sy = Math.abs(sx)) =>
  `<g transform="translate(${n(x)} ${n(y)})${rotate ? ` rotate(${rotate})` : ""}${sx !== 1 || sy !== 1 ? ` scale(${n(sx)} ${n(sy)})` : ""}">${inner}</g>`;
/** Poster capitals drawn as strokes, 7 wide and 10 tall, so they look the same on every phone. */
const CAPS: Record<string, [number, string]> = {
  A: [8, "M0 10 L4 0 L8 10 M1.5 6.8 H6.5"], B: [6, "M0 5.6 H3.4 M0 0 V10 H3.2 A2.2 2.2 0 0 0 3.2 5.6 A2.8 2.8 0 0 0 3 0 H0"], C: [8.4, "M8.2 1.8 A5 5 0 1 0 8.2 8.2"], D: [7.4, "M0 0 V10 H2.4 A5 5 0 0 0 2.4 0 Z"],
  E: [5, "M5 0 H0 V10 H5 M0 6.2 H4.2"], F: [5, "M5 0 H0 V10 M0 6.2 H4.2"], G: [9, "M8.4 1.8 A5 5 0 1 0 9 6 H5.4"], H: [7, "M0 0 V10 M7 0 V10 M0 6.2 H7"], I: [0, "M0 0 V10"],
  K: [6.4, "M0 0 V10 M6 0 L0 6.2 M2 4.4 L6.4 10"], L: [4.8, "M0 0 V10 H4.8"], M: [9, "M0 10 L1.4 0 L4.5 7.4 L7.6 0 L9 10"], N: [7, "M0 10 V0 L7 10 V0"], O: [10, "M5 0 A5 5 0 1 0 5 10 A5 5 0 1 0 5 0"],
  P: [5.8, "M0 10 V0 H2.8 A3.1 3.1 0 0 1 2.8 6.2 H0"], Q: [10, "M5 0 A5 5 0 1 0 5 10 A5 5 0 1 0 5 0 M6 6.6 L9.4 10.4"], R: [6, "M0 10 V0 H2.8 A3.1 3.1 0 0 1 2.8 6.2 H0 M2.8 6.2 L6 10"],
  S: [5.4, "M5 1.4 A2.5 2.6 0 1 0 2.7 4.8 A2.6 2.6 0 1 1 0.2 8.4"], T: [6.6, "M0 0 H6.6 M3.3 0 V10"], U: [6.8, "M0 0 V6.6 A3.4 3.4 0 0 0 6.8 6.6 V0"], V: [8, "M0 0 L4 10 L8 0"], Y: [7.6, "M0 0 L3.8 5 L7.6 0 M3.8 5 V10"], "?": [4.6, "M0.2 1.8 A2.3 2.2 0 1 1 2.4 4.8 V6.6 M2.4 9.6 V9.9"], " ": [3, ""],
};
/** Lettering with its baseline at y; `size` is close to a font size. */
export function lettering(s: string, x: number, y: number, size: number, c: string, anchor: "start" | "middle" | "end" = "middle", spacing = 0.08) {
  const k = size * 0.074, gap = 2.1 + spacing * 12, chars = [...s], total = chars.reduce((w, ch) => w + CAPS[ch][0] + gap, -gap);
  let at = 0;
  const d = chars.map((ch) => { const g = `<path transform="translate(${n(at)} 0)" d="${CAPS[ch][1]}"/>`; at += CAPS[ch][0] + gap; return CAPS[ch][1] ? g : ""; }).join("");
  return `<g transform="translate(${n(x - (anchor === "middle" ? total / 2 : anchor === "end" ? total : 0) * k)} ${n(y - 10 * k)}) scale(${n(k * 100) / 100})" fill="none" stroke="${c}" stroke-width="1.7" stroke-linejoin="round">${d}</g>`;
}

let ids = 0;
/** Airbrushed fade. `angle` 0 runs top to bottom, 90 left to right. */
export function fade(colors: string[], x = 0, y = 0, w = 320, h = 180, angle = 0) {
  const id = `p${ids++}`;
  const dir = angle === 90 ? `x1="0" y1="0" x2="1" y2="0"` : `x1="0" y1="0" x2="0" y2="1"`;
  return `<defs><linearGradient id="${id}" ${dir}>${colors.map((c, i) => `<stop offset="${n(i / Math.max(1, colors.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient></defs>${rect(x, y, w, h, `url(#${id})`)}`;
}
/** A pool of light in flat steps, as printed inks would do it. */
export const glow = (cx: number, cy: number, r: number, c: string = P.lamp, a = 0.6, ry = r) =>
  [0.9, 0.66, 0.44, 0.26].map((k, i) => oval(cx, cy, r * k, ry * k, c, n(a * [0.12, 0.17, 0.22, 0.3][i]))).join("");
/** Keep `inner` inside a shape. */
export function clip(d: string, inner: string) {
  const id = `p${ids++}`;
  return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
}
/** A shape with a hard shadow falling across it. */
export const shaded = (d: string, c: string, shadow: string, t = 0.42) => path(d, c) + clip(d, path(shadow, dk(c, t)));
export const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;

/** Falling snow; the same every time for the same seed. */
export function snowfall(count: number, seed = 1, x = 0, y = 0, w = 320, h = 180, size = 1) {
  if (!weather.snow) return "";
  let k = seed * 9301;
  const next = () => (k = (k * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  return Array.from({ length: count }, () => { const r = (0.4 + next() * next() * 1.7) * size; return oval(x + next() * w, y + next() * h, r, r, P.snow, 0.85); }).join("");
}

// ---------------------------------------------------------------- Heads

export type Look = "calm" | "smile" | "tired" | "asleep" | "shout" | "worried" | "down";
export type Hair = "short" | "bun" | "long" | "curly" | "bob" | "bald" | "none";
export type HeadOptions = {
  skin?: string; hair?: string; style?: Hair; look?: Look; view?: "front" | "back" | "side";
  beard?: string; moustache?: string; glasses?: boolean; child?: boolean; hat?: string; /** Extra markup over the head. */ extra?: string;
};
/** Skin turns warm in shadow, never grey. */
export const sk = (c: string, t = 0.34) => mix(c, "#3a1218", t);
const glint = (c: string) => mix(c, "#ffe2b0", 0.3);
const FACE = "M-9.6 -4 C-10.4 -12 -6 -16 0 -16 C6 -16 10.4 -12 9.6 -4 L9 3 Q8.6 7 6.4 9.8 L3.4 13.2 Q0 15.2 -3.4 13.2 L-6.4 9.8 Q-8.6 7 -9 3 Z";
const CHILD = "M-11 -3 C-11.6 -12 -6.5 -16 0 -16 C6.5 -16 11.6 -12 11 -3 Q12.2 4 9 8.4 Q5 12.8 0 12.8 Q-5 12.8 -9 8.4 Q-12.2 4 -11 -3 Z";

function features(look: Look, skin: string, child: boolean): string {
  const deep = sk(skin, 0.8), mid = sk(skin, 0.36), lip = mix(sk(skin, 0.34), P.red, child ? 0.12 : 0.28), sad = look === "worried" || look === "tired";
  const y = child ? 2 : -0.8, half = look === "tired" || look === "down";
  const eye = (s: number) => {
    const x = s * (child ? 4.9 : 4.4);
    if (look === "asleep") return line(`M${x - 2.4} ${y + 0.2} Q${x} ${y + 1.9} ${x + 2.4} ${y + 0.2}`, deep, 0.9);
    if (look === "down") return path(`M${x - 2.6} ${y - 1.4} Q${x} ${y - 2.4} ${x + 2.6} ${y - 1.4} L${x + 2.4} ${y + 0.8} Q${x} ${y + 1.8} ${x - 2.4} ${y + 0.8} Z`, sk(skin, 0.2)) + line(`M${x - 2.5} ${y + 0.7} Q${x} ${y + 1.8} ${x + 2.5} ${y + 0.7}`, deep, 0.9);
    if (child) return oval(x, y, 2.1, 2.2, mix(P.cream, skin, 0.15)) + oval(x, y + 0.1, 1.5, 1.9, P.ink) + oval(x + 0.6, y - 0.7, 0.5, 0.5, P.cream) + line(`M${x - 2.2} ${y - 1} Q${x} ${y - 2.9} ${x + 2.2} ${y - 1}`, deep, 0.7);
    return path(`M${x - 2.4} ${y + 0.3} Q${x} ${y - 2} ${x + 2.4} ${y + 0.3} Q${x} ${y + 1.5} ${x - 2.4} ${y + 0.3} Z`, mix(P.cream, skin, 0.3)) + oval(x, y - 0.1, 1.05, 1.2, P.ink)
      + (half ? path(`M${x - 2.7} ${y - 1.8} H${x + 2.7} L${x + 2.6} ${y} Q${x} ${y - 0.9} ${x - 2.6} ${y} Z`, sk(skin, 0.18)) + line(`M${x - 2.2} ${y + 2.4} Q${x} ${y + 3.3} ${x + 2} ${y + 2.5}`, mid, 0.6) : "") + line(`M${x - 2.6} ${y + 0.2} Q${x} ${y - (half ? 1.1 : 2.4)} ${x + 2.6} ${y + 0.2}`, deep, 0.85);
  };
  const brow = (s: number) => line(child ? `M${s * 7} ${y - 3.6 + (sad ? 1 : 0)} Q${s * 5} ${y - 5} ${s * 2.8} ${y - 4 - (sad ? 1.2 : 0)}` : `M${s * 7.4} ${y - 3 + (sad ? 0.8 : 0)} L${s * 5} ${y - 4.4} L${s * 2} ${y - 3.4 - (sad ? 1.2 : 0)}`, child ? mid : deep, child ? 0.7 : 1.1);
  const nose = child ? path("M-1.3 6.2 Q0 7.5 1.3 6.2 Q0 6.7 -1.3 6.2 Z", mid) : path("M-0.7 -2.4 L-2.7 4.4 L0 5.8 L2 4.8 L0.2 3.6 Z", mid) + path("M0.1 -3 L1.8 3.6 L0.4 3.8 Z", glint(skin));
  const m = child ? 9 : 8.6;
  const mouth = look === "shout" ? path(`M-2.5 ${m - 0.8} Q0 ${m - 1.5} 2.5 ${m - 0.8} Q2 ${m + 2.4} 0 ${m + 2.4} Q-2 ${m + 2.4} -2.5 ${m - 0.8} Z`, P.wine)
    : look === "smile" ? path(`M-3.4 ${m - 0.7} Q0 ${m + 1} 3.4 ${m - 0.7} Q0 ${m + 2.2} -3.4 ${m - 0.7} Z`, lip)
      : sad ? path(`M-2.8 ${m + 0.7} Q0 ${m - 0.7} 2.8 ${m + 0.7} Q0 ${m + 0.8} -2.8 ${m + 0.7} Z`, lip) : path(`M-2.8 ${m} L0 ${m - 0.5} L2.8 ${m} Q0 ${m + 1.1} -2.8 ${m} Z`, lip);
  return (child ? oval(6.8, 6, 2.6, 1.9, P.red, 0.16) + oval(-6.4, 6, 2.6, 1.9, P.red, 0.13) : path("M4.6 3 L8.4 0.6 L7.6 5.4 L5 7.6 Z M1 -13.4 L6.4 -12.4 L6 -6.6 L1.6 -6.8 Z", glint(skin), 0.5)) + eye(-1) + eye(1) + brow(-1) + brow(1) + nose + mouth;
}

const CROWN: Record<Hair, string> = {
  short: "M-10.2 -1 L-11 -8 C-11 -15 -6.6 -19 0.6 -18.8 C8 -18.6 11.8 -14 10.8 -7 L10 -1 L8.8 -5 L7.4 -10.4 L1 -9.4 L-6.4 -11.6 L-8.6 -6 Z",
  bun: "M-10.2 0 C-12.4 -13 -7 -18.8 0 -18.8 C7 -18.8 12.4 -13 10.2 0 L8.6 -7 L3 -11.8 L-6 -9 Z",
  bob: "M-11.6 9 C-14.6 -6 -12 -18.8 0 -18.8 C12 -18.8 14.6 -6 11.6 9 L8.8 8.6 Q11 -4 5 -9 Q-1 -6.8 -8.4 -8 Q-10.4 -1 -9 8.6 Z",
  long: "M-11.4 8 C-14 -7 -11.6 -18.8 0 -18.8 C11.6 -18.8 14 -7 11.4 8 Q10.6 -5 -1.4 -13.4 Q-8.6 -8 -11.4 8 Z",
  curly: "M-10.8 1 Q-14 -2 -12.2 -6 Q-14.4 -10.6 -10.8 -13 Q-10.4 -18 -6 -17.8 Q-2.6 -21 1.6 -19 Q6.6 -20.6 8.4 -16.8 Q12.8 -16 12 -11 Q14.6 -7.6 12.2 -4 Q13 -0.4 10.6 1 L9 -6 L5 -10 L-5 -10.4 L-9 -6 Z",
  bald: "", none: "",
};
const BEHIND = "M-11.6 -6 Q-15.6 12 -13 25 Q-10 27 -7.6 24 L-6 12 L6 12 L7.6 24 Q10 27 13 25 Q15.6 12 11.6 -6 Z";
const PROFILE = "M-2 -16 C4 -17 8.8 -14 9 -9 L9.1 -6.4 Q8.4 -5 9.2 -3.4 L12.3 2 Q12.5 3.3 10.1 3.6 L9.5 4.7 L10.6 6.2 L9.3 7 L9.9 8.3 Q8.9 9.2 9.1 10.4 Q9.3 13 6.4 13.6 Q3 13.8 -0.6 10.2 L-5 5 C-11.6 1 -11.8 -13 -2 -16 Z";
const PROFILE_HAIR = "M9.2 -8.6 L8.8 -13 Q5 -19.6 -3 -18.8 C-13 -18 -13.6 -6 -9.4 2 L-7.4 6.6 L-4.8 4 L-2.8 -0.4 L0.4 -2 L0.8 -6 L4 -9.6 Z";
/** The shadow side of a face: temple, cheekbone, jaw. */
const SIDE_PLANE = "M-16 -20 L-6.4 -20 L-7.4 -8 L-7.2 0 L-5.4 4 L-6 8 L-2.6 11.6 L4 13 L4 20 L-16 20 Z";

/** A head about 32 tall, centred on (0, 0), lit from the right. Mirror the group to light it from the left. */
export function head(o: HeadOptions = {}): string {
  const skin = o.skin ?? P.fair, hc = o.hair ?? P.brunette, st = o.style ?? "short", child = !!o.child, dark = sk(skin);
  const bun = st === "bun" ? shaded("M-6 -18 Q-9 -24 -3 -27 Q3 -29.6 6.6 -25 Q9 -21 5.6 -17 Q0 -15.4 -6 -18 Z", hc, "M-10 -30 L-1 -30 L-3 -22 L2 -14 L-10 -14 Z", 0.35) : "";
  const cap = o.hat ? shaded("M-11.4 -6 C-13 -17 -7 -21.6 0 -21.6 C7 -21.6 13 -17 11.4 -6 Q0 -9.6 -11.4 -6 Z", o.hat, "M-14 -24 L-3 -24 L-6 -14 L-5 -5 L-14 -4 Z") + path("M-12 -4.4 Q0 -8.6 12 -4.4 L12 -9 Q0 -13.4 -12 -9 Z", lt(o.hat, 0.16)) + path("M-12 -4.4 L-5.6 -6.4 L-5.6 -11 L-12 -9 Z", dk(o.hat, 0.3)) : "";
  if (o.view === "back") {
    const skull = o.hat ? "M-10.4 -8 H10.4 Q10.6 -1 8 3.6 L4 5.6 L0 4.6 L-4 5.8 L-8 3.4 Q-10.6 -1 -10.4 -8 Z" : "M-10.4 -4 C-11 -14 -6.5 -18.9 0.6 -18.6 L4 -19.6 L4.6 -17.8 C9.4 -15.8 11.2 -11 10.4 -4 C10.2 1 8.4 5 6 7.6 L4 10 L2 8.6 L-0.6 10.8 L-3 8.8 L-5.4 9.6 C-8.6 5 -10.2 2 -10.4 -4 Z";
    const mane = "M-11.4 -4 C-12.2 -14 -7 -18.8 0 -18.8 C7 -18.8 12.2 -14 11.4 -4 Q14 12 11.6 21 L7 19.6 L2 22.4 L-4 20 L-8.6 22 L-11.8 20 Q-14 12 -11.4 -4 Z", bob = "M-11.2 -4 C-12 -14 -7 -18.8 0 -18.8 C7 -18.8 12 -14 11.2 -4 Q13 6 11 11 Q0 13.6 -11 11 Q-13 6 -11.2 -4 Z";
    return path("M-4.8 4 L4.8 4 L5.4 18 L-5.4 18 Z", skin) + path("M-4.8 4 L-0.6 4 L1.6 11 L-0.4 18 L-5.4 18 Z", dark) + path("M-10 -3 Q-13 -2.4 -11.4 2.4 L-9 4 Z", dark) + path("M10 -3 Q13 -2.4 11.4 2.4 L9 4 Z", skin)
      + shaded(st === "long" ? mane : st === "bob" ? bob : skull, st === "bald" ? skin : hc, "M-16 -20 L-1 -20 L-4 -10 L0 -2 L-3 8 L1 24 L-16 26 Z", 0.4) + (o.hat || st === "bald" ? "" : path("M4.6 -15.6 L8.4 -11 L9 -4 L6.4 -8.4 Z", lt(hc, 0.24), 0.8)) + bun + cap + (o.extra ?? "");
  }
  if (o.view === "side") {
    const hair = st === "bald" || st === "none" ? "" : shaded(st === "curly" ? "M9.6 -9 Q10 -16 5 -17 Q2 -21 -3 -19.4 Q-9 -20.6 -10.4 -15.6 Q-14.6 -13 -12.4 -8 Q-14 -3 -10.6 0 Q-10 4 -6.4 5 L-2.8 -0.4 L0.4 -2 L0.8 -6 L4 -9.6 Z" : st === "bob" ? "M9.4 -8 L8.8 -13 Q5 -19.6 -3 -18.8 C-14 -18 -14.6 -4 -12 10 L-1.6 9.6 L0.6 -2 L2 -8 Z" : PROFILE_HAIR, hc, "M-18 -22 L-3 -22 L-7 -12 L-4 -4 L-6 12 L-18 12 Z", 0.35);
    return (st === "long" ? shaded("M-3 -16 Q-15 -6 -13 19 L-8 23 L-1 19 Q-3 8 0 -4 Z", hc, "M-18 -20 H-7 L-9 26 H-18 Z", 0.35) : "") + (st === "bun" ? shaded("M-10 -14 Q-19 -15 -18.4 -8 Q-17 -2 -10 -4 Z", hc, "M-20 -10 L-10 -7 V0 H-20 Z", 0.35) : "")
      + path("M-7 2 L2 10 L1.4 19 L-7.6 19 Z", dark) + path(PROFILE, skin) + clip(PROFILE, path("M-14 -18 L-3 -18 L0 -4 L2 2 L1.6 6 L4.6 10 L9.6 11.6 L9 16 L-14 16 Z", sk(skin, 0.26)))
      + path("M8.6 -5.4 L6 -3.4 L8.6 -2.6 Z", sk(skin, 0.24)) + (o.look === "asleep" || o.look === "down" ? line("M5.2 -1.4 L7.2 -0.2 L8.8 -1", sk(skin, 0.8), 0.9) : path("M5.6 -1.4 L8.8 -2.8 L8.6 -0.4 Z", P.ink) + (o.look === "tired" ? path("M5 -2.8 L9 -3.4 L8.8 -1.6 L5.2 -1.2 Z", sk(skin, 0.2)) : "")) + line(o.look === "tired" || o.look === "worried" ? "M5 -4.4 L8.8 -6" : "M5 -5.6 L8.8 -5.8", sk(skin, 0.75), 1.1)
      + (o.look === "shout" ? path("M10.4 5.8 L6.4 6.6 L9.8 9.4 Z", P.wine) : line(o.look === "smile" ? "M10 7 L7.2 6.4 L6.4 5.4" : "M10 7 L6.6 7.3", sk(skin, 0.6), 0.8))
      + (o.beard ? shaded("M-2.4 1 L2 5 L6.6 4.6 L10 4.8 L9.6 6.6 L7 7 L9.8 8.4 L10 13 Q7 17 2 14.6 L-3 8 Z", o.beard, "M-4 0 L2 5 L3 18 H-6 Z", 0.35) : "") + (o.moustache ? path("M6 4.8 L10.6 4.4 L10.6 6.4 L5.6 6.8 Z", o.moustache) : "")
      + hair + path("M-3 -1.6 Q0.6 -2 -0.2 1.6 L-1.8 3.4 L-3.2 1.6 Z", sk(skin, 0.12)) + (o.glasses ? `<g fill="none" stroke="${P.ink}" stroke-width="0.8"><ellipse cx="7.4" cy="-1" rx="2.2" ry="2.6"/><path d="M5.2 -1.6 L-1 -1.8"/></g>` : "") + (o.hat ? group(cap, -0.6, 0, 1, -4) : "") + (o.extra ?? "");
  }
  const beard = o.beard ? shaded("M-9.4 0 L-7.6 4.8 L-4 6 L0 5.6 L4 6 L7.6 4.8 L9.4 0 Q10 9 5.6 14.4 Q0 18.4 -5.6 14.4 Q-10 9 -9.4 0 Z", o.beard, "M-12 -2 L-6 4 L-5 10 L0 14 L2 20 H-12 Z", 0.35) + path("M-2.8 8.6 L0 8 L2.8 8.6 Q0 10.2 -2.8 8.6 Z", sk(skin, 0.5)) : "";
  return (st === "long" ? path(BEHIND, dk(hc, 0.35)) : "") + bun + path("M-9 -2 Q-12.4 -2 -10.8 2.6 L-8.8 4 Z", sk(skin, 0.4)) + path("M9 -2 Q12.4 -2 10.8 2.6 L8.8 4 Z", sk(skin, 0.1))
    + path(child ? CHILD : FACE, skin) + clip(child ? CHILD : FACE, path(child ? "M-16 -20 L-8.4 -20 L-9 0 L-7.4 7 L-2 11.4 L4 14 L-16 20 Z" : SIDE_PLANE, sk(skin, child ? 0.2 : 0.28)) + path("M-10 -11 L10 -11 L8 -8 L-8 -7 Z", sk(skin, 0.18)))
    + features(o.look ?? "calm", skin, child) + beard + (o.moustache ? path("M-4.6 7.6 L-2 5.8 L0 6.4 L2 5.8 L4.6 7.6 L0 8 Z", o.moustache) : "")
    + (CROWN[st] ? shaded(CROWN[st], hc, "M-16 -24 L-2 -24 L-5 -15 L-7.6 -6 L-8 12 L-16 12 Z", 0.35) + path("M3 -17 L8 -14.6 L9.4 -9 L6 -12.4 Z", lt(hc, 0.22), 0.7) : "")
    + (o.glasses ? `<g fill="none" stroke="${P.ink}" stroke-width="0.8"><circle cx="-4.5" cy="-0.5" r="3.1"/><circle cx="4.5" cy="-0.5" r="3.1"/><path d="M-1.4 -0.8 Q0 -1.5 1.4 -0.8"/></g>` : "") + cap + (o.extra ?? "");
}

// ---------------------------------------------------------------- Figures

export type FigureOptions = HeadOptions & {
  /** Height in units, head to foot (sitting figures are drawn at the same scale). */
  h?: number; coat?: string; legs?: string; scarf?: string; /** Rolling case, held by the handle. */ bag?: string;
  build?: "man" | "woman" | "stout"; skirt?: string;
  arm?: "down" | "phone" | "out" | "wave" | "pocket"; /** Mirror the pose, light and all. */ flip?: boolean; /** Tip the head, in degrees. */ tip?: number; /** Lean the whole body. */ lean?: number;
  /** Markup in figure units (100 tall, feet at 0, 0), over the body. */ over?: string; /** Length of shadow thrown to the left on the floor. */ shadow?: number;
};
const HEAD = 0.5;
/** A hand hanging from the wrist, fingers down; `turn` in degrees. */
export const hand = (x: number, y: number, skin: string, turn = 0, s = 1) => group(path("M-1.9 -1.6 L1.9 -1.8 L2.4 1.6 L1.8 5 L0 5.6 L-1.6 4.6 L-2.2 1.6 Z", skin) + path("M-1.9 -1.6 L-0.4 -1.6 L-0.6 5.2 L-1.6 4.6 L-2.2 1.6 Z", sk(skin, 0.3)) + path("M1.8 -1.2 L3.8 1 L3.2 3.2 L1.8 1.8 Z", skin), x, y, s, turn);
/** A fist closed round something: three fingers and a thumb. */
export const grip = (x: number, y: number, skin: string, turn = 0, s = 1) => group(path("M-2.8 -2.6 Q0 -3.8 2.8 -2.6 L3 2.4 Q0 3.6 -2.8 2.4 Z", skin) + path("M-2.8 -2.6 L-1 -3.1 L-0.8 2.9 L-2.8 2.4 Z", sk(skin, 0.3)) + line("M-1.2 -1.4 H2.6 M-1.2 0.4 H2.8", sk(skin, 0.45), 0.45), x, y, s, turn);
export const handset = (x: number, y: number, s: number, turn: number, lit = true) => group(rect(-3.4, -6.4, 6.8, 12.8, P.ink, undefined, 1) + (lit ? rect(-2.7, -5.6, 5.4, 11, P.lamp) : ""), x, y, s, turn);

/** A grown-up in an overcoat, weight on one leg, feet at (x, y). */
export function figure(x: number, y: number, o: FigureOptions = {}): string {
  const coat = o.coat ?? P.navy, legs = o.legs ?? P.ink, skin = o.skin ?? P.fair, back = o.view === "back", side = o.view === "side", arm = o.arm ?? (o.bag ? "down" : "pocket"), w = o.build === "woman", s = (o.h ?? 90) / 100;
  const shadow = dk(coat, 0.44), fold = dk(coat, 0.26), light = lt(coat, 0.2);
  const lower = w && o.skirt
    ? path("M-7 -26 L-1.6 -26 L-3.4 -4 L-6 -4 Z", sk(skin, 0.4)) + path("M1.6 -26 L6.8 -26 L5.6 -4 L2.8 -4 Z", sk(skin, 0.14)) + shaded("M-10.6 -44 L10.4 -44 L12 -22 Q0 -18.6 -11.8 -21.4 Z", o.skirt, "M-14 -46 H-2 L-4 -18 H-14 Z")
    : shaded("M-9.6 -40 L-0.6 -40 L-3.6 -18 L-5 -3 L-10 -3 L-10.4 -18 Z", legs, "M-14 -42 L-5 -42 L-7 -18 L-7 0 H-14 Z") + shaded("M0 -40 L9.8 -40 L9 -18 L8.4 -3 L3.2 -3 L1.6 -18 Z", legs, "M-2 -42 L4 -42 L5 -18 L5 0 H-2 Z");
  const shoes = path("M-11.4 0 L-11 -3.4 L-9.4 -4.4 L-5 -4 L-3.8 0 Z M2.4 0 L2.8 -4 L8.4 -4.4 L10.6 -2.6 L11 0 Z", P.ink);
  const body = w ? "M-4 -85 L-10.4 -81.6 L-12 -74 L-9 -60 L-13 -31 Q0 -27.6 12.4 -32 L8.4 -60 L11.4 -76 L10 -83 L4 -86 Z"
    : o.build === "stout" ? "M-4 -85 L-12.6 -81 L-15.6 -70 L-16 -52 L-15 -31 Q0 -27 14.6 -32 L15.8 -54 L15 -72 L12 -82.6 L4 -86 Z"
      : "M-4 -85 L-12.4 -81 L-14.4 -74 L-12.2 -55 L-14 -30 Q0 -26.4 12.6 -31 L11.4 -55 L13.8 -76 L11.6 -83 L4 -86 Z";
  const farArm = path("M-11 -82 L-15.4 -78 L-17.4 -66 L-18.2 -54 L-14.4 -42 L-10.6 -43.4 L-12.6 -54 L-10.6 -68 Z", shadow) + hand(-12.4, -41.4, sk(skin, 0.3), -6);
  const sleeve = (d: string, crease: string) => path(d, light) + path(crease, fold);
  const near = arm === "phone" ? sleeve("M9.6 -83 L15 -78.6 L18 -65 L16.4 -59 L6 -62.6 L7 -67.4 L12.4 -66 L9 -74 Z", "M18 -65 L16.4 -59 L6 -62.6 L12 -63 Z") + (back ? "" : handset(3.6, -68, 0.9, -14) + grip(5.4, -65, skin, 60))
    : arm === "out" ? sleeve("M9 -83 L15 -79 L18.4 -68 L29 -63.4 L27.4 -58.4 L15 -61 L9 -70 Z", "M18.4 -68 L27.4 -58.4 L15 -61 Z") + grip(29.8, -60.4, skin, 100)
      : arm === "wave" ? sleeve("M8.6 -84 L14.6 -83 L20.4 -88 L22.4 -100 L27 -99 L26.4 -85 L16.4 -74 L10 -74 Z", "M20.4 -88 L26.4 -85 L16.4 -74 Z") + grip(25, -102, skin, 6, 1.1)
        : arm === "pocket" ? sleeve("M10 -83.4 L14.6 -79.6 L17.6 -66 L16.8 -57 L12 -49 L8 -51.6 L11.4 -58 L10 -70 Z", "M17.6 -66 L16.8 -57 L12 -49 L13 -58 Z") + path("M6.4 -53 L12.6 -50.4 L12 -48.6 L6 -51 Z", shadow)
          : sleeve("M10 -83.4 L15 -79.4 L17.4 -66 L19 -55 L21.4 -43.4 L17.2 -41.8 L13.4 -54 L10.4 -68 Z", "M17.4 -66 L19 -55 L13.4 -54 Z") + (o.bag ? grip(19.8, -39.6, skin, 20) : hand(19.6, -41.6, skin, -8));
  const bag = o.bag ? line("M16.4 -38.4 H23.6 M17 -38.4 V-23 M23 -38.4 V-23", P.ink, 1.1) + shaded("M12.6 -25 H27.4 Q29 -25 29 -23.4 V-3 H11 V-23.4 Q11 -25 12.6 -25 Z", o.bag, "M8 -28 H16 L14 0 H8 Z", 0.4) + rect(11, -17, 18, 1.4, dk(o.bag, 0.5)) + rect(11, -9, 18, 1.4, dk(o.bag, 0.5)) + path("M26 -24 H28 V-4 H26 Z", lt(o.bag, 0.25)) + oval(14, -1.6, 1.7, 1.7, P.ink) + oval(26, -1.6, 1.7, 1.7, P.ink) : "";
  const drape = path("M-20 -90 L-5 -90 L-7.6 -76 L-3.4 -62 L-7 -50 L-3 -36 L-6 -24 L-20 -24 Z", shadow) + path("M12 -72 L3 -63 L11 -66 Z M11.6 -55 L1 -52 L10 -48 Z M-7 -50 L3 -56 L-2 -47 Z", fold);
  const front = back ? path("M2 -47 L-0.4 -27 L3.8 -27.6 Z", shadow) + path("M-6.4 -84.6 L-4.6 -88.4 L5 -88.8 L6.6 -84.8 L3 -81.8 L-3.6 -81.6 Z", coat) + path("M-6.4 -84.6 L-4.6 -88.4 L-0.6 -88.6 L-2 -81.6 L-3.6 -81.6 Z", shadow)
    : side ? path("M9 -84 L6 -62 L8 -30 L12.6 -31 L11.4 -55 L13.8 -76 Z", light, 0.7) + path("M-3 -87 L6 -87 L8 -80 L2 -82 Z", o.scarf ?? fold)
      : path("M-4 -86 L0.6 -70 L5 -86 Z", o.scarf ?? P.cream) + path("M-4 -86 L-8 -81 L-5.6 -76 L-7 -74.6 L0.6 -61 L0.6 -70 Z", shadow) + path("M5 -86 L8.6 -82 L6.6 -77 L8 -75 L0.6 -61 L0.6 -70 Z", light) + line("M0.8 -61 L1.6 -30", shadow, 0.8) + oval(3.6, -56, 0.8, 0.8, shadow) + oval(3.9, -47, 0.8, 0.8, shadow);
  return (o.shadow ? path(`M${x - 10 * s} ${y} L${x + 10 * s} ${y} L${x + 6 * s - o.shadow} ${y + o.shadow * 0.4} L${x - 14 * s - o.shadow} ${y + o.shadow * 0.4} Z`, P.ink, 0.3) : "")
    + group(path("M-13 0 L12 0 L-4 2.4 L-26 2.4 Z", P.ink, 0.35) + lower + shoes + bag + farArm + path("M-3.4 -92 L3.4 -92 L4.6 -82 L-4.6 -82 Z", sk(skin, 0.34)) + path(body, coat) + clip(body, drape) + front + near
      + (o.scarf && !side ? path("M-5.6 -87 L0 -83.6 L6 -87.4 L6.6 -83 L2 -80 L3.4 -70 L-0.6 -69 L-1.6 -80 L-6.4 -82.6 Z", o.scarf) : "") + group(head(o), side ? 1.4 : 0.4, -92.2, HEAD, o.tip ?? 0) + (o.over ?? ""), x, y, o.flip ? -s : s, (o.lean ?? 0), s);
}

/** Someone sitting, facing right, knees and lap showing. (x, y) is the floor below their hips; the seat is 26 up. */
export function seated(x: number, y: number, o: FigureOptions = {}): string {
  const coat = o.coat ?? P.navy, legs = o.skirt ?? o.legs ?? P.ink, skin = o.skin ?? P.fair, s = (o.h ?? 90) / 100, front = o.view === "front";
  const body = o.build === "woman" ? "M-3 -66 L-10 -61 L-12 -46 L-10 -27 L10 -25 L12 -38 L9.6 -54 L6 -64 L2 -67 Z" : "M-3 -67 L-11.6 -61.6 L-14 -46 L-12 -26 L11 -24 L12.6 -38 L11.6 -55 L7 -65 L2 -68 Z";
  const shins = o.skirt ? path("M19 -16 L24.6 -16 L25 -3 L21 -3 Z", sk(skin, 0.14)) + path("M12 -16 L17.6 -16 L16.6 -3 L12.6 -3 Z", sk(skin, 0.4)) : shaded("M19 -30 L28 -28 L27.4 -3 L21.6 -3 Z", legs, "M16 -30 L22 -30 L24 0 H16 Z") + path("M10 -26 L18 -26 L17 -3 L11.4 -3 Z", dk(legs));
  return group(path("M-12 0 L32 0 L20 2.4 L-22 2.4 Z", P.ink, 0.3) + shins + path("M20.4 0 L20.8 -4 L27 -4.4 L33 -1.4 L33 0 Z M10.4 0 L10.8 -4 L16.6 -4.4 L21 -1.4 L21 0 Z", P.ink)
    + shaded(o.skirt ? "M-11 -35 L14 -37 L26 -34 L28.4 -28 L26.6 -14 L10 -13 L8 -23 L-11 -22 Z" : "M-11 -36 L12 -37 L25 -35.4 Q29.6 -33 28 -25 L-11 -22 Z", legs, "M-14 -28 L12 -29 L30 -26 V-10 H-14 Z")
    + path("M-3 -74 L3.6 -73 L4 -63 L-5 -64 Z", sk(skin, 0.34)) + shaded(body, coat, "M-18 -70 L-5 -70 L-8 -56 L-3 -44 L-7 -34 L-4 -20 L-18 -20 Z", 0.44) + shaded("M-12 -34 L11 -35 L17 -31 L16 -24 L-12 -21 Z", coat, "M-14 -29 L18 -28 V-18 H-14 Z")
    + (front ? path("M-2 -68 L3.4 -54 L6.6 -67 Z", o.scarf ?? P.cream) : path("M0 -68 L7 -66.6 L8 -60 L3 -62 Z", o.scarf ?? P.cream))
    + path("M-6 -62 L1 -61 L4.6 -50 L6 -42 L17 -42.6 L18 -37.6 L4 -35 L-2.6 -40 L-6.6 -52 Z", lt(coat, 0.18)) + path("M4.6 -50 L6 -42 L17 -42.6 L18 -37.6 L4 -35 L-2.6 -40 Z", dk(coat, 0.2)) + grip(19.6, -40, skin, 80)
    + group(head({ ...o, view: o.view ?? "side" }), 1.6, -76, HEAD, o.tip ?? 0) + (o.over ?? ""), x, y, o.flip ? -s : s, 0, s);
}

/** Someone kneeling in profile, facing right, leaning over something. (x, y) is the floor under the knee. */
export function kneeling(x: number, y: number, o: FigureOptions = {}): string {
  const coat = o.coat ?? P.navy, legs = o.legs ?? P.ink, skin = o.skin ?? P.fair, s = (o.h ?? 90) / 100;
  return group(path("M-28 0 L10 0 L4 2.4 L-36 2.4 Z", P.ink, 0.35) + shaded("M-9 -28 L-16 -12 L-27 -5 L-28 0 L7 0 Q10 -4 8 -10 L6 -26 Z", legs, "M-32 -30 L-6 -30 L-9 -12 L-16 2 H-32 Z")
    + path("M1 -62 L7.4 -60 L6 -50 L-2 -53 Z", sk(skin, 0.34)) + shaded("M-1 -57 L-10 -52 L-14.6 -40 L-13 -20 L9 -18 L11 -36 L9.4 -50 L6 -56 Z", coat, "M-18 -60 L-4 -60 L-8 -46 L-2 -34 L-7 -14 H-18 Z", 0.44) + path("M10 -36 L-1 -30 L9.4 -26 Z", dk(coat, 0.26)) + path("M2 -58 L8.6 -55 L9 -49 L3 -52 Z", o.scarf ?? lt(coat, 0.3))
    + path("M-4 -53 L3 -52 L10 -41 L21.6 -28.6 L18.6 -24.4 L5 -32 L-4 -43 Z", lt(coat, 0.16)) + path("M10 -41 L21.6 -28.6 L18.6 -24.4 L5 -32 Z", dk(coat, 0.18)) + hand(21.4, -25, skin, -48)
    + group(head({ ...o, view: o.view ?? "side" }), 6.4, -65, HEAD, o.tip ?? 24) + (o.over ?? ""), x, y, o.flip ? -s : s, 0, s);
}

/** Head and shoulders for large figures: the face centred on (0, 0), shoulders running down to y = 70. */
export function bust(x: number, y: number, scale: number, o: FigureOptions = {}): string {
  const coat = o.coat ?? P.navy, back = o.view === "back", w = o.build === "woman", skin = o.skin ?? P.fair, light = lt(coat, 0.18), shadow = dk(coat, 0.44);
  const body = w ? "M-5 15 L-16 20 L-20.6 32 L-22 72 L21 72 L19.6 34 L16 19 L5 14 Z" : "M-5 15 L-19 20.6 L-25 33 L-28 72 L28 72 L25.4 35 L20 19 L5 14 Z";
  return group(path("M-4.8 7 L4.8 7 L6 20 L-6 20 Z", back ? skin : sk(skin, 0.34)) + (back ? path("M-4.8 7 L0 7 L1.4 13 L-1 20 L-6 20 Z", sk(skin)) : "")
    + shaded(body, coat, back ? "M-32 12 L-6 12 L-10 26 L-3 36 L-9 48 L-4 74 L-32 74 Z" : "M-32 12 L-7 12 L-10 28 L-5 38 L-8 74 L-32 74 Z", 0.44) + path(w ? "M16 36 L6 46 L17 42 Z" : "M22 38 L9 46 L23 45 Z M-9 48 L3 41 L-3 52 Z", dk(coat, 0.24))
    + (back ? path("M-8.4 19 L-6.4 11.6 L6.4 11 L8.6 18.4 L3 22.6 L-4 22.8 Z", o.scarf ?? coat) + path("M-8.4 19 L-6.4 11.6 L-1 11.4 L-3 22.8 L-4 22.8 Z", o.scarf ? dk(o.scarf) : shadow) + line("M-8 19.4 L-4 23.2 L3 23 L8.6 18.8", shadow, 0.7)
      : path("M-5.4 14 L0.4 32 L6 13.6 L0 17 Z", o.scarf ?? P.cream) + path("M-5.4 14 L-11 20 L-7.6 26 L-10 28 L0 46 L0.4 32 Z", shadow) + path("M6 13.6 L11.4 19.4 L8.4 25.4 L10.8 27.6 L0 46 L0.4 32 Z", light))
    + group(head(o), 0, 0, 1, o.tip ?? 0) + (o.over ?? ""), x, y, o.flip ? -scale : scale, 0, scale);
}

/** Feathered wing, root at (0, 0), sweeping up and to the right. */
export const wing = (c: string = P.snow) => shaded("M0 6 Q2 -10 16 -19 Q22 -22 25 -17 Q27 -11 23 -7 Q27 -4 23 1 Q25 5 19 8 Q19 13 12 13 Q5 14 0 10 Z", c, "M-2 16 Q6 4 23 -5 L28 20 Z", 0.24)
  + line("M4 6 Q11 0 22 -6 M4 9 Q12 5 22 2 M5 11 Q11 9.6 18 8", dk(c, 0.42), 0.6, 0.6);
export const halo = (y = -22) => `<ellipse cx="0" cy="${y}" rx="9.4" ry="2.8" fill="none" stroke="${P.gold}" stroke-width="1.7"/><path d="M1 ${y + 2.8} Q8 ${y + 2.4} 9.4 ${y}" fill="none" stroke="${P.lamp}" stroke-width="1.7"/>`;
/** June: brown bob, tinsel halo, card wings. Head and shoulders, centred on her face, about 32 tall in the face. */
export const juneBust = (look: Look = "calm", costume = true, tip = 0) =>
  (costume ? group(wing(), 8, 22, 1.15) + group(wing(dk(P.snow, 0.18)), -8, 22, -1.15) : "")
  + path("M-3.4 9 L3.4 9 L4 19 L-4 19 Z", sk(P.fair, 0.3))
  + shaded("M-4 16 L-11.4 19.6 L-14.6 40 L14.6 40 L11.6 19 L4 15.6 Q0 19 -4 16 Z", costume ? P.cream : P.rose, "M-20 12 L-6 12 L-8 24 L-4 30 L-7 42 L-20 42 Z", 0.28)
  + group(head({ child: true, hair: P.brunette, style: "bob", look, extra: costume ? halo() : "" }), 0, 0, 1, tip);
/** A child in a robe, about four heads tall, feet at (x, y). */
export function child(x: number, y: number, o: HeadOptions & { h?: number; robe?: string; over?: string; wings?: boolean; flip?: boolean; tip?: number; arms?: "fold" | "up" } = {}): string {
  const robe = o.robe ?? P.cream, s = (o.h ?? 46) / 46, skin = o.skin ?? P.fair;
  return group((o.wings ? group(wing(), 3, -23, 0.52) + group(wing(dk(P.snow, 0.18)), -3, -23, -0.52) : "") + path("M-5.6 0.6 L-5.2 -2.6 L-1 -2.6 L-0.8 0.6 Z M0.8 0.6 L1.2 -2.6 L5 -2.6 L6.2 0.6 Z", P.umber)
    + shaded("M-3 -31 L-6.6 -28.6 L-6.4 -18 L-8.4 -2.6 L-3 -1.4 L1 -2.4 L8 -1.6 L6.6 -18 L6.8 -28.6 L3 -31 Z", robe, "M-12 -34 L-2.6 -34 L-4 -22 L-1.4 -12 L-3.6 2 L-12 2 Z", 0.36) + path("M3 -16 L4.6 -2 L2.4 -2.2 Z", dk(robe, 0.24))
    + (o.arms === "up" ? path("M4.6 -29.6 L10.6 -36 L13.4 -33.4 L6.6 -23 Z", lt(robe, 0.2)) + oval(12.8, -36, 1.6, 1.8, skin) + path("M-4.6 -29.6 L-10.6 -36 L-13.4 -33.4 L-6.6 -23 Z", dk(robe, 0.34)) + oval(-12.8, -36, 1.6, 1.8, sk(skin, 0.2))
      : path("M4 -29.4 L8.6 -26 L8.4 -20 L1.6 -15.6 L0.4 -18.6 L4.6 -21.6 Z", lt(robe, 0.16)) + path("M-4 -29.4 L-8.6 -26 L-8.4 -20 L-1.6 -15.6 L-0.4 -18.6 L-4.6 -21.6 Z", dk(robe, 0.46)) + oval(0.2, -17, 2, 1.7, sk(skin, 0.08)))
    + group(head({ child: true, ...o }), 0, -35.6, 0.38, o.tip ?? 0) + (o.over ?? ""), x, y, o.flip ? -s : s, 0, s);
}
/** Two loops of ribbon that hold the wings on, hanging loose from between them. */
export const straps = (x: number, y: number) => `<g fill="none" stroke="${P.brick}" stroke-width="1.1"><ellipse cx="${x - 2.4}" cy="${y + 6}" rx="1.9" ry="6"/><ellipse cx="${x + 2.4}" cy="${y + 7}" rx="1.9" ry="7"/></g>`;

/** You, seen from behind unless the scene turns you: ochre overcoat, dark hair, red case. */
export const you = (x: number, y: number, o: FigureOptions = {}) => figure(x, y, { view: "back", coat: P.gold, legs: P.night, hair: P.black, ...o });
export const SAM: FigureOptions = { coat: P.teal, legs: P.slate, hair: P.auburn, style: "bun", look: "tired", skin: P.fair, build: "woman" };

/** Chip: a tin wireless set with a lit face. Centred on (0, 0), 40 wide. */
export const chip = (x: number, y: number, scale = 1) => group(line("M0 -15 L0 -22", P.steel, 1.4) + oval(0, -23.4, 2.4, 2.4, P.red)
  + path("M-20 -16 L20 -16 L17 -12 L-17 -12 Z", lt(P.teal, 0.4)) + path("M20 -16 L20 14 L17 11 L17 -12 Z", lt(P.teal, 0.16)) + path("M-20 -16 L-20 14 L-17 11 L-17 -12 Z", dk(P.teal, 0.35)) + path("M-20 14 L20 14 L17 11 L-17 11 Z", dk(P.teal, 0.55)) + rect(-17, -12, 34, 23, P.teal)
  + rect(-13, -9.4, 26, 15, P.ink) + rect(-6.8, -6.4, 3, 5, P.lamp) + rect(3.8, -6.4, 3, 5, P.lamp) + line("M-4.4 2 H4.4", P.lamp, 1.4, undefined, "butt") + line("M-9 8.4 H4", dk(P.teal), 1) + oval(11, 8.4, 1.3, 1.3, P.gold), x, y, scale);

/** A phone 70×124 with `inner` drawn on its screen (60×106, origin at the screen's corner). */
export const phone = (inner: string, x: number, y: number, scale = 1, tilt = 0, screen: string = P.lamp) => group(
  rect(3, 3, 70, 124, P.ink, 0.35, 9) + rect(0, 0, 70, 124, P.ink, undefined, 9) + line("M69 10 L69 114", P.slate, 1) + group(clip("M3 0 h54 q3 0 3 3 v100 q0 3 -3 3 h-54 q-3 0 -3 -3 v-100 q0 -3 3 -3 Z", rect(0, 0, 60, 106, screen) + inner), 5, 9), x, y, scale, tilt);

/** Print the scene: paper margin, and the grain of ink on rough stock. */
export function svg(inner: string, label = "") {
  const id = `p${ids++}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="${label.replace(/"/g, "&quot;")}"><defs>`
    + `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.35" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.06  0 0 0 -2.6 1.55"/></filter></defs>`
    + `${inner}<rect width="320" height="180" filter="url(#${id})" opacity="0.17"/><path d="M0 0H320V180H0Z M5 5V175H315V5Z" fill="${P.cream}" fill-rule="evenodd"/></svg>`;
}
