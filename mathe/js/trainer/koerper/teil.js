// Gemeinsame Kleinigkeiten für die Geometrie-Aufgaben: Zahlformat und Teilaufgabe mit Rechenweg

import { zahlTeil } from '../potenzen/gemeinsam.js';
import { zahlSchritt } from '../funktionsklassen/gemeinsam.js';

const gruppiert = (v, n, trenner, komma) => {
  let [g, d] = String(+(+v).toFixed(n)).split('.');
  if (g.replace('-', '').length >= 5) g = g.replace(/\B(?=(\d{3})+(?!\d))/g, trenner);
  return d ? `${g}${komma}${d}` : g;
};
export const nt = (v, n = 2) => gruppiert(v, n, '\\,', '{,}');   // für TeX
export const nk = (v, n = 2) => gruppiert(v, n, '\u202f', ',');  // für Fließtext
export const glatt = (v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6;
export const einheitTex = (e) => (e === '%' ? '\\,\\%' : e ? `\\text{ ${e.replace(/\^.*/, '')}}${e.includes('^') ? e.slice(e.indexOf('^')) : ''}` : '');

// Teilaufgabe: frage (+ Skizze), gesuchte Größe sym, Rechenweg als TeX ohne linke Seite
export function teil({ titel, frage, bild = '', sym, einheit = '', soll, tipps, weg, falsch = [] }) {
  const runden = !glatt(soll), e = einheit === '°' ? '^\\circ' : einheitTex(einheit);
  return zahlTeil({
    titel, frage: `${frage}${runden ? ' Runde auf zwei Nachkommastellen.' : ''}${bild}`, tex: sym, einheit: e, soll, runden, tol: 0.006, tipps,
    loesung: `${sym} ${weg ? `= ${weg} ` : ''}${runden ? '\\approx' : '='} ${nt(soll)}${e}`,
    falsch: falsch.filter(([w]) => Math.abs(w - soll) > 0.02).map(([wert, hinweis]) => ({ wert, hinweis })),
  });
}

// Schritt für Textaufgaben: Zahl mit Einheit, gerundet wird nur, wenn nötig
export function sachSchritt({ titel, frage, sym, einheit = '', soll, tipps, weg, falsch = [] }) {
  const g = glatt(soll), e = einheit === '°' ? '^\\circ' : einheitTex(einheit);
  return zahlSchritt({
    titel, frage: `${frage}${g ? '' : ' Runde auf zwei Nachkommastellen.'}`, felder: [{ label: `${sym} ${g ? '=' : '\\approx'}`, soll, nach: e }], tipps,
    loesung: `\\(${sym} = ${weg} ${g ? '=' : '\\approx'} ${nt(soll)}${e}\\)`,
    falsch: falsch.filter(([w]) => Math.abs(w - soll) > 0.02).map(([w, hinweis]) => ({ werte: [w], hinweis })),
  });
}
