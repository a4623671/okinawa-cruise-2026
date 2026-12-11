/* 離線用 service worker
 * 頁面與程式：先上網拿最新版，拿不到（或 6 秒沒回應且手上有舊的）就用存下的。
 * 圖片與地圖元件：先用存下的，沒有才上網。
 * 共用資料（排程、投票、留言）：先上網拿，拿不到才用上次存下的，回應加 x-okc-cached 標記存下的時間。
 * 天氣、路線、地圖圖磚不經過這裡，由頁面自己逾時並用手機裡存的資料。
 * 首頁「下載整個網站」把清單 offline-manifest.json 裡的檔案存進 PACK（offline-pack.js），
 * PACK 不跟版本號一起清掉；上網拿到新版時，PACK 裡有的檔案也一起換新。
 * 改了核心檔案清單或策略時，把 CACHE 版本號加一。
 */
const CACHE = "okc-v6";
const IMG_CACHE = "okc-img-v1";
const PACK = "okc-pack-v1"; // 和 offline-pack.js 同名
const DATA = "okc-data-v1"; // 和 offline-pack.js 同名
const DATA_PREFIX = "https://raw.githubusercontent.com/a4623671/cruise-votes/main/";
const IMG_MAX = 160;
const NET_WAIT = 6000;

const CORE = [
  "./",
  "index.html",
  "final.html",
  "final.js",
  "naha.css",
  "itinerary.html",
  "trip-data.js",
  "trip-timing.js",
  "offline-export.js",
  "guide.html",
  "offline.html",
  "ship.html",
  "ship-nav.js",
  "site-info.js",
  "offline-pack.js",
  "prep.html",
];
const VENDOR = [
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
];
const IMG_HOSTS = ["commons.wikimedia.org", "upload.wikimedia.org", "thumb.wikimedia.org", "i.ytimg.com"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // 一個檔案失敗不影響其他檔案
    await Promise.all(CORE.map(async path => {
      try {
        const res = await fetch(new Request(path, { cache: "reload" }));
        if (res.ok) await cache.put(keyOf(new URL(path, self.registration.scope)), res);
      } catch {}
    }));
    await Promise.all(VENDOR.map(async url => {
      try {
        const res = await fetch(url, { mode: "cors", cache: "reload" });
        if (res.ok) await cache.put(url, res);
      } catch {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keep = new Set([CACHE, IMG_CACHE, PACK, DATA]);
    for (const name of await caches.keys()) if (!keep.has(name)) await caches.delete(name);
    await self.clients.claim();
  })());
});

// 同站檔案不分 ?v= ?t=，都存成同一份
function keyOf(url) {
  const u = new URL(url);
  let path = u.pathname;
  if (path.endsWith("/")) path += "index.html";
  return u.origin + path;
}

function sameOrigin(url) {
  return url.origin === self.location.origin;
}

function isImage(request, url) {
  return request.destination === "image" || /\.(png|jpe?g|webp|gif|svg)$/i.test(url.pathname);
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  // 首頁下載整站時自己存檔，不經過這裡
  if (request.headers.has("x-okc-pack")) return;
  const url = new URL(request.url);

  if (sameOrigin(url)) {
    if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
    if (isImage(request, url)) event.respondWith(staleWhileRevalidate(event, request, keyOf(url)));
    else event.respondWith(networkFirst(request, keyOf(url)));
    return;
  }
  if (request.url.startsWith(DATA_PREFIX) && url.pathname.endsWith(".json")) {
    event.respondWith(networkData(request, DATA_PREFIX + url.pathname.split("/main/")[1]));
    return;
  }
  if (url.hostname === "unpkg.com") {
    event.respondWith(cacheFirst(request, CACHE, request.url));
    return;
  }
  if (IMG_HOSTS.includes(url.hostname) && request.destination === "image") {
    event.respondWith(cacheFirst(request, IMG_CACHE, request.url));
  }
  // 其他（排程、天氣、路線、地圖圖磚）不攔
});

async function networkFirst(request, key) {
  const cache = await caches.open(CACHE);
  const network = fetch(request).then(async res => {
    if (res.ok && res.type === "basic") await saveBoth(cache, key, res);
    return res;
  });
  network.catch(() => {});
  const cached = await matchBoth(cache, key);
  if (!cached) {
    try { return await network; }
    catch { return offlineFallback(request, cache); }
  }
  let timer;
  const slow = new Promise(resolve => { timer = setTimeout(() => resolve(cached), NET_WAIT); });
  try {
    return await Promise.race([network.catch(() => cached), slow]);
  } finally {
    clearTimeout(timer);
  }
}

async function offlineFallback(request, cache) {
  if (request.mode === "navigate") {
    const page = await matchBoth(cache, keyOf(new URL("offline.html", self.registration.scope)));
    if (page) return page;
  }
  return new Response("離線中，這個檔案還沒存到手機。", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

async function cacheFirst(request, cacheName, key) {
  const cache = await caches.open(cacheName);
  const hit = await matchBoth(cache, key);
  if (hit) return hit;
  try {
    const res = await fetch(request);
    if (res.ok || res.type === "opaque") {
      await cache.put(key, res.clone());
      if (cacheName === IMG_CACHE) trim(cache);
    }
    return res;
  } catch {
    return new Response("", { status: 504 });
  }
}

// 同站圖片：先給存下的，背景再上網更新（換了同名圖片也會跟上）
async function staleWhileRevalidate(event, request, key) {
  const cache = await caches.open(IMG_CACHE);
  const hit = await matchBoth(cache, key);
  const update = fetch(request).then(async res => {
    if (res.ok) { await saveBoth(cache, key, res); trim(cache); }
    return res;
  });
  if (hit) {
    event.waitUntil(update.catch(() => {}));
    return hit;
  }
  try { return await update; }
  catch { return new Response("", { status: 504 }); }
}

// 先找一般快取，再找首頁下載的整站包
async function matchBoth(cache, key) {
  return (await cache.match(key)) || (await (await caches.open(PACK)).match(key));
}

// 存進一般快取；整站包裡已有這個檔案就一起換新
async function saveBoth(cache, key, res) {
  const pack = await caches.open(PACK);
  const inPack = await pack.match(key);
  await cache.put(key, res.clone());
  if (inPack) await pack.put(key, res.clone());
}

// 共用資料：先上網；成功就存一份（記下存的時間），斷線才用存下的那份
async function networkData(request, key) {
  const cache = await caches.open(DATA);
  try {
    const res = await fetch(request);
    if (res.ok) {
      const body = await res.clone().arrayBuffer();
      await cache.put(key, new Response(body, {
        headers: { "Content-Type": "application/json; charset=utf-8", "x-okc-saved": String(Date.now()) },
      }));
    }
    return res;
  } catch (error) {
    const hit = await cache.match(key);
    if (!hit) throw error;
    return new Response(await hit.arrayBuffer(), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Expose-Headers": "x-okc-cached",
        "x-okc-cached": hit.headers.get("x-okc-saved") || "0",
      },
    });
  }
}

async function trim(cache) {
  try {
    const keys = await cache.keys();
    for (let i = 0; i < keys.length - IMG_MAX; i++) await cache.delete(keys[i]);
  } catch {}
}
