/**
 * Pradeep Sarkari News - Core Application Logic
 * Modern, Clean, Fast & High Performance
 */

function getDirectJobUrl(id, category) {
  const sid = String(id || '');
  if (sid && category !== 'notifications' && !sid.startsWith('custom-')) {
    return '/jobs/' + encodeURIComponent(sid);
  }
  return '/job-details?id=' + encodeURIComponent(sid);
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderBreakingNews();
  renderHotHighlights();
  renderAllColumns();
  renderDailyActiveDigest();
  setupSearch();
  setupCategoryFilters();
  setupBookmarks();
  setupModal();
  setupScrollTop();
  updateLiveTime();
  removeNetlifyPoweredByBadge();
});

/* ========================================================
   1. THEME TOGGLE (DARK / LIGHT MODE)
   ======================================================== */
function initTheme() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('psn_theme') || 'light';
  
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateThemeIcon(true);
  } else {
    document.documentElement.removeAttribute('data-theme');
    updateThemeIcon(false);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('psn_theme', 'light');
        updateThemeIcon(false);
        showToast('Light mode activated');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('psn_theme', 'dark');
        updateThemeIcon(true);
        showToast('Dark mode activated');
      }
    });
  }
}

function updateThemeIcon(isDark) {
  const icon = document.querySelector('#themeToggleBtn i');
  if (icon) {
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  }
}

/* ========================================================
   2. LIVE DATE / TIME CLOCK
   ======================================================== */
function updateLiveTime() {
  const timeElem = document.getElementById('topbarLiveTime');
  if (!timeElem) return;

  function update() {
    const now = new Date();
    const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    timeElem.textContent = now.toLocaleDateString('en-IN', options);
  }
  update();
  setInterval(update, 60000);
}

/* ========================================================
   3. RENDER BREAKING NEWS TICKER
   ======================================================== */
function renderBreakingNews() {
  const marqueeInner = document.getElementById('tickerMarqueeInner');
  if (!marqueeInner || !SARKARI_DATA.breakingNews) return;

  let html = '';
  // Repeat array twice for smooth endless CSS animation
  const items = [...SARKARI_DATA.breakingNews, ...SARKARI_DATA.breakingNews];
  
  items.forEach(news => {
    const rawLink = String(news.link || '');
    const resolvedLink = rawLink.startsWith('/job-details?id=')
      ? getDirectJobUrl(decodeURIComponent(rawLink.split('id=')[1].split('&')[0]), '')
      : rawLink;
    html += `
      <a href="${resolvedLink}" class="ticker-item" onclick="handleNewsClick(event, '${resolvedLink}')">
        <span>${news.text}</span>
        ${news.isNew ? '<span class="item-badge hot" style="margin-left:6px; font-size:0.65rem;">NEW</span>' : ''}
        <span class="ticker-dot">●</span>
      </a>
    `;
  });

  marqueeInner.innerHTML = html;
}

function handleNewsClick(e, link) {
  if (link.startsWith('#')) {
    e.preventDefault();
    const target = document.querySelector(link);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

/* ========================================================
   4. RENDER TOP HOT HIGHLIGHTS (8 BOXES - ACTIVE APPLY ONLY)
   ======================================================== */
function renderHotHighlights() {
  const grid = document.getElementById('hotHighlightsGrid');
  if (!grid || !SARKARI_DATA.featuredHighlights) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const activeHighlights = SARKARI_DATA.featuredHighlights.filter(item => {
    if (typeof parseDeadlineDate === 'function' && item.deadline) {
      const d = parseDeadlineDate(item.deadline);
      if (d && d.getTime() < today.getTime()) return false;
    }
    if (typeof getItemById === 'function' && typeof isItemExpiredOrPast === 'function') {
      const fullItem = getItemById(item.id);
      if (fullItem && isItemExpiredOrPast(fullItem)) return false;
    }
    return true;
  });

  grid.innerHTML = activeHighlights.map(item => {
    const isExt = item.isExtended || (item.deadline && item.deadline.toLowerCase().includes('extended'));
    const extPill = isExt ? '<span class="extended-tag" style="margin-left:4px; font-size:0.6rem; padding:1px 5px; box-shadow:none;">Extended</span>' : '';
    const dateLine = item.deadline ? `<div style="font-size:0.72rem; color:#fef08a; margin-top:3px; font-weight:700;"><i class="far fa-calendar-alt"></i> ${item.deadline} ${extPill}</div>` : '';

    return `
      <a href="${getDirectJobUrl(item.id, item.category)}" target="_blank" rel="noopener noreferrer" class="hot-card ${item.color}" style="text-decoration:none;">
        <div>
          <h3 class="hot-card-title">${item.title}</h3>
          <span class="hot-card-tag">${item.tag}</span>
          ${dateLine}
        </div>
        <div style="text-align:right;">
          <span class="hot-card-status">${item.status} &rarr;</span>
        </div>
      </a>
    `;
  }).join('');
}

/* ========================================================
   5. RENDER COLUMNS (RESULTS, ADMIT CARD, JOBS, ETC.)
   ======================================================== */
function dedupeCategoryItems(items) {
  const seenIds = new Set();
  const seenTopics = new Set();
  const out = [];
  for (const it of items) {
    if (!it || !it.id) continue;
    if (seenIds.has(it.id)) continue;
    const rawStr = `${it.title || it.shortTitle || ''} ${it.postDate || ''} ${it.lastDate || ''}`;
    const yrMatch = rawStr.match(/\b(202[3-8])\b/);
    const yrKey = yrMatch ? yrMatch[1] : '';
    const topic = (it.title || it.shortTitle || '').toLowerCase()
      .replace(/\b(202[3-8]|out|today|released|declared|issued|check|download|pdf|link|active|notice|notification|apply|online|offline|recruitment|bharti|exam|date|schedule|answer|key|admit|card|result|merit|list|response|sheet|know|how|to|raise|objection|direct|here|for|at|in|on|the|and|with|from|vacancies|posts|form|live)\b/g, ' ')
      .replace(/[^a-z0-9\u0900-\u097F]/g, '')
      .slice(0, 26);
    const topicWithYear = `${yrKey}_${topic}`;
    if (topic.length >= 8 && seenTopics.has(topicWithYear)) continue;
    seenIds.add(it.id);
    if (topic.length >= 8) seenTopics.add(topicWithYear);
    out.push(it);
  }
  return out;
}

function renderAllColumns(filterCategory = 'all', searchQuery = '') {
  const customPosts = typeof getCustomAdminPosts === 'function' ? getCustomAdminPosts() : [];
  const autoPosts = typeof getAutoFetchedPosts === 'function' ? getAutoFetchedPosts() : [];
  const archiveJobs = (typeof window !== 'undefined' && Array.isArray(window.SARKARI_ARCHIVE_JOBS)) ? window.SARKARI_ARCHIVE_JOBS : [];

  // Curated SARKARI_DATA takes priority over duplicate RSS autoPosts & 2-year historical archive
  const allJobs = dedupeCategoryItems([...SARKARI_DATA.jobs, ...customPosts.filter(p => p.category === 'latest-jobs'), ...autoPosts.filter(p => p.category === 'latest-jobs'), ...archiveJobs]);
  const allAdmit = dedupeCategoryItems([...SARKARI_DATA.admitCards, ...customPosts.filter(p => p.category === 'admit-card'), ...autoPosts.filter(p => p.category === 'admit-card')]);
  const allResults = dedupeCategoryItems([...SARKARI_DATA.results, ...customPosts.filter(p => p.category === 'results'), ...autoPosts.filter(p => p.category === 'results')]);
  const allKeys = dedupeCategoryItems([...SARKARI_DATA.answerKeys, ...customPosts.filter(p => p.category === 'answer-key'), ...autoPosts.filter(p => p.category === 'answer-key')]);
  const allSyllabus = dedupeCategoryItems([...SARKARI_DATA.syllabus, ...customPosts.filter(p => p.category === 'syllabus'), ...autoPosts.filter(p => p.category === 'syllabus')]);
  const allAdmission = dedupeCategoryItems([...SARKARI_DATA.admissions, ...customPosts.filter(p => p.category === 'admission'), ...autoPosts.filter(p => p.category === 'admission')]);
  const allIti = dedupeCategoryItems([...(SARKARI_DATA.itiUpdates || []), ...autoPosts.filter(p => p.category === 'iti')]);
  const allScholarships = dedupeCategoryItems([...(SARKARI_DATA.scholarships || []), ...autoPosts.filter(p => p.category === 'scholarship')]);
  const allNotices = dedupeCategoryItems([...(SARKARI_DATA.officialNotifications || []), ...autoPosts.filter(p => p.category === 'notifications')]);

  renderColumnList('colResultsList', allResults, 'results', searchQuery);
  renderColumnList('colAdmitCardList', allAdmit, 'admit-card', searchQuery);
  renderColumnList('colJobsList', allJobs, 'latest-jobs', searchQuery);
  renderColumnList('colAnswerKeyList', allKeys, 'answer-key', searchQuery);
  renderColumnList('colSyllabusList', allSyllabus, 'syllabus', searchQuery);
  renderColumnList('colAdmissionList', allAdmission, 'admission', searchQuery);
  renderColumnList('colItiList', allIti, 'iti', searchQuery);
  renderColumnList('colScholarshipList', allScholarships, 'scholarship', searchQuery);
  renderColumnList('colNoticesList', allNotices, 'notifications', searchQuery);
  renderServicesList();
  updateBookmarksUI();
}

// Helper: Check if a form/recruitment is actively open for application
function isFormOpen(item) {
  if (!item) return false;
  if (typeof isItemExpiredOrPast === 'function' && isItemExpiredOrPast(item)) return false;
  if (typeof item.isOpen === 'boolean') return item.isOpen;

  const text = ((item.status || '') + ' ' + (item.lastDate || '') + ' ' + (item.badge || '') + ' ' + (item.title || '')).toLowerCase();
  if (text.includes('not open') || text.includes('not active') || text.includes('upcoming') || 
      text.includes('coming') || text.includes('expected') || text.includes('pending') || 
      text.includes('शुरू नहीं') || text.includes('प्रतीक्षित') || text.includes('शीघ्र') || 
      text.includes('soon') || text.includes('coming soon')) {
    return false;
  }
  return true;
}

// Helper: Check if application last date is extended
function isDateExtended(item) {
  if (!item) return false;
  if (item.isExtended === true) return true;
  const combined = ((item.lastDate || '') + ' ' + (item.badge || '') + ' ' + (item.title || '') + ' ' + (item.status || '')).toLowerCase();
  return combined.includes('extended') || combined.includes('बढ़ी') || combined.includes('विस्तारित') || combined.includes('date extended');
}

// Helper: Get clean last date text to display (e.g. "27 Dec 2024")
function getCleanLastDate(item) {
  if (!item) return '';
  let ld = item.lastDate || '';
  const lower = ld.toLowerCase();
  if (!ld || lower.includes('active') || lower.includes('चयन') || lower.includes('चालू') || lower.includes('जारी') || lower.includes('live') || lower.includes('registration') || lower.includes('check notice') || lower.includes('अधिसूचना')) {
    if (item.timelineHub && item.timelineHub.examEndDate && !item.timelineHub.examEndDate.includes('समाप्त')) {
      ld = item.timelineHub.examEndDate;
    } else if (item.importantDates && Array.isArray(item.importantDates)) {
      const found = item.importantDates.find(d => {
        const lbl = (d.label || '').toLowerCase();
        return (lbl.includes('last') || lbl.includes('अंतिम') || lbl.includes('end')) && !d.value.toLowerCase().includes('active');
      });
      if (found && found.value) {
        ld = found.value;
      }
    }
  }
  if (!ld || ld.toLowerCase().includes('active') || ld.toLowerCase().includes('जारी') || ld.toLowerCase().includes('registration') || ld.toLowerCase().includes('चालू') || ld.toLowerCase().includes('अधिसूचना')) {
    return '';
  }
  // Remove "extended" word from date string so it doesn't double-render
  ld = ld.replace(/\(?\s*extended\s*\)?/gi, '').replace(/\(?\s*विस्तारित\s*\)?/gi, '').replace(/\(?\s*बढ़ी\s*\)?/gi, '').trim();
  return ld;
}

// Helper: Check if a form has a clear, specific calendar date (e.g. "31 Dec 2026", "15 Jan 2027", "28 Dec 2026 (Extended)")
// Generic/vague strings like "आवेदन जारी है (Active)" or "Ongoing" or "Coming Soon" return false.
function hasClearSpecificDate(item) {
  if (!item) return false;
  const raw = (item.lastDate || '').trim();
  if (!raw) return false;

  // Day + Month regex (English & Hindi)
  const dayMonthRegex = /(?:\b([0-2]?[1-9]|[123]0|31)\s*(?:st|nd|rd|th)?\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\b)|(?:([0-2]?[1-9]|[123]0|31)\s*(जनवरी|फरवरी|मार्च|अप्रैल|मई|जून|जुलाई|अगस्त|सितंबर|अक्टूबर|नवंबर|दिसंबर))/i;
  // Numeric date regex: DD/MM/YYYY or DD-MM-YYYY
  const numDateRegex = /\b([0-2]?[1-9]|[123]0|31)[/-]([0]?[1-9]|1[0-2])[/-](\d{2,4})\b/;

  return dayMonthRegex.test(raw) || numDateRegex.test(raw);
}

// Helper: Distinguish regular permanent Govt vacancies from Apprentice / Contractual / Deputation posts
function isRegularGovtVacancy(item) {
  if (!item) return true;
  const text = ((item.id || '') + ' ' + (item.title || '') + ' ' + (item.shortTitle || '') + ' ' + (item.badge || '')).toLowerCase();
  if (/(apprentice|अप्रेंटिस|trainee|consultant|deputation|contractual|internship|visiting)/i.test(text)) {
    return false;
  }
  return true;
}

// Helper: Application volume / Popularity score
// Ensures highest form volume permanent govt vacancies (BSF, SSC, Police, UPSC, Railway) appear at the VERY TOP!
function getVacancyPopularityScore(item) {
  if (!item) return 0;
  let score = 10;
  const text = ((item.id || '') + ' ' + (item.title || '') + ' ' + (item.shortTitle || '') + ' ' + (item.organization || '')).toLowerCase();

  // Mega application volume & active student demand in India:
  if (text.includes('up police') || text.includes('mp police') || text.includes('police constable') || text.includes('subedar')) {
    score += 170; // Police Constable / SI
  } else if (text.includes('bsf') || text.includes('itbp') || text.includes('crpf') || text.includes('cisf') || text.includes('ssb') || text.includes('coast guard')) {
    score += 168; // Paramilitary & Defence
  } else if (text.includes('ssc gd') || text.includes('gd constable') || text.includes('ssc cgl') || text.includes('ssc chsl') || text.includes('ssc')) {
    score += 165; // SSC
  } else if (text.includes('nda') || text.includes('cds')) {
    score += 162; // UPSC NDA & CDS
  } else if (text.includes('esic') || text.includes('barc')) {
    score += 155; // Central Govt Medical & Scientific Officer
  } else if (text.includes('ugc net') || text.includes('csir net')) {
    score += 152; // NTA UGC NET
  } else if (text.includes('sbi') || text.includes('rbi') || text.includes('bank of baroda') || text.includes('ibps')) {
    score += 148; // Public Sector Banks
  } else if (text.includes('ntpc') || text.includes('rrb') || text.includes('rpf')) {
    score += 145; // Railway RRB
  } else if (text.includes('agniveer') || text.includes('air force') || text.includes('afcat') || text.includes('army')) {
    score += 140; // Defence Agniveer / AFCAT
  } else if (text.includes('upsc') || text.includes('bpsc') || text.includes('tnpsc') || text.includes('uppsc') || text.includes('uksssc') || text.includes('jkssb')) {
    score += 135; // Public Service Commissions
  } else if (text.includes('upsssc') || text.includes('junior assistant')) {
    score += 120; // UPSSSC
  } else if (text.includes('apprentice') || text.includes('trainee')) {
    score += 50; // Apprentice / Trainee (placed below permanent govt vacancies)
  } else if (text.includes('ncvt') || text.includes('iti')) {
    score += 65; // ITI
  } else if (text.includes('scholarship') || text.includes('nsp') || text.includes('hdfc')) {
    score += 85; // Scholarships
  }

  if (item.badgeType === 'hot') score += 5;
  if (item.isExtended) score += 5;
  return score;
}

function toggleColumnAndSectionVisibility(container, hasItems) {
  const colBox = container ? container.closest('.sarkari-col') : null;
  if (!colBox) return;
  colBox.style.display = hasItems ? '' : 'none';

  const parentSection = colBox.closest('section');
  if (parentSection) {
    const allCols = Array.from(parentSection.querySelectorAll('.sarkari-col'));
    const anyVisible = allCols.some(c => c.style.display !== 'none');
    parentSection.style.display = anyVisible ? '' : 'none';
  }
}

function renderColumnList(containerId, items, categoryType, searchQuery = '') {
  const container = document.getElementById(containerId);
  if (!container) return;

  let filtered = items;
  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase();
    filtered = items.filter(i => 
      (i.title && i.title.toLowerCase().includes(q)) ||
      (i.shortTitle && i.shortTitle.toLowerCase().includes(q)) ||
      (i.organization && i.organization.toLowerCase().includes(q))
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = '';
    toggleColumnAndSectionVisibility(container, false);
    return;
  }

  // Partition into Active Updates (TOP) and Past / Expired Updates (BOTTOM)
  // Ensures older posts are NEVER deleted, allowing students to scroll down for past records!
  const deadlineCategories = new Set(['latest-jobs', 'admission', 'scholarship']);
  const activeItems = filtered.filter(item => {
    if (isItemExpiredOrPast(item)) return false;

    // Only enforce strict application deadline date on job/admission/scholarship sections.
    // Results, Admit Cards, Answer Keys, Syllabus, ITI & Notifications don't have "last dates" and must always show!
    if (deadlineCategories.has(categoryType)) {
      if (isFormOpen(item)) {
        if (!hasClearSpecificDate(item)) return false;
      } else {
        const text = ((item.lastDate || '') + ' ' + (item.badge || '')).toLowerCase();
        const hasSchedule = hasClearSpecificDate(item) ||
                            text.includes('jan') || text.includes('feb') || text.includes('mar') ||
                            text.includes('starts') || text.includes('शुरू') || text.includes('cbt') ||
                            text.includes('exam') || text.includes('tier') || text.includes('dec') || text.includes('apr');
        if (!hasSchedule) return false;
      }
    }
    return true;
  });
  const pastItems = filtered.filter(item => isItemExpiredOrPast(item));

  if (activeItems.length === 0 && pastItems.length === 0) {
    container.innerHTML = '';
    toggleColumnAndSectionVisibility(container, false);
    return;
  }
  toggleColumnAndSectionVisibility(container, true);

  // Sort Active Updates (User instruction: "jo form sahi me open hai or last date clear hai usko upar dikhao baki sab niche"):
  // 1. Tier 3: Open AND Clear specific deadline date (shown at the VERY TOP)
  // 2. Tier 2: Open, but deadline date is not yet announced / ongoing / vague
  // 3. Tier 1: Not open / Upcoming / Pending forms (shown below open forms)
  // 4. Within each tier: Highest application volume / popularity first (SSC GD, BSF, NTPC, Agniveer)
  const nowMs = Date.now();
  const threeDaysMs = 3 * 24 * 60 * 60 * 1000;
  const getFreshTimestamp = (item) => {
    if (item.discoveredAt) {
      const d = Date.parse(item.discoveredAt);
      if (!isNaN(d)) return d;
    }
    if (item.postDate) {
      const d = Date.parse(item.postDate);
      if (!isNaN(d)) return d;
    }
    return 0;
  };

// Helper: Permanent Priority Tier for Latest Jobs (3 = Flagship Govt like SSC/BSF/Police/UPSC/Railway, 2 = Bank/PSU/Medical/Other Govt, 1 = Apprentice/Trainee/Other)
function getGovtPriorityTier(item) {
  if (!item) return 1;
  if (!isRegularGovtVacancy(item)) return 1;
  const text = ((item.id || '') + ' ' + (item.title || '') + ' ' + (item.shortTitle || '') + ' ' + (item.organization || '')).toLowerCase();
  if (/(ssc|bsf|mp police|up police|police|crpf|cisf|itbp|ssb|upsc|nda|cds|railway|rrb|coast guard|army|navy|air force|afcat|agniveer|mppsc|uppsc|bpsc|tnpsc|uksssc|jkssb|upsssc)/i.test(text)) {
    return 3;
  }
  return 2;
}

  activeItems.sort((a, b) => {
    const aOpen = isFormOpen(a) ? 1 : 0;
    const bOpen = isFormOpen(b) ? 1 : 0;
    const aClear = hasClearSpecificDate(a) ? 1 : 0;
    const bClear = hasClearSpecificDate(b) ? 1 : 0;

    const tierA = (aOpen === 1 && aClear === 1) ? 3 : (aOpen === 1 ? 2 : 1);
    const tierB = (bOpen === 1 && bClear === 1) ? 3 : (bOpen === 1 ? 2 : 1);

    if (tierA !== tierB) {
      return tierB - tierA; // Open forms with clear dates ALWAYS appear on top!
    }

    // For Latest Jobs: Flagship Govt Vacancies (SSC, BSF, MP/UP Police, UPSC, Railway) ALWAYS at TOP, then Other Govt/Bank/PSU, then Apprentice/Trainee
    if (categoryType === 'latest-jobs') {
      const govtA = getGovtPriorityTier(a);
      const govtB = getGovtPriorityTier(b);
      if (govtA !== govtB) {
        return govtB - govtA;
      }
    }

    // Freshness boost: newly added / auto-fetched items (last 3 days or isJustIn) appear FIRST!
    const tsA = getFreshTimestamp(a);
    const tsB = getFreshTimestamp(b);
    const freshA = (a.isJustIn || (tsA > 0 && (nowMs - tsA) <= threeDaysMs)) ? 1 : 0;
    const freshB = (b.isJustIn || (tsB > 0 && (nowMs - tsB) <= threeDaysMs)) ? 1 : 0;
    if (freshA !== freshB) {
      return freshB - freshA;
    }
    if (freshA === 1 && tsA !== tsB) {
      return tsB - tsA; // Newest first among recent jobs
    }

    const popA = getVacancyPopularityScore(a);
    const popB = getVacancyPopularityScore(b);
    if (popA !== popB) {
      return popB - popA; // Higher application volume (SSC GD, BSF, NTPC, Agniveer) at top!
    }

    return 0;
  });

  if (categoryType === 'latest-jobs') {
    const isDept = (it) => /\b(ldce|departmental)\b/i.test((it.title || '') + ' ' + (it.shortTitle || '') + ' ' + (it.id || ''));
    const rank = (it) => (it.isPrivate ? 2 : (isDept(it) ? 1 : 0));
    activeItems.sort((a, b) => rank(a) - rank(b));
  }

  // Sort Past / Archived Records descending by closing/post date so latest closed appear before 2025 & 2024
  const getPastSortMs = (it) => {
    if (it.sortDate) {
      const t = Date.parse(it.sortDate);
      if (!isNaN(t)) return t;
    }
    if (typeof parseDeadlineDate === 'function') {
      const pd = parseDeadlineDate(it.lastDate) || parseDeadlineDate(it.postDate);
      if (pd) return pd.getTime();
    }
    const ym = `${it.lastDate || ''} ${it.postDate || ''} ${it.title || ''}`.match(/\b(202[3-7])\b/);
    return ym ? Date.parse(`${ym[1]}-01-01`) : 0;
  };
  pastItems.sort((a, b) => getPastSortMs(b) - getPastSortMs(a));

  let finalHtml = '';

  // 1. Render Active Updates at the TOP
  activeItems.forEach(item => {
    finalHtml += renderSingleItemHtml(item, false);
  });

  // 2. Render Past / Expired Records at the BOTTOM seamlessly (all 2026 closed + 2025 + 2024 vacancies)
  if (pastItems.length > 0) {
    pastItems.forEach(item => {
      finalHtml += renderSingleItemHtml(item, true);
    });
  }

  container.innerHTML = finalHtml;
}

function renderSingleItemHtml(item, isPast = false) {
  const isBookmarked = isItemBookmarked(item.id);

  const badgeHtml = item.badge
    ? `<span class="item-badge ${item.badgeType || 'trending'}">${item.badge}</span>`
    : (isPast ? `<span class="item-badge trending">${item.category === 'admit-card' ? 'Admit Card' : (item.category === 'results' ? 'Result' : 'Update')}</span>` : '');

  // User requirement: Show form's LAST DATE; if extended, show "Extended" badge
  const isOpen = isFormOpen(item);
  const isExtended = isDateExtended(item);
  const cleanDate = getCleanLastDate(item);

  let dateBadgeHtml = '';
  if (isPast) {
    const pastDateLabel = cleanDate || item.postDate || '';
    const hasPrefix = pastDateLabel && (/^(last|exam|result|admit|date|अंतिम|परीक्षा|आवेदन|अधिसूचना)/i.test(pastDateLabel) || pastDateLabel.includes(':'));
    const pastPrefix = hasPrefix ? '' : (pastDateLabel ? 'Last: ' : '');
    dateBadgeHtml = `<span class="last-date-badge"><i class="far fa-calendar-alt"></i> <strong>${pastDateLabel ? `${pastPrefix}${pastDateLabel}` : 'आधिकारिक पोर्टल देखें'}</strong></span>`;
  } else if (!isOpen) {
    const fallbackPostDate = item.postDate ? `${item.postDate} • ` : '';
    const scheduleText = cleanDate ? `Last: ${cleanDate}` : `${fallbackPostDate}${item.lastDate || 'Check Official Notice'}`;
    dateBadgeHtml = `<span class="form-status-badge not-open" style="font-weight:600;"><i class="far fa-calendar-alt"></i> ${scheduleText}</span>`;
  } else {
    // Open Form: Display Last Date & Extended tag if extended (Never "form chalu hai")
    const extPill = isExtended ? `<span class="extended-tag"><i class="fas fa-hourglass-half"></i> Extended</span>` : '';
    const displayDate = cleanDate || item.lastDate || item.postDate || 'आधिकारिक पोर्टल देखें';
    const hasPrefix = /^(last|exam|result|admit|date|अंतिम|परीक्षा|आवेदन|अधिसूचना)/i.test(displayDate) || displayDate.includes(':');
    const datePrefix = hasPrefix ? '' : 'Last: ';
    const startPrefix = item.startDate ? `<span style="color:#475569; font-weight:600; margin-right:6px;">Start: ${item.startDate} •</span>` : (item.postDate && !cleanDate ? `<span style="color:#475569; font-weight:600; margin-right:6px;">Date: ${item.postDate} •</span>` : '');
    dateBadgeHtml = `
      <span class="last-date-badge ${isExtended ? 'extended' : ''}" title="आवेदन / परीक्षा तिथि" style="word-break: normal;">
        <i class="far fa-calendar-alt"></i> ${startPrefix}${datePrefix}<strong>${displayDate}</strong> ${extPill}
      </span>
    `;
  }

  return `
    <li class="col-item" id="item-${item.id}">
      <span class="item-bullet">➤</span>
      <div class="item-content">
        <a class="item-link" href="${getDirectJobUrl(item.id, item.category)}" target="_blank" rel="noopener noreferrer">
          ${item.shortTitle || item.title}
        </a>
        <div class="item-meta">
          ${dateBadgeHtml}
          ${badgeHtml}
          <span>${item.organization || 'Govt of India'}</span>
        </div>
      </div>
      <div class="item-action-btns">
        <button class="bookmark-job-btn ${isBookmarked ? 'bookmarked' : ''}" 
                onclick="toggleBookmark(event, '${item.id}')" 
                title="${isBookmarked ? 'Remove from Saved' : 'Save this Job'}">
          <i class="${isBookmarked ? 'fas' : 'far'} fa-bookmark"></i>
        </button>
      </div>
    </li>
  `;
}

function renderServicesList() {
  const container = document.getElementById('colServicesList');
  if (!container) return;
  const services = SARKARI_DATA.certificatesAndServices || [];
  if (services.length === 0) {
    container.innerHTML = '';
    toggleColumnAndSectionVisibility(container, false);
    return;
  }
  toggleColumnAndSectionVisibility(container, true);

  container.innerHTML = services.map(service => `
    <li class="col-item">
      <span class="item-bullet">➤</span>
      <div class="item-content">
        <a href="${service.link}" target="_blank" rel="noopener noreferrer" class="item-link">
          ${service.title}
        </a>
        <div class="item-meta">
          <span class="item-badge trending">${service.tag}</span>
          <span>Official Portal</span>
        </div>
      </div>
      <div class="item-action-btns">
        <a href="${service.link}" target="_blank" rel="noopener noreferrer" class="bookmark-job-btn" style="color:var(--primary-light);">
          <i class="fas fa-external-link-alt"></i>
        </a>
      </div>
    </li>
  `).join('');
}

/* ========================================================
   6. LIVE SEARCH (DEBOUNCED & SANITIZED FOR SPEED & SECURITY)
   ======================================================== */
function sanitizeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function setupSearch() {
  const searchInput = document.getElementById('globalSearchInput');
  const clearBtn = document.getElementById('searchClearBtn');
  if (!searchInput) return;

  let searchTimeout = null;

  searchInput.addEventListener('input', (e) => {
    const rawQuery = e.target.value;
    const query = sanitizeHTML(rawQuery);
    if (query.length > 0) {
      clearBtn.classList.add('active');
    } else {
      clearBtn.classList.remove('active');
    }

    // Debounce to keep mobile UI super lightweight & responsive
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      renderAllColumns('all', query);
    }, 120);
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.classList.remove('active');
    renderAllColumns('all', '');
    searchInput.focus();
  });
}

/* ========================================================
   7. CATEGORY & QUALIFICATION FILTER PILLS
   ======================================================== */
function setupCategoryFilters() {
  const pills = document.querySelectorAll('.pill-btn');
  pills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      // If it's an anchor link like toolkit, let standard anchor behavior work
      if (pill.tagName === 'A') return;

      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const cat = pill.getAttribute('data-category');
      const qual = pill.getAttribute('data-qual');

      if (qual) {
        filterViewByQualification(qual);
      } else if (cat) {
        filterViewByCategory(cat);
      }
    });
  });
}

function filterViewByQualification(qualKey) {
  const q = qualKey.toLowerCase();
  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.value = '';
    const clearBtn = document.getElementById('searchClearBtn');
    if (clearBtn) clearBtn.classList.remove('active');
  }

  // Ensure all columns are visible
  const allCols = document.querySelectorAll('.sarkari-col');
  allCols.forEach(col => col.style.display = 'flex');

  // Filter items in each column by qualification
  const customPosts = typeof getCustomAdminPosts === 'function' ? getCustomAdminPosts() : [];
  const autoPosts = typeof getAutoFetchedPosts === 'function' ? getAutoFetchedPosts() : [];
  const allJobs = [...autoPosts.filter(p => p.category === 'latest-jobs'), ...customPosts.filter(p => p.category === 'latest-jobs'), ...SARKARI_DATA.jobs];

  const matched = allJobs.filter(j => {
    const qual = (j.qualification || '').toLowerCase();
    const title = (j.title || '').toLowerCase();
    if (q === '10th') return qual.includes('10th') || qual.includes('matric') || title.includes('10th') || qual.includes('10वीं');
    if (q === '12th') return qual.includes('12th') || qual.includes('10+2') || qual.includes('intermediate') || title.includes('12th') || qual.includes('12वीं');
    if (q === 'graduate') return qual.includes('graduate') || qual.includes('degree') || qual.includes('graduation') || qual.includes('bachelor');
    return true;
  });

  renderColumnList('colJobsList', matched, 'latest-jobs', '');
  showToast(`Showing ${matched.length} jobs for ${qualKey.toUpperCase()} qualification`);

  // Scroll to jobs column smoothly
  const jobsCol = document.getElementById('latest-jobs');
  if (jobsCol) {
    jobsCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function filterViewByCategory(cat) {
  const allCols = document.querySelectorAll('.sarkari-col');

  if (cat === 'all') {
    allCols.forEach(col => {
      col.classList.remove('expanded-col');
      col.style.display = 'flex';
      col.style.gridColumn = '';
    });
    renderAllColumns('all', '');
    return;
  }

  allCols.forEach(col => {
    const colCat = col.getAttribute('data-cat');
    if (colCat === cat) {
      col.classList.add('expanded-col');
      col.style.display = 'flex';
      col.style.gridColumn = '1 / -1';
      col.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      col.classList.remove('expanded-col');
      col.style.display = 'none';
      col.style.gridColumn = '';
    }
  });
}

/* ========================================================
   8. DIRECT JOB DETAIL NAVIGATION (POPUP REMOVED AS REQUESTED)
   ======================================================== */
function setupModal() {
  // Modal disabled - Direct navigation to details page
}

function openJobDetailModal(id) {
  // Open job detail in a new tab directly (avoiding 301 redirect)
  window.open(getDirectJobUrl(id, ''), '_blank', 'noopener,noreferrer');
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  const href = a.getAttribute('href') || '';
  if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;
  if (!a.getAttribute('target')) {
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  }
});

function closeJobDetailModal() {
  // No-op
}

/* ========================================================
   9. BOOKMARKS / SAVED JOBS
   ======================================================== */
function setupBookmarks() {
  const bookmarkBtn = document.getElementById('navBookmarksBtn');
  const drawerOverlay = document.getElementById('bookmarkDrawerOverlay');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');

  if (bookmarkBtn) {
    bookmarkBtn.addEventListener('click', openBookmarkDrawer);
  }
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeBookmarkDrawer);
  }
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', (e) => {
      if (e.target === drawerOverlay) closeBookmarkDrawer();
    });
  }

  updateBookmarksUI();
}

function getBookmarks() {
  try {
    return JSON.parse(localStorage.getItem('psn_bookmarks') || '[]');
  } catch (e) {
    return [];
  }
}

function isItemBookmarked(id) {
  const list = getBookmarks();
  return list.includes(id);
}

function toggleBookmark(event, id) {
  if (event) {
    event.stopPropagation();
  }

  let list = getBookmarks();
  const index = list.indexOf(id);

  if (index > -1) {
    list.splice(index, 1);
    showToast('Removed from saved items');
  } else {
    list.push(id);
    showToast('Saved to your bookmarks!');
  }

  localStorage.setItem('psn_bookmarks', JSON.stringify(list));
  updateBookmarksUI();

  // Update target button state immediately
  const btn = event ? event.currentTarget : null;
  if (btn) {
    const isNow = list.includes(id);
    btn.classList.toggle('bookmarked', isNow);
    btn.innerHTML = `<i class="${isNow ? 'fas' : 'far'} fa-bookmark"></i>`;
  }
}

function updateBookmarksUI() {
  const bookmarks = getBookmarks();
  const badge = document.getElementById('bookmarkCountBadge');
  if (badge) {
    badge.textContent = bookmarks.length;
  }

  // Update drawer contents
  const drawerBody = document.getElementById('drawerBookmarkList');
  if (!drawerBody) return;

  if (bookmarks.length === 0) {
    drawerBody.innerHTML = `
      <div class="drawer-empty-state">
        <i class="far fa-bookmark"></i>
        <p>No saved updates yet.</p>
        <span style="font-size:0.8rem; color:var(--text-light);">Click the bookmark icon on any job to save it here.</span>
      </div>
    `;
    return;
  }

  const allItems = getAllItems();
  const bookmarkedItems = allItems.filter(i => bookmarks.includes(i.id));

  drawerBody.innerHTML = `
    <ul class="col-list">
      ${bookmarkedItems.map(item => `
        <li class="col-item">
          <div class="item-content">
            <a href="${getDirectJobUrl(item.id, item.category)}" target="_blank" rel="noopener noreferrer" class="item-link">${item.shortTitle || item.title}</a>
            <div class="item-meta">
              <span>${item.organization || 'Govt'}</span>
              ${item.lastDate ? `<span>• Last: ${item.lastDate}</span>` : ''}
            </div>
          </div>
          <button class="bookmark-job-btn bookmarked" onclick="toggleBookmark(event, '${item.id}')" title="Remove">
            <i class="fas fa-trash-alt" style="color:var(--accent-red); font-size:0.85rem;"></i>
          </button>
        </li>
      `).join('')}
    </ul>
  `;
}

function openBookmarkDrawer() {
  const overlay = document.getElementById('bookmarkDrawerOverlay');
  if (overlay) {
    updateBookmarksUI();
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeBookmarkDrawer() {
  const overlay = document.getElementById('bookmarkDrawerOverlay');
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ========================================================
   10. SCROLL TO TOP & TOAST NOTIFICATION
   ======================================================== */
function setupScrollTop() {
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function showToast(message) {
  let toast = document.getElementById('toastMsg');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastMsg';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

/* ========================================================
   11. DAILY AUTO-ACTIVE SARKARI DIGEST & EXAM BOOSTER
   (Rotates automatically every day at 12:00 AM IST)
   ======================================================== */
function renderDailyActiveDigest() {
  const container = document.getElementById('dailyDigestContainer');
  if (!container) return;

  const now = new Date();
  const dateStr = now.toLocaleDateString('hi-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long'
  });

  // Deterministic daily index so content rotates automatically every midnight
  const daySeed = Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
  );

  const dailyTips = [
    {
      title: 'फोटो व हस्ताक्षर अपलोड करने का सही नियम',
      body: 'अधिकांश सरकारी फॉर्म (SSC, Railway, Police) में हल्के/सफ़ेद बैकग्राउंड वाली हाल की पासपोर्ट फोटो (20KB–50KB) और काले पेन से सफ़ेद कागज़ पर किए गए स्पष्ट हस्ताक्षर (10KB–20KB) मांगे जाते हैं। धुंधली फोटो से फॉर्म रिजेक्ट हो सकता है।'
    },
    {
      title: 'अंतिम तारीख से 4 दिन पहले फॉर्म क्यों भरें?',
      body: 'आवेदन की अंतिम 48 घंटों में SSC, RRB और स्टेट पोर्टल का सर्वर भारी ट्रैफिक के कारण धीमा हो जाता है और पेमेंट अटकने की संभावना बढ़ जाती है। हमेशा अंतिम तिथि से कम से कम 4 दिन पहले आवेदन पूरा करें।'
    },
    {
      title: 'दस्तावेज़ सत्यापन (DV) के लिए जरूरी तैयारी',
      body: '10वीं-12वीं की मार्कशीट, आधार कार्ड और जाति/निवास प्रमाण पत्र में अपने नाम, पिता के नाम और जन्मतिथि की वर्तनी (Spelling) एक जैसी रखें। छोटा सा अंतर भी डॉक्यूमेंट वेरिफिकेशन में परेशानी पैदा कर सकता है।'
    },
    {
      title: 'नेगेटिव मार्किंग वाली परीक्षा में स्कोर कैसे बढ़ाएं?',
      body: 'CBT परीक्षा में पहले उन प्रश्नों को हल करें जिन पर आप 100% आश्वस्त हैं। जिन प्रश्नों में 2 विकल्पों के बीच 50-50 संदेह हो केवल उन्हीं पर सोच-समझकर रिस्क लें, अंधाधुंध तुक्का लगाने से बचें।'
    },
    {
      title: 'OTR (One Time Registration) प्रोफाइल हमेशा अपडेट रखें',
      body: 'SSC, UPSC और कई राज्य आयोग अब OTR के आधार पर आवेदन लेते हैं। अपनी ईमेल आईडी और मोबाइल नंबर हमेशा सक्रिय रखें क्योंकि एडमिट कार्ड व ओटीपी की सूचना इन्हीं पर आती है।'
    },
    {
      title: 'CPCT और टाइपिंग परीक्षा में सटीकता (Accuracy) का महत्व',
      body: 'स्पीड के साथ-साथ 90%+ एक्यूरेसी बनाए रखना जरूरी है। रोज़ाना 20 मिनट बैकस्पेस का कम से कम उपयोग करके टाइपिंग अभ्यास करने से परीक्षा हॉल का दबाव आसानी से संभाला जा सकता है।'
    },
    {
      title: 'फर्जी वेबसाइट और लिंक से सावधान रहें',
      body: 'किसी भी सरकारी भर्ती का शुल्क केवल आधिकारिक पोर्टल (.gov.in / .nic.in / .org) पर ही जमा करें। Pradeep Sarkari News पर दिए गए सभी लिंक आधिकारिक वेबसाइट से सत्यापित करके ही लगाए जाते हैं।'
    }
  ];

  const dailyFactsBank = [
    [
      'भारतीय संविधान के अनुच्छेद 32 को डॉ. भीमराव अंबेडकर ने "संविधान की आत्मा" कहा है।',
      'भारत का सबसे लंबा राष्ट्रीय राजमार्ग NH-44 है जो श्रीनगर से कन्याकुमारी तक जाता है।',
      'मनुष्य के शरीर की सबसे बड़ी ग्रंथि यकृत (Liver) होती है।'
    ],
    [
      'संसद के संयुक्त अधिवेशन की अध्यक्षता लोकसभा अध्यक्ष द्वारा की जाती है (अनुच्छेद 108)।',
      'नीली क्रांति का संबंध मत्स्य (मछली) उत्पादन में वृद्धि से है।',
      'ध्वनि की गति ठोस (जैसे लोहा/स्टील) में सबसे अधिक और निर्वात में शून्य होती है।'
    ],
    [
      'भारत में पहला रेल मार्ग 16 अप्रैल 1853 को मुंबई से ठाणे के बीच (34 किमी) चलाया गया था।',
      'विटामिन C की कमी से स्कर्वी रोग होता है, और इसका मुख्य स्रोत आंवला व नींबू हैं।',
      'नीति आयोग की स्थापना 1 जनवरी 2015 को योजना आयोग के स्थान पर की गई थी।'
    ],
    [
      'मौलिक कर्तव्यों को 42वें संविधान संशोधन (1976) द्वारा सरदार स्वर्ण सिंह समिति की सिफारिश पर जोड़ा गया।',
      'चिल्का झील (ओडिशा) भारत की सबसे बड़ी खारे पानी की तटीय झील (लैगून) है।',
      'रक्त का थक्का जमाने में विटामिन K और प्लेटलेट्स की प्रमुख भूमिका होती है।'
    ],
    [
      'भारतीय रिज़र्व बैंक (RBI) की स्थापना 1 अप्रैल 1935 को हिल्टन यंग कमीशन की सिफारिश पर हुई थी।',
      'कंचनजंगा (सिक्किम) भारत में स्थित हिमालय की सबसे ऊँची पर्वत चोटी है।',
      'कंप्यूटर में CPU को सिस्टम का मस्तिष्क कहा जाता है और RAM एक अस्थायी (Volatile) मेमोरी है।'
    ],
    [
      '73वें संविधान संशोधन (1992) द्वारा पंचायती राज व्यवस्था को संवैधानिक दर्जा दिया गया।',
      'काजीरंगा राष्ट्रीय उद्यान (असम) एक सींग वाले गैंडे के लिए विश्व प्रसिद्ध है।',
      'साधारण नमक का रासायनिक नाम सोडियम क्लोराइड (NaCl) होता है।'
    ],
    [
      'भारत के प्रथम उपराष्ट्रपति डॉ. सर्वपल्ली राधाकृष्णन थे, जिनकी स्मृति में 5 सितंबर को शिक्षक दिवस मनाया जाता है।',
      'सतपुड़ा की रानी के नाम से पचमढ़ी (मध्य प्रदेश) को जाना जाता है।',
      'प्रकाश वर्ष (Light Year) समय नहीं बल्कि खगोलीय दूरी मापने की इकाई है।'
    ]
  ];

  const tip = dailyTips[daySeed % dailyTips.length];
  const facts = dailyFactsBank[daySeed % dailyFactsBank.length];

  const allJobs = (typeof getAllItemsByCat === 'function') ? getAllItemsByCat('latest-jobs') : (SARKARI_DATA.jobs || []);
  const openCount = allJobs.filter(j => typeof isFormOpen === 'function' ? isFormOpen(j) : j.isOpen).length;
  const admitCount = (SARKARI_DATA.admitCards || []).length;
  const resultCount = (SARKARI_DATA.results || []).length;

  const topFresh = allJobs.slice(0, 4);

  container.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; border-bottom:1.5px solid var(--border-color); padding-bottom:12px; margin-bottom:16px;">
      <div>
        <h2 style="margin:0; font-size:1.18rem; color:var(--text-main); display:flex; align-items:center; gap:8px;">
          <i class="fas fa-calendar-check" style="color:#16a34a;"></i> आज का दैनिक सरकारी डाइजेस्ट व परीक्षा तैयारी
        </h2>
        <div style="font-size:0.82rem; color:var(--text-muted); margin-top:3px;">
          📅 ${dateStr} • प्रतिदिन स्वतः अपडेट होने वाला सक्रिय पोर्टल सारांश
        </div>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:8px; font-size:0.78rem; font-weight:700;">
        <span style="background:#dcfce7; color:#166534; padding:5px 10px; border-radius:20px;">🟢 ${openCount} Active Forms</span>
        <span style="background:#dbeafe; color:#1e40af; padding:5px 10px; border-radius:20px;">🎫 ${admitCount}+ Admit Cards</span>
        <span style="background:#fef3c7; color:#92400e; padding:5px 10px; border-radius:20px;">🏆 ${resultCount}+ Results</span>
      </div>
    </div>

    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:16px;">
      <div style="background:var(--bg-body); border:1px solid var(--border-color); border-radius:10px; padding:14px;">
        <h3 style="margin:0 0 8px; font-size:0.96rem; color:var(--primary);">
          <i class="fas fa-lightbulb" style="color:#f59e0b;"></i> आज का उपयोगी सुझाव: ${tip.title}
        </h3>
        <p style="margin:0; font-size:0.86rem; line-height:1.65; color:var(--text-muted);">${tip.body}</p>
      </div>

      <div style="background:var(--bg-body); border:1px solid var(--border-color); border-radius:10px; padding:14px;">
        <h3 style="margin:0 0 8px; font-size:0.96rem; color:var(--primary);">
          <i class="fas fa-brain" style="color:#8b5cf6;"></i> आज के 3 महत्वपूर्ण परीक्षा तथ्य (Daily GK)
        </h3>
        <ul style="margin:0; padding-left:18px; font-size:0.85rem; line-height:1.65; color:var(--text-muted);">
          ${facts.map(f => `<li style="margin-bottom:4px;">${f}</li>`).join('')}
        </ul>
      </div>

      <div style="background:var(--bg-body); border:1px solid var(--border-color); border-radius:10px; padding:14px;">
        <h3 style="margin:0 0 8px; font-size:0.96rem; color:var(--primary);">
          <i class="fas fa-bolt" style="color:#ef4444;"></i> आज की प्रमुख सक्रिय भर्तियाँ
        </h3>
        <ul style="margin:0; padding-left:16px; font-size:0.84rem; line-height:1.65;">
          ${topFresh.map(j => `<li style="margin-bottom:4px;"><a href="${getDirectJobUrl(j.id, j.category)}" target="_blank" rel="noopener noreferrer" style="color:var(--text-main); font-weight:600; text-decoration:none;">${j.shortTitle || j.title}</a></li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

/* Lightweight one-shot cleanup without MutationObserver or layout thrashing */
function removeNetlifyPoweredByBadge() {
  document.querySelectorAll('netlify-drawer, #__netlify-drawer, [data-netlify-drawer], [data-netlify-badge], #netlify-badge').forEach((el) => {
    el.style.setProperty('display', 'none', 'important');
  });
}
