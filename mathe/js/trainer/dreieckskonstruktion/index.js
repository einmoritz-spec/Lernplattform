// Trainer: Dreieckskonstruktion – Konstruierbarkeit, Kongruenzsätze, Winkelsumme

import { wahl, zufall, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { strecke, DUNKEL, ROT, BLAU } from '../kreis/skizze.js';

export const titel = 'Dreiecke konstruieren';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SATZ = [{ id: 'sss', text: 'SSS (drei Seiten)' }, { id: 'sws', text: 'SWS (zwei Seiten und der eingeschlossene Winkel)' }, { id: 'wsw', text: 'WSW (eine Seite und die beiden anliegenden Winkel)' }, { id: 'ssw', text: 'SsW (zwei Seiten und der Gegenwinkel der größeren)' }];

function skizze(A, B, C, texte) {
  const t = (s, p, dx, dy) => ({ x: p[0] + dx, y: p[1] + dy, text: s, farbe: DUNKEL });
  return { raster: false, funktionen: [], polygone: [strecke(A, B, DUNKEL, 2.5), strecke(B, C, DUNKEL, 2.5), strecke(C, A, DUNKEL, 2.5)], texte: [t('A', A, -0.6, -0.6), t('B', B, 0.5, -0.6), t('C', C, 0, 0.8), ...texte.map(([s, p, dx, dy, f]) => ({ ...t(s, p, dx, dy), farbe: f || ROT }))], punkte: [A, B, C].map(([x, y]) => ({ x, y, farbe: DUNKEL, r: 3.5 })), mitte: { x: 5, y: 2.2 }, einheiten: { x: 15, y: 10 } };
}
const A = [0, 0], B = [10, 0], C = [4, 5];
const MIT = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const satz = wahl(['sss', 'sws', 'wsw']);
    // drei Seiten, die wirklich ein Dreieck ergeben
    const sa = zufall(3, 8), sb = zufall(3, 8), sc = zufall(Math.abs(sa - sb) + 1, Math.min(sa + sb - 1, 10));
    const g = { sss: `Gegeben: \\(a = ${sa}\\,\\text{cm},\\ b = ${sb}\\,\\text{cm},\\ c = ${sc}\\,\\text{cm}\\)`, sws: `Gegeben: \\(a = ${zufall(4, 7)}\\,\\text{cm},\\ b = ${zufall(4, 7)}\\,\\text{cm},\\ \\gamma = ${wahl([50, 60, 70, 80])}^\\circ\\)`, wsw: `Gegeben: \\(c = ${zufall(5, 8)}\\,\\text{cm},\\ \\alpha = ${wahl([40, 50, 60])}^\\circ,\\ \\beta = ${wahl([50, 60, 70])}^\\circ\\)` }[satz];
    const tx = { sss: [['a', MIT(B, C), 0.8, 0.4], ['b', MIT(A, C), -0.8, 0.4], ['c', MIT(A, B), 0, -0.8]], sws: [['a', MIT(B, C), 0.8, 0.4], ['b', MIT(A, C), -0.8, 0.4], ['γ', C, 0.1, -1.3]], wsw: [['c', MIT(A, B), 0, -0.9], ['α', A, 1.6, 0.5], ['β', B, -1.6, 0.5]] }[satz];
    return folge({ text: g, tex: null, grafik: skizze(A, B, C, tx), schritte: [auswahlSchritt({ id: 'k', titel: 'Kongruenzsatz', frage: 'Mit welchem Satz lässt sich das Dreieck konstruieren?', optionen: SATZ.slice(0, 3), soll: satz, tipps: ['Welche Stücke sind gegeben: Seiten (S) und Winkel (W)? In welcher Reihenfolge liegen sie?'], loesung: SATZ.find((s) => s.id === satz).text }),
      zahlSchritt({ id: 'n', titel: 'Bestimmungsstücke', frage: 'Wie viele Stücke (Seiten und Winkel) legen ein Dreieck eindeutig fest?', felder: [{ label: 'Anzahl =', soll: 3 }], tipps: ['Bei SSS, SWS und WSW sind es immer drei passende Stücke.'], loesung: 'Drei passende Stücke.' })] });
  }
  if (stufe === 'mittel') {
    const a = zufall(3, 8), b = zufall(3, 8), c = zufall(2, 14), ok = a + b > c && a + c > b && b + c > a;
    return folge({ text: `Gegeben: \\(a = ${a}\\,\\text{cm},\\ b = ${b}\\,\\text{cm},\\ c = ${c}\\,\\text{cm}\\)`, tex: null, schritte: [
      zahlSchritt({ id: 's', titel: 'Summe zweier Seiten', frage: 'Wie lang sind \\(a + b\\) zusammen?', felder: [{ label: 'a + b =', soll: a + b, nach: '\\text{ cm}' }], tipps: ['Dreiecksungleichung: Zwei Seiten zusammen müssen länger sein als die dritte.'], loesung: `\\(${a + b}\\,\\text{cm}\\)` }),
      auswahlSchritt({ id: 'k', titel: 'Konstruierbar?', frage: 'Lässt sich daraus ein Dreieck konstruieren?', optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: ok ? 'ja' : 'nein', tipps: ['Jede Seite muss kürzer sein als die Summe der beiden anderen.'], loesung: ok ? 'Ja: Alle drei Bedingungen der Dreiecksungleichung gelten.' : `Nein: Eine Seite ist nicht kürzer als die Summe der beiden anderen.` }),
    ] });
  }
  const al = zufall(35, 75), be = zufall(35, 75), ga = 180 - al - be, sw = wahl([40, 50, 60]);
  return folge({ text: 'Gegeben sind die Seite \\(c\\) und die Winkel \\(\\alpha\\) und \\(\\beta\\).', tex: `c = ${zufall(5, 9)}\\,\\text{cm},\\quad \\alpha = ${al}^\\circ,\\quad \\beta = ${be}^\\circ`, grafik: skizze(A, B, C, [['c', MIT(A, B), 0, -0.9], ['α', A, 1.6, 0.5], ['β', B, -1.6, 0.5], ['γ = ?', C, 0.1, -1.4]]), schritte: [
    zahlSchritt({ id: 'g', titel: 'Dritter Winkel', frage: 'Wie groß ist \\(\\gamma\\)?', felder: [{ label: 'γ =', soll: ga, nach: '^\\circ' }], tipps: ['Winkelsumme im Dreieck: \\(180^\\circ\\).'], loesung: `\\(\\gamma = 180^\\circ - ${al}^\\circ - ${be}^\\circ = ${ga}^\\circ\\)` }),
    auswahlSchritt({ id: 'r', titel: 'Reihenfolge', frage: 'Womit beginnt die Konstruktion?', optionen: mischen([{ id: 'c', text: 'Mit der Seite \\(c\\) zeichnen' }, { id: 'w', text: 'Mit dem Winkel \\(\\gamma\\) zeichnen' }, { id: 'k', text: 'Mit einem Kreis um \\(C\\)' }]), soll: 'c', tipps: ['Erst die gegebene Strecke, dann an ihren Enden die Winkel antragen.'], loesung: 'Seite \\(c\\) zeichnen, dann \\(\\alpha\\) in \\(A\\) und \\(\\beta\\) in \\(B\\) antragen. Der Schnittpunkt der Schenkel ist \\(C\\).' }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'kongruenz', titel: 'Welcher Kongruenzsatz?' },
  { id: 'konstruierbar', titel: 'Ist das Dreieck konstruierbar?' },
  { id: 'reihenfolge', titel: 'Konstruktionsreihenfolge' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { kongruenz: 'leicht', konstruierbar: 'mittel', reihenfolge: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
