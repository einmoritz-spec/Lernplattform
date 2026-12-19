// Trainer: Zufallsexperimente – sicher/möglich/unmöglich, Wahrscheinlichkeit als Bruch, erwartete Häufigkeit
import { zufall, wahl, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Zufallsexperimente';
export const stufen = ['leicht', 'mittel', 'schwer'];
const ggT = (a, b) => (b ? ggT(b, a % b) : a);
const SMU = [{ id: 's', text: 'sicher' }, { id: 'm', text: 'möglich' }, { id: 'u', text: 'unmöglich' }];
const EREIGNISSE = [
  ['Würfel: eine Zahl kleiner als 7', 's'], ['Würfel: eine 7', 'u'], ['Würfel: eine gerade Zahl', 'm'], ['Würfel: eine 0', 'u'],
  ['Münze: Kopf oder Zahl', 's'], ['Münze: Kopf', 'm'], ['Würfel: eine Zahl zwischen 1 und 6', 's'], ['Urne nur mit roten Kugeln: blaue Kugel', 'u'],
  ['Urne nur mit roten Kugeln: rote Kugel', 's'], ['Würfel: eine Primzahl', 'm'],
];
const FARB = ['rote', 'blaue', 'grüne', 'gelbe'];

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const e = mischen(EREIGNISSE).slice(0, 4);
    return folge({ text: 'Ein Zufallsexperiment wird einmal durchgeführt.', schritte: [
      reihenSchritt({ id: 'e', titel: 'Sicher, möglich oder unmöglich?', frage: 'Ordne jedes Ereignis ein.', reihen: e.map(([t, s]) => ({ label: t, optionen: SMU, soll: s })), tipps: ['Sicher: tritt immer ein. Unmöglich: kann nie eintreten.'], loesung: e.map(([t, s]) => `${t}: ${SMU.find((x) => x.id === s).text}`).join('; ') }),
      zahlSchritt({ id: 'g', titel: 'Gerade Augenzahl', frage: 'Wie viele der 6 Augenzahlen eines Würfels sind gerade?', felder: [{ label: '\\text{Anzahl} =', soll: 3 }], tipps: ['2, 4, 6 …'], loesung: 'Die geraden Zahlen 2, 4, 6 – also 3 von 6.' }),
    ] });
  }
  if (stufe === 'mittel') {
    const f = mischen(FARB).slice(0, 3), n = f.map(() => zufall(1, 7)), N = n.reduce((a, b) => a + b), g = ggT(n[0], N);
    return folge({ text: `In einer Urne liegen ${f.map((x, i) => `${n[i]} ${x}`).join(', ')} Kugeln. Eine Kugel wird blind gezogen.`, schritte: [
      zahlSchritt({ id: 'n', titel: 'Alle Kugeln', frage: 'Wie viele Kugeln liegen insgesamt in der Urne?', felder: [{ label: '\\text{gesamt} =', soll: N }], tipps: ['Alle Anzahlen addieren.'], loesung: `\\(${n.join(' + ')} = ${N}\\)` }),
      zahlSchritt({ id: 'p', titel: `Wahrscheinlichkeit für ${f[0]}`, frage: `Gib \\(P(\\text{${f[0].replace(/e$/, '')}})\\) als vollständig gekürzten Bruch an.`, felder: [{ label: '\\text{Zähler} =', soll: n[0] / g }, { label: '\\text{Nenner} =', soll: N / g }], tipps: ['\\(P = \\frac{\\text{günstige}}{\\text{mögliche}}\\)'], loesung: `\\(P = \\frac{${n[0]}}{${N}}${g > 1 ? ` = \\frac{${n[0] / g}}{${N / g}}` : ''}\\)` }),
      zahlSchritt({ id: 'q', titel: 'Gegenereignis', frage: `Wie groß ist die Wahrscheinlichkeit, keine ${f[0]} Kugel zu ziehen (in Prozent, auf 1 Stelle gerundet)?`, felder: [{ label: 'P =', soll: +((100 * (N - n[0])) / N).toFixed(1), nach: '\\%' }], tol: 0.11, tipps: ['Alle anderen Kugeln sind günstig.'], loesung: `\\(\\frac{${N - n[0]}}{${N}} \\approx ${String(+((100 * (N - n[0])) / N).toFixed(1)).replace('.', '{,}')}\\,\\%\\)` }),
    ] });
  }
  const s = wahl([4, 6, 8, 10, 12]), k = zufall(1, s - 1), d = wahl([60, 120, 240, 300, 600].filter((x) => x % s === 0)) || s * 20;
  return folge({ text: `Ein Glücksrad hat ${s} gleich große Felder, ${k} davon sind rot. Es wird ${d}-mal gedreht.`, schritte: [
    zahlSchritt({ id: 'p', titel: 'Wahrscheinlichkeit', frage: 'Wie groß ist die Wahrscheinlichkeit für Rot (in Prozent, auf 1 Stelle)?', felder: [{ label: 'P =', soll: +((100 * k) / s).toFixed(1), nach: '\\%' }], tol: 0.11, tipps: ['\\(\\frac{\\text{rote Felder}}{\\text{alle Felder}}\\)'], loesung: `\\(\\frac{${k}}{${s}} \\approx ${String(+((100 * k) / s).toFixed(1)).replace('.', '{,}')}\\,\\%\\)` }),
    zahlSchritt({ id: 'e', titel: 'Erwartete Häufigkeit', frage: `Wie oft erwartet man ungefähr Rot bei ${d} Drehungen?`, felder: [{ label: '\\text{Anzahl} \\approx', soll: (d * k) / s }], tipps: ['Wahrscheinlichkeit mal Anzahl der Drehungen.'], loesung: `\\(\\frac{${k}}{${s}} \\cdot ${d} = ${(d * k) / s}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'sicher', titel: 'Sicher, möglich, unmöglich' },
  { id: 'urne', titel: 'Urne' },
  { id: 'gluecksrad', titel: 'Glücksrad und Erwartung' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { sicher: 'leicht', urne: 'mittel', gluecksrad: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
