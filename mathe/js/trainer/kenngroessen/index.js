// Trainer: Kenngrößen
import { kenngroessen } from '../klasse56.js';
export const titel = 'Kenngrößen';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const neueAufgabe = (stufe, art) => kenngroessen(stufe, art);
export const arten = kenngroessen.arten;
