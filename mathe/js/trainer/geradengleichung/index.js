import { artZweig } from '../gemeinsam.js';
// Trainer: Geradengleichung
import { geradenAufgabe } from '../lineare-funktionen/index.js';
export const titel = 'Geradengleichung';
export const stufen = ['leicht', 'mittel', 'schwer'];
const neueAufgabeStufe = (stufe) => geradenAufgabe(stufe);

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'punktsteigung', titel: 'Punkt und Steigung' },
  { id: 'zweipunkte', titel: 'Zwei Punkte' },
  { id: 'parallelsenkrecht', titel: 'Parallel oder senkrecht' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { punktsteigung: 'leicht', zweipunkte: 'mittel', parallelsenkrecht: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
