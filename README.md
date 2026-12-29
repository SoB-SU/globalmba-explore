# globalmba-explore

GlobalMBA Program: an interactive 3D island guide for GlobalMBA students at the School of Business, Soochow University.

Live site: https://sob-su.github.io/globalmba-explore/

A static website (plain HTML / CSS / JavaScript, no build step). Open `index.html` through a local web server to view it.

## 檔案說明

| 檔案 | 用途 |
| --- | --- |
| `index.html`、`quest.js`、`quest.css` | 首頁：3D 島嶼地圖、貓咪 Boba、Ask Boba 問答、資訊面板、Checklist、Quiz |
| `before.html`、`arrival.html`、`daily-life.html`、`map.html`、`help.html` | 各島的內容來源。資訊面板直接嵌入這些頁面的段落；3D 地圖無法載入時也可以直接打開 |
| `main.js` | 共用程式：EN / 中文切換、嵌入模式（面板只顯示頁面的一個段落）、內容頁的「回到探索地圖」按鈕 |
| `styles.css` | 內容頁的樣式 |
| `assets/` | 商學院 Logo、各頁插圖、校園平面圖與保單 PDF |

- 島嶼的名稱、說明和主題清單寫在 `quest.js` 最上方的 `LEVELS`；每個主題對應內容頁的哪一段寫在 `EMBED`。
- Quiz 的 12 道題目寫在 `quest.js` 的 `QZ`。
- Checklist 的勾選紀錄只存在使用者自己的瀏覽器（localStorage），不會傳到任何伺服器。
