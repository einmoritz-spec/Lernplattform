// Trainer: Körperberechnung (Volumen und Oberfläche)

import { wahl, zufall, mischen, dezTex, artZweig } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Körperberechnung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const P = Math.PI;
const t = (v) => dezTex(v, 2);

const LEICHT = [
  () => { const a = zufall(2, 12), b = zufall(2, 9), c = zufall(2, 8); return zahlTeil({ titel: 'Quader – Volumen', frage: `Ein Quader hat die Kanten ${a} cm, ${b} cm und ${c} cm.`, tex: 'V', einheit: '\\text{ cm}^3', soll: a * b * c, tipps: ['\\(V = a \\cdot b \\cdot c\\)'], loesung: `V = ${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}\\text{ cm}^3` }); },
  () => { const a = zufall(2, 10), b = zufall(2, 8), c = zufall(2, 8); const O = 2 * (a * b + a * c + b * c); return zahlTeil({ titel: 'Quader – Oberfläche', frage: `Ein Quader hat die Kanten ${a} cm, ${b} cm und ${c} cm.`, tex: 'O', einheit: '\\text{ cm}^2', soll: O, tipps: ['\\(O = 2(ab + ac + bc)\\) – sechs Flächen, je zwei gleich.'], loesung: `O = 2(${a * b} + ${a * c} + ${b * c}) = ${O}\\text{ cm}^2`, falsch: [{ wert: O / 2, hinweis: 'Jede Fläche kommt zweimal vor.' }] }); },
  () => { const r = zufall(2, 8), h = zufall(3, 15); const V = P * r * r * h; return zahlTeil({ titel: 'Zylinder – Volumen', frage: `Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm.`, tex: 'V', einheit: '\\text{ cm}^3', soll: V, runden: true, tipps: ['\\(V = \\pi r^2 h\\)'], loesung: `V = \\pi \\cdot ${r}^2 \\cdot ${h} \\approx ${t(V)}\\text{ cm}^3`, falsch: [{ wert: P * 2 * r * h, hinweis: 'Radius quadrieren: \\(r^2\\), nicht \\(2r\\).' }, { wert: P * (2 * r) ** 2 * h, hinweis: 'Radius, nicht Durchmesser.' }] }); },
  () => { const a = zufall(2, 9); return zahlTeil({ titel: 'Würfel – Volumen', frage: `Ein Würfel hat die Kantenlänge ${a} cm.`, tex: 'V', einheit: '\\text{ cm}^3', soll: a ** 3, tipps: ['\\(V = a^3\\)'], loesung: `V = ${a}^3 = ${a ** 3}\\text{ cm}^3`, falsch: [{ wert: 3 * a, hinweis: '\\(a^3 = a \\cdot a \\cdot a\\), nicht \\(3a\\).' }] }); },
];

const MITTEL = [
  () => { const r = zufall(2, 8), h = zufall(3, 15); const O = 2 * P * r * r + 2 * P * r * h; return zahlTeil({ titel: 'Zylinder – Oberfläche', frage: `Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm.`, tex: 'O', einheit: '\\text{ cm}^2', soll: O, runden: true, tipps: ['\\(O = 2\\pi r^2 + 2\\pi r h\\) – Boden, Deckel und Mantel.'], loesung: `O = 2\\pi \\cdot ${r}^2 + 2\\pi \\cdot ${r} \\cdot ${h} \\approx ${t(O)}\\text{ cm}^2`, falsch: [{ wert: 2 * P * r * h, hinweis: 'Das ist nur der Mantel – Boden und Deckel fehlen.' }] }); },
  () => { const g = zufall(3, 10), hg = zufall(2, 8), h = zufall(4, 15); const V = (g * hg) / 2 * h; return zahlTeil({ titel: 'Dreiecksprisma – Volumen', frage: `Die Grundfläche eines Prismas ist ein Dreieck mit Grundseite ${g} cm und Höhe ${hg} cm. Das Prisma ist ${h} cm hoch.`, tex: 'V', einheit: '\\text{ cm}^3', soll: V, tol: 0.006, tipps: ['\\(V = G \\cdot h\\) mit \\(G = \\frac{1}{2} g \\cdot h_g\\)'], loesung: `V = \\frac{${g} \\cdot ${hg}}{2} \\cdot ${h} = ${t(V)}\\text{ cm}^3`, falsch: [{ wert: g * hg * h, hinweis: 'Die Dreiecksfläche ist nur halb so groß wie das Rechteck.' }] }); },
  () => { const a = zufall(3, 10), h = zufall(4, 12); const V = (a * a * h) / 3; return zahlTeil({ titel: 'Pyramide – Volumen', frage: `Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm.`, tex: 'V', einheit: '\\text{ cm}^3', soll: V, runden: true, tipps: ['\\(V = \\frac{1}{3} G \\cdot h\\)'], loesung: `V = \\frac{1}{3} \\cdot ${a}^2 \\cdot ${h} \\approx ${t(V)}\\text{ cm}^3`, falsch: [{ wert: a * a * h, hinweis: 'Bei Pyramiden kommt der Faktor \\(\\frac{1}{3}\\) dazu.' }] }); },
  () => { const r = zufall(2, 6), h = zufall(4, 12); const V = (P * r * r * h) / 3; return zahlTeil({ titel: 'Kegel – Volumen', frage: `Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm.`, tex: 'V', einheit: '\\text{ cm}^3', soll: V, runden: true, tipps: ['\\(V = \\frac{1}{3}\\pi r^2 h\\)'], loesung: `V = \\frac{1}{3}\\pi \\cdot ${r}^2 \\cdot ${h} \\approx ${t(V)}\\text{ cm}^3` }); },
];

const SCHWER = [
  () => { const r = zufall(3, 8), h = zufall(4, 12); const s = Math.hypot(r, h), O = P * r * r + P * r * s; return zahlTeil({ titel: 'Kegel – Oberfläche', frage: `Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Berechne die Oberfläche (erst die Mantellinie \\(s\\) mit Pythagoras).`, tex: 'O', einheit: '\\text{ cm}^2', soll: O, runden: true, tipps: ['\\(s = \\sqrt{r^2 + h^2}\\)', '\\(O = \\pi r^2 + \\pi r s\\)'], loesung: `s = \\sqrt{${r}^2 + ${h}^2} \\approx ${t(s)},\\ O = \\pi r^2 + \\pi r s \\approx ${t(O)}\\text{ cm}^2`, falsch: [{ wert: P * r * r + P * r * h, hinweis: 'Für den Mantel brauchst du die Mantellinie \\(s\\), nicht die Höhe.' }] }); },
  () => { const r = zufall(2, 9); const V = (4 / 3) * P * r ** 3; return zahlTeil({ titel: 'Kugel – Volumen', frage: `Eine Kugel hat den Radius ${r} cm.`, tex: 'V', einheit: '\\text{ cm}^3', soll: V, runden: true, tipps: ['\\(V = \\frac{4}{3}\\pi r^3\\)'], loesung: `V = \\frac{4}{3}\\pi \\cdot ${r}^3 \\approx ${t(V)}\\text{ cm}^3` }); },
  () => { const dd = wahl([6, 10, 12, 20]); const O = 4 * P * (dd / 2) ** 2; return zahlTeil({ titel: 'Kugel – Oberfläche', frage: `Ein Ball hat einen Durchmesser von ${dd} cm.`, tex: 'O', einheit: '\\text{ cm}^2', soll: O, runden: true, tipps: ['\\(O = 4\\pi r^2\\) – Radius ist der halbe Durchmesser.'], loesung: `O = 4\\pi \\cdot ${dd / 2}^2 \\approx ${t(O)}\\text{ cm}^2`, falsch: [{ wert: 4 * P * dd * dd, hinweis: 'Radius, nicht Durchmesser einsetzen.' }] }); },
  () => { const a = wahl([6, 8, 10]), s = wahl([9, 10, 12]); const h = Math.sqrt(s * s - (a * a) / 2); const V = (a * a * h) / 3; return zahlTeil({ titel: 'Pyramide aus Seitenkante', frage: `Eine quadratische Pyramide hat die Grundkante ${a} cm und die Seitenkante ${s} cm. Berechne ihr Volumen.`, tex: 'V', einheit: '\\text{ cm}^3', soll: V, runden: true, tipps: ['Höhe über die halbe Diagonale: \\(h = \\sqrt{s^2 - \\left(\\frac{d}{2}\\right)^2}\\), \\(d = a\\sqrt{2}\\).', '\\(V = \\frac{1}{3} a^2 h\\)'], loesung: `h = \\sqrt{${s}^2 - \\frac{${a}^2}{2}} \\approx ${t(h)},\\ V \\approx ${t(V)}\\text{ cm}^3` }); },
  () => { const V0 = wahl([1, 1.5, 2]) * 1000, r = wahl([4, 5, 6]); const h = V0 / (P * r * r); return zahlTeil({ titel: 'Dose – Höhe gesucht', frage: `Eine zylinderförmige Dose mit Radius ${r} cm soll ${V0 / 1000 === 1 ? '1 Liter' : `${String(V0 / 1000).replace('.', ',')} Liter`} fassen. Wie hoch muss sie sein? (1 l = 1000 cm³)`, tex: 'h', einheit: '\\text{ cm}', soll: h, runden: true, tipps: ['\\(V = \\pi r^2 h\\) nach \\(h\\) umstellen.'], loesung: `h = \\frac{${V0}}{\\pi \\cdot ${r}^2} \\approx ${t(h)}\\text{ cm}` }); },
];

function neueAufgabeStufe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const teile = mischen(vorrat).slice(0, 4).map((g) => g());
  return teilAufgabe('Berechne (gerundet auf zwei Nachkommastellen).', teile);
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'prismen', titel: 'Würfel, Quader, Zylinder' },
  { id: 'spitz', titel: 'Prisma, Pyramide, Kegel' },
  { id: 'kugel', titel: 'Kugel, Kegeloberfläche, rückwärts' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { prismen: 'leicht', spitz: 'mittel', kugel: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
