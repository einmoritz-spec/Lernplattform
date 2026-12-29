// Energieniveauschema der Elemente 1 bis 36 mit Kästchen (Hund und Pauli)
import { $, regler, binde, setzeAus } from './hilfen.js';
import { element } from '../kern/elemente.js';
import { konfiguration, schreibe } from '../kern/konfiguration.js';
const Y = { '1s': 236, '2s': 196, '2p': 176, '3s': 136, '3p': 114, '4s': 82, '3d': 60, '4p': 30 }, X = { s: 34, p: 92, d: 200 }, ANZ = { s: 1, p: 3, d: 5 };
export const konfigHtml = (z, kurz) => { const s = schreibe(konfiguration(z), z, kurz); return `${s.gas ? `[${s.gas}] ` : ''}${s.teile.map(([o, n]) => `${o}<sup>${n}</sup>`).join(' ')}`; };
export function zeige(el, { z = 8 } = {}) {
  el.innerHTML = `<div class="cm cm-orb"><div class="cm-zwei"><div class="cm-bild"></div><div class="cm-text" aria-live="polite"></div></div><div class="cm-steuer">${regler('z', { min: 1, max: 36, wert: z, name: 'Ordnungszahl' })}</div></div>`;
  const malen = () => {
    const k = konfiguration(z), e = element(z); let s = '<path class="achse" d="M14 256V12M9 20l5-9 5 9"/><text x="22" y="16">Energie</text>', einzeln = 0;
    for (const [o, y] of Object.entries(Y)) {
      const m = ANZ[o[1]], n = k[o] || 0;
      s += `<text x="${X[o[1]] - 5}" y="${y + 5}" text-anchor="end" class="${n ? 'stark' : ''}">${o}</text>`;
      for (let i = 0; i < m; i++) {
        const x = X[o[1]] + i * 21, auf = n > i, ab = n > m + i; if (auf && !ab) einzeln++;
        s += `<rect class="kasten" x="${x}" y="${y - 9}" width="19" height="19" rx="3"/>${auf ? `<path class="spin" d="M${x + 7} ${y + 6}V${y - 5}M${x + 4} ${y - 1}l3-4"/>` : ''}${ab ? `<path class="spin" d="M${x + 13} ${y - 5}V${y + 6}M${x + 16} ${y + 2}l-3 4"/>` : ''}`;
      }
    }
    $('.cm-bild', el).innerHTML = `<svg class="dia" viewBox="0 0 312 266" role="img" aria-label="Energieniveauschema von ${e.name}">${s}</svg>`;
    $('.cm-text', el).innerHTML = `<h3>${e.name} ${e.symbol}</h3><p class="formel">${konfigHtml(z)}</p>${z > 2 ? `<p>Kurz: <span class="formel klein">${konfigHtml(z, true)}</span></p>` : ''}<p>${einzeln ? `${einzeln} ${einzeln === 1 ? 'einzelnes Elektron' : 'einzelne Elektronen'}` : 'Alle Elektronen sind gepaart.'}</p>${z === 24 || z === 29 ? `<p>Ausnahme: Ein Elektron wechselt aus 4s nach 3d. Eine ${z === 24 ? 'halb' : 'ganz'} gefüllte d-Unterschale ist besonders stabil.</p>` : z > 20 && z < 31 ? '<p>Nebengruppenelement: Zuerst wird 4s besetzt, danach 3d. Bei der Ionenbildung werden zuerst die 4s-Elektronen abgegeben.</p>' : ''}`;
    setzeAus(el, 'z', `${z}, ${e.name}`);
  };
  malen();
  return binde(el, { reg: { z: (v) => { z = v; malen(); } } });
}
