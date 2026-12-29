// Trainer (Realschule 9): Potenzfunktionen y = x², x³, 1/x, 1/x² und die Exponentialfunktion y = 2ˣ
import { FARBEN } from '../../ui/grafik.js';
import { wahl, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Potenzfunktionen und y = 2ˣ';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'werte', titel: 'Wertetabelle' },
  { id: 'zuordnen', titel: 'Graph und Gleichung' },
  { id: 'eigenschaften', titel: 'Eigenschaften' },
];
export function neueAufgabe(stufe, art) {
  if (!arten.some((a) => a.id === art)) art = wahl(arten).id;
  return { werte, zuordnen, eigenschaften }[art](stufe);
}

const FN = {
  q: { tex: 'y = x^2', f: (x) => x * x, was: 'Parabel', def: 'r', wert: 'ge', sym: 'y', pt: ['(0 \\mid 0)', '(1 \\mid 1)', '(-1 \\mid 1)'], re: 's', li: 'f', ns: 'ja' },
  k: { tex: 'y = x^3', f: (x) => x ** 3, was: 'kubische Parabel', def: 'r', wert: 'r', sym: 'p', pt: ['(0 \\mid 0)', '(1 \\mid 1)', '(-1 \\mid -1)'], re: 's', li: 's', ns: 'ja' },
  h: { tex: 'y = x^{-1}', f: (x) => 1 / x, was: 'Hyperbel', def: 'o', wert: 'o', sym: 'p', pt: ['(1 \\mid 1)', '(-1 \\mid -1)'], re: 'f', li: 'f', ns: 'nein' },
  i: { tex: 'y = x^{-2}', f: (x) => 1 / (x * x), was: 'Hyperbel mit zwei Ästen oberhalb der x-Achse', def: 'o', wert: 'g', sym: 'y', pt: ['(1 \\mid 1)', '(-1 \\mid 1)'], re: 'f', li: 's', ns: 'nein' },
  e: { tex: 'y = 2^x', f: (x) => 2 ** x, was: 'Exponentialfunktion', def: 'r', wert: 'g', sym: 'n', pt: ['(0 \\mid 1)', '(1 \\mid 2)'], re: 's', li: 's', ns: 'nein' },
};
const EIN = { mitte: { x: 0, y: 1 }, einheiten: { x: 10, y: 10 } };
const kurve = (id, farbe = FARBEN[0]) => ({ f: FN[id].f, farbe });
const zt = (v) => String(+v.toFixed(4)).replace('.', '{,}');
const br = (x, id) => { const v = FN[id].f(x); if (Number.isInteger(v)) return String(v); const n = Math.round(Math.abs(1 / v)); return `${v < 0 ? '-' : ''}\\frac{1}{${n}}`; };
const kl = (x) => (x < 0 ? `(${x})` : String(x));
const rechnung = (id, x) => ({ q: `${kl(x)}^2`, k: `${kl(x)}^3`, h: `\\frac{1}{${x}}`, i: `\\frac{1}{${kl(x)}^2}`, e: `2^{${x}}` })[id];
const TIPP = {
  q: ['\\(x^2 = x \\cdot x\\). Minus mal minus ergibt plus.'], k: ['\\(x^3 = x \\cdot x \\cdot x\\). Bei negativen Zahlen bleibt das Minus stehen.'],
  h: ['\\(x^{-1} = \\frac{1}{x}\\)'], i: ['\\(x^{-2} = \\frac{1}{x^2}\\)'], e: ['\\(2^3 = 2 \\cdot 2 \\cdot 2\\), \\(2^0 = 1\\), \\(2^{-1} = \\frac{1}{2}\\)'],
};

function werte(stufe) {
  const id = wahl({ leicht: ['q', 'k', 'e'], mittel: ['q', 'k', 'h', 'e'], schwer: ['h', 'i', 'e'] }[stufe]);
  const pool = { q: { leicht: [1, 2, 3, 4, 5], mittel: [-1, -2, -3, -4, -5, 6] }, k: { leicht: [1, 2, 3, 4], mittel: [-1, -2, -3, 4, 5] }, h: { mittel: [1, 2, 4, 5, -1, -2, 10], schwer: [-4, -5, -10, 8, 0.5, 0.25] }, i: { schwer: [1, 2, -2, 5, -10, 0.5, -1] }, e: { leicht: [1, 2, 3, 4, 5], mittel: [0, 1, 3, 5, 6, -1], schwer: [-1, -2, -3, 0, 7, 10] } }[id][stufe];
  const xs = mischen(pool).slice(0, 3).sort((a, b) => a - b);
  const felder = xs.map((x) => ({ label: `x = ${zt(x)}:\\ y =`, soll: FN[id].f(x) }));
  const schritte = [zahlSchritt({ id: 'w', tol: 1e-6, titel: 'Funktionswerte', frage: 'Berechne die fehlenden Werte. Brüche sind erlaubt.', felder, tipps: TIPP[id], falsch: id === 'e' ? [{ werte: xs.map((x) => 2 * x), hinweis: '\\(2^x\\) ist nicht \\(2 \\cdot x\\).' }] : id === 'q' ? [{ werte: xs.map((x) => 2 * x), hinweis: '\\(x^2\\) ist nicht \\(2 \\cdot x\\).' }] : [], loesung: xs.map((x) => `\\(${rechnung(id, x).replace(/0\.(\d+)/g, '0{,}$1')} = ${br(x, id)}\\)`).join(', ') })];
  if (stufe !== 'leicht') {
    const x0 = wahl({ q: [3, 4, 5, 7], k: [2, 3, 4], h: [2, 4, 5], i: [2, 5, 10], e: [3, 4, 5, 6] }[id]);
    const zwei = id === 'q' || id === 'i';
    schritte.push(zahlSchritt({ id: 'r', tol: 1e-6, titel: 'Rückwärts', frage: `Für welche${zwei ? ' beiden x-Werte' : 's x'} ist \\(y = ${br(x0, id)}\\)?${zwei ? ' Gib zuerst den kleineren Wert an.' : ''}`, felder: zwei ? [{ label: 'x_1 =', soll: -x0 }, { label: 'x_2 =', soll: x0 }] : [{ label: 'x =', soll: x0 }], tipps: zwei ? ['Eine positive und eine negative Zahl haben dasselbe Quadrat.'] : ['Probiere ganze Zahlen aus.'], loesung: zwei ? `\\(x_1 = -${x0}\\), \\(x_2 = ${x0}\\)` : `\\(x = ${x0}\\), denn \\(${rechnung(id, x0)} = ${br(x0, id)}\\)` }));
  }
  const letzte = schritte.at(-1).id;
  return folge({ text: 'Ergänze die Wertetabelle zur Funktion.', tex: FN[id].tex, grafik: { funktionen: [], punkte: [], ...EIN }, schritte, grafikNach: (sid) => (sid === letzte ? { funktionen: [kurve(id)], punkte: xs.filter((x) => Math.abs(FN[id].f(x)) < 7).map((x) => ({ x, y: FN[id].f(x), farbe: FARBEN[5] })) } : null) });
}

function zuordnen(stufe) {
  if (stufe === 'leicht') {
    const id = wahl(['q', 'k', 'h', 'e']);
    return folge({ text: 'Welche Gleichung gehört zum Graphen?', grafik: { funktionen: [kurve(id)], punkte: [], ...EIN }, schritte: [
      auswahlSchritt({ id: 'g', titel: 'Gleichung', frage: 'Wähle die passende Gleichung.', optionen: mischen(['q', 'k', 'h', 'e']).map((k) => ({ id: k, text: `\\(${FN[k].tex}\\)` })), soll: id, tipps: ['Lies den Wert bei \\(x = 0\\) und bei \\(x = 1\\) ab.', 'Verläuft der Graph für negative \\(x\\) oberhalb oder unterhalb der x-Achse?'], loesung: `\\(${FN[id].tex}\\): ${FN[id].was}` }),
    ] });
  }
  const ids = mischen(stufe === 'mittel' ? wahl([['q', 'k', 'h'], ['q', 'k', 'e'], ['h', 'q', 'e']]) : wahl([['h', 'i', 'e'], ['q', 'i', 'k'], ['q', 'e', 'i'], ['k', 'h', 'i']]));
  const NAMEN = ['blauer Graph', 'roter Graph', 'grüner Graph'];
  const opt = mischen([...ids]).map((k) => ({ id: k, text: `\\(${FN[k].tex}\\)` }));
  const x = stufe === 'schwer' ? wahl([2, -2]) : 2;
  return folge({ text: 'Ordne jedem Graphen seine Gleichung zu.', grafik: { funktionen: ids.map((k, i) => kurve(k, FARBEN[i])), punkte: [], ...EIN }, schritte: [
    reihenSchritt({ id: 'z', titel: 'Zuordnen', frage: 'Welche Gleichung passt?', reihen: ids.map((k, i) => ({ label: NAMEN[i], optionen: opt, soll: k })), tipps: ['Alle Graphen außer \\(y = 2^x\\) gehen durch \\((1 \\mid 1)\\).', 'Setze \\(x = -1\\) ein: Ist das Ergebnis positiv oder negativ?'], loesung: ids.map((k, i) => `${NAMEN[i]}: \\(${FN[k].tex}\\)`).join(', ') }),
    zahlSchritt({ id: 'w', tol: 1e-6, titel: 'Prüfen', frage: `Berechne für alle drei Funktionen den Wert an der Stelle \\(x = ${x}\\).`, felder: ids.map((k) => ({ label: `${FN[k].tex}:\\ y =`, soll: FN[k].f(x) })), tipps: ['Setze in jede Gleichung ein. Brüche sind erlaubt.'], loesung: ids.map((k) => `\\(${rechnung(k, x)} = ${br(x, k)}\\)`).join(', ') }),
  ] });
}

const JN = [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }];
const SYM = [{ id: 'y', text: 'achsensymmetrisch zur y-Achse' }, { id: 'p', text: 'punktsymmetrisch zum Ursprung' }, { id: 'n', text: 'keins von beidem' }];
const MON = [{ id: 's', text: 'steigt' }, { id: 'f', text: 'fällt' }];
const DEF = [{ id: 'r', text: 'alle reellen Zahlen' }, { id: 'o', text: 'alle außer 0' }];
const WERT = [{ id: 'r', text: 'alle reellen Zahlen' }, { id: 'ge', text: '\\(y \\ge 0\\)' }, { id: 'g', text: '\\(y > 0\\)' }, { id: 'o', text: 'alle außer 0' }];
function eigenschaften(stufe) {
  const id = wahl({ leicht: ['q', 'k', 'e'], mittel: ['q', 'k', 'h', 'e'], schwer: ['h', 'i', 'e', 'q'] }[stufe]), F = FN[id];
  const sym = auswahlSchritt({ id: 's', titel: 'Symmetrie', frage: 'Welche Symmetrie hat der Graph?', optionen: SYM, soll: F.sym, tipps: ['Vergleiche die Werte für \\(x = 1\\) und \\(x = -1\\).'], loesung: SYM.find((s) => s.id === F.sym).text });
  const mon = reihenSchritt({ id: 'm', titel: 'Monotonie', frage: 'Wie verläuft der Graph, wenn \\(x\\) größer wird?', reihen: [{ label: 'für \\(x < 0\\)', optionen: MON, soll: F.li }, { label: 'für \\(x > 0\\)', optionen: MON, soll: F.re }], tipps: ['Lies den Graphen von links nach rechts.'], loesung: `\\(x < 0\\): ${F.li === 's' ? 'steigt' : 'fällt'}; \\(x > 0\\): ${F.re === 's' ? 'steigt' : 'fällt'}` });
  const db = auswahlSchritt({ id: 'd', titel: 'Definitionsbereich', frage: 'Welche Zahlen darf man für \\(x\\) einsetzen?', optionen: DEF, soll: F.def, tipps: ['Durch 0 darf man nicht teilen.'], loesung: DEF.find((d) => d.id === F.def).text });
  const wb = auswahlSchritt({ id: 'w', titel: 'Wertebereich', frage: 'Welche Werte kann \\(y\\) annehmen?', optionen: WERT, soll: F.wert, tipps: ['Kann \\(y\\) negativ werden? Kann \\(y\\) null werden?'], loesung: WERT.find((d) => d.id === F.wert).text });
  const ns = auswahlSchritt({ id: 'n', titel: 'Nullstelle', frage: 'Hat die Funktion eine Nullstelle?', optionen: JN, soll: F.ns, tipps: ['Gibt es ein \\(x\\), für das \\(y = 0\\) ist?'], loesung: F.ns === 'ja' ? 'Ja, bei \\(x = 0\\).' : 'Nein, der Graph kommt der x-Achse nahe, erreicht sie aber nie.' });
  const kandidaten = mischen([...new Set(['(0 \\mid 0)', '(0 \\mid 1)', '(1 \\mid 1)', '(1 \\mid 2)', '(-1 \\mid 1)', '(-1 \\mid -1)'])]).slice(0, 4);
  const pkt = reihenSchritt({ id: 'p', titel: 'Punkte', frage: 'Liegt der Punkt auf dem Graphen?', reihen: kandidaten.map((p) => ({ label: `\\(${p}\\)`, optionen: JN, soll: F.pt.includes(p) ? 'ja' : 'nein' })), tipps: ['Setze die x-Koordinate ein und vergleiche mit der y-Koordinate.'], loesung: `Auf dem Graphen liegen zum Beispiel ${F.pt.map((p) => `\\(${p}\\)`).join(', ')}.` });
  return folge({ text: stufe === 'leicht' ? 'Beschreibe den Graphen der Funktion.' : 'Untersuche die Funktion.', tex: F.tex, grafik: { funktionen: stufe === 'schwer' ? [] : [kurve(id)], punkte: [], ...EIN },
    schritte: { leicht: [ns, mon], mittel: [pkt, sym, mon], schwer: [db, wb, sym, mon] }[stufe], grafikNach: (sid) => (stufe === 'schwer' && sid === 'm' ? { funktionen: [kurve(id)] } : null) });
}
