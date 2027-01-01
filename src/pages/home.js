import { groups } from "../features.js";
import { machines } from "../layout.js";
import { scenes, start, view } from "../public/demo-view.js";

const pages = groups.flatMap((g) => g.pages);
const column = (name, cards) => `<div><b>${name}</b>${cards.map((c) => `<span>${c}</span>`).join("")}</div>`;
const table = (x, y, name, rows) => `<g transform="translate(${x} ${y})"><rect width="130" height="${34 + rows.length * 22}" rx="10"/><text class="name" x="14" y="23">${name}</text>${rows.map((r, i) => `<text x="14" y="${46 + i * 22}">${r}</text>`).join("")}</g>`;

/** One sentence and the page it grows. The drawings show the idea, not a photograph of the screen. */
const stories = [
  {
    say: "我常常忘記哪件做到哪",
    title: "事情多，就長出看板",
    text: "一件事一張卡片，做到哪就放到哪一欄。",
    look: `<div class="columns">${column("待辦", ["回覆場地報價", "寄出邀請信"])}${column("進行中", ["整理報名名單"])}${column("完成", ["訂下日期"])}</div>`,
  },
  {
    say: "幫瑜珈教室做一個預約系統",
    title: "要做系統，就長出藍圖",
    text: "資料、畫面和規則都畫成圖。你看圖改圖，確定了再讓 AI 照圖寫程式，做完逐項檢查。",
    look: `<svg class="tables" viewBox="0 0 400 196" role="img" aria-label="資料的圖：一筆預約連到一位會員和一堂課"><path d="M140 47C195 47 195 84 250 84M140 148C195 148 195 106 250 106"/>${table(10, 8, "會員", ["姓名", "剩餘點數"])}${table(10, 110, "課堂", ["時間", "人數上限"])}${table(250, 46, "預約", ["會員", "課堂", "狀態"])}</svg>`,
  },
  {
    say: "這件事需要好幾個人",
    title: "人手不夠，就長出團隊",
    text: "每個 AI 成員有自己的角色，接力把工作做完。審查不過會退回。",
    look: '<div class="relay"><ol><li>規劃</li><li>開發</li><li>審查</li></ol><p>報名表做好了，請審查。</p><p>電話欄位沒有檢查，退回修改。</p><p>改好了，再看一次。</p></div>',
  },
];

export const home = {
  file: "index.html",
  title: "Pliform：說出需求，工作空間就長出來",
  description: "說出你要做的事，Pliform 先把適合的頁面做給你看，你同意了才加上。資料留在你的主機，用瀏覽器操作。",
  script: "demo.js",
  body: `<section class="glow hero">
<div><h1>說出需求，<br>工作空間<br>就長出來</h1>
<p>不用先學工具，也不用挑範本。Pliform 先把頁面做給你看，你同意才加上。</p>
<p class="pick" id="pick">選一句話試試</p>
<div class="picks" role="group" aria-labelledby="pick">${scenes.map((c, i) => `<button type="button" data-scene="${i}" aria-pressed="${i === 0}">${c.say}</button>`).join("")}</div></div>
<div><div id="demo" class="window" data-step="proposed">${view(start())}</div>
<p class="note">可以操作的示範，回答是事先寫好的，沒有 AI 在執行。</p></div>
</section>

<section class="wrap" aria-labelledby="stories">
<h2 id="stories">同一個 Pliform，<wbr>長成你需要的樣子</h2>
${stories.map((s) => `<article class="story"><div><p class="say">${s.say}</p><h3>${s.title}</h3><p>${s.text}</p></div><div class="look">${s.look}</div></article>`).join("\n")}
</section>

<section class="wrap all" aria-labelledby="pages">
<h2 id="pages">這些頁面<wbr>隨時能加上</h2>
<p class="lead">選一個看它能做什麼。都不適合的時候，Pliform 會照你的話做一頁新的。</p>
<div class="names" role="group" aria-labelledby="pages">${pages.map((p, i) => `<button type="button" data-gives="${p.gives}" aria-pressed="${i === 0}">${p.name}</button>`).join("")}</div>
<p id="gives" aria-live="polite">${pages[0].gives}</p>
</section>

<section class="wrap" aria-labelledby="own"><div class="glow soft own">
<h2 id="own">資料留在<wbr>你的主機</h2>
<p class="lead">一台電腦或伺服器當主機，其他裝置打開瀏覽器就能操作。</p>
${machines}
<a class="button" href="download.html">看怎麼下載</a>
</div></section>`,
};
