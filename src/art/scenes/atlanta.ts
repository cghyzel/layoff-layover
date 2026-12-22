import { C, face, glow, gradient, group, oval, path, person, rect, stroke, text, you, type Art } from "../cartoon";

/** Mid-stride and late, running right with a suitcase bouncing behind. Feet around (0, 0). */
const runner = (x: number, y: number, scale: number, coat: string, skin: string, hair: string, bag: string) => group(
  stroke("M-14 -27 L-31 -20", C.ink, 2.4)
  + group(rect(-10, -11, 20, 22, bag, { r: 4, line: 2 }) + oval(-6, 13, 2.4, 2.4, C.ink) + oval(6, 13, 2.4, 2.4, C.ink), -39, -14, 1, 24)
  + stroke("M-2 -18 Q-9 -12 -10 -9 L-21 -8", C.ink, 9) + stroke("M-2 -18 Q-9 -12 -10 -9 L-20 -8", C.navy, 5)
  + stroke("M2 -18 L13 -13 L12 -2", C.ink, 9) + stroke("M2 -18 L13 -13 L12 -3", C.navy, 5)
  + stroke("M12 -1 L18 -1 M-22 -10 L-24 -5", C.ink, 5)
  + stroke("M-4 -34 Q-14 -34 -14 -27", C.ink, 8.4) + stroke("M-4 -34 Q-14 -34 -14 -27", coat, 4.6)
  + path("M-5 -39 Q-14 -28 -11 -17 Q2 -11 12 -18 Q17 -30 12 -39 Q4 -43 -5 -39 Z", coat, { line: 2.2 })
  + stroke("M9 -34 Q12 -25 22 -28", C.ink, 8.4) + stroke("M9 -34 Q12 -25 22 -28", coat, 4.6) + oval(25, -30, 3.2, 3.2, skin, { line: 1.6 })
  + group(oval(0, 0, 13, 13, skin, { line: 2.2 }) + group(face("worried"), 3, 1)
    + path("M-12 6 Q-24 0 -25 -9 Q-15 -16 0 -15 Q14 -14 13 -1 Q8 -7 0 -7 Q-7 -5 -8 4 Z", hair, { line: 1.8 }), 9, -50),
  x, y, scale);

const wheelchair = (x: number, y: number, scale: number) => group(
  stroke("M-12 -40 L-18 -42 M-10 -40 L-8 -13 L14 -13 L18 -1 L23 -1", C.ink, 3.4)
  + path("M-13 -37 Q-10 -39 -7 -37 L-4 -16 L-10 -15 Z", C.blue, { line: 2 }) + rect(-8, -19, 23, 6, C.blue, { r: 3, line: 2 })
  + stroke("M-9 -27 L9 -27 L12 -19", C.ink, 2.6)
  + `<circle cx="-3" cy="-11" r="12" fill="none" stroke="${C.ink}" stroke-width="3.4"/><circle cx="-3" cy="-11" r="12" fill="none" stroke="${C.pale}" stroke-width="1.2"/>`
  + oval(-3, -11, 2, 2, C.ink) + oval(14, -3, 3.4, 3.4, C.steel, { line: 2 }), x, y, scale);

/** A lemon pepper wing, bone up. */
const drumette = (x: number, y: number, tilt: number) => group(
  stroke("M0 0 L0 -10", C.ink, 5) + stroke("M0 0 L0 -10", C.cream, 2.4) + oval(0, 0, 5, 6, C.orange, { line: 1.7 })
  + oval(-1.5, -1.5, 0.8, 0.8, C.ink) + oval(1.8, 0, 0.8, 0.8, C.ink) + oval(1, -3, 0.9, 0.9, C.lamp), x, y, 1, tilt);

const note = (x: number, y: number, scale: number) => group(
  stroke("M3 0 L3 -12 L11 -14 L11 -2", C.ink, 5) + oval(0, 0, 4.6, 3.8, C.ink) + oval(8, -2, 4.6, 3.8, C.ink)
  + stroke("M3 0 L3 -12 L11 -14 L11 -2", C.gold, 2) + oval(0, 0, 3, 2.3, C.gold) + oval(8, -2, 3, 2.3, C.gold), x, y, scale);

/** The Plane Train platform under Atlanta: open doors, concourse letters, the long escalator up. */
const atl: Art = () => {
  const stops = [..."TABCDEF"].map((ch, i) => {
    const x = 32 + i * 29;
    return (i === 0 ? rect(x - 11, 13, 22, 22, C.gold, { r: 5 }) : "") + text(ch, x, 31, 20, i === 0 ? C.ink : C.white);
  }).join("");
  const windowAt = (x: number, w: number, rider = "") =>
    rect(x, 66, w, 33, C.lamp, { r: 5 }) + rider + `<rect x="${x}" y="66" width="${w}" height="33" rx="5" fill="none" stroke="${C.ink}" stroke-width="2.2"/>`;
  const head = (x: number, skin: string, coat: string, hair: string) =>
    path(`M${x - 11} 98 Q${x - 10} 90 ${x} 90 Q${x + 10} 90 ${x + 11} 98 Z`, coat, { line: 1.8 }) + oval(x, 83, 8, 8, skin, { line: 1.8 })
    + path(`M${x - 8} 83 Q${x - 9} 74 ${x} 74 Q${x + 9} 74 ${x + 8} 83 Q${x} 77 ${x - 8} 83 Z`, hair, { line: 1.4 });

  const steps = Array.from({ length: 11 }, (_, i) => stroke(`M${226 + i * 10} ${158 - i * 10} L${236 + i * 10} ${158 - i * 10} L${236 + i * 10} ${148 - i * 10}`, C.ink, 1.6)).join("");

  return gradient([C.night, C.navy, C.dusk])
    // Ceiling lights.
    + [40, 130, 220].map((x) => rect(x, 0, 56, 5, C.lamp, { r: 2 })).join("")
    // Tunnel mouth.
    + path("M206 150 L206 72 Q206 52 226 52 L236 52 Q256 52 256 72 L256 150 Z", C.ink)
    // Floor.
    + rect(0, 143, 320, 37, C.floorShade) + stroke("M0 143 L320 143", C.ink, 2.2)
    // Train.
    + path("M-6 52 L196 52 Q222 54 229 92 L233 126 Q233 138 222 138 L-6 138 Z", C.paper, { line: 2.8 })
    + path("M-6 112 L231 112 L232 121 L-6 121 Z", C.blue)
    + path("M194 65 L203 65 Q216 70 220 99 L194 99 Z", C.navy, { line: 2.2 }) + stroke("M201 72 L207 92", C.sky, 2.4, 0.7)
    + oval(224, 128, 3.5, 3, C.lamp, { line: 1.6 })
    + windowAt(-8, 42, head(16, C.skin2, C.purple, C.hairGray)) + windowAt(40, 24) + windowAt(170, 19)
    // Doorway.
    + rect(68, 58, 98, 80, C.steel, { r: 3, line: 2.2 }) + rect(82, 60, 70, 78, C.lamp) + glow(117, 94, 33, C.white, 0.8)
    + rect(69, 60, 14, 77, C.pale, { r: 2, line: 2 }) + rect(72, 66, 8, 30, C.navy, { r: 3 })
    + rect(151, 60, 14, 77, C.pale, { r: 2, line: 2 }) + rect(154, 66, 8, 30, C.navy, { r: 3 })
    + stroke("M136 60 L136 137", C.steel, 2.6)
    // Platform edge, and light on the floor.
    + rect(0, 139, 238, 5, C.gold) + stroke("M0 144 L238 144", C.ink, 2)
    + path("M82 145 L152 145 L172 180 L62 180 Z", C.lamp, { a: 0.55 })
    // Cedric, holding out the wings.
    + person(103, 138, {
      scale: 1.12, coat: C.navy, legs: C.ink, skin: C.skin3, hairStyle: "short", beard: C.hairGray, hair: C.hairGray, face: "grin", arm: "out",
      extra: path("M-6 -30 L0 -23 L6 -30 L5 -13 Q0 -12 -5 -13 Z", C.lamp, { line: 1.6 }) + drumette(24, -34, -28) + drumette(32, -35, 24) + path("M16 -33 L20 -30 L24 -33 L28 -30 L32 -33 L36 -30 L40 -33 L36 -22 Q28 -18 20 -22 Z", C.pale, { line: 1.8 }),
    })
    // Sign.
    + stroke("M40 0 L40 9 M200 0 L200 9", C.ink, 3) + rect(12, 9, 214, 30, C.ink, { r: 6 }) + stops
    // Escalator up to daylight.
    + glow(318, 56, 62, C.lamp, 0.95)
    + path("M222 158 L320 60 L320 100 L262 158 Z", C.steel, { line: 2.2 }) + steps
    + person(262, 124, { scale: 0.85, coat: C.teal, back: true, hair: C.hairBrown, hairStyle: "bob" })
    + person(297, 88, { scale: 0.85, coat: C.purple, back: true, hair: C.hairDark })
    + path("M226 170 Q222 150 236 140 L320 56 L320 106 L262 164 Q256 170 248 170 Z", C.ice, { a: 0.45 })
    + stroke("M248 170 L226 170 Q218 152 234 138 L322 50", C.ink, 5)
    // The rush.
    + wheelchair(42, 172, 1.3)
    // The speaker rides in the chair.
    + group(rect(-11, -8, 22, 15, C.ink, { r: 4 }) + oval(-5, 0, 4, 4, C.steel) + oval(5, 0, 4, 4, C.steel) + oval(-5, 0, 1.5, 1.5, C.ink) + oval(5, 0, 1.5, 1.5, C.ink), 48, 141)
    + note(38, 119, 0.9) + note(56, 108, 1.1)
    + you(167, 177, { scale: 1.3, bag: C.red })
    + group(runner(0, 0, 0.92, C.orange, C.skin2, C.hairDark, C.teal), 269, 177).replace("scale(1)", "scale(-1 1)");
};

export const art: Record<string, Art> = { atl };
