import { familyMood, has } from "../core/engine";
import type { Ending, State } from "../core/types";

type Lines = { close: string; strained: string; distant: string };
const mood = (s: State, l: Lines) => l[familyMood(s)];
const wet = (s: State) => (s.home === "atl" ? "rain" : "snow");

/** The shared scene of every good ending (R-04, R-17). */
const pageant = (s: State) =>
  `You made it.\n\nYou slide into a pew in yesterday's clothes, with ${wet(s)} on your coat. ${mood(s, {
    close: "“You're soaked,” whispers Sam, and leans on you anyway.",
    strained: "“You're soaked,” whispers Sam. She doesn't look at you. She takes your hand.",
    distant: "“You're soaked,” whispers Sam, and moves her bag so there's room.",
  })}\n\nThe whole Sunday school is up there: three kings in bath towels, shepherds, two sheep who aren't speaking, and a row of angels. June, in the middle, is searching the pews. She gets to yours, and stops.\n\n“FEAR NOT!” she shouts. The shepherds, who had been fine, jump.\n\nMary, who is seven, puts the baby in the manger by one foot. The pastor reads it out. “And they shall call His name Emmanuel, which means, God with us.” It smells of candles and wet wool.\n\nDuring the last hymn June comes down the aisle, sideways, because of the wings, and takes the wooden baby out of her pocket. “You came,” she says. “You can hold Him till we get home.”`;

/** Late, and home: June keeps nothing against you; Sam remembers (owner's decision). */
const promise = (s: State) =>
  has(s, "promised")
    ? mood(s, {
      close: "\n\n“You promised her, you know,” says Sam, later, on the stairs. “She's forgotten already. She had a wonderful night.” She leans her head on your arm. “I'll need till about Tuesday.”",
      strained: "\n\n“You promised her,” says Sam, later, on the stairs. “She's forgotten already. She's decided it was the weather's fault.” She turns off the light. “I'm too tired to do this tonight.”",
      distant: "\n\n“You promised her,” says Sam, later, from the other end of the hall. “She's forgotten. I haven't.” She goes to bed.",
    })
    : mood(s, {
      close: "\n\nLater, Sam puts her cold feet on you, on purpose. “Next year,” she says. “Next year,” you say.",
      strained: "\n\nLater, Sam hands you half a cookie that was meant for Santa. She eats the other half standing up.",
      distant: "\n\nLater, Sam says there's a blanket on the couch. She has already put a pillow with it.",
    });

const manger = (s: State) =>
  familyMood(s) === "distant"
    ? "On the shelf by her bed, the manger is already full. She did it without you. “It got late,” says June."
    : "Then she remembers, and runs, and comes back with her slipper. The wooden baby is in it. “I said we have to wait till everybody's home.” You put Him in together.";

export const endings: Ending[] = [
  {
    id: "front_row", art: "church", title: "Front row", truth: "holiday",
    text: (s) => `${pageant(s)}\n\nIn your coat, your phone starts to buzz. It's Dana. It buzzes all the way through “Silent Night”, and gives up. You find it on Saturday.`,
  },
  {
    id: "laid_landed", art: "pew", title: "Laid off, and home", truth: "ailayoffs",
    text: (s) => `${pageant(s)}\n\n${has(s, "lied") ? "“We'll talk about the bank thing,” Sam whispers. “Not here.” " : ""}Someone goes along putting out the candles, one by one. June is asleep on you by the third. You stay where you are until the last one's out.`,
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
    text: (s) => `You didn't make it. There's no seat until morning.\n\nThe picture is mostly the back of someone's hat. Then it steadies, and there they all are: kings, sheep, and a row of angels the size of your thumbnail. “Shh, everybody,” says a man you've never met. “Which one's yours?”\n\nYou point. She's searching the pews. You see her remember, and find the phone, and look straight into it.\n\n“FEAR NOT!”\n\nThe man claps. June waves at the wrong part of the phone.\n\n${mood(s, {
      close: "Afterwards Sam carries the phone out into the dark so that it's only the two of you. “Come home when you can,” she says. “We'll do it all again for you. He's still in her pocket.”",
      strained: "Afterwards Sam picks up the phone. She looks at you for a while. “She did well,” she says. “She did,” you say. “Eat something,” says Sam.",
      distant: "Afterwards the picture tips, shows a ceiling, and goes dark. Somebody hands you a coffee.",
    })}`,
  },
  {
    id: "laid_late", art: "porch", title: "Laid off, and late", truth: "cobra",
    text: (s) => `You missed it.\n\nSam is sitting on the porch step in a blanket, next to the one light she's left on. She watches you come up the walk. ${has(s, "lied") ? "“No job,” she says, “and I had to hear it from a bank.”" : "“No job,” you say. “No pageant either.”"} ${mood(s, {
      close: "She lifts the edge of the blanket. You sit down under it.",
      strained: "After a moment, she lifts the edge of the blanket.",
      distant: "She stands up and leaves you the blanket.",
    })}\n\nInside, June is awake after all. “I did it,” she says. “I was loud.” She does it for you, in pajamas, by the piano. “Fear not!” ${manger(s)}${promise(s)}`,
  },
  {
    id: "promoted", art: "porch", title: "Promoted", truth: "survivors",
    text: (s) => `You missed it.\n\nYour phone buzzes as you reach the porch. “Congratulations, Head of Support!” writes Chip. “I've put six intro calls on your calendar. The first is at eight tomorrow.”\n\nThe house is dark except for one lamp. In the window hangs the paper chain. June has taped some of it back together, and some of it to the window.\n\nShe's asleep on the couch with one wing still on. You carry her up. She opens one eye. “Fear not,” she says, and shuts it.\n\nOn the shelf by her bed, ${familyMood(s) === "distant" ? "the manger is already full." : "the manger is still empty. The wooden baby is in her slipper, waiting for everybody to be home. You put Him in."}\n\nDownstairs, the phone goes on buzzing with congratulations.${promise(s)}`,
  },
  {
    id: "folded_wings", art: "porch", title: "Folded wings", truth: "latearrival",
    text: (s) => `You missed it.\n\nThere's one lamp on, and a pair of cardboard wings hung over a chair. Sam opens the door before you can knock. “I put my coat on your seat,” she says. “People kept asking, and I kept saying you were coming.”\n\nThen feet on the stairs. June, in pajamas, looks you over. “You have to stand by the piano,” she says. “That's the church.” You stand by the piano.\n\n“Okay,” says June. “Fear not!”\n\n${manger(s)}${promise(s)}`,
  },
  {
    id: "dead_gate", dead: true, art: "police", title: "Arrested at the gate", truth: "alarmdoor",
    text: "“The door says ‘Alarm will sound’,” says the officer, writing. “Which part surprised you?”\n\nThe plane never moved. The baby woke up, and so did everyone else. You're allowed one call. Sam answers from urgent care, with June asleep across her lap. You tell her where you are.\n\nOn Christmas Eve a small coat holds your place in the pew until the last hymn. Then somebody needs the seat.",
  },
  {
    id: "dead_plane", dead: true, art: "police", title: "Met by police on landing", truth: "lavatory",
    text: "“Folks, please stay seated,” says the flight attendant. “This is only about row 31.”\n\nThey stay seated. They watch you walk off first, with an officer in front and an officer behind and a paper towel stuck to your sleeve.\n\nSam tells June that you've been delayed. She hates how easily it comes out. June takes the last link off the paper chain, looks at it, and puts it back on.",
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
    text: "Nobody is hurt. The officer tells you twice how lucky that is, and you can see him thinking of a time when it wasn't.\n\nYou're nine minutes from the church. You hear the bells from the back seat.\n\nJune comes to the phone in the end. “Mama says you're not hurt,” she says. “I did my line. Okay, bye.”\n\nShe falls asleep in her wings. Sam leaves the porch light on, because you'll need it whenever you get there.",
  },
];
