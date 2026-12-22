import { C, type Art, glow, gradient, group, outline, oval, path, person, rect, snowfall, stroke, you } from "../cartoon";

const PINE_WALL = "#a96a3a", PLANK = "#8f5630", BEAM = "#5f381f", MORTAR = "#6a5c50";
const LEATHER = "#b9322f", LEATHER_DARK = "#8a2126", LEATHER_LIGHT = "#d95a4c";
const SLATE = "#76809a", SLATE_LINE = "#5d667f";
const STONES = [C.stone, C.stoneDark, "#b3a08a", "#a39890", "#cbb99c", "#8d8580", "#b08f74"];

/** Rows of big rounded fieldstones, the same every time. */
function fieldstone(x: number, y: number, w: number, h: number): string {
  let k = 11 + x;
  const next = () => (k = (k * 16807) % 2147483647) / 2147483647;
  let out = rect(x, y, w, h, MORTAR);
  for (let sy = y; sy < y + h - 3; ) {
    const sh = Math.min(10 + next() * 4, y + h - sy);
    for (let sx = x; sx < x + w - 1; ) {
      let sw = 12 + next() * 12;
      if (x + w - sx - sw < 9) sw = x + w - sx;
      out += rect(sx + 0.8, sy + 0.8, sw - 1.6, sh - 1.6, STONES[Math.floor(next() * STONES.length)], { r: 4.5 });
      sx += sw;
    }
    sy += sh;
  }
  return out + rect(x, y, w, h, "none", { line: 2.4 });
}

const pine = (x: number, base: number, s: number) => group(
  path("M0 -44 Q5 -32 11 -28 Q8 -27 6 -27 Q10 -16 17 -12 Q12 -11 9 -11 Q13 -4 20 0 L-20 0 Q-13 -4 -9 -11 Q-12 -11 -17 -12 Q-10 -16 -6 -27 Q-8 -27 -11 -28 Q-5 -32 0 -44 Z", C.pine, { line: 1.6 })
  + path("M0 -44 Q5 -32 11 -28 Q4 -31 0 -28 Q-4 -31 -11 -28 Q-5 -32 0 -44 Z", C.snow), x, base, s);

/** A deep timber window with snow drifted on the sill. */
function lodgeWindow(x: number, y: number, w: number, h: number, view: string, seed: number): string {
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">`
    + gradient([C.dusk, "#7f7fb8", "#e8b9b4"], x, y, w, h) + path(`M${x} ${y + h - 15} Q${x + w / 2} ${y + h - 21} ${x + w} ${y + h - 14} L${x + w} ${y + h} L${x} ${y + h} Z`, C.snowShade)
    + view + snowfall(Math.round(w / 3), seed, x, y, w, h)
    + path(`M${x} ${y + h} L${x} ${y + h - 6} Q${x + w * 0.3} ${y + h - 9} ${x + w * 0.55} ${y + h - 4} T${x + w} ${y + h - 5} L${x + w} ${y + h} Z`, C.snow) + "</svg>"
    + stroke(`M${x + w / 2} ${y} L${x + w / 2} ${y + h} M${x} ${y + 17} L${x + w} ${y + 17}`, BEAM, 2.6)
    + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${C.ink}" stroke-width="7"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${C.woodDark}" stroke-width="3.6"/>`;
}

/** The small jet that brought you, nose left, on the snowy ramp. */
const jet = (x: number, y: number) => group(
  path("M22 -4 L31 -19 L38 -19 L35 -2 Z", C.teal, { line: 1.6 }) + path("M28 -20 L44 -20 L42 -17 L29 -17 Z", C.white, { line: 1.4 })
  + path("M-30 2 Q-26 -6 -14 -6 L34 -5 Q38 -3 34 0 L14 7 L-20 7 Q-29 7 -30 2 Z", C.white, { line: 1.8 })
  + rect(14, -9, 14, 6, C.steel, { r: 3, line: 1.5 }) + path("M-25 -1 L-20 -4 L-18 -1 Z", C.ink)
  + [-10, -4, 2, 8].map((i) => oval(i, 0, 1.4, 1.7, C.lamp)).join("") + stroke("M-18 7 L-18 11 M12 7 L12 11", C.ink, 2), x, y, 0.84);

/** Leaded glass shade on a brass stem; (x, y) is the foot. */
const glassLamp = (x: number, y: number, s = 1) => glow(x, y - 24 * s, 44 * s, C.lamp, 0.55) + group(
  rect(-1.5, -18, 3, 18, C.gold, { line: 1.4 }) + oval(0, 0, 8, 2.4, C.gold, { line: 1.6 })
  + path("M-6 -36 Q-17 -30 -18 -17 Q0 -12 18 -17 Q17 -30 6 -36 Z", C.lamp, { line: 2 })
  + path("M-18 -17 Q0 -12 18 -17 L17.5 -21.5 Q0 -16.5 -17.5 -21.5 Z", C.red) + path("M-6 -36 L6 -36 L8 -33 Q0 -31 -8 -33 Z", C.green)
  + stroke("M-3 -34 Q-7 -26 -7 -14.5 M3 -34 Q7 -26 7 -14.5 M-17 -22 Q0 -16.5 17 -22", C.ink, 1.1) + `<path d="M-6 -36 Q-17 -30 -18 -17 Q0 -12 18 -17 Q17 -30 6 -36 Z" fill="none" ${outline(2)}/>`, x, y, s);

const tvc: Art = () => {
  const wall = rect(0, 0, 320, 134, PINE_WALL)
    + Array.from({ length: 17 }, (_, i) => stroke(`M${i * 20 + 4} 14 L${i * 20 + 4} 130`, PLANK, 1.6)).join("")
    + rect(-4, 126, 328, 8, BEAM, { line: 2 });
  // Timber ceiling, sloping down from the chimney
  const roof = path("M-5 -5 L325 -5 L325 26 L160 4 L-5 26 Z", BEAM, { line: 2.4 })
    + stroke("M-5 19 L150 -2 M325 19 L170 -2", C.woodDark, 5);
  const windows = lodgeWindow(16, 40, 66, 58, pine(30, 90, 0.95) + pine(66, 92, 1.1) + pine(49, 88, 0.6), 4)
    + lodgeWindow(238, 40, 70, 58, pine(250, 80, 0.5) + jet(267, 81), 9);
  const floor = rect(0, 134, 320, 46, SLATE)
    + stroke("M0 146 L320 146 M0 162 L320 162", SLATE_LINE, 1.8)
    + [-150, -105, -62, -20, 20, 62, 105, 150].map((d) => stroke(`M${160 + d} 134 L${160 + d * 1.5} 180`, SLATE_LINE, 1.8)).join("");

  const chimney = fieldstone(122, -4, 76, 70) + fieldstone(108, 66, 104, 68)
    + path("M127 134 L127 104 Q127 84 160 84 Q193 84 193 104 L193 134 Z", "#3a2a2c", { line: 3 })
    + rect(100, 60, 120, 10, C.wood, { r: 3, line: 2.6 })
    + stroke("M104 60 Q122 68 140 60 Q160 68 180 60 Q200 68 216 60", C.pine, 6) + [113, 131, 150, 170, 189, 207].map((x, i) => oval(x, 64, 2.4, 2.4, i % 2 ? C.lamp : C.red, { line: 1 })).join("")
    + path("M98 134 L222 134 L228 143 L92 143 Z", C.stoneDark, { line: 2.4 });
  const fire = glow(160, 116, 34, C.orange, 0.8)
    + path("M138 132 Q132 118 141 108 Q143 115 147 116 Q146 100 160 90 Q160 103 168 108 Q172 104 172 99 Q186 114 181 132 Z", C.orange, { line: 2 })
    + path("M146 132 Q142 122 149 116 Q152 120 154 120 Q154 110 161 104 Q162 114 168 118 Q176 124 172 132 Z", C.lamp)
    + group(rect(-21, -4, 42, 8, C.woodDark, { r: 4, line: 2 }), 160, 131, 1, -5) + group(rect(-20, -4, 40, 8, C.wood, { r: 4, line: 2 }), 160, 131, 1, 6);
  const firelight = glow(160, 118, 125, C.orange, 0.42) + path("M112 143 L208 143 L240 180 L80 180 Z", C.lamp, { a: 0.28 });

  // Arlene in a red club chair, holding out pie
  const chair = (inner: string) => path("M-33 -4 Q-37 -78 -26 -84 Q0 -92 26 -84 Q37 -78 33 -4 Z", LEATHER_DARK, { line: 2.6 })
    + path("M-24 -20 Q-27 -74 -20 -78 Q0 -84 20 -78 Q27 -74 24 -20 Z", LEATHER) + [-12, 0, 12].map((x) => oval(x, -73, 1.5, 1.5, LEATHER_DARK)).join("")
    + rect(-26, -26, 52, 21, LEATHER, { r: 6, line: 2.2 }) + inner
    + [-1, 1].map((d) => path(`M${d * 25} -2 L${d * 25} -36 Q${d * 25} -43 ${d * 33} -43 Q${d * 41} -43 ${d * 41} -35 L${d * 40} -2 Z`, LEATHER, { line: 2.4 }) + stroke(`M${d * 29} -38 Q${d * 33} -41 ${d * 37} -38`, LEATHER_LIGHT, 2.4)).join("");
  // A wedge seen from the side: point left, crimped crust right, cherries spilling out
  const pie = oval(0, 3, 15, 3.6, C.white, { line: 1.8 }) + path("M-12 1 L9 -8 L10 2 L-11 3 Z", C.red, { line: 1.6 })
    + [-6, -1, 4].map((x) => oval(x, -0.2 - (x + 6) * 0.12, 1.9, 1.9, C.seal)).join("")
    + path("M-13 1 L6 -10 Q14 -13 13 -6 L10 -5 Z", "#eebb70", { line: 1.6 }) + stroke("M-3 -3.4 L1 -3.6 M2 -6.4 L6 -6.6", C.woodDark, 1.2);
  const arlene = group(chair(person(0, -4, { sit: true, scale: 1.3, coat: C.pine, legs: C.navy, hair: C.hairGray, hairStyle: "bob", face: "grin", glasses: true, scarf: C.cream, arm: "out" })), 80, 173)
    + oval(114, 142, 4.4, 4.4, C.skin1, { line: 2 }) + group(pie, 115, 133, 1.15);

  // Euchre under the window
  const cards = (x: number, y: number, r: number) => group([-14, 0, 14].map((a) => group(rect(-2.6, -9, 5.2, 8, C.white, { r: 1, line: 1.1 }), 0, 0, 1, a)).join(""), x, y, 1, r);
  const stool = (x: number) => rect(x - 13, 112, 26, 34, C.woodDark, { r: 5, line: 2 }) + stroke(`M${x - 10} 146 L${x - 11} 155 M${x + 10} 146 L${x + 11} 155`, C.ink, 3.4);
  const euchre = stool(265) + stool(300)
    + person(265, 154, { sit: true, scale: 0.88, coat: C.blue, skin: C.skin3, hair: C.hairDark, hairStyle: "curly", face: "smile" })
    + person(300, 154, { sit: true, scale: 0.88, coat: C.purple, skin: C.skin1, hair: C.hairGray, hairStyle: "bald", beard: C.hairGray, face: "smile" })
    + stroke("M282 144 L282 164 M272 166 L292 166", C.ink, 7) + stroke("M282 144 L282 164 M272 166 L292 166", C.woodDark, 3.6) + oval(282, 142, 29, 6.5, C.wood, { line: 2.2 })
    + cards(269, 140, -8) + cards(296, 140, 8) + rect(279, 139.5, 6, 3.5, C.white, { r: 0.8, line: 1 });
  const lampTable = stroke("M12 138 L10 160 M30 138 L32 160", C.ink, 5) + stroke("M12 138 L10 159 M30 138 L32 159", C.woodDark, 2.2) + rect(4, 133, 34, 6, C.wood, { r: 2.5, line: 2.2 });

  const player = you(219, 176, { scale: 1.35, scarf: C.red });
  return wall + windows + roof + floor + chimney + firelight + fire + lampTable + glassLamp(21, 133) + euchre + arlene + player;
};

export const art: Record<string, Art> = { tvc };
