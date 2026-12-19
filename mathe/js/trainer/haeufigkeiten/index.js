// Trainer: absolute und relative Häufigkeit, Gegenereignis, Schätzen (Klasse 7/8)

import { wahl, zufall, artZweig } from '../gemeinsam.js';
import { zahlSchritt as Z, auswahlSchritt as A, folge, z } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Häufigkeiten und Wahrscheinlichkeit';
export const stufen = ['leicht', 'mittel', 'schwer'];

const VERSUCHE = [
  { was: 'Eine Reißzwecke wird geworfen', e: 'Spitze nach oben', p: [0.35, 0.4, 0.6, 0.65] },
  { was: 'Ein Kronkorken wird geworfen', e: 'Öffnung nach oben', p: [0.3, 0.45, 0.55] },
  { was: 'Ein Legostein wird geworfen', e: 'Noppen nach oben', p: [0.2, 0.25, 0.3] },
  { was: 'Ein Basketballspieler wirft Freiwürfe', e: 'Treffer', p: [0.6, 0.7, 0.75, 0.8] },
];

function neueAufgabeStufe(stufe) {
  const v = wahl(VERSUCHE);
  const n = wahl(stufe === 'leicht' ? [20, 50, 100] : [80, 120, 200, 250, 400, 500]);
  const k = Math.round(n * wahl(v.p) + zufall(-3, 3));
  const h = k / n, N = wahl([1000, 2000, 600]);
  const sch = [
    Z({ id: 'abs', titel: 'Gegenereignis', frage: `Wie oft trat das Ergebnis „${v.e}“ nicht ein?`, felder: [{ label: 'H(\\overline{E}) =', soll: n - k }], tipps: ['Versuche minus Treffer.'], loesung: `\\(${n} - ${k} = ${n - k}\\)` }),
    Z({ id: 'rel', titel: 'Relative Häufigkeit', frage: `Berechne die relative Häufigkeit von „${v.e}“ (Dezimalzahl oder Prozent).`, felder: [{ label: 'h =', soll: h }], tol: 0.0006,
      tipps: ['\\(h = \\dfrac{\\text{absolute Häufigkeit}}{\\text{Anzahl der Versuche}}\\)'], loesung: `\\(h = \\dfrac{${k}}{${n}} = ${z(+h.toFixed(4))} = ${z(+(h * 100).toFixed(2))}\\,\\%\\)`,
      falsch: [{ werte: [n / k], hinweis: 'Umgedreht – Treffer durch Versuche.' }] }),
    Z({ id: 'gegen', titel: 'Relative Häufigkeit des Gegenereignisses', frage: 'Wie groß ist die relative Häufigkeit des Gegenereignisses?', felder: [{ label: 'h(\\overline{E}) =', soll: 1 - h }], tol: 0.0006, tipps: ['\\(h(\\overline{E}) = 1 - h(E)\\)'], loesung: `\\(1 - ${z(+h.toFixed(4))} = ${z(+(1 - h).toFixed(4))}\\)` }),
  ];
  if (stufe !== 'leicht') sch.push(Z({ id: 'prog', titel: 'Vorhersage', frage: `Mit wie vielen Ergebnissen „${v.e}“ rechnest du bei ${N} Würfen bzw. Versuchen? (ganze Zahl)`, felder: [{ label: '\\approx', soll: Math.round(h * N) }], tol: 1.01,
    tipps: ['Die relative Häufigkeit ist ein Schätzwert für die Wahrscheinlichkeit: \\(N \\cdot h\\).'], loesung: `\\(${N} \\cdot ${z(+h.toFixed(4))} \\approx ${Math.round(h * N)}\\)` }));
  if (stufe === 'schwer') sch.push(A({ id: 'gesetz', titel: 'Gesetz der großen Zahlen', frage: 'Welche Aussage stimmt?',
    optionen: [{ id: 'a', text: 'Bei mehr Versuchen schwankt die relative Häufigkeit weniger und stabilisiert sich.' }, { id: 'b', text: 'Nach vielen Treffern wird ein Treffer unwahrscheinlicher.' }, { id: 'c', text: 'Bei 10 Versuchen ist die relative Häufigkeit genau die Wahrscheinlichkeit.' }], soll: 'a',
    tipps: ['Zufall hat kein Gedächtnis.'], loesung: 'Mit wachsender Versuchszahl stabilisiert sich die relative Häufigkeit (empirisches Gesetz der großen Zahlen).' }));
  return folge({ text: `${v.was}. Bei ${n} Versuchen trat ${k}-mal „${v.e}“ ein.`, schritte: sch, balken: { werte: [k, n - k], labels: [v.e, `nicht ${v.e}`], alleFarbig: true } });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'relativ', titel: 'Relative Häufigkeit und Gegenereignis' },
  { id: 'prognose', titel: 'Vorhersagen' },
  { id: 'gesetz', titel: 'Gesetz der großen Zahlen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { relativ: 'leicht', prognose: 'mittel', gesetz: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
