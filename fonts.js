/**
 * Makes src/fonts/display.woff2: Noto Serif TC with only the characters the headings use, because the whole font is
 * 16 MB. Run it after changing a heading; the build says when it is needed. The font is under the SIL Open Font License.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import subset from "subset-font";
import { inDisplay } from "./display.js";

const FROM = "https://raw.githubusercontent.com/google/fonts/main/ofl/notoseriftc/";
execFileSync(process.execPath, ["build.js", "--any-font"], { stdio: "inherit" });
const text = [...inDisplay(["index", "download", "404"].map((f) => readFileSync(`dist/${f}.html`, "utf8")))].sort().join("");
// curl, because fetch in Node does not use a proxy by itself.
const font = execFileSync("curl", ["-fsSL", `${FROM}NotoSerifTC%5Bwght%5D.ttf`], { maxBuffer: 64 << 20 });
writeFileSync("src/fonts/display.woff2", await subset(font, text, { targetFormat: "woff2", variationAxes: { wght: 500 } }));
writeFileSync("src/fonts/OFL.md", execFileSync("curl", ["-fsSL", `${FROM}OFL.txt`]));
writeFileSync("src/fonts/display.txt", text);
console.log(`${text.length} characters`);
