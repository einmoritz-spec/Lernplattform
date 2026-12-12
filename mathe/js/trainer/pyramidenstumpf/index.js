// Trainer: Pyramidenstumpf – Volumen, Ergänzungspyramide, Oberfläche
import { zufall, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Pyramidenstumpf';
export const stufen = ['leicht', 'mittel', 'schwer'];
const DREIECKE = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]];

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const b = zufall(2, 6), a = b + zufall(1, 5), h = 3 * zufall(1, 4);
    const v = (h / 3) * (a * a + a * b + b * b);
    return folge({ text: `Ein Pyramidenstumpf hat quadratische Grundflächen mit den Seiten \\(a = ${a}\\) und \\(b = ${b}\\) (in cm) und die Höhe \\(h = ${h}\\) cm.`, tex: 'V = \\frac{h}{3}\\left(A_1 + \\sqrt{A_1 A_2} + A_2\\right)', schritte: [
      zahlSchritt({ id: 'a', titel: 'Grund- und Deckfläche', frage: 'Berechne beide Flächen in cm².', felder: [{ label: 'A_1 =', soll: a * a }, { label: 'A_2 =', soll: b * b }], tipps: ['Quadrat: Seite mal Seite.'], loesung: `\\(A_1 = ${a}^2 = ${a * a}\\), \\(A_2 = ${b}^2 = ${b * b}\\)` }),
      zahlSchritt({ id: 'w', titel: 'Mittlere Wurzel', frage: 'Berechne \\(\\sqrt{A_1 A_2}\\) in cm².', felder: [{ label: '\\sqrt{A_1 A_2} =', soll: a * b }], tipps: [`\\(\\sqrt{A_1 A_2} = a \\cdot b\\)`], loesung: `\\(\\sqrt{${a * a} \\cdot ${b * b}} = ${a} \\cdot ${b} = ${a * b}\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Berechne das Volumen in cm³.', felder: [{ label: 'V =', soll: v }], tipps: [`\\(V = \\frac{${h}}{3}(${a * a} + ${a * b} + ${b * b})\\)`], loesung: `\\(V = ${h / 3} \\cdot ${a * a + a * b + b * b} = ${v}\\ \\text{cm}^3\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    // Stumpf = große Pyramide minus Ergänzungspyramide; H = h·a/(a-b)
    const d = zufall(1, 3), b = zufall(2, 5), a = b + d, h = d * zufall(1, 3);
    const H = (h * a) / d, hk = H - h;
    const v = (a * a * H - b * b * hk) / 3;
    return folge({ text: `Ein Pyramidenstumpf mit quadratischen Flächen (\\(a = ${a}\\) cm unten, \\(b = ${b}\\) cm oben) ist \\(h = ${h}\\) cm hoch. Er wird zur Spitze ergänzt.`, tex: '\\frac{H - h}{H} = \\frac{b}{a}', schritte: [
      zahlSchritt({ id: 'H', titel: 'Höhe der ganzen Pyramide', frage: 'Wie hoch ist die ergänzte Pyramide (in cm)?', felder: [{ label: 'H =', soll: H }], tipps: ['Strahlensatz: obere Seite zur unteren wie Restspitze zur ganzen Höhe.', `\\(\\frac{H-${h}}{H} = \\frac{${b}}{${a}}\\)`], loesung: `\\(${a}(H - ${h}) = ${b}H \\Rightarrow ${d}H = ${h * a} \\Rightarrow H = ${H}\\)` }),
      zahlSchritt({ id: 'k', titel: 'Höhe der Spitze', frage: 'Wie hoch ist die abgeschnittene Spitzenpyramide (in cm)?', felder: [{ label: 'H - h =', soll: hk }], tipps: [`\\(H - h = ${H} - ${h}\\)`], loesung: `\\(${H} - ${h} = ${hk}\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen des Stumpfs', frage: 'Berechne \\(V = V_{\\text{groß}} - V_{\\text{Spitze}}\\) in cm³ (auf 2 Nachkommastellen).', felder: [{ label: 'V =', soll: v }], tipps: ['\\(V_{\\text{Pyramide}} = \\frac{1}{3} G h\\)'], loesung: `\\(V = \\frac{1}{3}\\cdot ${a * a} \\cdot ${H} - \\frac{1}{3}\\cdot ${b * b} \\cdot ${hk} = ${+v.toFixed(2)}\\ \\text{cm}^3\\)` }),
    ] });
  }
  const [e, h, hs] = wahl(DREIECKE), b = zufall(2, 5), a = b + 2 * e;
  const m = 2 * (a + b) * hs, o = a * a + b * b + m;
  return folge({ text: `Ein Pyramidenstumpf hat quadratische Flächen (\\(a = ${a}\\) cm, \\(b = ${b}\\) cm) und die Höhe \\(h = ${h}\\) cm.`, tex: `M = 4 \\cdot \\frac{a + b}{2} \\cdot h_s`, schritte: [
    zahlSchritt({ id: 'e', titel: 'Waagrechter Versatz', frage: 'Um wie viel cm ist die Seitenkante einer Seitenfläche (Trapez) nach innen versetzt?', felder: [{ label: '\\frac{a-b}{2} =', soll: e }], tipps: [`\\(\\frac{${a} - ${b}}{2}\\)`], loesung: `\\(\\frac{${a}-${b}}{2} = ${e}\\)` }),
    zahlSchritt({ id: 'hs', titel: 'Höhe der Seitenfläche', frage: 'Berechne die Höhe \\(h_s\\) eines Trapezes (in cm).', felder: [{ label: 'h_s =', soll: hs }], tipps: ['Rechtwinkliges Dreieck mit den Katheten \\(h\\) und \\(\\frac{a-b}{2}\\).', `\\(h_s^2 = ${h}^2 + ${e}^2\\)`], loesung: `\\(h_s = \\sqrt{${h}^2 + ${e}^2} = \\sqrt{${h * h + e * e}} = ${hs}\\)` }),
    zahlSchritt({ id: 'm', titel: 'Mantelfläche', frage: 'Berechne die Mantelfläche (4 Trapeze) in cm².', felder: [{ label: 'M =', soll: m }], tipps: ['Trapez: \\(\\frac{a+b}{2} \\cdot h_s\\)'], loesung: `\\(M = 4 \\cdot \\frac{${a}+${b}}{2} \\cdot ${hs} = ${m}\\)` }),
    zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Berechne die gesamte Oberfläche in cm².', felder: [{ label: 'O =', soll: o }], tipps: ['Dazu kommen Grund- und Deckfläche.'], loesung: `\\(O = ${a * a} + ${b * b} + ${m} = ${o}\\)` }),
  ] });
}
