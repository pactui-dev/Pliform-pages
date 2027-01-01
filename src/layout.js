import { planned } from "./planned.js";

export const mark = '<svg class="mark" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 4h12a7 7 0 0 1 0 14h-5v6H5z"/><path class="fold" d="M12 18v-7h5"/></svg>';

const PAGES = [["index.html", "首頁"], ["download.html", "下載"]];

/** One page. `script` is a file in src/public. */
export const layout = ({ file, title, description, script, early, body }) => `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#131110" media="(prefers-color-scheme: dark)">
${file === "404.html" ? '<base href="/">\n<meta name="robots" content="noindex">\n' : ""}<link rel="icon" href="mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="site.css">
${early ? `<script src="${early}"></script>
` : ""}${script ? `<script type="module" src="${script}"></script>` : ""}
</head>
<body>
<a class="skip" href="#main">跳到內容</a>
<header class="top">
<a class="brand" href="index.html">${mark}Pliform</a>
<nav aria-label="網站">${PAGES.map(([href, name]) => `<a href="${href}"${href === file ? ' aria-current="page"' : ""}>${name}</a>`).join("")}</nav>
${file === "download.html" ? "<span></span>" : '<a class="button" href="download.html">看怎麼下載</a>'}
</header>
<main id="main">
${body}
</main>
<footer class="foot">
<div><p class="brand">${mark}Pliform</p><p>說出需求，工作空間就長出來。</p></div>
<nav aria-label="頁尾"><p>網站</p>${PAGES.map(([href, name]) => `<a href="${href}">${name}</a>`).join("")}</nav>
<div class="planned"><p>還沒做的頁面</p><ul>${planned.map((p) => `<li>${p}</li>`).join("")}</ul></div>
</footer>
</body>
</html>
`;

/** Which computer does what. The same on both pages. */
export const machines = `<div class="machines">
<section class="card"><h3>客機</h3><p>任何裝置的瀏覽器，不用安裝</p><ul class="tags"><li>電腦</li><li>手機</li><li>平板</li></ul></section>
<section class="card"><h3>主機</h3><p>用 Docker 執行的電腦或伺服器</p><ul class="tags"><li>Pliform</li><li>你的資料和檔案</li><li>你接上的 AI</li></ul></section>
</div>`;
