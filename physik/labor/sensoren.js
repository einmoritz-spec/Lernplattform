// Labor „Messen mit dem Handy“: Ton, Bewegung, Neigung und Stoppuhr
import { icon, $, $$ } from './sensoren-ui.js';
import { audioZu } from './sensoren-geraet.js';
import { CSS } from './sensoren-css.js';
import ton from './sensoren-ton.js';
import bewegung from './sensoren-bewegung.js';
import neigung from './sensoren-neigung.js';
import uhr from './sensoren-uhr.js';

const REITER = {
  ton: ['Ton', '<path d="M2 12h2l2-6 3 14 3-18 3 14 2-4h5"/>', ton],
  bewegung: ['Bewegung', '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 9v6M21 9v6"/>', bewegung],
  neigung: ['Neigung', '<path d="M3 19h18L3 7z"/><path d="M11 19a8 8 0 0 0-1.6-4.7"/>', neigung],
  uhr: ['Stoppuhr', '<circle cx="12" cy="13" r="8"/><path d="M12 13V9M9 2h6M19 6l1.500 1.500"/>', uhr],
};
let zuletzt = 'ton';

export default (el) => {
  const stil = document.createElement('style'); stil.textContent = CSS; document.head.append(stil);
  const box = document.createElement('div'); box.className = 'sn';
  box.innerHTML = `<div class="sn-reiter" role="tablist" aria-label="Messgerät">${Object.entries(REITER).map(([k, [n, p]]) => `<button type="button" role="tab" data-reiter="${k}">${icon(p)}<span>${n}</span></button>`).join('')}</div>
    <div class="sn-tab" role="tabpanel"></div>
    <p class="sn-privat">Alles wird nur auf deinem Gerät berechnet. Nichts wird aufgezeichnet oder gesendet.</p>`;
  el.append(box);
  const feld = $('.sn-tab', box), F = {};
  const farben = () => {
    const st = getComputedStyle(document.documentElement);
    for (const [k, v] of Object.entries({ text: '--text', grau: '--grau', fein: '--linie', linie: '--linie-stark', karte: '--flaeche', grund: '--hell', blau: '--z-blau', rot: '--z-rot', gruen: '--z-gruen', orange: '--z-orange', violett: '--z-violett', tuerkis: '--z-tuerkis', braun: '--z-braun', metall: '--z-metall', fach: '--fach' })) F[k] = st.getPropertyValue(v).trim() || '#888';
  };
  farben();
  let tab = null, name = '', raf = 0, vorher = 0, sichtbar = true, voll = false;

  const gross = (x) => {
    voll = x; const h = $('.sn-haupt', feld); h?.classList.toggle('sn-voll', x); document.documentElement.classList.toggle('sim-offen', x);
    const k = $('[data-gross]', feld); if (k) { k.innerHTML = icon(x ? 'zu' : 'gross'); k.title = x ? 'Vollbild beenden' : 'Vollbild'; k.setAttribute('aria-label', k.title); }
  };
  const ctx = { F, ruhig: matchMedia('(prefers-reduced-motion: reduce)').matches, vollKnopf: () => `<button type="button" class="sn-gross" data-gross aria-label="Vollbild" title="Vollbild">${icon('gross')}</button>` };
  function zeige(k) {
    if (k === name) return;
    if (voll) gross(false);
    tab?.weg(); name = zuletzt = k; feld.replaceChildren();
    for (const b of $$('[data-reiter]', box)) { const an = b.dataset.reiter === k; b.setAttribute('aria-selected', an); b.tabIndex = an ? 0 : -1; }
    const innen = document.createElement('div'); feld.append(innen);
    tab = REITER[k][2](innen, ctx);
    tab.takt(performance.now() / 1000, 0);
  }
  box.addEventListener('click', (e) => {
    const r = e.target.closest('[data-reiter]'); if (r) zeige(r.dataset.reiter);
    if (e.target.closest('[data-gross]')) gross(!voll);
  });
  const taste = (e) => {
    if (e.key === 'Escape') { if (voll) { e.preventDefault(); e.stopImmediatePropagation(); gross(false); } return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, select, .lpt, [role="dialog"]') || $('#suche')?.hidden === false) return;
    const r = e.target.closest?.('[data-reiter]');
    if (r && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      const l = Object.keys(REITER), k = l[(l.indexOf(name) + (e.key === 'ArrowRight' ? 1 : l.length - 1)) % l.length];
      e.preventDefault(); e.stopImmediatePropagation(); zeige(k); $(`[data-reiter="${k}"]`, box).focus(); return;
    }
    // Leertaste und Eingabe gehören einem Knopf, auf dem man mit der Tastatur steht
    if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button, a, summary') && e.target.matches(':focus-visible')) return;
    if (tab?.taste?.(e)) { e.preventDefault(); e.stopImmediatePropagation(); }
  };
  addEventListener('keydown', taste, true);
  const takt = (z) => {
    raf = requestAnimationFrame(takt);
    const t = z / 1000, dt = Math.min(0.1, t - vorher || 0); vorher = t;
    if (!box.isConnected || document.hidden || (!sichtbar && !voll)) return;
    tab?.takt(t, dt);
  };
  const io = new IntersectionObserver((l) => { sichtbar = l.at(-1).isIntersecting; }); io.observe(box);
  const hell = () => { farben(); tab?.takt(performance.now() / 1000, 0, true); };
  const versteckt = () => { if (document.hidden) tab?.pause?.(); };
  document.addEventListener('gs-darstellung', hell); document.addEventListener('visibilitychange', versteckt);
  zeige(zuletzt); raf = requestAnimationFrame(takt);
  return () => {
    cancelAnimationFrame(raf); tab?.weg(); tab = null; audioZu(); io.disconnect();
    removeEventListener('keydown', taste, true); document.removeEventListener('gs-darstellung', hell); document.removeEventListener('visibilitychange', versteckt);
    document.documentElement.classList.remove('sim-offen'); stil.remove(); box.remove();
  };
};
