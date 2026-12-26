/* Shared Sidebar & Clock Loader for Static Vacancy Pages (/jobs/*.html) */
(function () {
  var CLEAN_STATIC_SLUGS = new Set(["andaman-police-iti-285-2026","asrb-icar-technical-assistant-2026","bank-of-maharashtra-generalist-officer-2026","bank-of-maharashtra-go-500-2026","barc-oces-dgfs-2027","bel-sae-33-2026","bfuhs-results-2026","bhel-trainee-415-2026","bhu-non-teaching-nursing-2026","biada-various-92-2026","bihar-bseidc-ae-je-2026","bihar-bseidc-ae-je-264-2026","bihar-deled-answer-key-2026","bob-so-manager-138-2026","bpsc-70th-cce-2024-bharti","bpsc-70th-prelims-2024-admit-card","bpsc-70th-prelims-result-2025","bpsc-aedo-935-2026","bpsc-tre-3-teacher-2024","bsf-si-gd-ldce-1167-2026","bsf-tradesman-2026-admit-card","bssc-steno-city-slip-2026","ccl-apprentice-1181-2026","cgssb-sub-engineer-215-2026","coconut-board-ldc-35-2026","csir-mts-recruitment-2026","csir-ugc-net-dec-2026-admit","ctet-dec-2024-result-2025","ctet-dec-2026-admit-card","ctet-july-2025-admit-card","ctet-july-dec-2024-cbse","delhi-police-constable-2023-admit","delhi-police-constable-2023-final-result","drdo-arde-pune-apprentice-2026","drdo-iti-apprentice-2026","dvc-executive-trainee-2026","esic-imo-871-2027","esic-imo-grade2-871-2026","exim-bank-mt-2026","govt-india-press-apprentice-2027","govt-iti-admission-2026","haryana-htet-2026","hdfc-parivartan-scholarship-2026","hprca-fireman-clerk-ldr-2026","htet-2026-admit-card","htet-2026-exam-pattern-syllabus","iaf-afcat-01-2027","ibps-clerk-csa-xv-2025-bharti","ibps-clerk-xiv-10078-2024","ibps-clerk-xiv-final-result-2025","ibps-po-mt-xv-2025-bharti","ibps-po-prelims-2024-admit-card","ibps-po-xiv-5973-2024","ibps-po-xiv-final-result-2025","ibps-rrb-po-mains-2026-admit","ibps-rrb-po-prelims-result-2026","ibps-rrb-xiii-10181-2024","ibps-rrb-xiv-2025-bharti","ibps-so-po-interview-call-letter-2026","iffco-mt-fa-2026","iit-delhi-non-teaching-200-2027","india-post-gds-44228-2024","india-post-gds-feb-2025-bharti","india-seeds-nsc-177-2027","indian-coast-guard-ac-2028","indian-navy-10plus2-btech-cadet-july-2027","indian-navy-ssc-officer-jan-2028","infosys-bpm-fresher-drive-2026","iocl-apprentice-1720-2026","iocl-apprentice-2026","iocl-panipat-apprentice-2026","iti-admission-2026-27","iti-ekyc-verification-2026","jk-bank-apprentice-2026","jkssb-je-civil-458-2026","kerala-hc-assistant-59-2026","kpsc-kas-prelims-result-2026","lic-hfl-junior-assistant-2027","mmvy-medhavi-scholarship-2026","mp-gaon-ki-beti-scholarship-2026","mp-ladli-laxmi-scholarship-2026","mp-nhm-staff-nurse-2026","mp-patwari-group2-result-2023","mp-police-asi-subedar-answer-key-2026","mp-police-constable-7500-admit-card","mpesb-group2-subgroup4-2025-admit","mppsc-sse-2024-bharti","mppsc-sse-sfs-2027","nabard-assistant-manager-grade-a-2027","ncvt-mis-iti-result-2026","nhpc-trainee-engineer-2026","nlc-graduate-executive-2026","nsc-various-posts-2026","nsp-national-scholarship-2026","nta-ugc-net-dec-2024-result","oicl-administrative-officer-ao-596-2027","ongc-apprentice-2236-2026","powergrid-et-result-2026","psssb-je-civil-electrical-2026-admit","punjab-sind-bank-so-2026","railway-rrc-cr-apprentice-2026","railway-rrc-nr-apprentice-2026","rajasthan-cet-12th-2026-admit","rbi-grade-a-officers-2026","reliance-scholarship-2026","rpf-constable-si-4660-2024","rrb-alp-cbt1-2025-admit-card","rrb-alp-cbt1-result-2025","rrb-alp-cen-01-2024-18799","rrb-alp-cen-01-2025-bharti","rrb-alp-final-result-2026","rrb-group-d-level1-2025-bharti","rrb-je-cbt1-2024-admit-card","rrb-je-cen-03-2024-7951","rrb-ntpc-grad-cen-05-2024","rrb-ntpc-recruitment-2026","rrb-ntpc-ug-cbtst-admit-card-2026","rrb-ntpc-ug-cen-06-2024","rrb-section-controller-result-2026","rrb-technician-cen-02-2024","rrc-wr-apprentice-6473-2027","sbi-clerk-junior-associate-2025","sbi-clerk-prelims-2025-admit-card","sbi-po-final-result-2025","sbi-sco-manager-2026","sci-jca-answer-key-2026","sidbi-assistant-manager-2026","ssc-cgl-2023-final-result-2023","ssc-cgl-2024-18174-posts","ssc-cgl-2024-final-result-2025","ssc-cgl-2025-recruitment","ssc-cgl-2026-notification","ssc-cgl-tier1-2025-admit-card","ssc-chsl-2024-3712-posts","ssc-chsl-2024-final-result-2025","ssc-chsl-2025-recruitment","ssc-chsl-tier1-2025-admit-card","ssc-cpo-si-4187-2024","ssc-cpo-si-capf-2025","ssc-gd-constable-2024-admit-card","ssc-gd-constable-2025-bharti","ssc-gd-constable-2026","ssc-gd-constable-46617-2024","ssc-gd-constable-result-2025","ssc-gd-constable-status-city-2026","ssc-je-civil-mech-1765-2024","ssc-je-civil-mech-elect-2025","ssc-mts-2024-final-result-2025","ssc-mts-havaldar-2024-admit-card","ssc-mts-havaldar-2025-bharti","ssc-mts-havaldar-9583-2024","ssc-steno-c-ldce-320-2026","ssc-stenographer-2006-2024","ssc-stenographer-grade-cd-2025","state-post-matric-scholarship-2026","tata-capital-pankh-2026","tifr-hyderabad-recruitment-2027","tnpsc-technical-1166-2026","ugc-net-dec-2026-admit","uiic-ao-mains-2026-admit","uksssc-group-c-patwari-2026","uksssc-police-constable-2026","up-police-constable-2954-2026","up-police-constable-2954-2027","up-police-constable-60244-2024","up-police-constable-60244-2024-admit","up-police-constable-60244-result-2025","up-police-si-1668-2026","up-police-si-asi-151-2026","up-scholarship-2026","up-tgt-detailed-syllabus-2026","up-tgt-teacher-2026","uppsc-pcs-2024-bharti","uppsc-pcs-2026-admit-card","uppsc-pcs-j-pre-2026","uppsc-pcs-upper-2025-bharti","uppsc-ro-aro-2025-admit-card","upsc-capf-ac-2025-bharti","upsc-capf-ac-506-2024","upsc-cds-1-2025-bharti","upsc-cds-1-2027","upsc-cds-2-2025-bharti","upsc-cse-1056-2024-bharti","upsc-cse-2023-final-result-2024","upsc-cse-final-result-2025","upsc-cse-ias-ips-2025-bharti","upsc-cse-prelims-2024-admit-card","upsc-cse-prelims-2025-admit-card","upsc-nda-1-2027","upsc-nda-2-2025-admit-card","upsc-nda-cds-1-2024","upsc-nda-cds-2-2024","upsc-nda-na-1-2025-bharti","upsc-nda-na-2-2025-bharti","upsrtc-bus-conductor-4087-2027","upsssc-auditor-mains-2026-admit-card","upsssc-excise-constable-result-2026","upsssc-pet-result-2026","upsssc-veterinary-pharmacist-result-2026","upsssc-vidhan-bhawan-guard-fireman-2026-admit","uptet-feb-2027-admission","wbpsc-clerkship-part1-2026-admit","wipro-off-campus-fresher-2026"]);

  function jobUrl(id) {
    var cleanId = String(id || '').trim();
    if (!cleanId) return '/all-jobs';
    if (CLEAN_STATIC_SLUGS.has(cleanId)) return '/jobs/' + encodeURIComponent(cleanId);
    return '/job-details?id=' + encodeURIComponent(cleanId);
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pick(arr, limit) {
    var seen = new Set();
    var out = [];
    for (var i = 0; i < (arr || []).length; i++) {
      var it = arr[i];
      if (!it || !it.id || !it.title || seen.has(it.id)) continue;
      seen.add(it.id);
      out.push(it);
      if (out.length >= limit) break;
    }
    return out;
  }

  function renderList(elId, items, fallbackLabel) {
    var el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = items.length
      ? items.map(function (x) {
          return '<li><a href="' + jobUrl(x.id) + '">&#9656; ' + esc(x.shortTitle || x.title) + '</a><small>' + esc(x.lastDate || x.postDate || fallbackLabel) + '</small></li>';
        }).join('')
      : '<li><small>' + esc(fallbackLabel) + '</small></li>';
  }

  function draw(live) {
    var sd = (typeof SARKARI_DATA !== 'undefined') ? SARKARI_DATA : {};
    var lv = Array.isArray(live) ? live : [];
    renderList('sideJobsList', pick([].concat(sd.jobs || [], lv.filter(function (x) { return x.category === 'latest-jobs'; })), 6), 'View Latest Jobs');
    renderList('sideAdmitList', pick([].concat(sd.admitCards || [], lv.filter(function (x) { return x.category === 'admit-card'; })), 5), 'View Admit Cards');
    renderList('sideResultList', pick([].concat(sd.results || [], lv.filter(function (x) { return x.category === 'results'; })), 5), 'View Results');
  }

  function init() {
    try { localStorage.setItem('psn_theme', 'light'); document.documentElement.removeAttribute('data-theme'); } catch (e) {}
    var tEl = document.getElementById('topbarLiveTime');
    if (tEl) {
      tEl.textContent = new Date().toLocaleDateString('en-IN', {
        weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    }
    draw([]);
    fetch('/live_updates.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(draw)
      .catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
