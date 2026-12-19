// Trainer: Winkel – Winkelarten erkennen, schätzen, Winkelsumme

import { wahl, zufall, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { auf, strecke, winkel, winkelText, DUNKEL, ROT } from '../kreis/skizze.js';

export const titel = 'Winkel erkennen und berechnen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ART = [{ id: 'spitz', text: 'spitz (< 90°)' }, { id: 'recht', text: 'rechter Winkel (90°)' }, { id: 'stumpf', text: 'stumpf (90°–180°)' }, { id: 'gestreckt', text: 'gestreckt (180°)' }, { id: 'ueber', text: 'überstumpf (> 180°)' }];
const artVon = (g) => (g < 90 ? 'spitz' : g === 90 ? 'recht' : g < 180 ? 'stumpf' : g === 180 ? 'gestreckt' : 'ueber');

function bild(g, text, S = [0, 0], a0 = 20) {
  const P = auf(5, a0, S), Q = auf(5, a0 + g, S), mw = Math.min(g, 359);
  return { raster: false, funktionen: [], polygone: [strecke(S, P, DUNKEL, 2.5), strecke(S, Q, DUNKEL, 2.5)], boegen: [winkel(S, P, Q, ROT, g === 90, 28)], texte: text ? [winkelText(S, P, Q, text, ROT, 1.4)] : [], punkte: [], mitte: { x: 1.5, y: 1.5 }, einheiten: { x: 15, y: 11 } };
}

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const g = wahl([30, 45, 60, 90, 90, 120, 135, 150, 170]);
    return folge({ text: 'Welche Art von Winkel ist abgebildet?', tex: null, grafik: bild(g, null), schritte: [
      auswahlSchritt({ id: 'a', titel: 'Winkelart', frage: 'Wähle die passende Winkelart.', optionen: ART.slice(0, 3), soll: artVon(g), tipps: ['Rechter Winkel = Ecke eines Blattes. Kleiner: spitz. Größer: stumpf.'], loesung: ART.find((a) => a.id === artVon(g)).text }),
      auswahlSchritt({ id: 's', titel: 'Schätzen', frage: 'Welche Größe passt am besten?', optionen: mischen([g, ...[30, 60, 90, 120, 150].filter((x) => Math.abs(x - g) > 20).slice(0, 3)]).map((x) => ({ id: String(x), text: `\\(${x}^\\circ\\)` })), soll: String(g), tipps: ['Vergleiche mit \\(90^\\circ\\) (rechter Winkel) und \\(180^\\circ\\) (gestreckt).'], loesung: `ungefähr \\(${g}^\\circ\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = zufall(30, 80), b = zufall(30, 80), c = 180 - a - b, bn = zufall(40, 140);
    return folge({ text: 'Berechne die fehlenden Winkel.', tex: `\\text{Dreieck: }\\alpha = ${a}^\\circ,\\ \\beta = ${b}^\\circ`, grafik: bild(a, `α = ${a}°`), schritte: [
      zahlSchritt({ id: 'g', titel: 'Dritter Winkel', frage: 'Wie groß ist \\(\\gamma\\) im Dreieck?', felder: [{ label: 'γ =', soll: c, nach: '^\\circ' }], tipps: ['Die Winkelsumme im Dreieck beträgt \\(180^\\circ\\).'], loesung: `\\(\\gamma = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ\\)` }),
      zahlSchritt({ id: 'n', titel: 'Nebenwinkel', frage: `Ein Winkel misst \\(${bn}^\\circ\\). Wie groß ist sein Nebenwinkel?`, felder: [{ label: 'Nebenwinkel =', soll: 180 - bn, nach: '^\\circ' }], tipps: ['Nebenwinkel ergänzen sich zu \\(180^\\circ\\).'], loesung: `\\(180^\\circ - ${bn}^\\circ = ${180 - bn}^\\circ\\)` }),
    ] });
  }
  const w = [zufall(60, 110), zufall(60, 110), zufall(70, 120)], s4 = 360 - w[0] - w[1] - w[2], ue = zufall(200, 300);
  return folge({ text: 'Berechne die Winkel.', tex: `\\text{Viereck: }${w.map((x, i) => `${'αβγ'[i]} = ${x}^\\circ`).join(',\\ ')}`, schritte: [
    zahlSchritt({ id: 'd', titel: 'Vierter Winkel', frage: 'Wie groß ist \\(\\delta\\)?', felder: [{ label: 'δ =', soll: s4, nach: '^\\circ' }], tipps: ['Die Winkelsumme im Viereck beträgt \\(360^\\circ\\).'], loesung: `\\(\\delta = 360^\\circ - ${w.join('^\\circ - ')}^\\circ = ${s4}^\\circ\\)` }),
    auswahlSchritt({ id: 'a', titel: 'Winkelart', frage: `Welche Art ist ein Winkel von \\(${ue}^\\circ\\)?`, optionen: ART, soll: 'ueber', tipps: ['Größer als \\(180^\\circ\\): überstumpf.'], loesung: 'überstumpf' }),
    zahlSchritt({ id: 'e', titel: 'Ergänzen', frage: `Zu einem vollen Kreis (\\(360^\\circ\\)) fehlen an \\(${ue}^\\circ\\) noch …`, felder: [{ label: 'Rest =', soll: 360 - ue, nach: '^\\circ' }], tipps: ['\\(360^\\circ\\) minus der Winkel.'], loesung: `\\(${360 - ue}^\\circ\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'art', titel: 'Winkelart und Schätzen' },
  { id: 'berechnen', titel: 'Fehlende Winkel' },
  { id: 'viereck', titel: 'Winkel im Viereck' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { art: 'leicht', berechnen: 'mittel', viereck: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
