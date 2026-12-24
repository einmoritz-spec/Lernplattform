// Trainer: Bruchteile – Anteile am Bild erkennen, Bruchteile von Größen, vom Teil aufs Ganze

import { artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { B, bt, ggt, d, dt, wahl, zufall, mischen, streifenSvg, bruchSchritt, exaktSchritt } from '../bruchrechnen/teile.js';

export const titel = 'Bruchteile';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'bild', titel: 'Anteil im Bild' },
  { id: 'teil', titel: 'Bruchteil einer Größe' },
  { id: 'ganzes', titel: 'Das Ganze gesucht' },
];

const schritt = exaktSchritt;
const zufallsFelder = (n, z) => mischen(Array.from({ length: n }, (_, i) => i)).slice(0, z);
const teilerfremd = (n) => { let z; do z = zufall(1, n - 1); while (ggt(z, n) > 1); return z; };

const BILD = {
  leicht: () => {
    const n = wahl([3, 4, 5, 6, 7, 8, 9, 10, 12]), z = zufall(1, n - 1);
    return folge({ text: `Das Rechteck ist in gleich große Teile geteilt.${streifenSvg(n, zufallsFelder(n, z), { aria: 'Rechteck aus gleich großen Teilen, einige davon gefärbt' })}`, schritte: [
      schritt({ id: 'b', titel: 'Gefärbter Anteil', frage: 'Welcher Bruchteil ist gefärbt? Gib Zähler und Nenner an.', felder: [{ label: '\\text{Zähler} =', soll: z }, { label: '\\text{Nenner} =', soll: n }], tipps: ['Der Nenner zählt alle Teile. Der Zähler zählt die gefärbten.'], loesung: `\\(${z}\\) von \\(${n}\\) Teilen sind gefärbt: \\(${bt(z, n)}\\)` }),
      schritt({ id: 'u', titel: 'Ungefärbter Anteil', frage: 'Welcher Bruchteil ist nicht gefärbt? Gib Zähler und Nenner an.', felder: [{ label: '\\text{Zähler} =', soll: n - z }, { label: '\\text{Nenner} =', soll: n }], tipps: ['Zähle die weißen Teile.', 'Gefärbt und ungefärbt ergeben zusammen das Ganze.'], loesung: `\\(1 - ${bt(z, n)} = ${bt(n - z, n)}\\)` }),
    ] });
  },
  mittel: () => {
    const [n, zeilen] = wahl([[12, 3], [16, 4], [18, 3], [20, 4], [24, 4]]);
    let z; do z = zufall(2, n - 2); while (ggt(z, n) === 1);
    const r = B(z, n);
    return folge({ text: `Einige Kästchen sind gefärbt.${streifenSvg(n, zufallsFelder(n, z), { zeilen, aria: 'Gitter aus gleich großen Kästchen, einige davon gefärbt' })}`, schritte: [
      schritt({ id: 'z', titel: 'Zählen', frage: 'Wie viele Kästchen sind gefärbt, wie viele sind es insgesamt?', felder: [{ label: '\\text{gefärbt} =', soll: z }, { label: '\\text{alle} =', soll: n }], tipps: ['Zähle Zeile für Zeile.'], loesung: `\\(${z}\\) von \\(${n}\\) Kästchen` }),
      bruchSchritt({ id: 'k', titel: 'Gekürzter Anteil', frage: 'Gib den gefärbten Anteil vollständig gekürzt an.', soll: r, tipps: ['Schreibe gefärbte durch alle Kästchen und kürze.', `Beide Zahlen sind durch \\(${ggt(z, n)}\\) teilbar.`], loesung: `\\(${bt(z, n)} = ${r.tex()}\\)` }),
    ] });
  },
  schwer: () => {
    const [n, zeilen] = wahl([[12, 3], [16, 4], [20, 4], [24, 4]]);
    const teiler = [2, 3, 4, 5, 6, 8].filter((x) => n % x === 0);
    const m = wahl(teiler), y = teilerfremd(m), ziel = (n / m) * y;
    const z = zufall(0, ziel - 1) || 1;
    const fehlt = ziel - z > 0 ? ziel - z : 1;
    const start = ziel - fehlt;
    const q = B(fehlt, n);
    return folge({ text: `Von den Kästchen sind erst einige gefärbt.${streifenSvg(n, zufallsFelder(n, start), { zeilen, aria: 'Gitter aus gleich großen Kästchen, einige davon gefärbt' })}Am Ende sollen genau \\(${bt(y, m)}\\) aller Kästchen gefärbt sein.`, schritte: [
      schritt({ id: 's', titel: 'Ziel', frage: `Wie viele Kästchen sind \\(${bt(y, m)}\\) aller Kästchen?`, felder: [{ label: '\\text{Kästchen} =', soll: ziel }], tipps: ['Zähle zuerst alle Kästchen.', `Rechne \\(${n} : ${m} \\cdot ${y}\\).`], loesung: `\\(${n} : ${m} \\cdot ${y} = ${ziel}\\)` }),
      schritt({ id: 'f', titel: 'Noch färben', frage: 'Wie viele Kästchen musst du noch färben?', felder: [{ label: '\\text{noch} =', soll: fehlt }], tipps: ['Ziel minus schon gefärbte Kästchen.'], loesung: `\\(${ziel} - ${start} = ${fehlt}\\)` }),
      bruchSchritt({ id: 'a', titel: 'Als Bruchteil', frage: 'Welcher Bruchteil aller Kästchen kommt dazu? Gib ihn gekürzt an.', soll: q, tipps: ['Teile die neuen Kästchen durch alle Kästchen.'], loesung: `\\(${bt(fehlt, n)}${q.n !== n ? ` = ${q.tex()}` : ''}\\)` }),
    ] });
  },
};

const TEIL = {
  leicht: () => {
    const n = wahl([3, 4, 5, 6, 8, 10]), z = zufall(2, n - 1), g = n * zufall(3, 12);
    const [satz, e] = wahl([[`Jana hat ${g} € gespart.`, '€'], [`In einem Sack sind ${g} kg Kartoffeln.`, 'kg'], [`Ein Seil ist ${g} m lang.`, 'm'], [`Ein Buch hat ${g} Seiten.`, 'Seiten']]);
    return folge({ text: `${satz} Gesucht sind \\(${bt(z, n)}\\) davon.`, schritte: [
      schritt({ id: 'e', titel: 'Ein Teil', frage: `Wie viel ist \\(${bt(1, n)}\\) davon?`, felder: [{ label: `${bt(1, n)} \\mathrel{=}`, soll: g / n, nach: `\\text{ ${e}}` }], tipps: [`Teile das Ganze durch \\(${n}\\).`], loesung: `\\(${g} : ${n} = ${g / n}\\)` }),
      schritt({ id: 'm', titel: 'Der gesuchte Anteil', frage: `Wie viel sind \\(${bt(z, n)}\\) davon?`, felder: [{ label: `${bt(z, n)} \\mathrel{=}`, soll: (g / n) * z, nach: `\\text{ ${e}}` }], tipps: [`Nimm einen Teil mal \\(${z}\\).`], loesung: `\\(${g / n} \\cdot ${z} = ${(g / n) * z}\\)` }),
    ] });
  },
  mittel: () => {
    const [gr, kl, f, ganze, ns, wort] = wahl([
      ['km', 'm', 1000, [2, 3, 4, 6], [5, 8], 'Ein Radweg ist G lang.'],
      ['kg', 'g', 1000, [2, 3, 5], [4, 8], 'Ein Beutel Mehl wiegt G.'],
      ['h', 'min', 60, [2, 3, 4, 5], [3, 4, 5, 6], 'Ein Ausflug dauert G.'],
      ['m', 'cm', 100, [3, 6, 7, 9], [4, 5, 20], 'Ein Brett ist G lang.'],
    ]);
    const n = wahl(ns), z = teilerfremd(n), g = wahl(ganze.filter((x) => (x * f) % n === 0) ), w = g * f;
    return folge({ text: `${wort.replace('G', `${g} ${gr}`)} Berechne \\(${bt(z, n)}\\) davon.`, schritte: [
      schritt({ id: 'u', titel: 'Umwandeln', frage: `Wie viel ${kl === 'min' ? 'Minuten' : kl} sind ${g} ${gr}?`, felder: [{ label: `${g}\\text{ ${gr}} =`, soll: w, nach: `\\text{ ${kl}}` }], tipps: [`\\(1\\) ${gr} \\(= ${f}\\) ${kl}`], loesung: `\\(${g} \\cdot ${f} = ${w}\\)` }),
      schritt({ id: 'a', titel: 'Bruchteil', frage: `Wie viel sind \\(${bt(z, n)}\\) davon?`, felder: [{ label: `${bt(z, n)} \\mathrel{=}`, soll: (w / n) * z, nach: `\\text{ ${kl}}` }], tipps: ['Erst durch den Nenner teilen, dann mal den Zähler.', `\\(${w} : ${n} = ${w / n}\\)`], loesung: `\\(${w} : ${n} \\cdot ${z} = ${(w / n) * z}\\)` }),
    ] });
  },
  schwer: () => {
    if (Math.random() < 0.5) {
      const n = wahl([3, 4, 5]), z = teilerfremd(n), m = wahl([3, 4, 5]), y = teilerfremd(m);
      const rest1 = m * zufall(3, 8) * (n - z), g = (rest1 / (n - z)) * n, zweit = (rest1 / m) * y;
      const name = wahl(['Tom', 'Aylin', 'Mila', 'Jonas']);
      return folge({ text: `${name} hat ${g} €. Zuerst gibt ${name} \\(${bt(z, n)}\\) davon für ein Spiel aus. Vom Rest gehen \\(${bt(y, m)}\\) für ein Buch weg.`, schritte: [
        schritt({ id: 'r', titel: 'Rest nach dem Spiel', frage: 'Wie viel Geld ist nach dem Spiel noch da?', felder: [{ label: '\\text{Rest} =', soll: rest1, nach: '\\text{ €}' }], tipps: ['Berechne zuerst den Preis des Spiels.', `\\(${g} : ${n} \\cdot ${z}\\) kostet das Spiel.`], loesung: `\\(${g} - ${g} : ${n} \\cdot ${z} = ${rest1}\\)` }),
        schritt({ id: 'b', titel: 'Buch', frage: 'Wie teuer ist das Buch?', felder: [{ label: '\\text{Buch} =', soll: zweit, nach: '\\text{ €}' }], tipps: ['Der Bruchteil bezieht sich auf den Rest, nicht auf das ganze Geld.'], loesung: `\\(${rest1} : ${m} \\cdot ${y} = ${zweit}\\)`, falsch: [{ werte: [(g / m) * y], hinweis: 'Rechne mit dem Rest, nicht mit dem ganzen Geld.' }] }),
        schritt({ id: 'e', titel: 'Am Ende', frage: 'Wie viel Geld bleibt am Ende übrig?', felder: [{ label: '\\text{übrig} =', soll: rest1 - zweit, nach: '\\text{ €}' }], tipps: ['Rest minus Buch.'], loesung: `\\(${rest1} - ${zweit} = ${rest1 - zweit}\\)` }),
      ] });
    }
    let n1, n2, z1, z2, g1, g2;
    do {
      n1 = wahl([3, 4, 5]); n2 = wahl([4, 5, 6, 8]); z1 = teilerfremd(n1); z2 = teilerfremd(n2);
      g1 = n1 * zufall(8, 30); g2 = n2 * zufall(6, 25);
    } while (n1 === n2 || (g1 / n1) * z1 === (g2 / n2) * z2);
    const a = (g1 / n1) * z1, b = (g2 / n2) * z2;
    return folge({ text: `Vergleiche zwei Angebote für Taschengeld: \\(${bt(z1, n1)}\\) von ${g1} € oder \\(${bt(z2, n2)}\\) von ${g2} €.`, schritte: [
      schritt({ id: 'w', titel: 'Beide Werte', frage: 'Wie viel Euro sind es jeweils?', felder: [{ label: '1.\\ =', soll: a, nach: '\\text{ €}' }, { label: '2.\\ =', soll: b, nach: '\\text{ €}' }], tipps: ['Erst durch den Nenner teilen, dann mal den Zähler.'], loesung: `\\(${g1} : ${n1} \\cdot ${z1} = ${a}\\) und \\(${g2} : ${n2} \\cdot ${z2} = ${b}\\)` }),
      auswahlSchritt({ id: 'v', titel: 'Mehr Geld', frage: 'Welches Angebot bringt mehr?', optionen: [{ id: '1', text: 'das erste' }, { id: '2', text: 'das zweite' }], soll: a > b ? '1' : '2', tipps: ['Vergleiche die beiden Eurobeträge.'], loesung: `Das ${a > b ? 'erste' : 'zweite'} Angebot bringt ${Math.abs(a - b)} € mehr.` }),
    ] });
  },
};

const GROESSE = [
  { e: 'm', satz: (b, m) => `\\(${b}\\) eines Wanderwegs sind ${m} m lang.`, ganz: 'Wie lang ist der ganze Weg?', rest: 'Wie lang ist der Rest des Weges?' },
  { e: 'km', satz: (b, m) => `\\(${b}\\) einer Radtour sind ${m} km lang.`, ganz: 'Wie lang ist die ganze Tour?', rest: 'Wie viele Kilometer fehlen noch?' },
  { e: 'Seiten', satz: (b, m) => `\\(${b}\\) eines Buches sind ${m} Seiten.`, ganz: 'Wie viele Seiten hat das Buch?', rest: 'Wie viele Seiten sind das nicht?' },
  { e: 'l', satz: (b, m) => `\\(${b}\\) eines Regenfasses sind ${m} l.`, ganz: 'Wie viel Liter fasst das ganze Fass?', rest: 'Wie viel Liter fehlen, bis es voll ist?' },
];
const GANZES = {
  leicht: () => {
    const n = wahl([3, 4, 5, 6, 8, 10]), t = zufall(3, 15), V = wahl(GROESSE);
    return folge({ text: V.satz(bt(1, n), t), schritte: [
      schritt({ id: 'n', titel: 'Teile', frage: 'Wie viele solche Teile ergeben das Ganze?', felder: [{ label: '\\text{Teile} =', soll: n }], tipps: [`Wie oft passt \\(${bt(1, n)}\\) in ein Ganzes?`], loesung: `\\(${n} \\cdot ${bt(1, n)} = 1\\)` }),
      schritt({ id: 'g', titel: 'Das Ganze', frage: V.ganz, felder: [{ label: '\\text{Ganzes} =', soll: n * t, nach: `\\text{ ${V.e}}` }], tipps: ['Nimm einen Teil mal die Anzahl der Teile.'], loesung: `\\(${t} \\cdot ${n} = ${n * t}\\)` }),
    ] });
  },
  mittel: () => {
    const n = wahl([3, 4, 5, 6, 8]), z = zufall(2, n - 1), t = zufall(3, 15) * z, g = (t / z) * n, V = wahl(GROESSE);
    return folge({ text: V.satz(bt(z, n), t), schritte: [
      schritt({ id: 'e', titel: 'Ein Teil', frage: `Wie groß ist \\(${bt(1, n)}\\) des Ganzen?`, felder: [{ label: `${bt(1, n)} \\mathrel{=}`, soll: t / z, nach: `\\text{ ${V.e}}` }], tipps: [`\\(${z}\\) Teile sind ${t} ${V.e}. Wie groß ist einer?`], loesung: `\\(${t} : ${z} = ${t / z}\\)`, falsch: [{ werte: [t / n], hinweis: 'Teile durch den Zähler, nicht durch den Nenner.' }] }),
      schritt({ id: 'g', titel: 'Das Ganze', frage: V.ganz, felder: [{ label: '\\text{Ganzes} =', soll: g, nach: `\\text{ ${V.e}}` }], tipps: [`Das Ganze hat \\(${n}\\) solche Teile.`], loesung: `\\(${t / z} \\cdot ${n} = ${g}\\)` }),
      schritt({ id: 'r', titel: 'Rest', frage: V.rest, felder: [{ label: '\\text{Rest} =', soll: g - t, nach: `\\text{ ${V.e}}` }], tipps: ['Ganzes minus den bekannten Teil.'], loesung: `\\(${g} - ${t} = ${g - t}\\)` }),
    ] });
  },
  schwer: () => {
    if (Math.random() < 0.5) {
      const n = wahl([4, 5, 6, 7, 8]), z = teilerfremd(n), e = zufall(3, 14), rest = (n - z) * e;
      const name = wahl(['Ali', 'Sophie', 'Emre', 'Lea']);
      return folge({ text: `${name} hat \\(${bt(z, n)}\\) des Geldes ausgegeben. Jetzt sind noch ${rest} € übrig.`, schritte: [
        bruchSchritt({ id: 'a', titel: 'Anteil des Rests', frage: 'Welcher Anteil des Geldes ist noch übrig?', soll: B(n - z, n), tipps: [`Das Ganze sind \\(${bt(n, n)}\\).`], loesung: `\\(1 - ${bt(z, n)} = ${bt(n - z, n)}\\)` }),
        schritt({ id: 'g', titel: 'Anfangsbetrag', frage: `Wie viel Geld hatte ${name} am Anfang?`, felder: [{ label: '\\text{Geld} =', soll: n * e, nach: '\\text{ €}' }], tipps: [`Die ${rest} € sind \\(${bt(n - z, n)}\\). Wie viel ist dann \\(${bt(1, n)}\\)?`], loesung: `\\(${rest} : ${n - z} \\cdot ${n} = ${n * e}\\)` }),
      ] });
    }
    const n = wahl([3, 4, 5]), m = wahl([3, 4, 5]), rest1 = m * zufall(4, 9) * (n - 1), g = (rest1 / (n - 1)) * n, ende = rest1 - rest1 / m;
    return folge({ text: `In den Ferien liest Nele ein Buch. Am Montag liest sie \\(${bt(1, n)}\\) aller Seiten. Am Dienstag liest sie \\(${bt(1, m)}\\) der übrigen Seiten. Danach fehlen noch ${ende} Seiten.`, schritte: [
      schritt({ id: 'm', titel: 'Vor Dienstag', frage: 'Wie viele Seiten waren am Montagabend noch übrig?', felder: [{ label: '\\text{Seiten} =', soll: rest1 }], tipps: ['Rechne rückwärts: Zuerst nur den Dienstag betrachten.', `Die ${ende} Seiten sind \\(${bt(m - 1, m)}\\) vom Rest am Montagabend.`], loesung: `\\(${ende} : ${m - 1} \\cdot ${m} = ${rest1}\\)` }),
      schritt({ id: 'g', titel: 'Das ganze Buch', frage: 'Wie viele Seiten hat das Buch?', felder: [{ label: '\\text{Seiten} =', soll: g }], tipps: [`Die ${rest1} Seiten sind \\(${bt(n - 1, n)}\\) des Buches.`], loesung: `\\(${rest1} : ${n - 1} \\cdot ${n} = ${g}\\)` }),
    ] });
  },
};

const BAU = { bild: BILD, teil: TEIL, ganzes: GANZES };
export function neueAufgabe(stufe, art) {
  const a = artZweig(art, { bild: stufe, teil: stufe, ganzes: stufe }, stufe).art || wahl(arten).id;
  return BAU[a][stufe]();
}
