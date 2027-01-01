/** The pages of Pliform, by what a person wants. The words are the ones Pliform's assistant uses: change both together. */
export const groups = [
  {
    want: "追上進度",
    pages: [
      { name: "總覽", gives: "一眼看到所有專案的進度、卡住的地方和最近的事" },
      { name: "看板", gives: "把每件工作排成待辦、進行中、完成的欄位，點開看細節" },
      { name: "流程", gives: "每件工作照固定步驟一步一步走，不能跳，最後驗收" },
    ],
  },
  {
    want: "把想法做出來",
    pages: [
      { name: "藍圖", gives: "說出想法，畫出資料、畫面和規則的圖，你看圖改圖，AI 照圖做出可以用的系統" },
      { name: "視覺設計", gives: "從想法做出三個明顯不同的介面風格讓你挑，再拉參數調整並延伸到每個畫面" },
    ],
  },
  {
    want: "交給 AI 做",
    pages: [
      { name: "對話", gives: "對專案的頻道說話，@ 一個 AI 成員就開始做，討論跟著任務留下來" },
      { name: "聊天室", gives: "多個 AI 成員在同一個聊天室，你說一句話，由幕後分工，被選到的成員自己回覆" },
      { name: "worker團隊", gives: "建立固定的 AI 成員，各有名字、職責、模型和權限" },
      { name: "多角色協作", gives: "規劃、開發、審查三個角色接力做一件工作，審查不過會退回" },
      { name: "白板", gives: "一個專案裡所有 AI 共用的約定與發現，每一回合自動看到新的" },
      { name: "懸賞", gives: "把小工作貼出來讓有空的 AI 認領，檢查通過就自動接受" },
      { name: "自動化", gives: "定時或在事情發生時自動開工，看得到上次結果和下次時間" },
    ],
  },
  {
    want: "留住資料",
    pages: [
      { name: "資料集", gives: "會一直長大的資料表，每一列都知道從哪裡來、什麼時候抓的，可以往回查" },
      { name: "記憶", gives: "看到並修改 AI 記住的習慣、決定和知識，之後的工作會自動帶入" },
    ],
  },
  {
    want: "看 AI 做得怎樣",
    pages: [
      { name: "Run", gives: "每一次 AI 工作的清單：做到哪、做了什麼、可以停止" },
      { name: "待決", gives: "所有等人同意或選擇的問題集中在一頁回答" },
      { name: "評估", gives: "花費、品質和人介入的次數，可以依專案、AI 成員比較" },
    ],
  },
];
