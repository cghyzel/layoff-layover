import { C, type Art, glow, gradient, group, june, oval, path, rect, sam, snowfall, stroke, text, weather } from "../cartoon";

/** A moulded plastic chair; (x, y) is the middle of the seat's front edge. */
const chair = (x: number, y: number) =>
  path(`M${x - 24} ${y - 8} Q${x - 28} ${y - 46} ${x - 20} ${y - 48} L${x + 20} ${y - 48} Q${x + 28} ${y - 46} ${x + 24} ${y - 8} Z`, C.orange, { line: 2.2 })
  + rect(x - 8, y - 42, 16, 5, "#b85f22", { r: 2.5 })
  + rect(x - 28, y - 10, 56, 11, C.orange, { r: 5, line: 2.2 });

/** Seven in the evening over a small town: a steeple, two lit houses, snow unless home is Atlanta. */
const town = () =>
  gradient(["#111735", C.night, "#33397a"], 12, 16, 72, 72)
  + path("M12 74 Q30 64 50 71 Q70 64 84 69 L84 88 L12 88 Z", weather.snow ? "#8f9dcc" : "#2c4a4a")
  + path("M27 74 L27 50 L32.5 33 L38 50 L38 58 L52 66 L52 76 L27 76 Z", "#3d4685", { line: 1.5 })
  + rect(30.5, 53, 4, 7, C.lamp, { r: 2 }) + rect(42, 67, 4, 5, C.lamp)
  + path("M59 78 L59 67 L67.5 60 L76 67 L76 78 Z", "#3d4685", { line: 1.5 }) + rect(65, 69, 5, 5, C.lamp)
  + path("M12 78 Q35 73 55 78 Q72 74 84 77 L84 88 L12 88 Z", weather.snow ? "#c3cdea" : "#355a50")
  + snowfall(26, 5, 13, 17, 70, 68);

const wings = (x: number, y: number) => {
  const wing = path("M1 0 Q-3 -20 -12 -33 Q-24 -40 -24 -26 Q-29 -20 -22 -14 Q-23 -7 -14 -6 Q-12 1 1 0 Z", C.white, { line: 2.4 })
    + stroke("M-18 -26 Q-9 -16 -4 -5 M-17 -14 Q-10 -10 -5 -4", C.snowShade, 1.8);
  return group(wing, x, y) + `<g transform="translate(${x} ${y}) scale(-1 1)">${wing}</g>`
    + `<g fill="none"><ellipse cx="${x}" cy="${y - 33}" rx="11" ry="4" stroke="${C.ink}" stroke-width="5.6"/><ellipse cx="${x}" cy="${y - 33}" rx="11" ry="4" stroke="${C.gold}" stroke-width="2.8"/></g>`;
};

const fish = (x: number, y: number, c: string, flip = 1) =>
  `<g transform="translate(${x} ${y}) scale(${flip} 1)">${path("M-6 0 L-13 -5 L-13 5 Z", c, { line: 1.4 })}${oval(0, 0, 7.5, 5, c, { line: 1.4 })}${oval(3.5, -1, 1.1, 1.4, C.ink)}</g>`;

const tank = () =>
  rect(246, 116, 68, 42, C.wood, { r: 2, line: 2.2 }) + stroke("M280 120 L280 155", C.woodDark, 2)
  + rect(249, 60, 62, 56, C.ink, { r: 4 })
  + gradient(["#c6fbf3", "#66d6d2", "#2f9fae"], 253, 67, 54, 45)
  + rect(253, 106, 54, 6, C.cream)
  + stroke("M260 107 Q256 98 261 90 Q265 84 261 79 M299 107 Q303 99 299 92 M294 107 Q291 102 293 98", C.pine, 2.6)
  + fish(276, 82, C.orange) + fish(287, 97, C.gold, -1)
  + oval(268, 74, 1.4, 1.4, C.white) + oval(271, 70, 1, 1, C.white);

const sleeve = (d: string) => stroke(d, C.ink, 13.4) + stroke(d, C.green, 8.8);

const waitingRoom: Art = () =>
  gradient(["#46557f", "#64759c"], 0, 0, 320, 132)
  + rect(0, 96, 320, 40, "#42527a") + rect(0, 94, 320, 3, "#8494b8")
  + rect(0, 136, 320, 44, "#6f7192") + rect(0, 133, 320, 4, C.navy)
  // light: one ceiling lamp over the two of them, and the tank
  + path("M134 9 L166 9 L232 180 L68 180 Z", C.lamp, { a: 0.13 }) + glow(150, 92, 100, C.lamp, 0.5)
  + rect(128, 0, 44, 9, C.cream, { r: 3, line: 2.2 })
  + glow(280, 88, 92, "#8ff5ea", 0.65)
  // window
  + rect(8, 12, 80, 80, C.pale, { r: 3, line: 2.4 }) + town() + rect(46, 16, 4, 72, C.pale) + rect(4, 88, 88, 7, C.white, { r: 2, line: 2 })
  // sign
  + rect(226, 14, 88, 22, C.teal, { r: 4, line: 2.2 }) + text("URGENT CARE", 270, 29.5, 11, C.white)
  + tank()
  // chairs on one rail
  + rect(74, 137, 150, 4, C.ink, { r: 2 }) + stroke("M82 140 L78 166 M216 140 L220 166", C.ink, 4)
  + oval(150, 169, 46, 6, C.ink, { a: 0.25 })
  + chair(92, 134) + chair(150, 134) + chair(208, 134)
  + wings(92, 128)
  // Sam: shins first, then the seated body, then her arm and June
  + path("M131 132 L133 164 L146 164 L148 132 Z M152 132 L154 164 L167 164 L169 132 Z", C.steel, { line: 2.2 })
  + path("M125 170 Q125 160 135 160 L147 162 L147 170 Z M175 170 Q175 160 165 160 L153 162 L153 170 Z", C.ink, { line: 1 })
  + sam(150, 134, { sit: true, scale: 1.6, arm: "up", extra: rect(13.5, -58, 5, 14, C.ink, { r: 1.5 }) })
  + sleeve("M136 98 Q117 113 126 131 Q135 143 156 141")
  + group(june(0, 0, { costume: false, face: "asleep" }), 188, 141, 1.35, -64)
  + oval(163, 139, 5.4, 4.8, C.skin1, { line: 2 });

export const art: Record<string, Art> = { "waiting-room": waitingRoom };
