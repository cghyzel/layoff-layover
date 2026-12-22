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

const JUNE_NOTE = "Under it, unplayed, is a voice message from June: twenty-two seconds.";

export const act4: Scene[] = [
  {
    id: "verdict_kept",
    art: "verdict", night: true,
    time: "Wed, Dec 23 · 5:02 pm, Pacific",
    title: "The list",
    text: `Your phone buzzes. It's Dana. “You're staying. I wanted you to hear it from a person.”\n\nIn the team chat, nine names go gray, one after another. One of them is on her honeymoon.\n\nYou wait to feel lucky. ${JUNE_NOTE}`,
    choices: [
      {
        id: "sam", label: "Call Sam before you answer anyone",
        fx: { family: 10, spirits: 5, job: -5 },
        out: "She's glad, and then she's quiet. You play June's message together. “Fear NOT! … FEAR not! … Mama, is it still on?” Then, very small: “Fear not.” You play it twice. Dana's “you there?” can wait.",
        to: "overnight",
      },
      {
        id: "cover", label: "Tell Dana you'll cover for the people who left",
        fx: { job: 20, family: -15, spirits: -10 },
        out: "Dana sends a heart. By nine you have three other people's inboxes. At midnight June's message is still unplayed.",
        to: "overnight",
      },
      {
        id: "resign", label: "Resign, kindly, in two sentences",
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
    text: `Your phone buzzes. It's a video, forty-one seconds long, with music. “Hi, FIRST NAME,” says a man in a very good sweater. “Today we're saying thank you, and goodbye, to your role.”\n\nIt ends, and offers to play again.\n\n${JUNE_NOTE}`,
    choices: [
      {
        id: "tell", label: "Call Sam and tell her straight",
        fx: { family: 15, spirits: -5, flags: ["laidoff"] },
        out: "“Okay.” A long breath. “Okay. Did you eat anything?” Neither of you fixes it. She stays on while you play June's message. “Fear NOT! … FEAR not! … Mama, is it still on?” Then, very small: “Fear not.”",
        to: "overnight",
      },
      {
        id: "hide", label: "“All quiet here.” Let her sleep, and tell her later.",
        fx: { family: -5, spirits: -5, flags: ["laidoff", "lied"] },
        out: "“Good,” says Sam. “One quiet thing.” She sounds so relieved that you nearly tell her then. You listen to June's message by yourself.",
        to: "overnight",
      },
      {
        id: "ask", earned: true, when: upbeat, label: "Call Dana. Ask when the insurance ends, and who can approve more weeks.",
        fx: { money: 500, spirits: 5, family: 10, flags: ["laidoff"] },
        out: "“Nobody else asked,” says Dana. “Hold on.” You get insurance through January, which covers June's ear, and $500 more. Then you tell Sam all of it, and play June's message together, twice.",
        to: "overnight",
      },
    ],
    facts: ["ailayoffs"],
  },
  {
    id: "overnight",
    art: "floor", night: true,
    time: "Wed, Dec 23 · 11:20 pm",
    title: "The night watch",
    text: (s) =>
      `The cots ran out at nine. Strangers pass crackers down the row, and somebody else's parka lands on your knees. The first free hotel room in the city went to the couple with the baby. Nobody in line said a word about it.\n\n` +
      (ord(s)
        ? "Walt's flight never left. He has found the airport chapel, which is warm, and is telling people about it one at a time, like a secret."
        : "Ms. Loretta never got out either. She's by the stopped tram with her hat off, humming the bottom half of a carol, waiting for someone to supply the top.") +
      "\n\nYour screen glows. “What does being tired feel like?” asks Chip.",
    choices: [
      {
        id: "hotel", cost: 160, label: "Take the second free hotel room",
        fx: { spirits: 15, flags: ["hotel"] },
        out: "A bed, a shower, and a door that shuts. “It feels like this stopping,” you write to Chip.",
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
        out: "Your back objects. In the dark a man you've never met spreads his coat over your feet, thinking you're asleep. “It feels like needing somebody else's coat,” you write to Chip.",
        to: "watch",
      },
      {
        id: "friend", earned: true, when: upbeat,
        label: (s) => (ord(s) ? "Go and sit up with Walt in the chapel" : "Go and sing the tune for Ms. Loretta"),
        fx: { spirits: 15, family: 5 },
        out: (s) => ord(s)
          ? "Eleven people, one radiator, soup in paper cups. A pilot is asleep on a kneeler. Nobody preaches. Walt turns the heat up."
          : "You aren't good. It doesn't matter. “I only know the part underneath,” she says, and it holds you up. By the second verse there are forty of you. Somebody brings soup.",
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
        ? "You can't sleep, so you go down to the bar for a glass of water. Jordan from your team is there, stranded too. You run Jordan's reviews. It's late, Jordan is being polite, and you've had a drink you didn't need.\n\n"
        : inHotel(s) ? "You lie there in the quiet you paid for, wide awake.\n\n" : "Everyone near you is asleep, or pretending to be, as a courtesy.\n\n") +
      "Chip writes: “I have been thinking about the hug.” Three dots come up, and go away again.\n\nThen the phone lights up. It's Sam. She's on the edge of June's bed. The fever's coming down. “I can't sleep either,” she says. “You don't have to say anything good. Just stay on.”",
    choices: [
      {
        id: "listen", label: "Just listen",
        fx: { family: 15, spirits: 5 }, apply: morning,
        out: withNews("The furnace. The fever. Twelve days of being the only one who hears it. You fix nothing. After a while the words get further apart, and then it's only breathing, with the line open."),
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
        label: "Tell Sam you're about to turn in, and move your stool closer to Jordan's",
        out: "Jordan stops smiling, and looks at the door.", to: "warn_bar",
      },
    ],
  },
  {
    id: "warn_bar",
    art: "bar", night: true,
    time: "Thu, Dec 24 · 1:15 am",
    title: "You do my review",
    text: "Jordan has gone very still. “You do my review,” Jordan says. It isn't an invitation. It's a person working out what it will cost to say no.\n\nOn the bar, your phone lights up. It's the picture you have for Sam, the one from the lake.",
    choices: [
      {
        id: "leave", label: "Apologize, leave, and call Sam back from the hallway",
        fx: { spirits: -15, family: 5 }, apply: morning,
        out: withNews("Jordan nods, and doesn't make it easier for you, and shouldn't. Sam picks up on the first ring. You listen."),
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
