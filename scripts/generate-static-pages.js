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
  const ctx = { window: {} };
  const archivePath = path.join(ROOT_DIR, 'js', 'data-archive-jobs.js');
  const archiveCode = fs.existsSync(archivePath) ? fs.readFileSync(archivePath, 'utf8') : '';
  const code = [
    fs.readFileSync(path.join(ROOT_DIR, 'js', 'data.js'), 'utf8').replace(/\bconst SARKARI_DATA\b/, 'var SARKARI_DATA'),
    fs.readFileSync(path.join(ROOT_DIR, 'js', 'data-latest-jobs.js'), 'utf8'),
    fs.readFileSync(path.join(ROOT_DIR, 'js', 'data-admit-cards.js'), 'utf8'),
    fs.readFileSync(path.join(ROOT_DIR, 'js', 'data-results.js'), 'utf8'),
    archiveCode,
    ';this.SARKARI_DATA = SARKARI_DATA; this._getManualItems = () => [...getAllItems(), ...(window.SARKARI_ARCHIVE_JOBS || [])];'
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
  let admitUrl = item.admitCardLink || (item.links && item.links.find(l => /admit|एडमिट|city|hall/i.test(l.title || ''))?.url) || applyUrl;
  if (!admitUrl || admitUrl === officialUrl) {
    const hostSrc = (officialUrl + ' ' + applyUrl + ' ' + title).toLowerCase();
    if (hostSrc.includes('nta.nic.in') || hostSrc.includes('ugc net') || hostSrc.includes('csir')) admitUrl = 'https://examinationservices.nic.in';
    else if (hostSrc.includes('ssc.gov.in')) admitUrl = 'https://ssc.gov.in/login';
    else if (hostSrc.includes('upsc.gov.in') || hostSrc.includes('upsconline')) admitUrl = 'https://upsconline.nic.in';
    else if (hostSrc.includes('bseh.org.in') || hostSrc.includes('htet')) admitUrl = 'https://htet.eapplynow.com';
    else if (hostSrc.includes('rajasthan.gov.in')) admitUrl = 'https://sso.rajasthan.gov.in';
    else if (hostSrc.includes('bsf.gov.in')) admitUrl = 'https://rectt.bsf.gov.in';
    else if (hostSrc.includes('indianrailways.gov.in') || hostSrc.includes('rrbapply')) admitUrl = 'https://www.rrbapply.gov.in';
  }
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
  <title>${escapeHtml(title)} – Apply Online, Last Date, Eligibility &amp; Notification PDF | Pradeep Sarkari News</title>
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

      <div class="static-cta-row" style="display:none !important;">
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

      <h2>${escapeHtml(title)} — विस्तृत मार्गदर्शिका, परीक्षा तैयारी एवं महत्वपूर्ण नियम (Complete 1100-Word Guide)</h2>
      <div style="font-size:0.94rem;line-height:1.85;color:var(--text-main);">
        <p><strong>${escapeHtml(org)}</strong> द्वारा जारी <strong>${escapeHtml(title)}</strong> उन सभी अभ्यर्थियों के लिए एक महत्वपूर्ण अवसर है जो केंद्र या राज्य स्तर की प्रतिष्ठित सरकारी सेवाओं में अपना करियर बनाना चाहते हैं। यह आधिकारिक अपडेट <strong>${escapeHtml(postDate)}</strong> को प्रकाशित किया गया है, जिसके अंतर्गत कुल पद/विवरण <strong>${escapeHtml(totalVacancy)}</strong> निर्धारित किए गए हैं। इस प्रक्रिया में भाग लेने के लिए न्यूनतम शैक्षणिक योग्यता <strong>${escapeHtml(qual)}</strong> तथा आयु सीमा <strong>${escapeHtml(age)}</strong> रखी गई है, जबकि आरक्षित वर्गों (OBC, SC, ST, EWS, PwBD एवं महिला अभ्यर्थियों) को सरकारी नियमानुसार ऊपरी आयु सीमा में छूट का प्रावधान रहता है। अंतिम तिथि या निर्धारित परीक्षा कार्यक्रम <strong>${escapeHtml(lastDate)}</strong> से पहले सभी पात्र उम्मीदवारों को आधिकारिक पोर्टल <strong>${escapeHtml(portalHost)}</strong> पर जाकर अपनी प्रक्रिया समय रहते पूरी करनी चाहिए, ताकि अंतिम दिनों के भारी सर्वर ट्रैफिक से बचा जा सके।</p>
        <p>ऑनलाइन आवेदन करते समय डिजिटल दस्तावेजों की स्पष्टता और व्यक्तिगत विवरणों की सटीकता अत्यंत आवश्यक होती है। फॉर्म भरने से पहले अपनी 10वीं एवं 12वीं की अंकसूची, स्नातक/डिप्लोमा/ITI प्रमाण-पत्र, आधार कार्ड, हालिया पासपोर्ट साइज रंगीन फोटो (सफेद या हल्के बैकग्राउंड के साथ 20KB से 50KB), तथा सफेद कागज पर काले या नीले पेन से किए गए स्पष्ट हस्ताक्षर (10KB से 20KB) तैयार रखें। आवेदन पत्र में आपका नाम, पिता का नाम, माता का नाम और जन्मतिथि आपकी 10वीं बोर्ड की मार्कशीट से अक्षरशः मेल खानी चाहिए। यदि आपके आधार कार्ड, जाति प्रमाण-पत्र, निवास प्रमाण-पत्र या EWS सर्टिफिकेट में किसी प्रकार की वर्तनी त्रुटि है, तो दस्तावेज सत्यापन (Document Verification) से पहले उसमें आवश्यक सुधार अवश्य करा लें, क्योंकि अंतिम मेरिट सूची में चयन के बाद भी विवरणों में अंतर होने पर उम्मीदवारी निरस्त हो सकती है।</p>
        <p>आवेदन शुल्क का भुगतान केवल संबंधित विभाग या भर्ती बोर्ड के अधिकृत पेमेंट गेटवे (UPI, नेट बैंकिंग, डेबिट कार्ड या क्रेडिट कार्ड) के माध्यम से ही करें। भुगतान सफल होने के बाद ट्रांजैक्शन रसीद और फाइनल कन्फर्मेशन प्रिंटआउट की पीडीएफ कॉपी अपने मोबाइल व ईमेल में सुरक्षित रखें। कई परीक्षाओं में आवेदन की अंतिम तिथि के बाद 2 से 3 दिनों की Correction Window दी जाती है, लेकिन सभी भर्तियों में सुधार का विकल्प उपलब्ध नहीं होता, इसलिए फाइनल सबमिट बटन दबाने से पहले पूरे फॉर्म का प्रीव्यू दो बार ध्यानपूर्वक जांचना बेहद जरूरी है।</p>
        <p>प्रतियोगी परीक्षा में सफलता प्राप्त करने के लिए केवल आवेदन करना पर्याप्त नहीं होता, बल्कि निर्धारित पाठ्यक्रम (Syllabus) और पिछले वर्षों के प्रश्नपत्रों (PYQs) के आधार पर नियमित अभ्यास करना सबसे बड़ी कुंजी है। सामान्य ज्ञान (GK/GS), समसामयिक घटनाक्रम (Current Affairs), तर्कशक्ति (Reasoning), संख्यात्मक अभियोग्यता (Mathematics), और भाषा (हिंदी/अंग्रेजी) के सभी टॉपिक्स को साप्ताहिक लक्ष्य बनाकर तैयार करें। रोजाना कम से कम एक समयबद्ध CBT मॉक टेस्ट हल करें और प्रत्येक टेस्ट के बाद अपनी गलतियों का विश्लेषण करें, जिससे नकारात्मक अंकन (Negative Marking) वाले प्रश्नों में अनावश्यक अंक कटने से रोका जा सके। जिन भर्तियों में शारीरिक दक्षता परीक्षा (PET/PST) या टाइपिंग/स्किल टेस्ट लागू होता है, उनके अभ्यर्थियों को लिखित परीक्षा के साथ-साथ प्रतिदिन शारीरिक फिटनेस या कंप्यूटर टाइपिंग का अभ्यास भी जारी रखना चाहिए।</p>
        <p>परीक्षा तिथि घोषित होने के बाद एडमिट कार्ड और एग्जाम सिटी स्लिप केवल आधिकारिक एडमिट कार्ड पोर्टल से ही डाउनलोड करें। परीक्षा केंद्र पर रिपोर्टिंग समय से कम से कम 45 से 60 मिनट पहले पहुंचें और अपने साथ स्पष्ट मुद्रित प्रवेश पत्र, एक मूल वैध फोटो पहचान पत्र (आधार कार्ड, पैन कार्ड, मतदाता पहचान पत्र या ड्राइविंग लाइसेंस) तथा दो नवीनतम पासपोर्ट फोटो अवश्य लेकर जाएं। परीक्षा कक्ष में मोबाइल फोन, स्मार्टवॉच, ब्लूटूथ, कैलकुलेटर या किसी भी प्रकार की लिखित सामग्री ले जाना सख्त वर्जित है। परीक्षा समाप्त होने के बाद भी अपना एडमिट कार्ड, रजिस्ट्रेशन नंबर और रोल नंबर संभाल कर रखें, क्योंकि प्रोविजनल आंसर-की पर आपत्ति दर्ज करने, स्कोरकार्ड डाउनलोड करने और अंतिम दस्तावेज सत्यापन के समय इनकी आवश्यकता पड़ती है।</p>
        <h3>${escapeHtml(title)} — महत्वपूर्ण प्रश्नोत्तर (Frequently Asked Questions)</h3>
        <ul>
          <li><strong>प्रश्न 1: ${escapeHtml(title)} के लिए आवेदन या जांच की अंतिम तिथि क्या है?</strong><br>उत्तर: इस अपडेट से जुड़ी निर्धारित अंतिम तिथि/स्थिति <strong>${escapeHtml(lastDate)}</strong> है। नवीनतम सूचना की पुष्टि के लिए आधिकारिक वेबसाइट <strong>${escapeHtml(portalHost)}</strong> देखें।</li>
          <li><strong>प्रश्न 2: इस भर्ती/परीक्षा के लिए न्यूनतम शैक्षणिक योग्यता और आयु सीमा क्या है?</strong><br>उत्तर: शैक्षणिक योग्यता <strong>${escapeHtml(qual)}</strong> और आयु सीमा <strong>${escapeHtml(age)}</strong> निर्धारित की गई है (आरक्षित वर्गों को नियमानुसार छूट देय है)।</li>
          <li><strong>प्रश्न 3: एडमिट कार्ड व ऑनलाइन आवेदन का सीधा आधिकारिक पोर्टल कौन-सा है?</strong><br>उत्तर: आप ऊपर दिए गए Direct Admit Card / Apply Portal बटन से सीधे आधिकारिक सरकारी वेबसाइट <strong>${escapeHtml(portalHost)}</strong> पर जा सकते हैं।</li>
          <li><strong>प्रश्न 4: आवेदन शुल्क जमा करते समय या फॉर्म भरते समय किन बातों का ध्यान रखें?</strong><br>उत्तर: शुल्क हमेशा केवल आधिकारिक पोर्टल पर जमा करें, फोटो/साइन सही KB साइज में अपलोड करें और 10वीं की मार्कशीट के अनुसार ही सभी विवरण भरें।</li>
        </ul>
      </div>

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
  let created = 0;
  for (const item of items) {
    const outPath = path.join(JOBS_DIR, `${item.id}.html`);
    // Preserve existing curated/enriched static pages; only create missing pages
    if (!fs.existsSync(outPath)) {
      fs.writeFileSync(outPath, renderJobPageHtml(item), 'utf8');
      created++;
    }
  }

  const todayIso = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
  const urlMap = new Map();

  // Preserve all existing sitemap URLs (including 2024-2025 historical pages & blog/guides)
  if (fs.existsSync(SITEMAP_PATH)) {
    const existingXml = fs.readFileSync(SITEMAP_PATH, 'utf8');
    const urlBlocks = existingXml.match(/<url>[\s\S]*?<\/url>/g) || [];
    for (const blk of urlBlocks) {
      const locMatch = blk.match(/<loc>(.*?)<\/loc>/);
      const cfMatch = blk.match(/<changefreq>(.*?)<\/changefreq>/);
      const priMatch = blk.match(/<priority>(.*?)<\/priority>/);
      if (!locMatch) continue;
      const loc = locMatch[1].trim();
      if (loc.includes('/jobs/arch-')) continue;
      urlMap.set(loc, {
        loc,
        changefreq: cfMatch ? cfMatch[1].trim() : 'daily',
        priority: priMatch ? priMatch[1].trim() : '0.8'
      });
    }
  }

  const staticPages = [
    { loc: 'https://pradeepsarkarinews.com/', changefreq: 'daily', priority: '1.0' },
    { loc: 'https://pradeepsarkarinews.com/all-jobs', changefreq: 'daily', priority: '0.95' },
    { loc: 'https://pradeepsarkarinews.com/blog', changefreq: 'daily', priority: '0.9' },
    { loc: 'https://pradeepsarkarinews.com/exam-guide', changefreq: 'weekly', priority: '0.85' },
    { loc: 'https://pradeepsarkarinews.com/current-affairs', changefreq: 'daily', priority: '0.85' },
    { loc: 'https://pradeepsarkarinews.com/cpct-exam', changefreq: 'weekly', priority: '0.9' },
    { loc: 'https://pradeepsarkarinews.com/cpct-typing', changefreq: 'weekly', priority: '0.9' },
    { loc: 'https://pradeepsarkarinews.com/exam-calendar', changefreq: 'weekly', priority: '0.8' },
    { loc: 'https://pradeepsarkarinews.com/about', changefreq: 'monthly', priority: '0.7' },
    { loc: 'https://pradeepsarkarinews.com/contact', changefreq: 'monthly', priority: '0.7' },
    { loc: 'https://pradeepsarkarinews.com/privacy-policy', changefreq: 'monthly', priority: '0.6' },
    { loc: 'https://pradeepsarkarinews.com/terms', changefreq: 'monthly', priority: '0.6' },
    { loc: 'https://pradeepsarkarinews.com/disclaimer', changefreq: 'monthly', priority: '0.6' }
  ];
  for (const sp of staticPages) {
    urlMap.set(sp.loc, sp);
  }
  for (const it of items) {
    const loc = `https://pradeepsarkarinews.com/jobs/${encodeURIComponent(it.id)}`;
    if (!urlMap.has(loc)) {
      urlMap.set(loc, { loc, changefreq: 'daily', priority: '0.9' });
    }
  }
  const allUrls = Array.from(urlMap.values());
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    allUrls.map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')
  }\n</urlset>\n`;
  fs.writeFileSync(SITEMAP_PATH, xml, 'utf8');
  console.log(`Static pages check: ${created} new pages created (${items.length} curated checked). Sitemap preserved & updated (${allUrls.length} URLs).`);
}

run();
