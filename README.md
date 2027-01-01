# Pliform-pages

Pliform 的公開網站。靜態網頁，由 Cloudflare Worker 提供。

```sh
npm run preview   # 產生 dist/ 並在 http://localhost:4320 打開，不用先安裝套件
```

改了標題之後，執行 `npm ci` 與 `npm run fonts` 重做標題的字體。忘了的話，產生網頁時會提醒。

| 要改的內容 | 位置 |
| :--- | :--- |
| 可以下載的版本 | `src/release.js`。Docker 主機公開後填版本與 `compose.yml` 的網址，下載頁就會出現下載按鈕。步驟在 `src/pages/download.js`，只寫試過的 |
| 首頁投影片的文字、畫面與位置 | `src/film.js`。位置有電腦與手機兩份 |
| 首頁投影片怎麼播放 | `src/public/film.js`。螢幕太矮或沒有 JavaScript 時，每一段是一張靜態的圖 |
| 菱形背景 | `src/public/mosaic.js` |
| 下載頁 | `src/pages/download.js` |
| 還沒做的頁面 | `src/planned.js` |
| 顏色、字體與版面 | `src/site.css`，最上面是淺色與深色的顏色 |

## 發布

只要設定一次，之後 `main` 有更新就會自動發布。在 Cloudflare 的 Workers & Pages 匯入這個庫，名稱填 `pliform-pages`，Build command 留空，Deploy command 留 `npx wrangler deploy`。產生網頁的指令寫在 `wrangler.jsonc`，部署時會自動執行。

標題的字體是 Noto Sans TC，授權見 [src/fonts/OFL.md](src/fonts/OFL.md)。
