// Trainer: Flächen und Volumen
import { flaechen56 } from '../klasse56.js';
export const titel = 'Flächen und Volumen';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const neueAufgabe = (stufe, art) => flaechen56(stufe, art);
export const arten = flaechen56.arten;
