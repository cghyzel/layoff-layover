import { has } from "../core/engine";
import { variant } from "../core/random";
import type { AirlineId, Hub, Scene, State } from "../core/types";
import { AIRLINES, CITY } from "./network";

/** Put the player on an airline through a connection city (R-22). */
export function book(airline: AirlineId, hub: Hub, fare: number, ...flags: string[]) {
  return (s: State) => {
    s.airline = airline;
    s.hub = hub;
    s.fare = fare;
    s.legs = [{ airline, from: "sfo", to: hub }, { airline, from: hub, to: s.home }];
    s.flags.push(...flags);
  };
}
/** Ticketed one way, then rerouted through Detroit later. */
function bookVia(fare: number, legs: State["legs"], ...flags: string[]) {
  return (s: State) => {
    book("peachline", "dtw", fare, ...flags)(s);
    s.legs = legs;
  };
}
export const airline = (s: State) => AIRLINES[s.airline].name;
const atl = (s: State) => s.home === "atl";
const buf = (s: State) => s.home === "buf";

const STABLE = [
  "I set up the stable. The ox and the donkey are there, but the manger's empty.",
  "I put the ox and the donkey to bed. They have a sock. The manger's empty.",
  "The ox is looking at the manger, and the donkey is looking at the ox. There's nobody in it.",
];

export const act1: Scene[] = [
  {
    id: "intro",
    art: "apartment", night: true,
    time: "Tue, Dec 22 · 6:10 pm",
    title: "A helping hand",
    text: (s) =>
      `Day eleven of a two-week “in-person sprint” in San Francisco. You run a small customer support team at Brightsprocket, which makes dental-reminder software.\n\nHome is ${CITY[s.home]}, with your wife, Sam, who teaches science three days a week, and June, who is four and an angel in the church pageant, at six on Christmas Eve. She has one line: “Do not be afraid!”\n\nYour laptop chimes. “Hi! I'm Chip, your new AI teammate. Dana said you could use a hand while you're away, so I answered fourteen of your emails.” You check. They're good. One of them has a joke in it.\n\nUnderneath is an all-staff memo about layoffs. The list is final at five tomorrow, Pacific.`,
    choices: [
      {
        id: "teach", label: "Walk Chip through your customers",
        fx: { job: 10, spirits: -10, family: -5, flags: ["taught"] },
        out: "You spend an hour on who hates email, who says “fine” when it isn't, and whose dog just died. You miss June's bedtime call. “None of this is in the database,” writes Chip.",
        to: "fares",
      },
      {
        id: "thanks", label: "Say thanks, and let it keep the email for tonight",
        fx: { spirits: 10 },
        out: "“You're very welcome! Anything else?” writes Chip, instantly. You close the laptop and eat your burrito while it's hot.",
        to: "fares",
      },
      {
        id: "pack", label: "Close the laptop and pack",
        fx: { spirits: 5, family: 5, job: -5 },
        out: "You pack three sweaters and no socks, and send June a photo of the mess. Chip marks you as “idle”.",
        to: "fares",
      },
    ],
    facts: ["ailayoffs"],
  },
  {
    id: "fares",
    art: "map", night: true,
    time: "Tue, Dec 22 · 7:40 pm",
    title: "Booking the flight",
    text: (s) =>
      `Phantom Air, your usual forty-dollar misery, folded in May. Fares are up by almost a third.\n\n` +
      (atl(s)
        ? "Peachline owns Atlanta, and prices it that way. Orlando, with a change in Atlanta, is $250 less."
        : buf(s)
          ? "From here, Buffalo means Detroit or Chicago."
          : "From here, Traverse City means Detroit or Chicago, and then a very small jet."),
    choices: [
      {
        id: "nonstop", when: atl, cost: 590, label: "Peachline nonstop to Atlanta",
        apply: bookVia(590, [{ airline: "peachline", from: "sfo", to: "atl" }], "nonstop"),
        out: "You get the last aisle seat.", to: "second",
      },
      {
        id: "hidden", when: atl, cost: 340, label: "Peachline to Orlando, and get off in Atlanta",
        apply: bookVia(340, [{ airline: "peachline", from: "sfo", to: "atl" }, { airline: "peachline", from: "atl", to: "mco" }], "hidden"),
        out: "Carry-on only. Peachline's rules forbid this, on page nine.",
        to: "second", facts: ["hiddencity"],
      },
      {
        id: "peachbuf", when: (s) => !atl(s), cost: (s) => (buf(s) ? 520 : 610),
        label: "Peachline via Detroit",
        apply: (s) => book("peachline", "dtw", buf(s) ? 520 : 610)(s),
        out: "Booked. You add a hat to the bag.", to: "second",
      },
      {
        id: "unison", cost: (s) => (atl(s) ? 470 : buf(s) ? 460 : 570), label: "Unison Air via O'Hare",
        apply: (s) => book("unison", "ord", atl(s) ? 470 : buf(s) ? 460 : 570)(s),
        out: "Booked. You add a book to the bag.", to: "second",
      },
      {
        id: "amerigo", cost: (s) => (atl(s) ? 450 : buf(s) ? 430 : 540), label: "Amerigo via O'Hare",
        apply: (s) => book("amerigo", "ord", atl(s) ? 450 : buf(s) ? 430 : 540)(s),
        out: "Booked. You add a book to the bag, and then a second one.", to: "second",
      },
      {
        id: "miles", when: (s) => !atl(s) && has(s, "miles"), cost: 6,
        label: "Burn all your Peachline miles on a seat via Detroit",
        apply: (s) => {
          book("peachline", "dtw", 0)(s);
          s.flags = s.flags.filter((f) => f !== "miles");
        },
        out: "Eight years of loyalty buys one middle seat.", to: "second",
      },
    ],
    facts: ["spirit", "fares", "hubs"],
  },
  {
    id: "second",
    art: "manger", night: true,
    time: "Tue, Dec 22 · 9:15 pm",
    title: "Sam calls",
    text: (s) =>
      (s.fare > 0 ? "The moment you book, a better flight appears for $80 less." : "The moment you book, a better seat opens up, for the miles you no longer have.") +
      ` A travel influencer says you can always cancel free within 24 hours. Then the phone rings.\n\n“She won't sleep,” Sam says. It's past midnight there. “Her ear hurts, the furnace is making that noise, and the school wants to know if I'll go full time. She wants to count the paper chain.”\n\nA small, hoarse voice: “Is it two links? ${variant(STABLE, s.seed)} Mama says not till Christmas. I said can't they just mail Him. Mama said no, He came Himself. Are you coming?”`,
    choices: [
      {
        id: "june", label: "Count the links with June, and promise her",
        fx: { family: 20, spirits: 5, flags: ["promised"] },
        out: "Two links. “I'm coming,” you promise. She wants to count them again. She's asleep by “one”. “Thank you,” whispers Sam. “I'm going to lie down on this floor.”",
        to: "sync",
      },
      {
        id: "cancel", label: (s) => (s.fare > 0 ? "Grab the cheaper flight, for a switching fee" : "Grab the better seat"),
        cost: (s) => (s.fare > 0 ? 60 : 0), fx: { spirits: -10, family: -10 },
        out: (s) => `Not for a flight tomorrow, it turns out. The other seat is gone, and you're back on your old one${s.fare > 0 ? ", less the fee" : ""}. “She fell asleep waiting,” says Sam.`,
        to: "sync", facts: ["rule24"],
      },
      {
        id: "chat", label: "Put Sam on speaker while you work the airline's chat",
        fx: { family: -5, spirits: -5, money: 40 },
        out: "You win a $40 credit and lose the thread. “Did you hear what I just said?” Sam asks.",
        to: "sync", facts: ["rule24"],
      },
    ],
  },
];
