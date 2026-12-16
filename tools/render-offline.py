"""Render a self-contained trip snapshot from a downloaded plan.json."""
import argparse
from datetime import datetime, timedelta, timezone
from html import escape
import json
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
DAY_ROW = re.compile(
    r"\{k:'(?P<date>\d{4}-\d{2}-\d{2})',t:'[^']+',port:'(?P<port>[^']+)',"
    r"arr:(?P<arr>null|'[^']+'),dep:(?P<dep>null|'[^']+'),by:(?P<board>null|'[^']+'),plan:(?:true|false)\}"
)
PORT_ROW = re.compile(r"'([^']+)':\{n:'([^']+)',lat:[\d.]+,lng:[\d.]+\}")
SLOTS = {"morning": "上午", "afternoon": "下午", "evening": "晚上"}
# 船方真實時間（12/16 照 MSC App：船方最晚上船＝開船前 30 分）。「上船」是自己排的時間（船方前 15 分）。
SHIP_REAL = {"2026-12-16": ("報到", "12:30–15:30"), "2026-12-17": ("船方最晚上船", "17:30"),
             "2026-12-18": ("船方最晚上船", "18:30"), "2026-12-19": ("船方最晚上船", "18:30")}


def render(plan, source):
    days = [match.groupdict() for match in DAY_ROW.finditer(source)]
    ports = dict(PORT_ROW.findall(source))
    if not days or set(plan["items"]) != {day["date"] for day in days}:
        raise ValueError("排程與站內行程日期不一致")
    updated = datetime.fromisoformat(plan["updated"].replace("Z", "+00:00"))
    if updated.utcoffset() is None:
        raise ValueError("排程資料時間缺少時區")
    status = "已定案" if plan.get("finalized") is True else "草稿・尚未定案"
    sections = []
    for day in days:
        date, port = day["date"], day["port"]
        details = plan["items"][date]
        arrival = None if day["arr"] == "null" else day["arr"].strip("'")
        departure = None if day["dep"] == "null" else day["dep"].strip("'")
        board = details.get("board") or (None if day["board"] == "null" else day["board"].strip("'"))
        off = details.get("off")
        real = SHIP_REAL.get(date)
        times = {"抵達": arrival, "下船" if arrival else "集合": off, "我們上船": board}
        if real:
            times[real[0]] = real[1]
        times["啟航"] = departure
        times_html = "".join(f"<li>{label} <strong>{escape(value)}</strong></li>" for label, value in times.items() if value)
        groups = []
        for key, label in SLOTS.items():
            items = []
            for stop in details["slots"].get(key, []):
                if stop.get("skip") or stop.get("gap"):
                    continue
                title = stop.get("t", "").strip()
                if not title:
                    continue
                window = "–".join(stop[field] for field in ("from", "to") if stop.get(field))
                address = stop.get("address") or stop.get("addr")
                if not address and stop.get("lat") is not None and stop.get("lng") is not None:
                    address = f'{stop["lat"]}, {stop["lng"]}'
                details_html = "・".join(escape(value) for value in (window, address) if value)
                items.append(f"<li><strong>{escape(title)}</strong>{'<br>' + details_html if details_html else ''}</li>")
            if items:
                groups.append(f"<h3>{label}</h3><ol>{''.join(items)}</ol>")
        location = f"<p>{escape(ports[port])}</p>" if port in ports and departure else ""
        sections.append(
            f"<section><h2>{date} {escape(port)}</h2>{location}"
            f"<ul class=\"times\">{times_html}</ul>{''.join(groups)}</section>"
        )
    version = escape(updated.isoformat(timespec="seconds"))
    taipei = updated.astimezone(timezone(timedelta(hours=8)))
    readable = escape(f"{taipei.year}/{taipei.month}/{taipei.day} {taipei:%H:%M}（台灣時間）")
    return f"""<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>MSC 榮耀號・沖繩 5 日離線行程</title>
<style>
body {{ font: 1rem/1.55 system-ui,sans-serif; max-width: 42rem; margin: auto; padding: 1rem; color: #182433; }}
h1 {{ line-height: 1.15; }} h2 {{ font-size: 1.3rem; }} h3 {{ font-size: 1rem; margin-bottom: .25rem; }}
section {{ border-top: 1px solid #b8c4cf; margin-top: 1.5rem; }} li {{ margin-bottom: .35rem; overflow-wrap: anywhere; }}
.times {{ list-style: none; padding: 0; }} time {{ overflow-wrap: anywhere; }}
.stale {{ background: #fef3c7; color: #7c2d12; padding: .5rem .75rem; border-radius: .5rem; font-weight: 700; }}
@media print {{ body {{ font-size: 10pt; }} h2,h3 {{ break-after: avoid; }} li {{ break-inside: avoid; }} }}
</style>
</head>
<body>
<main>
<h1>MSC 榮耀號・沖繩 5 日離線行程</h1>
<p><strong>{status}</strong>・排程更新於 <time id="ver" datetime="{version}">{readable}</time></p>
<p id="stale" class="stale" hidden>⚠️ 排程板上有比這份更新的行程。連網時請改開線上版，或重新下載離線行程檔。</p>
<p>時間為停靠港當地時間。列出排程已填的時間和地點。「我們上船」是自己排的時間；船方時間以紙本船票、行前手冊和船上公告為準。</p>
{chr(10).join(sections)}
</main>
<script>
/* 連網時比對排程板，這份比較舊就提醒 */
(function () {{
  var mine = Date.parse(document.getElementById("ver").getAttribute("datetime"));
  if (!navigator.onLine || !window.fetch || isNaN(mine)) return;
  var ctl = window.AbortController ? new AbortController() : null;
  if (ctl) setTimeout(function () {{ ctl.abort(); }}, 8000);
  fetch("https://raw.githubusercontent.com/a4623671/cruise-votes/main/plan.json?t=" + Date.now(), {{ cache: "no-store", signal: ctl ? ctl.signal : undefined }})
    .then(function (r) {{ return r.json(); }})
    .then(function (p) {{ var live = Date.parse(p && p.updated); if (live > mine + 1000) document.getElementById("stale").hidden = false; }})
    .catch(function () {{}});
}})();
</script>
</body>
</html>
"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plan", type=Path)
    parser.add_argument("--output", type=Path, default=ROOT / "offline.html")
    args = parser.parse_args()
    plan = json.loads(args.plan.read_text(encoding="utf-8"))
    args.output.write_text(render(plan, (ROOT / "itinerary.html").read_text(encoding="utf-8")), encoding="utf-8")


if __name__ == "__main__":
    main()
