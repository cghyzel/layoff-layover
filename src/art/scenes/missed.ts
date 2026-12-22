import { C, type Art, glow, gradient, group, june, outline, oval, path, person, rect, snowfall, stroke, text, weather, you } from "../cartoon";

const CHAIN = [C.red, C.green, C.cream, C.blue, C.gold, C.pink];
const SIDING = "#39427a", SIDING_LINE = "#2f3769", TRIM = "#7f8bbd", SNOW_NIGHT = "#a9b9e2", SNOW_LOW = "#8596c9";

/** June's paper chain: linked rings hung in one sagging swag. */
function paperChain(x0: number, x1: number, y: number, sag: number, links: number): string {
  return Array.from({ length: links }, (_, i) => {
    const t = i / (links - 1), x = x0 + (x1 - x0) * t, ly = y + sag * (1 - (2 * t - 1) ** 2);
    const ring = (c: string, w: number) => `<ellipse cx="${x.toFixed(1)}" cy="${ly.toFixed(1)}" rx="5.4" ry="3.6" fill="none" stroke="${c}" stroke-width="${w}"/>`;
    return ring(C.ink, 4.4) + ring(CHAIN[i % CHAIN.length], 2.4);
  }).join("");
}

/** The wings off and hung over a chair back, seen through the window. */
const foldedWings = (x: number, y: number) => {
  const wing = "M1 0 Q-6 -13 -18 -11 Q-26 -7 -23 3 Q-27 11 -20 17 Q-19 27 -7 28 Q0 20 1 0 Z";
  const feathers = "M-17 4 Q-12 7 -8 5 M-15 14 Q-11 16 -7 14";
  const half = path(wing, C.white, { line: 2.2 }) + stroke(feathers, C.snowShade, 1.8);
  return group(
    stroke("M-13 -4 L-13 46 M13 -4 L13 46", C.ink, 6.5) + stroke("M-13 -4 L-13 46 M13 -4 L13 46", C.woodDark, 3)
    + rect(-17, 30, 34, 7, C.woodDark, { r: 2, line: 2 }) + rect(-17, -8, 34, 8, C.woodDark, { r: 3, line: 2 })
    + half + `<g transform="scale(-1 1)">${half}</g>`, x, y);
};

const porch: Art = () => {
  const wx = 172, wy = 52, ww = 112, wh = 70;
  const siding = Array.from({ length: 11 }, (_, i) => stroke(`M14 ${40 + i * 10} L306 ${40 + i * 10}`, SIDING_LINE, 1.6)).join("");
  const window = rect(wx - 6, wy - 6, ww + 12, wh + 12, C.pale, { r: 3, line: 2.6 })
    + gradient(["#ffd98a", "#f5b45c"], wx, wy, ww, wh)
    + glow(wx + 86, wy + 34, 44, C.white, 0.85)
    + rect(wx + 68, wy + 57, 36, 5, C.woodDark, { r: 2, line: 2 }) + stroke(`M${wx + 74} ${wy + 63} V${wy + wh} M${wx + 98} ${wy + 63} V${wy + wh}`, C.ink, 4)
    + stroke(`M${wx + 86} ${wy + 42} V${wy + 56}`, C.ink, 5) + stroke(`M${wx + 86} ${wy + 42} V${wy + 56}`, C.gold, 2)
    + path(`M${wx + 77} ${wy + 23} L${wx + 95} ${wy + 23} L${wx + 102} ${wy + 43} Q${wx + 86} ${wy + 47} ${wx + 70} ${wy + 43} Z`, "#fff6d2", { line: 2.2 })
    + group(foldedWings(0, 0), wx + 35, wy + 33, 0.96)
    + `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="none" ${outline(2.6)}/>`
    + paperChain(wx + 6, wx + ww - 6, wy + 2, 8, 14)
    + (weather.snow ? path(`M${wx - 11} ${wy + wh + 11} Q${wx - 9} ${wy + wh + 3} ${wx + 8} ${wy + wh + 4} Q${wx + 60} ${wy + wh} ${wx + ww + 5} ${wy + wh + 4} Q${wx + ww + 12} ${wy + wh + 5} ${wx + ww + 11} ${wy + wh + 11} Z`, C.snow, { line: 2.2 }) : "");
  const door = rect(94, 54, 46, 84, TRIM, { r: 3, line: 2.4 }) + rect(99, 59, 36, 79, "#7d2f3a", { r: 2, line: 2.2 })
    + rect(105, 104, 24, 26, "#692632", { r: 2, line: 1.5 })
    + oval(117, 81, 12, 12, C.pine, { line: 2.2 }) + oval(117, 81, 5.5, 5.5, "#7d2f3a", { line: 1.8 })
    + path("M117 91 L110 87 L110 96 Z M117 91 L124 87 L124 96 Z", C.red, { line: 1.6 }) + oval(130, 101, 2, 2, C.gold, { line: 1.4 });
  const post = (x: number) => rect(x, 34, 9, 106, TRIM, { r: 2, line: 2.4 });
  const print = (x: number, y: number, s: number, r = 12) => group(oval(0, 0, 2.6, 4.2, "#5d6ca6") + oval(0, 5.6, 1.9, 1.9, "#5d6ca6"), x, y, s, r);
  return gradient(["#161c42", C.night]) + rect(10, -4, 300, 146, SIDING, { line: 2.4 }) + siding
    + glow(228, 90, 100, C.lamp, 0.5) + window + door
    // Porch roof, heavy with snow
    + rect(4, 26, 312, 11, "#2a3266", { r: 2, line: 2.4 })
    + path("M-6 30 Q-4 6 26 4 Q90 -4 160 3 Q240 -5 296 4 Q324 6 326 30 Q312 37 298 30 Q270 36 244 30 Q206 37 176 30 Q140 36 112 30 Q74 37 46 30 Q18 37 -6 30 Z", weather.snow ? SNOW_NIGHT : "#4b548c", { line: 2.6 })
    // Porch floor, yard, steps
    + rect(4, 138, 312, 8, "#59639c", { r: 2, line: 2.4 }) + rect(172, 139.5, 122, 5, "#d9a765", { r: 2 })
    + post(16) + post(150) + post(296)
    + path("M-4 150 Q40 143 90 147 Q200 142 324 149 L324 184 L-4 184 Z", weather.snow ? SNOW_NIGHT : "#2c5a55", { line: 2.4 })
    + path("M180 147 Q230 144 286 147 Q300 160 304 172 Q230 184 162 172 Q168 158 180 147 Z", "#ffe2a6", { a: 0.55 })
    + path("M190 147 Q230 145 276 147 Q286 156 288 163 Q230 172 178 163 Q182 154 190 147 Z", "#fff0c9", { a: 0.7 })
    + rect(90, 141, 54, 8, weather.snow ? C.snow : C.stone, { r: 3, line: 2.2 }) + rect(86, 149, 62, 9, weather.snow ? C.snow : C.stone, { r: 3, line: 2.2 })
    + (weather.snow ? stroke("M4 172 Q30 166 50 170", SNOW_LOW, 3)
    // Sam's prints and June's, already gone in
    + print(112, 162, 0.75) + print(121, 167, 0.85) + print(114, 173, 0.95) + print(135, 162, 0.5) + print(140, 167, 0.55) + print(136, 173, 0.6) : "")
    + snowfall(46, 5)
    + you(38, 176, { scale: 1.3, bag: C.red, hat: C.navy });
};

const gate: Art = () => {
  const px = 104, py = 50, pw = 112, ph = 64;
  const jet = path("M150 66 Q150 52 172 52 L262 52 L280 28 L294 28 L288 58 Q286 72 268 74 L170 76 Q150 76 150 66 Z", "#8d99c6", { line: 2.2 })
    + path("M152 57 Q160 48 178 49 L262 49 Q264 53 258 54 Z", C.snow, { line: 1.6 }) + [0, 1, 2, 3, 4, 5].map((i) => rect(226 + i * 7, 58, 4, 5, "#3a4478", { r: 1.5 })).join("");
  const mullions = [0, 80, 160, 240, 320].map((x) => stroke(`M${x} 14 V100`, "#5b679d", 5)).join("");
  const stage = gradient(["#ffcf74", "#fff0be"], px + 6, py + 6, pw - 12, ph - 12) + glow(160, 78, 38, C.white, 0.95)
    + rect(px + 6, 101, pw - 12, 7, C.wood)
    + stroke("M178 104 L193 94 M193 104 L178 94", C.ink, 4) + stroke("M178 104 L193 94 M193 104 L178 94", C.woodDark, 2)
    + path("M174 88 L197 88 L193 97 L178 97 Z", C.wood, { line: 1.8 })
    + path("M110 56 L130 56 Q129 84 119 108 L110 108 Z", C.red, { line: 2 }) + path("M210 56 L200 56 Q202 84 206 108 L210 108 Z", C.red, { line: 2 })
    + path("M110 56 H210 V58 Q197 63 185 58 Q172 63 160 58 Q147 63 135 58 Q122 63 110 58 Z", C.red, { line: 1.8 })
    + june(151, 105, { scale: 0.76, face: "oh" });
  const device = rect(px, py, pw, ph, C.ink, { r: 8 }) + stage + `<rect x="${px + 3}" y="${py + 3}" width="${pw - 6}" height="${ph - 6}" rx="6" fill="none" stroke="${C.ink}" stroke-width="6"/>`;
  const caseBody = rect(121, 114, 78, 60, C.red, { r: 9, line: 2.8 }) + stroke("M136 122 V166 M152 122 V166 M168 122 V166 M184 122 V166", "#a93329", 3) + oval(132, 176, 5, 4, C.ink) + oval(188, 176, 5, 4, C.ink);
  // The nine-day-old, asleep over a shoulder
  const baby = path("M-21 -34 Q-20 -14 -9 -13 Q0 -16 -2 -34 Z", C.cream, { line: 2 }) + oval(-11, -37, 8, 7.5, C.skin1, { line: 2 })
    + stroke("M-15 -36 Q-13.5 -34.5 -12 -36 M-9.5 -36 Q-8 -34.5 -6.5 -36", C.ink, 1.5) + path("M-19 -38 Q-19 -47 -11 -47 Q-3 -47 -3 -38 Q-11 -42 -19 -38 Z", C.red, { line: 1.8 });
  return gradient(["#2a3266", "#333c75"]) + gradient(["#131a40", "#2b3670"], 0, 14, 320, 86)
    + rect(0, 84, 320, 16, SNOW_NIGHT) + jet + snowfall(60, 9, 0, 14, 320, 84) + mullions
    + rect(-4, 98, 328, 6, "#5b679d", { line: 2 }) + rect(-4, 104, 328, 80, "#454e86")
    + glow(160, 84, 120, C.lamp, 0.45) + oval(160, 176, 74, 9, C.ink, { a: 0.3 })
    + rect(104, 5, 112, 22, C.ink, { r: 4, line: 2 }) + text("CANCELLED", 160, 21, 14, C.orange)
    + caseBody + device
    // The half circle, nearest last
    + person(82, 146, { back: true, coat: C.teal, hair: C.hairGray, hairStyle: "curly", skin: C.skin3, scale: 1.15 })
    + person(247, 144, { back: true, coat: "#c8603a", hair: C.hairRed, hairStyle: "curly", skin: C.skin1, scale: 1.15, extra: baby })
    + person(98, 193, { back: true, coat: C.orange, hat: C.pine, hair: C.hairRed, scale: 0.95 })
    + person(222, 193, { back: true, coat: C.pink, hair: C.hairRed, skin: C.skin1, scale: 0.92 })
    + person(289, 186, { back: true, coat: C.green, hair: C.hairBrown, hairStyle: "long", skin: C.skin2, scale: 1.55 })
    + you(38, 184, { scale: 1.6 });
};

export const art: Record<string, Art> = { porch, gate };
