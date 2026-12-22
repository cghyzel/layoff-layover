import { has, stuck, upbeat } from "../core/engine";
import type { Scene, State } from "../core/types";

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
const withNews = (out: string) => (s: State) => out + (has(s, "lied") ? LIED : "");

const JUNE_NOTE = "There's also a voice message from June, unplayed: twenty-two seconds.";

export const act4: Scene[] = [
  {
    id: "verdict_kept",
    art: "verdict", night: true,
    time: "Wed, Dec 23 · 5:02 pm, Pacific",
    title: "The list",
    text: `Your phone buzzes. It's Dana. “You're okay. Can't talk, still making calls.”\n\nIn the team chat, nine names go gray, one after another. One of them is on her honeymoon.\n\n${JUNE_NOTE}`,
    choices: [
      {
        id: "sam", label: "Call Sam before you answer anyone",
        fx: { family: 10, spirits: 5, job: -5 },
        out: "“Oh, thank God,” says Sam. You play June's message together. “Fear NOT! … FEAR not! … Mama, is it still on?” You play it twice. Dana's “you there?” can wait.",
        to: "overnight",
      },
      {
        id: "cover", label: "Tell Dana you'll cover for the people who left",
        fx: { job: 20, family: -15, spirits: -10 },
        out: "“You don't have to do that,” writes Dana. A minute later she sends the logins. By nine you have three other people's inboxes. By eleven June's message is still unplayed.",
        to: "overnight",
      },
      {
        id: "resign", label: "Resign",
        fx: { job: -100, spirits: 15, family: 5, flags: ["quit"] },
        out: "“Thank you for having me. I'm going home now.” You take out an exclamation mark, send it, and call Sam. “Okay,” she says. Then, “Okay!” You play June's message. “Fear NOT!”",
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
    text: `Your phone buzzes. It's a video, forty-one seconds long, with music. “Hi,” says a man in a very good sweater. “If you're watching this, your role has been impacted.”\n\n${JUNE_NOTE}`,
    choices: [
      {
        id: "tell", label: "Call Sam and tell her straight",
        fx: { family: 15, spirits: -5, flags: ["laidoff"] },
        out: "“Okay.” A long breath. “When did you know it might be you?” Tuesday, you tell her. “Okay. Did you eat anything?” She stays on while you play June's message. “Fear NOT! … FEAR not! … Mama, is it still on?”",
        to: "overnight",
      },
      {
        id: "hide", label: "“All quiet here.” Let her sleep, and tell her later.",
        fx: { family: -5, spirits: -5, flags: ["laidoff", "lied"] },
        out: "“Good,” says Sam. “Okay. Good.” You nearly tell her then. You listen to June's message by yourself.",
        to: "overnight",
      },
      {
        id: "ask", earned: true, when: upbeat, label: "Call Dana. Ask when the insurance ends, and who can approve more weeks.",
        fx: { money: 500, spirits: 5, family: 10, flags: ["laidoff"] },
        out: "“Hold on,” says Dana. She's back in ten minutes. You get insurance through January, which covers June's ear, and $500 more. Then you tell Sam all of it, and play June's message together, twice.",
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
      `The cots have run out. Strangers pass crackers down the row, and somebody else's parka lands on your knees. The first open hotel room in the city went to the couple with the baby. One man in line sighed, but quietly.\n\n` +
      (ord(s)
        ? "Walt's flight never left. He has found the airport chapel, which is warm, and keeps coming back to tell people."
        : "Ms. Loretta never got out either. She's by the stopped tram with her hat off, humming the alto part of a carol.") +
      "\n\n“You seem busy!” writes Chip. “Shall I block out some time for rest?”",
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
          : "“You're flat,” says Ms. Loretta, and keeps going. By the second verse there are six of you, one of them good. Somebody brings soup.",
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
        ? "You can't sleep, so you go down to the bar for a glass of water. Jordan from your team is there, stranded too. It's late, Jordan is being polite, and the water has turned into two drinks.\n\n"
        : inHotel(s) ? "You lie there in the quiet you paid for, wide awake.\n\n" : "Everyone near you is asleep, or pretending to be.\n\n") +
      "“Following up on June's question about hugs,” writes Chip. “I can send an e-card!”\n\nThen the phone rings. It's Sam, on the edge of June's bed. The fever's coming down. “Are you up?” she says. “I can't sleep.”",
    choices: [
      {
        id: "listen", label: "Just listen",
        fx: { family: 15, spirits: 5 }, apply: morning,
        out: withNews("The furnace. The fever. The car seat, which she's washed twice. Sunday was easier, she says, when you didn't call to ask how it was going. After a while the words get further apart, and then she's asleep, with the line open."),
        to: toMorning,
      },
      {
        id: "defend", label: "Explain what kind of day you've had",
        fx: { family: -15, spirits: -5 }, apply: morning,
        out: withNews("Every word of it is true. “Okay,” says Sam. The call lasts two minutes."),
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
        fx: { spirits: -15, family: 5 }, apply: morning,
        out: withNews("Jordan nods, and goes. Sam picks up on the first ring. You listen."),
        to: toMorning,
      },
      {
        id: "report", label: "Apologize, leave, and ask Dana to take over Jordan's review",
        fx: { spirits: -10, job: -15 }, apply: morning,
        out: withNews("You write down what you did, without adjectives. Dana answers at six. “Thank you for telling me. I'll be checking on Jordan.”"),
        to: toMorning,
      },
      { id: "press", label: "Order another round", to: "dead_affair" },
    ],
  },
];
