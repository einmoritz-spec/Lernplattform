// Trainer: Funktionenscharen und Ortskurven (erhöhtes Niveau)
import { wahl, zufall, mischen, termGleich, zahlWert } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Funktionenscharen und Ortskurven';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'extrempunkte', titel: 'Extrempunkte mit Parameter' },
  { id: 'ortskurve', titel: 'Ortskurven' },
  { id: 'gemeinsam', titel: 'Gemeinsame Punkte der Schar' },
  { id: 'parameter', titel: 'Parameter zu einer Eigenschaft bestimmen' },
];

// Summen schön schreiben: [[Zahl, 'x^2'], …] → "x^2 - 4x + 3"
const summe = (teile) => {
  let s = '';
  for (const [k, m] of teile) {
    if (!k) continue;
    const b = Math.abs(k), zahl = b === 1 && m ? '' : String(b);
    s += s ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : '';
    s += zahl + m;
  }
  return s || '0';
};
const inKl = (v) => (v < 0 ? `(${v})` : String(v));

// Schritt mit einem oder zwei Termen (Reihenfolge bei zweien egal)
function terme({ id, titel: tt, frage, felder, vars = ['a'], tipps, loesung, falsch = [] }) {
  const namen = felder.map((_, i) => `t${i + 1}`);
  const soll = Object.fromEntries(felder.map((f, i) => [namen[i], f.soll]));
  return {
    id, titel: tt, frage, _soll: soll, _antwort: soll,
    eingabe: { art: 'felder', felder: felder.map((f, i) => ({ name: namen[i], label: f.label, breit: true })) },
    pruefe: (w) => {
      const passt = (i, j) => termGleich(w[namen[i]] ?? '', felder[j].soll, vars);
      if (felder.length === 1 ? passt(0, 0) : (passt(0, 0) && passt(1, 1)) || (passt(0, 1) && passt(1, 0))) return { ok: true };
      for (const [expr, hinweis] of falsch) if (namen.some((n) => termGleich(w[n] ?? '', expr, vars))) return { ok: false, hinweis };
      return { ok: false, hinweis: tipps[0] };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}

// Scharbild: Kurven für einige Parameterwerte, erst nach dem letzten Schritt
function aufgabe({ text, tex, schritte, f, werte = [1, 2, 3], ort = null, mitte = { x: 0, y: 0 }, einheiten = { x: 12, y: 14 } }) {
  const letzter = schritte[schritte.length - 1].id;
  return folge({
    text, tex, schritte,
    grafik: f ? { funktionen: [], mitte, einheiten } : null,
    grafikNach: f ? (sid) => (sid === letzter ? {
      funktionen: [...werte.map((a, i) => ({ f: (x) => f(x, a), farbe: FARBEN[i] })), ...(ort ? [{ f: ort, farbe: '#0f172a', gestrichelt: true, breite: 2 }] : [])],
    } : { funktionen: [] }) : null,
  });
}

const ABL_TIPP = 'Leite nach \\(x\\) ab. Der Parameter \\(a\\) wird wie eine Zahl behandelt.';
const ablSchritt = (soll, tex, falsch = []) => terme({
  id: 'abl', titel: 'Ableitung', frage: 'Bilde \\(f_a\'(x)\\).', vars: ['x', 'a'],
  felder: [{ label: "f_a'(x) =", soll }],
  tipps: [ABL_TIPP, 'Ein Summand ohne \\(x\\) wird beim Ableiten zu 0, auch wenn er \\(a\\) enthält.'],
  loesung: `\\(f_a'(x) = ${tex}\\)`, falsch,
});

// ---------- Scharen mit einer besonderen Extremstelle ----------
// xE, yE: Koordinaten in a; ort: Ortskurve in x
const SCHAREN = {
  parabel: () => {
    const k = wahl([1, 2]), c = zufall(-3, 4);
    return {
      tex: summe([[1, 'x^2'], [-2 * k, 'ax'], [c, '']]), f: (x, a) => x * x - 2 * k * a * x + c,
      abl: `2x-${2 * k}a`, ablTex: summe([[2, 'x'], [-2 * k, 'a']]),
      xE: `${k}a`, xTex: summe([[k, 'a']]), yE: `(${c})-${k * k}a^2`, yTex: summe([[-k * k, 'a^2'], [c, '']]),
      art: 'Tiefpunkt', ort: (x) => c - x * x, ortS: `(${c})-x^2`, ortTex: summe([[-1, 'x^2'], [c, '']]), ax: k === 1 ? 'x' : `x/${k}`, axTex: k === 1 ? 'x' : `\\frac{x}{${k}}`,
    };
  },
  parabelMitte: () => {
    const b = wahl([2, 3, 4, 5, -2, -3]);
    return {
      tex: summe([[1, 'x^2'], [-2, 'ax'], [b, 'a']]), f: (x, a) => x * x - 2 * a * x + b * a,
      abl: '2x-2a', ablTex: '2x - 2a', xE: 'a', xTex: 'a', yE: `(${b})a-a^2`, yTex: summe([[-1, 'a^2'], [b, 'a']]),
      art: 'Tiefpunkt', ort: (x) => -x * x + b * x, ortS: `-x^2+(${b})x`, ortTex: summe([[-1, 'x^2'], [b, 'x']]), ax: 'x', axTex: 'x',
    };
  },
  expLinear: () => {
    const k = zufall(-2, 3);
    const inner = summe([[1, 'x'], [-1, 'a'], [k, '']]);
    return {
      tex: `(${inner}) \\cdot e^{x}`, f: (x, a) => (x - a + k) * Math.exp(x), werte: [0, 1, 2],
      abl: `(x-a+(${k + 1}))*e^x`, ablTex: `(${summe([[1, 'x'], [-1, 'a'], [k + 1, '']])}) \\cdot e^{x}`,
      xE: `a-(${k + 1})`, xTex: summe([[1, 'a'], [-(k + 1), '']]), yE: `-e^(a-(${k + 1}))`, yTex: `-e^{${summe([[1, 'a'], [-(k + 1), '']])}}`,
      art: 'Tiefpunkt', ort: (x) => -Math.exp(x), ortS: '-e^x', ortTex: '-e^{x}', ax: `x+(${k + 1})`, axTex: summe([[1, 'x'], [k + 1, '']]),
    };
  },
};

function extrempunkte(stufe) {
  if (stufe === 'mittel') {
    const k = wahl([1, 2]), c = zufall(-3, 3);
    // f = x^3 − 3k²a²x + c, a > 0
    const K = k * k, hy = `${2 * K * k}a^3+(${c})`, ty = `(${c})-${2 * K * k}a^3`;
    const tex = summe([[1, 'x^3'], [-3 * K, 'a^2x'], [c, '']]);
    return aufgabe({
      text: 'Gegeben ist die Schar \\(f_a\\) mit \\(a > 0\\). Bestimme ihre Extrempunkte in Abhängigkeit von \\(a\\).', tex: `f_a(x) = ${tex}`,
      f: (x, a) => x ** 3 - 3 * K * a * a * x + c, werte: k === 1 ? [1, 1.5, 2] : [0.5, 0.75, 1],
      schritte: [
        ablSchritt(`3x^2-${3 * K}a^2`, summe([[3, 'x^2'], [-3 * K, 'a^2']]), [[`3x^2-${6 * K}a*x`, '\\(a^2\\) ist ein fester Faktor. Aus \\(a^2 x\\) wird \\(a^2\\).']]),
        terme({ id: 'xs', titel: 'Extremstellen', frage: 'Löse \\(f_a\'(x) = 0\\).', felder: [{ label: 'x_1 =', soll: `${k}a` }, { label: 'x_2 =', soll: `-${k}a` }], tipps: ['Stelle nach \\(x^2\\) um und ziehe die Wurzel. Es gibt zwei Lösungen.', `\\(3x^2 = ${3 * K}a^2\\)`], loesung: `\\(x^2 = ${summe([[K, 'a^2']])}\\), also \\(x = \\pm ${summe([[k, 'a']])}\\)` }),
        terme({ id: 'hp', titel: 'Hochpunkt', frage: `Der Hochpunkt liegt bei \\(x = -${summe([[k, 'a']])}\\). Berechne seinen y-Wert.`, felder: [{ label: 'y_H =', soll: hy }], tipps: ['Setze die Stelle für \\(x\\) in \\(f_a\\) ein.', 'Achte auf das Vorzeichen: Eine negative Zahl hoch 3 bleibt negativ.'], loesung: `\\(H\\left(-${summe([[k, 'a']])} \\mid ${summe([[2 * K * k, 'a^3'], [c, '']])}\\right)\\)`, falsch: [[ty, 'Das ist der y-Wert bei der positiven Stelle.']] }),
        terme({ id: 'tp', titel: 'Tiefpunkt', frage: `Berechne auch den y-Wert des Tiefpunkts bei \\(x = ${summe([[k, 'a']])}\\).`, felder: [{ label: 'y_T =', soll: ty }], tipps: ['Setze die Stelle für \\(x\\) in \\(f_a\\) ein.', 'Fasse die Glieder mit \\(a^3\\) zusammen.'], loesung: `\\(T\\left(${summe([[k, 'a']])} \\mid ${summe([[-2 * K * k, 'a^3'], [c, '']])}\\right)\\)` }),
      ],
    });
  }
  const S = SCHAREN[stufe === 'leicht' ? 'parabel' : 'expLinear']();
  const schritte = [
    ablSchritt(S.abl, S.ablTex, stufe === 'schwer' ? [['e^x', 'Hier brauchst du die Produktregel.']] : []),
    terme({ id: 'xs', titel: 'Extremstelle', frage: 'Löse \\(f_a\'(x) = 0\\) nach \\(x\\).', felder: [{ label: 'x_E =', soll: S.xE }], tipps: [stufe === 'schwer' ? '\\(e^x\\) wird nie 0. Setze die Klammer gleich 0.' : 'Löse die lineare Gleichung nach \\(x\\) auf. \\(a\\) bleibt stehen.', `\\(${S.ablTex} = 0\\)`], loesung: `\\(${S.ablTex} = 0 \\Rightarrow x_E = ${S.xTex}\\)` }),
    terme({ id: 'ye', titel: S.art, frage: `Berechne den y-Wert des ${S.art}s.`, felder: [{ label: 'y_E =', soll: S.yE }], tipps: ['Setze \\(x_E\\) für jedes \\(x\\) in \\(f_a\\) ein.', 'Klammern setzen, dann ausmultiplizieren und zusammenfassen.'], loesung: `\\(T\\left(${S.xTex} \\mid ${S.yTex}\\right)\\)` }),
  ];
  return aufgabe({ text: `Gegeben ist die Schar \\(f_a\\). Bestimme den ${S.art} in Abhängigkeit von \\(a\\).`, tex: `f_a(x) = ${S.tex}`, f: S.f, werte: S.werte, schritte });
}

const axSchritt = (S, punkt) => terme({
  id: 'ax', titel: 'Parameter ausdrücken', frage: `Setze \\(x = ${punkt}\\) und löse nach \\(a\\) auf.`, vars: ['x'],
  felder: [{ label: 'a =', soll: S.ax }],
  tipps: ['Nimm die x-Koordinate als Gleichung und stelle sie nach \\(a\\) um.', `\\(x = ${punkt}\\)`], loesung: `\\(a = ${S.axTex}\\)`,
});
const ortSchritt = (S) => terme({
  id: 'ort', titel: 'Ortskurve', frage: 'Setze \\(a\\) in die y-Koordinate ein. Gib die Ortskurve an.', vars: ['x'],
  felder: [{ label: 'y =', soll: S.ortS }],
  tipps: ['Ersetze in der y-Koordinate jedes \\(a\\) durch den Term mit \\(x\\).', 'Klammern setzen und vereinfachen.'],
  loesung: `\\(y = ${S.ortTex}\\)`,
});

function ortskurve(stufe) {
  if (stufe === 'leicht') {
    const k = wahl([1, 2, 3]), m = wahl([1, 2, -1, -2]), n = zufall(-4, 4);
    // T_a(k·a | m·k²a² + n)  →  y = m x² + n
    const xT = summe([[k, 'a']]), yT = summe([[m * k * k, 'a^2'], [n, '']]);
    const S = { ax: k === 1 ? 'x' : `x/${k}`, axTex: k === 1 ? 'x' : `\\frac{x}{${k}}`, ortS: `(${m})x^2+(${n})`, ortTex: summe([[m, 'x^2'], [n, '']]) };
    return aufgabe({
      text: `Die Graphen einer Schar \\(f_a\\) haben die Extrempunkte \\(E_a\\left(${xT} \\mid ${yT}\\right)\\). Auf welcher Kurve liegen alle diese Punkte?`, tex: null,
      f: (x, a) => (x - k * a) ** 2 * (m > 0 ? -0.5 : 0.5) + m * k * k * a * a + n, werte: [-1, 0.5, 1], ort: (x) => m * x * x + n,
      schritte: [axSchritt(S, xT), ortSchritt(S)],
    });
  }
  const S = SCHAREN[stufe === 'mittel' ? wahl(['parabel', 'parabelMitte']) : 'expLinear']();
  const schritte = [
    ablSchritt(S.abl, S.ablTex),
    terme({ id: 'xs', titel: 'Extremstelle', frage: 'An welcher Stelle liegt der Extrempunkt?', felder: [{ label: 'x_E =', soll: S.xE }], tipps: ['Löse \\(f_a\'(x) = 0\\) nach \\(x\\).', `\\(${S.ablTex} = 0\\)`], loesung: `\\(x_E = ${S.xTex}\\)` }),
    terme({ id: 'ye', titel: 'y-Koordinate', frage: 'Berechne den y-Wert des Extrempunkts.', felder: [{ label: 'y_E =', soll: S.yE }], tipps: ['Setze \\(x_E\\) in \\(f_a\\) ein.', 'Klammern setzen und zusammenfassen.'], loesung: `\\(y_E = ${S.yTex}\\)` }),
    ...(stufe === 'mittel' && S.ax === 'x' ? [] : [axSchritt(S, S.xTex)]),
    ortSchritt(S),
  ];
  return aufgabe({ text: 'Bestimme die Ortskurve der Extrempunkte der Schar \\(f_a\\).', tex: `f_a(x) = ${S.tex}`, f: S.f, werte: S.werte, ort: S.ort, schritte });
}

// ---------- gemeinsame Punkte aller Scharkurven ----------
function gemeinsam(stufe) {
  let tex, f, faktor, faktorTex, xs, rest, restTex;
  if (stufe === 'leicht') {
    // f_a = a(x − p) + q
    const p = wahl([-3, -2, -1, 1, 2, 3]), q = wahl([-4, -3, -2, -1, 1, 2, 3, 4]);
    tex = summe([[1, 'ax'], [-p, 'a'], [q, '']]); f = (x, a) => a * (x - p) + q;
    faktor = `x-(${p})`; faktorTex = summe([[1, 'x'], [-p, '']]); xs = [p]; rest = () => q; restTex = String(q);
  } else if (stufe === 'mittel') {
    // f_a = a(x − p)(x − r) + m x + n
    let p, r;
    do { p = zufall(-2, 1); r = zufall(-1, 3); } while (r <= p);
    const m = wahl([-2, -1, 1, 2]), n = zufall(-3, 3);
    tex = summe([[1, 'ax^2'], [-(p + r), 'ax'], [p * r, 'a'], [m, 'x'], [n, '']]); f = (x, a) => a * (x - p) * (x - r) + m * x + n;
    faktor = summe([[1, 'x^2'], [-(p + r), 'x'], [p * r, '']]); faktorTex = faktor; xs = [p, r]; rest = (x) => m * x + n; restTex = summe([[m, 'x'], [n, '']]);
  } else {
    // f_a = x³ − a x² + a k² + m x
    const k = wahl([1, 2, 3]), m = zufall(-3, 3);
    tex = summe([[1, 'x^3'], [-1, 'ax^2'], [k * k, 'a'], [m, 'x']]); f = (x, a) => x ** 3 - a * x * x + a * k * k + m * x;
    faktor = `${k * k}-x^2`; faktorTex = `${k * k} - x^2`; xs = [-k, k]; rest = (x) => x ** 3 + m * x; restTex = summe([[1, 'x^3'], [m, 'x']]);
  }
  const ys = xs.map(rest);
  const zwei = xs.length === 2;
  return aufgabe({
    text: `Alle Graphen der Schar \\(f_a\\) haben ${zwei ? 'zwei gemeinsame Punkte' : 'einen gemeinsamen Punkt'}. Bestimme ${zwei ? 'sie' : 'ihn'}.`, tex: `f_a(x) = ${tex}`,
    f, werte: [-1, 0.5, 2],
    schritte: [
      terme({ id: 'faktor', titel: 'Nach a sortieren', frage: 'Schreibe \\(f_a(x)\\) in der Form \\(a \\cdot g(x) + h(x)\\). Gib \\(g(x)\\) an.', vars: ['x'], felder: [{ label: 'g(x) =', soll: faktor }], tipps: ['Fasse alle Summanden mit \\(a\\) zusammen und klammere \\(a\\) aus.', 'Summanden ohne \\(a\\) gehören zu \\(h(x)\\).'], loesung: `\\(f_a(x) = a \\cdot (${faktorTex}) ${restTex.startsWith('-') ? `- ${restTex.slice(1)}` : `+ ${restTex}`}\\)` }),
      zahlSchritt({ id: 'xs', titel: 'Stellen', frage: `An ${zwei ? 'welchen Stellen' : 'welcher Stelle'} spielt \\(a\\) keine Rolle?`, felder: xs.map((x, i) => ({ label: zwei ? `x_${i + 1} =` : 'x =', soll: x })), tipps: ['\\(a\\) spielt keine Rolle, wenn \\(g(x) = 0\\) ist.', `Löse \\(${faktorTex} = 0\\).`], loesung: `\\(${faktorTex} = 0 \\Rightarrow ${xs.map((x, i) => `x${zwei ? `_${i + 1}` : ''} = ${x}`).join(',\\ ')}\\)`, falsch: zwei ? [{ werte: [xs[1], xs[0]], hinweis: 'Richtig gerechnet. Trage die kleinere Stelle zuerst ein.' }] : [] }),
      zahlSchritt({ id: 'ys', titel: 'y-Werte', frage: `Berechne ${zwei ? 'die y-Werte' : 'den y-Wert'}.`, felder: ys.map((y, i) => ({ label: zwei ? `y_${i + 1} =` : 'y =', soll: y })), tipps: ['Setze die Stelle in \\(f_a\\) ein. Der Teil mit \\(a\\) fällt weg.', `Es bleibt \\(h(x) = ${restTex}\\).`], loesung: xs.map((x, i) => `\\(P${zwei ? `_${i + 1}` : ''}\\left(${x} \\mid ${ys[i]}\\right)\\)`).join(', ') }),
    ],
  });
}

// ---------- Parameter zu einer Eigenschaft ----------
function parameter(stufe) {
  if (stufe === 'leicht') {
    const x0 = wahl([-3, -2, -1, 1, 2, 3]), c = zufall(-5, 5), k = wahl([1, 2]);
    const a = -2 * k * x0;
    return aufgabe({
      text: `Für welchen Wert von \\(a\\) hat der Graph von \\(f_a\\) an der Stelle \\(x = ${x0}\\) eine waagerechte Tangente?`, tex: `f_a(x) = ${summe([[k, 'x^2'], [1, 'ax'], [c, '']])}`,
      f: (x, v) => k * x * x + v * x + c, werte: [a], mitte: { x: x0, y: c - k * x0 * x0 },
      schritte: [
        ablSchritt(`${2 * k}x+a`, summe([[2 * k, 'x'], [1, 'a']])),
        zahlSchritt({ id: 'a', titel: 'Parameter', frage: 'Bestimme \\(a\\).', felder: [{ label: 'a =', soll: a }], tipps: ['Waagerechte Tangente heißt \\(f_a\'(x) = 0\\).', `Setze \\(x = ${x0}\\) in \\(f_a'\\) ein und löse nach \\(a\\).`], loesung: `\\(f_a'(${x0}) = ${2 * k} \\cdot ${inKl(x0)} + a = 0 \\Rightarrow a = ${a}\\)`, falsch: [{ werte: [-a], hinweis: 'Achte auf das Vorzeichen beim Umstellen.' }] }),
      ],
    });
  }
  if (stufe === 'mittel') {
    const k = wahl([2, 3, 4, 5]);
    // x² + a x + k² berührt die x-Achse
    return aufgabe({
      text: 'Für welche Werte von \\(a\\) liegt der Tiefpunkt von \\(f_a\\) auf der x-Achse?', tex: `f_a(x) = x^2 + ax + ${k * k}`,
      f: (x, v) => x * x + v * x + k * k, werte: [2 * k, -2 * k], mitte: { x: 0, y: 4 }, einheiten: { x: 16, y: 16 },
      schritte: [
        ablSchritt('2x+a', '2x + a'),
        terme({ id: 'xs', titel: 'Stelle des Tiefpunkts', frage: 'An welcher Stelle liegt der Tiefpunkt?', felder: [{ label: 'x_T =', soll: '-a/2' }], tipps: ['Löse \\(f_a\'(x) = 0\\) nach \\(x\\).', '\\(2x + a = 0\\)'], loesung: '\\(x_T = -\\frac{a}{2}\\)' }),
        terme({ id: 'ye', titel: 'y-Wert', frage: 'Berechne den y-Wert des Tiefpunkts.', felder: [{ label: 'y_T =', soll: `${k * k}-a^2/4` }], tipps: ['Setze \\(x_T\\) in \\(f_a\\) ein.', `\\(\\left(-\\frac{a}{2}\\right)^2 + a \\cdot \\left(-\\frac{a}{2}\\right) + ${k * k}\\)`], loesung: `\\(y_T = ${k * k} - \\frac{a^2}{4}\\)` }),
        zahlSchritt({ id: 'a', titel: 'Parameter', frage: 'Löse \\(y_T = 0\\). Gib beide Werte an, den kleineren zuerst.', felder: [{ label: 'a_1 =', soll: -2 * k }, { label: 'a_2 =', soll: 2 * k }], tipps: ['Auf der x-Achse ist \\(y = 0\\).', `\\(\\frac{a^2}{4} = ${k * k}\\)`], loesung: `\\(a^2 = ${4 * k * k} \\Rightarrow a_1 = ${-2 * k},\\ a_2 = ${2 * k}\\)`, falsch: [{ werte: [2 * k, -2 * k], hinweis: 'Richtig gerechnet. Trage den kleineren Wert zuerst ein.' }, { werte: [-k, k], hinweis: 'Aus \\(\\frac{a^2}{4}\\) folgt \\(a^2 = 4 \\cdot \\ldots\\)' }] }),
      ],
    });
  }
  if (Math.random() < 0.5) {
    const k = wahl([1, 2, 3]);
    // (1/3)x³ + a x² + k² x: Extrema genau für |a| > k
    const soll = 'aussen';
    return aufgabe({
      text: 'Für welche Werte von \\(a\\) hat der Graph von \\(f_a\\) zwei Extrempunkte?', tex: `f_a(x) = \\frac{1}{3}x^3 + ax^2 + ${k === 1 ? '' : k * k}x`,
      f: (x, v) => x ** 3 / 3 + v * x * x + k * k * x, werte: [-k - 1, 0, k + 1], einheiten: { x: 12, y: 20 },
      schritte: [
        ablSchritt(`x^2+2a*x+${k * k}`, `x^2 + 2ax + ${k * k}`),
        terme({ id: 'disk', titel: 'Diskriminante', frage: `Wende die pq-Formel auf \\(f_a'(x) = 0\\) an. Welcher Term \\(D\\) steht unter der Wurzel?`, felder: [{ label: 'D =', soll: `a^2-${k * k}` }], tipps: ['Unter der Wurzel steht \\(\\left(\\frac{p}{2}\\right)^2 - q\\).', `\\(p = 2a\\) und \\(q = ${k * k}\\)`], loesung: `\\(D = a^2 - ${k * k}\\)`, falsch: [[`4a^2-${k * k}`, 'In der pq-Formel steht \\(\\frac{p}{2}\\), also \\(a\\).']] }),
        auswahlSchritt({
          id: 'menge', titel: 'Bedingung', frage: 'Wann gibt es zwei Extrempunkte?',
          optionen: mischen([{ id: 'aussen', text: `\\(a < -${k}\\) oder \\(a > ${k}\\)` }, { id: 'innen', text: `\\(-${k} < a < ${k}\\)` }, { id: 'rand', text: `\\(a = -${k}\\) oder \\(a = ${k}\\)` }, { id: 'pos', text: `nur \\(a > ${k}\\)` }]),
          soll, tipps: ['Zwei Lösungen gibt es für \\(D > 0\\).', `Löse \\(a^2 > ${k * k}\\). Auch negative Werte prüfen.`],
          hinweise: { innen: 'Dort ist \\(D < 0\\): keine Extrempunkte.', rand: 'Dort ist \\(D = 0\\): nur ein Sattelpunkt.', pos: 'Auch große negative \\(a\\) machen \\(a^2\\) groß.' },
          loesung: `\\(D > 0 \\Leftrightarrow a^2 > ${k * k}\\), also \\(a < -${k}\\) oder \\(a > ${k}\\)`,
        }),
      ],
    });
  }
  const k = wahl([1, 2, 3]), c = 2 * k ** 3;
  return aufgabe({
    text: 'Für welchen Wert \\(a > 0\\) berührt der Graph von \\(f_a\\) die x-Achse in seinem Tiefpunkt?', tex: `f_a(x) = x^3 - 3a^2x + ${c}`,
    f: (x, v) => x ** 3 - 3 * v * v * x + c, werte: [k], einheiten: { x: 12, y: 4 * c + 8 }, mitte: { x: 0, y: c },
    schritte: [
      ablSchritt('3x^2-3a^2', '3x^2 - 3a^2'),
      terme({ id: 'xs', titel: 'Stelle des Tiefpunkts', frage: 'An welcher Stelle liegt der Tiefpunkt?', felder: [{ label: 'x_T =', soll: 'a' }], tipps: ['Löse \\(f_a\'(x) = 0\\). Welche der beiden Lösungen ist der Tiefpunkt?', 'Prüfe mit \\(f_a\'\'(x) = 6x\\). Es ist \\(a > 0\\).'], loesung: '\\(x = \\pm a\\), \\(f_a\'\'(a) = 6a > 0\\), also \\(x_T = a\\)', falsch: [['-a', 'Dort ist \\(f_a\'\' < 0\\): Das ist der Hochpunkt.']] }),
      terme({ id: 'ye', titel: 'y-Wert', frage: 'Berechne den y-Wert des Tiefpunkts.', felder: [{ label: 'y_T =', soll: `${c}-2a^3` }], tipps: ['Setze \\(x_T = a\\) in \\(f_a\\) ein.', `\\(a^3 - 3a^2 \\cdot a + ${c}\\)`], loesung: `\\(y_T = ${c} - 2a^3\\)` }),
      zahlSchritt({ id: 'a', titel: 'Parameter', frage: 'Löse \\(y_T = 0\\).', felder: [{ label: 'a =', soll: k }], tipps: ['Auf der x-Achse ist \\(y = 0\\).', `\\(a^3 = ${c / 2}\\)`], loesung: `\\(a^3 = ${k ** 3} \\Rightarrow a = ${k}\\)`, falsch: [{ werte: [k ** 3], hinweis: 'Ziehe noch die dritte Wurzel.' }] }),
    ],
  });
}

const BAU = { extrempunkte, ortskurve, gemeinsam, parameter };
export function neueAufgabe(stufe, art) {
  if (art === 'mix' || !BAU[art]) art = wahl(arten).id;
  return BAU[art](stufen.includes(stufe) ? stufe : 'mittel');
}
