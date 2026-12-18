// Trainer: Potenzfunktionen f(x) = a·xⁿ (n ganzzahlig, auch negativ)

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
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

export function neueAufgabe(stufe) {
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
