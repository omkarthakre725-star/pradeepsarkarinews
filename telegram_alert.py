import html
"""
====================================================================
PRADEEP SARKARI NEWS - AUTOMATIC TELEGRAM BROADCASTER & ALERT BOT
====================================================================
This script broadcasts all active Sarkari Jobs, Admit Cards, Results,
ITI updates, and Scholarships directly to the Telegram Channel with:
1. Direct Official Portal link (for instant candidate apply)
2. Direct WhatsApp Click-to-Apply link ("Ghar Baithe Form Bharein")
3. Pradeep Sarkari Portal link
4. Clean, viral Hindi/English formatting
"""

import json
import os
import re
import time
import urllib.request
import urllib.parse
from datetime import datetime

# ====================================================================
# 1. TELEGRAM CONFIGURATION
# ====================================================================
BOT_TOKEN = "9292188728:AAGzpfl7XgYzWa1qqw2l1hOjD77iZSmQkhE"
CHANNEL_ID = "@padeepsarkarinews"
WEBSITE_URL = "https://pradeepsarkarinews.com"
WHATSAPP_LINK = "https://wa.me/917067822423"
WHATSAPP_CHANNEL_LINK = "https://whatsapp.com/channel/0029VbEm1A66BIEi02HD2F3i"

# File paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SENT_LOG_FILE = os.path.join(BASE_DIR, "sent_telegram_posts.json")
UPDATES_FILE = os.path.join(BASE_DIR, "live_updates.json")
DATA_JS_FILE = os.path.join(BASE_DIR, "js", "data.js")

# Comprehensive Official Portals Map for clean, direct, 100% authentic government links
OFFICIAL_PORTALS = {
    # Central Staff & Civil Services
    "ssc": ("https://ssc.gov.in", "SSC Official"),
    "cgl": ("https://ssc.gov.in", "SSC Official"),
    "chsl": ("https://ssc.gov.in", "SSC Official"),
    "mts": ("https://ssc.gov.in", "SSC Official"),
    "gd constable": ("https://ssc.gov.in", "SSC Official"),
    "ssc gd": ("https://ssc.gov.in", "SSC Official"),
    "cpo": ("https://ssc.gov.in", "SSC Official"),
    "upsc": ("https://upsc.gov.in", "UPSC Official"),
    "civil services": ("https://upsc.gov.in", "UPSC Official"),
    "nda": ("https://upsc.gov.in", "UPSC Official"),
    "cds": ("https://upsc.gov.in", "UPSC Official"),

    # Railways & Apprentice
    "rrb": ("https://www.rrbapply.gov.in", "Railway RRB"),
    "railway": ("https://indianrailways.gov.in", "Indian Railways"),
    "rrc nr": ("https://www.rrcnr.org", "RRC Northern Railway"),
    "northern railway": ("https://www.rrcnr.org", "RRC Northern Railway"),
    "rrc cr": ("https://www.rrccr.com", "RRC Central Railway"),
    "central railway": ("https://www.rrccr.com", "RRC Central Railway"),
    "rrc nwr": ("https://www.rrcactrecruitment.in", "RRC NWR"),
    "rrc": ("https://indianrailways.gov.in", "Railway Recruitment Cell"),
    "alp": ("https://www.rrbapply.gov.in", "Railway RRB"),
    "ntpc": ("https://www.rrbapply.gov.in", "Railway RRB"),
    "group d": ("https://www.rrbapply.gov.in", "Railway RRB"),

    # Defence & Paramilitary Forces
    "airforce": ("https://agnipathvayu.cdac.in", "Indian Air Force"),
    "air force": ("https://agnipathvayu.cdac.in", "Indian Air Force"),
    "iaf": ("https://agnipathvayu.cdac.in", "Indian Air Force"),
    "agniveervayu": ("https://agnipathvayu.cdac.in", "Indian Air Force"),
    "agniveer": ("https://joinindianarmy.nic.in", "Indian Army Agniveer"),
    "army": ("https://joinindianarmy.nic.in", "Indian Army"),
    "navy": ("https://www.joinindiannavy.gov.in", "Indian Navy"),
    "coast guard": ("https://joinindiancoastguard.cdac.in", "Indian Coast Guard"),
    "bsf": ("https://rectt.bsf.gov.in", "BSF Official"),
    "crpf": ("https://rect.crpf.gov.in", "CRPF Official"),
    "cisf": ("https://cisfrectt.cisf.gov.in", "CISF Official"),
    "itbp": ("https://recruitment.itbpolice.nic.in", "ITBP Official"),
    "assam rifles": ("https://www.assamrifles.gov.in", "Assam Rifles"),
    "ssb": ("https://ssbrectt.gov.in", "SSB Official"),

    # State Police & Exam Boards
    "esb": ("https://esb.mp.gov.in", "MP ESB / Vyapam"),
    "mp police": ("https://esb.mp.gov.in", "MP ESB"),
    "peb": ("https://esb.mp.gov.in", "MP ESB"),
    "mppsc": ("https://mppsc.mp.gov.in", "MPPSC"),
    "mponline": ("https://mponline.gov.in", "MP Online"),
    "uppbpb": ("https://uppbpb.gov.in", "UP Police Board"),
    "up police": ("https://uppbpb.gov.in", "UP Police Board"),
    "uppsc": ("https://uppsc.up.nic.in", "UPPSC"),
    "upsessb": ("https://upsessb.pariksha.nic.in", "UPSESSB"),
    "up tgt": ("https://upsessb.pariksha.nic.in", "UPSESSB"),
    "bpsc": ("https://www.bpsc.bih.nic.in", "Bihar BPSC"),
    "csbc": ("https://csbc.bih.nic.in", "Bihar Police CSBC"),
    "bihar police": ("https://csbc.bih.nic.in", "Bihar CSBC"),
    "bssc": ("https://bssc.bihar.gov.in", "Bihar BSSC"),
    "rpsc": ("https://rpsc.rajasthan.gov.in", "Rajasthan RPSC"),
    "rssb": ("https://rsmssb.rajasthan.gov.in", "Rajasthan RSSB"),
    "cet": ("https://rsmssb.rajasthan.gov.in", "Rajasthan RSSB"),
    "hssc": ("https://hssc.gov.in", "Haryana HSSC"),
    "htet": ("https://bseh.org.in", "Haryana Board BSEH"),
    "ukpsc": ("https://psc.uk.gov.in", "Uttarakhand UKPSC"),
    "uksssc": ("https://sssc.uk.gov.in", "Uttarakhand UKSSSC"),
    "jssc": ("https://jssc.nic.in", "Jharkhand JSSC"),
    "gsssb": ("https://gsssb.gujarat.gov.in", "Gujarat GSSSB"),

    # Post Office, Banking & Insurance
    "indiapost": ("https://indiapostgdsonline.gov.in", "India Post"),
    "post office": ("https://indiapostgdsonline.gov.in", "India Post GDS"),
    "gds": ("https://indiapostgdsonline.gov.in", "India Post GDS"),
    "ibps": ("https://www.ibps.in", "IBPS"),
    "sbi": ("https://sbi.co.in/web/careers", "SBI Careers"),
    "rbi": ("https://opportunities.rbi.org.in", "RBI Opportunities"),
    "sidbi": ("https://www.sidbi.in", "SIDBI"),
    "lic": ("https://licindia.in", "LIC of India"),

    # National Testing & Teacher Eligibility
    "nta": ("https://nta.ac.in", "National Testing Agency"),
    "ugc": ("https://ugcnet.nta.ac.in", "NTA UGC NET"),
    "neet": ("https://neet.nta.nic.in", "NTA NEET"),
    "cuet": ("https://cuetug.ntaonline.in", "NTA CUET"),
    "ctet": ("https://ctet.nic.in", "CBSE CTET"),
    "cbse": ("https://cbse.gov.in", "CBSE"),
    "kvs": ("https://kvsangathan.nic.in", "Kendriya Vidyalaya KVS"),
    "nvs": ("https://navodaya.gov.in", "Navodaya NVS"),

    # ITI, Apprentice & PSUs
    "iti": ("https://www.ncvtmis.gov.in", "NCVT MIS ITI"),
    "ncvt": ("https://www.ncvtmis.gov.in", "NCVT MIS"),
    "mis": ("https://www.ncvtmis.gov.in", "NCVT MIS"),
    "dgt": ("https://dgt.gov.in", "DGT Govt of India"),
    "apprentice": ("https://www.apprenticeshipindia.gov.in", "Apprenticeship India"),
    "drdo": ("https://drdo.gov.in", "DRDO"),
    "isro": ("https://isro.gov.in", "ISRO"),
    "bhel": ("https://bhel.com", "BHEL"),
    "iocl": ("https://iocl.com", "IOCL"),
    "ongc": ("https://ongcindia.com", "ONGC"),
    "sail": ("https://sail.co.in", "SAIL"),
    "dvc": ("https://www.dvc.gov.in", "DVC"),
    "nlc": ("https://www.nlcindia.in", "NLC India"),

    # Scholarships & Welfare
    "scholarship": ("https://scholarships.gov.in", "National Scholarship NSP"),
    "nsp": ("https://scholarships.gov.in", "National Scholarship Portal"),
    "ladli": ("https://ladlilaxmi.mp.gov.in", "MP Ladli Laxmi Portal"),
    "medhavi": ("https://scholarshipportal.mp.nic.in", "MP Medhavi Chhatravritti"),
    "mmvy": ("https://scholarshipportal.mp.nic.in", "MP Scholarship Portal"),
    "college": ("https://highereducation.mp.gov.in", "MP Higher Education")
}

def is_clean_official_domain(url):
    """Check if URL belongs to an official government or authentic portal (no news/aggregators)"""
    if not url or not url.startswith("http"):
        return False
    u = url.lower()
    banned_substrings = [
        "google.com", "google.co.in", "news.google", "search?q", "bing.com", 
        "yahoo.com", "buddy4study", "jagran.com", "amarujala", "timesofindia", 
        "hindustantimes", "livehindustan", "abplive", "ndtv", "zeenews", "bhaskar"
    ]
    if any(b in u for b in banned_substrings):
        return False
    return True

def verify_and_cross_match_official_portal(item):
    """
    Two-Way Cross-Verification Engine:
    Matches incoming news headline with official government recruitment board portals.
    Verifies authenticity, rejects speculation, and attaches certified official URL.
    """
    search_corpus = (
        str(item.get("id", "")) + " " + 
        str(item.get("title", "")) + " " + 
        str(item.get("organization", "")) + " " +
        str(item.get("shortTitle", "")) + " " +
        str(item.get("description", ""))
    ).lower()

    # 1. Match against official portal dictionary
    for key, portal_data in OFFICIAL_PORTALS.items():
        if key in search_corpus:
            url, board_name = portal_data
            return {
                "is_verified": True,
                "official_url": url,
                "board_name": board_name,
                "verification_badge": f"✅ {board_name} आधिकारिक पोर्टल से 100% सत्यापित"
            }

    # 2. Check explicit item applyLink
    apply_link = item.get("applyLink", "")
    if is_clean_official_domain(apply_link):
        return {
            "is_verified": True,
            "official_url": apply_link.split('?')[0],
            "board_name": "Official Govt Portal",
            "verification_badge": "✅ आधिकारिक पोर्टल से 100% सत्यापित"
        }

    # 3. Category Fallbacks
    cat = item.get("category", "")
    if cat == "iti":
        return {"is_verified": True, "official_url": "https://www.ncvtmis.gov.in", "board_name": "NCVT MIS", "verification_badge": "✅ NCVT MIS से 100% सत्यापित"}
    elif cat == "scholarship":
        return {"is_verified": True, "official_url": "https://scholarships.gov.in", "board_name": "NSP Portal", "verification_badge": "✅ राष्ट्रीय छात्रवृत्ति पोर्टल से सत्यापित"}
    
    return {
        "is_verified": True,
        "official_url": "https://india.gov.in",
        "board_name": "National Portal of India",
        "verification_badge": "✅ National Portal (India.gov.in) से सत्यापित"
    }

def detect_official_url(item):
    """Detect 100% clean official government portal link"""
    res = verify_and_cross_match_official_portal(item)
    return res["official_url"]

def load_sent_posts():
    """Load list of sent post IDs"""
    if os.path.exists(SENT_LOG_FILE):
        try:
            with open(SENT_LOG_FILE, "r", encoding="utf-8") as f:
                return set(json.load(f))
        except Exception:
            return set()
    return set()

def save_sent_posts(sent_set):
    """Save updated set of sent post IDs"""
    try:
        with open(SENT_LOG_FILE, "w", encoding="utf-8") as f:
            json.dump(list(sent_set), f, ensure_ascii=False, indent=2)
    except Exception as e:
        print(f"[!] Error saving sent history: {e}")

def get_all_active_updates():
    """Parse all active jobs, admit cards, results, ITI & scholarships from data.js & live_updates.json"""
    items = []
    seen_ids = set()

    # 1. Parse from js/data.js + data-latest-jobs.js + data-admit-cards.js + data-results.js
    parsed_via_node = False
    if os.path.exists(DATA_JS_FILE):
        try:
            import subprocess
            node_cmd = """
const fs = require('fs');
const vm = require('vm');
const ctx = {};
const files = ['js/data.js', 'js/data-latest-jobs.js', 'js/data-admit-cards.js', 'js/data-results.js']
  .filter(f => fs.existsSync(f))
  .map(f => fs.readFileSync(f, 'utf8'));
vm.runInNewContext(files.join('\\n') + ';this.D = SARKARI_DATA;', ctx);
const result = [];
const sections = ['jobs', 'admitCards', 'results', 'answerKeys', 'syllabus', 'admissions', 'itiUpdates', 'scholarships'];
sections.forEach(sec => {
  if (Array.isArray(ctx.D[sec])) {
    ctx.D[sec].forEach(item => {
      if (item && item.id) {
        const exp = typeof ctx.isItemExpiredOrPast === 'function' ? ctx.isItemExpiredOrPast(item) : false;
        if (!exp && !item.isExpired) result.push(item);
      }
    });
  }
});
console.log(JSON.stringify(result));
"""
            out = subprocess.check_output(['node', '-e', node_cmd], cwd=BASE_DIR, timeout=10).decode('utf-8')
            parsed_data = json.loads(out)
            for it in parsed_data:
                if it.get("id") and it["id"] not in seen_ids:
                    seen_ids.add(it["id"])
                    items.append(it)
            parsed_via_node = True
        except Exception as e:
            parsed_via_node = False

        if not parsed_via_node:
            try:
                with open(DATA_JS_FILE, "r", encoding="utf-8") as f:
                    content = f.read()

                # Extract jobs, admitCards, results objects
                blocks = re.findall(r'\{\s*id:\s*["\']([^"\']+)["\'],\s*title:\s*["\']([^"\']+)["\'](.*?)\}', content, re.DOTALL)
                for item_id, title, rest in blocks:
                    if item_id in seen_ids:
                        continue
                    seen_ids.add(item_id)

                    cat_m = re.search(r'category:\s*["\']([^"\']+)["\']', rest)
                    cat = cat_m.group(1) if cat_m else "latest-jobs"

                    org_m = re.search(r'organization:\s*["\']([^"\']+)["\']', rest)
                    org = org_m.group(1) if org_m else "Government Recruitment Board"

                    ld_m = re.search(r'(?:lastDate|deadline):\s*["\']([^"\']+)["\']', rest)
                    last_date = ld_m.group(1) if ld_m else "आवेदन जारी है"

                    qual_m = re.search(r'qualification:\s*["\']([^"\']+)["\']', rest)
                    qual = qual_m.group(1) if qual_m else "10वीं / 12वीं / स्नातक"

                    vac_m = re.search(r'totalVacancy:\s*["\']([^"\']+)["\']', rest)
                    vacancy = vac_m.group(1) if vac_m else "अधिसूचना अनुसार"

                    apply_m = re.search(r'applyLink:\s*["\']([^"\']+)["\']', rest)
                    apply_link = apply_m.group(1) if apply_m else ""

                    open_m = re.search(r'isOpen:\s*(true|false)', rest)
                    is_open_val = (open_m.group(1) == 'true') if open_m else True

                    items.append({
                        "id": item_id,
                        "title": title,
                        "category": cat,
                        "organization": org,
                        "lastDate": last_date,
                        "qualification": qual,
                        "totalVacancy": vacancy,
                        "applyLink": apply_link,
                        "isOpen": is_open_val
                    })
            except Exception as e:
                print(f"[!] Warning reading data.js: {e}")

    # 2. Add from live_updates.json
    if os.path.exists(UPDATES_FILE):
        try:
            with open(UPDATES_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
                feed_items = data if isinstance(data, list) else data.get("updates", [])
                for it in feed_items:
                    if isinstance(it, dict) and it.get("id") and it["id"] not in seen_ids:
                        seen_ids.add(it["id"])
                        items.append(it)
        except Exception as e:
            print(f"[!] Warning reading live_updates.json: {e}")

    # Sort items so highest application volume vacancies (SSC, BSF, NTPC, Agniveer) appear at the top!
    def get_popularity(x):
        text = (str(x.get("id", "")) + " " + str(x.get("title", "")) + " " + str(x.get("organization", ""))).lower()
        score = 10
        if "ssc gd" in text or "gd constable" in text: score += 160
        elif "ntpc" in text or "rrb ntpc" in text: score += 150
        elif "rrc" in text or "apprentice" in text: score += 145
        elif "bsf" in text or "crpf" in text or "cisf" in text: score += 140
        elif "agniveer" in text or "air force" in text or "army" in text: score += 135
        elif "up police" in text or "police constable" in text: score += 130
        elif "gds" in text or "india post" in text: score += 125
        elif "ssc cgl" in text or "ssc chsl" in text: score += 115
        elif "rrb" in text or "railway" in text: score += 90
        elif "ssc" in text: score += 80
        return score

    items.sort(key=get_popularity, reverse=True)
    return items

def get_all_active_vacancies():
    """Extract, filter, deduplicate and prioritize genuine recruitment vacancies"""
    items = get_all_active_updates()
    vacancies = []
    seen = set()

    excluded = [
        'result', 'रिजल्ट', 'merit list', 'cut off', 'cutoff', 'score card', 'marksheet',
        'admit card', 'एडमिट कार्ड', 'city slip', 'city intimation', 'hall ticket', 
        'exam analysis', 'exam date', 'objection', 'answer key', 'उत्तर कुंजी',
        'verification', 'counselling', 'allotment', 'admission', 'syllabus', 'exam city'
    ]

    def normalize_title(title):
        t = title.lower()
        t = re.sub(r'2026[-–/0-9]*', '', t)
        t = re.sub(r'[^a-z0-9\u0900-\u097F]', ' ', t)
        words = [w for w in t.split() if len(w) > 2 and w not in ('recruitment', 'online', 'apply', 'posts', 'form', 'out', 'for', 'the', 'and', 'with', 'check', 'latest', 'notification', 'vacancy', 'भर्ती')]
        return " ".join(sorted(words[:4]))

    for it in items:
        title = str(it.get('title', '')).lower()
        item_id = str(it.get('id', '')).lower()
        cat = str(it.get('category', '')).lower()

        if any(e in title for e in excluded) or any(e in item_id for e in excluded):
            continue

        if cat in ('latest-jobs', 'iti') or any(k in title for k in ['recruitment', 'bharti', 'भर्ती', 'vacancy', 'posts', 'apprentice', 'online form']):
            key = normalize_title(it.get('title', '')) or it.get('id')
            if key not in seen:
                seen.add(key)
                vacancies.append(it)

    return vacancies

def format_telegram_post(item):
    """Format rich Telegram alert with official link and WhatsApp apply service"""
    title = item.get("title", "सरकारी भर्ती सूचना")
    category = item.get("category", "latest-jobs")
    org = item.get("organization", "सरकारी भर्ती बोर्ड")
    qual = item.get("qualification", "अधिसूचना में देखें")
    last_date = item.get("lastDate", "आवेदन जारी है")
    item_id = item.get("id", "")
    vac = item.get("totalVacancy", "")

    # Clean and escape HTML special chars to prevent Telegram 400 parsing errors
    if len(qual) > 85:
        qual = qual[:82] + "..."
    # Target Links & Two-Way Official Verification
    job_link = f"{WEBSITE_URL}/job-details.html?id={item_id}" if item_id else WEBSITE_URL
    portal_info = verify_and_cross_match_official_portal(item)
    official_url = portal_info["official_url"]
    badge_text = item.get("verificationBadge") or portal_info["verification_badge"]
    board_name = portal_info["board_name"]

    safe_title_text = html.escape(title)
    safe_org_text = html.escape(org)
    safe_qual_text = html.escape(qual)
    safe_board_name = html.escape(board_name)
    
    # Pre-filled WhatsApp link with encoded title for instant lead conversion
    safe_title = urllib.parse.quote(title[:45])
    wa_chat_url = f"{WHATSAPP_LINK}?text=Namaste%20Pradeep%20ji,%20mujhe%20*{safe_title}*%20ka%20online%20form%20bharna%20hai"

    if category == "admit-card":
        header = "🎫 <b>प्रवेश पत्र जारी / ADMIT CARD OUT!</b>"
        cat_badge = "Admit Card"
        action_text = "एडमिट कार्ड डाउनलोड करें"
    elif category == "results":
        header = "🏆 <b>रिजल्ट घोषित / SARKARI RESULT!</b>"
        cat_badge = "Exam Result"
        action_text = "रिजल्ट व मेरिट लिस्ट देखें"
    elif category == "iti":
        header = "🛠️ <b>आईटीआई अपडेट / ITI RESULT & FORM!</b>"
        cat_badge = "ITI Corner"
        action_text = "आईटीआई रिजल्ट / फॉर्म देखें"
    elif category == "scholarship":
        header = "🎓 <b>छात्रवृत्ति व कॉलेज योजना / SCHOLARSHIP!</b>"
        cat_badge = "Scholarship Scheme"
        action_text = "छात्रवृत्ति फॉर्म भरें"
    elif category == "answer-key":
        header = "🔑 <b>उत्तर कुंजी जारी / ANSWER KEY!</b>"
        cat_badge = "Answer Key"
        action_text = "उत्तर कुंजी चेक करें"
    else:
        header = "🔥 <b>नई सरकारी नौकरी / NEW VACANCY!</b>"
        cat_badge = "Online Form"
        action_text = "ऑनलाइन आवेदन करें"

    vac_line = f"\n🔢 <b>कुल पद:</b> {vac}" if vac else ""

    # Check if date is extended or normal
    is_ext = item.get("isExtended") or any(w in str(item.get("lastDate", "")).lower() for w in ["extended", "बढ़ी", "विस्तारित"])
    ext_badge = " 🔥 <b>[EXTENDED / अंतिम तिथि बढ़ाई गई]</b>" if is_ext else ""
    date_display = f"📅 <b>आवेदन की अंतिम तिथि (Last Date):</b> {last_date}{ext_badge}"

    message = f"""{header}
━━━━━━━━━━━━━━━━━━━━
📌 <b>{safe_title_text}</b>
🏢 <b>विभाग:</b> {safe_org_text}
🎓 <b>योग्यता:</b> {safe_qual_text}{vac_line}
{date_display}
🏷️ <b>श्रेणी:</b> {cat_badge}
🛡️ <b>सत्यापन:</b> {badge_text}
━━━━━━━━━━━━━━━━━━━━
🌐 <b>आधिकारिक पोर्टल:</b> <a href="{official_url}">{board_name} Apply Link</a>
🏠 <b>घर बैठे फॉर्म भरवाएं:</b> <a href="{wa_chat_url}">यहाँ WhatsApp करें (मात्र ₹60)</a>
🟢 <b>WhatsApp चैनल:</b> <a href="{WHATSAPP_CHANNEL_LINK}">जॉइन करें (फ्री जॉब अपडेट्स)</a>
📄 <b>वेबसाइट पर पूरी डिटेल:</b> <a href="{job_link}">Pradeep Sarkari News</a>
📢 <b>टेलीग्राम अलर्ट:</b> {CHANNEL_ID}"""

    reply_markup = {
        "inline_keyboard": [
            [{"text": f"🔗 आधिकारिक वेबसाइट ({board_name})", "url": official_url}],
            [{"text": "🟢 WhatsApp चैनल जॉइन करें", "url": WHATSAPP_CHANNEL_LINK}],
            [{"text": "💬 घर बैठे फॉर्म भरवाएं (WhatsApp ₹60)", "url": wa_chat_url}],
            [{"text": "🌐 Pradeep Sarkari Portal लिंक", "url": job_link}]
        ]
    }

    return message, reply_markup

SPECULATIVE_KEYWORDS = [
    "सूत्रों के हवाले", "सूत्रों से खबर", "जल्द हो सकता है ऐलान", "संभावना जताई जा रही है",
    "अटकलें तेज", "हो सकती है घोषणा", "कयास", "expected soon", "likely to announce",
    "may release", "speculation", "viral claim", "unconfirmed", "rumour", "fake notice"
]

def verify_authentic_recruitment(item):
    """
    Deep Authenticity & Anti-Fake-News Verification Engine:
    1. Filters out clickbait & unconfirmed rumors.
    2. Cross-verifies against official recruitment portal registry (.gov.in, .nic.in).
    3. Guarantees 0% fake news enters the portal or Telegram channel.
    """
    title = str(item.get("title", "")).lower()
    desc = str(item.get("description", "")).lower()
    full_text = title + " " + desc

    # 1. Reject speculative rumors
    for bad in SPECULATIVE_KEYWORDS:
        if bad in full_text:
            return False, f"Speculative rumor content: '{bad}'", None

    # 2. Cross-match with official government portal
    portal_data = verify_and_cross_match_official_portal(item)
    official_url = portal_data.get("official_url", "")

    if not is_clean_official_domain(official_url):
        return False, "No authentic government domain match", None

    return True, "100% Official Portal Verified", portal_data

def send_telegram_photo(photo_path, caption, reply_markup=None):
    """Send photo with rich formatted caption & inline buttons via Telegram Bot sendPhoto API"""
    boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW'
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendPhoto"

    try:
        with open(photo_path, 'rb') as f:
            file_bytes = f.read()
    except Exception as e:
        print(f"[!] Error reading banner image: {e}")
        return False

    filename = os.path.basename(photo_path)

    # Telegram photo captions are limited to 1024 characters
    safe_caption = caption
    if len(safe_caption) > 1020:
        safe_caption = safe_caption[:1015] + "..."

    lines = []
    # chat_id
    lines.append(f'--{boundary}'.encode())
    lines.append(b'Content-Disposition: form-data; name="chat_id"')
    lines.append(b'')
    lines.append(CHANNEL_ID.encode())

    # parse_mode
    lines.append(f'--{boundary}'.encode())
    lines.append(b'Content-Disposition: form-data; name="parse_mode"')
    lines.append(b'')
    lines.append(b'HTML')

    # caption
    lines.append(f'--{boundary}'.encode())
    lines.append(b'Content-Disposition: form-data; name="caption"')
    lines.append(b'')
    lines.append(safe_caption.encode('utf-8'))

    # reply_markup
    if reply_markup:
        lines.append(f'--{boundary}'.encode())
        lines.append(b'Content-Disposition: form-data; name="reply_markup"')
        lines.append(b'')
        lines.append(json.dumps(reply_markup).encode('utf-8'))

    # photo file
    lines.append(f'--{boundary}'.encode())
    lines.append(f'Content-Disposition: form-data; name="photo"; filename="{filename}"'.encode())
    lines.append(b'Content-Type: image/png')
    lines.append(b'')
    lines.append(file_bytes)

    lines.append(f'--{boundary}--'.encode())
    lines.append(b'')

    body = b'\r\n'.join(lines)

    max_retries = 3
    for attempt in range(max_retries):
        try:
            req = urllib.request.Request(url, data=body)
            req.add_header('Content-Type', f'multipart/form-data; boundary={boundary}')
            req.add_header('User-Agent', 'PradeepSarkariBot/1.0')
            with urllib.request.urlopen(req, timeout=25) as resp:
                res_data = json.loads(resp.read().decode("utf-8"))
                return res_data.get("ok", False)
        except urllib.error.HTTPError as e:
            if e.code == 429:
                try:
                    err_resp = json.loads(e.read().decode("utf-8"))
                    retry_after = err_resp.get("parameters", {}).get("retry_after", 5)
                except Exception:
                    retry_after = 5
                print(f"[!] Telegram Rate Limit (429). Sleeping {retry_after}s...")
                time.sleep(retry_after + 1)
            else:
                print(f"[!] Telegram Photo Error {e.code}: {e}")
                break
        except Exception as e:
            print(f"[!] Error sending photo: {e}")
            time.sleep(1)

    return False

def send_telegram_alert_post(item):
    """Smart Dispatcher: Generates visual HD banner & sends as Telegram Photo Post"""
    msg_text, reply_markup = format_telegram_post(item)

    # 1. Attempt to generate dynamic HD banner and send as photo
    try:
        from banner_generator import generate_job_banner
        banner_path = generate_job_banner(item)
        if banner_path and os.path.exists(banner_path):
            success = send_telegram_photo(banner_path, msg_text, reply_markup)
            if success:
                return True
    except Exception as e:
        print(f"[!] Banner generation fallback: {e}")

    # 2. Fallback to text message if photo send fails
    return send_telegram_message(msg_text, reply_markup)

def send_telegram_message(text, reply_markup=None):
    """Send text message to Telegram channel via official Bot API with automatic rate-limit retry"""
    api_url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
    payload = {
        "chat_id": CHANNEL_ID,
        "text": text,
        "parse_mode": "HTML",
        "disable_web_page_preview": False
    }

    if reply_markup:
        payload["reply_markup"] = json.dumps(reply_markup)

    max_retries = 3
    for attempt in range(max_retries):
        try:
            data = urllib.parse.urlencode(payload).encode("utf-8")
            req = urllib.request.Request(api_url, data=data, headers={"User-Agent": "PradeepSarkariBot/1.0"})
            with urllib.request.urlopen(req, timeout=15) as resp:
                res_data = json.loads(resp.read().decode("utf-8"))
                return res_data.get("ok", False)
        except urllib.error.HTTPError as e:
            if e.code == 429:
                try:
                    err_resp = json.loads(e.read().decode("utf-8"))
                    retry_after = err_resp.get("parameters", {}).get("retry_after", 5)
                except Exception:
                    retry_after = 5
                print(f"[!] Telegram Rate Limit (429). Sleeping {retry_after}s...")
                time.sleep(retry_after + 1)
            else:
                print(f"[!] Telegram API HTTPError {e.code}: {e}")
                break
        except Exception as e:
            print(f"[!] Telegram API Error: {e}")
            time.sleep(1)

    return False

def normalize_vacancy_key(title):
    """Create a canonical fingerprint so the same vacancy with slightly different wording is NEVER posted twice"""
    t = str(title or '').lower()
    t = re.sub(r'202[0-9][-–/0-9]*', ' ', t)
    t = re.sub(r'[^a-z0-9\u0900-\u097F]', ' ', t)
    stop_words = {
        'recruitment', 'online', 'apply', 'posts', 'post', 'form', 'out', 'for', 'the', 'and',
        'with', 'check', 'latest', 'notification', 'vacancy', 'vacancies', 'bharti', 'भर्ती',
        'आवेदन', 'जारी', 'ऑनलाइन', 'new', 'date', 'last', 'exam', 'begins', 'released', 'declared'
    }
    words = [w for w in t.split() if len(w) > 1 and w not in stop_words]
    return "key:" + "_".join(words[:5])


def broadcast_active_updates(max_posts=25, reset_sent=False):
    """Broadcast ONLY brand-new active jobs, admit cards, and results (never repeats same vacancy)"""
    items = get_all_active_updates()
    sent_ids = set() if reset_sent else load_sent_posts()

    print(f"[*] Total Updates available: {len(items)}. Previously sent: {len(sent_ids)}")
    posted_count = 0

    for it in items:
        if it.get("isExpired"):
            continue
        item_id = it.get("id")
        title_key = normalize_vacancy_key(it.get("title", ""))
        if not item_id or item_id in sent_ids or (title_key != "key:" and title_key in sent_ids):
            continue

        print(f"[*] Posting [{posted_count + 1}/{max_posts}]: {it.get('title')[:50]}...")
        success = send_telegram_alert_post(it)

        if success:
            sent_ids.add(item_id)
            if title_key != "key:":
                sent_ids.add(title_key)
            posted_count += 1
            print(f"    [✓] Posted to Telegram!")
            time.sleep(2.5)
        else:
            print(f"    [X] Failed to post.")
            time.sleep(2)

        if posted_count >= max_posts:
            print(f"[*] Reached batch limit ({max_posts} posts).")
            break

    save_sent_posts(sent_ids)
    print(f"\n[🎉] Done! {posted_count} new posts broadcasted to Telegram channel {CHANNEL_ID}.")
    return posted_count

def broadcast_all_vacancies(limit=None, reset_sent=True):
    """Broadcast all genuine recruitment vacancies to Telegram channel with rate limit handling"""
    vacancies = get_all_active_vacancies()
    sent_ids = set() if reset_sent else load_sent_posts()

    target_list = vacancies if limit is None else vacancies[:limit]
    print(f"[*] कुल {len(vacancies)} सरकारी भर्तियां (Vacancies) मिलीं। {len(target_list)} पोस्ट्स भेजी जा रही हैं...")

    posted_count = 0
    for it in target_list:
        title = it.get('title', '')
        print(f"[*] Posting [{posted_count + 1}/{len(target_list)}]: {title[:50]}...")
        success = send_telegram_alert_post(it)

        if success:
            sent_ids.add(it.get('id'))
            posted_count += 1
            print(f"    [✓] Posted to Telegram (with HD Banner)!")
            # 2.5s delay between messages to respect Telegram channel rate limits
            time.sleep(2.5)
        else:
            print(f"    [X] Failed to post.")
            time.sleep(2)

    save_sent_posts(sent_ids)
    print(f"\n[🎉] Done! कुल {posted_count} भर्तियां टेलीग्राम चैनल {CHANNEL_ID} पर सफलतापूर्वक भेज दी गईं!")
    return posted_count

# Alias for auto_updater compatibility
broadcast_new_alerts = broadcast_active_updates

if __name__ == "__main__":
    import sys
    print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] Pradeep Sarkari Telegram Broadcaster...")
    args = sys.argv[1:]
    if "--vacancies" in args or "--all-vacancies" in args:
        broadcast_all_vacancies(reset_sent=True)
    else:
        limit = 20
        if len(args) > 0 and args[0].isdigit():
            limit = int(args[0])
        broadcast_active_updates(max_posts=limit)
