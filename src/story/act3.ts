import { has, upbeat } from "../core/engine";
import { variant } from "../core/random";
import type { Scene, State } from "../core/types";
import { AIRLINES, CITY } from "./network";

/** The other airline that flies from this hub to your home, if there is one. */
function rival(s: State) {
  if (s.hub === "ord") return s.airline === "unison" ? "amerigo" as const : "unison" as const;
  return s.home === "atl" ? "critter" as const : null;
}
const rivalName = (s: State) => { const r = rival(s); return r ? AIRLINES[r].name : ""; };

const bumped = (s: State) => has(s, "bumped");
const WALT = [
  "“Thirty-one years I drove the Blue Line out here,” he says. “Never flown.” His name is Walt, and he has printed his boarding pass twice.",
  "“I brought people to this airport for thirty-one years,” he says. “Blue Line. Never once got off.” His name is Walt, and he's wearing a tie, to fly.",
  "“Is it always this loud?” he says. He drove the Blue Line for thirty-one years. His name is Walt, he has never flown, and he got here at four in the morning to be safe.",
];
const LORETTA = [
  "“Thirty-four years at the Rouge plant,” she says, when you ask. “They gave me a clock. It runs four minutes slow.”",
  "“Thirty-four years at the Rouge plant,” she says, when you ask. “I did door handles. If you've ever got out of a truck, you're welcome.”",
  "She's flying to her sister's for the first Christmas since they stopped speaking. “Over a casserole dish,” she says, when you ask. “It's in the hat box.”",
];
const COUPLE = [
  "At your gate a young couple has made a bed on the floor out of coats, some of them other people's. In it is a baby, nine days old, asleep in a striped hospital hat. “We were only supposed to be here forty minutes,” says the father.",
  "By the window a young couple is laying coats on the floor, and people keep handing them more. When it's deep enough, they put a baby in it, nine days old, in a striped hospital hat. “He likes it,” says the father, surprised.",
  "Under the departures board a young couple has made a bed out of coats. The baby in it is nine days old, and is wearing a striped hospital hat and somebody's scarf. “We thought we'd surprise my mother,” says the father.",
];
const LIT = [
  "Down the hall, one plane still has its lights on. The screen over its door says @, and hasn't been changed. You could be home before June wakes up. Nobody is at the door, which has a red bar and a sign.",
  "A crew goes by, wheeling their bags, laughing about something. Behind them is a gate with no one at the desk, a plane with every window lit, and a screen that says @. There's a red bar across the door. June is on the couch with her ear.",
  "Out in the snow, two men are spraying one last plane with something orange. The screen by the door says @, BOARDING. The door has a red bar on it, and nobody near it.",
];
const SAT = [
  "The plane sits there for another hour. Then its lights go off too. The baby sleeps through it.",
  "Somebody comes back, turns the screen off, and leaves again. The baby sleeps through it.",
  "They finish spraying the plane, and then they tow it away. The baby sleeps through it.",
];
const DESK = [
  "June told her all about the sheep.",
  "June asked if the nurse had wings too.",
  "June wouldn't let them weigh her without the halo.",
];
const HALL = [
  "",
  " A youth hockey team sits down on its bags, all at once.",
  " Somebody's dog, in a red sweater, starts to howl, and two or three people look as if they might join in.",
];

export const act3: Scene[] = [
  {
    id: "hub_ord",
    art: "ord",
    time: (s) => `Wed, Dec 23 · ${bumped(s) ? "3:15" : "1:05"} pm`,
    title: "Chicago",
    text: (s) =>
      `Snow is coming off the lake sideways. ${s.airline === "amerigo" ? "You've walked over from Terminal Three to see the neon tunnel. The" : "The"} moving walkway carries you under the lights, beside a man in a transit cap.\n\n${variant(WALT, s.seed)} “Is there anywhere in here to get a beef?” he says.\n\nYour phone rings. It's June, on the couch, holding a warm washcloth to her ear, in her halo. “Is that heaven?”\n\n“It's Terminal One.”\n\n“I want to go on it.”`,
    choices: [
      {
        id: "eat", label: "Take Walt to find his beef", cost: 14,
        fx: { spirits: 15, family: -5 },
        out: "Dipped, hot peppers, juice to the elbows. “Cold nights, folks with no place to go rode my train end to end,” says Walt. “I wasn't supposed to notice. I turned the heat up.” When you call June back, she's asleep.",
        to: "noroom",
      },
      {
        id: "show", label: "Turn the phone around, and ride the tunnel again",
        fx: { family: 10, spirits: 5 },
        out: "She names every color, and two that aren't there. Sam laughs somewhere behind her, then stops. “It's worse than this morning,” she says. “I might take her in.”",
        to: "noroom",
      },
      {
        id: "work", label: "Get ahead on work before the list locks",
        fx: { job: 10, family: -10, spirits: -5, flags: ["w_hub"] },
        out: "Dana gets her numbers early. The walkway ends and you trip off it.",
        to: "noroom",
      },
      {
        id: "kind", earned: true, when: upbeat, label: "“First flight ever? Come on, Walt. June and I will walk you to your gate.”",
        fx: { family: 5, spirits: 5, slot: -1, flags: ["friend"] },
        out: "“Do you have a snack?” June asks him, from your hand. He does. He shows her. His gate agent looks at the radar, looks at you, and holds you an early seat for tomorrow.",
        to: "noroom",
      },
    ],
    facts: ["hubs"],
  },
  {
    id: "hub_dtw",
    art: "dtw",
    time: (s) => `Wed, Dec 23 · ${bumped(s) ? "4:50" : "2:40"} pm`,
    title: "Detroit",
    text: (s) =>
      `One concourse, a mile long, every seat taken. A woman in a good hat moves her hat box so you can sit.\n\nMs. Loretta is penciling corrections into her choir's music, and humming Motown, alto part only. ${variant(LORETTA, s.seed)}\n\nA red tram slides by overhead, and your phone rings. It's June, on the couch, a warm washcloth on her ear, in her halo. She sees it too. “Who drives it?”\n\n“Nobody.”\n\n“Can I?”`,
    choices: [
      {
        id: "eat", label: "Buy two coney dogs, and give one to Ms. Loretta", cost: 14,
        fx: { spirits: 10 },
        out: "Chili, mustard, onions. There are two rival coney shops downtown, side by side, and she won't say which is hers. “This is an airport coney,” she says, and finishes it. June asks to see the hot dog, and goes back to sleep.",
        to: "noroom",
      },
      {
        id: "show", label: "Ride the tram end to end with June on video",
        fx: { family: 15, spirits: 5, job: -5 },
        out: "June drives it from the couch, with noises. Sam gets ten minutes to sit down. “It's worse than this morning,” she tells you, at the last stop. “I might take her in.”",
        to: "noroom",
      },
      {
        id: "work", label: "Get ahead on work before the list locks",
        fx: { job: 10, family: -10, spirits: -5, flags: ["w_hub"] },
        out: "You clear nineteen tickets before the list locks. As the call closes, you hear June telling Sam, “It hung up. Can I have a popsicle?”",
        to: "noroom",
      },
      {
        id: "kind", earned: true, when: upbeat, label: "Ask Ms. Loretta if she'd teach June the alto part",
        fx: { family: 10, spirits: 5, slot: -1, flags: ["friend"] },
        out: "They hum it together, one low, one hoarse. “Again,” says Ms. Loretta. “You're rushing.” Her niece works the desk, and finds you an early seat for tomorrow, in case.",
        to: "noroom",
      },
    ],
    facts: ["hubs"],
  },
  {
    id: "noroom",
    art: "stranded", night: true,
    time: (s) => `Wed, Dec 23 · ${bumped(s) ? "early evening" : "late afternoon"}`,
    title: "Cancelled",
    text: (s) =>
      `Snow closes the runways, and the whole board turns red. ${CITY[s.home]}: CANCELLED.${variant(HALL, s.seed)} The hotels are full already.\n\n${variant(COUPLE, s.seed)} He's holding a cold bottle, and looking around for anything warm.\n\nSam texts. You tell her about the baby. A minute goes by. “June wants to know if he has a blanket.”`,
    choices: [
      {
        id: "water", earned: true, when: upbeat, label: "Find hot water for the bottle",
        fx: { spirits: 10, slot: -1, flags: ["bottle", "crew"] },
        out: "A woman mopping a closed café fills a cup and won't take money. The baby eats like it's his job. “I schedule crews for a living,” says the mother, when she can. She looks something up. “Get on the early one tomorrow. It has pilots.” You book it.",
        to: "door",
      },
      {
        id: "warm", when: (s) => !upbeat(s), label: "Find hot water for the bottle",
        fx: { spirits: 5, flags: ["bottle", "app"] },
        out: "A woman mopping a closed café fills a cup and won't take money. The baby eats like it's his job. When you look at your phone, the app has already put you on a morning flight.",
        to: "door",
      },
      {
        id: "app", label: "Rebook in the app",
        fx: { slot: 1, family: -5, flags: ["app"] },
        out: "Four taps, no charge. You're on a later flight tomorrow. “Later than what?” writes Sam.",
        to: "door",
      },
      {
        id: "queue", label: "Queue two hours for the desk",
        fx: { spirits: -10, family: -5, flags: ["queued"] },
        out: "You keep your place on a morning flight. Sam calls when you're ninth in line. You let it ring, because you're ninth in line.",
        to: "door",
      },
      {
        id: "standby", label: "Give up your booking, and stand by for the first flight out",
        fx: { spirits: 5, family: -5, slot: 2, flags: ["standby"] },
        out: "“Standby?” writes Sam. When you next look, you're number 63 on the list.",
        to: "door",
      },
      {
        id: "switch", when: (s) => rival(s) !== null, cost: 220,
        label: (s) => `Take the refund, and buy a seat on ${rivalName(s)}`, fx: { flags: ["switched"] },
        apply: (s) => {
          const r = rival(s)!;
          s.refund = s.fare;
          s.airline = r;
          s.legs = [s.legs[0], { airline: r, from: s.hub, to: s.home }];
        },
        out: "The refund won't come tonight. The new seat leaves in the morning.",
        to: "door", facts: ["refund"],
      },
      {
        id: "drive", when: (s) => rival(s) === null, cost: 220,
        label: "Take the refund, and the last rental car in Detroit",
        fx: { spirits: -5, flags: ["drive"] },
        apply: (s) => { s.refund = s.fare; s.legs = [s.legs[0]]; },
        out: "The roads are shut until morning, so for now you just have the keys. The refund won't come tonight.",
        to: "door", facts: ["refund"],
      },
    ],
  },
  {
    id: "door",
    art: "stranded", night: true,
    time: "Wed, Dec 23 · a little later",
    title: "Two gates down",
    text: (s) =>
      `${variant(LIT, s.seed).replace("@", CITY[s.home].toUpperCase())}\n\nYou've stood up.`,
    choices: [
      {
        id: "stay", label: "Sit back down, and add your spare sweater to the baby's coats",
        fx: { spirits: 5 },
        out: (s) => variant(SAT, s.seed),
        to: "deadline",
      },
      { id: "run", warn: true, label: "Run for it", out: "You're quicker than you've been in years.", to: "warn_door" },
    ],
  },
  {
    id: "warn_door",
    art: "stranded", night: true,
    time: "Wed, Dec 23 · right now",
    title: "Alarm will sound",
    text: "Your hand is on the bar. The sign says ALARM WILL SOUND. An agent has seen you from three gates away. She isn't running. “Please don't,” she calls.",
    choices: [
      {
        id: "back", label: "Take your hand off the bar and step back", fx: { spirits: -10 },
        out: "She breathes out. You walk back past everyone who watched you run. The father moves his bag to make room for you, and doesn't mention it.",
        to: "deadline",
      },
      { id: "push", label: "Push", to: "dead_gate" },
    ],
  },
  {
    id: "deadline",
    art: "waiting-room", night: true,
    time: "Wed, Dec 23 · one hour until the list locks",
    title: "One page",
    text: (s) =>
      `Dana writes: “They want one page on everyone by five. Why you, and not Chip. I'm sorry. I had to do one too.”\n\nThen Sam calls. She's at urgent care, on a plastic chair. June cried through supper and most of the drive, and is asleep across her lap in her pajamas. The wings have their own seat.\n\n“The nurse thinks it's only the ear. Nothing catching. She said if it's better by lunch tomorrow, June can be an angel. ${variant(DESK, s.seed)}” She stops for a second. “I drove here with the window down to stay awake.”\n\n“Okay,” you say. “What can I do? I can find a—”\n\n“Don't find anything,” she says. “Just stay on.”`,
    choices: [
      {
        id: "stay", label: "Stay on the line. Say very little.",
        fx: { family: 20, spirits: 5, job: -10, flags: ["blank"] },
        out: "You listen to a fish tank hum, and June breathing. Once, Sam says, “Still there?” and you say, “Still here.” When the nurse calls June's name, you go in with them. The page stays blank.",
        to: verdict,
      },
      {
        id: "chip", label: "Stay on the line, and let Chip write the page",
        fx: { family: 10, job: 5, flags: ["chipwrote"] },
        out: (s) => `Chip files it at 4:52. ${has(s, "taught") ? "“Keeps track of whose dog died,” it has written, under Key Strengths." : "It's kind about you, and wrong about your title."} “Are you reading something?” says Sam.`,
        to: verdict,
      },
      {
        id: "write", label: "“I'll call you right back.” Write it yourself.",
        fx: { job: 15, family: -20, spirits: -10, flags: ["wrote"] },
        out: "It's the best page you've ever written. You call back at 4:58. June has been seen, and Sam is driving, so she can't talk.",
        to: verdict,
      },
      {
        id: "sabotage", warn: true, label: "Put Sam on hold. Dana's old admin password might still work on Chip.",
        out: "It works.", to: "warn_chip",
      },
    ],
  },
  {
    id: "warn_chip",
    art: "verdict", night: true,
    time: "Wed, Dec 23 · 4:41 pm, Pacific",
    title: "Console",
    text: "Chip's console is mostly gray. There's a button marked DELETE, a button marked EXPORT CLIENT FILES, and a banner across the top: ALL ACTIVITY IS LOGGED.\n\nA message appears in the corner. “Hi! You're in admin settings,” writes Chip. “What are we working on today?”",
    choices: [
      {
        id: "out", label: "Log out, and pick Sam back up",
        fx: { family: -5, spirits: -10, job: -10, flags: ["console"] },
        out: "She's still there. “Where did you go?” You tell her. “I can't do this right now,” she says. No page gets written.",
        to: verdict,
      },
      {
        id: "tell", label: "Log out, and tell Dana what you nearly did",
        fx: { family: -10, spirits: -5, job: -10, flags: ["owned_up"] },
        out: "Dana changes the password. “Thank you for telling me before I found it.” By then, Sam has hung up.",
        to: verdict,
      },
      { id: "delete", label: "Delete Chip, and take the client files, just in case", to: "dead_fired" },
    ],
  },
];

/** R-06: the list locks as this choice is made. */
function verdict(s: State) { return s.job >= 50 ? "verdict_kept" : "verdict_laid"; }
