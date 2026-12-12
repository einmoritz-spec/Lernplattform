// Trainer: Kathetensatz und Höhensatz im rechtwinkligen Dreieck

import { wahl, zufall } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Kathetensatz und Höhensatz';
export const stufen = ['leicht', 'mittel', 'schwer'];

const L = (p, q, farbe, br = 2) => ({ punkte: [p, q], farbe, fuellen: false, breite: br });
const DUNKEL = '#0f172a', GRAU = '#64748b';

// Dreieck ABC, rechter Winkel bei C, Hypotenuse AB = c = p + q, Höhe CH = h
function bild(p, q, h, stufeBeschr) {
  const A = [0, 0], B = [p + q, 0], Hf = [q, 0], C = [q, h];
  const t = (s, P, dx, dy, farbe = DUNKEL) => ({ x: P[0] + dx, y: P[1] + dy, text: s, farbe });
  const s = Math.max(p + q, h) * 0.07;
  return {
    raster: false, funktionen: [],
    polygone: [L(A, B, DUNKEL), L(B, C, DUNKEL), L(C, A, DUNKEL), L(C, Hf, FARBEN[1], 2.5), L([q - s, 0], [q - s, s], GRAU, 1.2), L([q - s, s], [q, s], GRAU, 1.2)],
    texte: [t('A', A, -s * 1.4, -s * 1.4), t('B', B, s * 0.8, -s * 1.4), t('C', C, 0, s * 1.6), t('H', Hf, 0, -s * 1.8), t('q', [q / 2, 0], 0, -s * 1.8, FARBEN[2]), t('p', [q + p / 2, 0], 0, -s * 1.8, FARBEN[0]), t('h', Hf, s * 1.2, h / 2, FARBEN[1])],
    punkte: [A, B, C, Hf].map(([x, y]) => ({ x, y, farbe: DUNKEL, r: 3.5 })),
    mitte: { x: (p + q) / 2, y: h / 2 }, einheiten: { x: (p + q) * 1.3 + 2, y: Math.max(h * 1.4 + 2, (p + q) * 0.9) },
  };
}

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    // p = m s², q = m t² → h = m s t (Höhensatz)
    const [s, t] = wahl([[1, 2], [1, 3], [2, 3], [1, 4], [2, 4]]), m = wahl([1, 1, 2, 3]);
    const p = m * s * s, q = m * t * t, h = m * s * t;
    return folge({ text: 'Im rechtwinkligen Dreieck \\(ABC\\) teilt die Höhe \\(h\\) die Hypotenuse in \\(p\\) und \\(q\\).', tex: `p = ${p},\\quad q = ${q}`, grafik: bild(p, q, h), schritte: [
      zahlSchritt({ id: 'h', titel: 'Höhensatz', frage: 'Berechne die Höhe \\(h\\) mit dem Höhensatz.', felder: [{ label: 'h =', soll: h }], tipps: ['Höhensatz: \\(h^2 = p \\cdot q\\)'], loesung: `\\(h^2 = ${p} \\cdot ${q} = ${p * q} \\Rightarrow h = ${h}\\)` }),
      zahlSchritt({ id: 'c', titel: 'Hypotenuse', frage: 'Wie lang ist die Hypotenuse \\(c\\)?', felder: [{ label: 'c =', soll: p + q }], tipps: ['\\(c = p + q\\)'], loesung: `\\(c = ${p} + ${q} = ${p + q}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    // c und p gegeben: a² = c·p (Kathetensatz)
    const c0 = wahl([4, 8, 9, 12, 16, 18, 20, 25]);
    const sf = (() => { let s = c0, f = 1; for (let k = 2; k * k <= c0; k++) while (s % (k * k) === 0) { s /= k * k; f *= k; } return { s, m: f }; })();
    const kmax = Math.floor(Math.sqrt((c0 - 1) / sf.s));
    const k = zufall(1, Math.max(1, kmax)), p = sf.s * k * k, q = c0 - p, a = sf.s * sf.m * k;
    return folge({ text: 'Im rechtwinkligen Dreieck \\(ABC\\) (rechter Winkel bei \\(C\\)) teilt die Höhe die Hypotenuse \\(c\\) in die Abschnitte \\(p\\) (neben \\(B\\)) und \\(q\\).', tex: `c = ${c0},\\quad p = ${p}`, grafik: bild(p, q, Math.sqrt(p * q)), schritte: [
      zahlSchritt({ id: 'q', titel: 'Hypotenusenabschnitt', frage: 'Berechne \\(q\\).', felder: [{ label: 'q =', soll: q }], tipps: ['\\(c = p + q\\)'], loesung: `\\(q = ${c0} - ${p} = ${q}\\)` }),
      zahlSchritt({ id: 'a', titel: 'Kathetensatz', frage: 'Berechne die Kathete \\(a = BC\\).', felder: [{ label: 'a =', soll: a }], tipps: ['Kathetensatz: \\(a^2 = c \\cdot p\\)'], loesung: `\\(a^2 = ${c0} \\cdot ${p} = ${c0 * p} \\Rightarrow a = ${a}\\)` }),
    ] });
  }
  // schwer: aus einer Kathete und c alle Größen; Dreiecke (15|20|25)·k
  const k = wahl([1, 2]), a = 15 * k, b = 20 * k, c = 25 * k, p = 9 * k, q = 16 * k, h = 12 * k;
  const tausch = Math.random() < 0.5, gA = tausch ? b : a, pa = tausch ? q : p;
  return folge({ text: `Im rechtwinkligen Dreieck \\(ABC\\) ist eine Kathete \\(${tausch ? 'b' : 'a'} = ${gA}\\) und die Hypotenuse \\(c = ${c}\\) gegeben.`, tex: '', grafik: bild(p, q, h), schritte: [
    zahlSchritt({ id: 'p', titel: 'Hypotenusenabschnitt', frage: `Berechne den Abschnitt \\(${tausch ? 'q' : 'p'}\\) unter der Kathete \\(${tausch ? 'b' : 'a'}\\).`, felder: [{ label: `${tausch ? 'q' : 'p'} =`, soll: pa }], tipps: [`Kathetensatz: \\(${tausch ? 'b' : 'a'}^2 = c \\cdot ${tausch ? 'q' : 'p'}\\)`], loesung: `\\(${tausch ? 'q' : 'p'} = \\frac{${gA}^2}{${c}} = ${pa}\\)` }),
    zahlSchritt({ id: 'h', titel: 'Höhe', frage: 'Berechne die Höhe \\(h\\) auf der Hypotenuse.', felder: [{ label: 'h =', soll: h }], tipps: ['Zweiten Abschnitt \\(c - \\text{Abschnitt}\\) bestimmen, dann Höhensatz \\(h^2 = p \\cdot q\\).'], loesung: `\\(h^2 = ${p} \\cdot ${q} = ${p * q} \\Rightarrow h = ${h}\\)` }),
    zahlSchritt({ id: 'k', titel: 'Zweite Kathete', frage: `Berechne die andere Kathete \\(${tausch ? 'a' : 'b'}\\).`, felder: [{ label: `${tausch ? 'a' : 'b'} =`, soll: tausch ? a : b }], tipps: ['Satz des Pythagoras oder Kathetensatz mit dem anderen Abschnitt.'], loesung: `\\(${tausch ? 'a' : 'b'} = ${tausch ? a : b}\\)` }),
  ] });
}
