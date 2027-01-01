import { groups } from "../features.js";
import { machines, mark } from "../layout.js";
import { scenes, start, view } from "../public/demo-view.js";

export const home = {
  file: "index.html",
  title: "Pliform：說出需求，工作空間就長出來",
  description: "說出你要做的事，Pliform 先把適合的頁面做給你看，你同意了才加上。裝在自己的電腦，用瀏覽器操作。",
  script: "demo.js",
  body: `<section class="hero">
<div class="wrap">
${mark}
<h1>說出需求，<br>工作空間就長出來</h1>
<div><p>不用先學工具，也不用挑範本。Pliform 聽懂你要做什麼，先把適合的頁面做給你看。你可以改、可以不要，加上之後也能復原。</p>
<a class="button" href="download.html">看怎麼下載</a></div>
</div>
</section>

<section class="try wrap" aria-labelledby="try">
<h2 id="try" class="sr">操作看看</h2>
<div class="picks" role="group" aria-label="選一句話">${scenes.map((c, i) => `<button type="button" data-scene="${i}" aria-pressed="${i === 0}">「${c.say}」</button>`).join("")}</div>
<div id="demo" class="window" data-step="proposed">${view(start())}</div>
<p class="note">這是可以操作的示範，回答是事先寫好的，這裡沒有 AI 在執行。</p>
</section>

<section class="index wrap" aria-labelledby="pages">
<div><h2 id="pages">一開始只有一段對話，<br>需要的頁面才會出現</h2>
<p>這些是已經做好、隨時能加上的頁面。都不適合的時候，Pliform 會照你的話做一頁新的。</p></div>
<div>${groups.map((g) => `<section><h3>${g.want}</h3><dl>${g.pages.map((p) => `<div><dt>${p.name}</dt><dd>${p.gives}</dd></div>`).join("")}</dl></section>`).join("")}</div>
</section>

<section class="plan wrap" aria-labelledby="plan">
<h2 id="plan">要做一套系統時，<br>你看圖，AI 寫程式</h2>
<p class="lead">說出想法，藍圖把資料、畫面和規則畫成圖。你改的是圖，不用碰程式。</p>
<figure class="a"><img src="images/blueprint-tables.webp" width="1664" height="1100" loading="lazy" alt="藍圖的畫面：瑜珈教室預約系統的資料表，用線連在一起，右上角有「照圖寫出程式」的按鈕"><figcaption><b>圖就是約定。</b>要改什麼，直接在圖上改，或用一句話說。</figcaption></figure>
<figure class="b"><img src="images/blueprint-checks.webp" width="1400" height="925" loading="lazy" alt="藍圖的進度：驗收 172 項全部通過，並列出 AI 替人決定的事"><figcaption><b>做得對不對，看得出來。</b>照圖上的規則逐項檢查，也列出 AI 替你決定了什麼。</figcaption></figure>
<figure class="c"><img src="images/blueprint-product.webp" width="1400" height="925" loading="lazy" alt="做出來的瑜珈教室預約系統：店長看到的首頁，有公告、待收款的訂單和今天的課堂"><figcaption><b>最後是能用的系統。</b>這就是照上面那張圖做出來的。</figcaption></figure>
<p class="note">畫面來自 Pliform 的藍圖，內容是示範資料。</p>
</section>

<section class="night" aria-labelledby="own">
<div class="wrap split">
<div><h2 id="own">裝在你的電腦，<br>資料也留在那裡</h2>
<p>一台電腦當主機，負責執行和保存資料。操作時打開瀏覽器就好。AI 使用你自己的 Claude 帳號和額度。</p>
<a class="button" href="download.html">看怎麼下載</a></div>
${machines}
</div>
</section>`,
};
