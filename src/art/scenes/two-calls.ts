import { C, type Art, chip, glow, gradient, group, oval, path, person, phone, rect, stroke, text, you } from "../cartoon";

const GLASS = 48;
const FLOOR = 124;
/** A white steel tube with the house outline. */
const tube = (d: string, w = 3.4) => stroke(d, C.ink, w + 3) + stroke(d, C.white, w);

/** A white bowstring truss: two bowed tubes that meet at their ends, with a zigzag between them. */
function truss(x0: number, x1: number): string {
  const mid = (x0 + x1) / 2, y = 27, up = 30, down = 26, parts = 8;
  const at = (i: number, bend: number) => { const t = i / parts; return `${x0 + (x1 - x0) * t} ${y + 2 * bend * t * (1 - t)}`; };
  const web = Array.from({ length: parts - 1 }, (_, i) => at(i + 1, i % 2 ? down : -up)).join(" L");
  return stroke(`M${web}`, C.ink, 3.6) + stroke(`M${web}`, C.pale, 1.6)
    + tube(`M${x0} ${y} Q${mid} ${y - up} ${x1} ${y}`) + tube(`M${x0} ${y} Q${mid} ${y + down} ${x1} ${y}`);
}

const plane = () =>
  path("M52 84 L42 53 Q41 50 45 50 L56 50 Q59 50 61 53 L80 82 Z", C.orange, { line: 2.2 })
  + path("M44 88 Q48 80 62 80 L178 80 Q198 81 207 93 Q209 99 200 102 Q190 105 176 105 L82 105 Q56 103 44 88 Z", C.white, { line: 2.4 })
  + path("M50 94 L206 94 Q208 99 200 102 Q190 104 176 104 L82 104 Q62 102 50 94 Z", C.snowShade)
  + stroke("M49 93 L205 93", C.orange, 2.4)
  + [84, 95, 106, 117, 128, 139, 150].map((x) => rect(x, 84, 5, 6, C.navy, { r: 2.5 })).join("")
  + path("M184 84 L193 85 Q198 87 200 90 L186 90 Q183 87 184 84 Z", C.navy)
  + rect(168, 105, 3, 12, C.ink) + oval(169.5, 117, 5, 5, C.ink) + oval(169.5, 117, 1.8, 1.8, C.steel)
  + rect(100, 105, 3, 12, C.ink) + oval(101.5, 117, 5, 5, C.ink) + oval(101.5, 117, 1.8, 1.8, C.steel)
  + path("M108 98 L137 98 Q122 112 88 116 Q82 116 86 112 Z", C.pale, { line: 2 })
  + rect(112, 105, 24, 11, C.orange, { r: 5, line: 2 });

/** SFO's international hall: arched white trusses, a gridded wall of glass, foggy hills and a plane at dawn. */
function hall(): string {
  const mullions = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => stroke(`M${10 + i * 44} ${GLASS} L${10 + i * 44} ${FLOOR}`, C.white, 2.6)).join("");
  const beams = [73, 99].map((y) => stroke(`M0 ${y} L320 ${y}`, C.white, 2, 0.75)).join("");
  const light = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const x = 13 + i * 44; return path(`M${x} ${FLOOR} L${x + 38} ${FLOOR} L${x + 2} 181 L${x - 48} 181 Z`, C.dawn, { a: 0.45 }); }).join("");
  return gradient(["#8fc0e8", "#ffd9b8", C.dawn], 0, GLASS, 320, 60)
    + glow(236, 74, 62, C.lamp, 0.95)
    + path("M-5 80 Q30 54 74 66 Q112 50 154 70 Q190 82 214 76 Q262 56 325 74 L325 126 L-5 126 Z", "#7d8fc0")
    + path("M-5 92 Q50 74 108 86 Q170 96 226 86 Q276 78 325 90 L325 126 L-5 126 Z", "#5f73a8")
    + path("M-5 88 Q12 78 28 85 Q46 74 66 84 Q90 76 112 86 Q140 78 162 87 Q188 78 214 87 Q240 76 262 85 Q288 76 325 88 L325 126 L-5 126 Z", C.white, { a: 0.78 })
    + rect(-2, 112, 324, 14, C.steel)
    + path("M198 84 L322 74 L322 98 L198 102 Z", C.fog, { line: 2.2 }) + stroke("M218 86 L218 98 M240 84 L240 97 M262 82 L262 96", C.steel, 2)
    + rect(226, 101, 6, 22, C.steel, { line: 1.8 })
    + plane() + beams + mullions
    + gradient(["#7a86b0", "#a9b4d3"], 0, 0, 320, GLASS)
    + truss(-190, 30) + truss(30, 250) + truss(250, 470)
    + rect(-3, GLASS - 3, 326, 5, C.white, { line: 2 })
    + tube(`M30 30 L30 ${FLOOR}`, 5) + tube(`M250 30 L250 ${FLOOR}`, 5)
    + rect(-3, FLOOR, 326, 60, C.floor, { line: 2.2 }) + light;
}

const post = (x: number, y: number) => oval(x, y, 8, 2.6, C.ink) + rect(x - 2, y - 30, 4, 30, C.navy, { r: 1.5, line: 1.6 }) + oval(x, y - 31, 4, 3, C.gold, { line: 1.6 });
const queue = (xs: number[], y: number) =>
  xs.slice(1).map((x, i) => { const d = `M${xs[i]} ${y - 26} Q${(xs[i] + x) / 2} ${y - 19} ${x} ${y - 26}`; return stroke(d, C.ink, 6.4) + stroke(d, C.red, 3.6); }).join("")
  + xs.map((x) => post(x, y)).join("");
const shadow = (x: number, y: number, r: number) => oval(x, y, r, r / 5, C.ink, { a: 0.2 });

const sfo: Art = () => hall()
  + shadow(247, 148, 16) + person(247, 147, { scale: 0.85, coat: C.purple, hair: C.hairGray, hairStyle: "bun", back: true })
  + shadow(293, 148, 16) + person(293, 147, { scale: 0.85, coat: C.blue, hairStyle: "locs", skin: C.skin3, back: true })
  + queue([176, 223, 270, 317], 158)
  + shadow(98, 173, 32) + you(90, 172, { scale: 1.4, bag: C.red });

const PHONE = { x: 212, y: 20, scale: 1.24, tilt: 4 };
/** Call buttons along the bottom of June's screen. */
const callBar = () => group(
  path("M5 95 L65 95 L65 103 Q65 108 60 108 L10 108 Q5 108 5 103 Z", C.navy)
  + oval(24, 101.5, 4.6, 4.6, C.steel) + rect(22.6, 98.6, 2.8, 4.4, C.white, { r: 1.4 }) + stroke("M24 103.4 L24 104.6", C.white, 1)
  + oval(46, 101.5, 4.6, 4.6, C.red) + stroke("M43.8 102.4 Q46 100 48.2 102.4", C.white, 1.8), PHONE.x, PHONE.y, PHONE.scale, PHONE.tilt);

const calls: Art = () => hall()
  + queue([-14, 26], 156)
  + shadow(66, 192, 40) + you(62, 198, { scale: 1.75, bag: C.red })
  + glow(255, 98, 100, C.lamp, 0.6)
  + chip(172, 108, 1.2)
  + path("M88 53 L147 53 Q153 53 153 59 L153 66 Q153 72 151 73 L156 83 L141 73 L88 73 Q82 73 82 67 L82 59 Q82 53 88 53 Z", C.white, { line: 2.2 }) // Dana's message
  + text("quick sync?", 118, 66.6, 10.5, C.ink)
  + oval(83, 54, 5, 5, C.red, { line: 1.8 }) + text("1", 83, 56.7, 7.5, C.white)
  + phone("june", { ...PHONE, face: "oh" }) + callBar();

export const art: Record<string, Art> = { sfo, "sfo-calls": calls };
