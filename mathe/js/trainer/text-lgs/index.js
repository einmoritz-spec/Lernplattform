// Textaufgaben: lineare Gleichungssysteme aufstellen und lösen

import { zahlSchritt as Z, wahl, zufall, zt, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const fa = (soll, v, hinweis) => (v.some((x, i) => Math.abs(x - soll[i]) > 0.02) ? [{ werte: v, hinweis }] : []);

const loesen = (namen, werte, einheiten = [], ansatz = '', falsch = []) => Z({ titel: 'Lösung', frage: 'Stelle das Gleichungssystem auf und löse es.',
  felder: namen.map((n, i) => ({ label: `${n} =`, soll: werte[i], nach: einheiten[i] || '' })),
  tipps: ['Für jede Information eine Gleichung aufstellen.', 'Eine Variable eliminieren (Additions- oder Einsetzungsverfahren bzw. Gauß).', ansatz],
  loesung: `\\(${namen.map((n, i) => `${n} = ${zt(werte[i])}`).join(',\\ ')}\\)`, falsch });

function kino() {
  const e = wahl([9, 10, 12]), k = wahl([5, 6, 7]), x = zufall(20, 60), y = zufall(10, 40);
  return { text: `Ins Kino kamen ${x + y} Besucher. Erwachsene zahlen ${e} €, Kinder ${k} €. Insgesamt wurden ${e * x + k * y} € eingenommen. Wie viele Erwachsene (\\(e\\)) und Kinder (\\(k\\)) waren es?`,
    tex: [`e + k = ${x + y}`, `${e}e + ${k}k = ${e * x + k * y}`], teile: [loesen(['e', 'k'], [x, y], [], `Gleichung I: \\(e + k = ${x + y}\\), Gleichung II (Einnahmen): \\(${e}e + ${k}k = ${e * x + k * y}\\). Löse I nach \\(e\\) auf (\\(e = ${x + y} - k\\)) und setze in II ein.`,
      fa([x, y], [y, x], 'Vertauscht: \\(e\\) steht für die Erwachsenen, \\(k\\) für die Kinder. Erwachsene zahlen mehr, tragen also mehr zu den Einnahmen bei.'))] };
}

function zahlen() {
  const a = zufall(5, 40), b = zufall(3, 30);
  const u = 2 * a - b, vergleich = u > 0 ? `um ${u} größer als` : u < 0 ? `um ${-u} kleiner als` : 'genauso groß wie';
  return { text: `Die Summe zweier Zahlen ist ${a + b}. Das Doppelte der ersten Zahl ist ${vergleich} die zweite Zahl. Bestimme beide Zahlen \\(x\\) und \\(y\\).`, teile: [loesen(['x', 'y'], [a, b], [], `Gleichung I: \\(x + y = ${a + b}\\). Gleichung II: „Das Doppelte der ersten Zahl ist ${vergleich} die zweite“ heißt \\(2x = y${u > 0 ? ` + ${u}` : u < 0 ? ` - ${-u}` : ''}\\).`,
      [...fa([a, b], [b, a], 'Vertauscht: \\(x\\) ist die erste, \\(y\\) die zweite Zahl.'), ...fa([a, b], [(2 * b - a) / 3, a + b - (2 * b - a) / 3], 'Die Aussage „um … größer“ ist falsch herum angesetzt: Das Doppelte von \\(x\\) ist die größere Zahl, also \\(2x = y + \\text{Unterschied}\\) (nicht \\(2x + \\text{Unterschied} = y\\)).')])] };
}

function mischung() {
  const p1 = wahl([8, 10, 12]), p2 = wahl([16, 18, 20]), m = wahl([10, 20, 30]);
  const x = zufall(2, m - 2), y = m - x, pm = (p1 * x + p2 * y) / m;
  return { text: `Ein Händler mischt Tee zu ${p1} €/kg mit Tee zu ${p2} €/kg und erhält ${m} kg einer Mischung, die ${zt(pm).replace('{,}', ',')} €/kg kosten soll. Wie viel kg nimmt er von jeder Sorte (\\(a\\), \\(b\\))?`,
    teile: [loesen(['a', 'b'], [x, y], ['\\text{ kg}', '\\text{ kg}'], `Gleichung I (Menge): \\(a + b = ${m}\\). Gleichung II (Gesamtpreis): \\(${p1}a + ${p2}b = ${zt(pm * m)}\\) – also Preis mal Menge, nicht der Preis pro kg.`,
      [...fa([x, y], [y, x], 'Vertauscht: \\(a\\) ist die Menge der Sorte zu ' + p1 + ' €/kg, \\(b\\) die der Sorte zu ' + p2 + ' €/kg.'), ...fa([x, y], [m / 2, m / 2], 'Gleiche Mengen ergäben den einfachen Mittelwert der Preise. Die Mischung hat aber einen anderen Preis, also sind die Mengen verschieden – Gleichung II beachten.')])] };
}

function drei() {
  const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 9);
  const pa = wahl([2, 3]), pb = wahl([4, 5]), pc = wahl([1, 6]);
  const s1 = a + b + c, s2 = pa * a + pb * b + pc * c, s3 = a - b + 2 * c;
  return { text: `Ein Imbiss verkauft Brötchen (\\(x\\)), Würstchen (\\(y\\)) und Getränke (\\(z\\)). Eine Gruppe kauft ${s1} Artikel für ${s2} € (Brötchen ${pa} €, Würstchen ${pb} €, Getränke ${pc} €). Außerdem gilt: Brötchen minus Würstchen plus doppelt so viele Getränke ergibt ${s3}.`,
    tex: [`x + y + z = ${s1}`, `${pa}x + ${pb}y + ${pc}z = ${s2}`, `x - y + 2z = ${s3}`], teile: [loesen(['x', 'y', 'z'], [a, b, c], [], `Eliminiere z: Aus I folgt \\(z = ${s1} - x - y\\). Setze das in II und III ein; dann bleibt ein System mit nur \\(x\\) und \\(y\\).`,
      fa([a, b, c], [b, a, c], 'Brötchen (\\(x\\)) und Würstchen (\\(y\\)) vertauscht – die Preise und die Gleichung III unterscheiden sich für beide.'))] };
}

function alter() {
  const t = zufall(6, 15), j = zufall(2, 8), d = t + j, v = 2 * t + j;
  return { text: `Ein Vater ist heute ${d} Jahre älter als seine Tochter. In ${j} Jahren ist er genau doppelt so alt wie sie. Wie alt sind beide heute (Vater \\(v\\), Tochter \\(t\\))?`,
    tex: [`v = t + ${d}`, `v + ${j} = 2(t + ${j})`], teile: [loesen(['v', 't'], [v, t], ['\\text{ Jahre}', '\\text{ Jahre}'], `Gleichung I (heute): \\(v = t + ${d}\\). Gleichung II (in ${j} Jahren): Beide sind dann \\(${j}\\) Jahre älter, also \\(v + ${j} = 2 \\cdot (t + ${j})\\) – auch die Tochter wird älter.`,
      [...fa([v, t], [t, v], 'Vertauscht: \\(v\\) ist das Alter des Vaters, \\(t\\) das der Tochter.'), ...fa([v, t], [2 * d + j, d + j], `Bei „in ${j} Jahren“ muss auch das Alter der Tochter um ${j} wachsen: \\(v + ${j} = 2 \\cdot (t + ${j})\\), nicht \\(v + ${j} = 2t\\).`)])] };
}

const VORLAGEN = { leicht: [kino, zahlen], mittel: [kino, mischung, zahlen, alter], schwer: [drei, mischung, alter] };
const KARTE = artenAusKarte([{ id: 'preise', titel: 'Preise und Eintritt', g: kino }, { id: 'zahlen', titel: 'Zahlenrätsel', g: zahlen }, { id: 'mischung', titel: 'Mischungen', g: mischung }, { id: 'alter', titel: 'Altersaufgaben', g: alter }, { id: 'drei', titel: 'Drei Unbekannte', g: drei }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;
