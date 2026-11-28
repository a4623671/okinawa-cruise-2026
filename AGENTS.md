# 沖繩郵輪站

## 採買推薦排行

- 五個分類的兩個榜單都要有 30 筆。每筆必須有可辨認的商品本體或包裝照，與卡片品名和型號相符。系列代表照標「款式示例」，影片實拍商品截圖標「影片實拍」。保留圖片出處。
- 用同站的壓縮圖檔，跨榜重複的商品共用圖檔。圖片採延遲載入。影片封面、店面照、標誌及空白圖示不可當作商品照。
- 發布前執行 `node --test tests/rank-photos.test.cjs`。更動榜單或圖片後，在手機寬度逐榜驗證所有懶載圖片都能解碼，並抽查新換的圖片與點圖放大。發布後核對線上版本。
- 替換榜單商品時，保留舊商品的採買 ID，讓已儲存的清單仍能找得到品項。

## 文字版行程樣板

- `itinerary.html` 的文字版（`#txtpre`、`renderTripText()`、`TXT_RAW`、精簡／完整切換）借用 `itinerary-text-mode` skill 的樣板；日後本站或同類旅游／行程專案的文字版直接引用該 skill，不要另立一套。
- skill 位置：`/Volumes/2TB/Projects/ai-workbench/shared/skills/itinerary-text-mode/SKILL.md`（已於 `.agents`、`.config/opencode`、`.claude` 建立共用連結）。
- 部署 repo 為真相；`travel-plan/web/trips/*` 為唯讀快照，不要用快照覆蓋本站。
