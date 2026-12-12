// Trainer: Beschränktes Wachstum (rekursiv und explizit)
import { wahl, zufall } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Beschränktes Wachstum';
export const stufen = ['leicht', 'mittel', 'schwer'];
const r2 = (v) => Math.round(v * 100) / 100;
const d = (v) => String(r2(v)).replace('.', '{,}');
const regel = '\\(B(n+1) = B(n) + c\\cdot\\big(S - B(n)\\big)\\) – der Zuwachs ist ein fester Anteil des Restes bis zur Schranke \\(S\\).';
const KONTEXT = [['Ein Getränk erwärmt sich im Raum', '°C'], ['Eine Pflanze wächst', 'cm'], ['Ein Gerücht verbreitet sich unter Schülern (Anzahl)', '']];

export function neueAufgabe(stufe) {
  const [txt, e] = wahl(KONTEXT), S = wahl([20, 25, 40, 60, 100, 200]), B0 = wahl([0, 2, 4, 5, 10].filter((x) => x < S / 2)), c = wahl([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
  const B1 = B0 + c * (S - B0), B2 = B1 + c * (S - B1), ein = e ? `\\text{ ${e}}` : '';
  const geg = `S = ${S},\\quad B(0) = ${B0},\\quad c = ${String(c).replace('.', '{,}')}`;
  if (stufe === 'leicht') {
    return folge({ text: `${txt}: beschränktes Wachstum.`, tex: geg, schritte: [
      zahlSchritt({ id: 'r', titel: 'Restbestand', frage: 'Wie groß ist der Abstand zur Schranke am Anfang?', felder: [{ label: 'S - B(0) =', soll: S - B0 }], tipps: [regel], loesung: `\\(${S} - ${B0} = ${S - B0}\\)` }),
      zahlSchritt({ id: 'b1', titel: 'Erster Schritt', frage: 'Berechne \\(B(1)\\).', felder: [{ label: 'B(1) =', soll: r2(B1), nach: ein }], tipps: [`\\(B(1) = ${B0} + ${String(c).replace('.', '{,}')} \\cdot ${S - B0}\\)`], loesung: `\\(B(1) = ${d(B1)}\\)` }),
      zahlSchritt({ id: 'b2', titel: 'Zweiter Schritt', frage: 'Berechne \\(B(2)\\).', felder: [{ label: 'B(2) =', soll: r2(B2), tol: 0.011, nach: ein }], tipps: ['Gleiche Rechnung, jetzt mit \\(B(1)\\).'], loesung: `\\(B(2) = ${d(B1)} + ${String(c).replace('.', '{,}')} \\cdot ${d(S - B1)} = ${d(B2)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: `${txt}. Bekannt sind \\(S\\), \\(B(0)\\) und \\(B(1)\\).`, tex: `S = ${S},\\quad B(0) = ${B0},\\quad B(1) = ${d(B1)}`, schritte: [
      zahlSchritt({ id: 'z', titel: 'Zuwachs', frage: 'Wie groß ist der Zuwachs im ersten Schritt?', felder: [{ label: 'B(1) - B(0) =', soll: r2(B1 - B0) }], tipps: ['Differenz der beiden Bestände.'], loesung: `\\(${d(B1 - B0)}\\)` }),
      zahlSchritt({ id: 'c', titel: 'Wachstumskonstante', frage: 'Bestimme \\(c\\).', felder: [{ label: 'c =', soll: c, tol: 0.001 }], tipps: [regel, '\\(c = \\frac{B(1) - B(0)}{S - B(0)}\\)'], loesung: `\\(c = \\frac{${d(B1 - B0)}}{${S - B0}} = ${String(c).replace('.', '{,}')}\\)` }),
      auswahlSchritt({ id: 'g', titel: 'Langfristig', frage: 'Was passiert auf lange Sicht?', optionen: [{ id: 's', text: `Der Bestand nähert sich \\(${S}\\).` }, { id: 'u', text: 'Der Bestand wächst ohne Grenze.' }, { id: 'n', text: 'Der Bestand sinkt auf 0.' }], soll: 's', tipps: ['Der Rest \\(S - B(n)\\) wird immer kleiner.'], loesung: `Annäherung an die Schranke \\(S = ${S}\\).` }),
    ] });
  }
  const n = zufall(3, 8), Bn = S - (S - B0) * (1 - c) ** n;
  return folge({ text: `${txt}. Berechne den Bestand nach \\(${n}\\) Schritten direkt.`, tex: geg, schritte: [
    zahlSchritt({ id: 'q', titel: 'Faktor des Restes', frage: 'Mit welchem Faktor schrumpft der Abstand \\(S - B(n)\\) pro Schritt?', felder: [{ label: 'q =', soll: 1 - c, tol: 0.001 }], tipps: ['Jeder Schritt füllt den Anteil \\(c\\) des Restes auf – übrig bleibt \\(1 - c\\).'], loesung: `\\(q = 1 - ${String(c).replace('.', '{,}')} = ${String(r2(1 - c)).replace('.', '{,}')}\\)` }),
    zahlSchritt({ id: 'b', titel: 'Explizite Formel', frage: `Berechne \\(B(${n})\\) (auf 2 Stellen).`, felder: [{ label: `B(${n}) =`, soll: r2(Bn), tol: 0.011, nach: ein }], tipps: ['\\(B(n) = S - (S - B(0)) \\cdot (1 - c)^n\\)'], loesung: `\\(B(${n}) = ${S} - ${S - B0} \\cdot ${String(r2(1 - c)).replace('.', '{,}')}^{${n}} \\approx ${d(Bn)}\\)` }),
  ] });
}
