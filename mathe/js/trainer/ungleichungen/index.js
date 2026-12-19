// Trainer: lineare Ungleichungen – Grenze, Richtung, Umkehr bei negativem Faktor, Doppelungleichung
import { zufall, wahl, nichtNull, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, fak, vz } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Ungleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const OP = { '<': '\\lt', '>': '\\gt', '≤': '\\le', '≥': '\\ge' };
const SPIEGEL = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
const opt = (x0, ops = ['<', '>', '≤', '≥']) => ops.map((o) => ({ id: o, text: `\\(x ${OP[o]} ${x0}\\)` }));
const lhs = (a, b) => `${fak(a)}x${b === 0 ? '' : vz(b)}`;

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht' || stufe === 'mittel') {
    const neg = stufe === 'mittel';
    const a = neg ? -zufall(2, 6) : zufall(2, 6), x0 = zufall(-6, 7), b = nichtNull(-9, 9), c = a * x0 + b;
    const o = wahl(['<', '>', '≤', '≥']), soll = neg ? SPIEGEL[o] : o;
    return folge({ text: 'Löse die Ungleichung.', tex: `${lhs(a, b)} ${OP[o]} ${c}`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Grenze bestimmen', frage: 'Löse zuerst die zugehörige Gleichung. Wie groß ist die Grenze \\(x_0\\)?', felder: [{ label: 'x_0 =', soll: x0 }], tipps: [`\\(${vz(-b).trim()}\\) auf beiden Seiten, dann durch \\(${a}\\) teilen.`], loesung: `\\(${a}x = ${c - b} \\Rightarrow x_0 = ${x0}\\)` }),
      auswahlSchritt({ id: 'r', titel: 'Lösungsmenge', frage: 'Welche Ungleichung beschreibt alle Lösungen?', optionen: opt(x0), soll: soll, tipps: neg ? ['Wird mit einer negativen Zahl multipliziert oder dividiert, dreht sich das Ungleichheitszeichen um.'] : ['Das Zeichen bleibt, wenn man durch eine positive Zahl teilt.'], loesung: neg ? `Division durch \\(${a}\\) (negativ) dreht das Zeichen: \\(x ${OP[soll]} ${x0}\\)` : `Zeichen bleibt: \\(x ${OP[soll]} ${x0}\\)` }),
    ] });
  }
  const a = zufall(2, 5), b = nichtNull(-6, 6), L = zufall(-5, 3), U = L + zufall(2, 7);
  const c = a * L + b, d = a * U + b;
  return folge({ text: 'Löse die Doppelungleichung für ganze Zahlen \\(x\\).', tex: `${c} \\lt ${lhs(a, b)} \\le ${d}`, schritte: [
    zahlSchritt({ id: 'u', titel: 'Untere und obere Grenze', frage: 'Löse nach \\(x\\) auf: \\(L \\lt x \\le U\\).', felder: [{ label: 'L =', soll: L }, { label: 'U =', soll: U }], tipps: [`Beide Seiten gleichzeitig: erst \\(${vz(-b).trim()}\\), dann durch \\(${a}\\).`], loesung: `\\(${c - b} \\lt ${a}x \\le ${d - b} \\Rightarrow ${L} \\lt x \\le ${U}\\)` }),
    zahlSchritt({ id: 'n', titel: 'Ganze Lösungen zählen', frage: 'Wie viele ganze Zahlen erfüllen \\(L \\lt x \\le U\\)?', felder: [{ label: '\\text{Anzahl} =', soll: U - L }], tipps: ['\\(L\\) selbst ist nicht dabei, \\(U\\) schon.'], loesung: `\\(x \\in \\{${Array.from({ length: U - L }, (_, i) => L + 1 + i).join(';\\,')}\\}\\) – das sind ${U - L} Zahlen.` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'einfach', titel: 'Ungleichung lösen' },
  { id: 'doppel', titel: 'Doppelungleichung' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { einfach: 'mittel', doppel: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
