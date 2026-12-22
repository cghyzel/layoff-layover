import { C, type Art, glow, gradient, group, june, oval, path, rect, stroke, text, you } from "../cartoon";

type Point = [number, number];
const SEA = "#2b4690", ABROAD = "#5a69a3", LAND = "#6fb98a", LAKE = "#5b9be8";
/** Albers equal-area, the projection US maps usually use, so the shape is the familiar one. Takes [lon, lat]. */
const RAD = Math.PI / 180;
const N = (Math.sin(29.5 * RAD) + Math.sin(45.5 * RAD)) / 2;
const F = Math.cos(29.5 * RAD) ** 2 + 2 * N * Math.sin(29.5 * RAD);
const rho = (lat: number) => Math.sqrt(F - 2 * N * Math.sin(lat * RAD)) / N;
const SCALE = 292, MIDX = 187, MIDY = 80;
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

/** A dotted arc; `lift` bows it up, as flight paths look on a map. */
function route(a: Point, b: Point, lift: number, c: string, size = 1): string {
  const [x0, y0] = at(a), [x1, y1] = at(b);
  const d = `M${f(x0)} ${f(y0)} Q${f((x0 + x1) / 2)} ${f((y0 + y1) / 2 - lift * 2)} ${f(x1)} ${f(y1)}`;
  const dots = (color: string, w: number) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w * size}" stroke-linecap="round" stroke-dasharray="0.1 ${4.6 * size}"/>`;
  return dots(C.ink, 3.8) + dots(c, 2.4);
}
function tag(s: string, p: Point, dx: number, dy: number, fill: string): string {
  const [x, y] = at(p), w = s.length * 4.5 + 7;
  return rect(x + dx - w / 2, y + dy - 5.5, w, 11, fill, { r: 5.5, line: 1.4 }) + text(s, +f(x + dx), +f(y + dy + 2.9), 8, C.ink);
}
const hub = (p: Point, c: string) => oval(...at(p), 3.8, 3.8, c, { line: 1.8 }) + oval(...at(p), 1.2, 1.2, C.ink);
/** A small house with its light on; its door stands on the city. */
function house(p: Point): string {
  const [x, y] = at(p);
  return glow(x, y - 4, 15, C.lamp, 0.7) + group(
    rect(-5, -7, 10, 8, C.cream, { line: 1.6 }) + path("M-7.5 -6.5 L0 -13.5 L7.5 -6.5 Z", C.red, { line: 1.6 }) + rect(-1.8, -4.5, 3.6, 5.5, C.gold, { line: 1 }), x, y);
}

/** Little travel-map drawings, each standing on a [lon, lat]. */
const stand = (p: Point, inner: string, scale = 1) => group(inner, ...at(p), scale);
const mountain = path("M-10 6 L-1.5 -8 Q0 -10 1.5 -8 L10 6 Z", C.steel, { line: 1.6 }) + path("M-4.2 -3.5 L-1.5 -8 Q0 -10 1.5 -8 L4.2 -3.5 L1.5 -4.8 L0 -2.6 L-1.8 -4.8 Z", C.white, { line: 1 });
const cactus = stroke("M0 7 L0 -7 M0 2 L-5 2 L-5 -3 M0 0 L5 0 L5 -5", C.ink, 5.4) + stroke("M0 7 L0 -7 M0 2 L-5 2 L-5 -3 M0 0 L5 0 L5 -5", C.pine, 2.8);
const pine = rect(-1.2, 4, 2.4, 4, C.woodDark, { line: 1 }) + path("M-6 5 L0 -9 L6 5 Z", C.pine, { line: 1.5 }) + path("M-2.4 -3.4 L0 -9 L2.4 -3.4 Q0 -2 -2.4 -3.4 Z", C.white);
const bridge = stroke("M-13 3 L13 3 M-6 7 L-6 -8 M6 7 L6 -8 M-13 2 Q-8 0 -6 -7 Q0 6 6 -7 Q8 0 13 2", C.ink, 3.6) + stroke("M-13 3 L13 3 M-6 7 L-6 -8 M6 7 L6 -8", C.red, 2) + stroke("M-13 2 Q-8 0 -6 -7 Q0 6 6 -7 Q8 0 13 2", C.red, 1.2);
const plane = path("M-2 -1 L-7 -10 L-3 -10 L5 -1 Z", C.pale, { line: 1.5 }) + path("M-13 -7 L-9 -7 L-6 -2.5 L9 -3 Q15 -2 15 0.5 Q14 3 8 3 L-8 3 Q-12 2 -13 -7 Z", C.white, { line: 1.7 })
  + path("M-1 1 L-7 9 L-3 9 L6 1 Z", C.red, { line: 1.5 }) + stroke("M9 -0.6 L11.5 -0.4", C.blue, 1.8);

export const art: Record<string, Art> = {
  map: () => {
    const screen = [
      rect(56, 8, 252, 140, SEA),
      path(blob(CANADA_LAND), ABROAD), path(blob(MEXICO), ABROAD),
      path(blob(USA), LAND, { line: 2.2 }),
      ...LAKES.map((lake) => path(blob(lake), LAKE, { line: 1 })),
      stand([-112.5, 45.6], mountain), stand([-109, 46.9], mountain, 0.75), stand([-110.6, 33.6], cactus),
      stand([-93.6, 46], pine, 0.8), stand([-96.6, 45.4], pine, 0.65), stand([-99.5, 31.6], cactus, 0.75),
      group(bridge, 73, 48), stroke("M60 58 Q63 56 66 58 T72 58 T78 58", C.ice, 1.5, 0.8),
      // One colour per hub.
      route(SFO, DTW, 26, C.orange), route(SFO, ORD, 11, C.ice),
      route(ORD, ATL, 0, C.ice, 0.75), route(ORD, BUF, 1, C.ice, 0.75), route(ORD, TVC, 0, C.ice, 0.75),
      route(DTW, ATL, 0, C.orange, 0.75), route(DTW, BUF, 0, C.orange, 0.75), route(DTW, TVC, 0, C.orange, 0.75),
      hub(ORD, C.ice), hub(DTW, C.orange),
      house(TVC), house(BUF), house(ATL),
      oval(...at(SFO), 5, 5, C.white, { line: 2 }), oval(...at(SFO), 2, 2, C.red),
      group(plane, 169, 33.5, 1.15, -1),
      tag("San Francisco", SFO, 21, 14, C.white), tag("Chicago", ORD, -20, 10, C.ice),
      tag("Detroit", DTW, 17, 11, C.orange), tag("Atlanta", ATL, 26, -4, C.cream), tag("Buffalo", BUF, 26, 2, C.cream),
      tag("Traverse City", TVC, -8, -21, C.cream),
    ].join("");
    return [
      gradient([C.night, "#2c3468"]),
      rect(0, 150, 320, 30, C.woodDark), stroke("M0 150 L320 150", C.ink, 2.2),
      glow(182, 80, 190, C.sky, 0.5),
      // The laptop: screen, then the deck seen from the chair.
      rect(49, 2, 266, 153, C.steel, { r: 9, line: 2.6 }), rect(54, 6, 256, 144, C.ink, { r: 5 }),
      `<defs><clipPath id="booking-screen"><rect x="56" y="8" width="252" height="140" rx="4"/></clipPath></defs><g clip-path="url(#booking-screen)">${screen}</g>`,
      path("M49 155 L315 155 L324 184 L36 184 Z", C.pale, { line: 2.4 }),
      ...[161, 168, 175].map((y, r) => stroke(`M${70 - r * 4} ${y} L${297 + r * 4} ${y}`, C.steel, 4.2).replace("<path", '<path stroke-dasharray="6 7"')),
      // June in her wings: a photo taped to the corner of the screen.
      group(rect(-17, -23, 34, 44, C.white, { r: 1.5, line: 2 }) + rect(-14, -20, 28, 33, C.dawn) + june(0, 12, { scale: 0.56, face: "grin" })
        + rect(-8, -28, 16, 7, C.lamp, { a: 0.95 }), 293, 130, 1, 5),
      you(32, 232, { scale: 1.9 }),
      // Screen light catching the side of your head.
      stroke("M44 121 Q56 128 55 144", C.sky, 2.6, 0.75),
    ].join("");
  },
};
