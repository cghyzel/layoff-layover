import { endingFor, has, upbeat } from "../core/engine";
import type { Home, Scene, State } from "../core/types";
import { CITY } from "./network";

/** When you land. Traverse City's thirty-mile drive is the extra hour in arrivalHour(). */
const clock = (s: State) => {
  const h = [13, 15, 17][Math.min(Math.max(s.slot, 0), 2)] + { atl: 0, buf: 0.5, tvc: 0 }[s.home];
  return `${Math.floor(h) - 12}:${h % 1 ? "30" : "00"} pm`;
};
const last = (s: State) => s.slot >= 2;
const arrive = (s: State) => endingFor(s);
const PLACE: Record<Home, string> = { atl: "on the train", buf: "at the curb", tvc: "by the fire" };

/** June's call from the church, the same question in every city. */
function callChoices(home: Home, truth: string, practise: string, ring: string): Scene["choices"] {
  return [
    {
      id: "truth", label: `“Not yet, bug. I'm at the airport, and I'm coming.”`,
      fx: { family: 10 }, out: truth, to: `last_${home}`,
    },
    {
      id: "promise", label: "“Almost! I'll be there. I promise.”",
      fx: { family: 5, spirits: 5, flags: ["promised"] },
      out: "June cheers, and you hear her tell a shepherd. Sam takes the phone. “Did you just promise her?” You did.", to: `last_${home}`,
    },
    {
      id: "practise", earned: true, when: upbeat, label: `Tell her the truth, then practice “Fear not!” together, out loud, ${PLACE[home]}`,
      fx: { family: 15, spirits: 10 }, out: practise, to: `last_${home}`,
    },
    {
      id: "ring", label: "Say you'll call back. When she tries again, let it ring.",
      fx: { family: -15, spirits: -5, lost: -0.5 }, out: ring, to: `last_${home}`,
    },
  ];
}
const hurry = (s: State) => (last(s) ? "The pageant starts at six. You can feel every minute." : "The pageant is at six. That should be enough.");

export const act5: Scene[] = [
  {
    id: "home_atl",
    art: "atl",
    time: (s) => `Thu, Dec 24 · ${clock(s)}`,
    title: "The Plane Train",
    text: (s) =>
      `Atlanta, the world's busiest airport. You squeeze onto the Plane Train beside Cedric, who pushes wheelchairs here and is arguing on the phone. “I was the front last year,” he says. His church's pageant is tonight, and he's the back half of the camel. The whole car smells of somebody's lemon pepper wings.\n\nTwo stops from the exit, June calls. She's at the church for rehearsal, wings on, ear better. “I have Baby Jesus in my pocket, from my stable. I'm saving Him.” Then: “Are you in the car?”`,
    choices: callChoices("atl",
      "She announces this to the whole church hall. Sam takes the phone. “Okay,” she says. “Text me when you're moving.”",
      "“FEAR NOT!” you yell, and a man takes out his earbuds. “He was a little scared,” says June, satisfied.",
      "You take the escalator two steps at a time. The voicemail is a church piano, and June breathing, and then, “I pressed the wrong one, Mama.”"),
  },
  {
    id: "last_atl",
    art: "atl",
    time: "Thu, Dec 24",
    title: "The last eleven miles",
    text: (s) => `It's sixty degrees out, and the traffic is bad.\n\n${hurry(s)}`,
    choices: [
      {
        id: "ride", cost: 85, label: "Take a rideshare, at Christmas Eve prices",
        fx: { spirits: 5, lost: 0.5 }, out: "Half an hour. Your driver ranks every late-night waffle house between here and the church, with reasons.", to: arrive,
      },
      {
        id: "marta", cost: 3, label: "Ride MARTA north. Sam's brother will meet you at the station.",
        fx: { family: 5, lost: 1 }, out: "An hour, door to door. Sam's brother has a truck, and talks about the truck.", to: arrive,
      },
      {
        id: "van", label: "Wait at the curb for Cedric's church van. It's free.",
        fx: { spirits: 10, lost: 2 }, out: "Two hours and nine stops, with a camel costume across your knees. The singing is very good.", to: arrive,
      },
      {
        id: "drink", warn: true, cost: 40, label: "One drink with an old friend you spot at the bar, then a rental car",
        out: "One turns out to be three.", to: "warn_road",
      },
    ],
  },
  {
    id: "home_buf",
    art: "buf",
    time: (s) => `Thu, Dec 24 · ${clock(s)}`,
    title: "Four doors down",
    text: (s) =>
      `${has(s, "drive") ? "You follow the plows around the lake, and take the rental back to the airport, because it's due and they won't extend it." : "Buffalo, and it's still snowing."} Outside the terminal, people in football hats are digging out cars that don't belong to them.\n\nA man leans out of a plow. Gus Pruitt lives four doors down from you, and you've never met. “You're the blue door,” he says. “Your wife shovels at six in the morning. Does my steps too.” There's sponge candy on the dash, and half a beef on weck. He sees you look. “That's my lunch,” he says.\n\nJune calls from rehearsal, wings on, ear better. “I have Baby Jesus in my pocket, from my stable. I'm saving Him.” Then: “Are you in the car? It doesn't sound like a car.”`,
    choices: callChoices("buf",
      "“Okay. I'll look at the door.” Sam comes on. “Use the side one,” she says. “The front's all ice.”",
      "She shouts it, you shout it, and somebody digging out a car shouts it back. “Who was that?” says June. “A man with a shovel,” you say.",
      "You save a few minutes. At the church, Sam tells June you must be driving, and hopes it's true."),
  },
  {
    id: "last_buf",
    art: "buf",
    time: "Thu, Dec 24",
    title: "Lake effect",
    text: (s) => `The church is nine miles off, and the plows can't keep up.\n\n${hurry(s)}`,
    choices: [
      {
        id: "ride", cost: 85, label: "Pay the storm price for a rideshare",
        out: "She grew up driving in this. Football radio, both hands on the wheel, no time lost.", to: arrive,
      },
      {
        id: "gus", label: "Ride with Gus and his plow",
        fx: { spirits: 10, family: 5, lost: 1 }, out: "It takes an extra hour, because he clears every dark driveway on the way. He tells you what your street has been doing while you were gone.", to: arrive,
      },
      {
        id: "dig", label: "Grab a shovel and help dig out the stuck car",
        fx: { spirits: -5, lost: 0.5 }, out: "Twenty minutes, two wet feet, no names. “Where you headed?” says the driver. She's going right past your church.", to: arrive,
      },
      {
        id: "drink", warn: true, cost: 30, label: "Two hot toddies to warm up, then a rental car",
        out: "They're very good toddies.", to: "warn_road",
      },
    ],
  },
  {
    id: "home_tvc",
    art: "tvc",
    time: (s) => `Thu, Dec 24 · ${clock(s)}`,
    title: "Up North",
    text: (s) =>
      `${has(s, "drive") ? "You drive north behind the plows for hours, and turn the rental in at the Traverse City airport, because it's due and they won't extend it." : "The smallest jet of your life lands in Traverse City between two pine trees."} The airport looks like a lodge: a stone chimney, a real fire, a table deep in a game of euchre.\n\nArlene Novotny grows sour cherries, and is losing. She cuts you some pie without looking up from her cards. A Petoskey stone is holding down the score sheet. “Sit or don't,” she says. “You're in my light.”\n\nJune calls from rehearsal, wings on, ear better. “I have Baby Jesus in my pocket, from my stable. I'm saving Him.” Then: “Are you in the car?”`,
    choices: callChoices("tvc",
      "“How far is it?” Thirty miles, you tell her. “How many sleeps is that?” None. She reports this to Sam. Sam takes the phone. “Don't give me a time,” she says. “Just tell me what road you're on.”",
      "The euchre table jumps. “Again,” says Arlene. “I wasn't ready.” June does it again. In the background, Sam is laughing.",
      "You save a little time. In the voicemail, June explains that you have to press the green one."),
  },
  {
    id: "last_tvc",
    art: "tvc",
    time: "Thu, Dec 24",
    title: "Thirty miles of bay",
    text: (s) => `The church is thirty snowy miles up the bay.\n\n${hurry(s)}`,
    choices: [
      {
        id: "ride", cost: 140, label: "Take the only rideshare in the county",
        out: "Snow tires, a thermos, and no small talk. You lose no time at all.", to: arrive,
      },
      {
        id: "dale", label: "Wait for Sam's cousin Dale and his truck",
        fx: { family: 5, spirits: 5, lost: 1 }, out: "It costs you an hour. Dale stops for every car in a ditch, and you get out and push.", to: arrive,
      },
      {
        id: "euchre", label: "Sit in as fourth at the euchre table, then ride in their carpool",
        fx: (s) => ({ spirits: 10, lost: upbeat(s) ? 0 : 0.5 }),
        out: (s) => s.lost > 0
          ? "Nobody leaves mid-hand, so it's half an hour. Then all of them come, pie included."
          : "You tell them about the pageant. Arlene looks at her cards, and then at the clock, and says they'd better go now. All of them come, pie included.",
        to: arrive,
      },
      {
        id: "drink", warn: true, cost: 24, label: "Two hot toddies for your nerves, then rent the last car",
        out: "They're very good toddies.", to: "warn_road",
      },
    ],
  },
  {
    id: "warn_road",
    art: (s) => s.home,
    time: "Thu, Dec 24 · getting late",
    title: "The rental counter",
    text: (s) => `The clerk slides the keys across the counter, then keeps one finger on them. “How many have you had?” she asks, not unkindly.\n\nOutside, ${s.home === "atl" ? "it has started to rain on the interstate" : "it's snowing hard on a road you know well"}. You feel fine.`,
    choices: [
      {
        id: "back", label: "Take your hand away. Ask her how else you can get there.",
        fx: { spirits: -10, lost: 1.5 },
        out: "She puts the keys in a drawer and picks up the phone. It takes an hour and a half, two favors and somebody's cousin.", to: arrive,
      },
      { id: "drive", label: "“I'm fine.” Take the keys.", to: "dead_road" },
    ],
  },
  {
    id: "standby_day",
    art: "gate",
    time: "Thu, Dec 24 · 5:40 pm",
    title: "Number four on the list",
    text: (s) =>
      `You know which outlets work by now. You know every flight to ${CITY[s.home]}, and you watch each one go. At four you were number nine. Now you're number four, and there are no more planes today.\n\nSam calls. “She's in the hall with the other angels,” she says. “She has the baby from her stable in her pocket. She's saving Him till you're home. I can prop the phone on the pew. If you want.”`,
    choices: [
      {
        id: "together", label: "Prop your phone on the suitcase, and ask the people next to you if they'd like to see an angel",
        fx: { family: 10, spirits: 10 }, out: "They would. They bring their chairs.", to: arrive,
      },
      {
        id: "alone", label: "Watch it by yourself, with the sound low",
        fx: { family: 5, spirits: -5 }, out: "You turn toward the window and hold the phone close. After a minute, you notice that the row behind you has stopped talking so that you can hear.", to: arrive,
      },
      {
        id: "desk", label: "Try the desk one more time instead",
        fx: { family: -10, spirits: -10 }, out: "There's nothing. When you get back to the phone, it has already started.", to: arrive,
      },
    ],
  },
];
