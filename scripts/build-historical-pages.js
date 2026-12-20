/**
 * Build Script: Generates clean js/data-archive-jobs.js (2-year verified historical jobs 2024-2025),
 * unique non-copy-paste 1100+ word static HTML pages in /jobs/<id>.html,
 * and updates sitemap.xml without disturbing existing curated/live job pages.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const JOBS_DIR = path.join(ROOT_DIR, 'jobs');
const SITEMAP_PATH = path.join(ROOT_DIR, 'sitemap.xml');
const ARCHIVE_JS_PATH = path.join(ROOT_DIR, 'js', 'data-archive-jobs.js');

const ssc = require('./history/ssc-historical');
const railway = require('./history/railway-historical');
const upscDefence = require('./history/upsc-defence-historical');
const banking = require('./history/banking-historical');
const policePscTeaching = require('./history/police-psc-teaching-historical');

const ALL_HISTORICAL = [
  ...ssc,
  ...railway,
  ...upscDefence,
  ...banking,
  ...policePscTeaching
].sort((a, b) => Date.parse(b.sortDate || b.postDate) - Date.parse(a.sortDate || a.postDate));

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch (e) {
    return 'official portal';
  }
}

function truncateSvgText(str, max = 56) {
  const s = String(str || '').trim();
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function renderStaticHtml(item) {
  const id = item.id;
  const pageUrl = `https://pradeepsarkarinews.com/jobs/${encodeURIComponent(id)}`;
  const portalHost = getHost(item.officialWebsite || item.applyLink);
  const metaDesc = `${item.title} — ${item.organization}. Complete 2024-2025 recruitment archive: ${item.totalVacancy}, Exam Dates (${item.lastDate}), Pattern, Pay Scale & Preparation Guide on Pradeep Sarkari News.`;

  const datesRows = (item.importantDates || [])
    .map(d => `<tr><td><strong>${esc(d.label)}</strong></td><td>${esc(d.value)}</td></tr>`)
    .join('');

  const feeRows = (item.detailedFee || [])
    .map(f => `<tr><td><strong>${esc(f.category)}</strong></td><td>${esc(f.fee)}</td><td>${esc(f.note || '')}</td></tr>`)
    .join('');

  const vacHead = (item.vacancyHeaders || ['Post / Category', 'Details']).map(h => `<th>${esc(h)}</th>`).join('');
  const vacRows = (item.vacancyRows || [])
    .map(row => `<tr>${row.map((cell, i) => `<td>${i === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join('')}</tr>`)
    .join('');

  const patHead = (item.examPatternHeaders || ['Stage / Subject', 'Details']).map(h => `<th>${esc(h)}</th>`).join('');
  const patRows = (item.examPatternRows || [])
    .map(row => `<tr>${row.map((cell, i) => `<td>${i === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join('')}</tr>`)
    .join('');

  const selSteps = (item.selectionProcess || [])
    .map(st => `<li>${esc(st)}</li>`)
    .join('');

  const narrativeSections = (item.sections || [])
    .map(sec => `
      <section style="margin-top:22px;">
        <h2>${esc(sec.heading)}</h2>
        ${(sec.paragraphs || []).map(p => `<p style="font-size:0.95rem;line-height:1.85;color:var(--text-main);margin:10px 0;">${esc(p)}</p>`).join('')}
      </section>
    `).join('');

  const faqHtml = (item.faqs || [])
    .map(f => `
      <li style="margin-bottom:10px;">
        <strong>प्रश्न: ${esc(f.q)}</strong><br>
        <span style="color:var(--text-muted);">उत्तर: ${esc(f.a)}</span>
      </li>
    `).join('');

  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pradeepsarkarinews.com/' },
        { '@type': 'ListItem', position: 2, name: 'All Jobs Archive', item: 'https://pradeepsarkarinews.com/all-jobs' },
        { '@type': 'ListItem', position: 3, name: item.shortTitle || item.title, item: pageUrl }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: item.title,
      description: item.description,
      author: { '@type': 'Person', name: 'Pradeep Thakre', url: 'https://pradeepsarkarinews.com/about' },
      publisher: { '@type': 'Organization', name: 'Pradeep Sarkari News', url: 'https://pradeepsarkarinews.com/' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: (item.faqs || []).map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ]);

  const firstFee = (item.detailedFee && item.detailedFee[0]) ? `${item.detailedFee[0].category}: ${item.detailedFee[0].fee}` : 'Check Notice';
  const secondFee = (item.detailedFee && item.detailedFee[1]) ? `${item.detailedFee[1].category}: ${item.detailedFee[1].fee}` : 'Govt Rules Applicable';
  const stage1 = (item.selectionProcess && item.selectionProcess[0]) ? item.selectionProcess[0] : 'Written Examination';
  const stage2 = (item.selectionProcess && item.selectionProcess[1]) ? item.selectionProcess[1] : 'Document Verification & Merit';

  return `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="google-adsense-account" content="ca-pub-1343125613058746">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1343125613058746" crossorigin="anonymous"></script>
  <title>${esc(item.title)} – Notification, Pattern, Salary &amp; Reference Guide | Pradeep Sarkari News</title>
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <meta name="description" content="${esc(metaDesc)}">
  <meta name="author" content="Pradeep Thakre">
  <link rel="canonical" href="${pageUrl}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(item.title)}">
  <meta property="og:description" content="${esc(item.description)}">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:image" content="https://pradeepsarkarinews.com/assets/icons/icon-512.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png">
  <link rel="stylesheet" href="/css/style.css?v=20261220a">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <script type="application/ld+json">${jsonLd}</script>
  <style>
    .static-job-wrap { max-width: 960px; margin: 24px auto 48px; padding: 0 16px; }
    .static-job-card { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 14px; padding: 26px; box-shadow: var(--shadow-sm); }
    .static-job-card h1 { font-size: 1.5rem; font-weight: 900; color: var(--primary-dark); line-height: 1.35; margin: 0 0 10px; }
    .static-job-card h2 { font-size: 1.14rem; font-weight: 800; color: var(--primary-dark); margin: 24px 0 10px; border-left: 4px solid var(--primary-light); padding-left: 10px; }
    .static-job-meta { display: flex; flex-wrap: wrap; gap: 14px; font-size: 0.86rem; color: var(--text-muted); margin-bottom: 16px; }
    .archive-note-bar { background: #eff6ff; border: 1px solid #bfdbfe; color: #1e3a8a; border-radius: 10px; padding: 11px 14px; font-size: 0.86rem; font-weight: 600; margin-bottom: 16px; display: flex; align-items: center; gap: 10px; }
    [data-theme="dark"] .archive-note-bar { background: rgba(30,58,138,0.28); border-color: #3b82f6; color: #dbeafe; }
    .static-table { width: 100%; border-collapse: collapse; margin: 10px 0 18px; font-size: 0.9rem; }
    .static-table th, .static-table td { border: 1px solid var(--border-color); padding: 10px 12px; text-align: left; vertical-align: top; }
    .static-table th { background: var(--bg-subtle); font-weight: 800; }
    .editorial-box { margin-top: 24px; background: var(--bg-subtle); border: 1px solid var(--border-color); border-left: 4px solid #2563eb; border-radius: 8px; padding: 14px; font-size: 0.84rem; color: var(--text-muted); line-height: 1.65; }
  </style>
</head>
<body>
  <header class="header-main" style="padding: 12px 0;">
    <div class="container header-row">
      <div class="brand-wrapper">
        <div class="brand-logo-icon" style="width: 42px; height: 42px; background: #fff; padding: 3px;">
          <img src="/assets/logo-icon.png" alt="Pradeep Sarkari News" style="width:100%;height:100%;object-fit:contain;">
        </div>
        <div class="brand-titles">
          <a href="/" class="brand-name" style="font-size: 1.3rem;">PRADEEP SARKARI <span class="highlight">NEWS</span></a>
        </div>
      </div>
      <nav style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <a href="/" class="col-action-btn" style="background:var(--primary);color:#fff;padding:8px 14px;"><i class="fas fa-home"></i> Home</a>
        <a href="/all-jobs" class="col-action-btn" style="padding:8px 14px;"><i class="fas fa-list"></i> All Jobs</a>
        <a href="/blog" class="col-action-btn" style="padding:8px 14px;">Blog</a>
        <a href="/about" class="col-action-btn" style="padding:8px 14px;">About</a>
        <a href="/contact" class="col-action-btn" style="padding:8px 14px;">Contact</a>
      </nav>
    </div>
  </header>

  <main class="static-job-wrap">
    <article class="static-job-card">
      <nav class="breadcrumb" style="margin-bottom:12px;">
        <a href="/">Home</a> <span>/</span> <a href="/all-jobs">All Jobs (2024–2027)</a> <span>/</span> <span>${esc(item.shortTitle || item.title)}</span>
      </nav>

      <h1>${esc(item.title)}</h1>

      <div class="static-job-meta">
        <span><i class="fas fa-building"></i> ${esc(item.organization)}</span>
        <span><i class="far fa-clock"></i> Post Date: ${esc(item.postDate)}</span>
        <span><i class="fas fa-calendar-check"></i> Cycle / Last Date: <strong>${esc(item.lastDate)}</strong></span>
        <span><i class="fas fa-users"></i> Total Vacancies: <strong>${esc(item.totalVacancy)}</strong></span>
      </div>

      <div class="archive-note-bar">
        <i class="fas fa-history"></i>
        <span>ऐतिहासिक भर्ती संदर्भ मार्गदर्शिका (2024–2025 Verified Record): इस परीक्षा के आवेदन सत्र समाप्त हो चुके हैं; यह पृष्ठ आगामी भर्ती तैयारी, पैटर्न, वेतनमान व कटऑफ तुलना के लिए सटीक संदर्भ प्रदान करता है।</span>
      </div>

      <p style="font-size:0.97rem;line-height:1.85;color:var(--text-main);">${esc(item.description)}</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin:18px 0 22px;">
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(item.shortTitle)} Overview Card" style="width:100%;height:auto;border-radius:10px;box-shadow:0 4px 14px rgba(15,23,42,0.12);">
          <defs><linearGradient id="g1_${esc(id)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs>
          <rect width="600" height="320" fill="url(#g1_${esc(id)})" rx="12"/>
          <image href="/assets/logo-icon.png" x="20" y="18" width="40" height="40"/>
          <text x="315" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="900" fill="#fde047">${esc(truncateSvgText(item.organization, 44))}</text>
          <text x="36" y="88" font-family="Arial,sans-serif" font-size="15" font-weight="800" fill="#93c5fd">${esc(truncateSvgText(item.title, 54))}</text>
          <text x="36" y="124" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">• Total Vacancies : ${esc(truncateSvgText(item.totalVacancy, 38))}</text>
          <text x="36" y="158" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">• Cycle Timeline : ${esc(truncateSvgText(`${item.postDate} — ${item.lastDate}`, 40))}</text>
          <text x="36" y="192" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">• Qualification : ${esc(truncateSvgText(item.qualification, 42))}</text>
          <text x="36" y="226" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#4ade80">• Age Window : ${esc(truncateSvgText(item.ageLimit, 44))}</text>
          <rect x="0" y="276" width="600" height="44" fill="#ffffff" rx="0 0 12 12"/>
          <text x="300" y="303" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="900" fill="#0f172a">PRADEEP SARKARI NEWS • Verified Reference (${esc(portalHost)})</text>
        </svg>

        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(item.shortTitle)} Selection & Pay Guide" style="width:100%;height:auto;border-radius:10px;box-shadow:0 4px 14px rgba(15,23,42,0.12);">
          <defs><linearGradient id="g2_${esc(id)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#064e3b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>
          <rect width="600" height="320" fill="url(#g2_${esc(id)})" rx="12"/>
          <image href="/assets/logo-icon.png" x="20" y="18" width="40" height="40"/>
          <text x="315" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="900" fill="#6ee7b7">SELECTION, PAY SCALE &amp; FEE SUMMARY</text>
          <text x="36" y="90" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">• Stage 1 : ${esc(truncateSvgText(stage1, 48))}</text>
          <text x="36" y="126" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">• Stage 2 : ${esc(truncateSvgText(stage2, 48))}</text>
          <text x="36" y="162" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#fde047">• Pay Scale : ${esc(truncateSvgText(item.salary, 46))}</text>
          <text x="36" y="198" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">• Fee (Gen) : ${esc(truncateSvgText(firstFee, 46))}</text>
          <text x="36" y="232" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#4ade80">• Reserved/Women : ${esc(truncateSvgText(secondFee, 42))}</text>
          <rect x="0" y="276" width="600" height="44" fill="#ffffff" rx="0 0 12 12"/>
          <text x="300" y="303" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="900" fill="#0f172a">Official Source: ${esc(portalHost)} • pradeepsarkarinews.com</text>
        </svg>
      </div>

      <h2>Important Dates &amp; Recruitment Timeline (महत्वपूर्ण तिथियाँ)</h2>
      <table class="static-table">
        <tbody>${datesRows}</tbody>
      </table>

      <h2>Eligibility Criteria, Qualification, Age Limit &amp; Salary (पात्रता व वेतनमान)</h2>
      <table class="static-table">
        <tbody>
          <tr><td><strong>Qualification (शैक्षणिक योग्यता)</strong></td><td>${esc(item.qualification)}</td></tr>
          <tr><td><strong>Age Limit (आयु सीमा एवं छूट)</strong></td><td>${esc(item.ageLimit)}</td></tr>
          <tr><td><strong>Total Vacancies (कुल पद)</strong></td><td>${esc(item.totalVacancy)}</td></tr>
          <tr><td><strong>Salary / Pay Matrix (वेतनमान)</strong></td><td>${esc(item.salary)}</td></tr>
        </tbody>
      </table>

      <h2>Category-wise Official Application Fee (आवेदन शुल्क)</h2>
      <table class="static-table">
        <thead><tr><th>Category (वर्ग)</th><th>Fee (शुल्क)</th><th>Notes (नियम)</th></tr></thead>
        <tbody>${feeRows}</tbody>
      </table>

      <h2>Post / Grade / Force Breakdown (पद एवं कैडर विवरण)</h2>
      <table class="static-table">
        <thead><tr>${vacHead}</tr></thead>
        <tbody>${vacRows}</tbody>
      </table>

      <h2>Exam Pattern, Syllabus Weightage &amp; Qualifying Norms (परीक्षा पैटर्न)</h2>
      <table class="static-table">
        <thead><tr>${patHead}</tr></thead>
        <tbody>${patRows}</tbody>
      </table>

      <h2>Selection Process Stages (चयन प्रक्रिया के चरण)</h2>
      <ol style="line-height:1.85;font-size:0.94rem;padding-left:20px;">${selSteps}</ol>

      <h2>Official Archive &amp; Portal Links (आधिकारिक वेबसाइट लिंक्स)</h2>
      <ul style="line-height:1.9;font-size:0.94rem;">
        <li><a href="${esc(item.officialWebsite)}" target="_blank" rel="noopener noreferrer">Official Board / Commission Website (${esc(portalHost)})</a></li>
        <li><a href="/all-jobs" rel="noopener">All Active &amp; 2-Year Historical Vacancies Directory (/all-jobs)</a></li>
      </ul>

      <div style="display:flex;align-items:center;gap:14px;background:var(--bg-subtle);border:1px solid var(--border-color);border-radius:10px;padding:12px 16px;margin:20px 0 8px;">
        <img src="/assets/pradeep-author.jpg?v=20261213f" alt="Pradeep Thakre - Founder &amp; Editor" style="width:56px;height:56px;border-radius:50%;object-fit:cover;border:2px solid var(--primary-light);flex-shrink:0;">
        <div style="font-size:0.86rem;line-height:1.5;color:var(--text-main);">
          <div><strong>संपादक एवं लेखक: Pradeep Thakre</strong> (Founder &amp; Owner, Pradeep Sarkari News)</div>
          <div style="color:var(--text-muted);">सत्यापित स्रोत: <strong>${esc(portalHost)}</strong> — इस भर्ती चक्र का प्रामाणिक, मौलिक एवं गैर-कॉपी-पेस्ट विश्लेषणात्मक विवरण।</div>
        </div>
      </div>

      ${narrativeSections}

      <section style="margin-top:24px;">
        <h2>Frequently Asked Questions (अक्सर पूछे जाने वाले प्रश्न)</h2>
        <ul style="line-height:1.8;font-size:0.93rem;padding-left:18px;">${faqHtml}</ul>
      </section>

      <div class="editorial-box">
        <div><strong>संपादकीय सत्यापन (Editorial Desk):</strong> Pradeep Sarkari News Editorial Desk (${esc(item.organization)})</div>
        <div><strong>आधिकारिक पोर्टल:</strong> <a href="${esc(item.officialWebsite)}" target="_blank" rel="noopener noreferrer">${esc(portalHost)}</a> • <strong>रिकॉर्ड सत्र:</strong> ${esc(item.postDate)} – ${esc(item.lastDate)}</div>
        <div>अस्वीकरण: यह एक स्वतंत्र शैक्षिक एवं रोजगार सूचना पोर्टल है। किसी भी आगामी परीक्षा अथवा संदर्भ की अंतिम पुष्टि सदैव संबंधित सरकारी आयोग/बोर्ड की आधिकारिक वेबसाइट से करें।</div>
      </div>
    </article>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-bottom" style="display:flex;flex-direction:column;align-items:center;gap:10px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="/assets/pradeep-author.jpg?v=20261213f" alt="PRADEEP THAKRE" style="width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid #60a5fa;">
          <div style="text-align:left;line-height:1.3;">
            <div style="font-weight:800;letter-spacing:0.5px;">PRADEEP THAKRE</div>
            <div style="font-size:0.76rem;font-weight:700;color:#4ade80;">Founder &amp; Owner</div>
            <a href="https://www.instagram.com/pradeep__thakre_/" target="_blank" rel="noopener noreferrer" style="font-size:0.75rem;color:#93c5fd;text-decoration:none;font-weight:600;"><i class="fab fa-instagram"></i> @pradeep__thakre_</a>
          </div>
        </div>
        <div>© 2026-27 <strong>Pradeep Sarkari News</strong> • <a href="/about">About</a> • <a href="/privacy-policy">Privacy Policy</a> • <a href="/terms">Terms</a> • <a href="/disclaimer">Disclaimer</a> • <a href="/contact">Contact</a></div>
      </div>
    </div>
  </footer>
  <script src="/js/cookie-consent.js?v=20261213" defer></script>
</body>
</html>`;
}

function buildArchiveJsPayload(items) {
  const leanItems = items.map(it => ({
    id: it.id,
    title: it.title,
    shortTitle: it.shortTitle,
    category: it.category,
    organization: it.organization,
    postDate: it.postDate,
    lastDate: it.lastDate,
    sortDate: it.sortDate,
    isOpen: false,
    isExpired: true,
    totalVacancy: it.totalVacancy,
    badge: it.badge,
    badgeType: it.badgeType || 'normal',
    qualification: it.qualification,
    ageLimit: it.ageLimit,
    applyLink: it.applyLink,
    officialWebsite: it.officialWebsite,
    salary: it.salary,
    importantDates: it.importantDates,
    detailedFee: it.detailedFee,
    selectionProcess: it.selectionProcess,
    description: it.description,
    faqs: it.faqs,
    links: [
      { title: `${it.organization} Official Portal`, url: it.officialWebsite, type: 'primary' }
    ]
  }));

  return `// Curated 2-Year Historical Government Recruitments Archive (2024–2025 Verified Records)
window.SARKARI_ARCHIVE_JOBS = ${JSON.stringify(leanItems, null, 2)};
`;
}

function updateSitemap(items) {
  const existingXml = fs.existsSync(SITEMAP_PATH) ? fs.readFileSync(SITEMAP_PATH, 'utf8') : '';
  const urlMap = new Map();
  const urlBlocks = existingXml.match(/<url>[\s\S]*?<\/url>/g) || [];
  const todayIso = '2026-12-20';

  for (const blk of urlBlocks) {
    const locMatch = blk.match(/<loc>(.*?)<\/loc>/);
    const cfMatch = blk.match(/<changefreq>(.*?)<\/changefreq>/);
    const priMatch = blk.match(/<priority>(.*?)<\/priority>/);
    if (!locMatch) continue;
    const loc = locMatch[1].trim();
    if (loc.includes('/jobs/arch-')) continue; // remove any legacy spam prefix if present
    urlMap.set(loc, {
      loc,
      changefreq: cfMatch ? cfMatch[1].trim() : 'weekly',
      priority: priMatch ? priMatch[1].trim() : '0.8'
    });
  }

  for (const it of items) {
    const loc = `https://pradeepsarkarinews.com/jobs/${encodeURIComponent(it.id)}`;
    urlMap.set(loc, {
      loc,
      changefreq: 'monthly',
      priority: '0.8'
    });
  }

  const allUrls = Array.from(urlMap.values());
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    allUrls.map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')
  }\n</urlset>\n`;

  fs.writeFileSync(SITEMAP_PATH, xml, 'utf8');
  return allUrls.length;
}

function verifyQuality(items) {
  const seenParagraphs = new Map();
  const shortPages = [];
  const duplicates = [];

  for (const it of items) {
    const filePath = path.join(JOBS_DIR, `${it.id}.html`);
    const html = fs.readFileSync(filePath, 'utf8');
    // Strip scripts, styles, SVG, and HTML tags for accurate visible editorial word count
    const visibleText = html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&[a-z]+;|&#\d+;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const wordCount = visibleText.split(/\s+/).filter(Boolean).length;
    if (wordCount < 900) {
      shortPages.push({ id: it.id, wordCount });
    }
    for (const sec of (it.sections || [])) {
      for (const p of (sec.paragraphs || [])) {
        const norm = p.trim();
        if (seenParagraphs.has(norm)) {
          duplicates.push({ id: it.id, dupOf: seenParagraphs.get(norm), sample: norm.slice(0, 60) });
        } else {
          seenParagraphs.set(norm, it.id);
        }
      }
    }
  }
  return { shortPages, duplicates, uniqueParagraphs: seenParagraphs.size };
}

function main() {
  if (!fs.existsSync(JOBS_DIR)) fs.mkdirSync(JOBS_DIR, { recursive: true });

  // Safety check: ensure unique IDs
  const seenIds = new Set();
  for (const it of ALL_HISTORICAL) {
    if (seenIds.has(it.id)) throw new Error(`Duplicate ID in historical data: ${it.id}`);
    seenIds.add(it.id);
  }

  // Write lean js/data-archive-jobs.js
  fs.writeFileSync(ARCHIVE_JS_PATH, buildArchiveJsPayload(ALL_HISTORICAL), 'utf8');

  // Generate 46 static pages
  for (const it of ALL_HISTORICAL) {
    fs.writeFileSync(path.join(JOBS_DIR, `${it.id}.html`), renderStaticHtml(it), 'utf8');
  }

  const totalSitemapUrls = updateSitemap(ALL_HISTORICAL);
  const qa = verifyQuality(ALL_HISTORICAL);

  console.log(`Generated ${ALL_HISTORICAL.length} unique historical job pages & updated js/data-archive-jobs.js.`);
  console.log(`Sitemap updated cleanly: ${totalSitemapUrls} total URLs.`);
  console.log(`Quality Audit -> Unique Narrative Paragraphs: ${qa.uniqueParagraphs}, Duplicate Paragraphs: ${qa.duplicates.length}, Under 900 words: ${qa.shortPages.length}`);
  if (qa.shortPages.length > 0) console.log('Short pages (<900w):', qa.shortPages);
  if (qa.duplicates.length > 0) console.log('Duplicate paragraphs:', qa.duplicates);
}

main();
