import { parked } from "../props";
import { type Art, box, bust, child, clip, dk, fade, figure, glow, group, halo, type HeadOptions, line, mix, oval, P, path, rect, SAM, shaded, snowfall, straps, weather, wing } from "../poster";

/** Tall church window, deep blue. */
const lancet = (x: number, y: number, h: number, seed: number) => {
  const d = (g: number) => `M${x + g} ${y + h} V${y + 24} Q${x + g} ${y + 8 + g} ${x + 18} ${y + g} Q${x + 36 - g} ${y + 8 + g} ${x + 36 - g} ${y + 24} V${y + h} Z`;
  return path(d(-4), P.umber) + clip(d(0), fade([P.night, P.navy, P.slate], x, y, 36, h) + snowfall(26, seed, x, y, 36, h) + (weather.snow ? path(`M${x} ${y + h} V${y + h - 8} Q${x + 14} ${y + h - 14} ${x + 36} ${y + h - 6} V${y + h} Z`, P.snow) : "")) + rect(x + 17, y + 2, 2, h - 2, P.umber) + rect(x, y + h * 0.4, 36, 2, P.umber) + rect(x, y + h * 0.7, 36, 2, P.umber) + rect(x - 7, y + h, 50, 5, P.wood);
};
const nave = () => fade([P.umber, P.brown, mix(P.wood, P.brick, 0.45)], 0, 0, 320, 180) + path("M160 -8 L330 72 V58 L160 -24 L-10 58 V72 Z", P.umber) + path("M160 -4 L330 76 V71 L160 -9 L-10 71 V76 Z", P.wood);
const stable = (floor: number, s: number) => group(path("M-44 0 V-58 L0 -92 L44 -58 V0 Z", P.umber) + glow(0, -28, 74, P.lamp, 1) + shaded("M-46 0 V-60 H-39 V0 Z M39 0 V-60 H46 V0 Z", P.wood, box(-48, -62, 5, 64)) + path("M-58 -50 L0 -100 L58 -50 L53 -43 L0 -88 L-53 -43 Z", P.gold) + path("M-58 -50 L0 -100 V-88 L-53 -43 Z", dk(P.gold)), 160, floor, s);
const cradle = (x: number, y: number, s: number) => group(glow(0, -14, 26, P.cream, 0.9) + line("M-11 0 L-6 -9 M11 0 L6 -9", P.umber, 2.6) + shaded("M-15 -15 H15 L11 -5 H-11 Z", P.wood, box(-16, -10, 32, 6)) + path("M-15 -14 Q0 -23 15 -14 Z", P.gold) + path("M-10 -15 Q-8 -22 2 -21 L8 -16 Z", P.snow) + oval(6.6, -18.6, 3.6, 3.6, P.fair), x, y, s);
/** Bathrobe headcloths, card crowns and cotton wool. */
const cloth = (c: string, band: string) => shaded("M-13 14 Q-15 -20 0 -20 Q15 -20 13 14 Q10 12 9.6 2 Q10 -9 0 -10 Q-10 -9 -9.6 2 Q-10 12 -13 14 Z", c, "M-16 -22 H-2 L-4 -8 L-10 16 H-16 Z") + line("M-11.6 -8 Q0 -14 11.6 -8", band, 2);
const crown = path("M-10.6 -12 L-12.6 -25 L-6 -19 L0 -28 L6 -19 L12.6 -25 L10.6 -12 Q0 -16 -10.6 -12 Z", P.gold) + path("M-10.6 -12 L-12.6 -25 L-6 -19 L-3 -23 L-3 -14 Z", dk(P.gold));
const wool = [[-11, -6], [-9, -13], [-3, -17], [4, -17], [9.6, -13], [11.4, -6]].map(([x, y], i) => oval(x, y, 5.4, 5, i < 3 ? P.snowShade : P.snow)).join("") + path("M-13 -5 Q-22 -4 -20 4 Q-14 5 -12 0 Z M13 -5 Q22 -4 20 4 Q14 5 12 0 Z", P.umber);
type Kid = HeadOptions & { robe: string; wings?: boolean; h?: number; over?: string; tip?: number; flip?: boolean; arms?: "fold" | "up" };
const kids = (floor: number, s: number) => {
  const at = (x: number, dy: number, k: Kid) => child(160 + x * s, floor + dy * s, { h: 46 * s, ...k });
  const gift = (c: string) => rect(-5, -23, 10, 8, c) + rect(-1, -23, 2, 8, P.gold);
  const crook = line("M9 0 V-40 Q9 -46 14 -46 Q19 -45 17 -40", P.tan, 1.6);
  const riser = (x: number) => shaded(box(160 + x * s, floor - 17 * s, 78 * s, 17 * s), P.wood, box(160 + x * s, floor - 9 * s, 78 * s, 10 * s));
  const angel = (x: number, k: Partial<Kid>) => at(x, -17, { robe: P.snow, wings: true, extra: halo(), ...k });
  return riser(-134) + riser(56)
    + at(-118, -17, { robe: P.wine, skin: P.deep, hair: P.black, extra: crown, over: gift(P.teal), tip: 4 }) + at(-95, -17, { robe: P.sea, extra: crown, over: gift(P.red), h: 51 * s, view: "side", flip: true }) + at(-72, -17, { robe: P.plum, skin: P.brownSkin, hair: P.black, extra: crown, over: gift(P.pine), h: 43 * s, tip: 8 })
    + angel(72, { skin: P.brownSkin, hair: P.black, style: "curly", h: 44 * s, tip: 6 }) + angel(122, { hair: P.auburn, style: "bob", h: 43 * s, tip: -8 }) + glow(160 + 97 * s, floor - 48 * s, 34 * s, P.lamp, 0.9) + angel(97, { hair: P.brunette, style: "bob", look: "shout", h: 53 * s, arms: "up" })
    + at(-103, 2, { robe: P.snow, extra: wool, h: 34 * s, tip: -12 }) + at(-60, 2, { robe: P.ochre, extra: cloth(P.brick, P.cream), over: crook, tip: 6 }) + at(-82, 3, { robe: P.olive, skin: P.brownSkin, extra: cloth(P.cream, P.rust), over: crook, h: 41 * s })
    + at(88, 2, { robe: P.snow, extra: wool, skin: P.deep, h: 35 * s, tip: 10 }) + at(62, 2, { robe: P.rust, skin: P.deep, extra: cloth(P.slate, P.cream), h: 42 * s, tip: -8 }) + at(109, 3, { robe: P.snow, extra: wool, h: 31 * s, look: "smile", tip: 16 })
    // Mary and Joseph look where they were told to.
    + at(-25, 0, { robe: P.teal, extra: cloth(P.slate, P.sky), look: "down", tip: 15 }) + at(26, 0, { robe: P.brown, skin: P.brownSkin, extra: cloth(P.tan, P.brown), look: "down", h: 50 * s, tip: -14 });
};
const candle = (x: number, y: number) => glow(x, y - 15, 22, P.lamp, 0.8) + rect(x - 2, y - 12, 4, 12, P.cream) + path(`M${x} ${y - 21} Q${x + 3.4} ${y - 14} ${x} ${y - 12} Q${x - 3.4} ${y - 14} ${x} ${y - 21} Z`, P.lamp);

const church: Art = () => nave() + lancet(16, 38, 70, 3) + lancet(268, 38, 70, 5) + rect(158.4, 7, 3.2, 20, P.tan) + rect(153, 12, 14, 3.2, P.tan)
  + glow(160, 88, 170, P.lamp, 0.45) + stable(128, 0.92) + kids(128, 1) + cradle(160, 130, 1.05)
  + shaded(box(12, 131, 296, 14), P.wood, box(12, 137, 296, 10)) + rect(12, 131, 296, 1.8, P.lamp) + candle(20, 131) + candle(300, 131)
  // The congregation in shadow, with the light on their shoulders.
  + path("M136 145 H184 L206 180 H114 Z", P.brick) + path("M160 145 H184 L206 180 H160 Z", P.red)
  + ([[24, P.gray, "bun", P.plum, P.fair, 4], [62, P.black, "short", P.navy, P.deep, 0], [98, P.brunette, "bob", P.pine, P.fair, 10], [224, P.auburn, "short", P.sea, P.fair, -8], [258, P.black, "curly", P.wine, P.brownSkin, 0], [297, P.gray, "short", P.slate, P.dark, -5]] as const).map(([x, hair, style, coat, skin, tip], i) => bust(x, 152 + (i % 2) * 4, 0.74, { view: "back", hair, style, skin, tip, coat: dk(coat, 0.15) })).join("")
  + shaded("M-4 174 H118 V184 H-4 Z M202 174 H324 V184 H202 Z", P.brown, box(-4, 175, 330, 10)) + rect(-4, 173, 122, 2, P.wood) + rect(202, 173, 122, 2, P.wood);

const pew: Art = () => nave() + lancet(14, 26, 72, 3) + glow(206, 74, 150, P.lamp, 0.55)
  + group(stable(128, 0.92) + kids(128, 1) + cradle(160, 130, 1.05), 73, 0, 0.83, 0, 0.83) + shaded(box(84, 107, 236, 10), P.wood, box(84, 112, 236, 6)) + rect(84, 107, 236, 1.6, P.lamp) + fade([P.brown, P.umber], 0, 117, 320, 63)
  + bust(292, 132, 0.95, { view: "back", hair: P.gray, style: "curly", skin: P.dark, coat: P.plum, build: "woman", tip: -6 })
  // Sam and you, close enough to share a coat.
  + bust(132, 100, 1.5, { view: "back", coat: P.gold, hair: P.black, tip: -5 }) + (weather.snow ? [[122, 76], [131, 72], [141, 75], [156, 131], [162, 138]].map(([x, y]) => oval(x, y, 1.5, 1.2, P.snow)).join("") : "")
  + bust(91, 109, 1.4, { ...SAM, view: "back", tip: 14 })
  + shaded("M-4 160 H324 V186 H-4 Z", P.wood, box(-4, 167, 330, 20)) + rect(-4, 159, 330, 2.4, P.tan);

/** Home, too late. One lamp, the paper chain, the wings put away. */
const porch: Art = () => {
  const snow = weather.snow, ground = snow ? P.snowShade : dk(P.pine, 0.25), siding = dk(P.slate, 0.35);
  const links = Array.from({ length: 11 }, (_, i) => { const t = i / 10; return `<ellipse cx="${(190 + t * 92).toFixed(1)}" cy="${(49 + 28 * t * (1 - t)).toFixed(1)}" rx="5.4" ry="3.8" fill="none" stroke="${[P.red, P.pine, P.gold, P.cream][i % 4]}" stroke-width="2.4"/>`; }).join("");
  return rect(0, 0, 320, 180, siding) + Array.from({ length: 13 }, (_, i) => rect(0, 34 + i * 9, 320, 1.6, dk(siding, 0.35))).join("")
    + group(rect(108, 48, 58, 92, P.umber) + shaded(box(112, 52, 50, 88), P.brick, box(110, 50, 18, 92)) + [box(118, 60, 16, 26), box(140, 60, 16, 26), box(118, 96, 16, 34), box(140, 96, 16, 34)].map((d) => path(d, dk(P.brick, 0.35))).join("") + oval(156, 98, 2, 2, P.gold) + `<circle cx="137" cy="76" r="11" fill="none" stroke="${P.pine}" stroke-width="6"/>` + path("M137 86 L130 95 L137 91 L144 95 Z", P.red), -84, 0)
    // The lit window.
    + rect(180, 36, 114, 84, P.cream) + rect(184, 40, 106, 74, P.gold) + clip(box(184, 40, 106, 74), glow(262, 78, 80, P.cream, 1) + links + rect(184, 104, 106, 12, P.wood) + group(wing(), 222, 88, 1.25) + group(wing(dk(P.snow, 0.14)), 220, 88, -1.25) + straps(221, 92) + rect(263, 82, 3, 23, P.brown) + path("M255 62 H274 L281 82 H248 Z", P.cream)) + rect(236, 40, 2, 74, P.cream, 0.65)
    + rect(174, 118, 126, 5, P.cream) + (snow ? path("M174 119 Q200 111 236 115 Q276 110 300 119 Z", P.snow) : "")
    + rect(0, 140, 320, 6, P.umber) + fade(snow ? [mix(P.snowShade, P.slate, 0.3), P.snowShade] : [ground, dk(ground, 0.4)], 0, 146, 320, 34) + shaded(box(16, 140, 74, 8), P.steel, box(16, 144, 74, 5)) + rect(10, 148, 86, 7, snow ? P.snow : P.slate)
    + path("M186 146 H288 L316 180 H156 Z", P.lamp, 0.6) + [100, 304].map((x) => rect(x, 20, 7, 126, x === 100 ? P.steel : P.snowShade) + rect(x, 20, 2.6, 126, P.slate)).join("")
    + shaded("M0 0 H320 V24 H0 Z", P.navy, box(0, 16, 320, 10)) + (snow ? path("M0 0 H320 V13 Q280 20 238 13 Q190 22 140 14 Q80 21 40 13 Q20 18 0 13 Z", P.snow) : "")
    // Footprints up to where you stopped: at the edge of the light, not at the door.
    + (snow ? [[4, 176], [22, 172], [40, 176], [58, 172], [76, 176], [94, 172]].map(([x, y]) => oval(x, y, 4.4, 1.4, P.slate, 0.7)).join("") : "")
    + parked(112, 172) + figure(146, 174, { h: 122, coat: P.gold, legs: P.night, hair: P.black, view: "side", look: "down", tip: 10, shadow: 60 }) + snowfall(90, 11);
};
export const art: Record<string, Art> = { church, pew, porch };
