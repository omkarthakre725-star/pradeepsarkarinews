'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const {
  escapeHtml,
  buildPostSpecificSvg,
  buildUniqueEditorialHtml
} = require('./unique-article-composer');

const ROOT = path.resolve(__dirname, '..');
const JOBS_DIR = path.join(ROOT, 'jobs');

function loadDataMap() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const rel of [
    'js/data.js',
    'js/data-latest-jobs.js',
    'js/data-admit-cards.js',
    'js/data-results.js',
    'js/data-archive-jobs.js'
  ]) {
    const p = path.join(ROOT, rel);
    if (fs.existsSync(p)) {
      vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox);
    }
  }
  const map = new Map();
  const data = sandbox.SARKARI_DATA || sandbox.window.SARKARI_DATA || {};
  const archive = sandbox.SARKARI_ARCHIVE_JOBS || sandbox.window.SARKARI_ARCHIVE_JOBS || [];

  for (const key of Object.keys(data)) {
    if (Array.isArray(data[key])) {
      for (const item of data[key]) {
        if (item && item.id) {
          map.set(item.id, Object.assign({ category: item.category || key }, item));
        }
      }
    }
  }
  if (Array.isArray(archive)) {
    for (const item of archive) {
      if (item && item.id && !map.has(item.id)) {
        map.set(item.id, item);
      }
    }
  }
  return map;
}

function stripTags(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMetaFromHtml(id, html, dataMap) {
  const base = Object.assign({}, dataMap.get(id) || {});
  base.id = id;

  if (!base.title) {
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (h1) base.title = stripTags(h1[1]);
  }
  if (!base.category) {
    const catMatch = html.match(/<span>(LATEST-JOBS|ADMIT-CARD|RESULTS|ANSWER-KEY|SYLLABUS|ADMISSION|ITI|SCHOLARSHIP|NOTIFICATIONS)<\/span>/i);
    if (catMatch) base.category = catMatch[1].toLowerCase();
  }
  if (!base.organization) {
    const orgMatch = html.match(/fa-building"><\/i>\s*([^<]+)/i);
    if (orgMatch) base.organization = stripTags(orgMatch[1]);
  }
  if (!base.postDate) {
    const pdMatch = html.match(/Post Date:\s*([^<]+)/i) || html.match(/प्रकाशित तिथि:<\/strong>\s*([^<]+)/i);
    if (pdMatch) base.postDate = stripTags(pdMatch[1]);
  }
  if (!base.lastDate) {
    const ldMatch = html.match(/Last Date \/ Status:\s*<strong>([\s\S]*?)<\/strong>/i)
      || html.match(/अंतिम तिथि[^<]*<\/strong><\/td><td>([^<]+)/i);
    if (ldMatch) base.lastDate = stripTags(ldMatch[1]);
  }
  if (!base.totalVacancy) {
    const tpMatch = html.match(/Total Posts:\s*<strong>([\s\S]*?)<\/strong>/i)
      || html.match(/Total Vacancies[^<]*<\/strong><\/td><td>([\s\S]*?)<\/td>/i);
    if (tpMatch) base.totalVacancy = stripTags(tpMatch[1]);
  }
  if (!base.qualification) {
    const qMatch = html.match(/Qualification[^<]*<\/strong><\/td><td>([\s\S]*?)<\/td>/i);
    if (qMatch) base.qualification = stripTags(qMatch[1]);
  }
  if (!base.ageLimit) {
    const aMatch = html.match(/Age Limit[^<]*<\/strong><\/td><td>([\s\S]*?)<\/td>/i);
    if (aMatch) base.ageLimit = stripTags(aMatch[1]);
  }
  if (!base.officialWebsite) {
    const eb = html.match(/आधिकारिक स्रोत[^<]*<\/strong>\s*<a[^>]*href="([^"]+)"/i)
      || html.match(/Important Official Links[\s\S]*?<a[^>]*href="(https?:\/\/[^"]+)"/i)
      || html.match(/class="static-btn"[^>]*href="(https?:\/\/[^"]+)"/i);
    if (eb) base.officialWebsite = eb[1];
  }
  return base;
}

function run() {
  const dataMap = loadDataMap();
  const files = fs.readdirSync(JOBS_DIR).filter(f => f.endsWith('.html')).sort();
  let updated = 0;
  let skippedArticle = 0;
  let svgReplaced = 0;
  let hiddenCtaFixed = 0;
  let cookieAdded = 0;

  for (const file of files) {
    const id = file.replace(/\.html$/i, '');
    const fullPath = path.join(JOBS_DIR, file);
    let html = fs.readFileSync(fullPath, 'utf8');
    const orig = html;

    // Ensure cookie-consent.js is present once on all 297 job pages
    if (!html.includes('cookie-consent.js')) {
      html = html.replace(/<\/body>/i, '  <script src="/js/cookie-consent.js?v=20261213" defer></script>\n</body>');
      cookieAdded++;
    }

    // Ensure no duplicate adsbygoogle.js
    const adsMatches = html.match(/<script[^>]*adsbygoogle\.js[\s\S]*?<\/script>/gi) || [];
    if (adsMatches.length > 1) {
      let seen = 0;
      html = html.replace(/(?:<!--[^>]*AdSense[^>]*-->\s*)?<script[^>]*adsbygoogle\.js[\s\S]*?<\/script>/gi, m => {
        seen++;
        return seen === 1 ? m : '';
      });
    }

    // Preserve the 48 unique curated <article> pages untouched in prose
    if (html.includes('<article')) {
      skippedArticle++;
      if (html !== orig) fs.writeFileSync(fullPath, html, 'utf8');
      continue;
    }

    const item = extractMetaFromHtml(id, html, dataMap);

    // 1. Unhide hidden static-cta-row
    if (/class="static-cta-row"\s+style="display:\s*none\s*!important;"/i.test(html)) {
      html = html.replace(/class="static-cta-row"\s+style="display:\s*none\s*!important;"/gi, 'class="static-cta-row"');
      hiddenCtaFixed++;
    }

    // 2. Replace generic EXAM CALENDAR 2027 2-SVG grid with post-specific SVG
    const svgGridRe = /\s*<div style="display:grid;[^"]*">\s*<svg[\s\S]*?EXAM CALENDAR 2027[\s\S]*?<\/svg>\s*(?:<svg[\s\S]*?<\/svg>\s*)?<\/div>/i;
    if (svgGridRe.test(html)) {
      html = html.replace(svgGridRe, '\n      ' + buildPostSpecificSvg(item));
      svgReplaced++;
    }

    // 3. Deduplicate category-wise vacancy prefix <p> if present
    const portalHost = item.officialWebsite ? (() => { try { return new URL(item.officialWebsite).hostname.replace(/^www\./i, ''); } catch { return 'official portal'; } })() : 'official portal';
    html = html.replace(
      /<p style="font-size:0\.88rem;color:var\(--text-muted\);margin-bottom:8px;">कुल पद:\s*<strong>([\s\S]*?)<\/strong>\s*\(सटीक श्रेणीवार संख्या के लिए आधिकारिक नोटिफिकेशन PDF देखें\):<\/p>/gi,
      `<p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:8px;"><strong>${escapeHtml(item.title || id)}</strong> के अंतर्गत कुल पद/कार्यक्षेत्र <strong>$1</strong> निर्धारित है (श्रेणीवार विभाजन <strong>${escapeHtml(portalHost)}</strong> की मूल अधिसूचना अनुसार):</p>`
    );

    // 3.5 Remove mismatched Category-wise Vacancy (40.5%) & Salary tables on Result/Admit/AnswerKey/Syllabus pages
    const isNonVacancyPage = /results?|admit|answer-key|syllabus/i.test(item.category || '')
      || /Result|Admit Card|Answer Key|Syllabus|Scorecard|City Intimation/i.test(item.title || '');
    if (isNonVacancyPage) {
      html = html.replace(/\s*<h2>Category-wise Vacancy Details[\s\S]*?<\/table>/gi, '');
      html = html.replace(/\s*<h2>Salary &amp; Pay Scale[\s\S]*?<\/table>/gi, '');
    }

    // 4. Replace repetitive boilerplate section after Important Official Links up to editorial-box
    const editorialHtml = buildUniqueEditorialHtml(item);
    const linksToEditorialRe = /(<h2>Important Official Links[\s\S]*?<\/h2>\s*<ul[^>]*>[\s\S]*?<\/ul>)\s*[\s\S]*?(<div class="editorial-box">)/i;
    if (linksToEditorialRe.test(html)) {
      html = html.replace(linksToEditorialRe, `$1\n\n      ${editorialHtml}\n\n      $2`);
    } else if (id === 'mp-gaon-ki-beti-scholarship-2026') {
      // Append rich unique guide while preserving existing scheme-specific tables & lists
      html = html.replace(/(<div class="editorial-box">)/i, `${editorialHtml}\n\n      $1`);
    }

    if (html !== orig) {
      fs.writeFileSync(fullPath, html, 'utf8');
      updated++;
    }
  }

  console.log({ totalFiles: files.length, skippedArticle, updated, svgReplaced, hiddenCtaFixed, cookieAdded });
}

run();
