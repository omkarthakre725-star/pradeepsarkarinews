/**
 * Pradeep Sarkari News - Lightweight Cookie & AdSense Consent Notice
 */
(function () {
  var KEY = 'psn_cookie_consent_v1';
  try {
    if (localStorage.getItem(KEY) === 'accepted') return;
  } catch (e) {}

  function showBanner() {
    if (document.getElementById('psnCookieBanner')) return;
    var bar = document.createElement('div');
    bar.id = 'psnCookieBanner';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Cookie Consent');
    bar.style.cssText = 'position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:9999;max-width:680px;width:calc(100% - 24px);background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:12px;padding:12px 16px;box-shadow:0 10px 25px rgba(0,0,0,0.28);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:0.84rem;line-height:1.45;';
    bar.innerHTML =
      '<div style="flex:1;min-width:220px;">हम आपकी बेहतर अनुभव व विज्ञापन पारदर्शिता के लिए आवश्यक कुकीज़ का उपयोग करते हैं। अधिक जानकारी के लिए <a href="/privacy-policy" style="color:#60a5fa;text-decoration:underline;font-weight:700;">Privacy Policy</a> देखें।</div>' +
      '<button id="psnCookieAcceptBtn" type="button" style="background:#16a34a;color:#fff;border:none;border-radius:8px;padding:8px 16px;font-weight:800;cursor:pointer;font-size:0.84rem;white-space:nowrap;">Accept &amp; Continue</button>';
    document.body.appendChild(bar);
    var btn = document.getElementById('psnCookieAcceptBtn');
    if (btn) {
      btn.addEventListener('click', function () {
        try { localStorage.setItem(KEY, 'accepted'); } catch (e) {}
        bar.remove();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showBanner);
  } else {
    showBanner();
  }
})();
