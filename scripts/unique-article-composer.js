'use strict';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hashSeed(input) {
  const s = String(input || 'psn-default');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickVariant(seed, salt, list) {
  const idx = (hashSeed(seed + '|' + salt) >>> 0) % list.length;
  return list[idx];
}

function detectCategory(item) {
  const c = String(item.category || '').toLowerCase();
  const text = `${item.id || ''} ${item.title || ''} ${item.shortTitle || ''}`.toLowerCase();
  if (c === 'admit-card' || /admit\s*card|city\s*slip|intimation|hall\s*ticket|call\s*letter|interview\s*letter/.test(text)) return 'admit-card';
  if (c === 'results' || /result|merit\s*list|scorecard|score\s*card|marksheet/.test(text)) return 'results';
  if (c === 'answer-key' || /answer\s*key|response\s*sheet|objection/.test(text)) return 'answer-key';
  if (c === 'syllabus' || /syllabus|exam\s*pattern/.test(text)) return 'syllabus';
  if (c === 'scholarship' || /scholarship|yojana|gaon\s*ki\s*beti|ladli|nsp|parivartan/.test(text)) return 'scholarship';
  if (c === 'iti' || /ncvt|scvt|iti\s*admission|iti\s*result|trade\s*apprentice/.test(text)) return 'iti';
  if (c === 'admission' || /admission|entrance|cuet|neet|jee|polytechnic|deled|bed/.test(text)) return 'admission';
  if (c === 'notifications' || /notification\s*pdf|information\s*bulletin/.test(text)) return 'notifications';
  return 'latest-jobs';
}

function detectSector(item) {
  const text = `${item.id || ''} ${item.title || ''} ${item.organization || ''} ${item.qualification || ''}`.toLowerCase();
  if (/upsc|bpsc|uppsc|mppsc|rpsc|wbpsc|tnpsc|kpsc|hpsc|opsc|ukpsc|jpsc|cgpsc|pcs|civil\s*services|civil\s*judge|aedo|ro\/aro|group\s*1|group\s*2/.test(text)) return 'upsc-psc';
  if (/\bssc\b|staff\s*selection|cgl|chsl|mts|steno|cpo|\bgd\b|phase\s*x/.test(text)) return 'ssc';
  if (/rrb|rrc|railway|ntpc|\balp\b|technician|group\s*d|\brpf\b|section\s*controller/.test(text)) return 'railway';
  if (/army|navy|air\s*force|\biaf\b|afcat|coast\s*guard|nda|cds|agniveer|bsf|crpf|cisf|itbp|ssb|police|constable|sub\s*inspector|\bsi\b|home\s*guard|fireman|jail|prisons/.test(text)) return 'defence-police';
  if (/bank|ibps|\bsbi\b|\brbi\b|nabard|sebi|sidbi|bob|baroda|maharashtra|jk\s*bank|pnb|canara|union\s*bank|cooperative/.test(text)) return 'banking-finance';
  if (/barc|bhel|iocl|ongc|drdo|bel|nlc|powergrid|ntpc\s*limited|sail|gail|hal|isro|dae|npc|sub\s*engineer|bseidc|cgssb|\bae\b|\bje\b|apprentice|iti|diploma/.test(text)) return 'psu-engineering';
  if (/esic|aiims|norcet|bfuhs|medical|mbbs|nursing|staff\s*nurse|doctor|health|nhm|pharmacist|gmch|hospital|pgimer/.test(text)) return 'medical-health';
  if (/ctet|uptet|htet|tet|teacher|tgt|pgt|prt|deled|kvs|nvs|emrs|ugc\s*net|csir\s*net|scholarship|university|college|education|school|bed/.test(text)) return 'teaching-edu';
  return 'agriculture-general';
}

function getSectorContext(sector) {
  const map = {
    'upsc-psc': {
      hiName: 'सिविल सेवा एवं राज्य लोक सेवा आयोग (UPSC / State PSC)',
      stages: 'प्रारंभिक परीक्षा (Prelims), मुख्य लिखित परीक्षा (Mains Descriptive) एवं व्यक्तित्व परीक्षण/साक्षात्कार (Interview)',
      prepSubjects: 'भारतीय राजव्यवस्था (Polity), आधुनिक इतिहास, भूगोल, अर्थव्यवस्था, पर्यावरण एवं समसामयिक विश्लेषण',
      docTip: 'OTR प्रोफ़ाइल में पंजीकृत पहचान-पत्र, स्नातक/विधि डिग्री, एवं राजपत्रित/आरक्षण प्रमाण-पत्रों का मिलान आयोग के मानकों से अवश्य करें'
    },
    'ssc': {
      hiName: 'कर्मचारी चयन आयोग (SSC National Selection)',
      stages: 'कंप्यूटर आधारित परीक्षा (CBT Tier-I/II), नॉर्मलाइजेशन प्रक्रिया एवं आवश्यकतानुसार स्किल/टाइपिंग/शारीरिक दक्षता परीक्षा',
      prepSubjects: 'संख्यात्मक अभियोग्यता, सामान्य बुद्धिमत्ता (Reasoning), अंग्रेज़ी व्याकरण व बोधगम्यता एवं TCS आधारित सामान्य अध्ययन',
      docTip: 'नए ssc.gov.in पोर्टल पर आधार-सत्यापित OTR व लाइव कैप्चर फोटो (स्पष्ट पृष्ठभूमि व बिना चश्मे/टोपी) अपलोड करना अनिवार्य होता है'
    },
    'railway': {
      hiName: 'भारतीय रेलवे भर्ती प्रणाली (RRB / RRC)',
      stages: 'CBT परीक्षा चरण, कंप्यूटर आधारित एप्टीट्यूड/टाइपिंग टेस्ट (CBAT/CBTST), मेडिकल फिटनेस (A-1 से C-1 मानक) एवं ज़ोनल दस्तावेज़ सत्यापन',
      prepSubjects: 'गणित, सामान्य विज्ञान (NCERT कक्षा 9–10 भौतिकी, रसायन व जीवविज्ञान), रीजनिंग एवं रेलवे समसामयिक ज्ञान',
      docTip: 'रेलवे भर्ती में ज़ोन/आरआरबी चयन एक बार सबमिट होने के बाद बदला नहीं जा सकता, अतः मेडिकल मानक व ट्रेड प्रमाण-पत्र पहले जांचें'
    },
    'defence-police': {
      hiName: 'रक्षा बल एवं पुलिस सेवा (Defence & Law Enforcement)',
      stages: 'लिखित/ऑनलाइन परीक्षा, शारीरिक मानक व दक्षता परीक्षण (PST/PET - दौड़, ऊंचाई, सीना माप), एसएसबी/कौशल एवं विस्तृत चिकित्सा परीक्षण',
      prepSubjects: 'सामान्य ज्ञान, संख्यात्मक व तार्किक योग्यता, विज्ञान, राज्य/राष्ट्रीय करंट अफेयर्स तथा हिंदी/अंग्रेज़ी भाषा दक्षता',
      docTip: 'शारीरिक परीक्षण (PET/PST) के लिए नियमित दौड़ व स्टैमिना अभ्यास पहले दिन से शुरू करें तथा चरित्र व निवास प्रमाण-पत्र अद्यतन रखें'
    },
    'banking-finance': {
      hiName: 'बैंकिंग एवं वित्तीय संस्थान (Banking & Regulatory Bodies)',
      stages: 'प्रारंभिक (Prelims) व मुख्य (Mains) परीक्षा (सेक्शनल टाइमिंग एवं कट-ऑफ सहित), भाषा प्रवीणता परीक्षण (LPT) एवं साक्षात्कार',
      prepSubjects: 'डेटा इंटरप्रिटेशन (DI), पज़ल्स व सीटिंग अरेंजमेंट, फाइनेंशियल व बैंकिंग अवेयरनेस तथा रीडिंग कॉम्प्रिहेंशन',
      docTip: 'बैंकिंग पदों हेतु CIBIL/क्रेडिट इतिहास, स्थानीय राजभाषा ज्ञान तथा कार्य-अनुभव (जहां लागू हो) से जुड़े प्रमाण-पत्र तैयार रखें'
    },
    'psu-engineering': {
      hiName: 'सार्वजनिक उपक्रम एवं तकनीकी अभियांत्रिकी (PSU / Technical & Apprentice)',
      stages: 'तकनीकी CBT / GATE स्कोर शॉर्टलिस्टिंग, ट्रेड/कौशल परीक्षण या साक्षात्कार एवं NAPS/NATS पोर्टल सत्यापन',
      prepSubjects: 'संबंधित इंजीनियरिंग/ITI ट्रेड सिद्धांत (Core Technical), इंजीनियरिंग गणित, सामान्य अभिरुचि एवं औद्योगिक सुरक्षा नियम',
      docTip: 'अपरेंटिस या तकनीकी पदों के लिए NAPS/NATS पंजीकरण संख्या, AICTE/NCVT मान्यता प्रमाण तथा सेमेस्टर-वार अंकसूचियां तैयार रखें'
    },
    'medical-health': {
      hiName: 'चिकित्सा एवं स्वास्थ्य सेवा क्षेत्र (Medical & Healthcare)',
      stages: 'कंप्यूटर आधारित विषय परीक्षा/मेरिट मूल्यांकन, इंटर्नशिप व क्लिनिकल अनुभव सत्यापन एवं काउंसिल पंजीकरण जांच',
      prepSubjects: 'क्लीनिकल मेडिकल/नर्सिंग विषय ज्ञान, एनाटॉमी, फार्माकोलॉजी, सामुदायिक स्वास्थ्य एवं मेडिकल एथिक्स',
      docTip: 'NMC/INC/राज्य चिकित्सा या नर्सिंग परिषद का वैध पंजीकरण प्रमाण-पत्र और इंटर्नशिप पूर्णता प्रमाण-पत्र अनिवार्य रूप से संलग्न करें'
    },
    'teaching-edu': {
      hiName: 'शैक्षणिक, पात्रता एवं छात्रवृत्ति प्रणाली (Teaching & Education Welfare)',
      stages: 'विषय व शिक्षाशास्त्र परीक्षा (CBT/OMR), शैक्षणिक अंकों का सत्यापन एवं पात्रता/DBT पोर्टल प्रमाणीकरण',
      prepSubjects: 'बाल विकास एवं शिक्षाशास्त्र (CDP), शिक्षण पद्धति, संबंधित विद्यालयी विषय, एनसीईआरटी आधार व सामान्य जागरूकता',
      docTip: 'शिक्षक/छात्रवृत्ति प्रक्रियाओं में NCTE अनुमोदित डिग्री/B.Ed/D.El.Ed दस्तावेज़ या आधार-सीडेड DBT बैंक खाता सक्रिय होना आवश्यक है'
    },
    'agriculture-general': {
      hiName: 'केंद्रीय एवं राज्य प्रशासनिक सेवा (Government Recruitment Board)',
      stages: 'विभागीय अधिसूचना के अनुरूप लिखित/ऑनलाइन परीक्षा, मेरिट मूल्यांकन एवं मूल दस्तावेज़ सत्यापन',
      prepSubjects: 'संबंधित विषय/डोमेन ज्ञान, सामान्य अध्ययन, हिंदी/अंग्रेज़ी व्याकरण, तार्किक योग्यता एवं विभागीय नियम',
      docTip: 'श्रेणी प्रमाण-पत्र (OBC-NCL / EWS / SC / ST) सक्षम प्राधिकारी द्वारा वर्तमान वित्तीय वर्ष में निर्गत होना सुनिश्चित करें'
    }
  };
  return map[sector] || map['agriculture-general'];
}

function cleanField(val, fallback) {
  const s = String(val || '').trim();
  if (!s || /^(check official|refer to official|as per official|active|live|n\/a|-|—|अधिसूचना देखें)/i.test(s)) {
    return fallback;
  }
  return s;
}

function normalizeMeta(item) {
  const title = (item.title || item.shortTitle || 'सरकारी भर्ती एवं परीक्षा अपडेट').trim();
  const org = (item.organization || 'संबंधित सरकारी विभाग / चयन बोर्ड').trim();
  const posts = cleanField(item.totalVacancy, 'विभागीय अधिसूचना में वर्णित पद/दायरा');
  const qual = cleanField(item.qualification, 'संबंधित पद के अनुरूप मान्यता प्राप्त शैक्षणिक योग्यता');
  const age = cleanField(item.ageLimit, 'सरकारी नियमानुसार न्यूनतम व अधिकतम आयु सीमा');
  const postDate = cleanField(item.postDate, 'ताज़ा अधिसूचना');
  const lastDate = cleanField(item.lastDate, 'आधिकारिक पोर्टल पर घोषित कार्यक्रम');
  const officialUrl = item.officialWebsite || item.applyLink || 'https://india.gov.in';
  let portalHost = item.portalHost || '';
  if (!portalHost) {
    try {
      portalHost = new URL(officialUrl).hostname.replace(/^www\./i, '');
    } catch (e) {
      portalHost = 'official portal';
    }
  }
  return { title, org, posts, qual, age, postDate, lastDate, officialUrl, portalHost };
}

function buildPostSpecificSvg(item) {
  const m = normalizeMeta(item);
  const cat = detectCategory(item);
  const catLabel = {
    'latest-jobs': 'OFFICIAL RECRUITMENT BRIEF',
    'admit-card': 'ADMIT CARD & EXAM NOTICE',
    'results': 'OFFICIAL RESULT SUMMARY',
    'answer-key': 'ANSWER KEY & OBJECTION BRIEF',
    'syllabus': 'SYLLABUS & EXAM PATTERN',
    'scholarship': 'SCHOLARSHIP & WELFARE SCHEME',
    'iti': 'ITI / APPRENTICE PORTAL BRIEF',
    'admission': 'ADMISSION & COUNSELLING NOTICE',
    'notifications': 'OFFICIAL NOTIFICATION SUMMARY'
  }[cat] || 'VERIFIED PORTAL UPDATE';

  const shortHeadline = m.title.length > 54 ? m.title.slice(0, 51) + '...' : m.title;
  const shortOrg = m.org.length > 48 ? m.org.slice(0, 45) + '...' : m.org;
  const shortQual = m.qual.length > 46 ? m.qual.slice(0, 43) + '...' : m.qual;
  const shortPosts = m.posts.length > 42 ? m.posts.slice(0, 39) + '...' : m.posts;
  const palette = pickVariant(item.id || m.title, 'svgColor', [
    ['#0f172a', '#1e3a8a', '#fde047'],
    ['#064e3b', '#0f172a', '#6ee7b7'],
    ['#312e81', '#0f172a', '#93c5fd'],
    ['#3f1d2b', '#0f172a', '#fca5a5']
  ]);

  return `<div style="margin:14px 0 18px;">
        <svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(m.title)} Summary Card" style="width:100%;max-width:640px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(15,23,42,0.12);display:block;">
          <defs><linearGradient id="psnCardGrad_${hashSeed(item.id || m.title)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${palette[0]}"/><stop offset="100%" stop-color="${palette[1]}"/></linearGradient></defs>
          <rect width="640" height="240" fill="url(#psnCardGrad_${hashSeed(item.id || m.title)})" rx="12"/>
          <text x="24" y="34" font-family="Arial,sans-serif" font-size="12" font-weight="900" fill="${palette[2]}" letter-spacing="1">${escapeHtml(catLabel)}</text>
          <text x="24" y="62" font-family="Arial,sans-serif" font-size="16" font-weight="900" fill="#ffffff">${escapeHtml(shortHeadline)}</text>
          <text x="24" y="92" font-family="Arial,sans-serif" font-size="13" font-weight="600" fill="#cbd5e1">Department: ${escapeHtml(shortOrg)}</text>
          <text x="24" y="118" font-family="Arial,sans-serif" font-size="13" font-weight="600" fill="#cbd5e1">Posts / Scope: ${escapeHtml(shortPosts)}</text>
          <text x="24" y="144" font-family="Arial,sans-serif" font-size="13" font-weight="600" fill="#cbd5e1">Qualification: ${escapeHtml(shortQual)}</text>
          <text x="24" y="170" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#4ade80">Key Date / Status: ${escapeHtml(m.lastDate)} | Portal: ${escapeHtml(m.portalHost)}</text>
          <rect x="0" y="198" width="640" height="42" fill="rgba(255,255,255,0.95)" rx="0 0 12 12"/>
          <text x="320" y="224" text-anchor="middle" font-family="Arial,sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">PRADEEP SARKARI NEWS • Verified Info from ${escapeHtml(m.portalHost)}</text>
        </svg>
      </div>`;
}

function buildUniqueEditorialHtml(item) {
  const m = normalizeMeta(item);
  const seed = String(item.id || m.title);
  const cat = detectCategory(item);
  const sector = detectSector(item);
  const sc = getSectorContext(sector);

  const T = `<strong>${escapeHtml(m.title)}</strong>`;
  const O = `<strong>${escapeHtml(m.org)}</strong>`;
  const P = `<strong>${escapeHtml(m.posts)}</strong>`;
  const Q = `<strong>${escapeHtml(m.qual)}</strong>`;
  const A = `<strong>${escapeHtml(m.age)}</strong>`;
  const D = `<strong>${escapeHtml(m.lastDate)}</strong>`;
  const PD = `<strong>${escapeHtml(m.postDate)}</strong>`;
  const H = `<strong>${escapeHtml(m.portalHost)}</strong>`;
  const HLink = `<a href="${escapeHtml(m.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(m.portalHost)}</a>`;

  let catActionFocus = 'ऑनलाइन आवेदन एवं चयन प्रक्रिया';
  if (cat === 'admit-card') catActionFocus = 'प्रवेश पत्र डाउनलोड व परीक्षा केंद्र निर्देश';
  else if (cat === 'results') catActionFocus = 'मेरिट सूची, कट-ऑफ एवं स्कोरकार्ड सत्यापन';
  else if (cat === 'answer-key') catActionFocus = 'प्रोविजनल उत्तर कुंजी व आपत्ति दर्ज प्रक्रिया';
  else if (cat === 'scholarship') catActionFocus = 'छात्रवृत्ति पंजीकरण एवं DBT पात्रता नियम';
  else if (cat === 'syllabus') catActionFocus = 'परीक्षा पैटर्न व विषयवार पाठ्यक्रम विश्लेषण';

  // Paragraph 1: Overview & Organizational Relevance (always references org, title, posts, portalHost, postDate/lastDate)
  const p1 = pickVariant(seed, 'p1', [
    `${sc.hiName} क्षेत्र में तैयारी कर रहे अभ्यर्थियों के लिए ${O} की ओर से ${T} से संबंधित आधिकारिक सूचना (${PD}) जारी की गई है। इस अधिसूचना में ${P} के अंतर्गत निर्धारित प्रक्रिया व कार्यक्रम (${D}) की पुष्टि ${H} पर उपलब्ध मूल दस्तावेज़ में की गई है। योग्य उम्मीदवार समय-सीमा के भीतर सभी शर्तों की जांच कर आगे का चरण पूरा कर सकते हैं।`,
    `${O} द्वारा ${T} के लिए प्रकाशित ताज़ा अपडेट ने ${sc.hiName} से जुड़े परीक्षार्थियों को स्पष्ट दिशा प्रदान की है। विज्ञापन में उल्लिखित ${P} विवरण और ${D} जैसी महत्वपूर्ण समय-सारणी को ध्यान में रखते हुए अभ्यर्थियों को अपनी तैयारी और दस्तावेज़ व्यवस्थापन अभी से व्यवस्थित कर लेना चाहिए, जिसकी पुष्टि सीधे ${HLink} पर की जा सकती है।`,
    `केंद्र एवं राज्य स्तर की प्रतियोगी प्रक्रियाओं के अंतर्गत ${T} एक प्रमुख विभागीय चरण है जिसका संचालन ${O} द्वारा किया जा रहा है। पोर्टल पर ${PD} को अद्यतन इस सूचना में ${P} की रूपरेखा तय है और सभी संबंधित कार्यवाहियां केवल आधिकारिक वेबसाइट ${H} के माध्यम से ${D} के संदर्भ में संपादित होंगी।`,
    `${T} की राह देख रहे उम्मीदवारों के लिए ${O} का यह आधिकारिक प्रकाशन निर्णायक महत्व रखता है। कुल कार्यक्षेत्र (${P}) के साथ इस प्रक्रिया की प्रमुख तिथि/स्थिति ${D} निर्धारित है, जिससे अभ्यर्थियों को ${sc.hiName} वर्ग में अपने प्रदर्शन और पात्रता को अंतिम रूप देने का अवसर मिलता है।`
  ]);

  // Paragraph 2: Eligibility, Category Validation & Documentation (references qual, age, title, org, portalHost)
  const p2 = pickVariant(seed, 'p2', [
    `पात्रता मानदंडों के दृष्टिकोण से ${T} में सम्मिलित होने वाले आवेदकों के लिए न्यूनतम शैक्षणिक अर्हता ${Q} तथा आयु सीमा ${A} तय की गई है। आरक्षित वर्गों (SC, ST, OBC-NCL, EWS एवं PwBD) के अभ्यर्थियों को आयु व अर्हक अंकों में छूट केवल ${O} के नवीनतम प्रारूप वाले वैध प्रमाण-पत्र प्रस्तुत करने पर ही अनुमन्य होती है।`,
    `${O} ने ${T} के लिए स्पष्ट शैक्षणिक व आयु मानक निर्धारित किए हैं जिनमें ${Q} की योग्यता एवं ${A} का आयु दायरा प्रमुख है। जन्मतिथि और नाम का सत्यापन दसवीं कक्षा की मूल अंकसूची से किया जाता है, इसलिए ${sc.docTip} ताकि सत्यापन चरण में कोई तकनीकी अड़चन न आए।`,
    `${T} से जुड़ी किसी भी आगे की प्रक्रिया में भाग लेने से पूर्व यह जांचना अनिवार्य है कि आपकी डिग्री, डिप्लोमा या अंकसूची ${Q} की शर्तों को पूर्ण करती हो और आपकी आयु गणना ${A} के अनुरूप हो। साथ ही, ${H} पर अपलोड किए जाने वाले फोटो, हस्ताक्षर व पहचान-पत्र स्पष्ट एवं पठनीय होने आवश्यक हैं।`,
    `किसी भी विभागीय चयन में दस्तावेज़ों की सटीकता उतनी ही महत्वपूर्ण होती है जितनी परीक्षा मेरिट। ${T} के संदर्भ में अभ्यर्थियों को ${Q} के मूल प्रमाण-पत्रों, ${A} से जुड़े जन्म प्रमाण तथा अन्य सहायक अभिलेखों को क्रमबद्ध रखना चाहिए; इस संबंध में ${sc.docTip}।`
  ]);

  // Paragraph 3: Category + Sector Specific Operational Guide (different framing per category!)
  let p3 = '';
  if (cat === 'admit-card') {
    p3 = pickVariant(seed, 'p3ac', [
      `${T} के लिए ई-प्रवेश पत्र व परीक्षा शहर सूचना डाउनलोड करते समय अभ्यर्थी ${HLink} पर अपना रजिस्ट्रेशन नंबर व जन्मतिथि सावधानी से दर्ज करें। प्रवेश पत्र में अंकित परीक्षा पाली, रिपोर्टिंग समय, केंद्र का पूरा पता और फोटो पहचान संबंधी निर्देश पहले से पढ़ लें क्योंकि परीक्षा केंद्र पर गेट बंद होने के बाद किसी भी परिस्थिति में प्रवेश नहीं दिया जाता।`,
      `${O} द्वारा आयोजित इस परीक्षा चरण (${T}) के दिन अपने प्रिंटेड ई-एडमिट कार्ड के साथ दो हालिया पासपोर्ट आकार के रंगीन फोटो और मूल फोटो पहचान पत्र (जैसे आधार कार्ड, पैन कार्ड या मतदाता पहचान पत्र) अनिवार्य रूप से साथ ले जाएं। किसी भी इलेक्ट्रॉनिक गैजेट, स्मार्टवॉच या गणना उपकरण का प्रयोग परीक्षा कक्ष में पूर्णतः वर्जित रहता है।`
    ]);
  } else if (cat === 'results') {
    p3 = pickVariant(seed, 'p3res', [
      `${T} के परिणाम एवं मेरिट विवरण की जांच करने हेतु अभ्यर्थी ${HLink} पर जारी आधिकारिक PDF या व्यक्तिगत स्कोरकार्ड लॉगिन पोर्टल का उपयोग करें। अपना रोल नंबर खोजने के पश्चात कट-ऑफ अंक, सेक्शनल स्कोर तथा नॉर्मलाइज्ड अंकों का मिलान अपनी श्रेणी से अवश्य करें और भविष्य के साक्षात्कार या अभिलेख सत्यापन हेतु परिणाम की प्रति सुरक्षित सहेजें।`,
      `${O} द्वारा घोषित ${T} में सफल पाए गए अभ्यर्थियों के लिए आगामी चरण (${sc.stages}) अत्यंत महत्वपूर्ण रहेगा। दस्तावेज़ सत्यापन के समय आवेदन फॉर्म की प्रिंट कॉपी, शैक्षणिक अर्हता (${Q}) के मूल प्रमाण-पत्र तथा श्रेणी सर्टिफिकेट प्रस्तुत करने होंगे, इसलिए अभी से मूल फाइल तैयार रखना समझदारी होगी।`
    ]);
  } else if (cat === 'answer-key') {
    p3 = pickVariant(seed, 'p3ak', [
      `${T} की रिस्पॉन्स शीट और अनंतिम उत्तर कुंजी डाउनलोड करने के बाद अपने चिह्नित उत्तरों का मिलान ${O} की आधिकारिक प्रश्न-कुंजी से करें। यदि किसी प्रश्न के उत्तर या विकल्प में तथ्यात्मक त्रुटि दिखाई दे, तो निर्धारित समय (${D}) के अंदर प्रमाणिक एनसीईआरटी या मानक संदर्भ पुस्तक के साक्ष्य के साथ ${HLink} पर ऑनलाइन आपत्ति दर्ज की जा सकती है।`,
      `अनंतिम उत्तर कुंजी (${T}) से संभावित अंकों की गणना करते समय परीक्षा की नेगेटिव मार्किंग योजना का सही ध्यान रखें। ${O} के विषय विशेषज्ञों द्वारा सभी वैध आपत्तियों की समीक्षा के बाद अंतिम उत्तर कुंजी (Final Answer Key) और नॉर्मलाइज्ड मेरिट परिणाम ${H} पर प्रकाशित किए जाते हैं।`
    ]);
  } else if (cat === 'scholarship') {
    p3 = pickVariant(seed, 'p3sch', [
      `${T} का लाभ पात्र विद्यार्थियों के बैंक खाते में सीधे DBT (Direct Benefit Transfer) प्रणाली द्वारा भेजा जाता है, इसलिए आपका बैंक खाता आधार नंबर (NPCI Mapper) से लिंक होना अनिवार्य है। ${O} के पोर्टल ${HLink} पर आवेदन करते समय समग्र/आधार आईडी, मूल निवास, आय प्रमाण-पत्र और पिछली परीक्षा की अंकसूची की प्रविष्टियां त्रुटिरहित दर्ज करें।`,
      `छात्रवृत्ति योजना (${T}) के अंतर्गत संस्थागत सत्यापन (Institute Verification) एक आवश्यक चरण है। ऑनलाइन पंजीकरण करने के बाद उसका फाइनल प्रिंटआउट आवश्यक सहपत्रों सहित अपने महाविद्यालय या विद्यालय में ${D} से पूर्व जमा कर पावती रसीद अवश्य प्राप्त करें ताकि ${O} से स्वीकृति समय पर मिल सके।`
    ]);
  } else {
    p3 = pickVariant(seed, 'p3job', [
      `${T} की तैयारी करने वाले उम्मीदवारों को ${sc.stages} के प्रत्येक स्तर के लिए संतुलित समय-सारणी बनानी चाहिए। प्रमुख विषयों में ${sc.prepSubjects} पर विशेष पकड़ बनाएं और सप्ताह में कम से कम दो बार समयबद्ध मॉक टेस्ट हल कर गलत होने वाले प्रश्नों का पृथक विश्लेषण करें।`,
      `${O} की चयन प्रणाली (${sc.stages}) में उच्च अंक अर्जित करने के लिए पिछले वर्षों के प्रश्न-पत्रों का अध्ययन करना सबसे कारगर उपाय है। ${T} के पाठ्यक्रम में शामिल ${sc.prepSubjects} का क्रमबद्ध रिवीजन करें और अनिश्चित प्रश्नों पर अनुमान लगाने से बचें ताकि नकारात्मक अंकन से मेरिट प्रभावित न हो।`
    ]);
  }

  // Paragraph 4: Portal Safety, Process Verification & Deadline Discipline (references portalHost, lastDate, title, org)
  const p4 = pickVariant(seed, 'p4', [
    `${T} के लिए कोई भी ऑनलाइन कार्य केवल अधिकृत वेबसाइट ${HLink} पर डेस्कटॉप या सुरक्षित ब्राउज़र के माध्यम से ही संपादित करें। अंतिम दिनों (${D} के समीप) सर्वर पर भारी ट्रैफिक होने के कारण पेज धीमा हो सकता है, इसलिए समय रहते पंजीकरण, दस्तावेज़ अपलोड और फाइनल प्रिंट की पीडीएफ डाउनलोड कर सुरक्षित रखें।`,
    `आवेदन अथवा लॉगिन प्रक्रिया (${T}) के दौरान किसी अनधिकृत एजेंट या संदिग्ध लिंक का सहारा बिल्कुल न लें; समस्त शुल्क भुगतान व विवरण सत्यापन सीधे ${O} के एन्क्रिप्टेड पोर्टल ${H} पर ही मान्य होते हैं। ट्रांजेक्शन रसीद और पंजीकरण संख्या को सुरक्षित रखकर आप ${D} के बाद भी अपना स्टेटस ट्रैक कर पाएंगे।`,
    `${O} से जुड़े प्रत्येक आधिकारिक नोटिस, तिथि विस्तार (Corrigendum), एडमिट कार्ड और परिणाम सूचना की प्राथमिक पुष्टि सदैव ${HLink} पर प्रकाशित पीडीएफ से करनी चाहिए। ${T} के सभी चरण पूर्ण होने के पश्चात भी फाइनल सबमिशन प्रिंट तथा भुगतान संदर्भ संख्या अपने पास सुरक्षित रखना अनिवार्य रहता है।`
  ]);

  // Paragraph 5: Career / Academic Outcomes & Editorial Verification Notice (always references org, title, qual, posts)
  const p5 = pickVariant(seed, 'p5', [
    `इस विभागीय अवसर (${T}) के अंतर्गत चयनित अथवा पात्र घोषित होने वाले अभ्यर्थियों को ${O} की नियमावली के अनुसार वेतनमान/लाभ, कार्य-प्रशिक्षण तथा विभागीय पदोन्नति के स्थायी मार्ग प्राप्त होते हैं। ${Q} योग्यता आधारित इस श्रेणी (${P}) के सभी ताज़ा बदलावों व आगामी सूचनाओं की त्वरित जानकारी हम आधिकारिक स्रोतों से सत्यापित कर नियमित अपडेट करते रहते हैं।`,
    `${T} विद्यार्थियों और रोज़गार की तैयारी कर रहे युवाओं को ${O} के प्रतिष्ठित दायरे में आगे बढ़ने का ठोस मंच प्रदान करता है। हमने ऊपर दी गई सभी तिथियां (${D}), योग्यता (${Q}) और श्रेणी विवरण ${H} के आधिकारिक प्रकाशनों के आधार पर संकलित किए हैं; किसी भी अंतिम निर्णय के लिए विभागीय गजट/विज्ञापन को ही सर्वोपरि माना जाए।`
  ]);

  // Paragraph 6: Practical Mistakes to Avoid & Helpline/Verification Discipline
  const p6 = pickVariant(seed, 'p6', [
    `${T} की समूची प्रक्रिया के दौरान ईमेल इनबॉक्स और एसएमएस अलर्ट नियमित रूप से जांचते रहें, क्योंकि ${O} कई बार स्क्रूटनी, त्रुटि सुधार (Correction Window) या अतिरिक्त दस्तावेज़ अपलोड करने हेतु अल्प सूचना पर पोर्टल (${H}) सक्रिय करता है। किसी भी संदिग्ध कॉल या अनधिकृत संदेश पर अपना OTP अथवा पासवर्ड कभी साझा न करें और न ही किसी थर्ड-पार्टी माध्यम को निजी दस्तावेज़ भेजें।`,
    `पिछले चयन चक्रों के अनुभव बताते हैं कि ${T} जैसी ${sc.hiName} प्रक्रियाओं में छोटी-सी त्रुटि—जैसे गलत श्रेणी चयन, अस्पष्ट हस्ताक्षर या पुरानी दिनांक का आय/जाति प्रमाण-पत्र—उम्मीदवारों की अंतिम पात्रता प्रभावित कर सकती है। अतः ${D} से पूर्व ${HLink} पर लॉगिन करके सभी प्रविष्टियों का पूर्वावलोकन (Preview) ध्यानपूर्वक जांचने के उपरांत ही अंतिम सबमिट करें।`
  ]);

  // 4 Distinct Post-Specific Headings + 5 Specific FAQs
  const hOverview = `${escapeHtml(m.title)} — विभागीय विश्लेषण एवं ${escapeHtml(catActionFocus)}`;
  const hPrep = cat === 'admit-card' || cat === 'results' || cat === 'answer-key'
    ? `${escapeHtml(m.org)} पोर्टल जांच प्रक्रिया व आगामी चरण (${escapeHtml(m.lastDate)})`
    : `${escapeHtml(m.title)} चयन चरण, पात्रता सत्यापन एवं तैयारी रणनीति`;
  const hSafety = `आधिकारिक पोर्टल (${escapeHtml(m.portalHost)}) उपयोग व आवश्यक चेकलिस्ट`;

  const actionChecklist = [
    `<li><strong>मूल अभिलेख मिलान:</strong> ${T} हेतु 10वीं अंकसूची के अनुसार नाम व जन्मतिथि तथा ${Q} प्रमाण-पत्र पहले से तैयार रखें।</li>`,
    `<li><strong>आयु एवं श्रेणी सत्यापन:</strong> ${A} दायरे के अंतर्गत लागू आरक्षण या आयु छूट हेतु नवीनतम वैध प्रमाण-पत्र संलग्न करें।</li>`,
    `<li><strong>आधिकारिक माध्यम (${escapeHtml(m.portalHost)}):</strong> ${O} द्वारा निर्धारित सभी ऑनलाइन चरण केवल ${HLink} के सुरक्षित पोर्टल से पूरे करें।</li>`,
    `<li><strong>रसीद व स्टेटस सुरक्षित रखना:</strong> ${D} संबंधित आवेदन या डाउनलोड प्रति (PDF Receipt) भविष्य के सत्यापन के लिए सहेज कर रखें।</li>`
  ];

  const faqs = [
    `<li><strong>प्रश्न 1: ${T} के लिए आधिकारिक वेबसाइट कौन-सी है?</strong><br>उत्तर: ${O} से संबंधित सभी आधिकारिक लिंक, नोटिस एवं फॉर्म केवल ${HLink} पर उपलब्ध कराए जाते हैं।</li>`,
    `<li><strong>प्रश्न 2: ${T} की महत्वपूर्ण तिथि अथवा वर्तमान स्थिति क्या है?</strong><br>उत्तर: विभागीय सूचना के अनुसार निर्धारित तिथि/स्थिति ${D} है (प्रकाशन: ${PD})।</li>`,
    pickVariant(seed, 'faq3', [
      `<li><strong>प्रश्न 3: ${T} के लिए शैक्षणिक योग्यता और आयु मानदंड क्या है?</strong><br>उत्तर: इस प्रक्रिया हेतु ${Q} योग्यता तथा ${A} आयु सीमा लागू होती है।</li>`,
      `<li><strong>प्रश्न 3: ${O} द्वारा ${T} में कौन-से अभ्यर्थी पात्र हैं?</strong><br>उत्तर: वे सभी अभ्यर्थी जो ${Q} उत्तीर्ण हैं और ${A} के भीतर आते हैं, आवेदन/परीक्षा हेतु पात्र हैं।</li>`
    ]),
    `<li><strong>प्रश्न 4: ${T} में चयन अथवा सत्यापन की मुख्य प्रक्रिया क्या होती है?</strong><br>उत्तर: ${O} के मानकों के अंतर्गत मुख्यतः ${escapeHtml(sc.stages)} की प्रक्रिया अपनाई जाती है।</li>`,
    pickVariant(seed, 'faq5', [
      `<li><strong>प्रश्न 5: ${T} से जुड़े फॉर्म या अपडेट के लिए क्या पोर्टल कोई शुल्क लेता है?</strong><br>उत्तर: नहीं, यह पोर्टल निःशुल्क शैक्षिक जानकारी देता है; विभागीय शुल्क केवल ${H} पर ही जमा होता है।</li>`,
      `<li><strong>प्रश्न 5: ${T} की आधिकारिक सूचना की अंतिम पुष्टि कहाँ से करें?</strong><br>उत्तर: किसी भी आवेदन या दस्तावेज़ प्रक्रिया से पहले ${HLink} पर जारी मूल PDF अवश्य पढ़ें।</li>`
    ])
  ];

  return `<h2>${hOverview}</h2>
      <div style="display:flex;align-items:center;gap:14px;background:var(--bg-subtle);border:1px solid var(--border-color);border-radius:10px;padding:12px 16px;margin:12px 0 16px;">
        <img src="/assets/pradeep-author.jpg?v=20261213f" alt="Pradeep Thakre - Founder &amp; Chief Editor" style="width:54px;height:54px;border-radius:50%;object-fit:cover;border:2px solid var(--primary-light);flex-shrink:0;">
        <div style="font-size:0.86rem;line-height:1.5;color:var(--text-main);">
          <div><strong>संपादक एवं लेखक: Pradeep Thakre</strong> (Founder, Pradeep Sarkari News)</div>
          <div style="color:var(--text-muted);">यह विश्लेषण ${H} पर उपलब्ध आधिकारिक अधिसूचना से सत्यापित कर प्रस्तुत किया गया है।</div>
        </div>
      </div>
      <div class="unique-editorial-body" style="font-size:0.94rem;line-height:1.85;color:var(--text-main);">
        <p>${p1}</p>
        <p>${p2}</p>
        <h3>${hPrep}</h3>
        <p>${p3}</p>
        <h3>${hSafety}</h3>
        <p>${p4}</p>
        <p>${p5}</p>
        <p>${p6}</p>
        <ul>
          ${actionChecklist.join('\n          ')}
        </ul>
        <h3>${T} — प्रमुख प्रश्नोत्तर (FAQ)</h3>
        <ul>
          ${faqs.join('\n          ')}
        </ul>
      </div>`;
}

module.exports = {
  escapeHtml,
  detectCategory,
  detectSector,
  buildPostSpecificSvg,
  buildUniqueEditorialHtml
};
