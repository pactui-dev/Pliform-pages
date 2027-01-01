// Before the page is drawn. `deck`: slides, one at a time; a screen too low for them gets a page of still pictures.
// `move`: things travel and keep moving. Someone who asked their system for less motion gets slides that only fade, and a button.
const root = document.documentElement;
let chosen = null;
try { chosen = localStorage.getItem("motion"); } catch {}
if (!matchMedia("(max-height: 479px)").matches) root.classList.add("deck");
if (chosen ? chosen === "on" : !matchMedia("(prefers-reduced-motion: reduce)").matches) root.classList.add("move");
