// Homologe Reihen: Kettenlänge verstellen, Siedetemperatur und Zustand ablesen
import { $, segment, regler, binde, setzeAus, zahl } from './hilfen.js';
import { alkan, molekuelSvg } from './molekuelbild.js';
import { formelHtml } from '../kern/formel.js';

const N = ['Methan', 'Ethan', 'Propan', 'Butan', 'Pentan', 'Hexan', 'Heptan', 'Octan', 'Nonan', 'Decan'];
const AN = ['Methanol', 'Ethanol', 'Propan-1-ol', 'Butan-1-ol', 'Pentan-1-ol', 'Hexan-1-ol', 'Heptan-1-ol', 'Octan-1-ol', 'Nonan-1-ol', 'Decan-1-ol'];
// Schmelz- und Siedetemperaturen in °C bei Normdruck (CRC Handbook of Chemistry and Physics, gerundet)
export const ALKANE = { fp: [-182, -183, -188, -138, -130, -95, -91, -57, -53, -30], sp: [-162, -89, -42, -1, 36, 69, 98, 126, 151, 174] };
export const ALKANOLE = { fp: [-98, -114, -124, -89, -78, -47, -33, -15, -5, 7], sp: [65, 78, 97, 118, 138, 158, 176, 195, 213, 231] };
const LOES = ['unbegrenzt', 'unbegrenzt', 'unbegrenzt', 'mäßig', 'wenig', 'kaum', 'kaum', 'kaum', 'kaum', 'kaum'];
const NUTZEN = ['Erdgas, Biogas', 'Rohstoff für Ethen', 'Flüssiggas zum Heizen und Grillen', 'Feuerzeuge, Campinggas', 'Lösungsmittel, Treibmittel', 'Lösungsmittel', 'Bestandteil von Benzin', 'Bestandteil von Benzin', 'Bestandteil von Diesel und Kerosin', 'Bestandteil von Diesel und Kerosin'];

export function zeige(el, { n = 1, reihe = 'alkane', beide = false } = {}) {
  el.innerHTML = `<div class="cm cm-homo">${beide ? `<div class="cm-steuer">${segment('r', [['alkane', 'Alkane'], ['alkanole', 'Alkanole']], reihe, 'Reihe')}</div>` : ''}<div class="cm-bild homo-bild"></div><div class="cm-zwei"><div class="cm-text" aria-live="polite"></div><div class="homo-dia"></div></div><div class="cm-steuer">${regler('n', { min: 1, max: 10, wert: n, name: 'Kohlenstoffatome' })}</div></div>`;
  const X = (i) => 40 + i * 28, Y = (t) => 150 - t * .5;
  const malen = () => {
    const oh = reihe === 'alkanole', D = oh ? ALKANOLE : ALKANE, name = (oh ? AN : N)[n - 1];
    const summe = `C${n > 1 ? n : ''}H${2 * n + (oh ? 1 : 2)}${oh ? 'OH' : ''}`, zust = D.sp[n - 1] < 20 ? 'gasförmig' : D.fp[n - 1] < 20 ? 'flüssig' : 'fest';
    const m = alkan(n);
    if (oh) { const i = m.a.length - 1; const [, x, y] = m.a[i]; m.a[i] = ['O', x, y]; m.a.push(['H', x + 1, y]); m.b.push([i, i + 1, 1]); m.p = { [i]: [90, 270] }; }
    $('.homo-bild', el).innerHTML = molekuelSvg(m, { art: 'struktur', mass: 34, name });
    $('.cm-text', el).innerHTML = `<h3>${name}</h3><p class="formel">${formelHtml(summe)}</p><dl><div><dt>Siedetemperatur</dt><dd>${zahl(D.sp[n - 1])} °C</dd></div><div><dt>Schmelztemperatur</dt><dd>${zahl(D.fp[n - 1])} °C</dd></div><div><dt>Bei 20 °C</dt><dd>${zust}</dd></div>${oh ? `<div><dt>In Wasser löslich</dt><dd>${LOES[n - 1]}</dd></div>` : `<div><dt>Verwendung</dt><dd>${NUTZEN[n - 1]}</dd></div>`}</dl>`;
    const linie = (d, k) => `<path class="kurve ${k}" d="M${d.map((t, i) => `${X(i)} ${Y(t)}`).join('L')}"/>${d.map((t, i) => `<circle class="punkt ${k}${i === n - 1 && k !== 'blass' ? ' an' : ''}" cx="${X(i)}" cy="${Y(t)}" r="${i === n - 1 && k !== 'blass' ? 6 : 3}"/>`).join('')}`;
    $('.homo-dia', el).innerHTML = `<svg class="dia" viewBox="0 0 316 276" role="img" aria-label="Siedetemperaturen">${[-200, -100, 0, 100, 200].map((t) => `<path class="gitter" d="M34 ${Y(t)}H304"/><text x="29" y="${Y(t) + 4}" text-anchor="end">${zahl(t)}</text>`).join('')}<path class="raum" d="M34 ${Y(20)}H304"/>${ALKANE.sp.map((_, i) => `<text x="${X(i)}" y="269" text-anchor="middle">${i + 1}</text>`).join('')}<text x="34" y="14">Siedetemperatur in °C</text>${beide ? linie(oh ? ALKANE.sp : ALKANOLE.sp, 'blass') : ''}${linie(D.sp, '')}<text x="302" y="${Y(20) + 13}" text-anchor="end">20 °C</text></svg>`;
    setzeAus(el, 'n', `${n}`);
  };
  malen();
  return binde(el, { reg: { n: (v) => { n = v; malen(); } }, seg: { r: (v) => { reihe = v; malen(); } } });
}
