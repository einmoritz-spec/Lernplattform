// Abschlussprüfung Realschulabschluss: alle Aufgaben als Bausteine der Klassenarbeit (Kennung „pr:…“)
import { teil1 } from './teil1.js';
import { aufgabe1, PFLICHT, WAHL } from './teil2.js';

export const bausteine = [
  { id: 'pr:teil1', typ: 'pr1', titel: 'Teil 1', erzeuge: teil1 },
  { id: 'pr:a1', typ: 'pr2', titel: 'Gemischte Aufgaben', erzeuge: aufgabe1 },
  ...PFLICHT.map(([id, titel, erzeuge]) => ({ id: `pr:p-${id}`, typ: 'pr2', titel, erzeuge })),
  ...WAHL.map(([id, titel, erzeuge]) => ({ id: `pr:w-${id}`, typ: 'prw', titel, erzeuge })),
];
export const kurz = [];
