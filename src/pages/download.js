import { machines } from "../layout.js";
import { release } from "../release.js";

const get = (url, label) => (url ? `<a class="button" href="${url}">${label}</a>` : "");
const source = release.source ? `取得<a href="${release.source}">原始碼</a>` : "取得原始碼";

/** The ways to have a host. `state` says what is true today. */
const ways = [
  {
    for: "windows",
    name: "Windows 安裝檔",
    what: "按兩下就能安裝，需要的程式都在裡面，不用系統管理員的權限。",
    needs: "64 位元的 Windows 10 或 11，2 GB 的空間",
    state: release.files.windows ? null : "安裝檔做好了，還沒有公開",
    button: get(release.files.windows, `下載 ${release.version}`),
    how: "安裝步驟",
    steps: [
      "在 PowerShell 貼上 <code>irm https://claude.ai/install.ps1 | iex</code>，裝好 Claude Code。開一個新的視窗，輸入 <code>claude</code> 登入。已經在用的可以跳過。",
      "按兩下 <code>Pliform-版本-setup.exe</code>。它還沒有數位簽章，Windows 可能會先警告。確定檔案來自這個網站，再按「其他資訊」和「仍要執行」。",
      "安裝完會自動打開瀏覽器。建立帳號，就可以說出你的需求。",
    ],
    after: "黑色的視窗要留著，關掉它，Pliform 就會停止。",
  },
  {
    for: "linux",
    name: "Linux 壓縮檔",
    what: "解開就能執行，需要的程式都在裡面。",
    needs: "64 位元的 Linux（x64），2 GB 的空間",
    state: release.files.linux ? null : "還沒有公開檔案",
    button: get(release.files.linux, `下載 ${release.version}`),
    how: "安裝步驟",
    steps: ["裝好 Claude Code，在終端機輸入 <code>claude</code> 登入。", "解開 <code>Pliform-版本-linux-x64.tar.gz</code>。", "執行資料夾裡的 <code>./pliform</code>，再到瀏覽器建立帳號。"],
  },
  {
    for: "docker",
    name: "Docker",
    what: "用 Docker Compose 啟動，適合已經在用容器的電腦。",
    needs: "Docker、Git 和 Node.js 24",
    state: release.source ? null : "需要原始碼，還沒有公開",
    how: "啟動步驟",
    steps: [`${source}。`, "執行 <code>npm run pactui image</code> 準備映像，第一次要幾分鐘。", "執行 <code>docker compose up -d --build</code>。", "打開 <code>http://localhost:7320</code>，建立帳號，再到設定接上一個 AI。"],
    after: "容器用不到這台電腦已經登入的 Claude Code，所以要自己接上 AI。公司帳號登入也還不能用。",
  },
  {
    for: "source",
    name: "從原始碼執行",
    what: "想看程式或自己修改時使用。",
    needs: "Git 和 Node.js 24，Windows 或 Linux",
    state: release.source ? null : "需要原始碼，還沒有公開",
    how: "啟動步驟",
    steps: ["裝好 Claude Code 並登入。", `${source}。`, "Windows 按兩下 <code>Pliform.cmd</code>，Linux 執行 <code>npm run app</code>。第一次要準備幾分鐘。"],
  },
];

const clients = [
  ["主機上的瀏覽器", "可以用", "打開 <code>http://localhost:7320</code>。安裝版啟動時會自動打開。"],
  ["手機和其他電腦的瀏覽器", "還不能用", "畫面已經適合手機的大小，但主機目前只接受自己這台電腦的連線。"],
  ["桌面或手機的 App", "沒有", "用瀏覽器操作，不需要另外安裝。"],
];

export const download = {
  file: "download.html",
  title: "下載 Pliform",
  description: "Pliform 分成主機和客機：在一台電腦裝好主機，再用瀏覽器操作。這裡列出所有安裝方式和目前的狀態。",
  script: "download.js",
  body: `<section class="intro wrap split">
<div><h1>下載 Pliform</h1>
<p>Pliform 分成主機和客機。先選一台電腦裝主機，它負責執行和保存資料。客機是瀏覽器，不用安裝。</p>
${release.version ? "" : '<p class="soon"><b>還不能下載。</b>第一版還沒有公開，下面是每種方式和目前的狀態。</p>'}</div>
${machines}
</section>

<section class="ways wrap" aria-labelledby="host">
<div class="head"><h2 id="host">裝主機</h2><p>四種方式裝的是同一個 Pliform，選一種就好。</p><p id="here" hidden></p></div>
${ways.map((w) => `<article data-for="${w.for}">
<h3>${w.name}</h3>
<div><p>${w.what}</p><p class="quiet">需要：${w.needs}</p>
<details><summary>${w.how}</summary><ol>${w.steps.map((s) => `<li>${s}</li>`).join("")}</ol>${w.after ? `<p>${w.after}</p>` : ""}</details></div>
<div class="get">${w.state ? `<p class="state">${w.state}</p>` : w.button ?? ""}</div>
</article>`).join("\n")}
<p class="note">目前沒有 macOS 和 ARM 電腦的安裝檔。除了 Docker，其他方式都使用你電腦上的 Claude Code，所以要有能使用它的 Claude 帳號，免費方案不包含。</p>
</section>

<section class="clients wrap" aria-labelledby="client">
<div class="head"><h2 id="client">用客機連上</h2><p>主機啟動之後，從這些地方操作。</p></div>
<dl>${clients.map(([name, state, text]) => `<div><dt>${name}</dt><dd class="state${state === "可以用" ? " ok" : ""}">${state}</dd><dd>${text}</dd></div>`).join("")}</dl>
</section>

<section class="night" aria-labelledby="later">
<div class="wrap keep">
<h2 id="later">裝好之後</h2>
<div><h3>更新</h3><p>關掉 Pliform，直接安裝新版。第一次打開時會先備份，備份沒有成功就不會更動資料。</p></div>
<div><h3>還原</h3><p>最近五份備份都會留著，可以回到任何一份。Windows 在開始功能表按「還原 Pliform 的資料」。</p></div>
<div><h3>移除</h3><p>移除程式不會刪掉資料，重新安裝就能接著用。資料都在使用者資料夾的 <code>.pliform</code>。</p></div>
</div>
</section>`,
};
