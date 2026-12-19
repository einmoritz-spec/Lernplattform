// Trainer: Kreis – Umfang, Fläche, Kreisausschnitt, Kreisring

import { wahl, zufall, mischen, dezTex, artZweig } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Kreis';
export const stufen = ['leicht', 'mittel', 'schwer'];

const P = Math.PI, t = (v) => dezTex(v, 2);

const LEICHT = [
  () => { const r = zufall(2, 15); return zahlTeil({ titel: 'Umfang', frage: `Ein Kreis hat den Radius ${r} cm.`, tex: 'u', einheit: '\\text{ cm}', soll: 2 * P * r, runden: true, tipps: ['\\(u = 2\\pi r\\)'], loesung: `u = 2\\pi \\cdot ${r} \\approx ${t(2 * P * r)}\\text{ cm}`, falsch: [{ wert: P * r * r, hinweis: 'Das ist die Fläche. Umfang: \\(2\\pi r\\).' }] }); },
  () => { const r = zufall(2, 15); return zahlTeil({ titel: 'Fläche', frage: `Ein Kreis hat den Radius ${r} cm.`, tex: 'A', einheit: '\\text{ cm}^2', soll: P * r * r, runden: true, tipps: ['\\(A = \\pi r^2\\)'], loesung: `A = \\pi \\cdot ${r}^2 \\approx ${t(P * r * r)}\\text{ cm}^2`, falsch: [{ wert: 2 * P * r, hinweis: 'Das ist der Umfang. Fläche: \\(\\pi r^2\\).' }] }); },
  () => { const d = 2 * zufall(2, 12); return zahlTeil({ titel: 'Fläche aus Durchmesser', frage: `Ein runder Tisch hat einen Durchmesser von ${d} dm.`, tex: 'A', einheit: '\\text{ dm}^2', soll: P * (d / 2) ** 2, runden: true, tipps: ['Erst den Radius: \\(r = \\frac{d}{2}\\).'], loesung: `A = \\pi \\cdot ${d / 2}^2 \\approx ${t(P * (d / 2) ** 2)}\\text{ dm}^2`, falsch: [{ wert: P * d * d, hinweis: 'Radius, nicht Durchmesser einsetzen.' }] }); },
  () => { const u = zufall(20, 90); return zahlTeil({ titel: 'Radius aus Umfang', frage: `Ein Kreis hat den Umfang ${u} cm.`, tex: 'r', einheit: '\\text{ cm}', soll: u / (2 * P), runden: true, tipps: ['\\(u = 2\\pi r\\) nach \\(r\\) umstellen.'], loesung: `r = \\frac{${u}}{2\\pi} \\approx ${t(u / (2 * P))}\\text{ cm}` }); },
];

const MITTEL = [
  () => { const A = zufall(30, 300); return zahlTeil({ titel: 'Radius aus Fläche', frage: `Ein Kreis hat den Flächeninhalt ${A} cm².`, tex: 'r', einheit: '\\text{ cm}', soll: Math.sqrt(A / P), runden: true, tipps: ['\\(r = \\sqrt{\\frac{A}{\\pi}}\\)'], loesung: `r = \\sqrt{\\frac{${A}}{\\pi}} \\approx ${t(Math.sqrt(A / P))}\\text{ cm}`, falsch: [{ wert: A / P, hinweis: 'Noch die Wurzel ziehen.' }] }); },
  () => { const r = zufall(3, 12), a = wahl([30, 45, 60, 72, 90, 120, 135]); const b = (a / 360) * 2 * P * r; return zahlTeil({ titel: 'Kreisbogen', frage: `Ein Kreisausschnitt hat den Radius ${r} cm und den Mittelpunktswinkel ${a}°.`, tex: 'b', einheit: '\\text{ cm}', soll: b, runden: true, tipps: ['\\(b = \\frac{\\alpha}{360^\\circ} \\cdot 2\\pi r\\)'], loesung: `b = \\frac{${a}}{360} \\cdot 2\\pi \\cdot ${r} \\approx ${t(b)}\\text{ cm}` }); },
  () => { const r = zufall(3, 12), a = wahl([30, 45, 60, 72, 90, 120, 135]); const A = (a / 360) * P * r * r; return zahlTeil({ titel: 'Kreisausschnitt', frage: `Ein Tortenstück hat den Radius ${r} cm und den Winkel ${a}°.`, tex: 'A', einheit: '\\text{ cm}^2', soll: A, runden: true, tipps: ['\\(A = \\frac{\\alpha}{360^\\circ} \\cdot \\pi r^2\\)'], loesung: `A = \\frac{${a}}{360} \\cdot \\pi \\cdot ${r}^2 \\approx ${t(A)}\\text{ cm}^2` }); },
  () => { const ra = zufall(5, 12), ri = zufall(2, ra - 1); const A = P * (ra * ra - ri * ri); return zahlTeil({ titel: 'Kreisring', frage: `Ein Kreisring hat den Außenradius ${ra} cm und den Innenradius ${ri} cm.`, tex: 'A', einheit: '\\text{ cm}^2', soll: A, runden: true, tipps: ['Große Kreisfläche minus kleine.'], loesung: `A = \\pi(${ra}^2 - ${ri}^2) \\approx ${t(A)}\\text{ cm}^2`, falsch: [{ wert: P * (ra - ri) ** 2, hinweis: 'Erst quadrieren, dann subtrahieren.' }] }); },
];

const SCHWER = [
  () => { const r = zufall(30, 45); const km = (1000 * 100) / (2 * P * r); return zahlTeil({ titel: 'Fahrradreifen', frage: `Ein Fahrradreifen hat einen Radius von ${r} cm. Wie viele Umdrehungen macht er auf 1 km?`, tex: 'n', soll: km, runden: true, tipps: ['1 km = 100 000 cm; Strecke durch Umfang teilen.'], loesung: `n = \\frac{100\\,000}{2\\pi \\cdot ${r}} \\approx ${t(km)}` }); },
  () => { const a = zufall(4, 12); const A = a * a - P * (a / 2) ** 2; return zahlTeil({ titel: 'Restfläche', frage: `Aus einem Quadrat mit der Seitenlänge ${a} cm wird der größtmögliche Kreis ausgeschnitten. Wie groß ist die Restfläche?`, tex: 'A', einheit: '\\text{ cm}^2', soll: A, runden: true, tipps: ['Der Kreis hat den Durchmesser \\(a\\).'], loesung: `A = ${a}^2 - \\pi \\cdot ${a / 2}^2 \\approx ${t(A)}\\text{ cm}^2` }); },
  () => { const r = zufall(3, 10), b = zufall(3, 15); const a = (b / (2 * P * r)) * 360; return zahlTeil({ titel: 'Winkel aus Bogen', frage: `Ein Kreisbogen ist ${b} cm lang, der Radius beträgt ${r} cm. Wie groß ist der Mittelpunktswinkel?`, tex: '\\alpha', einheit: '^\\circ', soll: a, runden: true, tipps: ['\\(\\alpha = \\frac{b}{2\\pi r} \\cdot 360^\\circ\\)'], loesung: `\\alpha = \\frac{${b}}{2\\pi \\cdot ${r}} \\cdot 360^\\circ \\approx ${t(a)}^\\circ` }); },
  () => { const k = wahl([2, 3]); return zahlTeil({ titel: 'Radius vervielfachen', frage: `Der Radius eines Kreises wird ver${k === 2 ? 'doppelt' : 'dreifacht'}. Um welchen Faktor wächst die Fläche?`, tex: '\\text{Faktor}', soll: k * k, tipps: ['\\(\\pi (kr)^2 = k^2 \\cdot \\pi r^2\\)'], loesung: `${k}^2 = ${k * k}`, falsch: [{ wert: k, hinweis: 'Der Radius geht quadratisch in die Fläche ein.' }] }); },
];

function neueAufgabeStufe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  return teilAufgabe('Berechne (auf zwei Nachkommastellen).', mischen(vorrat).map((g) => g()));
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'grundlagen', titel: 'Umfang und Fläche' },
  { id: 'teile', titel: 'Kreisring, Ausschnitt, Bogen' },
  { id: 'anwendung', titel: 'Anwendungen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { grundlagen: 'leicht', teile: 'mittel', anwendung: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
