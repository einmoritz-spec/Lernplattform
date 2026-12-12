// Trainer: Körper und Netze (Klasse 5/6) – Ecken, Kanten, Flächen, Oberfläche, Volumen

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Körper und Netze';
export const stufen = ['leicht', 'mittel', 'schwer'];

const KOERPER = [
  { n: 'Würfel', e: 8, k: 12, f: 6 }, { n: 'Quader', e: 8, k: 12, f: 6 }, { n: 'dreiseitiges Prisma', e: 6, k: 9, f: 5 }, { n: 'quadratische Pyramide', e: 5, k: 8, f: 5 }, { n: 'dreiseitige Pyramide', e: 4, k: 6, f: 4 },
];

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const q = wahl(KOERPER);
    return folge({ text: `Ein ${q.n}.`.replace('Ein dreiseitiges', 'Ein dreiseitiges').replace('Ein quadratische', 'Eine quadratische').replace('Ein dreiseitige Pyramide', 'Eine dreiseitige Pyramide'), tex: null, schritte: [
      zahlSchritt({ id: 'f', titel: 'Flächen', frage: 'Wie viele Flächen hat der Körper?', felder: [{ label: 'Flächen =', soll: q.f }], tipps: ['Seitenflächen und Grundfläche zählen.'], loesung: `\\(${q.f}\\)` }),
      zahlSchritt({ id: 'k', titel: 'Kanten und Ecken', frage: 'Wie viele Kanten und wie viele Ecken hat er?', felder: [{ label: 'Kanten =', soll: q.k }, { label: 'Ecken =', soll: q.e }], tipps: ['Eulersche Formel zur Kontrolle: \\(\\text{Ecken} + \\text{Flächen} - \\text{Kanten} = 2\\).'], loesung: `\\(${q.k}\\) Kanten, \\(${q.e}\\) Ecken` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = zufall(2, 9);
    return folge({ text: `Ein Würfel hat die Kantenlänge \\(a = ${a}\\,\\text{cm}\\).`, tex: null, schritte: [
      zahlSchritt({ id: 'g', titel: 'Kantenlänge gesamt', frage: 'Wie lang sind alle Kanten zusammen?', felder: [{ label: 'Summe =', soll: 12 * a, nach: '\\text{ cm}' }], tipps: ['Ein Würfel hat 12 gleich lange Kanten.'], loesung: `\\(12 \\cdot ${a} = ${12 * a}\\,\\text{cm}\\)` }),
      zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Wie groß ist die Oberfläche (Netz)?', felder: [{ label: 'O =', soll: 6 * a * a, nach: '\\text{ cm}^2' }], tipps: ['Das Netz besteht aus 6 Quadraten.'], loesung: `\\(6 \\cdot ${a}^2 = ${6 * a * a}\\,\\text{cm}^2\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Wie groß ist das Volumen?', felder: [{ label: 'V =', soll: a ** 3, nach: '\\text{ cm}^3' }], tipps: ['\\(V = a \\cdot a \\cdot a\\)'], loesung: `\\(${a}^3 = ${a ** 3}\\,\\text{cm}^3\\)` }),
    ] });
  }
  const [a, b, c] = [zufall(2, 8), zufall(2, 8), zufall(2, 8)];
  return folge({ text: `Ein Quader hat die Kanten \\(a = ${a}\\,\\text{cm}\\), \\(b = ${b}\\,\\text{cm}\\), \\(c = ${c}\\,\\text{cm}\\).`, tex: null, schritte: [
    zahlSchritt({ id: 'f', titel: 'Teilflächen', frage: 'Berechne die drei verschiedenen Rechtecke des Netzes: \\(a \\cdot b\\), \\(a \\cdot c\\), \\(b \\cdot c\\).', felder: [{ label: 'a·b =', soll: a * b }, { label: 'a·c =', soll: a * c }, { label: 'b·c =', soll: b * c }], tipps: ['Je zwei gegenüberliegende Flächen sind gleich groß.'], loesung: `\\(${a * b},\\ ${a * c},\\ ${b * c}\\ \\text{cm}^2\\)` }),
    zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Berechne die Oberfläche.', felder: [{ label: 'O =', soll: 2 * (a * b + a * c + b * c), nach: '\\text{ cm}^2' }], tipps: ['\\(O = 2 \\cdot (ab + ac + bc)\\)'], loesung: `\\(2 \\cdot (${a * b} + ${a * c} + ${b * c}) = ${2 * (a * b + a * c + b * c)}\\,\\text{cm}^2\\)` }),
    zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Berechne das Volumen.', felder: [{ label: 'V =', soll: a * b * c, nach: '\\text{ cm}^3' }], tipps: ['\\(V = a \\cdot b \\cdot c\\)'], loesung: `\\(${a * b * c}\\,\\text{cm}^3\\)` }),
  ] });
}
