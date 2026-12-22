import { box, clip, dk, fade, glow, group, line, mix, oval, P, path, rect, shaded } from "./poster";

/** An airliner on the ground, nose to the right; (x, y) is the tarmac under its middle. */
export const jet = (x: number, y: number, s: number, tail: string, body: string = P.cream) => group(
  path("M-88 0 H88 L60 5 H-120 Z", P.ink, 0.28) + shaded("M-90 -58 L-73 -58 L-46 -28 L-84 -28 Z", tail, "M-92 -60 L-84 -60 L-62 -26 L-92 -26 Z") + path("M-98 -33 L-66 -30 L-58 -24 L-88 -26 Z", dk(body, 0.3))
  + line("M69 -12 V-4 M-13 -12 V-4", P.ink, 2.2)
  + shaded("M-90 -28 Q-60 -34 -30 -34 L64 -34 Q80 -34 88 -27 Q94 -22 90 -17 Q84 -11 66 -11 L-40 -11 Q-68 -13 -90 -28 Z", body, "M-96 -21 L96 -20 L96 -6 L-96 -6 Z", 0.34) + line("M-60 -24.6 L88 -24.6", tail, 2, undefined, "butt")
  + Array.from({ length: 17 }, (_, i) => rect(-38 + i * 5.4, -30.4, 2.3, 3, P.navy)).join("") + rect(-49, -31, 4.6, 10, dk(body, 0.24)) + rect(57, -31, 4.6, 10, dk(body, 0.24)) + path("M71 -32 L80 -31.4 L85.6 -27.6 L71 -27.6 Z", P.navy)
  + shaded("M-6 -17 L26 -17 L-18 -5 L-44 -4 Z", mix(body, P.steel, 0.5), "M-6 -13 L22 -15 L-20 -3 L-46 -2 Z") + path("M2 -14 L14 -14 L12 -11 L0 -11 Z", dk(P.steel)) + shaded("M-6 -8 Q-6 -12.6 0 -12.6 L14 -12.6 L16 -8.6 L14 -4 L0 -4 Q-6 -4 -6 -8 Z", P.steel, box(-8, -8, 28, 6)) + oval(14.4, -8.3, 1.8, 4.2, P.ink)
  + [69, -16, -10].map((w) => oval(w, -2.6, 2.7, 2.7, P.ink)).join(""), x, y, s);

export const pineTree = (x: number, y: number, s: number) => group(rect(-1.6, -6, 3.2, 6, P.umber) + [[0, 17], [-11, 14], [-22, 11], [-32, 7]].map(([dy, w]) => shaded(`M0 ${dy - 20} L${w} ${dy - 3} Q0 ${dy} ${-w} ${dy - 3} Z`, P.pine, `M0 ${dy - 22} L-2 ${dy} L${-w - 2} ${dy} Z`) + path(`M0 ${dy - 20} L${w * 0.62} ${dy - 9.6} Q${w * 0.2} ${dy - 12} 0 ${dy - 9} Q${-w * 0.3} ${dy - 12} ${-w * 0.5} ${dy - 11.6} Z`, P.snow)).join(""), x, y, s);

/** Airport glass at night: snow, a parked jet, blue taxi lights. `top` is where the glass starts, `sill` where it ends. */
export const nightGlass = (top: number, sill: number, o: { plane?: [number, number, number]; flakes?: number; bars?: number[] } = {}) => fade([P.ink, P.night, P.navy, P.slate], 0, top, 320, sill - top)
  + clip(box(0, top, 320, sill - top), path(`M0 ${sill - 20} Q80 ${sill - 27} 160 ${sill - 21} Q250 ${sill - 27} 320 ${sill - 19} V${sill} H0 Z`, P.snowShade) + path(`M0 ${sill - 12} Q120 ${sill - 18} 320 ${sill - 11} V${sill} H0 Z`, mix(P.snow, P.slate, 0.25))
    + (o.plane ? jet(...o.plane, P.brick, mix(P.steel, P.slate, 0.3)) : "") + [22, 74, 126, 232, 284].map((x) => glow(x, sill - 14, 9, P.sky, 0.7) + oval(x, sill - 14, 1, 1, P.cream)).join(""))
  // It snows at the hubs whichever home you chose.
  + Array.from({ length: o.flakes ?? 70 }, (_, i) => { const a = (i * 73.13) % 320, b = top + (i * 41.77 + i * i * 0.37) % (sill - top), r = 0.5 + ((i * 7) % 10) / 9; return oval(a, b, r, r, P.snow, 0.85); }).join("")
  + (o.bars ?? [60, 124, 188, 252]).map((x) => rect(x, top, 3.4, sill - top, P.ink)).join("") + rect(0, top, 320, 3, P.ink) + rect(0, sill - 1, 320, 4, P.ink);
/** Your case, standing by itself. */
export const parked = (x: number, y: number) => line(`M${x + 5} ${y - 40} V${y - 24} M${x + 15} ${y - 40} V${y - 24} M${x + 4} ${y - 40} H${x + 16}`, P.ink, 1.5) + shaded(box(x, y - 27, 21, 26), P.red, `M${x - 1} ${y - 28} h8 l-3 28 h-5 Z`) + rect(x, y - 19, 21, 1.6, dk(P.red, 0.5)) + rect(x, y - 9, 21, 1.6, dk(P.red, 0.5)) + oval(x + 4, y - 0.6, 2, 2, P.ink) + oval(x + 17, y - 0.6, 2, 2, P.ink);
