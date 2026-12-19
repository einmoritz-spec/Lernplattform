// Trainer: Beschränktes Wachstum (rekursiv und explizit)
import { wahl, zufall, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Beschränktes Wachstum';
export const stufen = ['leicht', 'mittel', 'schwer'];
const r2 = (v) => Math.round(v * 100) / 100;
// typische Fehlwerte, die nicht dem Sollwert entsprechen dürfen
const nur = (soll, liste) => liste.filter((f) => f.werte.some((v, i) => !Number.isFinite(v) || Math.abs(v - soll[i]) > 0.02));
const d = (v) => String(r2(v)).replace('.', '{,}');
const regel = '\\(B(n+1) = B(n) + c\\cdot\\big(S - B(n)\\big)\\) – der Zuwachs ist ein fester Anteil des Restes bis zur Schranke \\(S\\).';
const KONTEXT = [['Ein Getränk erwärmt sich im Raum', '°C'], ['Eine Pflanze wächst', 'cm'], ['Ein Gerücht verbreitet sich unter Schülern (Anzahl)', '']];

export const arten = [
  { id: 'rekursiv', titel: 'Schritt für Schritt (rekursiv)' },
  { id: 'konstante', titel: 'Wachstumskonstante und Grenze' },
  { id: 'explizit', titel: 'Explizite Formel' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { rekursiv: 'leicht', konstante: 'mittel', explizit: 'schwer' }, stufe));
  const [txt, e] = wahl(KONTEXT), S = wahl([20, 25, 40, 60, 100, 200]), B0 = wahl([0, 2, 4, 5, 10].filter((x) => x < S / 2)), c = wahl([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
  const B1 = B0 + c * (S - B0), B2 = B1 + c * (S - B1), ein = e ? `\\text{ ${e}}` : '';
  const geg = `S = ${S},\\quad B(0) = ${B0},\\quad c = ${String(c).replace('.', '{,}')}`;
  if (stufe === 'leicht') {
    return folge({ text: `${txt}: beschränktes Wachstum.`, tex: geg, schritte: [
      zahlSchritt({ id: 'r', titel: 'Restbestand', frage: 'Wie groß ist der Abstand zur Schranke am Anfang?', felder: [{ label: 'S - B(0) =', soll: S - B0 }], falsch: nur([S - B0], [{ werte: [S + B0], hinweis: 'Der Abstand zur Schranke ist eine Differenz: Schranke minus Bestand, nicht plus.' }, { werte: [B0], hinweis: 'Das ist der Anfangsbestand. Gefragt ist, wie weit er noch von der Schranke \\(S\\) entfernt ist.' }, { werte: [S], hinweis: 'Das ist die Schranke selbst. Ziehe den Anfangsbestand \\(B(0)\\) davon ab.' }]), tipps: [regel, `Rechne \\(S - B(0)\\) mit \\(S = ${S}\\) und \\(B(0) = ${B0}\\).`], loesung: `\\(${S} - ${B0} = ${S - B0}\\)` }),
      zahlSchritt({ id: 'b1', titel: 'Erster Schritt', frage: 'Berechne \\(B(1)\\).', felder: [{ label: 'B(1) =', soll: r2(B1), nach: ein }], falsch: nur([r2(B1)], [{ werte: [r2(B0 + c * S)], hinweis: 'Der Zuwachs ist ein Anteil des Restes \\(S - B(0)\\), nicht der ganzen Schranke \\(S\\).' }, { werte: [r2(c * (S - B0))], hinweis: 'Das ist nur der Zuwachs. Addiere ihn noch zum Anfangsbestand \\(B(0)\\).' }, { werte: [r2(B0 * (1 + c))], hinweis: 'Das wäre exponentielles Wachstum (Anteil vom Bestand). Hier ist der Zuwachs ein Anteil vom Rest bis zur Schranke.' }]), tipps: [regel, `Der Zuwachs ist \\(c \\cdot (S - B(0)) = ${String(c).replace('.', '{,}')} \\cdot ${S - B0}\\). Addiere ihn zu \\(B(0) = ${B0}\\).`], loesung: `\\(B(1) = ${d(B1)}\\)` }),
      zahlSchritt({ id: 'b2', titel: 'Zweiter Schritt', frage: 'Berechne \\(B(2)\\).', felder: [{ label: 'B(2) =', soll: r2(B2), tol: 0.011, nach: ein }], falsch: nur([r2(B2)], [{ werte: [r2(B1 + c * (S - B0))], hinweis: 'Der Rest hat sich verkleinert: Rechne mit \\(S - B(1)\\), nicht mehr mit \\(S - B(0)\\). Der Zuwachs wird mit der Zeit kleiner.' },{ werte: [r2(B1 * (1 + c))], hinweis: 'Das wäre exponentielles Wachstum. Der Zuwachs ist ein Anteil vom Rest \\(S - B(1)\\).' }, { werte: [r2(B1 + c * S)], hinweis: 'Der Zuwachs ist ein Anteil des Restes \\(S - B(1)\\), nicht von \\(S\\).' }]), tipps: [regel, `Neuer Rest: \\(S - B(1) = ${S} - ${d(B1)}\\). Der Anteil \\(c\\) davon wird zu \\(B(1)\\) addiert.`], loesung: `\\(B(2) = ${d(B1)} + ${String(c).replace('.', '{,}')} \\cdot ${d(S - B1)} = ${d(B2)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: `${txt}. Bekannt sind \\(S\\), \\(B(0)\\) und \\(B(1)\\).`, tex: `S = ${S},\\quad B(0) = ${B0},\\quad B(1) = ${d(B1)}`, schritte: [
      zahlSchritt({ id: 'z', titel: 'Zuwachs', frage: 'Wie groß ist der Zuwachs im ersten Schritt?', felder: [{ label: 'B(1) - B(0) =', soll: r2(B1 - B0) }], tipps: ['Der Zuwachs ist die Differenz der beiden Bestände.', `Rechne \\(B(1) - B(0) = ${d(B1)} - ${B0}\\).`], loesung: `\\(${d(B1 - B0)}\\)` }),
      zahlSchritt({ id: 'c', titel: 'Wachstumskonstante', frage: 'Bestimme \\(c\\).', felder: [{ label: 'c =', soll: c, tol: 0.001 }], falsch: nur([c], [{ werte: [r2((B1 - B0) / B0)], hinweis: 'Der Zuwachs ist ein Anteil des Restes \\(S - B(0)\\), nicht des Anfangsbestands \\(B(0)\\).' }, { werte: [r2((B1 - B0) / S)], hinweis: 'Teile durch den Rest \\(S - B(0)\\), nicht durch die ganze Schranke \\(S\\).' }, { werte: [r2(B1 - B0)], hinweis: 'Das ist der Zuwachs selbst. \\(c\\) ist der Anteil des Restes, den er ausmacht: Zuwachs geteilt durch Rest.' }, { werte: [r2(B1 / B0)], hinweis: 'Das wäre der Faktor bei exponentiellem Wachstum. Hier zählt der Anteil am Rest bis zur Schranke.' }].filter((x) => Number.isFinite(x.werte[0]))), tipps: [regel, '\\(c = \\frac{B(1) - B(0)}{S - B(0)}\\)', `Zähler: \\(${d(B1 - B0)}\\). Den Nenner \\(S - B(0) = ${S} - ${B0}\\) rechnest du aus.`], loesung: `\\(c = \\frac{${d(B1 - B0)}}{${S - B0}} = ${String(c).replace('.', '{,}')}\\)` }),
      auswahlSchritt({ id: 'g', titel: 'Langfristig', frage: 'Was passiert auf lange Sicht?', optionen: [{ id: 's', text: `Der Bestand nähert sich \\(${S}\\).` }, { id: 'u', text: 'Der Bestand wächst ohne Grenze.' }, { id: 'n', text: 'Der Bestand sinkt auf 0.' }], soll: 's', hinweise: { u: 'Der Zuwachs ist ein Anteil des Restes. Wird der Rest kleiner, wird auch der Zuwachs kleiner – der Bestand überschreitet die Schranke nie.', n: 'Der Bestand wird in jedem Schritt um einen positiven Zuwachs größer, er sinkt also nicht.' }, tipps: ['Der Rest \\(S - B(n)\\) wird immer kleiner.', `Der Zuwachs ist ein Anteil des Restes und wird deshalb ebenfalls kleiner. Der Bestand kann \\(S = ${S}\\) nie überschreiten.`], loesung: `Annäherung an die Schranke \\(S = ${S}\\).` }),
    ] });
  }
  const n = zufall(3, 8), Bn = S - (S - B0) * (1 - c) ** n;
  return folge({ text: `${txt}. Berechne den Bestand nach \\(${n}\\) Schritten direkt.`, tex: geg, schritte: [
    zahlSchritt({ id: 'q', titel: 'Faktor des Restes', frage: 'Mit welchem Faktor schrumpft der Abstand \\(S - B(n)\\) pro Schritt?', felder: [{ label: 'q =', soll: 1 - c, tol: 0.001 }], falsch: nur([1 - c], [{ werte: [c], hinweis: 'Das ist der Anteil, der pro Schritt aufgefüllt wird. Gefragt ist der Anteil des Restes, der übrig bleibt.' }, { werte: [1 + c], hinweis: 'Der Rest wird kleiner, der Faktor muss also unter 1 liegen. \\(1 + c\\) gehört zu unbeschränktem Wachstum.' }]), tipps: ['Jeder Schritt füllt den Anteil \\(c\\) des Restes auf – übrig bleibt \\(1 - c\\).', `Pro Schritt werden ${Math.round(c * 100)} % des Restes aufgefüllt. Wie viel Prozent bleiben übrig?`], loesung: `\\(q = 1 - ${String(c).replace('.', '{,}')} = ${String(r2(1 - c)).replace('.', '{,}')}\\)` }),
    zahlSchritt({ id: 'b', titel: 'Explizite Formel', frage: `Berechne \\(B(${n})\\) (auf 2 Stellen).`, felder: [{ label: `B(${n}) =`, soll: r2(Bn), tol: 0.011, nach: ein }], falsch: nur([r2(Bn)], [{ werte: [r2((S - B0) * (1 - c) ** n)] , hinweis: 'Das ist der Rest nach \\(n\\) Schritten. Der Bestand ist die Schranke minus dieser Rest.' }, { werte: [r2(S - (S - B0) * c ** n)], hinweis: 'Pro Schritt schrumpft der Rest mit dem Faktor \\(1 - c\\), nicht mit \\(c\\).' }, { werte: [r2(S - (S - B0) * (1 - c) ** (n - 1))], hinweis: 'Zähle die Schritte nach: Der Exponent ist die Anzahl der Schritte \\(n\\).' }, { werte: [r2(B0 + n * c * (S - B0))], hinweis: 'Der Zuwachs bleibt nicht gleich, er wird mit dem Rest kleiner. Das ist keine lineare Zunahme.' }, { werte: [r2(B0 * (1 + c) ** n)], hinweis: 'Das wäre unbeschränktes exponentielles Wachstum. Beschränktes Wachstum nähert sich der Schranke \\(S\\).' }]), tipps: ['\\(B(n) = S - (S - B(0)) \\cdot (1 - c)^n\\)', `Setze \\(S = ${S}\\), \\(S - B(0) = ${S - B0}\\), \\(q = ${String(r2(1 - c)).replace('.', '{,}')}\\) und \\(n = ${n}\\) ein. Berechne zuerst die Potenz \\(q^{${n}}\\).`], loesung: `\\(B(${n}) = ${S} - ${S - B0} \\cdot ${String(r2(1 - c)).replace('.', '{,}')}^{${n}} \\approx ${d(Bn)}\\)` }),
  ] });
}
