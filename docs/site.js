// Ledgerly website. No tracking, no cookies. The only request it makes is to
// GitHub's API for the latest version number.
{
const ua = navigator.userAgent;
const linux = /Linux|X11/i.test(ua) && !/Android/i.test(ua) && !/Windows/i.test(ua);

// Lead with the visitor's own platform (the HTML defaults to Windows).
if (linux) {
  for (const row of document.querySelectorAll('.dl')) {
    const p = row.querySelector('[data-dl=primary]'), o = row.querySelector('[data-dl=other]');
    const a = p.querySelector('span'), b = o.querySelector('span');
    [a.textContent, b.textContent] = [b.textContent, a.textContent];
    [p.href, o.href] = [o.href, p.href];
  }
  const commands = document.getElementById('linux');
  if (commands) commands.open = true;
}

// Light and dark: follows the system until the visitor picks one.
const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const mode = document.querySelector('[data-mode]');
function applyTheme(t) {
  root.dataset.theme = t;
  mode.setAttribute('aria-pressed', t === 'dark');
}
function storedTheme() { try { return localStorage.getItem('theme'); } catch { return null; } }
applyTheme(root.dataset.theme || 'light');
mode.addEventListener('click', () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', t); } catch {}
  applyTheme(t);
});
systemDark.addEventListener('change', e => { if (!storedTheme()) applyTheme(e.matches ? 'dark' : 'light'); });

// The menu on small screens.
const sheet = document.getElementById('sheet');
document.getElementById('menu').addEventListener('click', () => sheet.showModal());
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('a, [data-close]')) sheet.close(); });

// Motion: everything that answers a press takes a quarter of a second, with a
// quick spring. Off when the device asks for less motion.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const move = { duration: 250, easing: CSS.supports('transition-timing-function', 'linear(0, 1)')
  ? 'linear(0, .083, .262, .462, .643, .787, .891, .96, 1.001, 1.021, 1.028, 1.027, 1.023, 1.017, 1.012, 1.007, 1.004, 1.002, 1, 1, .999, .999, .999, .999, 1)'
  : 'cubic-bezier(.3, 1.25, .5, 1)' };
const appear = el => { if (!still.matches) el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], move); };
// Waves drawn later keep step with the ones already on the page.
const inStep = el => { for (const w of el.querySelectorAll('.wv path')) for (const a of w.getAnimations()) a.startTime = 0; };
inStep(document);

// The pile of months. Swiping either way, or an arrow key, goes on to the next
// one; after the last it starts again.
const pile = document.getElementById('pile');
if (pile) {
  const cards = [pile.querySelector('.hr').outerHTML, ...[...document.getElementById('months').content.children].map(x => x.outerHTML)];
  let at = 0, drag = null;
  const draw = () => {
    pile.innerHTML = `<div class="deck" tabindex="0" role="group" aria-label="Months. Swipe, or press an arrow key, for the next one"><i class="b3"></i><i class="b2"></i><div class="nx" inert>${cards[(at + 1) % cards.length]}</div><div class="fr" aria-live="polite">${cards[at]}</div></div>`;
    inStep(pile);
  };
  const flip = (x, w, dir) => {
    const old = pile.querySelector('.fr');
    old.remove();
    at = (at + 1) % cards.length;
    draw();
    if (still.matches) return;
    const deck = pile.firstElementChild, front = deck.querySelector('.fr');
    const dim = getComputedStyle(root).getPropertyValue('--second');
    old.className = 'gone';
    old.inert = true;
    old.style.transform = '';
    deck.append(old);
    inStep(old);
    old.animate([{ transform: `translateX(${x}px) rotate(${x / w * 9}deg)`, opacity: 1 }, { transform: `translateX(${dir * w * 1.05}px) rotate(${dir * 11}deg)`, opacity: 0 }], { ...move, fill: 'forwards' }).onfinish = () => old.remove();
    front.animate([{ transform: 'translateY(-6px) scale(.945)', filter: `brightness(${dim})` }, { transform: 'none', filter: 'none' }], move);
    const seen = Math.min(1, Math.abs(x) / (w * .45)) * .7;
    for (const e of front.querySelectorAll('.hr > :not(.wv)')) e.animate([{ opacity: seen }, { opacity: 1 }], move);
  };
  pile.addEventListener('pointerdown', e => {
    const deck = e.target.closest('.deck');
    if (!deck || e.button) return;
    drag = { deck, id: e.pointerId, from: e.clientX, w: deck.offsetWidth, x: 0, t: performance.now(), v: 0 };
    deck.setPointerCapture(e.pointerId);
    deck.classList.add('held');
  });
  pile.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const x = e.clientX - drag.from, t = performance.now();
    drag.v = .6 * drag.v + .4 * (x - drag.x) / Math.max(1, t - drag.t);
    drag.x = x;
    drag.t = t;
    drag.deck.querySelector('.fr').style.transform = `translateX(${x}px) rotate(${x / drag.w * 9}deg)`;
    drag.deck.querySelector('.nx').style.setProperty('--p', Math.min(1, Math.abs(x) / (drag.w * .45)));
  });
  const drop = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const { deck, x, w, v, t } = drag;
    drag = null;
    deck.classList.remove('held');
    const flung = performance.now() - t < 80 && Math.abs(v) > .45 && Math.abs(x) > 16 && v * x > 0;
    if (e.type === 'pointerup' && (Math.abs(x) > w * .28 || flung)) return flip(x, w, Math.sign(x));
    const front = deck.querySelector('.fr'), from = front.style.transform;
    front.style.transform = '';
    deck.querySelector('.nx').style.removeProperty('--p');
    if (x && !still.matches) front.animate([{ transform: from }, { transform: 'none' }], move);
  };
  pile.addEventListener('pointerup', drop);
  pile.addEventListener('pointercancel', drop);
  pile.addEventListener('keydown', e => {
    if (!/^Arrow(Left|Right)$/.test(e.key)) return;
    e.preventDefault();
    flip(0, pile.firstElementChild.offsetWidth, e.key === 'ArrowLeft' ? -1 : 1);
    pile.firstElementChild.focus({ preventScroll: true });
  });
  draw();
}

// The app's screens, as tabs. Arrow keys move between them.
const tabs = [...document.querySelectorAll('[role=tab]')];
function show(tab) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    const fresh = on && panel.hidden;
    panel.hidden = !on;
    if (fresh) appear(panel);
  }
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => show(t));
  t.addEventListener('keydown', e => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = tabs[(to + tabs.length) % tabs.length];
    show(next);
    next.focus();
  });
});

// The examples to try, and calm or rough water: a button shows the parts that
// carry its name.
for (const box of document.querySelectorAll('.try, #sea')) box.addEventListener('click', e => {
  const b = e.target.closest('[data-set]');
  if (!b) return;
  for (const x of box.querySelectorAll('[data-v]')) {
    const fresh = x.hidden && x.dataset.v === b.dataset.set;
    x.hidden = x.dataset.v !== b.dataset.set;
    if (fresh) appear(x);
  }
  for (const x of box.querySelectorAll('[aria-pressed]')) x.setAttribute('aria-pressed', x === b);
  if (box.id === 'sea') {
    const rough = b.dataset.set === 'Rough';
    box.classList.toggle('rough', rough);
    for (const w of box.querySelectorAll('.wv path')) for (const a of w.getAnimations()) a.updatePlaybackRate(rough ? 3 : 1);
  }
  // The button swapped places with its opposite: keep the keyboard there.
  if (b.hidden) box.querySelector('[data-set]:not([hidden])')?.focus({ preventScroll: true });
});

// A message at the bottom. It goes after 6 seconds, unless pointed at.
function say(title, text) {
  document.querySelector('.to')?.remove();
  const el = document.createElement('div');
  el.className = 'to';
  el.setAttribute('role', 'status');
  el.innerHTML = '<div class="x"><div class="n"></div><div class="sm"></div></div><button class="lk" type="button">Close</button><i class="left"></i>';
  el.querySelector('.n').textContent = title;
  el.querySelector('.sm').textContent = text;
  el.querySelector('button').addEventListener('click', () => el.remove());
  document.body.append(el);
  const left = el.querySelector('.left');
  if (still.matches) setTimeout(() => el.remove(), 6000);
  else left.addEventListener('animationend', () => el.remove());
}
document.querySelector('.copy')?.addEventListener('click', e => {
  const txt = e.currentTarget.parentElement.querySelector('pre').textContent
    .split('\n').filter(l => l && !l.startsWith('#')).join('\n');
  const no = () => say('Couldn’t copy', 'Select the commands and copy them.');
  if (!navigator.clipboard) return no();
  navigator.clipboard.writeText(txt).then(() => say('Copied', 'Paste it into a terminal.'), no);
});

// Latest version number under the first download buttons.
const ver = document.getElementById('ver');
if (ver) fetch('https://api.github.com/repos/meetocode/ledgerly/releases/latest')
  .then(r => r.ok ? r.json() : null)
  .then(j => {
    if (j && typeof j.tag_name === 'string' && /^v\d+\.\d+\.\d+$/.test(j.tag_name)) ver.textContent = ` Latest version ${j.tag_name.slice(1)}.`;
  })
  .catch(() => {});
}
