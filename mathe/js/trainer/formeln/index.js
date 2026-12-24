// Trainer: Formeln umstellen – richtige Umstellung wählen, dann Wert berechnen

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { zahl as z } from '../terme/helfer.js';

export const titel = 'Formeln umstellen';
export const stufen = ['leicht', 'mittel', 'schwer'];

// F(was, formel, ziel, gegeben, richtig, drei falsche, Ergebnis, Rechnung, Tipp)
const F = (was, formel, ziel, gegeben, richtig, falsch, soll, rechnung, tipp) => ({ was, formel, ziel, gegeben, richtig, falsch, soll, rechnung, tipp });
const g = (a, b) => zufall(a, b);
const GEOMETRIE = {
  leicht: [
    () => { const a = g(3, 12), b = g(2, 9); return F('Flächeninhalt eines Rechtecks', 'A = a \\cdot b', 'b', { A: a * b, a }, 'b = \\frac{A}{a}', ['b = A \\cdot a', 'b = A - a', 'b = \\frac{a}{A}'], b, `b = \\frac{${a * b}}{${a}}`, 'Womit wurde \\(b\\) verknüpft? Kehre diese Rechenart um.'); },
    () => { const a = g(3, 15); return F('Umfang eines Quadrats', 'U = 4a', 'a', { U: 4 * a }, 'a = \\frac{U}{4}', ['a = 4U', 'a = U - 4', 'a = \\frac{4}{U}'], a, `a = \\frac{${4 * a}}{4}`, 'Die Seite wurde mit 4 multipliziert.'); },
    () => { const a = g(5, 80), b = g(5, 80); return F('Winkel im Dreieck', '\\alpha + \\beta + \\gamma = 180^\\circ', '\\gamma', { '\\alpha': `${a}^\\circ`, '\\beta': `${b}^\\circ` }, '\\gamma = 180^\\circ - \\alpha - \\beta', ['\\gamma = 180^\\circ + \\alpha + \\beta', '\\gamma = \\alpha + \\beta - 180^\\circ', '\\gamma = 180^\\circ - \\alpha + \\beta'], 180 - a - b, `\\gamma = 180^\\circ - ${a}^\\circ - ${b}^\\circ`, 'Bringe die beiden anderen Winkel auf die andere Seite.'); },
  ],
  mittel: [
    () => { const x = 2 * g(2, 8), h = g(2, 9); return F('Flächeninhalt eines Dreiecks', 'A = \\frac{g \\cdot h}{2}', 'h', { A: x * h / 2, g: x }, 'h = \\frac{2A}{g}', ['h = \\frac{A}{2g}', 'h = 2A \\cdot g', 'h = \\frac{g}{2A}'], h, `h = \\frac{2 \\cdot ${x * h / 2}}{${x}}`, 'Erst den Nenner beseitigen, dann durch \\(g\\) teilen.'); },
    () => { const a = g(2, 9), b = a + g(1, 8); return F('Umfang eines Rechtecks', 'U = 2a + 2b', 'b', { U: 2 * a + 2 * b, a }, 'b = \\frac{U}{2} - a', ['b = U - 2a', 'b = \\frac{U - a}{2}', 'b = \\frac{U}{2} + a'], b, `b = \\frac{${2 * a + 2 * b}}{2} - ${a}`, 'Ziehe erst \\(2a\\) ab oder teile erst alles durch 2.'); },
    () => { const G = 3 * g(2, 8), h = g(2, 9); return F('Volumen einer Pyramide', 'V = \\frac{G \\cdot h}{3}', 'h', { V: G * h / 3, G }, 'h = \\frac{3V}{G}', ['h = \\frac{V}{3G}', 'h = \\frac{G}{3V}', 'h = 3V \\cdot G'], h, `h = \\frac{3 \\cdot ${G * h / 3}}{${G}}`, 'Erst mit 3 multiplizieren.'); },
  ],
  schwer: [
    () => { const a = g(2, 7), c = a + g(1, 6), h = 2 * g(1, 4); return F('Flächeninhalt eines Trapezes', 'A = \\frac{(a + c) \\cdot h}{2}', 'c', { A: (a + c) * h / 2, a, h }, 'c = \\frac{2A}{h} - a', ['c = \\frac{2A}{h} + a', 'c = \\frac{A}{2h} - a', 'c = \\frac{2A - a}{h}'], c, `c = \\frac{2 \\cdot ${(a + c) * h / 2}}{${h}} - ${a}`, 'Arbeite von außen nach innen: erst den Nenner, dann \\(h\\), zuletzt \\(a\\).'); },
    () => { const a = g(2, 8), b = g(2, 8), c = g(2, 8); return F('Oberfläche eines Quaders', 'O = 2ab + 2ac + 2bc', 'c', { O: 2 * (a * b + a * c + b * c), a, b }, 'c = \\frac{O - 2ab}{2a + 2b}', ['c = \\frac{O}{2a + 2b} - 2ab', 'c = \\frac{O + 2ab}{2a + 2b}', 'c = O - 2ab - 2a - 2b'], c, `c = \\frac{${2 * (a * b + a * c + b * c)} - ${2 * a * b}}{${2 * a + 2 * b}}`, '\\(c\\) kommt zweimal vor. Sortiere die Terme mit \\(c\\) auf eine Seite und klammere \\(c\\) aus.'); },
    () => { const a = g(2, 12), h = g(2, 9); return F('Volumen einer quadratischen Säule', 'V = a^2 \\cdot h', 'a', { V: a * a * h, h }, 'a = \\sqrt{\\frac{V}{h}}', ['a = \\frac{\\sqrt{V}}{h}', 'a = \\left(\\frac{V}{h}\\right)^2', 'a = \\frac{V}{2h}'], a, `a = \\sqrt{\\frac{${a * a * h}}{${h}}}`, 'Erst durch \\(h\\) teilen, dann das Quadrieren umkehren.'); },
  ],
};
const PHYSIK = {
  leicht: [
    () => { const v = g(2, 9) * 5, t = g(2, 6); return F('Geschwindigkeit', 'v = \\frac{s}{t}', 's', { v, t }, 's = v \\cdot t', ['s = \\frac{v}{t}', 's = \\frac{t}{v}', 's = v + t'], v * t, `s = ${v} \\cdot ${t}`, '\\(s\\) wurde durch \\(t\\) geteilt. Kehre das um.'); },
    () => { const I = g(2, 8), R = g(3, 20) * 5; return F('Ohmsches Gesetz', 'U = R \\cdot I', 'I', { U: R * I, R }, 'I = \\frac{U}{R}', ['I = U \\cdot R', 'I = \\frac{R}{U}', 'I = U - R'], I, `I = \\frac{${R * I}}{${R}}`, 'Womit wurde \\(I\\) multipliziert?'); },
  ],
  mittel: [
    () => { const v = g(2, 9) * 5, t = g(2, 6); return F('Geschwindigkeit', 'v = \\frac{s}{t}', 't', { s: v * t, v }, 't = \\frac{s}{v}', ['t = s \\cdot v', 't = \\frac{v}{s}', 't = s - v'], t, `t = \\frac{${v * t}}{${v}}`, 'Erst mit \\(t\\) multiplizieren, damit \\(t\\) aus dem Nenner kommt.'); },
    () => { const v = g(2, 8), t = g(2, 7), s0 = g(1, 9) * 5; return F('Weg mit Anfangsstrecke', 's = v \\cdot t + s_0', 't', { s: v * t + s0, v, s_0: s0 }, 't = \\frac{s - s_0}{v}', ['t = \\frac{s}{v} - s_0', 't = \\frac{s}{v} + s_0', 't = (s - s_0) \\cdot v'], t, `t = \\frac{${v * t + s0} - ${s0}}{${v}}`, 'Erst \\(s_0\\) abziehen, dann durch \\(v\\) teilen.'); },
    () => { const v = g(2, 9), V = g(2, 6) * 10; return F('Dichte', '\\rho = \\frac{m}{V}', 'V', { m: V * v, '\\rho': v }, 'V = \\frac{m}{\\rho}', ['V = m \\cdot \\rho', 'V = \\frac{\\rho}{m}', 'V = m - \\rho'], V, `V = \\frac{${V * v}}{${v}}`, 'Erst mit \\(V\\) multiplizieren.'); },
  ],
  schwer: [
    () => { const m = 2 * g(1, 5), v = g(2, 8); return F('Bewegungsenergie', 'E = \\frac{1}{2} m v^2', 'm', { E: m * v * v / 2, v }, 'm = \\frac{2E}{v^2}', ['m = \\frac{2E}{v}', 'm = \\frac{E}{2v^2}', 'm = 2E \\cdot v^2'], m, `m = \\frac{2 \\cdot ${m * v * v / 2}}{${v}^2}`, 'Erst mit 2 multiplizieren, dann durch \\(v^2\\) teilen.'); },
    () => { const C = wahl([10, 20, 25, 35, 40, 100]), Fz = C * 9 / 5 + 32; return F('Temperatur in Fahrenheit', 'F = \\frac{9}{5} C + 32', 'C', { F: Fz }, 'C = \\frac{5}{9} (F - 32)', ['C = \\frac{5}{9} F - 32', 'C = \\frac{9}{5} (F - 32)', 'C = \\frac{5}{9} (F + 32)'], C, `C = \\frac{5}{9} \\cdot (${Fz} - 32)`, 'Erst 32 abziehen, dann den Bruch umkehren.'); },
    () => { const a = wahl([2, 4, 6]), t = g(2, 8); return F('Weg beim Anfahren', 's = \\frac{1}{2} a t^2', 't', { s: a * t * t / 2, a }, 't = \\sqrt{\\frac{2s}{a}}', ['t = \\frac{2s}{a}', 't = \\sqrt{\\frac{s}{2a}}', 't = \\frac{\\sqrt{2s}}{a}'], t, `t = \\sqrt{\\frac{2 \\cdot ${a * t * t / 2}}{${a}}}`, 'Erst \\(t^2\\) allein stellen, dann die Wurzel ziehen.'); },
  ],
};
const GELD = {
  leicht: [
    () => { const p = g(2, 9), n = g(3, 15); return F('Gesamtpreis bei gleichem Stückpreis (\\(n\\) Karten zu je \\(e\\) €)', 'P = n \\cdot e', 'n', { P: n * p, e: p }, 'n = \\frac{P}{e}', ['n = P \\cdot e', 'n = \\frac{e}{P}', 'n = P - e'], n, `n = \\frac{${n * p}}{${p}}`, 'Womit wurde \\(n\\) multipliziert?'); },
    () => { const K = g(2, 20) * 100, p = g(2, 5); return F('Jahreszinsen', 'Z = K \\cdot \\frac{p}{100}', 'K', { Z: K * p / 100, p }, 'K = \\frac{100 \\cdot Z}{p}', ['K = \\frac{Z \\cdot p}{100}', 'K = \\frac{p}{100 \\cdot Z}', 'K = 100 \\cdot Z - p'], K, `K = \\frac{100 \\cdot ${K * p / 100}}{${p}}`, 'Erst mit 100 multiplizieren, dann durch \\(p\\) teilen.'); },
  ],
  mittel: [
    () => { const K = g(1, 8) * 100, p = g(1, 6), t = g(2, 4); return F('Zinsen für \\(t\\) Jahre', 'Z = \\frac{K \\cdot p \\cdot t}{100}', 'p', { Z: K * p * t / 100, K, t }, 'p = \\frac{100 \\cdot Z}{K \\cdot t}', ['p = \\frac{Z}{100 \\cdot K \\cdot t}', 'p = \\frac{100 \\cdot Z \\cdot t}{K}', 'p = \\frac{K \\cdot t}{100 \\cdot Z}'], p, `p = \\frac{100 \\cdot ${K * p * t / 100}}{${K} \\cdot ${t}}`, 'Erst den Nenner beseitigen, dann durch alles teilen, was bei \\(p\\) steht.'); },
    () => { const gr = g(5, 25), p = g(2, 9), n = g(3, 20); return F('Kosten mit Grundgebühr \\(g\\) und Preis \\(e\\) je Stück', 'K = g + n \\cdot e', 'n', { K: gr + n * p, g: gr, e: p }, 'n = \\frac{K - g}{e}', ['n = \\frac{K}{e} - g', 'n = (K - g) \\cdot e', 'n = \\frac{K + g}{e}'], n, `n = \\frac{${gr + n * p} - ${gr}}{${p}}`, 'Erst die Grundgebühr abziehen.'); },
  ],
  schwer: [
    () => { const K = g(2, 30) * 100, p = g(2, 5); return F('Kontostand nach einem Jahr', 'E = K \\cdot \\left(1 + \\frac{p}{100}\\right)', 'K', { E: K * (100 + p) / 100, p }, 'K = \\frac{E}{1 + \\frac{p}{100}}', ['K = E \\cdot \\left(1 - \\frac{p}{100}\\right)', 'K = E - \\frac{p}{100}', 'K = \\frac{E}{1 - \\frac{p}{100}}'], K, `K = \\frac{${z(K * (100 + p) / 100)}}{${z(1 + p / 100)}}`, 'Die ganze Klammer ist ein Faktor. Teile durch sie.'); },
    () => { const K = g(2, 20) * 100, p = g(2, 6); return F('Kontostand nach einem Jahr', 'E = K + \\frac{K \\cdot p}{100}', 'p', { E: K + K * p / 100, K }, 'p = \\frac{100 (E - K)}{K}', ['p = \\frac{100 E}{K} - K', 'p = \\frac{E - K}{100 K}', 'p = 100 E - K'], p, `p = \\frac{100 \\cdot (${K + K * p / 100} - ${K})}{${K}}`, 'Erst \\(K\\) abziehen, dann den Bruch auflösen.'); },
    () => { const K = g(2, 9) * 600, p = g(2, 6), t = wahl([30, 60, 90, 120]); return F('Tageszinsen', 'Z = \\frac{K \\cdot p \\cdot t}{100 \\cdot 360}', 't', { Z: z(K * p * t / 36000), K, p }, 't = \\frac{36\\,000 \\cdot Z}{K \\cdot p}', ['t = \\frac{K \\cdot p}{36\\,000 \\cdot Z}', 't = \\frac{Z \\cdot K \\cdot p}{36\\,000}', 't = \\frac{360 \\cdot Z}{100 \\cdot K \\cdot p}'], t, `t = \\frac{36\\,000 \\cdot ${z(K * p * t / 36000)}}{${K} \\cdot ${p}}`, 'Fasse zuerst \\(100 \\cdot 360\\) zusammen.'); },
  ],
};
const POOL = { geometrie: GEOMETRIE, physik: PHYSIK, geld: GELD };

export const arten = [
  { id: 'geometrie', titel: 'Geometrie: Flächen und Körper' },
  { id: 'physik', titel: 'Physik: Bewegung und Energie' },
  { id: 'geld', titel: 'Geld: Preise und Zinsen' },
];

export function neueAufgabe(stufe, art) {
  if (!POOL[art]) art = wahl(arten).id;
  const f = wahl(POOL[art][stufe] || POOL[art].mittel)();
  const werte = Object.entries(f.gegeben).map(([k, v]) => `${k} = ${v}`).join(',\\quad ');
  const opt = mischen([f.richtig, ...f.falsch]).map((t) => ({ id: t, text: `\\(${t}\\)` }));
  return folge({
    text: `${f.was}. Stelle die Formel nach \\(${f.ziel}\\) um.`, tex: f.formel,
    schritte: [
      auswahlSchritt({ id: 'um', titel: 'Umstellen', frage: `Welche Formel ist nach \\(${f.ziel}\\) umgestellt?`, optionen: opt, soll: f.richtig, tipps: [f.tipp, 'Rechne auf beiden Seiten dasselbe. Die zuletzt ausgeführte Rechenart kehrst du zuerst um.'], loesung: `\\(${f.richtig}\\)` }),
      zahlSchritt({ id: 'wert', titel: 'Einsetzen', frage: `Berechne \\(${f.ziel}\\) für \\(${werte}\\).`, felder: [{ label: `${f.ziel} =`, soll: f.soll }], tipps: ['Setze die Werte in die umgestellte Formel ein.', `\\(${f.rechnung}\\)`], loesung: `\\(${f.rechnung} = ${z(f.soll)}\\)` }),
    ],
  });
}
