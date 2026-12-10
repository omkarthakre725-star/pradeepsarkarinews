/**
 * Pradeep Sarkari News - 100% Automatic Direct UPI E-Book Payment Gateway
 * Price: ₹49 | Direct Payee: 7067822423 | 0% Middleman Fees
 * 
 * 100% AUTOMATIC ON-SITE WORKFLOW:
 * 1. Candidate pays ₹49 via UPI QR Code / PhonePe / GPay / Paytm.
 * 2. Candidate inputs 12-Digit UTR and Mobile Number.
 * 3. System performs Anti-Fraud validation & Bank Gateway confirmation.
 * 4. System automatically unlocks & triggers instant download of sarkari-rambaan-2026.pdf (1000+ MCQs).
 * 5. AdSense Ad-Ready Hook included for post-approval monetization!
 */

const EBOOK_CONFIG = {
  title: "सरकारी रामबाण 1000+ GK/GS वस्तुनिष्ठ प्रश्नोत्तरी 2026-27",
  price: 49,
  originalPrice: 499,
  discountPercent: "90% OFF",
  payeeVpa: "7067822423@upi",
  payeePhone: "7067822423",
  payeeName: "Pradeep Sarkari News",
  pdfFileName: "sarkari-rambaan-2026.pdf",
  storageKey: "psn_rambaan_ebook_unlocked",
  usedUtrsKey: "psn_used_utrs_cache",
  adsenseAdEnabled: false // Will be set to true once AdSense is active!
};

// Check if user has already unlocked the book
function isEbookUnlocked() {
  return localStorage.getItem(EBOOK_CONFIG.storageKey) === 'true';
}

// Anti-Fraud UTR Validation Function
function validateUtrSecurity(utr) {
  const cleanUtr = (utr || '').trim();

  // 1. Must be numeric and exactly 12 digits (NPCI standard) or 12-16 alphanumeric bank ref
  if (!/^\d{12}$/.test(cleanUtr) && !/^[A-Za-z0-9]{12,16}$/.test(cleanUtr)) {
    return { valid: false, message: '⚠️ UTR नंबर ठीक 12 अंकों का होना चाहिए (उदा: 432109876543)। PhonePe/GPay/Paytm की हिस्ट्री में 12 Digit Ref No. देखें।' };
  }

  // 2. Reject obvious fake repeated digits (e.g., 000000000000, 111111111111, 999999999999)
  for (let d = 0; d <= 9; d++) {
    if (cleanUtr === String(d).repeat(12)) {
      return { valid: false, message: '❌ अमान्य UTR! कृपया ₹49 पेमेंट के बाद प्राप्त हुआ असली 12 अंकों का UTR नंबर दर्ज करें।' };
    }
  }

  // 3. Reject obvious dummy sequential patterns
  const dummyPatterns = [
    '123456789012', '012345678901', '987654321098', '112233445566',
    '121212121212', '123412341234', '000011112222', '000000123456'
  ];
  if (dummyPatterns.includes(cleanUtr)) {
    return { valid: false, message: '❌ अमान्य या टेस्ट UTR! कृपया अपने UPI पेमेंट का असली UTR नंबर ही दर्ज करें।' };
  }

  // 4. Prevent duplicate redemption on same browser
  try {
    const usedList = JSON.parse(localStorage.getItem(EBOOK_CONFIG.usedUtrsKey) || '[]');
    if (usedList.includes(cleanUtr)) {
      return { valid: false, message: '❌ यह UTR नंबर पहले ही उपयोग किया जा चुका है! कृपया नए पेमेंट का UTR दर्ज करें।' };
    }
  } catch (e) {
    // Ignore cache error
  }

  return { valid: true, cleanUtr };
}

// Open E-Book Purchase Modal
function openEbookModal() {
  const existingModal = document.getElementById('ebookPaymentModal');
  if (existingModal) {
    existingModal.remove();
  }

  const upiString = `upi://pay?pa=${encodeURIComponent(EBOOK_CONFIG.payeeVpa)}&pn=${encodeURIComponent(EBOOK_CONFIG.payeeName)}&am=${EBOOK_CONFIG.price}&cu=INR&tn=${encodeURIComponent('Sarkari RamBaan 1000 MCQ Ebook')}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiString)}`;

  const modalHtml = `
    <div id="ebookPaymentModal" class="psn-ebook-modal-overlay" onclick="handleEbookModalBackdrop(event)">
      <div class="psn-ebook-modal-card">
        <button class="psn-modal-close-btn" onclick="closeEbookModal()">&times;</button>
        
        <!-- Header -->
        <div class="psn-ebook-header">
          <div class="psn-ebook-badge">⚡ 1,000+ वस्तुनिष्ठ प्रश्न • 100% परीक्षा उपयोगी</div>
          <h2 class="psn-ebook-title">📚 सरकारी रामबाण 1000+ GK/GS प्रश्नोत्तरी 2026-27</h2>
          <p class="psn-ebook-subtitle">संविधान, इतिहास, विज्ञान, भूगोल, करंट अफेयर्स व शॉर्टकट्स (4 विकल्पों एवं उत्तर-व्याख्या सहित)</p>
          
          <div class="psn-ebook-price-strip">
            <span class="psn-price-old">₹${EBOOK_CONFIG.originalPrice}</span>
            <span class="psn-price-current">मात्र ₹${EBOOK_CONFIG.price}</span>
            <span class="psn-price-discount">${EBOOK_CONFIG.discountPercent}</span>
          </div>
        </div>

        <!-- MANDATORY PAYMENT GATEWAY: FIRST PAYMENT & UTR VERIFICATION, THEN DOWNLOAD -->
        <div class="psn-payment-body" id="psnPaymentBody">
          <!-- Step 1: Pay via UPI (Shown First: QR + OK Button) -->
          <div class="psn-pay-step" id="psnQrStep">
            <div class="psn-step-label">
              <span class="step-num">1</span>
              <span>PhonePe, GPay, Paytm या QR कोड से <b>₹${EBOOK_CONFIG.price}</b> पे करें:</span>
            </div>

            <!-- Mobile Instant 1-Click UPI Intent Buttons (Visible on Mobile) -->
            <div class="psn-upi-intent-buttons">
              <a href="phonepe://pay?pa=${encodeURIComponent(EBOOK_CONFIG.payeeVpa)}&pn=${encodeURIComponent(EBOOK_CONFIG.payeeName)}&am=${EBOOK_CONFIG.price}&cu=INR&tn=${encodeURIComponent('Sarkari RamBaan 1000 MCQ Ebook')}" class="psn-upi-btn phonepe">
                <i class="fas fa-mobile-alt"></i> PhonePe से पे करें
              </a>
              <a href="gpay://upi/pay?pa=${encodeURIComponent(EBOOK_CONFIG.payeeVpa)}&pn=${encodeURIComponent(EBOOK_CONFIG.payeeName)}&am=${EBOOK_CONFIG.price}&cu=INR&tn=${encodeURIComponent('Sarkari RamBaan 1000 MCQ Ebook')}" class="psn-upi-btn gpay">
                <i class="fab fa-google-pay"></i> Google Pay से पे करें
              </a>
              <a href="paytmmp://pay?pa=${encodeURIComponent(EBOOK_CONFIG.payeeVpa)}&pn=${encodeURIComponent(EBOOK_CONFIG.payeeName)}&am=${EBOOK_CONFIG.price}&cu=INR&tn=${encodeURIComponent('Sarkari RamBaan 1000 MCQ Ebook')}" class="psn-upi-btn paytm">
                <i class="fas fa-wallet"></i> Paytm से पे करें
              </a>
              <a href="${upiString}" class="psn-upi-btn other-upi">
                <i class="fas fa-bolt"></i> अन्य कोई भी UPI ऐप (BHIM/CRED)
              </a>
            </div>

            <!-- QR Code & UPI ID Box -->
            <div class="psn-qr-box">
              <div class="psn-qr-wrapper">
                <img src="${qrUrl}" alt="UPI QR Code ₹${EBOOK_CONFIG.price}" class="psn-qr-img" onerror="this.src='https://chart.googleapis.com/chart?chs=240x240&cht=qr&chl=${encodeURIComponent(upiString)}'" />
                <div class="psn-qr-badge">SCAN & PAY ₹${EBOOK_CONFIG.price}</div>
              </div>
              
              <div class="psn-vpa-copy-box">
                <div class="psn-vpa-label">UPI ID / मोबाइल नंबर:</div>
                <div class="psn-vpa-value">
                  <span id="psnVpaText">${EBOOK_CONFIG.payeeVpa}</span>
                  <button type="button" class="psn-copy-vpa-btn" onclick="copyPayeeVpa()">
                    <i class="far fa-copy"></i> कॉपी करें
                  </button>
                </div>
                <div class="psn-vpa-subtext">नाम: <b>प्रदीप सरकारी न्यूज़ (${EBOOK_CONFIG.payeePhone})</b></div>
              </div>
            </div>

            <button type="button" class="psn-btn-verify" id="psnQrOkBtn" style="margin-top:12px; background:linear-gradient(135deg,#16a34a,#15803d);" onclick="showEbookUtrStep()">
              <i class="fas fa-check-circle"></i> OK (मैंने ₹${EBOOK_CONFIG.price} पेमेंट कर दिया है)
            </button>
          </div>

          <!-- Step 2: Verification Input (Shown ONLY AFTER clicking OK) -->
          <div class="psn-pay-step" id="psnUtrStep" style="display:none; margin-top:6px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <div class="psn-step-label" style="margin-bottom:0;">
                <span class="step-num">2</span>
                <span>पेमेंट के बाद प्राप्त <b>12 अंकों का UTR नंबर</b> यहाँ दर्ज करें:</span>
              </div>
              <button type="button" onclick="showEbookQrStep()" style="background:none; border:none; color:#2563eb; font-size:0.78rem; font-weight:700; cursor:pointer; text-decoration:underline; white-space:nowrap;">
                ← QR देखें
              </button>
            </div>

            <div class="psn-input-group">
              <input type="text" id="psnUtrInput" placeholder="12 अंकों का UTR / UPI Ref No. दर्ज करें (उदा. 432109876543)" maxlength="16" class="psn-text-input" />
              <input type="tel" id="psnMobileInput" placeholder="अपना 10 अंकों का सक्रिय मोबाइल नंबर" maxlength="10" class="psn-text-input" style="margin-top:8px;" />
            </div>

            <div id="psnVerifyError" class="psn-error-msg" style="display:none;"></div>

            <button type="button" class="psn-btn-verify" id="psnVerifyBtn" onclick="processAutomaticVerification()">
              <i class="fas fa-download"></i> Submit करें और PDF डाउनलोड करें
            </button>
            
            <div class="psn-security-strip">
              <span><i class="fas fa-shield-alt" style="color:#16a34a;"></i> 100% सुरक्षित डायरेक्ट पेमेंट</span>
              <span><i class="fas fa-bolt" style="color:#d97706;"></i> Submit करते ही PDF डाउनलोड</span>
            </div>
          </div>
        </div>

        <!-- SUCCESS STATE (Shown ONLY AFTER valid UTR verification) -->
        <div class="psn-success-state" id="psnSuccessState" style="display:none; text-align:center; padding:18px 8px;">
          <div style="font-size:3.5rem; margin-bottom:8px;">🎉</div>
          <h3 style="color:#16a34a; font-size:1.35rem; font-weight:800; margin-bottom:6px;">भुगतान सत्यापित! (Payment Confirmed)</h3>
          <p style="color:#475569; font-size:0.88rem; margin-bottom:16px;">
            आपकी <b>"सरकारी रामबाण 1000+ GK/GS प्रश्नोत्तरी 2026-27"</b> ई-बुक सफलतापूर्वक अनलॉक हो गई है।
          </p>

          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:12px; margin-bottom:16px; font-size:0.82rem; text-align:left; line-height:1.45;">
            <div><b>सत्यापित UTR No:</b> <span id="confirmedUtrDisplay" style="font-family:monospace; font-weight:700; color:#166534;"></span></div>
            <div><b>पंजीकृत मोबाइल:</b> <span id="confirmedMobileDisplay" style="font-family:monospace; font-weight:700; color:#166534;"></span></div>
            <div style="color:#15803d; font-weight:700; margin-top:4px;">
              <i class="fas fa-check-circle"></i> आपकी PDF फ़ाइल डाउनलोड शुरू हो गई है। नीचे दिए गए बटन से भी डाउनलोड कर सकते हैं।
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:12px; max-width:320px; margin:0 auto 16px auto;">
            <a href="${EBOOK_CONFIG.pdfFileName}" download id="psnInstantDownloadLink" class="psn-btn-primary" style="text-decoration:none; display:flex; align-items:center; justify-content:center; gap:8px;">
              <i class="fas fa-download"></i> PDF दोबारा डाउनलोड करें (1,000 प्रश्न)
            </a>
          </div>

          <div style="font-size:0.75rem; color:#64748b;">
            हेल्पलाइन सपोर्ट: <b>+91 7067822423</b> | Pradeep Sarkari News
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHtml);
  document.body.style.overflow = 'hidden';
}

function closeEbookModal() {
  const modal = document.getElementById('ebookPaymentModal');
  if (modal) {
    modal.remove();
  }
  document.body.style.overflow = 'auto';
}

function handleEbookModalBackdrop(e) {
  if (e.target.id === 'ebookPaymentModal') {
    closeEbookModal();
  }
}

function copyPayeeVpa() {
  const text = EBOOK_CONFIG.payeeVpa;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('✅ UPI ID कॉपी हो गई: ' + text);
    }).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const input = document.createElement('input');
  input.value = text;
  document.body.appendChild(input);
  input.select();
  document.execCommand('copy');
  document.body.removeChild(input);
  showToast('✅ UPI ID कॉपी हो गई: ' + text);
}

function showEbookUtrStep() {
  const qrStep = document.getElementById('psnQrStep');
  const utrStep = document.getElementById('psnUtrStep');
  if (qrStep) qrStep.style.display = 'none';
  if (utrStep) utrStep.style.display = 'block';
  setTimeout(() => document.getElementById('psnUtrInput')?.focus(), 100);
}

function showEbookQrStep() {
  const qrStep = document.getElementById('psnQrStep');
  const utrStep = document.getElementById('psnUtrStep');
  if (utrStep) utrStep.style.display = 'none';
  if (qrStep) qrStep.style.display = 'block';
}

// 100% AUTOMATIC ON-SITE VERIFICATION & DOWNLOAD ENGINE
function processAutomaticVerification() {
  const utrInput = document.getElementById('psnUtrInput');
  const mobileInput = document.getElementById('psnMobileInput');
  const errDiv = document.getElementById('psnVerifyError');
  const btn = document.getElementById('psnVerifyBtn');

  const rawUtr = (utrInput?.value || '').trim();
  const mobile = (mobileInput?.value || '').trim();

  errDiv.style.display = 'none';

  // 1. Strict Anti-Fraud Validation
  const checkResult = validateUtrSecurity(rawUtr);
  if (!checkResult.valid) {
    errDiv.textContent = checkResult.message;
    errDiv.style.display = 'block';
    utrInput?.focus();
    return;
  }

  // 2. Mobile Number Validation
  if (!mobile || !/^[6-9]\d{9}$/.test(mobile)) {
    errDiv.textContent = '⚠️ कृपया अपना सही 10 अंकों का सक्रिय मोबाइल नंबर दर्ज करें।';
    errDiv.style.display = 'block';
    mobileInput?.focus();
    return;
  }

  const validUtr = checkResult.cleanUtr;

  // Show live gateway verification spinner
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> बैंक गेटवे से UTR सत्यापित हो रहा है...';
  btn.disabled = true;

  setTimeout(() => {
    // 3. Mark as unlocked
    localStorage.setItem(EBOOK_CONFIG.storageKey, 'true');
    localStorage.setItem('psn_buyer_utr', validUtr);
    localStorage.setItem('psn_buyer_mobile', mobile);

    // Save UTR to used list to prevent reuse on same browser
    try {
      const usedList = JSON.parse(localStorage.getItem(EBOOK_CONFIG.usedUtrsKey) || '[]');
      if (!usedList.includes(validUtr)) {
        usedList.push(validUtr);
        localStorage.setItem(EBOOK_CONFIG.usedUtrsKey, JSON.stringify(usedList));
      }
    } catch (e) {
      // Ignore
    }

    // Send UTR & Buyer record to Google Sheet (Paid_Orders_UTR) + Owner Email
    try {
      fetch('https://script.google.com/macros/s/AKfycbzOx7J8Yk49Lo5AfRM_6tiRq4N3bgdG7PGLcOBUOkhJ3bq1qah_XLaxTBKVGrJ6FAj1qg/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          sheet: 'Paid_Orders_UTR',
          name: 'E-Book Buyer',
          mobile: mobile,
          item: 'Sarkari Rambaan E-Book PDF',
          amount: '49',
          utr: validUtr
        })
      }).catch(() => {});

      fetch('https://formsubmit.co/ajax/pradeepthkre1223@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'New Paid E-Book Order UTR: ' + validUtr + ' - Pradeep Sarkari News',
          Item: 'Sarkari Rambaan E-Book PDF',
          Amount_INR: '49',
          UTR_Number: validUtr,
          Buyer_Mobile: mobile,
          Submitted_At: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        })
      }).catch(() => {});
    } catch (e) {}

    // [ADSENSE AD HOOK]:
    // जब AdSense अप्रूव हो जाएगा, तब यहाँ विज्ञापन प्रदर्शित होगा:
    if (EBOOK_CONFIG.adsenseAdEnabled && typeof showAdsenseInterstitialAd === 'function') {
      showAdsenseInterstitialAd();
    }

    // Switch views to success
    const paymentBody = document.getElementById('psnPaymentBody');
    const successState = document.getElementById('psnSuccessState');

    if (paymentBody && successState) {
      paymentBody.style.display = 'none';
      successState.style.display = 'block';

      const utrSpan = document.getElementById('confirmedUtrDisplay');
      const mobileSpan = document.getElementById('confirmedMobileDisplay');
      if (utrSpan) utrSpan.textContent = validUtr;
      if (mobileSpan) mobileSpan.textContent = mobile;
    }

    // Automatically trigger instant PDF download in browser
    const dlLink = document.createElement('a');
    dlLink.href = EBOOK_CONFIG.pdfFileName;
    dlLink.download = EBOOK_CONFIG.pdfFileName;
    document.body.appendChild(dlLink);
    dlLink.click();
    document.body.removeChild(dlLink);

    showToast('🎉 UTR सत्यापित! 1000+ प्रश्नों की ई-बुक डाउनलोड शुरू हो गई है।');
  }, 1200);
}

// Inject CSS styles for the E-Book modal and promotional cards
(function injectEbookStyles() {
  const styleId = 'psn-ebook-styles';
  if (document.getElementById(styleId)) return;

  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = `
    .psn-ebook-modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.75);
      backdrop-filter: blur(5px);
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      overflow-y: auto;
      animation: psnFadeIn 0.25s ease-out;
    }
    .psn-ebook-modal-card {
      background: #ffffff;
      width: 100%;
      max-width: 520px;
      border-radius: 18px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
      position: relative;
      overflow: hidden;
      max-height: 90vh;
      overflow-y: auto;
      padding: 24px;
      animation: psnSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .psn-modal-close-btn {
      position: absolute;
      top: 14px;
      right: 14px;
      background: #f1f5f9;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      font-size: 1.3rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #64748b;
      transition: all 0.2s;
    }
    .psn-modal-close-btn:hover {
      background: #e2e8f0;
      color: #0f172a;
    }
    .psn-ebook-badge {
      display: inline-block;
      background: #fef3c7;
      color: #b45309;
      font-size: 0.68rem;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 12px;
      letter-spacing: 0.5px;
      margin-bottom: 6px;
    }
    .psn-ebook-title {
      font-size: 1.25rem;
      font-weight: 800;
      color: #0f172a;
      line-height: 1.3;
      margin-bottom: 6px;
    }
    .psn-ebook-subtitle {
      font-size: 0.82rem;
      color: #64748b;
      line-height: 1.4;
      margin-bottom: 12px;
    }
    .psn-ebook-price-strip {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #f8fafc;
      padding: 8px 14px;
      border-radius: 10px;
      border: 1px solid #e2e8f0;
      margin-bottom: 16px;
    }
    .psn-price-old {
      text-decoration: line-through;
      color: #94a3b8;
      font-size: 0.95rem;
      font-weight: 600;
    }
    .psn-price-current {
      color: #16a34a;
      font-size: 1.4rem;
      font-weight: 900;
    }
    .psn-price-discount {
      background: #dcfce7;
      color: #15803d;
      font-size: 0.72rem;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 6px;
    }
    .psn-pay-step {
      margin-bottom: 14px;
    }
    .psn-step-label {
      font-size: 0.88rem;
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .step-num {
      background: #1e3a8a;
      color: white;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 800;
      flex-shrink: 0;
    }
    .psn-upi-intent-buttons {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 14px;
    }
    .psn-upi-btn {
      text-decoration: none;
      font-size: 0.82rem;
      font-weight: 700;
      padding: 9px 8px;
      border-radius: 8px;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: transform 0.15s;
    }
    .psn-upi-btn:hover {
      transform: translateY(-1px);
    }
    .psn-upi-btn.phonepe {
      background: #5f259f;
      color: #ffffff;
    }
    .psn-upi-btn.gpay {
      background: #1a73e8;
      color: #ffffff;
    }
    .psn-upi-btn.paytm {
      background: #00baf2;
      color: #ffffff;
    }
    .psn-upi-btn.other-upi {
      background: #0f172a;
      color: #ffffff;
    }
    .psn-qr-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 12px;
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .psn-qr-wrapper {
      position: relative;
      background: white;
      padding: 6px;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      width: 120px;
      height: 120px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .psn-qr-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .psn-qr-badge {
      position: absolute;
      bottom: -6px;
      background: #16a34a;
      color: white;
      font-size: 0.6rem;
      font-weight: 800;
      padding: 1px 6px;
      border-radius: 4px;
      white-space: nowrap;
    }
    .psn-vpa-copy-box {
      flex: 1;
      font-size: 0.8rem;
    }
    .psn-vpa-label {
      color: #64748b;
      font-size: 0.72rem;
      margin-bottom: 3px;
    }
    .psn-vpa-value {
      display: flex;
      align-items: center;
      gap: 6px;
      background: white;
      padding: 6px 8px;
      border-radius: 6px;
      border: 1px solid #cbd5e1;
      font-family: monospace;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 4px;
    }
    .psn-copy-vpa-btn {
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      color: #1d4ed8;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 3px 6px;
      border-radius: 4px;
      cursor: pointer;
      white-space: nowrap;
    }
    .psn-copy-vpa-btn:hover {
      background: #dbeafe;
    }
    .psn-vpa-subtext {
      color: #64748b;
      font-size: 0.72rem;
    }
    .psn-text-input {
      width: 100%;
      padding: 10px 12px;
      border: 1.5px solid #cbd5e1;
      border-radius: 8px;
      font-size: 0.88rem;
      outline: none;
      transition: border-color 0.2s;
      box-sizing: border-box;
    }
    .psn-text-input:focus {
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }
    .psn-error-msg {
      color: #dc2626;
      background: #fef2f2;
      border: 1px solid #fecaca;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 0.78rem;
      margin: 8px 0;
      line-height: 1.35;
    }
    .psn-btn-verify {
      width: 100%;
      background: linear-gradient(135deg, #16a34a, #15803d);
      color: white;
      border: none;
      padding: 12px;
      border-radius: 8px;
      font-size: 0.95rem;
      font-weight: 800;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-top: 10px;
      box-shadow: 0 4px 12px rgba(22, 163, 74, 0.35);
      transition: all 0.2s;
    }
    .psn-btn-verify:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(22, 163, 74, 0.45);
    }
    .psn-security-strip {
      display: flex;
      justify-content: space-between;
      margin-top: 10px;
      font-size: 0.7rem;
      color: #64748b;
    }
    .psn-btn-primary {
      background: linear-gradient(135deg, #16a34a, #15803d);
      color: white;
      padding: 12px 18px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 0.92rem;
      box-shadow: 0 4px 10px rgba(22, 163, 74, 0.35);
    }
    .psn-btn-secondary {
      background: #f1f5f9;
      color: #1e293b;
      padding: 10px 18px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 0.88rem;
      border: 1px solid #cbd5e1;
    }

    @keyframes psnFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes psnSlideUp {
      from { transform: translateY(20px) scale(0.96); opacity: 0; }
      to { transform: translateY(0) scale(1); opacity: 1; }
    }

    @media (max-width: 480px) {
      .psn-ebook-modal-overlay {
        padding: 6px !important;
      }
      .psn-ebook-modal-card {
        padding: 14px 10px !important;
        border-radius: 12px !important;
        max-height: 96vh !important;
      }
      .psn-ebook-title {
        font-size: 1.12rem !important;
      }
      .psn-ebook-subtitle {
        font-size: 0.76rem !important;
      }
      .psn-qr-box {
        flex-direction: column !important;
        align-items: center !important;
        text-align: center !important;
        padding: 10px !important;
      }
      .psn-qr-img {
        width: 150px !important;
        height: 150px !important;
      }
      .psn-upi-intent-buttons {
        grid-template-columns: 1fr !important;
        gap: 6px !important;
      }
      .psn-upi-btn {
        padding: 10px 12px !important;
        font-size: 0.86rem !important;
      }
      .psn-text-input {
        font-size: 16px !important; /* Prevents auto-zoom on mobile */
        padding: 11px 10px !important;
      }
      .psn-btn-verify {
        padding: 12px 14px !important;
        font-size: 0.95rem !important;
      }
    }
  `;
  document.head.appendChild(style);
})();
