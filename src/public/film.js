/** The home page as slides: one turn of the wheel, one swipe or one key is one slide. Nothing scrolls. */
import { SIZE, middle, pick, tones } from "./mosaic.js";

const ORANGE = "#f26a1b";
const TURN = 850; // the shortest time between two slides, so that one gesture is one slide
const root = document.documentElement;
const screen = document.querySelector(".screen");
const scenes = [...screen.querySelectorAll(".scene")];
const steps = [...screen.querySelectorAll("[data-step]")];
const foot = document.querySelector(".foot");
const next = screen.querySelector(".next");
const motion = screen.querySelector(".motion");
const last = scenes.length; // the last slide is the foot of the page, over the last scene
const low = matchMedia("(max-height: 479px)");
const night = matchMedia("(prefers-color-scheme: dark)");

const live = scenes[0].querySelector(".stage").cloneNode(true);
live.className = "stage live";
screen.append(live);
const canvas = Object.assign(document.createElement("canvas"), { className: "mosaic" });
canvas.setAttribute("aria-hidden", "true");
screen.prepend(canvas);

let now = -1;
let turned = -1e9;
const decked = () => root.classList.contains("deck");

function go(to) {
  const k = Math.min(last, Math.max(0, to));
  if (k === now || !decked()) return;
  const before = now;
  now = k;
  turned = performance.now();
  const scene = Math.min(k, scenes.length - 1);
  live.className = `stage live s${scene}`;
  for (const [i, s] of scenes.entries()) {
    s.classList.toggle("on", i === scene);
    s.classList.toggle("past", i < scene);
  }
  for (const [i, s] of steps.entries()) i === k ? s.setAttribute("aria-current", "step") : s.removeAttribute("aria-current");
  root.classList.toggle("at-foot", k === last);
  next.hidden = k === last;
  next.querySelector("span").textContent = `${k + 1} / ${scenes.length}`;
  if (before >= 0) history.replaceState(null, "", k ? `#s${k}` : location.pathname);
  if (k < last && before < last) ripple(Math.max(0, before), k);
}

/* the background: a wave runs across with the change of slide and lays the squares anew */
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
  const moves = root.classList.contains("move");
  const back = wave.to < wave.from;
  const half = SIZE / 2 + 0.6;
  let moving = false;
  for (let row = 0; row * (SIZE / 2) < h + SIZE; row++)
    for (let col = 0; col * SIZE < w + SIZE; col++) {
      const [x, y] = middle(col, row);
      const p = Math.min(1, Math.max(0, (time - wave.start - ((back ? x : w - x) / w) * 480 - y * 0.12) / 560));
      if (p < 1) moving = true;
      const base = mix(t[pick(col, row, wave.from)], t[pick(col, row, wave.to)], p);
      pen.fillStyle = base;
      shape(x, y, half);
      if (p > 0 && p < 1) {
        const loud = moves && (col * 7 + row * 5 + wave.to) % 4 === 0;
        pen.globalAlpha = Math.sin(p * Math.PI);
        pen.fillStyle = loud ? ORANGE : t[4];
        shape(x, y, moves ? half * (0.3 + 0.7 * Math.sin(p * Math.PI)) : half);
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
const still = () => {
  const k = Math.min(Math.max(0, now), scenes.length - 1);
  wave = { from: k, to: k, start: -1e9 };
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(paint);
};

/* turning the slides */
let size = 0;
let heard = -1e9;
addEventListener("wheel", (e) => {
  if (!decked() || e.ctrlKey) return;
  e.preventDefault();
  const d = (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * (e.deltaMode ? 30 : 1);
  const time = performance.now();
  // A touchpad keeps sending ever smaller turns after the fingers have left: those are still the same gesture.
  const fresh = time - heard > 160 || (Math.abs(d) >= size && Math.abs(d) > 15);
  heard = time;
  size = Math.abs(d);
  if (fresh && size > 3 && time - turned > TURN) go(now + Math.sign(d));
}, { passive: false });

const KEYS = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, " ": 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1, Home: -99, End: 99 };
addEventListener("keydown", (e) => {
  const d = KEYS[e.key];
  if (!d || !decked() || e.altKey || e.ctrlKey || e.metaKey || (e.key === " " && e.target.closest("a, button"))) return;
  e.preventDefault();
  if (!e.repeat || performance.now() - turned > TURN) go(now + (e.key === " " && e.shiftKey ? -1 : d));
});

let finger = null;
addEventListener("touchstart", (e) => (finger = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null), { passive: true });
addEventListener("touchend", (e) => {
  if (!finger || !decked() || visualViewport?.scale > 1.05) return;
  const [dx, dy] = [finger[0] - e.changedTouches[0].clientX, finger[1] - e.changedTouches[0].clientY];
  finger = null;
  const d = Math.abs(dy) > Math.abs(dx) ? dy : dx;
  if (Math.abs(d) > 36) go(now + Math.sign(d));
});

for (const [k, s] of steps.entries())
  s.addEventListener("click", (e) => {
    if (!decked()) return;
    e.preventDefault();
    go(k);
  });
next.addEventListener("click", () => go(now + 1));
const named = () => Number(/^#s(\d+)$/.exec(location.hash)?.[1] ?? 0);
addEventListener("hashchange", () => go(named()));
// A link on a slide that is not on: bring its slide, so that what has the focus can be seen.
addEventListener("focusin", (e) => {
  const k = foot.contains(e.target) ? last : scenes.indexOf(e.target.closest(".scene"));
  if (k >= 0) go(k);
});

function label() {
  motion.textContent = root.classList.contains("move") ? "減少動畫" : "播放完整動畫";
}
motion.addEventListener("click", () => {
  const on = root.classList.toggle("move");
  try { localStorage.setItem("motion", on ? "on" : "off"); } catch {}
  label();
  play();
});

/** Build the slide up from nothing. */
function play() {
  if (!decked()) return;
  const k = now < 0 ? named() : now;
  live.className = "stage live";
  live.getBoundingClientRect();
  now = -1;
  go(k);
  still();
}

low.addEventListener("change", () => {
  root.classList.toggle("deck", !low.matches);
  play();
});
night.addEventListener("change", still);
addEventListener("resize", still);
label();
play();
