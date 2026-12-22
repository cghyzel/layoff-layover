import "./style.css";
import { picture } from "./art";
import { choose, goBack, newGame, val, visibleChoices } from "./core/engine";
import type { Backdrop, Home, State } from "./core/types";
import { browserStore, load, save } from "./storage";
import { story } from "./story";
import type { Fact } from "./story/facts";
import { CITY } from "./story/network";
import { keep, recall } from "./ui/album";
import { $, fill, h } from "./ui/dom";
import { DISCLAIMER, dollars, endingTruth, shareText, tripFacts } from "./ui/results";
import { browserShareEnv, shareOrCopy } from "./ui/share";

const store = browserStore();
const saved = load(store);
const found = saved.found;
let album = saved.album;
let state = saved.state;
/** When the current page appeared, so a double tap can't also answer the next scene. */
let shownAt = 0;

const app = $("#app");
const TOTAL = Object.keys(story.endings).length;
const HOMES: Home[] = ["atl", "buf", "tvc"];

function show(next: State) {
  state = next;
  if (story.endings[next.scene]) {
    if (!found.includes(next.scene)) found.push(next.scene);
    album = keep(album, next);
  }
  save(store, { state, found, album });
  play(next);
}

/** Put a new page on screen, at the top, with focus on its first words (R-61). */
function page(focus: HTMLElement | null, ...children: Node[]) {
  fill(app, ...children);
  shownAt = performance.now();
  scrollTo(0, 0);
  focus?.focus({ preventScroll: true });
}

function art(name: Backdrop, home: Home) {
  const box = h("div", { class: "art" });
  box.innerHTML = picture(name, home);
  return box;
}
const paragraphs = (text: string) => text.split("\n\n").map((p) => h("p", {}, p));
const button = (cls: string, label: string, onclick: () => void) => h("button", { class: cls, type: "button", onclick }, label);

const endingsButton = () => (found.length ? button("secondary wide", `Your endings: ${found.length} of ${TOTAL}`, () => { if (!tooSoon()) gallery(); }) : null);

/** R-57: every ending found so far, to open again. The others are only counted (R-55). */
function gallery(from?: string) {
  const title = h("h1", { tabindex: "-1" }, "Your endings");
  const left = TOTAL - found.length;
  const cards = Object.keys(story.endings).filter((id) => found.includes(id)).map((id) => {
    const s = trip(id), e = story.endings[id];
    const thumb = art(val(e.art, s), s.home);
    thumb.setAttribute("aria-hidden", "true");
    return h("button", { class: "choice ending", type: "button", "data-ending": id, onclick: () => { if (!tooSoon()) revisit(id); } },
      thumb,
      h("span", {}, h("b", {}, val(e.title, s)), h("span", { class: "small" }, e.dead ? "Dead end" : CITY[s.home])));
  });
  page(title,
    h("header", { class: "bar" }, h("span", {}, `${found.length} of ${TOTAL} found`), button("menu", "Menu", () => start(true))),
    h("main", {}, title, h("div", { class: "choices" }, ...cards), left > 0 && h("p", { class: "small after" }, `${left} more to find.`)));
  // Coming back from an ending, pick up where you were in the list.
  const card = from && app.querySelector<HTMLElement>(`[data-ending="${from}"]`);
  if (card) {
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: "center" });
  }
}
const trip = (id: string) => recall(album, id, state?.home ?? "buf");

/** An ending from an earlier trip, as it went. The game in progress isn't touched. */
function revisit(id: string) {
  if (state?.scene === id) return play(state);
  const s = trip(id), e = story.endings[id];
  const title = h("h1", { tabindex: "-1" }, val(e.title, s));
  const back = () => gallery(id);
  const said = h("div", { class: "said", role: "status" });
  page(title,
    h("header", { class: "bar" }, h("span", {}, e.dead ? "Dead end" : CITY[s.home]), button("menu", "All endings", back)),
    h("main", {},
      art(val(e.art, s), s.home),
      h("p", { class: "time" }, e.dead ? "Dead end" : "The end"),
      title,
      ...paragraphs(val(e.text, s)),
      h("div", { class: "actions" }, button("primary", "Back to your endings", back), !e.dead && album[id] && button("secondary", "Share this ending", () => void send(s, said))),
      said,
      trueStories(s)));
}

function start(focus = false) {
  const unfinished = state && !story.endings[state.scene] ? state : null;
  const title = h("h1", { tabindex: "-1" }, "Layoff Layover");
  page(focus ? title : null,
    h("main", {},
      art("manger", "buf"),
      title,
      h("p", { class: "lead" }, "It's December 22, 2026, and you're at work in San Francisco. Your daughter is an angel in the church pageant at six on Christmas Eve."),
      unfinished && button("primary", `Continue your trip to ${CITY[unfinished.home]}`, () => play(unfinished)),
      h("h2", {}, unfinished ? "New game. Where's home?" : "Where's home?"),
      h("div", { class: "choices" }, ...HOMES.map((home, i) =>
        h("button", { class: "choice", type: "button", "data-key": i + 1, onclick: () => begin(home) },
          h("span", { class: "key", "aria-hidden": "true" }, String(i + 1)),
          h("b", {}, CITY[home])))),
      h("p", { class: "small after" }, "About 10 minutes. Rated PG-13."),
      endingsButton()));
}

function begin(home: Home) {
  if (tooSoon()) return;
  show(newGame(home, state ? state.seed + 1 : Math.floor(Math.random() * 2 ** 31), story)); // Next seed, next details (R-34).
}
const tooSoon = () => performance.now() - shownAt < 300;

/** Only money is shown: family, spirits and job are felt through the story, not measured on screen (R-28). */
const topBar = (s: State) => h("header", { class: "bar" },
  h("span", {}, "Money ", h("span", { class: "cash" }, dollars(s.money))),
  button("menu", "Menu", () => start(true)));

function play(s: State) {
  const ending = story.endings[s.scene];
  const scene = story.scenes[s.scene];
  const now = ending ?? scene;
  const outcome = s.outcome ? h("p", { class: "outcome", tabindex: "-1" }, s.outcome) : null;
  const title = h("h1", { tabindex: "-1" }, val(now.title, s));
  page(outcome ?? title,
    topBar(s),
    h("main", {},
      outcome,
      art(val(now.art, s), s.home),
      h("p", { class: "time" }, ending ? (ending.dead ? "Dead end" : "The end") : val(scene.time, s)),
      title,
      ...paragraphs(val(now.text, s)),
      ...(ending ? finish(s) : [choices(s)])));
}

const price = (n: number) => (Number.isInteger(n) ? dollars(n) : `$${n.toFixed(2)}`);

function choices(s: State) {
  return h("div", { class: "choices" }, ...visibleChoices(s, story).map(({ choice, cost, affordable }, i) =>
    h("button", { class: "choice", type: "button", disabled: !affordable, "data-key": i + 1, onclick: () => pick(choice.id) },
      h("span", { class: "key", "aria-hidden": "true" }, String(i + 1)),
      h("span", {},
        val(choice.label, s),
        cost > 0 && h("span", { class: "price" }, ` ${price(cost)}${affordable ? "" : " (more than you have)"}`)))));
}

function pick(id: string) {
  if (!state || tooSoon()) return;
  show(choose(state, id, story));
}

const link = (to: { source: string; url: string }) => h("a", { href: to.url, target: "_blank", rel: "noopener noreferrer" }, to.source);

const note = (f: Fact) => h("div", { class: "fact" },
  h("h3", {}, f.title), h("p", {}, f.text),
  h("p", { class: "small" }, link(f), f.also && " and ", f.also && link(f.also), `, checked ${f.checked}`));

/** R-21 */
function trueStories(s: State) {
  const onTheWay = tripFacts(s);
  return h("section", { class: "notes" },
    h("h2", {}, "What really happened"),
    note(endingTruth(s)),
    onTheWay.length > 0 && h("details", {}, h("summary", {}, "More true stories from your trip"), ...onTheWay.map(note)),
    h("p", { class: "small after" }, DISCLAIMER));
}

function finish(s: State): (HTMLElement | null)[] {
  const again = button("secondary", "Start over", () => start(true));
  const notes = trueStories(s);
  if (story.endings[s.scene].dead) {
    return [h("div", { class: "actions" }, button("primary", "Go back to that choice", () => show(goBack(s))), again), endingsButton(), notes];
  }
  const said = h("div", { class: "said", role: "status" });
  again.textContent = "Play again";
  return [
    h("div", { class: "actions" }, button("primary", "Share your ending", () => void send(s, said)), again),
    said, endingsButton(), notes];
}

async function send(s: State, said: HTMLElement) {
  const text = shareText(s, location.origin + location.pathname);
  const outcome = await shareOrCopy(text, browserShareEnv(app));
  if (outcome === "copied") fill(said, h("p", {}, "Copied."));
  else if (outcome === "manual") {
    const box = h("textarea", { readonly: true, rows: 5, "aria-label": "Your result, to copy" });
    box.value = text;
    fill(said, h("p", {}, "Couldn't copy. Here's the text:"), box);
    box.focus();
    box.select();
  } else fill(said);
}

addEventListener("keydown", (e) => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || !/^[1-9]$/.test(e.key)) return;
  document.querySelector<HTMLButtonElement>(`button[data-key="${e.key}"]`)?.click();
});

// R-53: a reload brings back the same scene or ending.
if (state) play(state);
else start();
