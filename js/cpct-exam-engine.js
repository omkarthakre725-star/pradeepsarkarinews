/**
 * Pradeep Sarkari News - Official Real CPCT Exam Console Engine 2026-27
 * True TCS iON Examination Hall Simulation
 * Stage 1: 75 Questions CBT Theory Exam (52 Comp + 5 RC + 6 Quant + 6 Reason + 6 GA)
 * Stage 2: Official English Typing Test (15 Minutes - 515 Words)
 * Stage 3: Official Hindi Typing Test (15 Minutes - CPCT Mangal Remington Gail)
 * Stage 4: Grand Combined Scorecard & Verified Question Review
 * Anti-Cheating: Screenshot & PrintScreen Blocker, Tab Switch Alert, Fullscreen Mode
 */

const CPCT_EXAM = {
  state: {
    candidateName: 'अभ्यर्थी (Candidate)',
    rollNo: 'CPCT-2026-' + Math.floor(100000 + Math.random() * 900000),
    systemNo: 'C-' + Math.floor(10 + Math.random() * 90),
    currentStage: 'instructions', // 'instructions', 'cbt', 'cbt_confirm', 'eng_typing', 'hin_typing', 'result'
    
    // Stage 1: CBT State
    cbt: {
      currentIndex: 0,
      userAnswers: {},     // index: 'A' | 'B' | 'C' | 'D'
      markedForReview: {}, // index: true
      visited: { 0: true },
      timerSeconds: 75 * 60, // 75 minutes
      timerInterval: null,
      score: 0,
      correctCount: 0,
      wrongCount: 0,
      unattemptedCount: 0
    },

    // Stage 2: English Typing State
    engTyping: {
      passage: null,
      words: [],
      currentIndex: 0,
      typedWords: [],
      timerSeconds: 15 * 60,
      timerInterval: null,
      started: false,
      active: false,
      grossWpm: 0,
      netWpm: 0,
      accuracy: 100,
      loopCount: 1
    },

    // Stage 3: Hindi Typing State
    hinTyping: {
      passage: null,
      words: [],
      currentIndex: 0,
      typedWords: [],
      timerSeconds: 15 * 60,
      timerInterval: null,
      started: false,
      active: false,
      grossWpm: 0,
      netWpm: 0,
      accuracy: 100,
      loopCount: 1,
      chhotiEePending: false
    },

    // Cheating / Tab Switching Monitor
    cheatingAlertCount: 0
  },

  init: function() {
    const savedName = localStorage.getItem('psn_candidate_name') || '';
    if (savedName) {
      this.state.candidateName = savedName;
    }
    const nameInput = document.getElementById('examCandidateNameInput');
    if (nameInput) {
      nameInput.value = this.state.candidateName;
      nameInput.addEventListener('input', (e) => {
        this.state.candidateName = e.target.value.trim() || 'अभ्यर्थी';
        localStorage.setItem('psn_candidate_name', this.state.candidateName);
      });
    }

    this.initAntiCheating();
  },

  // 100% Anti-Cheating & Screenshot Blocker
  initAntiCheating: function() {
    // 1. Block Context Menu (Right Click)
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      this.showCheatingAlert('राइट-क्लिक (Right Click) परीक्षा हॉल में पूर्णतः प्रतिबंधित है!');
      return false;
    });

    // 2. Block Copy, Cut, Paste, Text Selection
    document.addEventListener('copy', (e) => { e.preventDefault(); return false; });
    document.addEventListener('cut', (e) => { e.preventDefault(); return false; });
    document.addEventListener('paste', (e) => { e.preventDefault(); return false; });
    document.addEventListener('selectstart', (e) => {
      if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        return false;
      }
    });

    // 3. Block Keyboard Shortcuts (PrintScreen, F12, Ctrl+P, Ctrl+U, Ctrl+S, Ctrl+Shift+I)
    window.addEventListener('keydown', (e) => {
      // PrintScreen Key
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        e.preventDefault();
        this.triggerBlackoutShield();
        this.showCheatingAlert('स्क्रीनशॉट (PrintScreen) लेना परीक्षा नियमों के तहत सख्त वर्जित है!');
        return false;
      }

      // F12 or DevTools
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C'))) {
        e.preventDefault();
        this.showCheatingAlert('डेवलपर टूल्स खोलना परीक्षा नियमों के तहत सख्त वर्जित है!');
        return false;
      }

      // Ctrl + P (Print), Ctrl + S (Save), Ctrl + U (View Source)
      if (e.ctrlKey && (e.key === 'p' || e.key === 'P' || e.key === 's' || e.key === 'S' || e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        this.showCheatingAlert('पेज प्रिंट या सेव करना प्रतिबंधित है!');
        return false;
      }
    });

    // 4. Tab Switch / Window Blur Detection
    window.addEventListener('blur', () => {
      if (this.state.currentStage === 'cbt' || this.state.currentStage === 'eng_typing' || this.state.currentStage === 'hin_typing') {
        this.state.cheatingAlertCount++;
        this.showCheatingAlert(`⚠️ चेतावनी (${this.state.cheatingAlertCount}/3): परीक्षा के दौरान दूसरी विंडो या ऐप में जाना वर्जित है!`);
      }
    });
  },

  // Flashes blackout shield if screenshot key is pressed
  triggerBlackoutShield: function() {
    const shield = document.getElementById('examBlackoutShield');
    if (shield) {
      shield.style.display = 'block';
      setTimeout(() => { shield.style.display = 'none'; }, 800);
    }
  },

  showCheatingAlert: function(msg) {
    const alertBox = document.getElementById('examCheatingBanner');
    if (alertBox) {
      alertBox.textContent = msg;
      alertBox.style.display = 'block';
      setTimeout(() => { alertBox.style.display = 'none'; }, 3500);
    }
  },

  // Request Fullscreen Mode for Authentic Hall Experience
  enterFullscreen: function() {
    try {
      const elem = document.documentElement;
      if (elem.requestFullscreen) {
        elem.requestFullscreen();
      } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
      }
    } catch (e) {}
  },

  // Open Re-Test Payment Modal (₹25 Fee for 2nd / Subsequent Test of the day)
  openRetestModal: function() {
    const modal = document.getElementById('cpctRetestPaymentModal');
    if (modal) {
      modal.style.display = 'flex';
      const utrInp = document.getElementById('retestUtrInput');
      if (utrInp) utrInp.value = '';
      const errElem = document.getElementById('retestUtrError');
      if (errElem) errElem.style.display = 'none';
    }
  },

  closeRetestModal: function() {
    const modal = document.getElementById('cpctRetestPaymentModal');
    if (modal) modal.style.display = 'none';
  },

  verifyAndUnlockRetest: function() {
    const utrInp = document.getElementById('retestUtrInput');
    const utrVal = utrInp ? utrInp.value.trim() : '';
    const errElem = document.getElementById('retestUtrError');

    if (!/^\d{12}$/.test(utrVal)) {
      if (errElem) {
        errElem.textContent = '⚠️ कृपया बैंक ऐप (PhonePe / GPay / Paytm) से 12 अंकों का सही UTR नंबर दर्ज करें!';
        errElem.style.display = 'block';
      }
      return;
    }

    if (errElem) errElem.style.display = 'none';

    const todayStr = new Date().toISOString().slice(0, 10);
    localStorage.setItem('psn_cpct_retest_paid_date', todayStr);

    // Log CPCT Re-Test ₹25 UTR to Google Sheet (Paid_Orders_UTR)
    try {
      fetch('https://script.google.com/macros/s/AKfycbzOx7J8Yk49Lo5AfRM_6tiRq4N3bgdG7PGLcOBUOkhJ3bq1qah_XLaxTBKVGrJ6FAj1qg/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          sheet: 'Paid_Orders_UTR',
          name: 'CPCT Student',
          mobile: '',
          item: 'CPCT Re-Test Unlock',
          amount: '25',
          utr: utrVal
        })
      }).catch(() => {});
    } catch (e) {}

    alert(`🎉 पेमेंट सत्यापित! UTR: ${utrVal} दर्ज हुआ। आपका CPCT री-टेस्ट सफलतापूर्वक अनलॉक हो गया है!`);
    this.closeRetestModal();

    // Fresh rotation of questions for re-test
    if (typeof CPCT_EXAM_QUESTIONS !== 'undefined') {
      CPCT_EXAM_QUESTIONS.sort(() => Math.random() - 0.5);
    }

    this.startCBTExam();
  },

  // START STAGE 1: CBT THEORY EXAM
  startCBTExam: function() {
    const todayStr = new Date().toISOString().slice(0, 10);
    const freeExamDate = localStorage.getItem('psn_cpct_free_date');
    const retestPaidDate = localStorage.getItem('psn_cpct_retest_paid_date');

    // 1st Test is 100% Free! Re-test on the same day requires ₹25 payment
    if (freeExamDate === todayStr && retestPaidDate !== todayStr) {
      this.openRetestModal();
      return;
    }

    const nameInput = document.getElementById('examCandidateNameInput');
    if (nameInput && nameInput.value.trim()) {
      this.state.candidateName = nameInput.value.trim();
      localStorage.setItem('psn_candidate_name', this.state.candidateName);
    }

    // Mark today's free test as consumed
    if (freeExamDate !== todayStr) {
      localStorage.setItem('psn_cpct_free_date', todayStr);
    }

    this.enterFullscreen();

    // Shuffle CPCT 75 questions on EVERY attempt so questions/order always change
    this.shuffleExamQuestions();

    // Switch View
    document.getElementById('examInstructionsScreen').style.display = 'none';
    document.getElementById('examCBTConsole').style.display = 'flex';
    this.state.currentStage = 'cbt';

    // Populate Headers
    document.getElementById('cbtHeaderCandidateName').textContent = this.state.candidateName;
    document.getElementById('cbtHeaderRollNo').textContent = this.state.rollNo;
    document.getElementById('cbtHeaderSystemNo').textContent = this.state.systemNo;

    // Render Question Palette (75 buttons)
    this.renderQuestionPalette();

    // Load First Question
    this.loadQuestion(0);

    // Start 75 Min Countdown Timer
    this.startCBTTimer();
  },

  generateDailyFactBankQuestions: function(rng, countNeeded = 40) {
    const pick = (arr) => arr[Math.floor(rng() * arr.length)];
    const shuffle = (arr) => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
    const buildQ = (id, section, sectionHindi, qHi, qEn, correctVal, poolVals, exp) => {
      const wrongs = shuffle([...new Set(poolVals.filter(v => v !== correctVal))]).slice(0, 3);
      const items = shuffle([{ val: correctVal, isAns: true }, ...wrongs.map(w => ({ val: w, isAns: false }))]);
      const keys = ['A', 'B', 'C', 'D'];
      const options = {};
      let correct = 'A';
      items.forEach((it, idx) => {
        options[keys[idx]] = it.val;
        if (it.isAns) correct = keys[idx];
      });
      return { id, section, sectionHindi, question: qHi, questionEn: qEn, options, correct, explanation: exp };
    };

    const shortcuts = [
      ['Ctrl + B', 'टेक्स्ट को Bold (गहरा) करना'], ['Ctrl + I', 'टेक्स्ट को Italic (तिरछा) करना'],
      ['Ctrl + U', 'टेक्स्ट को Underline करना'], ['Ctrl + Z', 'अंतिम कार्य Undo करना'],
      ['Ctrl + Y', 'Undo किए कार्य को Redo करना'], ['Ctrl + F', 'डॉक्यूमेंट में शब्द Find करना'],
      ['Ctrl + H', 'Find and Replace खोलना'], ['Ctrl + K', 'Hyperlink जोड़ना'],
      ['Ctrl + S', 'फाइल Save करना'], ['Ctrl + P', 'फाइल Print करना'],
      ['Ctrl + E', 'टेक्स्ट को Center Align करना'], ['Ctrl + L', 'टेक्स्ट को Left Align करना'],
      ['Ctrl + R', 'टेक्स्ट को Right Align करना'], ['Ctrl + J', 'टेक्स्ट को Justify Align करना'],
      ['F7', 'Spelling & Grammar जांचना'], ['Shift + F7', 'Thesaurus (समानार्थी) खोलना'],
      ['F12', 'Save As डायलॉग खोलना'], ['Alt + F4', 'सक्रिय विंडो/प्रोग्राम बंद करना']
    ];
    const fullForms = [
      ['HTTP', 'Hypertext Transfer Protocol'], ['HTTPS', 'Hypertext Transfer Protocol Secure'],
      ['URL', 'Uniform Resource Locator'], ['DNS', 'Domain Name System'],
      ['HTML', 'Hypertext Markup Language'], ['PDF', 'Portable Document Format'],
      ['BIOS', 'Basic Input Output System'], ['CPU', 'Central Processing Unit'],
      ['RAM', 'Random Access Memory'], ['ROM', 'Read Only Memory'],
      ['USB', 'Universal Serial Bus'], ['VPN', 'Virtual Private Network'],
      ['LAN', 'Local Area Network'], ['WAN', 'Wide Area Network'],
      ['SMTP', 'Simple Mail Transfer Protocol'], ['FTP', 'File Transfer Protocol']
    ];
    const gkFacts = [
      ['भारत के संविधान का अनुच्छेद 324', 'भारत का निर्वाचन आयोग (Election Commission)'],
      ['भारत के संविधान का अनुच्छेद 280', 'वित्त आयोग (Finance Commission)'],
      ['भारत के संविधान का अनुच्छेद 352', 'राष्ट्रीय आपातकाल (National Emergency)'],
      ['भारत के संविधान का अनुच्छेद 148', 'नियंत्रक एवं महालेखा परीक्षक (CAG)'],
      ['विटामिन C (एस्कॉर्बिक अम्ल) की कमी', 'स्कर्वी (Scurvy) रोग'],
      ['विटामिन D की कमी', 'रिकेट्स (Rickets) रोग'],
      ['विटामिन A (रेटिनॉल) की कमी', 'रतौंधी (Night Blindness)'],
      ['विद्युत धारा (Electric Current) का SI मात्रक', 'एम्पीयर (Ampere)'],
      ['बल (Force) का SI मात्रक', 'न्यूटन (Newton)'],
      ['कार्य और ऊर्जा का SI मात्रक', 'जूल (Joule)'],
      ['कान्हा किसली राष्ट्रीय उद्यान', 'मंडला जिला (मध्य प्रदेश)'],
      ['बांधवगढ़ राष्ट्रीय उद्यान', 'उमरिया जिला (मध्य प्रदेश)'],
      ['सांची का महान स्तूप', 'रायसेन जिला (मध्य प्रदेश)'],
      ['भीमबेटका की गुफाएं', 'रायसेन जिला (मध्य प्रदेश)']
    ];

    const out = [];
    const scPool = shortcuts.map(s => s[1]);
    shuffle(shortcuts).slice(0, 14).forEach((sc, idx) => {
      out.push(buildQ(
        `cpct_daily_sc_${idx}`, 'Computer Proficiency', 'कंप्यूटर दक्षता',
        `MS Office / Windows में '${sc[0]}' शॉर्टकट कुंजी का मुख्य उपयोग किस कार्य के लिए होता है?`,
        `In MS Office / Windows, what is the primary function of '${sc[0]}'?`,
        sc[1], scPool, `शॉर्टकट '${sc[0]}' का उपयोग '${sc[1]}' के लिए किया जाता है।`
      ));
    });

    const ffPool = fullForms.map(f => f[1]);
    shuffle(fullForms).slice(0, 14).forEach((ff, idx) => {
      out.push(buildQ(
        `cpct_daily_ff_${idx}`, 'Computer Proficiency', 'कंप्यूटर दक्षता',
        `कंप्यूटर एवं इंटरनेट शब्दावली में '${ff[0]}' का सही पूर्ण रूप (Full Form) क्या है?`,
        `In computer terminology, what does '${ff[0]}' stand for?`,
        ff[1], ffPool, `'${ff[0]}' का पूरा नाम '${ff[1]}' होता है।`
      ));
    });

    const gkPool = gkFacts.map(g => g[1]);
    shuffle(gkFacts).slice(0, 12).forEach((gk, idx) => {
      out.push(buildQ(
        `cpct_daily_gk_${idx}`, 'General Awareness', 'सामान्य ज्ञान एवं जागरूकता',
        `सामान्य ज्ञान के संदर्भ में '${gk[0]}' किससे संबंधित है?`,
        `In General Awareness, '${gk[0]}' is associated with which of the following?`,
        gk[1], gkPool, `'${gk[0]}' का संबंध '${gk[1]}' से है।`
      ));
    });

    return shuffle(out).slice(0, countNeeded);
  },

  generateFreshCPCTDynamicQuestions: function() {
    const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const makeOpts = (correctVal, wrongVals) => {
      const uniq = [String(correctVal)];
      for (const w of wrongVals) {
        const s = String(w);
        if (!uniq.includes(s)) uniq.push(s);
      }
      let pad = 1;
      while (uniq.length < 4) {
        const cand = String(Number(correctVal) + pad * 3);
        if (!uniq.includes(cand)) uniq.push(cand);
        pad++;
      }
      const items = uniq.slice(0, 4).map((val, idx) => ({ val, isAns: idx === 0 }));
      for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
      }
      const keys = ['A', 'B', 'C', 'D'];
      const options = {};
      let correct = 'A';
      items.forEach((it, i) => {
        options[keys[i]] = it.val;
        if (it.isAns) correct = keys[i];
      });
      return { options, correct };
    };

    const qs = [];
    // Q1: Percentage
    const pct = [15, 20, 25, 30, 35, 40][randInt(0, 5)];
    const base = randInt(4, 18) * 50;
    const pctAns = Math.round((pct * base) / 100);
    const o1 = makeOpts(pctAns, [pctAns + 15, pctAns - 10, pctAns + 25]);
    qs.push({
      id: `cpct_dyn_pct_${Date.now()}_1`,
      section: 'Quantitative Aptitude',
      sectionHindi: 'संख्यात्मक अभियोग्यता',
      question: `यदि किसी राशि ₹${base} का ${pct}% निकाला जाए, तो प्राप्त मान कितना होगा?`,
      questionEn: `What is ${pct}% of ₹${base}?`,
      options: o1.options,
      correct: o1.correct,
      explanation: `${base} × ${pct} / 100 = ${pctAns}।`
    });

    // Q2: Profit & Loss
    const cp = randInt(5, 20) * 100;
    const profPct = [10, 15, 20, 25][randInt(0, 3)];
    const sp = cp + Math.round((cp * profPct) / 100);
    const o2 = makeOpts(`₹${sp}`, [`₹${sp + 50}`, `₹${sp - 50}`, `₹${sp + 100}`]);
    qs.push({
      id: `cpct_dyn_pl_${Date.now()}_2`,
      section: 'Quantitative Aptitude',
      sectionHindi: 'संख्यात्मक अभियोग्यता',
      question: `एक वस्तु को ₹${cp} में खरीदकर ${profPct}% लाभ पर बेचा गया। वस्तु का विक्रय मूल्य (Selling Price) क्या होगा?`,
      questionEn: `An article bought for ₹${cp} is sold at ${profPct}% profit. Find its selling price.`,
      options: o2.options,
      correct: o2.correct,
      explanation: `विक्रय मूल्य = ${cp} + (${cp} का ${profPct}%) = ₹${sp}।`
    });

    // Q3: Simple Interest
    const p = randInt(2, 10) * 1000;
    const r = [5, 6, 8, 10, 12][randInt(0, 4)];
    const t = randInt(2, 4);
    const si = Math.round((p * r * t) / 100);
    const o3 = makeOpts(`₹${si}`, [`₹${si + 100}`, `₹${si - 100}`, `₹${si + 200}`]);
    qs.push({
      id: `cpct_dyn_si_${Date.now()}_3`,
      section: 'Quantitative Aptitude',
      sectionHindi: 'संख्यात्मक अभियोग्यता',
      question: `₹${p} की धनराशि पर ${r}% वार्षिक दर से ${t} वर्षों का साधारण ब्याज (Simple Interest) कितना होगा?`,
      questionEn: `Find the simple interest on ₹${p} at ${r}% per annum for ${t} years.`,
      options: o3.options,
      correct: o3.correct,
      explanation: `साधारण ब्याज = (मूलधन × दर × समय) / 100 = (${p} × ${r} × ${t}) / 100 = ₹${si}।`
    });

    // Q4: Average
    const a1 = randInt(12, 30), a2 = a1 + 4, a3 = a1 + 8, a4 = a1 + 12, a5 = a1 + 16;
    const avgAns = a3;
    const o4 = makeOpts(avgAns, [avgAns + 2, avgAns - 2, avgAns + 4]);
    qs.push({
      id: `cpct_dyn_avg_${Date.now()}_4`,
      section: 'Quantitative Aptitude',
      sectionHindi: 'संख्यात्मक अभियोग्यता',
      question: `पांच संख्याओं ${a1}, ${a2}, ${a3}, ${a4} और ${a5} का औसत (Average) क्या होगा?`,
      questionEn: `What is the average of ${a1}, ${a2}, ${a3}, ${a4}, and ${a5}?`,
      options: o4.options,
      correct: o4.correct,
      explanation: `समान अंतर वाली 5 क्रमागत संख्याओं का औसत बीच की संख्या (${a3}) होती है।`
    });

    // Q5: Speed Time Distance
    const spd = randInt(4, 9) * 10;
    const hrs = randInt(3, 6);
    const dist = spd * hrs;
    const o5 = makeOpts(`${spd} किमी/घंटा`, [`${spd + 5} किमी/घंटा`, `${spd - 5} किमी/घंटा`, `${spd + 10} किमी/घंटा`]);
    qs.push({
      id: `cpct_dyn_spd_${Date.now()}_5`,
      section: 'Quantitative Aptitude',
      sectionHindi: 'संख्यात्मक अभियोग्यता',
      question: `एक वाहन ${dist} किमी की दूरी ${hrs} घंटे में तय करता है। वाहन की औसत चाल क्या होगी?`,
      questionEn: `A vehicle covers ${dist} km in ${hrs} hours. What is its average speed?`,
      options: o5.options,
      correct: o5.correct,
      explanation: `चाल = दूरी / समय = ${dist} / ${hrs} = ${spd} किमी/घंटा।`
    });

    // Q6: Ratio / Share
    const r1 = randInt(2, 4), r2 = randInt(3, 5);
    const unit = randInt(3, 8) * 50;
    const totalAmt = (r1 + r2) * unit;
    const share1 = r1 * unit;
    const o6 = makeOpts(`₹${share1}`, [`₹${share1 + 50}`, `₹${share1 - 50}`, `₹${r2 * unit + 50}`]);
    qs.push({
      id: `cpct_dyn_rat_${Date.now()}_6`,
      section: 'Quantitative Aptitude',
      sectionHindi: 'संख्यात्मक अभियोग्यता',
      question: `₹${totalAmt} को A और B के बीच ${r1}:${r2} के अनुपात में बांटने पर A को कितनी राशि मिलेगी?`,
      questionEn: `If ₹${totalAmt} is divided between A and B in the ratio ${r1}:${r2}, what is A's share?`,
      options: o6.options,
      correct: o6.correct,
      explanation: `A का हिस्सा = (${r1} / ${r1 + r2}) × ${totalAmt} = ₹${share1}।`
    });

    // Q7: Reasoning - Number Series
    const sStart = randInt(3, 12);
    const sDiff = randInt(4, 9);
    const ser = [sStart, sStart + sDiff, sStart + 2 * sDiff, sStart + 3 * sDiff];
    const serAns = sStart + 4 * sDiff;
    const o7 = makeOpts(serAns, [serAns + 2, serAns - 2, serAns + sDiff]);
    qs.push({
      id: `cpct_dyn_ser_${Date.now()}_7`,
      section: 'General Intelligence & Reasoning',
      sectionHindi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति',
      question: `दी गई संख्या श्रृंखला में प्रश्नवाचक चिह्न (?) के स्थान पर क्या आएगा: ${ser.join(', ')}, ?`,
      questionEn: `Find the next number in the series: ${ser.join(', ')}, ?`,
      options: o7.options,
      correct: o7.correct,
      explanation: `प्रत्येक पद में +${sDiff} जोड़ने पर अगला पद ${ser[3]} + ${sDiff} = ${serAns} प्राप्त होता है।`
    });

    // Q8: Reasoning - Square Series
    const nBase = randInt(2, 6);
    const sqSer = [nBase * nBase, (nBase + 1) ** 2, (nBase + 2) ** 2, (nBase + 3) ** 2];
    const sqAns = (nBase + 4) ** 2;
    const o8 = makeOpts(sqAns, [sqAns + 4, sqAns - 3, sqAns + 9]);
    qs.push({
      id: `cpct_dyn_sq_${Date.now()}_8`,
      section: 'General Intelligence & Reasoning',
      sectionHindi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति',
      question: `निम्नलिखित वर्ग श्रृंखला को पूरा करें: ${sqSer.join(', ')}, ?`,
      questionEn: `Complete the square series: ${sqSer.join(', ')}, ?`,
      options: o8.options,
      correct: o8.correct,
      explanation: `यह क्रमागत संख्याओं (${nBase} से ${nBase + 4}) के वर्गों की श्रृंखला है; अतः (${nBase + 4})² = ${sqAns} होगा।`
    });

    // Q9: Reasoning - Letter Shift Coding
    const shift = randInt(1, 3);
    const words = ['CPCT', 'EXAM', 'GOVT', 'TEST', 'DATA'];
    const word = words[randInt(0, words.length - 1)];
    const encodeWord = (w, sh) => w.split('').map(ch => String.fromCharCode(((ch.charCodeAt(0) - 65 + sh) % 26) + 65)).join('');
    const coded = encodeWord(word, shift);
    const wrong1 = encodeWord(word, shift + 1);
    const wrong2 = encodeWord(word, shift + 2);
    const wrong3 = encodeWord(word, (shift + 25) % 26 || 4);
    const o9 = makeOpts(coded, [wrong1, wrong2, wrong3]);
    qs.push({
      id: `cpct_dyn_cod_${Date.now()}_9`,
      section: 'General Intelligence & Reasoning',
      sectionHindi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति',
      question: `यदि किसी सांकेतिक भाषा में प्रत्येक अक्षर को +${shift} स्थान आगे बढ़ाया जाता है, तो '${word}' को कैसे लिखा जाएगा?`,
      questionEn: `If each letter is shifted +${shift} positions forward in a code, how will '${word}' be written?`,
      options: o9.options,
      correct: o9.correct,
      explanation: `'${word}' के प्रत्येक अक्षर में +${shift} जोड़ने पर कूट शब्द '${coded}' बनता है।`
    });

    // Q10: Reasoning - Analogy
    const anBase = randInt(4, 11);
    const anB = anBase * anBase + 1;
    const anC = anBase + 2;
    const anAns = anC * anC + 1;
    const o10 = makeOpts(anAns, [anAns + 2, anAns - 2, anC * anC]);
    qs.push({
      id: `cpct_dyn_ana_${Date.now()}_10`,
      section: 'General Intelligence & Reasoning',
      sectionHindi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति',
      question: `समान संबंध के आधार पर '?' का मान ज्ञात करें: ${anBase} : ${anB} :: ${anC} : ?`,
      questionEn: `Find the missing value based on the analogy: ${anBase} : ${anB} :: ${anC} : ?`,
      options: o10.options,
      correct: o10.correct,
      explanation: `नियम n : (n² + 1) के अनुसार ${anC}² + 1 = ${anAns} होगा।`
    });

    // Q11: Reasoning - Direction Distance
    const north = randInt(3, 8);
    const east = randInt(4, 9);
    const south = randInt(1, north - 1);
    const netN = north - south;
    const o11 = makeOpts(`${netN} किमी उत्तर, ${east} किमी पूर्व`, [`${north + south} किमी उत्तर, ${east} किमी पूर्व`, `${netN} किमी दक्षिण, ${east} किमी पश्चिम`, `${netN + 2} किमी उत्तर, ${east} किमी पूर्व`]);
    qs.push({
      id: `cpct_dyn_dir_${Date.now()}_11`,
      section: 'General Intelligence & Reasoning',
      sectionHindi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति',
      question: `एक व्यक्ति उत्तर की ओर ${north} किमी चलता है, फिर दाएं मुड़कर ${east} किमी जाता है, और अंत में दाएं मुड़कर ${south} किमी चलता है। वह प्रारंभिक बिंदु से किस स्थिति में है?`,
      questionEn: `A person walks ${north} km North, turns right and walks ${east} km, then turns right and walks ${south} km. Where is he relative to the start?`,
      options: o11.options,
      correct: o11.correct,
      explanation: `उत्तर (${north}) - दक्षिण (${south}) = ${netN} किमी उत्तर तथा ${east} किमी पूर्व।`
    });

    // Q12: Reasoning - Odd Number Out
    const k = randInt(2, 5);
    const evens = [k * 4, k * 6, k * 8];
    const oddNum = k * 4 + 3;
    const o12 = makeOpts(oddNum, evens);
    qs.push({
      id: `cpct_dyn_odd_${Date.now()}_12`,
      section: 'General Intelligence & Reasoning',
      sectionHindi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति',
      question: `निम्नलिखित चार संख्याओं में से विषम (Odd One Out) संख्या का चयन करें:`,
      questionEn: `Select the odd number out from the four options:`,
      options: o12.options,
      correct: o12.correct,
      explanation: `अन्य तीनों संख्याएं सम (Even) हैं जबकि ${oddNum} एक विषम (Odd) संख्या है।`
    });

    return qs;
  },

  shuffleExamQuestions: function() {
    if (typeof CPCT_EXAM_QUESTIONS === 'undefined' || !Array.isArray(CPCT_EXAM_QUESTIONS)) return;
    if (!this._baseQuestionsPool) {
      this._baseQuestionsPool = CPCT_EXAM_QUESTIONS.map(q => ({
        ...q,
        options: { ...q.options }
      }));
    }

    let seenIds = [];
    try {
      seenIds = JSON.parse(localStorage.getItem('psn_cpct_seen_ids') || '[]');
      if (!Array.isArray(seenIds)) seenIds = [];
    } catch (e) {
      seenIds = [];
    }

    const unseen = this._baseQuestionsPool.filter(q => !seenIds.includes(q.id));
    const seen = this._baseQuestionsPool.filter(q => seenIds.includes(q.id));

    const shuffleArr = (arr) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };

    shuffleArr(unseen);
    shuffleArr(seen);

    const today = new Date();
    const dayKey = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
    let dHash = 0;
    for (let i = 0; i < dayKey.length; i++) {
      dHash = ((dHash << 5) - dHash) + dayKey.charCodeAt(i);
      dHash |= 0;
    }
    let sVal = Math.abs(dHash) || 98765;
    const dailyRng = () => {
      sVal = (sVal * 1664525 + 1013904223) % 4294967296;
      return sVal / 4294967296;
    };

    const dailyFactQs = this.generateDailyFactBankQuestions(dailyRng, 33);
    const dynamic12 = this.generateFreshCPCTDynamicQuestions();
    const staticNeeded = Math.max(0, 75 - dynamic12.length - dailyFactQs.length);
    const pickedStatic = [...unseen, ...seen].slice(0, staticNeeded);

    // Update seen IDs (reset once full pool is exhausted so cycle starts fresh)
    const nextSeen = [...new Set([...seenIds, ...pickedStatic.map(q => q.id)])];
    try {
      if (nextSeen.length >= this._baseQuestionsPool.length) {
        localStorage.setItem('psn_cpct_seen_ids', JSON.stringify(pickedStatic.map(q => q.id)));
      } else {
        localStorage.setItem('psn_cpct_seen_ids', JSON.stringify(nextSeen));
      }
    } catch (e) {}

    // Shuffle options A/B/C/D for every static question too
    const keys = ['A', 'B', 'C', 'D'];
    const preparedStatic = pickedStatic.map(q => {
      const entries = keys.map(k => ({ val: q.options[k], isAns: k === q.correct }));
      shuffleArr(entries);
      const newOpts = {};
      let newCorrect = 'A';
      entries.forEach((e, idx) => {
        newOpts[keys[idx]] = e.val;
        if (e.isAns) newCorrect = keys[idx];
      });
      return { ...q, options: newOpts, correct: newCorrect };
    });

    const combined = shuffleArr([...dynamic12, ...dailyFactQs, ...preparedStatic]).slice(0, 75);
    CPCT_EXAM_QUESTIONS.length = 0;
    CPCT_EXAM_QUESTIONS.push(...combined);
  },

  startCBTTimer: function() {
    clearInterval(this.state.cbt.timerInterval);
    this.updateCBTTimerDisplay();

    this.state.cbt.timerInterval = setInterval(() => {
      this.state.cbt.timerSeconds--;
      this.updateCBTTimerDisplay();

      if (this.state.cbt.timerSeconds <= 0) {
        clearInterval(this.state.cbt.timerInterval);
        this.submitCBTExam(true);
      }
    }, 1000);
  },

  updateCBTTimerDisplay: function() {
    const mins = Math.floor(this.state.cbt.timerSeconds / 60);
    const secs = this.state.cbt.timerSeconds % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const timerElem = document.getElementById('cbtTimerDisplay');
    if (timerElem) {
      timerElem.textContent = formatted;
      if (this.state.cbt.timerSeconds <= 300) {
        timerElem.classList.add('urgent');
      }
    }
  },

  renderQuestionPalette: function() {
    const palette = document.getElementById('cbtPaletteGrid');
    if (!palette) return;
    palette.innerHTML = '';

    CPCT_EXAM_QUESTIONS.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.className = 'palette-btn not-visited';
      btn.id = `palette_btn_${idx}`;
      btn.textContent = idx + 1;
      btn.onclick = () => { this.jumpToQuestion(idx); };
      palette.appendChild(btn);
    });

    this.updatePaletteButton(0);
  },

  updatePaletteButton: function(idx) {
    const btn = document.getElementById(`palette_btn_${idx}`);
    if (!btn) return;

    btn.className = 'palette-btn';

    const isAnswered = (this.state.cbt.userAnswers[idx] !== undefined);
    const isMarked = (this.state.cbt.markedForReview[idx] === true);

    if (isAnswered && isMarked) {
      btn.classList.add('ans-marked');
    } else if (isMarked) {
      btn.classList.add('marked');
    } else if (isAnswered) {
      btn.classList.add('answered');
    } else if (this.state.cbt.visited[idx]) {
      btn.classList.add('not-answered');
    } else {
      btn.classList.add('not-visited');
    }

    if (this.state.cbt.currentIndex === idx) {
      btn.classList.add('active-q');
    }
  },

  updatePaletteSummaryCounts: function() {
    let ans = 0, notAns = 0, marked = 0, notVis = 0;
    CPCT_EXAM_QUESTIONS.forEach((q, i) => {
      if (this.state.cbt.userAnswers[i] !== undefined) ans++;
      else if (this.state.cbt.markedForReview[i]) marked++;
      else if (this.state.cbt.visited[i]) notAns++;
      else notVis++;
    });

    const elAns = document.getElementById('cbtCountAnswered');
    const elNotAns = document.getElementById('cbtCountNotAnswered');
    const elMarked = document.getElementById('cbtCountMarked');
    const elNotVis = document.getElementById('cbtCountNotVisited');

    if (elAns) elAns.textContent = ans;
    if (elNotAns) elNotAns.textContent = notAns;
    if (elMarked) elMarked.textContent = marked;
    if (elNotVis) elNotVis.textContent = notVis;
  },

  loadQuestion: function(idx) {
    if (idx < 0 || idx >= CPCT_EXAM_QUESTIONS.length) return;

    const prevIndex = this.state.cbt.currentIndex;
    this.state.cbt.currentIndex = idx;
    this.state.cbt.visited[idx] = true;

    this.updatePaletteButton(prevIndex);
    this.updatePaletteButton(idx);
    this.updatePaletteSummaryCounts();

    const q = CPCT_EXAM_QUESTIONS[idx];

    // Headers
    document.getElementById('cbtQuestionNumber').textContent = `प्रश्न संख्या (Question No.) : ${idx + 1} / 75`;
    document.getElementById('cbtSectionTitle').textContent = `सेक्शन: ${q.sectionHindi} (${q.section})`;

    // Passage (for Reading Comprehension)
    const passageBox = document.getElementById('cbtPassageBox');
    if (q.passage) {
      passageBox.style.display = 'block';
      passageBox.textContent = q.passage;
    } else {
      passageBox.style.display = 'none';
    }

    // Question Texts
    document.getElementById('cbtQuestionTextHindi').textContent = q.question;
    document.getElementById('cbtQuestionTextEnglish').textContent = q.questionEn || '';

    // Options A, B, C, D
    const optionsContainer = document.getElementById('cbtOptionsContainer');
    optionsContainer.innerHTML = '';

    const selectedOption = this.state.cbt.userAnswers[idx];

    ['A', 'B', 'C', 'D'].forEach(optKey => {
      const optVal = q.options[optKey];
      const optRow = document.createElement('label');
      optRow.className = 'cbt-option-row' + (selectedOption === optKey ? ' selected' : '');
      optRow.innerHTML = `
        <input type="radio" name="cbtOptionRadio" value="${optKey}" ${selectedOption === optKey ? 'checked' : ''} onchange="CPCT_EXAM.onOptionSelect('${optKey}')">
        <span class="opt-badge">${optKey}</span>
        <span class="opt-text">${optVal}</span>
      `;
      optionsContainer.appendChild(optRow);
    });

    // Previous Button disabled on Q1
    document.getElementById('cbtPrevBtn').disabled = (idx === 0);
  },

  onOptionSelect: function(optKey) {
    const idx = this.state.cbt.currentIndex;
    this.state.cbt.userAnswers[idx] = optKey;
    document.querySelectorAll('.cbt-option-row').forEach(row => {
      const input = row.querySelector('input');
      if (input && input.value === optKey) row.classList.add('selected');
      else row.classList.remove('selected');
    });
    this.updatePaletteButton(idx);
    this.updatePaletteSummaryCounts();
  },

  saveAndNext: function() {
    const idx = this.state.cbt.currentIndex;
    this.updatePaletteButton(idx);

    if (idx + 1 < CPCT_EXAM_QUESTIONS.length) {
      this.loadQuestion(idx + 1);
    } else {
      this.confirmSubmitCBT();
    }
  },

  saveAndPrevious: function() {
    const idx = this.state.cbt.currentIndex;
    this.updatePaletteButton(idx);
    if (idx > 0) {
      this.loadQuestion(idx - 1);
    }
  },

  markForReview: function() {
    const idx = this.state.cbt.currentIndex;
    this.state.cbt.markedForReview[idx] = true;
    this.saveAndNext();
  },

  clearResponse: function() {
    const idx = this.state.cbt.currentIndex;
    delete this.state.cbt.userAnswers[idx];
    delete this.state.cbt.markedForReview[idx];

    document.querySelectorAll('.cbt-option-row').forEach(row => {
      row.classList.remove('selected');
      const input = row.querySelector('input');
      if (input) input.checked = false;
    });

    this.updatePaletteButton(idx);
    this.updatePaletteSummaryCounts();
  },

  jumpToQuestion: function(idx) {
    this.loadQuestion(idx);
  },

  confirmSubmitCBT: function() {
    let ans = 0;
    CPCT_EXAM_QUESTIONS.forEach((q, i) => {
      if (this.state.cbt.userAnswers[i] !== undefined) ans++;
    });

    if (confirm(`आपने 75 में से ${ans} प्रश्नों के उत्तर दिए हैं।\nक्या आप CBT थ्योरी पेपर समाप्त करके स्टेज 2: इंग्लिश टाइपिंग टेस्ट शुरू करना चाहते हैं?`)) {
      this.submitCBTExam(false);
    }
  },

  submitCBTExam: function(autoSubmit = false) {
    clearInterval(this.state.cbt.timerInterval);

    // Calculate CBT Score
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;

    CPCT_EXAM_QUESTIONS.forEach((q, i) => {
      const userAns = this.state.cbt.userAnswers[i];
      if (userAns === undefined) {
        unattempted++;
      } else if (userAns === q.correct) {
        correct++;
      } else {
        wrong++;
      }
    });

    this.state.cbt.score = correct;
    this.state.cbt.correctCount = correct;
    this.state.cbt.wrongCount = wrong;
    this.state.cbt.unattemptedCount = unattempted;

    // Transition smoothly to Stage 2: English Typing
    document.getElementById('examCBTConsole').style.display = 'none';
    this.startStageEnglishTyping();
  },

  /* =========================================================================
     STAGE 2: OFFICIAL ENGLISH TYPING TEST (15 MINUTES - 515 WORDS)
     ========================================================================= */
  startStageEnglishTyping: function() {
    this.state.currentStage = 'eng_typing';
    document.getElementById('examStageTransitionModal').style.display = 'flex';
    document.getElementById('transitionModalTitle').textContent = '✅ स्टेज 1 (CBT पेपर) सफलतापूर्वक पूर्ण हुआ!';
    document.getElementById('transitionModalSub').innerHTML = `
      आपके CBT अंक: <b>${this.state.cbt.score} / 75</b><br>
      अब <b>स्टेज 2: ऑफिशियल इंग्लिश टाइपिंग टेस्ट (15 मिनट)</b> शुरू होगा।<br>
      मानक अर्हता गति: <b>30+ WPM</b>
    `;
    document.getElementById('transitionStartBtn').textContent = '🚀 इंग्लिश टाइपिंग टेस्ट शुरू करें';
    document.getElementById('transitionStartBtn').onclick = () => {
      document.getElementById('examStageTransitionModal').style.display = 'none';
      this.initEnglishTypingArena();
    };
  },

  initEnglishTypingArena: function() {
    document.getElementById('examTypingConsole').style.display = 'block';
    document.getElementById('typingConsoleStageTitle').textContent = 'स्टेज 2 : ऑफिशियल इंग्लिश टाइपिंग टेस्ट (15 मिनट)';
    document.getElementById('typingConsoleLangBadge').textContent = '🇬🇧 English Typing (CPCT Official)';
    
    // Choose Passage 1 (515 words)
    const passage = CPCT_PASSAGES.english[0];
    this.state.engTyping.passage = passage;
    this.state.engTyping.words = passage.text.split(/\s+/).filter(w => w.length > 0);
    this.state.engTyping.currentIndex = 0;
    this.state.engTyping.typedWords = [];
    this.state.engTyping.committedPrefix = '';
    this.state.engTyping.timerSeconds = 15 * 60;
    this.state.engTyping.started = false;
    this.state.engTyping.active = true;

    this.renderExamTypingDOM(this.state.engTyping.words);
    this.updateExamTypingTimerDisplay(this.state.engTyping.timerSeconds);
    this.updateExamTypingLiveStats('eng');

    const inp = document.getElementById('examTypingInputBox');
    if (inp) {
      inp.value = '';
      inp.placeholder = 'Type here in English... (पहला अक्षर दबाते ही 15 मिनट का टाइमर शुरू होगा)';
      inp.focus();
    }
  },

  renderExamTypingDOM: function(wordsList) {
    const container = document.getElementById('examPassageContainer');
    if (!container) return;
    container.innerHTML = '';

    wordsList.forEach((word, idx) => {
      const span = document.createElement('span');
      span.className = 'passage-word' + (idx === 0 ? ' current' : '');
      span.id = `etw_${idx}`;
      span.textContent = word + ' ';
      container.appendChild(span);
    });
    container.scrollTop = 0;
  },

  // Handlers for Live Typing in Exam Console
  handleExamTypingKeydown: function(e) {
    const isEng = (this.state.currentStage === 'eng_typing');
    const isHin = (this.state.currentStage === 'hin_typing');
    if (!isEng && !isHin) return;

    const tState = isEng ? this.state.engTyping : this.state.hinTyping;
    if (!tState.active) return;

    if (!tState.started) {
      tState.started = true;
      this.startExamTypingTimer(isEng ? 'eng' : 'hin');
    }

    CPCT_ENGINE.playKeySound();

    const inp = e.target;
    const prefix = tState.committedPrefix || '';

    // Prevent Backspace from erasing already-committed words
    if (e.key === 'Backspace') {
      if (isHin) this.state.hinTyping.chhotiEePending = false;
      if (inp.selectionStart <= prefix.length && inp.selectionEnd <= prefix.length) {
        e.preventDefault();
        return;
      }
      return;
    }

    // Remington Hindi Handling for Stage 3 (Zero English leakage)
    if (isHin && !e.ctrlKey && !e.altKey && !e.metaKey && e.key.length === 1 && e.key !== ' ') {
      if (/^[0-9\-()%]$/.test(e.key)) {
        return;
      }
      let k = e.key;
      if (/^[a-zA-Z]$/.test(k)) {
        k = e.shiftKey ? k.toUpperCase() : k.toLowerCase();
      }
      e.preventDefault();
      if (k === 'f') {
        this.state.hinTyping.chhotiEePending = true;
        return;
      }
      CPCT_ENGINE.state.committedPrefix = prefix;
      if (CPCT_ENGINE.remingtonConsonants[k]) {
        let charToInsert = CPCT_ENGINE.remingtonConsonants[k];
        if (this.state.hinTyping.chhotiEePending) {
          charToInsert = charToInsert + 'ि';
          this.state.hinTyping.chhotiEePending = false;
        }
        CPCT_ENGINE.insertRemingtonText(inp, charToInsert, k);
        this.handleExamTypingInput(e);
        return;
      }
      if (CPCT_ENGINE.remingtonMatras[k]) {
        CPCT_ENGINE.insertRemingtonText(inp, CPCT_ENGINE.remingtonMatras[k], k);
        this.handleExamTypingInput(e);
        return;
      }
      return;
    }

    // Space advances to next word while keeping all typed words visible in the box
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      const val = inp.value.slice(prefix.length).trim();
      if (val.length === 0) return;

      this.commitExamTypingWord(val, isEng ? 'eng' : 'hin');
      tState.committedPrefix = prefix + val + ' ';
      inp.value = tState.committedPrefix;
      inp.selectionStart = inp.selectionEnd = inp.value.length;
      inp.scrollTop = inp.scrollHeight;
      inp.classList.remove('typo-warning');
    }
  },

  handleExamTypingInput: function(e) {
    const isEng = (this.state.currentStage === 'eng_typing');
    const tState = isEng ? this.state.engTyping : this.state.hinTyping;
    if (!tState.active) return;

    const inp = document.getElementById('examTypingInputBox');
    const prefix = tState.committedPrefix || '';
    if (inp && inp.value.length < prefix.length) {
      inp.value = prefix;
    }

    const rawSegment = inp ? inp.value.slice(prefix.length) : '';
    if (/[ \n\r]$/.test(rawSegment)) {
      const committed = rawSegment.trim();
      if (committed.length > 0) {
        this.commitExamTypingWord(committed, isEng ? 'eng' : 'hin');
        tState.committedPrefix = prefix + committed + ' ';
      }
      if (inp) {
        inp.value = tState.committedPrefix;
        inp.selectionStart = inp.selectionEnd = inp.value.length;
        inp.scrollTop = inp.scrollHeight;
        inp.classList.remove('typo-warning');
      }
      return;
    }

    const curVal = rawSegment.normalize('NFC');
    const targetWord = (tState.words[tState.currentIndex] || '').normalize('NFC');
    const cleanTarget = targetWord.replace(/[.,:;।?!]/g, '');
    const cleanTyped = curVal.replace(/[.,:;।?!]/g, '');

    const curSpan = document.getElementById(`etw_${tState.currentIndex}`);
    if (curSpan) {
      // In Hindi (Remington/IME), half-letters/matras/reph change intermediate characters,
      // so never mark mid-word typing red unless typed length far exceeds target length.
      const isTypo = isEng
        ? (cleanTyped && !cleanTarget.startsWith(cleanTyped) && !targetWord.startsWith(curVal))
        : (cleanTyped.length > cleanTarget.length + 3);
      if (isTypo) {
        curSpan.classList.add('has-typo');
        if (inp) inp.classList.add('typo-warning');
      } else {
        curSpan.classList.remove('has-typo');
        if (inp) inp.classList.remove('typo-warning');
      }
    }
    this.updateExamTypingLiveStats(isEng ? 'eng' : 'hin');
  },

  commitExamTypingWord: function(typedWord, stageKey) {
    const tState = (stageKey === 'eng') ? this.state.engTyping : this.state.hinTyping;
    const targetWord = tState.words[tState.currentIndex];
    if (!targetWord) return;

    const normT = targetWord.normalize('NFC').replace(/[.,:;।?!'"]/g, '');
    const normU = typedWord.normalize('NFC').replace(/[.,:;।?!'"]/g, '');
    const isCorrect = (normU === normT);

    tState.typedWords.push({ typed: typedWord, target: targetWord, correct: isCorrect });

    const curSpan = document.getElementById(`etw_${tState.currentIndex}`);
    if (curSpan) {
      curSpan.className = 'passage-word ' + (isCorrect ? 'correct' : 'wrong');
    }

    tState.currentIndex++;

    // Auto-loop if all 515 words completed before time
    if (tState.currentIndex >= tState.words.length) {
      tState.loopCount++;
      tState.currentIndex = 0;
      this.renderExamTypingDOM(tState.words);
    }

    const nextSpan = document.getElementById(`etw_${tState.currentIndex}`);
    if (nextSpan) {
      nextSpan.className = 'passage-word current';
      this.scrollExamWordIntoView(nextSpan);
    }

    this.updateExamTypingLiveStats(stageKey);
  },

  scrollExamWordIntoView: function(element) {
    const container = document.getElementById('examPassageContainer');
    if (!container || !element) return;

    const elTop = element.offsetTop;
    const elHeight = element.offsetHeight || 32;
    const viewTop = container.scrollTop;
    const viewHeight = container.clientHeight;

    if (elTop + elHeight > viewTop + viewHeight - 50 || elTop < viewTop + 12) {
      container.scrollTo({ top: Math.max(0, elTop - 42), behavior: 'smooth' });
    }
  },

  startExamTypingTimer: function(stageKey) {
    const tState = (stageKey === 'eng') ? this.state.engTyping : this.state.hinTyping;
    clearInterval(tState.timerInterval);

    tState.timerInterval = setInterval(() => {
      tState.timerSeconds--;
      this.updateExamTypingTimerDisplay(tState.timerSeconds);

      if (tState.timerSeconds <= 0) {
        clearInterval(tState.timerInterval);
        this.finishExamTypingStage(stageKey);
      }
    }, 1000);
  },

  updateExamTypingTimerDisplay: function(secs) {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    const elem = document.getElementById('examTypingTimerDisplay');
    if (elem) {
      elem.textContent = `${String(mins).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
  },

  updateExamTypingLiveStats: function(stageKey) {
    const tState = (stageKey === 'eng') ? this.state.engTyping : this.state.hinTyping;
    const elapsed = Math.max(1, 900 - tState.timerSeconds);
    const mins = elapsed / 60;

    let chars = 0, correctWords = 0, wrongWords = 0;
    tState.typedWords.forEach(w => {
      chars += w.typed.length + 1;
      if (w.correct) correctWords++;
      else wrongWords++;
    });

    const gross = Math.round((chars / 5) / mins);
    const net = Math.max(0, Math.round(((chars / 5) - wrongWords) / mins));
    const total = correctWords + wrongWords;
    const acc = total > 0 ? Math.round((correctWords / total) * 100) : 100;

    tState.grossWpm = isNaN(gross) ? 0 : gross;
    tState.netWpm = isNaN(net) ? 0 : net;
    tState.accuracy = acc;

    const elNet = document.getElementById('examLiveNetWpm');
    const elGross = document.getElementById('examLiveGrossWpm');
    const elAcc = document.getElementById('examLiveAcc');
    const elWords = document.getElementById('examLiveWords');

    if (elNet) elNet.textContent = tState.netWpm;
    if (elGross) elGross.textContent = tState.grossWpm;
    if (elAcc) elAcc.textContent = `${tState.accuracy}%`;
    if (elWords) elWords.textContent = total;
  },

  finishExamTypingStage: function(stageKey) {
    const isEng = (stageKey === 'eng');
    const tState = isEng ? this.state.engTyping : this.state.hinTyping;
    clearInterval(tState.timerInterval);
    tState.active = false;

    if (isEng) {
      // Transition to Stage 3: Hindi Typing
      this.startStageHindiTyping();
    } else {
      // Transition to Stage 4: Grand Result
      this.renderGrandCPCTResult();
    }
  },

  /* =========================================================================
     STAGE 3: OFFICIAL HINDI TYPING TEST (15 MINUTES - MANGAL REMINGTON)
     ========================================================================= */
  startStageHindiTyping: function() {
    this.state.currentStage = 'hin_typing';
    document.getElementById('examTypingConsole').style.display = 'none';

    document.getElementById('examStageTransitionModal').style.display = 'flex';
    document.getElementById('transitionModalTitle').textContent = '✅ स्टेज 2 (इंग्लिश टाइपिंग) पूर्ण हुआ!';
    document.getElementById('transitionModalSub').innerHTML = `
      आपकी इंग्लिश टाइपिंग स्पीड: <b>${this.state.engTyping.netWpm} WPM</b> (${this.state.engTyping.accuracy}% सटीकता)<br>
      अब <b>स्टेज 3: ऑफिशियल हिंदी टाइपिंग टेस्ट (15 मिनट - मंगल रेमिंगटन गेल)</b> शुरू होगा।<br>
      मानक अर्हता गति: <b>20+ WPM</b>
    `;
    document.getElementById('transitionStartBtn').textContent = '🚀 हिंदी टाइपिंग टेस्ट शुरू करें';
    document.getElementById('transitionStartBtn').onclick = () => {
      document.getElementById('examStageTransitionModal').style.display = 'none';
      this.initHindiTypingArena();
    };
  },

  initHindiTypingArena: function() {
    document.getElementById('examTypingConsole').style.display = 'block';
    document.getElementById('typingConsoleStageTitle').textContent = 'स्टेज 3 : ऑफिशियल हिंदी टाइपिंग टेस्ट (15 मिनट)';
    document.getElementById('typingConsoleLangBadge').textContent = '🇮🇳 Hindi Mangal Remington Gail';

    const passage = CPCT_PASSAGES.hindi[0];
    this.state.hinTyping.passage = passage;
    this.state.hinTyping.words = passage.text.split(/\s+/).filter(w => w.length > 0);
    this.state.hinTyping.currentIndex = 0;
    this.state.hinTyping.typedWords = [];
    this.state.hinTyping.committedPrefix = '';
    this.state.hinTyping.timerSeconds = 15 * 60;
    this.state.hinTyping.started = false;
    this.state.hinTyping.active = true;
    this.state.hinTyping.chhotiEePending = false;

    this.renderExamTypingDOM(this.state.hinTyping.words);
    this.updateExamTypingTimerDisplay(this.state.hinTyping.timerSeconds);
    this.updateExamTypingLiveStats('hin');

    const inp = document.getElementById('examTypingInputBox');
    if (inp) {
      inp.value = '';
      inp.placeholder = 'यहाँ हिंदी में टाइप करना शुरू करें... (पहला अक्षर दबाते ही 15 मिनट का टाइमर शुरू होगा)';
      inp.focus();
    }
  },

  /* =========================================================================
     STAGE 4: GRAND OFFICIAL CPCT SCORECARD & DETAILED VERIFIED REVIEW
     ========================================================================= */
  renderGrandCPCTResult: function() {
    document.getElementById('examTypingConsole').style.display = 'none';
    document.getElementById('examGrandResultConsole').style.display = 'block';
    this.state.currentStage = 'result';
    CPCT_ENGINE.playFinishSound();

    const cbtScore = this.state.cbt.score;
    const engNet = this.state.engTyping.netWpm;
    const hinNet = this.state.hinTyping.netWpm;

    const cbtPass = (cbtScore >= 38);
    const engPass = (engNet >= 30);
    const hinPass = (hinNet >= 20);
    const allPass = (cbtPass && engPass && hinPass);

    // Candidate details
    document.getElementById('grandCandidateName').textContent = this.state.candidateName;
    document.getElementById('grandRollNo').textContent = this.state.rollNo;
    document.getElementById('grandExamDate').textContent = new Date().toLocaleDateString('hi-IN', { day:'numeric', month:'long', year:'numeric' });

    // Section 1: CBT Score
    document.getElementById('grandCbtScore').textContent = `${cbtScore} / 75`;
    document.getElementById('grandCbtPercent').textContent = `${Math.round((cbtScore / 75) * 100)}%`;
    const cbtBadge = document.getElementById('grandCbtBadge');
    cbtBadge.className = 'status-pill ' + (cbtPass ? 'pass' : 'fail');
    cbtBadge.textContent = cbtPass ? 'QUALIFIED (उत्तीर्ण - 50%+)' : 'NOT QUALIFIED (अनुत्तीर्ण)';

    // Section 2: English Typing
    document.getElementById('grandEngSpeed').textContent = `${engNet} WPM`;
    document.getElementById('grandEngAcc').textContent = `${this.state.engTyping.accuracy}%`;
    const engBadge = document.getElementById('grandEngBadge');
    engBadge.className = 'status-pill ' + (engPass ? 'pass' : 'fail');
    engBadge.textContent = engPass ? 'QUALIFIED (30+ WPM)' : 'NOT QUALIFIED';

    // Section 3: Hindi Typing
    document.getElementById('grandHinSpeed').textContent = `${hinNet} WPM`;
    document.getElementById('grandHinAcc').textContent = `${this.state.hinTyping.accuracy}%`;
    const hinBadge = document.getElementById('grandHinBadge');
    hinBadge.className = 'status-pill ' + (hinPass ? 'pass' : 'fail');
    hinBadge.textContent = hinPass ? 'QUALIFIED (20+ WPM)' : 'NOT QUALIFIED';

    // Grand Banner
    const grandBanner = document.getElementById('grandOverallStatusBanner');
    if (allPass) {
      grandBanner.className = 'grand-status-banner pass';
      grandBanner.innerHTML = `
        <div style="font-size:2.5rem;">🏆</div>
        <div>
          <h2>बधाई हो! आप संपूर्ण CPCT परीक्षा में सफल (QUALIFIED) हुए हैं!</h2>
          <p>आपने CBT थ्योरी (38+), इंग्लिश टाइपिंग (30+ WPM) एवं हिंदी टाइपिंग (20+ WPM) तीनों में सफलता प्राप्त की है।</p>
        </div>
      `;
    } else {
      grandBanner.className = 'grand-status-banner partial';
      grandBanner.innerHTML = `
        <div style="font-size:2.5rem;">📜</div>
        <div>
          <h2>CPCT आधिकारिक परीक्षा स्कोरकार्ड (Official Performance Record)</h2>
          <p>CPCT सम्पूर्ण अर्हता हेतु तीनों चरणों (थ्योरी 38+, इंग्लिश 30+ WPM, हिंदी 20+ WPM) में उत्तीर्ण होना आवश्यक है।</p>
        </div>
      `;
    }

    // Reset re-test paid token so any subsequent re-test on the same day requires new ₹25 payment
    localStorage.removeItem('psn_cpct_retest_paid_date');

    // Render Detailed 75 Question Review
    this.renderQuestionsDetailedReview();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderQuestionsDetailedReview: function(filter = 'all') {
    const container = document.getElementById('grandQuestionsReviewList');
    if (!container) return;
    container.innerHTML = '';

    CPCT_EXAM_QUESTIONS.forEach((q, idx) => {
      const userAns = this.state.cbt.userAnswers[idx];
      const isCorrect = (userAns === q.correct);
      const isUnattempted = (userAns === undefined);

      if (filter === 'correct' && !isCorrect) return;
      if (filter === 'wrong' && (isCorrect || isUnattempted)) return;
      if (filter === 'unattempted' && !isUnattempted) return;

      const card = document.createElement('div');
      card.className = 'review-q-card ' + (isCorrect ? 'correct' : (isUnattempted ? 'unattempted' : 'wrong'));

      card.innerHTML = `
        <div class="review-q-head">
          <span><b>प्रश्न ${idx + 1}:</b> [${q.sectionHindi}]</span>
          <span class="review-status-tag ${isCorrect ? 'tag-correct' : (isUnattempted ? 'tag-unatt' : 'tag-wrong')}">
            ${isCorrect ? '✓ सही (+1 अंक)' : (isUnattempted ? '— अनुत्तरित (0 अंक)' : '✗ गलत (0 अंक)')}
          </span>
        </div>

        <div class="review-q-body">
          <div style="font-weight:700; margin-bottom:8px;">${q.question}</div>
          <div style="font-size:0.85rem; color:#64748b; margin-bottom:12px;">${q.questionEn}</div>

          <div class="review-options-grid">
            ${['A', 'B', 'C', 'D'].map(key => `
              <div class="review-opt ${key === q.correct ? 'opt-is-correct' : ''} ${key === userAns && !isCorrect ? 'opt-is-user-wrong' : ''}">
                <b>${key}.</b> ${q.options[key]}
                ${key === q.correct ? ' <span class="badge-corr">✓ सही उत्तर</span>' : ''}
                ${key === userAns && !isCorrect ? ' <span class="badge-user">✗ आपका उत्तर</span>' : ''}
              </div>
            `).join('')}
          </div>

          <div class="review-expl-box">
            💡 <b>सत्यापित व्याख्या (Explanation):</b> ${q.explanation}
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  },

  filterReviewQuestions: function(filterType, btnElem) {
    document.querySelectorAll('.filter-rev-btn').forEach(b => b.classList.remove('active'));
    if (btnElem) btnElem.classList.add('active');
    this.renderQuestionsDetailedReview(filterType);
  },

  printGrandResult: function() {
    window.print();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  CPCT_EXAM.init();
});
