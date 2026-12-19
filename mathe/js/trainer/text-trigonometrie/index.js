// Textaufgaben: Trigonometrie im Gelände

import { zahlSchritt as Z, wahl, zufall, zt, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];
const rad = (g) => (g * Math.PI) / 180, grad = (r) => (r * 180) / Math.PI;

function turm() {
  const e = wahl([30, 40, 50, 60]), w = wahl([28, 35, 42, 50]), a = wahl([1.6, 1.7]);
  const h = e * Math.tan(rad(w)) + a;
  return { text: `Von einem Punkt ${e} m vor einem Turm sieht man die Turmspitze unter einem Höhenwinkel von ${w}°. Die Augenhöhe beträgt ${zt(a).replace('{,}', ',')} m.`,
    teile: [Z({ titel: 'Turmhöhe', frage: 'Wie hoch ist der Turm? (zwei Nachkommastellen)', felder: [{ label: 'h \\approx', soll: h, nach: '\\text{ m}' }],
      tipps: ['Gegenkathete gesucht, Ankathete bekannt → Tangens.', 'Augenhöhe addieren!'], loesung: `\\(h = ${e} \\cdot \\tan(${w}°) + ${zt(a)} \\approx ${zt(h)}\\text{ m}\\)`,
      falsch: [{ werte: [h - a], hinweis: 'Fast – die Augenhöhe fehlt noch.' }] })] };
}

function rampe() {
  const hh = wahl([0.3, 0.45, 0.6]), l = wahl([4, 5, 6]), p = (hh / Math.sqrt(l * l - hh * hh)) * 100;
  const w = grad(Math.asin(hh / l));
  return { text: `Eine ${l} m lange Rampe überwindet einen Höhenunterschied von ${zt(hh).replace('{,}', ',')} m.`,
    teile: [
      Z({ titel: 'Steigungswinkel', frage: 'Wie groß ist der Steigungswinkel? (zwei Nachkommastellen)', felder: [{ label: '\\alpha \\approx', soll: w, nach: '°' }], tipps: ['Die Rampe ist die Hypotenuse → Sinus.'], loesung: `\\(\\sin\\alpha = \\tfrac{${zt(hh)}}{${l}} \\Rightarrow \\alpha \\approx ${zt(w)}°\\)` }),
      Z({ titel: 'Steigung in Prozent', frage: 'Wie groß ist die Steigung in Prozent? (zwei Nachkommastellen)', felder: [{ label: 'p \\approx', soll: p, nach: '\\,\\%' }], tipps: ['Steigung = Höhe / waagerechte Strecke = \\(\\tan\\alpha\\).'], loesung: `\\(p = \\tan(\\alpha) \\cdot 100\\,\\% \\approx ${zt(p)}\\,\\%\\)` }),
    ] };
}

function see() {
  const a = wahl([300, 400, 500]), b = wahl([250, 350, 450]), g = wahl([55, 65, 75, 110]);
  const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad(g)));
  return { text: `Um die Breite eines Sees zu bestimmen, misst man von einem Punkt \\(C\\) aus die Entfernungen zu den Uferpunkten \\(A\\) und \\(B\\): ${a} m und ${b} m. Der Winkel bei \\(C\\) beträgt ${g}°.`,
    teile: [Z({ titel: 'Entfernung AB', frage: 'Wie weit sind \\(A\\) und \\(B\\) voneinander entfernt? (zwei Nachkommastellen)', felder: [{ label: '\\overline{AB} \\approx', soll: c, nach: '\\text{ m}' }],
      tipps: ['Zwei Seiten und der eingeschlossene Winkel → Kosinussatz.'], loesung: `\\(c^2 = ${a}^2 + ${b}^2 - 2 \\cdot ${a} \\cdot ${b} \\cdot \\cos(${g}°) \\Rightarrow c \\approx ${zt(c)}\\text{ m}\\)` })] };
}

function leiter() {
  const l = wahl([5, 6, 7]), w = wahl([65, 70, 75]);
  return { text: `Eine ${l} m lange Leiter lehnt an einer Wand und bildet mit dem Boden einen Winkel von ${w}°.`,
    teile: [
      Z({ titel: 'Höhe an der Wand', frage: 'Wie hoch reicht die Leiter? (zwei Nachkommastellen)', felder: [{ label: 'h \\approx', soll: l * Math.sin(rad(w)), nach: '\\text{ m}' }], tipps: ['Gegenkathete zu \\(\\alpha\\), Hypotenuse bekannt → Sinus.'], loesung: `\\(h = ${l} \\sin(${w}°) \\approx ${zt(l * Math.sin(rad(w)))}\\text{ m}\\)` }),
      Z({ titel: 'Abstand zur Wand', frage: 'Wie weit steht der Fuß von der Wand entfernt? (zwei Nachkommastellen)', felder: [{ label: 'a \\approx', soll: l * Math.cos(rad(w)), nach: '\\text{ m}' }], tipps: ['Ankathete → Kosinus.'], loesung: `\\(a = ${l} \\cos(${w}°) \\approx ${zt(l * Math.cos(rad(w)))}\\text{ m}\\)` }),
    ] };
}

const VORLAGEN = { leicht: [leiter, turm], mittel: [turm, rampe, leiter], schwer: [see, rampe, turm] };
const KARTE = artenAusKarte([{ id: 'turm', titel: 'Höhe bestimmen', g: turm }, { id: 'steigung', titel: 'Steigung und Rampe', g: rampe }, { id: 'leiter', titel: 'Leiter', g: leiter }, { id: 'entfernung', titel: 'Entfernung über einen See', g: see }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;
