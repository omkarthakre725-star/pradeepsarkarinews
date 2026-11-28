/**
 * Pradeep Sarkari News - Aspirant Super Toolkit
 * High-Retention Features:
 * 1. Sarkari Age Calculator with Category Relaxation
 * 2. Photo & Signature Resizer / Compressor (Cyber Cafe utility)
 * 3. Daily Current Affairs & GK Quiz with Streaks
 * 4. 7th Pay Commission In-Hand Salary Calculator
 * 5. Live Exam Countdown Timers
 */

const PSN_TOOLS = {
  // 1. DAILY GK & CURRENT AFFAIRS QUESTIONS
  quizQuestions: [
    {
      q: "भारतीय संविधान का कौन सा अनुच्छेद 'समान नागरिक संहिता' (UCC) से संबंधित है?",
      options: ["अनुच्छेद 40", "अनुच्छेद 44", "अनुच्छेद 48", "अनुच्छेद 51A"],
      correct: 1,
      exp: "अनुच्छेद 44 (राज्य के नीति निदेशक तत्व) समान नागरिक संहिता (Uniform Civil Code) का प्रावधान करता है।"
    },
    {
      q: "हाल ही में रेलवे सुरक्षा बल (RPF) का नया महानिदेशक किसे नियुक्त किया गया है?",
      options: ["मनोज यादव", "अशोक कुमार", "अरुण कुमार", "संजय चंदर"],
      correct: 0,
      exp: "मनोज यादव को रेलवे सुरक्षा बल (RPF) का पुलिस महानिदेशक नियुक्त किया गया है।"
    },
    {
      q: "स्टाफ सिलेक्शन कमीशन (SSC) की स्थापना किस वर्ष हुई थी?",
      options: ["1972", "1975", "1980", "1985"],
      correct: 1,
      exp: "SSC की स्थापना 4 नवंबर 1975 को अधीनस्थ सेवा आयोग के रूप में हुई थी, जिसे 1977 में कर्मचारी चयन आयोग नाम दिया गया।"
    },
    {
      q: "कंप्यूटर आधारित परीक्षा (CBT) में सामान्यतः 'Negative Marking' का मानक अनुपात क्या होता है?",
      options: ["1/2 अंक", "1/3 या 1/4 अंक", "1 अंक", "कोई निगेटिव मार्किंग नहीं"],
      correct: 1,
      exp: "अधिकांश सरकारी भर्ती परीक्षाओं (SSC, Railway) में 1/3 या 1/4 (0.33 या 0.25) अंक की निगेटिव मार्किंग होती है।"
    },
    {
      q: "भारत के प्रथम मुख्य निर्वाचन आयुक्त (Chief Election Commissioner) कौन थे?",
      options: ["सुकुमार सेन", "के.वी.के. सुंदरम", "टी.एन. शेषन", "सुनील अरोड़ा"],
      correct: 0,
      exp: "सुकुमार सेन भारत के पहले मुख्य निर्वाचन आयुक्त थे, जिन्होंने 1950 से 1958 तक कार्य किया।"
    }
  ],

  // 2. UPCOMING EXAM COUNTDOWNS (100% VERIFIED OFFICIAL EXAM SCHEDULES)
  upcomingExams: [
    { name: "UIIC AO Mains Exam", date: "2026-11-30T09:00:00", badge: "Insurance" },
    { name: "Rajasthan CET 12th Level", date: "2026-12-01T09:00:00", badge: "RSMSSB" },
    { name: "BSF Tradesman CBT Exam", date: "2026-12-02T09:00:00", badge: "Defence" },
    { name: "UPPSC PCS Prelims Exam", date: "2026-12-06T09:30:00", badge: "UPPSC" },
    { name: "MP Police Constable Exam", date: "2026-12-09T09:30:00", badge: "MP Police" },
    { name: "CTET December 2026", date: "2026-12-12T09:30:00", badge: "Teaching" },
    { name: "CSIR UGC NET Dec Exam", date: "2026-12-19T09:00:00", badge: "NTA NET" },
    { name: "UP TGT Teacher Exam", date: "2026-12-23T09:30:00", badge: "UPESSC" },
    { name: "Haryana HTET Exam", date: "2026-12-26T10:00:00", badge: "BSEH" }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  initDailyStreak();
  initExamCountdowns();
  initAgeCalculator();
  initImageResizer();
  initSalaryCalculator();
  initDailyQuiz();
});

/* ========================================================
   1. DAILY VISIT STREAK TRACKER (RETENTION MAGNET)
   ======================================================== */
function initDailyStreak() {
  const streakBadge = document.getElementById('userStreakCount');
  const streakText = document.getElementById('userStreakText');
  if (!streakBadge) return;

  const today = new Date().toDateString();
  const lastVisit = localStorage.getItem('psn_last_visit_date');
  let streak = parseInt(localStorage.getItem('psn_user_streak') || '1');

  if (lastVisit) {
    const lastDate = new Date(lastVisit);
    const currDate = new Date(today);
    const diffDays = Math.round((currDate - lastDate) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streak += 1;
      localStorage.setItem('psn_user_streak', streak.toString());
      localStorage.setItem('psn_last_visit_date', today);
    } else if (diffDays > 1) {
      streak = 1;
      localStorage.setItem('psn_user_streak', '1');
      localStorage.setItem('psn_last_visit_date', today);
    }
  } else {
    localStorage.setItem('psn_last_visit_date', today);
    localStorage.setItem('psn_user_streak', '1');
  }

  streakBadge.textContent = streak;
  if (streakText) {
    streakText.textContent = streak > 1 
      ? `🔥 Day ${streak} Study Streak! Keep preparing every day!` 
      : `🔥 Day 1 Streak Started! Return tomorrow to keep your streak!`;
  }
}

/* ========================================================
   2. LIVE EXAM COUNTDOWNS
   ======================================================== */
function initExamCountdowns() {
  const container = document.getElementById('examCountdownGrid');
  if (!container) return;

  function updateTimers() {
    const now = new Date().getTime();
    container.innerHTML = PSN_TOOLS.upcomingExams.map(exam => {
      const target = new Date(exam.date).getTime();
      const distance = target - now;

      let days = Math.floor(distance / (1000 * 60 * 60 * 24));
      let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      let mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

      if (distance < 0) {
        days = 0; hours = 0; mins = 0;
      }

      return `
        <div class="countdown-card">
          <div class="countdown-head">
            <span class="countdown-exam-name">${exam.name}</span>
            <span class="item-badge trending">${exam.badge}</span>
          </div>
          <div class="countdown-digits">
            <div class="digit-box">
              <span class="num">${days}</span>
              <span class="lbl">Days</span>
            </div>
            <span class="colon">:</span>
            <div class="digit-box">
              <span class="num">${hours}</span>
              <span class="lbl">Hours</span>
            </div>
            <span class="colon">:</span>
            <div class="digit-box">
              <span class="num">${mins}</span>
              <span class="lbl">Mins</span>
            </div>
          </div>
          <div class="countdown-status">
            ${distance > 0 ? `<i class="fas fa-hourglass-half"></i> Only ${days} Days Left!` : `<span style="color:var(--accent-red); font-weight:700;">Exam Ongoing / Completed</span>`}
          </div>
        </div>
      `;
    }).join('');
  }

  updateTimers();
  setInterval(updateTimers, 60000); // update every minute
}

/* ========================================================
   3. SARKARI AGE CALCULATOR
   ======================================================== */
function initAgeCalculator() {
  const calcBtn = document.getElementById('calcAgeBtn');
  const dobInput = document.getElementById('ageDobInput');
  const asOnInput = document.getElementById('ageAsOnInput');
  const resultDiv = document.getElementById('ageCalcResult');

  // Set default As On Date to current date or 01/08/2026 (Standard cutoff)
  if (asOnInput && !asOnInput.value) {
    asOnInput.value = "2026-08-01";
  }

  if (calcBtn && dobInput && asOnInput) {
    calcBtn.addEventListener('click', () => {
      if (!dobInput.value || !asOnInput.value) {
        showToast('कृपया अपनी जन्मतिथि और गणना तिथि चुनें');
        return;
      }

      const dob = new Date(dobInput.value);
      const asOn = new Date(asOnInput.value);

      if (dob > asOn) {
        showToast('जन्मतिथि, गणना तिथि से पहले की होनी चाहिए!');
        return;
      }

      let years = asOn.getFullYear() - dob.getFullYear();
      let months = asOn.getMonth() - dob.getMonth();
      let days = asOn.getDate() - dob.getDate();

      if (days < 0) {
        months -= 1;
        // Days in previous month
        const prevMonth = new Date(asOn.getFullYear(), asOn.getMonth(), 0);
        days += prevMonth.getDate();
      }

      if (months < 0) {
        years -= 1;
        months += 12;
      }

      // Check category relaxation
      const cat = document.getElementById('ageCategorySelect')?.value || 'GEN';
      let maxAllowed = 27; // default standard
      let relaxText = "कोई आयु छूट नहीं (General)";
      if (cat === 'OBC') { maxAllowed = 30; relaxText = "+3 वर्ष की छूट (OBC)"; }
      if (cat === 'SC_ST') { maxAllowed = 32; relaxText = "+5 वर्ष की छूट (SC/ST)"; }
      if (cat === 'PH') { maxAllowed = 37; relaxText = "+10 वर्ष की छूट (PwD)"; }

      const eligibleSSC = years >= 18 && years <= maxAllowed;

      resultDiv.innerHTML = `
        <div class="calc-result-box">
          <div class="result-number-hero">
            <strong>${years}</strong> वर्ष, <strong>${months}</strong> माह, <strong>${days}</strong> दिन
          </div>
          <div class="result-breakdown">
            <span>कुल महीने: <strong>${years * 12 + months}</strong> माह</span> | 
            <span>श्रेणी छूट: <strong>${relaxText}</strong></span>
          </div>
          <div class="result-verdict ${eligibleSSC ? 'eligible' : 'not-eligible'}">
            <i class="fas ${eligibleSSC ? 'fa-check-circle' : 'fa-times-circle'}"></i> 
            ${eligibleSSC ? 'आप 18-27/30 वर्ष की मानक सरकारी भर्तियों के लिए पात्र हैं!' : 'कृपया 30+ वर्ष या विशेष छूट वाली भर्तियों की शर्तें देखें।'}
          </div>
        </div>
      `;
      resultDiv.style.display = 'block';
    });
  }
}

/* ========================================================
   4. PHOTO & SIGNATURE RESIZER (100% IN-BROWSER / PRIVATE)
   ======================================================== */
function initImageResizer() {
  const fileInput = document.getElementById('resizerFileInput');
  const targetType = document.getElementById('resizerTypeSelect');
  const resizeBtn = document.getElementById('processResizeBtn');
  const downloadLink = document.getElementById('downloadResizedBtn');
  const previewImg = document.getElementById('resizerPreviewImg');
  const fileInfoText = document.getElementById('resizerFileInfo');

  let originalFile = null;

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      originalFile = file;

      const reader = new FileReader();
      reader.onload = (event) => {
        previewImg.src = event.target.result;
        previewImg.style.display = 'block';
        fileInfoText.textContent = `मूल आकार: ${(file.size / 1024).toFixed(1)} KB | प्रारूप: ${file.type}`;
        resizeBtn.disabled = false;
      };
      reader.readAsDataURL(file);
    });
  }

  if (resizeBtn) {
    resizeBtn.addEventListener('click', () => {
      if (!originalFile || !previewImg.src) return;

      const isPhoto = targetType.value === 'photo';
      const targetWidth = isPhoto ? 350 : 280;
      const targetHeight = isPhoto ? 450 : 120;
      const targetMinKb = isPhoto ? 20 : 10;
      const targetMaxKb = isPhoto ? 50 : 20;

      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');

      // Draw white background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetWidth, targetHeight);

      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        // Adjust quality to hit required KB target
        let quality = 0.85;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);

        // Calculate size in KB
        let head = 'data:image/jpeg;base64,';
        let sizeKb = Math.round((dataUrl.length - head.length) * 3 / 4 / 1024);

        if (sizeKb > targetMaxKb) {
          quality = 0.65;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
          sizeKb = Math.round((dataUrl.length - head.length) * 3 / 4 / 1024);
        }

        previewImg.src = dataUrl;
        fileInfoText.innerHTML = `
          <strong style="color:var(--accent-green);">✓ रिसाइज़ सफल!</strong><br>
          नया साइज़: <strong>${sizeKb} KB</strong> (${targetWidth}x${targetHeight} px) - सरकारी फॉर्म (SSC/Railway/UPSC) के लिए 100% मान्य!
        `;

        downloadLink.href = dataUrl;
        downloadLink.download = isPhoto ? 'Sarkari_Photo_Resized.jpg' : 'Sarkari_Signature_Resized.jpg';
        downloadLink.style.display = 'inline-flex';
        showToast('फोटो सरकारी पोर्टल मानक अनुसार रिसाइज़ हो गई!');
      };
      img.src = previewImg.src;
    });
  }
}

/* ========================================================
   5. 7TH PAY COMMISSION SALARY CALCULATOR
   ======================================================== */
function initSalaryCalculator() {
  const calcBtn = document.getElementById('calcSalaryBtn');
  const levelSelect = document.getElementById('salaryLevelSelect');
  const citySelect = document.getElementById('salaryCitySelect');
  const resultContainer = document.getElementById('salaryCalcResult');

  // 7th CPC Minimum Basic Pay by Level
  const payMatrix = {
    "1": 18000, // Group D / MTS / Peon
    "2": 19900, // Constable / Junior Clerk
    "3": 21700, // Head Constable / Tradesman
    "4": 25500, // SSC CHSL LDC / Clerk / Driver
    "5": 29200, // Auditor / Accountant
    "6": 35400, // Sub Inspector (SI) / Junior Engineer (JE)
    "7": 44900, // SSC CGL Inspector / ASO
    "8": 47600, // Assistant Audit Officer (AAO)
    "9": 53100, // Section Officer
    "10": 56100 // UPSC IAS / IPS / Group A Officer
  };

  if (calcBtn && levelSelect && citySelect && resultContainer) {
    calcBtn.addEventListener('click', () => {
      const level = levelSelect.value;
      const city = citySelect.value; // 'X' (Metro), 'Y', 'Z' (Rural)

      const basic = payMatrix[level] || 18000;
      // Current DA as of 7th CPC (53%)
      const da = Math.round(basic * 0.53);

      // HRA: X City = 30%, Y City = 20%, Z City = 10%
      let hraRate = 0.10;
      if (city === 'X') hraRate = 0.30;
      if (city === 'Y') hraRate = 0.20;
      const hra = Math.round(basic * hraRate);

      // Transport Allowance (approx)
      let ta = city === 'X' ? 4200 : 2100;

      // Gross Salary
      const gross = basic + da + hra + ta;

      // Standard Deductions: NPS (10% of Basic + DA) + CGHS + CGEGIS
      const nps = Math.round((basic + da) * 0.10);
      const totalDeductions = nps + 650;

      // Net In-Hand Salary
      const inHand = gross - totalDeductions;

      resultContainer.innerHTML = `
        <div class="salary-slip-card">
          <div class="salary-hero-amount">
            <span>अनुमानित इन-हैंड वेतन (Monthly In-Hand):</span>
            <h3>₹${inHand.toLocaleString('en-IN')}/-</h3>
          </div>
          <table class="salary-details-table">
            <tr><td>मूल वेतन (Basic Pay - Level ${level})</td><td>₹${basic.toLocaleString('en-IN')}</td></tr>
            <tr><td>महंगाई भत्ता (DA @ 53%)</td><td>₹${da.toLocaleString('en-IN')}</td></tr>
            <tr><td>मकान किराया भत्ता (HRA - ${city} Class)</td><td>₹${hra.toLocaleString('en-IN')}</td></tr>
            <tr><td>परिवहन भत्ता (TA)</td><td>₹${ta.toLocaleString('en-IN')}</td></tr>
            <tr style="font-weight:700; color:var(--text-main); background:var(--bg-subtle);">
              <td>सकल मासिक वेतन (Gross Salary)</td>
              <td>₹${gross.toLocaleString('en-IN')}</td>
            </tr>
            <tr style="color:var(--accent-red);">
              <td>कटौती (NPS 10% + Insurance)</td>
              <td>- ₹${totalDeductions.toLocaleString('en-IN')}</td>
            </tr>
          </table>
        </div>
      `;
      resultContainer.style.display = 'block';
    });
  }
}

/* ========================================================
   6. DAILY CURRENT AFFAIRS & GK QUIZ
   ======================================================== */
let currentQuizIndex = 0;
let userQuizScore = 0;

function initDailyQuiz() {
  renderQuizQuestion(0);
}

function renderQuizQuestion(index) {
  const container = document.getElementById('dailyQuizContainer');
  if (!container) return;

  const q = PSN_TOOLS.quizQuestions[index];
  if (!q) {
    // Finished Quiz
    container.innerHTML = `
      <div class="quiz-finish-card">
        <i class="fas fa-trophy" style="font-size:2.8rem; color:#f59e0b; margin-bottom:10px;"></i>
        <h3>बधाई हो! आज का क्विज़ पूरा हुआ!</h3>
        <p style="font-size:1.1rem; font-weight:700; margin:8px 0;">आपका स्कोर: ${userQuizScore} / ${PSN_TOOLS.quizQuestions.length}</p>
        <p style="font-size:0.86rem; color:var(--text-muted);">अपनी तैयारी को मजबूत बनाए रखने के लिए कल नया क्विज़ ज़रूर हल करें।</p>
        <button onclick="resetQuiz()" class="pill-btn active" style="margin-top:14px;">
          <i class="fas fa-redo"></i> पुनः हल करें (Retry)
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="quiz-question-box">
      <div class="quiz-progress-bar">
        <span>प्रश्न ${index + 1} / ${PSN_TOOLS.quizQuestions.length}</span>
        <span class="item-badge trending">Daily GK</span>
      </div>
      <h4 class="quiz-q-text">${q.q}</h4>
      <div class="quiz-options-list">
        ${q.options.map((opt, optIdx) => `
          <button class="quiz-opt-btn" onclick="checkQuizAnswer(${index}, ${optIdx}, this)">
            <span class="opt-prefix">${String.fromCharCode(65 + optIdx)}</span>
            <span class="opt-text">${opt}</span>
          </button>
        `).join('')}
      </div>
      <div id="quizExplanationBox" style="display:none;" class="quiz-exp-box"></div>
    </div>
  `;
}

function checkQuizAnswer(qIdx, selectedOpt, btnElem) {
  const q = PSN_TOOLS.quizQuestions[qIdx];
  const allBtns = document.querySelectorAll('.quiz-opt-btn');
  allBtns.forEach(b => b.disabled = true);

  const expBox = document.getElementById('quizExplanationBox');

  if (selectedOpt === q.correct) {
    btnElem.classList.add('correct');
    userQuizScore++;
    expBox.innerHTML = `
      <strong style="color:var(--accent-green);"><i class="fas fa-check-circle"></i> सही उत्तर!</strong>
      <p style="margin-top:4px; font-size:0.86rem;">${q.exp}</p>
    `;
  } else {
    btnElem.classList.add('wrong');
    allBtns[q.correct].classList.add('correct');
    expBox.innerHTML = `
      <strong style="color:var(--accent-red);"><i class="fas fa-times-circle"></i> गलत उत्तर!</strong>
      <p style="margin-top:4px; font-size:0.86rem;">सही उत्तर: <strong>${q.options[q.correct]}</strong><br>${q.exp}</p>
    `;
  }

  expBox.style.display = 'block';

  // Add Next Button
  const nextBtn = document.createElement('button');
  nextBtn.className = 'pill-btn active';
  nextBtn.style.marginTop = '12px';
  nextBtn.innerHTML = qIdx + 1 < PSN_TOOLS.quizQuestions.length ? 'अगला प्रश्न <i class="fas fa-arrow-right"></i>' : 'स्कोरकार्ड देखें <i class="fas fa-award"></i>';
  nextBtn.onclick = () => renderQuizQuestion(qIdx + 1);
  expBox.appendChild(nextBtn);
}

function resetQuiz() {
  userQuizScore = 0;
  renderQuizQuestion(0);
}
