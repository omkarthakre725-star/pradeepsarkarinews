"""
====================================================================
PRADEEP SARKARI NEWS - QUICK TELEGRAM SENDER & RESEND TOOL
====================================================================
Use this tool to send ANY custom message or resend recruitment
alerts to your Telegram channel (@padeepsarkarinews) at any time.

USAGE EXAMPLES:
1. Send Custom Message:
   python send_telegram.py "MP Police 7500 पदों की परीक्षा 09 दिसंबर से शुरू हो रही है!"

2. Resend Latest 5 Alerts (Even if sent before):
   python send_telegram.py --resend

3. Resend RRC Apprentice Notice Specifically:
   python send_telegram.py --rrc

4. Resend MP Police Notice Specifically:
   python send_telegram.py --mp-police
====================================================================
"""

import sys
import os
import json
import urllib.request
import urllib.parse
from datetime import datetime

BOT_TOKEN = "9292188728:AAGzpfl7XgYzWa1qqw2l1hOjD77iZSmQkhE"
CHANNEL_ID = "@padeepsarkarinews"
WHATSAPP_LINK = "https://wa.me/917067822423?text=Namaste%20Sir%2C%20mujhe%20online%20form%20bharwana%20hai"
WHATSAPP_CHANNEL = "https://whatsapp.com/channel/0029VbEm1A66BIEi02HD2F3i"
WEBSITE_URL = "https://pradeepsarkarinews.com"

def send_message(text, buttons=None):
    """Send message to Telegram with optional buttons"""
    api_url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
    payload = {
        "chat_id": CHANNEL_ID,
        "text": text,
        "parse_mode": "HTML",
        "disable_web_page_preview": False
    }

    if buttons:
        payload["reply_markup"] = json.dumps({"inline_keyboard": buttons})

    try:
        data = urllib.parse.urlencode(payload).encode("utf-8")
        req = urllib.request.Request(api_url, data=data, headers={"User-Agent": "PradeepSarkariBot/1.0"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            res = json.loads(resp.read().decode("utf-8"))
            if res.get("ok"):
                print(f"[✓] सन्देश सफलतापूर्वक टेलीग्राम चैनल {CHANNEL_ID} पर भेज दिया गया!")
                return True
            else:
                print(f"[X] टेलीग्राम एरर: {res}")
                return False
    except Exception as e:
        print(f"[X] भेजने में विफल: {e}")
        return False

def resend_vacancies(limit=None):
    """Resend all genuine recruitment vacancies to Telegram channel"""
    from telegram_alert import broadcast_all_vacancies
    return broadcast_all_vacancies(limit=limit, reset_sent=True)

def resend_alerts(filter_keyword=None, limit=5):
    """Resend verified alerts from data.js or live_updates.json"""
    from telegram_alert import get_all_active_updates, format_telegram_post
    items = get_all_active_updates()

    if filter_keyword:
        kw = filter_keyword.lower()
        items = [it for it in items if kw in (it.get("title", "") + " " + it.get("organization", "") + " " + it.get("id", "")).lower()]

    print(f"[*] कुल {len(items)} सूचनाएं मिलीं। {min(len(items), limit)} पोस्ट्स पुनः भेजी जा रही हैं...")

    sent = 0
    for it in items[:limit]:
        msg, markup = format_telegram_post(it)
        print(f"[*] भेज रहे हैं: {it.get('title')[:45]}...")
        if send_message(msg, markup.get("inline_keyboard") if markup else None):
            sent += 1
            import time
            time.sleep(2.0)

    print(f"\n[🎉] कुल {sent} पोस्ट्स टेलीग्राम पर सफलतापूर्वक पुनः भेज दी गईं!")

if __name__ == "__main__":
    args = sys.argv[1:]

    if not args:
        print(__doc__)
        sys.exit(0)

    arg = args[0].strip()

    if arg in ("--vacancies", "--vacancy", "--all-vacancies"):
        count = int(args[1]) if len(args) > 1 and args[1].isdigit() else None
        resend_vacancies(limit=count)
    elif arg == "--resend" or arg == "-r":
        count = int(args[1]) if len(args) > 1 and args[1].isdigit() else 5
        resend_alerts(limit=count)
    elif arg == "--rrc":
        resend_alerts(filter_keyword="rrc", limit=2)
    elif arg == "--mp-police":
        resend_alerts(filter_keyword="mp police", limit=2)
    elif arg == "--all":
        resend_alerts(limit=20)
    else:
        # Custom user message
        custom_text = " ".join(args)
        full_message = f"""📢 <b>महत्वपूर्ण सरकारी अलर्ट - Pradeep Sarkari News</b>
━━━━━━━━━━━━━━━━━━━━
{custom_text}
━━━━━━━━━━━━━━━━━━━━
🌐 <b>वेबसाइट पर देखें:</b> <a href="{WEBSITE_URL}">Pradeep Sarkari Portal</a>
💬 <b>घर बैठे फॉर्म भरवाएं:</b> <a href="{WHATSAPP_LINK}">यहाँ क्लिक करें (WhatsApp)</a>
📢 <b>चैनल से जुड़ें:</b> {CHANNEL_ID}"""

        buttons = [
            [{"text": "🌐 वेबसाइट पर चेक करें", "url": WEBSITE_URL}],
            [{"text": "💬 घर बैठे फॉर्म भरवाएं (WhatsApp)", "url": WHATSAPP_LINK}]
        ]

        send_message(full_message, buttons)
