/** Scrolling moves the film on: the screen stays where it is, and each scene plays when its turn comes. */
import { SIZE, middle, pick, tones } from "./mosaic.js";

const root = document.documentElement;
const film = document.querySelector(".film");
const screen = film.querySelector(".screen");
const scenes = [...film.querySelectorAll(".scene")];
const steps = [...film.querySelectorAll("[data-step]")];
const last = scenes.length - 1;
const calm = matchMedia("(prefers-reduced-motion: reduce), (max-height: 479px)");
const night = matchMedia("(prefers-color-scheme: dark)");

const live = scenes[0].querySelector(".stage").cloneNode(true);
live.classList.add("live");
screen.append(live);
const canvas = Object.assign(document.createElement("canvas"), { className: "mosaic" });
canvas.setAttribute("aria-hidden", "true");
screen.prepend(canvas);

let now = -1;
const range = () => film.offsetHeight - innerHeight;
const top = () => film.getBoundingClientRect().top + scrollY;
const go = (k, behavior = "auto") => scrollTo({ top: top() + (range() * k) / last, behavior });

function show() {
  if (!root.classList.contains("play")) return;
  const at = Math.min(1, Math.max(0, (scrollY - top()) / range()));
  const k = Math.round(at * last);
  if (k === now) return;
  const before = now;
  now = k;
  live.className = `stage live s${k}`;
  for (const [i, s] of scenes.entries()) s.classList.toggle("on", i === k);
  for (const [i, s] of steps.entries()) i === k ? s.setAttribute("aria-current", "step") : s.removeAttribute("aria-current");
  screen.classList.toggle("begun", k > 0);
  ripple(Math.max(0, before), k);
}

/* the background: a wave runs out from the stage and lays the squares anew */
const pen = canvas.getContext("2d");
let wave = { from: 0, to: 0, start: -1e9 };
let frame = 0;
const mix = (a, b, t) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)).join()})`;
function ripple(from, to) {
  wave = { from, to, start: performance.now() };
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(paint);
}
function paint(time) {
  const [w, h] = [canvas.clientWidth, canvas.clientHeight];
  const dense = Math.min(devicePixelRatio, 2);
  if (canvas.width !== Math.round(w * dense) || canvas.height !== Math.round(h * dense)) Object.assign(canvas, { width: Math.round(w * dense), height: Math.round(h * dense) });
  pen.setTransform(dense, 0, 0, dense, 0, 0);
  const t = tones(night.matches);
  const box = live.getBoundingClientRect();
  const view = canvas.getBoundingClientRect();
  const [cx, cy] = [box.left + box.width / 2 - view.left, box.top + box.height / 2 - view.top];
  const half = SIZE / 2 + 0.6;
  let moving = false;
  for (let row = 0; row * (SIZE / 2) < h + SIZE; row++)
    for (let col = 0; col * SIZE < w + SIZE; col++) {
      const [x, y] = middle(col, row);
      const p = Math.min(1, Math.max(0, (time - wave.start - Math.hypot(x - cx, y - cy) * 0.75) / 620));
      if (p < 1) moving = true;
      const base = mix(t[pick(col, row, wave.from)], t[pick(col, row, wave.to)], p);
      pen.fillStyle = base;
      shape(x, y, half);
      if (p > 0 && p < 1) {
        pen.globalAlpha = Math.sin(p * Math.PI);
        pen.fillStyle = t[4];
        shape(x, y, half * (0.35 + 0.65 * p));
        pen.globalAlpha = 1;
      }
    }
  if (moving) frame = requestAnimationFrame(paint);
}
function shape(x, y, r) {
  pen.beginPath();
  pen.moveTo(x, y - r);
  pen.lineTo(x + r, y);
  pen.lineTo(x, y + r);
  pen.lineTo(x - r, y);
  pen.fill();
}
const still = () => ((wave = { from: Math.max(0, now), to: Math.max(0, now), start: -1e9 }), cancelAnimationFrame(frame), (frame = requestAnimationFrame(paint)));

for (const [k, s] of steps.entries())
  s.addEventListener("click", (e) => {
    if (!root.classList.contains("play")) return;
    e.preventDefault();
    go(k);
  });
// A link in a scene that is not on: bring its scene, so that what has the focus can be seen.
film.addEventListener("focusin", (e) => {
  const k = scenes.indexOf(e.target.closest(".scene"));
  if (k >= 0 && k !== now && root.classList.contains("play")) go(k);
});
calm.addEventListener("change", () => {
  root.classList.toggle("play", !calm.matches);
  now = -1;
  show();
});
night.addEventListener("change", still);
addEventListener("scroll", show, { passive: true });
addEventListener("resize", () => (show(), still()));
show();
// The first scene is built up too, instead of being there.
if (now === 0) {
  live.className = "stage live";
  live.getBoundingClientRect();
  live.classList.add("s0");
}
root.classList.add("ready");
