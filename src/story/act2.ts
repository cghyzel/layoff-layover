import { has, upbeat } from "../core/engine";
import { pick } from "../core/random";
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
const chat = (s: State) => pick(CHATS, s.seed, 1);

export const act2: Scene[] = [
  {
    id: "sync",
    art: "sfo-calls",
    time: "Wed, Dec 23 · 6:30 am",
    title: "Two calls at once",
    text: (s) =>
      `San Francisco airport, before sunrise. Teo, at the coffee cart, hands you yesterday's sourdough with your coffee. “It's free. Don't check it,” he says, already on the next person.\n\nYour manager, Dana, writes: “quick sync? ohio reminders are broken”\n\nThen the phone lights up with June's face, much too close. ${has(s, "promised") ? "“Mama said there's one link after today,” she says." : "“Are you on the plane yet?” she says."} She's wearing the wings and a tinsel halo. Behind her, Sam is squinting at a thermometer. “A hundred and one,” she says. “Or this is the bad one.”\n\nChip pops up. “I can join as you! I can be in any number of meetings at once.”\n\n“Is that a robot?” says June. “How does it hug people?”\n\n“Great question!” writes Chip.`,
    choices: [
      {
        id: "take", label: "“I have to work, bug.” Take Dana's call.",
        fx: { job: 10, spirits: -10, family: -15 },
        out: "Nine thousand people in Ohio have been reminded of the same dentist appointment. You fix it standing up, next to a trash can. Dana says, “That was actually useful.” Your screen still shows a missed call and one blurry photo of a wing.", to: gateScene,
      },
      {
        id: "june", label: "Decline the sync and watch the angel rehearse",
        fx: { job: -10, spirits: 5, family: 15 },
        out: "“FEAR NOT!” June yells, and a man at the next gate drops his bagel. Sam laughs. Dana sends a thumbs-up, which you study for some time.", to: gateScene,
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
      `“Good morning, ${airline(s)} is looking for volunteers.” They've sold more seats than the plane has. The first offer is a $300 travel voucher and a later flight.\n\nA woman in a pilot's jacket, off duty and unimpressed, leans over. “Never take the first one. And ask for a card, not a voucher. Vouchers expire.”`,
    choices: [
      {
        id: "first", label: "Take the $300 voucher",
        fx: { spirits: 5, slot: 1, flags: ["voucher"] },
        out: "It's good for a year, on dates nobody wants. You're on the next flight, and everything after it has slid back too.", to: "cabin",
      },
      {
        id: "hold", label: "Hold out, and ask for a cash card",
        fx: { money: 600, slot: 1, spirits: -5 },
        out: "At $600, on a real cash card, you raise your hand. The next flight is later, and so is the rest of your trip.", to: "cabin",
      },
      {
        id: "kind", earned: true, when: upbeat, label: "Help the agent find volunteers",
        fx: { spirits: 5, money: 100 },
        out: "You tell the whole gate about June and the angel wings. Six hands go up. The agent slips you a $100 card, and you keep your seat.", to: "cabin",
      },
      {
        id: "stay", label: "Keep your seat",
        out: "You keep 31E. It's a middle seat.", to: "cabin",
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
      ? "The board flips to CANCELLED. Peachline has rebooked you to Orlando by way of its other hub, Detroit. Your clever ticket no longer goes anywhere near Atlanta.\n\nThe gate agent, Marguerite, has thirty years in and reading glasses on a chain. “So you're going to Orlando,” she says. She knows."
      : "The board flips to CANCELLED: no crew. Peachline's app has already moved you to its other hub, Detroit, with a connection to Atlanta.\n\nThe gate agent, Marguerite, has thirty years in and reading glasses on a chain. “I can leave it, or I can try something, hon. But the next nonstop is full, and so is the one after that.”",
    choices: [
      {
        id: "accept", when: (s) => !has(s, "hidden"), label: "Take Detroit",
        out: "You're on the plane before the line at the desk has moved at all.", to: "cabin", apply: viaDetroit,
      },
      {
        id: "kind", earned: true, when: (s) => !has(s, "hidden") && upbeat(s), label: "Smile. “Detroit sounds great. How's your morning going?”",
        fx: { spirits: 5, money: 100 }, apply: viaDetroit,
        out: "“Long,” says Marguerite. She finds you a window seat, and a $100 card for the trouble.", to: "cabin",
      },
      {
        id: "wait", when: (s) => !has(s, "hidden"), label: "Stand by for the nonstop anyway",
        fx: { slot: 1, spirits: -10 }, apply: viaDetroit,
        out: "You are number 41 on the list. By half past seven you give up and take Detroit, one flight behind yourself.", to: "cabin",
      },
      {
        id: "confess", when: (s) => has(s, "hidden"), cost: 150, label: "Confess, and pay the difference for Atlanta",
        out: "“Thank you for not telling me about a sick aunt,” says Marguerite. She rebooks you to Atlanta through Detroit.", to: "cabin", apply: viaDetroit,
      },
      {
        id: "kind", earned: true, when: (s) => has(s, "hidden") && upbeat(s), label: "Laugh. “You got me. How's your morning going?”",
        fx: { spirits: 5 }, apply: viaDetroit,
        out: "“Long,” says Marguerite, over her glasses. She types for a while. “Storm waiver covers a change of city. Atlanta, through Detroit, no charge. Don't do it again.”", to: "cabin",
      },
      {
        id: "improvise", when: (s) => has(s, "hidden"), label: "Say nothing. Fly to Detroit and improvise.",
        fx: { slot: 1, spirits: -10 }, apply: viaDetroit,
        out: "In the air you message the airline. The storm waiver lets them switch you to Atlanta for free, on a later flight.", to: "cabin",
      },
    ],
    facts: (s) => (has(s, "hidden") ? ["hiddencity", "hubs"] : ["hubs"]),
  },
  {
    id: "cabin",
    art: "cabin",
    time: "Wed, Dec 23 · in the air",
    title: "Row 31",
    text: (s) => `${chat(s).text}\n\nThe crew asks everyone to keep power banks out of the overhead bins and in sight. Your phone is on nine percent. In your jacket is a vape you quit using in October. Mostly.`,
    choices: [
      {
        id: "charge", label: "Charge the phone in plain sight, and answer email",
        fx: { job: 5, spirits: -5, family: -5 }, out: "You reach inbox twelve, a personal best at 35,000 feet. A message from Sam sits at number three: “Never mind, handled it.”", to: hubScene, facts: ["powerbank"],
      },
      {
        id: "nap", label: "Close your eyes",
        fx: { spirits: 10 }, out: "You wake up with a bag of pretzels on your chest.", to: hubScene, facts: ["powerbank"],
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
    time: "Wed, Dec 23 · in the air, in trouble",
    title: "Occupied",
    text:
      "Knock, knock. “This is the flight attendant. I need you to open the door and hand me whatever that is.” She sounds as if she's done this before.\n\nThe sign by the mirror mentions federal law and the smoke detector. There's also a roll of paper towels, and you have a terrible idea.",
    choices: [
      {
        id: "open", label: "Open the door and hand it over",
        fx: { spirits: -15 }, out: "She drops it in a cup of water, writes down your name and says, “Don't make me come back.” You don't.", to: hubScene,
      },
      {
        id: "cover", label: "Stuff towels over the detector and shout that you know your rights", to: "dead_plane",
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
