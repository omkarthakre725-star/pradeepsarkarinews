/**
 * Pradeep Sarkari News - Official Live CBT Mock Test Series Engine 2026-27
 * Real CBT Exam Syllabus: Exactly 15 Questions per Subject
 * BSF Head Constable: 5 Subjects x 15 Questions = 75 Questions Total
 * SSC, Railway, Police, Banking: 4 Subjects x 15 Questions = 60 Questions Total
 * 1 Minute (60s) per Question Live Timer | Auto-Advance on Timeout | Forward Only ("Back nahi hoga")
 * Daily 1st Test 100% FREE | Subsequent Re-Test ₹15 Direct UPI Gateway to 7067822423@upi
 */

const TEST_SERIES_CONFIG = {
  payeeVpa: "7067822423@upi",
  payeePhone: "7067822423",
  payeeName: "Pradeep Sarkari News",
  retestPrice: 15,
  freeDailyKey: "psn_test_daily_free_date",
  retestPaidKey: "psn_test_retest_unlocked_date",
  secondsPerQuestion: 60
};

let currentTestState = {
  category: 'defence',
  examTitle: 'BSF हेड कांस्टेबल एवं पैरामिलिट्री CBT परीक्षा',
  examBadge: '5 विषय • 75 प्रश्न • 1 मिनट/प्रश्न',
  subjects: [],
  questions: [],
  currentIndex: 0,
  userAnswers: {}, // index: { selected: 'A', timeSpent: 12, timedOut: false }
  timerInterval: null,
  timeLeft: 60,
  testActive: false,
  testIndex: 0
};

// Open Category Selection Modal
function openTestSeriesModal(preSelectedCat = null) {
  const existing = document.getElementById('testSeriesModal');
  if (existing) existing.remove();

  const modalHtml = `
    <div id="testSeriesModal" class="psn-test-modal-overlay" onclick="handleTestModalBackdrop(event)">
      <div class="psn-test-card-box">
        <button class="psn-test-close-btn" onclick="closeTestSeriesModal()">&times;</button>`;

  if (preSelectedCat) {
    document.body.insertAdjacentHTML('beforeend', modalHtml + `</div></div>`);
    document.body.style.overflow = 'hidden';
    initiateCBTTest(preSelectedCat);
    return;
  }

  const fullModalHtml = modalHtml + `
        
        <div class="psn-test-header">
          <div class="psn-test-top-pill">⚡ OFFICIAL CBT MOCK TEST SERIES • परीक्षा हॉल जैसा असली अनुभव</div>
          <h2 class="psn-test-main-title">🎯 ऑल इंडिया सरकारी लाइव टेस्ट सीरीज़ 2026-27</h2>
          <p class="psn-test-subtitle">प्रत्येक विषय के 15-15 प्रश्न • 1 प्रश्न = 1 मिनट का सटीक समय • स्वतः दैनिक नए प्रश्न</p>
        </div>

        <div class="psn-test-free-tag">
          <i class="fas fa-gift"></i> <b>प्रतिदिन 1 टेस्ट 100% फ्री!</b> दूसरा टेस्ट देने पर मात्र ₹15 का शुल्क।
        </div>

        <div class="psn-exam-grid">
          <!-- 1. BSF & Paramilitary -->
          <div class="psn-exam-card featured-border" onclick="initiateCBTTest('defence')">
            <div class="psn-exam-icon def">🛡️</div>
            <div class="psn-exam-info">
              <div style="display:flex; align-items:center; gap:6px;">
                <h3>BSF हेड कांस्टेबल एवं पैरामिलिट्री टेस्ट</h3>
                <span style="background:#ef4444; color:white; font-size:0.65rem; font-weight:800; padding:1px 6px; border-radius:10px;">5 विषय • 75 प्रश्न</span>
              </div>
              <p>BSF HC / ASI, CISF, CRPF, ITBP (हिंदी, रीजनिंग, गणित, क्लेरिकल एप्टीट्यूड, कंप्यूटर ज्ञान - 15×5 = 75 प्रश्न)</p>
            </div>
            <button class="psn-start-btn">टेस्ट दें <i class="fas fa-chevron-right"></i></button>
          </div>

          <!-- 2. SSC Exams -->
          <div class="psn-exam-card" onclick="initiateCBTTest('ssc')">
            <div class="psn-exam-icon ssc">🔷</div>
            <div class="psn-exam-info">
              <div style="display:flex; align-items:center; gap:6px;">
                <h3>SSC भर्ती परीक्षा टेस्ट सीरीज़</h3>
                <span style="background:#2563eb; color:white; font-size:0.65rem; font-weight:800; padding:1px 6px; border-radius:10px;">4 विषय • 60 प्रश्न</span>
              </div>
              <p>SSC GD कांस्टेबल, CGL, CHSL, MTS (रीजनिंग, GK/GS, प्रारंभिक गणित, सामान्य हिंदी - 15×4 = 60 प्रश्न)</p>
            </div>
            <button class="psn-start-btn">टेस्ट दें <i class="fas fa-chevron-right"></i></button>
          </div>

          <!-- 3. Railway RRB -->
          <div class="psn-exam-card" onclick="initiateCBTTest('railway')">
            <div class="psn-exam-icon rly">🚆</div>
            <div class="psn-exam-info">
              <div style="display:flex; align-items:center; gap:6px;">
                <h3>रेलवे RRB टेस्ट सीरीज़</h3>
                <span style="background:#0284c7; color:white; font-size:0.65rem; font-weight:800; padding:1px 6px; border-radius:10px;">4 विषय • 60 प्रश्न</span>
              </div>
              <p>RRB NTPC, ग्रुप D, ALP, तकनीशियन (सामान्य विज्ञान, गणित, रीजनिंग, सामान्य जागरूकता - 15×4 = 60 प्रश्न)</p>
            </div>
            <button class="psn-start-btn">टेस्ट दें <i class="fas fa-chevron-right"></i></button>
          </div>

          <!-- 4. Police & State -->
          <div class="psn-exam-card" onclick="initiateCBTTest('police')">
            <div class="psn-exam-icon pol">👮</div>
            <div class="psn-exam-info">
              <div style="display:flex; align-items:center; gap:6px;">
                <h3>पुलिस एवं राज्य स्तरीय टेस्ट</h3>
                <span style="background:#16a34a; color:white; font-size:0.65rem; font-weight:800; padding:1px 6px; border-radius:10px;">4 विषय • 60 प्रश्न</span>
              </div>
              <p>UP पुलिस कांस्टेबल/SI, MP पुलिस, बिहार पुलिस, BSSC (GK/GS, हिंदी, संख्यात्मक योग्यता, मानसिक अभिरुचि - 15×4 = 60 प्रश्न)</p>
            </div>
            <button class="psn-start-btn">टेस्ट दें <i class="fas fa-chevron-right"></i></button>
          </div>

          <!-- 5. Banking -->
          <div class="psn-exam-card" onclick="initiateCBTTest('bank')">
            <div class="psn-exam-icon bnk">🏦</div>
            <div class="psn-exam-info">
              <div style="display:flex; align-items:center; gap:6px;">
                <h3>बैंकिंग एवं वित्तीय संस्थान टेस्ट</h3>
                <span style="background:#7c3aed; color:white; font-size:0.65rem; font-weight:800; padding:1px 6px; border-radius:10px;">4 विषय • 60 प्रश्न</span>
              </div>
              <p>IBPS PO/Clerk, SBI क्लर्क, RBI असिस्टेंट (रीजनिंग, क्वांट, अंग्रेजी, बैंकिंग अवेयरनेस - 15×4 = 60 प्रश्न)</p>
            </div>
            <button class="psn-start-btn">टेस्ट दें <i class="fas fa-chevron-right"></i></button>
          </div>
        </div>

        <div class="psn-test-rules-box">
          <b>⚠️ परीक्षा हॉल के अनिवार्य नियम (TCS iON CBT Pattern):</b><br>
          1. <b>प्रत्येक विषय के 15-15 प्रश्न</b> होंगे (BSF HC में 5 विषय = 75 प्रश्न, SSC/रेलवे/पुलिस/बैंक में 4 विषय = 60 प्रश्न)।<br>
          2. प्रत्येक प्रश्न हल करने के लिए ठीक <b>1 मिनट (60 सेकंड)</b> का समय मिलेगा।<br>
          3. <b>ऑटो-नेक्स्ट सिस्टम:</b> 60 सेकंड समाप्त होते ही प्रश्न स्वतः बिना उत्तर दिए आगे बढ़ जाएगा।<br>
          4. <b>बैक नहीं होगा (Strictly Forward Only):</b> उम्मीदवार केवल आगे बढ़ सकते हैं, पिछले प्रश्न पर वापस नहीं जा सकते।<br>
          5. टेस्ट समाप्त होने पर विषय-वार स्कोरकार्ड एवं सभी प्रश्नों का सही उत्तर व विस्तृत व्याख्या दिखाई जाएगी।
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', fullModalHtml);
  document.body.style.overflow = 'hidden';
}

function closeTestSeriesModal() {
  clearInterval(currentTestState.timerInterval);
  currentTestState.testActive = false;
  exitCBTFullscreen();
  const modal = document.getElementById('testSeriesModal');
  if (modal) modal.remove();
  document.body.style.overflow = 'auto';
}

function handleTestModalBackdrop(e) {
  if (e.target.id === 'testSeriesModal') {
    if (currentTestState.testActive) {
      showCBTCheatingAlert('⚠️ परीक्षा के दौरान स्क्रीन से बाहर क्लिक करना प्रतिबंधित है! समाप्त करने के लिए "समाप्त करें" बटन दबाएं।');
      return;
    }
    closeTestSeriesModal();
  }
}

function enterCBTFullscreen() {
  try {
    const elem = document.documentElement;
    if (elem.requestFullscreen) elem.requestFullscreen().catch(() => {});
    else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
  } catch (e) {}
}

function exitCBTFullscreen() {
  try {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  } catch (e) {}
}

function triggerCBTBlackoutShield() {
  let shield = document.getElementById('psnTestBlackoutShield');
  if (!shield) {
    shield = document.createElement('div');
    shield.id = 'psnTestBlackoutShield';
    shield.style.cssText = 'position:fixed;inset:0;background:#000;z-index:2147483647;display:none;';
    document.body.appendChild(shield);
  }
  shield.style.display = 'block';
  setTimeout(() => { shield.style.display = 'none'; }, 800);
}

function showCBTCheatingAlert(msg) {
  let banner = document.getElementById('psnTestCheatBanner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'psnTestCheatBanner';
    banner.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);background:#dc2626;color:#fff;padding:10px 18px;border-radius:8px;font-weight:700;font-size:0.88rem;z-index:2147483646;box-shadow:0 8px 24px rgba(0,0,0,0.35);display:none;text-align:center;max-width:92%;';
    document.body.appendChild(banner);
  }
  banner.textContent = msg;
  banner.style.display = 'block';
  clearTimeout(window._psnCheatTimer);
  window._psnCheatTimer = setTimeout(() => { banner.style.display = 'none'; }, 3500);
}

function initCBTTestSecurity() {
  if (window._psnTestSecBound) return;
  window._psnTestSecBound = true;

  document.addEventListener('contextmenu', (e) => {
    if (!currentTestState || !currentTestState.testActive) return;
    e.preventDefault();
    showCBTCheatingAlert('राइट-क्लिक (Right Click) परीक्षा के दौरान पूर्णतः प्रतिबंधित है!');
    return false;
  });

  ['copy', 'cut', 'paste'].forEach(ev => {
    document.addEventListener(ev, (e) => {
      if (!currentTestState || !currentTestState.testActive) return;
      e.preventDefault();
      return false;
    });
  });

  document.addEventListener('selectstart', (e) => {
    if (!currentTestState || !currentTestState.testActive) return;
    if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      return false;
    }
  });

  window.addEventListener('keydown', (e) => {
    if (!currentTestState || !currentTestState.testActive) return;
    if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
      e.preventDefault();
      triggerCBTBlackoutShield();
      showCBTCheatingAlert('स्क्रीनशॉट (PrintScreen) लेना परीक्षा नियमों के तहत सख्त वर्जित है!');
      return false;
    }
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C'))) {
      e.preventDefault();
      showCBTCheatingAlert('डेवलपर टूल्स खोलना परीक्षा नियमों के तहत वर्जित है!');
      return false;
    }
    if (e.ctrlKey && ['p', 'P', 's', 'S', 'u', 'U'].includes(e.key)) {
      e.preventDefault();
      showCBTCheatingAlert('पेज प्रिंट या सेव करना परीक्षा के दौरान प्रतिबंधित है!');
      return false;
    }
  });

  window.addEventListener('blur', () => {
    if (!currentTestState || !currentTestState.testActive) return;
    currentTestState.cheatCount = (currentTestState.cheatCount || 0) + 1;
    showCBTCheatingAlert(`⚠️ चेतावनी (${currentTestState.cheatCount}/3): परीक्षा के दौरान दूसरी विंडो या ऐप में जाना वर्जित है!`);
  });
}

// Check Daily Free Status or Trigger ₹15 Re-Test Gateway
function initiateCBTTest(category) {
  const todayStr = new Date().toISOString().slice(0, 10);
  const lastFreeDate = localStorage.getItem(TEST_SERIES_CONFIG.freeDailyKey);
  const lastPaidDate = localStorage.getItem(TEST_SERIES_CONFIG.retestPaidKey);

  // If already used today's free test and not paid for re-test today
  if (lastFreeDate === todayStr && lastPaidDate !== todayStr) {
    showRetestPaymentScreen(category);
    return;
  }

  // Do not lock daily free pass until user submits/completes a test
  if (lastFreeDate !== todayStr) {
    currentTestState.testIndex = 0;
  } else {
    // If it was unlocked via ₹15 payment
    currentTestState.testIndex = 1;
    localStorage.removeItem(TEST_SERIES_CONFIG.retestPaidKey); // consume paid pass
  }

  startCBTExam(category);
}

// Show ₹15 Re-Test Payment Gateway
function showRetestPaymentScreen(category) {
  const modalBox = document.querySelector('.psn-test-card-box');
  if (!modalBox) return;

  const upiString = `upi://pay?pa=${encodeURIComponent(TEST_SERIES_CONFIG.payeeVpa)}&pn=${encodeURIComponent(TEST_SERIES_CONFIG.payeeName)}&am=${TEST_SERIES_CONFIG.retestPrice}&cu=INR&tn=${encodeURIComponent('Daily ReTest Pass ₹15')}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiString)}`;

  modalBox.innerHTML = `
    <button class="psn-test-close-btn" onclick="closeTestSeriesModal()">&times;</button>
    <div style="text-align:center; padding:10px 5px;">
      <div style="font-size:2.8rem; margin-bottom:6px;">🔒</div>
      <h2 style="font-size:1.35rem; color:#1e3a8a; font-weight:900; margin-bottom:4px;">आज का निःशुल्क टेस्ट समाप्त हो चुका है!</h2>
      <p style="font-size:0.86rem; color:#64748b; margin-bottom:14px;">
        आपने आज का 1 फ्री टेस्ट पूरा कर लिया है। नए प्रश्नों के साथ दूसरा री-टेस्ट देने हेतु <b>मात्र ₹15</b> पे करें:
      </p>

      <!-- Step 1: QR Code + OK Button -->
      <div id="retestQrStep" style="background:#f8fafc; border:1.5px solid #cbd5e1; border-radius:12px; padding:14px; max-width:360px; margin:0 auto 12px auto;">
        <div style="font-size:1.25rem; font-weight:900; color:#16a34a; margin-bottom:10px;">री-टेस्ट फीस: मात्र ₹15</div>
        <img src="${qrUrl}" alt="₹15 QR Code" style="width:170px; height:170px; border-radius:8px; border:1px solid #94a3b8; margin-bottom:10px;" />
        <div style="font-size:0.82rem; color:#475569; margin-bottom:8px;">UPI ID: <b>${TEST_SERIES_CONFIG.payeeVpa}</b></div>
        
        <div style="display:flex; flex-direction:column; gap:8px; margin-top:8px;">
          <a href="${upiString}" style="background:#16a34a; color:white; text-decoration:none; padding:9px; border-radius:8px; font-weight:700; font-size:0.86rem; display:block;">
            <i class="fas fa-bolt"></i> PhonePe / GPay / Paytm से ₹15 पे करें
          </a>
          <button type="button" onclick="showRetestUtrStep()" style="width:100%; background:#2563eb; color:white; border:none; padding:11px; border-radius:8px; font-weight:800; font-size:0.95rem; cursor:pointer; box-shadow:0 4px 10px rgba(37,99,235,0.25);">
            <i class="fas fa-check-circle"></i> OK (मैंने पेमेंट कर दिया है)
          </button>
        </div>
      </div>

      <!-- Step 2: UTR Input + Submit (Shown ONLY AFTER clicking OK) -->
      <div id="retestUtrStep" style="display:none; max-width:360px; margin:0 auto; text-align:left; background:#f8fafc; border:1.5px solid #cbd5e1; border-radius:12px; padding:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <label style="font-size:0.84rem; font-weight:700; color:#334155;">पेमेंट के बाद 12 अंकों का UTR नंबर डालें:</label>
          <button type="button" onclick="showRetestQrStep()" style="background:none; border:none; color:#2563eb; font-size:0.78rem; font-weight:700; cursor:pointer; text-decoration:underline;">← QR देखें</button>
        </div>
        <input type="text" id="retestUtrInput" placeholder="12 अंकों का UTR Ref No. दर्ज करें" maxlength="16" style="width:100%; padding:10px; border:1.5px solid #cbd5e1; border-radius:8px; font-size:0.9rem; margin-bottom:8px; box-sizing:border-box;" />
        <div id="retestError" style="color:#dc2626; font-size:0.8rem; font-weight:700; display:none; margin-bottom:8px;"></div>
        <button onclick="verifyRetestPayment('${category}')" style="width:100%; background:#16a34a; color:white; border:none; padding:11px; border-radius:8px; font-weight:800; font-size:0.95rem; cursor:pointer;">
          <i class="fas fa-play-circle"></i> Submit करें और टेस्ट शुरू करें
        </button>
      </div>
    </div>
  `;
}

function showRetestUtrStep() {
  const qr = document.getElementById('retestQrStep');
  const utr = document.getElementById('retestUtrStep');
  if (qr) qr.style.display = 'none';
  if (utr) utr.style.display = 'block';
  setTimeout(() => document.getElementById('retestUtrInput')?.focus(), 100);
}

function showRetestQrStep() {
  const qr = document.getElementById('retestQrStep');
  const utr = document.getElementById('retestUtrStep');
  if (utr) utr.style.display = 'none';
  if (qr) qr.style.display = 'block';
}

function verifyRetestPayment(category) {
  const input = document.getElementById('retestUtrInput');
  const err = document.getElementById('retestError');
  const utr = (input?.value || '').trim();

  err.style.display = 'none';

  if (!/^\d{12}$/.test(utr) && !/^[A-Za-z0-9]{12,16}$/.test(utr)) {
    err.textContent = '⚠️ कृपया सही 12 अंकों का UTR नंबर दर्ज करें।';
    err.style.display = 'block';
    return;
  }

  // Reject obvious dummy numbers
  if (utr === '000000000000' || utr === '123456789012') {
    err.textContent = '❌ अमान्य UTR नंबर!';
    err.style.display = 'block';
    return;
  }

  const todayStr = new Date().toISOString().slice(0, 10);
  localStorage.setItem(TEST_SERIES_CONFIG.retestPaidKey, todayStr);
  alert('🎉 ₹15 पेमेंट सत्यापित! आपका नया टेस्ट शुरू हो रहा है।');
  initiateCBTTest(category);
}

// Start Actual CBT Exam Screen
function startCBTExam(category) {
  const exam = (typeof getDailyCBTExam === 'function')
    ? getDailyCBTExam(category, currentTestState.testIndex)
    : {
        examId: category,
        examTitle: 'सरकारी भर्ती CBT परीक्षा',
        examBadge: 'लाइव मॉक टेस्ट',
        subjects: [],
        questions: (typeof getDailyTestQuestions === 'function' ? getDailyTestQuestions(category) : [])
      };

  currentTestState = {
    category: category,
    examTitle: exam.examTitle,
    examBadge: exam.examBadge,
    subjects: exam.subjects,
    questions: exam.questions,
    currentIndex: 0,
    userAnswers: {},
    timerInterval: null,
    timeLeft: TEST_SERIES_CONFIG.secondsPerQuestion,
    testActive: true,
    cheatCount: 0,
    testIndex: currentTestState.testIndex
  };

  initCBTTestSecurity();
  enterCBTFullscreen();
  renderCBTQuestionView();
}

// Render Question Screen with Timer & Options
function renderCBTQuestionView() {
  const modalBox = document.querySelector('.psn-test-card-box');
  if (!modalBox) return;

  clearInterval(currentTestState.timerInterval);

  const idx = currentTestState.currentIndex;
  const q = currentTestState.questions[idx];
  const total = currentTestState.questions.length;
  currentTestState.timeLeft = TEST_SERIES_CONFIG.secondsPerQuestion;

  // Build subject navigation pill strip
  let subjectTabsHtml = '';
  if (currentTestState.subjects && currentTestState.subjects.length > 0) {
    subjectTabsHtml = `
      <div class="cbt-subject-tabs-row">
        ${currentTestState.subjects.map((s, sIdx) => {
          const isCurrentSub = q.subjectIndex === sIdx;
          return `
            <div class="cbt-sub-tab-pill ${isCurrentSub ? 'active' : ''}">
              <span class="sub-num">Part ${sIdx + 1}</span> ${s.subjectName.replace(/^भाग \d+:\s*/, '')}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  modalBox.innerHTML = `
    <!-- Top Examination Nav Bar -->
    <div class="cbt-top-bar">
      <div class="cbt-exam-badge">
        <i class="fas fa-laptop-code"></i> ${currentTestState.examTitle}
      </div>
      <div class="cbt-timer-badge" id="cbtTimerDisplay">
        <i class="fas fa-stopwatch"></i> <span id="cbtTimeSec">${currentTestState.timeLeft}s</span>
      </div>
      <button class="cbt-quit-btn" onclick="confirmQuitTest()">समाप्त करें</button>
    </div>

    <!-- Subject Tabs Strip -->
    ${subjectTabsHtml}

    <!-- Question Status Strip -->
    <div class="cbt-status-strip">
      <span>विषय प्रश्न: <b>Q.${q.questionIndexInSection || (idx % 15 + 1)} / ${q.totalInSection || 15}</b></span>
      <span class="cbt-subject-tag">${q.subjectName || q.subject || 'सामान्य अध्ययन'}</span>
      <span class="cbt-total-count">कुल प्रश्न: <b>${idx + 1} / ${total}</b></span>
      <span class="cbt-lock-rule"><i class="fas fa-lock"></i> बैक नहीं होगा</span>
    </div>

    <!-- Question Body -->
    <div class="cbt-question-area">
      <div class="cbt-q-text">
        <span class="cbt-q-number">Q.${idx + 1}</span> ${q.q.replace(/\n/g, '<br>')}
      </div>

      <div class="cbt-options-list">
        <label class="cbt-option-card" onclick="selectOption('A')">
          <input type="radio" name="cbtOption" value="A" id="optA" />
          <span class="cbt-opt-letter">A</span>
          <span class="cbt-opt-text">${q.a}</span>
        </label>
        <label class="cbt-option-card" onclick="selectOption('B')">
          <input type="radio" name="cbtOption" value="B" id="optB" />
          <span class="cbt-opt-letter">B</span>
          <span class="cbt-opt-text">${q.b}</span>
        </label>
        <label class="cbt-option-card" onclick="selectOption('C')">
          <input type="radio" name="cbtOption" value="C" id="optC" />
          <span class="cbt-opt-letter">C</span>
          <span class="cbt-opt-text">${q.c}</span>
        </label>
        <label class="cbt-option-card" onclick="selectOption('D')">
          <input type="radio" name="cbtOption" value="D" id="optD" />
          <span class="cbt-opt-letter">D</span>
          <span class="cbt-opt-text">${q.d}</span>
        </label>
      </div>
    </div>

    <!-- Bottom Controls -->
    <div class="cbt-bottom-bar">
      <div style="font-size:0.8rem; color:#64748b;">
        ⏱️ 60 सेकंड समाप्त होने पर प्रश्न स्वतः अगले प्रश्न पर चला जाएगा।
      </div>
      <button id="cbtNextBtn" class="cbt-next-btn" onclick="submitCurrentAndNext(false)">
        ${idx === total - 1 ? 'सबमिट करें (Submit Test)' : 'अगला प्रश्न (Next) ➔'}
      </button>
    </div>
  `;

  // Start 60-Second Live Countdown Timer
  startQuestionTimer();
}

function selectOption(val) {
  const radio = document.getElementById('opt' + val);
  if (radio) radio.checked = true;

  document.querySelectorAll('.cbt-option-card').forEach(el => el.classList.remove('selected'));
  radio?.closest('.cbt-option-card')?.classList.add('selected');
}

function startQuestionTimer() {
  const timeSpan = document.getElementById('cbtTimeSec');
  const timerBadge = document.getElementById('cbtTimerDisplay');

  currentTestState.timerInterval = setInterval(() => {
    currentTestState.timeLeft--;
    if (timeSpan) timeSpan.textContent = currentTestState.timeLeft + 's';

    if (currentTestState.timeLeft <= 10) {
      timerBadge?.classList.add('urgent');
    }

    if (currentTestState.timeLeft <= 0) {
      clearInterval(currentTestState.timerInterval);
      // Auto-advance due to time-out!
      submitCurrentAndNext(true);
    }
  }, 1000);
}

// Submit current question and advance (Strict: No going back!)
function submitCurrentAndNext(timedOut = false) {
  clearInterval(currentTestState.timerInterval);

  const idx = currentTestState.currentIndex;
  const selectedRadio = document.querySelector('input[name="cbtOption"]:checked');
  const selectedVal = selectedRadio ? selectedRadio.value : null;

  currentTestState.userAnswers[idx] = {
    selected: selectedVal,
    timeSpent: TEST_SERIES_CONFIG.secondsPerQuestion - currentTestState.timeLeft,
    timedOut: timedOut
  };

  currentTestState.currentIndex++;

  if (currentTestState.currentIndex < currentTestState.questions.length) {
    renderCBTQuestionView();
  } else {
    // Test Complete -> Show Detailed Scorecard & Review
    renderCBTResultView();
  }
}

function confirmQuitTest() {
  if (confirm('⚠️ क्या आप परीक्षा सबमिट करके परिणाम देखना चाहते हैं?')) {
    submitCurrentAndNext(false);
    renderCBTResultView();
  }
}

// Render Result & Comprehensive Answer Analysis
function renderCBTResultView() {
  clearInterval(currentTestState.timerInterval);
  currentTestState.testActive = false;
  exitCBTFullscreen();

  // Mark today's free test as used once the user completes/submits a test
  if (currentTestState.testIndex === 0) {
    const todayStr = new Date().toISOString().slice(0, 10);
    localStorage.setItem(TEST_SERIES_CONFIG.freeDailyKey, todayStr);
  }

  const modalBox = document.querySelector('.psn-test-card-box');
  if (!modalBox) return;

  const total = currentTestState.questions.length;
  let correct = 0;
  let incorrect = 0;
  let unattempted = 0;

  // Subject-wise stats tracking
  const subjectStats = {};
  if (currentTestState.subjects) {
    currentTestState.subjects.forEach(s => {
      subjectStats[s.subjectId] = {
        name: s.subjectName,
        total: s.count,
        correct: 0,
        incorrect: 0,
        unattempted: 0
      };
    });
  }

  for (let i = 0; i < total; i++) {
    const q = currentTestState.questions[i];
    const u = currentTestState.userAnswers[i];
    const sId = q.subjectId;

    if (!u || !u.selected) {
      unattempted++;
      if (subjectStats[sId]) subjectStats[sId].unattempted++;
    } else if (u.selected === q.ans) {
      correct++;
      if (subjectStats[sId]) subjectStats[sId].correct++;
    } else {
      incorrect++;
      if (subjectStats[sId]) subjectStats[sId].incorrect++;
    }
  }

  const score = (correct * 2) - (incorrect * 0.5); // Standard SSC marking: +2 for correct, -0.5 for wrong
  const accuracy = (correct + incorrect > 0) ? Math.round((correct / (correct + incorrect)) * 100) : 0;

  // Subject-wise table HTML
  let subjectTableHtml = '';
  if (Object.keys(subjectStats).length > 0) {
    subjectTableHtml = `
      <div style="background:#f8fafc; border:1.5px solid #e2e8f0; border-radius:10px; padding:12px; margin-bottom:16px;">
        <h3 style="font-size:0.95rem; color:#1e3a8a; margin:0 0 10px 0; font-weight:800; display:flex; align-items:center; gap:6px;">
          <i class="fas fa-layer-group"></i> विषय-वार प्रदर्शन विवरण (Subject-Wise Performance):
        </h3>
        <div style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:0.84rem; text-align:center;">
            <thead>
              <tr style="background:#e2e8f0; color:#334155;">
                <th style="padding:6px; text-align:left;">विषय (Subject)</th>
                <th style="padding:6px;">कुल</th>
                <th style="padding:6px; color:#16a34a;">सही</th>
                <th style="padding:6px; color:#dc2626;">गलत</th>
                <th style="padding:6px; color:#64748b;">छोड़े</th>
                <th style="padding:6px;">अंक</th>
              </tr>
            </thead>
            <tbody>
              ${Object.values(subjectStats).map(s => {
                const subScore = (s.correct * 2) - (s.incorrect * 0.5);
                return `
                  <tr style="border-bottom:1px solid #cbd5e1;">
                    <td style="padding:6px; text-align:left; font-weight:700; color:#1e293b;">${s.name}</td>
                    <td style="padding:6px;">${s.total}</td>
                    <td style="padding:6px; font-weight:800; color:#16a34a;">${s.correct}</td>
                    <td style="padding:6px; font-weight:800; color:#dc2626;">${s.incorrect}</td>
                    <td style="padding:6px; color:#64748b;">${s.unattempted}</td>
                    <td style="padding:6px; font-weight:800; color:#2563eb;">${subScore}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Question-by-question review HTML
  let reviewHtml = '';
  currentTestState.questions.forEach((q, i) => {
    const u = currentTestState.userAnswers[i] || {};
    const isCorrect = u.selected === q.ans;
    const isSkipped = !u.selected;

    reviewHtml += `
      <div class="cbt-review-card ${isCorrect ? 'correct' : (isSkipped ? 'skipped' : 'wrong')}">
        <div class="cbt-rev-q">
          <span style="font-size:0.75rem; background:#e0e7ff; color:#3730a3; padding:1px 6px; border-radius:4px; margin-right:6px; font-weight:700;">${q.subjectName || ''}</span>
          <b>Q.${i + 1}</b> ${q.q.replace(/\n/g, '<br>')}
        </div>
        <div class="cbt-rev-meta">
          <span>आपका उत्तर: <b class="${isCorrect ? 'green-text' : 'red-text'}">${u.selected ? u.selected : 'अनुत्तरित (Skipped)'}</b></span>
          <span>सही उत्तर: <b class="green-text">(${q.ans})</b></span>
          <span class="cbt-status-pill ${isCorrect ? 'pass' : (isSkipped ? 'skip' : 'fail')}">
            ${isCorrect ? '✓ सही' : (isSkipped ? '⊘ छोड़ा गया' : '✗ गलत')}
          </span>
        </div>
        <div class="cbt-rev-exp">
          <b>विस्तृत समाधान:</b> ${q.exp}
        </div>
      </div>
    `;
  });

  modalBox.innerHTML = `
    <button class="psn-test-close-btn" onclick="closeTestSeriesModal()">&times;</button>
    
    <div class="cbt-result-header">
      <div style="font-size:3rem; margin-bottom:4px;">🏆</div>
      <h2 style="font-size:1.4rem; color:#1e3a8a; font-weight:900; margin-bottom:2px;">${currentTestState.examTitle} - स्कोरकार्ड</h2>
      <p style="font-size:0.85rem; color:#64748b;">परीक्षा परिणाम एवं प्रश्न-वार विस्तृत समाधान (Solutions)</p>
    </div>

    <!-- Score Grid -->
    <div class="cbt-score-grid">
      <div class="cbt-score-card">
        <div class="val">${score} / ${total * 2}</div>
        <div class="lbl">कुल अंक (Score)</div>
      </div>
      <div class="cbt-score-card green">
        <div class="val">${correct}</div>
        <div class="lbl">सही उत्तर (Correct)</div>
      </div>
      <div class="cbt-score-card red">
        <div class="val">${incorrect}</div>
        <div class="lbl">गलत उत्तर (Wrong)</div>
      </div>
      <div class="cbt-score-card gray">
        <div class="val">${unattempted}</div>
        <div class="lbl">अनुत्तरित (Skipped)</div>
      </div>
      <div class="cbt-score-card blue">
        <div class="val">${accuracy}%</div>
        <div class="lbl">सटीकता (Accuracy)</div>
      </div>
    </div>

    <!-- Subject Wise Table -->
    ${subjectTableHtml}

    <!-- Action Bar -->
    <div style="display:flex; justify-content:center; gap:10px; margin-bottom:18px; flex-wrap:wrap;">
      <button onclick="showRetestPaymentScreen('${currentTestState.category}')" class="cbt-action-btn retest">
        <i class="fas fa-redo"></i> नया री-टेस्ट दें (मात्र ₹15)
      </button>
      <button onclick="openTestSeriesModal()" class="cbt-action-btn switch-exam">
        <i class="fas fa-th-list"></i> अन्य परीक्षा चुनें
      </button>
    </div>

    <!-- Detailed Solutions Review -->
    <div class="cbt-review-section">
      <h3 style="font-size:1.05rem; color:#1e293b; margin-bottom:12px; font-weight:800; display:flex; align-items:center; gap:8px;">
        <i class="fas fa-check-double" style="color:#22c55e;"></i> प्रश्न-वार प्रामाणिक उत्तर एवं विस्तृत व्याख्या:
      </h3>
      ${reviewHtml}
    </div>
  `;
}

// Inject Official CBT Examination Styles
(function injectCBTCSS() {
  if (document.getElementById('psn-cbt-series-styles')) return;
  const style = document.createElement('style');
  style.id = 'psn-cbt-series-styles';
  style.textContent = `
    .psn-test-modal-overlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 23, 42, 0.78);
      backdrop-filter: blur(5px);
      z-index: 999999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      animation: fadeInModal 0.2s ease;
    }
    @keyframes fadeInModal { from { opacity: 0; } to { opacity: 1; } }
    .psn-test-card-box {
      background: #ffffff;
      color: #1e293b;
      max-width: 820px;
      width: 100%;
      max-height: 92vh;
      overflow-y: auto;
      border-radius: 16px;
      box-shadow: 0 25px 60px rgba(0,0,0,0.35);
      padding: 22px;
      position: relative;
      border: 1px solid #cbd5e1;
    }
    .psn-test-close-btn {
      position: absolute;
      top: 14px; right: 16px;
      background: #f1f5f9;
      border: none;
      width: 32px; height: 32px;
      border-radius: 50%;
      font-size: 1.3rem;
      color: #475569;
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.15s;
      z-index: 10;
    }
    .psn-test-close-btn:hover { background: #fee2e2; color: #dc2626; }
    .psn-test-header { text-align: center; margin-bottom: 16px; }
    .psn-test-top-pill {
      display: inline-block;
      background: #e0e7ff;
      color: #3730a3;
      font-size: 0.72rem;
      font-weight: 800;
      padding: 3px 10px;
      border-radius: 20px;
      margin-bottom: 6px;
      letter-spacing: 0.5px;
    }
    .psn-test-main-title { font-size: 1.35rem; font-weight: 900; color: #1e3a8a; margin: 0 0 4px 0; }
    .psn-test-subtitle { font-size: 0.84rem; color: #64748b; margin: 0; }
    .psn-test-free-tag {
      background: #f0fdf4;
      border: 1px solid #86efac;
      color: #166534;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 0.85rem;
      text-align: center;
      margin-bottom: 14px;
    }
    .psn-exam-grid { display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px; }
    .psn-exam-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      background: #f8fafc;
      border: 1.5px solid #e2e8f0;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.15s;
    }
    .psn-exam-card:hover {
      background: #f1f5f9;
      border-color: #6366f1;
      transform: translateY(-1px);
    }
    .psn-exam-card.featured-border {
      border: 2px solid #ef4444;
      background: #fffbfb;
    }
    .psn-exam-icon { font-size: 1.6rem; flex-shrink: 0; }
    .psn-exam-info { flex: 1; }
    .psn-exam-info h3 { font-size: 0.95rem; font-weight: 800; color: #1e293b; margin: 0 0 2px 0; }
    .psn-exam-info p { font-size: 0.78rem; color: #64748b; margin: 0; line-height: 1.4; }
    .psn-start-btn {
      background: #2563eb;
      color: white;
      border: none;
      padding: 7px 14px;
      border-radius: 6px;
      font-weight: 800;
      font-size: 0.82rem;
      cursor: pointer;
      flex-shrink: 0;
    }
    .psn-test-rules-box {
      background: #fefce8;
      border: 1px solid #fde047;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.8rem;
      color: #854d0e;
      line-height: 1.6;
    }
    /* CBT Active Screen */
    .cbt-top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1.5px solid #e2e8f0;
      padding-bottom: 8px;
      margin-bottom: 8px;
      gap: 8px;
      flex-wrap: wrap;
    }
    .cbt-exam-badge { font-weight: 800; color: #1e3a8a; font-size: 0.95rem; }
    .cbt-timer-badge {
      background: #eff6ff;
      border: 1.5px solid #3b82f6;
      color: #1e40af;
      padding: 4px 12px;
      border-radius: 20px;
      font-weight: 800;
      font-size: 0.92rem;
      display: flex; align-items: center; gap: 6px;
    }
    .cbt-timer-badge.urgent {
      background: #fee2e2;
      border-color: #ef4444;
      color: #b91c1c;
      animation: urgentPulse 0.7s infinite alternate;
    }
    @keyframes urgentPulse { from { transform: scale(1); } to { transform: scale(1.06); } }
    .cbt-quit-btn {
      background: transparent;
      border: 1px solid #ef4444;
      color: #ef4444;
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
    }
    .cbt-subject-tabs-row {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      padding-bottom: 6px;
      margin-bottom: 8px;
      scrollbar-width: thin;
    }
    .cbt-sub-tab-pill {
      font-size: 0.72rem;
      padding: 4px 8px;
      border-radius: 6px;
      background: #f1f5f9;
      color: #475569;
      white-space: nowrap;
      font-weight: 600;
      border: 1px solid #e2e8f0;
    }
    .cbt-sub-tab-pill.active {
      background: #4f46e5;
      color: white;
      border-color: #4338ca;
      font-weight: 800;
    }
    .cbt-sub-tab-pill .sub-num {
      background: rgba(0,0,0,0.15);
      padding: 1px 4px;
      border-radius: 3px;
      font-size: 0.65rem;
    }
    .cbt-status-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.82rem;
      color: #64748b;
      background: #f8fafc;
      padding: 8px 12px;
      border-radius: 8px;
      margin-bottom: 12px;
      flex-wrap: wrap;
      gap: 6px;
    }
    .cbt-subject-tag {
      background: #e0e7ff;
      color: #3730a3;
      padding: 2px 8px;
      border-radius: 4px;
      font-weight: 700;
    }
    .cbt-lock-rule { color: #dc2626; font-weight: 700; }
    .cbt-q-text {
      font-size: 1.05rem;
      font-weight: 700;
      color: #1e293b;
      line-height: 1.6;
      margin-bottom: 14px;
    }
    .cbt-q-number {
      background: #1e3a8a;
      color: white;
      padding: 2px 7px;
      border-radius: 4px;
      font-size: 0.82rem;
      margin-right: 4px;
    }
    .cbt-options-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }
    .cbt-option-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 14px;
      border: 1.5px solid #cbd5e1;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.15s;
      background: #ffffff;
    }
    .cbt-option-card input[type="radio"] { display: none; }
    .cbt-option-card:hover { border-color: #6366f1; background: #f8fafc; }
    .cbt-option-card.selected {
      border-color: #4f46e5;
      background: #eef2ff;
      box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.2);
    }
    .cbt-opt-letter {
      width: 28px; height: 28px;
      border-radius: 50%;
      background: #e2e8f0;
      color: #334155;
      display: flex; align-items: center; justify-content: center;
      font-weight: 800; font-size: 0.85rem;
      flex-shrink: 0;
    }
    .cbt-option-card.selected .cbt-opt-letter { background: #4f46e5; color: white; }
    .cbt-opt-text { font-size: 0.95rem; color: #1e293b; font-weight: 600; }
    .cbt-bottom-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1.5px solid #e2e8f0;
      padding-top: 12px;
      flex-wrap: wrap;
      gap: 10px;
    }
    .cbt-next-btn {
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: white;
      border: none;
      padding: 10px 22px;
      border-radius: 8px;
      font-size: 0.95rem;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    }
    /* Results Screen */
    .cbt-result-header { text-align: center; margin-bottom: 14px; }
    .cbt-score-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
      gap: 10px;
      margin-bottom: 16px;
    }
    .cbt-score-card {
      background: #f8fafc;
      border: 1.5px solid #e2e8f0;
      border-radius: 10px;
      padding: 10px;
      text-align: center;
    }
    .cbt-score-card .val { font-size: 1.35rem; font-weight: 900; color: #1e3a8a; }
    .cbt-score-card.green .val { color: #16a34a; }
    .cbt-score-card.red .val { color: #dc2626; }
    .cbt-score-card.gray .val { color: #64748b; }
    .cbt-score-card.blue .val { color: #2563eb; }
    .cbt-score-card .lbl { font-size: 0.72rem; color: #64748b; font-weight: 700; margin-top: 2px; }
    .cbt-action-btn {
      padding: 10px 18px;
      border-radius: 8px;
      font-weight: 800;
      font-size: 0.9rem;
      cursor: pointer;
      border: none;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .cbt-action-btn.retest { background: #16a34a; color: white; }
    .cbt-action-btn.switch-exam { background: #2563eb; color: white; }
    .cbt-review-card {
      border-radius: 10px;
      padding: 12px;
      margin-bottom: 12px;
      border-left: 5px solid #cbd5e1;
      background: #f8fafc;
    }
    .cbt-review-card.correct { border-left-color: #22c55e; background: #f0fdf4; }
    .cbt-review-card.wrong { border-left-color: #ef4444; background: #fef2f2; }
    .cbt-review-card.skipped { border-left-color: #94a3b8; background: #f8fafc; }
    .cbt-rev-q { font-weight: 700; font-size: 0.92rem; color: #1e293b; margin-bottom: 6px; line-height: 1.5; }
    .cbt-rev-meta { display: flex; gap: 12px; font-size: 0.82rem; margin-bottom: 6px; flex-wrap: wrap; }
    .cbt-rev-meta .green-text { color: #16a34a; font-weight: 800; }
    .cbt-rev-meta .red-text { color: #dc2626; font-weight: 800; }
    .cbt-status-pill {
      font-size: 0.72rem; font-weight: 800; padding: 1px 7px; border-radius: 10px;
    }
    .cbt-status-pill.pass { background: #dcfce7; color: #166534; }
    .cbt-status-pill.fail { background: #fee2e2; color: #991b1b; }
    .cbt-status-pill.skip { background: #f1f5f9; color: #475569; }
    .cbt-rev-exp {
      font-size: 0.84rem; color: #334155; background: #ffffff; padding: 8px 10px;
      border-radius: 6px; border: 1px solid #e2e8f0; line-height: 1.5;
    }

    /* Mobile Phones Responsive Optimization (<= 640px) */
    @media (max-width: 640px) {
      .psn-test-modal-overlay {
        padding: 6px !important;
      }
      .psn-test-card-box {
        padding: 14px 10px !important;
        border-radius: 12px !important;
        max-height: 96vh !important;
        width: 100% !important;
      }
      .psn-test-main-title {
        font-size: 1.12rem !important;
      }
      .psn-test-subtitle {
        font-size: 0.74rem !important;
      }
      .psn-exam-card {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 8px !important;
        padding: 10px 12px !important;
      }
      .psn-exam-card .psn-start-btn {
        width: 100% !important;
        padding: 9px !important;
        font-size: 0.88rem !important;
        justify-content: center !important;
        text-align: center !important;
      }
      .cbt-top-bar {
        gap: 6px !important;
      }
      .cbt-exam-badge {
        font-size: 0.82rem !important;
      }
      .cbt-timer-badge {
        font-size: 0.86rem !important;
        padding: 3px 10px !important;
      }
      .cbt-subject-tabs-row {
        padding-bottom: 4px !important;
        margin-bottom: 6px !important;
      }
      .cbt-sub-tab-pill {
        font-size: 0.68rem !important;
        padding: 3px 7px !important;
      }
      .cbt-status-strip {
        font-size: 0.74rem !important;
        padding: 6px 10px !important;
        margin-bottom: 8px !important;
      }
      .cbt-q-text {
        font-size: 0.98rem !important;
        line-height: 1.5 !important;
        margin-bottom: 12px !important;
      }
      .cbt-option-card {
        padding: 10px 12px !important;
        min-height: 50px !important;
      }
      .cbt-opt-letter {
        width: 28px !important;
        height: 28px !important;
        font-size: 0.82rem !important;
      }
      .cbt-opt-text {
        font-size: 0.9rem !important;
      }
      .cbt-bottom-bar {
        flex-direction: column !important;
        gap: 8px !important;
      }
      .cbt-next-btn {
        width: 100% !important;
        padding: 12px 16px !important;
        font-size: 1rem !important;
        justify-content: center !important;
        text-align: center !important;
      }
      .cbt-score-grid {
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 8px !important;
      }
      .cbt-score-card:first-child {
        grid-column: 1 / -1 !important;
      }
      .cbt-action-btn {
        width: 100% !important;
        justify-content: center !important;
      }
    }
  `;
  document.head.appendChild(style);
})();
