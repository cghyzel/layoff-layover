// node storyboard/build.mjs  → storyboard/storyboard.html, one self-contained page with a place for feedback.
import { build } from "esbuild";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const ORDER = [
  ["Act 1 · The night before", ["call-home", "booking"]],
  ["Act 2 · San Francisco", ["two-calls", "cabin"]],
  ["Act 3 · The storm", ["chicago", "detroit", "no-room", "urgent-care"]],
  ["Act 4 · The night watch", ["verdict", "night-watch"]],
  ["Act 5 · Christmas Eve", ["atlanta", "buffalo", "traverse-city", "pageant", "missed"]],
  ["Any time · Dead ends", ["dead-ends"]],
];
const ids = ORDER.flatMap(([, list]) => list).filter((id) => {
  const ok = existsSync(`storyboard/panels/${id}.json`) && existsSync(`src/art/scenes/${id}.ts`)
    && readFileSync(`src/art/scenes/${id}.ts`, "utf8").includes('"../cartoon"');
  if (!ok) console.log("missing:", id);
  return ok;
});
const out = await build({
  stdin: {
    contents: ids.map((id, i) => `import { art as a${i} } from "./src/art/scenes/${id}.ts";`).join("\n")
      + `\nexport { svg } from "./src/art/cartoon.ts"; export const arts = {${ids.map((id, i) => `"${id}": a${i}`).join(",")}};`,
    resolveDir: process.cwd(),
  },
  bundle: true, write: false, format: "esm",
});
const { arts, svg } = await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const NAMES = { family: "Family", spirits: "Spirits", job: "Job", money: "Money", time: "Flights slipped" };
const chip = ([k, v]) => `<span class="fx ${(k === "time" ? -v : v) > 0 ? "up" : "down"}">${NAMES[k]} ${v > 0 ? "+" : "−"}${k === "money" ? "$" : ""}${Math.abs(v)}</span>`;
const feedback = (key, name) => `
  <fieldset class="fb" data-key="${esc(key)}" data-name="${esc(name)}">
    <legend class="sr">Your feedback on ${esc(name)}</legend>
    <div class="picks">${["Keep", "Change", "Cut"].map((v) => `<label><input type="radio" name="${esc(key)}" value="${v}"><span>${v}</span></label>`).join("")}</div>
    <input class="note" type="text" aria-label="Note on ${esc(name)}" placeholder="What would you change?">
  </fieldset>`;

let num = 0;
const body = ORDER.map(([act, list], a) => `
<section class="act" id="act${a}">
  <h2>${esc(act)}</h2>
  ${list.filter((id) => ids.includes(id)).map((id) => {
    const p = JSON.parse(readFileSync(`storyboard/panels/${id}.json`, "utf8"));
    num++;
    return `<article id="${id}">
    <div class="art" data-count="${Object.keys(arts[id]).length}">${Object.entries(arts[id]).map(([name, draw]) => svg(draw(), `${p.title}: ${name}`)).join("")}</div>
    <div class="text">
      <p class="time">${num} · ${esc(p.time)}</p>
      <h3>${esc(p.title)}</h3>
      ${p.changed ? `<p class="changed"><b>Changed:</b> ${esc(p.changed)}</p>` : ""}
      <p class="beat">${esc(p.beat)}</p>
      ${p.lines.map((l) => `<p class="line"><b>${esc(l.who)}</b> ${esc(l.line)}</p>`).join("")}
      <dl>
        ${p.family ? `<dt>Sam and June</dt><dd>${esc(p.family)}</dd>` : ""}
        ${p.motif ? `<dt>Incarnation</dt><dd>${esc(p.motif)}</dd>` : ""}
        ${p.callbacks ? `<dt>Connects to</dt><dd>${esc(p.callbacks)}</dd>` : ""}
      </dl>
      <h4>This scene</h4>
      ${feedback(`${id}`, `${p.title} (scene)`)}
      <label class="ask"><span>Question for you: ${esc(p.question)}</span>
        <textarea rows="2" data-key="${id}?" data-name="${esc(p.title)}: ${esc(p.question)}"></textarea></label>
    </div>
    <div class="decisions">
      ${p.decisions.map((d, i) => `<div class="decision">
        <h4>Decision: ${esc(d.prompt)}</h4>
        <ul>${d.options.map((o) => `<li class="${o.kind}">
          <span class="label">${esc(o.label)}${o.kind === "earned" ? ` <em>earned</em>` : o.kind === "reckless" ? ` <em>reckless</em>` : ""}</span>
          <span class="leads">${esc(o.leads)}</span>
          ${Object.entries(o.fx).filter(([, v]) => v).length ? `<span class="fxs">${Object.entries(o.fx).filter(([, v]) => v).map(chip).join("")}</span>` : ""}
        </li>`).join("")}</ul>
        ${feedback(`${id}.${i + 1}`, `${p.title}, decision: ${d.prompt}`)}
      </div>`).join("")}
    </div>
  </article>`;
  }).join("")}
</section>`).join("");

const html = readFileSync("storyboard/template.html", "utf8")
  .replace("<!--NAV-->", ORDER.map(([act], a) => `<a href="#act${a}">${esc(act.split(" · ")[0])}</a>`).join(""))
  .replace("<!--BODY-->", () => body);
writeFileSync("storyboard/storyboard.html", html);
console.log(`built ${ids.length} of ${ORDER.flatMap(([, l]) => l).length} scenes, ${Math.round(html.length / 1024)} KB`);
