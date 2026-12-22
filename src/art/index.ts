import type { Backdrop, Home } from "../core/types";
import { type Art, svg, weather } from "./poster";

const files = import.meta.glob<{ art: Record<string, Art> }>("./scenes/*.ts", { eager: true });
const draw: Record<string, Art> = Object.assign({}, ...Object.values(files).map((f) => f.art));

/** What each picture shows, for people who can't see it (R-61). */
export const ALT: Record<Backdrop, string> = {
  apartment: "A small rented apartment in San Francisco at night. A laptop glows with Chip, a friendly little screen with a face.",
  map: "A map of the United States with flight paths home from San Francisco through Chicago and Detroit.",
  manger: "June's toy stable, with an ox, a donkey and an empty manger. June lies awake beside it, holding her sore ear.",
  sfo: "San Francisco airport: a bright glass terminal with the bay and hills outside.",
  "sfo-calls": "You at San Francisco airport with two calls at once: June in her angel wings on your phone, and Chip on your laptop.",
  cabin: "Inside a full airplane, somewhere over the middle of the country.",
  ord: "The walkway tunnel at Chicago O'Hare, under waves of colored neon.",
  dtw: "Detroit airport's long concourse, with the red tram passing overhead.",
  stranded: "An airport gate at night in heavy snow. A couple and their newborn, on a bed made of coats.",
  "waiting-room": "An urgent care waiting room. Sam on a plastic chair, June asleep across her lap, the angel wings on the next seat.",
  verdict: "You alone at a dark airport window, lit by your screen.",
  floor: "The airport at night. Stranded travelers share coats and food on the floor.",
  bar: "A quiet hotel bar late at night.",
  atl: "Atlanta's airport train, the Plane Train, busy with travelers.",
  buf: "Buffalo airport under falling snow, with its curved roof and a snow plow.",
  tvc: "Traverse City's airport, like a lodge, with a stone chimney and a fire.",
  gate: "A crowd of stranded travelers at the gate, gathered around one small phone.",
  church: "The church pageant: kings, shepherds, sheep, Mary, Joseph, and June in a row of angels.",
  pew: "You and Sam side by side in a pew, watching the children around the manger.",
  porch: "Your front porch at night, with one lamp on inside and a paper chain in the window.",
  police: "Red and blue police lights in the dark.",
};
export const PICTURES = Object.keys(draw);

/** The finished picture as SVG. It never snows at home in Atlanta. */
export function picture(name: Backdrop, home: Home): string {
  weather.snow = home !== "atl";
  return svg(draw[name](), ALT[name]);
}
