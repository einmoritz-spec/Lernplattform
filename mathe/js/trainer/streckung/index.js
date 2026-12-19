// Trainer: Zentrische Streckung – Bildpunkte, Streckfaktor, Längen und Flächen

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Zentrische Streckung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const DUNKEL = '#0f172a';
const L = (p, q, farbe, br = 2, strich) => ({ punkte: [p, q], farbe, fuellen: false, breite: br, ...(strich ? { strich } : {}) });
const kz = (v) => String(v).replace('.', ',').replace('-', '-');
const K = (v) => (v < 0 ? `(${kz(v)})` : kz(v));

function bild(Z, P, k, bildGez) {
  const Q = P.map((p) => [Z[0] + k * (p[0] - Z[0]), Z[1] + k * (p[1] - Z[1])]);
  const nm = (s, p, dx, dy, f = DUNKEL) => ({ x: p[0] + dx, y: p[1] + dy, text: s, farbe: f });
  const alle = [Z, ...P, ...Q];
  const xs = alle.map((p) => p[0]), ys = alle.map((p) => p[1]);
  const polys = [[...P, P[0]], ...(bildGez ? [[...Q, Q[0]]] : [])].map((pts, i) => ({ punkte: pts, farbe: FARBEN[i], fuellen: false, breite: 2.5 }));
  const strahlen = bildGez ? P.map((p, i) => L(Z, Q[i], '#94a3b8', 1, [4, 4])) : [];
  return {
    funktionen: [], polygone: [...strahlen, ...polys],
    texte: [nm('Z', Z, -0.5, -0.6), ...P.map((p, i) => nm('ABC'[i], p, 0.25, 0.5, FARBEN[0])), ...(bildGez ? Q.map((p, i) => nm(`${'ABC'[i]}'`, p, 0.3, 0.5, FARBEN[1])) : [])],
    punkte: [{ x: Z[0], y: Z[1], farbe: DUNKEL, r: 5 }, ...P.map(([x, y]) => ({ x, y, farbe: FARBEN[0], r: 4 })), ...(bildGez ? Q.map(([x, y]) => ({ x, y, farbe: FARBEN[1], r: 4 })) : [])],
    mitte: { x: (Math.min(...xs) + Math.max(...xs)) / 2 + (Math.max(...xs) - Math.min(...xs)) * 0.12, y: (Math.min(...ys) + Math.max(...ys)) / 2 },
    einheiten: { x: Math.max(10, (Math.max(...xs) - Math.min(...xs)) * 1.25 + 3), y: Math.max(10, (Math.max(...ys) - Math.min(...ys)) * 1.25 + 3) },
  };
}
const dreieck = () => { const a = [zufall(1, 3), zufall(1, 3)], b = [a[0] + zufall(2, 3), a[1] + zufall(0, 1)], c = [a[0] + zufall(0, 2), a[1] + zufall(2, 3)]; return [a, b, c]; };

function neueAufgabeStufe(stufe) {
  const Z = [0, 0];
  if (stufe === 'leicht') {
    const k = wahl([2, 3, 0.5, 1.5, -1, -2]), P = dreieck().map(([x, y]) => [x * 2, y * 2]), Q = P.map((p) => p.map((v) => k * v));
    const nach = (s) => zahlSchritt({ id: s, titel: `Bildpunkt ${s}'`, frage: `Berechne die Koordinaten von \\(${s}'\\).`, felder: [{ label: 'x =', soll: Q['ABC'.indexOf(s)][0] }, { label: 'y =', soll: Q['ABC'.indexOf(s)][1] }], tipps: [`Alle Koordinaten mit \\(k = ${kz(k)}\\) multiplizieren (Z ist der Ursprung).`], loesung: `\\(${s}'\\left(${kz(Q['ABC'.indexOf(s)][0])} \\mid ${kz(Q['ABC'.indexOf(s)][1])}\\right)\\)` });
    const a = folge({ text: `Das Dreieck \\(ABC\\) wird vom Zentrum \\(Z(0\\mid 0)\\) aus mit dem Faktor \\(k = ${kz(k)}\\) gestreckt.`, tex: P.map((p, i) => `${'ABC'[i]}(${p[0]} \\mid ${p[1]})`).join(',\\quad '), grafik: bild(Z, P, k, false), schritte: [nach('A'), nach('B')] });
    const gez = new Set(); a.nachSchritt = (sid) => { gez.add(sid); return bild(Z, P, k, gez.size >= 2); }; return a;
  }
  if (stufe === 'mittel') {
    const z = [zufall(-2, 2), zufall(-2, 2)], k = wahl([2, 3, 0.5, 1.5, -1, -2]), P = dreieck().map(([x, y]) => [x * 2, y * 2]);
    const Q = P.map((p) => [z[0] + k * (p[0] - z[0]), z[1] + k * (p[1] - z[1])]);
    return folge({ text: `Das Dreieck \\(ABC\\) wird vom Zentrum \\(Z(${z[0]} \\mid ${z[1]})\\) aus mit dem Faktor \\(k = ${kz(k)}\\) gestreckt.`, tex: P.map((p, i) => `${'ABC'[i]}(${p[0]} \\mid ${p[1]})`).join(',\\quad '), grafik: bild(z, P, k, false), schritte: [
      zahlSchritt({ id: 'v', titel: 'Vektor ZA', frage: 'Berechne den Vektor \\(\\overrightarrow{ZA}\\).', felder: [{ label: 'x =', soll: P[0][0] - z[0] }, { label: 'y =', soll: P[0][1] - z[1] }], tipps: ['\\(\\overrightarrow{ZA} = A - Z\\)'], loesung: `\\(\\overrightarrow{ZA} = \\begin{pmatrix} ${P[0][0] - z[0]} \\\\ ${P[0][1] - z[1]} \\end{pmatrix}\\)` }),
      zahlSchritt({ id: 'A', titel: "Bildpunkt A'", frage: "Berechne \\(A'\\) mit \\(\\overrightarrow{ZA'} = k \\cdot \\overrightarrow{ZA}\\).", felder: [{ label: 'x =', soll: Q[0][0] }, { label: 'y =', soll: Q[0][1] }], tipps: ["\\(A' = Z + k \\cdot \\overrightarrow{ZA}\\)"], loesung: `\\(A'(${kz(Q[0][0])} \\mid ${kz(Q[0][1])})\\)` }),
    ] });
  }
  // schwer: Streckfaktor, Längen, Flächen
  const k = wahl([2, 3, 0.5, 2.5, 1.5]), a = zufall(2, 6) * 2, F = zufall(2, 6) * 2 * 2;
  return folge({ text: `Ein Dreieck wird durch zentrische Streckung mit dem Faktor \\(k = ${kz(k)}\\) vergrößert bzw. verkleinert.`, tex: `a = ${a}\\ \\text{cm},\\quad A = ${F}\\ \\text{cm}^2`, grafik: bild(Z, dreieck(), k, true), schritte: [
    zahlSchritt({ id: 'a', titel: 'Länge', frage: "Wie lang ist die Seite \\(a'\\) des Bildes (in cm)?", felder: [{ label: "a' =", soll: a * k }], tipps: ['Längen werden mit \\(k\\) multipliziert.'], loesung: `\\(a' = ${kz(k)} \\cdot ${a} = ${kz(a * k)}\\ \\text{cm}\\)` }),
    zahlSchritt({ id: 'F', titel: 'Fläche', frage: "Wie groß ist der Flächeninhalt \\(A'\\) des Bildes (in cm²)?", felder: [{ label: "A' =", soll: F * k * k }], tipps: ['Flächen werden mit \\(k^2\\) multipliziert – nicht mit \\(k\\)!'], loesung: `\\(A' = ${kz(k)}^2 \\cdot ${F} = ${kz(F * k * k)}\\ \\text{cm}^2\\)`, falsch: [{ werte: [F * k], hinweis: 'Das ist \\(k \\cdot A\\). Bei Flächen gilt der Faktor \\(k^2\\).' }] }),
    zahlSchritt({ id: 'k', titel: 'Rückwärts', frage: `Ein anderes Bild hat den Flächeninhalt \\(${F * k * k * 4}\\ \\text{cm}^2\\). Wie groß war der Streckfaktor \\(k_2\\) von Original zu diesem Bild?`, felder: [{ label: 'k_2 =', soll: 2 * k }], tipps: ["\\(k^2 = A'/A\\), dann die Wurzel ziehen."], loesung: `\\(k_2^2 = \\frac{${F * k * k * 4}}{${F}} = ${kz(4 * k * k)} \\Rightarrow k_2 = ${kz(2 * k)}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'bildpunkte', titel: 'Bildpunkte' },
  { id: 'vektor', titel: 'Mit Vektoren' },
  { id: 'laengen', titel: 'Längen und Flächen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { bildpunkte: 'leicht', vektor: 'mittel', laengen: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
