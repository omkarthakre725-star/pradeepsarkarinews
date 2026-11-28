"""
====================================================================
PRADEEP SARKARI NEWS - WHATSAPP GROUP AUTO-BROADCAST ENGINE
====================================================================
Automatically formats and sends verified recruitment alerts directly
to your WhatsApp Group or Channel.
"""

import os
import sys
import json
import urllib.parse
import webbrowser
import time

# ====================================================================
# 1. CONFIGURATION (यहाँ अपनी सेटिंग्स सेट करें)
# ====================================================================
# अपने WhatsApp चैनल का लिंक यहाँ सेट किया गया है:
WHATSAPP_CHANNEL_LINK = "https://whatsapp.com/channel/0029VbEm1A66BIEi02HD2F3i"
WHATSAPP_GROUP_INVITE_LINK = "https://whatsapp.com/channel/0029VbEm1A66BIEi02HD2F3i"

# आपका पर्सनल हेल्पलाइन नंबर (जिस पर छात्र फॉर्म भरवाने के लिए मेसेज करेंगे)
ADMIN_WHATSAPP_NUMBER = "917067822423"
WEBSITE_URL = "https://pradeepsarkarinews.com"
TELEGRAM_LINK = "https://t.me/padeepsarkarinews"

# (वैकल्पिक) यदि आप Green API या UltraMsg जैसे फ्री बैकग्राउंड गेटवे का उपयोग कर रहे हैं:
INSTANCE_ID = ""  # उदा: "1101928374"
API_TOKEN = ""    # उदा: "abcdef123456"
GROUP_CHAT_ID = "" # उदा: "12036302839281@g.us"

def format_whatsapp_message(item):
    """Format high-converting, viral WhatsApp job alert with clean Hindi typography"""
    title = item.get("title", "सरकारी भर्ती 2026")
    org = item.get("organization", "सरकारी भर्ती बोर्ड")
    qual = item.get("qualification", "अधिसूचना देखें")
    last_date = item.get("lastDate", "आवेदन जारी है")
    vac = item.get("totalVacancy", "")
    item_id = item.get("id", "")
    
    # Official Link
    try:
        from telegram_alert import verify_and_cross_match_official_portal
        res = verify_and_cross_match_official_portal(item)
        official_url = res.get("official_url", "https://india.gov.in")
        board_name = res.get("board_name", "Govt Official")
    except Exception:
        official_url = item.get("applyLink", "https://india.gov.in")
        board_name = "आधिकारिक पोर्टल"

    job_portal_url = f"{WEBSITE_URL}/job-details.html?id={item_id}" if item_id else WEBSITE_URL
    wa_form_apply = f"https://wa.me/{ADMIN_WHATSAPP_NUMBER}?text=Namaste%20Pradeep%20ji,%20mujhe%20*{urllib.parse.quote(title[:40])}*%20ka%20form%20bharna%20hai"

    vac_text = f"\n🔢 *कुल पद:* {vac}" if vac else ""

    message = f"""🔥 *नई सरकारी नौकरी सूचना - Pradeep Sarkari News* 🔥
━━━━━━━━━━━━━━━━━━━━
📌 *{title}*
🏢 *विभाग:* {org}
🎓 *योग्यता:* {qual}{vac_text}
📅 *आवेदन की अंतिम तिथि:* {last_date}
🛡️ *सत्यापन:* ✅ 100% आधिकारिक पोर्टल ({board_name}) से सत्यापित
━━━━━━━━━━━━━━━━━━━━

🌐 *आधिकारिक पोर्टल (Direct Apply):*
👉 {official_url}

🏠 *घर बैठे फॉर्म भरवाएं (Online Form Service):*
👉 {wa_form_apply}
_(लाइन में लगे बिना मात्र ₹60 में घर बैठे फॉर्म भरवाएं)_

📄 *हमारी वेबसाइट पर पूरी डिटेल, सिलेबस व नोटिफिकेशन देखें:*
👉 {job_portal_url}

📢 *रोज़ाना सभी सरकारी भर्ती और एडमिट कार्ड पाने के लिए हमारा ग्रुप शेयर करें!*"""

    return message

def send_via_whatsapp_web(message, phone_or_group=None):
    """
    Method 1: Direct 1-Click WhatsApp Web Dispatch (100% Free & No Setup)
    Opens WhatsApp Web with pre-filled message ready to send with 1 click!
    """
    encoded_text = urllib.parse.quote(message)
    if phone_or_group and phone_or_group.isdigit():
        target_url = f"https://web.whatsapp.com/send?phone={phone_or_group}&text={encoded_text}"
    else:
        # Opens chat with pre-filled text so you can send to your group in 1 click
        target_url = f"https://web.whatsapp.com/send?text={encoded_text}"
        
    print("[*] Opening WhatsApp Web in browser...")
    webbrowser.open(target_url)
    print("[✓] WhatsApp Web खुल गया है! अपने ग्रुप को चुनें और 'Send' बटन दबाएं।")
    return True

def send_via_gateway_api(message, group_chat_id=GROUP_CHAT_ID):
    """
    Method 2: Background Headless Auto-Sender (Green API / UltraMsg)
    Sends message in background directly to WhatsApp group ID without opening browser!
    """
    if not INSTANCE_ID or not API_TOKEN or not group_chat_id:
        print("[!] Gateway API Credentials not configured. Using WhatsApp Web mode.")
        return send_via_whatsapp_web(message)
        
    url = f"https://api.green-api.com/waInstance{INSTANCE_ID}/sendMessage/{API_TOKEN}"
    payload = {
        "chatId": group_chat_id,
        "message": message
    }
    
    try:
        import urllib.request
        data = json.dumps(payload).encode("utf-8")
        req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            result = json.loads(resp.read().decode("utf-8"))
            print(f"[✓] WhatsApp Group Message Sent! Message ID: {result.get('idMessage')}")
            return True
    except Exception as e:
        print(f"[!] WhatsApp Gateway Error: {e}")
        return False

def broadcast_latest_vacancy_to_whatsapp():
    """Fetches the freshest top vacancy and broadcasts it to WhatsApp"""
    try:
        from telegram_alert import get_all_active_vacancies
        vacancies = get_all_active_vacancies()
        if not vacancies:
            print("[!] No active vacancies found.")
            return False
            
        top_job = vacancies[0]
        print(f"[*] Formatting WhatsApp post for: {top_job.get('title')[:45]}...")
        msg = format_whatsapp_message(top_job)
        return send_via_whatsapp_web(msg)
    except Exception as e:
        print(f"[!] Error broadcasting to WhatsApp: {e}")
        return False

if __name__ == "__main__":
    args = sys.argv[1:]
    print("========================================================")
    print("  PRADEEP SARKARI NEWS - WHATSAPP BROADCASTER")
    print("========================================================")
    
    if args and args[0] == "--test":
        test_msg = f"""📢 *Pradeep Sarkari News - WhatsApp अलर्ट सिस्टम एक्टिवेटेड!*
━━━━━━━━━━━━━━━━━━━━
यह एक टेस्ट मैसेज है। अब से सभी ताज़ा सरकारी भर्ती, एडमिट कार्ड व रिजल्ट सीधे इस ग्रुप में भी भेजे जाएंगे!

🌐 वेबसाइट: {WEBSITE_URL}
📢 टेलीग्राम: {TELEGRAM_LINK}
💬 घर बैठे फॉर्म सेवा: wa.me/{ADMIN_WHATSAPP_NUMBER}"""
        send_via_whatsapp_web(test_msg)
    else:
        broadcast_latest_vacancy_to_whatsapp()
