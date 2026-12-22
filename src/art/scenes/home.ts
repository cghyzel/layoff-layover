import { type Art, chip, dk, fade, glow, group, head, juneBust, lettering, line, lt, mix, oval, P, path, rect, shaded, clip, box } from "../poster";
import { pineTree } from "../props";

type Point = [number, number];
/** Albers equal-area, the projection US maps usually use, so the shape is the familiar one. Takes [lon, lat]. */
const RAD = Math.PI / 180;
const N = (Math.sin(29.5 * RAD) + Math.sin(45.5 * RAD)) / 2;
const F = Math.cos(29.5 * RAD) ** 2 + 2 * N * Math.sin(29.5 * RAD);
const rho = (lat: number) => Math.sqrt(F - 2 * N * Math.sin(lat * RAD)) / N;
const SCALE = 345, MIDX = 165, MIDY = 86;
function at([lon, lat]: Point): Point {
  const a = N * (lon + 96) * RAD;
  return [MIDX + SCALE * rho(lat) * Math.sin(a), MIDY + SCALE * (rho(lat) * Math.cos(a) - rho(38))];
}
const f = (v: number) => v.toFixed(1);
/** A closed shape with its corners rounded off, through the midpoints of its sides. */
function blob(points: Point[]): string {
  const p = points.map(at);
  const mid = (i: number) => { const a = p[i % p.length], b = p[(i + 1) % p.length]; return `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`; };
  return `M${mid(p.length - 1)} ` + p.map((q, i) => `Q${f(q[0])} ${f(q[1])} ${mid(i)}`).join(" ") + " Z";
}

const USA: Point[] = [
  [-124.7, 48.4], [-123, 48.3], [-122.8, 49], [-116, 49], [-110, 49], [-104, 49], [-97, 49], [-95.2, 49], [-94.6, 48.7],
  [-92, 48.3], [-89.6, 48], [-88.4, 48.3], [-84.8, 46.8], [-83.5, 46], [-82.4, 45.3], [-82.4, 43], [-83.1, 42], [-81, 42.2],
  [-79, 42.8], [-79.1, 43.4], [-76.8, 43.6], [-76.2, 44.2], [-74.7, 45], [-71.5, 45], [-70.3, 46.2], [-69.2, 47.4],
  [-68, 47.3], [-67.8, 45.7], [-67, 44.8], [-69, 44], [-70.6, 43.1], [-70.8, 42.3], [-70, 41.7], [-71.4, 41.4], [-74, 40.6],
  [-74.2, 39.5], [-75.2, 38.5], [-76, 37], [-75.6, 35.3], [-77.8, 34], [-79.3, 33.1], [-81.2, 31.6], [-81.3, 29.8],
  [-80.1, 27], [-80.3, 25.3], [-81.2, 25.2], [-82.7, 27.6], [-82.8, 29.1], [-84.2, 30.1], [-85.5, 29.8], [-88, 30.3],
  [-89.6, 30.2], [-89.3, 29.1], [-91.3, 29.3], [-94, 29.7], [-96.5, 28.4], [-97.4, 27.2], [-97.2, 25.9], [-99.2, 26.4],
  [-100.6, 28.6], [-102.6, 29.7], [-103.2, 29], [-104.6, 29.7], [-106.5, 31.8], [-111, 31.3], [-114.8, 32.5],
  [-117.1, 32.5], [-118.4, 33.8], [-120.6, 34.5], [-121.9, 36.6], [-122.5, 37.8], [-124.2, 40.3], [-124.1, 43], [-124, 46.2],
];
const CANADA_LAND: Point[] = [[-136, 58], [-128, 50.5], [-123, 49], [-116, 49], [-95, 49], [-84, 46], [-83, 42], [-79, 42.8],
  [-76, 44.2], [-71.5, 45], [-67.5, 45.2], [-64.5, 43.5], [-60, 46], [-65, 48.5], [-58, 50], [-50, 60]];
const MEXICO: Point[] = [[-117.1, 32.5], [-114.8, 32.5], [-111, 31.3], [-106.5, 31.8], [-103, 29], [-99.2, 26.4], [-97.2, 25.9],
  [-97.8, 21], [-105.5, 21], [-109.4, 25.6], [-113, 31], [-114.7, 31], [-110, 23], [-112, 25], [-115, 28]];
/** Superior, Michigan, Huron with Georgian Bay, Erie, Ontario. */
const LAKES: Point[][] = [
  [[-92.1, 46.7], [-90, 47.7], [-88.3, 48.8], [-86, 48.7], [-84.7, 47.2], [-84.9, 46.5], [-87.3, 46.5], [-88.4, 47.2], [-90.5, 46.6]],
  [[-87.8, 42], [-87.3, 41.6], [-86.4, 42.2], [-86.4, 43.8], [-85.6, 45], [-85, 45.8], [-87, 45.7], [-88, 44.5], [-87.8, 43]],
  [[-84.6, 45.9], [-83.4, 45.2], [-83.3, 44.2], [-83.8, 43.7], [-82.6, 43.9], [-82.4, 43], [-81.7, 43.3], [-81.6, 44.8],
    [-80.1, 44.6], [-80.6, 45.9], [-83, 46.1]],
  [[-83.4, 41.7], [-82.4, 41.4], [-81, 41.8], [-78.9, 42.8], [-81, 42.7], [-83, 42]],
  [[-79.7, 43.3], [-76.4, 43.5], [-76.4, 44.1], [-79.2, 43.9]],
];

const SFO: Point = [-122.4, 37.6], ORD: Point = [-87.9, 42], DTW: Point = [-83.4, 42.2];
const ATL: Point = [-84.4, 33.6], BUF: Point = [-78.7, 42.9], TVC: Point = [-85.6, 44.7];


/** A flight path, bowed up as they are on airline wall maps. */
function route(a: Point, b: Point, lift: number, c: string, w = 1.6): string {
  const [x0, y0] = at(a), [x1, y1] = at(b);
  return line(`M${f(x0)} ${f(y0)} Q${f((x0 + x1) / 2)} ${f((y0 + y1) / 2 - lift * 2)} ${f(x1)} ${f(y1)}`, c, w);
}
/** A name on a cream plate. */
const plate = (s: string, p: Point, dx: number, dy: number, w: number, c: string = P.ink) => { const [x, y] = at(p); return rect(x + dx - w / 2 + 1, y + dy - 5, w, 12, P.night, 0.45) + rect(x + dx - w / 2, y + dy - 6, w, 12, P.cream) + lettering(s, +f(x + dx), +f(y + dy + 3), 8, c, "middle", 0.05); };
const stop = (p: Point, r: number, c: string) => oval(...at(p), r + 1.3, r + 1.3, P.cream) + oval(...at(p), r, r, c);
const home = (p: Point) => { const [x, y] = at(p); return glow(x, y, 15, P.lamp, 0.95) + group(path("M-5 0 V-6 L0 -11 L5 -6 V0 Z", P.cream) + path("M-7 -5 L0 -12.4 L7 -5 L5 -3.6 L0 -9 L-5 -3.6 Z", P.red) + rect(-1.4, -4.4, 2.8, 4.4, P.ochre), x, y + 1); };
const peak = (x: number, y: number, s: number) => group(shaded("M-14 6 L0 -13 L15 6 Z", mix(P.steel, P.plum, 0.35), "M-16 8 L0 -16 L-2 8 Z") + path("M-5 -6 L0 -13 L5.4 -6 L2.4 -7.6 L0 -4.6 L-2.4 -7.4 Z", P.snow), x, y, s);
const liner = shaded("M-32 -8 L-24 -8 L-16 -2 L18 -3 Q29 -2 32 2 Q28 5 16 5 L-14 4 Q-27 2 -32 -8 Z", P.cream, "M-36 1 L36 2 V9 H-36 Z", 0.4) + path("M-4 0 L10 0 L-10 17 L-17 17 Z", mix(P.steel, P.cream, 0.4)) + path("M-1 -3 L8 -3 L-3 -13 L-8 -13 Z", P.steel) + path("M-32 -8 L-24 -8 L-16 -2 L-26 -2 Z", P.red) + line("M-12 0.4 H20", P.navy, 1.2);

const map: Art = () => fade([P.sea, P.teal, mix(P.teal, P.sky, 0.5)])
  // Rays from the Pacific, where the trip starts.
  + Array.from({ length: 9 }, (_, i) => { const a = -0.75 + i * 0.27, [x, y] = at(SFO); return path(`M${f(x)} ${f(y)} L${f(x + 420 * Math.cos(a))} ${f(y + 420 * Math.sin(a))} L${f(x + 420 * Math.cos(a + 0.12))} ${f(y + 420 * Math.sin(a + 0.12))} Z`, P.cream, 0.07); }).join("")
  + path(blob(CANADA_LAND), mix(P.teal, P.sage, 0.4)) + path(blob(MEXICO), mix(P.teal, P.sage, 0.4))
  + group(path(blob(USA), P.night, 0.5), 2.4, 3.2) + path(blob(USA), P.paper) + clip(blob(USA), path("M0 0 H118 L96 180 H0 Z", P.tan, 0.75) + path("M210 0 H320 V180 H190 Z", mix(P.sage, P.paper, 0.45), 0.8))
  + LAKES.map((lake) => path(blob(lake), P.teal)).join("")
  + peak(80, 34, 0.7) + peak(92, 44, 0.9) + pineTree(150, 40, 0.34) + pineTree(159, 44, 0.42) + pineTree(168, 41, 0.32)
  + route(SFO, DTW, 30, P.red, 2.4) + route(SFO, ORD, 10, P.navy, 2.4)
  + [ATL, BUF, TVC].map((h) => route(ORD, h, h === BUF ? 9 : 0, P.navy, 1.3) + route(DTW, h, 0, P.red, 1.3)).join("")
  + stop(ORD, 3, P.navy) + stop(DTW, 3, P.red) + home(TVC) + home(BUF) + home(ATL) + stop(SFO, 4, P.red)
  + group(liner, 118, 38, 1.15, -9)
  + plate("SAN FRANCISCO", SFO, 32, 17, 76) + plate("CHICAGO", ORD, -25, 11, 42, P.navy) + plate("DETROIT", DTW, 27, 13, 40, P.brick) + plate("ATLANTA", ATL, 32, -1, 42) + plate("BUFFALO", BUF, 33, -4, 42) + plate("TRAVERSE CITY", TVC, 2, -22, 74)
  // June in her wings, tucked into the corner of the screen.
  + group(rect(-18, -22, 40, 48, P.ink, 0.35) + rect(-20, -25, 40, 48, P.cream) + rect(-17, -22, 34, 36, P.lamp) + clip(box(-17, -22, 34, 36), group(juneBust("smile"), 0, -2, 0.72)), 36, 142, 1, -6);

/** San Francisco at night, from a small apartment: the Sutro mast, the pointed tower, and Chip's face. */
const apartment: Art = () => {
  const block = (x: number, y: number, w: number, c: string) => rect(x, y, w, 118 - y, c) + Array.from({ length: Math.floor((112 - y) / 8) }, (_, r) => Array.from({ length: Math.floor((w - 3) / 6) }, (_, i) => ((i * 7 + r * 5 + x) % 3 ? "" : rect(x + 3 + i * 6, y + 4 + r * 8, 2.6, 3.6, P.lamp, 0.9))).join("")).join("");
  return rect(0, 0, 320, 180, dk(P.plum, 0.5))
    + clip(box(20, 12, 222, 108), fade([P.ink, P.night, P.navy, mix(P.plum, P.rust, 0.4)], 20, 12, 222, 108) + path("M20 96 Q60 58 104 84 Q130 92 150 96 V120 H20 Z", P.night)
      + line("M60 72 V34 M72 72 V32 M66 74 V36 M57 46 H75 M56 60 H76", P.steel, 1.8) + oval(60, 32, 1.3, 1.3, P.red) + oval(72, 30, 1.3, 1.3, P.red)
      + block(100, 78, 20, P.navy) + block(122, 62, 18, dk(P.slate, 0.35)) + path("M190 20 L202 118 H178 Z", P.slate) + path("M190 20 L190 118 H178 Z", dk(P.slate, 0.45)) + block(142, 84, 32, P.navy) + block(204, 72, 24, dk(P.slate, 0.35)) + block(228, 88, 20, P.navy)
      + path("M20 92 Q90 84 140 96 Q190 104 242 94 V108 Q180 114 130 106 Q70 98 20 106 Z", P.mist, 0.3))
    + line("M20 12 H242 V120 H20 Z", P.umber, 5) + rect(129, 12, 3.6, 108, P.umber) + rect(12, 119, 238, 6, P.brown)
    + path("M242 6 H276 Q264 70 280 132 H246 Q254 60 242 6 Z", P.brick) + path("M242 6 H254 Q262 60 256 132 H246 Q254 60 242 6 Z", dk(P.brick))
    + fade([P.wood, P.brown], 0, 136, 320, 44) + rect(0, 136, 320, 2.4, lt(P.wood, 0.3))
    + glow(158, 94, 120, mix(P.teal, P.sky, 0.6), 0.6) + path("M96 152 L220 152 L244 180 L72 180 Z", mix(P.teal, P.sky, 0.6), 0.32)
    // Laptop.
    + rect(98, 52, 120, 84, P.ink, undefined, 5) + fade([mix(P.sky, P.cream, 0.4), P.sky], 103, 57, 110, 73) + path("M103 57 H150 L118 130 H103 Z", P.cream, 0.25) + chip(158, 98, 1.7) + shaded("M90 136 H226 L240 152 H76 Z", P.steel, "M80 145 H240 V154 H70 Z") + path("M104 139 H212 L217 145 H99 Z", P.slate)
    // June, framed; dinner, half eaten.
    + group(shaded(box(-19, -26, 38, 50), P.gold, box(-20, -27, 9, 54)) + rect(-15, -22, 30, 42, P.sky) + clip(box(-15, -22, 30, 42), group(juneBust("smile"), 0, 0, 0.66)), 46, 137, 1.1, -5)
    + group(oval(0, 9, 28, 3, P.ink, 0.35) + shaded("M-24 -7 Q-26 8 -20 8 L16 8 Q26 6 25 0 Q24 -8 16 -8 Z", P.tan, "M-28 1 H28 V12 H-28 Z") + shaded("M-4 -9 L18 -9 Q28 -7 28 0 Q28 8 18 9 L-6 9 L-2 4 L-8 1 L-2 -4 Z", P.steel, "M-10 2 H30 V12 H-10 Z") + oval(-23, 0, 4, 7, P.pine) + oval(-23, 1, 2.4, 4.4, P.red), 282, 158);
};

/** June's toy stable beside her bed. The animals are there; the manger is empty. */
const manger: Art = () => {
  const ox = shaded("M-13 -6 Q-22 -14 -21 -19 Q-14 -18 -10 -13 Q0 -18 10 -13 Q14 -18 21 -19 Q22 -14 13 -6 L9 12 Q0 19 -9 12 Z", P.wood, "M-24 -22 H-2 L-3 22 H-24 Z") + oval(0, 10, 8, 5.6, P.tan) + oval(-3, 10, 1.1, 1.4, P.umber) + oval(3, 10, 1.1, 1.4, P.umber) + oval(-6, -2, 1.4, 1.7, P.ink) + oval(6, -2, 1.4, 1.7, P.ink) + path("M-10 -13 Q-18 -20 -15 -27 Q-13 -20 -6 -15 Z M10 -13 Q18 -20 15 -27 Q13 -20 6 -15 Z", P.cream);
  const donkey = shaded("M-9 -10 Q-13 -30 -9 -35 Q-3 -28 -3 -15 L3 -15 Q3 -28 9 -35 Q13 -30 9 -10 L7 12 Q0 19 -7 12 Z", P.steel, "M-16 -38 H-1 L-2 22 H-16 Z") + oval(0, 11, 6.4, 5.4, P.pale) + oval(-5, -3, 1.4, 1.8, P.ink) + oval(5, -3, 1.4, 1.8, P.ink) + oval(-2.4, 11, 0.9, 1.3, P.umber) + oval(2.4, 11, 0.9, 1.3, P.umber);
  const peg = (x: number, robe: string, cloth: string, skin: string, s = 1) => group(shaded("M-9 34 Q-11 4 -5 0 H5 Q11 4 9 34 Z", robe, "M-12 -2 H-2 V36 H-12 Z") + shaded("M-9 8 Q-11 -20 0 -20 Q11 -20 9 8 Z", cloth, "M-12 -22 H-1 L-3 10 H-12 Z") + oval(0, -8, 5.6, 7, skin) + path("M-5.6 -8 A5.6 7 0 0 1 0 -15 L-1 -1 A5.6 7 0 0 1 -5.6 -8 Z", dk(skin, 0.3)), x, 104, s);
  return fade([P.ink, P.night, P.navy]) + glow(126, 96, 150, P.lamp, 0.5)
    + line("M34 6 V20", P.steel, 1) + [[34, 28, P.red], [34, 42, P.sage], [34, 56, P.gold]].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="9" fill="none" stroke="${c}" stroke-width="4"/>`).join("")
    + fade([P.wood, P.brown], 0, 142, 236, 38) + rect(0, 141, 236, 3, lt(P.wood, 0.4))
    // The stable.
    + path("M66 142 V70 L128 26 L190 70 V142 Z", P.umber) + glow(128, 108, 62, P.lamp, 1) + group(ox, 104, 88, 0.95) + group(donkey, 151, 87, 0.95)
    + shaded("M66 142 V68 H76 V142 Z M180 142 V68 H190 V142 Z", P.wood, box(66, 60, 4, 90)) + path("M52 78 L128 18 L204 78 L198 87 L128 31 L58 87 Z", P.tan) + path("M52 78 L128 18 V31 L58 87 Z", dk(P.tan, 0.4))
    + peg(84, P.teal, P.slate, P.fair) + peg(172, P.brown, P.ochre, P.brownSkin)
    + line("M108 142 L118 126 M148 142 L138 126", P.umber, 4) + shaded("M100 118 H156 L149 133 H107 Z", P.wood, "M98 126 H160 V136 H98 Z") + path("M100 119 Q104 111 112 115 Q120 109 128 114 Q138 108 145 114 Q154 111 156 119 Z", P.lamp) + path("M112 119 Q128 125 144 119 Q128 115 112 119 Z", P.ochre)
    // June, awake, one hand on her ear.
    + shaded("M238 180 V78 Q240 62 258 62 H326 V180 Z", P.brown, box(230, 60, 20, 130)) + shaded("M244 132 Q246 96 280 96 Q318 96 322 120 V150 H244 Z", P.snow, "M240 90 H262 L256 160 H240 Z", 0.35)
    + group(head({ child: true, hair: P.brunette, style: "bob", look: "worried" }), 278, 118, 1.35, -12, 1.35)
    + shaded("M198 180 Q206 144 246 142 Q290 132 326 146 V184 H198 Z", P.plum, "M194 138 H232 L240 184 H194 Z") + path("M210 156 Q250 142 326 154 V148 Q268 134 222 146 Z", P.rose)
    // One sleeve from the shoulder, the palm flat over the sore ear.
    + shaded("M286 150 L296 140 L306 146 L314 134 L307 124 L299 128 L293 121 L306 110 L322 128 L322 148 L304 160 Z", P.rose, "M284 152 L304 148 L316 134 L326 130 V166 H284 Z") + shaded("M302 117 L296 120 L290 114 L288 106 L290 101 L293 107 L293 98 L296 97 L297 105 L299 97 L302 98 L302 106 L305 101 L307 103 L306 112 Z", P.fair, "M296 121 L307 110 L308 122 Z", 0.3);
};
export const art: Record<string, Art> = { map, apartment, manger };
