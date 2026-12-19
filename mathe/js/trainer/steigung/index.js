import { artZweig } from '../gemeinsam.js';
// Trainer: Steigung ablesen
import { steigungAufgabe } from '../lineare-funktionen/index.js';
export const titel = 'Steigung ablesen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const neueAufgabeStufe = (stufe) => steigungAufgabe(stufe);

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'ablesen', titel: 'Am Graphen ablesen' },
  { id: 'rechnen', titel: 'Aus zwei Punkten berechnen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { ablesen: 'leicht', rechnen: 'mittel' }, stufe));
  return neueAufgabeStufe(stufe);
}
