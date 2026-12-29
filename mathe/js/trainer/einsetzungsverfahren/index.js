// Trainer (Realschule 9): lineare Gleichungssysteme mit dem Einsetzungsverfahren und am Graphen lösen
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Einsetzungsverfahren';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'einsetzen', titel: 'Rechnerisch: Einsetzungsverfahren' },
  { id: 'grafisch', titel: 'Grafisch lösen' },
  { id: 'loesbarkeit', titel: 'Eine, keine oder unendlich viele Lösungen?' },
];
export function neueAufgabe(stufe, art) {
  if (!arten.some((a) => a.id === art)) art = wahl(arten).id;
  return { einsetzen, grafisch, loesbarkeit }[art](stufe);
}

const zs = (o) => zahlSchritt({ tol: 1e-6, ...o });
const fk = (a, v) => `${a === 1 ? '' : a === -1 ? '-' : a}${v}`;
const pl = (b, v = '') => (b === 0 ? '' : ` ${b < 0 ? '-' : '+'} ${v && Math.abs(b) === 1 ? '' : Math.abs(b)}${v}`);
const lin = (m, n, v = 'x') => (m === 0 ? String(n) : `${fk(m, v)}${pl(n)}`);
const kl = (v) => (v < 0 ? `(${v})` : String(v));
const paar = (x, y) => `\\((${x} \\mid ${y})\\)`;

function einsetzen(stufe) {
  let x, y, m, n, a, b;
  do {
    x = stufe === 'leicht' ? zufall(1, 6) : nichtNull(-5, 6);
    m = stufe === 'leicht' ? zufall(1, 4) : nichtNull(-4, 4);
    n = stufe === 'leicht' ? zufall(-5, 6) : nichtNull(-9, 9);
    a = stufe === 'leicht' ? zufall(1, 5) : nichtNull(-5, 5);
    b = stufe === 'leicht' ? zufall(1, 3) : nichtNull(-4, 4);
    y = m * x + n;
  } while (a + b * m === 0 || Math.abs(a + b * m) === 1 && stufe === 'schwer' || (stufe === 'leicht' && y < 0) || Math.abs(y) > 20 || y === 0);
  const c = a * x + b * y, k = a + b * m, r = c - b * n;
  const II = `${fk(a, 'x')}${pl(b, 'y')} = ${c}`;
  const setz = zs({ id: 'z', titel: 'Einsetzen und ordnen', frage: `Setze den Term für \\(y\\) in Gleichung II ein und fasse zusammen: \\(p \\cdot x = q\\). Wie lauten \\(p\\) und \\(q\\)?`, felder: [{ label: 'p =', soll: k }, { label: 'q =', soll: r }],
    tipps: ['Setze um den eingesetzten Term eine Klammer.', `\\(${fk(a, 'x')} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)} \\cdot `}(${lin(m, n)}) = ${c}\\)`, 'Klammer auflösen, dann die Zahl ohne \\(x\\) auf die rechte Seite bringen.'],
    falsch: [{ werte: [a + m, c - n], hinweis: 'Vor \\(y\\) steht ein Faktor. Er gehört mal die ganze Klammer.' }, { werte: [k, c + b * n], hinweis: 'Beim Umstellen wechselt die Rechenart: Aus plus wird minus.' }, { werte: [k, c - n], hinweis: 'Der Faktor vor der Klammer gilt auch für die Zahl ohne \\(x\\).' }],
    loesung: `\\(${fk(a, 'x')}${pl(b * m, 'x')}${pl(b * n)} = ${c} \\Rightarrow ${fk(k, 'x')} = ${r}\\)` });
  const xS = zs({ id: 'x', titel: 'x berechnen', frage: 'Wie groß ist \\(x\\)?', felder: [{ label: 'x =', soll: x }], tipps: [`Teile durch \\(${k}\\).`], loesung: `\\(x = ${r} : ${kl(k)} = ${x}\\)` });
  const yS = zs({ id: 'y', titel: 'y berechnen', frage: 'Wie groß ist \\(y\\)?', felder: [{ label: 'y =', soll: y }], tipps: [`Setze \\(x = ${x}\\) in \\(y = ${lin(m, n)}\\) ein.`], loesung: `\\(y = ${m === 1 ? '' : m === -1 ? '-' : `${m} \\cdot `}${kl(x)}${pl(n)} = ${y}\\). Lösung: ${paar(x, y)}` });
  const probe = zs({ id: 'p', titel: 'Probe', frage: `Setze \\(x\\) und \\(y\\) in die linke Seite von Gleichung II ein. Welcher Wert kommt heraus?`, felder: [{ label: `${fk(a, 'x')}${pl(b, 'y')} =`, soll: c }], tipps: ['Es muss die rechte Seite herauskommen.'], loesung: `\\(${a} \\cdot ${kl(x)} + ${kl(b)} \\cdot ${kl(y)} = ${c}\\)` });
  if (stufe !== 'schwer') return folge({ text: 'Löse das Gleichungssystem mit dem Einsetzungsverfahren.', tex: [`\\text{I:}\\quad y = ${lin(m, n)}`, `\\text{II:}\\quad ${II}`], schritte: stufe === 'leicht' ? [setz, xS, yS] : [setz, xS, yS, probe] });
  // schwer: Gleichung I erst nach y umstellen. I: d·x + y = n mit d = −m, evtl. mit Faktor
  const f = wahl([1, 2, -1, 3]);
  const I = `${fk(-m * f, 'x')}${pl(f, 'y')} = ${n * f}`;
  return folge({ text: 'Löse das Gleichungssystem mit dem Einsetzungsverfahren.', tex: [`\\text{I:}\\quad ${I}`, `\\text{II:}\\quad ${II}`], schritte: [
    zs({ id: 'u', titel: 'Umstellen', frage: 'Stelle Gleichung I nach \\(y\\) um: \\(y = mx + n\\). Wie lauten \\(m\\) und \\(n\\)?', felder: [{ label: 'm =', soll: m }, { label: 'n =', soll: n }], tipps: [`Bringe \\(${fk(-m * f, 'x')}\\) auf die rechte Seite.`, ...(f === 1 ? [] : [`Teile dann alles durch \\(${f}\\).`])], falsch: [{ werte: [-m, n], hinweis: 'Das Vorzeichen vor \\(x\\) wechselt beim Umstellen.' }], loesung: `\\(y = ${lin(m, n)}\\)` }),
    setz, xS, yS,
  ] });
}

const bild = (gs, punkt = null) => ({ funktionen: gs.map(([m, n], i) => ({ f: (x) => m * x + n, farbe: FARBEN[i] })), punkte: punkt ? [{ ...punkt, farbe: FARBEN[5], label: 'S' }] : [] });

function grafisch(stufe) {
  const g = (v) => ({ leicht: [1, 2, -1, -2], mittel: [1, 2, 3, -1, -2, -3], schwer: [0.5, -0.5, 1, 2, -1, -2] }[v]);
  let x, y, m1, m2, n1, n2;
  do { x = nichtNull(-4, 4); y = nichtNull(-4, 4); m1 = wahl(g(stufe)); m2 = wahl(g(stufe)); n1 = y - m1 * x; n2 = y - m2 * x; } while (m1 === m2 || Math.abs(n1) > 6 || Math.abs(n2) > 6 || (stufe === 'schwer' && (Math.abs(m1) !== 0.5 && Math.abs(m2) !== 0.5 || n1 % 1 || n2 % 1)));
  const ls = (m, n) => (Math.abs(m) === 0.5 ? `${m < 0 ? '-' : ''}\\frac{1}{2}x${pl(n)}` : lin(m, n));
  const punkt = zs({ id: 's', titel: 'Schnittpunkt ablesen', frage: 'In welchem Punkt schneiden sich die Geraden?', felder: [{ label: 'x =', soll: x }, { label: 'y =', soll: y }], tipps: ['Lies zuerst den Wert auf der x-Achse ab, dann den auf der y-Achse.'], falsch: x !== y ? [{ werte: [y, x], hinweis: 'x und y sind vertauscht. Die x-Koordinate liest du auf der waagerechten Achse ab.' }] : [], loesung: `\\(S(${x} \\mid ${y})\\), also \\(x = ${x}\\) und \\(y = ${y}\\)` });
  const gs = [[m1, n1], [m2, n2]], ein = { mitte: { x: 0, y: 0 }, einheiten: { x: 16, y: 15 } };
  if (stufe === 'leicht') return folge({ text: 'Die beiden Geraden gehören zu den Gleichungen eines Gleichungssystems. Lies die Lösung am Graphen ab.', tex: [`\\text{I:}\\quad y = ${ls(m1, n1)}`, `\\text{II:}\\quad y = ${ls(m2, n2)}`], grafik: { ...bild(gs), ...ein }, schritte: [punkt,
    zs({ id: 'p', titel: 'Probe', frage: `Prüfe mit Gleichung I: Setze \\(x = ${x}\\) ein. Welcher Wert ergibt sich für \\(y\\)?`, felder: [{ label: 'y =', soll: y }], tipps: [`\\(y = ${ls(m1, n1)}\\)`], loesung: `\\(y = ${y}\\), stimmt.` })] });
  const f = wahl([2, -1, 3]), zweite = stufe === 'schwer' && m2 % 1 === 0 ? `${fk(-m2 * f, 'x')}${pl(f, 'y')} = ${n2 * f}` : null;
  const a = folge({ text: 'Löse das Gleichungssystem grafisch. Zeichne beide Geraden zuerst selbst auf Papier.', tex: [`\\text{I:}\\quad y = ${ls(m1, n1)}`, `\\text{II:}\\quad ${zweite || `y = ${ls(m2, n2)}`}`], grafik: { funktionen: [], punkte: [], ...ein }, schritte: [
    zs({ id: 'm', titel: 'Gerade I', frage: 'Wo schneidet Gerade I die y-Achse, und welchen Anstieg hat sie?', felder: [{ label: 'n =', soll: n1 }, { label: 'm =', soll: m1 }], tipps: ['In \\(y = mx + n\\) ist \\(n\\) der Schnitt mit der y-Achse und \\(m\\) der Anstieg.'], loesung: `\\(n = ${n1}\\), \\(m = ${String(m1).replace('.', '{,}')}\\)` }),
    zs({ id: 'g', titel: 'Gerade II', frage: zweite ? 'Stelle Gleichung II nach \\(y\\) um. Wie lauten \\(n\\) und \\(m\\)?' : 'Und Gerade II?', felder: [{ label: 'n =', soll: n2 }, { label: 'm =', soll: m2 }], tipps: zweite ? ['Bringe das x-Glied auf die rechte Seite und teile durch den Faktor vor \\(y\\).'] : ['Achte auf die Vorzeichen.'], loesung: `\\(y = ${ls(m2, n2)}\\)` }),
    punkt,
  ], grafikNach: (sid) => (sid === 'm' ? bild(gs.slice(0, 1)) : sid === 'g' ? bild(gs) : bild(gs, { x, y })) });
  return a;
}

const LAGEN = [{ id: 'e', text: 'genau eine Lösung' }, { id: 'k', text: 'keine Lösung' }, { id: 'u', text: 'unendlich viele Lösungen' }];
function loesbarkeit(stufe) {
  const fall = wahl(['e', 'k', 'u']);
  const m1 = nichtNull(-4, 4), n1 = nichtNull(-5, 5);
  let m2 = m1, n2 = n1;
  if (fall === 'e') do m2 = nichtNull(-4, 4); while (m2 === m1);
  if (fall === 'k') do n2 = nichtNull(-6, 6); while (n2 === n1);
  if (fall === 'e' && Math.random() < 0.6) n2 = nichtNull(-5, 5);
  const f = wahl([2, 3, -2]), h = wahl([2, 4, -1]);
  const imp = (m, n, k) => `${fk(-m * k, 'x')}${pl(k, 'y')} = ${n * k}`;
  const I = stufe === 'schwer' ? imp(m1, n1, h) : `y = ${lin(m1, n1)}`, II = stufe === 'leicht' ? `y = ${lin(m2, n2)}` : imp(m2, n2, f);
  const warum = { e: 'Die Anstiege sind verschieden. Die Geraden schneiden sich in einem Punkt.', k: 'Gleicher Anstieg, aber verschiedene Schnittpunkte mit der y-Achse: Die Geraden sind parallel.', u: 'Anstieg und Schnittpunkt mit der y-Achse sind gleich: Beide Gleichungen beschreiben dieselbe Gerade.' };
  const gs = [[m1, n1], [m2, n2]];
  return folge({ text: 'Wie viele Lösungen hat das Gleichungssystem?', tex: [`\\text{I:}\\quad ${I}`, `\\text{II:}\\quad ${II}`], grafik: { funktionen: [], punkte: [], mitte: { x: 0, y: 0 }, einheiten: { x: 16, y: 15 } }, schritte: [
    ...(stufe === 'schwer' ? [zs({ id: 'u1', titel: 'Gleichung I umstellen', frage: 'Stelle Gleichung I nach \\(y\\) um: \\(y = mx + n\\).', felder: [{ label: 'm =', soll: m1 }, { label: 'n =', soll: n1 }], tipps: [`Bringe das x-Glied nach rechts und teile durch \\(${h}\\).`], loesung: `\\(y = ${lin(m1, n1)}\\)` })] : []),
    ...(stufe !== 'leicht' ? [zs({ id: 'u2', titel: 'Gleichung II umstellen', frage: 'Stelle Gleichung II nach \\(y\\) um: \\(y = mx + n\\).', felder: [{ label: 'm =', soll: m2 }, { label: 'n =', soll: n2 }], tipps: [`Bringe das x-Glied nach rechts und teile durch \\(${f}\\).`], loesung: `\\(y = ${lin(m2, n2)}\\)` })]
      : [zs({ id: 'm', titel: 'Anstiege', frage: 'Lies beide Anstiege ab.', felder: [{ label: 'm_1 =', soll: m1 }, { label: 'm_2 =', soll: m2 }], tipps: ['Der Anstieg steht vor \\(x\\).'], loesung: `\\(m_1 = ${m1}\\), \\(m_2 = ${m2}\\)` })]),
    auswahlSchritt({ id: 'l', titel: 'Anzahl der Lösungen', frage: 'Wie viele Lösungen gibt es?', optionen: LAGEN, soll: fall, tipps: ['Denke an die beiden Geraden: Schneiden sie sich, sind sie parallel oder liegen sie aufeinander?'], loesung: warum[fall] }),
  ], grafikNach: (sid) => (sid === 'l' ? bild(gs) : null) });
}
