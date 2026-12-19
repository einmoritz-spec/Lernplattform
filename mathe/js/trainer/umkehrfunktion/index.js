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

function umkehr(stufe, typ) {
  const art = typ || wahl(ARTEN[stufe]);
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

// ---------- Umkehrfunktion am Graphen ----------
function graphisch(stufe) {
  const typ = wahl(stufe === 'leicht' ? ['lin', 'exp'] : ['exp', 'wurzel', 'pot3', 'lin']);
  const P = {
    lin: () => { const m = wahl([2, 0.5, 3]), n = wahl([-2, -1, 1, 2]); return { f: (x) => m * x + n, fi: (x) => (x - n) / m, tex: `f(x) = ${fak(m)}x ${n > 0 ? '+' : '-'} ${Math.abs(n)}`, x: wahl([1, 2, -1]) }; },
    exp: () => { const b = wahl([2, 3]); return { f: (x) => b ** x, fi: (x) => Math.log(x) / Math.log(b), tex: `f(x) = ${b}^x`, x: wahl(b === 2 ? [1, 2, -1] : [1, 2]) }; },
    wurzel: () => { const c = wahl([0, 1, -1]); return { f: (x) => (x >= c ? Math.sqrt(x - c) : NaN), fi: (x) => (x >= 0 ? x * x + c : NaN), tex: `f(x) = \\sqrt{${xm(c)}}`, x: c + wahl([1, 4]) }; },
    pot3: () => { const d = wahl([-1, 1, 0]); return { f: (x) => x ** 3 + d, fi: (x) => Math.cbrt(x - d), tex: `f(x) = x^3${pl(d)}`, x: wahl([1, -1]) }; },
  }[typ]();
  const { f, fi, tex } = P, x1 = P.x, y1 = f(x1);
  const SP = [{ id: 'yx', text: 'Spiegelung an der Geraden \\(y = x\\)' }, { id: 'x', text: 'Spiegelung an der \\(x\\)-Achse' }, { id: 'y', text: 'Spiegelung an der \\(y\\)-Achse' }];
  const x2 = typ === 'exp' ? wahl([1, 2]) : x1 === 1 ? 2 : 1;
  const y2 = f(x2);
  const sch = [
    auswahlSchritt({ id: 'sp', titel: 'Graph der Umkehrfunktion', frage: 'Wie entsteht der Graph von \\(f^{-1}\\) aus dem Graphen von \\(f\\)?', optionen: SP, soll: 'yx',
      tipps: ['Beim Umkehren werden \\(x\\) und \\(y\\) vertauscht.'], hinweise: { x: 'Die Spiegelung an der \\(x\\)-Achse liefert \\(-f(x)\\), nicht die Umkehrfunktion.', y: 'Die Spiegelung an der \\(y\\)-Achse liefert \\(f(-x)\\).' },
      loesung: 'Spiegelung an der Winkelhalbierenden \\(y = x\\) – \\(x\\) und \\(y\\) tauschen die Rollen.' }),
    zahlSchritt({ id: 'pkt', titel: 'Punkt auf dem Graphen von f⁻¹', frage: `Der Punkt \\(P(${z(x1)} \\mid ${z(+y1.toFixed(4))})\\) liegt auf dem Graphen von \\(f\\). Welcher Punkt liegt dann sicher auf dem Graphen von \\(f^{-1}\\)?`,
      felder: [{ label: 'x =', soll: y1 }, { label: 'y =', soll: x1 }], tipps: ['Koordinaten vertauschen.'], loesung: `\\(P'(${z(+y1.toFixed(4))} \\mid ${z(x1)})\\)`,
      falsch: [{ werte: [x1, y1], hinweis: 'Das ist noch \\(P\\) selbst – die Koordinaten werden vertauscht.' }, { werte: [x1, -y1], hinweis: 'Das wäre die Spiegelung an der \\(x\\)-Achse.' }] }),
    zahlSchritt({ id: 'wert', titel: 'Wert der Umkehrfunktion', frage: `Bestimme \\(f^{-1}(${z(+y2.toFixed(4))})\\) ohne den Term der Umkehrfunktion.`, felder: [{ label: `f^{-1}(${z(+y2.toFixed(4))}) =`, soll: x2 }],
      tipps: [`Gesucht ist das \\(x\\) mit \\(f(x) = ${z(+y2.toFixed(4))}\\).`], loesung: `\\(f(${x2}) = ${z(+y2.toFixed(4))}\\), also \\(f^{-1}(${z(+y2.toFixed(4))}) = ${x2}\\)`,
      falsch: [{ werte: [+f(y2).toFixed(4)].filter(Number.isFinite), hinweis: 'Das ist \\(f(\\ldots)\\) – gesucht ist umgekehrt das \\(x\\) zu diesem \\(y\\).' }].filter((q) => q.werte.length && Math.abs(q.werte[0] - x2) > 0.02) }),
  ];
  const g = [{ f, farbe: FARBEN[0] }, { f: (x) => x, farbe: '#cbd5e1', gestrichelt: true }];
  return folge({ text: 'Abgebildet ist der Graph von \\(f\\). Arbeite mit der Umkehrfunktion am Graphen.', tex,
    grafik: { funktionen: g, punkte: [], einheiten: { x: 12, y: 10 }, mitte: { x: 1, y: 1 } }, schritte: sch,
    grafikNach: (sid) => (sid === 'sp' ? { funktionen: [...g, { f: fi, farbe: FARBEN[1] }] } : sid === 'pkt' ? { punkte: [{ x: x1, y: y1, farbe: FARBEN[0] }, { x: y1, y: x1, farbe: FARBEN[1] }] } : null) });
}

export const arten = [
  { id: 'linear', titel: 'Lineare Funktionen' },
  { id: 'potenz', titel: 'Potenz- und quadratische Funktionen' },
  { id: 'explog', titel: 'Exponential- und Logarithmusfunktionen' },
  { id: 'wurzel', titel: 'Wurzelfunktionen' },
  { id: 'graph', titel: 'Umkehrfunktion am Graphen' },
];
const TYPEN = { linear: ['linear'], potenz: ['potenz3', 'quadratisch'], explog: ['exp', 'log'], wurzel: ['wurzel'] };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'graph') return graphisch(stufe);
  return umkehr(stufe, TYPEN[art] ? wahl(TYPEN[art]) : undefined);
}
