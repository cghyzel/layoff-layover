import { C, type Art, glow, gradient, group, oval, path, person, rect, stroke, text, you } from "../cartoon";

const mirror = (inner: string) => `<g transform="scale(-1 1)">${inner}</g>`;

/** The license: a photo, two lines, and a dashed outline where the star should be. */
const license = rect(-15, -10, 30, 20, C.cream, { r: 3, line: 2 }) + rect(-12, -6, 9, 12, C.sky, { r: 1.5 })
  + oval(-7.5, -1, 2.8, 3, C.skin1) + path("M-12 6 Q-7.5 0 -3 6 Z", C.gold)
  + stroke("M0 6.5 L11 6.5", C.steel, 1.5)
  + group(path("M0 -6 L1.7 -2.2 L5.8 -1.8 L2.7 0.9 L3.6 5 L0 2.9 L-3.6 5 L-2.7 0.9 L-5.8 -1.8 L-1.7 -2.2 Z", C.white, { line: 1.1, stroke: C.red }).replace("/>", ' stroke-dasharray="1.5 1.7"/>'), 6.5, -2.2);

/** SFO before sunrise: glass wall, curved white trusses, dark hills with the lights still on. */
const hall = () => gradient(["#10173a", C.night, "#323a72"], 0, 0, 320, 122)
  + path("M0 104 Q40 78 84 95 Q130 72 178 92 Q230 70 268 90 Q300 80 320 88 L320 124 L0 124 Z", "#0c1130")
  + [[18, 104], [36, 98], [58, 107], [132, 97], [122, 88], [213, 98], [208, 110], [217, 113], [288, 86], [303, 88], [314, 87]].map(([x, y]) => oval(x, y, 1.3, 1.3, C.lamp)).join("")
  + [30, 92, 154, 216, 278].map((x) => stroke(`M${x} 20 L${x} 122`, C.steel, 2.4)).join("") + stroke("M0 68 L320 68", C.steel, 2.4)
  + path("M0 0 L320 0 L320 30 Q160 -8 0 30 Z", C.dusk)
  + stroke("M-4 32 Q160 -6 324 32", C.ink, 9) + stroke("M-4 32 Q160 -6 324 32", C.white, 5)
  + stroke("M-4 50 Q160 12 324 50", C.ink, 6.5) + stroke("M-4 50 Q160 12 324 50", C.white, 3)
  + Array.from({ length: 16 }, (_, i) => {
    const y = (x: number) => 32 - 38 * (x / 320) * (1 - x / 320) * 2;
    const x = i * 21 + 2;
    return stroke(`M${x} ${y(x) + 2} L${x + 10} ${y(x + 10) + 17} L${x + 21} ${y(x + 21) + 2}`, C.pale, 1.8);
  }).join("")
  + gradient(["#a59db5", C.floorShade, "#c7bfd0"], 0, 120, 320, 60) + stroke("M0 121 L320 121", C.ink, 2.2);

const arch = path("M222 150 L222 64 Q222 54 232 54 L272 54 Q282 54 282 64 L282 150 L271 150 L271 74 L233 74 L233 150 Z", C.pale, { line: 2.4 })
  + rect(233, 74, 38, 75, C.teal, { a: 0.3 }) + oval(252, 64, 4, 4, C.red, { line: 1.8 });

const belt = rect(286, 92, 50, 48, C.steel, { r: 7, line: 2.4 }) + rect(294, 106, 40, 34, C.ink, { r: 3 })
  + stroke("M301 108 L301 128 M309 108 L309 128 M317 108 L317 128", C.dusk, 5)
  + stroke("M272 150 L272 172 M308 150 L308 172", C.ink, 5) + rect(262, 140, 64, 11, C.pale, { r: 5, line: 2.2 })
  + [270, 281, 292, 303, 314].map((x) => oval(x, 145.5, 2.6, 2.6, C.steel, { line: 1.3 })).join("")
  + rect(278, 115, 14, 18, C.red, { r: 4, line: 2 }) + rect(277, 111, 16, 6, C.gold, { r: 2, line: 1.8 }) + rect(280, 121, 10, 6, C.cream, { r: 1 })
  + path("M267 128 L303 128 L299 140 L271 140 Z", C.blue, { line: 2.2 });

const checkpoint: Art = () => hall()
  + glow(164, 84, 80, C.lamp, 0.5) + oval(152, 164, 74, 13, C.lamp, { a: 0.45 })
  // The sign.
  + stroke("M139 20 L139 32 M189 20 L189 32", C.ink, 2.4) + rect(124, 30, 80, 20, C.navy, { r: 5, line: 2.4 }) + text("ID CHECK", 164, 44.5, 13, C.white)
  + arch + belt
  // Forty people, sighing as one.
  + person(3, 138, { scale: 0.85, coat: C.pine, skin: C.skin2, face: "tired", hat: C.red })
  + person(34, 136, { scale: 0.85, coat: C.purple, hair: C.hairGray, hairStyle: "bun", glasses: true, face: "flat" })
  + person(64, 138, { scale: 0.85, coat: C.teal, skin: C.skin3, face: "tired", hairStyle: "curly" })
  + person(17, 165, { scale: 1.08, coat: C.blue, hair: C.hairBrown, face: "tired" })
  + person(52, 165, { scale: 1.08, coat: C.red, skin: C.skin2, hairStyle: "bob", face: "flat", scarf: C.cream })
  + stroke("M4 142 Q36 154 70 142", C.ink, 6) + stroke("M4 142 Q36 154 70 142", C.navy, 3)
  + [4, 70].map((x) => stroke(`M${x} 140 L${x} 174`, C.ink, 4.5) + oval(x, 175, 8, 2.6, C.ink) + oval(x, 138, 3.6, 3.6, C.gold, { line: 1.8 })).join("")
  // The officer, the podium and the card.
  + group(mirror(person(0, 0, { coat: C.navy, skin: C.skin3, hairStyle: "bun", face: "flat", arm: "out", extra: path("M-6 -29 L-1 -29 L-3.5 -23 Z", C.gold, { line: 1.3 }) })), 186, 150, 1.4)
  + path("M163 119 L209 119 L205 166 L167 166 Z", C.wood, { line: 2.6 }) + rect(158, 112, 56, 9, C.woodDark, { r: 4, line: 2.4 })
  + group(license, 145, 102, 1.3, -8)
  + oval(160, 106, 4.4, 3.6, C.skin3, { line: 1.8 })
  // You, with the presents in the bag.
  + you(101, 174, { scale: 1.42, bag: C.red });

export const art: Record<string, Art> = { checkpoint };
