/**
 * The home page as slides: what a person needs grows into a whole workspace. `scenes` has the words, `parts` what is on
 * the stage, `at` where each part is in each scene. The build turns `at` into CSS; film.js only changes the scene, so
 * without JavaScript or on a low screen every scene is a still picture with its words.
 */
import { mark } from "./layout.js";

export const scenes = [
  { name: "開始", title: "說出需求，<br>工作空間<br>就長出來", text: "不用先想好要哪些分區。Pliform 陪你把需求說清楚，再長出適合它的工作空間。", go: true },
  { name: "說出需求", title: "從一件<wbr>想做的事開始", text: "一開始只有一段對話。不用先學工具，也不用會設計或寫程式。" },
  { name: "真正聽懂", title: "先聽懂<wbr>你真正要什麼", text: "Pliform 說出它的理解、什麼樣算做好，也標出哪些是它猜的。猜錯的你改掉，它才照著做。" },
  { name: "看著畫面想", title: "在畫面上<wbr>把想法變清楚", text: "想法很難一次說完。先長出一個分區讓你看、讓你用，看到了就知道哪裡要改。不要的可以拿掉，也能復原。" },
  { name: "跟著長大", title: "需求多了，<wbr>才繼續長", text: "要準備的事變多，長出看板。想先看重點，長出總覽。每個分區都來自你說過的一句話。" },
  { name: "連成一體", title: "長成<wbr>一個工作空間", text: "分區不是各做各的。看板的進度直接出現在總覽，在對話裡說一聲就能更新。用不到的可以拿掉。" },
  { name: "不用碰程式碼", title: "不用碰程式碼，<wbr>也能做出系統", text: "「我想幫瑜珈教室做預約系統。」需求不同，長出來的也不同。這次先長出藍圖，你看圖改圖，AI 照圖寫程式。" },
  { name: "看得懂的證據", title: "做對了沒有，<wbr>你看得懂", text: "另一個 AI 只看藍圖寫出檢查，一條一條對。全部通過，才會更新正式的資料。" },
  { name: "穩定又有效率", title: "固定的交給程式，<wbr>思考的交給 AI", text: "「每週幫我整理市場資料。」什麼時候開工、資料存在哪裡，由程式照設定執行。整理和討論交給 AI。" },
  { name: "留在主機", title: "工作空間<wbr>留在你的主機", text: "一台電腦或伺服器當主機，負責執行和保存資料。電腦、手機和平板打開瀏覽器就能操作。", go: true },
];

const page = (name, body) => `<b class="name">${name}</b>${body}`;
const bar = (n) => `<i class="bar w${n}"></i>`;

/** [class, kind, content] */
const parts = [
  ["win", "", ""],
  ["seed1", "seed", ""], ["seed2", "seed", ""], ["seed3", "seed", ""], ["seed4", "seed", ""], ["seed5", "seed", ""],
  ["say", "bubble", "我要辦一場讀書會，想知道誰報名了"],
  ["fact1", "fact", "<small>我的理解</small>你想隨時知道有誰會來"],
  ["fact2", "fact", "<small>做好的樣子</small>打開就看到名單和總人數"],
  ["fact3", "fact guess", "<small>我猜的</small><s>一個人報名一次</s><em>可以帶一位朋友</em>"],
  ["signup", "page", page("讀書會報名", '<div class="sum"><strong>32</strong><span>人會來</span></div><p class="row">小安<u>帶一位朋友</u></p><p class="row">阿哲</p><p class="row">小美<u>帶一位朋友</u></p>')],
  ["board", "page", page("準備工作", '<div class="cols"><div><small>待辦</small><i>發邀請</i><i>印講義</i></div><div><small>進行中</small><i class="on">訂場地</i></div><div><small>完成</small><i>選書</i></div></div>')],
  ["over", "page", page("總覽", `<p class="row">準備工作<u>完成 1 / 4</u></p><div class="track"><i></i></div><p class="row">卡住的事<u>等場地回覆</u></p>`)],
  ["need1", "bubble small", "想知道誰報名了"], ["need2", "bubble small", "場地和邀請信也要準備"], ["need3", "bubble small", "每天想先看到重點"],
  ["plan", "page", page("藍圖", '<svg viewBox="0 0 200 104" aria-hidden="true"><path pathLength="1" d="M76 24C102 24 98 46 124 46M76 80C102 80 98 58 124 58"/><g><rect x="4" y="6" width="72" height="36" rx="5"/><rect x="4" y="62" width="72" height="36" rx="5"/><rect class="on" x="124" y="30" width="72" height="44" rx="5"/></g><text x="40" y="29">會員</text><text x="40" y="85">課堂</text><text class="on" x="160" y="57">預約</text></svg>')],
  ["booking", "page", page("預約系統", '<div class="week"><small>一</small><small>二</small><small>三</small><small>四</small><small>五</small><i></i><i class="on"></i><i></i><i class="on"></i><i></i><i class="on"></i><i></i><i class="dark"></i><i></i><i class="on"></i></div><p class="row">週三 19:00<u>額滿</u></p>')],
  ["ask", "page", page("待決", '<p>有人取消時，要自動遞補候補的人嗎？</p><div class="choice"><span class="on">要</span><span>不要</span></div>')],
  ["proof", "page", page("檢查結果", '<p class="row ok">額滿的課不能再預約</p><p class="row ok">取消後，名額會放回來</p><p class="row ok">會員只看得到自己的預約</p><p class="row"><strong>3 項全部通過</strong></p>')],
  ["auto", "page", page("自動化", '<div class="sum"><strong>週一</strong><span>09:00 開工</span></div><p class="row">上次<u>完成</u></p>')],
  ["data", "page", page("市場資料", `<div class="sheet">${bar(3)}${bar(2)}${bar(1)}${bar(2)}${bar(3)}${bar(2)}${bar(3)}${bar(1)}${bar(3)}${bar(1)}${bar(2)}${bar(2)}</div><p class="row">這週新增<u>18 列</u></p>`)],
  ["room", "page", page("聊天室", '<p class="talk me">哪一項變化最大？</p><p class="talk">研究員：運費，連三週上升</p>')],
  ["link1", "label", "說一聲就更新"], ["link2", "label", "進度直接帶過去"],
  ["link3", "label", "照圖寫程式"], ["link4", "label", "等你決定"],
  ["link7", "label", "照圖檢查"], ["link8", "label", "通過才更新"],
  ["link5", "label", "存進資料集"], ["link6", "label", "一起討論"],
  ["title1", "title", "讀書會的工作空間"], ["title2", "title", "瑜珈教室的工作空間"], ["title3", "title", "市場追蹤的工作空間"],
  ["host", "page", `<b class="name">主機</b><ul><li>你的工作空間</li><li>你的資料和檔案</li><li>你接上的 AI</li></ul>`],
  ["pc", "device", "<i></i>電腦"], ["phone", "device", "<i></i>手機"], ["pad", "device", "<i></i>平板"],
  ["core", "", mark],
];

/** Lines, as [class, scenes, from, to]: the ends are the middles of two parts. */
const lines = [
  ["a", [5], "core", "signup"], ["b", [5], "core", "board"], ["c", [5], "board", "over"], ["d", [5], "core", "over"],
  ["e", [6], "core", "plan"], ["f", [6], "plan", "booking"], ["g", [6], "booking", "ask"], ["h", [6], "core", "ask"],
  ["i", [8], "auto", "data"], ["j", [8], "data", "room"], ["k", [8], "core", "auto"], ["l", [8], "core", "room"],
  ["p", [7], "plan", "proof"], ["q", [7], "proof", "booking"],
  ["m", [9], "host", "pc"], ["n", [9], "host", "phone"], ["o", [9], "host", "pad"],
];

/** Where the middle of a part is, in hundredths of the stage's width, and its size. A part not named is folded into the core. */
const wide = {
  height: 90,
  rest: [50, 45],
  0: { core: [50, 45, 3.3], seed1: [26, 21, 1], seed2: [74, 21, 1], seed3: [26, 69, 1], seed4: [74, 69, 1], seed5: [88, 45, 0.55] },
  1: { say: [50, 34, 1.15], core: [50, 62, 1.25] },
  2: { say: [50, 9, 0.85], fact1: [26, 32], fact2: [74, 32], fact3: [50, 70], core: [50, 45] },
  3: { signup: [50, 46, 1.62], core: [50, 7, 0.8] },
  4: { signup: [25, 21], board: [75, 21], over: [50, 68], need1: [25, 39], need2: [75, 39], need3: [50, 84.500], core: [50, 42] },
  5: { win: [50, 45], title1: [50, 4.500], signup: [24, 26], board: [76, 26], over: [50, 72], link1: [25, 46], link2: [75, 50], core: [50, 46] },
  6: { win: [50, 45], title2: [50, 4.500], plan: [26, 45, 1.15], booking: [75, 26], ask: [75, 69], link3: [50, 20], link4: [75, 48.500], core: [48, 72] },
  7: { win: [50, 45], title2: [50, 4.500], proof: [68, 45, 1.38], plan: [22, 25, 0.9], booking: [22, 66, 0.9], link7: [44, 15], link8: [44, 78] },
  8: { win: [50, 45], title3: [50, 4.500], data: [50, 27, 1.08], auto: [24, 68], room: [76, 68], link5: [20, 42], link6: [80, 42], core: [50, 62] },
  9: { host: [30, 45, 1.3], core: [30, 19], pc: [80, 16], phone: [80, 45], pad: [80, 74] },
};
const narrow = {
  height: 108,
  rest: [50, 54],
  0: { core: [50, 52, 2.700], seed1: [22, 24, 1], seed2: [78, 24, 1], seed3: [22, 80, 1], seed4: [78, 80, 1], seed5: [93, 52, 0.5] },
  1: { say: [50, 36], core: [50, 74, 1.3] },
  2: { say: [50, 8, 0.85], fact1: [25.500, 38], fact2: [74.500, 38], fact3: [50, 88], core: [50, 62] },
  3: { signup: [50, 58, 1.65], core: [50, 8, 0.8] },
  4: { signup: [25.500, 24], board: [74.500, 24], over: [50, 80], need1: [25, 46], need2: [72, 46], need3: [50, 101], core: [50, 56, 0.85] },
  5: { win: [50, 54], title1: [50, 5], signup: [26, 30], board: [74, 30], over: [50, 87], link1: [24, 54], link2: [77, 62], core: [50, 59, 0.85] },
  6: { win: [50, 54], title2: [50, 5], plan: [26, 32], booking: [74, 32], ask: [50, 87], link3: [50, 12.500], link4: [76, 62], core: [30, 62, 0.85] },
  7: { win: [50, 54], title2: [50, 5], plan: [26, 28, 0.9], booking: [74, 28, 0.9], proof: [50, 78, 1.3], link7: [26, 50], link8: [74, 50] },
  8: { win: [50, 54], title3: [50, 5], data: [50, 31], auto: [26, 84], room: [74, 84], link5: [19, 57], link6: [81, 57], core: [50, 62, 0.85] },
  9: { host: [30, 58, 1.12], core: [30, 24, 0.85], pc: [80, 24], phone: [80, 56], pad: [80, 88] },
};

const draw = (way, name) => `<svg class="lines ${name}" viewBox="0 0 100 ${way.height}" aria-hidden="true">${lines.map(([c, [k], from, to]) => `<path class="l-${c}" pathLength="1" d="M${way[k][from].slice(0, 2)}L${way[k][to].slice(0, 2)}"/>`).join("")}${lines.map(([c, [k], from, to]) => `<path class="flow f-${c}" pathLength="1" d="M${way[k][from].slice(0, 2)}L${way[k][to].slice(0, 2)}"/>`).join("")}</svg>`;

export const stage = (k) => `<div class="stage s${k}" aria-hidden="true">${draw(wide, "wide")}${draw(narrow, "narrow")}${parts.map(([c, kind, html]) => `<div class="part ${c}${kind ? ` ${kind}` : ""}">${html}</div>`).join("")}</div>`;

const rules = (way) =>
  [
    `.stage { --tall: ${way.height / 100}; }`,
    `.part { transform: translate(calc(${way.rest[0]}cqw - 50%), calc(${way.rest[1]}cqw - 50%)) scale(0.3); opacity: 0; }`,
    ...scenes.flatMap((_, k) => Object.entries(way[k]).map(([c, [x, y, s = 1]], i) => `.s${k} .${c} { transform: translate(calc(${x}cqw - 50%), calc(${y}cqw - 50%)) scale(${s}); opacity: 1; transition-delay: ${Math.min(i, 7) * 70}ms; }`)),
  ].join("\n");

export const filmCss = () => `/* where everything is in each scene: written by the build from film.js */
${rules(wide)}
@media (max-width: 860px) {
${rules(narrow)}
}
${lines.map(([c, ks]) => ks.map((k) => `.s${k} .l-${c}`).join(", ")).join(", ")} { stroke-dashoffset: 0; transition-delay: 620ms; }
${lines.map(([c, ks]) => ks.map((k) => `.move .live.s${k} .f-${c}`).join(", ")).join(", ")} { opacity: 1; transition: opacity 400ms 1300ms; }
`;
