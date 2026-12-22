import { C, glow, gradient, group, outline, oval, path, rect, snowfall, stroke, text, type Art } from "../cartoon";

const RED = "#ff4d4d", BLUE = "#4d8dff";

/** You from behind, small, head down, mustard coat: head centred on (0, 0). */
const passenger = path("M-20 38 Q-19 13 0 12 Q19 13 20 38 Z", C.gold, { line: 2.6 })
  + group(path("M-13 1 Q-15 -15 0 -15 Q15 -15 13 1 Q12 12 0 12 Q-12 12 -13 1 Z", C.hairDark, { line: 2 }), 1, 2, 1, 14);

/** The departures curb at night: a patrol car, someone small in the back seat, a present left on the pavement. */
const police: Art = () => {
  const windows = Array.from({ length: 14 }, (_, i) => rect(4 + i * 23, 72, 17, 11, i % 4 === 1 ? "#6b6480" : "#d9b06a", { r: 1.5 })).join("");
  const back = gradient(["#0f1636", C.night, "#39407c"], 0, 0, 320, 100)
    // Tail of a parked plane, control tower, far terminal wing
    + path("M12 70 L10 34 Q10 31 14 31 L25 31 Q28 31 30 34 L50 70 Z", "#5a679c", { line: 2 })
    + path("M10.5 43 L10 34 Q10 31 14 31 L25 31 Q28 31 30 34 L35 43 Z", C.orange)
    + path("M277 70 L280 42 L294 42 L297 70 Z", "#4c5788", { line: 2 })
    + path("M268 24 L306 24 L299 42 L275 42 Z", C.lamp, { line: 2 })
    + stroke("M280 25 L282 41 M294 25 L292 41", C.ink, 1.6)
    + rect(270, 19, 34, 5, "#4c5788", { r: 2, line: 2 })
    + rect(-4, 66, 328, 30, "#2c3566", { line: 2 }) + rect(-4, 63, 328, 5, C.snowShade, { r: 2 }) + windows;
  const ground = rect(0, 94, 320, 44, "#454f7d") + stroke("M0 97 L320 97", C.snowShade, 4)
    + rect(0, 136, 320, 44, "#7682b0") + rect(0, 134, 320, 6, C.snow) + stroke("M0 141 L320 141", "#5a6492", 2);
  const wash = glow(112, 48, 95, RED, 0.75) + glow(196, 48, 95, BLUE, 0.75)
    + `<g transform="translate(0 160) scale(1 0.26)">${glow(62, 0, 120, RED, 0.75)}${glow(246, 0, 120, BLUE, 0.85)}</g>`;
  const wheel = (x: number) => oval(x, 128, 15, 15, C.ink) + oval(x, 128, 7, 7, C.pale, { line: 1.5 });
  const car = oval(156, 141, 122, 5, C.ink, { a: 0.45 })
    + path("M40 126 Q36 96 46 93 L78 91 Q90 57 106 56 L180 56 Q196 57 214 90 L256 96 Q272 99 272 126 Z", "#333a52", { line: 3 })
    + path("M88 93 L214 93 L214 131 L88 131 Z", C.white, { line: 2 })
    + `<defs><clipPath id="deadBack"><path d="M88 91 Q97 63 108 62 L148 62 L148 91 Z"/></clipPath></defs>`
    + path("M88 91 Q97 63 108 62 L148 62 L148 91 Z", C.lamp)
    + `<g clip-path="url(#deadBack)">${group(passenger, 119, 75, 0.62)}</g>`
    + `<path d="M88 91 Q97 63 108 62 L148 62 L148 91 Z" fill="none" ${outline(2.4)}/>`
    + path("M155 91 L155 62 L178 62 Q190 64 205 91 Z", "#5d6da6", { line: 2.4 }) + stroke("M166 86 L176 68", C.fog, 2.5, 0.7)
    // Cage between the seats
    + stroke("M140 63 L140 91 M144 63 L144 91", C.ink, 1.3, 0.8)
    + stroke("M151 93 L151 131", C.ink, 2) + stroke("M96 101 L106 101 M160 101 L170 101", C.ink, 2.4)
    + text("POLICE", 183, 119, 14, C.navy) + rect(88, 124, 126, 4, C.blue)
    + rect(262, 101, 9, 10, C.lamp, { r: 3, line: 2 }) + rect(38, 100, 7, 11, RED, { r: 2, line: 2 })
    + wheel(70) + wheel(238)
    + rect(118, 51, 60, 6, C.ink, { r: 2 }) + rect(119, 41, 28, 11, RED, { r: 4, line: 2.2 }) + rect(149, 41, 28, 11, BLUE, { r: 4, line: 2.2 })
    + stroke("M125 45 L135 45 M155 45 L165 45", C.white, 2.4);
  // Snow settled where nobody has walked
  const drift = path("M168 180 Q196 168 232 173 Q272 160 320 166 L320 180 Z", C.snowShade) + path("M0 180 L0 170 Q26 166 52 180 Z", C.snowShade);
  // Dropped on its corner, bow askew, tinsel coming loose
  const present = glow(92, 163, 40, C.lamp, 0.85) + oval(93, 175, 19, 3, C.ink, { a: 0.35 })
    + group(rect(-14, -20, 28, 21, C.green, { r: 2, line: 2.6 }) + rect(-3, -20, 6, 21, C.gold) + rect(-14, -12, 28, 5, C.gold)
      + `<rect x="-14" y="-20" width="28" height="21" rx="2" fill="none" ${outline(2.6)}/>`
      + path("M0 -20 Q-13 -31 -11 -20 Z M0 -20 Q13 -31 11 -20 Z", C.gold, { line: 2 }), 92, 172, 1, -13)
    + stroke("M107 170 Q115 164 120 171 T134 171 T147 173", C.ink, 5) + stroke("M107 170 Q115 164 120 171 T134 171 T147 173", C.gold, 2.6);
  const canopy = rect(-4, -4, 328, 14, "#333a52", { line: 2.4 }) + stroke("M108 10 L108 17 M188 10 L188 17", C.ink, 2.4)
    + rect(88, 16, 120, 18, C.navy, { r: 3, line: 2.2 }) + text("DEPARTURES", 148, 30, 13.5, C.white);
  return back + ground + wash + car + snowfall(45, 7, 0, 12, 320, 122) + drift + present + canopy;
};

export const art: Record<string, Art> = { police };
