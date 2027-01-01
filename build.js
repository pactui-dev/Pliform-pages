/** Makes the website in dist/: plain HTML, CSS and a little JavaScript. Nothing has to be installed for it. */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { layout } from "./src/layout.js";
import { download } from "./src/pages/download.js";
import { home } from "./src/pages/home.js";
import { missing } from "./src/pages/missing.js";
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
cpSync(`${src}site.css`, `${dist}site.css`);
for (const [file, html] of pages) writeFileSync(dist + file, html);
console.log(`dist/: ${pages.map(([f]) => f).join(", ")}`);
