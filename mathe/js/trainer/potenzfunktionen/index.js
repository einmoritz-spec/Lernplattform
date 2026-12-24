// Trainer: Potenzfunktionen f(x) = a·xⁿ (n ganzzahlig, auch negativ)

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
import { neueAufgabe as graphen } from '../graphzuordnen/index.js';
import { z, fak, folge, zahlSchritt, auswahlSchritt, reihenSchritt, termSchritt, stellen, UNENDL } from '../funktionsklassen/gemeinsam.js';

// Zahl exakt: kurze Dezimalzahl, sonst gekürzter Bruch (keine gerundeten Werte in Aufgaben)
const zx = (v) => {
  if (Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-7) return z(v, 4);
  for (let q = 3; q <= 4096; q++) if (Math.abs(v * q - Math.round(v * q)) < 1e-9) return `${v < 0 ? '-' : ''}\\tfrac{${Math.abs(Math.round(v * q))}}{${q}}`;
  return z(v, 4);
};
const kl = (v) => (v < 0 ? `(${zx(v)})` : zx(v)); // negative Zahl in Klammern
const hoch = (basis, n) => `${kl(basis)}^{${n}}`;
const mal = (a, p) => (a === 1 ? p : a === -1 ? `-${p}` : `${zx(a)} \\cdot ${p}`);
const genau = (v) => (Math.abs(v) < 100 ? 0.0006 : undefined);

export const titel = 'Potenzfunktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SYM = [
  { id: 'achse', text: 'achsensymmetrisch zur y-Achse' },
  { id: 'punkt', text: 'punktsymmetrisch zum Ursprung' },
  { id: 'keine', text: 'keine dieser Symmetrien' },
];
const DEF = [
  { id: 'R', text: '\\(D = \\mathbb{R}\\)' },
  { id: 'R0', text: '\\(D = \\mathbb{R} \\setminus \\{0\\}\\)' },
  { id: 'Rp', text: '\\(D = \\mathbb{R}_{>0}\\)' },
];

function eigenschaften(stufe) {
  const n = stufe === 'leicht' ? wahl([2, 3, 4]) : stufe === 'mittel' ? wahl([2, 3, 4, 5, -1, -2]) : wahl([3, 4, 5, -1, -2, -3]);
  const a = stufe === 'leicht' ? wahl([1, 1, -1, 2, -2, 3, 0.5]) : wahl([1, -1, 2, -2, 0.5, -0.5, 3]);
  const f = (x) => a * x ** n;
  const nTex = n < 0 ? `{${n}}` : `${n}`;
  const termTex = `${fak(a)}x^${nTex}`;
  const gerade = n % 2 === 0;
  const lim = (x) => { const v = f(x); return Math.abs(v) < 1e-3 ? '0' : v > 0 ? '+' : '-'; };
  const xp = 1e4, xm = -1e4;
  const sch = [];

  sch.push(auswahlSchritt({
    id: 'sym', titel: 'Symmetrie', frage: 'Welche Symmetrie hat der Graph?', optionen: SYM, soll: gerade ? 'achse' : 'punkt',
    tipps: [`Der Exponent \\(${n}\\) ist ${gerade ? 'gerade' : 'ungerade'}.`, 'gerader Exponent → achsensymmetrisch, ungerader → punktsymmetrisch'],
    loesung: `${gerade ? 'achsensymmetrisch zur y-Achse' : 'punktsymmetrisch zum Ursprung'}, denn \\(f(-x) = ${gerade ? 'f(x)' : '-f(x)'}\\)`,
  }));
  if (n < 0) sch.push(auswahlSchritt({
    id: 'def', titel: 'Definitionsbereich', frage: 'Für welche \\(x\\) ist \\(f\\) definiert?', optionen: DEF, soll: 'R0',
    tipps: [`\\(x^{${n}} = \\frac{1}{x^{${-n}}}\\) – durch null darf man nicht teilen.`],
    loesung: `\\(D = \\mathbb{R} \\setminus \\{0\\}\\), da \\(x^{${n}} = \\frac{1}{x^{${-n}}}\\)`,
  }));
  sch.push(reihenSchritt({
    id: 'rand', titel: 'Verhalten im Unendlichen', frage: 'Wohin strebt \\(f(x)\\)?',
    reihen: [
      { label: '\\(x \\to +\\infty\\)', optionen: UNENDL, soll: lim(xp), hinweis: n < 0 ? 'Bei negativem Exponenten wird der Nenner riesig – der Bruch geht gegen 0.' : `Setze eine große Zahl ein, z. B. \\(f(100)\\). Achte auf das Vorzeichen von \\(a = ${z(a)}\\).` },
      { label: '\\(x \\to -\\infty\\)', optionen: UNENDL, soll: lim(xm), hinweis: `Setze eine stark negative Zahl ein: \\((-100)^{${n}}\\) ist ${gerade ? 'positiv' : 'negativ'}.` },
    ],
    tipps: ['Große Zahlen einsetzen und auf das Vorzeichen achten.'],
    loesung: `\\(x \\to +\\infty:\\ f(x) \\to ${lim(xp) === '0' ? '0' : `${lim(xp)}\\infty`}\\), \\(\\ x \\to -\\infty:\\ f(x) \\to ${lim(xm) === '0' ? '0' : `${lim(xm)}\\infty`}\\)`,
  }));
  if (n < 0) sch.push(reihenSchritt({
    id: 'null', titel: 'Verhalten bei x = 0', frage: 'Was passiert in der Nähe der Polstelle \\(x = 0\\)?',
    reihen: [
      { label: '\\(x \\to 0^{+}\\)', optionen: UNENDL.slice(0, 2), soll: a > 0 ? '+' : '-' },
      { label: '\\(x \\to 0^{-}\\)', optionen: UNENDL.slice(0, 2), soll: (gerade ? a > 0 : a < 0) ? '+' : '-' },
    ],
    tipps: ['Setze kleine Zahlen wie \\(0{,}01\\) bzw. \\(-0{,}01\\) ein.'],
    loesung: `Senkrechte Asymptote \\(x = 0\\); waagerechte Asymptote \\(y = 0\\).`,
  }));
  const x0 = wahl(n < 0 ? [-2, 2, 0.5, -1] : [-2, -1, 2, 3]);
  sch.push(zahlSchritt({
    id: 'wert', titel: 'Funktionswert', frage: `Berechne \\(f(${z(x0)})\\).`,
    felder: [{ label: `f(${z(x0)}) =`, soll: f(x0) }], tol: genau(f(x0)),
    tipps: [`Setze \\(${z(x0)}\\) für \\(x\\) ein: \\(${mal(a, hoch(x0, n))}\\)`, n < 0 ? `Negativer Exponent heißt Kehrwert: \\(x^{${n}} = \\dfrac{1}{x^{${-n}}}\\).` : 'Erst die Potenz ausrechnen, dann den Faktor davor. Bei negativer Basis: Klammer setzen!'],
    loesung: `\\(f(${z(x0)}) = ${mal(a, hoch(x0, n))} = ${a === 1 ? '' : `${mal(a, kl(x0 ** n))} = `}${zx(f(x0))}\\)`,
    falsch: [{ werte: [-f(x0)], hinweis: 'Vorzeichen prüfen: Die Basis steht in Klammern.' }],
  }));
  if (stufe !== 'leicht') {
    const xp2 = wahl(n < 0 ? [2, 0.5, -2] : [2, -2, 3]);
    const yp = f(xp2);
    sch.push(zahlSchritt({
      id: 'a', titel: 'Streckfaktor aus einem Punkt',
      frage: `Eine Funktion \\(g(x) = a \\cdot x^{${n}}\\) geht durch \\(P(${z(xp2)} \\mid ${zx(yp)})\\). Bestimme \\(a\\).`,
      felder: [{ label: 'a =', soll: a }], tol: 0.0006,
      tipps: [`Punkt einsetzen: \\(${zx(yp)} = a \\cdot ${hoch(xp2, n)}\\)`, `\\(${hoch(xp2, n)} = ${zx(xp2 ** n)}\\). Teile den y-Wert durch diese Zahl.`],
      loesung: `\\(a = \\dfrac{${zx(yp)}}{${hoch(xp2, n)}} = \\dfrac{${zx(yp)}}{${zx(xp2 ** n)}} = ${zx(a)}\\)`,
    }));
  }
  if (stufe === 'schwer') {
    const k = zufall(1, 3), d = wahl([-2, -1, 1, 2]);
    const g = (x) => a * (x - k) ** n + d;
    sch.push(termSchritt({
      id: 'versch', titel: 'Verschobener Graph',
      frage: `Der Graph von \\(f\\) wird um ${k} nach rechts und um ${Math.abs(d)} nach ${d > 0 ? 'oben' : 'unten'} verschoben. Gib den neuen Term an.`,
      label: 'g(x) =', f: g, xs: stellen(k + 0.3, k + 4), plain: `${a}*(x-${k})^(${n})+(${d})`,
      tipps: ['Rechts verschieben: \\(x\\) durch \\((x - c)\\) ersetzen; nach oben: \\(+ d\\).'],
      loesung: `\\(x\\) durch \\(x - ${k}\\) ersetzen und \\(${d > 0 ? '+' : '-'} ${Math.abs(d)}\\) anhängen: \\(g(x) = ${fak(a)}(x - ${k})^{${n}} ${d > 0 ? '+' : '-'} ${Math.abs(d)}\\)`,
      falsch: [{ f: (x) => a * (x + k) ** n + d, hinweis: 'Nach rechts heißt \\(x - c\\), nicht \\(x + c\\).' }],
    }));
  }
  const graph = { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [], einheiten: { x: 10, y: 8 }, mitte: { x: 0, y: 0 } };
  return folge({
    text: 'Untersuche die Potenzfunktion.', tex: `f(x) = ${termTex}`,
    grafik: { ...graph, funktionen: [] },
    schritte: sch,
    grafikNach: (sid) => (sid === 'rand' ? { funktionen: graph.funktionen } : sid === 'wert' ? { punkte: [{ x: x0, y: f(x0), farbe: '#0f172a' }] } : null),
  });
}

// ---------- Funktionsterm aus Punkten ----------
function aufstellen(stufe) {
  const n = stufe === 'leicht' ? wahl([2, 3, 4]) : wahl(stufe === 'mittel' ? [2, 3, 4, 5] : [2, 3, 4, -1, -2, -3]);
  const a = wahl(stufe === 'leicht' ? [2, 3, -2, 0.5, -1] : [1, 2, 3, -2, 0.5, -0.5]);
  const f = (x) => a * x ** n;
  const xT = (x) => z(x);
  const sch = [];
  let text;
  if (stufe === 'leicht') {
    const x1 = wahl([2, -2, 3]);
    text = `Der Graph einer Potenzfunktion \\(f(x) = a \\cdot x^{${n}}\\) verläuft durch \\(P(${xT(x1)} \\mid ${zx(f(x1))})\\).`;
    sch.push(zahlSchritt({ id: 'a', titel: 'Streckfaktor', frage: 'Bestimme \\(a\\).', felder: [{ label: 'a =', soll: a }],
      tipps: [`Punkt einsetzen: \\(${zx(f(x1))} = a \\cdot ${hoch(x1, n)}\\)`, `\\(${hoch(x1, n)} = ${zx(x1 ** n)}\\). Teile durch diese Zahl.`],
      loesung: `\\(a = \\dfrac{${zx(f(x1))}}{${zx(x1 ** n)}} = ${zx(a)}\\)`, falsch: [{ werte: [f(x1) / (x1 * n)], hinweis: `\\(x^{${n}}\\) ist nicht \\(${n} \\cdot x\\).` }] }));
    const x2 = wahl([1, -1, 0.5].filter((v) => v !== x1));
    sch.push(zahlSchritt({ id: 'wert', titel: 'Zweiter Punkt', frage: `Welchen y-Wert hat der Graph an der Stelle \\(x = ${xT(x2)}\\)?`, felder: [{ label: `f(${xT(x2)}) =`, soll: f(x2) }], tol: genau(f(x2)),
      tipps: ['Setze in den fertigen Term ein.', `\\(f(${xT(x2)}) = ${mal(a, hoch(x2, n))}\\)`], loesung: `\\(f(${xT(x2)}) = ${mal(a, hoch(x2, n))} = ${zx(f(x2))}\\)` }));
  } else {
    const [x1, x2] = stufe === 'mittel' ? [1, 2] : wahl([[1, 2], [2, 4], [1, 3]]);
    const y1 = f(x1), y2 = f(x2), q = x2 / x1;
    text = `Der Graph einer Potenzfunktion \\(f(x) = a \\cdot x^n\\) verläuft durch \\(P(${x1} \\mid ${zx(y1)})\\) und \\(Q(${x2} \\mid ${zx(y2)})\\).`;
    sch.push(zahlSchritt({ id: 'n', titel: 'Exponent', frage: 'Bestimme den Exponenten \\(n\\).', felder: [{ label: 'n =', soll: n }],
      tipps: [`Teile die Gleichungen: \\(\\dfrac{f(${x2})}{f(${x1})} = \\dfrac{a \\cdot ${x2}^n}{a \\cdot ${x1}^n} = ${q}^n\\)`, `\\(${q}^n = ${zx(y2 / y1)}\\). Welche Hochzahl passt?${n < 0 ? ' Ein Bruch bedeutet: Die Hochzahl ist negativ.' : ''}`],
      loesung: `\\(${q}^n = ${zx(y2 / y1)} \\Rightarrow n = ${n}\\)` }));
    sch.push(zahlSchritt({ id: 'a', titel: 'Streckfaktor', frage: 'Bestimme \\(a\\).', felder: [{ label: 'a =', soll: a }], tol: 0.0006,
      tipps: [`Setze \\(P\\) ein: \\(${zx(y1)} = a \\cdot ${x1}^{${n}}\\)`, `\\(${x1}^{${n}} = ${zx(x1 ** n)}\\). Teile durch diese Zahl.`], loesung: `\\(a = \\dfrac{${zx(y1)}}{${x1}^{${n}}} = ${zx(a)}\\)` }));
  }
  sch.push(termSchritt({ id: 'term', titel: 'Funktionsterm', frage: 'Gib den Funktionsterm an.', label: 'f(x) =', f, xs: stellen(0.3, 3), plain: `${a}*x^(${n})`,
    tipps: ['\\(f(x) = a \\cdot x^n\\) mit deinen Werten.', `Setze \\(a = ${zx(a)}\\) und \\(n = ${n}\\) ein.`], loesung: `\\(f(x) = ${fak(a)}x^{${n}}\\)` }));
  return folge({ text, tex: null, grafik: { funktionen: [], punkte: [], einheiten: { x: 10, y: 10 }, mitte: { x: 0, y: 0 } }, schritte: sch,
    grafikNach: (sid) => (sid === 'term' ? { funktionen: [{ f, farbe: FARBEN[0] }] } : null) });
}

// ---------- Verschobene Potenzfunktionen ----------
// schwer: rückwärts – aus Scheitel bzw. Asymptoten und einem Punkt auf den Term schließen
function rueckwaerts() {
  const n = wahl([2, 3, 4, -1, -2]), a = wahl([-2, -0.5, 0.5, 2, 3, -1]);
  const c = wahl([-3, -2, -1, 1, 2, 3]), d = wahl([-3, -2, -1, 1, 2, 3]);
  const g = (x) => a * (x - c) ** n + d;
  const x1 = c + (n < 0 ? wahl([1, -1]) : wahl([1, -1, 2])), y1 = g(x1);
  const lage = n < 0 ? `Er hat die Asymptoten \\(x = ${c}\\) und \\(y = ${d}\\).` : `Sein ${n % 2 === 0 ? 'Scheitelpunkt' : 'Wendepunkt (Symmetriezentrum)'} ist \\(S(${c} \\mid ${d})\\).`;
  const kern = `(x ${c > 0 ? '-' : '+'} ${Math.abs(c)})^{${n}}`, ende = `${d > 0 ? '+' : '-'} ${Math.abs(d)}`;
  return folge({
    text: `Der Graph von \\(g\\) entsteht aus dem Graphen von \\(f(x) = a \\cdot x^{${n}}\\) durch Verschieben. ${lage} Außerdem liegt \\(P(${x1} \\mid ${zx(y1)})\\) auf dem Graphen.`, tex: null,
    grafik: { funktionen: [], punkte: [], einheiten: { x: 12, y: 10 }, mitte: { x: c, y: d } },
    schritte: [
      zahlSchritt({ id: 'wie', titel: 'Verschiebung', frage: 'In der Form \\(g(x) = a \\cdot (x - c)^n + d\\): Wie groß sind \\(c\\) und \\(d\\)?', felder: [{ label: 'c =', soll: c }, { label: 'd =', soll: d }],
        tipps: ['\\(f\\) hat seine besondere Stelle im Ursprung. Wohin ist sie gewandert?', '\\(c\\) ist die Verschiebung nach rechts, \\(d\\) die nach oben. Nach links oder unten ist der Wert negativ.'], loesung: `\\(c = ${c},\\ d = ${d}\\)`,
        falsch: [{ werte: [-c, d], hinweis: 'In \\((x - c)\\) steht \\(c\\) selbst für die Verschiebung nach rechts.' }] }),
      zahlSchritt({ id: 'a', titel: 'Streckfaktor', frage: 'Bestimme \\(a\\) mit dem Punkt \\(P\\).', felder: [{ label: 'a =', soll: a }], tol: 0.0006,
        tipps: [`Setze \\(P\\) ein: \\(${zx(y1)} = a \\cdot ${hoch(x1 - c, n)} ${ende}\\)`, `Erst \\(${Math.abs(d)}\\) auf die andere Seite bringen, dann durch \\(${hoch(x1 - c, n)}\\) teilen.`], loesung: `\\(a = \\dfrac{${zx(y1)} ${d > 0 ? '-' : '+'} ${Math.abs(d)}}{${hoch(x1 - c, n)}} = ${zx(a)}\\)`,
        falsch: [{ werte: [y1 / (x1 - c) ** n], hinweis: 'Zuerst die Verschiebung \\(d\\) abziehen, dann teilen.' }] }),
      termSchritt({ id: 'term', titel: 'Funktionsterm', frage: 'Gib den Term von \\(g\\) an.', label: 'g(x) =', f: g, xs: stellen(c + 0.3, c + 3), plain: `${a}*(x-(${c}))^(${n})+(${d})`,
        tipps: ['\\(g(x) = a \\cdot (x - c)^n + d\\)', `Setze \\(a = ${zx(a)}\\), \\(c = ${c}\\), \\(d = ${d}\\) ein.`], loesung: `\\(g(x) = ${fak(a)}${kern} ${ende}\\)`,
        falsch: [{ f: (x) => a * (x + c) ** n + d, hinweis: 'In der Klammer kehrt sich das Vorzeichen um: \\(x - c\\).' }] }),
    ],
    grafikNach: (sid) => (sid === 'term' ? { funktionen: [{ f: g, farbe: FARBEN[0] }], punkte: [{ x: x1, y: y1, farbe: '#0f172a', label: 'P' }] } : null),
  });
}

function verschieben(stufe) {
  if (stufe === 'schwer') return rueckwaerts();
  const n = wahl(stufe === 'leicht' ? [2, 3] : stufe === 'mittel' ? [2, 3, 4, -1] : [-1, -2, 3, 4]);
  const a = wahl(stufe === 'leicht' ? [1, -1, 2] : [1, -1, 2, 0.5, -2]);
  const c = wahl([-3, -2, -1, 1, 2, 3]), d = wahl([-2, -1, 1, 2, 3]);
  const g = (x) => a * (x - c) ** n + d;
  const tex = `g(x) = ${fak(a)}\\left(x ${c > 0 ? '-' : '+'} ${Math.abs(c)}\\right)^{${n}} ${d > 0 ? '+' : '-'} ${Math.abs(d)}`;
  const o = (texte) => texte.map((t, i) => ({ id: String(i), text: t }));
  const misch = (l) => [...l].sort(() => Math.random() - 0.5);
  const sch = [
    reihenSchritt({ id: 'wie', titel: 'Verschiebung', frage: `Wie entsteht der Graph von \\(g\\) aus dem Graphen von \\(f(x) = ${fak(a)}x^{${n}}\\)?`,
      reihen: [
        { label: 'in \\(x\\)-Richtung', optionen: misch(o([`um \\(${Math.abs(c)}\\) nach ${c > 0 ? 'rechts' : 'links'}`, `um \\(${Math.abs(c)}\\) nach ${c > 0 ? 'links' : 'rechts'}`, 'gar nicht'])), soll: '0', hinweis: '\\((x - c)\\) verschiebt um \\(c\\) nach rechts, \\((x + c)\\) nach links.' },
        { label: 'in \\(y\\)-Richtung', optionen: misch(o([`um \\(${Math.abs(d)}\\) nach ${d > 0 ? 'oben' : 'unten'}`, `um \\(${Math.abs(d)}\\) nach ${d > 0 ? 'unten' : 'oben'}`, 'gar nicht'])), soll: '0', hinweis: 'Die Zahl am Ende verschiebt nach oben (+) bzw. unten (−).' },
      ],
      tipps: ['In der Klammer ist es „umgekehrt“: \\(x - 2\\) heißt 2 nach rechts.'],
      loesung: `um \\(${Math.abs(c)}\\) nach ${c > 0 ? 'rechts' : 'links'} und um \\(${Math.abs(d)}\\) nach ${d > 0 ? 'oben' : 'unten'}` }),
  ];
  if (n > 0) {
    sch.push(zahlSchritt({ id: 'pkt', titel: n % 2 === 0 ? 'Scheitelpunkt' : 'Symmetriezentrum', frage: `Wohin wandert der Punkt \\((0 \\mid 0)\\) von \\(f\\)? Gib den ${n % 2 === 0 ? 'Scheitelpunkt' : 'Wendepunkt (Symmetriezentrum)'} von \\(g\\) an.`,
      felder: [{ label: 'x =', soll: c }, { label: 'y =', soll: d }], tipps: ['Der Ursprung wird mit verschoben.'], loesung: `\\((${c} \\mid ${d})\\)`,
      falsch: [{ werte: [-c, d], hinweis: 'Das Vorzeichen in der Klammer kehrt sich um: \\((x - c)\\) heißt \\(+c\\).' }] }));
  } else {
    sch.push(zahlSchritt({ id: 'asy', titel: 'Asymptoten', frage: 'Gib die senkrechte und die waagerechte Asymptote von \\(g\\) an.',
      felder: [{ label: '\\text{senkrecht: } x =', soll: c }, { label: '\\text{waagerecht: } y =', soll: d }], tipps: ['\\(f\\) hat die Asymptoten \\(x = 0\\) und \\(y = 0\\) – sie werden mit verschoben.'],
      loesung: `\\(x = ${c}\\) und \\(y = ${d}\\)`, falsch: [{ werte: [-c, d], hinweis: 'Die Polstelle liegt dort, wo die Klammer null wird.' }] }));
    sch.push(auswahlSchritt({ id: 'def', titel: 'Definitionsbereich', frage: 'Welcher Definitionsbereich gehört zu \\(g\\)?',
      optionen: [{ id: 'r', text: `\\(D = \\mathbb{R} \\setminus \\{${c}\\}\\)` }, { id: 'f', text: `\\(D = \\mathbb{R} \\setminus \\{${-c}\\}\\)` }, { id: 'a', text: '\\(D = \\mathbb{R}\\)' }], soll: 'r',
      tipps: ['Ausgeschlossen ist die Stelle, an der die Klammer null wird.'], loesung: `\\(D = \\mathbb{R} \\setminus \\{${c}\\}\\)` }));
  }
  const x0 = c + wahl([1, 2, -1]);
  sch.push(zahlSchritt({ id: 'wert', titel: 'Funktionswert', frage: `Berechne \\(g(${x0})\\).`, felder: [{ label: `g(${x0}) =`, soll: g(x0) }], tol: genau(g(x0)),
    tipps: [`Erst die Klammer: \\(${x0} ${c > 0 ? '-' : '+'} ${Math.abs(c)} = ${x0 - c}\\)`], loesung: `\\(g(${x0}) = ${mal(a, hoch(x0 - c, n))} ${d > 0 ? '+' : '-'} ${Math.abs(d)} = ${zx(g(x0))}\\)` }));
  return folge({ text: 'Untersuche die verschobene Potenzfunktion.', tex, grafik: { funktionen: [], punkte: [], einheiten: { x: 12, y: 10 }, mitte: { x: c, y: d } }, schritte: sch,
    grafikNach: (sid) => (sid === 'wie' ? { funktionen: [{ f: (x) => a * x ** n, farbe: '#94a3b8', gestrichelt: true }, { f: g, farbe: FARBEN[0] }] } : null) });
}

export const arten = [
  { id: 'eigenschaften', titel: 'Eigenschaften untersuchen' },
  { id: 'zuordnen', titel: 'Graphen zuordnen' },
  { id: 'aufstellen', titel: 'Funktionsterm aus Punkten' },
  { id: 'verschieben', titel: 'Verschobene Graphen' },
];
// Die gemeinsamen Zuordnen-Tipps sprechen von Geraden und y-Achsenabschnitt: hier passend zu Potenzfunktionen
function mitPotenzTipps(aufgabe) {
  const naechster = aufgabe.naechster;
  aufgabe.naechster = (ctx) => {
    const s = naechster(ctx);
    if (s?.id === 'z') s.tipps = ['Steht \\(x\\) im Nenner, hat der Graph zwei Äste und eine Polstelle bei \\(x = 0\\).', 'Gerader Exponent: Der Graph ist achsensymmetrisch zur y-Achse. Ungerader Exponent: punktsymmetrisch zum Ursprung.', 'Das Vorzeichen der Zahl vorne zeigt, ob der rechte Teil des Graphen über oder unter der x-Achse liegt.'];
    if (s?.id === 'wert') s.tipps = [s.tipps[0], 'Rechne zuerst die Potenz von \\(x\\) aus. Dann erst kommt die Zahl davor (mal nehmen oder, beim Bruch, teilen).'];
    return s;
  };
  return aufgabe;
}
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'zuordnen') return mitPotenzTipps(graphen(stufe, 'potenz'));
  if (art === 'aufstellen') return aufstellen(stufe);
  if (art === 'verschieben') return verschieben(stufe);
  return eigenschaften(stufe);
}
