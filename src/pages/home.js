import { scenes, stage } from "../film.js";

export const home = {
  file: "index.html",
  title: "Pliform：說出需求，工作空間就長出來",
  description: "Pliform 陪你把需求說清楚，再長出適合它的工作空間。需求變多，工作空間才跟著長大。資料留在你的主機，用瀏覽器操作。",
  script: "film.js",
  early: "play.js",
  body: `<div class="film"><div class="screen">
${scenes.map((s, k) => `<section class="scene" id="s${k}"><div class="words"><h${k ? 2 : 1}>${s.title}</h${k ? 2 : 1}><p>${s.text}</p>${s.go ? '<a class="button" href="download.html">看怎麼下載</a>' : ""}${k === scenes.length - 1 ? '<p class="note">畫面是示意圖，內容是示範資料。</p>' : ""}</div>${stage(k)}</section>`).join("\n")}
<nav class="steps" aria-label="投影片">${scenes.map((s, k) => `<a href="#s${k}" data-step="${k}"><span>${s.name}</span></a>`).join("")}<a href="#s${scenes.length}" data-step="${scenes.length}"><span>網站資訊</span></a></nav>
<button class="next" type="button">下一張<span></span></button>
<button class="motion" type="button"></button>
</div></div>`,
};
