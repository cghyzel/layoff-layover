import { C, glow, group, oval, path, person, phone, rect, stroke, type Art } from "../cartoon";

// O'Hare Terminal 1, the tunnel between Concourses B and C, in one-point perspective.
// Depth z = 1 is the picture plane; everything converges on (VX, VY).
const VX = 116, VY = 80, FLOOR = 95, CEIL = -84, LEFT = -150, RIGHT = 215, FAR = 9;
const pt = (X: number, Y: number, z: number) => `${(VX + X / z).toFixed(1)} ${(VY + Y / z).toFixed(1)}`;
const quad = (a: string, b: string, c: string, d: string) => `M${a} L${b} L${c} L${d} Z`;

const PASTEL = ["#ffc2cf", "#ffd9ad", "#fff0b3", "#c5ebc0", "#b0e6e2", "#b5d3fa", "#d5c4f7"];
const NEON = ["#ff4d74", "#ff9838", "#ffe250", "#4fe39c", "#46b8ff", "#b77dff"];

/** The wavy top edge of the glowing walls. */
const crest = (z: number) => -44 - 9 * Math.sin(z * 4.4);

function wall(X: number): string {
  let out = "";
  const step = 0.3;
  for (let i = 0; i < 24; i++) {
    const a = 0.55 + i * step, b = a + step;
    const top = Array.from({ length: 9 }, (_, j) => a + (step * j) / 8).map((z) => pt(X, crest(z), z)).join(" L");
    out += path(`M${pt(X, FLOOR, a)} L${top} L${pt(X, FLOOR, b)} Z`, PASTEL[i % 7]);
    if (a < 4) out += stroke(`M${pt(X, crest(a), a)} L${pt(X, FLOOR, a)}`, C.white, 2.6 / a);
  }
  const edge = Array.from({ length: 160 }, (_, i) => 0.55 + i * 0.045).map((z) => pt(X, crest(z), z)).join(" L");
  return out + stroke(`M${edge}`, C.ink, 2.4) + stroke(`M${pt(X, FLOOR, 0.55)} L${pt(X, FLOOR, FAR)}`, C.ink, 2.2);
}

function neon(): string {
  const step = 0.34;
  return NEON.map((c, s) => {
    const mid = -128 + s * 62;
    return Array.from({ length: 16 }, (_, i) => {
      const a = 0.72 + i * step, b = a + step;
      const x = (n: number) => mid + (n % 2 ? 27 : -27);
      const d = `M${pt(x(i), CEIL, a)} L${pt(x(i + 1), CEIL, b)}`;
      return stroke(d, c, 9 / a, 0.3) + stroke(d, c, Math.max(1, 3.8 / a)) + (a < 2 ? stroke(d, C.white, 1.1 / a, 0.85) : "");
    }).join("");
  }).join("");
}

function belt(x0: number, x1: number): string {
  let out = path(quad(pt(x0, FLOOR, 0.6), pt(x1, FLOOR, 0.6), pt(x1, FLOOR, FAR), pt(x0, FLOOR, FAR)), "#4a4560", { line: 2 });
  for (let z = 0.8; z < 3.4; z *= 1.07) out += stroke(`M${pt(x0 + 5, FLOOR, z)} L${pt(x1 - 5, FLOOR, z)}`, "#625c7c", 1.4 / z);
  return out;
}
/** Glass balustrade with a black handrail, from depth a to depth b. */
const rail = (X: number, a: number, b: number) =>
  path(quad(pt(X, 52, a), pt(X, 52, b), pt(X, FLOOR, b), pt(X, FLOOR, a)), C.ice, { a: 0.4 })
  + stroke(`M${pt(X, FLOOR, a)} L${pt(X, FLOOR, b)}`, C.steel, 2.4)
  + path(quad(pt(X, 47, a), pt(X, 47, b), pt(X, 53, b), pt(X, 53, a)), C.ink, { line: 1.4 });

const shine = () => NEON.map((c, s) => stroke(`M${pt(-135 + s * 66, FLOOR, 0.8)} L${pt(-135 + s * 66, FLOOR, 4)}`, c, 5, 0.28)).join("");

/** Beef, dipped, hot peppers, dripping. Centred on (0, 0). */
const beef = () =>
  path("M-15 -2 Q-13 -8 0 -8 Q13 -8 15 -2 Z", "#a35c33", { line: 1.6 })
  + [-9, -2, 6].map((x) => oval(x, -7.5, 2.6, 1.7, C.green, { line: 1 })).join("")
  + path("M-17 -3 Q0 2 17 -3 Q18 7 0 7 Q-18 7 -17 -3 Z", "#e9b25c", { line: 1.8 })
  + path("M-10 3 L-6 11 L6 11 L10 3 Q0 7 -10 3 Z", C.white, { line: 1.5 })
  + path("M12 17 Q8 23.5 12 25.5 Q16 23.5 12 17 Z", "#a35c33", { line: 1.3 }) + path("M15 30 Q12 34.5 15 36 Q18 34.5 15 30 Z", "#a35c33", { line: 1.2 });

/** Train driver's cap, on a head centred at (0, -47). */
const cap = () =>
  path("M-15 -55 Q-17 -68 0 -68 Q17 -68 15 -55 Q0 -60 -15 -55 Z", C.navy, { line: 2 })
  + path("M-14 -56 Q0 -61 14 -56 Q12 -50 0 -52 Q-12 -50 -14 -56 Z", C.ink, { line: 1.4 })
  + oval(0, -62, 2.6, 2.6, C.gold, { line: 1.2 });

const ord: Art = () => {
  const hall = rect(0, 0, 320, 180, "#241d40")
    + path(quad(pt(LEFT, FLOOR, 0.5), pt(RIGHT, FLOOR, 0.5), pt(RIGHT, FLOOR, FAR), pt(LEFT, FLOOR, FAR)), "#cbc3dc")
    + shine() + neon() + wall(LEFT) + wall(RIGHT)
    + glow(VX, VY, 46, "#fff3cf", 0.95) + oval(VX, VY, 11, 9, "#fff8e4");
  const you = `<g transform="translate(172 171) scale(-1.4 1.4)">${person(0, 0, { coat: C.gold, hair: C.hairDark, legs: C.navy, back: true, arm: "up" })}</g>`;
  const walt = person(244, 173, { scale: 1.5, coat: C.blue, legs: C.steel, skin: C.skin3, hair: C.hairGray, face: "grin", arm: "out",
    scarf: C.red, extra: cap() + group(beef(), 29, -36, 0.95, -8) });
  return hall
    + belt(-112, -26) + rail(-112, 0.5, FAR) + rail(-26, 0.42, FAR)
    + person(91, 112, { scale: 0.5, back: true, coat: C.purple, legs: C.steel, hat: C.teal })
    + belt(20, 178) + rail(20, 0.42, FAR) + rail(178, 0.5, FAR)
    + oval(172, 171, 24, 4, C.ink, { a: 0.35 }) + oval(244, 173, 26, 4, C.ink, { a: 0.35 })
    + phone("june", { x: 130, y: 45, scale: 0.44, face: "oh", tilt: -6 }) + you + walt;
};

export const art: Record<string, Art> = { ord };
