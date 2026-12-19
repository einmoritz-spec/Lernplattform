// Trainer: Dreisatz
import { dreisatz } from '../klasse56.js';
export const titel = 'Dreisatz';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const neueAufgabe = (stufe, art) => dreisatz(stufe, art);
export const arten = dreisatz.arten;
