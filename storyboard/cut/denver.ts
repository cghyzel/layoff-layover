import { C, glow, gradient, group, oval, path, person, rect, snowfall, stroke, you, type Art } from "../cartoon";

const LIT = "#fdfaf3";

/** One bay of the fabric roof: a tent peak on each mast, sagging between them. */
function tent(half: number, top: number, sag: number, eave: number, fill: string) {
  const l = 160 - half, r = 160 + half, w = half * 0.42;
  const d = `M-10 190 L-10 ${eave} Q${l - w} ${eave - 6} ${l} ${top} Q${l + w} ${sag} 160 ${sag} Q${r - w} ${sag} ${r} ${top} Q${r + w} ${eave - 6} 330 ${eave} L330 190 Z`;
  const seams = [l, r].map((x) => [-0.9, -0.35, 0.35, 0.9].map((k) =>
    stroke(`M${x + k * 3} ${top + 7} Q${x + k * w * 0.35} ${(top + sag) / 2 + 4} ${x + k * w} ${sag - 1}`, C.fog, 1.1, 0.8)).join("")).join("");
  return path(d, fill, { line: 2 }) + seams;
}
/** The white tents seen from outside, on the horizon. */
const tents = (y: number) => Array.from({ length: 12 }, (_, i) => {
  const x = -6 + i * 30;
  return path(`M${x - 18} ${y} Q${x - 5} ${y - 7} ${x} ${y - 27} Q${x + 5} ${y - 7} ${x + 18} ${y} Z`, C.white, { line: 1.8 })
    + path(`M${x + 1} ${y - 24} Q${x + 5} ${y - 7} ${x + 16} ${y - 1} L${x + 6} ${y - 1} Z`, C.snowShade) + stroke(`M${x} ${y - 27} L${x} ${y - 32}`, C.ink, 1.8);
}).join("") + rect(-4, y - 1, 328, 13, "#b9b2c4", { line: 1.8 })
  + Array.from({ length: 27 }, (_, i) => rect(2 + i * 12, y + 2.5, 7, 4, C.lamp)).join("");

/** Side wall with two balconies, running back to the end window; mirrored for the right. */
const wall = path("M-4 62 L94 58 L94 122 L-4 152 Z", "#c9bfc4", { line: 2 })
  + path("M-4 74 L94 65 L94 77 L-4 92 Z", "#7a7089") + path("M-4 108 L94 90 L94 118 L-4 146 Z", "#8c7168")
  + path("M-4 113 L16 109 L16 138 L-4 143 Z M26 107 L46 103 L46 130 L26 135 Z M55 101 L70 98 L70 123 L55 127 Z M77 97 L88 95 L88 118 L77 120 Z", C.lamp, { line: 1.4 })
  + path("M-4 90 L94 76 L94 83 L-4 101 Z", C.cream, { line: 1.8 }) + stroke("M-4 82 L94 71", C.white, 1.6)
  + path("M-4 60 L94 56 L94 62 L-4 70 Z", C.cream, { line: 1.8 });

function endWindow() {
  const frame = "M94 122 L94 58 Q104 53 110 42 Q124 55 160 55 Q196 55 210 42 Q216 53 226 58 L226 122 Z";
  return `<defs><clipPath id="den-window"><path d="${frame}"/></clipPath></defs><g clip-path="url(#den-window)">`
    + gradient(["#9dbfe0", "#d6e6f5"], 90, 40, 140, 84)
    + path("M88 124 L88 92 L100 78 L107 86 L121 66 L133 82 L143 72 L156 88 L170 70 L186 86 L200 76 L232 96 L232 124 Z", "#7f9ccb", { line: 1.8 })
    + path("M121 66 L113 77 L118 76 L121 80 L125 75 L129 77 Z M143 72 L137 78 L142 78 L145 81 L149 79 Z M100 78 L95 84 L100 83 L104 83 Z", C.white)
    + path("M88 124 L88 104 Q104 94 120 103 Q138 94 158 105 Q180 97 232 106 L232 124 Z", "#56719f", { line: 1.6 })
    + rect(88, 113, 144, 12, C.snow)
    // The storm rubs the range out from the right.
    + `<defs><linearGradient id="den-storm"><stop offset="0.3" stop-color="#e6eef8" stop-opacity="0"/><stop offset="0.62" stop-color="#e6eef8" stop-opacity="0.97"/></linearGradient></defs><rect x="90" y="40" width="140" height="84" fill="url(#den-storm)"/>`
    + snowfall(34, 5, 150, 48, 76, 70)
    + [116, 138, 160, 182, 204].map((x) => stroke(`M${x} 40 L${x} 124`, C.steel, 1.4)).join("") + stroke("M92 88 L228 88", C.steel, 1.4)
    + "</g>" + path(frame, "none", { line: 2.2 });
}
const mast = (x: number, top: number, foot: number, w: number) => rect(x - w / 2, top, w, foot - top, LIT, { line: 1.8, r: 1 }) + oval(x, foot, w * 1.1, w * 0.45, C.steel, { line: 1.6 });

const vest = path("M-9 -35 Q-14 -25 -12 -14 Q0 -10.5 12 -14 Q14 -25 9 -35 L4 -34 L0 -27 L-4 -34 Z", C.orange, { line: 1.6 }) + stroke("M0 -27 L0 -12", C.ink, 1.2)
  + stroke("M-7 -35 L-8 -14 M7 -35 L8 -14", "#f4f59a", 2.4) + stroke("M-11.5 -20 Q0 -17 11.5 -20", "#f4f59a", 2.4);

const FORK = group([[C.ink, 4], [C.pale, 1.7]].map(([c, w]) => stroke("M0 8 L0 -12 M-4 -20 L-4 -15 Q-4 -12 0 -12 Q4 -12 4 -15 L4 -20 M0 -12 L0 -20", c as string, w as number)).join("") + oval(0, 0, 3.4, 3, C.skin2, { line: 1.6 }), 19, -50, 1, 12);

const den: Art = () => gradient(["#f6ead2", "#fdf6e6"], 0, 0, 320, 60)
  + stroke("M120 -4 Q132 16 160 33 Q188 16 200 -4 M146 -4 Q150 16 160 33 Q170 16 174 -4", "#d9ccb4", 1.6)
  + tent(112, -6, 34, 40, LIT) + tent(80, 14, 43, 50, "#eef1f8") + tent(50, 28, 52, 57, LIT)
  + path("M-4 152 L94 122 L226 122 L324 152 L324 184 L-4 184 Z", C.floor, { line: 2 })
  + path("M112 123 L208 123 L250 184 L70 184 Z", C.ice, { a: 0.75 })
  + wall + `<g transform="translate(320 0) scale(-1 1)">${wall}</g>`
  + endWindow() + glow(140, 84, 92, "#fff6dc", 0.45)
  + mast(80, 16, 130, 5) + mast(240, 16, 130, 5) + mast(48, -4, 144, 8) + mast(272, -4, 144, 8)
  // Everyone else already has a table.
  + person(24, 156, { scale: 0.66, coat: C.purple, hair: C.hairGray, face: "flat", bag: C.teal })
  + person(298, 158, { scale: 0.7, coat: C.teal, hairStyle: "bob", face: "tired", bag: C.pink })
  // Marisol, across the table, fork up.
  + person(192, 186, { scale: 1.7, coat: C.navy, hair: C.hairDark, hairStyle: "long", skin: C.skin2, face: "grin", hat: C.blue, arm: "up", extra: vest + FORK })
  + oval(172, 163, 82, 13, C.woodDark, { line: 2.4 }) + oval(172, 159, 82, 13, C.wood, { line: 2.4 })
  // Smothered.
  + `<g transform="translate(160 158) scale(1.3 1.05) translate(-160 -158)">` + oval(160, 157, 29, 7.5, C.white, { line: 2 })
  + path("M138 155 Q138 143 160 143 Q182 143 182 155 Q160 161 138 155 Z", "#edc684", { line: 2 })
  + path("M142 149 Q148 141 162 142 Q176 142 178 150 Q180 157 174 156 Q171 150 167 156 Q163 160 160 153 Q155 151 152 157 Q147 158 146 153 Z", "#7fae45", { line: 1.8 })
  + oval(156, 147, 2.4, 1.3, C.cream) + oval(168, 148, 2, 1.2, C.cream) + oval(162, 145, 1.6, 1, C.pine) + "</g>"
  + stroke("M152 138 Q148 133 152 128 Q156 123 152 118 M166 138 Q162 133 166 128 Q170 123 166 119", C.white, 2.4, 0.85)
  + path("M225 143 L241 143 L239 160 Q233 163 227 160 Z", C.white, { line: 2 }) + rect(226, 148, 14, 6, C.wood, { line: 1.4 })
  + you(82, 208, { scale: 1.75, scarf: C.red })
  + stroke("M67 113 Q71 105 80 104", "#6b4a40", 3);

const HIDE = "#2f6be0", DEEP = "#1f3f9a", LIGHT = "#6fa6ff";

const horse: Art = () => gradient(["#5d6fa0", "#94a5cb", "#dfe5f0"], 0, 0, 320, 140)
  + snowfall(60, 3, 0, 0, 320, 125) + tents(127)
  + path("M-4 138 Q80 130 160 136 Q250 130 324 137 L324 184 L-4 184 Z", C.snow, { line: 2 })
  + [18, 40, 62, 232, 262, 306].map((x, i) => stroke(`M${x} 152 L${x - 3} 145 M${x} 152 L${x + 1} 143 M${x} 152 L${x + 5} 146`, i % 2 ? C.stoneDark : C.wood, 1.7)).join("")
  + path("M92 170 L100 157 L188 157 L196 170 Z", C.stoneDark, { line: 2.4 }) + path("M98 160 Q100 154 112 155 Q144 151 176 155 Q190 154 191 160 Q144 157 98 160 Z", C.white, { line: 1.8 })
  + group(
    path("M114 96 C96 88 82 108 87 128 C90 141 83 149 77 153 C96 156 107 142 104 127 C102 114 108 111 118 110 Z", C.night, { line: 2.4 })
    // Far legs.
    + path("M178 76 C196 80 208 85 211 93 L207 111 L196 108 L198 98 C189 95 182 98 170 96 Z", DEEP, { line: 2.4 }) + path("M196 107 L208 110 L206 119 L193 116 Z", C.ink, { line: 1.6 })
    + path("M140 108 C158 114 168 124 162 133 C157 139 153 141 153 145 L159 152 L159 156 L146 156 L141 144 C142 136 146 132 138 126 Z", DEEP, { line: 2.4 })
    + path("M182 16 L184 1 L194 18 Z", DEEP, { line: 2 })
    // Body, neck, head and near hind leg in one sweep.
    + path("M111 98 C115 74 140 68 151 52 C157 38 162 20 180 15 C188 13 196 17 202 23 C211 30 222 37 227 44 C231 52 223 58 214 54 C207 51 201 51 195 47 C190 57 194 66 188 78 C182 97 163 106 149 113 C151 126 142 135 133 141 L138 152 L138 156 L124 156 L117 141 C116 134 122 128 117 121 C108 115 108 106 111 98 Z", HIDE, { line: 3 })
    + path("M164 72 C178 58 206 54 219 59 C227 62 227 70 225 77 L228 91 L216 93 L213 77 C204 75 194 83 178 91 Z", HIDE)
    + stroke("M182 62 C194 57 210 55 219 59 C227 62 227 70 225 77 L228 91 L216 93 L213 77 C204 75 194 83 180 90", C.ink, 2.8) + path("M215 91 L228 89 L231 98 L215 101 Z", C.ink, { line: 1.6 })
    + path("M123 153 L139 153 L141 159 L121 159 Z M146 153 L160 153 L162 159 L144 159 Z", C.ink, { line: 1.6 })
    // Fibreglass shine.
    + stroke("M118 97 C123 82 143 77 156 60 M160 48 C164 36 170 26 180 22 M184 65 C196 61 207 61 217 64 M124 124 C130 128 130 132 125 138", LIGHT, 4)
    + stroke("M138 104 C152 102 168 92 175 80 M198 41 C206 45 212 47 218 48", DEEP, 2.2)
    + path("M184 17 C172 6 160 12 146 8 C152 14 156 16 158 20 C148 20 142 24 130 22 C138 30 146 30 151 33 C142 36 136 42 124 42 C134 50 146 50 152 52 C158 40 164 26 184 17 Z", C.night, { line: 2.4 })
    + path("M176 18 L173 1 L187 15 Z", HIDE, { line: 2.2 })
    + oval(222, 45, 1.8, 2.4, C.ink) + stroke("M213 53 Q218 51 222 53", C.ink, 1.8)
    + glow(198, 30, 17, "#ff5a30", 1) + oval(198, 30, 5.2, 4.6, "#ff3320", { line: 2 }) + oval(198.5, 29.5, 2.2, 2, "#ffe2a8") + stroke("M190 24 L203 25", C.ink, 2.6), 6, 11, 0.94)
  + snowfall(16, 8, 0, 90, 320, 85);

export const art: Record<string, Art> = { den, horse };
