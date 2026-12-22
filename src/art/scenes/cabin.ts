import { C, type Art, glow, gradient, group, outline, oval, path, person, rect, stroke, text } from "../cartoon";

const TRIM = "#f3dfc6", SHADE = "#8d6a78", SEAT = "#40599a", SEAT_DARK = "#2f427a";

/** Seat F side of the plane: we look right from 31E, so the nose is to the left and the sun is up ahead. */
const porthole = (x: number, sun: boolean) => group(
  rect(-29, -38, 58, 76, SHADE, { r: 29 }) + rect(-26, -35, 52, 70, TRIM, { r: 26, line: 2.2 })
  + `<defs><clipPath id="cabin-w${x}"><rect x="-19" y="-28" width="38" height="56" rx="19"/></clipPath></defs><g clip-path="url(#cabin-w${x})">`
  + gradient(["#6fa3dc", "#c9b3dc", "#ffb98f", "#ffdf8c"], -20, -29, 40, 44) + rect(-20, 14, 40, 16, "#e7bfd0")
  + (sun ? glow(-5, -9, 24, C.white, 0.9) + oval(-5, -9, 8.5, 8.5, "#fffbe3") : "")
  + oval(-14, 17, 10, 8, C.white) + oval(1, 20, 11, 8, C.white) + oval(16, 15, 9, 9, C.white)
  + oval(-8, 27, 16, 6, "#f6d3d3") + oval(13, 27, 12, 6, "#f6d3d3") + `</g>`
  + `<rect x="-19" y="-28" width="38" height="56" rx="19" fill="none" ${outline(2)}/>`, x, 84);

/** A seat in profile, facing left; x is where the backrest meets the cushion. */
const seat = (x: number) =>
  path(`M${x - 62} 164 Q${x - 66} 154 ${x - 54} 154 L${x + 8} 154 L${x + 8} 186 L${x - 58} 186 Z`, SEAT_DARK, { line: 2.2 })
  + path(`M${x} 186 Q${x + 2} 130 ${x + 12} 78 Q${x + 26} 68 ${x + 38} 78 Q${x + 36} 140 ${x + 26} 186 Z`, SEAT, { line: 2.4 })
  + path(`M${x + 11} 90 Q${x + 10} 62 ${x + 27} 61 Q${x + 42} 62 ${x + 38} 90 Q${x + 24} 95 ${x + 11} 90 Z`, C.cream, { line: 2.2 });
const armrest = (x: number) => rect(x - 44, 141, 52, 7, C.steel, { r: 3.5, line: 2 });

/** An airline blanket over a sleeper's knees. */
const blanket = (x: number, c: string) =>
  path(`M${x - 25} 150 Q${x} 143 ${x + 24} 150 Q${x + 29} 166 ${x + 26} 186 L${x - 31} 186 Q${x - 32} 164 ${x - 25} 150 Z`, c, { line: 2.2 })
  + stroke(`M${x - 12} 158 Q${x - 15} 168 ${x - 13} 178 M${x + 10} 157 Q${x + 13} 166 ${x + 11} 176`, C.ink, 1.4, 0.45);
/** The rows either side fall into shade, so the light stays on row 31. */
const DIM = `<defs><linearGradient id="cabin-dim">${[[0, 0.42], [0.3, 0], [0.68, 0], [1, 0.42]].map(([at, a]) => `<stop offset="${at}" stop-color="${C.night}" stop-opacity="${a}"/>`).join("")}</linearGradient></defs><rect y="49" width="320" height="131" fill="url(#cabin-dim)"/>`;
const mirrored = (inner: string, x: number) => `<g transform="translate(${x} 0) scale(-1 1)">${inner}</g>`;

export const art: Record<string, Art> = {
  cabin: () =>
    gradient(["#b98a8c", "#a87d88", "#765a72"])
    + glow(134, 90, 130, C.lamp, 0.75)
    // Overhead bins and the strip beneath them.
    + rect(-4, -8, 328, 50, "#e9cfb4", { line: 2.4 }) + rect(0, 0, 320, 7, "#fff1cf")
    + rect(-4, 34, 328, 14, "#7a5b70", { line: 2.2 })
    + [82, 192, 302].map((x) => stroke(`M${x} 1 L${x} 33`, C.ink, 1.8)).join("")
    // One bin won't close: December, all of it, overhead.
    + rect(196, 6, 102, 28, "#5d4458", { r: 5, line: 2.2 })
    + rect(201, 14, 34, 20, C.steel, { r: 4, line: 2 }) + stroke("M211 14 L211 10 L225 10 L225 14", C.ink, 2)
    + rect(239, 11, 25, 23, C.green, { r: 2, line: 2 }) + rect(249, 11, 5, 23, C.gold) + path("M251 11 Q242 3 243 10 Z M252 11 Q261 3 260 10 Z", C.gold, { line: 1.6 })
    + path("M268 34 Q265 17 280 16 Q296 17 293 34 Z", C.pink, { line: 2 }) + stroke("M274 22 Q280 26 287 22", C.ink, 1.5)
    + [28, 138].map((x) => rect(x - 11, 24, 22, 6, C.steel, { r: 3, line: 1.6 })).join("")
    + porthole(24, false) + porthole(134, true) + porthole(244, false)
    + seat(-35) + seat(75) + seat(185) + seat(295)
    // Rows 30 and 32, asleep.
    + group(person(0, 0, { sit: true, scale: 1.55, coat: C.purple, skin: C.skin3, hairStyle: "curly", face: "asleep" }), 58, 170, 1, -5) + blanket(52, C.dusk) + armrest(75)
    + group(person(0, 0, { sit: true, scale: 1.55, coat: C.pine, skin: C.skin2, hat: C.teal, face: "asleep", scarf: C.gold }), 278, 170, 1, -6) + blanket(271, C.dusk) + armrest(295)
    + DIM
    // Row number and the seat belt light.
    + rect(178, 35, 26, 14, C.navy, { r: 3, line: 2 }) + text("31", 191, 46, 11, C.white)
    + oval(213, 41, 3, 3, C.lamp, { line: 1.4 }) + oval(222, 41, 3, 3, C.orange, { line: 1.4 })
    // The seatmate, mid-story.
    + mirrored(person(0, 178, { sit: true, scale: 2.05, coat: C.red, legs: C.navy, hair: C.hairGray, face: "grin", glasses: true, arm: "up" }), 177)
    + armrest(192)
    // Your tray, your phone at nine percent, and the power bank in plain sight.
    + rect(84, 154, 100, 8, C.cream, { r: 4, line: 2.4 })
    + rect(146, 141, 30, 13, C.teal, { r: 4, line: 2.2 }) + [152, 158].map((x) => oval(x + 1, 147.5, 1.7, 1.7, C.white)).join("")
    + stroke("M146 149 Q134 156 126 145", C.white, 2)
    + group(rect(-13, -23, 26, 46, C.ink, { r: 5 }) + rect(-10, -19, 20, 36, C.paper, { r: 2 })
      + rect(-7, -13, 13, 8, C.white, { r: 1.5, line: 1.4 }) + rect(-6, -12, 3, 6, C.red) + text("9%", 0, 6, 10, C.red), 116, 122, 1, 6)
    + stroke("M70 190 Q82 164 102 148", C.ink, 24) + stroke("M70 190 Q82 164 102 148", C.gold, 19.5)
    + oval(107, 142, 8.5, 8, C.skin1, { line: 2.2 }) + stroke("M108 137 Q115 132 120 135", C.ink, 7.5) + stroke("M108 137 Q115 132 120 135", C.skin1, 4),
};
