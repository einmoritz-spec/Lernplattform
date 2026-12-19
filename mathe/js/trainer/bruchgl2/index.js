// Trainer: Bruchgleichungen, die auf quadratische Gleichungen führen
import { zufall, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { vz } from '../poly.js';

export const titel = 'Bruchgleichungen (quadratisch)';
export const stufen = ['leicht', 'mittel', 'schwer'];
const nenner = (m) => (m === 0 ? 'x' : `x ${vz(-m)}`);
const bruch = (z, n) => `\\frac{${z}}{${n}}`;
const MULT = 'Mit dem Nenner multiplizieren, alles auf eine Seite bringen.';
const term = (a, n, erst) => `${erst ? (a < 0 ? '-' : '') : (a < 0 ? '- ' : '+ ')}${bruch(Math.abs(a), n)}`;

export const arten = [
  { id: 'x', titel: 'Mit x multiplizieren' },
  { id: 'nenner', titel: 'Mit dem Nenner multiplizieren' },
  { id: 'hauptnenner', titel: 'Mit dem Hauptnenner multiplizieren' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { x: 'leicht', nenner: 'mittel', hauptnenner: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    // x + a/x = b
    let r1, r2;
    do { r1 = nichtNull(-6, 7); r2 = nichtNull(-6, 7); } while (r1 === r2);
    const [x1, x2] = [r1, r2].sort((a, b) => a - b), b = x1 + x2, a = x1 * x2;
    return folge({ text: 'Löse die Gleichung (\\(x \\neq 0\\)).', tex: `x ${a < 0 ? '- ' : '+ '}${bruch(Math.abs(a), 'x')} = ${b}`, schritte: [
      zahlSchritt({ id: 'pq', titel: 'Mit x multiplizieren', frage: 'Multipliziere mit \\(x\\) und bringe alles auf eine Seite: \\(x^2 + px + q = 0\\).', felder: [{ label: 'p =', soll: -b }, { label: 'q =', soll: a }], tipps: [MULT, `\\(x \\cdot x ${a < 0 ? '-' : '+'} ${Math.abs(a)} = ${b}x\\)`], loesung: `\\(x^2 ${vz(a)} = ${b}x \\Rightarrow x^2 ${vz(-b)}x ${vz(a)} = 0\\)` }),
      zahlSchritt({ id: 'l', titel: 'Quadratische Gleichung lösen', frage: 'Bestimme beide Lösungen (\\(x_1 < x_2\\)).', felder: [{ label: 'x_1 =', soll: x1 }, { label: 'x_2 =', soll: x2 }], tipps: ['pq-Formel oder Vieta.'], loesung: `\\(x_1 = ${x1}\\), \\(x_2 = ${x2}\\) – beide ungleich 0, also \\(\\mathbb{L} = \\{${x1};\\, ${x2}\\}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    // k/(x-m) = x + n
    let m, r1, r2, n, k;
    do {
      m = nichtNull(-4, 5); r1 = zufall(-5, 6); r2 = zufall(-5, 6);
      n = m - (r1 + r2); k = -r1 * r2 - m * n;
    } while (r1 === r2 || r1 === m || r2 === m || k === 0 || n === 0 || Math.abs(k) > 30 || Math.abs(n) > 9);
    const [x1, x2] = [r1, r2].sort((a, b) => a - b);
    const p = n - m, q = -m * n - k;
    const nen = nenner(m);
    return folge({ text: 'Löse die Gleichung.', tex: `${bruch(k, nen)} = x ${vz(n)}`, schritte: [
      auswahlSchritt({ id: 'd', titel: 'Definitionsmenge', frage: 'Welcher Wert ist ausgeschlossen?', optionen: shuffleOpt([m, -m, m + 1, 0]), soll: String(m), tipps: ['Der Nenner darf nicht 0 werden.'], loesung: `\\(${nen} = 0\\) für \\(x = ${m}\\) – also \\(x \\neq ${m}\\).` }),
      zahlSchritt({ id: 'pq', titel: 'Mit dem Nenner multiplizieren', frage: `Multipliziere mit \\(${nen}\\) und bringe alles auf eine Seite: \\(x^2 + px + q = 0\\).`, felder: [{ label: 'p =', soll: p }, { label: 'q =', soll: q }], tipps: [MULT, `\\(${k} = (x ${vz(n)})(${nen})\\) ausmultiplizieren.`], loesung: `\\(${k} = x^2 ${vz(p)}x ${vz(-m * n)} \\Rightarrow x^2 ${vz(p)}x ${vz(q)} = 0\\)` }),
      zahlSchritt({ id: 'l', titel: 'Lösen', frage: 'Bestimme beide Lösungen (\\(x_1 < x_2\\)).', felder: [{ label: 'x_1 =', soll: x1 }, { label: 'x_2 =', soll: x2 }], tipps: ['pq-Formel oder Vieta.', `Prüfe, ob eine Lösung gleich \\(${m}\\) ist.`], loesung: `\\(x_1 = ${x1}\\), \\(x_2 = ${x2}\\) – keine ist \\(${m}\\), also \\(\\mathbb{L} = \\{${x1};\\, ${x2}\\}\\)` }),
    ] });
  }
  // A/x + B/(x-m) = 1
  let A, B, m, x1, x2, tries = 0;
  do {
    A = nichtNull(-6, 6); B = nichtNull(-6, 6); m = nichtNull(-4, 4);
    const p = -(m + A + B), q = A * m, d = p * p - 4 * q;
    const w = Math.round(Math.sqrt(d));
    if (d > 0 && w * w === d && (-p + w) % 2 === 0) { x1 = (-p - w) / 2; x2 = (-p + w) / 2; } else x1 = null;
  } while (x1 === null && ++tries < 2000);
  const p = -(m + A + B), q = A * m;
  const nen = nenner(m);
  return folge({ text: 'Löse die Gleichung.', tex: `${term(A, 'x', true)} ${term(B, nen, false)} = 1`, schritte: [
    auswahlSchritt({ id: 'd', titel: 'Definitionsmenge', frage: 'Welche Werte sind ausgeschlossen?', optionen: [{ id: 'a', text: `\\(x \\neq 0\\) und \\(x \\neq ${m}\\)` }, { id: 'b', text: `nur \\(x \\neq 0\\)` }, { id: 'c', text: `nur \\(x \\neq ${m}\\)` }, { id: 'd', text: `\\(x \\neq 0\\) und \\(x \\neq ${-m}\\)` }], soll: 'a', tipps: ['Beide Nenner dürfen nicht 0 werden.'], loesung: `\\(x \\neq 0\\) und \\(${nen} \\neq 0\\), also \\(x \\neq ${m}\\).` }),
    zahlSchritt({ id: 'pq', titel: 'Mit dem Hauptnenner multiplizieren', frage: `Multipliziere mit \\(x(${nen})\\): \\(x^2 + px + q = 0\\).`, felder: [{ label: 'p =', soll: p }, { label: 'q =', soll: q }], tipps: ['Hauptnenner ist das Produkt beider Nenner.', `\\(${A}(${nen}) ${vz(B)}x = x(${nen})\\)`], loesung: `\\(${A}(${nen}) ${vz(B)}x = x^2 ${vz(-m)}x \\Rightarrow x^2 ${vz(p)}x ${vz(q)} = 0\\)` }),
    zahlSchritt({ id: 'l', titel: 'Lösen und prüfen', frage: 'Bestimme beide Lösungen (\\(x_1 < x_2\\)).', felder: [{ label: 'x_1 =', soll: x1 }, { label: 'x_2 =', soll: x2 }], tipps: ['pq-Formel oder Vieta.', 'Liegt eine Lösung in der Definitionslücke?'], loesung: `\\(x_1 = ${x1}\\), \\(x_2 = ${x2}\\) – beide erlaubt, \\(\\mathbb{L} = \\{${x1};\\, ${x2}\\}\\)` }),
  ] });
}
function shuffleOpt(werte) {
  const einzig = [...new Set(werte)];
  return einzig.map((w) => ({ id: String(w), text: `\\(x \\neq ${w}\\)` })).sort((a, b) => Number(a.id) - Number(b.id));
}
