import { requireLogin, logout } from './hub-auth.js';

const app = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const STATUS = { live: 'Live', 'in ontwikkeling': 'In ontwikkeling', gepland: 'Gepland' };
let apps = [];
let q = '';

function card(a) {
  const status = STATUS[String(a.status || 'Live').toLowerCase()] || a.status;
  const open = status !== 'Gepland' && a.url;
  const icon = a.icoon && /\.(svg|png|jpe?g|webp)$/i.test(a.icoon)
    ? `<img src="${esc(a.icoon)}" alt="">` : esc(a.icoon || a.naam.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase());
  const inner = `
    <span class="band" style="--c:${esc(a.kleur || '#77C4CD')}"></span>
    <span class="card-top"><span class="icon" style="--c:${esc(a.kleur || '#77C4CD')}">${icon}</span><span class="status s-${esc(status.toLowerCase().replace(/\s+/g, '-'))}">${esc(status)}</span></span>
    <h2>${esc(a.naam)}</h2>
    <p>${esc(a.beschrijving || '')}</p>
    <span class="tags">${(a.tags || []).map((t) => `<span>${esc(t)}</span>`).join('')}</span>
    <span class="go">${open ? 'Open app →' : 'Binnenkort'}</span>`;
  return open ? `<a class="card" href="${esc(a.url)}">${inner}</a>` : `<div class="card off">${inner}</div>`;
}

function render() {
  const list = apps.filter((a) => !q || `${a.naam} ${a.beschrijving} ${(a.tags || []).join(' ')}`.toLowerCase().includes(q.toLowerCase()));
  app.innerHTML = `
  <header class="top">
    <a class="brand" href="./"><img src="logo.svg" alt="The Enterprise"><span>Enterprise<br><b>HUB</b></span></a>
    <div class="who"><span class="badge">The Enterprise</span><button class="ghost" id="logout">Afmelden</button></div>
    <div class="wave" aria-hidden="true"></div>
  </header>
  <main>
    <section class="hero">
      <div>
        <h1>Welkom in de <span class="hl">Enterprise HUB</span></h1>
        <p>Alle apps die we bouwen voor The Enterprise, op één plek.</p>
      </div>
      <input type="search" id="q" placeholder="Zoek een app…" value="${esc(q)}" aria-label="Zoek een app">
    </section>
    <section class="grid">
      ${list.map(card).join('') || '<p class="empty">Geen app gevonden.</p>'}
    </section>
  </main>
  <footer>The Enterprise · Howest</footer>`;
}

document.addEventListener('click', (e) => {
  if (e.target.id === 'logout') { logout(); location.reload(); }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'q') { q = e.target.value; const pos = e.target.selectionStart; render(); const el = document.getElementById('q'); el.focus(); el.setSelectionRange(pos, pos); }
});

(async () => {
  await requireLogin(app, { hubUrl: './', logo: 'logo.svg' });
  try { apps = await (await fetch('apps.json', { cache: 'no-store' })).json(); } catch { apps = []; }
  render();
})();
