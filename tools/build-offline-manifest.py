"""產生首頁「下載整個網站」用的清單 offline-manifest.json。

改了任何頁面、程式、樣式或圖片後執行：python3 tools/build-offline-manifest.py
tests/offline-manifest.test.cjs 會檢查清單和檔案是否一致。
"""
from hashlib import sha1
import json
from pathlib import Path
import re
from html import unescape

ROOT = Path(__file__).resolve().parents[1]
# 主揪工具與測試頁不必帶上船
SKIP = {"admin.html", "sw.js", "offline-manifest.json"}
EXT_IMG = re.compile(
    r"https://(?:commons\.wikimedia\.org/wiki/Special:FilePath/|thumb\.wikimedia\.org/|upload\.wikimedia\.org/|i\.ytimg\.com/)"
    r"[^\"'\s<>\\)]+"
)
VENDOR = [
    "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
    "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
]
# 頁面自己會讀的共用資料（排程、投票、留言、地點）；首頁下載時先存一份
DATA = [
    "https://raw.githubusercontent.com/a4623671/cruise-votes/main/" + name + ".json"
    for name in ("plan", "votes", "comments", "geo", "images", "proposals")
]


def local_files():
    files = [p for p in ROOT.glob("*") if p.is_file() and p.suffix in {".html", ".js", ".css"} and p.name not in SKIP]
    files += [p for p in (ROOT / "images").rglob("*") if p.is_file()]
    return sorted(files, key=lambda p: p.relative_to(ROOT).as_posix())


def external_images():
    found = set()
    for path in ROOT.glob("*"):
        if path.suffix in {".html", ".js"} and path.name not in SKIP:
            for url in EXT_IMG.findall(path.read_text(encoding="utf-8")):
                url = unescape(url).rstrip(".,;")
                if not url.endswith("/"):
                    found.add(url)
    return sorted(found)


def build():
    entries = []
    digest = sha1()
    for path in local_files():
        rel = path.relative_to(ROOT).as_posix()
        data = path.read_bytes()
        h = sha1(data).hexdigest()[:12]
        digest.update(rel.encode() + b"\0" + h.encode())
        entries.append({"u": rel, "s": len(data), "h": h})
    entries.insert(0, {"u": "./", "s": (ROOT / "index.html").stat().st_size,
                       "h": next(e["h"] for e in entries if e["u"] == "index.html")})
    ext = VENDOR + external_images()
    digest.update("\n".join(ext).encode())
    return {
        "version": digest.hexdigest()[:12],
        "files": entries,
        "external": ext,
        "data": DATA,
    }


if __name__ == "__main__":
    manifest = build()
    out = ROOT / "offline-manifest.json"
    out.write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    total = sum(e["s"] for e in manifest["files"])
    print(f"{len(manifest['files'])} 個站內檔案（{total / 1048576:.1f} MB）、"
          f"{len(manifest['external'])} 個站外圖片與元件、{len(manifest['data'])} 份資料，版本 {manifest['version']}")
