import { type Art, box, bust, clip, dk, fade, figure, glow, grip, group, head, juneBust, kneeling, lettering, line, lt, mix, oval, P, path, phone, rect, SAM, seated, shaded, sk, straps, wing } from "../poster";
import { nightGlass } from "../props";

const floorDark = (y: number) => fade([mix(P.slate, P.navy, 0.45), P.night], 0, y, 320, 180 - y);
/** No room: a couple and a newborn on a bed of coats, and the only warm light in the terminal. */
const stranded: Art = () => {
  const row = (a: string, x: number, y: number) => lettering(a, x, y, 7.6, P.cream, "start", 0.05) + rect(x + 74, y - 7.6, 56, 9.6, P.red) + lettering("CANCELLED", x + 102, y - 0.3, 7, P.cream, "middle", 0.05);
  return nightGlass(0, 118, { plane: [216, 110, 0.8], flakes: 110 }) + floorDark(120)
    + rect(18, 10, 284, 32, P.ink) + row("ATLANTA", 26, 23) + row("BUFFALO", 26, 36) + row("BOSTON", 166, 23) + row("TRAVERSE CITY", 166, 36)
    + figure(110, 133, { h: 62, coat: P.night, legs: P.ink, hair: P.ink, skin: P.slate, view: "side", tip: 12 }) + rect(276, 118, 40, 4, P.ink) + seated(306, 136, { h: 66, coat: P.night, legs: P.ink, hair: P.ink, skin: P.slate, flip: true, tip: 16, look: "asleep" })
    + line("M206 42 V62", P.ink, 1.4) + path("M194 72 Q196 60 206 60 Q216 60 218 72 Z", P.ink) + path("M197 72 H215 L213 75 H199 Z", P.lamp) + path("M196 72 H216 L282 170 H128 Z", P.lamp, 0.16) + path("M202 72 H210 L250 170 H160 Z", P.lamp, 0.16) + oval(205, 169, 82, 10, P.lamp, 0.45)
    // Coats for a bed: sleeves and collars at every edge.
    + shaded("M150 170 L158 158 L186 154 L236 154 L256 160 L262 169 L250 174 L160 175 Z", P.brick, "M146 166 H266 V180 H146 Z") + shaded("M158 160 L140 164 L132 172 L140 176 L160 169 Z", P.brick, box(130, 169, 34, 10)) + shaded("M176 158 L214 155 L222 166 L184 173 Z", P.olive, "M176 165 H224 V176 H176 Z") + shaded("M186 170 L178 180 H190 L200 169 Z", P.olive, box(176, 175, 26, 8)) + path("M182 159 L190 155 L198 161 L190 164 Z", lt(P.olive, 0.3)) + shaded("M224 157 L252 160 L250 170 L222 170 Z", P.teal, box(220, 165, 34, 8)) + shaded("M248 164 L272 170 L276 177 L264 178 L246 171 Z", P.teal, box(244, 172, 34, 8)) + path("M226 157 L236 156 L238 163 L230 164 Z", lt(P.teal, 0.3))
    + kneeling(164, 171, { h: 108, coat: P.slate, legs: P.navy, hair: P.brunette, style: "long", look: "down", scarf: P.cream, tip: 24 })
    + kneeling(246, 171, { h: 114, coat: P.rust, legs: P.umber, hair: P.auburn, style: "curly", look: "down", flip: true, tip: 22 })
    // The baby, tightly wrapped, with a hand from each of them.
    + shaded("M184 160 Q182 148 194 146 L222 151 Q231 156 223 163 L200 167 Q187 168 184 160 Z", P.snow, "M182 159 L204 161 L230 157 V170 H182 Z", 0.3) + line("M204 149 L203 158 L208 166 M213 150 L211 158 L216 164", P.snowShade, 0.8) + oval(193, 154, 5.4, 5.8, P.fair) + path("M187.8 152 Q189 145 197 148.4 Q193 149.6 190.4 153.4 Z", P.snow) + line("M190.4 154.6 L191.6 155.4 L192.8 154.8 M195 155 L196.2 155.8 L197.4 155.2", sk(P.fair, 0.8), 0.6) + grip(189, 144.6, P.fair, 50, 1) + grip(219, 146.6, P.fair, -40, 1.05)
    + bust(48, 126, 1.45, { view: "back", coat: P.gold, hair: P.black });
};

/** Urgent care. June asleep across Sam's lap; her wings have a chair of their own. */
const waiting: Art = () => {
  const chair = (x: number) => line(`M${x + 6} 146 L${x} 172 M${x + 44} 146 L${x + 50} 172`, P.ink, 2.4) + shaded(`M${x + 1} 96 Q${x + 2} 90 ${x + 8} 90 H${x + 42} Q${x + 48} 90 ${x + 49} 96 L${x + 52} 138 H${x - 2} Z`, P.rust, `M${x - 4} 86 H${x + 15} L${x + 11} 140 H${x - 4} Z`) + shaded(`M${x - 4} 137 H${x + 54} Q${x + 58} 147 ${x + 50} 148 H${x} Q${x - 8} 147 ${x - 4} 137 Z`, P.rust, `M${x - 8} 143 H${x + 60} V150 H${x - 8} Z`);

  return fade([dk(P.teal, 0.5), dk(P.teal, 0.25), P.teal]) + rect(0, 118, 320, 3, dk(P.teal, 0.6)) + fade([mix(P.slate, P.teal, 0.3), P.night], 0, 150, 320, 30)
    + path("M130 0 H190 L262 180 H58 Z", P.cream, 0.15) + rect(130, 0, 60, 7, P.cream)
    + rect(13, 17, 72, 72, P.umber) + clip(box(17, 21, 64, 64), fade([P.ink, P.navy, P.slate], 17, 21, 64, 64) + path("M17 72 L36 62 L48 70 L62 58 L81 70 V85 H17 Z", P.night) + rect(36, 72, 5, 6, P.lamp) + rect(62, 70, 5, 6, P.lamp)) + rect(48, 21, 2.4, 64, P.umber) + rect(17, 51, 64, 2.4, P.umber)
    + rect(212, 16, 92, 20, P.cream) + lettering("URGENT CARE", 258, 30, 10.4, P.brick, "middle", 0.06) + path("M284 62 h7 v-7 h8 v7 h7 v8 h-7 v7 h-8 v-7 h-7 Z", P.red)
    + chair(62) + chair(134) + chair(206)
    // The wings, and the halo hung on the corner of the chair.
    + group(wing(), 90, 118, 1.15) + group(wing(dk(P.snow, 0.16)), 84, 118, -1.15) + straps(87, 122) + group(`<ellipse cx="0" cy="0" rx="10" ry="4.4" fill="none" stroke="${P.gold}" stroke-width="2"/>`, 109, 92, 1, 58)
    // Sam: lap first, then the rest of her, bent over June.
    + shaded("M132 134 L186 134 L194 142 L190 150 L188 172 H174 L172 152 L156 152 L152 172 H138 L132 148 Z", P.slate, "M128 130 H146 L144 146 L150 176 H130 Z M156 150 H178 V176 H168 Z") + path("M134 176 L136 170 L152 170 L154 176 Z M172 176 L174 170 L188 170 L194 176 Z", P.ink)
    + shaded("M150 80 L137 86 L130 100 L132 140 H186 L189 102 L182 86 L170 80 Z", P.teal, "M124 76 H146 L141 96 L148 110 L143 144 H124 Z") + path("M154 80 L161 104 L168 80 Z", P.cream) + path("M154 79 L148 86 L152 92 L161 112 L161 104 Z", dk(P.teal)) + path("M168 79 L174 86 L170 92 L161 112 L161 104 Z", lt(P.teal, 0.2))
    + path("M155 70 L166 70 L168 82 L154 82 Z", sk(P.fair, 0.36)) + group(head({ ...SAM, look: "down" }), 158, 62, 1.02, -13)
    // June: head on Sam's thigh, knees drawn up, two socked feet, one arm hanging.
    + shaded("M150 130 L166 123 L184 125 L200 122 L216 126 L222 136 L212 146 L196 146 L176 148 L156 146 Z", P.rose, "M148 141 L180 140 L200 138 L226 134 V152 H148 Z") + path("M184 125 L190 134 L186 146 L194 146 L198 134 L194 124 Z", dk(P.rose, 0.2))
    + shaded("M212 128 L222 134 L224 152 L215 153 L211 142 Z", P.rose, box(206, 143, 20, 12)) + shaded("M202 132 L213 138 L212 154 L203 154 L201 144 Z", dk(P.rose, 0.16), box(198, 145, 18, 12)) + path("M215 152 L224 151 L226 157 L232 160 L230 163 L216 162 Z", P.cream) + path("M203 153 L212 153 L213 159 L219 162 L217 165 L204 164 Z", dk(P.cream, 0.2))
    + shaded("M158 134 L168 132 L170 144 L166 158 L159 157 L160 145 Z", lt(P.rose, 0.2), "M156 146 L172 142 V162 H156 Z") + path("M159 156 L166 157 L165 164 L162 167 L159 163 Z", P.fair)
    + group(head({ child: true, hair: P.brunette, style: "bob", look: "asleep" }), 142, 128, 0.92, -68)
    // One hand on June's hair, one arm around her.
    + shaded("M182 86 L194 102 L196 120 L184 133 L177 128 L184 116 L178 102 Z", lt(P.teal, 0.14), "M176 126 L190 114 L200 118 V136 H176 Z") + grip(179, 131, P.fair, 60, 1.6) + path("M136 87 L126 100 L122 114 L128 124 L134 120 L133 112 L140 102 Z", dk(P.teal, 0.5)) + grip(131, 119, sk(P.fair, 0.2), -50, 1.5);
};

/** You, a dark window, and the glow of the news. */
const verdict: Art = () => nightGlass(0, 132, { flakes: 120, bars: [30, 128, 226] })
  + path("M196 112 L212 112 L262 130 H150 Z", P.slate, 0.8) + Array.from({ length: 6 }, (_, i) => oval(195 - i * 8, 113 + i * 3.4, 1.2, 1.2, P.lamp) + oval(213 + i * 9, 113 + i * 3.4, 1.2, 1.2, P.lamp)).join("")
  + floorDark(135) + path("M150 180 L196 135 H262 L300 180 Z", P.slate, 0.35)
  // A long row of empty seats, and you.
  + [0, 1, 2, 3, 4, 5].map((i) => shaded(`M${4 + i * 42} 100 H${38 + i * 42} L${41 + i * 42} 136 H${3 + i * 42} Z`, dk(P.navy, 0.3), box(i * 42, 98, 16, 40)) + shaded(`M${2 + i * 42} 136 H${42 + i * 42} L${45 + i * 42} 142 H${2 + i * 42} Z`, P.navy, box(i * 42, 139, 46, 4))).join("") + rect(0, 142, 256, 4, P.ink) + line("M22 146 V170 M148 146 V170 M236 146 V170", P.ink, 3)
  + seated(112, 172, { h: 142, coat: P.gold, legs: P.night, hair: P.black, look: "down", tip: 24,
    over: path("M12 -77 L21 -43 L14 -41 L7 -62 Z", mix(P.sky, P.cream, 0.5), 0.28) + group(rect(-3.4, -7, 6.8, 14, P.ink, undefined, 1) + rect(-4, -6, 1.6, 12, P.snow), 21, -46, 1, 16) + grip(20, -40, P.fair, 80, 1.1) })
  // Light from the screen, on brow, nose and hand only.
  + group(line("M9.4 -8 L9.2 -4 L12 1.6 L10.6 5 L9.6 11", mix(P.sky, P.cream, 0.7), 1.3), 114.3, 64.1, 0.71, 24)
  + group(line("M5 -42 V-26 M16 -42 V-26 M4 -42 H17", P.ink, 1.8) + shaded(box(-3, -28, 28, 36), P.red, box(-4, -29, 11, 38)) + rect(-3, -17, 28, 2, dk(P.red, 0.5)) + rect(-3, -4, 28, 2, dk(P.red, 0.5)) + oval(3, 9.6, 2.2, 2.2, P.ink) + oval(19, 9.6, 2.2, 2.2, P.ink), 182, 162);

/** Coats and carpets: people asleep in a pool of lamplight. */
const floor: Art = () => {
  /** On their side, facing us, knees drawn up, one hand under a cheek. */
  const sleeper = (x: number, y: number, s: number, coat: string, blanket: string, o: object, skin: string) => group(path("M-26 4 H124 L112 8 H-34 Z", P.ink, 0.4) + shaded("M-26 4 L-24 -7 L-8 -11 L10 -8 L14 4 Z", P.olive, box(-30, -3, 46, 9))
    + shaded("M10 4 L8 -12 L20 -25 L38 -25 L58 -17 L60 4 Z", coat, "M4 -9 L40 -10 L64 -6 V8 H4 Z") + path("M116 -5 L128 -6 L130 3 L118 4 Z M108 -2 L120 -1 L122 5 L108 5 Z", P.umber)
    + shaded("M40 4 L38 -14 L50 -24 L68 -25 L84 -19 L98 -10 L118 -8 L120 3 L96 4 L88 8 L70 7 L62 4 Z", blanket, "M34 -5 L60 -8 L80 -4 L122 -3 V12 H34 Z") + path("M68 -25 L74 -12 L64 2 L82 -8 L84 -19 Z", dk(blanket, 0.2)) + path("M50 -24 L52 -10 L46 4 L58 -8 Z", dk(blanket, 0.14))
    + path("M20 -20 L30 -14 L22 0 L6 2 L5 -3 L16 -6 Z", lt(coat, 0.16)) + group(head({ look: "asleep", skin, ...o }), -6, -13, 0.8, -78) + grip(1, 0, skin, 10, 1.5), x, y, s);
  return nightGlass(0, 100, { plane: [214, 92, 1.0], flakes: 100, bars: [104, 210] }) + fade([mix(P.plum, P.navy, 0.4), P.night], 0, 103, 320, 77)
    + glow(66, 76, 120, P.lamp, 0.7) + path("M52 66 H84 L250 180 H-20 Z", P.lamp, 0.22)
    + shaded("M20 92 H104 V136 H20 Z", P.brown, box(16, 90, 28, 50)) + rect(14, 87, 96, 6, P.wood) + rect(64, 60, 4, 27, P.gold) + shaded("M50 38 H82 L93 64 H39 Z", P.lamp, "M36 34 H58 L52 66 H36 Z", 0.25) + rect(28, 73, 11, 14, P.cream) + rect(28, 77, 11, 4, P.red)
    + sleeper(184, 124, 0.76, P.plum, P.teal, { hair: P.gray }, P.deep) + sleeper(56, 158, 1.24, P.brick, P.slate, { hair: P.black, style: "bun" }, P.brownSkin)
    + bust(280, 138, 1.3, { view: "back", coat: P.gold, hair: P.black })
    + group(shaded("M-12 0 H12 L9 8 H-9 Z", P.cream, box(-13, 0, 9, 9)) + oval(-4, -2, 5, 4, P.rust) + oval(4, -2, 5, 4, P.gold), 228, 162);
};

/** The hotel bar, two glasses, and Sam calling. */
const bar: Art = () => {
  const bottle = (x: number, y: number, h: number, c: string) => shaded(`M${x - 5} ${y} V${y - h * 0.6} Q${x - 5} ${y - h * 0.7} ${x - 1.8} ${y - h * 0.74} V${y - h} H${x + 1.8} V${y - h * 0.74} Q${x + 5} ${y - h * 0.7} ${x + 5} ${y - h * 0.6} V${y} Z`, c, box(x - 6, y - h - 2, 5, h + 4)) + rect(x - 4, y - h * 0.44, 8, h * 0.24, P.cream, 0.85);
  const cs = [P.pine, P.wine, P.ochre, P.sea, P.rust, P.olive, P.brown, P.pine, P.ochre];
  const glass = (x: number) => glow(x, 124, 15, P.gold, 0.5) + path(`M${x - 8} 111 H${x + 8} L${x + 6.4} 132 H${x - 6.4} Z`, P.pale, 0.4) + path(`M${x - 7.2} 120 H${x + 7.2} L${x + 6.4} 132 H${x - 6.4} Z`, P.orange) + rect(x - 4, 116, 6, 6, P.cream, 0.8);
  return fade([P.umber, P.wine, P.umber]) + glow(96, 50, 130, P.orange, 0.6)
    + rect(12, 12, 158, 92, P.umber) + fade([P.ochre, P.brick], 17, 17, 148, 82) + rect(12, 54, 158, 5, P.brown) + rect(12, 97, 158, 6, P.brown) + cs.map((c, i) => bottle(28 + i * 16, 54, 28 + ((i * 5) % 9), c) + bottle(28 + i * 16, 97, 27 + ((i * 7) % 10), cs[(i + 4) % 9])).join("")
    + rect(246, 14, 60, 74, P.umber) + fade([P.ink, P.navy], 250, 18, 52, 66) + clip(box(250, 18, 52, 66), Array.from({ length: 26 }, (_, i) => oval(250 + (i * 37.7) % 52, 18 + (i * 23.3) % 66, 0.9, 0.9, P.snow)).join("")) + rect(275, 18, 2, 66, P.umber)
    + shaded(box(0, 130, 320, 12), P.wood, box(0, 137, 320, 6)) + rect(0, 130, 320, 1.6, lt(P.wood, 0.5)) + rect(0, 142, 320, 38, P.umber) + [8, 86, 164, 242].map((x) => rect(x, 149, 70, 31, P.brown)).join("")
    + glow(196, 94, 58, P.lamp, 0.9) + oval(196, 133, 30, 3, P.lamp, 0.6)
    // One drink, and the phone propped against it.
    + glass(226) + phone(rect(0, 0, 60, 106, lt(P.lamp, 0.3)) + bust(30, 54, 1.05, { ...SAM, look: "worried" }) + rect(0, 92, 60, 14, P.night) + oval(19, 99, 4.6, 4.6, P.sage) + oval(41, 99, 4.6, 4.6, P.red), 170, 56, 0.6, 7)
    // You, not picking up yet.
    + bust(66, 106, 1.75, { view: "back", coat: P.gold, hair: P.black, tip: 9 }) + shaded("M104 158 L118 144 L140 138 L162 137 L164 146 L142 151 L128 168 L122 184 H98 Z", lt(P.gold, 0.12), "M96 170 L126 152 L166 144 V186 H96 Z") + shaded("M160 136 L172 133 L184 135 L185 138 L176 139 L183 142 L181 145 L168 146 L161 146 Z", P.fair, "M158 142 L186 141 V148 H158 Z", 0.3);
};

/** The gate at pageant time: strangers round one small phone. */
const gate: Art = () => nightGlass(0, 120, { flakes: 110 }) + floorDark(122)
  + rect(108, 8, 104, 20, P.ink) + lettering("CANCELLED", 160, 22.6, 12, P.orange, "middle", 0.12)
  + path("M130 118 H190 L262 180 H58 Z", P.lamp, 0.3) + glow(160, 104, 74, P.lamp, 0.8)
  // Two sides of a ring, everyone leaning in, faces lit.
  + figure(62, 150, { h: 100, coat: P.navy, skin: P.brownSkin, hair: P.black, view: "side", tip: 12, lean: 4 }) + figure(84, 154, { h: 94, coat: P.teal, hair: P.gray, style: "bun", view: "side", look: "smile", build: "woman", skirt: P.wine, tip: 14, lean: 5 }) + figure(106, 160, { h: 90, coat: P.plum, skin: P.deep, hair: P.black, style: "curly", view: "side", look: "smile", build: "woman", skirt: P.umber, tip: 16, lean: 7 })
  + figure(260, 150, { h: 104, coat: P.olive, skin: P.deep, hair: P.gray, view: "side", flip: true, tip: 12, lean: -4 }) + figure(236, 154, { h: 92, coat: P.slate, hair: P.brunette, style: "long", view: "side", look: "smile", build: "woman", skirt: P.navy, flip: true, tip: 14, lean: -5 })
  + figure(214, 160, { h: 98, coat: P.rust, legs: P.umber, hair: P.auburn, style: "curly", view: "side", flip: true, tip: 15, lean: -5, over: shaded("M2 -71 L12 -74 L18 -68 L17 -57 L6 -52 L-1 -57 Z", P.snow, "M-4 -60 L20 -64 V-50 H-4 Z", 0.3) + oval(13.4, -70, 3.9, 4.1, P.fair) + line("M11.6 -69.6 L12.8 -69 M14.6 -69.4 L15.8 -69", sk(P.fair, 0.8), 0.6) + path("M-4 -62 L8 -56 L18 -60 L19 -55.6 L8 -50 L-6 -55 Z", lt(P.rust, 0.18)) + grip(18.6, -58, P.fair, 80) })
  // Your case for a stage, the phone for a theatre.
  + line("M151 132 V122 M169 132 V122 M150 122 H170", P.ink, 2) + shaded("M134 126 H186 Q189 126 189 129 V172 H131 V129 Q131 126 134 126 Z", P.red, box(126, 122, 22, 54)) + rect(131, 138, 58, 2.2, dk(P.red, 0.5)) + rect(131, 158, 58, 2.2, dk(P.red, 0.5)) + rect(183, 128, 3, 42, lt(P.red, 0.25)) + oval(138, 174, 3.2, 3.2, P.ink) + oval(182, 174, 3.2, 3.2, P.ink)
  + rect(136, 95, 48, 31, P.ink, undefined, 3) + clip(box(139, 98, 42, 25), rect(139, 98, 42, 25, P.lamp) + path("M160 112 L139 98 H150 Z M160 112 L170 98 H181 Z M160 112 L181 108 V122 Z M160 112 L139 108 V122 Z", lt(P.lamp, 0.5)) + group(juneBust("shout"), 158, 113, 0.5) + path("M139 98 H147 Q146 112 140 123 H139 Z M181 98 H173 Q174 112 180 123 H181 Z", P.brick))
  + bust(30, 128, 1.4, { view: "back", coat: P.gold, hair: P.black, tip: 10 }) + bust(293, 134, 1.25, { view: "back", coat: P.pine, skin: P.brownSkin, hair: P.black, style: "long", build: "woman", tip: -8 })
  + bust(116, 162, 0.72, { view: "back", coat: P.orange, hat: P.pine, skin: P.deep, hair: P.black, tip: 10 }) + bust(206, 163, 0.7, { view: "back", coat: P.rose, hair: P.auburn, style: "bob", tip: -8 });

/** Red and blue on wet snow, a present nobody will open tonight. */
const police: Art = () => {
  const body = "M40 128 Q38 110 52 106 L92 100 Q112 66 134 64 H192 Q214 66 232 98 L274 106 Q288 110 288 128 V138 H40 Z";
  return fade([P.ink, P.night, P.navy]) + path("M163 58 L-20 -30 V70 Z", P.red, 0.6) + path("M163 58 L-20 -90 V-10 Z", P.red, 0.3) + path("M163 58 L340 -40 V66 Z", mix(P.teal, P.sky, 0.35), 0.5) + path("M163 58 L340 -100 V-10 Z", mix(P.teal, P.sky, 0.35), 0.25)
    + rect(0, 66, 320, 34, P.night) + Array.from({ length: 9 }, (_, i) => rect(6 + i * 36, 74, 27, 13, P.lamp, 0.8)).join("") + rect(0, 58, 320, 9, P.slate) + rect(0, 58, 320, 2.4, P.snowShade)
    + rect(92, 12, 136, 22, P.sea) + lettering("DEPARTURES", 160, 28, 13, P.cream, "middle", 0.14) + rect(108, 34, 2, 24, P.ink) + rect(210, 34, 2, 24, P.ink)
    + path("M284 60 L287 28 H297 L300 60 Z", P.slate) + path("M284 60 L287 28 H291 L290 60 Z", dk(P.slate)) + path("M270 12 H314 L307 25 H277 Z", P.lamp) + line("M281 12 L284 25 M292 12 V25 M303 12 L300 25", P.ink, 1.4) + rect(274, 25, 36, 4, P.ink) + rect(268, 8, 48, 4, P.ink) + line("M292 8 V-2", P.ink, 1.4)
    + fade([P.slate, P.navy, P.night], 0, 100, 320, 80) + path("M0 124 L120 136 L60 180 H0 Z", P.red, 0.4) + path("M320 122 L206 136 L260 180 H320 Z", mix(P.teal, P.sky, 0.3), 0.45)
    + oval(164, 146, 134, 6, P.ink, 0.5) + shaded(body, P.ink, "M36 126 H292 V142 H36 Z") + path("M92 100 Q112 66 134 64 H192 Q206 65 217 75 Q200 69 136 70 Q118 72 102 100 Z", P.slate) + shaded("M112 100 H214 L216 138 H110 Z", P.cream, box(106, 124, 116, 18)) + rect(162, 100, 1.4, 38, P.steel)
    + clip("M110 97 Q122 74 138 73 H159 V97 Z", rect(100, 70, 64, 30, P.ochre) + group(head({ view: "back", hair: P.black }), 137, 89, 0.62) + path("M122 99 Q126 94 137 94 Q148 94 152 99 Z", P.gold) + line("M112 74 V98 M120 72 V98 M128 72 V98 M150 72 V98", P.ink, 0.9)) + path("M166 73 H190 Q204 76 216 97 H166 Z", mix(P.slate, P.sky, 0.25)) + clip("M166 73 H190 Q204 76 216 97 H166 Z", group(head({ view: "side", hair: P.umber, skin: P.brownSkin, hat: P.navy }), 184, 89, 0.6) + path("M170 100 Q174 94 184 94 Q194 94 198 100 Z", P.navy)) + path("M196 78 L204 82 L198 97 H190 Z", P.sky, 0.35)
    + lettering("POLICE", 189, 120, 10.4, P.navy, "middle", 0.05) + rect(168, 104, 8, 2, P.steel) + rect(116, 104, 8, 2, P.steel)
    + [80, 246].map((x) => oval(x, 138, 15, 15, P.ink) + oval(x, 138, 7, 7, P.steel) + oval(x, 138, 2.6, 2.6, P.ink)).join("") + oval(284, 116, 3.6, 5, P.lamp) + glow(290, 116, 24, P.lamp, 0.75) + rect(39, 112, 5, 10, P.red)
    // One domed beacon, bolted to the roof.
    + rect(152, 60, 22, 4.4, P.steel) + path("M155 60 V55 Q155 47 163 47 Q171 47 171 55 V60 Z", P.red) + path("M163 47 Q171 47 171 55 V60 H165 Z", lt(P.red, 0.5))
    + Array.from({ length: 80 }, (_, i) => { const r = 0.5 + ((i * 7) % 10) / 9; const x = (i * 73.13) % 320, y = (i * 41.77 + i * i * 0.37) % 180; return x > 90 && x < 230 && y > 9 && y < 36 ? "" : oval(x, y, r, r, P.snow, 0.85); }).join("")
    + path("M0 172 Q80 160 160 168 Q240 160 320 168 V180 H0 Z", P.snowShade)
    + group(oval(2, 13, 20, 3, P.ink, 0.35) + shaded(box(-15, -12, 30, 24), P.pine, box(-16, -13, 11, 26)) + rect(-3, -12, 6, 24, P.gold) + rect(-15, -3, 30, 5, P.gold) + path("M0 -12 Q-14 -22 -11 -12 Z M0 -12 Q14 -22 11 -12 Z", P.lamp), 84, 162, 1, -13) + line("M98 168 Q112 160 122 168 T146 167", P.gold, 2.2);
};
export const art: Record<string, Art> = { stranded, "waiting-room": waiting, verdict, floor, bar, gate, police };
