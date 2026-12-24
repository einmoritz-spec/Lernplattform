// Trainer: Zufallsexperimente – sicher/möglich/unmöglich, Wahrscheinlichkeit als Bruch, erwartete Häufigkeit
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, reihenSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { S, pz, bl, bruch } from '../diagramme/teile.js';
import { rad } from '../diagramme/bild.js';

export const titel = 'Zufallsexperimente';
export const stufen = ['leicht', 'mittel', 'schwer'];
const SMU = [{ id: 's', text: 'sicher' }, { id: 'm', text: 'möglich' }, { id: 'u', text: 'unmöglich' }];
const EINFACH = [
  ['Würfel: eine Zahl kleiner als 7', 's'], ['Würfel: eine 7', 'u'], ['Würfel: eine gerade Zahl', 'm'], ['Würfel: eine 0', 'u'],
  ['Münze: Kopf oder Zahl', 's'], ['Münze: Kopf', 'm'], ['Würfel: eine Zahl von 1 bis 6', 's'], ['Würfel: eine 3', 'm'],
  ['Urne nur mit roten Kugeln: eine blaue Kugel', 'u'], ['Urne nur mit roten Kugeln: eine rote Kugel', 's'], ['Münze: Zahl', 'm'], ['Würfel: eine Zahl größer als 6', 'u'],
];
const KNIFF = [
  ['Würfel: eine Zahl größer als 0', 's'], ['Würfel: eine Zahl, die durch 7 teilbar ist', 'u'], ['Würfel: eine Primzahl', 'm'], ['Würfel: eine Zahl kleiner als 1', 'u'],
  ['Zwei Würfel: die Augensumme 13', 'u'], ['Zwei Würfel: die Augensumme 1', 'u'], ['Zwei Würfel: eine Augensumme von mindestens 2', 's'], ['Zwei Würfel: die Augensumme 12', 'm'],
  ['Beutel mit 9 roten Kugeln und einer blauen: eine blaue Kugel', 'm'], ['Beutel mit 3 roten und 2 blauen Kugeln, 3 Züge ohne Zurücklegen: mindestens eine rote', 's'],
  ['Beutel mit 3 roten und 2 blauen Kugeln, 3 Züge ohne Zurücklegen: dreimal blau', 'u'], ['Zwei Münzen: zweimal Kopf', 'm'],
];
const FARB = [['rot', 'rote'], ['blau', 'blaue'], ['grün', 'grüne'], ['gelb', 'gelbe']];
const AUGEN = [
  ['größer als 4', [5, 6]], ['kleiner als 4', [1, 2, 3]], ['eine gerade Zahl', [2, 4, 6]], ['eine Primzahl', [2, 3, 5]], ['mindestens 2', [2, 3, 4, 5, 6]], ['durch 3 teilbar', [3, 6]], ['höchstens 2', [1, 2]], ['eine Quadratzahl', [1, 4]],
];
const P = (label, soll) => ({ label, soll, typ: 'w' });
const zahl = (label, soll) => ({ label, soll, typ: 'anzahl' });

function einordnen(pool, id) {
  let e;
  do e = mischen(pool).slice(0, 4); while (new Set(e.map((x) => x[1])).size < 3);
  return reihenSchritt({ id, titel: 'Sicher, möglich oder unmöglich?', frage: 'Ordne jedes Ereignis ein.', reihen: e.map(([t, s]) => ({ label: t, optionen: SMU, soll: s })), tipps: ['Sicher: tritt immer ein. Unmöglich: kann nie eintreten. Sonst ist es möglich.'], loesung: e.map(([t, s]) => `${t}: ${SMU.find((x) => x.id === s).text}`).join('; ') });
}

function sicherAufgabe(stufe) {
  if (stufe === 'schwer') {
    const liste = mischen(AUGEN);
    const drei = [liste[0]];
    for (const a of liste) if (drei.length < 3 && drei.every((b) => b[1].length !== a[1].length)) drei.push(a);
    const best = drei.reduce((a, b) => (b[1].length > a[1].length ? b : a));
    const g = wahl(AUGEN.filter((a) => a[1].length < 5));
    const rest = [1, 2, 3, 4, 5, 6].filter((x) => !g[1].includes(x));
    return folge({ text: 'Ein Würfel wird einmal geworfen.', schritte: [
      auswahlSchritt({ id: 'w', titel: 'Vergleichen', frage: 'Welches Ereignis ist am wahrscheinlichsten?', optionen: drei.map((a, i) => ({ id: String(i), text: `Augenzahl: ${a[0]}` })), soll: String(drei.indexOf(best)), tipps: ['Zähle für jedes Ereignis die passenden Augenzahlen.'], loesung: drei.map((a) => `${a[0]}: ${a[1].join(', ')}`).join('; ') + `. Am meisten Ergebnisse hat „${best[0]}“.` }),
      S({ id: 'gg', titel: 'Gegenereignis', frage: `Das Ereignis „Augenzahl ${g[0]}“ tritt nicht ein. Wie viele Augenzahlen gehören dazu?`, felder: [zahl('\\text{Anzahl} =', rest.length)], tipps: ['Schreibe alle Augenzahlen auf, die nicht zum Ereignis passen.'], loesung: `${rest.join(', ')}, also ${rest.length}` }),
      S({ id: 'p', titel: 'Wahrscheinlichkeit', frage: 'Wie groß ist die Wahrscheinlichkeit dieses Gegenereignisses? Gib einen Bruch an.', felder: [P('P =', rest.length / 6)], tipps: ['Passende Augenzahlen durch alle 6.'], loesung: `\\(P = \\frac{${rest.length}}{6}\\)` }),
    ] });
  }
  const a = wahl(AUGEN);
  return folge({ text: 'Ein Zufallsexperiment wird einmal durchgeführt.', schritte: [
    einordnen(stufe === 'leicht' ? EINFACH : KNIFF, 'e'),
    S({ id: 'g', titel: 'Günstige Ergebnisse', frage: `Ein Würfel wird geworfen. Wie viele Augenzahlen gehören zum Ereignis „${a[0]}“?`, felder: [zahl('\\text{Anzahl} =', a[1].length)], tipps: ['Schreibe alle passenden Augenzahlen auf.'], loesung: `${a[1].join(', ')}, also ${a[1].length} von 6` }),
  ] });
}

function urneAufgabe(stufe) {
  if (stufe === 'schwer') {
    const [[f, fs], [g, gs]] = mischen(FARB);
    const r = zufall(2, 6), b = r + zufall(2, 7);
    const z = wahl([2, 3]), n = z === 2 ? 5 : 4, k = zufall(2, 5), rot = z * k;
    return folge({ text: `In einer Urne liegen ${r} ${fs} und ${b} ${gs} Kugeln. Eine Kugel wird blind gezogen.`, schritte: [
      S({ id: 'p', titel: 'Jetzt', frage: `Wie groß ist die Wahrscheinlichkeit für „${f}“? Gib einen Bruch an.`, felder: [P(`P(\\text{${f}}) =`, r / (r + b))], tipps: ['Günstige Kugeln durch alle Kugeln.'], loesung: `\\(P = ${bl(r, r + b)}\\)` }),
      S({ id: 'dazu', titel: 'Fair machen', frage: `Wie viele ${fs} Kugeln muss man dazulegen, damit „${f}“ und „${g}“ gleich wahrscheinlich sind?`, felder: [zahl('\\text{Anzahl} =', b - r)], tipps: ['Gleich wahrscheinlich heißt: gleich viele Kugeln jeder Farbe.'], loesung: `\\(${b} - ${r} = ${b - r}\\)` }),
      S({ id: 'neu', titel: 'Andere Urne', frage: `In einer zweiten Urne ist \\(P(\\text{${f}}) = \\frac{${z}}{${n}}\\). Darin liegen ${rot} ${fs} Kugeln. Wie viele Kugeln sind es insgesamt?`, felder: [zahl('\\text{alle} =', k * n)], tipps: [`${rot} Kugeln sind ${z} Teile von ${n}.`, 'Berechne zuerst, wie groß ein Teil ist.'], loesung: `\\(${rot} : ${z} = ${k}\\), also \\(${k} \\cdot ${n} = ${k * n}\\)` }),
    ] });
  }
  const zwei = stufe === 'leicht';
  const f = mischen(FARB).slice(0, zwei ? 2 : 3), n = f.map(() => zufall(1, zwei ? 5 : 8)), N = n.reduce((a, b) => a + b);
  const sch = [
    S({ id: 'n', titel: 'Alle Kugeln', frage: 'Wie viele Kugeln liegen insgesamt in der Urne?', felder: [zahl('\\text{gesamt} =', N)], tipps: ['Addiere alle Anzahlen.'], loesung: `\\(${n.join(' + ')} = ${N}\\)` }),
    S({ id: 'p', titel: `Wahrscheinlichkeit für ${f[0][0]}`, frage: `Wie groß ist \\(P(\\text{${f[0][0]}})\\)? Gib einen Bruch an.`, felder: [P('P =', n[0] / N)], tipps: ['\\(P = \\frac{\\text{günstige}}{\\text{mögliche}}\\)'], loesung: `\\(P = ${bl(n[0], N)}\\)`, falsch: [{ wert: n[0] / (N - n[0]), hinweis: 'Im Nenner stehen alle Kugeln, nicht nur die anderen.' }] }),
  ];
  if (!zwei) sch.push(S({ id: 'q', titel: 'Gegenereignis', frage: `Wie groß ist die Wahrscheinlichkeit, keine ${f[0][1]} Kugel zu ziehen? Gib sie in Prozent an und runde auf eine Nachkommastelle.`, felder: [{ label: 'P =', soll: (100 * (N - n[0])) / N, typ: 'p', nach: '\\%' }], tipps: ['Alle anderen Kugeln sind günstig.'], loesung: `\\(\\frac{${N - n[0]}}{${N}} ${pz((N - n[0]) / N)}\\)` }));
  return folge({ text: `In einer Urne liegen ${f.map((x, i) => `${n[i]} ${x[1]}`).join(', ')} Kugeln. Eine Kugel wird blind gezogen.`, schritte: sch });
}

function radAufgabe(stufe) {
  const s = wahl(stufe === 'leicht' ? [4, 5, 8, 10] : [6, 8, 10, 12]), k = zufall(1, s - 2);
  const felder = mischen(Array.from({ length: s }, (_, i) => (i < k ? 'rot' : i % 2 ? 'blau' : 'gelb')));
  const bild = rad(felder, `Glücksrad mit ${s} gleich großen Feldern`);
  const intro = `Ein Glücksrad hat ${s} gleich große Felder. R steht für rot, B für blau, G für gelb.${bild}`;
  const richtig = S({ id: 'p', titel: 'Wahrscheinlichkeit', frage: stufe === 'mittel' ? 'Wie groß ist die Wahrscheinlichkeit für Rot in Prozent? Runde auf eine Nachkommastelle.' : 'Wie groß ist die Wahrscheinlichkeit für Rot? Gib einen Bruch an.', felder: [stufe === 'mittel' ? { label: 'P =', soll: (100 * k) / s, typ: 'p', nach: '\\%' } : P('P =', k / s)], tipps: ['Zähle die roten Felder und alle Felder.'], loesung: stufe === 'mittel' ? `\\(\\frac{${k}}{${s}} ${pz(k / s)}\\)` : `\\(P = ${bl(k, s)}\\)` });
  if (stufe === 'schwer') {
    const m = zufall(5, 25), d = s * m, e = k * m, rest = s - k;
    return folge({ text: intro, schritte: [
      richtig,
      S({ id: 'd', titel: 'Rückwärts', frage: `Man erwartet ${e}-mal Rot. Wie oft wurde das Rad dann ungefähr gedreht?`, felder: [zahl('\\text{Drehungen} =', d)], tipps: [`Rot kommt im Schnitt bei \\(\\frac{${k}}{${s}}\\) aller Drehungen.`, `${e} Drehungen sind ${k} Teile von ${s}.`], loesung: k === 1 ? `\\(${e} \\cdot ${s} = ${d}\\)` : `\\(${e} : ${k} \\cdot ${s} = ${d}\\)` }),
      S({ id: 'n', titel: 'Kein Rot', frage: `Wie oft erwartet man bei ${d} Drehungen, dass nicht Rot kommt?`, felder: [zahl('\\text{Anzahl} =', d - e)], tipps: ['Nutze das Gegenereignis.'], loesung: `\\(${d} - ${e} = ${rest * m}\\)` }),
    ] });
  }
  const d = s * (stufe === 'leicht' ? wahl([5, 10, 20]) : zufall(12, 60));
  return folge({ text: intro, schritte: [
    richtig,
    S({ id: 'e', titel: 'Erwartete Häufigkeit', frage: `Das Rad wird ${d}-mal gedreht. Wie oft erwartet man Rot?`, felder: [zahl('\\text{Anzahl} \\approx', (d * k) / s)], tipps: ['Wahrscheinlichkeit mal Anzahl der Drehungen.'], loesung: `\\(${bruch(k, s)} \\cdot ${d} = ${(d * k) / s}\\)` }),
  ] });
}

const TYPEN = { sicher: sicherAufgabe, urne: urneAufgabe, gluecksrad: radAufgabe };
export const arten = [
  { id: 'sicher', titel: 'Sicher, möglich, unmöglich' },
  { id: 'urne', titel: 'Urne' },
  { id: 'gluecksrad', titel: 'Glücksrad und Erwartung' },
];
export function neueAufgabe(stufe, art) {
  return (TYPEN[art] || TYPEN[wahl(arten).id])(stufe);
}
