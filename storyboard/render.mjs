// node storyboard/render.mjs <scene-id>  → storyboard/preview/<scene-id>--<art>.png, and validates the panel JSON.
import { build } from "esbuild";
import { mkdirSync, readFileSync } from "node:fs";
import sharp from "sharp";

const id = process.argv[2];
const out = await build({
  stdin: { contents: `export { art } from "./src/art/scenes/${id}.ts"; export { svg } from "./src/art/cartoon.ts";`, resolveDir: process.cwd() },
  bundle: true, write: false, format: "esm",
});
const { art, svg } = await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
mkdirSync("storyboard/preview", { recursive: true });
for (const [name, draw] of Object.entries(art)) {
  const file = `storyboard/preview/${id}--${name}.png`;
  const markup = draw();
  if (/NaN|undefined/.test(markup)) throw new Error(`${name} has NaN or undefined in its SVG`);
  await sharp(Buffer.from(svg(markup)), { density: 216 }).resize(960, 540).png().toFile(file);
  console.log("wrote", file);
}
const p = JSON.parse(readFileSync(`storyboard/panels/${id}.json`, "utf8"));
const need = ["id", "act", "title", "time", "beat", "lines", "family", "motif", "callbacks", "decisions", "question"];
const missing = need.filter((k) => !(k in p));
if (missing.length) throw new Error("panel is missing " + missing.join(", "));
for (const d of p.decisions) for (const o of d.options) {
  if (!["normal", "earned", "reckless"].includes(o.kind)) throw new Error("bad kind in " + o.label);
  for (const m of Object.keys(o.fx)) if (!["family", "spirits", "job", "money", "time"].includes(m)) throw new Error("bad meter " + m);
}
console.log("panel ok");
