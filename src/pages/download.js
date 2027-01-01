import { machines } from "../layout.js";
import { release } from "../release.js";

/** Docker is the one way to have a host. Its steps are written here only after they were tried. */
const clients = [
  ["瀏覽器", "和主機一起提供", "電腦、手機和平板都用瀏覽器操作，不用安裝。"],
  ["加到主畫面", "尚未提供", "把網頁放到桌面或手機主畫面，像 App 一樣打開。"],
  ["安裝版客戶端", "尚未提供", "需要用到裝置本身的功能時才會做，例如在其他軟體裡叫出 Pliform。"],
];

export const download = {
  file: "download.html",
  title: "下載 Pliform",
  description: "Pliform 分成主機和客機：用 Docker 執行主機，再從任何裝置的瀏覽器連上。這裡列出目前的狀態。",
  body: `<section class="intro wrap split">
<div><h1>下載 Pliform</h1>
<p>Pliform 分成主機和客機。主機用 Docker 執行，負責工作和保存資料。客機是任何裝置上的瀏覽器，不用安裝。</p>
${release.version ? "" : '<p class="soon"><b>還不能下載。</b>Docker 主機正在開發，完成後會在這裡提供下載與步驟。</p>'}</div>
${machines}
</section>

<section class="ways wrap" aria-labelledby="host">
<div class="head"><h2 id="host">主機</h2><p>選一台會一直開著的電腦或伺服器執行主機。</p></div>
<article>
<h3>Docker</h3>
<div><p>資料和 AI 的工作都留在主機上。關掉網頁，工作仍會繼續。</p><p class="quiet">需要：Docker</p></div>
<div class="get"><p class="state">${release.version ? release.version : "開發中，還不能下載"}</p></div>
</article>
</section>

<section class="clients wrap" aria-labelledby="client">
<div class="head"><h2 id="client">客機</h2><p>主機啟動之後，從這些地方操作。</p></div>
<dl>${clients.map(([name, state, text]) => `<div><dt>${name}</dt><dd class="state">${state}</dd><dd>${text}</dd></div>`).join("")}</dl>
</section>`,
};
