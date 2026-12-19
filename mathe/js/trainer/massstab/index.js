import { artZweig } from '../gemeinsam.js';
// Trainer: Maßstab
import { massstab } from '../klasse56.js';
export const titel = 'Maßstab';
export const stufen = ['leicht', 'mittel', 'schwer'];
const neueAufgabeStufe = (stufe) => massstab(stufe);

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'wirklichkeit', titel: 'Karte → Wirklichkeit' },
  { id: 'karte', titel: 'Wirklichkeit → Karte' },
  { id: 'bestimmen', titel: 'Maßstab bestimmen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { wirklichkeit: 'leicht', karte: 'mittel', bestimmen: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
