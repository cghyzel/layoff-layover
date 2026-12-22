import { C, type Art, chip, glow, gradient, group, june, oval, path, rect, stroke, text } from "../cartoon";

const WALL = "#4a4266";

/** Warm windows scattered over a hill. */
const windows = (spots: [number, number][]) =>
  spots.map(([x, y], i) => rect(x, y, 4, 5, i % 3 ? C.lamp : C.orange, { r: 1 })).join("");

/** One loop of the paper chain. */
const link = (x: number, y: number, c: string, turn: number) =>
  group(`<ellipse cx="0" cy="0" rx="10" ry="13" fill="none" stroke="${C.ink}" stroke-width="10"/><ellipse cx="0" cy="0" rx="10" ry="13" fill="none" stroke="${c}" stroke-width="5.6"/>`, x, y, 1, turn);

/** San Francisco at night: Sutro Tower on its hill, lit houses, a pointed tower, fog in between. */
const city = () =>
  gradient(["#161d42", C.night, C.dusk], 18, 10, 214, 108)
  + stroke("M62 24 L65 58 M72 22 L72 58 M82 24 L79 58 M63 34 L81 34 M64 47 L80 47", C.fog, 2.4)
  + oval(62, 23, 2, 2, C.red) + oval(72, 21, 2, 2, C.red) + oval(82, 23, 2, 2, C.red)
  + path("M18 78 Q42 58 72 54 Q104 58 136 88 L136 118 L18 118 Z", "#343c74", { line: 2 })
  + windows([[30, 78], [42, 70], [54, 76], [62, 64], [76, 62], [70, 76], [88, 72], [38, 86], [84, 84], [24, 88], [50, 88], [64, 86], [98, 76], [30, 68], [96, 66]])
  + path("M191 22 L206 104 L176 104 Z", "#6a72ad", { line: 2 })
  + [50, 60, 70].map((y) => stroke(`M${191 - (y - 26) * 0.13} ${y} L${191 + (y - 26) * 0.13} ${y}`, C.lamp, 2.2)).join("")
  + path("M150 118 Q170 82 196 86 Q218 72 232 70 L232 118 Z", "#2b3266", { line: 2 })
  + windows([[212, 84], [222, 78], [201, 93], [215, 96], [224, 92], [186, 92], [206, 84]])
  + path("M18 94 Q30 84 44 91 Q58 82 74 92 Q92 86 108 95 Q140 86 160 97 Q180 90 198 100 Q216 94 232 102 L232 118 L18 118 Z", C.fog, { a: 0.75 });

const burrito = () => group(
  oval(1, 13, 32, 4, C.ink, { a: 0.25 })
  + path("M-22 -9 Q-32 -8 -31 1 Q-32 10 -21 11 L-6 11 L-6 -10 Z", "#f0cf97", { line: 2.2 })
  + path("M-25 -6 Q-31 1 -25 8 Q-19 1 -25 -6 Z", C.woodDark, { line: 1.6 }) + oval(-26, -1, 1.8, 1.8, C.green) + oval(-25, 4, 1.6, 1.6, C.red)
  + path("M-12 -12 L-8 -7 L-13 -2 L-8 3 L-12 8 L-7 12 L24 11 Q33 8 30 0 Q33 -9 22 -11 Z", C.pale, { line: 2.2 })
  + stroke("M2 -7 L6 0 L1 6 M15 -8 L12 -1 L18 6", C.steel, 1.6) + stroke("M-3 -8 L-2 -3", C.white, 2), 0, 0);

const eyes = oval(-4.2, -2, 1.3, 1.8, C.ink) + oval(4.2, -2, 1.3, 1.8, C.ink);
const ox = (x: number, y: number) => group(
  path("M-9 -9 Q-17 -10 -16 -18 Q-12 -14 -6 -13 Z M9 -9 Q17 -10 16 -18 Q12 -14 6 -13 Z", C.cream, { line: 1.7 })
  + path("M-9 -6 Q-17 -8 -17 -2 Q-13 1 -9 -1 Z M9 -6 Q17 -8 17 -2 Q13 1 9 -1 Z", C.wood, { line: 1.7 })
  + path("M-10 -8 Q-8 -14 0 -14 Q8 -14 10 -8 Q10 2 8 9 Q0 14 -8 9 Q-10 2 -10 -8 Z", C.wood, { line: 2 })
  + oval(0, 7, 8, 5.2, C.cream, { line: 1.7 }) + oval(-3, 6.4, 1.2, 1.5, C.ink) + oval(3, 6.4, 1.2, 1.5, C.ink) + eyes, x, y);
const donkey = (x: number, y: number) => group(
  path("M-7 -9 Q-13 -26 -7 -27 Q-1 -24 -2 -11 Z M7 -9 Q13 -26 7 -27 Q1 -24 2 -11 Z", C.steel, { line: 1.8 })
  + path("M-9 -8 Q-7 -14 0 -14 Q7 -14 9 -8 Q9 2 7 10 Q0 15 -7 10 Q-9 2 -9 -8 Z", C.steel, { line: 2 })
  + oval(0, 8, 7, 5.2, C.pale, { line: 1.7 }) + oval(-2.6, 7.4, 1.1, 1.4, C.ink) + oval(2.6, 7.4, 1.1, 1.4, C.ink)
  + path("M-3 -13 Q0 -20 3 -13 Q0 -9 -3 -13 Z", C.hairDark, { line: 1.4 }) + eyes, x, y);

export const art: Record<string, Art> = {
  apartment: () =>
    rect(0, 0, 320, 180, WALL)
    + city()
    + `<rect x="18" y="10" width="214" height="108" rx="3" fill="none" stroke="${C.ink}" stroke-width="9"/><rect x="18" y="10" width="214" height="108" rx="3" fill="none" stroke="#8d83a8" stroke-width="5"/>`
    // The one picture in every corporate apartment
    + group(rect(-30, -19, 60, 38, C.woodDark, { r: 2, line: 2.2 }) + rect(-24, -13, 48, 26, C.pale, { r: 1 }) + text("HOME", 0, 5, 14, WALL), 276, 48, 1, 3)
    // Desk
    + rect(-5, 134, 330, 60, C.woodDark, { line: 2.4 }) + rect(0, 135, 320, 5, C.wood)
    // Laptop, the only light on
    + glow(126, 102, 118, C.teal, 0.45)
    + rect(74, 60, 104, 78, C.ink, { r: 7 }) + rect(80, 66, 92, 64, "#bff0ea", { r: 3 })
    + chip(126, 105, 1.25)
    + path("M74 138 L178 138 L192 160 Q192 164 187 164 L65 164 Q60 164 60 160 Z", C.steel, { line: 2.4 })
    + path("M82 143 L170 143 L175 152 L77 152 Z", C.navy) + stroke("M84 147.5 L168 147.5", "#bff0ea", 2) + rect(112, 155, 28, 6, C.pale, { r: 2 })
    // Your hand, about to answer
    + stroke("M206 192 Q196 170 172 163", C.ink, 25) + stroke("M206 192 Q196 170 174 164", C.gold, 20)
    + path("M168 153 Q152 147 141 154 Q136 158 142 161 Q136 166 143 168 Q153 175 166 173 Z", C.skin1, { line: 2.2 }) + stroke("M142 161 L151 161", C.ink, 1.6)
    // June, in a frame
    + group(rect(-21, -26, 42, 52, C.gold, { r: 3, line: 2.4 }) + rect(-16, -21, 32, 42, C.sky) + june(0, 20, { scale: 0.62, face: "grin" }), 34, 138, 1, -4)
    + group(burrito(), 262, 151, 1.1),

  manger: () =>
    gradient(["#2c3470", "#4b4a8a"])
    + glow(136, 104, 150, C.lamp, 0.55)
    // Toy chest
    + rect(-5, 146, 240, 40, C.woodDark, { line: 2.4 }) + rect(0, 147, 233, 5, C.wood)
    // Two links left
    + oval(38, 10, 3, 3, C.pale, { line: 1.8 }) + link(38, 27, C.red, 4) + link(38, 51, C.green, -5) + path("M32 40 Q38 45 44 40", "none", { line: 5.6, stroke: C.red })
    // Toy stable
    + path("M88 72 L88 147 L188 147 L188 72 L138 38 Z", "#5a3524", { line: 2.4 })
    + glow(138, 118, 50, C.lamp, 0.95)
    + rect(82, 72, 9, 75, C.wood, { line: 2.2, r: 2 }) + rect(185, 72, 9, 75, C.wood, { line: 2.2, r: 2 })
    + path("M138 20 L68 70 Q66 78 74 79 L138 36 L202 79 Q210 78 208 70 Z", C.wood, { line: 2.6 })
    // The ox and the donkey, looking over the back of it
    + ox(123, 98) + donkey(152, 97)
    // Peg-doll Mary and Joseph, looking down at it
    + path("M96 146 Q94 112 105 111 Q116 112 114 146 Z", C.blue, { line: 2 }) + oval(106, 106, 8, 8, C.skin2, { line: 2 }) + path("M97 113 Q93 96 106 96 Q115 97 114 102 Q104 101 101 116 Z", C.blue, { line: 1.8 }) + oval(109, 107, 1.2, 1.5, C.ink)
    + path("M162 146 Q160 107 171 106 Q182 107 180 146 Z", C.stoneDark, { line: 2 }) + oval(170, 101, 8, 8, C.skin2, { line: 2 }) + path("M163 98 Q163 90 172 91 Q181 93 179 104 Q174 98 163 98 Z", C.hairDark, { line: 1.8 }) + oval(167, 102, 1.2, 1.5, C.ink)
    // The manger, with nothing in it but straw
    + stroke("M118 147 L132 131 M158 147 L144 131", C.ink, 7.5) + stroke("M118 147 L132 131 M158 147 L144 131", C.wood, 3.6)
    + path("M113 118 Q118 111 126 114 Q138 110 150 114 Q158 111 163 118 L160 125 L116 125 Z", C.gold, { line: 2.2 })
    + path("M122 118 Q138 113 154 118 Q150 125 138 125 Q126 125 122 118 Z", "#a8701f")
    + path("M112 122 L164 122 L156 138 L120 138 Z", C.wood, { line: 2.4 }) + stroke("M117 130 L159 130", C.woodDark, 2)
    + stroke("M120 121 L117 128 M130 121 L131 126 M147 121 L145 127 M156 121 L159 127", C.gold, 2.4)
    // Moon night light
    + glow(38, 122, 44, C.lamp, 0.8) + path("M42 104 A19 19 0 1 0 56 132 A16 16 0 0 1 42 104 Z", C.lamp, { line: 2.2 }) + rect(27, 139, 24, 8, C.white, { r: 3, line: 2 })
    // A wooden lamb, waiting its turn
    + stroke("M212 140 L212 146 M224 140 L224 146", C.ink, 3.6) + path("M206 134 Q203 126 211 125 Q216 120 222 125 Q231 124 230 132 Q233 140 224 141 L211 141 Q204 141 206 134 Z", C.cream, { line: 2 }) + oval(205, 130, 5, 5.5, C.hairDark, { line: 1.6 }) + oval(203.6, 129, 1, 1.2, C.white)
    // June in bed, awake
    + path("M296 74 Q326 66 330 78 L330 190 L296 190 Z", C.wood, { line: 2.4 })
    + path("M246 122 Q240 98 268 98 Q308 94 306 122 Q304 136 274 136 Q250 136 246 122 Z", C.white, { line: 2.2 })
    + june(268, 170, { scale: 1.5, face: "worried", costume: false })
    // A hand on the sore ear
    + stroke("M281 142 Q300 140 291 122", C.ink, 11) + stroke("M281 142 Q300 140 291 124", C.pink, 6.6) + oval(289, 117, 5.5, 6, C.skin1, { line: 2 })
    + path("M222 152 Q246 142 270 146 Q300 142 330 150 L330 190 L222 190 Z", C.purple, { line: 2.4 }) + stroke("M226 158 Q248 149 270 153 Q300 149 326 156", C.pink, 3),
};
