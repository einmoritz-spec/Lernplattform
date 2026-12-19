// Trainer: Gemischte Zahlen, unechte Brüche und Größenvergleich
import { zufall, wahl, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Gemischte Zahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const gem = (g, z, n) => `${g}\\frac{${z}}{${n}}`;
const bruch = (z, n) => `\\frac{${z}}{${n}}`;

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const n = wahl([3, 4, 5, 6, 8]), g = zufall(1, 5), r = zufall(1, n - 1), z = g * n + r;
    return folge({ text: 'Schreibe den unechten Bruch als gemischte Zahl.', tex: bruch(z, n), schritte: [
      zahlSchritt({ id: 'g', titel: 'Ganze', frage: `Wie oft passt \\(${n}\\) ganz in \\(${z}\\)?`, felder: [{ label: '\\text{ganze} =', soll: g }], tipps: [`Teile \\(${z}\\) durch \\(${n}\\) mit Rest.`], loesung: `\\(${z} : ${n} = ${g}\\) Rest \\(${r}\\)` }),
      zahlSchritt({ id: 'r', titel: 'Rest', frage: 'Welcher Zähler bleibt übrig?', felder: [{ label: '\\text{Zähler} =', soll: r }], tipps: ['Der Rest der Division wird der Zähler.'], loesung: `\\(${bruch(z, n)} = ${gem(g, r, n)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const n = wahl([3, 4, 5, 6, 7, 8, 10]), g = zufall(2, 7), r = zufall(1, n - 1);
    return folge({ text: 'Schreibe die gemischte Zahl als unechten Bruch.', tex: gem(g, r, n), schritte: [
      zahlSchritt({ id: 'z', titel: 'Zähler', frage: 'Welcher Zähler entsteht (der Nenner bleibt gleich)?', felder: [{ label: '\\text{Zähler} =', soll: g * n + r }], tipps: ['Ganze mal Nenner plus Zähler.'], loesung: `\\(${g} \\cdot ${n} + ${r} = ${g * n + r}\\) → \\(${bruch(g * n + r, n)}\\)` }),
      zahlSchritt({ id: 'd', titel: 'Als Dezimalzahl', frage: 'Gib die Zahl auch als Dezimalzahl an (auf 2 Stellen gerundet).', felder: [{ label: '\\text{Dezimal} =', soll: +((g * n + r) / n).toFixed(2) }], tipps: ['Zähler durch Nenner teilen.'], loesung: `\\(${g * n + r} : ${n} \\approx ${+((g * n + r) / n).toFixed(2)}\\)` }),
    ] });
  }
  const a = [zufall(1, 3), wahl([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5]])], b = [wahl([[7, 4], [9, 5], [5, 2], [11, 4]])], c = wahl([1.6, 2.2, 2.4, 2.7, 2.9]);
  const va = a[0] + a[1][0] / a[1][1], vb = b[0][0] / b[0][1];
  if (new Set([va, vb, c]).size < 3) return neueAufgabe(stufe);
  const alle = [{ t: gem(a[0], a[1][0], a[1][1]), v: va }, { t: bruch(b[0][0], b[0][1]), v: vb }, { t: String(c).replace('.', '{,}'), v: c }];
  const gross = alle.reduce((x, y) => (y.v > x.v ? y : x));
  return folge({ text: 'Vergleiche die drei Zahlen.', tex: alle.map((x) => x.t).join(',\\quad '), schritte: [
    zahlSchritt({ id: 'd', titel: 'Alles als Dezimalzahl', frage: 'Gib die ersten beiden Zahlen als Dezimalzahlen an.', felder: [{ label: '1.\\ \\text{Zahl} =', soll: va }, { label: '2.\\ \\text{Zahl} =', soll: vb }], tipps: ['Brüche in Dezimalzahlen umwandeln (Zähler durch Nenner).'], loesung: `\\(${alle[0].t} = ${String(va).replace('.', '{,}')}\\), \\(${alle[1].t} = ${String(vb).replace('.', '{,}')}\\)` }),
    auswahlSchritt({ id: 'g', titel: 'Größte Zahl', frage: 'Welche Zahl ist die größte?', optionen: alle.map((x, i) => ({ id: String(i), text: `\\(${x.t}\\)` })), soll: String(alle.indexOf(gross)), tipps: ['Die Dezimalzahlen vergleichen.'], loesung: `Die größte Zahl ist \\(${gross.t}\\).` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'gemischt', titel: 'Als gemischte Zahl' },
  { id: 'unecht', titel: 'Als unechter Bruch' },
  { id: 'vergleichen', titel: 'Vergleichen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { gemischt: 'leicht', unecht: 'mittel', vergleichen: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
