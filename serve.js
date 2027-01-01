/** dist/ on this computer, with the addresses Cloudflare gives it: node serve.js [port] */
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("dist/", import.meta.url));
const port = Number(process.argv[2] ?? 4320);
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const name = path.endsWith("/") ? `${path}index.html` : extname(path) ? path : `${path}.html`;
  const file = normalize(join(dist, name));
  const found = file.startsWith(dist.replace(/[\\/]$/, "") + sep) && existsSync(file);
  res.writeHead(found ? 200 : 404, { "content-type": TYPES[extname(found ? file : ".html")] ?? "application/octet-stream" });
  res.end(readFileSync(found ? file : join(dist, "404.html")));
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}/`));
