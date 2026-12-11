# 把 Gemini 金鑰放進 travel-data Worker（給 Mac 上的 Claude Code 照做）

目的：拍收據辨識不再需要每支手機貼金鑰。金鑰只存在 Cloudflare Worker 的 secret，網頁看不到。
網頁那邊（split.js）已經改好：會先試 `POST {Worker}/gemini`，回應裡有 `proxy:true` 就用代理；
代理還沒上線（404 或其他沒有 proxy:true 的回應）時，才退回「手機自己貼金鑰」的舊做法。

**不要把金鑰寫進任何檔案、指令紀錄或 git。** 金鑰只用下面第 4 步的互動輸入。

## 步驟

1. 找到 travel-data Worker 的原始碼（網址 `https://travel-data.a4623671-97c.workers.dev`，有 `/read/<route>`、`/write/<route>` 兩組路由）。
   找不到原始碼就停下來，回報「找不到 Worker 原始碼」，不要重寫整個 Worker。
2. 先備份：在 Worker 原始碼的 git 開一個 `backup/before-gemini-route` 分支並推上去（沒有 git 就整個資料夾複製一份）。
3. 把本資料夾的 `gemini-route.js` 複製進 Worker 專案，在主程式的 fetch 路由加：
   ```js
   import { handleGemini } from "./gemini-route.js";
   // …在 /read、/write 判斷附近：
   if (url.pathname === "/gemini") return handleGemini(request, env, corsHeaders, isAuthorized);
   ```
   - `corsHeaders`：用現有路由回給 `https://a4623671.github.io` 的那組 CORS 標頭。OPTIONS 預檢要允許 `/gemini` 的 `POST`，以及 `Authorization`、`Content-Type` 標頭。
   - `isAuthorized(request)`：把現有 `/write/*` 檢查 `Authorization: Bearer <通行碼>` 的邏輯包成這個函式，回傳 true/false。不要放寬原本的檢查。
4. 設定金鑰（會跳出輸入，請 Fan 自己貼）：
   ```sh
   npx wrangler secret put GEMINI_KEY
   ```
5. 部署：`npx wrangler deploy`
6. 驗證（不需要金鑰，也不需要通行碼；原本的 Worker 會檢查 Origin，所以每個指令都要帶網站的 Origin）：
   ```sh
   W=https://travel-data.a4623671-97c.workers.dev
   O="Origin: https://a4623671.github.io"
   # 6a 瀏覽器預檢：應該是 204，而且有 access-control-allow-origin: https://a4623671.github.io
   curl -s -i -X OPTIONS $W/gemini -H "$O" -H "Access-Control-Request-Method: POST" -H "Access-Control-Request-Headers: authorization,content-type" | head -12
   # 6b 沒通行碼：應該回 {"proxy":true,"ok":false,"status":401,...}，標頭也有 access-control-allow-origin
   curl -s -i -X POST $W/gemini -H "$O" -H "Content-Type: application/json" -d '{}' | grep -i -E "^HTTP|access-control-allow-origin|proxy"
   ```
7. 確認現有功能沒壞（一樣要帶 Origin）：
   ```sh
   curl -s $W/read/votes -H "$O" | head -c 200; echo
   ```
   應該看到投票資料（JSON，有 content 欄位）。沒帶 Origin 會回 `Origin not allowed`，那是原本就有的保護，不是壞掉。
8. 回報：做了哪些檔案修改、第 6a、6b、7 步的實際輸出（不要貼出金鑰或通行碼）。

## 不要做
- 不要把金鑰放進 `wrangler.toml` 的 `[vars]`、程式碼或任何 commit。
- 不要改 `/read`、`/write` 原本的行為與通行碼檢查。
- 失敗就停下來回報錯誤訊息原文，不要繞路。
