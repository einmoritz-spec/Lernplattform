import { artZweig } from '../gemeinsam.js';
// Trainer: Flächen und Volumen
import { flaechen56 } from '../klasse56.js';
export const titel = 'Flächen und Volumen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const neueAufgabeStufe = (stufe) => flaechen56(stufe);

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'rechteck', titel: 'Rechteck und Würfel' },
  { id: 'dreieck', titel: 'Dreieck, Quader, Seite gesucht' },
  { id: 'zusammengesetzt', titel: 'Zusammengesetzt und Sachaufgaben' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { rechteck: 'leicht', dreieck: 'mittel', zusammengesetzt: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
