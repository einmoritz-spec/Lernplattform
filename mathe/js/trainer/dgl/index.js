// Trainer: Differentialgleichungen des Wachstums
import { zufall, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Differentialgleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const z = (v, n = 2) => String(+v.toFixed(n)).replace('.', '{,}');

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const k = wahl([0.05, 0.1, 0.2, -0.1, -0.05, 0.15]), c = wahl([50, 100, 200, 500]), t = zufall(2, 10), w = c * Math.exp(k * t);
    return folge({ text: `Eine Größe \\(f(t)\\) erfüllt die Differentialgleichung mit dem Anfangswert \\(f(0) = ${c}\\).`, tex: `f'(t) = ${z(k)} \\cdot f(t)`, schritte: [
      auswahlSchritt({ id: 'l', titel: 'Lösung', frage: 'Welche Funktion löst die Differentialgleichung?', optionen: [{ id: 'e', text: `\\(f(t) = ${c} \\cdot e^{${z(k)}t}\\)` }, { id: 'l', text: `\\(f(t) = ${c} + ${z(k)}t\\)` }, { id: 'q', text: `\\(f(t) = ${c} \\cdot ${z(k)}^t\\)` }], soll: 'e', tipps: ['\\(f^{\\prime} = k \\cdot f\\) heißt: Die Änderung ist proportional zum Bestand – exponentielles Wachstum.'], loesung: `\\(f(t) = ${c}\\, e^{${z(k)}t}\\), denn \\(f'(t) = ${z(k)} \\cdot ${c}\\,e^{${z(k)}t} = ${z(k)} f(t)\\).` }),
      zahlSchritt({ id: 'w', titel: 'Wert berechnen', frage: `Berechne \\(f(${t})\\) (2 Nachkommastellen).`, felder: [{ label: `f(${t}) =`, soll: +w.toFixed(2) }], tipps: [`\\(${c} \\cdot e^{${z(k * t)}}\\)`], loesung: `\\(f(${t}) = ${c}\\,e^{${z(k * t)}} \\approx ${z(w)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const T = wahl([5, 8, 10, 12, 20]), c = wahl([80, 100, 400, 1000]), t = T * wahl([1.5, 2.5, 3]), k = Math.log(2) / T, w = c * Math.exp(-k * t);
    return folge({ text: `Ein radioaktiver Stoff hat die Halbwertszeit ${T} Jahre. Anfangs sind ${c} mg vorhanden. Es gilt \\(m'(t) = -k \\cdot m(t)\\).`, schritte: [
      zahlSchritt({ id: 'k', titel: 'Zerfallskonstante', frage: 'Bestimme \\(k\\) aus \\(e^{-kT} = \\frac{1}{2}\\) (4 Nachkommastellen).', felder: [{ label: 'k =', soll: +k.toFixed(4) }], tol: 0.00051, tipps: ['\\(k = \\frac{\\ln 2}{T}\\)'], loesung: `\\(k = \\frac{\\ln 2}{${T}} \\approx ${z(k, 4)}\\)` }),
      zahlSchritt({ id: 'm', titel: 'Restmenge', frage: `Wie viel ist nach ${z(t, 1)} Jahren noch vorhanden (mg, 2 Nachkommastellen)?`, felder: [{ label: 'm =', soll: +w.toFixed(2) }], tol: 0.051, tipps: [`\\(m(t) = ${c}\\, e^{-kt}\\)`, `Oder: \\(${z(t / T, 1)}\\) Halbwertszeiten → \\(${c} \\cdot 0{,}5^{${z(t / T, 1)}}\\)`], loesung: `\\(${c} \\cdot 0{,}5^{${z(t / T, 1)}} \\approx ${z(w)}\\)` }),
    ] });
  }
  const S = wahl([20, 25, 100]), f0 = S === 100 ? wahl([10, 20]) : wahl([80, 90]), k = wahl([0.1, 0.2, 0.3]), t = zufall(3, 10);
  const w = S - (S - f0) * Math.exp(-k * t), ziel = S === 100 ? 90 : S + 5;
  const tz = Math.log((S - f0) / (S - ziel)) / k;
  const kaffee = S !== 100;
  return folge({ text: kaffee ? `Ein Getränk mit ${f0} °C kühlt in einem Raum mit ${S} °C ab.` : `Eine Pflanze ist ${f0} cm hoch und wächst höchstens bis ${S} cm.`, tex: `f'(t) = ${z(k)} \\cdot \\big(${S} - f(t)\\big),\\quad f(0) = ${f0}`, schritte: [
    zahlSchritt({ id: 'a', titel: 'Lösung aufstellen', frage: `Die Lösung hat die Form \\(f(t) = S - c\\,e^{-${z(k)}t}\\). Bestimme \\(S\\) und \\(c\\).`, felder: [{ label: 'S =', soll: S }, { label: 'c =', soll: S - f0 }], tipps: ['\\(S\\) ist die Schranke, \\(c = S - f(0)\\).'], loesung: `\\(f(t) = ${S} ${S - f0 < 0 ? '+' : '-'} ${Math.abs(S - f0)}\\,e^{-${z(k)}t}\\)` }),
    zahlSchritt({ id: 'w', titel: 'Wert', frage: `Berechne \\(f(${t})\\) (2 Nachkommastellen).`, felder: [{ label: `f(${t}) =`, soll: +w.toFixed(2) }], tol: 0.011, tipps: ['Einsetzen.'], loesung: `\\(f(${t}) \\approx ${z(w)}\\)` }),
    zahlSchritt({ id: 't', titel: 'Zeitpunkt', frage: `Wann ist \\(f(t) = ${ziel}\\)? (2 Nachkommastellen)`, felder: [{ label: 't =', soll: +tz.toFixed(2) }], tol: 0.011, tipps: [`\\(e^{-${z(k)}t} = \\frac{${S} - ${ziel}}{${S - f0}}\\), dann logarithmieren.`], loesung: `\\(t = \\frac{1}{${z(k)}}\\ln\\frac{${S - f0}}{${S - ziel}} \\approx ${z(tz)}\\)` }),
  ] });
}
