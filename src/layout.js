import { planned } from "./planned.js";

export const mark = '<svg class="mark" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 4h12a7 7 0 0 1 0 14h-5v6H5z"/><path class="fold" d="M12 18v-7h5"/></svg>';

const PAGES = [["index.html", "首頁"], ["download.html", "下載"]];

/** One page. `script` is a file in src/public. */
export const layout = ({ file, title, description, script, body }) => `<!DOCTYPE html>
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
<meta name="theme-color" content="#141414" media="(prefers-color-scheme: dark)">
${file === "404.html" ? '<base href="/">\n<meta name="robots" content="noindex">\n' : ""}<link rel="icon" href="mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="site.css">
${script ? `<script type="module" src="${script}"></script>` : ""}
</head>
<body>
<a class="skip" href="#main">跳到內容</a>
<header class="top wrap">
<a class="brand" href="index.html">${mark}Pliform</a>
<nav aria-label="網站">${PAGES.map(([href, name]) => `<a href="${href}"${href === file ? ' aria-current="page"' : ""}>${name}</a>`).join("")}</nav>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
<div class="wrap">
<p class="brand">${mark}Pliform</p>
<nav aria-label="頁尾">${PAGES.map(([href, name]) => `<a href="${href}">${name}</a>`).join("")}</nav>
<div class="planned"><p>還沒做的頁面</p><ul>${planned.map((p) => `<li>${p}</li>`).join("")}</ul></div>
</div>
</footer>
</body>
</html>
`;

/** Which computer does what. The same picture on both pages. */
export const machines = `<div class="machines" role="img" aria-label="客機是瀏覽器，負責操作。主機是用 Docker 執行 Pliform 的電腦或伺服器，負責執行並保存資料。兩者可以是同一台電腦。">
<div class="client"><b>客機</b><p>任何裝置的瀏覽器，不用安裝</p><div class="screen"><i></i><span>Pliform</span></div></div>
<div class="wire"><span>操作</span><span>畫面</span></div>
<div class="host"><b>主機</b><p>用 Docker 執行 Pliform 的電腦或伺服器</p><ul><li>Pliform</li><li>你的資料和檔案</li><li>你接上的 AI</li></ul></div>
</div>`;
