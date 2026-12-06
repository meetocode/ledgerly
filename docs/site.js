// Ledgerly website. No tracking, no cookies. The only request it makes is to
// GitHub's API for the latest version number.
{
const ua = navigator.userAgent;
const linux = /Linux|X11/i.test(ua) && !/Android/i.test(ua) && !/Windows/i.test(ua);

// Lead with the visitor's own platform (the HTML defaults to Windows).
if (linux) {
  const p = document.querySelector('[data-dl=primary]'), o = document.querySelector('[data-dl=other]');
  const pHtml = p.innerHTML, pHref = p.href;
  p.innerHTML = o.innerHTML; p.href = o.href; o.innerHTML = pHtml; o.href = pHref;
  selectTab(document.getElementById('t-linux'));
}

function selectTab(t) {
  for (const b of t.parentElement.children) {
    const on = b === t;
    b.setAttribute('aria-selected', on);
    document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
  }
}

document.addEventListener('click', e => {
  const t = e.target.closest('[role=tab]');
  if (t) selectTab(t);
  const c = e.target.closest('.copy');
  if (c) {
    const txt = [...c.parentElement.childNodes].filter(n => n !== c).map(n => n.textContent).join('')
      .split('\n').filter(l => l && !l.startsWith('#')).join('\n');
    navigator.clipboard?.writeText(txt)
      .then(() => { c.textContent = 'Copied'; setTimeout(() => c.textContent = 'Copy', 1600); })
      .catch(() => { c.textContent = 'Select and copy'; });
  }
});
document.addEventListener('keydown', e => {
  const t = e.target.closest?.('[role=tab]');
  if (!t || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const n = (e.key === 'ArrowRight' ? t.nextElementSibling : t.previousElementSibling) || t;
  selectTab(n); n.focus();
});

// Reveal on scroll.
const io = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { threshold: .15 });
for (const el of document.querySelectorAll('.rv')) io.observe(el);

// Faint drifting figures behind the hero, like the app's header.
for (const el of document.querySelectorAll('[data-figures]')) {
  const cols = +el.dataset.figures || 8; let h = '';
  for (let c = 0; c < cols; c++) {
    let s = '';
    for (let r = 0; r < 40; r++) s += (Math.random() * 999).toFixed(2).padStart(6, '0') + '<br>';
    h += `<div style="animation-duration:${50 + (c * 7) % 23}s;animation-delay:-${c * 5}s">${s}${s}</div>`;
  }
  el.innerHTML = h;
}

// Latest version number next to "Free to use".
fetch('https://api.github.com/repos/meetocode/ledgerly/releases/latest')
  .then(r => r.ok ? r.json() : null)
  .then(j => {
    const v = j && typeof j.tag_name === 'string' && /^v\d+\.\d+\.\d+$/.test(j.tag_name) ? j.tag_name : '';
    if (v) document.getElementById('ver').textContent = ` · Latest version ${v}`;
  })
  .catch(() => {});
}
