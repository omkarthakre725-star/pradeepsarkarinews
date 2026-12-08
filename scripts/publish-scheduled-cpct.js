const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PENDING_PATH = path.join(__dirname, 'pending_cpct_update.json');
const JOBS_JS_PATH = path.join(ROOT, 'js', 'data-latest-jobs.js');
const DATA_JS_PATH = path.join(ROOT, 'js', 'data.js');
const SITEMAP_PATH = path.join(ROOT, 'sitemap.xml');

if (!fs.existsSync(PENDING_PATH)) {
  console.log('No pending CPCT update file found. Nothing to do.');
  process.exit(0);
}

const cpctItem = JSON.parse(fs.readFileSync(PENDING_PATH, 'utf8'));

// 1. Insert into js/data-latest-jobs.js if not already present
let jobsTxt = fs.readFileSync(JOBS_JS_PATH, 'utf8');
if (!jobsTxt.includes(cpctItem.id)) {
  const formattedBlock = '    ' + JSON.stringify(cpctItem, null, 2).replace(/\n/g, '\n    ') + ',\n';
  jobsTxt = jobsTxt.replace(/(SARKARI_DATA\.jobs\s*=\s*\[\s*\r?\n)/, `$1${formattedBlock}`);
  fs.writeFileSync(JOBS_JS_PATH, jobsTxt, 'utf8');
  console.log(`Added ${cpctItem.id} to js/data-latest-jobs.js`);
} else {
  console.log(`${cpctItem.id} already exists in js/data-latest-jobs.js`);
}

// 2. Add to breakingNews in js/data.js if not already present
let dataTxt = fs.readFileSync(DATA_JS_PATH, 'utf8');
if (!dataTxt.includes(cpctItem.id)) {
  const bnLine = `    { text: "MP CPCT Jan 2027 Online Form Live (07 to 20 Dec 2026) - Exam 08-10 Jan 2027 at cpct.mp.gov.in", link: "/job-details?id=${cpctItem.id}", isNew: true },\n`;
  dataTxt = dataTxt.replace(/(breakingNews:\s*\[\s*\r?\n)/, `$1${bnLine}`);
  fs.writeFileSync(DATA_JS_PATH, dataTxt, 'utf8');
  console.log(`Added ${cpctItem.id} to breakingNews in js/data.js`);
}

// 3. Add to sitemap.xml and update lastmod
if (fs.existsSync(SITEMAP_PATH)) {
  let sm = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const todayIso = '2026-12-09';
  if (!sm.includes(cpctItem.id)) {
    const entry = `  <url>\n    <loc>https://pradeepsarkarinews.com/job-details?id=${cpctItem.id}</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>\n  </url>\n</urlset>`;
    sm = sm.replace('</urlset>', entry);
  }
  sm = sm.replace(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g, `<lastmod>${todayIso}</lastmod>`);
  fs.writeFileSync(SITEMAP_PATH, sm, 'utf8');
  console.log('Updated sitemap.xml');
}

// 4. Remove pending file so it only runs once
fs.unlinkSync(PENDING_PATH);
console.log('CPCT scheduled publish completed successfully.');
