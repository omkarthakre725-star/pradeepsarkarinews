/**
 * Pradeep Sarkari News - Automated Live Vacancies & Dates Updater
 * Runs automatically via GitHub Actions every 6 hours (or manually via `node scripts/update-live-jobs.js`).
 * Zero external dependencies — uses built-in Node.js fetch & fs.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const LIVE_JSON_PATH = path.join(ROOT_DIR, 'live_updates.json');
const ANDROID_LIVE_JSON_PATH = path.join(ROOT_DIR, 'android-app', 'app', 'src', 'main', 'assets', 'www', 'live_updates.json');

const RSS_FEEDS = [
  'https://news.google.com/rss/search?q=sarkari+naukri+OR+govt+jobs+recruitment+notification+when:3d&hl=en-IN&gl=IN&ceid=IN:en',
  'https://news.google.com/rss/search?q=%E0%A4%B8%E0%A4%B0%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%80+%E0%A4%A8%E0%A5%8C%E0%A4%95%E0%A4%B0%E0%A5%80+%E0%A4%AD%E0%A4%B0%E0%A5%8D%E0%A4%A4%E0%A5%80+%E0%A4%B0%E0%A4%BF%E0%A4%9C%E0%A4%B2%E0%A5%8D%E0%A4%9F+when:3d&hl=hi&gl=IN&ceid=IN:hi',
  'https://news.google.com/rss/search?q=admit+card+release+OR+sarkari+result+declared+india+when:2d&hl=en-IN&gl=IN&ceid=IN:en',
  'https://news.google.com/rss/search?q=SSC+OR+RRB+OR+IBPS+OR+UPSC+OR+BSF+recruitment+answer+key+when:3d&hl=en-IN&gl=IN&ceid=IN:en'
];

function decodeXmlEntities(str) {
  return (str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseRssItems(xml) {
  const items = [];
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  for (const block of itemMatches.slice(0, 12)) {
    const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
    const pubDateMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
    const descMatch = block.match(/<description>([\s\S]*?)<\/description>/);
    const rawTitle = decodeXmlEntities(titleMatch ? titleMatch[1] : '');
    const cleanTitle = rawTitle.replace(/\s*-\s*[^-]+$/, '').trim();
    if (cleanTitle.length > 12) {
      items.push({
        title: cleanTitle,
        pubDate: pubDateMatch ? pubDateMatch[1].trim() : new Date().toUTCString(),
        description: decodeXmlEntities(descMatch ? descMatch[1] : '')
      });
    }
  }
  return items;
}

function categorizeItem(title) {
  const t = title.toLowerCase();
  if (t.includes('result') || t.includes('रिजल्ट') || t.includes('merit list') || t.includes('cutoff') || t.includes('cut off') || t.includes('score card')) return 'results';
  if (t.includes('admit card') || t.includes('एडमिट कार्ड') || t.includes('hall ticket') || t.includes('city intimation') || t.includes('call letter')) return 'admit-card';
  if (t.includes('answer key') || t.includes('उत्तर कुंजी') || t.includes('response sheet')) return 'answer-key';
  if (t.includes('syllabus') || t.includes('पाठ्यक्रम') || t.includes('exam pattern')) return 'syllabus';
  if (t.includes('scholarship') || t.includes('छात्रवृत्ति')) return 'scholarship';
  if (t.includes('iti') || t.includes('ncvt') || t.includes('scvt') || t.includes('apprentice')) return 'iti';
  if (t.includes('admission') || t.includes('प्रवेश') || t.includes('neet') || t.includes('cuet')) return 'admission';
  return 'latest-jobs';
}

function extractOfficialDetails(title) {
  const t = title.toLowerCase();
  if (t.includes('upsssc')) return { org: 'Uttar Pradesh Subordinate Services (UPSSSC)', url: 'https://upsssc.gov.in' };
  if (t.includes('bssc')) return { org: 'Bihar Staff Selection Commission (BSSC)', url: 'https://bssc.bihar.gov.in' };
  if (t.includes('bpsc')) return { org: 'Bihar Public Service Commission (BPSC)', url: 'https://bpsc.bihar.gov.in' };
  if (t.includes('mp police') || t.includes('mpesb') || t.includes('vyapam')) return { org: 'MP Employees Selection Board (MP ESB)', url: 'https://esb.mp.gov.in' };
  if (t.includes('railway') || t.includes('rrb') || t.includes('rrc')) return { org: 'Railway Recruitment Board (RRB)', url: 'https://www.rrbapply.gov.in' };
  if (t.includes('ssc') || t.includes('staff selection')) return { org: 'Staff Selection Commission (SSC)', url: 'https://ssc.gov.in' };
  if (t.includes('upsc') || t.includes('nda') || t.includes('cds')) return { org: 'Union Public Service Commission (UPSC)', url: 'https://upsc.gov.in' };
  if (t.includes('bsf')) return { org: 'Border Security Force (BSF)', url: 'https://rectt.bsf.gov.in' };
  if (t.includes('cisf')) return { org: 'Central Industrial Security Force (CISF)', url: 'https://cisfrectt.cisf.gov.in' };
  if (t.includes('crpf')) return { org: 'Central Reserve Police Force (CRPF)', url: 'https://rect.crpf.gov.in' };
  if (t.includes('sbi')) return { org: 'State Bank of India (SBI)', url: 'https://sbi.co.in/careers' };
  if (t.includes('ibps')) return { org: 'Institute of Banking Personnel Selection (IBPS)', url: 'https://www.ibps.in' };
  if (t.includes('ncvt') || t.includes('iti')) return { org: 'Directorate General of Training (NCVT MIS)', url: 'https://www.ncvtmis.gov.in' };
  if (t.includes('police')) return { org: 'State Police Recruitment Board', url: 'https://uppbpb.gov.in' };
  if (t.includes('cbse') || t.includes('ctet')) return { org: 'Central Board of Secondary Education (CBSE)', url: 'https://ctet.nic.in' };
  return { org: 'Government Recruitment Board', url: 'https://india.gov.in' };
}

function extractVerifiedLastDate(text) {
  if (!text) return null;
  const monthMap = {
    jan: 0, january: 0, feb: 1, february: 1, mar: 2, march: 2,
    apr: 3, april: 3, may: 4, jun: 5, june: 5, jul: 6, july: 6,
    aug: 7, august: 7, sep: 8, sept: 8, september: 8,
    oct: 9, october: 9, nov: 10, november: 10, dec: 11, december: 11
  };
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const candidates = [];

  const reDate = /\b([0-2]?[1-9]|[123]0|31)\s*(?:st|nd|rd|th)?\s+(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)(?:\s*,?\s*(20\d{2}))?\b/gi;
  let m;
  while ((m = reDate.exec(text)) !== null) {
    const mon = monthMap[m[2].toLowerCase()];
    if (mon === undefined) continue;
    const day = parseInt(m[1], 10);
    const yr = m[3] ? parseInt(m[3], 10) : ((today.getMonth() >= 9 && mon <= 2) ? today.getFullYear() + 1 : today.getFullYear());
    const d = new Date(yr, mon, day);
    if (!isNaN(d.getTime()) && d.getTime() >= today.getTime()) {
      candidates.push(d);
    }
  }
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.getTime() - a.getTime());
  return candidates[0].toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function isDateExpired(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return false;
  const lower = dateStr.toLowerCase();
  if (lower.includes('अधिसूचना') || lower.includes('check') || lower.includes('soon')) return false;
  const parsed = Date.parse(dateStr.replace(/\(.*?\)/g, '').trim());
  if (!isNaN(parsed)) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return parsed < today.getTime();
  }
  return false;
}

async function run() {
  let existing = [];
  if (fs.existsSync(LIVE_JSON_PATH)) {
    try {
      existing = JSON.parse(fs.readFileSync(LIVE_JSON_PATH, 'utf8'));
    } catch (e) {
      existing = [];
    }
  }

  const fetchedItems = [];
  for (const feedUrl of RSS_FEEDS) {
    try {
      const res = await fetch(feedUrl, {
        headers: { 'User-Agent': 'PradeepSarkariNews-AutoUpdater/1.0' }
      });
      if (res.ok) {
        const xml = await res.text();
        const parsed = parseRssItems(xml);
        for (const item of parsed) {
          const cat = categorizeItem(item.title);
          const { org, url } = extractOfficialDetails(item.title);
          const slug = item.title.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 28);
          const formattedDate = new Date(item.pubDate).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
          });
          const verifiedLastDate = extractVerifiedLastDate(`${item.title} ${item.description || ''}`);
          const lowerFull = `${item.title} ${item.description || ''}`.toLowerCase();
          const hasClosed = ['closed', 'ended', 'expired', 'admit card', 'result', 'city intimation'].some(k => lowerFull.includes(k));
          const isOpen = (cat === 'latest-jobs' || cat === 'admission' || cat === 'scholarship') && !!verifiedLastDate && !hasClosed;
          fetchedItems.push({
            id: `psn-${slug || Date.now()}`,
            title: item.title,
            shortTitle: item.title.length > 55 ? item.title.substring(0, 52) + '...' : item.title,
            category: cat,
            organization: org,
            postDate: formattedDate,
            lastDate: verifiedLastDate || 'अधिसूचना देखें (Check Notice)',
            isOpen: isOpen,
            totalVacancy: 'Check Official Notification',
            badge: '⚡ JUST IN / अभी-अभी जारी',
            badgeType: 'hot',
            qualification: '10th / 12th / Graduate (Refer to official notice)',
            ageLimit: 'As per official notification',
            applyLink: url,
            officialWebsite: url,
            isOfficialVerified: true,
            isJustIn: true,
            discoveredAt: new Date().toISOString(),
            description: `${item.title} — ${org} की आधिकारिक सूचना, पात्रता व आवेदन लिंक।`,
            links: [
              { title: `आधिकारिक पोर्टल (${org})`, url: url, type: 'primary' },
              { title: 'National Portal of India', url: 'https://india.gov.in', type: 'outline' }
            ]
          });
        }
      }
    } catch (err) {
      console.warn('Feed fetch warning:', feedUrl, err.message);
    }
  }

  // Merge: newest fetched first, then existing, deduplicated by normalized title
  const map = new Map();
  const normKey = (it) => (it.title || it.id || '').toLowerCase().replace(/[^a-z0-9\u0900-\u097F]/g, '').slice(0, 45);

  for (const item of fetchedItems) {
    const k = normKey(item);
    if (k && !map.has(k)) map.set(k, item);
  }
  for (const item of existing) {
    const k = normKey(item);
    if (k && !map.has(k)) {
      map.set(k, {
        ...item,
        isOpen: isDateExpired(item.lastDate) ? false : item.isOpen
      });
    }
  }

  const finalList = Array.from(map.values()).slice(0, 80);
  fs.writeFileSync(LIVE_JSON_PATH, JSON.stringify(finalList, null, 2), 'utf8');
  if (fs.existsSync(path.dirname(ANDROID_LIVE_JSON_PATH))) {
    fs.writeFileSync(ANDROID_LIVE_JSON_PATH, JSON.stringify(finalList, null, 2), 'utf8');
  }

  console.log(`✅ Updated live_updates.json: ${finalList.length} total items (${fetchedItems.length} fetched from RSS).`);
}

run();
