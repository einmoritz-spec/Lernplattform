// Trainer: Häufigkeitsverteilungen – Klassen, Mittelwert, Standardabweichung (Klasse 9)

import { zufall, wahl } from '../gemeinsam.js';
import { zahlSchritt as Z, auswahlSchritt as A0, folge, z } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Streuung und Standardabweichung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const KONTEXT = [
  { was: 'Punkte in einem Test', ein: 'Punkte', a: 4, b: 20 },
  { was: 'Körpergrößen (cm) einer Basketballmannschaft', ein: 'cm', a: 165, b: 200 },
  { was: 'Tagestemperaturen (°C) einer Woche', ein: '°C', a: 8, b: 24 },
  { was: 'Weiten im Weitsprung (in dm)', ein: 'dm', a: 28, b: 52 },
];

function berechnen(stufe) {
  const k = wahl(KONTEXT);
  const n = stufe === 'leicht' ? 5 : stufe === 'mittel' ? 6 : 8;
  let daten;
  do daten = Array.from({ length: n }, () => zufall(k.a, k.b)); while (new Set(daten).size < 3);
  const m = daten.reduce((a, b) => a + b, 0) / n;
  const v = daten.reduce((a, x) => a + (x - m) ** 2, 0) / n, s = Math.sqrt(v);
  const sch = [
    Z({ id: 'm', titel: 'Mittelwert', frage: 'Berechne das arithmetische Mittel (zwei Nachkommastellen).', felder: [{ label: '\\bar x \\approx', soll: m }], tipps: ['Summe durch Anzahl.'], loesung: `\\(\\bar x = \\dfrac{${daten.reduce((a, b) => a + b, 0)}}{${n}} \\approx ${z(+m.toFixed(2))}\\)` }),
    Z({ id: 'sp', titel: 'Spannweite', frage: 'Bestimme die Spannweite.', felder: [{ label: 'w =', soll: Math.max(...daten) - Math.min(...daten) }], tipps: ['Größter minus kleinster Wert.'], loesung: `\\(w = ${Math.max(...daten)} - ${Math.min(...daten)} = ${Math.max(...daten) - Math.min(...daten)}\\)` }),
    Z({ id: 'v', titel: 'Varianz', frage: 'Berechne die (empirische) Varianz (zwei Nachkommastellen).', felder: [{ label: 's^2 \\approx', soll: v }],
      tipps: ['\\(s^2 = \\frac{1}{n}\\sum (x_i - \\bar x)^2\\)', 'Abweichungen vom Mittelwert quadrieren, addieren, durch \\(n\\) teilen.'],
      loesung: `\\(s^2 = \\tfrac{1}{${n}}\\left(${daten.map((x) => `(${x} - ${z(+m.toFixed(2))})^2`).slice(0, 3).join(' + ')} + \\ldots\\right) \\approx ${z(+v.toFixed(2))}\\)` }),
    Z({ id: 's', titel: 'Standardabweichung', frage: 'Berechne die Standardabweichung (zwei Nachkommastellen).', felder: [{ label: 's \\approx', soll: s, nach: `\\text{ ${k.ein.replace('°', '°')}}` }], tipps: ['Wurzel aus der Varianz.'], loesung: `\\(s = \\sqrt{${z(+v.toFixed(2))}} \\approx ${z(+s.toFixed(2))}\\)` }),
  ];
  if (stufe === 'schwer') {
    const drin = daten.filter((x) => Math.abs(x - m) <= s).length;
    sch.push(Z({ id: 'um', titel: 'Werte in der σ-Umgebung', frage: 'Wie viele Werte liegen im Intervall \\([\\bar x - s;\\ \\bar x + s]\\)?', felder: [{ label: '\\text{Anzahl} =', soll: drin }],
      tipps: [`Intervall \\([${z(+(m - s).toFixed(2))};\\ ${z(+(m + s).toFixed(2))}]\\)`], loesung: `${drin} von ${n} Werten` }));
  }
  return folge({ text: `Gegeben sind die ${k.was}:`, tex: daten.join(';\\ '), schritte: sch, balken: { werte: daten, labels: daten.map((_, i) => String(i + 1)), alleFarbig: true } });
}

// Zwei Datenreihen mit gleichem Mittelwert: Welche streut stärker?
function vergleich(stufe) {
  const n = stufe === 'leicht' ? 5 : 6, m = zufall(10, 20);
  const reihe = (w) => { const d = Array.from({ length: n - 1 }, () => m + zufall(-w, w)); d.push(m * n - d.reduce((a, b) => a + b, 0)); return d; };
  const sd = (d) => Math.sqrt(d.reduce((a, x) => a + (x - m) ** 2, 0) / n);
  let A, Bv; do { A = reihe(2); Bv = reihe(stufe === 'schwer' ? 4 : 6); } while (Math.abs(A[n - 1] - m) > 4 || Math.abs(Bv[n - 1] - m) > 9 || Math.min(...Bv) < 0 || Math.abs(sd(A) - sd(Bv)) < (stufe === 'schwer' ? 0.5 : 1.2));
  const [eins, zwei] = Math.random() < 0.5 ? [A, Bv] : [Bv, A];
  const s1 = sd(eins), s2 = sd(zwei), soll = s1 > s2 ? 'A' : 'B';
  return folge({ text: 'Zwei Klassen schreiben denselben Test. Die Punktzahlen:', tex: [`\\text{Klasse A: } ${eins.join(';\\ ')}`, `\\text{Klasse B: } ${zwei.join(';\\ ')}`], schritte: [
    Z({ id: 'm', titel: 'Mittelwerte', frage: 'Berechne beide Mittelwerte.', felder: [{ label: '\\bar x_A =', soll: m }, { label: '\\bar x_B =', soll: m }], tipps: ['Summe durch Anzahl – für jede Klasse einzeln.'], loesung: `\\(\\bar x_A = \\bar x_B = ${m}\\)` }),
    A0({ id: 'wer', titel: 'Einschätzen', frage: 'Die Mittelwerte sind gleich. Welche Klasse hat die stärker streuenden Ergebnisse?', optionen: [{ id: 'A', text: 'Klasse A' }, { id: 'B', text: 'Klasse B' }], soll,
      tipps: ['Schau, wie weit die Werte vom Mittelwert entfernt liegen.'], loesung: `Klasse ${soll} – ihre Werte liegen weiter vom Mittelwert entfernt.` }),
    Z({ id: 's', titel: 'Standardabweichungen', frage: 'Bestätige mit den Standardabweichungen (zwei Nachkommastellen).', felder: [{ label: 's_A \\approx', soll: s1 }, { label: 's_B \\approx', soll: s2 }],
      tipps: ['\\(s = \\sqrt{\\frac{1}{n}\\sum (x_i - \\bar x)^2}\\)'], loesung: `\\(s_A \\approx ${z(+s1.toFixed(2))},\\ s_B \\approx ${z(+s2.toFixed(2))}\\)` }),
  ] });
}

export const arten = [
  { id: 'berechnen', titel: 'Mittelwert, Varianz, Standardabweichung' },
  { id: 'umgebung', titel: 'Werte in der σ-Umgebung' },
  { id: 'vergleich', titel: 'Streuung zweier Reihen vergleichen' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'vergleich') return vergleich(stufe);
  if (art === 'umgebung') return berechnen('schwer');
  return berechnen(art === 'berechnen' && stufe === 'schwer' ? 'mittel' : stufe);
}
