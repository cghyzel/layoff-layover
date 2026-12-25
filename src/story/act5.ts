import { endingFor, has, upbeat } from "../core/engine";
import type { Home, Scene, State } from "../core/types";
import { CITY } from "./network";

/** When you land. Traverse City's thirty-mile drive is the extra hour in arrivalHour(). */
const clock = (s: State) => {
  const h = [13, 15, 17][Math.min(Math.max(s.slot, 0), 2)] + { atl: 0, buf: 0.5, tvc: 0 }[s.home];
  return `${Math.floor(h) - 12}:${h % 1 ? "30" : "00"} pm`;
};
const arrive = (s: State) => endingFor(s);

/** June's call from the church, the same question in every city. */
function callChoices(home: Home, truth: string, practise: string, ring: string): Scene["choices"] {
  return [
    {
      id: "truth",
      label: (s) => !has(s, "drive") ? "“Not yet, bug. I'm at the airport, and I'm coming.”"
        : home === "buf" ? "“Yes, bug. The car's in a ditch. I'm coming.”" : "“Yes, bug. The car won't go. I'm coming.”",
      fx: { family: 10, lost: -0.5 }, out: truth, to: `last_${home}`,
    },
    {
      id: "promise", label: "“Almost! I'll be there. I promise.”",
      fx: { family: 5, spirits: 5, flags: ["promised"] },
      out: "June cheers, and you hear her tell a shepherd. Sam takes the phone. “Did you just promise her?”", to: `last_${home}`,
    },
    {
      id: "practise", earned: true, when: upbeat, label: "Practice “Do not be afraid!” with her, out loud",
      fx: { family: 15, spirits: 10 }, out: practise, to: `last_${home}`,
    },
    {
      id: "ring", label: "Say you'll call back",
      fx: { family: -15, spirits: -5, flags: ["rang"] }, out: ring, to: `last_${home}`,
    },
    {
      id: "bank", when: (s) => has(s, "lied"), label: "“Put Mama on, bug.” Answer Sam about the bank.",
      fx: { family: 10, spirits: -5, flags: ["owned"] },
      out: "“I lost my job,” you say. “Yesterday. I should have said.” There's a piano going, and somebody telling a sheep to sit. “I know,” says Sam. “I can read. I was waiting to see if you'd say it.” Then, “Get here.”",
      to: `last_${home}`,
    },
  ];
}

export const act5: Scene[] = [
  {
    id: "home_atl",
    art: "atl",
    time: (s) => `Thu, Dec 24 · ${clock(s)}`,
    title: "The Plane Train",
    text: (s) =>
      `Atlanta. You squeeze onto the Plane Train beside Cedric, who pushes wheelchairs here and is arguing on the phone. “I was the front last year,” he says. His church's pageant is tonight, and he's the back half of the camel. The whole car smells of somebody's lemon pepper wings.\n\nTwo stops from the exit, June calls. She's at the church for rehearsal, wings on, ear better. “I have Baby Jesus in my pocket, from my stable. I'm saving Him.” Then: “Are you in the car?”`,
    choices: callChoices("atl",
      "She announces this to the whole church hall. Sam takes the phone. “Go out on the north side,” she says. “The south curb's a parking lot.”",
      "“DO NOT BE AFRAID!” you yell, and a man takes out his earbuds. “He was a little scared,” says June, satisfied.",
      "You take the escalator two steps at a time. The voicemail is a church piano, and June breathing, and then, “I pressed the wrong one, Mama.”"),
  },
  {
    id: "last_atl",
    art: "atl",
    time: "Thu, Dec 24",
    title: "The other side of the Connector",
    text: "It's sixty degrees and raining. The church is in Decatur, on the other side of the Connector, which isn't moving. The pageant is at six.",
    choices: [
      {
        id: "ride", cost: 85, label: "Take a rideshare",
        fx: { spirits: 5, lost: 0.5 }, out: "Half an hour. Your driver ranks every late-night waffle house between here and the church, with reasons.", to: arrive,
      },
      {
        id: "marta", cost: 3, label: "Ride MARTA to Decatur. Sam's brother will meet you at the station.",
        fx: { family: 5, lost: 1, flags: ["by_marta"] }, out: "An hour, with the change at Five Points. Sam's brother has a truck, and talks about the truck.", to: arrive,
      },
      {
        id: "van", label: "Wait at the curb for Cedric's church van",
        fx: { spirits: 10, lost: 2, flags: ["by_van"] }, out: "Two hours and nine stops, with a camel costume across your knees. The singing is very good.", to: arrive,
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
      `${has(s, "drive") ? "You follow the plows around the lake for five hours. At your own exit the car slides, quite slowly, into a ditch. People in football hats are already walking over with shovels." : "Buffalo, and it's still snowing. Outside the terminal, people in football hats are digging out cars that don't belong to them."}\n\nA man leans out of a plow. Gus Pruitt lives four doors down from you, and you've never met. “You're the blue door,” he says. “Your wife shovels at six in the morning. Does my steps too.” There's sponge candy on the dash, and half a beef on weck. He sees you look. “That's my lunch,” he says.\n\nJune calls from rehearsal, wings on, ear better. “I have Baby Jesus in my pocket, from my stable. I'm saving Him.” Then: “Are you in the car? It doesn't sound like a car.”`,
    choices: callChoices("buf",
      "“Okay. I'll look at the door.” Sam comes on. “Come up Transit, not the thruway,” she says. “And use the side door. The front's all ice.”",
      "She shouts it, you shout it, and somebody digging out a car shouts it back. “Who was that?” says June. “A man with a shovel,” you say.",
      "At the church, Sam tells June you must be driving."),
  },
  {
    id: "last_buf",
    art: "buf",
    time: "Thu, Dec 24",
    title: "Lake effect",
    text: "The church is nine miles off, and the plows can't keep up. The pageant is at six.",
    choices: [
      {
        id: "ride", cost: 85, label: "Take a rideshare",
        out: "Your driver grew up in this. Football radio, both hands on the wheel.", to: arrive,
      },
      {
        id: "gus", label: "Ride Gus's route with him",
        fx: { spirits: 10, family: 5, lost: 1, flags: ["by_gus"] }, out: "He clears every dark driveway on the way. He tells you what your street has been doing while you were gone.", to: arrive,
      },
      {
        id: "dig", label: (s) => (has(s, "drive") ? "Take a shovel and dig the car out" : "Grab a shovel and help dig out a stuck car"),
        fx: { spirits: -5, lost: 0.5 }, out: (s) => has(s, "drive")
          ? "Twenty minutes, two wet feet, no names. Somebody slaps the roof twice, and you drive the last nine miles at the speed of a parade."
          : "Twenty minutes, two wet feet, no names. “Where you headed?” says the driver. She's going right past your church.", to: arrive,
      },
      {
        id: "drink", warn: true, cost: 30, label: (s) => (has(s, "drive") ? "Warm up at the bar across the road, then get the car out" : "Warm up at the bar, then get a rental car"),
        out: "Two hot toddies. They're very good.", to: "warn_road",
      },
    ],
  },
  {
    id: "home_tvc",
    art: "tvc",
    time: (s) => `Thu, Dec 24 · ${clock(s)}`,
    title: "Up North",
    text: (s) =>
      `${has(s, "drive") ? "You drive north behind the plows for hours. Thirty miles short, every light on the dashboard comes on, and the car dies outside the Traverse City airport." : "The smallest jet of your life lands in Traverse City between two pine trees."} The airport looks like a lodge: a stone chimney, a real fire, and three people waiting on lost bags, trying to play euchre one hand short.\n\nArlene Novotny grows sour cherries, and is losing. She cuts you some pie without looking up from her cards. A Petoskey stone is holding down the score sheet. “Sit or don't,” she says. “You're in my light.”\n\nJune calls from rehearsal, wings on, ear better. “I have Baby Jesus in my pocket, from my stable. I'm saving Him.” Then: “Are you in the car?”`,
    choices: callChoices("tvc",
      "“How far is it?” Thirty miles, you tell her. “How many sleeps is that?” None. She reports this to Sam. Sam takes the phone. “Don't give me a time,” she says. “Come up the shore road. The highway's drifted shut.”",
      "The euchre table jumps. “Again,” says Arlene. “I wasn't ready.” June does it again. In the background, Sam is laughing.",
      "In the voicemail, June explains that you have to press the green one."),
  },
  {
    id: "last_tvc",
    art: "tvc",
    time: "Thu, Dec 24",
    title: "Thirty miles of bay",
    text: "The church is thirty miles up the bay. The pageant is at six.",
    choices: [
      {
        id: "ride", cost: 140, label: "Take the only rideshare in the county",
        out: "Snow tires, a thermos, and no small talk.", to: arrive,
      },
      {
        id: "dale", label: (s) => `Wait for Sam's cousin Dale and his ${has(s, "drive") ? "jumper cables" : "truck"}`,
        fx: { family: 5, spirits: 5, lost: 1, flags: ["by_dale"] },
        out: (s) => has(s, "drive")
          ? "The car starts on the third try. Dale follows you all the way up the bay, except when he stops for somebody in a ditch, and then you stop too."
          : "Dale stops for every car in a ditch, and you get out and push.", to: arrive,
      },
      {
        id: "euchre", label: "Sit in as fourth at the euchre table, then ride in their carpool",
        fx: (s) => ({ spirits: 10, lost: upbeat(s) ? 0 : 0.5, flags: ["by_euchre", ...(upbeat(s) ? [] : ["fullhand"])] }),
        out: (s) => has(s, "fullhand")
          ? "Arlene calls hearts with nothing in her hand. “I was counting on my partner,” she says, to the table. That's you. You take one trick, by accident. It's half an hour before anyone will leave, and then all of them come, pie included."
          : "Arlene calls hearts, you turn out to have both jacks, and she looks at you for the first time. You tell them about the pageant. She looks at the clock and says they'd better go now, while she's ahead. All of them come, pie included.",
        to: arrive,
      },
      {
        id: "drink", warn: true, cost: 24, label: (s) => (has(s, "drive") ? "Warm up at the bar, then get a jump start" : "Warm up at the bar, then rent the last car"),
        out: "Two hot toddies. They're very good.", to: "warn_road",
      },
    ],
  },
  {
    id: "warn_road",
    art: (s) => s.home,
    time: "Thu, Dec 24 · getting late",
    title: (s) => (has(s, "drive") ? "The keys" : "The rental counter"),
    text: (s) => `${has(s, "drive") ? "The car's ready. The bartender slides your keys across the bar, then" : "The clerk slides the keys across the counter, then"} keeps one finger on them. “How many have you had?” she asks, not unkindly.\n\nOutside, ${s.home === "atl" ? "it's raining hard on the interstate" : "it's snowing hard on a road you know well"}. You feel fine.`,
    choices: [
      {
        id: "back", label: "Take your hand away. Ask her how else you can get there.",
        fx: { spirits: -10, lost: 2 },
        out: "She puts the keys in a drawer and picks up the phone. It takes two hours, two favors and somebody's cousin.", to: arrive,
      },
      { id: "drive", label: "“I'm fine.” Take the keys.", to: "dead_road" },
    ],
  },
  {
    id: "standby_day",
    art: "gate",
    time: (s) => `Thu, Dec 24 · ${s.hub === "ord" ? "4:40 pm in Chicago, 5:40 at home" : "5:40 pm"}`,
    title: "Number four on the list",
    text: (s) =>
      `${has(s, "standby") ? "" : "The flight you were booked on boarded while you were asleep against a wall, and everything after it was full. "}You know which outlets work by now. You know every flight to ${CITY[s.home]}, and you watch each one go. The buses are full, and the last rental car went last night. An hour ago you were number nine. Now you're number four, and there are no more planes today.\n\nSam calls. “She's in the hall with the other angels,” she says. “She has the baby from her stable in her pocket. She's saving Him till you're home. I can prop the phone on the pew. If you want.”`,
    choices: [
      {
        id: "together", label: "Prop your phone where your whole row can see",
        fx: { family: 10, spirits: 10 }, out: "People come and stand behind you.", to: arrive,
      },
      {
        id: "play", when: (s) => has(s, "unplayed"), label: "Play June's message first",
        fx: { family: 10, spirits: 5 }, apply: (s) => { s.flags = s.flags.filter((f) => f !== "unplayed"); },
        out: "“Do NOT be afraid! … Do not be aFRAID! … Mama, is it still on?” Twenty-two seconds. Then you set the phone up where the whole row can see.", to: arrive,
      },
      {
        id: "alone", label: "Watch it by yourself, with the sound low",
        fx: { family: 5, spirits: -5, flags: ["alone"] }, out: "You turn toward the window and hold the phone close. After a minute, the row behind you stops talking.", to: arrive,
      },
      {
        id: "desk", label: "Try the desk one more time instead",
        fx: { family: -10, spirits: -10, flags: ["desk"] }, out: "There's a long line, and at the end of it there's nothing.", to: arrive,
      },
    ],
  },
];
