// Trainer: Bruch ↔ Dezimalzahl
import { bruchdezimal } from '../klasse56.js';
export const titel = 'Bruch ↔ Dezimalzahl';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const neueAufgabe = (stufe, art) => bruchdezimal(stufe, art);
export const arten = bruchdezimal.arten;
