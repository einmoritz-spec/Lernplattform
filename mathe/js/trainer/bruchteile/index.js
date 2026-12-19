// Trainer: Bruchteile – Anteile am Bild erkennen, Bruchteile von Größen, vom Teil aufs Ganze

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Bruchteile';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ggt = (a, b) => (b ? ggt(b, a % b) : a);
const bt = (z, n) => `\\frac{${z}}{${n}}`;

// Rechteck in n gleiche Streifen, z davon gefärbt (mehrfach gezeichnet = kräftigere Füllung)
function streifen(n, z) {
  const gefaerbt = new Set(mischen(Array.from({ length: n }, (_, i) => i)).slice(0, z));
  const W = 12, H = 4, w = W / n, polys = [];
  for (let i = 0; i < n; i++) {
    const r = [[i * w, 0], [(i + 1) * w, 0], [(i + 1) * w, H], [i * w, H], [i * w, 0]];
    polys.push({ punkte: r, farbe: '#334155', fuellen: false, breite: 2 });
    if (gefaerbt.has(i)) for (let k = 0; k < 6; k++) polys.push({ punkte: r, farbe: FARBEN[0], fuellen: true, breite: 0.1 });
  }
  return { raster: false, funktionen: [], polygone: polys, texte: [], punkte: [], mitte: { x: W / 2, y: H / 2 }, einheiten: { x: W + 3, y: 10 } };
}

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const n = wahl([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), z = zufall(1, n - 1);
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
  const V = wahl([
    { satz: (b, m) => `\\(${b}\\) einer Strecke sind \\(${m}\\ \\text{m}\\) lang.`, e: 'm', ein: (b) => `Wie lang ist \\(${b}\\) der Strecke?`, ganz: 'Wie lang ist die ganze Strecke?', rest: (b) => `Wie lang ist der Rest (die übrigen \\(${b}\\))?` },
    { satz: (b, m) => `\\(${b}\\) eines Wanderwegs sind \\(${m}\\ \\text{km}\\) lang.`, e: 'km', ein: (b) => `Wie lang ist \\(${b}\\) des Wanderwegs?`, ganz: 'Wie lang ist der ganze Wanderweg?', rest: (b) => `Wie lang ist der Rest (die übrigen \\(${b}\\))?` },
    { satz: (b, m) => `\\(${b}\\) eines Bandes sind \\(${m}\\ \\text{cm}\\) lang.`, e: 'cm', ein: (b) => `Wie lang ist \\(${b}\\) des Bandes?`, ganz: 'Wie lang ist das ganze Band?', rest: (b) => `Wie lang ist der Rest (die übrigen \\(${b}\\))?` },
    { satz: (b, m) => `\\(${b}\\) eines Mehlvorrats wiegen \\(${m}\\ \\text{kg}\\).`, e: 'kg', ein: (b) => `Wie viel wiegt \\(${b}\\) des Vorrats?`, ganz: 'Wie viel wiegt der ganze Vorrat?', rest: (b) => `Wie viel wiegt der Rest (die übrigen \\(${b}\\))?` },
  ]);
  const u = V.e;
  return folge({ text: V.satz(bt(z, n), t), tex: null, schritte: [
    zahlSchritt({ id: 'e', titel: 'Ein Teil', frage: V.ein(bt(1, n)), felder: [{ label: `${bt(1, n)} =`, soll: t / z, nach: `\\text{ ${u}}` }], tipps: [`Teile \\(${t}\\) durch \\(${z}\\).`], loesung: `\\(${t} : ${z} = ${t / z}\\)` }),
    zahlSchritt({ id: 'g', titel: 'Das Ganze', frage: V.ganz, felder: [{ label: 'Ganzes =', soll: g, nach: `\\text{ ${u}}` }], tipps: [`Ein Teil mal \\(${n}\\).`], loesung: `\\(${t / z} \\cdot ${n} = ${g}\\)` }),
    zahlSchritt({ id: 'r', titel: 'Rest', frage: V.rest(bt(n - z, n)), felder: [{ label: 'Rest =', soll: g - t, nach: `\\text{ ${u}}` }], tipps: ['Ganzes minus Teil.'], loesung: `\\(${g} - ${t} = ${g - t}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'bild', titel: 'Anteil im Bild' },
  { id: 'teil', titel: 'Bruchteil einer Größe' },
  { id: 'ganzes', titel: 'Das Ganze gesucht' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { bild: 'leicht', teil: 'mittel', ganzes: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
