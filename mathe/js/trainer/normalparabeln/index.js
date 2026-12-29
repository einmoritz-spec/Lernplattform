// Trainer (Realschule 10): quadratische Funktionen y = x² + px + q, y = (x + d)² + e und y = ax²
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, mischen, dezTex } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Quadratische Funktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'scheitel', titel: 'Scheitelpunkt aus y = (x + d)² + e' },
  { id: 'normalform', titel: 'Scheitelpunkt aus y = x² + px + q' },
  { id: 'nullstellen', titel: 'Nullstellen' },
  { id: 'form', titel: 'Form der Parabel y = ax²' },
];
export function neueAufgabe(stufe, art) {
  if (!arten.some((a) => a.id === art)) art = wahl(arten).id;
  return { scheitel, normalform, nullstellen, form }[art](stufe);
}

const zs = (o) => zahlSchritt({ tol: 1e-6, ...o });
const z = (v) => dezTex(v, 3);
const pl = (b, v = '') => (b === 0 ? '' : ` ${b < 0 ? '-' : '+'} ${v && Math.abs(b) === 1 ? '' : z(Math.abs(b))}${v}`);
const kl = (v) => (v < 0 ? `(${z(v)})` : z(v));
const sf = (d, e) => (d === 0 ? `y = x^2${pl(e)}` : `y = (x${pl(d)})^2${pl(e)}`);
const nf = (p, q) => `y = x^2${pl(p, 'x')}${pl(q)}`;
const lage = (x, y) => ({ mitte: { x: x / 2, y: y + 3.5 }, einheiten: { x: Math.max(12, Math.abs(x) * 2 + 8), y: 11 } });
const pkt = (x, y, label) => ({ x, y, farbe: FARBEN[5], label });

function scheitel(stufe) {
  let d, e;
  do { d = stufe === 'leicht' ? zufall(-4, 4) : nichtNull(-5, 5); e = stufe === 'leicht' ? (d === 0 ? nichtNull(-4, 4) : Math.random() < 0.5 ? 0 : nichtNull(-4, 4)) : nichtNull(-6, 6); } while (d === 0 && e === 0);
  const f = (x) => (x + d) ** 2 + e;
  const S = zs({ id: 's', titel: 'Scheitelpunkt', frage: 'Wo liegt der Scheitelpunkt?', felder: [{ label: 'x_S =', soll: -d }, { label: 'y_S =', soll: e }], tipps: ['Die Klammer wird null, wenn \\(x\\) die Gegenzahl von \\(d\\) ist.', 'Die Zahl hinter der Klammer ist die y-Koordinate.'],
    falsch: d ? [{ werte: [d, e], hinweis: 'Das Vorzeichen in der Klammer kehrt sich um.' }] : [], loesung: `\\(S(${-d} \\mid ${e})\\)` });
  const grafikNach = (sid) => (sid === 's' && stufe !== 'schwer' ? { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [pkt(-d, e, 'S')] } : sid === 'g' || sid === 't' ? { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [pkt(-d, e, 'S')] } : null);
  if (stufe === 'schwer') {
    const zeig = { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [], ...lage(-d, e) };
    const richtig = sf(d, e), opt = [...new Set([richtig, sf(-d, e), sf(d, -e), sf(e, d)])];
    return folge({ text: 'Die Normalparabel wurde verschoben.', grafik: zeig, schritte: [S,
      auswahlSchritt({ id: 'w', titel: 'Gleichung', frage: 'Welche Gleichung gehört zum Graphen?', optionen: mischen(opt).map((t) => ({ id: t, text: `\\(${t}\\)` })), soll: richtig, tipps: ['Setze den Scheitelpunkt in \\(y = (x + d)^2 + e\\) ein. Achte auf das Vorzeichen von \\(d\\).'], loesung: `\\(${richtig}\\)` }),
      zs({ id: 'n', titel: 'Normalform', frage: 'Schreibe die Gleichung als \\(y = x^2 + px + q\\).', felder: [{ label: 'p =', soll: 2 * d }, { label: 'q =', soll: d * d + e }], tipps: ['Multipliziere die Klammer mit der binomischen Formel aus.', `\\((x${pl(d)})^2 = x^2${pl(2 * d, 'x')}${pl(d * d)}\\)`], falsch: [{ werte: [0, d * d + e], hinweis: 'Das mittlere Glied \\(2 \\cdot d \\cdot x\\) fehlt.' }], loesung: `\\(${nf(2 * d, d * d + e)}\\)` })],
    grafikNach: (sid) => (sid === 's' ? { punkte: [pkt(-d, e, 'S')] } : null) });
  }
  const rechts = d < 0 ? 'rechts' : 'links';
  return folge({ text: 'Bestimme Eigenschaften der quadratischen Funktion.', tex: sf(d, e), grafik: { funktionen: [], punkte: [], ...lage(-d, e) }, grafikNach, schritte: [S,
    ...(stufe === 'mittel' ? [zs({ id: 'v', titel: 'Verschiebung', frage: `Die Normalparabel \\(y = x^2\\) wurde um wie viele Einheiten nach ${rechts} und um wie viele nach ${e < 0 ? 'unten' : 'oben'} verschoben?`, felder: [{ label: `\\text{${rechts}:}`, soll: Math.abs(d) }, { label: `\\text{${e < 0 ? 'unten' : 'oben'}:}`, soll: Math.abs(e) }], tipps: ['Vergleiche den Scheitelpunkt mit dem Ursprung.'], loesung: `${Math.abs(d)} nach ${rechts}, ${Math.abs(e)} nach ${e < 0 ? 'unten' : 'oben'}` })] : []),
    zs({ id: 't', titel: 'Schnitt mit der y-Achse', frage: 'Welchen Wert hat \\(y\\) für \\(x = 0\\)?', felder: [{ label: 'y =', soll: d * d + e }], tipps: ['Setze \\(x = 0\\) ein und quadriere die Klammer.'], loesung: d ? `\\(y = ${kl(d)}^2${pl(e)} = ${d * d + e}\\)` : `\\(y = 0^2${pl(e)} = ${e}\\)` }),
  ] });
}

function normalform(stufe) {
  let p, q;
  do { p = stufe === 'schwer' ? wahl([-7, -5, -3, -1, 1, 3, 5, 7]) : 2 * nichtNull(-4, stufe === 'leicht' ? -1 : 4); q = zufall(-8, 12); } while (Math.abs(q - (p * p) / 4) > 14 || q === 0);
  const xs = -p / 2, ys = q - (p * p) / 4, f = (x) => x * x + p * x + q;
  return folge({ text: 'Bestimme den Scheitelpunkt der Parabel.', tex: nf(p, q), grafik: { funktionen: [], punkte: [], ...lage(xs, ys) }, schritte: [
    zs({ id: 'p', titel: 'p und q ablesen', frage: 'Vergleiche mit \\(y = x^2 + px + q\\).', felder: [{ label: 'p =', soll: p }, { label: 'q =', soll: q }], tipps: ['Das Vorzeichen gehört dazu.'], loesung: `\\(p = ${p}\\), \\(q = ${q}\\)` }),
    zs({ id: 'x', titel: 'x-Koordinate', frage: 'Berechne \\(x_S = -\\frac{p}{2}\\).', felder: [{ label: 'x_S =', soll: xs }], tipps: ['Halbiere \\(p\\) und kehre das Vorzeichen um.'], falsch: [{ werte: [p / 2], hinweis: 'Vor dem Bruch steht ein Minus.' }], loesung: `\\(x_S = -\\frac{${p}}{2} = ${z(xs)}\\)` }),
    zs({ id: 'y', titel: 'y-Koordinate', frage: 'Setze \\(x_S\\) in die Gleichung ein.', felder: [{ label: 'y_S =', soll: ys }], tipps: [`\\(y_S = ${kl(xs)}^2${p < 0 ? ' - ' : ' + '}${Math.abs(p)} \\cdot ${kl(xs)}${pl(q)}\\)`], loesung: `\\(y_S = ${z(ys)}\\), also \\(S(${z(xs)} \\mid ${z(ys)})\\)` }),
    ...(stufe === 'leicht' ? [] : [auswahlSchritt({ id: 'n', titel: 'Anzahl der Nullstellen', frage: 'Wie viele Nullstellen hat die Funktion?', optionen: [{ id: '0', text: 'keine' }, { id: '1', text: 'eine' }, { id: '2', text: 'zwei' }], soll: ys > 0 ? '0' : ys === 0 ? '1' : '2', tipps: ['Die Parabel ist nach oben geöffnet. Liegt der Scheitelpunkt über, auf oder unter der x-Achse?'], loesung: ys > 0 ? 'Keine: Der Scheitelpunkt liegt über der x-Achse.' : ys === 0 ? 'Eine: Der Scheitelpunkt liegt auf der x-Achse.' : 'Zwei: Der Scheitelpunkt liegt unter der x-Achse.' })]),
  ], grafikNach: (sid) => (sid === (stufe === 'leicht' ? 'y' : 'n') ? { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [pkt(xs, ys, 'S')] } : null) });
}

function nullstellen(stufe) {
  if (stufe === 'leicht') {
    let a, b; do { a = zufall(-5, 3); b = a + 2 * zufall(1, 3); } while (b > 5);
    const f = (x) => (x - a) * (x - b), xs = (a + b) / 2, ys = f(xs);
    return folge({ text: 'Lies am Graphen ab.', grafik: { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [], mitte: { x: xs, y: 0 }, einheiten: { x: 14, y: Math.max(14, -2.4 * ys) } }, schritte: [
      zs({ id: 'n', titel: 'Nullstellen', frage: 'Wo schneidet die Parabel die x-Achse? Gib zuerst den kleineren Wert an.', felder: [{ label: 'x_1 =', soll: a }, { label: 'x_2 =', soll: b }], tipps: ['Suche die beiden Punkte mit \\(y = 0\\).'], loesung: `\\(x_1 = ${a}\\), \\(x_2 = ${b}\\)` }),
      zs({ id: 's', titel: 'Scheitelpunkt', frage: 'Welche Koordinaten hat der Scheitelpunkt?', felder: [{ label: 'x_S =', soll: xs }, { label: 'y_S =', soll: ys }], tipps: ['Er liegt genau in der Mitte zwischen den Nullstellen.'], loesung: `\\(S(${xs} \\mid ${ys})\\)` }),
    ], grafikNach: (sid) => ({ punkte: sid === 'n' ? [pkt(a, 0, ''), pkt(b, 0, '')] : [pkt(a, 0, ''), pkt(b, 0, ''), pkt(xs, ys, 'S')] }) });
  }
  let a, b; do { a = nichtNull(-7, 6); b = nichtNull(-6, 8); } while (a >= b || a + b === 0 || (stufe === 'mittel' ? (a + b) % 2 : !((a + b) % 2)));
  const p = -(a + b), q = a * b, D = (p * p) / 4 - q, xs = -p / 2, f = (x) => x * x + p * x + q;
  return folge({ text: 'Berechne die Nullstellen der Funktion.', tex: nf(p, q), grafik: { funktionen: [], punkte: [], mitte: { x: xs, y: 0 }, einheiten: { x: Math.max(12, b - a + 6), y: Math.max(12, 2.6 * D) } }, schritte: [
    zs({ id: 'D', titel: 'Diskriminante', frage: 'Setze \\(y = 0\\) und berechne die Diskriminante \\(D = \\left(\\frac{p}{2}\\right)^2 - q\\).', felder: [{ label: 'D =', soll: D }], tipps: [`\\(D = \\left(${z(p / 2)}\\right)^2 - ${kl(q)}\\)`], falsch: [{ werte: [(p * p) / 4 + q], hinweis: 'Es wird \\(q\\) abgezogen. Achte auf das Vorzeichen von \\(q\\).' }], loesung: `\\(D = ${z((p * p) / 4)} - ${kl(q)} = ${z(D)}\\)` }),
    zs({ id: 'x', titel: 'Lösungsformel', frage: 'Berechne \\(x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{D}\\). Gib zuerst den kleineren Wert an.', felder: [{ label: 'x_1 =', soll: a }, { label: 'x_2 =', soll: b }], tipps: [`\\(-\\frac{p}{2} = ${z(xs)}\\) und \\(\\sqrt{D} = ${z(Math.sqrt(D))}\\)`], falsch: [{ werte: [b, a], hinweis: 'Die Werte stimmen, aber der kleinere kommt zuerst.' }, { werte: [-b, -a], hinweis: 'Beachte das Minus vor \\(\\frac{p}{2}\\).' }], loesung: `\\(x_1 = ${a}\\), \\(x_2 = ${b}\\)` }),
    ...(stufe === 'schwer' ? [zs({ id: 's', titel: 'Scheitelpunkt', frage: 'Gib auch den Scheitelpunkt an.', felder: [{ label: 'x_S =', soll: xs }, { label: 'y_S =', soll: -D }], tipps: ['\\(x_S\\) liegt in der Mitte zwischen den Nullstellen. Setze diesen Wert ein.'], loesung: `\\(S(${z(xs)} \\mid ${z(-D)})\\)` })] : []),
  ], grafikNach: (sid) => (sid === 'x' ? { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [pkt(a, 0, ''), pkt(b, 0, '')] } : null) });
}

function form(stufe) {
  const as = { leicht: [2, 3, 0.5, -1, -2], mittel: [0.5, 2, -0.5, -2, 3, -3, 0.25], schwer: [0.2, -0.2, 0.1, 0.4, -0.4, 1.5, -1.5, 0.8] }[stufe], a = wahl(as), f = (x) => a * x * x;
  const ein = { mitte: { x: 0, y: a > 0 ? 3 : -3 }, einheiten: { x: 10, y: 10 } };
  const normal = { f: (x) => x * x, farbe: FARBEN[4] };
  const offen = auswahlSchritt({ id: 'o', titel: 'Öffnung', frage: 'In welche Richtung ist die Parabel geöffnet?', optionen: [{ id: 'o', text: 'nach oben' }, { id: 'u', text: 'nach unten' }], soll: a > 0 ? 'o' : 'u', tipps: ['Achte auf das Vorzeichen von \\(a\\).'], loesung: a > 0 ? 'nach oben, weil \\(a > 0\\)' : 'nach unten, weil \\(a < 0\\)' });
  const breit = auswahlSchritt({ id: 'b', titel: 'Form', frage: 'Wie sieht sie im Vergleich zur Normalparabel aus?', optionen: [{ id: 's', text: 'schmaler (gestreckt)' }, { id: 'b', text: 'breiter (gestaucht)' }, { id: 'g', text: 'genauso breit' }], soll: Math.abs(a) > 1 ? 's' : Math.abs(a) < 1 ? 'b' : 'g', tipps: ['Vergleiche den Betrag von \\(a\\) mit 1.'], loesung: Math.abs(a) > 1 ? 'schmaler, denn der Betrag von \\(a\\) ist größer als 1' : Math.abs(a) < 1 ? 'breiter, denn der Betrag von \\(a\\) ist kleiner als 1' : 'genauso breit, nur gespiegelt' });
  if (stufe === 'leicht') { const x = wahl([2, 4]); return folge({ text: 'Beschreibe die Parabel.', tex: `y = ${a === -1 ? '-' : z(a)}x^2`, grafik: { funktionen: [], punkte: [], ...ein }, schritte: [offen, breit,
    zs({ id: 'w', titel: 'Funktionswert', frage: `Berechne \\(y\\) für \\(x = ${x}\\).`, felder: [{ label: 'y =', soll: f(x) }], tipps: ['Erst quadrieren, dann mal \\(a\\).'], falsch: [{ werte: [(a * x) ** 2], hinweis: 'Quadriere nur \\(x\\), nicht \\(a\\).' }], loesung: `\\(y = ${z(a)} \\cdot ${x}^2 = ${z(f(x))}\\)` })], grafikNach: (sid) => (sid === 'b' ? { funktionen: [{ f, farbe: FARBEN[0] }, normal] } : null) }); }
  const x0 = wahl(stufe === 'mittel' ? [2, -2, 4] : [5, -5, 10]), y0 = f(x0), x1 = wahl(stufe === 'mittel' ? [3, -4, 6] : [2, 3, -4]);
  return folge({ text: `Eine Parabel \\(y = ax^2\\) geht durch den Punkt \\(P(${x0} \\mid ${z(y0)})\\).`, grafik: { funktionen: [], punkte: [], ...ein }, schritte: [
    zs({ id: 'a', titel: 'Faktor a', frage: 'Setze den Punkt ein und berechne \\(a\\).', felder: [{ label: 'a =', soll: a }], tipps: [`\\(${z(y0)} = a \\cdot ${kl(x0)}^2 = a \\cdot ${x0 * x0}\\)`, `Teile durch \\(${x0 * x0}\\).`], falsch: [{ werte: [y0 / x0], hinweis: 'Du musst durch \\(x^2\\) teilen, nicht durch \\(x\\).' }], loesung: `\\(a = \\frac{${z(y0)}}{${x0 * x0}} = ${z(a)}\\)` }),
    offen, ...(stufe === 'mittel' ? [breit] : [zs({ id: 'w', titel: 'Weiterer Punkt', frage: `Berechne \\(y\\) für \\(x = ${x1}\\).`, felder: [{ label: 'y =', soll: f(x1) }], tipps: [`\\(y = ${z(a)} \\cdot ${kl(x1)}^2\\)`], loesung: `\\(y = ${z(f(x1))}\\)` })]),
  ], grafikNach: (sid) => (sid === 'o' && stufe === 'schwer' || sid === 'b' ? { funktionen: [{ f, farbe: FARBEN[0] }, normal] } : null) });
}
