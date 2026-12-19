// Trainer: Bruchrechnen
import { bruchrechnen } from '../klasse56.js';
export const titel = 'Bruchrechnen';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const neueAufgabe = (stufe, art) => bruchrechnen(stufe, art);
export const arten = bruchrechnen.arten;
