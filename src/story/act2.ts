import { has, upbeat } from "../core/engine";
import { variant } from "../core/random";
import type { Scene, State } from "../core/types";
import { airline } from "./act1";

const rerouted = (s: State) => has(s, "nonstop") || has(s, "hidden");
const CHATS = [
  {
    fact: "mergers",
    text: "Your seatmate, a retired mechanic, has the year's gossip: one small airline bought another in May, a blue one keeps failing to sell itself, and two giants supposedly talked about merging. He tells you all this with his eyes shut.",
  },
  {
    fact: "shutdown",
    text: "Your seatmate screens bags for a living. She worked for weeks without pay this spring, while the lines ran for hours. “People brought us groceries,” she says. “One man yelled at me about yogurt.” This month's shutdown was called off with hours to spare.",
  },
  {
    fact: "southwest",
    text: "Your seatmate misses the old days, when one airline let you sit anywhere and check two bags free. It ended both. “I used to have a system,” he says, with his bag on his lap.",
  },
];
const COFFEE = [
  "Teo, at the coffee cart, hands you yesterday's sourdough with your coffee. “It's free. Don't check it,” he says, already on the next person.",
  "The fog is so low that the planes have no tails. Teo, at the coffee cart, is telling a man in ski boots that sourdough counts as a personal item.",
  "Teo, at the coffee cart, has drawn a snowman in your foam. He looks at it, and at you, and gives you some sourdough as well.",
];
const POCKETS = [
  "Your phone is on nine percent. In your jacket is a vape you quit using in October. Mostly.",
  "Your phone is on eleven percent. Looking for the cable, you find the vape you gave up in October, and it's charged.",
  "Your phone is on six percent. There's a vape in the pocket where the charger should be. You told Sam you'd thrown it out.",
];
const chat = (s: State) => variant(CHATS, s.seed);

export const act2: Scene[] = [
  {
    id: "sync",
    art: "sfo-calls",
    time: "Wed, Dec 23 · 6:30 am",
    title: "Two calls at once",
    text: (s) =>
      `San Francisco airport, before sunrise. ${variant(COFFEE, s.seed)}\n\nYour manager, Dana, writes: “quick sync? ohio reminders are broken”\n\nThen the phone lights up with June's face, much too close. ${has(s, "promised") ? "“Mama said there's one link after today,” she says." : "“Are you on the plane yet?” she says."} She's wearing the wings and a tinsel halo. Behind her, Sam is squinting at a thermometer. “Ninety-nine nine,” says Sam. “Or this is the bad one. It's mostly her ear.”\n\nChip pops up. “I can join as you! I can be in any number of meetings at once.”\n\n“Is that a robot?” says June. “How does it hug people?”\n\n“Great question!” writes Chip.`,
    choices: [
      {
        id: "take", label: "Take Dana's call",
        fx: { job: 10, spirits: -10, family: -15, flags: ["w_sync"] },
        out: "Nine thousand people in Ohio have been reminded of the same dentist appointment. You fix it standing up, next to a trash can. Dana says, “That was actually useful.” Your screen still shows a missed call and one blurry photo of a wing.", to: gateScene,
      },
      {
        id: "june", label: "Decline the sync",
        fx: { job: -10, spirits: 5, family: 15 },
        out: "“DO NOT BE AFRAID!” June yells, and a man at the next gate drops his bagel. Sam laughs. Dana sends a thumbs-up, which you study for some time.", to: gateScene,
      },
      {
        id: "chip", label: "Send Chip to the sync, and stay with June",
        fx: { job: 5, family: 10, flags: ["standin"] },
        out: "June does her line four times. In the meeting, Chip says “great question” nine times, and nobody notices it isn't you.", to: gateScene,
      },
    ],
  },
  {
    id: "oversold",
    art: "sfo",
    time: "Wed, Dec 23 · 6:55 am",
    title: "Six seats short",
    text: (s) =>
      `“Good morning, ${airline(s)} is looking for volunteers.” The first offer is a $300 travel voucher and a later flight. Nobody moves.`,
    choices: [
      {
        id: "first", label: "Take the $300 voucher",
        fx: { spirits: 5, family: -5, slot: 1, flags: ["voucher", "bumped"] },
        out: "It's good for a year, on dates nobody wants. You're on the next flight. “A later one?” writes Sam.", to: "cabin",
      },
      {
        id: "hold", label: "Hold out for more",
        fx: { money: 400, slot: 1, spirits: -5, family: -5, flags: ["bumped"] },
        out: "At $400, on a cash card, you raise your hand. You're on the next flight. “How much later?” writes Sam.", to: "cabin",
      },
      {
        id: "kind", earned: true, when: upbeat, label: "Help the agent find volunteers",
        fx: { spirits: 5, money: 100 },
        out: "You tell the gate about June. It takes twenty minutes to get six hands. The agent slips you a $100 card, and you keep your seat.", to: "cabin",
      },
      {
        id: "stay", label: "Keep your seat",
        out: "You keep 31E.", to: "cabin",
      },
    ],
    facts: ["bump"],
  },
  {
    id: "reroute",
    art: "sfo",
    time: "Wed, Dec 23 · 6:55 am",
    title: "A change of plans",
    text: (s) => has(s, "hidden")
      ? "The board flips to CANCELLED. Peachline has rebooked you to Orlando by way of Detroit.\n\nThe gate agent, Marguerite, has thirty years in and reading glasses on a chain. “So you're going to Orlando,” she says. She knows."
      : "The board flips to CANCELLED: no crew. Peachline's app has already moved you to Detroit, with a connection to Atlanta.\n\nThe gate agent, Marguerite, has thirty years in and reading glasses on a chain. “I can leave it, or I can try something, hon. But the next nonstop is full, and so is the one after that.”",
    choices: [
      {
        id: "accept", when: (s) => !has(s, "hidden"), label: "Take Detroit",
        out: "You're on the plane before the line at the desk has moved at all.", to: "cabin", apply: viaDetroit,
      },
      {
        id: "kind", earned: true, when: (s) => !has(s, "hidden") && upbeat(s), label: "“Detroit's fine. How's your morning going?”",
        fx: { spirits: 5, money: 100 }, apply: viaDetroit,
        out: "“Long,” says Marguerite. She finds you a window seat, and a $100 card for the trouble.", to: "cabin",
      },
      {
        id: "wait", when: (s) => !has(s, "hidden"), label: "Stand by for the nonstop anyway",
        fx: { slot: 1, spirits: -10, family: -5, flags: ["bumped"] }, apply: viaDetroit,
        out: "You are number 41 on the list. By nine you give up and take Detroit, one flight behind yourself.", to: "cabin",
      },
      {
        id: "confess", when: (s) => has(s, "hidden"), cost: 150, label: "Confess, and pay the difference for Atlanta",
        out: "“Thank you for not telling me about a sick aunt,” says Marguerite. She rebooks you to Atlanta through Detroit.", to: "cabin", apply: viaDetroit,
      },
      {
        id: "kind", earned: true, when: (s) => has(s, "hidden") && upbeat(s), label: "Laugh. “You got me. How's your morning going?”",
        fx: { spirits: 5 }, apply: viaDetroit,
        out: "“Long,” says Marguerite, over her glasses. She types for a while. “There's weather coming into the lakes, so the waiver covers a change of city. Atlanta, through Detroit, no charge. Don't do it again.”", to: "cabin",
      },
      {
        id: "improvise", when: (s) => has(s, "hidden"), label: "Say nothing. Fly to Detroit and improvise.",
        fx: { slot: 1, spirits: -10 }, apply: viaDetroit,
        out: "In the air you message the airline. There's a storm coming into the lakes, and the waiver lets them switch you to Atlanta for free, on a later flight.", to: "cabin",
      },
    ],
    facts: (s) => (has(s, "hidden") ? ["hiddencity", "hubs"] : ["hubs"]),
  },
  {
    id: "cabin",
    art: "cabin",
    time: "Wed, Dec 23 · in the air",
    title: "Row 31",
    text: (s) => `${chat(s).text}\n\nThe crew asks everyone to keep power banks out of the overhead bins and in sight. ${variant(POCKETS, s.seed)}`,
    choices: [
      {
        id: "charge", label: "Charge the phone, and answer email",
        fx: { job: 5, spirits: -5, family: -5, flags: ["w_mail"] }, out: "You reach inbox twelve, a personal best at 35,000 feet. A message from Sam sits at number three: “Never mind, handled it.”", to: hubScene, facts: ["powerbank"],
      },
      {
        id: "nap", label: "Close your eyes",
        fx: { spirits: 10 }, out: "You wake up with a bag of pretzels on your chest.", to: hubScene, facts: ["powerbank"],
      },
      {
        id: "swap", when: (s) => s.seed % 3 === 1, label: "Swap seats so that a couple can sit together",
        fx: { spirits: 5 }, out: "You get 34B, by the lavatory. They hold hands across the armrest all the way to Nebraska.", to: hubScene, facts: ["powerbank"],
      },
      {
        id: "draw", when: (s) => s.seed % 3 === 2, label: "Draw June something on the airsick bag",
        fx: { family: 5, spirits: 5 }, out: "It's a donkey. You send her a picture of it. “She says it's a good dog,” Sam writes back.", to: hubScene, facts: ["powerbank"],
      },
      {
        id: "vape", warn: true, label: "Slip into the lavatory with the vape",
        out: "One puff. Above you, a small light turns red.", to: "warn_vape",
      },
    ],
    facts: (s) => [chat(s).fact],
  },
  {
    id: "warn_vape",
    art: "cabin",
    time: "Wed, Dec 23 · in the air",
    title: "Occupied",
    text:
      "Knock, knock. “This is the flight attendant. I need you to open the door and hand me whatever that is.” She sounds as if she's done this before.\n\nThe sign by the mirror cites federal law on smoke detectors. Next to it is a roll of paper towels.",
    choices: [
      {
        id: "open", label: "Open the door and hand it over",
        fx: { spirits: -15 }, out: "She drops it in a cup of water, writes down your name for the captain and says, “Don't make me come back.” After landing, a supervisor takes your name again, slowly, while row 31 files past.", to: hubScene,
      },
      {
        id: "cover", label: "Cover the detector with towels, and keep the door shut", to: "dead_plane",
      },
    ],
    facts: ["lavatory"],
  },
];

function viaDetroit(s: State) {
  s.legs = [{ airline: "peachline", from: "sfo", to: "dtw" }, { airline: "peachline", from: "dtw", to: "atl" }];
}
function gateScene(s: State) { return rerouted(s) ? "reroute" : "oversold"; }
function hubScene(s: State) { return `hub_${s.hub}`; }
