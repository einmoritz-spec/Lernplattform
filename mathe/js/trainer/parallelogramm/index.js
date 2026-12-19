// Trainer: Flächen von Parallelogramm und Trapez
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Parallelogramm und Trapez';
export const stufen = ['leicht', 'mittel', 'schwer'];

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const g = zufall(4, 15), h = zufall(2, 9), b = zufall(3, 10);
    return folge({ text: `Ein Parallelogramm hat die Grundseite \\(g = ${g}\\) cm, die Höhe \\(h = ${h}\\) cm und die schräge Seite \\(b = ${b}\\) cm.`, tex: 'A = g \\cdot h', schritte: [
      zahlSchritt({ id: 'a', titel: 'Flächeninhalt', frage: 'Berechne die Fläche in cm².', felder: [{ label: 'A =', soll: g * h }], tipps: ['Grundseite mal zugehörige Höhe – nicht die schräge Seite!'], loesung: `\\(${g} \\cdot ${h} = ${g * h}\\ \\text{cm}^2\\)` }),
      zahlSchritt({ id: 'u', titel: 'Umfang', frage: 'Berechne den Umfang in cm.', felder: [{ label: 'u =', soll: 2 * (g + b) }], tipps: ['Gegenüberliegende Seiten sind gleich lang.'], loesung: `\\(2 \\cdot (${g} + ${b}) = ${2 * (g + b)}\\ \\text{cm}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = zufall(6, 16), c = zufall(2, a - 2), h = zufall(2, 10);
    const m = (a + c) / 2;
    return folge({ text: `Ein Trapez hat die parallelen Seiten \\(a = ${a}\\) cm und \\(c = ${c}\\) cm und die Höhe \\(h = ${h}\\) cm.`, tex: 'A = \\frac{a + c}{2} \\cdot h', schritte: [
      zahlSchritt({ id: 'm', titel: 'Mittellinie', frage: 'Berechne die Mittellinie \\(m = \\frac{a + c}{2}\\) in cm.', felder: [{ label: 'm =', soll: m }], tipps: ['Mittelwert der beiden parallelen Seiten.'], loesung: `\\(\\frac{${a} + ${c}}{2} = ${m}\\)` }),
      zahlSchritt({ id: 'a', titel: 'Flächeninhalt', frage: 'Berechne die Fläche in cm².', felder: [{ label: 'A =', soll: m * h }], tipps: ['Mittellinie mal Höhe.'], loesung: `\\(${m} \\cdot ${h} = ${m * h}\\ \\text{cm}^2\\)` }),
    ] });
  }
  const typ = wahl(['trapez', 'para']);
  if (typ === 'para') {
    const g = zufall(4, 12), h = zufall(3, 9);
    return folge({ text: `Ein Parallelogramm hat die Fläche \\(A = ${g * h}\\) cm² und die Grundseite \\(g = ${g}\\) cm.`, tex: 'A = g \\cdot h', schritte: [
      zahlSchritt({ id: 'h', titel: 'Höhe', frage: 'Wie groß ist die Höhe in cm?', felder: [{ label: 'h =', soll: h }], tipps: ['Die Formel nach \\(h\\) umstellen: \\(h = A : g\\).'], loesung: `\\(h = ${g * h} : ${g} = ${h}\\)` }),
      zahlSchritt({ id: 'v', titel: 'Verdoppeln', frage: 'Die Höhe wird verdoppelt, die Grundseite bleibt. Wie groß ist die neue Fläche in cm²?', felder: [{ label: 'A_{\\text{neu}} =', soll: 2 * g * h }], tipps: ['Verdoppelt man eine Größe im Produkt, verdoppelt sich die Fläche.'], loesung: `\\(${g} \\cdot ${2 * h} = ${2 * g * h}\\)` }),
    ] });
  }
  const a = zufall(8, 16), c = zufall(2, 6), h = zufall(2, 8), A = ((a + c) * h) / 2;
  const hh = Number.isInteger(A) ? h : h + 1, AA = ((a + c) * hh) / 2;
  return folge({ text: `Ein Trapez hat die Fläche \\(A = ${AA}\\) cm², die parallelen Seiten \\(a = ${a}\\) cm und \\(c = ${c}\\) cm.`, tex: 'A = \\frac{a + c}{2} \\cdot h', schritte: [
    zahlSchritt({ id: 'm', titel: 'Mittellinie', frage: 'Berechne die Mittellinie in cm.', felder: [{ label: 'm =', soll: (a + c) / 2 }], tipps: ['\\(m = \\frac{a+c}{2}\\)'], loesung: `\\(\\frac{${a}+${c}}{2} = ${(a + c) / 2}\\)` }),
    zahlSchritt({ id: 'h', titel: 'Höhe', frage: 'Wie hoch ist das Trapez in cm?', felder: [{ label: 'h =', soll: hh }], tipps: ['\\(h = A : m\\)'], loesung: `\\(h = ${AA} : ${(a + c) / 2} = ${hh}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'parallelogramm', titel: 'Parallelogramm' },
  { id: 'trapez', titel: 'Trapez' },
  { id: 'rueckwaerts', titel: 'Höhe oder Seite gesucht' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { parallelogramm: 'leicht', trapez: 'mittel', rueckwaerts: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
