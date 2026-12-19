// Trainer: Körper und Netze (Klasse 5/6) – Ecken, Kanten, Flächen, Oberfläche, Volumen

import { wahl, zufall, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Körper und Netze';
export const stufen = ['leicht', 'mittel', 'schwer'];

const prisma = (n, name) => ({ n: `${name} Prisma`, art: 'Ein', e: 2 * n, k: 3 * n, f: n + 2 });
const pyramide = (n, name) => ({ n: `${name} Pyramide`, art: 'Eine', e: n + 1, k: 2 * n, f: n + 1 });
const KOERPER = [
  { n: 'Würfel', alt: 'Spielwürfel', art: 'Ein', e: 8, k: 12, f: 6 }, { n: 'Quader', alt: 'Schuhkarton (ein Quader)', art: 'Ein', e: 8, k: 12, f: 6 },
  prisma(3, 'dreiseitiges'), prisma(5, 'fünfseitiges'), prisma(6, 'sechsseitiges'),
  pyramide(3, 'dreiseitige'), pyramide(4, 'quadratische'), pyramide(5, 'fünfseitige'), pyramide(6, 'sechsseitige'),
];
const EINHEITEN = ['cm', 'dm', 'm'];
const nach = (e, h = 1) => `\\text{ ${e}}${h > 1 ? `^${h}` : ''}`;

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const q = wahl(KOERPER);
    const GROESSEN = { f: { titel: 'Flächen', frage: 'Wie viele Flächen hat der Körper?', felder: [{ label: 'Flächen =', soll: q.f }], tipp: 'Seitenflächen und Grundfläche (bei Prismen auch die Deckfläche) zählen.', l: `${q.f}` },
      k: { titel: 'Kanten', frage: 'Wie viele Kanten hat der Körper?', felder: [{ label: 'Kanten =', soll: q.k }], tipp: 'Kanten an Grund- und Deckfläche, dazu die Kanten dazwischen.', l: `${q.k}` },
      e: { titel: 'Ecken', frage: 'Wie viele Ecken hat der Körper?', felder: [{ label: 'Ecken =', soll: q.e }], tipp: 'Zähle die Punkte, an denen Kanten zusammentreffen.', l: `${q.e}` } };
    const erst = wahl(['f', 'k', 'e']), rest = mischen(['f', 'k', 'e'].filter((x) => x !== erst));
    const name = q.alt ? wahl([q.n, q.alt]) : q.n;
    const g1 = GROESSEN[erst];
    return folge({ text: `${q.art} ${name}.`, tex: null, schritte: [
      zahlSchritt({ id: erst, titel: g1.titel, frage: g1.frage, felder: g1.felder, tipps: [g1.tipp], loesung: `\\(${g1.l}\\)` }),
      zahlSchritt({ id: 'r', titel: `${GROESSEN[rest[0]].titel} und ${GROESSEN[rest[1]].titel}`, frage: `Wie viele ${GROESSEN[rest[0]].titel} und wie viele ${GROESSEN[rest[1]].titel} hat er?`, felder: [...GROESSEN[rest[0]].felder, ...GROESSEN[rest[1]].felder], tipps: ['Eulersche Formel zur Kontrolle: \\(\\text{Ecken} + \\text{Flächen} - \\text{Kanten} = 2\\).'], loesung: `\\(${GROESSEN[rest[0]].l}\\) ${GROESSEN[rest[0]].titel}, \\(${GROESSEN[rest[1]].l}\\) ${GROESSEN[rest[1]].titel}` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = zufall(2, 9), u = wahl(EINHEITEN), typ = wahl(['kante', 'summe', 'netz']);
    const sum = 12 * a, ofl = 6 * a * a, vol = a ** 3;
    const sO = zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Wie groß ist die Oberfläche (Netz)?', felder: [{ label: 'O =', soll: ofl, nach: nach(u, 2) }], tipps: ['Das Netz besteht aus 6 Quadraten.'], loesung: `\\(6 \\cdot ${a}^2 = ${ofl}${nach(u, 2)}\\)` });
    const sV = zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Wie groß ist das Volumen?', felder: [{ label: 'V =', soll: vol, nach: nach(u, 3) }], tipps: ['\\(V = a \\cdot a \\cdot a\\)'], loesung: `\\(${a}^3 = ${vol}${nach(u, 3)}\\)` });
    if (typ === 'summe') {
      return folge({ text: `Die Kanten eines Würfels sind zusammen \\(${sum}\\,\\text{${u}}\\) lang.`, tex: null, schritte: [
        zahlSchritt({ id: 'g', titel: 'Kantenlänge', frage: 'Wie lang ist eine Kante?', felder: [{ label: 'a =', soll: a, nach: nach(u) }], tipps: ['Ein Würfel hat 12 gleich lange Kanten.'], loesung: `\\(${sum} : 12 = ${a}${nach(u)}\\)` }), sO, sV,
      ] });
    }
    if (typ === 'netz') {
      return folge({ text: `Das Netz eines Würfels hat die Gesamtfläche \\(${ofl}\\,\\text{${u}}^2\\).`, tex: null, schritte: [
        zahlSchritt({ id: 'f', titel: 'Eine Seitenfläche', frage: 'Wie groß ist eine einzelne Seitenfläche?', felder: [{ label: 'A =', soll: a * a, nach: nach(u, 2) }], tipps: ['Das Netz besteht aus 6 gleich großen Quadraten.'], loesung: `\\(${ofl} : 6 = ${a * a}${nach(u, 2)}\\)` }),
        zahlSchritt({ id: 'g', titel: 'Kantenlänge', frage: 'Wie lang ist eine Kante?', felder: [{ label: 'a =', soll: a, nach: nach(u) }], tipps: ['Welche Zahl mal sich selbst ergibt die Fläche eines Quadrats?'], loesung: `\\(a = \\sqrt{${a * a}} = ${a}${nach(u)}\\)` }), sV,
      ] });
    }
    return folge({ text: `Ein Würfel hat die Kantenlänge \\(a = ${a}\\,\\text{${u}}\\).`, tex: null, schritte: [
      zahlSchritt({ id: 'g', titel: 'Kantenlänge gesamt', frage: 'Wie lang sind alle Kanten zusammen?', felder: [{ label: 'Summe =', soll: sum, nach: nach(u) }], tipps: ['Ein Würfel hat 12 gleich lange Kanten.'], loesung: `\\(12 \\cdot ${a} = ${sum}${nach(u)}\\)` }), sO, sV,
    ] });
  }
  const [a, b, c] = [zufall(2, 8), zufall(2, 8), zufall(2, 8)];
  return folge({ text: `Ein Quader hat die Kanten \\(a = ${a}\\,\\text{cm}\\), \\(b = ${b}\\,\\text{cm}\\), \\(c = ${c}\\,\\text{cm}\\).`, tex: null, schritte: [
    zahlSchritt({ id: 'f', titel: 'Teilflächen', frage: 'Berechne die drei verschiedenen Rechtecke des Netzes: \\(a \\cdot b\\), \\(a \\cdot c\\), \\(b \\cdot c\\).', felder: [{ label: 'a·b =', soll: a * b }, { label: 'a·c =', soll: a * c }, { label: 'b·c =', soll: b * c }], tipps: ['Je zwei gegenüberliegende Flächen sind gleich groß.'], loesung: `\\(${a * b},\\ ${a * c},\\ ${b * c}\\ \\text{cm}^2\\)` }),
    zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Berechne die Oberfläche.', felder: [{ label: 'O =', soll: 2 * (a * b + a * c + b * c), nach: '\\text{ cm}^2' }], tipps: ['\\(O = 2 \\cdot (ab + ac + bc)\\)'], loesung: `\\(2 \\cdot (${a * b} + ${a * c} + ${b * c}) = ${2 * (a * b + a * c + b * c)}\\,\\text{cm}^2\\)` }),
    zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Berechne das Volumen.', felder: [{ label: 'V =', soll: a * b * c, nach: '\\text{ cm}^3' }], tipps: ['\\(V = a \\cdot b \\cdot c\\)'], loesung: `\\(${a * b * c}\\,\\text{cm}^3\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'zaehlen', titel: 'Ecken, Kanten, Flächen' },
  { id: 'wuerfel', titel: 'Würfel rückwärts' },
  { id: 'quader', titel: 'Quader: Oberfläche und Volumen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { zaehlen: 'leicht', wuerfel: 'mittel', quader: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
