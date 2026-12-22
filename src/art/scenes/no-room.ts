import { C, type Art, face, glow, gradient, group, outline, oval, path, person, rect, snowfall, stroke, text, you } from "../cartoon";

const BOARD: [string, string][] = [["ATLANTA", "BOSTON"], ["BUFFALO", "TRAVERSE CITY"]];

/** The departures board, hung from the ceiling, with every status red. */
const board = () =>
  stroke("M70 -2 L70 6 M250 -2 L250 6", C.ink, 4)
  + rect(14, 5, 292, 37, "#231c2e", { r: 5, line: 2.4 })
  + BOARD.map((row, r) => row.map((city, c) => {
    const x = 21 + c * 143, y = 9 + r * 15.5;
    return text(city, x, y + 10, 8.6, "#ffb98f", "start")
      + rect(x + 74, y, 62, 13.5, C.red, { r: 3 }) + text("CANCELLED", x + 105, y + 10, 8.6, "#fff0e4");
  }).join("")).join("");

/** A parked jet, nose to the left, dim behind the snow. */
const plane = () =>
  path("M112 84 L128 54 L142 54 L139 86 Z", "#5a6a9e", { line: 2, stroke: "#28325f" })
  + path("M22 97 Q26 82 50 81 L132 81 Q146 82 146 88 Q142 101 120 103 L40 104 Q22 104 22 97 Z", "#7384b5", { line: 2, stroke: "#28325f" })
  + path("M28 90 Q33 84 42 84 L42 90 Z", "#28325f")
  + [54, 64, 74, 84, 94, 104, 114].map((x) => rect(x, 88, 5, 5, "#e8c98a", { r: 2, a: 0.75 })).join("")
  + path("M76 98 L98 98 L124 112 L108 112 Z", "#4d5c90", { line: 2, stroke: "#28325f" })
  + stroke("M48 82 Q90 78 134 81", C.snowShade, 3, 0.9);

/** Someone else who is stuck, in shadow, watching the weather. */
const stuck = (x: number, y: number, scale: number, hairStyle: "short" | "bun" | "curly" | "long", tone = "#2f335c") =>
  person(x, y, { scale, back: true, coat: tone, legs: "#23264a", hair: "#23264a", skin: tone, hairStyle });

const arm = (d: string, sleeve: string) => stroke(d, C.ink, 8.6) + stroke(d, sleeve, 5);

/** Head, body and folded legs of a parent on the floor, leaning to the right; mirror it for the other one. */
function parent(sweater: string, legs: string, head: string) {
  return path("M-22 2 Q-26 -12 -8 -14 L12 -13 Q26 -10 30 0 Q18 6 -22 2 Z", legs, { line: 2.4 })
    + path("M-14 -8 Q-19 -28 -7 -40 Q3 -44 10 -37 Q16 -24 13 -8 Q0 -4 -14 -8 Z", sweater, { line: 2.4 })
    + group(head, 6, -51, 1.05, 10);
}
const mother = () => parent("#7f9fd6", "#4b4a8a",
  path("M-14 -4 Q-20 12 -14 24 L4 22 Q-2 12 6 6 Z", C.hairBrown, { line: 2 })
  + oval(0, 0, 13, 13, C.skin1, { line: 2.3 }) + group(face("asleep") + stroke("M-3.5 6.5 Q0 9.5 3.5 6.5", C.ink, 1.7), 3, 1)
  + path("M-13.5 3 Q-16 -15 0 -15 Q14 -15 13.5 -2 Q6 -4 1 -9 Q-5 -2 -13.5 3 Z", C.hairBrown, { line: 2 }))
  + arm("M4 -32 Q14 -22 27 -15", "#7f9fd6") + oval(29, -14, 3.6, 3.4, C.skin1, { line: 1.8 });
const father = () => parent("#c8603a", "#39406e",
  oval(0, 0, 13, 13, C.skin1, { line: 2.3 }) + group(face("tired"), 3, 1)
  + [-10, -4, 3, 9].map((x, i) => oval(x, -10 - (i % 2) * 2, 5.5, 5, C.hairRed, { line: 1.7 })).join("")
  + path("M-12.6 2 Q-14 -7 -7 -10 L9 -10 Q5 -7 -8 -6 Z", C.hairRed))
  + arm("M4 -31 Q13 -20 22 -25", "#c8603a")
  // The cold bottle
  + group(rect(-3.6, -8, 7.2, 12, C.white, { r: 2.4, line: 1.8 }) + rect(-2.4, -2, 4.8, 5, C.cream, { r: 1 }) + rect(-3.8, -11, 7.6, 3.4, C.teal, { r: 1, line: 1.5 }) + oval(0, -13, 1.8, 2, "#e0a860", { line: 1.3 }), 26, -28, 1.1, 14)
  + oval(24, -25, 3.6, 3.4, C.skin1, { line: 1.8 });

/** Everyone's coats, and a nine-day-old asleep in them. */
const nest = () =>
  path("M-44 6 Q-46 -10 -28 -12 Q-10 -18 10 -14 Q36 -16 44 -2 Q46 10 26 12 L-28 12 Q-42 12 -44 6 Z", C.pine, { line: 2.4 })
  + path("M4 -14 Q32 -18 43 -3 Q46 10 26 12 L6 12 Q18 0 4 -14 Z", C.purple, { line: 2.2 })
  + path("M-44 6 Q-46 -8 -30 -12 Q-20 -2 -24 12 Q-42 12 -44 6 Z", C.red, { line: 2.2 })
  + stroke("M30 -11 Q36 -2 32 8 M-36 -6 Q-32 2 -35 8", C.ink, 1.4, 0.6)
  + path("M-22 -2 Q-20 -15 0 -14 Q26 -14 28 -3 Q26 7 4 7 Q-18 8 -22 -2 Z", C.cream, { line: 2.3 })
  + stroke("M-2 -12 Q8 -4 24 -6 M2 6 Q6 -1 12 -5", "#cfb688", 1.8)
  + oval(-12, -7, 8.6, 8.2, C.skin1, { line: 2.3 })
  + path("M-20.6 -8 Q-20 -17 -11 -17 Q-3.6 -16 -3.6 -8 Q-12 -13 -20.6 -8 Z", C.white, { line: 1.9 })
  + stroke("M-17 -6.4 Q-15.4 -4.8 -13.8 -6.4 M-10.6 -6.4 Q-9 -4.8 -7.4 -6.4", C.ink, 1.4) + stroke("M-13.6 -2.4 Q-12.2 -1.4 -10.8 -2.4", C.ink, 1.3)
  + oval(-17, -3.6, 1.8, 1.2, C.pink, { a: 0.9 }) + oval(-7.4, -3.6, 1.8, 1.2, C.pink, { a: 0.9 });

const stranded: Art = () => [
  // Weather, behind a glass wall the full height of the gate
  gradient(["#151b42", "#26305f", "#46558c"], 0, 0, 320, 126),
  group(plane(), 50, -7),
  path("M0 113 Q60 105 130 112 Q220 104 320 111 L320 128 L0 128 Z", "#a9b9de"),
  snowfall(260, 4, 0, 42, 320, 82),
  rect(0, 42, 320, 84, "#2b3a78", { a: 0.18 }),
  stroke("M8 40 L8 126 M84 40 L84 126 M160 40 L160 126 M312 40 L312 126 M0 66 L320 66", "#1a1c3a", 4.5),
  gradient(["#3a3f70", "#262a52"], 0, 125, 320, 55),
  rect(0, 123, 320, 5, "#1a1c3a"),
  // The column, and the one lamp still on
  rect(212, 36, 26, 92, "#4a4066", { line: 2.4 }),
  // Crowd in shadow
  stuck(82, 138, 0.8, "curly", "#2a2e55"), stuck(108, 143, 0.92, "bun"), stuck(306, 141, 0.96, "short"),
  glow(225, 72, 74, C.lamp, 0.55),
  path("M217 72 L233 72 L296 166 L154 166 Z", C.lamp, { a: 0.14 }),
  oval(225, 160, 90, 17, "#e0984f", { a: 0.22 }), oval(225, 160, 80, 14, "#e0984f", { a: 0.28 }), oval(225, 160, 68, 11, C.lamp, { a: 0.45 }),
  board(),
  path("M215 74 Q215 62 225 62 Q235 62 235 74 Z", "#fff3cc", { line: 2.2 }), rect(222, 57, 6, 5, C.ink),
  // The family
  group(mother(), 178, 160, 1.12),
  `<g transform="translate(272 160) scale(-1.12 1.12)">${father()}</g>`,
  group(nest(), 225, 161, 0.98),
  // You, outside the light
  you(38, 192, { scale: 1.75, coat: "#a9812f", legs: "#23264a" }),
  `<path d="M61 99 Q63 109 58 119 M59 131 Q65 141 64 155" fill="none" ${outline(2.4, C.lamp)} opacity="0.75"/>`,
].join("");

export const art: Record<string, Art> = { stranded };
