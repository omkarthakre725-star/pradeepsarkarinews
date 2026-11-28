"""
====================================================================
PRADEEP SARKARI NEWS - AUTOMATIC HD JOB BANNER GENERATOR
====================================================================
Generates viral, 1200x675 HD visual graphics for every government vacancy
with official branding, post details, qualification, and deadlines.
"""

import os
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
BANNER_CACHE_DIR = os.path.join(BASE_DIR, "assets", "banners")
os.makedirs(BANNER_CACHE_DIR, exist_ok=True)

def generate_job_banner(item, output_path=None):
    """Generate dynamic high-resolution banner image for any vacancy"""
    width, height = 1200, 675
    item_id = item.get('id', 'job-alert')
    
    if not output_path:
        output_path = os.path.join(BANNER_CACHE_DIR, f"banner_{item_id[:30]}.png")
        
    title = str(item.get('title', 'सरकारी भर्ती सूचना 2026-27'))
    org = str(item.get('organization', 'Government Recruitment Board'))
    vac = str(item.get('totalVacancy', 'अधिसूचना देखें'))
    qual = str(item.get('qualification', '10th / 12th / Graduate'))
    last_date = str(item.get('lastDate', 'आवेदन जारी है'))
    cat = str(item.get('category', 'latest-jobs')).lower()
    
    # 1. Category-specific Theme Palette
    t_lower = (title + " " + org + " " + cat).lower()
    if any(k in t_lower for k in ['police', 'defence', 'army', 'navy', 'airforce', 'air force', 'bsf', 'crpf', 'cisf', 'agniveer']):
        top_color = (20, 30, 48)
        bottom_color = (36, 59, 85)
        accent_color = (255, 75, 43)  # Energetic Red-Orange
        tag_text = "🛡️ DEFENCE & POLICE BHARTI"
    elif any(k in t_lower for k in ['railway', 'rrb', 'rrc', 'apprentice', 'loco pilot', 'ntpc', 'group d']):
        top_color = (15, 32, 67)
        bottom_color = (16, 44, 87)
        accent_color = (246, 185, 59)  # Golden Railway Yellow
        tag_text = "🚆 RAILWAY RECRUITMENT CELL"
    elif any(k in t_lower for k in ['ssc', 'cgl', 'chsl', 'mts', 'upsc', 'civil']):
        top_color = (13, 27, 42)
        bottom_color = (27, 38, 59)
        accent_color = (0, 210, 211)  # High-Tech Cyan
        tag_text = "🏛️ CENTRAL STAFF COMMISSION"
    elif any(k in t_lower for k in ['teacher', 'tgt', 'pgt', 'htet', 'ctet', 'bed', 'b.ed']):
        top_color = (18, 38, 32)
        bottom_color = (28, 58, 48)
        accent_color = (46, 213, 115)  # Emerald Green
        tag_text = "📚 TEACHING & EDUCATION"
    else:
        top_color = (15, 23, 42)
        bottom_color = (30, 41, 59)
        accent_color = (56, 189, 248)  # Sky Blue
        tag_text = "🔥 NEW SARKARI VACANCY"

    img = Image.new("RGB", (width, height), top_color)
    draw = ImageDraw.Draw(img)
    
    # Smooth vertical gradient
    for y in range(height):
        r = int(top_color[0] + (bottom_color[0] - top_color[0]) * (y / height))
        g = int(top_color[1] + (bottom_color[1] - top_color[1]) * (y / height))
        b = int(top_color[2] + (bottom_color[2] - top_color[2]) * (y / height))
        draw.line([(0, y), (width, y)], fill=(r, g, b))
        
    # Subtle geometric tech grid/accents
    draw.line([(0, 60), (width, 60)], fill=(255, 255, 255, 30), width=1)
    draw.line([(0, height - 70), (width, height - 70)], fill=(255, 255, 255, 30), width=1)
    
    # Outer Framing with Glowing Accent Border
    draw.rounded_rectangle([25, 20, width - 25, height - 20], radius=20, outline=accent_color, width=3)
    
    # System Fonts Loader with graceful fallback
    def load_font(name, size, is_bold=False):
        variants = ["arialbd.ttf" if is_bold else "arial.ttf", "segoeuib.ttf" if is_bold else "segoeui.ttf", "calibrib.ttf" if is_bold else "calibri.ttf"]
        for f in variants:
            try:
                return ImageFont.truetype(f, size)
            except Exception:
                continue
        return ImageFont.load_default()

    font_header = load_font("arial", 24, is_bold=True)
    font_badge = load_font("arial", 20, is_bold=True)
    font_title = load_font("arial", 40, is_bold=True)
    font_org = load_font("arial", 24, is_bold=False)
    font_card_label = load_font("arial", 18, is_bold=True)
    font_card_value = load_font("arial", 28, is_bold=True)
    font_footer = load_font("arial", 22, is_bold=True)

    # 1. Header Bar: Logo & Trust Badge
    draw.text((55, 28), "🇮🇳 PRADEEP SARKARI NEWS", fill=(255, 255, 255), font=font_header)
    draw.rounded_rectangle([width - 360, 24, width - 50, 52], radius=10, fill=(34, 197, 94))
    draw.text((width - 345, 28), "✓ 100% GOV.IN VERIFIED", fill=(255, 255, 255), font=font_badge)

    # 2. Category Tag Pill
    draw.rounded_rectangle([55, 90, 420, 126], radius=18, fill=(255, 255, 255, 25), outline=accent_color, width=1)
    draw.text((75, 98), tag_text, fill=accent_color, font=font_badge)

    # 3. Main Title (Word wrapped if needed)
    display_title = title
    if len(display_title) > 65:
        # Wrap into 2 lines
        cut_point = display_title[:62].rfind(" ")
        if cut_point == -1: cut_point = 60
        line1 = display_title[:cut_point]
        line2 = display_title[cut_point:].strip()
        if len(line2) > 65: line2 = line2[:62] + "..."
        draw.text((55, 145), line1, fill=(255, 255, 255), font=font_title)
        draw.text((55, 200), line2, fill=(255, 255, 255), font=font_title)
        org_y = 265
    else:
        draw.text((55, 155), display_title, fill=(255, 255, 255), font=font_title)
        org_y = 225

    # 4. Department / Organization
    disp_org = org if len(org) <= 75 else org[:72] + "..."
    draw.text((55, org_y), f"🏛️ विभाग: {disp_org}", fill=(203, 213, 225), font=font_org)

    # 5. Information Hub (3 High-Impact Floating Cards)
    card_w = 345
    card_h = 150
    start_y = 330
    
    cards = [
        {"label": "TOTAL VACANCY (कुल पद)", "value": vac[:22], "color": (255, 255, 255), "x": 55},
        {"label": "QUALIFICATION (योग्यता)", "value": qual[:25], "color": (255, 255, 255), "x": 425},
        {"label": "LAST DATE (अंतिम तिथि)", "value": last_date[:22], "color": accent_color, "x": 795}
    ]

    for c in cards:
        cx = c["x"]
        # Card Background
        draw.rounded_rectangle([cx, start_y, cx + card_w, start_y + card_h], radius=16, fill=(15, 23, 42), outline=(51, 65, 85), width=2)
        # Card Header
        draw.text((cx + 25, start_y + 25), c["label"], fill=(148, 163, 184), font=font_card_label)
        # Card Value
        draw.text((cx + 25, start_y + 70), c["value"], fill=c["color"], font=font_card_value)

    # 6. Footer Call-to-Action Bar
    draw.rounded_rectangle([45, height - 60, width - 45, height - 15], radius=12, fill=(15, 23, 42, 220))
    draw.text((65, height - 48), "🌐 pradeepsarkarinews.in", fill=(255, 255, 255), font=font_footer)
    draw.text((450, height - 48), "📢 Telegram: @padeepsarkarinews", fill=(148, 163, 184), font=font_footer)
    draw.text((width - 390, height - 48), "💬 घर बैठे फॉर्म भरवाएं (WhatsApp)", fill=accent_color, font=font_footer)

    img.save(output_path, "PNG", quality=95)
    return output_path

if __name__ == "__main__":
    p = generate_job_banner({
        'id': 'test-rrc-banner',
        'title': 'Railway RRC Northern Railway Trade Apprentice Recruitment 2026',
        'organization': 'Railway Recruitment Cell, Northern Railway (RRC NR)',
        'totalVacancy': '4,651 Posts',
        'qualification': '10th + ITI Pass',
        'lastDate': '11 Dec 2026',
        'category': 'latest-jobs'
    })
    print(f"Generated test banner at: {p}")
