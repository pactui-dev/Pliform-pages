import { scenes } from "./src/public/demo-view.js";

/** Every character set in the heading font: what is in h1 to h3, and what the demonstration puts there later. */
export function inDisplay(htmls) {
  const text = htmls.flatMap((h) => [...h.matchAll(/<h([1-3])[^>]*>(.*?)<\/h\1>/gs)].map((m) => m[2].replace(/<[^>]+>/g, "")));
  return new Set([...text, ...scenes.flatMap((s) => [s.name, `「${s.say}」`])].join("").replace(/\s/g, ""));
}
