// Kleine Bausteine der Oberfläche, für alle vier Messgeräte gleich
import { icon, $, $$, de, lies } from '../../gemeinsam/nawi/js/kern.js';
export { icon, $, $$, de, lies };

export function leinwand(cv) {
  const x = cv.getContext('2d');
  return () => {
    const b = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(b * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(b * d); cv.height = Math.round(h * d); }
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, b, h);
    return { x, b, h };
  };
}
export function linie(x, x1, y1, x2, y2, farbe, dicke = 1, strich) {
  x.save(); x.strokeStyle = farbe; x.lineWidth = dicke; x.lineCap = 'round'; if (strich) x.setLineDash(strich);
  x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); x.restore();
}
export function schrift(x, t, px, py, { farbe, gr = 12, fett = false, aus = 'center', grund = null } = {}) {
  x.font = `${fett ? 700 : 550} ${gr}px Inter, system-ui, sans-serif`; x.textAlign = aus; x.textBaseline = 'middle';
  if (grund) { const w = x.measureText(t).width, x0 = aus === 'center' ? px - w / 2 : aus === 'right' ? px - w : px; x.fillStyle = grund; x.fillRect(x0 - 4, py - gr * 0.75, w + 8, gr * 1.5); }
  x.fillStyle = farbe; x.fillText(t, px, py);
}
export function pfeil(x, x1, y1, x2, y2, farbe, dicke = 3) {
  const l = Math.hypot(x2 - x1, y2 - y1); if (l < 2) return; const a = Math.atan2(y2 - y1, x2 - x1), k = Math.min(11, l * 0.5);
  linie(x, x1, y1, x2 - Math.cos(a) * k * 0.8, y2 - Math.sin(a) * k * 0.8, farbe, dicke);
  x.beginPath(); x.moveTo(x2, y2); x.lineTo(x2 - k * Math.cos(a - 0.45), y2 - k * Math.sin(a - 0.45)); x.lineTo(x2 - k * Math.cos(a + 0.45), y2 - k * Math.sin(a + 0.45)); x.fillStyle = farbe; x.fill();
}
export const teilung = (spanne, n) => { const r = spanne / n, e = 10 ** Math.floor(Math.log10(r)); return [1, 2, 5, 10].map((q) => q * e).find((q) => q >= r) || r; };

/* ---------- HTML ---------- */
export const seg = (name, werte, aktiv, kl = '') => `<div class="sn-seg ${kl}" role="radiogroup" aria-label="${name}" data-seg="${name}">${Object.entries(werte).map(([k, v]) => `<button type="button" role="radio" aria-checked="${k === aktiv}" data-k="${k}">${v}</button>`).join('')}</div>`;
export function setzeSeg(wurzel, name, k) { for (const b of $$(`[data-seg="${name}"] button`, wurzel)) b.setAttribute('aria-checked', b.dataset.k === k); }
export const knopf = (a, inhalt, kl = 'leise', extra = '') => `<button type="button" class="knopf ${kl}" data-a="${a}" ${extra}>${inhalt}</button>`;
export const chips = (liste, aktiv) => `<div class="sn-chips" role="group" aria-label="Beispiele">${Object.entries(liste).map(([k, v]) => `<button type="button" data-bsp="${k}" aria-pressed="${k === aktiv}">${v.name}</button>`).join('')}</div>`;
export function setzeChip(wurzel, k) { for (const b of $$('[data-bsp]', wurzel)) b.setAttribute('aria-pressed', b.dataset.bsp === k); }
export const zahlfeld = (id, name, wert, einheit) => `<label class="sn-feld"><span>${name}</span><span><input type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" data-zahl="${id}" value="${wert}" aria-label="${name} in ${einheit}"><i>${einheit}</i></span></label>`;
export const setze = (el, html) => { if (el && el._h !== html) { el._h = html; el.innerHTML = html; } };

// „Probier das“: erkennt selbst, was gelöst ist. Gelöstes bleibt, solange die App offen ist
const geschafft = new Set();
export function aufgaben(el, liste) {
  const zeig = () => { el.innerHTML = `<h3>Probier das</h3><ul>${liste.map((a) => `<li class="${geschafft.has(a.id) ? 'ok' : ''}"><i>${geschafft.has(a.id) ? icon('ok') : ''}</i><span>${a.text}${geschafft.has(a.id) && a.nach ? `<small>${a.nach}</small>` : ''}</span></li>`).join('')}</ul>`; };
  zeig();
  return (id) => { if (!geschafft.has(id)) { geschafft.add(id); zeig(); } };
}
