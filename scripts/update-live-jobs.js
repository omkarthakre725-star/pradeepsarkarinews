/**
 * Pradeep Sarkari News - Automated Live Vacancies & Dates Updater
 * Runs automatically via GitHub Actions every 6 hours (or manually via `node scripts/update-live-jobs.js`).
 * Zero external dependencies — uses built-in Node.js fetch & fs.
 */

const fs = require('fs');
const path = require('path');

if (!process.argv.includes('--manual-allow')) {
  console.log('Auto-update disabled for AdSense compliance. Pass --manual-allow only for intentional manual runs.');
  process.exit(0);
}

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

function getTodayIST() {
  const now = new Date();
  const istMs = now.getTime() + (5.5 * 60 * 60 * 1000);
  const ist = new Date(istMs);
  return new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()));
}

function isJunkOrSpeculative(title) {
  const t = (title || '').toLowerCase();
  const junkPatterns = [
    'aaj ki sarkari naukri', 'कहीं आपसे छूट', 'सरकारी नौकरी की', 'देरी क्यों',
    'कब आएगा', 'कब होगा जारी', 'आज जारी हो सकता है', 'हो सकता है', 'आ सकता है',
    'परीक्षा रद्द', 'रिजल्ट रद्द', 'हाईकोर्ट', 'सुनहरा मौका', 'कैलेंडर', 'calendar',
    'expected soon', 'may be released', 'likely today', 'rumour', 'rumor', 'fake', 'cancelled', 'postponed',
    'top 5 ', 'top 10 ', 'sarkari naukri update:', 'live updates:', 'check expected',
    'expected cutoff', 'expected cut off', 'kitne number', 'कितने नंबर', 'kya sach', 'answer key soon', 'result soon'
  ];
  if (junkPatterns.some(p => t.includes(p))) return true;
  // Reject outdated year items (2023/2024/2025) unless it's a current 2026 cycle
  if (/\b(2023|2024|2025)\b/.test(t) && !t.includes('2026') && !t.includes('2027')) return true;
  return false;
}

function isConfirmedRelease(title, cat) {
  if (cat !== 'admit-card' && cat !== 'results' && cat !== 'answer-key') return true;
  const t = (title || '').toLowerCase();
  const confirmKeywords = [
    'out', 'released', 'declared', 'issued', 'available', 'download', 'link active',
    'schedule', 'exam date', 'city slip', 'city intimation', 'merit list', 'scorecard', 'score card',
    'जारी', 'घोषित', 'डाउनलोड', 'लिंक', 'तिथि', 'शेड्यूल', 'आंसर की', 'रिस्पॉन्स शीट'
  ];
  return confirmKeywords.some(k => t.includes(k));
}

function extractTotalVacancy(text) {
  if (!text) return 'Check Official Notification';
  const m = text.match(/\b(\d{1,3}(?:,\d{3})+|\d{2,6})\s*(?:\+?\s*)?(?:posts?|vacanc(?:y|ies)|seats?|पद|पदों)\b/i);
  if (m) {
    const rawNum = parseInt(m[1].replace(/,/g, ''), 10);
    if (rawNum > 0 && rawNum <= 500000) {
      return `${rawNum.toLocaleString('en-IN')} Posts`;
    }
  }
  return 'Check Official Notification';
}

function categorizeItem(title) {
  const t = title.toLowerCase();
  if (t.includes('result') || t.includes('रिजल्ट') || t.includes('merit list') || t.includes('cutoff') || t.includes('cut off') || t.includes('score card')) return 'results';
  if (t.includes('admit card') || t.includes('एडमिट कार्ड') || t.includes('hall ticket') || t.includes('city intimation') || t.includes('call letter') || t.includes('exam date') || t.includes('exam schedule') || t.includes('physical test date')) return 'admit-card';
  if (t.includes('answer key') || t.includes('उत्तर कुंजी') || t.includes('response sheet')) return 'answer-key';
  if (t.includes('syllabus') || t.includes('पाठ्यक्रम') || t.includes('exam pattern')) return 'syllabus';
  if (t.includes('scholarship') || t.includes('छात्रवृत्ति')) return 'scholarship';
  if (t.includes('ncvt') || t.includes('scvt') || t.includes('iti admission') || t.includes('iti result')) return 'iti';
  if (t.includes('admission') || t.includes('प्रवेश') || t.includes('neet') || t.includes('cuet')) return 'admission';
  return 'latest-jobs';
}

function extractOfficialDetails(title) {
  const t = title.toLowerCase();
  if (t.includes('upsssc')) return { org: 'Uttar Pradesh Subordinate Services (UPSSSC)', url: 'https://upsssc.gov.in' };
  if (t.includes('uppsc')) return { org: 'Uttar Pradesh Public Service Commission (UPPSC)', url: 'https://uppsc.up.nic.in' };
  if (t.includes('bssc')) return { org: 'Bihar Staff Selection Commission (BSSC)', url: 'https://bssc.bihar.gov.in' };
  if (t.includes('bpsc')) return { org: 'Bihar Public Service Commission (BPSC)', url: 'https://bpsc.bihar.gov.in' };
  if (t.includes('rpsc')) return { org: 'Rajasthan Public Service Commission (RPSC)', url: 'https://rpsc.rajasthan.gov.in' };
  if (t.includes('rssb') || t.includes('rsmssb')) return { org: 'Rajasthan Staff Selection Board (RSSB)', url: 'https://rssb.rajasthan.gov.in' };
  if (t.includes('uksssc')) return { org: 'Uttarakhand Subordinate Service Selection Commission (UKSSSC)', url: 'https://sssc.uk.gov.in' };
  if (t.includes('jkssb')) return { org: 'Jammu & Kashmir Services Selection Board (JKSSB)', url: 'https://jkssb.nic.in' };
  if (t.includes('hssc')) return { org: 'Haryana Staff Selection Commission (HSSC)', url: 'https://hssc.gov.in' };
  if (t.includes('mp police') || t.includes('mpesb') || t.includes('vyapam')) return { org: 'MP Employees Selection Board (MP ESB)', url: 'https://esb.mp.gov.in' };
  if (t.includes('railway') || t.includes('rrb') || t.includes('rrc')) return { org: 'Railway Recruitment Board (RRB)', url: 'https://www.rrbapply.gov.in' };
  if (t.includes('ssc') || t.includes('staff selection')) return { org: 'Staff Selection Commission (SSC)', url: 'https://ssc.gov.in' };
  if (t.includes('upsc') || t.includes('nda') || t.includes('cds')) return { org: 'Union Public Service Commission (UPSC)', url: 'https://upsc.gov.in' };
  if (t.includes('bsf')) return { org: 'Border Security Force (BSF)', url: 'https://rectt.bsf.gov.in' };
  if (t.includes('cisf')) return { org: 'Central Industrial Security Force (CISF)', url: 'https://cisfrectt.cisf.gov.in' };
  if (t.includes('crpf')) return { org: 'Central Reserve Police Force (CRPF)', url: 'https://rect.crpf.gov.in' };
  if (t.includes('afcat') || t.includes('air force') || t.includes('iaf')) return { org: 'Indian Air Force (IAF)', url: 'https://afcat.cdac.in' };
  if (t.includes('indian navy') || t.includes('agniveer navy')) return { org: 'Indian Navy', url: 'https://www.joinindiannavy.gov.in' };
  if (t.includes('indian army') || t.includes('agniveer army')) return { org: 'Indian Army', url: 'https://joinindianarmy.nic.in' };
  if (t.includes('drdo')) return { org: 'Defence Research & Development Organisation (DRDO)', url: 'https://www.drdo.gov.in' };
  if (t.includes('isro')) return { org: 'Indian Space Research Organisation (ISRO)', url: 'https://www.isro.gov.in/Careers.html' };
  if (t.includes('iocl')) return { org: 'Indian Oil Corporation Limited (IOCL)', url: 'https://iocl.com' };
  if (t.includes('ongc')) return { org: 'Oil and Natural Gas Corporation (ONGC)', url: 'https://ongcindia.com' };
  if (t.includes('rbi')) return { org: 'Reserve Bank of India (RBI)', url: 'https://opportunities.rbi.org.in' };
  if (t.includes('sbi')) return { org: 'State Bank of India (SBI)', url: 'https://sbi.co.in/careers' };
  if (t.includes('ibps')) return { org: 'Institute of Banking Personnel Selection (IBPS)', url: 'https://www.ibps.in' };
  if (t.includes('aiims')) return { org: 'All India Institute of Medical Sciences (AIIMS)', url: 'https://www.aiimsexams.ac.in' };
  if (t.includes('ugc net') || t.includes('nta') || t.includes('cuet') || t.includes('neet')) return { org: 'National Testing Agency (NTA)', url: 'https://www.nta.ac.in' };
  if (t.includes('ncvt') || t.includes('iti')) return { org: 'Directorate General of Training (NCVT MIS)', url: 'https://www.ncvtmis.gov.in' };
  if (t.includes('police')) return { org: 'State Police Recruitment Board', url: 'https://uppbpb.gov.in' };
  if (t.includes('cbse') || t.includes('ctet')) return { org: 'Central Board of Secondary Education (CBSE)', url: 'https://ctet.nic.in' };
  if (t.includes('bseb') || t.includes('bihar board')) return { org: 'Bihar School Examination Board (BSEB)', url: 'https://biharboardonline.bihar.gov.in' };
  if (t.includes('hppsc')) return { org: 'Himachal Pradesh PSC (HPPSC)', url: 'https://hppsc.hp.gov.in' };
  if (t.includes('kpsc')) return { org: 'Karnataka PSC (KPSC)', url: 'https://kpsc.kar.nic.in' };
  if (t.includes('kea ')) return { org: 'Karnataka Examinations Authority (KEA)', url: 'https://cetonline.karnataka.gov.in/kea' };
  if (t.includes('uco bank')) return { org: 'UCO Bank Official Careers', url: 'https://www.ucobank.com' };
  if (t.includes('uiic')) return { org: 'United India Insurance Company (UIIC)', url: 'https://uiic.co.in/careers' };
  if (t.includes('rvunl')) return { org: 'Rajasthan Rajya Vidyut Utpadan Nigam (RVUNL)', url: 'https://energy.rajasthan.gov.in/rvunl' };
  if (t.includes('iim cat')) return { org: 'IIM CAT Official Portal', url: 'https://iimcat.ac.in' };
  if (t.includes('aibe') || t.includes('एआईबीई')) return { org: 'Bar Council of India (AIBE)', url: 'https://www.allindiabarexamination.com' };
  return { org: 'Government Recruitment Board', url: 'https://india.gov.in' };
}

function parseDeadlineDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null;
  let cleaned = dateStr
    .replace(/\(.*?\)/g, ' ')
    .replace(/\b(last\s*date|apply|starts|till|upto|up\s*to|extended|deadline)\b[:\-]*/gi, ' ')
    .trim();

  const hiMonths = {
    'जनवरी': 'Jan', 'फरवरी': 'Feb', 'मार्च': 'Mar', 'अप्रैल': 'Apr',
    'मई': 'May', 'जून': 'Jun', 'जुलाई': 'Jul', 'अगस्त': 'Aug',
    'सितंबर': 'Sep', 'सितम्बर': 'Sep', 'अक्टूबर': 'Oct', 'नवंबर': 'Nov',
    'नवम्बर': 'Nov', 'दिसंबर': 'Dec', 'दिसम्बर': 'Dec'
  };
  Object.keys(hiMonths).forEach(hi => {
    cleaned = cleaned.replace(new RegExp(hi, 'g'), hiMonths[hi]);
  });

  const dmy = cleaned.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})\b/);
  if (dmy) {
    let yr = parseInt(dmy[3], 10);
    if (yr < 100) yr += 2000;
    const d = new Date(Date.UTC(yr, parseInt(dmy[2], 10) - 1, parseInt(dmy[1], 10)));
    return isNaN(d.getTime()) ? null : d;
  }

  const monthMap = {
    jan: 0, january: 0, feb: 1, february: 1, mar: 2, march: 2,
    apr: 3, april: 3, may: 4, jun: 5, june: 5, jul: 6, july: 6,
    aug: 7, august: 7, sep: 8, sept: 8, september: 8,
    oct: 9, october: 9, nov: 10, november: 10, dec: 11, december: 11
  };
  const today = getTodayIST();
  const matches = [...cleaned.matchAll(/\b(\d{1,2})\s*(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})(?:\s*,?\s*(20\d{2}))?\b/gi)];
  if (matches.length > 0) {
    const last = matches[matches.length - 1];
    const mon = monthMap[last[2].toLowerCase()];
    if (mon === undefined) return null;
    const day = parseInt(last[1], 10);
    const yr = last[3] ? parseInt(last[3], 10) : ((today.getUTCMonth() >= 9 && mon <= 2) ? today.getUTCFullYear() + 1 : today.getUTCFullYear());
    const d = new Date(Date.UTC(yr, mon, day));
    return isNaN(d.getTime()) ? null : d;
  }
  return null;
}

// Only extract a lastDate when it appears in an explicit application-deadline phrase (never exam dates!)
function extractVerifiedLastDate(text) {
  if (!text) return null;
  const deadlineRegex = /(?:last\s*date(?:\s*to\s*apply)?|apply\s*(?:online\s*)?(?:till|by|before|upto|up\s*to)|closing\s*date|deadline|extended\s*(?:to|till)|अंतिम\s*(?:तिथि|तारीख))[\s:–-]*([0-3]?\d\s*(?:st|nd|rd|th)?\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?|जनवरी|फरवरी|मार्च|अप्रैल|मई|जून|जुलाई|अगस्त|सितंबर|सितम्बर|अक्टूबर|नवंबर|नवम्बर|दिसंबर)(?:\s*,?\s*20\d{2})?|[0-3]?\d[\/\-][01]?\d[\/\-]20\d{2})/gi;
  const today = getTodayIST();
  const candidates = [];
  let m;
  while ((m = deadlineRegex.exec(text)) !== null) {
    const d = parseDeadlineDate(m[1]);
    if (d && d.getTime() >= today.getTime()) {
      candidates.push(d);
    }
  }
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => a.getTime() - b.getTime());
  return candidates[0].toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

function isDateExpired(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return false;
  const lower = dateStr.toLowerCase();
  if (lower.includes('अधिसूचना') || lower.includes('check') || lower.includes('soon')) return false;
  const d = parseDeadlineDate(dateStr);
  if (!d) return false;
  return d.getTime() < getTodayIST().getTime();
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
          if (isJunkOrSpeculative(item.title)) continue;
          const cat = categorizeItem(item.title);
          if (!isConfirmedRelease(item.title, cat)) continue;
          const { org, url } = extractOfficialDetails(item.title);
          if (org === 'Government Recruitment Board') continue; // Strict: ignore unrecognized/generic blog items
          const slug = item.title.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 28);
          const formattedDate = new Date(item.pubDate).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
          });
          const verifiedLastDate = extractVerifiedLastDate(`${item.title} ${item.description || ''}`);
          const lowerFull = `${item.title} ${item.description || ''}`.toLowerCase();
          const hasClosed = ['closed', 'ended', 'expired', 'admit card', 'result', 'city intimation'].some(k => lowerFull.includes(k));
          // STRICT RULE: Never add a latest-job/admission/scholarship without a verified future deadline date
          if ((cat === 'latest-jobs' || cat === 'admission' || cat === 'scholarship') && (!verifiedLastDate || hasClosed)) {
            continue;
          }
          const totalVacancy = extractTotalVacancy(`${item.title} ${item.description || ''}`);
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
            totalVacancy: totalVacancy,
            badge: '⚡ JUST IN / अभी-अभी जारी',
            badgeType: 'hot',
            qualification: '10th / 12th / Graduate (Refer to official notice)',
            ageLimit: 'As per official notification',
            applyLink: url,
            officialWebsite: url,
            isOfficialVerified: true,
            isJustIn: true,
            discoveredAt: new Date().toISOString(),
            description: `${item.title} — ${org} द्वारा जारी आधिकारिक अपडेट (${formattedDate})। कुल पद/विवरण: ${totalVacancy}, अंतिम/निर्धारित तिथि: ${verifiedLastDate || 'आधिकारिक पोर्टल देखें'}। पात्र अभ्यर्थी नीचे दिए गए डायरेक्ट लिंक से आधिकारिक अधिसूचना, पात्रता, चयन प्रक्रिया और आवेदन/डाउनलोड चरण देख सकते हैं।`,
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

  // Merge: curated/newest fetched first, then existing, deduplicated by normalized topic key
  const map = new Map();
  const normKey = (it) => {
    const raw = (it.title || it.id || '').toLowerCase()
      .replace(/\b(2025|2026|2027|out|today|released|declared|issued|check|download|pdf|link|active|notice|notification|apply|online|offline|recruitment|bharti|exam|date|schedule|answer|key|admit|card|result|merit|list|response|sheet|know|how|to|raise|objection|direct|here|for|at|in|on|the|and|with|from|vacancies|posts)\b/g, ' ')
      .replace(/[^a-z0-9\u0900-\u097F]/g, ' ')
      .replace(/\s+/g, '')
      .slice(0, 32);
    return `${it.category || 'all'}:${raw}`;
  };

  for (const item of fetchedItems) {
    const k = normKey(item);
    if (k && !map.has(k)) map.set(k, item);
  }
  for (const item of existing) {
    if (isJunkOrSpeculative(item.title)) continue;
    if ((item.title || '').toLowerCase().includes('government jobs for women')) continue;
    const k = normKey(item);
    if (k && !map.has(k)) {
      const expired = isDateExpired(item.lastDate);
      const cat = (item.category || '').toLowerCase();
      const hasValidDeadline = !!parseDeadlineDate(item.lastDate);
      const safeIsOpen = (cat === 'latest-jobs' || cat === 'admission' || cat === 'scholarship')
        ? (!expired && hasValidDeadline && Boolean(item.isOpen))
        : (!expired && Boolean(item.isOpen));
      map.set(k, {
        ...item,
        isOpen: safeIsOpen,
        isExpired: expired ? true : item.isExpired,
        isJustIn: expired ? false : item.isJustIn,
        badge: expired ? 'Closed / समाप्त' : item.badge
      });
    }
  }

  const finalList = Array.from(map.values()).slice(0, 80);
  fs.writeFileSync(LIVE_JSON_PATH, JSON.stringify(finalList, null, 2), 'utf8');
  if (fs.existsSync(path.dirname(ANDROID_LIVE_JSON_PATH))) {
    fs.writeFileSync(ANDROID_LIVE_JSON_PATH, JSON.stringify(finalList, null, 2), 'utf8');
  }

  // Auto-mark expired jobs in js/data-latest-jobs.js as isOpen: false
  const jobsJsPath = path.join(ROOT_DIR, 'js', 'data-latest-jobs.js');
  if (fs.existsSync(jobsJsPath)) {
    let jobsTxt = fs.readFileSync(jobsJsPath, 'utf8');
    let jobsChanged = 0;
    jobsTxt = jobsTxt.replace(/(lastDate:\s*["']([^"']+)["']\s*,\s*\r?\n\s*isOpen:\s*)true/g, (full, prefix, ldVal) => {
      if (isDateExpired(ldVal)) {
        jobsChanged++;
        return `${prefix}false`;
      }
      return full;
    });
    if (jobsChanged > 0) {
      fs.writeFileSync(jobsJsPath, jobsTxt, 'utf8');
      console.log(`🔒 Auto-closed ${jobsChanged} expired job(s) in js/data-latest-jobs.js.`);
    }
  }

  // Auto-update sitemap.xml <lastmod> to today's IST date and add any new live_updates URLs
  const sitemapPath = path.join(ROOT_DIR, 'sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    const todayIso = getTodayIST().toISOString().slice(0, 10);
    const smOrig = fs.readFileSync(sitemapPath, 'utf8');
    let smNew = smOrig.replace(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g, `<lastmod>${todayIso}</lastmod>`);
    const existingSmIds = new Set([...smNew.matchAll(/\?id=([^<]+)/g)].map(m => m[1]));
    const newEntries = [];
    for (const item of finalList) {
      if (item.id && !existingSmIds.has(item.id)) {
        existingSmIds.add(item.id);
        newEntries.push(`  <url>\n    <loc>https://pradeepsarkarinews.com/job-details?id=${item.id}</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.8</priority>\n  </url>`);
      }
    }
    if (newEntries.length > 0) {
      smNew = smNew.replace('</urlset>', newEntries.join('\n') + '\n</urlset>');
    }
    if (smNew !== smOrig) {
      fs.writeFileSync(sitemapPath, smNew, 'utf8');
      console.log(`🗺️ Updated sitemap.xml (${newEntries.length} new URLs, lastmod ${todayIso}).`);
    }
  }

  console.log(`✅ Updated live_updates.json: ${finalList.length} total items (${fetchedItems.length} fetched from RSS).`);
}

run();
