// Trainer: Bruchteile – Anteile am Bild erkennen, Bruchteile von Größen, vom Teil aufs Ganze

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Bruchteile';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ggt = (a, b) => (b ? ggt(b, a % b) : a);
const bt = (z, n) => `\\frac{${z}}{${n}}`;

// Rechteck in n gleiche Streifen, z davon gefärbt (mehrfach gezeichnet = kräftigere Füllung)
function streifen(n, z) {
  const W = 12, H = 4, w = W / n, polys = [];
  for (let i = 0; i < n; i++) {
    const r = [[i * w, 0], [(i + 1) * w, 0], [(i + 1) * w, H], [i * w, H], [i * w, 0]];
    polys.push({ punkte: r, farbe: '#334155', fuellen: false, breite: 2 });
    if (i < z) for (let k = 0; k < 6; k++) polys.push({ punkte: r, farbe: FARBEN[0], fuellen: true, breite: 0.1 });
  }
  return { raster: false, funktionen: [], polygone: polys, texte: [], punkte: [], mitte: { x: W / 2, y: H / 2 }, einheiten: { x: W + 3, y: 10 } };
}

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const n = wahl([3, 4, 5, 6, 8]), z = zufall(1, n - 1);
    return folge({ text: 'Das Rechteck ist in gleich große Teile geteilt.', tex: null, grafik: streifen(n, z), schritte: [
      zahlSchritt({ id: 'b', titel: 'Anteil', frage: 'Welcher Bruchteil ist gefärbt? Gib Zähler und Nenner an.', felder: [{ label: 'Zähler =', soll: z }, { label: 'Nenner =', soll: n }], tipps: ['Nenner: Anzahl aller Teile. Zähler: Anzahl der gefärbten Teile.'], loesung: `\\(${bt(z, n)}\\)` }),
      zahlSchritt({ id: 'u', titel: 'Ungefärbt', frage: 'Welcher Bruchteil ist nicht gefärbt? Gib den Zähler an (gleicher Nenner).', felder: [{ label: 'Zähler =', soll: n - z }], tipps: ['Alle Teile minus die gefärbten.'], loesung: `\\(${bt(n - z, n)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const n = wahl([3, 4, 5, 8, 10]), z = zufall(1, n - 1), g = n * zufall(3, 12) * (n === 3 ? 1 : 2);
    const einheit = wahl(['€', 'kg', 'm', 'Schüler']);
    return folge({ text: `Aus einem Ganzen von \\(${g}\\ \\text{${einheit}}\\) werden \\(${bt(z, n)}\\) genommen.`, tex: null, schritte: [
      zahlSchritt({ id: 'e', titel: 'Ein Teil', frage: `Wie viel ist \\(${bt(1, n)}\\) von \\(${g}\\ \\text{${einheit}}\\)?`, felder: [{ label: `${bt(1, n)} =`, soll: g / n, nach: `\\text{ ${einheit}}` }], tipps: [`Das Ganze durch \\(${n}\\) teilen.`], loesung: `\\(${g} : ${n} = ${g / n}\\)` }),
      zahlSchritt({ id: 'm', titel: 'Bruchteil', frage: `Wie viel sind \\(${bt(z, n)}\\) davon?`, felder: [{ label: `${bt(z, n)} =`, soll: (g / n) * z, nach: `\\text{ ${einheit}}` }], tipps: [`Ein Teil mal \\(${z}\\).`], loesung: `\\(${g / n} \\cdot ${z} = ${(g / n) * z}\\)` }),
    ] });
  }
  const n = wahl([3, 4, 5, 6]), z = zufall(2, n - 1), t = zufall(2, 9) * z, g = (t / z) * n;
  return folge({ text: `\\(${bt(z, n)}\\) einer Strecke sind \\(${t}\\ \\text{m}\\) lang.`, tex: null, schritte: [
    zahlSchritt({ id: 'e', titel: 'Ein Teil', frage: `Wie lang ist \\(${bt(1, n)}\\) der Strecke?`, felder: [{ label: `${bt(1, n)} =`, soll: t / z, nach: '\\text{ m}' }], tipps: [`Teile \\(${t}\\) durch \\(${z}\\).`], loesung: `\\(${t} : ${z} = ${t / z}\\)` }),
    zahlSchritt({ id: 'g', titel: 'Das Ganze', frage: 'Wie lang ist die ganze Strecke?', felder: [{ label: 'Ganzes =', soll: g, nach: '\\text{ m}' }], tipps: [`Ein Teil mal \\(${n}\\).`], loesung: `\\(${t / z} \\cdot ${n} = ${g}\\)` }),
    zahlSchritt({ id: 'r', titel: 'Rest', frage: `Wie lang ist der Rest (die übrigen \\(${bt(n - z, n)}\\))?`, felder: [{ label: 'Rest =', soll: g - t, nach: '\\text{ m}' }], tipps: ['Ganzes minus Teil.'], loesung: `\\(${g} - ${t} = ${g - t}\\)` }),
  ] });
}
