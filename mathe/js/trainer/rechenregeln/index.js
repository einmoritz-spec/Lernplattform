// Trainer: Rechenregeln
import { rechenregeln } from '../klasse56.js';
export const titel = 'Rechenregeln';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const neueAufgabe = (stufe, art) => rechenregeln(stufe, art);
export const arten = rechenregeln.arten;
