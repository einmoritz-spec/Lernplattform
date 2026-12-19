// Trainer: Gleichungen mit Umkehraufgabe
import { umkehraufgabe } from '../klasse56.js';
export const titel = 'Gleichungen mit Umkehraufgabe';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const neueAufgabe = (stufe, art) => umkehraufgabe(stufe, art);
export const arten = umkehraufgabe.arten;
