/* 首頁「下載整個網站」：把 offline-manifest.json 列的檔案全部存進手機（PACK 快取），
 * 共用資料存進 DATA 快取；sw.js 斷線時從這兩處拿。名稱要和 sw.js 一致。
 * 再按一次只抓有改過或還沒存到的檔案。
 */
const OfflinePack = (() => {
  const PACK = "okc-pack-v1";
  const DATA = "okc-data-v1";
  const scope = new URL("./", location.href);
  const META = scope.origin + scope.pathname + "__okc-pack-meta.json";
  const MANIFEST = scope.origin + scope.pathname + "offline-manifest.json";
  const EXT_GUESS = 150 * 1024; // 站外圖片大小未知，進度條先用這個估
  const PARALLEL = 6;

  // 和 sw.js 的 keyOf 相同：不分 ?v= ?t=，資料夾等於 index.html
  function keyOf(url) {
    const u = new URL(url, scope);
    let path = u.pathname;
    if (path.endsWith("/")) path += "index.html";
    return u.origin + path;
  }

  function supported() {
    return "caches" in window && "serviceWorker" in navigator && window.isSecureContext;
  }

  async function readMeta() {
    try {
      const hit = await (await caches.open(PACK)).match(META);
      return hit ? await hit.json() : null;
    } catch { return null; }
  }

  async function writeMeta(meta) {
    const pack = await caches.open(PACK);
    await pack.put(META, new Response(JSON.stringify(meta), { headers: { "Content-Type": "application/json" } }));
  }

  // 有網路拿最新清單（順便存一份），沒網路用存下的
  async function manifest() {
    const pack = await caches.open(PACK);
    try {
      const res = await fetch(MANIFEST + "?t=" + Date.now(), {
        cache: "no-store", headers: { "x-okc-pack": "1" }, signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const m = await res.clone().json();
      if (!m?.version || !Array.isArray(m.files)) throw new Error("清單格式不符");
      await pack.put(MANIFEST, res);
      return { m, online: true };
    } catch {
      const hit = await pack.match(MANIFEST);
      return { m: hit ? await hit.json() : null, online: false };
    }
  }

  // 還沒存或有改過的檔案
  async function todo(m, meta) {
    const pack = await caches.open(PACK);
    const done = meta?.files || {};
    const list = [];
    for (const f of m.files) {
      if (done[f.u] === f.h && await pack.match(keyOf(f.u))) continue;
      list.push({ kind: "local", u: f.u, h: f.h, size: f.s });
    }
    for (const u of m.external || []) {
      if (await pack.match(new URL(u).href)) continue;
      list.push({ kind: "ext", u, size: EXT_GUESS });
    }
    return list;
  }

  async function sha12(buffer) {
    try {
      const d = new Uint8Array(await crypto.subtle.digest("SHA-1", buffer));
      return [...d].map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 12);
    } catch { return ""; }
  }

  async function getLocal(item, pack) {
    const url = new URL(item.u, scope).href;
    const res = await fetch(url, { cache: "no-cache", headers: { "x-okc-pack": "1" } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const body = await res.arrayBuffer();
    const headers = { "Content-Type": res.headers.get("Content-Type") || "application/octet-stream" };
    const modified = res.headers.get("Last-Modified");
    if (modified) headers["Last-Modified"] = modified; // 離線開啟時「網頁更新」時間才正確
    await pack.put(keyOf(url), new Response(body, { headers }));
    // 剛發布時伺服器可能還給舊檔：先存著用，但不記成最新版，下次按更新會再抓
    const actual = await sha12(body);
    return { bytes: body.byteLength, fresh: !actual || actual === item.h };
  }

  async function getExternal(item, pack) {
    const key = new URL(item.u).href;
    let res;
    try {
      res = await fetch(key, { mode: "cors", cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
    } catch {
      res = await fetch(key, { mode: "no-cors" }); // 不給讀內容的圖片站：存成不透明檔案，照樣能顯示
      if (res.type !== "opaque" && !res.ok) throw new Error("HTTP " + res.status);
    }
    await pack.put(key, res.clone());
    const size = Number(res.headers.get("Content-Length")) || item.size;
    return { bytes: res.type === "opaque" ? item.size : size, fresh: true };
  }

  async function getData(urls) {
    const cache = await caches.open(DATA);
    let ok = 0;
    await Promise.all(urls.map(async u => {
      try {
        const res = await fetch(u + "?t=" + Date.now(), { cache: "no-store", signal: AbortSignal.timeout(10000) });
        if (!res.ok || res.headers.get("x-okc-cached")) return; // 斷線時 sw.js 給的舊資料不算
        const body = await res.arrayBuffer();
        JSON.parse(new TextDecoder().decode(body));
        await cache.put(u, new Response(body, {
          headers: { "Content-Type": "application/json; charset=utf-8", "x-okc-saved": String(Date.now()) },
        }));
        ok++;
      } catch {}
    }));
    return ok;
  }

  async function ensureWorker() {
    const reg = await navigator.serviceWorker.register("sw.js");
    await Promise.race([
      navigator.serviceWorker.ready,
      new Promise((_, reject) => setTimeout(() => reject(new Error("離線功能啟動逾時")), 15000)),
    ]);
    return reg;
  }

  // onProgress({done, total, bytes, totalBytes})
  async function download(onProgress) {
    if (!supported()) throw new Error("這個瀏覽器不支援離線使用，請改用 Chrome 或 Safari 開啟。");
    try { await navigator.storage?.persist?.(); } catch {}
    await ensureWorker();
    const { m, online } = await manifest();
    if (!m || !online) throw new Error("現在連不上網站，連上網路後再按一次。");
    const meta = (await readMeta()) || { files: {} };
    const list = await todo(m, meta);
    const totalBytes = list.reduce((sum, item) => sum + item.size, 0);
    try {
      const est = await navigator.storage?.estimate?.();
      if (est && est.quota - est.usage < totalBytes * 1.2) {
        throw new Error("手機可用空間不足，約需 " + mb(totalBytes) + " MB。");
      }
    } catch (error) { if (/空間不足/.test(error.message)) throw error; }

    const pack = await caches.open(PACK);
    const failed = [];
    let done = 0, bytes = 0, stale = 0, next = 0;
    const report = () => onProgress?.({ done, total: list.length, bytes, totalBytes });
    report();
    async function worker() {
      while (next < list.length) {
        const item = list[next++];
        let result = null;
        for (let attempt = 0; attempt < 3 && !result; attempt++) {
          try { result = item.kind === "local" ? await getLocal(item, pack) : await getExternal(item, pack); }
          catch { await new Promise(r => setTimeout(r, 600 * (attempt + 1))); }
        }
        if (!result) failed.push(item.u);
        else if (item.kind === "local") {
          if (result.fresh) meta.files[item.u] = item.h;
          else { stale++; delete meta.files[item.u]; }
        }
        done++;
        bytes += item.size;
        report();
      }
    }
    await Promise.all(Array.from({ length: Math.min(PARALLEL, list.length) }, worker));
    const dataOk = await getData(m.data || []);

    // 清單已拿掉的舊檔案不再記
    const keep = new Set(m.files.map(f => f.u));
    for (const u of Object.keys(meta.files)) if (!keep.has(u)) delete meta.files[u];
    Object.assign(meta, { version: m.version, at: Date.now(), failed, stale, dataOk, dataTotal: (m.data || []).length });
    await writeMeta(meta);
    return { ...(await check(m)), failed, stale, dataOk, dataTotal: meta.dataTotal, fetched: list.length };
  }

  // 逐一確認清單裡每個檔案都在手機裡
  async function check(m) {
    const pack = await caches.open(PACK);
    const data = await caches.open(DATA);
    const missing = [];
    let have = 0;
    for (const f of m.files) (await pack.match(keyOf(f.u))) ? have++ : missing.push(f.u);
    for (const u of m.external || []) (await pack.match(new URL(u).href)) ? have++ : missing.push(u);
    let dataHave = 0;
    for (const u of m.data || []) if (await data.match(u)) dataHave++;
    return { have, total: m.files.length + (m.external || []).length, missing, dataHave, dataTotal: (m.data || []).length };
  }

  // 首頁打開時看狀態：沒下載過、已下載、有新版
  async function status() {
    if (!supported()) return { state: "unsupported" };
    const meta = await readMeta();
    const { m, online } = await manifest();
    if (!m) return { state: "none", online };
    const sizeAll = m.files.reduce((s, f) => s + f.s, 0) + (m.external || []).length * EXT_GUESS;
    if (!meta?.version) return { state: "none", online, sizeAll };
    const result = await check(m);
    const list = online ? await todo(m, meta) : [];
    const updateBytes = list.reduce((s, item) => s + item.size, 0);
    if (online) getData(m.data || []).catch(() => {}); // 有網路就順手把排程等資料換新
    return {
      state: list.length ? "update" : result.missing.length ? "partial" : "ready",
      online, meta, sizeAll, updateBytes, updateCount: list.length, ...result,
    };
  }

  const mb = n => (n / 1048576).toFixed(n < 10485760 ? 1 : 0);
  return { supported, status, download, mb };
})();
