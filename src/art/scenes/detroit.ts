import { C, type Art, glow, gradient, group, oval, path, person, phone, rect, snowfall, stroke, you } from "../cartoon";

// The hall is a real room in metres, so vault, track, tram, walkway and windows share one vanishing point.
const VX = 196, VY = 88, FOCAL = 200, EYE = 3.3;
const LEFT = -13, RIGHT = 9, SPRING = 6, RISE = 7;
type P3 = [x: number, y: number, z: number];
const at = ([X, Y, z]: P3) => `${(VX + (X * FOCAL) / z).toFixed(1)} ${(VY - ((Y - EYE) * FOCAL) / z).toFixed(1)}`;
const shape = (points: P3[], fill: string, line = 0, a = 1) => path(`M${points.map(at).join(" L")} Z`, fill, { line, a });
/** A panel along the hall at one x: from z0 to z1, y0 to y1. */
const wall = (X: number, y0: number, y1: number, z0: number, z1: number, fill: string, line = 0, a = 1) =>
  shape([[X, y0, z0], [X, y1, z0], [X, y1, z1], [X, y0, z1]], fill, line, a);
/** A slab lying flat at one height. */
const slab = (Y: number, x0: number, x1: number, z0: number, z1: number, fill: string, line = 0) =>
  shape([[x0, Y, z0], [x1, Y, z0], [x1, Y, z1], [x0, Y, z1]], fill, line);

function hall() {
  const arch = (z: number) => {
    const s = FOCAL / z;
    return `M${at([LEFT, SPRING, z])} A${((RIGHT - LEFT) / 2) * s} ${RISE * s} 0 0 1 ${at([RIGHT, SPRING, z])}`;
  };
  const ribs = [9, 12, 15.5, 20, 26, 35, 50].map((z) => stroke(arch(z), "#b3c0dc", 46 / z + 0.8)).join("");
  const windows = [11, 15, 20, 27, 37, 52].map((z, i, all) => i ? wall(RIGHT, 0.6, 5.6, all[i - 1], z, "none", 1.8) : "").join("");
  return gradient(["#dfe8f7", C.white, "#eef3fc"])
    + ribs
    + wall(RIGHT, 0, SPRING, 8, 90, C.steel) + wall(RIGHT, 0.6, 5.6, 8, 90, "#a8cdea") + wall(RIGHT, 0.6, 1.8, 8, 90, C.snow)
    + `<defs><clipPath id="dtw-glass"><path d="M${[[RIGHT, 1, 8], [RIGHT, 5.6, 8], [RIGHT, 5.6, 60], [RIGHT, 1, 60]].map((p) => at(p as P3)).join(" L")} Z"/></clipPath></defs><g clip-path="url(#dtw-glass)">${snowfall(60, 4, 225, 40, 95, 80)}</g>` + windows
    + wall(LEFT, 0, SPRING, 8, 90, "#c9cfe0") + wall(LEFT, 0, 3.2, 8, 90, "#d9b98c")
    + [[10, 16], [18.5, 26], [30, 44]].map(([a, b]) => wall(LEFT, 0.2, 2.6, a, b, C.lamp, 1.5)).join("")
    + slab(0, LEFT, RIGHT, 5, 90, C.floor) + slab(0, 5, RIGHT, 5, 90, C.pale)
    + glow(VX, VY, 34, C.white, 0.95);
}

function walkway() {
  const rail = (X: number) => wall(X, 0.1, 1.1, 9, 24, C.ice, 0, 0.6) + stroke(`M${at([X, 1.1, 9])} L${at([X, 1.1, 24])}`, C.ink, 2.6);
  return slab(0.05, -4.6, -1.4, 9, 24, "#5b5870", 1.8) + rail(-4.6)
    + [9.6, 10.6, 11.9, 13.6, 16, 19.5].map((z) => stroke(`M${at([-4.4, 0.05, z])} L${at([-1.6, 0.05, z])}`, "#8a87a3", 12 / z)).join("")
    + rail(-1.4) + person(226, 121, { scale: 0.42, coat: C.teal, back: true, bag: C.orange });
}

function tram() {
  const x0 = -9.6, x1 = -6, near = 13, far = 46;
  const pillars = [40, 25, 13.4].map((z) => shape([[-8.4, 0, z], [-7.2, 0, z], [-7.2, 4.4, z], [-8.4, 4.4, z]], C.pale, 1.8)).join("");
  // The track ends at a platform edge under the nose of the tram, so the whole thing visibly stands on something.
  const track = shape([[-10.2, 4, 12.6], [-5.6, 4, 12.6], [-5.6, 4, 85], [-10.2, 4, 85]], C.steel, 2)
    + wall(-5.6, 4, 5, 12.6, 85, C.stone, 2) + shape([[-10.2, 4, 12.6], [-5.6, 4, 12.6], [-5.6, 5, 12.6], [-10.2, 5, 12.6]], C.pale, 2.4);
  const side = wall(x1, 5, 8.7, near, far, "#b93a30", 2.4)
    + [[14.2, 18], [20, 25.5], [30, 40]].map(([a, b]) => wall(x1, 6.3, 7.9, a, b, C.lamp, 1.6)).join("")
    + wall(x1, 5, 8.7, 27, 28.3, C.seal);
  // The cab: rounded, lit, headlamps on, and nobody in it.
  const [l, t] = at([x0, 8.7, near]).split(" ").map(Number), [r, b] = at([x1, 5, near]).split(" ").map(Number);
  const w = r - l, h = b - t;
  const cab = rect(l, t, w, h, C.red, { r: 9, line: 2.8 })
    + rect(l + 6, t + 8, w - 12, h * 0.47, C.lamp, { r: 6, line: 2.2 })
    + path(`M${l + 13} ${t + 8 + h * 0.47} Q${l + 13} ${t + 21} ${l + w / 2} ${t + 21} Q${r - 13} ${t + 21} ${r - 13} ${t + 8 + h * 0.47} Z`, C.blue, { line: 1.8 })
    + stroke(`M${l + 11} ${t + 24} L${l + 19} ${t + 13}`, C.white, 2.4, 0.8)
    + rect(l + 5, b - 15, w - 10, 4, C.white, { r: 2 })
    + oval(l + 11, b - 6, 3.6, 3.2, C.cream, { line: 1.6 }) + oval(r - 11, b - 6, 3.6, 3.2, C.cream, { line: 1.6 });
  return pillars + track + side + glow(l + w / 2, b - 30, 62, C.lamp, 0.55) + cab;
}

/** Ms. Loretta in her church hat, mid-hum, with the hat box on her lap instead of on the seat beside her. */
function loretta(x: number, y: number) {
  const hat = path("M-12 -55 L-11 -66 Q0 -70 11 -66 L12 -55 Z", C.purple, { line: 2 }) + path("M-23 -55 Q0 -60 23 -55 Q25 -51 19 -51 Q0 -55 -19 -51 Q-25 -51 -23 -55 Z", C.purple, { line: 2 })
    + stroke("M-10 -59.5 Q0 -62 10 -59.5", C.gold, 3.6) + oval(10, -62, 4.5, 4.5, C.pink, { line: 1.6 }) + oval(10, -62, 1.4, 1.4, C.gold);
  const box = rect(-12, -25, 24, 14, C.cream, { r: 2, line: 2 }) + rect(-13.5, -28, 27, 6, C.pink, { r: 2, line: 2 }) + rect(-2, -28, 4, 17, C.red);
  const hands = oval(-13, -18, 3.2, 3.2, C.skin3, { line: 1.6 }) + oval(13, -18, 3.2, 3.2, C.skin3, { line: 1.6 });
  return person(x, y, { scale: 1.3, sit: true, coat: C.purple, legs: C.dusk, skin: C.skin3, hair: C.hairGray, hairStyle: "curly", glasses: true, face: "smile", extra: hat + box + hands });
}
const note = (x: number, y: number, s: number, tilt: number) =>
  group(stroke("M4 0 L4 -14 Q10 -13 11 -7", C.ink, 2.2) + oval(0, 0, 4.4, 3.2, C.ink), x, y, s, tilt);

function bench() {
  const seat = (x: number) => rect(x, 124, 40, 30, C.navy, { r: 6, line: 2.4 }) + rect(x - 1, 150, 42, 9, C.blue, { r: 4, line: 2.2 });
  return oval(252, 173, 50, 5, C.floorShade) + stroke("M222 158 L222 172 M280 158 L280 172", C.ink, 4) + seat(210) + seat(252);
}

/** Every other seat is taken: two travellers asleep under the track. */
const sleepers = () => oval(42, 172, 44, 4, C.floorShade) + rect(2, 132, 80, 22, C.navy, { r: 6, line: 2.4 }) + rect(0, 151, 84, 8, C.blue, { r: 4, line: 2.2 })
  + person(24, 172, { sit: true, coat: C.pine, skin: C.skin2, hairStyle: "long", face: "asleep" })
  + person(60, 172, { sit: true, coat: C.orange, hair: C.hairBrown, hat: C.teal, face: "asleep" });

const dtw: Art = () => {
  const me = you(0, 0, { scale: 1.3, arm: "up", scarf: C.red });
  return hall() + walkway() + tram() + sleepers() + bench() + loretta(272, 172)
    + note(300, 84, 0.9, 8) + note(284, 66, 0.7, -8)
    + oval(174, 174, 22, 4, C.floorShade)
    + phone("june", { x: 138, y: 68, scale: 0.34, tilt: -4 })
    + `<g transform="translate(174 174) scale(-1 1)">${me}</g>`;
};

export const art: Record<string, Art> = { dtw };
