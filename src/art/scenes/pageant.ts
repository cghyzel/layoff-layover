import { C, type Art, glow, gradient, group, june, oval, path, person, rect, sam, snowfall, stroke, weather, you } from "../cartoon";

const WALL = ["#5b3a3f", "#8a5547", "#a96a4e"];

/** Tall arched window: blue dusk, snow falling, a drift on the sill. */
const arched = (x: number, y: number, seed: number) =>
  path(`M${x} ${y + 84} L${x} ${y + 20} Q${x} ${y} ${x + 19} ${y} Q${x + 38} ${y} ${x + 38} ${y + 20} L${x + 38} ${y + 84} Z`, C.dusk, { line: 5, stroke: "#6b3f2c" })
  + snowfall(16, seed, x + 3, y + 10, 32, 66)
  + stroke(`M${x + 19} ${y + 1} L${x + 19} ${y + 83} M${x} ${y + 42} L${x + 38} ${y + 42}`, "#6b3f2c", 2.4)
  + (weather.snow ? path(`M${x + 2} ${y + 83} Q${x + 8} ${y + 74} ${x + 18} ${y + 78} Q${x + 30} ${y + 72} ${x + 36} ${y + 83} Z`, C.snow) : "")
  + rect(x - 6, y + 83, 50, 5, C.wood, { r: 2, line: 2 });

const candle = (x: number, y: number) =>
  glow(x, y - 16, 20, C.lamp, 0.65) + rect(x - 2.5, y - 12, 5, 12, C.cream, { r: 1, line: 1.5 })
  + path(`M${x} ${y - 22} Q${x + 4} ${y - 15} ${x} ${y - 13} Q${x - 4} ${y - 15} ${x} ${y - 22} Z`, C.lamp, { line: 1.2, stroke: C.orange });

const manger = (x: number, y: number, s = 1) => group(
  stroke("M-15 0 L-9 -10 M15 0 L9 -10", C.ink, 6) + stroke("M-15 0 L-9 -10 M15 0 L9 -10", C.wood, 3)
  + path("M-22 -17 Q-16 -25 -8 -21 Q0 -27 8 -21 Q17 -25 22 -17 Z", C.gold, { line: 2 })
  + path("M-13 -19 Q-12 -27 -1 -27 L8 -26 L8 -18 Z", C.white, { line: 1.8 }) + stroke("M-6 -26 Q-4 -22 -6 -19 M1 -26 Q3 -22 1 -19", C.snowShade, 1.4)
  + oval(11, -24, 5.5, 5.5, C.skin1, { line: 1.8 }) + stroke("M8.5 -24 Q9.5 -23 10.5 -24 M12.5 -24 Q13.5 -23 14.5 -24", C.ink, 1.1)
  + path("M-22 -18 L22 -18 L16 -6 L-16 -6 Z", C.wood, { line: 2.2 }) + stroke("M-19 -12 L19 -12", C.woodDark, 1.4), x, y, s);

/** Stable roof and posts, peak at (x, y). */
const stable = (x: number, y: number, w: number, floor: number) => {
  const l = x - w / 2, r = x + w / 2, eave = y + 34;
  return path(`M${l + 6} ${floor} L${l + 6} ${eave} L${x} ${y + 4} L${r - 6} ${eave} L${r - 6} ${floor} Z`, "#4a2c2b", { line: 2 })
    + glow(x, floor - 34, w * 0.5, C.lamp, 0.95)
    + rect(l + 3, eave - 2, 8, floor - eave + 2, C.wood, { line: 2 }) + rect(r - 11, eave - 2, 8, floor - eave + 2, C.wood, { line: 2 })
    + path(`M${l - 9} ${eave + 3} L${x} ${y - 6} L${r + 9} ${eave + 3} L${r + 4} ${eave + 10} L${x} ${y + 6} L${l - 4} ${eave + 10} Z`, C.gold, { line: 2.2 });
};

type Kid = { robe: string; skin?: string; hair?: string; style?: "short" | "bun" | "long" | "curly" | "bob"; face?: "smile" | "grin" | "oh" | "flat" | "worried"; wear?: string; behind?: string };
/** A Sunday-school child in a robe, feet at (x, y). `wear` is drawn over them, head centre at (0, -47). */
const kid = (x: number, y: number, k: Kid, s = 0.62) =>
  (k.behind ? group(k.behind, x, y, s) : "")
  + person(x, y, { scale: s, coat: k.robe, legs: k.robe, skin: k.skin ?? C.skin1, hair: k.hair ?? C.hairBrown, hairStyle: k.style ?? "short", face: k.face ?? "smile", extra: k.wear });

/** A tea towel for a headcloth. */
const cloth = (c: string, band: string) =>
  path("M-14 -40 Q-19 -65 0 -65 Q19 -65 14 -40 Q17 -33 14 -30 Q9 -36 11 -49 Q0 -56 -11 -49 Q-9 -36 -14 -30 Q-17 -33 -14 -40 Z", c, { line: 2 })
  + stroke("M-13.5 -54 Q0 -61 13.5 -54", band, 2.6);
const crook = stroke("M-20 2 L-20 -56 Q-20 -66 -28 -65 Q-34 -63 -32 -56", C.ink, 5) + stroke("M-20 2 L-20 -56 Q-20 -66 -28 -65 Q-34 -63 -32 -56", C.wood, 2.6);
const crown = (c: string) => path("M-11 -57 L-13 -71 L-6 -64 L0 -73 L6 -64 L13 -71 L11 -57 Q0 -61 -11 -57 Z", C.gold, { line: 2 }) + oval(0, -62, 2, 2, c);
const gift = (c: string) => rect(-7, -26, 14, 11, c, { r: 2, line: 2 }) + stroke("M0 -25 L0 -16", C.gold, 2.4);
const halo = `<ellipse cx="0" cy="-67" rx="11" ry="3.6" fill="none" stroke="${C.ink}" stroke-width="5.4"/><ellipse cx="0" cy="-67" rx="11" ry="3.6" fill="none" stroke="${C.gold}" stroke-width="2.8"/>`;
const WING = "M6 -30 Q22 -50 31 -40 Q36 -32 29 -26 Q32 -20 24 -16 Q18 -10 6 -18 Z";
const wings = path(WING, C.white, { line: 2.2 }) + `<g transform="scale(-1 1)">${path(WING, C.white, { line: 2.2 })}</g>`;
/** A child being a sheep: cotton-wool hood and floppy ears. */
const fleece = [-12, -8, 0, 8, 12].map((x, i) => oval(x, i % 4 ? -59 - (i === 2 ? 2 : 0) : -52, 6, 5.5, C.white, { line: 1.7 })).join("")
  + path("M-13 -50 Q-23 -50 -21 -41 Q-15 -40 -13 -45 Z M13 -50 Q23 -50 21 -41 Q15 -40 13 -45 Z", C.hairDark, { line: 1.6 })
  + [[-6, -30], [4, -31], [-2, -23], [8, -22], [-9, -21]].map(([x, y]) => stroke(`M${x - 2} ${y} Q${x} ${y - 3} ${x + 2} ${y}`, C.snowShade, 1.8)).join("");
const veil = path("M-14 -30 Q-20 -64 0 -65 Q20 -64 14 -30 Q9 -36 11.5 -48 Q0 -58 -11.5 -48 Q-9 -36 -14 -30 Z", C.sky, { line: 2 });

/** The whole Sunday school, around the stable at x = 0, with the stage floor at y = 0. June is one of the angels. */
const cast = () =>
  // Back row, on a riser: three kings, then the angels
  rect(-127, -15, 78, 16, C.wood, { r: 2, line: 2 }) + rect(47, -15, 80, 16, C.wood, { r: 2, line: 2 })
  + kid(-112, -14, { robe: C.purple, skin: C.skin3, hair: C.hairDark, style: "curly", wear: crown(C.red) + gift(C.red) })
  + kid(-88, -14, { robe: C.seal, face: "flat", wear: crown(C.blue) + gift(C.teal) }, 0.68)
  + kid(-64, -14, { robe: C.teal, skin: C.skin2, hair: C.hairDark, face: "grin", wear: crown(C.green) + gift(C.pink) }, 0.58)
  + kid(64, -14, { robe: C.cream, skin: C.skin3, hair: C.hairDark, style: "bun", face: "oh", behind: wings, wear: halo }, 0.64)
  + june(88, -13, { scale: 0.8, face: "grin" })
  + kid(112, -14, { robe: C.cream, skin: C.skin2, hair: C.hairDark, style: "bob", behind: wings, wear: halo }, 0.62)
  // Front row: shepherds and sheep, Mary and Joseph, more shepherds
  + kid(-100, 2, { robe: C.white, skin: C.skin1, face: "grin", wear: fleece }, 0.52)
  + kid(-76, 2, { robe: C.orange, skin: C.skin2, hair: C.hairDark, face: "worried", wear: cloth(C.cream, C.red) + crook }, 0.62)
  + kid(-52, 2, { robe: C.pine, skin: C.skin1, face: "oh", wear: cloth(C.sky, C.white) }, 0.56)
  + kid(-24, 1, { robe: C.blue, skin: C.skin1, hair: C.hairBrown, style: "long", wear: veil }, 0.64)
  + kid(24, 1, { robe: C.stoneDark, skin: C.skin1, hair: C.hairDark, wear: cloth(C.stone, C.woodDark) }, 0.68)
  + kid(54, 2, { robe: C.navy, skin: C.skin3, hair: C.hairDark, wear: cloth(C.lamp, C.red) }, 0.56)
  + kid(78, 2, { robe: C.white, skin: C.skin3, face: "smile", wear: fleece }, 0.5);

/** Stage light catching the edge of a head seen from behind; side 1 is the right. */
const rim = (side: 1 | -1) => stroke(`M${side * 3} -59.6 Q${side * 10.5} -58.5 ${side * 11.2} -49`, C.lamp, 1.8, 0.75);

/** Someone in a pew, seen from behind. */
const sitter = (x: number, y: number, s: number, coat: string, hair: string, hairStyle: "short" | "bun" | "curly" | "bob") =>
  person(x, y, { scale: s, back: true, coat, hair, hairStyle, extra: rim(x < 160 ? 1 : -1) });
const pewBack = (x: number, y: number, w: number, h: number, c: string = C.woodDark) =>
  rect(x, y, w, h, c, { line: 2.4 }) + rect(x - 2, y - 3, w + 4, 7, C.wood, { r: 3, line: 2.2 });

const church: Art = () =>
  gradient(WALL) + glow(160, 80, 170, C.orange, 0.4)
  // open timber roof
  + path("M0 0 L320 0 L320 38 L160 -34 L0 38 Z", "#3a2530") + stroke("M-4 41 L98 -5 M324 41 L222 -5", C.ink, 11) + stroke("M-4 41 L98 -5 M324 41 L222 -5", C.wood, 6.5)
  + arched(16, 26, 3) + arched(266, 26, 8)
  + path("M158 2 L162 2 L162 6 L167 6 L167 10 L162 10 L162 20 L158 20 L158 10 L153 10 L153 6 L158 6 Z", C.wood, { line: 1.8 })
  // stage
  + rect(22, 124, 276, 28, C.woodDark, { line: 2.4 }) + rect(18, 119, 284, 8, C.wood, { r: 3, line: 2.2 })
  + stable(160, 40, 104, 120)
  + candle(30, 119) + candle(290, 119)
  + group(cast(), 160, 120)
  + manger(160, 126, 0.72)
  // the congregation, and the aisle
  + rect(0, 150, 320, 30, "#3a2530") + path("M138 152 L182 152 L204 180 L116 180 Z", C.red, { line: 2 })
  + sitter(24, 189, 0.95, C.purple, C.hairGray, "bun") + sitter(66, 191, 0.95, C.navy, C.hairDark, "short") + sitter(100, 194, 0.8, C.orange, C.hairBrown, "bob")
  + sitter(222, 190, 0.92, C.pine, C.hairBrown, "short") + sitter(258, 191, 0.95, C.seal, C.hairDark, "curly") + sitter(298, 190, 0.95, C.steel, C.hairGray, "short")
  + pewBack(-6, 168, 124, 16) + pewBack(202, 168, 126, 16);

const pew: Art = () =>
  gradient(WALL) + glow(206, 70, 170, C.orange, 0.45)
  + arched(14, 6, 5)
  + rect(66, 98, 260, 54, C.woodDark, { line: 2.4 }) + rect(60, 92, 270, 8, C.wood, { r: 3, line: 2.2 })
  + stable(196, 12, 100, 93)
  + group(cast(), 196, 93, 0.96) + manger(196, 99, 0.7)
  // the pew: Sam, you, a neighbour
  + sitter(292, 206, 1.65, C.purple, C.hairGray, "bun")
  + you(132, 206, { scale: 2.15, extra: rim(1)
    // snow not yet melted on hair and shoulders
    + path("M-9.5 -57 Q-9 -62.5 -2 -63.5 Q5 -64 6 -61 Q3 -58.5 0 -60 Q-3 -57 -5 -58.5 Q-7 -55.5 -9.5 -57 Z", C.white, { line: 1 })
    + stroke("M-4 -54 Q-6 -48 -4 -42 M3 -55 Q4 -48 3 -42", "#5a4238", 1.2)
    + path("M8 -36.5 Q14 -35 16.5 -27 Q13.5 -25.5 12.5 -28.5 Q10 -28 9.5 -31 Q7 -32 8 -36.5 Z", C.white, { line: 1.2 })
    + [[1, -27], [5, -24], [-4, -29], [9, -21], [-3, -22]].map(([a, b]) => oval(a, b, 1.1, 1.1, C.white)).join("") })
  + group(sam(0, 0, { scale: 2, back: true, extra: rim(1) + stroke("M-5 -56 Q-8 -49 -5 -42 M1 -57 Q2 -49 0 -41", "#9c4a22", 1.3) }), 57, 208, 1, 15)
  + pewBack(-6, 156, 332, 40)
  + [[18, C.seal], [29, C.navy], [250, C.navy], [261, C.seal]].map(([x, c]) => rect(Number(x), 164, 10, 14, String(c), { r: 1.5, line: 1.8 }) + stroke(`M${Number(x) + 5} 167 L${Number(x) + 5} 173 M${Number(x) + 3} 169 L${Number(x) + 7} 169`, C.gold, 1)).join("")
  + rect(12, 173, 34, 9, C.wood, { r: 2, line: 2 }) + rect(244, 173, 34, 9, C.wood, { r: 2, line: 2 });

export const art: Record<string, Art> = { church, pew };
