// Trainer: Wurzelgleichungen – quadrieren, lösen, Probe
import { zufall, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { vz } from '../poly.js';

export const titel = 'Wurzelgleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const tipp = 'Wurzel allein stellen, dann beide Seiten quadrieren.';
const PROBE = [{ id: 'j', text: 'ja, Probe stimmt' }, { id: 'n', text: 'nein, Scheinlösung' }];

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const a = zufall(-9, 12), b = zufall(2, 9), x = b * b - a;
    return folge({ text: 'Löse die Wurzelgleichung.', tex: `\\sqrt{x ${vz(a)}} = ${b}`, schritte: [
      zahlSchritt({ id: 'q', titel: 'Quadrieren', frage: `Quadriere: \\(x ${vz(a)} = \\;?\\)`, felder: [{ label: `x ${vz(a)} =`, soll: b * b }], tipps: [tipp], loesung: `\\(x ${vz(a)} = ${b * b}\\)` }),
      zahlSchritt({ id: 'x', titel: 'Lösen', frage: 'Wie groß ist \\(x\\)?', felder: [{ label: 'x =', soll: x }], tipps: [`\\(${vz(-a)}\\) auf beiden Seiten.`], loesung: `\\(x = ${x}\\); Probe: \\(\\sqrt{${b * b}} = ${b}\\) ✓` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = wahl([2, 3, 4, 5]), x = zufall(1, 9), c = zufall(2, 8), b = c * c - a * x, d = zufall(1, 6);
    return folge({ text: 'Löse die Wurzelgleichung.', tex: `\\sqrt{${a}x ${vz(b)}} ${vz(d)} = ${c + d}`, schritte: [
      zahlSchritt({ id: 'w', titel: 'Wurzel allein stellen', frage: 'Was steht nach dem Umstellen rechts?', felder: [{ label: `\\sqrt{${a}x ${vz(b)}} =`, soll: c }], tipps: [tipp], loesung: `\\(\\sqrt{${a}x ${vz(b)}} = ${c}\\)` }),
      zahlSchritt({ id: 'x', titel: 'Quadrieren und lösen', frage: 'Wie groß ist \\(x\\)?', felder: [{ label: 'x =', soll: x }], tipps: [`\\(${a}x ${vz(b)} = ${c * c}\\)`], loesung: `\\(${a}x = ${c * c - b}\\Rightarrow x = ${x}\\)` }),
      auswahlSchritt({ id: 'p', titel: 'Probe', frage: `Ist \\(x = ${x}\\) eine Lösung der Ausgangsgleichung?`, optionen: PROBE, soll: 'j', tipps: ['Einsetzen: Steht links dasselbe wie rechts?'], loesung: `\\(\\sqrt{${c * c}} ${vz(d)} = ${c + d}\\) ✓` }),
    ] });
  }
  // √(x + a) = x + b mit einer echten Lösung s und einer Scheinlösung r
  const b = zufall(-3, 2), t = zufall(2, 5), s = t - b, a = t * t - s, p = 2 * b - 1, q = b * b - a, r = 1 - 2 * b - s;
  return folge({ text: 'Löse die Wurzelgleichung. Achtung: Probe!', tex: `\\sqrt{x ${vz(a)}} = x ${vz(b)}`.replace(' + 0', ''), schritte: [
    zahlSchritt({ id: 'pq', titel: 'Quadrieren', frage: 'Quadriere und bringe alles auf eine Seite: \\(x^2 + px + q = 0\\).', felder: [{ label: 'p =', soll: p }, { label: 'q =', soll: q }], tipps: [`\\(x ${vz(a)} = (x ${vz(b)})^2 = x^2 ${vz(2 * b)}x ${vz(b * b)}\\)`.replace(' + 0x', '').replace(' + 0', '')], loesung: `\\(x^2 ${vz(p)}x ${vz(q)} = 0\\)` }),
    zahlSchritt({ id: 'l', titel: 'Quadratische Gleichung lösen', frage: 'Bestimme beide Lösungen (\\(x_1 < x_2\\)).', felder: [{ label: 'x_1 =', soll: r }, { label: 'x_2 =', soll: s }], tipps: ['pq-Formel oder Vieta.'], loesung: `\\(x_1 = ${r}\\), \\(x_2 = ${s}\\)` }),
    auswahlSchritt({ id: 'p', titel: 'Probe', frage: 'Welche Werte lösen die Ausgangsgleichung?', optionen: [{ id: 'b', text: 'beide' }, { id: '1', text: `nur \\(x_1 = ${r}\\)` }, { id: '2', text: `nur \\(x_2 = ${s}\\)` }, { id: 'k', text: 'keiner' }], soll: '2', tipps: ['Die Wurzel ist nie negativ – rechts muss also \\(\\geq 0\\) herauskommen.'], loesung: `\\(x_1 = ${r}\\): rechts \\(${r + b} < 0\\) – Scheinlösung. \\(\\mathbb{L} = \\{${s}\\}\\)` }),
  ] });
}
