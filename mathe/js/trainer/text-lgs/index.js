// Textaufgaben: lineare Gleichungssysteme aufstellen und lösen

import { zahlSchritt as Z, wahl, zufall, zt, ausVorlagen } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const loesen = (namen, werte, einheiten = []) => Z({ titel: 'Lösung', frage: 'Stelle das Gleichungssystem auf und löse es.',
  felder: namen.map((n, i) => ({ label: `${n} =`, soll: werte[i], nach: einheiten[i] || '' })),
  tipps: ['Für jede Information eine Gleichung aufstellen.', 'Eine Variable eliminieren (Additions- oder Einsetzungsverfahren bzw. Gauß).'],
  loesung: `\\(${namen.map((n, i) => `${n} = ${zt(werte[i])}`).join(',\\ ')}\\)` });

function kino() {
  const e = wahl([9, 10, 12]), k = wahl([5, 6, 7]), x = zufall(20, 60), y = zufall(10, 40);
  return { text: `Ins Kino kamen ${x + y} Besucher. Erwachsene zahlen ${e} €, Kinder ${k} €. Insgesamt wurden ${e * x + k * y} € eingenommen. Wie viele Erwachsene (\\(e\\)) und Kinder (\\(k\\)) waren es?`,
    tex: [`e + k = ${x + y}`, `${e}e + ${k}k = ${e * x + k * y}`], teile: [loesen(['e', 'k'], [x, y])] };
}

function zahlen() {
  const a = zufall(5, 40), b = zufall(3, 30);
  return { text: `Die Summe zweier Zahlen ist ${a + b}. Das Doppelte der ersten Zahl ist um ${2 * a - b} größer als die zweite Zahl. Bestimme beide Zahlen \\(x\\) und \\(y\\).`, teile: [loesen(['x', 'y'], [a, b])] };
}

function mischung() {
  const p1 = wahl([8, 10, 12]), p2 = wahl([16, 18, 20]), m = wahl([10, 20, 30]);
  const x = zufall(2, m - 2), y = m - x, pm = (p1 * x + p2 * y) / m;
  return { text: `Ein Händler mischt Tee zu ${p1} €/kg mit Tee zu ${p2} €/kg und erhält ${m} kg einer Mischung, die ${zt(pm).replace('{,}', ',')} €/kg kosten soll. Wie viel kg nimmt er von jeder Sorte (\\(a\\), \\(b\\))?`,
    teile: [loesen(['a', 'b'], [x, y], ['\\text{ kg}', '\\text{ kg}'])] };
}

function drei() {
  const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 9);
  const pa = wahl([2, 3]), pb = wahl([4, 5]), pc = wahl([1, 6]);
  const s1 = a + b + c, s2 = pa * a + pb * b + pc * c, s3 = a - b + 2 * c;
  return { text: `Ein Imbiss verkauft Brötchen (\\(x\\)), Würstchen (\\(y\\)) und Getränke (\\(z\\)). Eine Gruppe kauft ${s1} Artikel für ${s2} € (Brötchen ${pa} €, Würstchen ${pb} €, Getränke ${pc} €). Außerdem gilt: Brötchen minus Würstchen plus doppelt so viele Getränke ergibt ${s3}.`,
    tex: [`x + y + z = ${s1}`, `${pa}x + ${pb}y + ${pc}z = ${s2}`, `x - y + 2z = ${s3}`], teile: [loesen(['x', 'y', 'z'], [a, b, c])] };
}

function alter() {
  const t = zufall(6, 15), j = zufall(2, 8), d = t + j, v = 2 * t + j;
  return { text: `Ein Vater ist heute ${d} Jahre älter als seine Tochter. In ${j} Jahren ist er genau doppelt so alt wie sie. Wie alt sind beide heute (Vater \\(v\\), Tochter \\(t\\))?`,
    tex: [`v = t + ${d}`, `v + ${j} = 2(t + ${j})`], teile: [loesen(['v', 't'], [v, t], ['\\text{ Jahre}', '\\text{ Jahre}'])] };
}

const VORLAGEN = { leicht: [kino, zahlen], mittel: [kino, mischung, zahlen, alter], schwer: [drei, mischung, alter] };
export const neueAufgabe = (stufe) => ausVorlagen(VORLAGEN, stufe);
