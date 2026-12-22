import { C, type Art, glow, gradient, group, outline, oval, path, rect, snowfall, stroke, you } from "../cartoon";

const FRAME = "#39457f", SEAT = "#33407c", SEAT_DARK = "#28336a", PHONE_LIGHT = "#d8f3ff";

/** Runway edge lights in pairs, shrinking toward the horizon. */
const lights = [0, 0.3, 0.54, 0.73, 0.88].map((t) => {
  const y = 126 - t * 40, r = 2.8 - t * 2;
  return [176 + t * 63, 316 - t * 67].map((x) => glow(x, y, r * 5, C.lamp, 0.75) + oval(x, y, r, r * 0.85, C.lamp)).join("");
}).join("");

const seat = (x: number) =>
  path(`M${x} 167 L${x + 1} 143 Q${x + 2} 136 ${x + 9} 136 L${x + 37} 136 Q${x + 44} 136 ${x + 45} 143 L${x + 46} 167 Z`, SEAT, { line: 2.4 })
  + stroke(`M${x + 9} 143 Q${x + 23} 141 ${x + 37} 143`, "#5968ad", 2);

/** You, from behind, on a gate bench at night: a phone, a dark window full of snow, and the runway lights still on. */
const verdict: Art = () =>
  // Outside: low cloud, a far treeline, the snowed-over field and the runway running away.
  gradient(["#141a3d", C.night, "#33407c", "#56639f"], 0, 0, 320, 90)
  + path("M0 86 Q30 76 62 82 Q100 74 140 81 Q190 75 230 81 Q275 74 320 82 L320 92 L0 92 Z", "#1a2250")
  + gradient(["#7f8fc4", "#a3b2dc"], 0, 86, 320, 46)
  + path("M172 132 L240 86 L248 86 L322 132 Z", "#39457f")
  + stroke("M244 90 L244 93 M245 99 L245 104 M246 112 L246 121", C.snowShade, 2, 0.8)
  + lights
  + snowfall(80, 5, 0, 0, 320, 128)
  // The window.
  + [62, 180, 306].map((x) => rect(x, -4, 7, 138, FRAME, { line: 2 })).join("")
  + rect(-4, 20, 328, 6, FRAME, { line: 2 })
  + path("M-4 131 Q20 121 44 128 Q54 130 61 131 Z M70 131 Q96 123 130 129 Q160 124 179 131 Z M188 131 Q214 126 240 129 Q276 123 305 131 Z", C.snow, { line: 1.8 })
  + rect(-4, 130, 328, 8, FRAME, { line: 2.2 })
  // The floor, with window light on it.
  + gradient(["#3a4684", "#262f63"], 0, 138, 320, 42)
  + path("M190 139 L302 139 L322 158 L322 166 L214 166 Z", "#7f8fc4", { a: 0.35 })
  // You, and the light you're reading by.
  + glow(156, 104, 64, PHONE_LIGHT, 0.6)
  + you(104, 163, {
    scale: 1.9, sit: true, arm: "out", scarf: C.red,
    // The lit edge of a face, and an ear.
    extra: path("M9.4 -56.2 Q14.4 -52 13.6 -45.2 Q12.4 -38 5.6 -35.4 Q9.6 -41 8.8 -48 Z", C.cream, { line: 1.5 })
      + oval(5.6, -45.5, 2.7, 3.5, C.skin1, { line: 1.5 })
      + stroke("M12 -32 Q16.5 -29.6 21 -29.6", C.lamp, 1.6)
      + group(rect(-6, -10, 12, 20, C.ink, { r: 2.2 }) + rect(-4.8, -8.4, 7.6, 16.8, PHONE_LIGHT, { r: 1 }), 29, -37, 1, 8)
      + oval(26.5, -28.5, 3.4, 3.2, C.skin1, { line: 1.6 }),
  })
  // The bench backs, in front of you.
  + rect(18, 166, 7, 20, SEAT_DARK, { line: 2 }) + rect(150, 166, 7, 20, SEAT_DARK, { line: 2 })
  + rect(-6, 160, 200, 7, C.steel, { r: 3, line: 2.2 })
  + [-20, 30, 80, 130].map(seat).join("")
  // Your suitcase, waiting too.
  + `<path d="M215 134 L215 122 L231 122 L231 134" fill="none" ${outline(3)}/>`
  + rect(204, 133, 38, 38, C.red, { r: 7, line: 2.4 }) + stroke("M215 141 L215 163 M231 141 L231 163", C.seal, 2)
  + oval(212, 173, 3, 3, C.ink) + oval(234, 173, 3, 3, C.ink);

export const art: Record<string, Art> = { verdict };
