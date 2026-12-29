// Ammoniaksynthese: Anteil im Gleichgewicht bei gewählter Temperatur und gewähltem Druck
import { $, regler, binde, setzeAus, zahl } from './hilfen.js';
import { ammoniakAnteil } from '../kern/ammoniak.js';
export function zeige(el) {
  let t = 450, p = 200;
  el.innerHTML = `<div class="cm cm-nh3"><div class="cm-zwei"><div class="cm-bild"></div><div class="cm-text" aria-live="polite"></div></div><div class="cm-steuer">${regler('t', { min: 200, max: 700, schritt: 10, wert: t, name: 'Temperatur' })}${regler('p', { min: 1, max: 300, wert: p, name: 'Druck' })}</div></div>`;
  const X = (x) => 40 + (x - 200) * .58, Y = (a) => 210 - a * 190;
  const malen = () => {
    const a = ammoniakAnteil(t, p), l = (q) => Array.from({ length: 51 }, (_, i) => `${X(200 + i * 10)} ${Y(ammoniakAnteil(200 + i * 10, q)).toFixed(1)}`).join('L');
    $('.cm-bild', el).innerHTML = `<svg class="dia" viewBox="0 0 350 254" role="img" aria-label="Ammoniakanteil über der Temperatur">${[0, 25, 50, 75, 100].map((x) => `<path class="gitter" d="M40 ${Y(x / 100)}H332"/><text x="34" y="${Y(x / 100) + 4}" text-anchor="end">${x}</text>`).join('')}${[200, 300, 400, 500, 600, 700].map((x) => `<text x="${X(x)}" y="228" text-anchor="middle">${x}</text>`).join('')}<text x="40" y="13">Ammoniak in Vol.-%</text><text x="332" y="248" text-anchor="end">Temperatur in °C</text>
      <rect class="bereich" x="${X(400)}" y="20" width="${X(500) - X(400)}" height="190"/><path class="kurve" d="M${l(p)}"/><circle class="punkt" cx="${X(t)}" cy="${Y(a)}" r="6"/></svg>`;
    const tempo = t < 380 ? 'Bei dieser Temperatur arbeitet der Eisenkatalysator kaum. Bis sich viel Ammoniak bildet, dauert es viel zu lange.' : t <= 520 ? 'In diesem Bereich arbeitet der Eisenkatalysator gut. Das Verfahren läuft üblicherweise bei 400 bis 500 °C.' : 'Die Reaktion ist schnell, aber das Gleichgewicht liegt weit auf der Seite der Ausgangsstoffe.';
    $('.cm-text', el).innerHTML = `<h3>${zahl(a * 100, a < .1 ? 1 : 0)} % Ammoniak</h3><p>im Gleichgewicht</p><p>${tempo}</p>${p < 30 ? '<p>Bei kleinem Druck ist die Ausbeute gering: Aus vier Gasteilchen werden zwei, hoher Druck begünstigt also Ammoniak.</p>' : ''}`;
    setzeAus(el, 't', `${t} °C`); setzeAus(el, 'p', `${p} bar`);
  };
  malen();
  return binde(el, { reg: { t: (v) => { t = v; malen(); }, p: (v) => { p = v; malen(); } } });
}
