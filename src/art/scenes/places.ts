import { type Art, box, bust, chip, clip, dk, fade, figure, glow, grip, group, head, juneBust, lettering, line, lt, mix, oval, P, path, phone, rect, seated, shaded, snowfall, you } from "../poster";
import { jet, parked, pineTree } from "../props";

/** San Francisco: glass wall, white trusses, bay and hills, low sun. `dim` leaves room for something in front. */
const hall = (dim = 0) => {
  const mullions = [46, 88, 130, 172, 214, 256, 298].map((x) => rect(x, 34, 1.6, 100, P.navy)).join("") + [58, 84, 110].map((y) => rect(0, y, 320, 1.1, P.navy, 0.8)).join("");
  // Lens-shaped trusses, deep in the middle, one behind another.
  const lens = (y: number, h: number, c: string, w: number) => {
    const top = (x: number) => y - h * (1 - ((x - 160) / 190) ** 2), low = (x: number) => y + h * 0.7 * (1 - ((x - 160) / 190) ** 2);
    const web = Array.from({ length: 13 }, (_, i) => { const x = -20 + i * 28; return `M${x} ${low(x).toFixed(1)} L${x + 14} ${top(x + 14).toFixed(1)} L${x + 28} ${low(x + 28).toFixed(1)}`; }).join(" ");
    return line(web, c, w * 0.5) + line(`M-30 ${y} Q160 ${y - h * 2} 350 ${y}`, c, w) + line(`M-30 ${y} Q160 ${y + h * 1.4} 350 ${y}`, c, w);
  };
  return fade([mix(P.sky, P.slate, 0.35), P.sky, P.cream, mix(P.cream, P.orange, 0.4)], 0, 0, 320, 122)
    + oval(236, 92, 13, 13, P.cream) + glow(236, 92, 74, P.lamp, 0.75)
    + path("M0 104 Q30 84 66 96 Q96 78 132 94 Q170 84 206 98 Q250 82 320 100 V124 H0 Z", mix(P.mist, P.plum, 0.35)) + path("M0 112 Q50 98 110 108 Q180 98 240 110 Q290 104 320 110 V126 H0 Z", mix(P.slate, P.plum, 0.3))
    + rect(0, 116, 320, 20, mix(P.tan, P.mist, 0.5)) + path("M196 116 L276 116 L300 136 L170 136 Z", P.lamp, 0.45)
    + jet(150, 126, 1.12, P.rust) + mullions
    + rect(0, 0, 320, 34, mix(P.cream, P.mist, 0.35)) + path("M0 0 H320 V12 Q160 40 0 12 Z", mix(P.slate, P.mist, 0.45)) + lens(12, 9, mix(P.steel, P.mist, 0.5), 1.8) + lens(19, 15, P.cream, 2.8)
    + rect(0, 34, 320, 3, P.navy)
    // Floor: polished, with the windows lying across it.
    + fade([mix(P.tan, P.cream, 0.35), P.tan, mix(P.wood, P.tan, 0.4)], 0, 134, 320, 46) + rect(0, 133, 320, 2.4, P.navy)
    + [[60, 20], [118, 64], [176, 108], [234, 152], [292, 196]].map(([a, b]) => path(`M${a} 135.4 L${a + 38} 135.4 L${b + 32} 180 L${b - 20} 180 Z`, P.cream, 0.42)).join("")
    + (dim ? rect(0, 0, 320, 180, P.night, dim) : "");
};
const rope = [232, 262, 292, 322].map((x, i) => (i ? line(`M${x - 30} 146 Q${x - 15} 157 ${x} 146`, P.brick, 2.2) : "") + rect(x - 1.1, 143, 2.2, 27, P.ink) + oval(x, 143, 2.2, 2.2, P.gold) + oval(x, 170, 5, 1.5, P.ink)).join("");

const sfo: Art = () => hall()
  + figure(252, 151, { h: 44, coat: P.teal, hair: P.gray, style: "bun", view: "back", build: "woman", skirt: P.wine, shadow: 34 }) + figure(268, 152, { h: 48, arm: "down", coat: P.plum, skin: P.brownSkin, hair: P.black, view: "back", shadow: 34 }) + rope
  + you(96, 171, { h: 126, bag: P.red, shadow: 74 });

const sfoCalls: Art = () => hall(0.45)
  // Work: the laptop, balanced on your case, with Chip on it.
  + shaded(box(26, 150, 104, 34), P.red, box(20, 146, 40, 40)) + rect(26, 160, 104, 2, dk(P.red, 0.5)) + rect(28, 74, 100, 70, P.ink, undefined, 4) + rect(32, 78, 92, 61, mix(P.sky, P.cream, 0.3)) + path("M32 78 H70 L40 139 H32 Z", P.cream, 0.3) + shaded("M20 144 H136 L140 152 H16 Z", P.steel, box(10, 148, 140, 8))
  + chip(78, 113, 1.3) + path("M78 68 L70 58 H88 Z", P.cream) + rect(24, 30, 112, 29, dk(P.paper, 0.35)) + rect(22, 28, 112, 29, P.cream) + rect(22, 28, 112, 4, P.teal) + lettering("QUICK SYNC?", 78, 48.6, 11.6, P.ink)
  // Home, ringing in your hand.
  + phone(rect(0, 0, 60, 106, lt(P.lamp, 0.4)) + path("M30 46 L-20 -20 H10 Z M30 46 L50 -20 H90 Z M30 46 L90 40 V80 Z M30 46 L-20 40 V80 Z", P.lamp) + group(juneBust("shout"), 30, 48, 1.2) + rect(0, 88, 60, 18, P.night) + oval(19, 97, 5.6, 5.6, P.sage) + oval(41, 97, 5.6, 5.6, P.red), 196, 16, 1.12, 5, P.lamp)
  + path("M250 180 L258 160 Q266 142 262 124 L270 118 Q280 128 280 146 L292 180 Z", P.fair) + path("M250 180 L258 160 Q266 142 262 124 L266 121 Q274 142 264 164 L262 180 Z", P.rose) + [118, 129, 140].map((y, i) => path(`M190 ${y} Q184 ${y + 5} 191 ${y + 9} L${203 - i} ${y + 9.6} L${204 - i} ${y + 1} Z`, P.fair) + path(`M190 ${y + 5} Q188 ${y + 8} 191 ${y + 9} L${203 - i} ${y + 9.6} L203 ${y + 6} Z`, P.rose)).join("") + path("M244 182 L250 168 L294 164 L306 182 Z", P.gold) + path("M244 182 L250 168 L264 167 L262 182 Z", dk(P.gold));

/** Row after row, seen from across the aisle; everyone faces forward, except the one talking to you. */
const cabin: Art = () => {
  const pane = (x: number) => `M${x} 46 q0 -16 13 -16 q13 0 13 16 v14 q0 16 -13 16 q-13 0 -13 -16 Z`;
  const win = (x: number) => path(`M${x - 5} 45 q0 -21 18 -21 q18 0 18 21 v16 q0 21 -18 21 q-18 0 -18 -21 Z`, mix(P.cream, P.tan, 0.2)) + path(`M${x - 5} 45 q0 -21 18 -21 l-3 5 q-10 3 -10 17 v14 q0 14 10 17 l3 5 q-18 0 -18 -21 Z`, dk(P.tan, 0.25))
    + clip(pane(x), fade([P.slate, P.sky, P.cream], x, 30, 26, 46) + path(`M${x - 2} 66 L${x + 6} 58 L${x + 12} 62 L${x + 20} 55 L${x + 30} 63 V80 H${x - 2} Z`, P.cream) + path(`M${x - 2} 71 L${x + 12} 66 L${x + 30} 70 V80 H${x - 2} Z`, mix(P.cream, P.orange, 0.4)));
  /** A seat from the side, facing right; x is the front of the backrest. */
  const seat = (x: number, y: number, s: number) => group(shaded("M-34 -64 Q-32 -72 -22 -71 Q-13 -70 -12 -60 L2 32 L-22 32 Z", P.navy, "M-38 -76 H-24 L-10 36 H-26 Z") + shaded("M-33 -56 Q-34 -73 -22 -72 Q-11 -71 -11 -54 L-14 -40 L-30 -40 Z", P.cream, "M-38 -76 H-25 L-22 -36 H-38 Z", 0.3) + rect(-8, 6, 40, 6, dk(P.navy, 0.3)), x, y, s);
  const rider = (x: number, y: number, s: number, o: object) => bust(x, y, s, { view: "side", look: "asleep", tip: 8, ...o });
  return fade([mix(P.tan, P.cream, 0.6), mix(P.tan, P.cream, 0.3), P.tan]) + path("M0 0 H320 V18 H0 Z", mix(P.cream, P.mist, 0.3)) + rect(0, 17, 320, 5, dk(P.tan, 0.4)) + [0, 82, 164, 246].map((x) => rect(x + 2, 3, 78, 12, mix(P.cream, P.mist, 0.12)) + rect(x + 34, 12, 14, 1.8, P.slate)).join("") + [16, 72, 128, 184, 240, 296].map(win).join("")
    + [[16, 28], [128, 28], [240, 28]].map(([x]) => path(`M${x} 82 L${x + 26} 82 L${x - 22} 180 H${x - 74} Z`, P.lamp, 0.3)).join("")
    // The window seats beyond, all full.
    + [18, 98, 262].map((x) => seat(x, 104, 0.74)).join("") + rider(30, 76, 0.72, { coat: P.rust, hair: P.gray, skin: P.fair }) + rider(110, 74, 0.72, { coat: P.teal, hair: P.auburn, style: "bun", build: "woman" }) + rider(274, 76, 0.72, { coat: P.olive, hair: P.black, skin: P.deep, look: "calm", tip: 0 })
    + seat(16, 144, 1.16) + rider(26, 104, 1.1, { coat: P.plum, skin: P.brownSkin, hair: P.black, style: "curly", build: "woman", tip: 14 })
    + seat(136, 146, 1.4) + bust(168, 80, 1.5, { coat: P.brick, hair: P.gray, glasses: true, look: "smile", tip: -3 }) + seat(284, 144, 1.16) + rider(300, 104, 1.1, { coat: P.pine, skin: P.deep, hat: P.teal, hair: P.black, tip: 12 })
    + path("M186 148 L262 148 L270 155 L180 155 Z", mix(P.steel, P.cream, 0.35)) + rect(180, 155, 90, 3.6, P.slate) + shaded(box(224, 140, 25, 8.6), P.teal, box(224, 140, 9, 9)) + line("M224 145 Q206 160 190 148 L128 160", P.ink, 1.5)
    // Your sleeve, and a phone that's nearly flat.
    + shaded("M22 182 Q56 160 90 152 L102 170 Q78 176 70 182 Z", P.gold, "M40 184 L100 164 L106 184 Z") + group(rect(-13, -24, 26, 48, P.ink, undefined, 3) + rect(-11, -20, 22, 40, P.night) + rect(-7, -6, 13, 8, P.cream) + rect(6, -3.6, 1.6, 3.4, P.cream) + rect(-5.6, -4.6, 2.6, 5.2, P.red), 121, 144, 1, -10)
    + path("M88 153 L102 146 L112 150 L110 158 L118 162 L116 168 L100 171 Z", P.fair) + path("M94 164 L116 164 L116 168 L100 171 Z", P.rose) + [146, 153, 160].map((y, i) => path(`M${130 - i} ${y} l7 -1 q3 3 0 6 l-7 0.8 Z`, P.fair)).join("");
};

/** Chicago: the neon tunnel, straight down the middle. */
const ord: Art = () => {
  const V = [160, 74] as const;
  const at = (x: number, y: number, t: number): [number, number] => [V[0] + (x - V[0]) * t, V[1] + (y - V[1]) * t];
  const quad = (pts: [number, number][], c: string, a?: number) => path("M" + pts.map((q) => q.map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z", c, a);
  const depth = [1.3, 0.92, 0.67, 0.49, 0.36, 0.265, 0.195, 0.145];
  const hues = [P.wine, P.brick, P.rust, P.orange, P.gold, P.sage, P.teal, P.sea];
  const walls = depth.slice(0, -1).map((t, i) => {
    const u = depth[i + 1], c = hues[i % 8], l = mix(c, P.cream, 0.42);
    return quad([at(-34, -4, t), at(-34, -4, u), at(-34, 170, u), at(-34, 170, t)], mix(l, P.night, 0.12)) + quad([at(354, -4, t), at(354, -4, u), at(354, 170, u), at(354, 170, t)], l)
      + quad([at(354, -4, u * 1.05), at(354, -4, u), at(354, 170, u), at(354, 170, u * 1.05)], P.night) + quad([at(-34, -4, u * 1.05), at(-34, -4, u), at(-34, 170, u), at(-34, 170, u * 1.05)], P.night);
  }).join("");
  const neon = [[-10, P.red], [44, P.orange], [98, P.gold], [152, P.cream], [206, P.sage], [260, mix(P.teal, P.sky, 0.45)], [314, mix(P.plum, P.rose, 0.5)]] as const;
  const tubes = neon.map(([x, c]) => depth.slice(0, -1).map((t, i) => {
    const [a, b] = at(x + (i % 2 ? 34 : -20), -34, t), [p, q] = at(x + (i % 2 ? -20 : 34), -34, depth[i + 1]);
    const d = `M${a.toFixed(1)} ${b.toFixed(1)} L${p.toFixed(1)} ${q.toFixed(1)}`;
    return line(d, c, 9 * t, 0.28) + line(d, lt(c, 0.25), 3.6 * t);
  }).join("")).join("");
  const steps = Array.from({ length: 15 }, (_, i) => 1.25 * 0.84 ** i);
  const belt = (l: number, r: number) => quad([at(l, 200, 1.2), at(r, 200, 1.2), at(r, 200, 0.12), at(l, 200, 0.12)], mix(P.steel, P.plum, 0.35)) + steps.map((t) => line(`M${at(l, 200, t).join(" ")} L${at(r, 200, t).join(" ")}`, P.night, 1.2 * t, 0.55)).join("")
    + [l, r].map((x) => quad([at(x - 7, 172, 1.2), at(x + 7, 172, 1.2), at(x + 7, 172, 0.12), at(x - 7, 172, 0.12)], x === l ? dk(P.steel) : P.steel)).join("");
  return rect(0, 0, 320, 180, P.night) + walls + quad([at(-40, -40, 1.4), at(360, -40, 1.4), at(354, -4, 0.145), at(-34, -4, 0.145)], P.ink) + quad([at(-34, -4, 1.4), at(354, -4, 1.4), at(354, -4, 0.145), at(-34, -4, 0.145)], P.ink) + tubes
    + quad([at(-34, 200, 1.4), at(354, 200, 1.4), at(354, 170, 0.12), at(-34, 170, 0.12)], mix(P.plum, P.ink, 0.35)) + quad([at(148, 200, 1.3), at(172, 200, 1.3), at(172, 200, 0.12), at(148, 200, 0.12)], P.lamp, 0.55)
    + belt(8, 126) + belt(194, 312)
    + glow(160, 74, 46, P.cream, 0.95) + figure(141, 98, { h: 24, coat: P.pine, view: "back" }) + figure(186, 104, { h: 31, coat: P.brick, view: "back", hair: P.gray })
    + you(88, 176, { h: 122, arm: "wave", over: group(phoneSmall(), 25.6, -110, 0.2, 6) + grip(25.4, -101, P.fair, 6, 1.25) })
    + figure(236, 176, { h: 122, coat: P.navy, legs: P.night, build: "stout", skin: P.brownSkin, hair: P.gray, look: "smile", scarf: P.red, moustache: P.cream, arm: "out", flip: true, tip: 5, extra: cap(), over: beef() });
};
const phoneSmall = () => rect(-26, -46, 52, 92, P.ink, undefined, 7) + rect(-22, -40, 44, 78, P.lamp) + clip(box(-22, -40, 44, 78), group(juneBust("calm"), 0, 4, 0.95));
/** A transit driver's cap. */
const cap = () => shaded("M-13 -9 Q-15 -20 -9 -22 Q0 -25 9 -22 Q15 -20 13 -9 Q0 -13 -13 -9 Z", P.navy, "M-16 -26 L-2 -26 L-4 -8 L-16 -6 Z") + path("M-12 -8.6 Q0 -13 12 -8.6 L12.4 -5 Q0 -10 -12.4 -5 Z", P.ink) + oval(0, -16, 2.4, 2.4, P.gold);
/** An Italian beef: a long split roll, wet, with peppers. */
const beef = () => group(shaded("M-17 0 L17 0 L14 5 L-14 5 Z", P.cream, box(-18, 0, 12, 7)) + shaded("M-16 0 Q-17 -5 -11 -5.4 L12 -5.4 Q17 -5 16 0 Z", P.tan, "M-18 -7 H-8 L-6 1 H-18 Z") + path("M-13 -5 L-9 -7.4 L-4 -6 L1 -8 L6 -6 L11 -7.4 L13 -5 L9 -3.4 L3 -4.6 L-4 -3.2 L-9 -4.6 Z", P.brick) + path("M-6 -7 l4 0.6 l-2 1.6 Z M5 -7 l4 0.4 l-3 1.6 Z", P.sage), 31, -64) + grip(29, -58.4, P.brownSkin, 96, 1.1);

/** Detroit: the long white vault, the red tram overhead. */
const dtw: Art = () => {
  const ribs = Array.from({ length: 9 }, (_, i) => { const t = 1.24 * 0.74 ** i; return `<ellipse cx="${204 - 0 * t}" cy="86" rx="${(190 * t).toFixed(1)}" ry="${(104 * t).toFixed(1)}" fill="${mix(i % 2 ? P.cream : P.pale, P.sky, 0.06 * i)}"/>` + `<ellipse cx="204" cy="86" rx="${(190 * t).toFixed(1)}" ry="${(104 * t).toFixed(1)}" fill="none" stroke="${P.mist}" stroke-width="${(3.4 * t).toFixed(1)}"/>`; }).join("");
  const far = (x: number, y: number, t: number) => `${(204 + (x - 204) * t).toFixed(1)} ${(86 + (y - 86) * t).toFixed(1)}`;
  const strip = (x: number, y0: number, y1: number, c: string, near = 1.5, end = 0.06) => path(`M${far(x, y0, near)} L${far(x, y0, end)} L${far(x, y1, end)} L${far(x, y1, near)} Z`, c);
  const panes = Array.from({ length: 9 }, (_, i) => { const t = 1.35 * 0.76 ** i; return `M${far(352, 40, t)} L${far(352, 120, t)}`; }).join(" ");
  const windows = Array.from({ length: 7 }, (_, i) => { const a = 1.0 * 0.72 ** i, b = a * 0.8; return path(`M${far(56, 36, a)} L${far(56, 36, b)} L${far(56, 58, b)} L${far(56, 58, a)} Z`, i % 2 ? P.lamp : lt(P.lamp, 0.4)); }).join("");
  return rect(0, 0, 320, 180, P.mist) + ribs
    + strip(352, 40, 120, mix(P.sky, P.snow, 0.4)) + line(panes, P.slate, 1.4) + strip(352, 116, 126, P.slate)
    + path(`M${far(-60, 200, 1.5)} L${far(470, 200, 1.5)} L${far(330, 122, 0.06)} L${far(60, 122, 0.06)} Z`, mix(P.tan, P.cream, 0.35)) + path("M206 92 L320 132 L320 180 L176 180 Z", P.cream, 0.55)
    // Below the track: gates, and the columns that carry it.
    + strip(48, 84, 150, mix(P.pale, P.slate, 0.35), 1.5) + Array.from({ length: 7 }, (_, i) => { const a = 1.25 * 0.72 ** i, b = a * 0.84; return path(`M${far(48, 96, a)} L${far(48, 96, b)} L${far(48, 134, b)} L${far(48, 134, a)} Z`, lt(P.lamp, 0.2)); }).join("")
    + path(`M${far(-40, 76, 1.4)} L${far(56, 72, 0.06)} L${far(56, 78, 0.06)} L${far(56, 92, 1.0)} L-20 100 Z`, P.slate) + path(`M0 100 L${far(56, 92, 1)} L${far(56, 84, 0.3)} L0 88 Z`, dk(P.slate, 0.35)) + [1.02, 0.72, 0.52, 0.37, 0.27].map((a) => path(`M${far(60, 86, a)} L${far(68, 86, a)} L${far(68, 150, a)} L${far(60, 150, a)} Z`, P.cream) + path(`M${far(60, 86, a)} L${far(63.4, 86, a)} L${far(63.4, 150, a)} L${far(60, 150, a)} Z`, P.slate)).join("")
    + strip(56, 22, 74, P.brick, 1.0) + windows + strip(56, 62, 65, P.cream, 1.0)
    + shaded("M2 18 Q2 12 10 12 L48 12 Q56 14 56 22 L56 74 Q56 80 50 80 L8 80 Q2 80 2 74 Z", P.red, "M-2 8 h16 l-4 76 h-14 Z") + shaded("M8 24 Q8 20 12 20 L46 20 Q50 20 50 24 L49 50 L9 50 Z", P.night, "M8 18 L34 18 L20 52 L6 52 Z", 0.4) + line("M36 24 L28 46 M41 24 L34 46", P.sky, 1.6, 0.5) + rect(8, 54, 42, 3, P.cream) + oval(13, 67, 3.4, 3.4, P.lamp) + oval(45, 67, 3.4, 3.4, P.lamp) + rect(4, 80, 50, 6, P.ink)
    + figure(190, 108, { h: 27, coat: P.navy, view: "back" }) + figure(222, 112, { h: 32, coat: P.rust, view: "back", bag: P.teal }) + figure(171, 113, { h: 33, coat: P.pine, view: "back", hair: P.auburn, style: "bob" })
    // Ms. Loretta, her hat, and the box it came in.
    + bench(214, 171, 100) + seated(248, 173, { h: 122, coat: P.plum, skirt: P.plum, build: "woman", skin: P.dark, hair: P.gray, style: "curly", glasses: true, look: "smile", view: "front", scarf: P.gold, extra: sundayHat(), tip: 4, over: group(path("M-7 -7.6 L6 -9 L8 5 L-5.4 6.4 Z", P.cream) + line("M-4.6 -5 L4.4 -6 M-4.2 -2 L4.8 -3 M-3.8 1 L3 0.4", P.ink, 0.6), 19, -45.6) + grip(20, -39.6, P.dark, 80) })
    + hatBox(300, 149) + you(118, 176, { h: 120, arm: "phone", shadow: 54, tip: 6 }) + parked(148, 174);
};
const bench = (x: number, y: number, w: number) => rect(x, y - 42, w, 22, dk(P.sea, 0.2), undefined, 3) + rect(x, y - 24, w, 7, P.sea, undefined, 2) + rect(x + 6, y - 17, 3, 17, P.ink) + rect(x + w - 9, y - 17, 3, 17, P.ink);
const sundayHat = () => shaded("M-9.6 -11 Q-10.4 -23 0 -23.6 Q10.4 -23 9.6 -11 Z", P.plum, "M-12 -26 L-1 -26 Q-4 -18 -3 -9 L-12 -9 Z") + path("M-19 -8.4 Q0 -19 19 -9.6 Q10 -8 0 -9.6 Q-10 -10 -19 -8.4 Z", lt(P.plum, 0.18)) + path("M-9.8 -12 Q0 -16 9.8 -12 L9.6 -15.4 Q0 -19 -9.8 -15.4 Z", P.gold) + oval(8, -16, 3.2, 3.2, P.red);
const hatBox = (x: number, y: number) => shaded(`M${x - 14} ${y - 13} h28 v17 q-14 5 -28 0 Z`, P.rose, box(x - 14, y - 14, 10, 24)) + oval(x, y - 13, 15, 3.8, lt(P.rose, 0.35)) + rect(x - 2, y - 15, 4, 21, P.wine);

/** Atlanta: the Plane Train under the city, and the long way up to daylight. */
const atl: Art = () => {
  const win = (x: number, w: number) => rect(x, 61, w, 30, P.lamp, undefined, 3) + path(`M${x + w * 0.45} 61 L${x + w * 0.7} 61 L${x + w * 0.35} 91 L${x + w * 0.1} 91 Z`, P.cream, 0.6);
  const rider = (x: number, o: object) => group(head({ view: "side", ...o }), x, 77, 0.62) + path(`M${x - 11} 91 Q${x - 9} 85 ${x} 85 Q${x + 8} 85 ${x + 10} 91 Z`, P.slate);
  const sign = rect(22, 13, 176, 23, P.ink) + rect(22, 13, 26, 23, P.gold) + [..."TABCDEF"].map((c, i) => lettering(c, 35 + i * 24.6, 30, 15, i ? P.cream : P.ink, "middle", 0)).join("");
  const stair = Array.from({ length: 14 }, (_, i) => rect(212 + i * 9, 164 - i * 9.4, 26, 3.4, lt(P.steel, 0.3)) + rect(212 + i * 9, 167.4 - i * 9.4, 26, 6.4, dk(P.steel, 0.35))).join("");
  return fade([P.night, P.navy, P.slate]) + Array.from({ length: 6 }, (_, i) => rect(i * 40 - 6, 0, 26, 4.4, P.lamp, 0.9)).join("")
    + path("M210 0 H320 V92 L262 150 H210 Z", mix(P.navy, P.slate, 0.4)) + glow(320, 26, 110, P.lamp, 0.95) + path("M320 0 V60 L236 142 L214 142 L298 0 Z", P.cream, 0.28)
    // Train: a long streamlined car with its doors open.
    + shaded("M-6 48 L186 48 Q212 50 220 88 L223 122 Q223 132 212 132 L-6 132 Z", P.cream, "M-8 104 L230 104 L230 140 L-8 140 Z", 0.24) + path("M-6 48 L186 48 Q199 49 207 58 L-6 56 Z", lt(P.cream, 0.6)) + rect(-6, 106, 226, 7, P.rust) + rect(-6, 115, 227, 2.4, P.gold)
    + shaded("M190 60 L197 60 Q208 66 212 92 L190 92 Z", P.night, "M188 58 L196 58 L206 94 L188 94 Z", 0.4) + oval(215, 122, 3, 2.6, P.lamp) + glow(215, 122, 16, P.lamp, 0.6)
    + win(4, 40) + rider(24, { skin: P.brownSkin, hair: P.gray, style: "bun" }) + win(50, 14) + win(166, 18)
    + rect(70, 53, 90, 79, dk(P.steel)) + fade([P.lamp, lt(P.lamp, 0.5)], 82, 55, 66, 77) + rect(70, 55, 12, 77, P.steel) + rect(72.6, 62, 6.6, 30, P.navy) + rect(148, 55, 12, 77, mix(P.steel, P.cream, 0.3)) + rect(150.6, 62, 6.6, 30, P.navy) + rect(133, 55, 1.8, 77, P.steel)
    + rect(0, 132, 320, 3.4, P.gold) + fade([mix(P.slate, P.navy, 0.3), P.night], 0, 135.4, 320, 45) + path("M82 135.4 L148 135.4 L176 180 L50 180 Z", P.lamp, 0.5)
    // Escalator.
    + path("M206 172 L322 52 V94 L246 172 Z", dk(P.steel, 0.5)) + stair + path("M196 172 Q190 158 204 146 L322 26 V38 L212 152 Q206 158 210 172 Z", P.ink) + path("M250 176 Q246 164 256 154 L322 88 V97 L264 156 Q258 164 262 176 Z", P.ink)
    + figure(254, 133, { h: 58, coat: P.teal, view: "back", hair: P.auburn, style: "bob" }) + figure(289, 98, { h: 56, coat: P.brick, view: "back", hair: P.black, skin: P.deep })
    + stroked("M46 0 V13 M174 0 V13") + sign
    // Cedric, on the phone, with an empty chair.
    + figure(97, 133, { h: 74, coat: P.rust, view: "side", hair: P.black, skin: P.brownSkin, arm: "down" }) + figure(118, 133, { h: 70, coat: P.olive, build: "woman", skirt: P.umber, hair: P.brunette, style: "bob" })
    + figure(74, 174, { h: 112, coat: P.navy, legs: P.ink, skin: P.deep, hair: P.gray, beard: P.gray, look: "smile", arm: "phone", scarf: P.gold, tip: 5 }) + group(wheelchair(0, 0, 1.25), 36, 175, -1) + grip(56.6, 124.6, P.deep, 90, 1.2) + you(158, 177, { h: 122, bag: P.red });
};
const stroked = (d: string) => line(d, P.ink, 2.4);
const wheelchair = (x: number, y: number, s: number) => group(oval(2, 0, 22, 2, P.ink, 0.35) + line("M-12 -39 L-17 -41 M-10 -39 L-8 -13 L13 -13 L17 -2 L22 -2", P.steel, 2) + shaded("M-13 -37 L-6 -37 L-3 -15 L-10 -15 Z", P.brick, box(-14, -38, 4, 24)) + rect(-8, -18.6, 22, 5, P.brick) + line("M-9 -26 L9 -26 L11 -18", P.steel, 1.8)
  + `<circle cx="-3" cy="-11.6" r="11" fill="none" stroke="${P.ink}" stroke-width="2.4"/><circle cx="-3" cy="-11.6" r="9.2" fill="none" stroke="${P.steel}" stroke-width="0.8"/>` + line("M-14 -11.6 H8 M-3 -22.6 V-0.6 M-10.8 -19.4 L4.8 -3.8 M4.8 -19.4 L-10.8 -3.8", P.steel, 0.5) + oval(14, -3, 3, 3, P.ink), x, y, s);

/** Buffalo: the sweeping roof, and Gus's plow throwing snow. */
const buf: Art = () => {
  const wall = "M-6 98 L-6 82 Q104 80 196 36 L190 120 L-6 120 Z";
  const roof = shaded("M-6 74 Q126 70 262 6 Q196 62 -6 87 Z", P.pale, "M-6 82 Q130 78 262 6 Q196 62 -6 90 Z", 0.4) + path("M-6 71 Q122 68 262 6 Q170 60 -6 78 Z", P.snow);
  const truck = group(oval(64, 1, 84, 4, P.ink, 0.35)
    + path("M0 -36 Q14 -50 30 -43 Q42 -48 52 -36 Z", P.snow) + shaded("M0 -36 L54 -36 L54 -8 L0 -8 Z", P.rust, box(0, -18, 54, 12)) + shaded("M52 -8 L52 -60 Q53 -66 60 -66 L82 -66 Q89 -66 92 -59 L102 -38 L122 -34 Q130 -32 130 -24 L130 -8 Z", P.rust, "M50 -20 L132 -20 L132 -4 L50 -4 Z") + path("M60 -66 L82 -66 Q89 -66 92 -59 L102 -38 L122 -34 L96 -36 L86 -60 L56 -62 Z", lt(P.rust, 0.42)) + path("M50 -65 Q72 -76 92 -65 Z", P.snow)
    + fade([P.lamp, P.gold], 58, -60, 1, 1).slice(0, 0) + path("M58 -60 L82 -60 Q85 -60 87 -56 L95 -38 L58 -38 Z", P.lamp)
    + clip("M58 -60 L82 -60 Q85 -60 87 -56 L95 -38 L58 -38 Z", group(head({ view: "side", skin: P.deep, beard: P.gray, hat: P.navy, hair: P.gray }), 74, -46, 0.62) + path("M60 -36 Q64 -42 74 -40 Q86 -42 90 -34 Z", P.wine))
    + line("M56 -38 H96", P.ink, 1.4) + oval(127, -24, 3, 3.6, P.cream) + line("M126 -13 L146 -13", P.ink, 4)
    + shaded("M150 -40 Q168 -16 156 6 L142 6 Q154 -16 138 -40 Z", P.gold, "M136 -42 L146 -42 Q158 -16 148 8 L136 8 Z")
    + [24, 106].map((x) => oval(x, -10, 11.4, 11.4, P.ink) + oval(x, -10, 5, 5, P.steel) + path(`M${x - 5} -10 a5 5 0 0 1 5 -5 v10 a5 5 0 0 1 -5 -5 Z`, dk(P.steel))).join(""), 34, 165, 1.02);
  return fade([P.night, P.navy, P.plum, P.rose, mix(P.rose, P.lamp, 0.5)], 0, 0, 320, 122)
    + path("M0 26 Q60 12 120 22 Q70 32 0 36 Z M200 58 Q270 46 320 54 V64 Q260 68 200 58 Z", P.night, 0.35)
    + glow(120, 100, 120, P.lamp, 0.55) + path(wall, P.lamp) + clip(wall, path("M-6 104 Q100 102 194 86 V122 H-6 Z", P.gold) + [14, 38, 62, 87, 112, 138, 164].map((x) => rect(x, 30, 1.8, 92, P.brown)).join("") + line("M-6 101 Q100 98 194 72", P.brown, 1.8)) + roof
    + rect(-6, 118, 332, 26, P.navy) + path("M-6 118 Q50 109 110 116 Q190 108 326 117 V122 H-6 Z", P.snow) + rect(232, 78, 1.8, 38, P.ink) + rect(290, 78, 1.8, 38, P.ink) + rect(222, 70, 80, 17, P.sea) + rect(222, 84.6, 80, 2.4, P.lamp) + lettering("BUFFALO", 262, 82, 11, P.cream, "middle", 0.12)
    + path("M-6 146 Q50 124 118 136 Q200 126 326 132 V182 H-6 Z", P.snowShade) + path("M-6 150 Q80 134 160 144 Q240 134 326 142 V182 H-6 Z", mix(P.snow, P.rose, 0.16))
    // Somebody digging out a car that isn't theirs.
    + group(shaded("M-34 0 L-32 -13 Q-24 -15 -19 -24 Q0 -30 17 -24 Q22 -15 33 -13 L35 0 Z", P.sea, box(-36, -8, 74, 10)) + path("M-16 -15 L-12 -22 Q0 -26 12 -22 L16 -15 Z", P.night) + path("M-22 -23 Q0 -40 20 -23 Q0 -30 -22 -23 Z", P.snow) + path("M-46 4 Q-34 -10 -18 -5 Q2 -12 18 -4 Q34 -10 46 4 Z", P.snow), 278, 146)
    + figure(248, 154, { h: 54, coat: P.olive, hat: P.red, skin: P.deep, view: "side", lean: 8, arm: "out", over: line("M14 -72 L48 -44", P.wood, 2) + path("M44 -50 L56 -42 L50 -33 L40 -41 Z", P.steel) })
    + path("M-6 160 Q160 150 326 158 V182 H-6 Z", mix(P.snowShade, P.navy, 0.18)) + glow(208, 142, 60, P.lamp, 0.5, 26) + truck + glow(108, 92, 34, P.orange, 0.85) + path("M102 99 Q102 90 108 90 Q114 90 114 99 Z", P.orange)
    + path("M184 174 L190 150 Q194 128 214 126 Q230 126 232 138 Q222 132 214 139 Q209 146 216 152 Q226 160 240 168 L244 174 Z", P.snow) + path("M190 174 Q190 146 208 140 Q203 150 212 157 Q220 164 230 174 Z", P.snowShade) + [[222, 120, 2], [234, 126, 1.6], [240, 138, 2.2], [230, 146, 1.4], [212, 118, 1.4]].map(([x, y, r]) => oval(x, y, r, r, P.snow)).join("")
    + path("M-6 172 Q90 162 170 170 Q250 164 326 170 V186 H-6 Z", P.snow) + snowfall(56, 7, 0, 0, 216, 180) + snowfall(16, 9, 216, 0, 104, 62) + snowfall(16, 5, 216, 94, 104, 80);
};

/** Traverse City: a lodge of an airport, lit by its own fire. */
const tvc: Art = () => {
  const stones = [[124, 0, 24, 13], [150, 0, 20, 11], [172, 0, 24, 14], [122, 15, 18, 13], [142, 13, 26, 14], [170, 16, 26, 12], [124, 30, 26, 14], [152, 29, 18, 14], [172, 30, 24, 14], [110, 62, 20, 15], [132, 58, 0, 0], [108, 79, 22, 15], [110, 96, 18, 16], [108, 114, 22, 16], [190, 62, 20, 14], [192, 78, 20, 17], [190, 97, 22, 15], [192, 114, 20, 16], [132, 62, 18, 8], [152, 62, 18, 8], [172, 62, 16, 8]]
    .map(([x, y, w, h], i) => (w ? shaded(`M${x + 3} ${y} h${w - 6} q3 0 3 3 v${h - 6} q0 3 -3 3 h${6 - w} q-3 0 -3 -3 v${6 - h} q0 -3 3 -3 Z`, [mix(P.tan, P.steel, 0.5), mix(P.steel, P.cream, 0.2), mix(P.wood, P.steel, 0.55)][i % 3], box(x, y + h * 0.6, w, h * 0.5), 0.3) : "")).join("");
  const windowAt = (x: number) => rect(x - 3, 47, 62, 48, P.umber) + clip(box(x, 50, 56, 42), fade([P.navy, P.slate, P.mist], x, 50, 56, 42) + pineTree(x + 14, 92, 0.72) + pineTree(x + 42, 92, 0.9) + path(`M${x} 86 Q${x + 28} 80 ${x + 56} 86 V92 H${x} Z`, P.snow) + snowfall(16, x, x, 50, 56, 42)) + rect(x + 27, 50, 2, 42, P.umber) + rect(x, 70, 56, 2, P.umber);
  return fade([P.umber, P.brown, P.wood, P.brown]) + Array.from({ length: 21 }, (_, i) => rect(i * 16, 0, 0.8, 134, P.umber, 0.55)).join("")
    + glow(160, 112, 170, P.orange, 0.7) + windowAt(34) + windowAt(232)
    + path("M106 0 H214 V60 H106 Z", dk(P.steel, 0.55)) + path("M102 58 H218 V134 H102 Z", dk(P.steel, 0.55)) + stones
    + rect(98, 54, 124, 7.6, P.umber) + rect(98, 54, 124, 2.4, P.wood) + path("M98 61 Q114 70 130 62 Q146 71 160 62 Q176 71 190 62 Q206 70 222 61 L222 65 Q206 75 190 66 Q176 76 160 66 Q146 76 130 66 Q114 75 98 65 Z", P.pine) + [114, 146, 176, 206].map((x) => oval(x, 71, 1.8, 1.8, P.red)).join("")
    + path("M130 134 V96 Q130 74 160 74 Q190 74 190 96 V134 Z", P.ink) + glow(160, 118, 40, P.orange, 1)
    + path("M138 131 Q134 112 147 102 Q147 111 153 109 Q151 92 164 82 Q163 97 172 102 Q174 97 173 93 Q185 108 181 131 Z", P.orange) + path("M146 131 Q143 118 153 112 Q155 118 159 114 Q159 104 165 98 Q166 110 172 116 Q177 123 173 131 Z", P.lamp) + shaded("M136 129 h48 v6 h-48 Z", P.brown, box(136, 132, 48, 4))
    + path("M-4 -4 L20 -4 L112 40 L112 50 Z M324 -4 L300 -4 L208 40 L208 50 Z", P.umber) + path("M20 -4 L112 40 L112 43 L12 -4 Z M300 -4 L208 40 L208 43 L308 -4 Z", P.wood)
    + fade([mix(P.wood, P.orange, 0.35), P.brown, P.umber], 0, 134, 320, 46) + path("M126 135 H194 L236 180 H84 Z", P.lamp, 0.38)
    + you(66, 178, { h: 122, bag: P.red })
    // Euchre: three hands, and a pie nobody has to be asked about.
    + bust(247, 100, 0.86, { coat: P.olive, hair: P.gray, beard: P.gray, look: "down", tip: 4 })
    + seated(200, 176, { h: 108, coat: P.brick, skirt: P.brown, build: "woman", hair: P.gray, style: "bun", glasses: true, look: "down", tip: 10, over: hand3(20, -45) }) + seated(298, 176, { h: 108, coat: P.navy, legs: P.umber, skin: P.brownSkin, hair: P.black, flip: true, look: "down", tip: 10, over: hand3(20, -45) })
    + hand3(247, 139, 1.1) + path("M218 141 H278 L286 149 H210 Z", lt(P.wood, 0.25)) + rect(210, 149, 76, 4, P.brown) + path("M244 153 H252 L254 176 H242 Z", P.umber) + path("M232 178 L248 172 L264 178 Z", P.umber)
    + rect(222, 144, 6, 2.6, P.cream) + rect(230, 142.4, 6, 2.6, P.cream) + oval(262, 145, 13, 3.2, P.steel) + shaded("M250 144 Q250 137.6 262 137.6 Q274 137.6 274 144 Q262 147.6 250 144 Z", P.tan, box(248, 134, 9, 14)) + line("M254 143 L262 138.4 M259 145 L268 139 M266 145 L272 141 M255 139.6 L265 145 M261 138.2 L271 143.6", P.red, 1.1);
};
/** A fan of cards. */
const hand3 = (x: number, y: number, s = 1) => group([-28, -6, 16, 36].map((a) => group(rect(-2.2, -9, 5.4, 8.6, P.cream) + rect(-2.2, -9, 0.7, 8.6, P.steel) + oval(0.8, -6, 0.9, 0.9, a % 4 ? P.ink : P.red), 0, 0, 1, a)).join(""), x, y, s);

export const art: Record<string, Art> = { sfo, "sfo-calls": sfoCalls, cabin, ord, dtw, atl, buf, tvc };
