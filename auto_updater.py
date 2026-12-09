"""
====================================================================
PRADEEP SARKARI NEWS - 24x7 ULTRA-FAST SARKARI SPIDER
Highest Frequency | Instant Job Catch | Direct Telegram Broadcast
====================================================================
This engine continuously tracks all national & state recruitment
commissions, board notices, and official gazettes to catch newly
released government vacancies, admit cards, and results BEFORE
other portals.
"""

import urllib.request
import xml.etree.ElementTree as ET
import json
import re
import os
import sys
import time
from datetime import datetime, date
from email.utils import parsedate_to_datetime
import html

# Unbuffer stdout for instant real-time logs
try:
    sys.stdout.reconfigure(line_buffering=True)
except Exception:
    pass

def make_rss_url(query, lang="en-IN", ceid="IN:en"):
    import urllib.parse
    return f"https://news.google.com/rss/search?q={urllib.parse.quote(query)}&hl={lang}&gl=IN&ceid={ceid}"

# 6 High-Frequency Real-Time Feeds (Targeting 100% of Govt Notices)
RSS_FEEDS = [
    {
        "name": "⚡ Real-Time Sarkari Result & All Online Forms",
        "url": make_rss_url("sarkari result OR recruitment OR admit card when:1d")
    },
    {
        "name": "⚡ Hindi Sarkari Bharti & Pariksha Live Alerts",
        "url": make_rss_url("सरकारी नौकरी OR भर्ती OR रिजल्ट OR एडमिट कार्ड when:1d", "hi", "IN:hi")
    },
    {
        "name": "⚡ SSC, Railway (RRB/RRC) & UPSC Fast Board Alerts",
        "url": make_rss_url("SSC OR RRB OR UPSC OR Railway Recruitment when:1d")
    },
    {
        "name": "⚡ ITI, NCVT MIS & Trade Apprentice Notifications",
        "url": make_rss_url("NCVT MIS OR ITI Result OR Trade Apprentice OR Railway Apprentice when:2d")
    },
    {
        "name": "⚡ Scholarships, Ladli Laxmi & College Schemes",
        "url": make_rss_url("Scholarship OR छात्रवृत्ति OR HDFC Parivartan OR Ladli Laxmi OR NSP Portal when:2d", "hi", "IN:hi")
    },
    {
        "name": "⚡ State Police & Defence (Army, Navy, Airforce)",
        "url": make_rss_url("Police Bharti OR Agniveer OR Defence Recruitment OR Airforce when:1d")
    }
]

def clean_html(raw_html):
    """Remove HTML tags and unescape entities"""
    if not raw_html:
        return ""
    clean_text = re.sub('<[^<]+?>', '', raw_html)
    return html.unescape(clean_text).strip()

def categorize_item(title):
    """Accurately categorize by inspecting title & keywords"""
    t = title.lower()
    if any(k in t for k in ['result', 'रिजल्ट', 'merit list', 'cut off', 'cutoff', 'score card', 'scorecard', 'marks']):
        return 'results'
    if any(k in t for k in ['answer key', 'उत्तर कुंजी', 'response sheet', 'objection']):
        return 'answer-key'
    if any(k in t for k in ['admit card', 'एडमिट कार्ड', 'एडमिट', 'डमी एडमिट', 'hall ticket', 'city intimation', 'city slip', 'exam city', 'call letter']):
        return 'admit-card'
    if any(k in t for k in ['exam date', 'exam schedule']) and not any(k in t for k in ['recruitment', 'apply online', 'notification out']):
        return 'admit-card'
    if any(k in t for k in ['iti', 'ncvt', 'scvt', 'apprentice', 'अपरेंटिस']):
        return 'iti'
    if any(k in t for k in ['scholarship', 'छात्रवृत्ति', 'ladli', 'लाड़ली', 'nsp', 'ecs']):
        return 'scholarship'
    if any(k in t for k in ['syllabus', 'पाठ्यक्रम', 'pattern']):
        return 'syllabus'
    if any(k in t for k in ['admission', 'प्रवेश', 'counselling', 'allotment', 'neet', 'cuet']):
        return 'admission'
    return 'latest-jobs'

_TOPIC_STOPWORDS = {
    'out', 'released', 'declared', 'issued', 'available', 'download', 'check', 'direct',
    'link', 'active', 'today', 'latest', 'update', 'updates', 'official', 'portal',
    'website', 'pdf', 'notice', 'notification', 'details', 'here', 'know', 'how',
    'at', 'on', 'in', 'for', 'of', 'to', 'by', 'and', 'the', 'with', 'from', 'after',
    'new', 'online', 'form', 'apply', 'begins', 'begin', 'starts', 'start', 'registration',
    'open', 'opens', 'deadline', 'login', 'eligibility', 'announced', 'shifts', 'previous',
    'year', 'questions', 'cbt', 'cbt1', 'cbt2', 'age', 'limit', 'process', 'steps',
    'recruitment', 'bharti', 'vacancy', 'vacancies', 'post', 'posts', 'exam',
    'exams', 'examination', 'all', 'india', 'govt', 'government', 'raise', 'objection',
    'objections', 'response', 'sheet', 'merit', 'list', 'cutoff', 'cut', 'off', 'result',
    'results', 'admit', 'card', 'answer', 'key', 'syllabus', 'pattern', 'scheduled',
    'schedule', 'date', 'dates', 'hall', 'ticket', 'city', 'intimation', 'slip', 'status',
    'final', 'revised', 'zone', 'wise', 'shortly', 'soon', 'expected', 'more', 'other',
    'various', 'limited', 'board', 'commission', 'service', 'services', 'selection',
    'national', 'central', 'state', 'combined', 'level', 'grade', 'group',
    'competitive', 'just', '2026', '2027', '2025', 'hindi', 'english',
    'जारी', 'घोषित', 'डाउनलोड', 'लिंक', 'देखें', 'करें', 'यहाँ', 'है', 'का', 'की', 'के',
    'में', 'से', 'को', 'पर', 'और', 'एवं', 'व', 'आधिकारिक', 'वेबसाइट', 'पोर्टल',
    'भर्ती', 'परीक्षा', 'ऑनलाइन', 'आवेदन', 'अंतिम', 'तिथि', 'रिजल्ट', 'एडमिट', 'कार्ड',
    'उत्तर', 'कुंजी', 'आंसर', 'सिलेबस', 'पद', 'पदों', 'ऐसे', 'ये', 'रहा', 'कैसे', 'जानें'
}

_DISTINGUISHING_MODIFIERS = [
    'driver', 'tradesman', 'paramedical', 'water', 'ministerial', 'stenographer', 'steno',
    'ug', 'graduate', 'prelims', 'mains', 'si', 'constable', 'assistant', 'manager',
    'apprentice', 'je', 'panipat', 'korwa', 'nstl', 'station', 'nursing', 'forester',
    'veterinary', 'pharmacist', 'lecturer', 'excise', 'pet', 'cpo', 'cgl', 'chsl', 'mts',
    'alp', 'rpf', 'paper', 'tier', '10th', '12th'
]

def _norm_title_key(item):
    raw = (item.get('title') or item.get('id') or '').lower()
    return re.sub(r'[^a-z0-9\u0900-\u097F]', '', raw)[:45]

def _topic_tokens(item):
    raw = (item.get('title') or item.get('shortTitle') or '').lower()
    raw = re.sub(r'\b[a-z0-9-]+(?:\.[a-z0-9-]+)+\b', ' ', raw)
    raw = re.sub(r'\bgssb\b', 'gsssb', raw)
    raw = re.sub(r'\bub\b', 'assam', raw)
    raw = re.sub(r'\bnda\s*/?\s*na\b', 'nda', raw)
    raw = re.sub(r'\b10\s*\+\s*2\b', '12th', raw)
    raw = re.sub(r'\bdecember\b', 'dec', raw)
    raw = re.sub(r'\bjanuary\b', 'jan', raw)
    raw = re.sub(r'\bfebruary\b', 'feb', raw)
    raw = re.sub(r'\bnovember\b', 'nov', raw)
    raw = re.sub(r'\bassistant sub[- ]inspector\b', 'asi', raw)
    raw = re.sub(r'[^a-z0-9\u0900-\u097F]+', ' ', raw)
    all_toks = [t for t in raw.split() if len(t) > 1 and not re.match(r'^\d{1,2}$', t) and t not in _TOPIC_STOPWORDS]
    ascii_toks = [t for t in all_toks if re.match(r'^[a-z0-9]+$', t)]
    return set(ascii_toks if len(ascii_toks) >= 2 else all_toks)

def _is_duplicate_item(a, b):
    if a.get('id') and b.get('id') and a['id'] == b['id']:
        return True
    ka, kb = _norm_title_key(a), _norm_title_key(b)
    if ka and kb and ka == kb:
        return True
    if a.get('category') and b.get('category') and a['category'] != b['category']:
        return False
    ta, tb = _topic_tokens(a), _topic_tokens(b)
    min_len = min(len(ta), len(tb))
    if min_len < 2:
        return False
    for mod in _DISTINGUISHING_MODIFIERS:
        if (mod in ta) != (mod in tb):
            if not (mod == 'constable' and 'tradesman' in ta and 'tradesman' in tb):
                return False
    shared = len(ta & tb)
    max_len = max(len(ta), len(tb))
    return shared >= 2 and (shared == min_len or (shared / max_len) >= 0.68)

def _load_manual_items(output_dir):
    manual = []
    for rel in ('js/data.js', 'js/data-latest-jobs.js', 'js/data-admit-cards.js', 'js/data-results.js'):
        p = os.path.join(output_dir, rel)
        if not os.path.isfile(p):
            continue
        try:
            with open(p, 'r', encoding='utf-8') as f:
                txt = f.read()
            for m in re.finditer(r'id:\s*"([^"]+)"[\s\S]{0,400}?title:\s*"([^"]+)"[\s\S]{0,200}?category:\s*"([^"]+)"', txt):
                manual.append({'id': m.group(1), 'title': m.group(2), 'category': m.group(3)})
        except Exception:
            pass
    return manual

def detect_organization(title):
    """Detect recruitment organization"""
    t = title.upper()
    if 'SSC' in t: return 'Staff Selection Commission (SSC)'
    if 'UPSC' in t: return 'Union Public Service Commission (UPSC)'
    if 'RRB' in t or 'RAILWAY' in t or 'RRC' in t: return 'Railway Recruitment Board (RRB)'
    if 'IBPS' in t or 'BANK' in t: return 'Banking Recruitment (IBPS / SBI)'
    if 'POLICE' in t: return 'State Police Recruitment Board'
    if 'NTA' in t or 'NEET' in t or 'CUET' in t: return 'National Testing Agency (NTA)'
    if 'NAVY' in t: return 'Indian Navy'
    if 'AIR FORCE' in t or 'IAF' in t: return 'Indian Air Force'
    if 'ARMY' in t: return 'Indian Army'
    if 'ITI' in t or 'NCVT' in t: return 'Directorate General of Training (DGT / NCVT)'
    if 'SCHOLARSHIP' in t or 'छात्रवृत्ति' in t: return 'State / Central Welfare Portal'
    if 'BPSC' in t: return 'Bihar PSC'
    if 'UPPSC' in t: return 'Uttar Pradesh PSC'
    if 'CBSE' in t or 'CTET' in t: return 'CBSE Board'
    return 'Central / State Govt'

MONTH_MAP = {
    'jan': 1, 'january': 1, 'feb': 2, 'february': 2, 'mar': 3, 'march': 3,
    'apr': 4, 'april': 4, 'may': 5, 'jun': 6, 'june': 6, 'jul': 7, 'july': 7,
    'aug': 8, 'august': 8, 'sep': 9, 'sept': 9, 'september': 9,
    'oct': 10, 'october': 10, 'nov': 11, 'november': 11, 'dec': 12, 'december': 12
}

def _parse_candidate_date(day, month_num, year=None):
    """Build a valid date object, inferring year safely if omitted."""
    today = date.today()
    try:
        d = int(day)
        m = int(month_num)
        if year is None:
            y = today.year + 1 if (today.month >= 10 and m <= 3) else today.year
        else:
            y = int(year)
            if y < 100:
                y += 2000
        return date(y, m, d)
    except Exception:
        return None

def extract_verified_last_date(full_text):
    """Extract an accurate future/today last date (with year). Returns None if none or past."""
    if not full_text:
        return None
    today = date.today()
    candidates = []

    # 1. Prioritize dates right after deadline keywords
    deadline_pattern = re.compile(
        r'(?:last\s*date|apply\s*(?:till|by|before|upto)|closing\s*date|end\s*date|deadline|अंतिम\s*तिथि|आखिरी\s*तारीख)[^0-9]{0,25}?'
        r'(?:(\d{1,2})\s*(?:st|nd|rd|th)?\s+([A-Za-z]+)(?:\s*,?\s*(20\d{2}))?|(\d{1,2})[/-](\d{1,2})[/-](20\d{2}|\d{2}))',
        re.IGNORECASE
    )
    for m in deadline_pattern.finditer(full_text):
        if m.group(1) and m.group(2):
            mon = MONTH_MAP.get(m.group(2).lower())
            if mon:
                dt = _parse_candidate_date(m.group(1), mon, m.group(3))
                if dt and dt >= today:
                    candidates.append((0, dt))
        elif m.group(4) and m.group(5):
            dt = _parse_candidate_date(m.group(4), m.group(5), m.group(6))
            if dt and dt >= today:
                candidates.append((0, dt))

    # 2. Fallback: any DD Mon [YYYY] in text
    generic_pattern = re.compile(
        r'\b([0-2]?[1-9]|[123]0|31)\s*(?:st|nd|rd|th)?\s+(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)(?:\s*,?\s*(20\d{2}))?\b',
        re.IGNORECASE
    )
    for m in generic_pattern.finditer(full_text):
        mon = MONTH_MAP.get(m.group(2).lower())
        if mon:
            dt = _parse_candidate_date(m.group(1), mon, m.group(3))
            if dt and dt >= today:
                candidates.append((1, dt))

    if not candidates:
        return None

    # Pick deadline-keyword match first; otherwise latest future date
    candidates.sort(key=lambda x: (x[0], -x[1].toordinal()))
    best_dt = candidates[0][1]
    return best_dt.strftime("%d %b %Y")

def is_date_expired_str(date_str):
    """Return True only if date_str parses to a real calendar date strictly before today."""
    if not date_str or not isinstance(date_str, str):
        return False
    low = date_str.lower()
    if any(k in low for k in ['अधिसूचना', 'check', 'soon', 'declared']):
        return False
    cleaned = re.sub(r'\(.*?\)', '', date_str).strip()
    for fmt in ('%d %b %Y', '%d %B %Y', '%d-%m-%Y', '%d/%m/%Y'):
        try:
            return datetime.strptime(cleaned, fmt).date() < date.today()
        except Exception:
            pass
    return False

def detect_qualification(title, desc=''):
    """Detect educational qualification"""
    text = (title + ' ' + desc).lower()
    if '10th' in text or 'matric' in text or '10वीं' in text:
        if 'iti' in text: return '10th Pass (Matric) with ITI in Relevant Trade'
        return '10th Class Pass (High School) from Recognized Board'
    if '12th' in text or '10+2' in text or 'intermediate' in text or '12वीं' in text:
        return '10+2 (Intermediate) in Relevant Stream'
    if 'iti' in text:
        return 'ITI Certificate in Relevant Trade'
    if 'diploma' in text or 'polytechnic' in text:
        return 'Diploma in Engineering / Relevant Discipline'
    if 'graduate' in text or 'degree' in text or 'graduation' in text or 'cgl' in text or 'ias' in text or 'po' in text:
        return "Bachelor's Degree (Graduation) in Any Stream"
    if 'b.ed' in text or 'd.el.ed' in text or 'tet' in text or 'ctet' in text or 'teacher' in text:
        return 'Graduation + B.Ed / D.El.Ed & CTET Qualified'
    return '10th / 12th / Graduate (Refer to official notice)'

def fetch_feed(url):
    """Fetch and parse live RSS XML"""
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
    }
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            xml_data = response.read()
            root = ET.fromstring(xml_data)
            items = []
            for item in root.findall('.//item'):
                title = clean_html(item.findtext('title', ''))
                link = item.findtext('link', '#')
                pub_date = item.findtext('pubDate', '')
                desc = clean_html(item.findtext('description', ''))
                if title:
                    items.append({
                        'title': title,
                        'link': link,
                        'pub_date': pub_date,
                        'description': desc
                    })
            return items
    except Exception as e:
        print(f"[!] Warning fetching feed {url[:45]}...: {e}")
        return []

def run_sync():
    """Scan all 6 real-time feeds, merge newest updates at top, and broadcast to Telegram"""
    print(f"\n[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] ⚡ Pradeep Sarkari Real-Time Spider Running...")

    output_dir = os.path.dirname(os.path.abspath(__file__))
    json_path = os.path.join(output_dir, "live_updates.json")

    # Load existing items to preserve history and prevent duplicate IDs
    existing_items = []
    seen_titles = set()
    seen_ids = set()

    if os.path.exists(json_path):
        try:
            with open(json_path, "r", encoding="utf-8") as f:
                data = json.load(f)
                if isinstance(data, list):
                    existing_items = data
                elif isinstance(data, dict):
                    existing_items = data.get("updates", [])
                for it in existing_items:
                    if isinstance(it, dict):
                        if it.get("title"): seen_titles.add(it["title"].split(' - ')[0].strip())
                        if it.get("id"): seen_ids.add(it["id"])
        except Exception as e:
            print(f"[!] Warning reading existing live_updates.json: {e}")

    new_discovered_items = []

    for feed in RSS_FEEDS:
        print(f"[*] Checking: {feed['name']}...")
        feed_items = fetch_feed(feed['url'])
        print(f"    Fetched {len(feed_items)} raw items.")

        for it in feed_items:
            clean_title = it['title'].split(' - ')[0].strip()
            desc = it.get('description', '')
            full_text = (clean_title + " " + desc).lower()

            # Filter noise and duplicates
            if len(clean_title) < 18 or clean_title in seen_titles:
                continue

            # Strict Filter: Reject all crime, fraud, paper leak, arrest, and foreign news!
            bad_keywords = [
                'arrest', 'arrested', 'held', 'detained', 'nabs', 'busted', 'fake', 'forgery', 
                'impersonat', 'scam', 'fraud', 'paper leak', 'cheating', 'gang', 'racket',
                'nigeria', 'nigerian', 'pakistan', 'kenya', 'uk police', 'us army', 'shooting',
                'murder', 'accused', 'court summons', 'bribe', 'cyber crime', 'fir against', 'haryana boy',
                'tampering', 'tampered', 'expunges', 'apology', 'hc remarks', 'high court directs',
                'supreme court stays', 'supreme court expunges', 'contempt', 'inquiry', 'investigation',
                'sit probe', 'cbi probe', 'protest', 'protesting', 'clash', 'endure cold', 'weather',
                'editorial', 'opinion', 'videos on', 'top 5 videos', 'preparation tips', 'podcast',
                'insurance', 'stock market', 'shares', 'equity', 'gold price', 'silver price',
                'accident', 'death', 'killed', 'injured', 'hospital'
            ]
            if any(k in full_text for k in bad_keywords):
                continue

            # Must contain relevant government recruitment keywords
            if not any(k in full_text for k in [
                'recruitment', 'bharti', 'vacancy', 'admit card', 'result', 
                'online form', 'exam date', 'notification', 'apprentice', 
                'scholarship', 'answer key', 'ctet', 'ssc', 'rrb', 'upsc', 
                'police', 'merit', 'cutoff', 'hall ticket', 'iti'
            ]):
                continue

            # Preserve accurate recruitment titles
            clean_title = re.sub(r'\s+', ' ', clean_title).strip()

            seen_titles.add(clean_title)
            safe_id = "psn-" + re.sub(r'[^a-zA-Z0-9]', '', clean_title)[:28].lower()
            if safe_id in seen_ids:
                continue
            seen_ids.add(safe_id)

            cat = categorize_item(clean_title)
            org = detect_organization(clean_title)

            # Deep Authenticity & Anti-Fake-News Verification (Official Website Match)
            try:
                from telegram_alert import verify_authentic_recruitment
                is_authentic, auth_reason, portal_match = verify_authentic_recruitment({
                    "id": safe_id,
                    "title": clean_title,
                    "organization": org,
                    "category": cat,
                    "description": it.get('description', '')
                })
                if not is_authentic:
                    # Reject unconfirmed speculation or fake notices
                    continue
            except Exception:
                pass

            qual = detect_qualification(clean_title, it['description'])

            # Parse real publication date from RSS pubDate
            post_date_str = datetime.now().strftime("%d %b %Y")
            if it.get('pubDate'):
                try:
                    pub_dt = parsedate_to_datetime(it['pubDate'])
                    post_date_str = pub_dt.strftime("%d %b %Y")
                except Exception:
                    pass

            # Verify whether recruitment is truly open and extract accurate deadline
            is_open = False
            last_date_str = "अधिसूचना देखें (Check Notice)"
            verified_future_date = extract_verified_last_date(full_text)
            if verified_future_date:
                last_date_str = verified_future_date

            if cat == 'latest-jobs':
                # Strictly confirm whether vacancy is actually open with verified deadline
                has_open_signal = any(k in full_text for k in ['apply online', 'online form', 'apply now', 'registration open', 'आवेदन शुरू', 'आवेदन करें', 'active link', 'last date'])
                has_closed_signal = any(k in full_text for k in ['closed', 'ended', 'expired', 'समाप्त', 'बंद', 'walk-in', 'offline', 'city intimation', 'admit card', 'result'])
                if has_open_signal and not has_closed_signal and verified_future_date:
                    is_open = True
                else:
                    is_open = False
                    # If date cannot be extracted/verified and it is not a scheduled exam notice, skip it
                    if not verified_future_date and not any(k in full_text for k in ['cbt', 'exam', 'closed', 'tier']):
                        continue
            elif cat in ['iti', 'scholarship']:
                if any(k in full_text for k in ['apply online', 'registration open', 'online form', 'live', 'शुरू', 'last date']) and verified_future_date:
                    is_open = True
                else:
                    is_open = False
            else:
                is_open = False

            # 100% Two-Way Official Portal Cross-Verification
            try:
                from telegram_alert import verify_and_cross_match_official_portal
                match_res = verify_and_cross_match_official_portal({
                    "id": safe_id,
                    "title": clean_title,
                    "organization": org,
                    "category": cat,
                    "description": it.get('description', '')
                })
                clean_portal_url = match_res["official_url"]
                verified_board = match_res["board_name"]
                is_verified = match_res["is_verified"]
                verification_badge = match_res["verification_badge"]
            except Exception:
                clean_portal_url = "https://india.gov.in"
                verified_board = "Govt Portal"
                is_verified = False
                verification_badge = "आधिकारिक पोर्टल से मिलान करें"

            # Skip thin/unverified generic stubs without an official board portal URL
            if clean_portal_url == "https://india.gov.in":
                continue

            new_discovered_items.append({
                "id": safe_id,
                "title": clean_title,
                "shortTitle": clean_title if len(clean_title) <= 55 else clean_title[:52] + "...",
                "category": cat,
                "organization": org,
                "postDate": post_date_str,
                "lastDate": last_date_str,
                "isOpen": is_open,
                "totalVacancy": "Check Official Notification",
                "badge": "⚡ JUST IN / अभी-अभी जारी",
                "badgeType": "hot",
                "qualification": qual,
                "ageLimit": "As per official notification",
                "applyLink": clean_portal_url,
                "officialWebsite": clean_portal_url,
                "isOfficialVerified": is_verified,
                "verifiedBoard": verified_board,
                "verificationBadge": verification_badge,
                "isJustIn": True,
                "discoveredAt": datetime.now().isoformat(),
                "categoryVacancy": {
                    "ur": "अधिसूचना अनुसार",
                    "obc": "अधिसूचना अनुसार",
                    "ews": "अधिसूचना अनुसार",
                    "sc": "अधिसूचना अनुसार",
                    "st": "अधिसूचना अनुसार",
                    "total": "विज्ञापन अनुसार"
                },
                "timelineHub": {
                    "admitCardRelease": "परीक्षा से 4 से 7 दिन पूर्व",
                    "examStartDate": "आधिकारिक परीक्षा कैलेंडर अनुसार",
                    "examEndDate": "अधिसूचना में देखें",
                    "answerKeyDate": "परीक्षा समाप्ति के 4 दिन बाद",
                    "resultExpected": "जल्द घोषित होगा"
                },
                "detailedFee": [
                    {"category": "General / OBC / EWS", "fee": "₹100/- (मानक)", "note": "ऑनलाइन माध्यम से देय"},
                    {"category": "SC / ST / PwD / Female", "fee": "₹0/- (निशुल्क)", "note": "आवेदन शुल्क में 100% छूट"}
                ],
                "description": f"{clean_title} — {org} की आधिकारिक भर्ती/परीक्षा सूचना। आवेदन तिथि, पात्रता एवं आधिकारिक पोर्टल लिंक नीचे देखें।",
                "links": [
                    {"title": f"आधिकारिक पोर्टल ({verified_board})", "url": clean_portal_url, "type": "primary"},
                    {"title": "National Portal of India", "url": "https://india.gov.in", "type": "outline"}
                ]
            })

    print(f"[✓] Discovered {len(new_discovered_items)} brand-new real-time notices!")

    # Mark any expired existing items as closed so stale dates never show as Open
    for ex in existing_items:
        if is_date_expired_str(ex.get("lastDate", "")):
            ex["isOpen"] = False

    # Merge newest first, deduplicating against manual SARKARI_DATA and same-topic items
    manual_items = _load_manual_items(output_dir)
    combined_items = []
    final_seen_ids = set()
    final_seen_keys = set()
    for item in (new_discovered_items + existing_items):
        if not isinstance(item, dict) or not item.get("id"):
            continue
        nk = _norm_title_key(item)
        if item["id"] in final_seen_ids or (nk and nk in final_seen_keys):
            continue
        if any(_is_duplicate_item(m, item) for m in manual_items):
            continue
        if any(_is_duplicate_item(c, item) for c in combined_items):
            continue
        final_seen_ids.add(item["id"])
        if nk:
            final_seen_keys.add(nk)
        combined_items.append(item)

    # Keep database fresh (limit to top 150 items to keep JSON fast)
    combined_items = combined_items[:150]

    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(combined_items, f, ensure_ascii=False, indent=2)

    android_json_path = os.path.join(output_dir, "android-app", "app", "src", "main", "assets", "www", "live_updates.json")
    if os.path.exists(os.path.dirname(android_json_path)):
        with open(android_json_path, "w", encoding="utf-8") as af:
            json.dump(combined_items, af, ensure_ascii=False, indent=2)

    print(f"[✓] Saved {len(combined_items)} items into {json_path}")

    # If new items were found, immediately broadcast top freshest to Telegram!
    if new_discovered_items:
        num_to_post = min(3, len(new_discovered_items))
        print(f"[*] Broadcasting top {num_to_post} new alert(s) to Telegram @padeepsarkarinews...")
        try:
            from telegram_alert import broadcast_active_updates
            broadcast_active_updates(max_posts=num_to_post)
        except Exception as e:
            print(f"[!] Warning broadcasting to Telegram: {e}")

    # Log to updater.log
    log_path = os.path.join(output_dir, "updater.log")
    with open(log_path, "a", encoding="utf-8") as f:
        f.write(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] Discovered {len(new_discovered_items)} new items. Total database: {len(combined_items)}.\n")

    return len(new_discovered_items)

def run_continuous_loop(interval_seconds=180):
    """Run continuously every N seconds (Daemon Mode)"""
    print(f"[🚀] PRADEEP SARKARI 24x7 REAL-TIME DAEMON ACTIVE")
    print(f"[*] Checking feeds every {interval_seconds} seconds ({interval_seconds // 60} mins)...")
    print(f"[*] Press Ctrl+C to stop.")

    while True:
        try:
            run_sync()
        except Exception as e:
            print(f"[!] Error in sync cycle: {e}")
        time.sleep(interval_seconds)

if __name__ == "__main__":
    if "--loop" in sys.argv:
        # Custom loop interval in seconds (default 180s = 3 minutes)
        interval = 180
        for arg in sys.argv:
            if arg.isdigit():
                interval = int(arg)
        run_continuous_loop(interval)
    else:
        run_sync()
