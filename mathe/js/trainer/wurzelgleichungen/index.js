// Trainer: Wurzelgleichungen – quadrieren, lösen, Probe
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { vz, polyTex } from '../poly.js';

export const titel = 'Wurzelgleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const tipp = 'Wurzel allein stellen, dann beide Seiten quadrieren.';
const PROBE = [{ id: 'j', text: 'ja, Probe stimmt' }, { id: 'n', text: 'nein, Scheinlösung' }];

export const arten = [
  { id: 'einfach', titel: 'Wurzel steht schon allein' },
  { id: 'allein', titel: 'Wurzel erst allein stellen' },
  { id: 'quadratisch', titel: 'Mit quadratischer Gleichung und Probe' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { einfach: 'leicht', allein: 'mittel', quadratisch: 'schwer' }, stufe));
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
  // √(m·x + a) = x + b: quadriert x² + px + q = 0 mit ganzzahligen Lösungen; meist ist genau eine davon eine Scheinlösung
  const ziel = wahl(['eine', 'eine', 'eine', 'beide', 'keiner']);
  let m, b, a, w1, w2, p, q, gueltig, k = 0;
  do {
    m = wahl([1, 1, 2, 3]); b = zufall(-5, 3); w1 = zufall(-4, 9);
    w2 = m - 2 * b - w1; a = b * b - w1 * w2; p = 2 * b - m; q = b * b - a;
    [w1, w2] = [Math.min(w1, w2), Math.max(w1, w2)];
    gueltig = [w1, w2].filter((x) => x + b >= 0);
    k++;
  } while (k < 400 && (w1 === w2 || Math.abs(a) > 20 || (ziel === 'eine' ? gueltig.length !== 1 : ziel === 'beide' ? gueltig.length !== 2 : gueltig.length !== 0)));
  const lin = (c, n) => `${c === 1 ? '' : c}x${n ? ` ${vz(n)}` : ''}`;
  const links = `\\sqrt{${lin(m, a)}}`, rechts = b ? `x ${vz(b)}` : 'x';
  const quad = b ? `(${rechts})^2` : 'x^2';
  const soll = gueltig.length === 2 ? 'b' : gueltig.length === 0 ? 'k' : gueltig[0] === w1 ? '1' : '2';
  const pruefZeile = (x) => `\\(x = ${x}\\): links \\(\\sqrt{${m * x + a}} = ${Math.sqrt(m * x + a)}\\), rechts \\(${x + b}\\) – ${x + b >= 0 ? 'stimmt' : 'Scheinlösung'}`;
  return folge({ text: 'Löse die Wurzelgleichung. Achtung: Probe!', tex: `${links} = ${rechts}`, schritte: [
    zahlSchritt({ id: 'pq', titel: 'Quadrieren', frage: 'Quadriere und bringe alles auf eine Seite: \\(x^2 + px + q = 0\\).', felder: [{ label: 'p =', soll: p }, { label: 'q =', soll: q }], tipps: [`Binomische Formel: \\(${quad} = ${polyTex([1, 2 * b, b * b])}\\). Dann alles von der linken Seite abziehen.`], loesung: `\\(${lin(m, a)} = ${quad} \\Rightarrow ${polyTex([1, p, q])} = 0\\)` }),
    zahlSchritt({ id: 'l', titel: 'Quadratische Gleichung lösen', frage: 'Bestimme beide Lösungen (\\(x_1 < x_2\\)).', felder: [{ label: 'x_1 =', soll: w1 }, { label: 'x_2 =', soll: w2 }], tipps: ['pq-Formel oder Vieta.'], loesung: `\\(x_1 = ${w1}\\), \\(x_2 = ${w2}\\)` }),
    auswahlSchritt({ id: 'p', titel: 'Probe', frage: 'Welche Werte lösen die Ausgangsgleichung?', optionen: [{ id: 'b', text: 'beide' }, { id: '1', text: `nur \\(x_1 = ${w1}\\)` }, { id: '2', text: `nur \\(x_2 = ${w2}\\)` }, { id: 'k', text: 'keiner' }], soll, tipps: ['Die Wurzel ist nie negativ – rechts muss also \\(\\geq 0\\) herauskommen.', 'Setze jeden Wert in die Ausgangsgleichung ein und vergleiche beide Seiten.'], loesung: `${pruefZeile(w1)}. ${pruefZeile(w2)}. \\(\\mathbb{L} = \\{${gueltig.join(';\\ ') }\\}\\)`.replace('\\{\\}', '\\{\\,\\}') }),
  ] });
}
