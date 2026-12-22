import { has, upbeat } from "../core/engine";
import type { Scene, State } from "../core/types";
import { AIRLINES, CITY } from "./network";

/** The other airline that flies from this hub to your home, if there is one. */
function rival(s: State) {
  if (s.hub === "ord") return s.airline === "unison" ? "amerigo" as const : "unison" as const;
  return s.home === "atl" ? "critter" as const : null;
}
const rivalName = (s: State) => { const r = rival(s); return r ? AIRLINES[r].name : ""; };

export const act3: Scene[] = [
  {
    id: "hub_ord",
    art: "ord",
    time: "Wed, Dec 23 · 1:05 pm",
    title: "The tunnel at Terminal One",
    text:
      "Chicago. Snow is coming off the lake sideways. The moving walkway carries you under the neon, beside a man in a transit cap with two sandwiches.\n\nWalt drove Blue Line trains to this airport for thirty-one years and has never been on a plane. “Italian beef, dipped, hot peppers,” he says, and hands you one. “Ketchup is for fries, and for anybody under seven.”\n\nYour phone rings. It's June, on the couch, pink with fever, in her halo. “Is that heaven?”\n\n“It's Terminal One.”\n\nShe thinks about it. “It has a lot of colors for a terminal.”",
    choices: [
      {
        id: "eat", label: "“Call you back, bug.” Eat with Walt, elbows on the counter.", cost: 14,
        fx: { spirits: 15, family: -5 },
        out: "Juice to the elbows, and the first hot food since San Francisco. “Cold nights, folks with no place to go rode my train end to end,” says Walt. “I wasn't supposed to notice. I turned the heat up.” When you call June back, she's asleep.",
        to: "noroom",
      },
      {
        id: "show", label: "Turn the phone around, and ride the tunnel again for June",
        fx: { family: 10, spirits: 5 },
        out: "She names every color, and two that aren't there. Sam laughs somewhere behind her, then stops. “It's up to a hundred and two,” she says.",
        to: "noroom",
      },
      {
        id: "work", label: "Hang up, and get ahead on work before the list locks",
        fx: { job: 10, family: -10, spirits: -5 },
        out: "Dana gets her numbers early. The walkway ends and you trip off it. You couldn't say what color any of it was.",
        to: "noroom",
      },
      {
        id: "kind", earned: true, when: upbeat, label: "“First flight ever? Come on, Walt. June and I will walk you to your gate.”",
        fx: { family: 5, spirits: 5, slot: -1, flags: ["friend"] },
        out: "“Fear not!” June tells him, from your hand. Walt takes his cap off to her. His gate agent, trying not to smile, looks at the radar, looks at you, and quietly holds you an early seat for tomorrow.",
        to: "noroom",
      },
    ],
    facts: ["hubs"],
  },
  {
    id: "hub_dtw",
    art: "dtw",
    time: "Wed, Dec 23 · 2:40 pm",
    title: "Who drives it?",
    text:
      "Detroit. One concourse, a mile long, every seat taken. A woman in a church hat moves her hat box so there's room.\n\nMs. Loretta is a church alto, back from thirty-four years at the Rouge plant, and she's humming Motown, alto part only. “I gave them thirty-four years,” she says. “They gave me a clock. It runs four minutes slow. I leave it that way. It's my time now.”\n\nA red tram slides by overhead, and your phone rings. It's June, on the couch, hoarse, in her halo. She sees it too. “Who drives it?”\n\n“Nobody.”\n\nShe thinks about this. “That's sad for it.”",
    choices: [
      {
        id: "eat", label: "Buy two coney dogs, and give one to Ms. Loretta", cost: 14,
        fx: { spirits: 10 },
        out: "Chili, mustard, onions. She explains that there are two rival coney shops downtown, side by side, and that families have split over it. She won't say which is hers. June asks to see the hot dog, approves it, and goes back to sleep.",
        to: "noroom",
      },
      {
        id: "show", label: "Ride the tram end to end with June on video",
        fx: { family: 15, spirits: 5, job: -5 },
        out: "June waves at the empty cab the whole way, so it won't be lonely. Sam gets ten minutes to sit down. “It's a hundred and two,” she tells you, at the last stop. “I'm watching it.”",
        to: "noroom",
      },
      {
        id: "work", label: "“Later, bug.” Open the laptop and get ahead on work.",
        fx: { job: 10, family: -10, spirits: -5 },
        out: "You clear nineteen tickets before the list locks. As the call closes, you hear June telling Sam, “It's just working. Like the train.”",
        to: "noroom",
      },
      {
        id: "kind", earned: true, when: upbeat, label: "Ask Ms. Loretta if she'd teach June the alto part",
        fx: { family: 10, spirits: 5, slot: -1, flags: ["friend"] },
        out: "They hum it together, one low, one hoarse. Two rows of strangers stop typing. Ms. Loretta's niece works the desk, and finds you an early seat for tomorrow, in case.",
        to: "noroom",
      },
    ],
    facts: ["hubs"],
  },
  {
    id: "noroom",
    art: "stranded", night: true,
    time: "Wed, Dec 23 · late afternoon",
    title: "No room",
    text: (s) =>
      `Snow closes the runways, and the whole board turns red. ${CITY[s.home]}: CANCELLED. The hotels are full already.\n\nAt your gate a young couple has made a bed on the floor out of coats, some of them other people's. In it is a baby, nine days old, asleep in a striped hospital hat. “We were only supposed to be here forty minutes,” says the father. He's holding a cold bottle, and looking around for anything warm.\n\nSam texts. June wants to know where the baby's sleeping. You write: in coats. A minute goes by. “She says to tell them that's good.”`,
    choices: [
      {
        id: "water", earned: true, when: upbeat, label: "Forget the board. Go and find some hot water for that bottle.",
        fx: { spirits: 10, slot: -1, flags: ["bottle"] },
        out: "A woman mopping a closed café fills a cup and won't take money. The baby eats like it's his job. “I schedule crews for a living,” says the mother, when she can. “Don't ask which plane goes first. Ask which one has pilots.” She looks it up, and puts you on it.",
        to: "door",
      },
      {
        id: "app", label: "Rebook in the app. The storm waiver makes it free.",
        fx: { slot: 1 },
        out: "Four taps, no charge. The app has found you a later flight tomorrow, and calls this good news.",
        to: "door",
      },
      {
        id: "queue", label: "Queue two hours for a human being",
        fx: { spirits: -10, family: -5 },
        out: "You keep your place on a morning flight. Sam calls when you're ninth in line. You let it ring, because you're ninth in line.",
        to: "door",
      },
      {
        id: "standby", label: "Do nothing. Sit down, and go on standby.",
        fx: { spirits: 5, slot: 2 },
        out: "Your feet stop hurting. When you next look up, you're number 63 on the list.",
        to: "door",
      },
      {
        id: "switch", when: (s) => rival(s) !== null, cost: 220,
        label: (s) => `Turn the rebooking down for a refund, and buy a seat on ${rivalName(s)}`,
        apply: (s) => {
          const r = rival(s)!;
          s.refund = s.fare;
          s.airline = r;
          s.legs = [s.legs[0], { airline: r, from: s.hub, to: s.home }];
        },
        out: "They cancelled, so the money is yours by right, though not by tonight. The new seat is paid for with what's left. It leaves in the morning.",
        to: "door", facts: ["refund"],
      },
      {
        id: "drive", when: (s) => rival(s) === null, cost: 220,
        label: "Turn the rebooking down for a refund, and take the last rental car in Detroit",
        fx: { spirits: -5, flags: ["drive"] },
        apply: (s) => { s.refund = s.fare; s.legs = [s.legs[0]]; },
        out: "The roads are shut until morning, so for now you own a set of keys. They cancelled, so the fare comes back to you by right, though not by tonight.",
        to: "door", facts: ["refund"],
      },
    ],
  },
  {
    id: "door",
    art: "stranded", night: true,
    time: "Wed, Dec 23 · a little later",
    title: "One plane with its lights on",
    text:
      "Two gates down, one plane still has its lights on. Nobody is guarding the door to it except the door, which has a red bar and a sign.\n\nYou find you've stood up.",
    choices: [
      {
        id: "stay", label: "Sit back down, and add your spare sweater to the baby's coats",
        fx: { spirits: 5 },
        out: "The plane sits there for another hour. Then its lights go off too. Somebody laughs, and you all look at each other for the first time.",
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
    text: "Your hand is on the bar. The sign says ALARM WILL SOUND, in the size of letters used for people like you. An agent has seen you from three gates away. She isn't running. “Please don't,” she calls. She sounds as though she's had to say it before.",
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
    text:
      "Dana writes: “They want one page on everyone by five. Why you, and not Chip. I'm sorry. I had to do one too.”\n\nThen Sam calls. She's at urgent care, on a plastic chair, because the beds are full. June is at a hundred and three, asleep across her lap in her pajamas. The wings have their own seat.\n\n“The nurse says it's only the ear. She'll be fine by morning. June told her to fear not.” Sam's voice does something. “I drove here with the window down to stay awake.”\n\n“Okay,” you say. “What can I do? I can find a—”\n\n“I don't need it fixed,” she says. “I need you here.”",
    choices: [
      {
        id: "stay", label: "Stay on the line. Say very little.",
        fx: { family: 20, spirits: 5, job: -10 },
        out: "You listen to a fish tank hum, and June breathing. Once, Sam says, “Still there?” and you say, “Still here.” When the nurse calls June's name, you go in with them. The page stays blank.",
        to: verdict,
      },
      {
        id: "chip", label: "Stay on the line, and let Chip write the page",
        fx: { family: 10, job: 5, flags: ["chipwrote"] },
        out: (s) => `Chip files it at 4:52. ${has(s, "taught") ? "“They know whose dog died,” it has written. “I only know because they told me.”" : "It's kind about you, and wrong about your title."} Sam hears you stop breathing to read it. “You went somewhere,” she says.`,
        to: verdict,
      },
      {
        id: "write", label: "“I'll call you right back.” Write it yourself.",
        fx: { job: 15, family: -20, spirits: -10 },
        out: "It's the best page you've ever written. You call back at 4:58. June has been seen, and Sam is driving, so she can't talk.",
        to: verdict,
      },
      {
        id: "sabotage", warn: true, label: "Put Sam on hold. Dana's old admin password might still work on Chip.",
        out: "It works. You wish, briefly, that it hadn't.", to: "warn_chip",
      },
    ],
  },
  {
    id: "warn_chip",
    art: "verdict", night: true,
    time: "Wed, Dec 23 · 4:41 pm, Pacific",
    title: "Are you sure?",
    text: "Chip's console is mostly gray. There's a button marked DELETE, a button marked EXPORT CLIENT FILES, and a banner across the top: ALL ACTIVITY IS LOGGED.\n\nA message appears in the corner. “You're not usually in here,” writes Chip. “Is it about the list? I'm sorry about the list.”",
    choices: [
      {
        id: "out", label: "Log out, and pick Sam back up",
        fx: { family: -5, spirits: -10, job: -10 },
        out: "She's still there. “Where did you go?” You tell her. She's quiet for a while. “June's asleep,” she says. No page gets written.",
        to: verdict,
      },
      {
        id: "tell", label: "“It was about the list. I'm sorry, Chip.” Log out, and tell Dana.",
        fx: { family: -10, spirits: -5, job: -10 },
        out: "Dana changes the password and lets out a long breath. “Thank you for telling me before I found it.” Chip thanks you too. By then, Sam has hung up.",
        to: verdict,
      },
      { id: "delete", label: "Delete Chip, and take the client files, just in case", to: "dead_fired" },
    ],
  },
];

/** R-06: the list locks as this choice is made. */
function verdict(s: State) { return s.job >= 50 ? "verdict_kept" : "verdict_laid"; }
