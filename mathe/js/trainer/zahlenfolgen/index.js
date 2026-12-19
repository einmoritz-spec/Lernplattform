// Trainer: Zahlenfolgen
import { zufall, wahl, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Zahlenfolgen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const liste = (l) => `${l.join(';\\ ')};\\ \\ldots`;

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const a = zufall(-5, 12), d = nichtNull(-6, 9), f = Array.from({ length: 5 }, (_, i) => a + i * d);
    return folge({ text: 'Setze die Zahlenfolge fort.', tex: liste(f), schritte: [
      zahlSchritt({ id: 'd', titel: 'Differenz', frage: 'Um wie viel ändert sich die Folge von einem Glied zum nächsten?', felder: [{ label: 'd =', soll: d }], tipps: ['Zweites Glied minus erstes Glied.'], loesung: `\\(${f[1]} - ${f[0] < 0 ? `(${f[0]})` : f[0]} = ${d}\\)` }),
      zahlSchritt({ id: 'n', titel: 'Nächste Glieder', frage: 'Wie lauten das 6. und 7. Glied?', felder: [{ label: 'a_6 =', soll: a + 5 * d }, { label: 'a_7 =', soll: a + 6 * d }], tipps: ['Immer \\(d\\) addieren.'], loesung: `\\(a_6 = ${a + 5 * d}\\), \\(a_7 = ${a + 6 * d}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const typ = wahl(['arith', 'geo', 'quad', 'fib']);
    let f, art, nxt, tipp, l;
    if (typ === 'arith') { const a = zufall(1, 9), d = zufall(2, 7); f = Array.from({ length: 5 }, (_, i) => a + i * d); nxt = a + 5 * d; art = 'addiert immer dieselbe Zahl'; l = `Differenz \\(${d}\\): \\(${f[4]} + ${d} = ${nxt}\\)`; }
    else if (typ === 'geo') { const a = zufall(1, 4), q = zufall(2, 3); f = Array.from({ length: 5 }, (_, i) => a * q ** i); nxt = a * q ** 5; art = 'multipliziert immer mit derselben Zahl'; l = `Faktor \\(${q}\\): \\(${f[4]} \\cdot ${q} = ${nxt}\\)`; }
    else if (typ === 'quad') { const s = zufall(0, 3); f = Array.from({ length: 5 }, (_, i) => (i + 1 + s) ** 2); nxt = (6 + s) ** 2; art = 'besteht aus Quadratzahlen'; l = `Quadratzahlen: \\(${6 + s}^2 = ${nxt}\\)`; }
    else { const a = zufall(1, 4), b = zufall(1, 4); f = [a, b]; for (let i = 2; i < 6; i++) f.push(f[i - 1] + f[i - 2]); nxt = f[4] + f[5]; f = f.slice(0, 6); nxt = f[4] + f[5]; art = 'addiert immer die beiden letzten Glieder'; l = `\\(${f[4]} + ${f[5]} = ${nxt}\\)`; }
    const opt = [{ id: 'arith', text: 'addiert immer dieselbe Zahl' }, { id: 'geo', text: 'multipliziert immer mit derselben Zahl' }, { id: 'quad', text: 'besteht aus Quadratzahlen' }, { id: 'fib', text: 'addiert immer die beiden letzten Glieder' }];
    return folge({ text: 'Finde das Bildungsgesetz.', tex: liste(f), schritte: [
      auswahlSchritt({ id: 'a', titel: 'Bildungsgesetz', frage: 'Was passiert von Glied zu Glied?', optionen: opt, soll: typ, tipps: ['Prüfe Differenzen, Quotienten und Quadratzahlen.'], loesung: `Die Folge ${art}.` }),
      zahlSchritt({ id: 'n', titel: 'Nächstes Glied', frage: `Wie lautet das ${f.length + 1}. Glied?`, felder: [{ label: `a_{${f.length + 1}} =`, soll: nxt }], tipps: ['Das gefundene Bildungsgesetz anwenden.'], loesung: l }),
    ] });
  }
  const a = zufall(1, 9), d = zufall(2, 6), n = zufall(15, 30);
  const an = a + (n - 1) * d, s10 = (10 * (a + (a + 9 * d))) / 2;
  return folge({ text: `Eine arithmetische Folge beginnt mit \\(a_1 = ${a}\\) und hat die Differenz \\(d = ${d}\\).`, tex: 'a_n = a_1 + (n - 1) \\cdot d', schritte: [
    zahlSchritt({ id: 'g', titel: 'Glied berechnen', frage: `Berechne \\(a_{${n}}\\).`, felder: [{ label: `a_{${n}} =`, soll: an }], tipps: [`\\(a_{${n}} = ${a} + ${n - 1} \\cdot ${d}\\)`], loesung: `\\(${a} + ${n - 1} \\cdot ${d} = ${an}\\)` }),
    zahlSchritt({ id: 'z', titel: 'Zehntes Glied', frage: 'Berechne \\(a_{10}\\).', felder: [{ label: 'a_{10} =', soll: a + 9 * d }], tipps: ['Gleiche Formel mit \\(n = 10\\).'], loesung: `\\(${a} + 9 \\cdot ${d} = ${a + 9 * d}\\)` }),
    zahlSchritt({ id: 's', titel: 'Summe der ersten 10 Glieder', frage: 'Berechne \\(S_{10}\\) (Gauß: Paare aus erstem und letztem Glied).', felder: [{ label: 'S_{10} =', soll: s10 }], tipps: ['\\(S_n = \\frac{n}{2}(a_1 + a_n)\\)'], loesung: `\\(S_{10} = 5 \\cdot (${a} + ${a + 9 * d}) = ${s10}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'fortsetzen', titel: 'Folge fortsetzen' },
  { id: 'gesetz', titel: 'Bildungsgesetz finden' },
  { id: 'arithmetisch', titel: 'Arithmetische Folgen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { fortsetzen: 'leicht', gesetz: 'mittel', arithmetisch: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
