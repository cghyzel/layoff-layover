import { GOOD_ENDINGS, has, val } from "../core/engine";
import type { State } from "../core/types";
import { story } from "../story";
import { type Fact, facts } from "../story/facts";
import { AIRLINES, CITY } from "../story/network";

export const madeIt = (s: State) => GOOD_ENDINGS.includes(s.scene);
const times = (n: number) => (n === 1 ? "once" : `${n} times`);
export const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

function work(s: State): string {
  if (has(s, "quit")) return "Resigned";
  if (has(s, "laidoff")) return "Laid off";
  return s.scene === "promoted" ? "Promoted" : "Still employed";
}

/** R-56: plain text for messages; the game's address comes last. */
export function shareText(s: State, url: string): string {
  const went = s.rewinds ? ` Went back ${times(s.rewinds)}.` : "";
  const trip = madeIt(s) ? `Home to ${CITY[s.home]} in time for the pageant.` : `Didn't get home to ${CITY[s.home]} in time for the pageant.`;
  return `Layoff Layover: “${val(story.endings[s.scene].title, s)}”\n${trip} ${work(s)}, ${dollars(s.money)} left.${went}\n${url}`;
}

/** R-21: the true story that belongs to this ending. */
export const endingTruth = (s: State): Fact => facts.find((f) => f.id === story.endings[s.scene].truth)!;

/** R-21: the other true stories this player met on the way. */
export const tripFacts = (s: State): Fact[] => facts.filter((f) => s.facts.includes(f.id) && f.id !== story.endings[s.scene].truth);

/** R-25 */
export const DISCLAIMER = `The airlines are invented, but they fly real routes: ${Object.values(AIRLINES)
  .map((a) => `${a.name} stands in for ${a.real}`).join(", ")}, and Phantom Air for Spirit Airlines. The storm, the people and everything they say are made up, and so is Brightsprocket.`;
