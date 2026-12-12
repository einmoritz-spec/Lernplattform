// Textaufgaben: Körper im Alltag (Volumen, Oberfläche)

import { zahlSchritt as Z, wahl, zufall, zt, ausVorlagen } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];
const PI = Math.PI;

function pool() {
  const l = wahl([8, 10, 12]), b = wahl([4, 5, 6]), t = wahl([1.5, 1.8, 2]), q = wahl([200, 300, 500]);
  const V = l * b * t;
  return { text: `Ein quaderförmiges Schwimmbecken ist ${l} m lang, ${b} m breit und ${zt(t).replace('{,}', ',')} m tief. Eine Pumpe füllt ${q} Liter pro Minute ein.`,
    teile: [
      Z({ titel: 'Volumen', frage: 'Wie viele Kubikmeter Wasser passen hinein?', felder: [{ label: 'V =', soll: V, nach: '\\text{ m}^3' }], tipps: ['\\(V = l \\cdot b \\cdot t\\)'], loesung: `\\(V = ${l} \\cdot ${b} \\cdot ${zt(t)} = ${zt(V)}\\text{ m}^3\\)` }),
      Z({ titel: 'Füllzeit', frage: 'Wie viele Stunden dauert das Füllen? (zwei Nachkommastellen)', felder: [{ label: 't \\approx', soll: (V * 1000) / q / 60, nach: '\\text{ h}' }], tipps: ['\\(1\\text{ m}^3 = 1000\\text{ l}\\); Minuten in Stunden umrechnen.'], loesung: `\\(t = \\dfrac{${zt(V * 1000)}}{${q}}\\text{ min} \\approx ${zt((V * 1000) / q / 60)}\\text{ h}\\)` }),
    ] };
}

function dose() {
  const d = wahl([6, 7, 8, 10]), h = wahl([10, 11, 12, 15]), r = d / 2;
  const V = PI * r * r * h, O = 2 * PI * r * r + 2 * PI * r * h;
  return { text: `Eine zylinderförmige Konservendose hat einen Durchmesser von ${d} cm und ist ${h} cm hoch.`,
    teile: [
      Z({ titel: 'Volumen', frage: 'Wie viel passt hinein? (in cm³, zwei Nachkommastellen)', felder: [{ label: 'V \\approx', soll: V, nach: '\\text{ cm}^3' }], tipps: ['\\(V = \\pi r^2 h\\) mit \\(r = \\frac{d}{2}\\)'], loesung: `\\(V = \\pi \\cdot ${zt(r)}^2 \\cdot ${h} \\approx ${zt(V)}\\text{ cm}^3\\)`, falsch: [{ werte: [PI * d * d * h], hinweis: 'Radius ist der halbe Durchmesser.' }] }),
      Z({ titel: 'Blechbedarf', frage: 'Wie viel Blech braucht man (Oberfläche)? (zwei Nachkommastellen)', felder: [{ label: 'O \\approx', soll: O, nach: '\\text{ cm}^2' }], tipps: ['Zwei Kreise + Mantel \\(2\\pi r h\\)'], loesung: `\\(O = 2\\pi r^2 + 2\\pi r h \\approx ${zt(O)}\\text{ cm}^2\\)` }),
    ] };
}

function kugel() {
  const d = wahl([22, 24, 30]), r = d / 2, V = (4 / 3) * PI * r ** 3, rho = wahl([0.9, 1.1]);
  return { text: `Ein Ball hat einen Durchmesser von ${d} cm.`,
    teile: [
      Z({ titel: 'Volumen', frage: 'Wie groß ist sein Volumen? (in cm³, zwei Nachkommastellen)', felder: [{ label: 'V \\approx', soll: V, nach: '\\text{ cm}^3' }], tipps: ['\\(V = \\frac43 \\pi r^3\\)'], loesung: `\\(V = \\tfrac43 \\pi \\cdot ${r}^3 \\approx ${zt(V)}\\text{ cm}^3\\)` }),
      Z({ titel: 'Oberfläche', frage: 'Wie groß ist seine Oberfläche? (zwei Nachkommastellen)', felder: [{ label: 'O \\approx', soll: 4 * PI * r * r, nach: '\\text{ cm}^2' }], tipps: ['\\(O = 4\\pi r^2\\)'], loesung: `\\(O = 4\\pi \\cdot ${r}^2 \\approx ${zt(4 * PI * r * r)}\\text{ cm}^2\\)` }),
    ] };
}

function zelt() {
  const a = wahl([2, 2.4, 3]), h = wahl([1.5, 1.8, 2]);
  const hs = Math.sqrt(h * h + (a / 2) ** 2), M = 4 * 0.5 * a * hs, V = (a * a * h) / 3;
  return { text: `Ein Zelt hat die Form einer quadratischen Pyramide mit der Grundkante ${zt(a).replace('{,}', ',')} m und der Höhe ${zt(h).replace('{,}', ',')} m. Der Boden ist nicht aus Zeltstoff.`,
    teile: [
      Z({ titel: 'Luftraum', frage: 'Wie groß ist der Luftraum im Zelt? (zwei Nachkommastellen)', felder: [{ label: 'V \\approx', soll: V, nach: '\\text{ m}^3' }], tipps: ['\\(V = \\frac13 G h\\)'], loesung: `\\(V = \\tfrac13 \\cdot ${zt(a)}^2 \\cdot ${zt(h)} \\approx ${zt(V)}\\text{ m}^3\\)` }),
      Z({ titel: 'Zeltstoff', frage: 'Wie viel Zeltstoff braucht man für die vier Seitenflächen? (zwei Nachkommastellen)', felder: [{ label: 'M \\approx', soll: M, nach: '\\text{ m}^2' }],
        tipps: ['Erst die Höhe einer Seitenfläche mit Pythagoras: \\(h_s = \\sqrt{h^2 + (a/2)^2}\\).'], loesung: `\\(h_s \\approx ${zt(hs)}\\text{ m},\\ M = 4 \\cdot \\tfrac12 \\cdot ${zt(a)} \\cdot h_s \\approx ${zt(M)}\\text{ m}^2\\)` }),
    ] };
}

const VORLAGEN = { leicht: [pool, kugel], mittel: [dose, pool, kugel], schwer: [zelt, dose] };
export const neueAufgabe = (stufe) => ausVorlagen(VORLAGEN, stufe);
