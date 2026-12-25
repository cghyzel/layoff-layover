import { has, stuck, upbeat } from "../core/engine";
import { variant } from "../core/random";
import type { Scene, State } from "../core/types";
import { AIRLINES } from "./network";

const employed = (s: State) => !has(s, "laidoff") && !has(s, "quit");
const inHotel = (s: State) => has(s, "hotel");
const ord = (s: State) => s.hub === "ord";
const LIED = " At breakfast Sam texts. “The bank says ‘final paycheck’. Is there something you want to tell me?”";

/** Morning comes: what you hid comes out, and the day depends on whether there's a seat for you. */
const toMorning = (s: State) => (stuck(s) ? "standby_day" : `home_${s.home}`);
const morning = (s: State) => {
  if (!has(s, "lied")) return;
  s.family = Math.max(0, s.family - 15);
};
/** How last night's rebooking turned out (R-34). */
const seat = (s: State) => {
  if (stuck(s)) return "";
  const i = Math.max(0, s.slot);
  if (has(s, "drive")) return ` They open the roads around ${["eight", "ten", "noon"][Math.min(i, 2)]}.`;
  if (has(s, "standby")) return " It's mid-afternoon when they call number 63.";
  const how = has(s, "crew") ? " The early flight has pilots, as promised."
    : has(s, "switched") ? ` ${AIRLINES[s.airline].name} has everyone in their seats by seven.`
    : has(s, "queued") ? " The seat you queued two hours for is by the lavatory."
    : "";
  return how + [
    " Every plane has to be de-iced, and yours is eleventh in line. It's late morning before it moves.",
    " Every plane has to be de-iced, and yours is thirtieth in line. It's past noon before it moves.",
    " Every plane has to be de-iced, and they start with the ones that aren't yours. It's mid-afternoon before you move.",
  ][Math.min(i, 2)];
};
const withNews = (out: string) => (s: State) => out + (has(s, "lied") ? LIED : "") + seat(s);

/** Dana's message depends on the page you did or didn't send (R-34). */
const keptWord = (s: State) =>
  has(s, "wrote") ? "“I read them your page out loud. You're okay. Can't talk, still making calls.”"
    : has(s, "chipwrote") ? "“You're okay. They loved your page. Did you write that? Can't talk, still making calls.”"
    : has(s, "console") ? "“You're okay. Somebody got into Chip's console with my old password. I haven't asked who. Can't talk, still making calls.”"
    : has(s, "owned_up") ? "“You're okay. You and I will talk about the password in January. Still making calls.”"
    : "“There was no page from you, so I just told them about you. You're okay. Can't talk, still making calls.”";
const laidWord = (s: State) =>
  has(s, "wrote") ? "“I read them your page. Most of the list was settled on Monday. I'm so sorry.”"
    : has(s, "chipwrote") ? (has(s, "taught")
      ? "“Your page said how well you'd trained Chip. I think that's what did it. I'm so sorry.”"
      : "“They had a page for you and a page for Chip, and Chip wrote both. I'm so sorry.”")
    : has(s, "console") ? "“They saw the login. I'm so sorry.”"
    : has(s, "owned_up") ? "“I didn't tell them about the password. It wasn't that. I'm so sorry.”"
    : "“There was no page from you, so I just told them about you. I'm so sorry.”";

const NIGHT = [
  "Strangers pass crackers down the row, and somebody else's parka lands on your knees.",
  "A man is reading a picture book out loud to children who aren't his, and somebody else's parka lands on your knees.",
  "Four people who met today are playing cards on a suitcase, and somebody else's parka lands on your knees.",
];

const JUNE_NOTE = "There's also a voice message from June, unplayed: twenty-two seconds.";

export const act4: Scene[] = [
  {
    id: "verdict_kept",
    art: "verdict", night: true,
    time: "Wed, Dec 23 · 5:02 pm, Pacific",
    title: "The list",
    text: (s) => `Your phone buzzes. It's Dana. ${keptWord(s)}\n\nIn the team chat, nine names go gray, one after another. One of them is on her honeymoon.\n\n${JUNE_NOTE}`,
    choices: [
      {
        id: "sam", label: "Call Sam before you answer anyone",
        fx: { family: 10, spirits: 5, job: -5 },
        out: "“Oh, thank God,” says Sam. You play June's message together. “Do NOT be afraid! … Do not be aFRAID! … Mama, is it still on?” You play it twice. Dana's “you there?” can wait.",
        to: "overnight",
      },
      {
        id: "cover", label: "Tell Dana you'll cover for the people who left",
        fx: { job: 20, family: -15, spirits: -10, flags: ["covered", "unplayed"] },
        out: "“You don't have to do that,” writes Dana. A minute later she sends the logins. By nine you have three other people's inboxes. By eleven June's message is still unplayed.",
        to: "overnight",
      },
      {
        id: "resign", label: "Resign",
        fx: { job: -100, spirits: 15, family: 5, flags: ["quit"] },
        out: "“Thank you for having me. I'm going home now.” You take out an exclamation mark, send it, and call Sam. “Okay,” she says. Then, “Okay!” You play June's message. “Do NOT be afraid!”",
        to: "overnight",
      },
    ],
    facts: ["ailayoffs"],
  },
  {
    id: "verdict_laid",
    art: "verdict", night: true,
    time: "Wed, Dec 23 · 5:02 pm, Pacific",
    title: "The list",
    text: (s) => `Your phone buzzes. It's a video, forty-one seconds long, with music. “Hi,” says a man in a very good sweater. “If you're watching this, your role has been impacted.”\n\nThen Dana. ${laidWord(s)}\n\n${JUNE_NOTE}`,
    choices: [
      {
        id: "tell", label: "Call Sam and tell her straight",
        fx: { family: 15, spirits: -5, flags: ["laidoff"] },
        out: "“Okay.” A long breath. “When did you know it might be you?” Tuesday, you tell her. “Okay. Did you eat anything?” She stays on while you play June's message. “Do NOT be afraid! … Do not be aFRAID! … Mama, is it still on?”",
        to: "overnight",
      },
      {
        id: "hide", label: "“All quiet here.” Let her sleep, and tell her later.",
        fx: { family: -5, spirits: -5, flags: ["laidoff", "lied"] },
        out: "“Good,” says Sam. “Okay. Good.” You nearly tell her then. You play June's message by yourself. “Do NOT be afraid! … Do not be aFRAID! … Mama, is it still on?”",
        to: "overnight",
      },
      {
        id: "ask", earned: true, when: upbeat, label: "Call Dana. Ask when the insurance ends, and who can approve more weeks.",
        fx: { money: 500, spirits: 5, family: 10, flags: ["laidoff"] },
        out: "“Hold on,” says Dana. She's back in ten minutes. You get insurance through January, which covers June's ear and says nothing about February, and $500 more. Then you tell Sam all of it, and play June's message together, twice.",
        to: "overnight",
      },
    ],
    facts: ["ailayoffs"],
  },
  {
    id: "overnight",
    art: "floor", night: true,
    time: "Wed, Dec 23 · 11:20 pm",
    title: "Overnight",
    text: (s) =>
      `The cots have run out. ${variant(NIGHT, s.seed)} The first open hotel room in the city went to the couple with the baby.\n\n` +
      (ord(s)
        ? "Walt's flight never left. He has found the airport chapel, which is warm, and keeps coming back to tell people."
        : "Ms. Loretta never got out either. She's by the stopped tram with her hat off, humming the alto part of a carol." + (s.seed % 3 === 2 ? " She has been on the phone to her sister for an hour and ten minutes." : "")) +
      (employed(s)
        ? "\n\n“You seem busy!” writes Chip. “Shall I block out some time for rest?”"
        : "\n\nYour work chat has already signed you out. It's the first hour since Tuesday with nothing from Chip."),
    choices: [
      {
        id: "hotel", cost: 160, label: "Take the second hotel room",
        fx: { spirits: 15, flags: ["hotel"] },
        out: "A bed, a shower, and a door that shuts.",
        to: "watch",
      },
      {
        id: "miles", when: (s) => has(s, "miles"), label: "Spend your airline miles on the room",
        fx: { spirits: 15, flags: ["hotel"] },
        apply: (s) => { s.flags = s.flags.filter((f) => f !== "miles"); },
        out: "Eight years of loyalty, gone by checkout. It buys a bed, a shower, and a door that shuts.",
        to: "watch",
      },
      {
        id: "floor", label: "Stay on the floor with everyone else",
        fx: { spirits: -5 },
        out: "Your back objects. In the dark a man you've never met spreads his coat over your feet, thinking you're asleep.",
        to: "watch",
      },
      {
        id: "friend", earned: true, when: upbeat,
        label: (s) => (ord(s) ? "Go and sit up with Walt in the chapel" : "Go and sing the tune for Ms. Loretta"),
        fx: { spirits: 15, family: 5 },
        out: (s) => ord(s)
          ? "A dozen people, one radiator, soup in paper cups. A pilot is asleep on a kneeler. Walt has found the thermostat."
          : "“You're flat,” says Ms. Loretta, and keeps going. By the second verse there are six of you. Somebody brings soup.",
        to: "watch",
      },
    ],
  },
  {
    id: "watch",
    art: (s) => (inHotel(s) && employed(s) ? "bar" : "floor"), night: true,
    time: "Thu, Dec 24 · 1:00 am",
    title: "Still up",
    text: (s) =>
      (inHotel(s) && employed(s)
        ? "You can't sleep, so you go down to the bar for a glass of water. Jordan is there, stranded too: six months on your team, and reporting to you. It's late, Jordan is being polite, and the water has turned into two drinks.\n\n"
        : inHotel(s) ? "You lie there in the quiet you paid for, wide awake.\n\n" : "Everyone near you is asleep, or pretending to be.\n\n") +
      (employed(s) ? "“Following up on June's question about hugs,” writes Chip. “I can send an e-card!”\n\nThen the" : "The") +
      " phone rings. It's Sam, on the edge of June's bed. The drops are working. “Are you up?” she says. “I can't sleep.”",
    choices: [
      {
        id: "listen", label: "Just listen",
        fx: { family: 15, spirits: 5 }, apply: morning,
        out: withNews("The furnace. The ear. The school, and how much she wants to say yes. Sunday was easier, she says, when you didn't call to ask how it was going. After a while the words get further apart, and then she's asleep, with the line open."),
        to: toMorning,
      },
      {
        id: "defend", label: "Explain what kind of day you've had",
        fx: { family: -15, spirits: -5 }, apply: morning,
        out: (s) => withNews(has(s, "lied")
          ? "You tell her about the snow, the baby, the crackers. You leave out one thing. “Okay,” says Sam. The call lasts two minutes."
          : "Every word of it is true. “Okay,” says Sam. The call lasts two minutes.")(s),
        to: toMorning,
      },
      {
        id: "job", when: (s) => has(s, "lied"), label: "Tell her about the job",
        fx: { family: 10, spirits: -5 },
        apply: (s) => { s.flags = s.flags.filter((f) => f !== "lied"); },
        out: withNews("She's quiet for long enough that you check the phone. “You said all quiet,” she says. You did. “Don't do that again.” She doesn't hang up. Neither of you says much, until it's light."),
        to: toMorning,
      },
      {
        id: "ring", label: "Tell her you need to sleep",
        fx: { family: -10, spirits: 10 }, apply: morning,
        out: withNews("You do need it, and you do sleep. In the morning there's a voicemail, forty seconds long. It's mostly the furnace."),
        to: toMorning,
      },
      {
        id: "jordan", warn: true, when: (s) => inHotel(s) && employed(s),
        label: "Tell Sam you're turning in, and stay at the bar with Jordan",
        out: "You move your stool closer. Jordan looks at the door.", to: "warn_bar",
      },
    ],
  },
  {
    id: "warn_bar",
    art: "bar", night: true,
    time: "Thu, Dec 24 · 1:15 am",
    title: "You do my review",
    text: "“You do my review,” says Jordan.\n\nOn the bar, your phone lights up. It's the picture you have for Sam, the one from the lake.",
    choices: [
      {
        id: "leave", label: "Apologize, leave, and call Sam back from the hallway",
        fx: { spirits: -15, family: 5, flags: ["bar"] }, apply: morning,
        out: withNews("Jordan nods, and goes. Sam picks up on the first ring. You listen."),
        to: toMorning,
      },
      {
        id: "report", label: "Apologize, leave, and ask Dana to take over Jordan's review",
        fx: { spirits: -10, job: -15, flags: ["bar"] }, apply: morning,
        out: withNews("You write down what you did, without adjectives. Dana answers at six. “Thank you for telling me. I'll be checking on Jordan.”"),
        to: toMorning,
      },
      { id: "press", label: "Order another round", to: "dead_affair" },
    ],
  },
];
