// Textaufgaben: Gleichungen aufstellen und lösen (Kl. 7/8)

import { zahlSchritt as Z, wahl, zufall, zt, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ein = (titel, frage, label, soll, tipps, loesung, nach = '') => Z({ titel, frage, felder: [{ label, soll, nach }], tipps, loesung });

function zahlenraetsel() {
  const x = zufall(3, 25), k = wahl([2, 3, 4]), d = zufall(5, 30);
  return { text: `Wenn man eine Zahl mit ${k} multipliziert und dann ${d} addiert, erhält man ${k * x + d}.`,
    teile: [ein('Gesuchte Zahl', 'Wie heißt die Zahl?', 'x =', x, [`\\(${k}x + ${d} = ${k * x + d}\\)`], `\\(${k}x + ${d} = ${k * x + d} \\Rightarrow x = ${x}\\)`)] };
}

function geschwister() {
  const a = zufall(4, 10), d = zufall(2, 6);
  return { text: `Lena ist ${d} Jahre älter als ihr Bruder. Zusammen sind sie ${2 * a + d} Jahre alt.`,
    teile: [ein('Alter des Bruders', 'Wie alt ist der Bruder?', 'x =', a, [`\\(x + (x + ${d}) = ${2 * a + d}\\)`], `\\(2x + ${d} = ${2 * a + d} \\Rightarrow x = ${a}\\)`, '\\text{ Jahre}'),
      ein('Alter von Lena', 'Wie alt ist Lena?', 'L =', a + d, ['Bruder plus Altersunterschied.'], `\\(L = ${a + d}\\)`, '\\text{ Jahre}')] };
}

function rechteck() {
  const b = zufall(3, 12), d = zufall(2, 8), U = 2 * (b + b + d);
  return { text: `Ein Rechteck ist ${d} cm länger als breit. Sein Umfang beträgt ${U} cm.`,
    teile: [ein('Breite', 'Wie breit ist das Rechteck?', 'b =', b, [`\\(2b + 2(b + ${d}) = ${U}\\)`], `\\(4b + ${2 * d} = ${U} \\Rightarrow b = ${b}\\text{ cm}\\)`, '\\text{ cm}'),
      ein('Flächeninhalt', 'Wie groß ist der Flächeninhalt?', 'A =', b * (b + d), ['Länge · Breite'], `\\(A = ${b} \\cdot ${b + d} = ${b * (b + d)}\\text{ cm}^2\\)`, '\\text{ cm}^2')] };
}

function treffen() {
  const v1 = wahl([4, 5, 6]), v2 = wahl([12, 15, 18]), s = (v1 + v2) * wahl([1, 1.5, 2]);
  const t = s / (v1 + v2);
  return { text: `Zwei Orte liegen ${s} km auseinander. Gleichzeitig startet in A eine Wanderin (${v1} km/h) und in B ein Radfahrer (${v2} km/h); sie bewegen sich aufeinander zu.`,
    teile: [ein('Treffzeit', 'Nach wie vielen Stunden treffen sie sich?', 't =', t, [`\\(${v1}t + ${v2}t = ${s}\\)`], `\\(${v1 + v2}t = ${s} \\Rightarrow t = ${zt(t)}\\text{ h}\\)`, '\\text{ h}'),
      ein('Treffpunkt', 'Wie weit von A entfernt treffen sie sich?', 's_A =', v1 * t, ['Strecke der Wanderin: \\(v \\cdot t\\)'], `\\(s_A = ${v1} \\cdot ${zt(t)} = ${zt(v1 * t)}\\text{ km}\\)`, '\\text{ km}')] };
}

function ungleichung() {
  const g = wahl([15, 20, 25]), p = wahl([2, 2.5, 3]), b = wahl([50, 60, 80]);
  const n = Math.floor((b - g) / p);
  return { text: `Für eine Klassenfahrt kostet der Bus ${g} € Grundgebühr und ${zt(p).replace('{,}', ',')} € pro Person. Es stehen höchstens ${b} € zur Verfügung.`,
    teile: [ein('Höchstzahl', 'Wie viele Personen können höchstens mitfahren?', 'n =', n, [`\\(${g} + ${zt(p)}n \\le ${b}\\)`, 'Nach \\(n\\) auflösen und abrunden.'], `\\(n \\le ${zt((b - g) / p)} \\Rightarrow n = ${n}\\)`)] };
}

const VORLAGEN = { leicht: [zahlenraetsel, geschwister], mittel: [rechteck, geschwister, treffen, ungleichung], schwer: [treffen, ungleichung, rechteck] };
const KARTE = artenAusKarte([{ id: 'zahlen', titel: 'Zahlenrätsel', g: zahlenraetsel }, { id: 'alter', titel: 'Altersaufgaben', g: geschwister }, { id: 'geometrie', titel: 'Geometrie: Rechteck', g: rechteck }, { id: 'bewegung', titel: 'Bewegung und Treffpunkt', g: treffen }, { id: 'ungleichung', titel: 'Ungleichungen im Alltag', g: ungleichung }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;
