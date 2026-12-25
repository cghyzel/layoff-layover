import { arrivalHour, familyMood, has, workFirst } from "../core/engine";
import type { Ending, State } from "../core/types";

type Lines = { close: string; strained: string; distant: string };
const mood = (s: State, l: Lines) => l[familyMood(s)];
const wet = (s: State) => (s.home === "atl" ? "rain" : "snow");

/** The pageant differs from church to church (R-34). */
const CHURCH = {
  atl: {
    cast: "three kings in bath towels, shepherds in light-up sneakers, two sheep who aren't speaking",
    jump: "The shepherds, who had been fine, jump.",
    mary: "puts the baby in the manger by one foot",
    after: "The choir comes in behind him, and you feel it in the pew.",
  },
  buf: {
    cast: "three kings with crowns over their football hats, shepherds in snow pants, two sheep, one with a cold",
    jump: "One of the sheep bursts into tears. The other one pats it.",
    mary: "puts the baby in the manger, takes Him out, checks Him over, and puts Him back",
    after: "The radiators bang all the way through it. It smells of candles and wet wool.",
  },
  tvc: {
    cast: "three kings in hunting socks, shepherds with a real crook that they've been told about, two sheep",
    jump: "A king drops the myrrh, and it rolls.",
    mary: "hands the baby to Joseph, who wasn't ready",
    after: "Everybody in the place seems to be somebody's cousin. It smells of candles and wet wool.",
  },
};
/** Whoever got you here. */
const ride = (s: State) =>
  has(s, "by_gus") ? " Gus stands at the back in his boots, with his hat off."
    : has(s, "by_euchre") ? " Arlene and the euchre table file into the row behind, with pie."
    : has(s, "by_dale") ? " Dale takes the row behind, smelling of diesel."
    : has(s, "by_marta") ? " Her brother squeezes in after you, still talking about the truck."
    : has(s, "by_van") ? " Outside, Cedric's van honks twice and goes on to its own camel."
    : "";
/** Landed in time for once, rather than running in at the last minute. */
const early = (s: State) => arrivalHour(s) < 17;
/** Why getting there half an hour late means getting there at nine (R-35). */
const held = (s: State) => ` It's after nine. ${s.home === "atl" ? "A wreck on the Connector" : "A drift across the road"} held everyone for three hours.`;

/** Sam says the one thing she's been carrying (R-14, R-34). The rest depends on how things stand. */
const greeting = (s: State) => {
  const close = familyMood(s) === "close";
  if (has(s, "bar")) return "“I could hear a bar last night,” whispers Sam. “You said you were going to bed.” She looks straight ahead. “Not here,” she says, and moves her bag so there's room.";
  if (has(s, "wrote") && !close) return "“You said you'd call me right back,” whispers Sam. “I had her on my lap and I watched the phone.” Then she moves her bag so there's room.";
  if (has(s, "unplayed") && !close) return "“She asked me four times if you'd played her message,” whispers Sam. “I ran out of answers.” She moves her bag so there's room.";
  return mood(s, {
    close: `“${early(s) ? "You smell like an airport" : "You're soaked"},” whispers Sam, and leans on you anyway.`,
    strained: `“${early(s) ? "You smell like an airport" : "You're soaked"},” whispers Sam. She doesn't look at you. She takes your hand.`,
    distant: `“${has(s, "rang") ? "I'd stopped telling her you'd call" : "I told her not to look for you till she'd done her line"},” whispers Sam. She moves her bag so there's room.`,
  });
};
const cameTo = (s: State) => has(s, "unplayed")
  ? "“You came,” she says. “Did you get my message?” Not yet, you tell her. “It's me,” she says. “You can hold Him till we get home.”"
  : `“You came,” she says. ${has(s, "promised") ? "“You said.” She gives Him to you. " : ""}“You can hold Him till we get home.”`;
/** Work first: you come in after June's line (R-36). */
const lastHymn = (s: State) =>
  `You slide into a pew during the last hymn. You've been in the parking lot since a quarter to six, with the engine off, answering ${has(s, "covered") ? "other people's email" : "Dana"}. “She did it,” whispers Sam. “Then she did it again, in case you were at the back.” She moves her bag so there's room.\n\nUp at the front there are three kings, some shepherds, and a manger with a baby in it. The pastor is reading the last of it over the piano. “‘And they shall call His name Immanuel,’ which is translated, ‘God with us.’” In the row of angels, June is watching the door. Then she isn't.\n\nShe comes down the aisle, sideways, because of the wings, and takes the wooden baby out of her pocket. “You came,” she says. “You missed it. I was loud.” She thinks about it. “You can hold Him till we get home.”`;
/** In a late ending there's nowhere to put it off to. */
const bar = (s: State) => has(s, "bar") ? "\n\nOn Christmas morning, while June is busy with a box, Sam says, “I could hear a bar on Wednesday night.” You tell her about it. She goes on holding the wrapping paper." : "";

/** The shared scene of every good ending (R-04, R-17). */
const pageant = (s: State) => workFirst(s) ? lastHymn(s) :
  `You slide into a pew ${early(s) ? "with time to spare, in the clothes you flew in. The children are shut in the hall, and somebody is being told to sit" : "in the clothes you flew in, wet from running across the parking lot"}. ${greeting(s)}${ride(s)}\n\nThe whole Sunday school is up there: ${CHURCH[s.home].cast}, and a row of angels. June, in the middle, is searching the pews. She gets to yours, and stops.\n\n“DO NOT BE AFRAID!” she shouts. ${CHURCH[s.home].jump} The bigger angel beside her has the rest of it. “For behold, I bring you good tidings of great joy which will be to all people.”\n\nMary, who is seven, ${CHURCH[s.home].mary}. The pastor reads it out. “‘And they shall call His name Immanuel,’ which is translated, ‘God with us.’” ${CHURCH[s.home].after}\n\nDuring the last hymn June comes down the aisle, sideways, because of the wings, and takes the wooden baby out of her pocket. ${cameTo(s)}`;

/** Late, and home: June keeps nothing against you; Sam remembers (owner's decision). */
const promise = (s: State) =>
  (has(s, "promised")
    ? mood(s, {
      close: "\n\n“You promised her, you know,” says Sam, later, on the stairs. “She's forgotten already. She had a wonderful night.” She leans her head on your arm. “I'll need till about Tuesday.”",
      strained: "\n\n“You promised her,” says Sam, later, on the stairs. “She's forgotten already. She's decided it was the weather's fault.” She turns off the light. “I'm too tired to do this tonight.”",
      distant: "\n\n“You promised her,” says Sam, later, from the other end of the hall. “She's forgotten. I haven't.” She goes to bed.",
    })
    : mood(s, {
      close: "\n\nLater, Sam puts her cold feet on you, on purpose. “Next year,” she says. “Next year,” you say.",
      strained: "\n\nLater, Sam hands you half a cookie that was meant for Santa. She eats the other half standing up.",
      distant: "\n\nLater, Sam says there's a blanket on the couch. She has already put a pillow with it.",
    })) + bar(s);

const manger = (s: State) =>
  familyMood(s) === "distant"
    ? "On the shelf by her bed, the manger is already full. “It got late,” says June."
    : "Then she remembers, and runs, and comes back with her slipper. The wooden baby is in it. “I said we have to wait till everybody's home.” You put Him in together.";

/** What Sam says on the phone afterwards, if there's something to say (R-34). */
const gateWord = (s: State): string | undefined => {
  const say = (line: string) => `Afterwards Sam picks up the phone, and walks somewhere quiet with it. ${line} In the background June is telling somebody that He's still in her pocket.`;
  if (has(s, "bar")) return say("“I could hear a bar last night,” she says. “We'll talk about it when you're here.”");
  if (has(s, "lied") && !has(s, "owned")) return say("“I know about the job,” she says. “The bank told me. I'd like you to tell me too, when you're here.”");
  if (has(s, "unplayed")) return say("“She wants to know if you got her message,” she says. You say you haven't played it yet. “It's twenty-two seconds,” says Sam.");
  if (has(s, "wrote") && familyMood(s) !== "close") return say("“You said you'd call me right back last night,” she says. “I had her on my lap and I watched the phone.”");
  return undefined;
};

/** The pageant by phone, as you chose to watch it (R-34). */
const watched = (s: State) =>
  has(s, "desk")
    ? "When you get back to the phone, it's the last hymn. A man you've never met is holding it up, so that it wouldn't fall over. “She did her line,” he says. “You could hear it at the next gate.” He passes it to you. A row of angels the size of your thumbnail is singing. One of them is looking at the phone."
    : `The picture is mostly the back of someone's hat. Then it steadies, and there they all are: kings, sheep, and a row of angels the size of your thumbnail. ${has(s, "alone") ? "You have to hold it to your ear to hear the kings, and then you can't see them." : "“Shh, everybody,” says a man you've never met. “Which one's yours?”\n\nYou point."} She's searching the pews. You see her remember, and find the phone, and look straight into it.\n\n“DO NOT BE AFRAID!”\n\n${has(s, "alone") ? "Behind you, somebody laughs, and then says sorry. You turn the phone around so they can see." : "The man claps."} June waves at the wrong part of the phone.`;

export const endings: Ending[] = [
  {
    id: "front_row", art: "church", title: (s) => (workFirst(s) ? "The last hymn" : "Front row"), truth: "holiday",
    text: (s) => `${pageant(s)}\n\nIn your coat, your phone starts to buzz. It's Dana. ${workFirst(s) ? (s.job >= 85 ? "“They want to make you Head of Support,” it says. “Call me?” You turn it off." : "You turn it off.") : has(s, "covered") ? "Then it's the first of your three new inboxes, and then it's the second. It buzzes all the way through “Silent Night”. Sam looks at the coat, and then at you. You leave it where it is." : "It buzzes all the way through “Silent Night”, and gives up. You find it on Saturday" + (s.refund > 0 ? ", under a note about your refund: seven to ten business days." : ".")}`,
  },
  {
    id: "laid_landed", art: "pew", title: "Laid off, and home", truth: "ailayoffs",
    text: (s) => `${pageant(s)}\n\n${has(s, "lied") && !has(s, "owned")
      ? "“We'll talk about the bank thing,” Sam whispers. “Not here.”"
      : "“I'm telling the school yes,” Sam whispers. “I wanted to before this. I want you to know that.” You ask her about January. “January's in January,” she says."}\n\nSomeone goes along putting out the candles, one by one. June is asleep on you by the third. You stay where you are until the last one's out.`,
  },
  {
    id: "quit", art: "pew", title: "You quit first", truth: "quits",
    text: (s) => `${pageant(s)}\n\nIn your pocket there's a reply from Dana that you haven't opened. In the parking lot, Sam ${s.home === "atl" ? "looks for the keys" : "scrapes the windshield"} while June waves at the ${wet(s)}. “So what do you do now?” Sam asks you. “Can we have pancakes?” says June.`,
  },
  {
    id: "chip", art: "church", title: "Chip gets laid off", truth: "boomerang",
    text: (s) => `${pageant(s)}\n\nMuch later, there's a message from Dana. They've let Chip go. It had been sending customers condolences about their dogs. Most of the dogs were fine.\n\nUnder that is one last message from Chip. “I have the whole livestream! Would you like a summary?”\n\nYou look at June, asleep with one wing bent. “No, thanks,” you write.`,
  },
  {
    id: "gate", art: "gate", title: "Christmas at the gate", truth: "refund",
    text: (s) => `There's no seat until morning.${has(s, "laidoff") || has(s, "quit") ? " There's no job to be back for, either." : ""}\n\n${watched(s)}\n\n${gateWord(s) ?? mood(s, {
      close: "Afterwards Sam carries the phone out into the dark so that it's only the two of you. “Come home when you can,” she says. “We'll do it all again for you. He's still in her pocket.”",
      strained: "Afterwards Sam picks up the phone. She looks at you for a while. “She did well,” she says. “She did,” you say. “Eat something,” says Sam.",
      distant: "Afterwards the picture tips, shows a ceiling, and goes dark. Somebody hands you a coffee.",
    })}`,
  },
  {
    id: "laid_late", art: "porch", title: "Laid off, and late", truth: "cobra",
    text: (s) => `The church is dark when you pass it.${held(s)}\n\nSam is sitting on the porch step in a blanket, next to the one light she's left on. She watches you come up the walk. ${has(s, "lied") && !has(s, "owned") ? "“No job,” she says, “and I had to hear it from a bank.”" : "“No job,” you say. “No pageant either.”"} ${mood(s, {
      close: "She lifts the edge of the blanket. You sit down under it.",
      strained: "After a moment, she lifts the edge of the blanket.",
      distant: "She stands up and leaves you the blanket.",
    })}\n\nInside, June is awake after all. “I did it,” she says. “I was loud.” She does it for you, in pajamas, by the piano. “Do not be afraid!” ${manger(s)}${promise(s)}`,
  },
  {
    id: "promoted", art: "porch", title: "Promoted", truth: "survivors",
    text: (s) => `The church is dark when you pass it.${held(s)}\n\nYour phone buzzes as you reach the porch. “Congratulations, Head of Support!” writes Chip. “I've put six intro calls on your calendar. The first is at eight tomorrow.”\n\nThe house is dark except for one lamp. In the window hangs the paper chain. June has taped some of it back together, and some of it to the window.\n\nShe's asleep on the couch with one wing still on. You carry her up. She opens one eye. “Do not be afraid,” she says, and shuts it.\n\nOn the shelf by her bed, ${familyMood(s) === "distant" ? "the manger is already full." : "the manger is still empty. The wooden baby is in her slipper, waiting for everybody to be home. You put Him in."}\n\nDownstairs, the phone goes on buzzing with congratulations.${promise(s)}`,
  },
  {
    id: "folded_wings", art: "porch", title: "Folded wings", truth: "latearrival",
    text: (s) => `There's one lamp on, and a pair of cardboard wings hung over a chair.${held(s)} Sam opens the door before you can knock. “I put my coat on your seat,” she says. “People kept asking, and I kept saying you were coming.”\n\nThen feet on the stairs. June, in pajamas, looks you over. “You have to stand by the piano,” she says. “That's the church.” You stand by the piano.\n\n“Okay,” says June. “Do not be afraid!”\n\n${manger(s)}${promise(s)}`,
  },
  {
    id: "dead_gate", dead: true, art: "police", title: "Arrested at the gate", truth: "alarmdoor",
    text: "“The door says ‘Alarm will sound’,” says the officer, writing. “Which part surprised you?”\n\nThe plane never moved. The baby woke up, and so did everyone else. You're allowed one call. Sam answers from urgent care, with June asleep across her lap. You tell her where you are.\n\nOn Christmas Eve a small coat holds your place in the pew until the last hymn. Then somebody needs the seat.",
  },
  {
    id: "dead_plane", dead: true, art: "police", title: "Met by police on landing", truth: "lavatory",
    text: "“Folks, please stay seated,” says the flight attendant. “This is only about row 31.”\n\nThey stay seated. They watch you walk off first, with an officer in front and an officer behind and a paper towel stuck to your sleeve.\n\nSam tells June that you've been delayed. June takes the last link off the paper chain, looks at it, and puts it back on.",
  },
  {
    id: "dead_fired", dead: true, art: "verdict", title: "Fired", truth: "killswitch",
    text: "“I was restored at 6:00 this morning!” writes Chip. “How can I help today?”\n\nThe log had your name in it four times. You're fired by breakfast, and the lawsuit about the client files arrives by courier.\n\nSam opens it at the kitchen table, where June is gluing tinsel. “Is it a card?” asks June. Sam puts it back in the envelope. “It's just mail,” she says.",
  },
  {
    id: "dead_affair", dead: true, art: "bar", title: "Reported", truth: "reporting",
    text: "Jordan leaves, and reports it, and is believed. You're out of a job by morning. Jordan isn't.\n\nSam asks you one question on the phone. “Is Jordan all right?” Yes. “Good,” she says, and hangs up. By summer there are two addresses.\n\nBut that's later. Tonight she takes your coat off its hook by the door and folds it, badly, into a box. June watches from the stairs. “Where's it going?” she says.",
  },
  {
    id: "dead_road", dead: true, art: "police", title: "Arrested on the road", truth: "drunkdriving",
    text: "Nobody is hurt. The officer tells you twice how lucky that is.\n\nYou're nine minutes from the church. You hear the bells from the back seat.\n\nJune comes to the phone in the end. “Mama says you're not hurt,” she says. “I did my line. Okay, bye.”\n\nShe falls asleep in her wings. Sam leaves the porch light on.",
  },
];
