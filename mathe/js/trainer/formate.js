// Wiederverwendbare Aufgabenformate (neben „rechnen“): Fehler finden, Wahr/Falsch, Zuordnen
// Alle bauen auf auswahlSchritt / reihenSchritt auf und sind in jedem Trainer einsetzbar.

import { auswahlSchritt, reihenSchritt } from './funktionsklassen/gemeinsam.js';
import { mischen } from './gemeinsam.js';

const WF = [{ id: 'w', text: 'wahr' }, { id: 'f', text: 'falsch' }];

// Rechnung in Zeilen zeigen; eine Zeile ist falsch. zeilen: [tex, …], fehler: Index der ersten falschen Zeile (ab 1)
export const rechnung = (zeilen) => `\\begin{aligned} ${zeilen.map((z, i) => `\\text{(${i + 1})}\\ & ${z}`).join(' \\\\ ')} \\end{aligned}`;

export function fehlerSchritt({ id = 'fehler', zeilen, fehler, tipps = [], loesung, frage = 'In welcher Zeile steckt der erste Fehler?' }) {
  const optionen = zeilen.slice(1).map((_, i) => ({ id: `z${i + 2}`, text: `Zeile ${i + 2}` }));
  return auswahlSchritt({ id, titel: 'Fehler finden', frage, optionen, soll: `z${fehler + 1}`, tipps, loesung,
    hinweise: Object.fromEntries(optionen.map((o) => [o.id, +o.id.slice(1) < fehler + 1 ? 'Diese Zeile folgt noch richtig aus der vorigen – prüfe sie Schritt für Schritt.' : 'Der Fehler steckt weiter vorn: Ab dem ersten Fehler ist alles danach falsch.'])) });
}

// Mehrere Aussagen: jeweils wahr oder falsch. aussagen: [{ tex, wahr, hinweis }]
export function wahrFalschSchritt({ id = 'wf', aussagen, tipps = [], loesung, frage = 'Welche Aussagen sind wahr?' }) {
  return reihenSchritt({ id, titel: 'Wahr oder falsch?', frage, reihen: aussagen.map((a) => ({ label: a.tex, optionen: WF, soll: a.wahr ? 'w' : 'f', hinweis: a.hinweis })), tipps, loesung });
}

// Zuordnen: jedem Term sein Ergebnis. paare: [{ tex, ergebnis }], Ergebnisse stehen als gemischte Auswahl bei jedem Term
export function zuordnenSchritt({ id = 'zu', paare, tipps = [], loesung, frage = 'Ordne jedem Term sein Ergebnis zu.' }) {
  const opts = mischen(paare.map((p, i) => ({ id: String(i), text: p.ergebnis })));
  return reihenSchritt({ id, titel: 'Zuordnen', frage, reihen: paare.map((p, i) => ({ label: p.tex, optionen: opts, soll: String(i), hinweis: p.hinweis })), tipps, loesung });
}
