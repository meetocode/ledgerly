// Ledgerly website. No tracking, no cookies. The only request it makes is to
// GitHub's API for the latest version number.
{
const ua = navigator.userAgent;
const linux = /Linux|X11/i.test(ua) && !/Android/i.test(ua) && !/Windows/i.test(ua);

// Lead with the visitor's own platform (the HTML defaults to Windows).
if (linux) {
  for (const row of document.querySelectorAll('.dl')) {
    const p = row.querySelector('[data-dl=primary]'), o = row.querySelector('[data-dl=other]');
    [p.innerHTML, o.innerHTML] = [o.innerHTML, p.innerHTML];
    [p.href, o.href] = [o.href, p.href];
  }
  const commands = document.getElementById('linux');
  if (commands) commands.open = true;
}

document.addEventListener('click', e => {
  const c = e.target.closest('.copy');
  if (c) {
    const txt = [...c.parentElement.childNodes].filter(n => n !== c).map(n => n.textContent).join('')
      .split('\n').filter(l => l && !l.startsWith('#')).join('\n');
    navigator.clipboard?.writeText(txt)
      .then(() => { c.textContent = 'Copied'; setTimeout(() => c.textContent = 'Copy', 1600); })
      .catch(() => { c.textContent = 'Select and copy'; });
  }
});
// A line under the header once the page has scrolled.
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('stuck', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Light and dark mode: follows the system until the visitor picks one.
const root = document.documentElement, themeBtn = document.getElementById('theme');
const systemLight = matchMedia('(prefers-color-scheme: light)');
function applyTheme(t) {
  root.dataset.theme = t;
  themeBtn.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
}
function storedTheme() { try { return localStorage.getItem('theme'); } catch { return null; } }
applyTheme(root.dataset.theme || 'dark');
themeBtn.addEventListener('click', () => {
  const t = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', t); } catch {}
  applyTheme(t);
});
systemLight.addEventListener('change', e => { if (!storedTheme()) applyTheme(e.matches ? 'light' : 'dark'); });

// Reveal on scroll.
const io = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { threshold: .15 });
for (const el of document.querySelectorAll('.rv')) io.observe(el);

// Latest version number under the first download buttons.
fetch('https://api.github.com/repos/meetocode/ledgerly/releases/latest')
  .then(r => r.ok ? r.json() : null)
  .then(j => {
    const v = j && typeof j.tag_name === 'string' && /^v\d+\.\d+\.\d+$/.test(j.tag_name) ? j.tag_name : '';
    const el = document.getElementById('ver');
    if (v && el) el.textContent = ` Latest version ${v.slice(1)}.`;
  })
  .catch(() => {});
}
