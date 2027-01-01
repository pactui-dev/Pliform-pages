/** The demonstration people can use. What it says is written beforehand: no AI runs here. */
import { clock, scenes, start, view } from "./demo-view.js";

const win = document.querySelector("#demo");
const picks = [...document.querySelectorAll("[data-scene]")];
let s = start();

function show(step) {
  const same = win.dataset.step === step;
  const typed = document.activeElement?.closest("#demo") && document.activeElement.dataset;
  win.dataset.step = s.step = step ?? s.step;
  win.innerHTML = view(s);
  win.classList.toggle("fresh", !same);
  for (const [i, p] of picks.entries()) p.setAttribute("aria-pressed", i === s.at);
  const talk = win.querySelector(".talk");
  talk.scrollTop = s.changed || step === "declined" || step === "added" ? talk.scrollHeight : 0;
  // The button that was pressed is at the bottom, and what it brought is at the top.
  if (!same && win.getBoundingClientRect().top < 90) win.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  // Everything was drawn again: put the keyboard back where it was, or on what has just come.
  if (!typed) return;
  const again = typed.do && win.querySelector(`.page [data-do="${typed.do}"]${typed.at ? `[data-at="${typed.at}"]` : ""}`);
  (again || win.querySelector(step === "added" ? ".page" : ".acts button, .talk"))?.focus({ preventScroll: true });
}

const act = {
  add: () => show("added"),
  no: () => show("declined"),
  again: () => show("proposed"),
  undo: () => ((s = { ...start(s.at), changed: s.changed }), show("proposed")),
  change: () => ((s.changed = true), (s.left = 600), show(s.step)),
  sure: (i) => ((s.data.people[i][1] = !s.data.people[i][1]), show(s.step)),
  move: (i) => ((s.data.cards[i][1] = (s.data.cards[i][1] + 1) % 3), show(s.step)),
  rule: () => ((s.data.rule = !s.data.rule), show(s.step)),
  make: () => ((s.data.made = true), show(s.step)),
};

win.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-do], input[data-do]");
  if (b) act[b.dataset.do]?.(Number(b.dataset.at));
});
win.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = e.target.elements.name.value.trim();
  if (!name || s.data.people.length >= 8) return;
  s.data.people.push([name, false, false]);
  show(s.step);
  win.querySelector("#join").focus({ preventScroll: true });
});

let held = null;
win.addEventListener("dragstart", (e) => (held = e.target.closest?.(".card")?.dataset.at ?? null));
win.addEventListener("dragover", (e) => held !== null && e.target.closest("[data-col]") && e.preventDefault());
win.addEventListener("drop", (e) => {
  const col = e.target.closest("[data-col]");
  if (held === null || !col) return;
  e.preventDefault();
  s.data.cards[held][1] = Number(col.dataset.col);
  held = null;
  show(s.step);
});

for (const [i, p] of picks.entries()) p.addEventListener("click", () => ((s = start(i)), delete win.dataset.step, show("proposed")));

// As in Pliform: nobody objected, so it is added. Only while the person is looking at it.
setInterval(() => {
  if (document.hidden || s.step !== "proposed" || !scenes[s.at].timed) return;
  if (--s.left <= 0) return show("added");
  const left = win.querySelector("[data-clock]");
  if (left) left.textContent = clock(s.left);
}, 1000);
show("proposed");

// What each page gives, one at a time.
const gives = document.querySelector("#gives");
const names = [...document.querySelectorAll("[data-gives]")];
for (const n of names) {
  n.addEventListener("click", () => {
    gives.textContent = n.dataset.gives;
    for (const o of names) o.setAttribute("aria-pressed", o === n);
  });
}
