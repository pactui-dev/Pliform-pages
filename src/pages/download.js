import { machines } from "../layout.js";
import { release } from "../release.js";

/** Docker is the one way to have a host. Its steps are written here only after they were tried. */
const command = (text) => `<pre tabindex="0"><code>${text}</code></pre>`;
const file = release.compose ? `<a href="${release.compose}">compose.yml</a>` : "<code>compose.yml</code>";

const needs = [
  ["Docker", "要有 Docker Compose 2.24 以上。用 <code>docker compose version</code> 查看版本。"],
  ["5 GB 磁碟空間", "第一次啟動要下載程式，需要網路。"],
  ["你自己的 Claude", "付費的 Claude 帳號或 API 金鑰。免費方案不能用。"],
];

const steps = [
  ["啟動主機", `建立一個空的資料夾，放入 ${file}，在那裡打開終端機執行：`, command("docker compose up -d")],
  ["建立帳號", "在同一台電腦打開這個網址，建立你平常使用的帳號。第一個帳號只能在主機上建立。", command("http://localhost:7320")],
  ["換掉 root 的密碼", "root 管理整台主機，和你的帳號分開。下面這組密碼每一份都一樣，裝好就先換掉：登出後，在主機的登入畫面用它登入，畫面會請你換成自己的密碼。換好之前，其他裝置不能用 root 登入。", command("root@pliform.local\npliform-root")],
  ["登入 Claude", "照畫面登入，只要做一次。如果說還在下載，等它下載完再試。", command("docker compose exec ai pliform login")],
];

const later = [
  ["從手機或其他電腦連上", "裝置要和主機在同一個網路。在 <code>compose.yml</code> 旁邊建立 <code>.env</code>，位址換成主機的 IP：", `${command("COMPOSE_PROFILES=https\nPLIFORM_ADDRESS=192.168.1.20")}<p>再執行一次 <code>docker compose up -d</code>，在裝置上打開 <code>https://</code> 加上那個位址。憑證由主機自己簽發，瀏覽器會先警告。</p><p>連得到主機的人預設可以自己註冊。用 root 登入，在「系統設定」可以關掉。</p>`],
  ["更新", "用新版換掉 <code>compose.yml</code>，再執行一次：", `${command("docker compose up -d")}<p>帳號、工作空間和檔案都會留著。不要執行 <code>docker compose down -v</code>，它會刪掉所有資料。</p>`],
  ["忘記密碼", "在主機上、<code>compose.yml</code> 所在的資料夾執行，照畫面選帳號，再輸入新密碼：", command("docker compose exec pliform pliform password")],
];

const clients = [
  ["瀏覽器", "和主機一起提供", "電腦、手機和平板都用瀏覽器操作，不用安裝。"],
  ["加到主畫面", "尚未提供", "把網頁放到桌面或手機主畫面，像 App 一樣打開。"],
  ["安裝版客戶端", "尚未提供", "需要用到裝置本身的功能時才會做，例如在其他軟體裡叫出 Pliform。"],
];

export const download = {
  file: "download.html",
  title: "下載 Pliform",
  description: "Pliform 分成主機和客機：用 Docker 執行主機，再從任何裝置的瀏覽器連上。這裡列出目前的狀態。",
  body: `<section class="intro">
<h1>下載 Pliform</h1>
<p class="lead">主機用 Docker 執行，負責工作和保存資料。客機是任何裝置上的瀏覽器，不用安裝。</p>
${release.version ? "" : '<p class="soon"><b>還不能下載。</b>Docker 主機做好了，還沒有公開。下面先列出公開後的安裝步驟。</p>'}
${machines}
</section>

<section class="wrap" aria-labelledby="host">
<h2 id="host">主機</h2>
<p class="lead">選一台會一直開著的電腦或伺服器。</p>
<article class="card docker"><div><h3>Docker</h3><p>資料和 AI 的工作都留在主機上。關掉網頁，工作仍會繼續。</p></div><p class="state">${release.version ?? "還沒有公開"}</p></article>
<ul class="clients needs">${needs.map(([name, text]) => `<li class="card"><h3>${name}</h3><p>${text}</p></li>`).join("")}</ul>
<p class="note">在 Linux（x64 和 ARM）和 Windows 的 Docker Desktop 上試過。macOS、從手機連線，以及登入真實的 Claude 帳號，還沒有試過。</p>
</section>

<section class="wrap" aria-labelledby="install">
<h2 id="install">安裝步驟</h2>
${release.compose ? `<p class="lead"><a class="button" href="${release.compose}">下載 compose.yml</a></p>` : '<p class="lead">公開之後就能照著做。現在還拿不到 <code>compose.yml</code>。</p>'}
<ol class="guide">${steps.map(([name, text, more], i) => `<li class="card"><span class="count" aria-hidden="true"><b>${i + 1}</b></span><div><h3>${name}</h3><p>${text}</p>${more}</div></li>`).join("")}</ol>
<div class="guide pair">${later.map(([name, text, more]) => `<article class="card"><h3>${name}</h3><p>${text}</p>${more}</article>`).join("")}</div>
</section>

<section class="wrap" aria-labelledby="client">
<h2 id="client">客機</h2>
<p class="lead">主機啟動之後，從這些地方操作。</p>
<div class="clients">${clients.map(([name, state, text]) => `<article class="card"><p class="state${state === "尚未提供" ? " later" : ""}">${state}</p><h3>${name}</h3><p>${text}</p></article>`).join("")}</div>
</section>`,
};
