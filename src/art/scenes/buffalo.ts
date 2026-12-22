import { C, type Art, glow, gradient, group, oval, path, person, rect, snowfall, stroke, text, you } from "../cartoon";

/** One wheel with a snowy hub. */
const wheel = (x: number, y: number) => oval(x, y, 12, 12, C.ink) + oval(x, y, 5, 5, C.pale, { line: 1.5 });

/** Gus's pickup with a plow on the front, facing right. Wheels touch y = 0. */
const plow = () =>
  // Bed, heaped with snow, then cab and bonnet.
  path("M2 -38 Q14 -50 28 -44 Q42 -50 52 -38 Z", C.snow, { line: 2 })
  + path("M0 -38 L54 -38 L54 -9 L0 -9 Z", C.orange, { line: 2.6 })
  + path("M52 -9 L52 -62 Q52 -68 58 -68 L84 -68 Q90 -68 93 -62 L102 -40 L124 -37 Q129 -36 129 -30 L129 -9 Z", C.orange, { line: 2.6 })
  + path("M50 -69 Q70 -77 91 -68 Z", C.snow, { line: 2 })
  + path("M58 -62 L84 -62 Q87 -62 89 -58 L96 -39 L58 -39 Z", C.navy, { line: 2 })
  + stroke("M54 -24 L127 -24", C.red, 3)
  // The blade and its arm.
  + stroke("M127 -14 L143 -14", C.ink, 6)
  + path("M145 -42 Q161 -18 150 4 L139 4 Q149 -18 134 -42 Z", C.gold, { line: 2.6 })
  + wheel(24, -11) + wheel(108, -11);

const buf: Art = () => {
  const sky = gradient(["#26306a", "#4b4a8a", "#94699b", "#f0a08f"], 0, 0, 320, 122)
    + path("M0 20 Q40 6 84 18 Q60 28 0 32 Z M226 34 Q270 20 320 28 L320 42 Q270 46 226 34 Z", C.night, { a: 0.25 });

  // The terminal: one long lit wall of glass under a roof that swoops up to a point.
  const glass = path("M-6 92 L-6 80 Q112 78 186 34 L180 122 L-6 122 Z", C.lamp, { line: 2.4 })
    + path("M-6 104 Q100 104 182 88 L180 122 L-6 122 Z", C.gold, { a: 0.45 });
  const bars = [[14, 80], [36, 79], [59, 76], [83, 71], [108, 65], [134, 56], [160, 45]]
    .map(([x, y]) => stroke(`M${x} ${y} L${x} 121`, C.woodDark, 1.8)).join("")
    + stroke("M-4 101 Q100 100 181 76", C.woodDark, 1.8);
  const roof = path("M-6 74 Q120 70 232 10 Q180 60 -6 85 Z", C.pale, { line: 2.8 })
    + path("M-6 70 Q112 66 204 22 Q130 68 -6 77 Z", C.snow, { line: 2 });
  const deck = rect(-6, 118, 340, 30, C.dusk) + rect(-6, 114, 340, 11, C.steel, { line: 2.4 }) + path("M-6 115 Q40 107 90 113 Q150 107 210 113 Q270 107 326 114 L326 117 L-6 117 Z", C.snow, { line: 1.8 });
  const sign = rect(214, 74, 78, 20, C.navy, { r: 4, line: 2.2 }) + text("BUFFALO", 253, 88.5, 13, C.white)
    + stroke("M228 94 L228 112 M278 94 L278 112", C.ink, 2.6);

  // A car in a bank, and somebody in a football hat who isn't its owner.
  const back = path("M-6 142 Q30 122 80 134 Q150 122 210 133 Q270 116 326 128 L326 182 L-6 182 Z", C.snow, { line: 2.2 });
  const car = group(path("M252 146 L254 132 Q262 130 266 121 Q282 115 299 121 Q303 130 312 132 L314 146 Z", C.teal, { line: 2.2 })
    + path("M268 130 L271 123 Q283 119 295 123 L298 130 Z", C.navy, { line: 1.6 })
    + path("M262 122 Q282 103 304 122 Q283 115 262 122 Z", C.snow, { line: 2 })
    + path("M240 154 Q246 140 260 141 Q272 137 282 143 Q300 134 328 146 L332 156 Z", C.snow, { line: 2 }), -22, -3);
  const digger = person(208, 150, { scale: 0.68, coat: C.blue, hat: C.red, skin: C.skin3, face: "grin", arm: "out",
    extra: stroke("M10 -36 L34 -14", C.ink, 4) + stroke("M10 -36 L34 -14", C.wood, 2) + path("M31 -18 L42 -12 L36 -3 L27 -10 Z", C.steel, { line: 1.8 }) });

  const road = path("M-6 152 Q160 146 326 153 L326 182 L-6 182 Z", "#aeb9d8", { line: 2.2 });
  // Gus, leaning out of the cab window.
  const gus = group(person(0, 0, { coat: C.seal, hat: C.blue, skin: C.skin3, beard: C.hairGray, face: "grin", arm: "up" }), 0, 0, 0.72);
  const truck = group(
    plow()
    + `<defs><clipPath id="buf-window"><rect x="40" y="-100" width="62" height="61"/></clipPath></defs><g clip-path="url(#buf-window)">${group(gus, 74, -14)}</g>`
    + stroke("M56 -39 L97 -39", C.ink, 2.6), 10, 168);
  const halo = glow(80, 88, 48, C.orange, 1);
  const beacon = path("M72 95 Q72 83 80 83 Q88 83 88 95 Z", C.orange, { line: 2.2 });
  const spray = group(path("M168 172 Q166 156 176 152 Q184 142 192 153 Q203 152 204 163 Q214 165 212 173 Z", C.snow, { line: 2.2 }), -10, 0);

  const front = path("M-6 172 Q50 163 120 172 Q200 178 250 170 Q290 162 326 168 L326 186 L-6 186 Z", C.snow, { line: 2.2 });
  return sky + glow(120, 98, 110, C.lamp, 0.5) + glass + bars + roof + deck + sign + back + car + digger + road
    + halo + truck + beacon + glow(80, 89, 9, C.lamp, 0.9) + spray + you(299, 180, { scale: 1.05, hat: C.pine }) + front + snowfall(55, 7);
};

export const art: Record<string, Art> = { buf };
