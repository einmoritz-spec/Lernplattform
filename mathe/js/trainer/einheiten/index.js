// Trainer: Einheiten umrechnen
import { einheiten } from '../klasse56.js';
export const titel = 'Einheiten umrechnen';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const neueAufgabe = (stufe, art) => einheiten(stufe, art);
export const arten = einheiten.arten;
