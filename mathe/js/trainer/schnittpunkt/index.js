import { artZweig } from '../gemeinsam.js';
// Trainer: Schnittpunkt zweier Geraden
import { schnittAufgabe } from '../lineare-funktionen/index.js';
export const titel = 'Schnittpunkt zweier Geraden';
export const stufen = ['leicht', 'mittel', 'schwer'];
const neueAufgabeStufe = (stufe) => schnittAufgabe(stufe);

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'berechnen', titel: 'Schnittpunkt berechnen' },
  { id: 'sonderfall', titel: 'Parallel oder identisch?' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { berechnen: 'mittel', sonderfall: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
