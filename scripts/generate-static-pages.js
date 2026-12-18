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
    ';this.SARKARI_DATA = SARKARI_DATA; this._getManualItems = (typeof getAllItems === "function") ? getAllItems : function(){ return []; };'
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
  const officialUrl = item.officialWebsite || item.applyLink || 'https://india.gov.in';
  let applyUrl = item.applyLink || (item.links && item.links.find(l => /apply|आवेदन|registration|online/i.test(l.title || ''))?.url) || (item.links && item.links[0] && item.links[0].url) || officialUrl;
  if (!applyUrl || applyUrl === officialUrl) {
    const aSrc = (officialUrl + ' ' + applyUrl + ' ' + title).toLowerCase();
    if (aSrc.includes('ssc.gov.in') || aSrc.includes('ssc ')) applyUrl = 'https://ssc.gov.in/login';
    else if (aSrc.includes('upsc.gov.in') || aSrc.includes('upsconline') || aSrc.includes('upsc ')) applyUrl = 'https://upsconline.nic.in';
    else if (aSrc.includes('indianrailways.gov.in') || aSrc.includes('rrbapply') || aSrc.includes('rrb')) applyUrl = 'https://www.rrbapply.gov.in';
    else if (aSrc.includes('ibps')) applyUrl = 'https://ibpsonline.ibps.in';
    else if (aSrc.includes('ugc net') || aSrc.includes('ugcnet')) applyUrl = 'https://ugcnet.nta.ac.in/';
    else if (aSrc.includes('csir')) applyUrl = 'https://csirnet.nta.ac.in/';
    else if (aSrc.includes('nta.nic.in')) applyUrl = 'https://www.nta.ac.in/';
    else if (aSrc.includes('esb.mp.gov.in') || aSrc.includes('mpesb')) applyUrl = 'https://esb.mp.gov.in/e_default.html';
    else if (aSrc.includes('rajasthan.gov.in')) applyUrl = 'https://sso.rajasthan.gov.in';
    else if (aSrc.includes('bsf.gov.in')) applyUrl = 'https://rectt.bsf.gov.in';
    else if (aSrc.includes('upsssc')) applyUrl = 'https://upsssc.gov.in/AllNotifications.aspx';
    else if (aSrc.includes('uppsc')) applyUrl = 'https://uppsc.up.nic.in/CandidatePages/Notifications.aspx';
  }
  let admitUrl = item.admitCardLink || (item.links && item.links.find(l => /admit|एडमिट|city|hall/i.test(l.title || ''))?.url) || '';
  if (!admitUrl || admitUrl === officialUrl || admitUrl === applyUrl) {
    const hostSrc = (officialUrl + ' ' + applyUrl + ' ' + title).toLowerCase();
    if (hostSrc.includes('ugc net') || hostSrc.includes('ugcnet')) admitUrl = 'https://examinationservices.nic.in/AdmitCardServicex27/Admitcardview/Login?enc=LH/Iqy2lIvm6yfwjd7BOsFwajUDamFOqMZTiUcfMqmg=';
    else if (hostSrc.includes('csir')) admitUrl = 'https://csirnet.nta.ac.in/';
    else if (hostSrc.includes('nta.nic.in')) admitUrl = 'https://www.nta.ac.in/';
    else if (hostSrc.includes('ssc.gov.in') || hostSrc.includes('ssc ')) admitUrl = 'https://ssc.gov.in/login';
    else if (hostSrc.includes('upsc.gov.in') || hostSrc.includes('upsconline') || hostSrc.includes('upsc ')) admitUrl = 'https://upsconline.nic.in';
    else if (hostSrc.includes('uppsc')) admitUrl = 'https://uppsc.up.nic.in/CandidatePages/AdmitCard/AdmitCard.aspx';
    else if (hostSrc.includes('upsssc')) admitUrl = 'https://upsssc.gov.in/Online_App/AdmitCard.aspx';
    else if (hostSrc.includes('ibps')) admitUrl = 'https://ibpsonline.ibps.in';
    else if (hostSrc.includes('esb.mp.gov.in') || hostSrc.includes('mpesb')) admitUrl = 'https://esb.mp.gov.in/e_default.html';
    else if (hostSrc.includes('bseh.org.in') || hostSrc.includes('htet')) admitUrl = 'https://htet.eapplynow.com';
    else if (hostSrc.includes('rajasthan.gov.in')) admitUrl = 'https://sso.rajasthan.gov.in';
    else if (hostSrc.includes('bsf.gov.in')) admitUrl = 'https://rectt.bsf.gov.in';
    else if (hostSrc.includes('indianrailways.gov.in') || hostSrc.includes('rrbapply') || hostSrc.includes('rrb')) admitUrl = 'https://www.rrbapply.gov.in';
    else admitUrl = applyUrl;
  }
  const pageUrl = `https://pradeepsarkarinews.com/jobs/${encodeURIComponent(id)}`;
  let portalHost = officialUrl;
  try { portalHost = new URL(officialUrl).hostname.replace(/^www\./, ''); } catch (e) {}
  const desc = item.description || `${title} — ${org}. Check Official Notification, Last Date (${lastDate}), Eligibility, Application Fee & Direct Official Portal Link on Pradeep Sarkari News.`;
  const seoSnippet = `${item.shortTitle || title} (${totalVacancy}, ${lastDate}). Official Notification, Eligibility & Direct Link at ${portalHost}.`;
  const metaDesc = seoSnippet.length > 160 ? seoSnippet.slice(0, 157) + '...' : seoSnippet;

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

  const uniqueGuide = uniqueGuideHtml(item, portalHost, title, org, postDate, lastDate, totalVacancy, qual, age, catLabelFor(item.category));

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
      "author": { "@type": "Person", "name": "Pradeep Thakre", "url": "https://pradeepsarkarinews.com/about" },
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
  <title>${escapeHtml(item.shortTitle || title)} – Direct Link &amp; Notification | Pradeep Sarkari News</title>
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <meta name="description" content="${escapeHtml(metaDesc)}">
  <meta name="keywords" content="${escapeHtml(item.shortTitle || title)}, ${escapeHtml(org)}, Sarkari Result, Pradeep Sarkari News, Official Direct Link">
  <meta name="author" content="Pradeep Thakre">
  <link rel="canonical" href="${pageUrl}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtml(item.shortTitle || title)} – Direct Link">
  <meta property="og:description" content="${escapeHtml(metaDesc)}">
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
      <nav style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
        <a href="/" class="col-action-btn" style="background:var(--primary);color:#fff;padding:8px 14px;"><i class="fas fa-home"></i> Home</a>
        <a href="/about" class="col-action-btn" style="padding:8px 14px;">About</a>
        <a href="/privacy-policy" class="col-action-btn" style="padding:8px 14px;">Privacy</a>
        <a href="/contact" class="col-action-btn" style="padding:8px 14px;">Contact</a>
        <a href="/all-jobs" class="col-action-btn" style="padding:8px 14px;"><i class="fas fa-list"></i> All Jobs</a>
      </nav>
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
        <a href="${escapeHtml(applyUrl)}" target="_blank" rel="noopener noreferrer" class="static-btn"><i class="fas fa-external-link-alt"></i> ${item.category === 'admit-card' ? 'Download Admit Card (Direct Portal)' : 'Official Apply / Portal Link'}</a>
        <a href="${escapeHtml(admitUrl)}" target="_blank" rel="noopener noreferrer" class="static-btn secondary"><i class="fas fa-id-card"></i> Direct Admit Card / Login Portal</a>
        <a href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer" class="static-btn secondary" style="background:#475569;"><i class="fas fa-globe"></i> Official Website (${escapeHtml(portalHost)})</a>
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

      ${uniqueGuide}

      <div class="editorial-box">
        <div><strong>संपादकीय समीक्षा (Editorial Review):</strong> Pradeep Sarkari News Editorial Desk</div>
        <div><strong>आधिकारिक स्रोत (Official Source):</strong> <a href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(portalHost)}</a> • <strong>प्रकाशित तिथि:</strong> ${escapeHtml(postDate)}</div>
        <div>अस्वीकरण: यह एक स्वतंत्र शैक्षिक सूचना पोर्टल है। किसी भी आवेदन या शुल्क भुगतान से पूर्व विभाग की आधिकारिक वेबसाइट पर मूल विज्ञापन अवश्य देखें।</div>
      </div>
    </div>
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

function catLabelFor(cat) {
  const map = {
    'admit-card': 'Admit Card / City Slip',
    'results': 'Result / Merit List',
    'answer-key': 'Answer Key',
    'scholarship': 'Scholarship',
    'admission': 'Admission',
    'syllabus': 'Syllabus',
    'iti': 'ITI / Apprentice',
    'latest-jobs': 'Online Application'
  };
  return map[cat] || 'Official Update';
}

function hashId(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function uniqueGuideHtml(item, portalHost, title, org, postDate, lastDate, totalVacancy, qual, age, catLabel) {
  const cat = item.category || 'latest-jobs';
  const variant = hashId(String(item.id || title)) % 4;
  const selSteps = Array.isArray(item.selectionProcess) && item.selectionProcess.length > 0
    ? item.selectionProcess.join(' → ')
    : 'लिखित परीक्षा / मेरिट सूची एवं दस्तावेज़ सत्यापन (आधिकारिक नियमों के अनुसार)';

  const introVariants = [
    `<p><strong>${escapeHtml(org)}</strong> की ओर से <strong>${escapeHtml(title)}</strong> से जुड़ी आधिकारिक सूचना <strong>${escapeHtml(postDate)}</strong> को अपडेट की गई है। इस ${escapeHtml(catLabel)} प्रक्रिया के अंतर्गत मुख्य समय-सीमा <strong>${escapeHtml(lastDate)}</strong> निर्धारित है और सभी विवरण <strong>${escapeHtml(portalHost)}</strong> पर उपलब्ध हैं।</p>`,
    `<p>सरकारी परीक्षा एवं भर्ती की तैयारी कर रहे अभ्यर्थियों के लिए <strong>${escapeHtml(title)}</strong> (${escapeHtml(org)}) एक महत्वपूर्ण अपडेट है। ${escapeHtml(postDate)} को सत्यापित इस सूचना के अनुसार कुल पद/दायरा <strong>${escapeHtml(totalVacancy)}</strong> है तथा अंतिम तिथि/स्थिति <strong>${escapeHtml(lastDate)}</strong> है।</p>`,
    `<p><strong>${escapeHtml(title)}</strong> के संबंध में <strong>${escapeHtml(org)}</strong> ने अपने आधिकारिक पोर्टल <strong>${escapeHtml(portalHost)}</strong> पर नवीनतम निर्देश जारी किए हैं। यह जानकारी ${escapeHtml(postDate)} को क्रॉस-चेक की गई है और इसकी प्रमुख तिथि <strong>${escapeHtml(lastDate)}</strong> है।</p>`,
    `<p>यदि आप <strong>${escapeHtml(org)}</strong> की <strong>${escapeHtml(title)}</strong> प्रक्रिया में शामिल हो रहे हैं, तो ध्यान दें कि पात्रता <strong>${escapeHtml(qual)}</strong> और आयु सीमा <strong>${escapeHtml(age)}</strong> तय की गई है। आधिकारिक पोर्टल <strong>${escapeHtml(portalHost)}</strong> पर ${escapeHtml(lastDate)} से पहले अपनी प्रक्रिया पूरी करें।</p>`
  ];

  let catBody = '';
  if (cat === 'admit-card') {
    catBody = `<p>प्रवेश पत्र या एग्जाम सिटी स्लिप डाउनलोड करने के लिए केवल <strong>${escapeHtml(portalHost)}</strong> के आधिकारिक लॉगिन पेज का उपयोग करें। परीक्षा केंद्र पर प्रिंटेड ई-एडमिट कार्ड के साथ मूल फोटो पहचान पत्र (आधार कार्ड, पैन कार्ड या वोटर आईडी) और दो पासपोर्ट साइज फोटो ले जाना अनिवार्य होता है।</p>
      <p>यदि लॉगिन करते समय पासवर्ड या रजिस्ट्रेशन नंबर भूल गए हैं, तो पोर्टल पर मौजूद "Forgot Registration/Password" विकल्प से ईमेल या मोबाइल OTP के जरिए पुनः प्राप्त करें। परीक्षा के बाद आंसर-की और रिजल्ट देखने के लिए अपना रोल नंबर सुरक्षित रखें।</p>`;
  } else if (cat === 'results') {
    catBody = `<p>परिणाम और मेरिट सूची केवल <strong>${escapeHtml(portalHost)}</strong> पर रोल नंबर या पंजीकरण संख्या के माध्यम से जाँची जा सकती है। स्कोरकार्ड डाउनलोड करने के बाद अपने प्राप्तांक, श्रेणी-वार कट-ऑफ और अगले चरण (${escapeHtml(selSteps)}) की तिथियों का मिलान अवश्य करें।</p>
      <p>चयनित अभ्यर्थियों को दस्तावेज़ सत्यापन (DV) के समय 10वीं/12वीं/स्नातक अंकसूची, जाति/EWS प्रमाणपत्र, निवास प्रमाणपत्र और पहचान पत्र की मूल प्रतियां प्रस्तुत करनी होती हैं। किसी अनधिकृत ऐप या सोशल मीडिया लिंक पर भरोसा न करें।</p>`;
  } else if (cat === 'answer-key') {
    catBody = `<p>प्रोविजनल उत्तर कुंजी <strong>${escapeHtml(portalHost)}</strong> पर जारी होने के बाद अभ्यर्थी अपने प्रश्नपत्र सेट और रिस्पॉन्स शीट का मिलान कर सकते हैं। किसी प्रश्न पर आपत्ति दर्ज करने के लिए <strong>${escapeHtml(lastDate)}</strong> तक निर्धारित शुल्क के साथ ऑनलाइन चैलेंज सबमिट किया जा सकता है।</p>
      <p>विशेषज्ञ समिति द्वारा सभी आपत्तियों की समीक्षा के बाद अंतिम उत्तर कुंजी (Final Answer Key) जारी की जाती है, जिसके आधार पर मुख्य परिणाम तैयार होता है।</p>`;
  } else if (cat === 'scholarship' || cat === 'admission') {
    catBody = `<p>छात्रवृत्ति एवं प्रवेश प्रक्रिया के लिए आवश्यक दस्तावेज़ जैसे आय प्रमाणपत्र, जाति प्रमाणपत्र, पिछली कक्षा की अंकसूची और आधार-लिंक्ड बैंक खाता विवरण पहले से तैयार रखें। आवेदन केवल <strong>${escapeHtml(portalHost)}</strong> पर ही सबमिट करें और अंतिम प्रिंटआउट सुरक्षित रखें।</p>`;
  } else {
    catBody = `<p>आवेदन करते समय अभ्यर्थी का नाम, पिता/माता का नाम और जन्मतिथि 10वीं की अंकसूची के अनुसार ही भरें। पासपोर्ट साइज फोटो, हस्ताक्षर और शैक्षणिक प्रमाणपत्र (<strong>${escapeHtml(qual)}</strong>) निर्धारित साइज व फॉर्मेट में अपलोड करें। चयन प्रक्रिया में सामान्यतः ${escapeHtml(selSteps)} शामिल रहते हैं।</p>
      <p>शुल्क का भुगतान केवल आधिकारिक पेमेंट गेटवे के माध्यम से करें और ट्रांजेक्शन रसीद तथा फाइनल सबमिटेड फॉर्म का प्रिंटआउट भविष्य के संदर्भ के लिए सुरक्षित रखें।</p>`;
  }

  return `<h2>${escapeHtml(title)} — संपादकीय विश्लेषण एवं मार्गदर्शिका (${escapeHtml(catLabel)})</h2>
      <div style="display:flex;align-items:center;gap:14px;background:var(--bg-subtle);border:1px solid var(--border-color);border-radius:10px;padding:12px 16px;margin:12px 0 16px;">
        <img src="/assets/pradeep-author.jpg?v=20261213f" alt="Pradeep Thakre - Founder &amp; Chief Editor" style="width:56px;height:56px;border-radius:50%;object-fit:cover;border:2px solid var(--primary-light);flex-shrink:0;">
        <div style="font-size:0.86rem;line-height:1.5;color:var(--text-main);">
          <div><strong>लेखक एवं संपादक: Pradeep Thakre</strong> (Founder, Pradeep Sarkari News)</div>
          <div style="color:var(--text-muted);">यह संपादकीय विश्लेषण आधिकारिक पोर्टल <strong>${escapeHtml(portalHost)}</strong> से स्वयं सत्यापित करके मौलिक रूप से लिखा गया है।</div>
        </div>
      </div>
      <div style="font-size:0.94rem;line-height:1.85;color:var(--text-main);">
        ${introVariants[variant]}
        ${catBody}
        <h3>आवश्यक दस्तावेज़ एवं तैयारी बिंदु</h3>
        <ul>
          <li><strong>शैक्षणिक एवं पहचान प्रमाण:</strong> ${escapeHtml(qual)} से संबंधित प्रमाणपत्र, आधार/पैन कार्ड और हालिया रंगीन फोटो।</li>
          <li><strong>आयु एवं श्रेणी लाभ:</strong> निर्धारित आयु सीमा ${escapeHtml(age)} है; आरक्षित वर्ग के उम्मीदवारों के पास वैध जाति/EWS प्रमाणपत्र होना चाहिए।</li>
          <li><strong>आधिकारिक सत्यापन:</strong> किसी भी अपडेट की अंतिम पुष्टि सदैव <a href="https://${escapeHtml(portalHost)}" target="_blank" rel="noopener noreferrer">${escapeHtml(portalHost)}</a> पर जारी मूल PDF से करें।</li>
        </ul>
        <h3>${escapeHtml(title)} — अक्सर पूछे जाने वाले प्रश्न (FAQ)</h3>
        <ul>
          <li><strong>${escapeHtml(title)} किस विभाग द्वारा जारी किया गया है?</strong><br>यह अपडेट <strong>${escapeHtml(org)}</strong> से संबंधित है और इसकी आधिकारिक वेबसाइट <strong>${escapeHtml(portalHost)}</strong> है।</li>
          <li><strong>महत्वपूर्ण अंतिम तिथि / स्थिति क्या है?</strong><br>वर्तमान निर्धारित तिथि/स्थिति <strong>${escapeHtml(lastDate)}</strong> है।</li>
          <li><strong>चयन या आगामी चरण कैसे होगा?</strong><br>${escapeHtml(selSteps)}।</li>
          <li><strong>आवेदन शुल्क और आयु छूट के नियम क्या हैं?</strong><br>सामान्य, ओबीसी, ईडब्ल्यूएस तथा एससी/एसटी/पीडब्ल्यूडी वर्ग के लिए शुल्क व आयु छूट सरकारी नियमों के अनुसार <strong>${escapeHtml(portalHost)}</strong> पर जारी मूल अधिसूचना में निर्धारित है।</li>
        </ul>

        <h3>परीक्षा तैयारी की रणनीति एवं समय प्रबंधन (Preparation Strategy)</h3>
        <p><strong>${escapeHtml(org)}</strong> द्वारा आयोजित <strong>${escapeHtml(title)}</strong> की तैयारी के लिए सबसे पहले आधिकारिक पाठ्यक्रम (Syllabus) और पिछले वर्षों के प्रश्नपत्रों (PYQs) का गहन विश्लेषण करें। किसी भी प्रतियोगी परीक्षा में सफलता केवल अधिक पढ़ने से नहीं, बल्कि सही दिशा में नियमित अभ्यास और सटीकता (Accuracy) बनाए रखने से मिलती है। अपने दैनिक अध्ययन समय को मुख्य विषयों — सामान्य ज्ञान (GK/GS), तर्कशक्ति (Reasoning), गणित (Quantitative Aptitude) तथा हिंदी/अंग्रेजी भाषा — में बराबर विभाजित करें।</p>
        <p>प्रत्येक सप्ताह कम से कम दो पूर्ण मॉक टेस्ट (Full-Length Mock Test) हल करें और उसके बाद अपनी गलतियों का विश्लेषण जरूर करें। जिन टॉपिक्स में बार-बार अंक कट रहे हैं, उनके शॉर्ट नोट्स तैयार करें ताकि परीक्षा से एक सप्ताह पहले तेज़ी से रिवीजन किया जा सके। नकारात्मक अंकन (Negative Marking) वाले पेपर में केवल उन्हीं प्रश्नों को हल करें जिनमें आप कम से कम 80% तक आश्वस्त हों।</p>

        <h3>दस्तावेज़ सत्यापन व परीक्षा दिवस के आवश्यक निर्देश (DV &amp; Exam Day Guidelines)</h3>
        <p>ऑनलाइन आवेदन से लेकर अंतिम चयन तक दस्तावेजों की शुद्धता अत्यंत महत्वपूर्ण होती है। आवेदन करते समय अपना नाम, माता-पिता का नाम और जन्मतिथि 10वीं कक्षा की अंकसूची के अनुसार ही दर्ज करें। अपनी शैक्षणिक योग्यता (<strong>${escapeHtml(qual)}</strong>) से जुड़े सभी मूल प्रमाणपत्र, सेमेस्टर/वार्षिक मार्कशीट, जाति प्रमाणपत्र (OBC-NCL/SC/ST), ईडब्ल्यूएस (EWS) प्रमाणपत्र तथा निवास प्रमाणपत्र की स्पष्ट स्कैन कॉपी और मूल प्रतियां सुरक्षित रखें।</p>
        <p>परीक्षा केंद्र पर समय से कम से कम 60 मिनट पहले पहुंचें। अपने साथ प्रिंटेड ई-एडमिट कार्ड, मूल फोटो पहचान पत्र (आधार कार्ड, पैन कार्ड, ड्राइविंग लाइसेंस या पासपोर्ट) और दो हालिया पासपोर्ट साइज रंगीन फोटो अवश्य रखें। परीक्षा कक्ष में मोबाइल फोन, स्मार्टवॉच, ब्लूटूथ डिवाइस या किसी भी प्रकार की इलेक्ट्रॉनिक सामग्री ले जाना पूरी तरह वर्जित होता है।</p>

        <h3>वेतनमान, भत्ते एवं करियर ग्रोथ (Salary &amp; Career Prospects)</h3>
        <p><strong>${escapeHtml(org)}</strong> के अंतर्गत चयनित अभ्यर्थियों को भारत सरकार / राज्य सरकार के सातवें वेतन आयोग (7th Pay Commission) अथवा संबंधित पे-मैट्रिक्स लेवल के अनुसार आकर्षक मासिक वेतन प्रदान किया जाता है। मूल वेतन (Basic Pay) के साथ-साथ महंगाई भत्ता (DA), मकान किराया भत्ता (HRA), यात्रा भत्ता (TA) एवं चिकित्सा सुविधाएं भी नियमों के अनुसार देय होती हैं।</p>
        <p>सरकारी सेवा में स्थायित्व के साथ-साथ समयबद्ध पदोन्नति (Promotion) और विभागीय परीक्षाओं (LDCE) के माध्यम से उच्च पदों पर जाने के अवसर भी उपलब्ध रहते हैं। किसी भी प्रकार की भ्रामक खबर या अनधिकृत वेबसाइट से बचें और सभी आधिकारिक अपडेट के लिए नियमित रूप से <strong>${escapeHtml(portalHost)}</strong> तथा Pradeep Sarkari News पोर्टल देखते रहें।</p>
      </div>`;
}

function replaceBetween(html, startMarker, endMarker, inner) {
  const start = html.indexOf(startMarker);
  const end = html.indexOf(endMarker);
  if (start === -1 || end === -1 || end < start) return html;
  return html.slice(0, start + startMarker.length) + '\n' + inner + '\n            ' + html.slice(end);
}

function injectHomeLists(items) {
  const indexPath = path.join(ROOT_DIR, 'index.html');
  if (!fs.existsSync(indexPath)) return;
  let html = fs.readFileSync(indexPath, 'utf8');
  function lis(cat, n) {
    return items.filter(i => i.category === cat).slice(0, n).map(i => {
      const label = escapeHtml(i.shortTitle || i.title);
      const meta = escapeHtml(i.lastDate || i.postDate || i.organization || '');
      return `<li class="col-item"><span class="item-bullet">➤</span><div class="item-content"><a class="item-link" href="/jobs/${encodeURIComponent(i.id)}">${label}</a><div class="item-meta"><span>${meta}</span></div></div></li>`;
    }).join('\n            ');
  }
  html = replaceBetween(html, '<!-- STATIC_ADMIT_START -->', '<!-- STATIC_ADMIT_END -->', lis('admit-card', 12));
  html = replaceBetween(html, '<!-- STATIC_RESULTS_START -->', '<!-- STATIC_RESULTS_END -->', lis('results', 12));
  html = replaceBetween(html, '<!-- STATIC_JOBS_START -->', '<!-- STATIC_JOBS_END -->', lis('latest-jobs', 12));
  fs.writeFileSync(indexPath, html, 'utf8');
}

function run() {
  if (!fs.existsSync(JOBS_DIR)) fs.mkdirSync(JOBS_DIR, { recursive: true });
  const items = loadSarkariData();
  for (const item of items) {
    fs.writeFileSync(path.join(JOBS_DIR, `${item.id}.html`), renderJobPageHtml(item), 'utf8');
  }
  injectHomeLists(items);

  const todayIso = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
  const staticPages = [
    { loc: 'https://pradeepsarkarinews.com/', changefreq: 'daily', priority: '1.0' },
    { loc: 'https://pradeepsarkarinews.com/all-jobs', changefreq: 'daily', priority: '0.95' },
    { loc: 'https://pradeepsarkarinews.com/cpct-exam', changefreq: 'weekly', priority: '0.9' },
    { loc: 'https://pradeepsarkarinews.com/cpct-typing', changefreq: 'weekly', priority: '0.9' },
    { loc: 'https://pradeepsarkarinews.com/exam-calendar', changefreq: 'weekly', priority: '0.8' },
    { loc: 'https://pradeepsarkarinews.com/about', changefreq: 'monthly', priority: '0.7' },
    { loc: 'https://pradeepsarkarinews.com/contact', changefreq: 'monthly', priority: '0.7' },
    { loc: 'https://pradeepsarkarinews.com/privacy-policy', changefreq: 'monthly', priority: '0.6' },
    { loc: 'https://pradeepsarkarinews.com/terms', changefreq: 'monthly', priority: '0.6' },
    { loc: 'https://pradeepsarkarinews.com/disclaimer', changefreq: 'monthly', priority: '0.6' }
  ];
  const seenIds = new Set(items.map(it => it.id));
  const jobUrls = items.map(it => ({
    loc: `https://pradeepsarkarinews.com/jobs/${encodeURIComponent(it.id)}`,
    changefreq: 'daily',
    priority: '0.9'
  }));
  let liveUrls = [];
  const liveJsonPath = path.join(ROOT_DIR, 'live_updates.json');
  if (fs.existsSync(liveJsonPath)) {
    try {
      const liveData = JSON.parse(fs.readFileSync(liveJsonPath, 'utf8'));
      const liveArr = Array.isArray(liveData) ? liveData : (liveData.items || []);
      for (const x of liveArr.slice(0, 90)) {
        if (!x || !x.id || seenIds.has(x.id)) continue;
        seenIds.add(x.id);
        fs.writeFileSync(path.join(JOBS_DIR, `${x.id}.html`), renderJobPageHtml(x), 'utf8');
        liveUrls.push({
          loc: `https://pradeepsarkarinews.com/jobs/${encodeURIComponent(x.id)}`,
          changefreq: 'daily',
          priority: '0.8'
        });
      }
    } catch (e) {}
  }
  const allUrls = [...staticPages, ...jobUrls, ...liveUrls];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    allUrls.map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')
  }\n</urlset>\n`;
  fs.writeFileSync(SITEMAP_PATH, xml, 'utf8');
  console.log(`Generated ${items.length} static job pages in /jobs/ and updated sitemap.xml (${allUrls.length} URLs).`);
}

run();
