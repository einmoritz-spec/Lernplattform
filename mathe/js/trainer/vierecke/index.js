// Trainer: Vierecke
import { vierecke } from '../klasse56.js';
export const titel = 'Vierecke';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const neueAufgabe = (stufe, art) => vierecke(stufe, art);
export const arten = vierecke.arten;
