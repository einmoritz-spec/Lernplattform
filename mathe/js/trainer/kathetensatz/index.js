// Trainer: Kathetensatz und Höhensatz im rechtwinkligen Dreieck

import { wahl, zufall } from '../gemeinsam.js';
import { nt, glatt } from '../koerper/teil.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Kathetensatz und Höhensatz';
export const stufen = ['leicht', 'mittel', 'schwer'];

const L = (p, q, farbe, br = 2) => ({ punkte: [p, q], farbe, fuellen: false, breite: br });
const DUNKEL = '#0f172a', GRAU = '#64748b';

// Dreieck ABC, rechter Winkel bei C, Hypotenuse AB = c = p + q, Höhe CH = h
function bild(p, q, h, stufeBeschr) {
  const A = [0, 0], B = [p + q, 0], Hf = [q, 0], C = [q, h];
  const t = (s, P, dx, dy, farbe = DUNKEL) => ({ x: P[0] + dx, y: P[1] + dy, text: s, farbe });
  const s = Math.max(p + q, h) * 0.07;
  return {
    raster: false, funktionen: [],
    polygone: [L(A, B, DUNKEL), L(B, C, DUNKEL), L(C, A, DUNKEL), L(C, Hf, FARBEN[1], 2.5), L([q - s, 0], [q - s, s], GRAU, 1.2), L([q - s, s], [q, s], GRAU, 1.2)],
    texte: [t('A', A, -s * 1.4, -s * 1.4), t('B', B, s * 0.8, -s * 1.4), t('C', C, 0, s * 1.6), t('H', Hf, 0, -s * 1.8), t('q', [q / 2, 0], 0, -s * 1.8, FARBEN[2]), t('p', [q + p / 2, 0], 0, -s * 1.8, FARBEN[0]), t('h', Hf, s * 1.2, h / 2, FARBEN[1])],
    punkte: [A, B, C, Hf].map(([x, y]) => ({ x, y, farbe: DUNKEL, r: 3.5 })),
    mitte: { x: (p + q) / 2, y: h / 2 }, einheiten: { x: (p + q) * 1.3 + 2, y: Math.max(h * 1.4 + 2, (p + q) * 0.9) },
  };
}

// p = m s², q = m t², h = m s t; Verhältnis der Abschnitte höchstens 9, damit die Figur gut lesbar bleibt
const PAARE = [[1, 2, 1], [1, 2, 2], [1, 2, 3], [1, 3, 1], [1, 3, 2], [2, 3, 1], [2, 3, 2], [2, 3, 3], [3, 4, 1], [2, 5, 1], [3, 5, 1], [4, 5, 1], [2, 5, 2], [3, 5, 2]];
// (s, t, m) mit s² + t² = Quadratzahl: alle Seiten ganzzahlig
const GANZ = [[3, 4, 1], [3, 4, 2], [3, 4, 3], [4, 3, 1], [4, 3, 2], [4, 3, 3], [5, 12, 1], [12, 5, 1], [3, 4, 4], [3, 4, 5], [4, 3, 4], [4, 3, 5], [5, 12, 2], [12, 5, 2]];

const Z = (id, titel, frage, label, soll, tipps, weg, nach = '') => {
  const g = glatt(soll);
  return zahlSchritt({ id, titel, frage: g ? frage : `${frage} Runde auf zwei Nachkommastellen.`, felder: [{ label: `${label} ${g ? '=' : '\\approx'}`, soll, nach }], tipps, loesung: `\\(${label} = ${weg} ${g ? '=' : '\\approx'} ${nt(soll)}\\)` });
};
const DREI = 'Im rechtwinkligen Dreieck \\(ABC\\) (rechter Winkel bei \\(C\\)) teilt die Höhe \\(h\\) die Hypotenuse \\(c\\) in die Abschnitte \\(p\\) (neben \\(B\\)) und \\(q\\) (neben \\(A\\)).';
const paar = (liste) => {
  const [s0, t0, m] = wahl(liste), [s, t] = wahl([true, false]) ? [s0, t0] : [t0, s0];
  return { s, t, m, p: m * s * s, q: m * t * t, h: m * s * t, c: m * (s * s + t * t) };
};
const aufgabe = (tex, p, q, schritte, text = DREI) => folge({ text, tex, grafik: bild(p, q, Math.sqrt(p * q)), schritte });
const seiten = (gegP) => (gegP ? { gn: 'p', sn: 'q', kn: 'a', an: 'b' } : { gn: 'q', sn: 'p', kn: 'b', an: 'a' });

function hoehensatz(stufe) {
  if (stufe === 'leicht') {
    const { p, q, h } = paar(PAARE);
    return aufgabe(`p = ${p},\\quad q = ${q}`, p, q, [
      Z('h2', 'Quadrat der Höhe', 'Berechne \\(h^2\\) mit dem Höhensatz.', 'h^2', p * q, ['Höhensatz: \\(h^2 = p \\cdot q\\)'], `${p} \\cdot ${q}`),
      Z('h', 'Höhe', 'Wie lang ist die Höhe \\(h\\)?', 'h', h, ['Zieh die Wurzel aus \\(h^2\\).'], `\\sqrt{${p * q}}`),
    ]);
  }
  if (stufe === 'mittel') {
    const { p, q, h, c } = paar(PAARE), gegP = wahl([true, false]), { gn, sn } = seiten(gegP), ge = gegP ? p : q, ges = gegP ? q : p;
    return aufgabe(`h = ${h},\\quad ${gn} = ${ge}`, p, q, [
      Z('q', 'Höhensatz', `Berechne den Abschnitt \\(${sn}\\).`, sn, ges, ['Höhensatz: \\(h^2 = p \\cdot q\\)', `Nach \\(${sn}\\) umstellen: durch \\(${gn}\\) teilen.`], `\\frac{${h}^2}{${ge}}`),
      Z('c', 'Hypotenuse', 'Wie lang ist die Hypotenuse \\(c\\)?', 'c', c, ['\\(c = p + q\\)'], `${p} + ${q}`),
      Z('A', 'Flächeninhalt', 'Wie groß ist der Flächeninhalt des Dreiecks?', 'A', (c * h) / 2, ['Grundseite \\(c\\), zugehörige Höhe \\(h\\).', '\\(A = \\tfrac12 \\cdot c \\cdot h\\)'], `\\tfrac12 \\cdot ${c} \\cdot ${h}`),
    ]);
  }
  if (wahl([true, false])) {
    // Rechteck in flächengleiches Quadrat verwandeln, dann rückwärts
    const x = zufall(5, 12), y = zufall(2, x - 2), h = Math.sqrt(x * y);
    return folge({ text: `Ein Rechteck mit den Seiten \\(${x}\\) cm und \\(${y}\\) cm soll mit dem Höhensatz in ein flächengleiches Quadrat verwandelt werden. Dazu wählt man \\(p = ${x}\\) cm und \\(q = ${y}\\) cm.`, grafik: bild(x, y, h), schritte: [
      Z('c', 'Hypotenuse', 'Wie lang ist die Hypotenuse, über der man den Thaleskreis zeichnet?', 'c', x + y, ['\\(c = p + q\\)'], `${x} + ${y}`, 'cm'),
      Z('h', 'Quadratseite', 'Wie lang ist die Seite des Quadrats?', 'h', h, ['Das Quadrat über der Höhe ist so groß wie das Rechteck aus \\(p\\) und \\(q\\).', '\\(h = \\sqrt{p \\cdot q}\\)'], `\\sqrt{${x} \\cdot ${y}}`, 'cm'),
      Z('r', 'Thaleskreis', 'Wie groß ist der Radius des Thaleskreises?', 'r', (x + y) / 2, ['Der Radius ist die halbe Hypotenuse.'], `\\tfrac{${x + y}}{2}`, 'cm'),
    ] });
  }
  // c und h gegeben: p und q über die quadratische Gleichung
  const { p, q, h, c } = paar(PAARE.filter(([s, t]) => s !== t)), gr = Math.max(p, q), kl = Math.min(p, q);
  return aufgabe(`c = ${c},\\quad h = ${h},\\quad p > q`, gr, kl, [
    Z('pq', 'Produkt', 'Wie groß ist \\(p \\cdot q\\)?', 'p \\cdot q', h * h, ['Höhensatz: \\(h^2 = p \\cdot q\\)'], `${h}^2`),
    Z('p', 'Größerer Abschnitt', 'Außerdem gilt \\(p + q = c\\). Wie lang ist \\(p\\)?', 'p', gr, [`Setze \\(q = ${c} - p\\) ein.`, `Löse \\(p \\cdot (${c} - p) = ${h * h}\\), zum Beispiel mit der pq-Formel.`], `\\tfrac{${c}}{2} + \\sqrt{\\left(\\tfrac{${c}}{2}\\right)^2 - ${h * h}}`),
    Z('q', 'Kleinerer Abschnitt', 'Wie lang ist \\(q\\)?', 'q', kl, ['\\(q = c - p\\)'], `${c} - ${gr}`),
  ]);
}

function kathetensatz(stufe) {
  const c0 = wahl([8, 9, 12, 16, 18, 20, 25, 27, 32, 36, 45, 50]);
  let f = 1, r = c0;
  for (let k = 2; k * k <= r; k++) while (r % (k * k) === 0) { r /= k * k; f *= k; }
  const liste = [];
  for (let k = 1; r * k * k < c0; k++) if (r * k * k >= c0 / 10 && r * k * k <= (9 * c0) / 10) liste.push(k);
  if (!liste.length) return kathetensatz(stufe);
  const k = wahl(liste), X = r * k * k, kat = r * f * k, gegP = wahl([true, false]), { gn, sn, kn, an } = seiten(gegP);
  const p = gegP ? X : c0 - X, q = gegP ? c0 - X : X, andere = Math.sqrt(c0 * (c0 - X)), nb = gegP ? 'B' : 'A';
  const tipp = [`Kathetensatz: \\(${kn}^2 = c \\cdot ${gn}\\)`, `\\(${gn}\\) ist der Abschnitt direkt neben \\(${nb}\\), unter der Kathete \\(${kn}\\).`];
  if (stufe === 'leicht') {
    return aufgabe(`c = ${c0},\\quad ${gn} = ${X}`, p, q, [
      Z('k2', 'Quadrat der Kathete', `Berechne \\(${kn}^2\\).`, `${kn}^2`, c0 * X, tipp, `${c0} \\cdot ${X}`),
      Z('a', 'Kathete', `Wie lang ist \\(${kn}\\)?`, kn, kat, [`Zieh die Wurzel aus \\(${kn}^2\\).`], `\\sqrt{${c0 * X}}`),
    ]);
  }
  if (stufe === 'mittel') {
    return aufgabe(`c = ${c0},\\quad ${gn} = ${X}`, p, q, [
      Z('q', 'Zweiter Abschnitt', `Berechne \\(${sn}\\).`, sn, c0 - X, ['\\(c = p + q\\)'], `${c0} - ${X}`),
      Z('a', 'Erste Kathete', `Berechne die Kathete \\(${kn}\\).`, kn, kat, tipp, `\\sqrt{${c0} \\cdot ${X}}`),
      Z('b', 'Zweite Kathete', `Berechne die Kathete \\(${an}\\).`, an, andere, [`Kathetensatz mit dem anderen Abschnitt: \\(${an}^2 = c \\cdot ${sn}\\)`], `\\sqrt{${c0} \\cdot ${c0 - X}}`),
    ]);
  }
  // rückwärts: Kathete und anliegender Abschnitt gegeben
  return aufgabe(`${kn} = ${kat},\\quad ${gn} = ${X}`, p, q, [
    Z('c', 'Hypotenuse', 'Wie lang ist die Hypotenuse \\(c\\)?', 'c', c0, [`Kathetensatz: \\(${kn}^2 = c \\cdot ${gn}\\)`, `Nach \\(c\\) umstellen: durch \\(${gn}\\) teilen.`], `\\frac{${kat}^2}{${X}}`),
    Z('q', 'Zweiter Abschnitt', `Berechne \\(${sn}\\).`, sn, c0 - X, ['\\(c = p + q\\)'], `${c0} - ${X}`),
    Z('h', 'Höhe', 'Berechne die Höhe \\(h\\).', 'h', Math.sqrt(X * (c0 - X)), ['Höhensatz: \\(h^2 = p \\cdot q\\)'], `\\sqrt{${X} \\cdot ${c0 - X}}`),
  ]);
}

function kombiniert(stufe) {
  if (stufe === 'leicht') {
    const { p, q, c, h } = paar(PAARE), gegP = wahl([true, false]), { gn, sn } = seiten(gegP), ge = gegP ? p : q, ges = gegP ? q : p;
    return aufgabe(`c = ${c},\\quad ${gn} = ${ge}`, p, q, [
      Z('q', 'Zweiter Abschnitt', `Berechne \\(${sn}\\).`, sn, ges, ['\\(c = p + q\\)'], `${c} - ${ge}`),
      Z('h', 'Höhe', 'Berechne die Höhe \\(h\\).', 'h', h, ['Höhensatz: \\(h^2 = p \\cdot q\\)'], `\\sqrt{${p} \\cdot ${q}}`),
    ]);
  }
  const { s, t, m, p, q, h, c } = paar(GANZ), a = m * s * Math.round(Math.sqrt(s * s + t * t)), b = m * t * Math.round(Math.sqrt(s * s + t * t));
  if (stufe === 'mittel') {
    const gesK = wahl(['a', 'b']), kat = gesK === 'a' ? a : b, ab = gesK === 'a' ? p : q, abn = gesK === 'a' ? 'p' : 'q';
    return aufgabe(`p = ${p},\\quad q = ${q}`, p, q, [
      Z('h', 'Höhe', 'Berechne die Höhe \\(h\\).', 'h', h, ['Höhensatz: \\(h^2 = p \\cdot q\\)'], `\\sqrt{${p} \\cdot ${q}}`),
      Z('c', 'Hypotenuse', 'Berechne die Hypotenuse \\(c\\).', 'c', c, ['\\(c = p + q\\)'], `${p} + ${q}`),
      Z('k', 'Kathetensatz', `Berechne die Kathete \\(${gesK}\\).`, gesK, kat, [`Kathetensatz: \\(${gesK}^2 = c \\cdot ${abn}\\)`, `\\(${abn}\\) ist der Abschnitt unter der Kathete \\(${gesK}\\).`], `\\sqrt{${c} \\cdot ${ab}}`),
    ]);
  }
  const gegA = wahl([true, false]), { gn, sn } = seiten(gegA), kv = gegA ? a : b, andere = gegA ? b : a, kn = gegA ? 'a' : 'b', an = gegA ? 'b' : 'a', pa = gegA ? p : q, rest = gegA ? q : p;
  if (wahl([true, false])) {
    return aufgabe(`a = ${a},\\quad b = ${b}`, p, q, [
      Z('c', 'Hypotenuse', 'Berechne die Hypotenuse \\(c\\).', 'c', c, ['Satz des Pythagoras.'], `\\sqrt{${a}^2 + ${b}^2}`),
      Z('p', 'Abschnitt', `Berechne den Abschnitt \\(${gn}\\).`, gn, pa, [`Kathetensatz: \\(${kn}^2 = c \\cdot ${gn}\\)`], `\\frac{${kv}^2}{${c}}`),
      Z('h', 'Höhe', 'Berechne die Höhe \\(h\\).', 'h', h, ['Zweiten Abschnitt bestimmen, dann Höhensatz.', 'Oder Fläche auf zwei Arten: \\(a \\cdot b = c \\cdot h\\).'], `\\frac{${a} \\cdot ${b}}{${c}}`),
    ]);
  }
  return aufgabe(`${kn} = ${kv},\\quad c = ${c}`, p, q, [
    Z('p', 'Abschnitt', `Berechne den Abschnitt \\(${gn}\\).`, gn, pa, [`Kathetensatz: \\(${kn}^2 = c \\cdot ${gn}\\)`], `\\frac{${kv}^2}{${c}}`),
    Z('h', 'Höhe', 'Berechne die Höhe \\(h\\).', 'h', h, [`Zweiten Abschnitt \\(${sn} = c - ${gn}\\) bestimmen.`, 'Dann Höhensatz \\(h^2 = p \\cdot q\\).'], `\\sqrt{${pa} \\cdot ${rest}}`),
    Z('k', 'Zweite Kathete', `Berechne die Kathete \\(${an}\\).`, an, andere, ['Satz des Pythagoras oder Kathetensatz mit dem anderen Abschnitt.'], `\\sqrt{${c}^2 - ${kv}^2}`),
  ]);
}

// Aufgabenarten: jede Art hat eigene Aufgaben in drei Stufen
const BAU = { hoehensatz, kathetensatz, kombiniert };
export const arten = [
  { id: 'hoehensatz', titel: 'Höhensatz' },
  { id: 'kathetensatz', titel: 'Kathetensatz' },
  { id: 'kombiniert', titel: 'Alle Sätze kombiniert' },
];
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(Object.keys(BAU));
  return BAU[art](stufe);
}
