// Trainer (Realschule 7/8): Würfel, Quader, Prisma und Zylinder. Die Aufgaben kommen aus der Körperberechnung und den Textaufgaben.
import { wahl } from '../gemeinsam.js';
import * as K from '../koerper/index.js';
import * as TK from '../text-koerper/index.js';

export const titel = 'Prisma und Zylinder berechnen';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'prismen', titel: 'Würfel, Quader, Zylinder' },
  { id: 'quader', titel: 'Sachaufgaben: Becken und Aquarium' },
  { id: 'zylinder', titel: 'Sachaufgaben: Dose und Tonne' },
  { id: 'prisma', titel: 'Sachaufgaben: Dach und Zelt' },
];
export function neueAufgabe(stufe, art) {
  if (!arten.some((a) => a.id === art)) art = wahl(arten).id;
  return (art === 'prismen' ? K : TK).neueAufgabe(stufe, art);
}
