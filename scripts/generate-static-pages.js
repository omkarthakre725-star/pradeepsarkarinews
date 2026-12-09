/**
 * Pradeep Sarkari News - Static Job Pages & Sitemap Generator
 * Generates crawler-friendly, pre-rendered HTML pages under /jobs/<id>.html
 * for all curated entries in SARKARI_DATA and updates sitemap.xml.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT_DIR = path.resolve(__dirname, '..');
const JOBS_DIR = path.join(ROOT_DIR, 'jobs');
const SITEMAP_PATH = path.join(ROOT_DIR, 'sitemap.xml');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadSarkariData() {
  const ctx = {};
  const code = [
    fs.readFileSync(path.join(ROOT_DIR, 'js', 'data.js'), 'utf8'),
    fs.readFileSync(path.join(ROOT_DIR, 'js', 'data-latest-jobs.js'), 'utf8'),
    fs.readFileSync(path.join(ROOT_DIR, 'js', 'data-admit-cards.js'), 'utf8'),
    fs.readFileSync(path.join(ROOT_DIR, 'js', 'data-results.js'), 'utf8'),
    ';this.SARKARI_DATA = SARKARI_DATA; this._getManualItems = getManualItems;'
  ].join('\n');
  vm.runInNewContext(code, ctx);
  const all = ctx._getManualItems();
  const seen = new Set();
  return all.filter(it => {
    if (!it || !it.id || it.category === 'notifications' || String(it.id).startsWith('psn-')) return false;
    if (seen.has(it.id)) return false;
    seen.add(it.id);
    return true;
  });
}

function renderJobPageHtml(item) {
  const id = item.id;
  const title = item.title || item.shortTitle || 'Recruitment Details';
  const org = item.organization || 'Government Recruitment Board';
  const postDate = item.postDate || 'Latest';
  const lastDate = item.lastDate || 'Check Official Notice';
  const totalVacancy = item.totalVacancy || 'Check Official Notification';
  const qual = item.qualification || 'Refer to official notification';
  const age = item.ageLimit || 'As per official rules';
  const applyUrl = item.applyLink || (item.links && item.links[0] && item.links[0].url) || item.officialWebsite || 'https://india.gov.in';
  const officialUrl = item.officialWebsite || applyUrl;
  const pageUrl = `https://pradeepsarkarinews.com/jobs/${encodeURIComponent(id)}`;
  const desc = item.description || `${title} — ${org}. Check Official Notification, Last Date (${lastDate}), Eligibility, Application Fee & Direct Official Portal Link on Pradeep Sarkari News.`;

  let portalHost = officialUrl;
  try { portalHost = new URL(officialUrl).hostname.replace(/^www\./, ''); } catch (e) {}

  const datesHtml = Array.isArray(item.importantDates) && item.importantDates.length > 0
    ? item.importantDates.map(d => `<tr><td><strong>${escapeHtml(d.label)}</strong></td><td>${escapeHtml(d.value)}</td></tr>`).join('')
    : `<tr><td><strong>Post / Update Date</strong></td><td>${escapeHtml(postDate)}</td></tr><tr><td><strong>Last Date / Schedule</strong></td><td>${escapeHtml(lastDate)}</td></tr>`;

  const feeRows = Array.isArray(item.detailedFee) && item.detailedFee.length > 0
    ? item.detailedFee.map(f => `<tr><td><strong>${escapeHtml(f.category)}</strong></td><td>${escapeHtml(f.fee)}</td><td>${escapeHtml(f.note || '')}</td></tr>`).join('')
    : `<tr><td><strong>General / OBC / EWS</strong></td><td>${escapeHtml((item.applicationFee && item.applicationFee.genObc) || 'Check Official Notice')}</td><td>Official Portal</td></tr>
       <tr><td><strong>SC / ST / PwD</strong></td><td>${escapeHtml((item.applicationFee && item.applicationFee.scStPh) || 'Check Official Notice')}</td><td>As per Govt Rules</td></tr>`;

  const selHtml = Array.isArray(item.selectionProcess) && item.selectionProcess.length > 0
    ? `<h2>Selection Process (चयन प्रक्रिया)</h2><ol>${item.selectionProcess.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ol>`
    : '';

  const linksList = Array.isArray(item.links) && item.links.length > 0
    ? item.links
    : [{ title: 'Apply Online / Official Link', url: applyUrl }, { title: 'Official Website', url: officialUrl }];

  const linksHtml = linksList.map(l => `<li><a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.title)}</a></li>`).join('');

  const schemaJson = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://pradeepsarkarinews.com/" },
        { "@type": "ListItem", "position": 2, "name": item.shortTitle || title, "item": pageUrl }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": title,
      "description": desc,
      "author": { "@type": "Organization", "name": "Pradeep Sarkari News Editorial Desk" },
      "publisher": { "@type": "Organization", "name": "Pradeep Sarkari News", "url": "https://pradeepsarkarinews.com/" }
    }
  ]);

  return `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="google-adsense-account" content="ca-pub-1343125613058746">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1343125613058746" crossorigin="anonymous"></script>
  <title>${escapeHtml(title)} — Official Details | Pradeep Sarkari News</title>
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <meta name="description" content="${escapeHtml(desc)}">
  <link rel="canonical" href="${pageUrl}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(desc)}">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:image" content="https://pradeepsarkarinews.com/assets/icons/icon-512.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png">
  <link rel="stylesheet" href="/css/style.css?v=20261209">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <script type="application/ld+json">${schemaJson}</script>
  <style>
    .static-job-wrap { max-width: 960px; margin: 24px auto 48px; padding: 0 16px; }
    .static-job-card { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 14px; padding: 26px; box-shadow: var(--shadow-sm); }
    .static-job-card h1 { font-size: 1.55rem; font-weight: 900; color: var(--primary-dark); line-height: 1.35; margin: 0 0 10px; }
    .static-job-card h2 { font-size: 1.15rem; font-weight: 800; color: var(--primary-dark); margin: 24px 0 10px; border-left: 4px solid var(--primary-light); padding-left: 10px; }
    .static-job-meta { display: flex; flex-wrap: wrap; gap: 14px; font-size: 0.86rem; color: var(--text-muted); margin-bottom: 18px; }
    .static-table { width: 100%; border-collapse: collapse; margin: 10px 0 18px; font-size: 0.9rem; }
    .static-table th, .static-table td { border: 1px solid var(--border-color); padding: 10px 12px; text-align: left; }
    .static-table th { background: var(--bg-subtle); font-weight: 800; }
    .static-cta-row { display: flex; flex-wrap: wrap; gap: 12px; margin: 18px 0; }
    .static-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: 8px; font-weight: 800; text-decoration: none; color: #fff; background: #059669; }
    .static-btn.secondary { background: #1d4ed8; }
    .editorial-box { margin-top: 24px; background: var(--bg-subtle); border: 1px solid var(--border-color); border-left: 4px solid #2563eb; border-radius: 8px; padding: 14px; font-size: 0.84rem; color: var(--text-muted); line-height: 1.6; }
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
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a href="/" class="col-action-btn" style="background:var(--primary);color:#fff;padding:8px 14px;"><i class="fas fa-home"></i> Home</a>
        <a href="/job-details?id=${encodeURIComponent(id)}" class="col-action-btn" style="padding:8px 14px;"><i class="fas fa-tools"></i> Interactive Tools View</a>
      </div>
    </div>
  </header>

  <main class="static-job-wrap">
    <div class="static-job-card">
      <nav class="breadcrumb" style="margin-bottom:12px;">
        <a href="/">Home</a> <span>/</span> <span>${escapeHtml((item.category || 'RECRUITMENT').toUpperCase())}</span> <span>/</span> <span>${escapeHtml(item.shortTitle || title)}</span>
      </nav>
      <h1>${escapeHtml(title)}</h1>
      <div class="static-job-meta">
        <span><i class="fas fa-building"></i> ${escapeHtml(org)}</span>
        <span><i class="far fa-clock"></i> Post Date: ${escapeHtml(postDate)}</span>
        <span><i class="fas fa-calendar-check"></i> Last Date / Status: <strong>${escapeHtml(lastDate)}</strong></span>
        <span><i class="fas fa-users"></i> Total Posts: <strong>${escapeHtml(totalVacancy)}</strong></span>
      </div>

      <p style="font-size:0.96rem;line-height:1.8;color:var(--text-main);">${escapeHtml(desc)}</p>

      <div class="static-cta-row">
        <a href="${escapeHtml(applyUrl)}" target="_blank" rel="noopener noreferrer" class="static-btn"><i class="fas fa-external-link-alt"></i> Official Apply / Portal Link</a>
        <a href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer" class="static-btn secondary"><i class="fas fa-globe"></i> Official Website (${escapeHtml(portalHost)})</a>
      </div>

      <h2>Important Dates &amp; Schedule (महत्वपूर्ण तिथियां)</h2>
      <table class="static-table"><tbody>${datesHtml}</tbody></table>

      <h2>Eligibility, Qualification &amp; Age Limit (पात्रता एवं आयु सीमा)</h2>
      <table class="static-table">
        <tbody>
          <tr><td><strong>Qualification (शैक्षणिक योग्यता)</strong></td><td>${escapeHtml(qual)}</td></tr>
          <tr><td><strong>Age Limit (आयु सीमा)</strong></td><td>${escapeHtml(age)}</td></tr>
          <tr><td><strong>Total Vacancies / Scope</strong></td><td>${escapeHtml(totalVacancy)}</td></tr>
        </tbody>
      </table>

      <h2>Official Application Fee (आवेदन शुल्क)</h2>
      <table class="static-table">
        <thead><tr><th>Category</th><th>Official Fee</th><th>Notes</th></tr></thead>
        <tbody>${feeRows}</tbody>
      </table>

      ${selHtml}

      <h2>Important Official Links (महत्वपूर्ण आधिकारिक लिंक्स)</h2>
      <ul style="line-height:1.9;font-size:0.94rem;">${linksHtml}</ul>

      <div class="editorial-box">
        <div><strong>संपादकीय समीक्षा (Editorial Review):</strong> Pradeep Sarkari News Editorial Desk</div>
        <div><strong>आधिकारिक स्रोत (Official Source):</strong> <a href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(portalHost)}</a> • <strong>प्रकाशित तिथि:</strong> ${escapeHtml(postDate)}</div>
        <div>अस्वीकरण: यह एक स्वतंत्र शैक्षिक सूचना पोर्टल है। किसी भी आवेदन या शुल्क भुगतान से पूर्व विभाग की आधिकारिक वेबसाइट पर मूल विज्ञापन अवश्य देखें।</div>
      </div>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026-27 <strong>Pradeep Sarkari News</strong> • <a href="/about">About</a> • <a href="/privacy-policy">Privacy Policy</a> • <a href="/terms">Terms</a> • <a href="/disclaimer">Disclaimer</a> • <a href="/contact">Contact</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

function run() {
  if (!fs.existsSync(JOBS_DIR)) fs.mkdirSync(JOBS_DIR, { recursive: true });
  const items = loadSarkariData();
  for (const item of items) {
    fs.writeFileSync(path.join(JOBS_DIR, `${item.id}.html`), renderJobPageHtml(item), 'utf8');
  }

  const todayIso = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
  const staticPages = [
    { loc: 'https://pradeepsarkarinews.com/', changefreq: 'daily', priority: '1.0' },
    { loc: 'https://pradeepsarkarinews.com/cpct-exam', changefreq: 'weekly', priority: '0.9' },
    { loc: 'https://pradeepsarkarinews.com/cpct-typing', changefreq: 'weekly', priority: '0.9' },
    { loc: 'https://pradeepsarkarinews.com/exam-calendar', changefreq: 'weekly', priority: '0.8' },
    { loc: 'https://pradeepsarkarinews.com/about', changefreq: 'monthly', priority: '0.7' },
    { loc: 'https://pradeepsarkarinews.com/contact', changefreq: 'monthly', priority: '0.7' },
    { loc: 'https://pradeepsarkarinews.com/privacy-policy', changefreq: 'monthly', priority: '0.6' },
    { loc: 'https://pradeepsarkarinews.com/terms', changefreq: 'monthly', priority: '0.6' },
    { loc: 'https://pradeepsarkarinews.com/disclaimer', changefreq: 'monthly', priority: '0.6' }
  ];
  const jobUrls = items.map(it => ({
    loc: `https://pradeepsarkarinews.com/jobs/${encodeURIComponent(it.id)}`,
    changefreq: 'daily',
    priority: '0.9'
  }));
  const allUrls = [...staticPages, ...jobUrls];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    allUrls.map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')
  }\n</urlset>\n`;
  fs.writeFileSync(SITEMAP_PATH, xml, 'utf8');
  console.log(`Generated ${items.length} static job pages in /jobs/ and updated sitemap.xml (${allUrls.length} URLs).`);
}

run();
