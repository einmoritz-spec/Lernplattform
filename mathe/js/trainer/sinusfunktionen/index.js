// Trainer: Sinusfunktionen f(x) = a·sin(b·(x − c)) + d

import { FARBEN } from '../../ui/grafik.js';
import { wahl } from '../gemeinsam.js';
import { z, fakMal, folge, zahlSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Sinusfunktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const PI = Math.PI;
const piTex = (v) => {
  const k = v / PI;
  for (const n of [1, 2, 3, 4, 6]) {
    const m = Math.round(k * n);
    if (Math.abs(k * n - m) < 1e-9) {
      if (m === 0) return '0';
      const s = m < 0 ? '-' : '', am = Math.abs(m);
      return n === 1 ? `${s}${am === 1 ? '' : am}\\pi` : `${s}\\tfrac{${am === 1 ? '' : am}\\pi}{${n}}`;
    }
  }
  return z(v);
};

export function neueAufgabe(stufe) {
  const a = wahl(stufe === 'leicht' ? [1, 2, 3] : [1, 2, 3, 0.5, -2, -1]);
  const b = wahl(stufe === 'leicht' ? [1, 2] : [1, 2, 3, 0.5, PI, PI / 2]);
  const c = stufe === 'schwer' ? wahl(b >= PI / 2 && b < 1.6 || b >= PI ? [1, -1, 0.5] : [PI / 2, -PI / 2, PI / 4, PI]) : 0;
  const d = stufe === 'leicht' ? 0 : wahl([-2, -1, 0, 1, 2]);
  const f = (x) => a * Math.sin(b * (x - c)) + d;
  const T = (2 * PI) / b;
  const bTex = b === 1 ? '' : b === PI ? '\\pi' : b === PI / 2 ? '\\tfrac{\\pi}{2}' : z(b);
  const innen = c === 0 ? `${bTex}x` : `${bTex}${bTex ? '\\left(' : ''}x ${c > 0 ? '-' : '+'} ${piTex(Math.abs(c)) === z(Math.abs(c)) ? z(Math.abs(c)) : piTex(Math.abs(c))}${bTex ? '\\right)' : ''}`;
  const tex = `f(x) = ${fakMal(a)}\\sin\\left(${innen}\\right)${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''}`;
  const sch = [
    zahlSchritt({ id: 'amp', titel: 'Amplitude', frage: 'Wie groß ist die Amplitude?', felder: [{ label: 'A =', soll: Math.abs(a) }],
      tipps: ['Die Amplitude ist der Betrag des Faktors vor dem Sinus.'], loesung: `\\(A = |${z(a)}| = ${z(Math.abs(a))}\\)`,
      falsch: [{ werte: [a], hinweis: 'Die Amplitude ist immer positiv (Betrag).' }] }),
    zahlSchritt({ id: 'per', titel: 'Periode', frage: 'Bestimme die Periodenlänge (z. B. als \\(2\\pi\\) oder \\(\\pi/2\\) eingeben).', felder: [{ label: 'p =', soll: T }], tol: 0.002,
      tipps: [`\\(p = \\dfrac{2\\pi}{b}\\) mit \\(b = ${bTex || '1'}\\)`], loesung: `\\(p = \\dfrac{2\\pi}{${bTex || '1'}} = ${piTex(T)}\\)`,
      falsch: [{ werte: [2 * PI * b], hinweis: 'Durch \\(b\\) teilen, nicht mit \\(b\\) malnehmen.' }] }),
    zahlSchritt({ id: 'wb', titel: 'Wertebereich', frage: 'Zwischen welchen Werten schwankt \\(f(x)\\)?',
      felder: [{ label: 'y_{\\min} =', soll: d - Math.abs(a) }, { label: 'y_{\\max} =', soll: d + Math.abs(a) }],
      tipps: [`Mittellinie \\(y = ${d}\\), dazu ± Amplitude.`], loesung: `\\(W = [${z(d - Math.abs(a))};\\ ${z(d + Math.abs(a))}]\\)` }),
  ];
  if (stufe !== 'leicht') {
    const x0 = c + (stufe === 'schwer' ? T / 4 : T / 2);
    sch.push(zahlSchritt({ id: 'wert', titel: 'Funktionswert', frage: `Berechne \\(f\\left(${piTex(x0)}\\right)\\).`, felder: [{ label: `f(${piTex(x0)}) =`, soll: f(x0) }], tol: 0.006,
      tipps: ['Einsetzen; \\(\\sin\\) im Bogenmaß rechnen.'], loesung: `\\(f\\left(${piTex(x0)}\\right) = ${z(+f(x0).toFixed(3))}\\)` }));
  }
  if (stufe === 'leicht' || (d === 0 && c === 0)) {
    const ns = [0, T / 2, T];
    sch.push(zahlSchritt({ id: 'ns', titel: 'Nullstellen', frage: 'Nenne die ersten drei nicht-negativen Nullstellen.',
      felder: ns.map((x, i) => ({ label: `x_{${i + 1}} =`, soll: x })), tol: 0.002,
      tipps: [`Nullstellen liegen im Abstand einer halben Periode: \\(\\frac{p}{2} = ${piTex(T / 2)}\\).`],
      loesung: `\\(${ns.map((x, i) => `x_{${i + 1}} = ${piTex(x)}`).join(',\\ ')}\\)` }));
  }
  if (stufe === 'schwer') {
    sch.push(termSchritt({ id: 'term', titel: 'Gespiegelter Graph', frage: 'Spiegle den Graphen an der x-Achse. Wie lautet der neue Term?', label: 'g(x) =', f: (x) => -f(x), xs: stellen(-3, 3), plain: `-(${a}*sin(${b}*(x-(${c})))+(${d}))`,
      tipps: ['Spiegeln an der x-Achse: \\(g(x) = -f(x)\\)'], loesung: `\\(g(x) = -\\left(${tex.replace('f(x) = ', '')}\\right)\\)` }));
  }
  return folge({ text: 'Untersuche die Sinusfunktion (x im Bogenmaß).', tex,
    grafik: { funktionen: [], einheiten: { x: Math.max(8, T * 1.7), y: 2 * Math.abs(a) + 4 }, mitte: { x: c + T / 2, y: d } },
    schritte: sch, grafikNach: (sid) => (sid === 'amp' ? { funktionen: [{ f, farbe: FARBEN[0] }, { f: () => d, farbe: '#94a3b8', gestrichelt: true }] } : null) });
}
