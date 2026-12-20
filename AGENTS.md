# 沖繩郵輪站

## 採買推薦排行

- 八個顯示分類（伴手禮、酒類、超商、電器、藥妝、保健品、美妝、小物）名稱最多 3 個字，按鈕等寬；兩個榜單都要有 30 筆（電器是「可直接用」滿 30，有疑慮的另計）。超市零食分類設 `hidden`，只供「我的採買」辨認舊品項，不要刪資料。每筆必須有可辨認的商品本體或包裝照，與卡片品名和型號相符。系列代表照標「款式示例」，影片實拍商品截圖標「影片實拍」。保留圖片出處。
- 用同站的壓縮圖檔，跨榜重複的商品共用圖檔。圖片採延遲載入。影片封面、店面照、標誌及空白圖示不可當作商品照。
- 發布前執行 `node --test tests/rank-photos.test.cjs`。更動榜單或圖片後，在手機寬度逐榜驗證所有懶載圖片都能解碼，並抽查新換的圖片與點圖放大。發布後核對線上版本。
- 替換榜單商品時，保留舊商品的採買 ID，讓已儲存的清單仍能找得到品項。保健品、超市零食、酒類沿用拆分前的 ID 前綴（beauty、gift），搬移的品項標題不可改字。
- `shopping-ranks-data.js` 的 `tags`：電器每筆都要有台灣 110V 可用性標籤（依官方規格）；超商只收飲料、冰品、糖果、蛋糕、餅乾，每筆標 `drink`／`ice`／`candy`／`cake`／`cookie`；移出榜單的品項放進 `formerEntries`。酒類依台灣海關免稅 1.5 公升、年滿 18 歲。
- 電器榜依電壓標籤分兩區顯示：`ok`、`other` 為「可直接用」，其餘（含未標）為「需變壓器／有疑慮」。「可直接用」每榜滿 30 筆。

## 文字版行程樣板

- `itinerary.html` 的文字版（`#txtpre`、`renderTripText()`、`TXT_RAW`、精簡／完整切換）借用 `itinerary-text-mode` skill 的樣板；日後本站或同類旅游／行程專案的文字版直接引用該 skill，不要另立一套。
- skill 位置：`/Volumes/2TB/Projects/ai-workbench/shared/skills/itinerary-text-mode/SKILL.md`（已於 `.agents`、`.config/opencode`、`.claude` 建立共用連結）。
- 部署 repo 為真相；`travel-plan/web/trips/*` 為唯讀快照，不要用快照覆蓋本站。

## 整站離線下載

- 首頁倒數旁的「離線下載」小按鈕依 `offline-manifest.json` 把所有頁面、程式、樣式、圖片、站外圖片和共用資料存進手機（`offline-pack.js`，快取名稱和 `sw.js` 的 PACK、DATA 一致）。
- 清單不用手寫：腳本自動收根目錄所有 .html/.js/.css（admin.html、sw.js 除外）和 `images/` 底下全部檔案，新增圖片放進 `images/` 就會被收進去。但每次新增或修改這些檔案後都要執行 `python3 tools/build-offline-manifest.py` 再發布，清單沒重建，手機就不會存到新檔；`node --test tests/offline-manifest.test.cjs` 會擋下清單沒更新的情況。
- 版本號與管理入口收在頁面右上角的 i 按鈕（`site-info.js`），頁尾不要再放版本號或管理連結、不要留大片空白。

## 手機自動換上新版

- 每個頁面（admin.html、offline.html 除外）都要在 `</body>` 前載入 `site-update.js`；新增頁面時記得加，`tests/sw-update.test.cjs` 會擋。
- 判斷新版靠 `offline-manifest.json` 的 `version`（每次重建清單都會變）和頁面的 Last-Modified，不用手動加版本號；但改完一定要重建清單再發布，否則手機不會發現有新版。
- `sw.js` 網路超過 6 秒先給存下的舊檔時，網路那份到了若不同，會送 `okc-stale` 給該頁；剛打開或從背景切回來直接重新整理，使用中只在底部提示，正在打字不自動重開。
