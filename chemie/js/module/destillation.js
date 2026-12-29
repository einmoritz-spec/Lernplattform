// Fraktionierte Destillation von Erdöl: Fraktion antippen
import { $, $$ } from './hilfen.js';
const F = [
  ['Gase', 'unter 40 °C', 'C1 bis C4', 'Flüssiggas (Propan, Butan), Heizgas in der Raffinerie', '#8fb8e8'],
  ['Benzin', 'etwa 40 bis 180 °C', 'C5 bis C10', 'Kraftstoff für Autos, Rohstoff für Kunststoffe (Naphtha)', '#f2cf63'],
  ['Kerosin', 'etwa 180 bis 250 °C', 'C10 bis C14', 'Kraftstoff für Flugzeuge', '#e9ab4a'],
  ['Diesel und leichtes Heizöl', 'etwa 250 bis 360 °C', 'C14 bis C20', 'Kraftstoff für Lkw, Schiffe und Autos, Heizöl', '#cf8138'],
  ['Rückstand', 'über 360 °C', 'mehr als 20 C-Atome', 'Wird im Vakuum weiter destilliert: Schmieröl, Paraffin, Bitumen für Straßen', '#5b4636'],
];
export function zeige(el) {
  let i = 1;
  el.innerHTML = `<div class="cm cm-dest"><div class="cm-zwei"><div class="dest-turm" role="group" aria-label="Fraktionen">${F.map((f, k) => `<button type="button" data-i="${k}" style="--f:${f[4]}"><i></i><span>${f[0]}<small>${f[1]}</small></span></button>`).join('')}<p class="dest-ein">Erdöl, auf etwa 370 °C erhitzt, strömt unten ein</p></div><div class="cm-text" aria-live="polite"></div></div></div>`;
  const malen = () => {
    $$('[data-i]', el).forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    const f = F[i];
    $('.cm-text', el).innerHTML = `<h3>${f[0]}</h3><dl><div><dt>Siedebereich</dt><dd>${f[1]}</dd></div><div><dt>Kettenlänge</dt><dd>${f[2].replace(/C(\d+)/g, 'C<sub>$1</sub>')}</dd></div></dl><p>${f[3]}</p><p class="leise">${i === 4 ? 'Lange Moleküle ziehen sich am stärksten an und bleiben unten flüssig.' : i === 0 ? 'Kurze Moleküle ziehen sich kaum an. Sie steigen bis ganz nach oben.' : 'Der Dampf steigt auf und wird dabei kälter. Jede Fraktion kondensiert auf der Höhe, auf der ihre Siedetemperatur erreicht ist.'}</p>`;
  };
  const klick = (e) => { const b = e.target.closest('[data-i]'); if (b) { i = +b.dataset.i; malen(); } };
  el.addEventListener('click', klick); malen();
  return () => el.removeEventListener('click', klick);
}
