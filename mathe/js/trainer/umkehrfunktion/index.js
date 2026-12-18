// Trainer: Umkehrfunktionen bestimmen

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
import { z, fak, fakMal, folge, zahlSchritt, auswahlSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Umkehrfunktion';
export const stufen = ['leicht', 'mittel', 'schwer'];

// x − c bzw. + d ohne „− 0“ und „+ (−2)“
const xm = (c, v = 'x') => (c === 0 ? v : `${v} ${c > 0 ? '-' : '+'} ${Math.abs(c)}`);
const pl = (d) => (d === 0 ? '' : ` ${d > 0 ? '+' : '-'} ${Math.abs(d)}`);

const ARTEN = { leicht: ['linear', 'linear', 'potenz3'], mittel: ['linear', 'quadratisch', 'exp', 'potenz3'], schwer: ['quadratisch', 'exp', 'log', 'wurzel'] };

export function neueAufgabe(stufe) {
  const art = wahl(ARTEN[stufe]);
  let f, fi, tex, texI, plain, D, W, DI, xs, xsI, umstellen;
  if (art === 'linear') {
    const m = wahl([2, 3, -2, 0.5, 4, -1]), n = zufall(-5, 5) || 1;
    f = (x) => m * x + n; fi = (x) => (x - n) / m;
    tex = `f(x) = ${fak(m)}x ${n > 0 ? '+' : '-'} ${Math.abs(n)}`;
    texI = `f^{-1}(x) = \\dfrac{x ${n > 0 ? '-' : '+'} ${Math.abs(n)}}{${z(m)}}`; plain = `(x-(${n}))/(${m})`;
    D = '\\mathbb{R}'; W = '\\mathbb{R}'; xs = stellen(-4, 4); xsI = stellen(-4, 4);
    umstellen = `\\(y = ${fak(m)}x ${n > 0 ? '+' : '-'} ${Math.abs(n)} \\Rightarrow x = \\dfrac{y ${n > 0 ? '-' : '+'} ${Math.abs(n)}}{${z(m)}}\\)`;
  } else if (art === 'potenz3') {
    const a = wahl([1, 2, 8]), d = zufall(-3, 3);
    f = (x) => a * x ** 3 + d; fi = (x) => Math.cbrt((x - d) / a);
    tex = `f(x) = ${fak(a)}x^3${pl(d)}`;
    texI = `f^{-1}(x) = \\sqrt[3]{${a === 1 ? xm(d) : `\\dfrac{${xm(d)}}{${a}}`}}`;
    plain = `((x-(${d}))/${a})^(1/3)`;
    D = '\\mathbb{R}'; W = '\\mathbb{R}'; xs = stellen(-2, 2); xsI = stellen(d + 0.5, d + 20);
    umstellen = `\\(x^3 = ${a === 1 ? xm(d, 'y') : `\\dfrac{${xm(d, 'y')}}{${a}}`} \\Rightarrow x = \\sqrt[3]{${a === 1 ? xm(d, 'y') : `\\dfrac{${xm(d, 'y')}}{${a}}`}}\\)`;
  } else if (art === 'quadratisch') {
    const c = zufall(-2, 3), d = zufall(-3, 2);
    f = (x) => (x >= c ? (x - c) ** 2 + d : NaN); fi = (x) => (x >= d ? Math.sqrt(x - d) + c : NaN);
    tex = `f(x) = ${c === 0 ? 'x' : `(${xm(c)})`}^2${pl(d)},\\quad x \\ge ${c}`;
    texI = `f^{-1}(x) = \\sqrt{${xm(d)}}${pl(c)}`; plain = `sqrt(x-(${d}))+(${c})`;
    D = `[${c};\\infty)`; W = `[${d};\\infty)`; xs = stellen(c, c + 3); xsI = stellen(d + 0.1, d + 9);
    umstellen = `\\(${c === 0 ? 'x' : `(${xm(c)})`}^2 = ${xm(d, 'y')}\\); da \\(x \\ge ${c}\\): \\(x = \\sqrt{${xm(d, 'y')}}${pl(c)}\\)`;
  } else if (art === 'exp') {
    const b = wahl([2, 3, 10]), c = wahl([1, 2, 4]);
    f = (x) => c * b ** x; fi = (x) => (x > 0 ? Math.log(x / c) / Math.log(b) : NaN);
    tex = `f(x) = ${fakMal(c)}${b}^x`; texI = `f^{-1}(x) = \\log_{${b}}\\left(${c === 1 ? 'x' : `\\tfrac{x}{${c}}`}\\right)`; plain = `log_${b}(x/${c})`;
    D = '\\mathbb{R}'; W = '\\mathbb{R}_{>0}'; xs = stellen(-2, 2); xsI = stellen(0.2, 30);
    umstellen = `\\(${b}^x = \\tfrac{y}{${c}} \\Rightarrow x = \\log_{${b}}\\left(\\tfrac{y}{${c}}\\right)\\)`;
  } else if (art === 'log') {
    const d = zufall(-2, 2);
    f = (x) => (x > 0 ? Math.log(x) + d : NaN); fi = (x) => Math.exp(x - d);
    tex = `f(x) = \\ln(x)${pl(d)}`; texI = `f^{-1}(x) = \\mathrm{e}^{${xm(d)}}`; plain = `e^(x-(${d}))`;
    D = '\\mathbb{R}_{>0}'; W = '\\mathbb{R}'; xs = stellen(0.2, 8); xsI = stellen(-3, 3);
    umstellen = `\\(\\ln(x) = ${xm(d, 'y')} \\Rightarrow x = \\mathrm{e}^{${xm(d, 'y')}}\\)`;
  } else {
    const c = zufall(-3, 1), a = wahl([1, 2]);
    f = (x) => (x >= c ? a * Math.sqrt(x - c) : NaN); fi = (x) => (x >= 0 ? (x / a) ** 2 + c : NaN);
    tex = `f(x) = ${fak(a)}\\sqrt{${xm(c)}}`; texI = `f^{-1}(x) = ${a === 1 ? 'x^2' : `\\left(\\tfrac{x}{${a}}\\right)^2`}${pl(c)},\\ x \\ge 0`; plain = `(x/${a})^2+(${c})`;
    D = `[${c};\\infty)`; W = '[0;\\infty)'; xs = stellen(c + 0.1, c + 9); xsI = stellen(0.1, 4);
    umstellen = `\\(${a === 1 ? 'y' : `\\tfrac{y}{${a}}`} = \\sqrt{${xm(c)}} \\Rightarrow x = ${a === 1 ? 'y^2' : `\\left(\\tfrac{y}{${a}}\\right)^2`}${pl(c)}\\)`;
  }
  const opt = [D, W, '\\mathbb{R}', '\\mathbb{R}_{>0}', '[0;\\infty)'].filter((v, i, l) => l.indexOf(v) === i).slice(0, 4).map((v) => ({ id: v, text: `\\(D_{f^{-1}} = ${v}\\)` }));
  const y0 = f(wahl(xs.filter((x) => Number.isFinite(f(x)))));
  const y0r = +y0.toFixed(2);
  const sch = [
    termSchritt({ id: 'term', titel: 'Term der Umkehrfunktion', frage: 'Löse \\(y = f(x)\\) nach \\(x\\) auf und vertausche dann \\(x\\) und \\(y\\).', label: 'f^{-1}(x) =', f: fi, xs: xsI, plain,
      tipps: ['Schreibe \\(y = \\ldots\\), stelle nach \\(x\\) um, tausche die Variablen.', umstellen], loesung: `\\(${texI}\\)`,
      falsch: [{ f: (x) => 1 / f(x), hinweis: '\\(f^{-1}\\) ist nicht \\(\\frac{1}{f}\\) – es geht ums Umstellen nach \\(x\\).' }, { f, hinweis: 'Das ist noch \\(f\\) selbst. Stelle \\(y = f(x)\\) nach \\(x\\) um.' }] }),
    auswahlSchritt({ id: 'def', titel: 'Definitionsbereich', frage: 'Welchen Definitionsbereich hat \\(f^{-1}\\)?', optionen: opt, soll: W,
      tipps: ['Der Definitionsbereich von \\(f^{-1}\\) ist der Wertebereich von \\(f\\).', 'Welche \\(y\\)-Werte nimmt \\(f\\) an? Schau dir den Graphen von \\(f\\) an.'],
      hinweise: D !== W ? { [D]: 'Das ist der Definitionsbereich von \\(f\\). Beim Umkehren tauschen \\(D\\) und \\(W\\) die Rollen.' } : {}, loesung: `\\(D_{f^{-1}} = W_f = ${W}\\)` }),
    zahlSchritt({ id: 'wert', titel: 'Wert der Umkehrfunktion', frage: `Berechne \\(f^{-1}(${z(y0r)})\\) (zwei Nachkommastellen).`, felder: [{ label: `f^{-1}(${z(y0r)}) \\approx`, soll: fi(y0r) }],
      tipps: ['Einsetzen in den Term – oder: Für welches \\(x\\) ist \\(f(x) = \\ldots\\)?', `Setze \\(${z(y0r)}\\) für \\(x\\) in \\(${texI}\\) ein.`],
      falsch: Number.isFinite(f(y0r)) && Math.abs(f(y0r) - fi(y0r)) > 0.05 ? [{ werte: [f(y0r)], hinweis: 'Das ist \\(f(\\ldots)\\) – gesucht ist der Wert der Umkehrfunktion.' }] : [], loesung: `\\(f^{-1}(${z(y0r)}) \\approx ${z(+fi(y0r).toFixed(2))}\\)` }),
  ];
  const g = [{ f, farbe: FARBEN[0] }];
  return folge({ text: 'Bestimme die Umkehrfunktion.', tex,
    grafik: { funktionen: [...g, { f: (x) => x, farbe: '#cbd5e1', gestrichelt: true }], einheiten: { x: 12, y: 10 }, mitte: { x: 1, y: 1 } },
    schritte: sch, grafikNach: (sid) => (sid === 'term' ? { funktionen: [...g, { f: fi, farbe: FARBEN[1] }, { f: (x) => x, farbe: '#cbd5e1', gestrichelt: true }] } : null) });
}
