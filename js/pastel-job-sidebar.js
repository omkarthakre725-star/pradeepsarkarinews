/* Shared Sidebar & Clock Loader for Static Vacancy Pages (/jobs/*.html) */
(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pick(arr, limit) {
    const seen = new Set();
    const out = [];
    for (const it of (arr || [])) {
      if (!it || !it.id || !it.title || seen.has(it.id)) continue;
      seen.add(it.id);
      out.push(it);
      if (out.length >= limit) break;
    }
    return out;
  }

  function renderList(elId, items, fallbackLabel) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = items.length
      ? items.map(x => `<li><a href="/job-details?id=${encodeURIComponent(x.id)}">&#9656; ${esc(x.shortTitle || x.title)}</a><small>${esc(x.lastDate || x.postDate || fallbackLabel)}</small></li>`).join('')
      : `<li><small>${esc(fallbackLabel)}</small></li>`;
  }

  function draw(live) {
    const sd = (typeof SARKARI_DATA !== 'undefined') ? SARKARI_DATA : {};
    const lv = Array.isArray(live) ? live : [];
    renderList('sideJobsList', pick([...(sd.jobs || []), ...lv.filter(x => x.category === 'latest-jobs')], 6), 'View Latest Jobs');
    renderList('sideAdmitList', pick([...(sd.admitCards || []), ...lv.filter(x => x.category === 'admit-card')], 5), 'View Admit Cards');
    renderList('sideResultList', pick([...(sd.results || []), ...lv.filter(x => x.category === 'results')], 5), 'View Results');
  }

  function init() {
    try { localStorage.setItem('psn_theme', 'light'); document.documentElement.removeAttribute('data-theme'); } catch (e) {}
    const tEl = document.getElementById('topbarLiveTime');
    if (tEl) {
      tEl.textContent = new Date().toLocaleDateString('en-IN', {
        weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    }
    draw([]);
    fetch('/live_updates.json', { cache: 'no-cache' })
      .then(r => r.ok ? r.json() : [])
      .then(draw)
      .catch(() => {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
