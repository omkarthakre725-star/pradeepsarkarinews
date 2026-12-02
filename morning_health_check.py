"""
====================================================================
PRADEEP SARKARI NEWS - MORNING 5:00 AM FULL WEBSITE HEALTH CHECK
====================================================================
Checks every morning at 5:00 AM IST:
1. All core HTML, JS, and JSON files exist and are valid.
2. All Jobs, Admit Cards, and Results have valid official links (no '#' or empty links)
   and no expired deadlines marked as open.
3. Midnight (12:00 AM) Test & GK Question Rotation worked for BSF, SSC, Railway, Police, Banking.
4. E-Book PDF (sarkari-rambaan-2026.pdf) exists and is valid.
5. live_updates.json is valid and populated.

If EVERYTHING is 100% OK: stays silent (no spam).
If EVEN 1% PROBLEM is found: immediately alerts via Telegram Bot!
"""

import json
import os
import subprocess
import sys
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Telegram Bot configuration (matches telegram_alert.py)
BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "9292188728:AAGzpfl7XgYzWa1qqw2l1hOjD77iZSmQkhE")
ALERT_CHAT_ID = os.environ.get("TELEGRAM_ALERT_CHAT_ID", "@padeepsarkarinews")


def send_telegram_alert(message: str) -> bool:
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
    payload = urllib.parse.urlencode({
        "chat_id": ALERT_CHAT_ID,
        "text": message,
        "parse_mode": "HTML",
        "disable_web_page_preview": "true",
    }).encode("utf-8")
    req = urllib.request.Request(url, data=payload, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status == 200
    except Exception as e:
        print(f"[!] Failed to send Telegram alert: {e}")
        return False


def check_core_files(problems):
    required = [
        "index.html",
        "job-details.html",
        "cpct-exam.html",
        "cpct-typing.html",
        "about.html",
        "contact.html",
        "privacy-policy.html",
        "terms.html",
        "disclaimer.html",
        "ads.txt",
        "robots.txt",
        "sitemap.xml",
        "js/data.js",
        "js/data-latest-jobs.js",
        "js/data-admit-cards.js",
        "js/data-results.js",
        "js/app.js",
        "js/auto-fetch.js",
        "js/test-questions.js",
        "js/test-series.js",
        "live_updates.json",
    ]
    for rel in required:
        full = os.path.join(BASE_DIR, rel)
        if not os.path.isfile(full) or os.path.getsize(full) == 0:
            problems.append(f"फाइल गायब या खाली है: {rel}")


def check_pdf_and_live_json(problems):
    pdf_path = os.path.join(BASE_DIR, "sarkari-rambaan-2026.pdf")
    if not os.path.isfile(pdf_path) or os.path.getsize(pdf_path) < 1024:
        problems.append("PDF फाइल (sarkari-rambaan-2026.pdf) गायब या खराब है।")
    else:
        with open(pdf_path, "rb") as f:
            header = f.read(5)
            if header != b"%PDF-":
                problems.append("PDF फाइल (sarkari-rambaan-2026.pdf) का फॉर्मेट खराब है।")

    live_path = os.path.join(BASE_DIR, "live_updates.json")
    try:
        with open(live_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        if not isinstance(data, list) or len(data) == 0:
            problems.append("live_updates.json खाली है (Auto-Updater डेटा नहीं मिला)।")
        else:
            ist = timezone(timedelta(hours=5, minutes=30))
            today_ist = datetime.now(ist).date()
            for item in data:
                if item.get("category") in ("latest-jobs", "admission", "scholarship") and item.get("isOpen") is True:
                    ld = str(item.get("lastDate", "")).strip()
                    if not ld or "अधिसूचना" in ld or "check" in ld.lower():
                        problems.append(f"live_updates.json में बिना वेरिफाइड तारीख के Open जॉब है: {item.get('id')}")
    except Exception as e:
        problems.append(f"live_updates.json पढ़ने में एरर: {e}")


def check_js_data_and_test_rotation(problems):
    ist = timezone(timedelta(hours=5, minutes=30))
    now_ist = datetime.now(ist)
    today_js = f"{now_ist.year}-{now_ist.month}-{now_ist.day}"
    yest_ist = now_ist - timedelta(days=1)
    yest_js = f"{yest_ist.year}-{yest_ist.month}-{yest_ist.day}"

    node_script = f"""
const fs = require('fs');
const vm = require('vm');
const problems = [];

try {{
  const ctx = {{}};
  const dataCode = [
    fs.readFileSync('js/data.js', 'utf8'),
    fs.readFileSync('js/data-latest-jobs.js', 'utf8'),
    fs.readFileSync('js/data-admit-cards.js', 'utf8'),
    fs.readFileSync('js/data-results.js', 'utf8'),
    ';this.SARKARI_DATA = SARKARI_DATA;'
  ].join('\\n');
  vm.runInNewContext(dataCode, ctx);

  const today = new Date('{now_ist.strftime("%Y-%m-%d")}T00:00:00+05:30').getTime();
  for (const [label, arr] of [
    ['Latest Jobs', ctx.SARKARI_DATA.jobs],
    ['Admit Cards', ctx.SARKARI_DATA.admitCards],
    ['Results', ctx.SARKARI_DATA.results]
  ]) {{
    if (!Array.isArray(arr) || arr.length === 0) {{
      problems.push(label + ' लिस्ट खाली है!');
      continue;
    }}
    for (const it of arr) {{
      if (!it.applyLink || it.applyLink === '#' || !it.applyLink.startsWith('http')) {{
        problems.push(label + ' (' + (it.id || 'unknown') + ') में गलत applyLink है');
      }}
      if (label === 'Latest Jobs' && it.isOpen === true) {{
        const parsed = typeof ctx.parseDeadlineDate === 'function' ? ctx.parseDeadlineDate(it.lastDate) : null;
        if (parsed && parsed.getTime() < today) {{
          problems.push('Expired job अभी भी Open दिख रही है: ' + it.id + ' (' + it.lastDate + ')');
        }}
      }}
    }}
  }}
  if (Array.isArray(ctx.SARKARI_DATA.featuredHighlights)) {{
    for (const h of ctx.SARKARI_DATA.featuredHighlights) {{
      const hd = typeof ctx.parseDeadlineDate === 'function' ? ctx.parseDeadlineDate(h.deadline) : null;
      if (hd && hd.getTime() < today) {{
        problems.push('Top Highlight कार्ड की तारीख एक्सपायर हो चुकी है: ' + h.id + ' (' + h.deadline + ')');
      }}
    }}
  }}
}} catch (e) {{
  problems.push('Data JS सिंटैक्स एरर: ' + e.message);
}}

try {{
  const tCode = fs.readFileSync('js/test-questions.js', 'utf8');
  function runForDate(y, m, d) {{
    const fakeCtx = {{
      Date: class extends Date {{
        constructor() {{ super(y, m - 1, d, 0, 5, 0); }}
      }}
    }};
    vm.runInNewContext(tCode + ';this.getDailyCBTExam = getDailyCBTExam;', fakeCtx);
    const cats = {{ defence: 75, ssc: 60, railway: 60, police: 60, banking: 60 }};
    const out = {{}};
    for (const [cat, expectedCount] of Object.entries(cats)) {{
      const ex = fakeCtx.getDailyCBTExam(cat, 0);
      if (!ex || !Array.isArray(ex.questions) || ex.questions.length !== expectedCount) {{
        problems.push('Test Series (' + cat + ') में प्रश्न पूरे नहीं हैं (' + (ex?.questions?.length || 0) + '/' + expectedCount + ')');
      }} else {{
        out[cat] = ex.questions.slice(0, 5).map(q => q.id).join(',');
      }}
    }}
    return out;
  }}

  const todayMap = runForDate({now_ist.year}, {now_ist.month}, {now_ist.day});
  const yestMap = runForDate({yest_ist.year}, {yest_ist.month}, {yest_ist.day});
  for (const cat of Object.keys(todayMap)) {{
    if (todayMap[cat] && yestMap[cat] && todayMap[cat] === yestMap[cat]) {{
      problems.push('रात 12 बजे के बाद ' + cat.toUpperCase() + ' टेस्ट के प्रश्न नहीं बदले!');
    }}
  }}
}} catch (e) {{
  problems.push('Test Questions JS एरर: ' + e.message);
}}

console.log(JSON.stringify(problems));
"""
    try:
        res = subprocess.run(
            ["node", "-e", node_script],
            cwd=BASE_DIR,
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=30,
        )
        if res.returncode != 0:
            problems.append(f"Node.js जांच विफल: {res.stderr.strip()[:200]}")
        else:
            node_problems = json.loads(res.stdout.strip() or "[]")
            problems.extend(node_problems)
    except Exception as e:
        problems.append(f"JS/Test जांच चलाने में समस्या: {e}")


def main():
    ist = timezone(timedelta(hours=5, minutes=30))
    now_str = datetime.now(ist).strftime("%d %b %Y, %I:%M %p IST")
    problems = []

    check_core_files(problems)
    check_pdf_and_live_json(problems)
    check_js_data_and_test_rotation(problems)

    if "--test-alert" in sys.argv:
        msg = (
            f"🧪 <b>[TEST] Morning 5 AM Health Check</b>\n"
            f"🕒 {now_str}\n"
            f"✅ यह एक टेस्ट अलर्ट है। अभी वेबसाइट में <b>{len(problems)}</b> समस्याएँ मिलीं।"
        )
        ok = send_telegram_alert(msg)
        print("Test alert sent:", ok)
        return

    if problems:
        bullet_list = "\n".join(f"• {p}" for p in problems[:15])
        alert_msg = (
            f"🚨 <b>सर, वेबसाइट में यह प्रॉब्लम आ रही है! (Morning 5 AM Check)</b>\n"
            f"🕒 समय: {now_str}\n\n"
            f"{bullet_list}\n\n"
            f"⚠️ कृपया तुरंत चेक करें।"
        )
        print("[!] PROBLEMS FOUND:")
        for p in problems:
            print("  -", p)
        send_telegram_alert(alert_msg)
        sys.exit(1)
    else:
        print(f"[OK] {now_str} - All website files, links, dates, PDF, and 12 AM test rotations are 100% healthy!")


if __name__ == "__main__":
    main()
