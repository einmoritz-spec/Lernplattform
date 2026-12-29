// Säure-Base-Titration mit Natronlauge: Bürette, Farbe des Indikators und Titrationskurve
import { $, segment, regler, binde, setzeAus, zahl } from './hilfen.js';
import { phTitration } from '../kern/saeurebase.js';
import { formelHtml } from '../kern/formel.js';

const SAEUREN = { HCl: ['Salzsäure', null], CH3COOH: ['Essigsäure', 4.75] };
// Umschlagbereich [von, bis], Farben sauer, (Mitte,) basisch
export const INDIKATOREN = {
  btb: ['Bromthymolblau', [[6, '#eec93a'], [6.8, '#6fae52'], [7.6, '#2f6fc4']]],
  php: ['Phenolphthalein', [[8.2, '#eef4f8'], [10, '#d6338f']]],
  mo: ['Methylorange', [[3.1, '#dd4a35'], [4.4, '#f0b53a']]],
  uni: ['Universalindikator', [[1, '#d8322a'], [3, '#ee7a2c'], [5, '#f2c832'], [7, '#5fae45'], [9, '#2f8f8a'], [11, '#3260b8'], [13, '#5b2f8f']]],
};
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export function indikatorFarbe(id, ph) {
  const s = INDIKATOREN[id][1];
  if (ph <= s[0][0]) return s[0][1];
  for (let i = 1; i < s.length; i++) if (ph <= s[i][0]) { const t = (ph - s[i - 1][0]) / (s[i][0] - s[i - 1][0]), a = rgb(s[i - 1][1]), b = rgb(s[i][1]); return `rgb(${a.map((x, k) => Math.round(x + (b[k] - x) * t)).join(',')})`; }
  return s.at(-1)[1];
}
export function zeige(el, { saeure = 'HCl', indikator = 'btb', wahl = true, kurve = true } = {}) {
  let vb = 0; const cs = .1, vs = 20, cb = .1;
  el.innerHTML = `<div class="cm cm-titr"><div class="cm-steuer">${wahl ? segment('s', Object.entries(SAEUREN).map(([k, [n]]) => [k, n]), saeure, 'Säure') : ''}${segment('i', ['btb', 'php', 'mo', 'uni'].map((k) => [k, INDIKATOREN[k][0]]), indikator, 'Indikator')}</div>
    <div class="cm-zwei"><div class="titr-glas"></div>${kurve ? '<div class="titr-kurve"></div>' : ''}</div><p class="cm-satz" aria-live="polite"></p>
    <div class="cm-steuer">${regler('vb', { min: 0, max: 40, schritt: .1, wert: 0, name: 'Natronlauge (0,1 mol/l)' })}</div></div>`;
  const pks = () => SAEUREN[saeure][1], ph = (v) => phTitration({ cs, vs, cb, vb: v, pks: pks() });
  const X = (v) => 38 + v * 7.4, Y = (p) => 218 - p * 14;
  const malen = () => {
    const p = ph(vb), f = indikatorFarbe(indikator, p), hoehe = 34 + (vb / 40) * 34;
    $('.titr-glas', el).innerHTML = `<svg viewBox="0 0 170 300" width="190" role="img" aria-label="Erlenmeyerkolben unter einer Bürette, pH ${zahl(p, 1)}">
      <rect class="titr-lauge" x="78" y="${8 + (vb / 40) * 128}" width="14" height="${132 - (vb / 40) * 128}"/><path class="glas" d="M78 4V140l4 8v20h6v-20l4-8V4"/><path class="glas" d="M72 152h26" stroke-width="5"/>${[0, 10, 20, 30, 40].map((x) => `<path class="strich" d="M92 ${8 + x * 3.2}h6"/><text x="102" y="${12 + x * 3.2}">${x}</text>`).join('')}
      <clipPath id="kolben"><path d="M70 186h30v26l36 66q4 12-8 12H42q-12 0-8-12l36-66z"/></clipPath><rect clip-path="url(#kolben)" x="20" y="${290 - hoehe}" width="130" height="80" fill="${f}" opacity=".86"/><path class="glas" d="M70 186v26L34 278q-4 12 8 12h86q12 0 8-12L100 212V186M64 186h42"/></svg>`;
    if (kurve) {
      const pts = Array.from({ length: 401 }, (_, i) => `${X(i / 10).toFixed(1)} ${Y(ph(i / 10)).toFixed(1)}`);
      const n = Math.round(vb * 10), halb = pks() != null && vb >= 10;
      $('.titr-kurve', el).innerHTML = `<svg class="dia" viewBox="0 0 350 262" role="img" aria-label="Titrationskurve">${[0, 2, 4, 6, 8, 10, 12, 14].map((x) => `<path class="gitter" d="M38 ${Y(x)}H336"/><text x="32" y="${Y(x) + 4}" text-anchor="end">${x}</text>`).join('')}${[0, 10, 20, 30, 40].map((x) => `<text x="${X(x)}" y="236" text-anchor="middle">${x}</text>`).join('')}<path class="achse" d="M38 16V218H340"/><text x="42" y="14">pH</text><text x="338" y="254" text-anchor="end">Natronlauge in ml</text>
        ${n ? `<path class="kurve" d="M${pts.slice(0, n + 1).join('L')}"/>` : ''}<circle class="punkt" cx="${X(vb)}" cy="${Y(p)}" r="5.5"/>
        ${vb >= 20 ? `<path class="mass" d="M${X(20)} 218V${Y(ph(20))}"/><text class="stark" x="${X(20) - 7}" y="${Y(ph(20)) - 8}" text-anchor="end">Äquivalenzpunkt</text>` : ''}${halb ? `<path class="mass" d="M${X(10)} 218V${Y(ph(10))}"/><text x="${X(10) + 6}" y="${Y(ph(10)) + 18}">pH = pKs</text>` : ''}</svg>`;
    }
    const sauer = vb < 19.95, neutral = Math.abs(vb - 20) < .05;
    $('.cm-satz', el).innerHTML = `<b>pH ${zahl(p, 1)}</b> ${neutral ? (pks() == null ? 'Äquivalenzpunkt: Gleich viele Oxonium- und Hydroxid-Ionen haben reagiert. Die Lösung enthält nur noch Natriumchlorid.' : 'Äquivalenzpunkt: Die Säure ist verbraucht. Die Acetat-Ionen reagieren basisch, deshalb liegt der pH-Wert über 7.') : sauer ? (pks() != null && Math.abs(vb - 10) < .3 ? 'Halbäquivalenzpunkt: Die Hälfte der Säure hat reagiert.' : 'Es ist noch Säure übrig.') : 'Es ist mehr Lauge da, als die Säure verbraucht.'}`;
    setzeAus(el, 'vb', `${zahl(vb, 1)} ml`);
  };
  malen();
  return binde(el, { seg: { s: (v) => { saeure = v; malen(); }, i: (v) => { indikator = v; malen(); } }, reg: { vb: (v) => { vb = v; malen(); } } });
}
