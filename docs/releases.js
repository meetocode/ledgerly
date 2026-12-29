// Release notes page: reads the published GitHub Releases of meetocode/ledgerly
// in the browser, so it is current as soon as a release is published. Betas
// and drafts are left out. Release bodies are the Markdown from
// docs/release-notes/X.Y.Z.md: "## Section" headings and "- item" lines.
// Everything is rendered as text, never as HTML.
{
const API = 'https://api.github.com/repos/meetocode/ledgerly/releases?per_page=100';
const CACHE_KEY = 'ledgerly-releases', CACHE_MS = 10 * 60 * 1000;
const log = document.getElementById('log'), count = document.getElementById('count');
const input = document.getElementById('q');
let releases = [], kindFilter = 'all', query = '';

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const kindOf = h => /^(new|feature)/i.test(h) ? 'new' : /^(improv|changed)/i.test(h) ? 'imp' : /^fix/i.test(h) ? 'fix' : 'etc';
const label = h => ({new: 'New', imp: 'Improved', fix: 'Fixed'}[kindOf(h)] || h);
const ver = t => t.replace(/^v/, '');
const anchor = t => 'v' + ver(t).replace(/\./g, '-');
const fmtDate = iso => new Date(iso).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'});
// Inline Markdown down to plain text: links, bold, italics, code.
const plain = s => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*|__|`/g, '').replace(/(^|\s)[*_]([^*_]+)[*_](?=\s|$|[.,;:])/g, '$1$2').trim();

function parse(body) {
  const items = [];
  let section = 'Changes', last = null;
  for (const raw of String(body || '').split(/\r?\n/)) {
    const line = raw.trimEnd();
    const h = line.match(/^#{2,3}\s+(.+)/);
    const li = line.match(/^\s*[-*]\s+(.+)/);
    if (h) { section = plain(h[1]); last = null; }
    else if (li) { last = {section, text: plain(li[1])}; items.push(last); }
    else if (last && /^\s{2,}\S/.test(line)) last.text += ' ' + plain(line);
  }
  return items;
}

// "Topic: detail" shows the topic in bold. Search matches are marked.
function itemHtml(text, q) {
  let h = esc(text);
  if (q) h = h.replace(new RegExp('(' + esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
  const i = text.indexOf(': ');
  if (i > 0 && i < 40) { const j = h.indexOf(': '); if (j > 0) h = '<b>' + h.slice(0, j) + ':</b>' + h.slice(j + 1); }
  return h;
}

function draw() {
  let n = 0;
  const q = query.toLowerCase();
  const html = releases.map(r => {
    const ents = r.items.filter(e => (kindFilter === 'all' || kindOf(e.section) === kindFilter) && (!q || e.text.toLowerCase().includes(q)));
    n += ents.length;
    if (!ents.length) return '';
    return `<section class="rel" id="${anchor(r.tag)}"><div><h2><a href="#${anchor(r.tag)}">${esc(ver(r.tag))}</a></h2><p class="sm">${fmtDate(r.date)}</p>
      <a class="lk" href="${esc(r.url)}">Downloads</a></div>
      <div class="cd">${ents.map(e => `<div class="it"><span class="pl ${kindOf(e.section)}">${esc(label(e.section))}</span><p>${itemHtml(e.text, query)}</p></div>`).join('')}</div></section>`;
  }).join('');
  log.innerHTML = html || '<div class="cd em"><h2>Nothing matches</h2><p>Try another word.</p></div>';
  count.textContent = `${n} change${n === 1 ? '' : 's'}`;
}

function show(list) {
  releases = list
    .filter(r => !r.draft && !r.prerelease && /^v\d+\.\d+\.\d+$/.test(r.tag_name))
    .map(r => ({tag: r.tag_name, date: r.published_at, url: r.html_url, items: parse(r.body)}))
    .filter(r => r.items.length);
  draw();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

function fail() {
  log.innerHTML = '<div class="cd em"><h2>Couldn’t load the release notes</h2><p><a href="https://github.com/meetocode/ledgerly/releases">See them on GitHub</a></p></div>';
  count.textContent = '';
}

const kinds = document.querySelectorAll('.kinds button');
kinds.forEach(c => c.addEventListener('click', () => {
  kindFilter = c.dataset.k;
  kinds.forEach(x => x.setAttribute('aria-pressed', x === c));
  if (releases.length) draw();
}));
input.addEventListener('input', () => { query = input.value.trim(); if (releases.length) draw(); });

let cached = null;
try { cached = JSON.parse(sessionStorage.getItem(CACHE_KEY)); } catch {}
if (cached && Date.now() - cached.at < CACHE_MS && Array.isArray(cached.list)) show(cached.list);
else fetch(API, {headers: {Accept: 'application/vnd.github+json'}})
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(list => {
    if (!Array.isArray(list)) throw new Error('bad');
    const slim = list.map(({tag_name, published_at, html_url, body, draft, prerelease}) => ({tag_name, published_at, html_url, body, draft, prerelease}));
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({at: Date.now(), list: slim})); } catch {}
    show(slim);
  })
  .catch(fail);
}
