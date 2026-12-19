// Trainer: Formeln umstellen – richtige Umstellung wählen, dann Wert berechnen

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Formeln umstellen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const FORMELN = {
  dreieck: () => { const g = 2 * zufall(2, 8), h = zufall(2, 9); return { was: 'Flächeninhalt eines Dreiecks', formel: 'A = \\frac{g \\cdot h}{2}', ziel: 'h', gegeben: { A: g * h / 2, g }, richtig: 'h = \\frac{2A}{g}', falsch: ['h = \\frac{A}{2g}', 'h = 2A \\cdot g', 'h = \\frac{A \\cdot g}{2}'], soll: h, rechnung: `h = \\frac{2 \\cdot ${g * h / 2}}{${g}} = ${h}` }; },
  umfang: () => { const a = zufall(2, 9), b = a + zufall(1, 8); return { was: 'Umfang eines Rechtecks', formel: 'U = 2a + 2b', ziel: 'b', gegeben: { U: 2 * a + 2 * b, a }, richtig: 'b = \\frac{U}{2} - a', falsch: ['b = U - 2a', 'b = \\frac{U - a}{2}', 'b = \\frac{U}{2} + a'], soll: b, rechnung: `b = \\frac{${2 * a + 2 * b}}{2} - ${a} = ${b}` }; },
  geschw: () => { const v = zufall(2, 9) * 5, t = zufall(2, 6); return { was: 'Geschwindigkeit', formel: 'v = \\frac{s}{t}', ziel: 't', gegeben: { s: v * t, v }, richtig: 't = \\frac{s}{v}', falsch: ['t = s \\cdot v', 't = \\frac{v}{s}', 't = s - v'], soll: t, rechnung: `t = \\frac{${v * t}}{${v}} = ${t}` }; },
  pyramide: () => { const G = zufall(2, 8) * 3, h = zufall(2, 6) ; return { was: 'Volumen einer Pyramide', formel: 'V = \\frac{G \\cdot h}{3}', ziel: 'h', gegeben: { V: G * h / 3, G }, richtig: 'h = \\frac{3V}{G}', falsch: ['h = \\frac{V}{3G}', 'h = \\frac{G}{3V}', 'h = 3V \\cdot G'], soll: h, rechnung: `h = \\frac{3 \\cdot ${G * h / 3}}{${G}} = ${h}` }; },
  weg: () => { const v = zufall(2, 8), t = zufall(2, 7), s0 = zufall(1, 9) * 5; return { was: 'Weg bei Anfangsstrecke', formel: 's = v \\cdot t + s_0', ziel: 't', gegeben: { s: v * t + s0, v, s0 }, richtig: 't = \\frac{s - s_0}{v}', falsch: ['t = \\frac{s}{v} - s_0', 't = \\frac{s}{v} + s_0', 't = (s - s_0) \\cdot v'], soll: t, rechnung: `t = \\frac{${v * t + s0} - ${s0}}{${v}} = ${t}` }; },
  trapez: () => { const a = zufall(2, 7), c = a + zufall(1, 6), h = 2 * zufall(1, 4); return { was: 'Flächeninhalt eines Trapezes', formel: 'A = \\frac{(a + c) \\cdot h}{2}', ziel: 'c', gegeben: { A: (a + c) * h / 2, a, h }, richtig: 'c = \\frac{2A}{h} - a', falsch: ['c = \\frac{2A}{h} + a', 'c = \\frac{A}{2h} - a', 'c = \\frac{2A - a}{h}'], soll: c, rechnung: `c = \\frac{2 \\cdot ${(a + c) * h / 2}}{${h}} - ${a} = ${c}` }; },
  zins: () => { const K = zufall(1, 8) * 100, p = zufall(1, 6), t = zufall(1, 4); return { was: 'Zinsen', formel: 'Z = \\frac{K \\cdot p \\cdot t}{100}', ziel: 'p', gegeben: { Z: K * p * t / 100, K, t }, richtig: 'p = \\frac{100 \\cdot Z}{K \\cdot t}', falsch: ['p = \\frac{Z}{100 \\cdot K \\cdot t}', 'p = \\frac{100 \\cdot Z \\cdot t}{K}', 'p = \\frac{K \\cdot t}{100 \\cdot Z}'], soll: p, rechnung: `p = \\frac{100 \\cdot ${K * p * t / 100}}{${K} \\cdot ${t}} = ${p}` }; },
  energie: () => { const m = 2 * zufall(1, 5), v = zufall(2, 8); return { was: 'Bewegungsenergie', formel: 'E = \\frac{1}{2} m v^2', ziel: 'm', gegeben: { E: m * v * v / 2, v }, richtig: 'm = \\frac{2E}{v^2}', falsch: ['m = \\frac{2E}{v}', 'm = \\frac{E}{2v^2}', 'm = 2E \\cdot v^2'], soll: m, rechnung: `m = \\frac{2 \\cdot ${m * v * v / 2}}{${v}^2} = ${m}` }; },
};
const POOL = { leicht: ['dreieck', 'umfang', 'geschw'], mittel: ['pyramide', 'weg', 'umfang', 'zins', 'dreieck'], schwer: ['trapez', 'zins', 'energie', 'weg'] };

export const arten = [
  { id: 'geometrie', titel: 'Geometrie: Flächen und Körper' },
  { id: 'physik', titel: 'Physik: Bewegung und Energie' },
  { id: 'geld', titel: 'Geld: Zinsen' },
];
const ARTPOOL = { geometrie: { leicht: ['dreieck', 'umfang'], mittel: ['pyramide', 'dreieck', 'umfang'], schwer: ['trapez', 'pyramide'] }, physik: { leicht: ['geschw'], mittel: ['weg', 'geschw'], schwer: ['energie', 'weg'] }, geld: { leicht: ['zins'], mittel: ['zins'], schwer: ['zins'] } };

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const f = FORMELN[wahl(ARTPOOL[art] ? ARTPOOL[art][stufe] : POOL[stufe])]();
  const werte = Object.entries(f.gegeben).map(([k, v]) => `${k.replace('s0', 's_0')} = ${v}`).join(',\\quad ');
  const opt = mischen([f.richtig, ...f.falsch]).map((t) => ({ id: t, text: `\\(${t}\\)` }));
  return folge({
    text: `${f.was}. Stelle die Formel nach \\(${f.ziel}\\) um.`, tex: f.formel,
    schritte: [
      auswahlSchritt({ id: 'um', titel: 'Umstellen', frage: `Welche Formel ist nach \\(${f.ziel}\\) umgestellt?`, optionen: opt, soll: f.richtig, tipps: ['Rechne rückwärts: Die zuletzt ausgeführte Rechenart zuerst umkehren (Äquivalenzumformung auf beiden Seiten).'], loesung: `\\(${f.richtig}\\)` }),
      zahlSchritt({ id: 'wert', titel: 'Einsetzen', frage: `Berechne \\(${f.ziel}\\) für \\(${werte}\\).`, felder: [{ label: `${f.ziel} =`, soll: f.soll }], tipps: ['Setze die Werte in die umgestellte Formel ein.'], loesung: `\\(${f.rechnung}\\)` }),
    ],
  });
}
