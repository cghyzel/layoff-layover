import { C, face, glow, gradient, group, oval, path, phone, rect, snowfall, stroke, you, type Art } from "../cartoon";

type Sleeper = { skin: string; hair: string; top: string; over: string; cuff: string; pack: string; socks: string; bun?: boolean };

/** Asleep on one side, head on a backpack, under two borrowed coats. The head's centre is (0, 0) and the floor is y = 17. */
function sleeper(o: Sleeper): string {
  const head = (o.bun ? oval(0, -17, 6.5, 5.5, o.hair, { line: 1.8 }) : "") + oval(0, 0, 13, 13, o.skin, { line: 2.2 }) + face("asleep")
    + path("M-13.5 1 Q-15 -14.5 0 -15 Q15 -14.5 13.5 1 Q10 -6 3 -7 Q-6 -7.5 -13.5 1 Z", o.hair, { line: 1.8 });
  const sleeve = "M70 -9 Q80 -2 77 9";
  return oval(52, 18, 82, 6, C.ink, { a: 0.35 })
    + path("M-25 17 Q-31 3 -20 0 Q-4 -5 10 2 Q18 8 14 17 Z", o.pack, { line: 2.2 }) + stroke("M-19 8 Q-8 5 2 9", C.ink, 1.5)
    // feet
    + path("M104 15 L104 4 L119 5 Q121 -3 127 -3 Q132 -1 130 9 Q129 15 122 15 Z", o.socks, { line: 2 }) + path("M104 17 L104 9 L122 10 Q125 2 131 3 Q136 5 134 13 Q132 17 126 17 Z", o.socks, { line: 2 })
    // the coat over hips and knees, one empty sleeve hanging
    + path("M48 17 Q46 -10 62 -12 Q84 -23 101 -8 Q115 2 119 17 Q110 14 102 17 Q92 14 84 17 Q70 14 48 17 Z", o.over, { line: 2.2 })
    + stroke(sleeve, C.ink, 11) + stroke(sleeve, o.over, 7) + stroke("M74 10 L80.5 10.5", o.cuff, 4)
    + stroke("M94 -4 Q101 4 101 10", C.ink, 1.4, 0.6)
    // the coat over the shoulders, collar turned up to the chin
    + path("M12 17 Q4 -19 30 -20 Q50 -20 60 -6 Q66 6 62 17 Q50 13 40 17 Q26 14 12 17 Z", o.top, { line: 2.2 })
    + oval(46, 0, 1.6, 1.6, C.ink) + oval(48, 8, 1.6, 1.6, C.ink)
    + group(head, 0, -3, 1, -62)
    + path("M9 11 Q8 -14 25 -18 Q31 -13 24 -7 Q18 1 20 12 Q14 15 9 11 Z", o.cuff, { line: 2 });
}

const floor: Art = () => {
  let s = gradient([C.night, C.navy, C.dusk], 0, 0, 320, 104);
  // the snowed-in apron: a parked plane under a white blanket
  s += path("M0 92 Q60 82 130 88 Q220 80 320 90 L320 108 L0 108 Z", C.fog);
  s += path("M150 74 Q152 60 172 59 L262 59 L282 28 L298 28 L292 74 Q288 82 270 82 L166 82 Q150 82 150 74 Z", C.steel, { line: 2.2 });
  s += path("M160 63 Q164 57 176 57 L260 57 L262 61 Q210 64 160 63 Z M281 30 Q282 25 290 25 Q299 25 298 31 Z", C.snow);
  for (let x = 176; x < 256; x += 13) s += rect(x, 67, 5, 6, C.night, { r: 2 });
  s += snowfall(75, 5, 0, 0, 320, 98);
  s += glow(58, 52, 100, C.lamp, 0.6);
  // window frame, with drifts on the sill
  for (const x of [104, 212]) s += rect(x, 0, 6, 102, C.ink);
  s += rect(0, 0, 320, 7, C.ink) + rect(0, 100, 320, 7, C.ink);
  s += path("M110 100 Q124 90 146 96 Q176 99 212 99 L212 101 L110 101 Z M218 100 Q250 97 282 95 Q306 88 320 91 L320 101 L218 101 Z", C.snow);
  s += rect(0, 106, 320, 74, "#39396b");
  // the gate counter with one lamp left on
  s += oval(104, 148, 142, 34, C.lamp, { a: 0.26 });
  s += rect(14, 86, 78, 44, C.woodDark, { r: 4, line: 2.4 }) + rect(8, 79, 90, 10, C.wood, { r: 4, line: 2.4 });
  s += stroke("M58 78 L58 58", C.ink, 5) + stroke("M58 78 L58 58", C.gold, 2.2) + path("M46 79 Q58 72 70 79 Z", C.gold, { line: 2 });
  s += path("M46 36 Q58 31 70 36 L80 58 Q58 64 36 58 Z", C.lamp, { line: 2.4 });
  s += path("M22 79 L20 62 L38 62 L36 79 Z", C.steel, { line: 2 });
  // further back, then the one nearest us
  s += group(sleeper({ skin: C.skin3, hair: C.hairGray, top: C.purple, over: C.teal, cuff: C.cream, pack: C.navy, socks: C.red }), 152, 115, 0.76);
  s += group(sleeper({ skin: C.skin2, hair: C.hairDark, top: C.red, over: C.blue, cuff: C.cream, pack: C.pine, socks: C.pale, bun: true }), 50, 150, 1.4);
  // you, keeping watch
  s += you(286, 208, { scale: 1.55, scarf: C.red });
  return s;
};

const bar: Art = () => {
  let s = gradient(["#3a2436", "#5a3340"], 0, 0, 320, 122);
  // bottles, lit from behind
  s += rect(14, 14, 150, 92, C.woodDark, { r: 6, line: 2.4 }) + rect(21, 21, 136, 78, C.orange, { r: 3 }) + glow(89, 58, 78, C.lamp, 0.85);
  const tint = [C.pine, C.seal, C.teal, C.woodDark, C.cream, C.navy];
  for (const [row, y] of [56, 96].entries()) for (let i = 0; i < 7; i++) {
    const x = 28 + i * 18, h = 14 + ((i * 5 + row * 3) % 4) * 2.5;
    s += path(`M${x} ${y} L${x} ${y - h} Q${x} ${y - h - 4} ${x + 4} ${y - h - 5} L${x + 4} ${y - h - 11} L${x + 8} ${y - h - 11} L${x + 8} ${y - h - 5} Q${x + 12} ${y - h - 4} ${x + 12} ${y - h} L${x + 12} ${y} Z`, tint[(i * 5 + row * 2) % 6], { line: 1.6 });
  }
  s += rect(18, 56, 142, 5, C.wood, { line: 1.8 }) + rect(18, 96, 142, 5, C.wood, { line: 1.8 });
  // the window, still snowing
  s += rect(246, 16, 62, 74, C.night, { r: 5 }) + snowfall(24, 4, 249, 19, 56, 68) + path("M247 90 L247 84 Q268 76 307 83 L307 90 Z", C.snow);
  s += `<rect x="246" y="16" width="62" height="74" rx="5" fill="none" stroke="${C.woodDark}" stroke-width="6"/>` + stroke("M277 18 L277 88", C.woodDark, 4);
  // the counter
  s += rect(-6, 128, 332, 60, C.woodDark, { line: 2.4 });
  for (let x = 8; x < 320; x += 62) s += rect(x, 138, 50, 50, "#6b3d20", { r: 4 });
  s += rect(-6, 114, 332, 15, C.wood, { r: 4, line: 2.6 });
  // late: only the shelf and the phone are lit
  s += rect(0, 0, 320, 180, C.night, { a: 0.3 });
  // your phone, ringing, and two glasses
  s += glow(202, 70, 62, C.lamp, 0.6) + oval(200, 121, 40, 4, C.lamp, { a: 0.6 });
  s += phone("sam", { x: 174, y: 22, scale: 0.8, tilt: 0 });
  s += stroke("M165 44 Q159 58 165 72 M239 44 Q245 58 239 72", C.cream, 2.6);
  for (const x of [138, 252]) s += path(`M${x + 2} 118 L${x} 97 L${x + 18} 97 L${x + 16} 118 Z`, C.ice, { line: 2, a: 0.9 }) + path(`M${x + 2.4} 116 L${x + 1.2} 107 L${x + 16.8} 107 L${x + 15.6} 116 Z`, C.orange);
  // the empty stool
  s += stroke("M262 152 L254 184 M284 152 L292 184", C.ink, 7) + stroke("M262 152 L254 184 M284 152 L292 184", C.steel, 3) + stroke("M258 170 L288 170", C.ink, 4);
  s += path("M246 146 Q246 138 273 138 Q300 138 300 146 Q300 155 273 155 Q246 155 246 146 Z", C.red, { line: 2.4 }) + stroke("M254 143 Q272 140 290 143", C.pink, 2);
  return s;
};

export const art: Record<string, Art> = { floor, bar };
