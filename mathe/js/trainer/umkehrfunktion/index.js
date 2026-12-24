// Trainer: Umkehrfunktionen bestimmen

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, mischen } from '../gemeinsam.js';
import { z, fak, fakMal, folge, zahlSchritt, auswahlSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Umkehrfunktion';
export const stufen = ['leicht', 'mittel', 'schwer'];

// x − c bzw. + d ohne „− 0“ und „+ (−2)“
const xm = (c, v = 'x') => (c === 0 ? v : `${v} ${c > 0 ? '-' : '+'} ${Math.abs(c)}`);
const pl = (d) => (d === 0 ? '' : ` ${d > 0 ? '+' : '-'} ${Math.abs(d)}`);

const ARTEN = { leicht: ['linear', 'linear', 'potenz3', 'quadratisch', 'exp'], mittel: ['linear', 'quadratisch', 'exp', 'potenz3', 'log', 'wurzel'], schwer: ['linear', 'quadratisch', 'exp', 'log', 'wurzel'] };
// endlicher oder sauber gekürzter Faktor vor x
const BRUECHE = [[3, 4], [2, 3], [-3, 2], [2, 5], [-1, 3], [-4, 3]];

function umkehr(stufe, typ) {
  const art = typ || wahl(ARTEN[stufe]);
  const L = stufe === 'leicht', S = stufe === 'schwer';
  let f, fi, tex, texI, plain, D, W, xs, xsI, umstellen;
  let proben; // Stellen x, an denen f(x) glatt ist: daraus entsteht die Frage nach f⁻¹(f(x))
  let zusatz = null;
  if (art === 'linear') {
    if (S) {
      const [p, q] = wahl(BRUECHE), n = wahl([-6, -4, -2, 2, 4, 6]);
      const m = p / q;
      f = (x) => m * x + n; fi = (x) => (x - n) / m;
      const mT = `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`, kT = `${p < 0 ? '-' : ''}\\tfrac{${q}}{${Math.abs(p)}}`;
      tex = `f(x) = ${mT}x ${n > 0 ? '+' : '-'} ${Math.abs(n)}`;
      texI = `f^{-1}(x) = ${kT}\\left(x ${n > 0 ? '-' : '+'} ${Math.abs(n)}\\right)`; plain = `(x-(${n}))*${q}/(${p})`;
      umstellen = `\\(y ${n > 0 ? '-' : '+'} ${Math.abs(n)} = ${mT}x\\). Teile durch \\(${mT}\\), also nimm mit dem Kehrbruch mal.`;
      proben = [q, -q, 2 * q];
      const s0 = n / (1 - m);
      if (Math.abs(s0 * 100 - Math.round(s0 * 100)) < 1e-9) zusatz = zahlSchritt({ id: 'schnitt', titel: 'Schnittpunkt mit der Umkehrfunktion', frage: 'An welcher Stelle schneiden sich die Graphen von \\(f\\) und \\(f^{-1}\\)?', felder: [{ label: 'x =', soll: s0 }],
        tipps: ['Beide Graphen liegen spiegelbildlich zur Geraden \\(y = x\\). Diese Gerade ist hier eine große Hilfe.', 'Löse \\(f(x) = x\\).'], loesung: `\\(${mT}x ${n > 0 ? '+' : '-'} ${Math.abs(n)} = x \\Rightarrow x = ${z(s0)}\\)` });
    } else {
      const m = wahl(L ? [2, 3, 4, 5] : [-2, -3, 0.5, -0.5, 4, -1, 0.25]), n = zufall(-5, 5) || 1;
      f = (x) => m * x + n; fi = (x) => (x - n) / m;
      tex = `f(x) = ${fak(m)}x ${n > 0 ? '+' : '-'} ${Math.abs(n)}`;
      texI = `f^{-1}(x) = \\dfrac{x ${n > 0 ? '-' : '+'} ${Math.abs(n)}}{${z(m)}}`; plain = `(x-(${n}))/(${m})`;
      umstellen = `\\(y = ${fak(m)}x ${n > 0 ? '+' : '-'} ${Math.abs(n)} \\Rightarrow x = \\dfrac{y ${n > 0 ? '-' : '+'} ${Math.abs(n)}}{${z(m)}}\\)`;
      proben = [2, 3, -2, 4];
    }
    D = '\\mathbb{R}'; W = '\\mathbb{R}'; xs = stellen(-4, 4); xsI = stellen(-4, 4);
  } else if (art === 'potenz3') {
    const a = L ? 1 : S ? wahl([-1, 8, -8]) : wahl([2, 8]), d = L ? zufall(-5, 5) || 1 : zufall(-4, 4);
    f = (x) => a * x ** 3 + d; fi = (x) => Math.cbrt((x - d) / a);
    tex = `f(x) = ${fak(a)}x^3${pl(d)}`;
    const q = (v) => (a === 1 ? xm(d, v) : a === -1 ? (d === 0 ? `-${v}` : `${d} - ${v}`) : `\\dfrac{${xm(d, v)}}{${a}}`);
    texI = `f^{-1}(x) = \\sqrt[3]{${q('x')}}`;
    plain = `((x-(${d}))/(${a}))^(1/3)`;
    D = '\\mathbb{R}'; W = '\\mathbb{R}'; xs = stellen(-2, 2); xsI = stellen(d + 0.5, d + 20);
    if (a < 0) xsI = stellen(d - 20, d - 0.5);
    umstellen = `\\(x^3 = ${q('y')} \\Rightarrow x = \\sqrt[3]{${q('y')}}\\)`;
    proben = [1, 2, -1, -2];
  } else if (art === 'quadratisch') {
    const a = S ? wahl([2, 0.5, 1]) : 1;
    const links = S && (a === 1 || Math.random() < 0.3); // linker Ast der Parabel
    const c = L ? 0 : zufall(-3, 3) || 1, d = L ? zufall(-5, 5) || 1 : zufall(-4, 3);
    const s = links ? -1 : 1;
    f = (x) => (s * (x - c) >= 0 ? a * (x - c) ** 2 + d : NaN); fi = (x) => (x >= d ? c + s * Math.sqrt((x - d) / a) : NaN);
    const rad = (v) => (a === 1 ? xm(d, v) : a === 0.5 ? `2 \\cdot (${xm(d, v)})` : `\\dfrac{${xm(d, v)}}{${a}}`);
    const qd = c === 0 ? 'x^2' : `(${xm(c)})^2`;
    tex = `f(x) = ${a === 0.5 ? '\\tfrac{1}{2}' : fak(a)}${qd}${pl(d)},\\quad x ${links ? '\\le' : '\\ge'} ${c}`;
    const wurzelT = (v) => (c === 0 ? `${links ? '-' : ''}\\sqrt{${rad(v)}}` : links ? `${c} - \\sqrt{${rad(v)}}` : `\\sqrt{${rad(v)}}${pl(c)}`);
    texI = `f^{-1}(x) = ${wurzelT('x')}`; plain = `(${c})+(${s})*sqrt((x-(${d}))/${a})`;
    D = links ? `(-\\infty;${c}]` : `[${c};\\infty)`; W = `[${d};\\infty)`; xs = links ? stellen(c - 3, c) : stellen(c, c + 3); xsI = stellen(d + 0.1, d + 9);
    umstellen = `\\(${qd.replace('x', 'x')} = ${rad('y')}\\). Wegen \\(x ${links ? '\\le' : '\\ge'} ${c}\\) gilt \\(x = ${wurzelT('y')}\\).`;
    proben = [c + s, c + 2 * s, c + 3 * s];
  } else if (art === 'exp') {
    const b = wahl(S ? [2, 3] : [2, 3, 10]), c = L ? 1 : S ? wahl([1, 3, 5]) : wahl([2, 4, 5]), k = S ? wahl([-2, -1, 1, 2]) : 0, d = S ? wahl([-3, -1, 1, 2]) : 0;
    f = (x) => c * b ** (x - k) + d; fi = (x) => (x > d ? Math.log((x - d) / c) / Math.log(b) + k : NaN);
    const hoch = k ? `{x ${k > 0 ? '-' : '+'} ${Math.abs(k)}}` : 'x';
    tex = `f(x) = ${fakMal(c)}${b}^${hoch}${pl(d)}`;
    const arg = (v) => (c === 1 ? xm(d, v) : `\\tfrac{${xm(d, v)}}{${c}}`);
    texI = `f^{-1}(x) = \\log_{${b}}\\left(${arg('x')}\\right)${pl(k)}`; plain = `log_${b}((x-(${d}))/${c})+(${k})`;
    D = '\\mathbb{R}'; W = d === 0 ? '\\mathbb{R}_{>0}' : `(${d};\\infty)`; xs = stellen(k - 2, k + 2); xsI = stellen(d + 0.2, d + 30);
    umstellen = `\\(${b}^${hoch.replace('x', 'x')} = ${arg('y')} \\Rightarrow x = \\log_{${b}}\\left(${arg('y')}\\right)${pl(k)}\\)`;
    proben = [k, k + 1, k + 2];
  } else if (art === 'log') {
    const d = L ? 0 : zufall(-3, 3) || 2, k = S ? wahl([-3, -2, -1, 1, 2, 3]) : 0;
    const b = S ? wahl([2, 3, 10]) : Math.E;
    const lnT = b === Math.E ? '\\ln' : `\\log_{${b}}`, eT = b === Math.E ? '\\mathrm{e}' : String(b);
    f = (x) => (x > k ? Math.log(x - k) / Math.log(b) + d : NaN); fi = (x) => b ** (x - d) + k;
    tex = `f(x) = ${lnT}(${xm(k)})${pl(d)}`;
    const hoch = (v) => (d === 0 ? `${eT}^{${v}}` : `${eT}^{${xm(d, v)}}`);
    texI = `f^{-1}(x) = ${hoch('x')}${pl(k)}`; plain = `${b === Math.E ? 'e' : b}^(x-(${d}))+(${k})`;
    D = k === 0 ? '\\mathbb{R}_{>0}' : `(${k};\\infty)`; W = '\\mathbb{R}'; xs = stellen(k + 0.2, k + 8); xsI = stellen(-3, 3);
    umstellen = `\\(${lnT}(${xm(k)}) = ${xm(d, 'y')} \\Rightarrow ${xm(k)} = ${hoch('y')}\\)${k ? ', danach noch nach \\(x\\) auflösen' : ''}.`;
    proben = b === Math.E ? [] : [k + 1, k + b, k + b * b];
  } else {
    const c = L ? 0 : zufall(-4, 3), a = S ? wahl([1, 2, -1, -2]) : L ? 1 : wahl([2, 3]), d = S ? wahl([-3, -2, -1, 1, 2, 3]) : L ? zufall(1, 4) : 0;
    f = (x) => (x >= c ? a * Math.sqrt(x - c) + d : NaN); fi = (x) => ((x - d) / a >= 0 ? ((x - d) / a) ** 2 + c : NaN);
    tex = `f(x) = ${fak(a)}\\sqrt{${xm(c)}}${pl(d)}`;
    const inn = (v) => (a === 1 ? (d === 0 ? `${v}^2` : `(${xm(d, v)})^2`) : a === -1 ? (d === 0 ? `(-${v})^2` : `(${d} - ${v})^2`) : `\\left(\\tfrac{${xm(d, v)}}{${a}}\\right)^2`);
    W = a > 0 ? `[${d};\\infty)` : `(-\\infty;${d}]`; D = `[${c};\\infty)`;
    texI = `f^{-1}(x) = ${inn('x')}${pl(c)},\\ x ${a > 0 ? '\\ge' : '\\le'} ${d}`; plain = `((x-(${d}))/(${a}))^2+(${c})`;
    xs = stellen(c + 0.1, c + 9); xsI = a > 0 ? stellen(d + 0.1, d + 5) : stellen(d - 5, d - 0.1);
    umstellen = `\\(${a === 1 ? xm(d, 'y') : a === -1 ? (d === 0 ? '-y' : `${d} - y`) : `\\tfrac{${xm(d, 'y')}}{${a}}`} = \\sqrt{${xm(c)}}\\). Quadrieren ergibt \\(x = ${inn('y')}${pl(c)}\\).`;
    proben = [c + 1, c + 4, c + 9];
  }
  const andere = art === 'wurzel' ? [W.startsWith('(') ? W.replace('(-\\infty;', '[').replace(']', ';\\infty)') : W.replace('[', '(-\\infty;').replace(';\\infty)', ']'), '[0;\\infty)'] : ['\\mathbb{R}_{>0}', '[0;\\infty)'];
  const opt = mischen([...new Set([W, D, '\\mathbb{R}', ...andere])].slice(0, 4)).map((v) => ({ id: v, text: `\\(D_{f^{-1}} = ${v}\\)` }));
  // Stelle x0, f(x0) = y0 ist glatt; beim natürlichen Logarithmus wird gerundet
  const x0 = proben.length ? wahl(proben) : null;
  const y0 = x0 === null ? (art === 'log' ? +(f(xs[0] + 1).toFixed(0)) : 1) : +f(x0).toFixed(6);
  const soll = fi(y0), glatt = Math.abs(soll * 100 - Math.round(soll * 100)) < 1e-7;
  const sch = [
    termSchritt({ id: 'term', titel: 'Term der Umkehrfunktion', frage: 'Löse \\(y = f(x)\\) nach \\(x\\) auf und vertausche dann \\(x\\) und \\(y\\).', label: 'f^{-1}(x) =', f: fi, xs: xsI, plain,
      tipps: ['Schreibe \\(y = \\ldots\\), stelle nach \\(x\\) um, tausche die Variablen.', umstellen], loesung: `\\(${texI}\\)`,
      falsch: [{ f: (x) => 1 / f(x), hinweis: '\\(f^{-1}\\) ist nicht \\(\\frac{1}{f}\\) – es geht ums Umstellen nach \\(x\\).' }, { f, hinweis: 'Das ist noch \\(f\\) selbst. Stelle \\(y = f(x)\\) nach \\(x\\) um.' }] }),
    auswahlSchritt({ id: 'def', titel: 'Definitionsbereich', frage: 'Welchen Definitionsbereich hat \\(f^{-1}\\)?', optionen: opt, soll: W,
      tipps: ['Der Definitionsbereich von \\(f^{-1}\\) ist der Wertebereich von \\(f\\).', 'Welche \\(y\\)-Werte nimmt \\(f\\) an? Schau dir den Graphen von \\(f\\) an.'],
      hinweise: D !== W ? { [D]: 'Das ist der Definitionsbereich von \\(f\\). Beim Umkehren tauschen \\(D\\) und \\(W\\) die Rollen.' } : {}, loesung: `\\(D_{f^{-1}} = W_f = ${W}\\)` }),
    zahlSchritt({ id: 'wert', titel: 'Wert der Umkehrfunktion', frage: `Berechne \\(f^{-1}(${z(y0)})\\)${glatt ? '' : ' (auf zwei Nachkommastellen)'}.`, felder: [{ label: `f^{-1}(${z(y0)}) ${glatt ? '=' : '\\approx'}`, soll }], tol: 0.006,
      tipps: ['Einsetzen in den Term – oder: Für welches \\(x\\) ist \\(f(x)\\) gleich dieser Zahl?', `Setze \\(${z(y0)}\\) für \\(x\\) in \\(f^{-1}(x)\\) ein.`],
      falsch: Number.isFinite(f(y0)) && Math.abs(f(y0) - soll) > 0.05 ? [{ werte: [f(y0)], hinweis: 'Das ist \\(f(\\ldots)\\) – gesucht ist der Wert der Umkehrfunktion.' }] : [], loesung: `\\(f^{-1}(${z(y0)}) ${glatt ? '=' : '\\approx'} ${z(+soll.toFixed(2))}\\)${glatt ? `, denn \\(f(${z(+soll.toFixed(2))}) = ${z(y0)}\\)` : ''}` }),
    ...(zusatz ? [zusatz] : []),
  ];
  const g = [{ f, farbe: FARBEN[0] }];
  return folge({ text: 'Bestimme die Umkehrfunktion.', tex,
    grafik: { funktionen: [...g, { f: (x) => x, farbe: '#cbd5e1', gestrichelt: true }], einheiten: { x: 12, y: 10 }, mitte: { x: 1, y: 1 } },
    schritte: sch, grafikNach: (sid) => (sid === 'term' ? { funktionen: [...g, { f: fi, farbe: FARBEN[1] }, { f: (x) => x, farbe: '#cbd5e1', gestrichelt: true }] } : null) });
}

// ---------- Umkehrfunktion am Graphen ----------
function graphisch(stufe) {
  const typ = wahl(stufe === 'leicht' ? ['lin', 'exp'] : stufe === 'mittel' ? ['exp', 'wurzel', 'pot3', 'lin'] : ['expd', 'expd', 'wurzel']);
  const P = {
    lin: () => { const m = wahl([2, 0.5, 3]), n = wahl([-2, -1, 1, 2]); return { f: (x) => m * x + n, fi: (x) => (x - n) / m, tex: `f(x) = ${fak(m)}x ${n > 0 ? '+' : '-'} ${Math.abs(n)}`, x: wahl([1, 2, -1]) }; },
    exp: () => { const b = wahl([2, 3]); return { f: (x) => b ** x, fi: (x) => Math.log(x) / Math.log(b), tex: `f(x) = ${b}^x`, x: wahl(b === 2 ? [1, 2, -1] : [1, 2]) }; },
    wurzel: () => { const c = wahl([0, 1, -1]); return { f: (x) => (x >= c ? Math.sqrt(x - c) : NaN), fi: (x) => (x >= 0 ? x * x + c : NaN), tex: `f(x) = \\sqrt{${xm(c)}}`, x: c + wahl([1, 4]), c }; },
    expd: () => { const b = wahl([2, 3]), d = wahl([-3, -2, -1, 1, 2]); return { f: (x) => b ** x + d, fi: (x) => (x > d ? Math.log(x - d) / Math.log(b) : NaN), tex: `f(x) = ${b}^x${pl(d)}`, x: wahl([1, 2]), d }; },
    pot3: () => { const d = wahl([-1, 1, 0]); return { f: (x) => x ** 3 + d, fi: (x) => Math.cbrt(x - d), tex: `f(x) = x^3${pl(d)}`, x: wahl([1, -1]) }; },
  }[typ]();
  const { f, fi, tex } = P, x1 = P.x, y1 = f(x1);
  const SP = [{ id: 'yx', text: 'Spiegelung an der Geraden \\(y = x\\)' }, { id: 'x', text: 'Spiegelung an der \\(x\\)-Achse' }, { id: 'y', text: 'Spiegelung an der \\(y\\)-Achse' }];
  const x2 = typ === 'exp' || typ === 'expd' ? (x1 === 1 ? 2 : 1) : typ === 'wurzel' ? (x1 - P.c === 1 ? P.c + 4 : P.c + 1) : x1 === 1 ? 2 : 1;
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
  if (stufe === 'schwer') {
    if (typ === 'expd') sch.push(zahlSchritt({ id: 'asym', titel: 'Asymptote von f⁻¹', frage: 'Der Graph von \\(f^{-1}\\) hat eine senkrechte Asymptote. Gib ihre Gleichung an.', felder: [{ label: 'x =', soll: P.d }],
      tipps: ['Welche waagrechte Asymptote hat \\(f\\)?', 'Spiegelt man an \\(y = x\\), wird aus der waagrechten Geraden \\(y = k\\) die senkrechte Gerade \\(x = k\\).'], loesung: `\\(f\\) hat die Asymptote \\(y = ${P.d}\\), also hat \\(f^{-1}\\) die Asymptote \\(x = ${P.d}\\).`,
      falsch: [{ werte: [0], hinweis: 'Der Graph von \\(f\\) wurde verschoben. Seine Asymptote ist nicht mehr die x-Achse.' }] }));
    else sch.push(zahlSchritt({ id: 'rand', titel: 'Randpunkt von f⁻¹', frage: 'In welchem Punkt beginnt der Graph von \\(f^{-1}\\)?', felder: [{ label: 'x =', soll: 0 }, { label: 'y =', soll: P.c }],
      tipps: ['Wo beginnt der Graph von \\(f\\)?', 'Vertausche die Koordinaten des Randpunkts.'], loesung: `\\(f\\) beginnt in \\((${P.c} \\mid 0)\\), also \\(f^{-1}\\) in \\((0 \\mid ${P.c})\\).` }));
  }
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
