// node scripts/images.mjs → public/og.png and public/favicon.svg, drawn with the game's own art.
import { mkdirSync, writeFileSync } from "node:fs";
import { build } from "esbuild";
import sharp from "sharp";

const out = await build({
  stdin: { contents: `export { art } from "./src/art/scenes/pageant.ts"; export { chip, svg } from "./src/art/poster.ts";`, resolveDir: process.cwd() },
  bundle: true, write: false, format: "esm",
});
const { art, chip, svg } = await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
mkdirSync("public", { recursive: true });
await sharp(Buffer.from(svg(art.church()).replace("0 0 320 180", "6 10 308 161.7")), { density: 288 }).resize(1200, 630, { fit: "cover" }).png({ palette: true }).toFile("public/og.png");
writeFileSync("public/favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -32 48 48">${chip(0, 0)}</svg>\n`);
