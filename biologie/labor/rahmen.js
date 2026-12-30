// Gemeinsamer Rahmen für alle Werkzeuge im Labor: Aussehen, Vollbild, Zeittakt, Farben, Tasten, Aufgaben
import { icon, $, $$, de, lies, esc } from '../../gemeinsam/nawi/js/kern.js';
export { icon, $, $$, de, lies, esc };

const CSS = `
.werkzeug-seite:has(.lb) .gross { margin-bottom: 14px; font-size: clamp(24px, 4vw, 34px); }
.lb { font-size: 15px; line-height: 1.45; }
.lb [hidden] { display: none !important; }
.lb button { font: inherit; cursor: pointer; }
.lb canvas { display: block; width: 100%; }
.lb-haupt { display: flex; flex-direction: column; border: 1px solid var(--linie-stark); border-radius: 18px; overflow: clip; background: var(--flaeche); }
.lb-haupt.lb-voll { position: fixed; inset: 0; z-index: 1500; border: 0; border-radius: 0; overflow: auto; }
@media (max-width: 760px) { .lb-voll > *, .lb-voll .lb-buehne { flex-shrink: 0; } }
.lb-buehne { position: relative; overflow: hidden; }
.lb-voll .lb-buehne { flex: 1; min-height: 240px; }
.lb-kopf, .lb-leiste { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 8px 10px; }
.lb-kopf { border-bottom: 1px solid var(--linie); } .lb-leiste { border-top: 1px solid var(--linie); }
.lb-platz { flex: 1; }
.lb .knopf { min-height: 44px; height: 44px; padding: 0 14px; font-size: 14px; }
.lb-rund { display: grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 11px; background: none; color: var(--grau); }
.lb-rund:hover, .lb-rund[aria-pressed="true"] { background: var(--hell); color: var(--text); }
.lb-rund .ic { width: 20px; height: 20px; }
.lb-seg { display: inline-flex; flex-wrap: wrap; gap: 2px; padding: 3px; border-radius: 12px; background: var(--hell); }
.lb-seg button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 40px; min-width: 44px; padding: 0 12px; border: 0; border-radius: 9px; background: none; font-size: 14px; font-weight: 650; color: var(--grau); }
.lb-seg button[aria-checked="true"] { background: var(--flaeche); color: var(--text); box-shadow: 0 1px 3px rgba(15, 23, 42, .16); }
.lb-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 12px; }
.lb-chips button { min-height: 40px; padding: 0 14px; border: 1.5px solid var(--linie-stark); border-radius: 20px; background: var(--flaeche); color: var(--text); font-size: 14px; font-weight: 600; }
.lb-chips button[aria-pressed="true"] { border-color: var(--text); background: var(--text); color: var(--flaeche); }
.lb-regler { display: flex; flex-wrap: wrap; gap: 4px 20px; padding: 6px 14px 8px; }
.lb-regler label { flex: 1 1 160px; font-size: 13.5px; font-weight: 600; }
.lb-regler label > span b { float: right; font-variant-numeric: tabular-nums; }
.lb input[type="range"] { display: block; width: 100%; height: 40px; margin: 0; accent-color: var(--fach); }
.lb-werte { display: flex; flex-wrap: wrap; gap: 4px 26px; padding: 8px 14px; border-top: 1px solid var(--linie); font-variant-numeric: tabular-nums; }
.lb-werte span { font-size: 13px; color: var(--grau); } .lb-werte b { display: block; font-size: 17px; color: var(--text); }
.lb-schalter { display: inline-flex; align-items: center; gap: 9px; min-height: 40px; font-size: 14px; font-weight: 600; cursor: pointer; }
.lb-schalter input { width: 20px; height: 20px; margin: 0; }
.lb-zwei { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr)); gap: 12px; margin-top: 14px; align-items: start; }
.lb-karte { padding: 16px 18px; border-radius: 16px; background: var(--flaeche); box-shadow: var(--schatten); min-width: 0; }
.lb-karte h3 { margin: 0 0 8px; font-size: 16.5px; }
.lb-klein { margin: 6px 0; font-size: 13.5px; color: var(--grau); }
.lb-aufgaben ul { margin: 0; padding: 0; list-style: none; }
.lb-aufgaben li { display: flex; gap: 10px; padding: 7px 0; }
.lb-aufgaben li > i { display: grid; place-items: center; flex: none; width: 22px; height: 22px; border: 2px solid var(--linie-stark); border-radius: 50%; }
.lb-aufgaben li.ok > i { border-color: var(--z-gruen); background: var(--z-gruen); color: var(--flaeche); }
.lb-aufgaben li > i .ic { width: 14px; height: 14px; }
.lb-aufgaben small { display: block; margin-top: 2px; font-size: 13.5px; color: var(--grau); }
.lb-quelle { margin: 12px 2px 0; font-size: 12.5px; color: var(--grau); } .lb-quelle a { text-decoration: underline; }
`;

/* labor(el, css, bau): bau(box, ctx) baut die Oberfläche und gibt { takt(t, dt), taste(e), groesse(), farben(), weg() } zurück, alles freiwillig.
   ctx.F: aktuelle Farben, ctx.ruhig: weniger Bewegung gewünscht. Ein Knopf mit data-gross schaltet .lb-haupt auf Vollbild.
   Rückgabe: Funktion zum Aufräumen (die Seite ruft sie beim Verlassen). */
export function labor(el, css, bau) {
  const stil = document.createElement('style'); stil.textContent = CSS + css; document.head.append(stil);
  const box = document.createElement('div'); box.className = 'lb'; el.append(box);
  const F = {}, wurzel = document.documentElement;
  const farben = () => {
    const st = getComputedStyle(wurzel);
    for (const [k, v] of Object.entries({ text: '--text', grau: '--grau', linie: '--linie', stark: '--linie-stark', karte: '--flaeche', hell: '--hell', blau: '--z-blau', rot: '--z-rot', gruen: '--z-gruen', gelb: '--z-gelb', orange: '--z-orange', violett: '--z-violett', tuerkis: '--z-tuerkis', braun: '--z-braun', fach: '--fach' })) F[k] = st.getPropertyValue(v).trim() || '#888';
    F.dunkel = wurzel.classList.contains('gs-dunkel');
  };
  farben();
  let raf = 0, vorher = 0, sichtbar = true, voll = false;
  const w = bau(box, { F, ruhig: matchMedia('(prefers-reduced-motion: reduce)').matches }) || {};
  const gross = (x) => {
    voll = x; $('.lb-haupt', box)?.classList.toggle('lb-voll', x); wurzel.classList.toggle('sim-offen', x);
    const k = $('[data-gross]', box); if (k) { k.innerHTML = icon(x ? 'zu' : 'gross'); k.title = x ? 'Vollbild beenden' : 'Vollbild'; k.setAttribute('aria-label', k.title); }
    w.groesse?.();
  };
  const klick = (e) => { if (e.target.closest('[data-gross]')) gross(!voll); };
  const taste = (e) => {
    if (e.key === 'Escape') { if (voll) { e.preventDefault(); e.stopImmediatePropagation(); gross(false); } return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, select, .lpt, [role="dialog"]') || $('#suche')?.hidden === false) return;
    if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button, a, summary') && e.target.matches(':focus-visible')) return;
    if (w.taste?.(e)) { e.preventDefault(); e.stopImmediatePropagation(); }
  };
  const lauf = (z) => {
    raf = requestAnimationFrame(lauf);
    const t = z / 1000, dt = Math.min(0.1, t - vorher || 0); vorher = t;
    if (box.isConnected && !document.hidden && (sichtbar || voll)) w.takt?.(t, dt);
  };
  const hell = () => { farben(); w.farben?.(); }, groesse = () => w.groesse?.();
  const io = new IntersectionObserver((l) => { sichtbar = l.at(-1).isIntersecting; }); io.observe(box);
  box.addEventListener('click', klick); addEventListener('keydown', taste, true); addEventListener('resize', groesse); document.addEventListener('gs-darstellung', hell);
  if (w.takt) raf = requestAnimationFrame(lauf);
  return () => {
    cancelAnimationFrame(raf); io.disconnect(); w.weg?.();
    removeEventListener('keydown', taste, true); removeEventListener('resize', groesse); document.removeEventListener('gs-darstellung', hell);
    wurzel.classList.remove('sim-offen'); stil.remove(); box.remove();
  };
}

export const vollKnopf = () => `<button type="button" class="lb-rund" data-gross aria-label="Vollbild" title="Vollbild">${icon('gross')}</button>`;
export const knopf = (a, inhalt, kl = 'leise', extra = '') => `<button type="button" class="knopf ${kl}" data-a="${a}" ${extra}>${inhalt}</button>`;
export const seg = (name, werte, aktiv) => `<div class="lb-seg" role="radiogroup" aria-label="${name}" data-seg="${name}">${Object.entries(werte).map(([k, v]) => `<button type="button" role="radio" aria-checked="${k === aktiv}" data-k="${k}">${v}</button>`).join('')}</div>`;
export function setzeSeg(r, name, k) { for (const b of $$(`[data-seg="${name}"] button`, r)) b.setAttribute('aria-checked', b.dataset.k === k); }
// Beispiele: { id: { name } }. Die Beschriftung ist auch das Ziel der Links aus den Themen (fach.js, Feld themen)
export const chips = (liste, aktiv) => `<div class="lb-chips" role="group" aria-label="Beispiele">${Object.entries(liste).map(([k, v]) => `<button type="button" data-bsp="${k}" aria-pressed="${k === aktiv}">${v.name}</button>`).join('')}</div>`;
export function setzeChip(r, k) { for (const b of $$('[data-bsp]', r)) b.setAttribute('aria-pressed', b.dataset.bsp === k); }
export const regler = (id, name, min, max, step, wert) => `<label><span>${name} <b data-o="${id}"></b></span><input type="range" data-r="${id}" min="${min}" max="${max}" step="${step}" value="${wert}"></label>`;
export const setze = (el, html) => { if (el && el._h !== html) { el._h = html; el.innerHTML = html; } };

// Leinwand in Gerätepixeln: const male = leinwand(cv); const { x, b, h } = male();
export function leinwand(cv) {
  const x = cv.getContext('2d');
  return () => {
    const b = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(b * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(b * d); cv.height = Math.round(h * d); }
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, b, h);
    return { x, b, h };
  };
}

// „Probier das“: const geloest = aufgaben(el, [{ id, text, nach }]); geloest('id') hakt ab. Bleibt, solange die App offen ist
const geschafft = new Set();
export function aufgaben(el, liste) {
  el.classList.add('lb-karte', 'lb-aufgaben');
  const zeig = () => { el.innerHTML = `<h3>Probier das</h3><ul>${liste.map((a) => { const ok = geschafft.has(a.id); return `<li class="${ok ? 'ok' : ''}"><i>${ok ? icon('ok') : ''}</i><span>${a.text}${ok && a.nach ? `<small>${a.nach}</small>` : ''}</span></li>`; }).join('')}</ul>`; };
  zeig();
  return (id) => { if (!geschafft.has(id)) { geschafft.add(id); zeig(); } };
}
