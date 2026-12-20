const fs = require('fs');
const path = require('path');
const https = require('https');

const rootDir = path.resolve(__dirname, '..');
const blogPath = path.join(rootDir, 'blog.html');
const statePath = path.join(rootDir, 'qa_published.json');

const QA_BANK = [
  { id: 'nda-2-2027-date', q: 'UPSC NDA 2 2027 की भर्ती कब आएगी?', a: 'UPSC NDA 2 2027 का आधिकारिक नोटिफिकेशन संभावित रूप से मई 2027 में जारी होगा और लिखित परीक्षा सितंबर 2027 में आयोजित की जाएगी। 12वीं पास (या अध्ययनरत) अविवाहित छात्र इसके लिए आवेदन कर सकते हैं।' },
  { id: 'ssc-cgl-2027-date', q: 'SSC CGL 2027 नोटिफिकेशन कब आएगा?', a: 'कर्मचारी चयन आयोग (SSC) द्वारा CGL 2027 का नोटिफिकेशन संभावित रूप से अप्रैल-मई 2027 में जारी किया जाएगा और Tier-1 परीक्षा जुलाई-अगस्त 2027 में होने की उम्मीद है।' },
  { id: 'up-police-constable-age', q: 'UP Police Constable 2027 के लिए आयु सीमा क्या है?', a: 'UP Police Constable भर्ती में सामान्य वर्ग के पुरुषों के लिए आयु सीमा 18 से 22 वर्ष (महिलाओं के लिए 18 से 25 वर्ष) रहती है, जबकि OBC, SC, ST वर्ग को 5 वर्ष की छूट मिलती है।' },
  { id: 'mp-cpct-passing-marks', q: 'MP CPCT परीक्षा पास करने के लिए कितने नंबर चाहिए?', a: 'MP CPCT के 75 अंकों के MCQ टेस्ट में पास होने के लिए कम से कम 38 अंक (50%) लाना अनिवार्य है, साथ ही अंग्रेजी में 30 WPM और हिंदी में 20 WPM की नेट टाइपिंग स्पीड जरूरी है।' },
  { id: 'rrb-ntpc-2027-qual', q: 'Railway RRB NTPC के लिए क्या योग्यता चाहिए?', a: 'RRB NTPC में अंडरग्रेजुएट पदों (जैसे क्लर्क, टिकट क्लर्क) के लिए 12वीं पास और ग्रेजुएट पदों (जैसे स्टेशन मास्टर, गुड्स गार्ड) के लिए किसी भी विषय में स्नातक डिग्री आवश्यक है।' },
  { id: 'ssc-gd-height-chest', q: 'SSC GD Constable में पुरुषों और महिलाओं की लंबाई (Height) कितनी होनी चाहिए?', a: 'SSC GD में सामान्य, OBC और SC पुरुषों के लिए न्यूनतम लंबाई 170 सेमी तथा महिलाओं के लिए 157 सेमी होनी चाहिए (ST और पहाड़ी क्षेत्रों के उम्मीदवारों को छूट मिलती है)।' },
  { id: 'ctet-validity-period', q: 'CTET सर्टिफिकेट कितने साल तक मान्य रहता है?', a: 'केंद्रीय माध्यमिक शिक्षा बोर्ड (CBSE) के नियमों के अनुसार CTET पात्रता प्रमाण-पत्र अब आजीवन (Lifetime) के लिए मान्य रहता है।' },
  { id: 'ibps-po-attempt-limit', q: 'क्या IBPS PO परीक्षा में कोई Attempt Limit होती है?', a: 'नहीं, IBPS PO में प्रयासों (Attempts) की कोई निश्चित सीमा नहीं है; जब तक आप आयु सीमा (20 से 30 वर्ष, आरक्षित वर्ग को छूट सहित) के भीतर हैं, आप परीक्षा दे सकते हैं।' },
  { id: 'mp-gaon-ki-beti-benefit', q: 'MP गांव की बेटी योजना में कितने रुपये मिलते हैं?', a: 'मध्य प्रदेश की गांव की बेटी छात्रवृत्ति योजना में 12वीं प्रथम श्रेणी से पास ग्रामीण छात्राओं को कॉलेज की पढ़ाई के लिए ₹500 प्रति माह (10 माह तक, कुल ₹5,000 प्रति वर्ष) दिए जाते हैं।' },
  { id: 'upsc-cds-age-limit', q: 'UPSC CDS परीक्षा के लिए आयु सीमा क्या होती है?', a: 'UPSC CDS में IMA के लिए 19–24 वर्ष, INA के लिए 19–22 वर्ष, AFA के लिए 20–24 वर्ष और OTA के लिए 19–25 वर्ष आयु सीमा निर्धारित है।' },
  { id: 'ssc-chsl-typing-speed', q: 'SSC CHSL टाइपिंग टेस्ट में कितनी स्पीड मांगी जाती है?', a: 'SSC CHSL में LDC/JSA पदों के लिए अंग्रेजी टाइपिंग 35 WPM या हिंदी टाइपिंग 30 WPM की गति कंप्यूटर पर मांगी जाती है।' },
  { id: 'rrb-group-d-negative-marking', q: 'Railway Group D परीक्षा में नेगेटिव मार्किंग कितनी होती है?', a: 'Railway Group D (CBT) परीक्षा में प्रत्येक गलत उत्तर के लिए 1/3 (0.33) अंक की नकारात्मक अंकन (Negative Marking) लागू होती है।' }
];

let publishedIds = [];
if (fs.existsSync(statePath)) {
  try { publishedIds = JSON.parse(fs.readFileSync(statePath, 'utf8')); } catch (e) { publishedIds = []; }
}

const pending = QA_BANK.filter(item => !publishedIds.includes(item.id)).slice(0, 12);
if (pending.length === 0) {
  console.log('No new Q&A items left to publish today.');
  process.exit(0);
}

const todayStr = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
const qaHtml = `
    <article class="blog-post">
      <h2>दैनिक सरकारी नौकरी प्रश्नोत्तर (${todayStr}) — महत्वपूर्ण सवाल व जवाब</h2>
      ${pending.map((item, idx) => `<h3>${idx + 1}. ${item.q}</h3>\n      <p>${item.a}</p>`).join('\n      ')}
      <a href="/exam-calendar" target="_blank" rel="noopener noreferrer" class="official-link-btn"><i class="fas fa-calendar-alt"></i> सभी आगामी भर्तियां देखें (Exam Calendar)</a>
    </article>`;

let blogHtml = fs.readFileSync(blogPath, 'utf8');
blogHtml = blogHtml.replace('</main>', `${qaHtml}\n  </main>`);
fs.writeFileSync(blogPath, blogHtml, 'utf8');

publishedIds.push(...pending.map(p => p.id));
fs.writeFileSync(statePath, JSON.stringify(publishedIds, null, 2), 'utf8');
console.log(`Published ${pending.length} Q&As to blog.html.`);

const botToken = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;
if (botToken && chatId) {
  const msg = encodeURIComponent(`✅ Daily Blog Q&A Update (${todayStr}):\n${pending.length} नए सरकारी नौकरी सवाल-जवाब वेबसाइट पर लाइव हो गए हैं!\n🔗 https://pradeepsarkarinews.com/blog`);
  https.get(`https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${msg}`, (res) => {
    console.log('Telegram notification status:', res.statusCode);
  }).on('error', (err) => console.error('Telegram error:', err.message));
}
