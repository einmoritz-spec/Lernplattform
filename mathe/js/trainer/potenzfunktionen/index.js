// Trainer: Potenzfunktionen f(x) = a·xⁿ (n ganzzahlig, auch negativ)

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
import { neueAufgabe as graphen } from '../graphzuordnen/index.js';
import { z, fak, folge, zahlSchritt, auswahlSchritt, reihenSchritt, termSchritt, stellen, UNENDL } from '../funktionsklassen/gemeinsam.js';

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
    felder: [{ label: `f(${z(x0)}) =`, soll: f(x0) }],
    tipps: [`Setze \\(${z(x0)}\\) für \\(x\\) ein: \\(${z(a)} \\cdot (${z(x0)})^{${n}}\\)`, 'Bei negativer Basis: Klammer setzen!'],
    loesung: `\\(f(${z(x0)}) = ${z(a)} \\cdot (${z(x0)})^{${n}} = ${z(f(x0))}\\)`,
    falsch: [{ werte: [-f(x0)], hinweis: 'Vorzeichen prüfen: Die Basis steht in Klammern.' }],
  }));
  if (stufe !== 'leicht') {
    const xp2 = wahl(n < 0 ? [2, 0.5, -2] : [2, -2, 3]);
    const yp = f(xp2);
    sch.push(zahlSchritt({
      id: 'a', titel: 'Streckfaktor aus einem Punkt',
      frage: `Eine Funktion \\(g(x) = a \\cdot x^{${n}}\\) geht durch \\(P(${z(xp2)} \\mid ${z(yp)})\\). Bestimme \\(a\\).`,
      felder: [{ label: 'a =', soll: a }],
      tipps: [`Punkt einsetzen: \\(${z(yp)} = a \\cdot (${z(xp2)})^{${n}}\\)`, 'Nach \\(a\\) auflösen (durch die Potenz teilen).'],
      loesung: `\\(a = \\dfrac{${z(yp)}}{(${z(xp2)})^{${n}}} = ${z(a)}\\)`,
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
      loesung: `\\(g(x) = ${fak(a)}(x - ${k})^{${n}} ${d > 0 ? '+' : '-'} ${Math.abs(d)}\\)`,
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
    text = `Der Graph einer Potenzfunktion \\(f(x) = a \\cdot x^{${n}}\\) verläuft durch \\(P(${xT(x1)} \\mid ${z(f(x1))})\\).`;
    sch.push(zahlSchritt({ id: 'a', titel: 'Streckfaktor', frage: 'Bestimme \\(a\\).', felder: [{ label: 'a =', soll: a }],
      tipps: [`Punkt einsetzen: \\(${z(f(x1))} = a \\cdot (${xT(x1)})^{${n}}\\)`, `\\((${xT(x1)})^{${n}} = ${z(x1 ** n)}\\) – dann durch diese Zahl teilen.`],
      loesung: `\\(a = \\dfrac{${z(f(x1))}}{${z(x1 ** n)}} = ${z(a)}\\)`, falsch: [{ werte: [f(x1) / (x1 * n)], hinweis: `\\(x^{${n}}\\) ist nicht \\(${n} \\cdot x\\).` }] }));
    const x2 = wahl([1, -1, 0.5].filter((v) => v !== x1));
    sch.push(zahlSchritt({ id: 'wert', titel: 'Zweiter Punkt', frage: `Welchen y-Wert hat der Graph an der Stelle \\(x = ${xT(x2)}\\)?`, felder: [{ label: `f(${xT(x2)}) =`, soll: f(x2) }],
      tipps: ['Setze in den fertigen Term ein.'], loesung: `\\(f(${xT(x2)}) = ${z(a)} \\cdot (${xT(x2)})^{${n}} = ${z(f(x2))}\\)` }));
  } else {
    const [x1, x2] = stufe === 'mittel' ? [1, 2] : wahl([[1, 2], [2, 4], [1, 3]]);
    const y1 = f(x1), y2 = f(x2), q = x2 / x1;
    text = `Der Graph einer Potenzfunktion \\(f(x) = a \\cdot x^n\\) verläuft durch \\(P(${x1} \\mid ${z(y1)})\\) und \\(Q(${x2} \\mid ${z(y2)})\\).`;
    sch.push(zahlSchritt({ id: 'n', titel: 'Exponent', frage: 'Bestimme den Exponenten \\(n\\).', felder: [{ label: 'n =', soll: n }],
      tipps: [`Teile die Gleichungen: \\(\\dfrac{${z(y2)}}{${z(y1)}} = \\dfrac{a \\cdot ${x2}^n}{a \\cdot ${x1}^n} = ${q}^n\\)`, `\\(${q}^n = ${z(y2 / y1)}\\) – welche Hochzahl passt? (Oder: \\(n = \\log_{${q}}(${z(y2 / y1)})\\))`],
      loesung: `\\(${q}^n = ${z(y2 / y1)} \\Rightarrow n = ${n}\\)` }));
    sch.push(zahlSchritt({ id: 'a', titel: 'Streckfaktor', frage: 'Bestimme \\(a\\).', felder: [{ label: 'a =', soll: a }],
      tipps: [`Setze \\(P\\) ein: \\(${z(y1)} = a \\cdot ${x1}^{${n}}\\)`], loesung: `\\(a = \\dfrac{${z(y1)}}{${x1}^{${n}}} = ${z(a)}\\)` }));
  }
  sch.push(termSchritt({ id: 'term', titel: 'Funktionsterm', frage: 'Gib den Funktionsterm an.', label: 'f(x) =', f, xs: stellen(0.3, 3), plain: `${a}*x^(${n})`,
    tipps: ['\\(f(x) = a \\cdot x^n\\) mit deinen Werten.'], loesung: `\\(f(x) = ${fak(a)}x^{${n}}\\)` }));
  return folge({ text, tex: null, grafik: { funktionen: [], punkte: [], einheiten: { x: 10, y: 10 }, mitte: { x: 0, y: 0 } }, schritte: sch,
    grafikNach: (sid) => (sid === 'term' ? { funktionen: [{ f, farbe: FARBEN[0] }] } : null) });
}

// ---------- Verschobene Potenzfunktionen ----------
function verschieben(stufe) {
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
  sch.push(zahlSchritt({ id: 'wert', titel: 'Funktionswert', frage: `Berechne \\(g(${x0})\\).`, felder: [{ label: `g(${x0}) =`, soll: g(x0) }],
    tipps: [`Erst die Klammer: \\(${x0} ${c > 0 ? '-' : '+'} ${Math.abs(c)} = ${x0 - c}\\)`], loesung: `\\(g(${x0}) = ${z(a)} \\cdot (${x0 - c})^{${n}} ${d > 0 ? '+' : '-'} ${Math.abs(d)} = ${z(g(x0))}\\)` }));
  return folge({ text: 'Untersuche die verschobene Potenzfunktion.', tex, grafik: { funktionen: [], punkte: [], einheiten: { x: 12, y: 10 }, mitte: { x: c, y: d } }, schritte: sch,
    grafikNach: (sid) => (sid === 'wie' ? { funktionen: [{ f: (x) => a * x ** n, farbe: '#94a3b8', gestrichelt: true }, { f: g, farbe: FARBEN[0] }] } : null) });
}

export const arten = [
  { id: 'eigenschaften', titel: 'Eigenschaften untersuchen' },
  { id: 'zuordnen', titel: 'Graphen zuordnen' },
  { id: 'aufstellen', titel: 'Funktionsterm aus Punkten' },
  { id: 'verschieben', titel: 'Verschobene Graphen' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'zuordnen') return graphen(stufe, 'potenz');
  if (art === 'aufstellen') return aufstellen(stufe);
  if (art === 'verschieben') return verschieben(stufe);
  return eigenschaften(stufe);
}
