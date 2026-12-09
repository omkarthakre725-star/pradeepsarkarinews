/**
 * Pradeep Sarkari News - Auto-Sync Engine
 * Automatically fetches latest government job notices, admit cards,
 * and results without manual intervention.
 */

const AUTO_SYNC_CONFIG = {
  // Free public RSS-to-JSON endpoints & news feeds for Sarkari updates
  feeds: [
    {
      name: "Google News Govt Jobs (English)",
      url: "https://news.google.com/rss/search?q=sarkari+result+OR+admit+card+OR+recruitment+when:3d&hl=en-IN&gl=IN&ceid=IN:en"
    },
    {
      name: "Google News Sarkari Bharti (Hindi)",
      url: "https://news.google.com/rss/search?q=%E0%A4%B8%E0%A4%B0%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%80+%E0%A4%A8%E0%A5%8C%E0%A4%95%E0%A4%B0%E0%A5%80+%E0%A4%AD%E0%A4%B0%E0%A5%8D%E0%A4%A4%E0%A5%80+%E0%A4%B0%E0%A4%BF%E0%A4%9C%E0%A4%B2%E0%A5%8D%E0%A4%9F+when:3d&hl=hi&gl=IN&ceid=IN:hi"
    },
    {
      name: "Sarkari Exam & Admit Card Alerts",
      url: "https://news.google.com/rss/search?q=admit+card+release+date+OR+exam+date+india+when:2d&hl=en-IN&gl=IN&ceid=IN:en"
    }
  ],
  corsProxy: "https://api.rss2json.com/v1/api.json?rss_url=",
  xmlFallbackProxy: "https://api.allorigins.win/raw?url=",
  syncIntervalMinutes: 5, // Check every 5 minutes
  rssIntervalMinutes: 15  // Refresh live RSS feeds every 15 minutes automatically
};

// Parse date string and check if vacancy last date has passed
function isDateExpired(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return false;
  const lower = dateStr.toLowerCase();
  if (lower.includes('अधिसूचना') || lower.includes('check') || lower.includes('soon') || lower.includes('declared')) {
    return false;
  }
  const cleaned = dateStr.replace(/\(.*?\)/g, '').trim();
  const parsed = Date.parse(cleaned);
  if (!isNaN(parsed)) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return parsed < today.getTime();
  }
  return false;
}

// Parse raw RSS XML string using browser DOMParser (fallback when rss2json is busy)
function parseRssXmlItems(xmlText) {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'text/xml');
    const nodes = Array.from(doc.querySelectorAll('item'));
    return nodes.slice(0, 8).map(node => ({
      title: node.querySelector('title')?.textContent || '',
      pubDate: node.querySelector('pubDate')?.textContent || '',
      description: node.querySelector('description')?.textContent || ''
    }));
  } catch (e) {
    return [];
  }
}

// Automatic Categorization based on title keywords
function categorizeItem(title) {
  const t = title.toLowerCase();

  if (t.includes('result') || t.includes('रिजल्ट') || t.includes('merit list') || t.includes('cut off') || t.includes('cutoff') || t.includes('score card')) {
    return 'results';
  }
  if (t.includes('admit card') || t.includes('एडमिट कार्ड') || t.includes('hall ticket') || t.includes('city intimation') || t.includes('exam date') || t.includes('call letter')) {
    return 'admit-card';
  }
  if (t.includes('answer key') || t.includes('उत्तर कुंजी') || t.includes('response sheet') || t.includes('objection')) {
    return 'answer-key';
  }
  if (t.includes('syllabus') || t.includes('पाठ्यक्रम') || t.includes('exam pattern')) {
    return 'syllabus';
  }
  if (t.includes('scholarship') || t.includes('छात्रवृत्ति') || t.includes('pankh') || t.includes('medhavi')) {
    return 'scholarship';
  }
  if (t.includes('iti') || t.includes('trade apprentice') || t.includes('ncvt') || t.includes('scvt')) {
    return 'iti';
  }
  if (t.includes('admission') || t.includes('प्रवेश') || t.includes('counselling') || t.includes('allotment') || t.includes('neet') || t.includes('cuet')) {
    return 'admission';
  }
  return 'latest-jobs';
}

// Clean and extract official organization name and direct URL from title
function extractOfficialDetails(title) {
  const t = title.toLowerCase();
  if (t.includes('upsssc')) return { org: 'Uttar Pradesh Subordinate Services (UPSSSC)', url: 'https://upsssc.gov.in' };
  if (t.includes('bssc')) return { org: 'Bihar Staff Selection Commission (BSSC)', url: 'https://bssc.bihar.gov.in' };
  if (t.includes('bpsc')) return { org: 'Bihar Public Service Commission (BPSC)', url: 'https://bpsc.bihar.gov.in' };
  if (t.includes('csbc') || t.includes('bihar police')) return { org: 'Central Selection Board of Constable (CSBC)', url: 'https://csbc.bih.nic.in' };
  if (t.includes('mp police') || t.includes('mpesb') || t.includes('vyapam')) return { org: 'MP Employees Selection Board (MP ESB)', url: 'https://esb.mp.gov.in' };
  if (t.includes('cg vyapam') || t.includes('cg lecturer')) return { org: 'Chhattisgarh Professional Examination Board', url: 'https://vyapam.cgstate.gov.in' };
  if (t.includes('super tet') || t.includes('upessc')) return { org: 'UP Education Services Selection Commission', url: 'https://apply.upessc.org' };
  if (t.includes('osssc')) return { org: 'Odisha Subordinate Staff Selection Commission', url: 'https://osssc.gov.in' };
  if (t.includes('rrc nr') || t.includes('northern railway')) return { org: 'Railway Recruitment Cell, Northern Railway', url: 'https://www.rrcnr.org' };
  if (t.includes('rrc cr') || t.includes('central railway')) return { org: 'Railway Recruitment Cell, Central Railway', url: 'https://www.rrccr.com' };
  if (t.includes('rrc nwr')) return { org: 'Railway Recruitment Cell, North Western Railway', url: 'https://www.rrcjaipur.in' };
  if (t.includes('railway') || t.includes('rrb') || t.includes('rrc')) return { org: 'Railway Recruitment Board (RRB)', url: 'https://www.rrbapply.gov.in' };
  if (t.includes('ssc') || t.includes('staff selection')) return { org: 'Staff Selection Commission (SSC)', url: 'https://ssc.gov.in' };
  if (t.includes('upsc') || t.includes('nda') || t.includes('cds')) return { org: 'Union Public Service Commission (UPSC)', url: 'https://upsc.gov.in' };
  if (t.includes('bsf')) return { org: 'Border Security Force (BSF)', url: 'https://rectt.bsf.gov.in' };
  if (t.includes('cisf')) return { org: 'Central Industrial Security Force (CISF)', url: 'https://cisfrectt.cisf.gov.in' };
  if (t.includes('crpf')) return { org: 'Central Reserve Police Force (CRPF)', url: 'https://rect.crpf.gov.in' };
  if (t.includes('itbp')) return { org: 'Indo-Tibetan Border Police (ITBP)', url: 'https://recruitment.itbpolice.nic.in' };
  if (t.includes('air force') || t.includes('iaf')) return { org: 'Indian Air Force', url: 'https://agnipathvayu.cdac.in' };
  if (t.includes('navy')) return { org: 'Indian Navy', url: 'https://www.joinindiannavy.gov.in' };
  if (t.includes('army')) return { org: 'Indian Army', url: 'https://joinindianarmy.nic.in' };
  if (t.includes('drdo')) return { org: 'Defence Research & Development Organisation (DRDO)', url: 'https://drdo.gov.in' };
  if (t.includes('iocl')) return { org: 'Indian Oil Corporation Limited (IOCL)', url: 'https://iocl.com' };
  if (t.includes('bhel')) return { org: 'Bharat Heavy Electricals Limited (BHEL)', url: 'https://careers.bhel.in' };
  if (t.includes('ncvt') || t.includes('iti')) return { org: 'Directorate General of Training (NCVT MIS)', url: 'https://www.ncvtmis.gov.in' };
  if (t.includes('sbi')) return { org: 'State Bank of India (SBI)', url: 'https://sbi.co.in/careers' };
  if (t.includes('ibps')) return { org: 'Institute of Banking Personnel Selection (IBPS)', url: 'https://www.ibps.in' };
  if (t.includes('police')) return { org: 'State Police Recruitment Board', url: 'https://uppbpb.gov.in' };
  if (t.includes('cbse') || t.includes('ctet')) return { org: 'Central Board of Secondary Education (CBSE)', url: 'https://ctet.nic.in' };
  return { org: 'Government Recruitment Board', url: 'https://india.gov.in' };
}

// Automatically detect qualification from title and description
function detectQualification(title, description = '') {
  const text = (title + ' ' + description).toLowerCase();

  if (text.includes('10th') || text.includes('matric') || text.includes('high school') || text.includes('10वीं')) {
    if (text.includes('iti')) return '10th Pass (Matric) with ITI in Relevant Trade';
    return '10th Class Pass (High School) from Recognized Board';
  }
  if (text.includes('12th') || text.includes('10+2') || text.includes('intermediate') || text.includes('inter') || text.includes('12वीं')) {
    return '10+2 (Intermediate) in Relevant Stream (Science / Arts / Commerce)';
  }
  if (text.includes('iti') || text.includes('trade certificate')) {
    return 'ITI Certificate in Relevant Trade';
  }
  if (text.includes('diploma') || text.includes('polytechnic')) {
    return 'Diploma in Engineering / Relevant Discipline';
  }
  if (text.includes('graduate') || text.includes('degree') || text.includes('graduation') || text.includes('cgl') || text.includes('po') || text.includes('ias')) {
    return "Bachelor's Degree (Graduation) in Any Stream from Recognized University";
  }
  if (text.includes('b.ed') || text.includes('d.el.ed') || text.includes('tet') || text.includes('ctet') || text.includes('teacher')) {
    return 'Graduation + B.Ed / D.El.Ed & CTET / State TET Qualified';
  }
  if (text.includes('b.tech') || text.includes('b.e') || text.includes('engineering') || text.includes('gate')) {
    return 'B.E. / B.Tech Engineering Degree in Relevant Branch';
  }
  if (text.includes('mbbs') || text.includes('neet') || text.includes('medical') || text.includes('nursing')) {
    return 'MBBS / B.Sc Nursing / Medical Degree';
  }

  return '10th / 12th / Graduate (Refer to official notification PDF for post-wise details)';
}

// Fetch verified live updates from local live_updates.json
async function fetchLiveSarkariUpdates(force = false) {
  const syncStatusElem = document.getElementById('syncStatusIndicator');
  const syncBtn = document.getElementById('manualSyncBtn');
  
  if (syncBtn) {
    syncBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
    syncBtn.disabled = true;
  }
  if (syncStatusElem) {
    syncStatusElem.innerHTML = '<span class="pulse-dot" style="background:#3b82f6;"></span> Checking Latest Updates...';
  }

  // Check last sync time (1 minute cycle)
  const lastSync = localStorage.getItem('psn_last_sync_time');
  const now = Date.now();
  if (!force && lastSync && (now - parseInt(lastSync)) < 1000 * 60) {
    finishSyncUI();
    return;
  }

  let totalNew = 0;
  const autoItems = [];

  // 1. Ultra-fast check against verified live_updates.json endpoints (Local + Cloud)
  const candidateEndpoints = [
    `live_updates.json?_t=${Date.now()}`
  ];

  // If in Mobile App (file://) or PC Software / Localhost, also check the live cloud server
  if (window.location.protocol.startsWith('file:') || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    candidateEndpoints.push(`https://pradeepsarkarinews.com/live_updates.json?_t=${Date.now()}`);
  }

  let loadedFromEndpoint = false;
  for (const ep of candidateEndpoints) {
    try {
      const res = await fetch(ep, { cache: 'no-cache' });
      if (res.ok) {
        const items = await res.json();
        if (Array.isArray(items) && items.length > 0) {
          items.forEach(it => {
            const cleanTitle = (it.title || '').trim();
            const cleanBadge = (it.badge || '').replace(/auto-live/gi, 'New Notice').replace(/⚡\s*auto-live/gi, 'New Alert');
            const expired = isDateExpired(it.lastDate);
            
            autoItems.push({
              ...it,
              title: cleanTitle,
              shortTitle: cleanTitle.length > 55 ? cleanTitle.substring(0, 52) + '...' : cleanTitle,
              badge: cleanBadge || 'Latest Alert',
              isOpen: expired ? false : it.isOpen,
              isAutoFetched: true
            });
          });
          loadedFromEndpoint = true;
          break;
        }
      }
    } catch (e) {
      // Continue to next endpoint
    }
  }

  // 2. Always keep live RSS feeds fresh (every 15 mins or manual Refresh or if endpoint missing)
  const lastRssSync = parseInt(localStorage.getItem('psn_last_rss_sync_time') || '0', 10);
  const shouldFetchRss = force || !loadedFromEndpoint || autoItems.length === 0 || (now - lastRssSync) > (AUTO_SYNC_CONFIG.rssIntervalMinutes * 60 * 1000);

  if (shouldFetchRss) {
    let rssFetchedAny = false;
    for (const feed of AUTO_SYNC_CONFIG.feeds) {
      let feedItems = [];
      try {
        const proxyUrl = `${AUTO_SYNC_CONFIG.corsProxy}${encodeURIComponent(feed.url)}`;
        const rRes = await fetch(proxyUrl);
        if (rRes.ok) {
          const rData = await rRes.json();
          if (rData && Array.isArray(rData.items)) {
            feedItems = rData.items.slice(0, 8);
          }
        }
      } catch (e) {}

      // Fallback to raw XML proxy if rss2json failed or was rate-limited
      if (feedItems.length === 0 && AUTO_SYNC_CONFIG.xmlFallbackProxy) {
        try {
          const xmlRes = await fetch(`${AUTO_SYNC_CONFIG.xmlFallbackProxy}${encodeURIComponent(feed.url)}`);
          if (xmlRes.ok) {
            const xmlText = await xmlRes.text();
            feedItems = parseRssXmlItems(xmlText);
          }
        } catch (e) {}
      }

      if (feedItems.length > 0) {
        rssFetchedAny = true;
        feedItems.forEach((item, idx) => {
          const cleanTitle = (item.title || '').replace(/\s*-\s*[^-]+$/, '').trim();
          if (cleanTitle.length > 10) {
            const cat = categorizeItem(cleanTitle);
            const { org, url } = extractOfficialDetails(cleanTitle);
            const slug = cleanTitle.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 28);
            autoItems.push({
              id: `psn-rss-${slug || idx}`,
              title: cleanTitle,
              shortTitle: cleanTitle.length > 55 ? cleanTitle.substring(0, 52) + '...' : cleanTitle,
              category: cat,
              organization: org,
              postDate: new Date(item.pubDate || Date.now()).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
              lastDate: 'अधिसूचना देखें (Check Notice)',
              isOpen: cat === 'latest-jobs' || cat === 'admission' || cat === 'scholarship',
              totalVacancy: 'अधिसूचना अनुसार',
              badge: '⚡ New Alert',
              qualification: detectQualification(cleanTitle, item.description || ''),
              applyLink: url,
              officialWebsite: url,
              isAutoFetched: true
            });
          }
        });
      }
    }
    if (rssFetchedAny) {
      localStorage.setItem('psn_last_rss_sync_time', now.toString());
    }
  }

  if (autoItems.length > 0) {
    // Cross-check against manual SARKARI_DATA + custom admin posts and deduplicate by ID, title, and topic
    const manualItems = [
      ...(typeof getManualItems === 'function' ? getManualItems() : []),
      ...(typeof getCustomAdminPosts === 'function' ? getCustomAdminPosts() : [])
    ];
    const getKey = (it) => (it.title || it.id || '').toLowerCase().replace(/[^a-z0-9\u0900-\u097F]/g, '').slice(0, 45);
    const manualIds = new Set(manualItems.map(it => it.id).filter(Boolean));
    const manualKeys = new Set(manualItems.map(getKey).filter(Boolean));
    const isManualDup = (it) => {
      const k = getKey(it);
      if ((it.id && manualIds.has(it.id)) || (k && manualKeys.has(k))) return true;
      return typeof isDuplicateSarkariItem === 'function' ? manualItems.some(m => isDuplicateSarkariItem(m, it)) : false;
    };

    const existingAuto = getCachedAutoUpdates();
    const existingKeys = new Set(existingAuto.map(getKey).filter(Boolean));
    const existingIds = new Set(existingAuto.map(it => it.id).filter(Boolean));
    const uniqueList = [];
    const seenIds = new Set();
    const seenKeys = new Set();

    const tryCollect = (it, countAsNew) => {
      if (!it || !it.id) return;
      const k = getKey(it);
      if (!k || seenIds.has(it.id) || seenKeys.has(k)) return;
      if (isManualDup(it)) return;
      if (typeof isDuplicateSarkariItem === 'function' && uniqueList.some(u => isDuplicateSarkariItem(u, it))) return;
      if (countAsNew && !existingKeys.has(k) && !existingIds.has(it.id)) totalNew++;
      seenIds.add(it.id);
      seenKeys.add(k);
      uniqueList.push({ ...it, isOpen: isDateExpired(it.lastDate) ? false : it.isOpen });
    };

    autoItems.forEach(it => tryCollect(it, true));
    existingAuto.forEach(it => tryCollect(it, false));

    const combined = uniqueList.slice(0, 150);
    localStorage.setItem('psn_auto_fetched_posts', JSON.stringify(combined));
    localStorage.setItem('psn_last_sync_time', now.toString());

    if (totalNew > 0 && typeof showToast === 'function') {
      showToast(`⚡ ${totalNew} new verified updates synced!`);
    }
  }

  finishSyncUI();
  
  // Re-render all columns with freshly merged live updates
  if (typeof renderAllColumns === 'function') {
    renderAllColumns();
  }
}

function finishSyncUI() {
  const syncStatusElem = document.getElementById('syncStatusIndicator');
  const syncBtn = document.getElementById('manualSyncBtn');
  const lastSync = localStorage.getItem('psn_last_sync_time');

  let timeString = 'Just now';
  if (lastSync) {
    timeString = new Date(parseInt(lastSync)).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  }

  if (syncBtn) {
    syncBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh';
    syncBtn.disabled = false;
  }
  if (syncStatusElem) {
    syncStatusElem.innerHTML = `<span class="pulse-dot" style="background:#10b981;"></span> Status: <strong>Live Alerts</strong> (${timeString})`;
  }
}

// Retrieve cached auto-fetched items (sanitized & deduplicated)
function getCachedAutoUpdates() {
  try {
    const raw = localStorage.getItem('psn_auto_fetched_posts');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const sanitized = parsed
      .filter(it => it && it.id)
      .map(item => {
        let it = { ...item };
        it.badge = (it.badge || '').replace(/auto-live/gi, 'New Notice').replace(/⚡\s*auto-live/gi, 'New Alert');
        
        const t = (it.title || '').toLowerCase();
        // If ITI has an SSC link or wrong link, fix it to NCVT MIS or appropriate portal
        if (it.category === 'iti' && (it.applyLink || '').includes('ssc.gov.in')) {
          it.applyLink = 'https://www.ncvtmis.gov.in';
          it.officialWebsite = 'https://www.ncvtmis.gov.in';
        }
        // If UPSSSC has ssc.gov.in link, fix to upsssc.gov.in
        if (t.includes('upsssc') && (it.applyLink || '').includes('ssc.gov.in')) {
          it.applyLink = 'https://upsssc.gov.in';
          it.officialWebsite = 'https://upsssc.gov.in';
          it.organization = 'Uttar Pradesh Subordinate Services (UPSSSC)';
        }
        return it;
      });
    return typeof deduplicateSarkariItems === 'function' ? deduplicateSarkariItems(sanitized) : sanitized;
  } catch (e) {
    return [];
  }
}

// Expose getAutoFetchedPosts globally for app.js
window.getAutoFetchedPosts = getCachedAutoUpdates;

function loadCachedAutoUpdates() {
  const items = getCachedAutoUpdates();
  return items;
}

// Setup background auto-sync timer (deferred slightly so first paint is instant <1s)
function initAutoSyncScheduler() {
  // Defer initial network sync so page renders immediately from local data & cache
  setTimeout(() => {
    fetchLiveSarkariUpdates(false);
  }, 1200);

  // Periodic interval
  setInterval(() => {
    fetchLiveSarkariUpdates(false);
  }, AUTO_SYNC_CONFIG.syncIntervalMinutes * 60 * 1000);

  // Manual button listener
  const syncBtn = document.getElementById('manualSyncBtn');
  if (syncBtn) {
    syncBtn.addEventListener('click', () => {
      fetchLiveSarkariUpdates(true);
    });
  }
}

// Auto-run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAutoSyncScheduler);
} else {
  initAutoSyncScheduler();
}
