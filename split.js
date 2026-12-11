/* 分帳：帳本存在共用資料區 cruise-votes/images.json 的 "splitbill" 欄位。
   同步服務（travel-data Worker）只開放固定幾個檔案，沒有獨立的分帳檔，所以暫放在 images.json；
   guide.html 讀 images.json 時只認得卡片編號（像 naha#3），"splitbill" 對不到卡片會直接略過。
   之後同步服務若加了自己的分帳檔，只要改下面的 API 網址與 SLOT。 */
(function () {
  "use strict";
  var API = "https://api.github.com/repos/a4623671/cruise-votes/contents/images.json";
  var SLOT = "splitbill";
  var CURS = { JPY: "日圓", TWD: "台幣", USD: "美元" };
  var SYM = { JPY: "¥", TWD: "NT$", USD: "US$" };

  /* ---------- 純計算（測試會直接呼叫） ---------- */
  function empty() { return { v: 1, members: {}, rates: { ts: "", JPY: 0, USD: 0 }, settle: { ts: "", cur: "JPY" }, entries: {} }; }
  function norm(doc) {
    var d = empty();
    if (!doc || typeof doc !== "object") return d;
    if (doc.members && typeof doc.members === "object") d.members = Object.assign({}, doc.members);
    if (doc.rates && typeof doc.rates === "object") d.rates = Object.assign(d.rates, doc.rates);
    if (doc.settle && typeof doc.settle === "object") d.settle = Object.assign(d.settle, doc.settle);
    if (doc.entries && typeof doc.entries === "object") d.entries = Object.assign({}, doc.entries);
    return d;
  }
  function newer(a, b) { return !a ? b : !b ? a : String(b.ts || "") > String(a.ts || "") ? b : a; }
  /* 兩份帳本合在一起：每筆帳、每個成員各自取較新的那份，所以兩支手機同時記帳不會蓋掉對方 */
  function merge(a, b) {
    a = norm(a); b = norm(b);
    var out = empty();
    [a.members, b.members].forEach(function (m) { Object.keys(m).forEach(function (k) { out.members[k] = newer(out.members[k], m[k]); }); });
    [a.entries, b.entries].forEach(function (m) { Object.keys(m).forEach(function (k) { out.entries[k] = newer(out.entries[k], m[k]); }); });
    out.rates = newer(a.rates, b.rates) || out.rates;
    out.settle = newer(a.settle, b.settle) || out.settle;
    return out;
  }
  function liveEntries(doc) {
    return Object.keys(doc.entries).map(function (k) { return doc.entries[k]; })
      .filter(function (e) { return e && !e.del && e.amt > 0 && e.payer; });
  }
  function liveMembers(doc) {
    return Object.keys(doc.members).filter(function (k) { return doc.members[k] && !doc.members[k].del; })
      .sort(function (x, y) { return String(doc.members[x].ts).localeCompare(String(doc.members[y].ts)); });
  }
  /* 一筆帳每個人該出多少（原幣別） */
  function shares(e) {
    var parts = e.parts || {}, names = Object.keys(parts).filter(function (n) { return +parts[n] > 0; }), out = {};
    if (!names.length) return out;
    if (e.mode === "amt") { names.forEach(function (n) { out[n] = +parts[n]; }); return out; }
    var w = names.map(function (n) { return e.mode === "shr" ? +parts[n] : 1; }), tot = w.reduce(function (s, x) { return s + x; }, 0);
    names.forEach(function (n, i) { out[n] = e.amt * w[i] / tot; });
    return out;
  }
  /* 換算：rates 是 1 單位外幣值多少台幣 */
  function rateOf(rates, cur) { return cur === "TWD" ? 1 : +rates[cur] || 0; }
  function convert(x, from, to, rates) {
    if (from === to) return x;
    var a = rateOf(rates, from), b = rateOf(rates, to);
    if (!a || !b) return NaN;
    return x * a / b;
  }
  function balances(doc, cur) {
    var bal = {}, missing = {};
    liveMembers(doc).forEach(function (n) { bal[n] = 0; });
    liveEntries(doc).forEach(function (e) {
      var k = convert(1, e.cur, cur, doc.rates);
      if (isNaN(k)) { missing[e.cur === cur ? cur : (e.cur === "TWD" ? cur : e.cur)] = true; return; }
      bal[e.payer] = (bal[e.payer] || 0) + e.amt * k;
      var s = shares(e);
      Object.keys(s).forEach(function (n) { bal[n] = (bal[n] || 0) - s[n] * k; });
    });
    return { bal: bal, missing: Object.keys(missing) };
  }
  /* 最少轉帳：欠最多的先給收最多的 */
  function settle(bal, unit) {
    unit = unit || 1;
    var cr = [], db = [], pays = [], half = unit / 2;
    /* 用沒四捨五入的數字配對，只把每筆轉帳金額取整，避免差一塊錢 */
    Object.keys(bal).forEach(function (n) {
      var v = bal[n];
      if (v >= half) cr.push({ n: n, v: v }); else if (v <= -half) db.push({ n: n, v: -v });
    });
    cr.sort(function (a, b) { return b.v - a.v; }); db.sort(function (a, b) { return b.v - a.v; });
    var i = 0, j = 0;
    while (i < db.length && j < cr.length) {
      var x = Math.min(db[i].v, cr[j].v), amt = Math.round(x / unit) * unit;
      if (amt >= unit) pays.push({ from: db[i].n, to: cr[j].n, amt: Math.round(amt * 100) / 100 });
      db[i].v -= x; cr[j].v -= x;
      if (db[i].v < half) i++;
      if (cr[j].v < half) j++;
    }
    return pays;
  }
  var core = { empty: empty, merge: merge, shares: shares, convert: convert, balances: balances, settle: settle, liveMembers: liveMembers, liveEntries: liveEntries };
  if (typeof module !== "undefined") { module.exports = core; return; }
  window.SplitCore = core;

  /* ---------- 畫面 ---------- */
  var LS_DOC = "ok_split_doc_v1", LS_PEND = "ok_split_pending_v1", NAME_KEY = "discuss_name_v1", NAMES_KEY = "discuss_names_v1";
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function now() { return new Date().toISOString(); }
  function uid() { return "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function me() { try { return localStorage.getItem(NAME_KEY) || ""; } catch (e) { return ""; } }

  var remote = norm(load(LS_DOC, null));
  var pending = norm(load(LS_PEND, null));
  var hasPending = function () { return Object.keys(pending.entries).length || Object.keys(pending.members).length || pending.rates.ts || pending.settle.ts; };
  var view = function () { return merge(remote, pending); };
  var syncing = false, syncMsg = "", syncBad = false, lastOk = load("ok_split_ok_v1", "");

  function change(fn) {
    fn(pending);
    save(LS_PEND, pending);
    render();
    sync();
  }

  /* 讀寫 images.json（GitHub contents 格式：base64 + sha） */
  function b64d(s) { return decodeURIComponent(escape(atob(String(s).replace(/\s/g, "")))); }
  function b64e(s) { return btoa(unescape(encodeURIComponent(s))); }
  function getFile() {
    return TripData.read(API + "?t=" + Date.now(), { headers: { Accept: "application/vnd.github+json" }, cache: "no-store" }).then(function (r) {
      if (r.status === 404) return { sha: null, data: {} };
      if (!r.ok) throw new Error("讀取失敗（" + r.status + "）");
      return r.json().then(function (j) {
        var data = {};
        try { data = JSON.parse(b64d(j.content)) || {}; } catch (e) { data = {}; }
        if (typeof data !== "object" || Array.isArray(data)) throw new Error("共用資料格式不對，先不寫入");
        return { sha: j.sha || null, data: data };
      });
    });
  }
  function putFile(data, sha) {
    var body = { message: "splitbill " + now(), content: b64e(JSON.stringify(data)) };
    if (sha) body.sha = sha;
    return TripData.write(API, { method: "PUT", headers: { Accept: "application/vnd.github+json", "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(function (r) {
      if (r.status === 409 || r.status === 422) { var e = new Error("conflict"); e.conflict = true; throw e; }
      if (r.status === 401 || r.status === 403) { var a = new Error("需要通行碼才能送出"); a.auth = true; throw a; }
      if (!r.ok) throw new Error("送出失敗（" + r.status + "）");
      return r;
    });
  }
  function sync() {
    if (syncing) return;
    syncing = true; syncMsg = hasPending() ? "送出中…" : "更新中…"; syncBad = false; paintSync();
    var sent = norm(JSON.parse(JSON.stringify(pending)));
    function attempt(left) {
      return getFile().then(function (f) {
        var merged = merge(f.data[SLOT], sent);
        if (!hasPending()) return merged;
        var data = Object.assign({}, f.data); data[SLOT] = merged;
        return putFile(data, f.sha).then(function () { return merged; });
      }).catch(function (e) {
        if (e.conflict && left > 0) return attempt(left - 1);
        throw e;
      });
    }
    attempt(2).then(function (merged) {
      remote = merged; save(LS_DOC, remote);
      /* 送出期間又記的帳留著，下次再送 */
      var still = norm(pending);
      Object.keys(sent.entries).forEach(function (k) { if (still.entries[k] && still.entries[k].ts === sent.entries[k].ts) delete still.entries[k]; });
      Object.keys(sent.members).forEach(function (k) { if (still.members[k] && still.members[k].ts === sent.members[k].ts) delete still.members[k]; });
      if (still.rates.ts === sent.rates.ts) still.rates = empty().rates;
      if (still.settle.ts === sent.settle.ts) still.settle = empty().settle;
      pending = still; save(LS_PEND, pending);
      lastOk = now(); save("ok_split_ok_v1", lastOk);
      syncMsg = ""; syncBad = false;
    }).catch(function (e) {
      syncBad = true;
      syncMsg = e.auth ? "需要通行碼才能送出" : (navigator.onLine === false ? "沒網路，先存在這支手機" : (e.message || "同步失敗"));
      if (e.auth && TripData.askKey && !sync.asked) { sync.asked = true; setTimeout(function () { if (TripData.askKey()) sync(); }, 50); }
    }).then(function () {
      syncing = false; render();
      if (!syncBad && hasPending()) sync();
    });
  }
  window.addEventListener("online", sync);
  window.addEventListener("trip-sync-settings-changed", function () { sync.asked = false; sync(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) sync(); });

  function fmt(x, cur) {
    var d = cur === "JPY" ? 0 : cur === "TWD" ? 0 : 2;
    var v = Math.round(Math.abs(x) * Math.pow(10, d)) / Math.pow(10, d);
    return SYM[cur] + v.toLocaleString("zh-TW", { minimumFractionDigits: 0, maximumFractionDigits: d });
  }
  function paintSync() {
    var el = $("sync"), n = hasPending() ? (Object.keys(pending.entries).length) : 0;
    el.className = "sync" + (syncBad ? " err" : "");
    if (syncMsg) el.textContent = syncMsg + (syncBad && n ? "（" + n + " 筆）" : "");
    else if (lastOk) { var t = new Date(lastOk); el.textContent = "已同步 " + (t.getMonth() + 1) + "/" + t.getDate() + " " + t.getHours() + ":" + String(t.getMinutes()).padStart(2, "0"); }
    else el.textContent = "";
    el.onclick = syncBad ? function () { sync.asked = false; sync(); } : null;
  }

  function render() {
    var doc = view(), cur = doc.settle.cur || "JPY", members = liveMembers(doc), ents = liveEntries(doc);
    paintSync();
    document.querySelectorAll("[data-settle]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.settle === cur)); });
    /* 結算 */
    var r = balances(doc, cur), miss = $("rateMissing");
    miss.hidden = !r.missing.length;
    if (r.missing.length) miss.textContent = "有 " + r.missing.map(function (c) { return CURS[c]; }).join("、") + "的帳目還沒填匯率，先沒算進去。下面「匯率」填好就會算。";
    var pays = settle(r.bal, cur === "USD" ? 0.01 : 1);
    $("settleNote").textContent = ents.length ? (cur === "TWD" ? "照下面匯率換成台幣" : "以日圓計") : "";
    $("pays").innerHTML = !ents.length ? '<p class="empty">還沒有帳目。按右下「＋ 記一筆」開始。</p>' :
      !pays.length ? '<p class="empty">目前大家都扯平了。</p>' :
      pays.map(function (p) { return '<div class="pay">' + esc(p.from) + ' → ' + esc(p.to) + '<span style="flex:1"></span><b>' + fmt(p.amt, cur) + "</b></div>"; }).join("");
    $("bals").innerHTML = Object.keys(r.bal).map(function (n) {
      var v = r.bal[n], rv = Math.round(v);
      return '<div class="bal"><span>' + esc(n) + '</span><span class="' + (rv > 0 ? "pos" : rv < 0 ? "neg" : "") + '">' + (rv > 0 ? "該收 " : rv < 0 ? "該付 " : "") + fmt(v, cur) + "</span></div>";
    }).join("") || '<p class="empty">還沒有成員。</p>';
    /* 帳目，新的在上面，依日期分組 */
    ents.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)) || String(b.created || b.ts).localeCompare(String(a.created || a.ts)); });
    var tot = {}; ents.forEach(function (e) { tot[e.cur] = (tot[e.cur] || 0) + e.amt; });
    $("cnt").textContent = ents.length ? ents.length + " 筆，共 " + Object.keys(tot).map(function (c) { return fmt(tot[c], c); }).join("＋") : "";
    var lastDay = "", html = "";
    ents.forEach(function (e) {
      if (e.date !== lastDay) { lastDay = e.date; html += '<div class="day">' + esc(dayLabel(e.date)) + "</div>"; }
      var s = shares(e), who = Object.keys(s);
      var how = e.mode === "eq" ? (who.length === members.length && members.length > 1 ? "全員平分" : who.join("、") + " 平分")
        : e.mode === "shr" ? who.map(function (n) { return n + "×" + (+e.parts[n]); }).join("、")
        : who.map(function (n) { return n + " " + fmt(s[n], e.cur); }).join("、");
      html += '<div class="ent' + (pending.entries[e.id] ? " wait" : "") + '"><div class="t"><span class="ti">' + esc(e.title || "（沒寫名稱）") + '</span><span class="am">' + fmt(e.amt, e.cur) + '</span></div><div class="m">' + esc(e.payer) + " 付・" + esc(how) + (e.by ? "・" + esc(e.by) + " 記" : "") + '</div><div class="a"><button class="btn sm" type="button" data-edit="' + esc(e.id) + '">修改</button></div></div>';
    });
    $("list").innerHTML = html || '<p class="empty">還沒有帳目。</p>';
    /* 成員 */
    var used = {}; ents.forEach(function (e) { used[e.payer] = 1; Object.keys(e.parts || {}).forEach(function (n) { used[n] = 1; }); });
    $("members").innerHTML = members.map(function (n) {
      return '<button type="button" class="chip" data-member="' + esc(n) + '" aria-pressed="' + (n === me()) + '" title="' + (used[n] ? "有帳目，不能刪" : "點一下可刪除") + '">' + esc(n) + (n === me() ? "（我）" : "") + "</button>";
    }).join("") || '<p class="empty">先加入一起出遊的人。</p>';
    $("members").dataset.used = JSON.stringify(Object.keys(used));
    /* 匯率 */
    ["JPY", "USD"].forEach(function (c) { var el = $("r" + c); if (document.activeElement !== el) el.value = +doc.rates[c] ? doc.rates[c] : ""; });
  }
  function dayLabel(d) {
    if (!d) return "沒填日期";
    var p = d.split("-"), w = "日一二三四五六"[new Date(+p[0], +p[1] - 1, +p[2]).getDay()];
    return (+p[1]) + "/" + (+p[2]) + "（" + w + "）";
  }

  /* ---------- 成員、匯率、結算幣別 ---------- */
  function addMember(n) {
    n = String(n || "").trim();
    if (!n || n.length > 12 || /[<>\x00-\x1f\x7f]/.test(n)) return false;
    if (liveMembers(view()).indexOf(n) >= 0) return true;
    change(function (p) { p.members[n] = { ts: now() }; });
    return true;
  }
  $("addMember").onclick = function () { var i = $("newMember"); if (addMember(i.value)) i.value = ""; else i.focus(); };
  $("newMember").onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); $("addMember").click(); } };
  $("members").onclick = function (e) {
    var b = e.target.closest("[data-member]"); if (!b) return;
    var n = b.dataset.member, used = JSON.parse($("members").dataset.used || "[]");
    if (used.indexOf(n) >= 0) { alert(n + " 還有帳目，先把相關帳目改掉才能刪。"); return; }
    if (!confirm("把 " + n + " 從成員刪掉？")) return;
    change(function (p) { p.members[n] = { ts: now(), del: true }; });
  };
  ["JPY", "USD"].forEach(function (c) {
    $("r" + c).onchange = function () {
      var v = parseFloat(this.value);
      if (this.value !== "" && !(v > 0)) { this.value = ""; return; }
      var cur = view().rates;
      change(function (p) { p.rates = Object.assign({}, cur, { ts: now() }); p.rates[c] = v > 0 ? v : 0; });
    };
  });
  document.querySelectorAll("[data-settle]").forEach(function (b) {
    b.onclick = function () { var c = b.dataset.settle; change(function (p) { p.settle = { ts: now(), cur: c }; }); };
  });

  /* ---------- 記一筆／修改 ---------- */
  var editing = null, mode = "eq", parts = {};
  function openForm(id) {
    var doc = view(), members = liveMembers(doc);
    if (!members.length) {
      var n = me() || prompt("先加入一起出遊的人。你的名字是？");
      if (!n || !addMember(n)) return;
      doc = view(); members = liveMembers(doc);
    }
    var e = id ? doc.entries[id] : null;
    editing = e ? JSON.parse(JSON.stringify(e)) : null;
    $("dlgTitle").textContent = e ? "修改這筆" : "記一筆";
    $("fTitle").value = e ? e.title : "";
    $("fAmt").value = e ? e.amt : "";
    $("fCur").value = e ? e.cur : (load("ok_split_cur_v1", "JPY") || "JPY");
    $("fDate").value = e ? e.date : localDate();
    var payers = members.slice(); if (e && payers.indexOf(e.payer) < 0) payers.push(e.payer);
    $("fPayer").innerHTML = payers.map(function (n) { return "<option>" + esc(n) + "</option>"; }).join("");
    $("fPayer").value = e ? e.payer : (members.indexOf(me()) >= 0 ? me() : members[0]);
    mode = e ? e.mode : "eq";
    parts = {};
    if (e) Object.keys(e.parts || {}).forEach(function (n) { parts[n] = e.parts[n]; });
    else members.forEach(function (n) { parts[n] = 1; });
    $("fDel").hidden = !e; $("fErr").textContent = "";
    paintParts();
    $("dlg").showModal();
    if (!e) $("fTitle").focus();
  }
  function localDate() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function paintParts() {
    var members = liveMembers(view()), names = members.slice();
    Object.keys(parts).forEach(function (n) { if (names.indexOf(n) < 0) names.push(n); });
    document.querySelectorAll("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === mode)); });
    var cur = $("fCur").value;
    $("parts").innerHTML = names.map(function (n) {
      var on = +parts[n] > 0;
      if (mode === "eq") return '<div class="prow"><label class="nm"><input type="checkbox" data-p="' + esc(n) + '"' + (on ? " checked" : "") + "> " + esc(n) + "</label></div>";
      return '<div class="prow"><span class="nm">' + esc(n) + '</span><input type="number" inputmode="decimal" min="0" step="' + (mode === "shr" ? "0.5" : "any") + '" data-p="' + esc(n) + '" value="' + (on ? +parts[n] : "") + '" placeholder="' + (mode === "shr" ? "份數" : CURS[cur]) + '" aria-label="' + esc(n) + (mode === "shr" ? " 的份數" : " 的金額") + '"></div>';
    }).join("");
    paintSum();
  }
  function paintSum() {
    var amt = parseFloat($("fAmt").value) || 0, cur = $("fCur").value, el = $("partSum"), on = Object.keys(parts).filter(function (n) { return +parts[n] > 0; });
    el.className = "sum";
    if (!on.length) { el.textContent = "至少選一個人"; el.className = "sum bad"; return; }
    if (mode === "amt") {
      var s = on.reduce(function (t, n) { return t + +parts[n]; }, 0), diff = Math.round((amt - s) * 100) / 100;
      el.textContent = diff === 0 ? "加起來剛好 " + fmt(amt, cur) : (diff > 0 ? "還差 " : "多了 ") + fmt(diff, cur) + "（總額 " + fmt(amt, cur) + "）";
      if (diff !== 0) el.className = "sum bad";
      return;
    }
    if (!amt) { el.textContent = on.length + " 人分"; return; }
    var sh = shares({ amt: amt, mode: mode, parts: parts });
    el.textContent = on.map(function (n) { return n + " " + fmt(sh[n], cur); }).join("、");
  }
  $("parts").addEventListener("input", function (e) {
    var t = e.target; if (!t.dataset.p) return;
    parts[t.dataset.p] = t.type === "checkbox" ? (t.checked ? 1 : 0) : (parseFloat(t.value) || 0);
    paintSum();
  });
  $("fAmt").addEventListener("input", paintSum);
  $("fCur").addEventListener("change", paintParts);
  document.querySelectorAll("[data-mode]").forEach(function (b) {
    b.onclick = function () {
      var m = b.dataset.mode; if (m === mode) return;
      var on = Object.keys(parts).filter(function (n) { return +parts[n] > 0; });
      var amt = parseFloat($("fAmt").value) || 0;
      var sh = shares({ amt: amt, mode: mode, parts: parts });
      parts = {};
      on.forEach(function (n) { parts[n] = m === "amt" ? Math.round((sh[n] || 0) * 100) / 100 : 1; });
      mode = m; paintParts();
    };
  });
  $("fCancel").onclick = function () { $("dlg").close(); };
  $("fDel").onclick = function () {
    if (!editing || !confirm("刪除「" + (editing.title || "這筆") + "」？")) return;
    var id = editing.id;
    change(function (p) { p.entries[id] = Object.assign({}, editing, { del: true, ts: now(), by: me() || editing.by }); });
    $("dlg").close();
  };
  $("form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var err = $("fErr"), amt = parseFloat($("fAmt").value), cur = $("fCur").value;
    var on = {}; Object.keys(parts).forEach(function (n) { if (+parts[n] > 0) on[n] = +parts[n]; });
    if (!$("fTitle").value.trim()) { err.textContent = "寫一下買了什麼"; $("fTitle").focus(); return; }
    if (!(amt > 0)) { err.textContent = "金額要大於 0"; $("fAmt").focus(); return; }
    if (!Object.keys(on).length) { err.textContent = "至少選一個人"; return; }
    if (mode === "amt") {
      var s = Object.keys(on).reduce(function (t, n) { return t + on[n]; }, 0);
      if (Math.abs(s - amt) > 0.005) { err.textContent = "每個人的金額加起來要等於總額"; return; }
    }
    var id = editing ? editing.id : uid(), t = now();
    var e = { id: id, ts: t, created: editing ? (editing.created || editing.ts) : t, by: me() || (editing && editing.by) || "", title: $("fTitle").value.trim().slice(0, 40), amt: amt, cur: cur, date: $("fDate").value || localDate(), payer: $("fPayer").value, mode: mode, parts: on };
    save("ok_split_cur_v1", cur);
    change(function (p) { p.entries[id] = e; });
    $("dlg").close();
  });
  $("addBtn").onclick = function () { openForm(null); };
  $("list").onclick = function (e) { var b = e.target.closest("[data-edit]"); if (b) openForm(b.dataset.edit); };

  /* 成員還沒有時，先帶入這支手機用過的身分 */
  (function seed() {
    var names = load(NAMES_KEY, []), n = me();
    if (n && names.indexOf(n) < 0) names.unshift(n);
    if (!liveMembers(view()).length && names.length) {
      var t = Date.now();
      names.filter(function (x) { return typeof x === "string" && x && x.length <= 12; }).slice(0, 12).forEach(function (x, i) {
        pending.members[x] = { ts: new Date(t + i).toISOString() };
      });
      save(LS_PEND, pending);
    }
  })();
  render();
  sync();
})();
