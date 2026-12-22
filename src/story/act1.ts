import { has } from "../core/engine";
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

export const act1: Scene[] = [
  {
    id: "intro",
    art: "apartment", night: true,
    time: "Tue, Dec 22 · 6:10 pm",
    title: "A helping hand",
    text: (s) =>
      `Day eleven of a two-week “in-person sprint” in San Francisco. You look after customers at Brightsprocket, which makes software that reminds people about the dentist.\n\nHome is ${CITY[s.home]}, where your wife Sam is doing everything alone. June, who is four, is an angel in the church pageant, at six on Christmas Eve. She has one line: “Fear not!”\n\nYour laptop chimes. “Hi! I'm Chip, your new AI teammate. Dana said you could use a hand while you're away, so I answered fourteen of your emails.” You check. They're good. One of them has a joke in it.\n\nThe message underneath is a memo to all staff. There will be layoffs. The list is final at five tomorrow, Pacific.`,
    choices: [
      {
        id: "teach", label: "Walk Chip through your customers",
        fx: { job: 10, spirits: -10, family: -5, flags: ["taught"] },
        out: "You spend an hour on who hates email, who says “fine” when it isn't, and whose dog just died. You miss June's bath-time call. “None of this is in the database,” writes Chip.",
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
      `For short trips you liked Phantom Air: no legroom, no snacks, forty dollars. Phantom folded in May, and everyone else noticed. Fares are up by almost a third.\n\n` +
      (atl(s)
        ? "Atlanta is Peachline's fortress hub, so there are plenty of flights and none are cheap. Oddly, a ticket to Orlando that changes planes in Atlanta costs far less than one that stops there."
        : buf(s)
          ? "Nobody hubs in Buffalo, so you'll have to change planes somewhere snowy."
          : "Traverse City gets a handful of small jets a day in winter. Every route goes through somebody's snowy hub."),
    choices: [
      {
        id: "nonstop", when: atl, cost: 590, label: "Peachline nonstop to Atlanta",
        apply: bookVia(590, [{ airline: "peachline", from: "sfo", to: "atl" }], "nonstop"),
        out: "One flight, no connections. You go to bed feeling organized.", to: "second",
      },
      {
        id: "hidden", when: atl, cost: 340, label: "Peachline to Orlando, and get off in Atlanta",
        apply: bookVia(340, [{ airline: "peachline", from: "sfo", to: "atl" }, { airline: "peachline", from: "atl", to: "mco" }], "hidden"),
        out: "The hidden-city trick. It's legal, it's against the airline's rules, and it only works if nothing changes.",
        to: "second", facts: ["hiddencity"],
      },
      {
        id: "peachbuf", when: (s) => !atl(s), cost: (s) => (buf(s) ? 520 : 610),
        label: "Peachline via its Detroit hub",
        apply: (s) => book("peachline", "dtw", buf(s) ? 520 : 610)(s),
        out: "Detroit in December. You add a hat to the bag.", to: "second",
      },
      {
        id: "unison", cost: (s) => (atl(s) ? 470 : buf(s) ? 460 : 570), label: "Unison Air via its Chicago hub",
        apply: (s) => book("unison", "ord", atl(s) ? 470 : buf(s) ? 460 : 570)(s),
        out: "Chicago O'Hare, two days before Christmas. You add a book to the bag.", to: "second",
      },
      {
        id: "amerigo", cost: (s) => (atl(s) ? 450 : buf(s) ? 430 : 540), label: "Amerigo via its Chicago hub",
        apply: (s) => book("amerigo", "ord", atl(s) ? 450 : buf(s) ? 430 : 540)(s),
        out: "Chicago O'Hare, two days before Christmas. You add snacks to the bag.", to: "second",
      },
      {
        id: "miles", when: (s) => !atl(s) && has(s, "miles"), cost: 6,
        label: "Burn all your Peachline miles, and pay just the tax",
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
    text:
      "The moment you book, a better flight appears for $80 less. A travel influencer is shouting that you can always cancel free within 24 hours. Then the phone rings.\n\n“She won't sleep,” Sam says. It's past midnight there. “Her ear hurts, and the furnace is making that noise. She wants to count the paper chain.”\n\nA small, hoarse voice: “Is it two? I set up the stable. The ox and the donkey are there, but the manger's empty. Mama says not till Christmas. That's when He came Himself. The donkey fell over. Are you coming?”",
    choices: [
      {
        id: "june", label: "Forget the fare. Count the links with June until she falls asleep.",
        fx: { family: 20, spirits: 5, flags: ["promised"] },
        out: "Two links. “I'm coming,” you promise. She wants to count them again. She's asleep by “one”. “Thank you,” whispers Sam. “I'm going to lie down on this floor.”",
        to: "sync",
      },
      {
        id: "cancel", label: "“One sec, honey,” and cancel to grab the cheaper seat",
        cost: (s) => (s.fare > 0 ? 60 : 0), fx: { spirits: -10, family: -10 },
        out: "The 24-hour rule only covers trips booked at least a week ahead. The fee is real, the cheap seat is gone, and you end up back on your old flight. “She fell asleep waiting,” says Sam.",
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
