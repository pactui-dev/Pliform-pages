/** Makes the website in dist/: plain HTML, CSS and a little JavaScript. Nothing has to be installed for it. */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { filmCss } from "./src/film.js";
import { layout } from "./src/layout.js";
import { download } from "./src/pages/download.js";
import { home } from "./src/pages/home.js";
import { missing } from "./src/pages/missing.js";
import { mosaic } from "./src/public/mosaic.js";
import { inDisplay } from "./display.js";

const src = fileURLToPath(new URL("src/", import.meta.url));
const dist = fileURLToPath(new URL("dist/", import.meta.url));

const pages = [home, download, missing].map((p) => [p.file, layout(p)]);

const has = new Set(readFileSync(`${src}fonts/display.txt`, "utf8"));
const lacks = [...inDisplay(pages.map(([, html]) => html))].filter((c) => !has.has(c));
if (lacks.length && !process.argv.includes("--any-font")) throw new Error(`The heading font lacks ${lacks.join("")}. Run: npm run fonts`);

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
cpSync(`${src}fonts`, `${dist}fonts`, { recursive: true, filter: (f) => !f.endsWith(".txt") });
cpSync(`${src}public`, dist, { recursive: true });
writeFileSync(`${dist}site.css`, `${readFileSync(`${src}site.css`, "utf8")}\n${filmCss()}`);
for (const [name, dark] of [["mosaic", false], ["mosaic-dark", true]]) writeFileSync(`${dist}${name}.svg`, mosaic(dark));
for (const [file, html] of pages) writeFileSync(dist + file, html);
console.log(`dist/: ${pages.map(([f]) => f).join(", ")}`);
