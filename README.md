# globalmba-explore
GlobalMBA Explorer: an interactive island map for GlobalMBA students at the School of Business, Soochow University.

A static website (plain HTML / CSS / JavaScript, no build step). Open `index.html` through a local web server to view it.

## 檔案說明

| 檔案 | 用途 |
| --- | --- |
| `index.html`、`explore.js`、`explore.css` | 首頁：互動島嶼地圖（拖曳、縮放、貓咪麻糬（Mochi）角色、探索護照、小挑戰、夜景） |
| `before.html`、`arrival.html`、`daily-life.html`、`map.html`、`help.html` | 各島的完整指南頁 |
| `quiz.html`、`quiz-data.js` | 小測驗頁；題目放在 `quiz-data.js`，地圖上的小挑戰也用同一份題目 |
| `styles.css` | 全站共用樣式 |
| `main.js` | 全站共用程式：EN / 中文切換、搜尋（文字＋語音）、探索紀錄、「回到探索地圖」按鈕 |
| `assets/` | Logo、插畫、校園平面圖與保單 PDF |

- 島嶼的名稱、說明和「這座島上有什麼」清單寫在 `explore.js` 最上方的 `ISL`。
- 探索紀錄和待辦事項只存在使用者自己的瀏覽器（localStorage），不會傳到任何伺服器。
