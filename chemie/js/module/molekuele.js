// Moleküle ansehen: Kugelmodell oder Strukturformel mit freien Elektronenpaaren
import { $, segment, binde } from './hilfen.js';
import { MOL, molekuelSvg } from './molekuelbild.js';
import { formelHtml } from '../kern/formel.js';

const TEXT = {
  H2: 'Ein gemeinsames Elektronenpaar hält die beiden Atome zusammen.', O2: 'Zwei gemeinsame Elektronenpaare, eine Doppelbindung.', N2: 'Drei gemeinsame Elektronenpaare. Die Dreifachbindung macht Stickstoff sehr reaktionsträge.',
  Cl2: 'Eine Einfachbindung. Jedes Chloratom hat drei freie Elektronenpaare.', HCl: 'Chlor zieht das gemeinsame Elektronenpaar stärker an: eine polare Atombindung.',
  H2O: 'Zwei Bindungen und zwei freie Elektronenpaare am Sauerstoff. Das Molekül ist gewinkelt (104,5°) und ein Dipol.', NH3: 'Drei Bindungen und ein freies Elektronenpaar. Räumlich ist das eine flache Pyramide (107°).',
  CH4: 'Vier gleiche Bindungen. Räumlich zeigen sie in die Ecken eines Tetraeders (109,5°).', CO2: 'Zwei Doppelbindungen in einer Linie (180°). Die Bindungen sind polar, das Molekül im Ganzen ist kein Dipol.',
  C2H6: 'Nur Einfachbindungen, ein gesättigter Kohlenwasserstoff.', C2H4: 'Die Doppelbindung ist die reaktive Stelle. Alle Atome liegen in einer Ebene (120°).', C2H2: 'Dreifachbindung, alle vier Atome liegen in einer Linie.',
  CH3OH: 'Der einfachste Alkohol. Sehr giftig.', C2H5OH: 'Die Hydroxygruppe ist polar, der Rest unpolar. Deshalb mischt sich Ethanol mit Wasser und mit Benzin.', CH3COOH: 'Die Carboxygruppe gibt ein Proton ab, deshalb reagiert die wässrige Lösung sauer.',
  CH3CHO: 'Die Aldehydgruppe CHO lässt sich leicht weiter oxidieren.', C3H6: 'Eine Doppelbindung wie im Ethen, dazu eine Methylgruppe.', C3H8: 'Drei Kohlenstoffatome, nur Einfachbindungen.', C4H10: 'Hier als gerade Kette. Es gibt auch das verzweigte 2-Methylpropan.', C6H6: 'Eine von zwei Grenzformeln. In Wirklichkeit sind alle sechs Bindungen im Ring gleich lang.',
  CO: 'Eine Dreifachbindung zwischen Kohlenstoff und Sauerstoff. Das Gas ist giftig und nicht zu riechen.', SO2: 'Gewinkeltes Molekül. Mit Wasser entsteht schweflige Säure.', SO3: 'Alle Atome liegen in einer Ebene. Mit Wasser entsteht Schwefelsäure.',
};
export function zeige(el, { liste = ['H2', 'O2', 'N2', 'H2O', 'CO2', 'NH3', 'CH4'], start = null, art = 'kugel' } = {}) {
  let f = start || liste[0];
  el.innerHTML = `<div class="cm cm-mol"><div class="cm-steuer">${segment('f', liste.map((x) => [x, formelHtml(x)]), f, 'Molekül')}</div><div class="cm-bild mol-bild"></div><p class="cm-satz" aria-live="polite"></p>
    <div class="cm-steuer">${segment('art', [['kugel', 'Kugelmodell'], ['struktur', 'Strukturformel']], art, 'Darstellung')}</div></div>`;
  const malen = () => {
    const m = MOL[f];
    $('.mol-bild', el).innerHTML = molekuelSvg(m, { art, mass: art === 'kugel' ? 74 : 54 });
    $('.cm-satz', el).innerHTML = `<b>${m.n}</b> ${TEXT[f] || ''}`;
  };
  malen();
  return binde(el, { seg: { f: (v) => { f = v; malen(); }, art: (v) => { art = v; malen(); } } });
}
