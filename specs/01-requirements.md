# 01 — Requirements

EARS form. Each requirement has a stable ID; tests are named `R-xx: …`, and anything a test can't judge is in
`manual-checks.md`. Do not renumber or reuse IDs.

## Story
- **R-01** THE GAME SHALL let the player choose home: Atlanta, Buffalo or Traverse City.
- **R-02** Every playthrough that reaches a full-length ending SHALL take an estimated 8 to 12 minutes, at 230 words a
  minute plus 6 seconds a choice.
- **R-03** THE GAME SHALL have exactly 8 full-length endings and 5 dead ends, all reachable.
- **R-04** The good ending SHALL be making it to the church Christmas pageant; it SHALL be reachable from all three
  homes, both employed and laid off.
- **R-05** THE GAME SHALL always offer at least one choice the player can afford.
- **R-06** WHEN job security is below 50 as the layoff list is finalised, THE GAME SHALL lay the player off and continue.
- **R-07** WHEN spirits reach 0, THE GAME SHALL put the player to sleep, restore some spirits and cost them a flight.
- **R-08** THE GAME SHALL disable any choice that costs more money than the player has, and show its price.

- **R-14** THE GAME SHALL track how things stand with the player's family, and every ending SHALL read differently
  when the family is close, strained or distant. IF the player promised June and misses the pageant, THEN Sam SHALL
  remember it and June SHALL have forgiven and forgotten it.
- **R-15** Sam or June SHALL call in every act, and at least three calls SHALL compete directly with work, money or rest.
- **R-16** Sam SHALL be a person with her own bad week, never a nag or a prize; June SHALL never be in real danger.
- **R-17** Every ending SHALL open on a scene that shows whether the player made the pageant, before anything about work or money. No
  ending that misses it SHALL be presented as a win, including a promotion.
- **R-18** WHILE spirits are 65 or more, THE GAME SHALL offer extra choices where a calm and kind
  answer brings better luck. They SHALL appear in every act from the airport on.
- **R-19** Every choice that raises job security SHALL lower family or spirits, except sending Chip instead.
- **R-28** THE GAME SHALL NOT show family, spirits or job security as bars, numbers or arrows during play. Money SHALL be
  shown, because choices have prices.
- **R-29** THE GAME SHALL NOT label choices as earned or show a table of results after an ending.
- **R-26** Being optimistic SHALL never mean brushing Sam off: cheerfulness that ignores what she says SHALL cost family.
- **R-27** Every act SHALL carry the Incarnation as a motif, on every path through that act, as listed in
  `02-design.md`. It SHALL be shown through images and events, stated openly only in the pageant, and never used as a
  punchline.

## Dead ends
- **R-10** A dead end SHALL only follow two reckless choices in a row: one that opens a warning, and one that ignores it.
- **R-11** Every warning SHALL offer a way to back out that continues the story.
- **R-12** WHEN a dead end is reached, THE GAME SHALL offer "go back to that choice", restoring the state from before the
  first reckless choice, and "start over".
- **R-13** THE GAME SHALL count how often the player went back and include it in the shared text.

## Truth
- **R-20** THE GAME SHALL list every real-world event used, with an explanation, an `https` source and the date checked.
- **R-21** THE GAME SHALL show, after each ending, a true story that belongs to that ending alone. The facts behind other
  events the player met SHALL be folded away beneath it.
- **R-22** Every flight in the game SHALL be a route in `src/story/network.ts`, flown year-round by the real airline its
  invented airline stands in for.
- **R-23** Hubs in `network.ts` SHALL match the real airlines' hubs.
- **R-24** Story text SHALL use only invented airline names; real ones appear only in the notes.
- **R-25** THE GAME SHALL say in its notes which real airline each invented one stands in for, and that the storm,
  staff and conversations are made up.

## Cities
- **R-30** Every airport on a route SHALL have its own backdrop, based on real photos listed in `art-references.md`.
- **R-32** Story text SHALL be plain: Chip never talks about its own feelings, June sounds like a four-year-old, locals
  are busy with their own lives, and no line explains what the scene means.
- **R-34** THE GAME SHALL show what the player's choices led to: Dana's message SHALL depend on the page they sent, the
  morning on how they rebooked, and the endings on what they did to Sam and June. June never holds it against them.
  Two games in a row SHALL have different strangers and details.
- **R-35** Times, places and belongings SHALL stay consistent: a player who has landed is never stranded again, and one
  who rents a car keeps it.
- **R-36** Putting family first SHALL reach the pageant more often than putting work first. IF the player put work first
  at least three times and kept the job, THEN they SHALL arrive after June's line; June SHALL still come to them.
- **R-33** THE GAME SHALL trust an adult player: no difficulty hints, no common knowledge explained, no choice label that
  judges the choice, and no note that gives advice. Prices, deadlines and unusual rules are given once.
- **R-31** Every city SHALL have a scene with a local character and at least two cultural details.

## Tone
- **R-40** Text and art SHALL stay PG-13: mild language, no nudity, sexual scenes or graphic violence. The affair is
  implied, off-screen and treated as misconduct.
- **R-41** The start screen SHALL carry a short PG-13 note.

## Playing
- **R-50** WHILE the viewport is 360px wide, THE GAME SHALL show everything without sideways scrolling.
- **R-51** Every button SHALL be at least 48px tall, and nothing SHALL need hover.
- **R-52** THE GAME SHALL keep clear of phone notches and home indicators.
- **R-53** THE GAME SHALL save after every choice and restore the same scene after a reload.
- **R-54** IF saved data is missing, corrupt or from another version, THEN THE GAME SHALL start fresh without crashing.
- **R-55** THE GAME SHALL remember which endings the player has found and show the count, without naming the others.
- **R-57** WHERE the player has found an ending, THE GAME SHALL let them open it again from the start screen and from any
  ending, as it went on their latest trip there, without touching a game in progress.
- **R-56** WHEN the story ends, THE GAME SHALL offer a shareable result that ends with the game's address, and fall back
  to text to copy by hand.
- **R-58** The angel's words SHALL be those of Luke 2:10, and the pastor's those of Matthew 1:23, in the New King James
  Version.

## Accessibility
- **R-60** THE GAME SHALL be playable with only a keyboard, with visible focus; number keys pick choices.
- **R-61** Every backdrop SHALL have a text description, and new scenes SHALL move focus to the story text.
- **R-62** Body text SHALL meet WCAG AA contrast in light and dark themes.
- **R-63** WHILE the visitor prefers reduced motion, THE GAME SHALL not animate.

## Hosting
- **R-70** THE GAME SHALL be a static site on GitHub Pages with no tracking, accounts or requests to other servers.
- **R-71** The page SHALL have a title, description, favicon and Open Graph tags.
