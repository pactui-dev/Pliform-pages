/** The demonstration on the home page as text: used when the page is built and again in the browser (demo.js). */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const ICONS = {
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.5 2.5-6 6-6s6 2.500 6 6M16 4.500a3.500 3.500 0 0 1 0 6M18 14.500c2 .8 3 2.800 3 5.500",
  board: "M4 4h6v16H4zM14 4h6v10h-6z",
  blueprint: "M4 4h7v6H4zM13 14h7v6h-7zM7.500 10v7H13",
};
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;

const COLUMNS = ["待辦", "進行中", "完成"];
const TABLES = [
  { name: "會員", x: 20, y: 20, rows: ["姓名", "剩餘點數"] },
  { name: "課堂", x: 20, y: 160, rows: ["時間", "人數上限"] },
  { name: "預約", x: 340, y: 90, rows: ["會員", "課堂", "狀態"] },
];

/** `page` is what the person can work on once it is there; `change` is what 「我想改」 does. */
export const scenes = [
  {
    say: "我要辦一場讀書會，想知道誰報名了",
    name: "讀書會",
    icon: "people",
    reply: "目前沒有適合的頁面，我做了一頁新的。下面是它的樣子，想改就直接說。",
    understood: ["你要辦讀書會，想隨時知道有誰會來", "打開就看到報名的人和總人數"],
    guessed: "一個人報名一次",
    timed: true,
    change: { say: "也想知道誰吃素", reply: "加上「吃素」了，原本的內容都留著。" },
    data: () => ({ people: [["小安", true, true], ["阿哲", false, false], ["小美", true, false]] }),
    page: ({ people }, changed) => `
      <div class="two">
        <section><h4>報名的人</h4>
          <ul class="rows">${people.map(([name, sure, veg], i) => `<li><span>${esc(name)}${changed && veg ? "<small>吃素</small>" : ""}</span><button type="button" data-do="sure" data-at="${i}" aria-pressed="${sure}">${sure ? "已確認" : "待確認"}</button></li>`).join("")}</ul>
          <form data-do="join"><label class="sr" for="join">報名的人的名字</label><input id="join" name="name" maxlength="12" placeholder="名字" autocomplete="off" required><button type="submit">新增報名</button></form>
        </section>
        <section><h4>人數</h4><p class="figure">${people.length}</p><p class="quiet">${people.filter((p) => p[1]).length} 人已確認${changed ? `，${people.filter((p) => p[2]).length} 人吃素` : ""}</p></section>
      </div>`,
  },
  {
    say: "我手上有很多件事，常常忘記哪件做到哪",
    name: "看板",
    icon: "board",
    reply: "我想先加一個看板，一件事一張卡片，做到哪就放到哪一欄。",
    understood: ["你同時有很多件事，想知道每件做到哪", "打開就看到哪些還沒開始、哪些做完了"],
    guessed: "事情都由你一個人做",
    timed: true,
    change: { say: "卡片上要看得到期限", reply: "期限寫在卡片上了。" },
    data: () => ({ cards: [["回覆場地報價", 0, "週三"], ["寄出邀請信", 0, "週五"], ["整理報名名單", 1, "今天"], ["訂下日期", 2, "已過"]] }),
    page: ({ cards }, changed) => `
      <div class="board">${COLUMNS.map((c, col) => `<section data-col="${col}"><h4>${c}<small>${cards.filter((k) => k[1] === col).length}</small></h4>
        ${cards.map(([title, at, due], i) => (at === col ? `<button type="button" class="card" draggable="true" data-do="move" data-at="${i}">${esc(title)}${changed ? `<small>${due}</small>` : ""}<span class="sr">，按下移到下一欄</span></button>` : "")).join("")}</section>`).join("")}</div>
      <p class="quiet">拖動卡片，或按一下移到下一欄。</p>`,
  },
  {
    say: "我想幫瑜珈教室做一個預約系統",
    name: "藍圖",
    icon: "blueprint",
    reply: "這需要一套會存資料的系統。我先畫成圖，你看圖改圖，確定了再照圖做。",
    understood: ["你要一個讓會員自己預約課堂的系統", "會員約得到課，額滿時約不進去"],
    guessed: "預約一堂課扣一點",
    timed: false,
    change: { say: "開課前 12 小時以前可以取消", reply: "取消的規則加上了，圖也跟著改。" },
    data: () => ({ rule: true, made: false }),
    page: ({ rule, made }, changed) => `
      <svg class="diagram" viewBox="0 0 560 290" role="img" aria-label="資料的圖：一筆預約連到一位會員和一堂課">
        <path class="link" d="M220 62C290 62 270 148 340 148M220 202C290 202 270 178 340 178"/>
        ${TABLES.map((t) => `<g transform="translate(${t.x} ${t.y})"><rect width="200" height="${44 + (t.rows.length + (t.name === "預約" && changed)) * 30}" rx="12"/><text class="name" x="16" y="28">${t.name}</text><path d="M0 42H200"/>${[...t.rows, ...(t.name === "預約" && changed ? ["取消時間"] : [])].map((r, i) => `<text x="16" y="${64 + i * 30}">${r}</text>`).join("")}</g>`).join("")}
      </svg>
      <h4>規則</h4>
      <ul class="rows">
        <li><label><input type="checkbox" id="rule" data-do="rule"${rule ? " checked" : ""}> 額滿時可以排候補，有人取消就遞補</label></li>
        ${changed ? "<li>開課前 12 小時以前取消退點，之後不退</li>" : ""}
      </ul>
      <button type="button" data-do="make">照圖做出系統</button>${made ? '<p class="quiet" role="status">示範到這裡。Pliform 會從這裡開始寫程式，再照圖上的規則逐項檢查。</p>' : ""}`,
  },
];

export const start = (at = 0) => ({ at, step: "proposed", changed: false, left: 600, data: scenes[at].data() });
export const clock = (left) => `${Math.floor(left / 60)} 分 ${left % 60} 秒`;

const me = (text) => `<div class="msg"><i class="who">你</i><p>${esc(text)}</p></div>`;
const it = (text, more = "") => `<div class="msg"><i class="who who--p">P</i><div><b>Pliform</b><p>${esc(text)}</p>${more}</div></div>`;

/** Everything in the window. `s` is what `start` gives. */
export function view(s) {
  const c = scenes[s.at];
  const body = c.page(s.data, s.changed);
  const proposal = `<div class="proposal">
    <p class="ask"><span class="tag">提議</span>要加上${c.name === "讀書會" ? "新做的" : ""}「${c.name}」嗎？</p>
    <div class="shot" inert><div>${body.replaceAll(' id="', ' data-id="').replaceAll(' for="', ' data-for="')}</div></div>
    <dl><dt>我的理解</dt><dd>${c.understood[0]}</dd><dt>做好的樣子</dt><dd>${c.understood[1]}</dd><dt>我猜的</dt><dd>${c.guessed}</dd></dl>
    <p class="quiet">${c.timed ? `沒有要改的話，<span data-clock>${clock(s.left)}</span>後加上` : "它會在你的電腦上寫程式，所以等你同意才加上"}</p>
    <p class="acts"><button type="button" class="main" data-do="add">${c.timed ? "現在就加上" : "同意"}</button>${s.changed ? "" : '<button type="button" data-do="change">我想改</button>'}<button type="button" data-do="no">先不要</button></p>
  </div>`;
  const last = s.step === "added" ? `<p class="done">已加上「${c.name}」<button type="button" data-do="undo">復原</button></p>` : s.step === "declined" ? "" : proposal;
  const talk = [me(c.say), it(c.reply, s.changed ? "" : last), ...(s.changed ? [me(c.change.say), it(c.change.reply, last)] : []), ...(s.step === "declined" ? [me("先不要"), it("好，先不加。想到要做什麼再跟我說。", '<p class="acts"><button type="button" data-do="again">再看一次提議</button></p>')] : [])].join("");
  return `<nav aria-label="示範的工作空間"><span class="home" title="首頁">${icon("home")}</span>${s.step === "added" ? `<span class="new" title="${c.name}">${icon(c.icon)}</span>` : ""}</nav>
    ${s.step === "added" ? `<div class="page" tabindex="-1" aria-label="${c.name}"><h3>${c.name}</h3>${body}</div>` : ""}
    <div class="talk" tabindex="0" aria-label="和 Pliform 的對話"><div>${talk}</div></div>`;
}
