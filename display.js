/** Every character set in the heading font: what is in h1 to h3. */
export function inDisplay(htmls) {
  const text = htmls.flatMap((h) => [...h.matchAll(/<h([1-3])[^>]*>(.*?)<\/h\1>/gs)].map((m) => m[2].replace(/<[^>]+>/g, "")));
  return new Set(text.join("").replace(/\s/g, ""));
}
