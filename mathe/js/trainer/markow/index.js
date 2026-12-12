// Trainer: Übergänge und Markow-Ketten (zwei Zustände)
import { wahl } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Übergangsmatrizen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const z = (v) => String(+v.toFixed(4)).replace('.', '{,}');
const SZ = [
  { a: 'A', b: 'B', text: 'Kundinnen wechseln jede Woche zwischen den Supermärkten \\(A\\) und \\(B\\).' },
  { a: 'S', b: 'R', text: 'Das Wetter wechselt von Tag zu Tag zwischen Sonne (\\(S\\)) und Regen (\\(R\\)).' },
  { a: 'F', b: 'B', text: 'Mitglieder eines Vereins wechseln jeden Monat zwischen Fußball (\\(F\\)) und Basketball (\\(B\\)).' },
];

export function neueAufgabe(stufe) {
  const s = wahl(SZ), p = wahl([0.1, 0.2, 0.3, 0.4]), q = wahl([0.1, 0.2, 0.3, 0.5]);
  // p: Wechsel a→b, q: Wechsel b→a; Spaltenvektor (Anteil a, Anteil b)
  const M = `\\begin{pmatrix} ${z(1 - p)} & ${z(q)} \\\\ ${z(p)} & ${z(1 - q)} \\end{pmatrix}`;
  const x0 = wahl([[0.5, 0.5], [0.6, 0.4], [0.8, 0.2], [1, 0]]);
  const schritt = ([a, b]) => [(1 - p) * a + q * b, p * a + (1 - q) * b];
  const x1 = schritt(x0), x2 = schritt(x1), st = q / (p + q);
  const text = `${s.text} Von \\(${s.a}\\) wechseln ${Math.round(p * 100)} % zu \\(${s.b}\\), von \\(${s.b}\\) wechseln ${Math.round(q * 100)} % zu \\(${s.a}\\).`;
  const start = `\\vec{x}_0 = \\begin{pmatrix} ${z(x0[0])} \\\\ ${z(x0[1])} \\end{pmatrix}`;
  if (stufe === 'leicht') {
    return folge({ text, schritte: [
      zahlSchritt({ id: 'm', titel: 'Übergangsmatrix', frage: `Ergänze die Übergangsmatrix \\(\\begin{pmatrix} m_{11} & m_{12} \\\\ m_{21} & m_{22} \\end{pmatrix}\\) (Spalte 1: von \\(${s.a}\\), Spalte 2: von \\(${s.b}\\); Zeile 1: nach \\(${s.a}\\)).`, felder: [{ label: 'm_{11} =', soll: 1 - p }, { label: 'm_{12} =', soll: q }, { label: 'm_{21} =', soll: p }, { label: 'm_{22} =', soll: 1 - q }], tipps: ['Jede Spalte ergibt zusammen 1.', `Wer nicht wechselt, bleibt: \\(1 - ${z(p)}\\).`], loesung: `\\(${M}\\)` }),
      zahlSchritt({ id: 'x', titel: 'Nächster Schritt', frage: `Anfangs gilt \\(${start}\\). Berechne die Verteilung nach einem Schritt.`, felder: [{ label: `${s.a}_1 =`, soll: x1[0] }, { label: `${s.b}_1 =`, soll: x1[1] }], tol: 0.0011, tipps: ['Matrix mal Vektor.'], loesung: `\\(\\vec{x}_1 = \\begin{pmatrix} ${z(x1[0])} \\\\ ${z(x1[1])} \\end{pmatrix}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: `${text} Die Übergangsmatrix ist \\(M = ${M}\\).`, tex: start, schritte: [
      zahlSchritt({ id: 'x1', titel: 'Nach einem Schritt', frage: 'Berechne \\(\\vec{x}_1 = M \\cdot \\vec{x}_0\\).', felder: [{ label: `${s.a}_1 =`, soll: x1[0] }, { label: `${s.b}_1 =`, soll: x1[1] }], tol: 0.0011, tipps: ['Zeile mal Vektor.'], loesung: `\\(\\begin{pmatrix} ${z(x1[0])} \\\\ ${z(x1[1])} \\end{pmatrix}\\)` }),
      zahlSchritt({ id: 'x2', titel: 'Nach zwei Schritten', frage: 'Berechne \\(\\vec{x}_2 = M \\cdot \\vec{x}_1\\) (4 Nachkommastellen).', felder: [{ label: `${s.a}_2 =`, soll: +x2[0].toFixed(4) }, { label: `${s.b}_2 =`, soll: +x2[1].toFixed(4) }], tol: 0.0011, tipps: ['Dasselbe noch einmal mit \\(\\vec{x}_1\\).'], loesung: `\\(\\begin{pmatrix} ${z(x2[0])} \\\\ ${z(x2[1])} \\end{pmatrix}\\)` }),
    ] });
  }
  return folge({ text: `${text} Die Übergangsmatrix ist \\(M = ${M}\\).`, schritte: [
    zahlSchritt({ id: 'g', titel: 'Gleichgewicht ansetzen', frage: `Im Gleichgewicht bleibt die Verteilung gleich: \\(M\\vec{x} = \\vec{x}\\). Aus der ersten Zeile folgt \\(${z(p)}\\,a = ${z(q)}\\,b\\). Wie groß ist \\(a : b\\)?`, felder: [{ label: 'a : b =', soll: q / p }], tol: 0.011, tipps: ['Beide Seiten durch \\(b\\) und durch die Zahl vor \\(a\\) teilen.'], loesung: `\\(a : b = ${z(q)} : ${z(p)} = ${z(q / p)}\\)` }),
    zahlSchritt({ id: 's', titel: 'Stationäre Verteilung', frage: 'Mit \\(a + b = 1\\): Bestimme die stationäre Verteilung (4 Nachkommastellen).', felder: [{ label: 'a =', soll: +st.toFixed(4) }, { label: 'b =', soll: +(1 - st).toFixed(4) }], tol: 0.0011, tipps: [`\\(a = \\frac{${z(q)}}{${z(p)} + ${z(q)}}\\)`], loesung: `\\(a = \\frac{${z(q)}}{${z(p + q)}} \\approx ${z(st)}\\), \\(b \\approx ${z(1 - st)}\\)` }),
  ] });
}
