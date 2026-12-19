// Trainer: Laplace-Wahrscheinlichkeiten

import { Bruch } from '../../core/bruch.js';
import { wahl, zufall, mischen, artZweig } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Laplace';
export const stufen = ['leicht', 'mittel', 'schwer'];

const B = (z, n) => new Bruch(z, n);
const teil = (titel2, frage, z, n, tipp, falsch = []) => zahlTeil({ titel: titel2, frage, tex: 'P', soll: z / n, tol: 6e-4, tipps: [tipp, `\\(P = \\frac{\\text{günstige}}{\\text{mögliche}} = \\frac{${z}}{${n}}\\)`], loesung: `P = \\frac{${z}}{${n}} ${B(z, n).n !== n ? `= ${B(z, n).tex()}` : ''} \\approx ${(z / n).toFixed(3).replace('.', '{,}')}`, falsch });

const LEICHT = [
  () => { const w = wahl([['eine gerade Zahl', 3], ['eine Zahl größer als 4', 2], ['eine Primzahl', 3], ['höchstens eine 2', 2], ['eine Sechs', 1]]); return teil('Würfel', `Ein Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für ${w[0]}?`, w[1], 6, 'Es gibt 6 gleich wahrscheinliche Ergebnisse.'); },
  () => { const r = zufall(2, 8), b = zufall(2, 8), g = zufall(1, 6); const f = wahl([['rot', r], ['blau', b], ['grün', g]]); return teil('Urne', `In einer Urne liegen ${r} rote, ${b} blaue und ${g} grüne Kugeln. Eine wird gezogen. Wie wahrscheinlich ist ${f[0]}?`, f[1], r + b + g, 'Alle Kugeln zusammen sind die möglichen Ergebnisse.', [{ wert: f[1] / 3, hinweis: 'Nicht die Farben zählen, sondern die Kugeln.' }]); },
  () => { const n = wahl([8, 10, 12]), k = zufall(1, n - 1); return teil('Glücksrad', `Ein Glücksrad hat ${n} gleich große Felder, ${k} davon sind Gewinnfelder. Wie groß ist die Gewinnwahrscheinlichkeit?`, k, n, 'Gewinnfelder durch alle Felder.'); },
];

const MITTEL = [
  () => { const w = wahl([['ein Herz', 8], ['ein Ass', 4], ['eine Dame oder ein König', 8], ['eine rote Karte', 16], ['das Kreuz-Ass', 1]]); return teil('Kartenspiel', `Aus einem Skatblatt (32 Karten, 4 Farben, je 8 Karten) wird eine Karte gezogen. Wie wahrscheinlich ist ${w[0]}?`, w[1], 32, '32 mögliche Karten.'); },
  () => { const z = wahl([['keine Sechs', 5], ['keine gerade Zahl', 3], ['keine 1 und keine 2', 4]]); return teil('Gegenereignis', `Ein Würfel wird geworfen. Wie wahrscheinlich ist ${z[0]}?`, z[1], 6, '\\(P(\\overline{E}) = 1 - P(E)\\)'); },
  () => { const n = wahl([20, 30, 50]), t = wahl([3, 5]); const k = Math.floor(n / t); return teil('Zahlenlos', `Aus den Zahlen 1 bis ${n} wird eine zufällig gezogen. Wie wahrscheinlich ist eine durch ${t} teilbare Zahl?`, k, n, `Zähle die Vielfachen von ${t} bis ${n}.`); },
  () => { const r = zufall(2, 6), b = zufall(2, 6); return teil('Nicht rot', `In einer Tüte sind ${r} rote und ${b} gelbe Gummibärchen. Wie wahrscheinlich ist es, kein rotes zu ziehen?`, b, r + b, 'Gegenereignis zu „rot“.'); },
];

const SCHWER = [
  () => { const s = zufall(3, 11); const z = [...Array(6)].reduce((a, _, i) => a + [...Array(6)].filter((__, j) => i + j + 2 === s).length, 0); return teil('Augensumme', `Zwei Würfel werden geworfen. Wie wahrscheinlich ist die Augensumme ${s}?`, z, 36, '36 gleich wahrscheinliche Paare – zähle die passenden.', [{ wert: 1 / 11, hinweis: 'Die 11 Augensummen sind nicht gleich wahrscheinlich – zähle Paare.' }]); },
  () => teil('Pasch', 'Zwei Würfel werden geworfen. Wie wahrscheinlich ist ein Pasch (beide gleich)?', 6, 36, 'Wie viele der 36 Paare haben zweimal dieselbe Zahl?'),
  () => { const k = wahl([1, 2]); return teil('Münzen', `Drei Münzen werden geworfen. Wie wahrscheinlich ist genau ${k}-mal Kopf?`, 3, 8, '8 gleich wahrscheinliche Ergebnisse (KKK, KKZ, …).'); },
  () => teil('Mindestens eine Sechs', 'Zwei Würfel werden geworfen. Wie wahrscheinlich ist mindestens eine Sechs?', 11, 36, 'Gegenereignis „keine Sechs“: \\(\\frac{25}{36}\\).', [{ wert: 2 / 6, hinweis: 'Der Fall „zwei Sechsen“ wird sonst doppelt gezählt. Nutze das Gegenereignis.' }]),
];

function neueAufgabeStufe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  return teilAufgabe('Gib die Wahrscheinlichkeit als Bruch oder Dezimalzahl an.', mischen(vorrat).slice(0, 3).map((g) => g()));
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'einfach', titel: 'Einfache Laplace-Versuche' },
  { id: 'gegenereignis', titel: 'Gegenereignis' },
  { id: 'mehrstufig', titel: 'Mehrere Würfe' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { einfach: 'leicht', gegenereignis: 'mittel', mehrstufig: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
