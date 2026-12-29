// Schalenmodell der Elemente 1 bis 20, auf Wunsch als Ion
import { ELEMENTE, element, schalen } from '../kern/elemente.js';
import { $, segment, regler, binde, setzeAus } from './hilfen.js';

/** Energieniveauschema: je Schale eine Linie, die innerste unten */
export function niveauBild(z, { ladung = 0 } = {}) {
  const e = element(z), s = schalen(Math.max(0, z - ladung)), Y = [196, 116, 62, 26];
  return `<svg class="dia niveau" viewBox="0 0 270 226" role="img" aria-label="Energieniveaus von ${e.name}: ${s.join(', ')} Elektronen"><path class="achse" d="M16 216V8M11 17l5-9 5 9"/><text x="24" y="12">Energie</text>${Y.slice(0, Math.max(s.length, schalen(z).length)).map((y, i) => `<path class="linie" d="M50 ${y}H240"/><text x="262" y="${y + 4}" text-anchor="end">${i + 1}</text>${Array.from({ length: s[i] || 0 }, (_, k) => `<circle class="sch-e${i === s.length - 1 ? ' aussen' : ''}" cx="${62 + k * 23.5}" cy="${y - 8}" r="6"/>`).join('')}`).join('')}</svg>`;
}

/** Elektronen gleichmäßig auf Kreisen, Außenelektronen farbig. ladung verändert die Zahl der Elektronen. */
export function schalenBild(z, { ladung = 0, groesse = 200, klasse = '' } = {}) {
  const e = element(z), s = schalen(Math.max(0, z - ladung)), voll = schalen(z).length;
  const r0 = 26, dr = 20, R = r0 + dr * Math.max(voll, s.length), m = R + 10;
  let bild = '';
  s.forEach((n, i) => {
    const r = r0 + dr * (i + 1) - 4, aussen = i === s.length - 1;
    bild += `<circle class="sch-bahn" cx="0" cy="0" r="${r}"/>`;
    for (let k = 0; k < n; k++) { const w = (k / n) * 2 * Math.PI - Math.PI / 2; bild += `<circle class="sch-e${aussen ? ' aussen' : ''}" cx="${(r * Math.cos(w)).toFixed(1)}" cy="${(r * Math.sin(w)).toFixed(1)}" r="4.4"/>`; }
  });
  return `<svg class="sch ${klasse}" viewBox="${-m} ${-m} ${2 * m} ${2 * m}" width="${groesse}" role="img" aria-label="${e.name}: ${s.join(', ')} Elektronen auf den Schalen">${bild}<circle class="sch-kern" r="19"/><text class="sch-sym" text-anchor="middle" y="-1" font-size="13">${e.symbol}</text><text class="sch-p" text-anchor="middle" y="11" font-size="9">${z}+</text></svg>`;
}

const ION = { 1: 1, 3: 1, 11: 1, 19: 1, 4: 2, 12: 2, 20: 2, 13: 3, 7: -3, 8: -2, 16: -2, 9: -1, 17: -1 };
const NEUTRONEN = [0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22, 20, 20]; // häufigstes Isotop (Bor 11, Chlor 35, Kalium 39)

export function zeige(el, { z = 11 } = {}) {
  let ion = false, art = 'schalen';
  el.innerHTML = `<div class="cm cm-schalen"><div class="cm-steuer">${segment('art', [['schalen', 'Schalen'], ['niveau', 'Energieniveaus']], art, 'Darstellung')}</div><div class="cm-zwei"><div class="cm-bild"></div><div class="cm-text" aria-live="polite"></div></div>
    <div class="cm-steuer">${regler('z', { min: 1, max: 20, wert: z, name: 'Ordnungszahl' })}<button type="button" class="cm-knopf" data-ion></button></div></div>`;
  const malen = () => {
    const e = ELEMENTE[z - 1], q = ION[z], l = ion && q ? q : 0, s = schalen(z - l);
    const aussen = s.at(-1) || 0;
    $('.cm-bild', el).innerHTML = art === 'niveau' ? niveauBild(z, { ladung: l }) : schalenBild(z, { ladung: l, groesse: 260 });
    const ladung = l ? `${Math.abs(l) > 1 ? Math.abs(l) : ''}${l > 0 ? '+' : '−'}` : '';
    $('.cm-text', el).innerHTML = `<h3>${e.name}${l ? '-Ion' : ''} ${e.symbol}<sup>${ladung}</sup></h3><dl><div><dt>Protonen im Kern</dt><dd>${z}</dd></div><div><dt>Neutronen im Kern</dt><dd>${NEUTRONEN[z - 1]}</dd></div><div><dt>Elektronen</dt><dd>${z - l}</dd></div><div><dt>Schalen</dt><dd>${s.length ? s.join(' + ') : 'keine Elektronen'}</dd></div></dl>
      <p>${l ? (z === 1 ? 'Übrig bleibt nur der Kern, ein einzelnes Proton.' : `Das Atom hat ${Math.abs(l)} ${Math.abs(l) === 1 ? 'Elektron' : 'Elektronen'} ${l > 0 ? 'abgegeben' : 'aufgenommen'}. Die äußere Schale ist jetzt voll besetzt, wie bei ${{ 2: 'Helium', 10: 'Neon', 18: 'Argon' }[z - l]}.`)
        : z === 2 ? 'Zwei Elektronen füllen die erste Schale. Helium steht deshalb bei den Edelgasen in Gruppe 18.' : `${aussen} ${aussen === 1 ? 'Außenelektron' : 'Außenelektronen'}: Gruppe ${e.gruppe}. ${s.length} ${s.length === 1 ? 'Schale' : 'Schalen'}: Periode ${s.length}.`}</p>`;
    const k = $('[data-ion]', el);
    k.hidden = !q; k.textContent = ion ? 'Atom zeigen' : 'Ion bilden';
    setzeAus(el, 'z', `${z}, ${e.name}`);
  };
  const klick = (e) => { if (e.target.closest('[data-ion]')) { ion = !ion; malen(); } };
  el.addEventListener('click', klick);
  const weg = binde(el, { seg: { art: (v) => { art = v; malen(); } }, reg: { z: (v) => { z = v; ion = false; malen(); } } });
  malen();
  return () => { weg(); el.removeEventListener('click', klick); };
}
