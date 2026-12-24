// Trainer: Gleichungssysteme mit Parameter
import { zufall, wahl, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, termSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'LGS mit Parameter';
export const stufen = ['leicht', 'mittel', 'schwer'];
const system = (I, II) => `\\begin{aligned} \\text{I}:&\\ ${I} \\\\ \\text{II}:&\\ ${II} \\end{aligned}`;
const ART = [{ id: 'e', text: 'genau eine Lösung' }, { id: 'k', text: 'keine Lösung' }, { id: 'u', text: 'unendlich viele Lösungen' }];

const kf = (k) => (k === 1 ? '' : k === -1 ? '-' : `${k}`);
const kl = (k) => (k < 0 ? `(${k})` : `${k}`);
const pm = (v) => (v ? ` ${v < 0 ? '-' : '+'} ${Math.abs(v)}` : '');
const glied = (k, v) => ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${v}`;
// c − b·y ohne „1 ·“
const rueck = (c, b, y) => (Math.abs(b) === 1 ? `${c} ${b > 0 ? '-' : '+'} ${kl(y)}` : `${c} - ${kl(b)} \\cdot ${kl(y)}`);
const artSchritt = (t, art, rest) => auswahlSchritt({ id: 'a', titel: 'Art der Lösung', frage: `Was gilt für \\(t = ${t}\\)?`, optionen: ART, soll: art, tipps: ['Setze den Wert ein und vergleiche beide Gleichungen.', 'Sind beide Seiten dasselbe Vielfache, sind es dieselben Geraden. Passt nur die linke Seite, entsteht ein Widerspruch.'], loesung: art === 'u' ? 'Gleichung II ist ein Vielfaches von I: unendlich viele Lösungen.' : `Es entsteht der Widerspruch \\(0 = ${rest}\\): keine Lösung.` });

// ---------- Wann nicht eindeutig lösbar? ----------
function kritisch(stufe) {
  if (stufe === 'leicht') {
    const m = nichtNull(-5, 5), n = zufall(-6, 6), art = wahl(['k', 'u']), n2 = art === 'u' ? n : n + nichtNull(-4, 4);
    const mx = `${kf(m)}x`;
    return folge({ text: 'Für welchen Wert von \\(t\\) ist das System nicht eindeutig lösbar?', tex: system(`y = ${mx}${pm(n)}`, `y = t\\,x${pm(n2)}`), schritte: [
      zahlSchritt({ id: 't', titel: 'Kritischer Parameter', frage: 'Bestimme \\(t\\).', felder: [{ label: 't =', soll: m }], tipps: ['Zwei Geraden haben nur dann nicht genau einen Schnittpunkt, wenn sie dieselbe Steigung haben.', 'Vergleiche die Zahlen vor \\(x\\).'], loesung: `\\(t = ${m}\\)` }),
      artSchritt(m, art, n2 - n),
    ] });
  }
  const b = nichtNull(-4, 4), k = nichtNull(-3, 3), c = zufall(1, 7), art = wahl(['k', 'u']);
  if (stufe === 'mittel') {
    const t0 = k * b, e = art === 'u' ? k * c : k * c + nichtNull(-3, 3);
    return folge({ text: 'Für welchen Wert von \\(t\\) ist das System nicht eindeutig lösbar?', tex: system(`x${glied(b, 'y')} = ${c}`, `${kf(k)}x + ty = ${e}`), schritte: [
      zahlSchritt({ id: 't', titel: 'Kritischer Parameter', frage: 'Eliminiere \\(x\\). Für welches \\(t\\) fällt dabei auch \\(y\\) weg?', felder: [{ label: 't =', soll: t0 }], tipps: [`Multipliziere I mit \\(${k}\\) und subtrahiere von II.`, `Es bleibt \\((t - ${kl(k * b)})\\,y = ${e - k * c}\\). Der Faktor vor \\(y\\) muss 0 sein.`], loesung: `\\(t - ${kl(k * b)} = 0 \\Rightarrow t = ${t0}\\)` }),
      artSchritt(t0, art, e - k * c),
    ] });
  }
  // schwer: zwei Zahlen vor beiden Variablen, Parameter steht vor x
  const a = wahl([2, 3, 4]), bb = a * nichtNull(-3, 3), f = wahl([2, 3, -2, -3]), t0 = f * a, cc = zufall(-8, 8), e = art === 'u' ? f * cc : f * cc + nichtNull(-6, 6);
  return folge({ text: 'Untersuche das System in Abhängigkeit von \\(t\\).', tex: system(`${a}x${glied(bb, 'y')} = ${cc}`, `t\\,x${glied(f * bb, 'y')} = ${e}`), schritte: [
    zahlSchritt({ id: 't', titel: 'Kritischer Parameter', frage: 'Für welches \\(t\\) ist das System nicht eindeutig lösbar?', felder: [{ label: 't =', soll: t0 }], tipps: ['Die linke Seite von II muss ein Vielfaches der linken Seite von I sein.', `Mit welcher Zahl wird aus \\(${kf(bb)}y\\) der Ausdruck \\(${kf(f * bb)}y\\)?`], loesung: `Faktor \\(${f}\\), also \\(t = ${f} \\cdot ${a} = ${t0}\\)` }),
    artSchritt(t0, art, e - f * cc),
    auswahlSchritt({ id: 'r', titel: 'Alle anderen Werte', frage: `Wie viele Lösungen hat das System für \\(t \\ne ${t0}\\)?`, optionen: ART, soll: 'e', tipps: ['Dann sind die Steigungen verschieden.'], loesung: 'Genau eine Lösung.' }),
  ] });
}

// ---------- Für einen Wert lösen ----------
function einsetzen(stufe) {
  if (stufe === 'leicht') {
    const x = zufall(-4, 8), y = zufall(-4, 8), t = x - y;
    return folge({ text: `Löse das System für \\(t = ${t}\\).`, tex: system(`x + y = ${x + y}`, 'x - y = t'), schritte: [
      zahlSchritt({ id: 'x', titel: 'x bestimmen', frage: `Setze \\(t = ${t}\\) ein und addiere beide Gleichungen.`, felder: [{ label: 'x =', soll: x }], tipps: [`\\(x - y = ${t}\\)`, `\\(2x = ${x + y + t}\\)`], loesung: `\\(2x = ${x + y + t} \\Rightarrow x = ${x}\\)` }),
      zahlSchritt({ id: 'y', titel: 'y bestimmen', frage: 'Setze \\(x\\) in I ein.', felder: [{ label: 'y =', soll: y }], tipps: [`\\(${x} + y = ${x + y}\\)`], loesung: `\\(y = ${y}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const b = nichtNull(-4, 4), k = nichtNull(-3, 3), c = zufall(1, 7), y = nichtNull(-3, 4);
    let t; do { t = zufall(-6, 7); } while (t === k * b || t === 0);
    const e = k * c + y * (t - k * b), x = c - b * y;
    return folge({ text: `Löse das System für \\(t = ${t}\\).`, tex: system(`x${glied(b, 'y')} = ${c}`, `${kf(k)}x + t\\,y = ${e}`), schritte: [
      zahlSchritt({ id: 'y', titel: 'y bestimmen', frage: `Setze \\(t = ${t}\\) ein, eliminiere \\(x\\) und bestimme \\(y\\).`, felder: [{ label: 'y =', soll: y }], tipps: [`Multipliziere I mit \\(${k}\\) und subtrahiere von II.`, `\\((${t} - ${kl(k * b)})\\,y = ${e} - ${kl(k * c)}\\)`], loesung: `\\(${kf(t - k * b)}y = ${e - k * c} \\Rightarrow y = ${y}\\)` }),
      zahlSchritt({ id: 'x', titel: 'x bestimmen', frage: 'Setze \\(y\\) in I ein.', felder: [{ label: 'x =', soll: x }], tipps: [`\\(x${glied(b, `\\cdot ${kl(y)}`)} = ${c}\\)`], loesung: `\\(x = ${rueck(c, b, y)} = ${x}\\)` }),
    ] });
  }
  // schwer: x und y in Abhängigkeit von t
  const d = nichtNull(-5, 5) * 2, t1 = zufall(2, 9);
  const h = d / 2;
  const xs = termSchritt({ id: 'x', titel: 'x in Abhängigkeit von t', frage: 'Löse nach \\(x\\) auf. Das Ergebnis enthält \\(t\\).', label: 'x =', v: 't', f: (t) => t / 2 + h, xs: [-3, -1, 0.5, 2, 4, 7], tipps: ['Addiere die beiden Gleichungen.', `\\(2x = t ${d < 0 ? '-' : '+'} ${Math.abs(d)}\\)`], loesung: `\\(x = \\frac{t}{2}${pm(h)}\\)`, plain: `t/2+(${h})` });
  const ys = termSchritt({ id: 'y', titel: 'y in Abhängigkeit von t', frage: 'Bestimme nun \\(y\\).', label: 'y =', v: 't', f: (t) => t / 2 - h, xs: [-3, -1, 0.5, 2, 4, 7], tipps: ['Setze \\(x\\) in eine Gleichung ein oder subtrahiere die Gleichungen.'], loesung: `\\(y = \\frac{t}{2}${pm(-h)}\\)`, plain: `t/2-(${h})` });
  for (const [s, term] of [[xs, `t/2+(${h})`], [ys, `t/2-(${h})`]]) { s._term = term; s._soll = { t: term }; }
  return folge({ text: 'Löse das System für beliebiges \\(t\\) und berechne dann die Lösung für einen Wert.', tex: system('x + y = t', `x - y = ${d}`), schritte: [
    xs, ys,
    zahlSchritt({ id: 'w', titel: 'Ein bestimmter Wert', frage: `Gib die Lösung für \\(t = ${t1 * 2}\\) an.`, felder: [{ label: 'x =', soll: t1 + h }, { label: 'y =', soll: t1 - h }], tipps: ['Setze in deine Terme ein.'], loesung: `\\(x = ${t1 + h},\\ y = ${t1 - h}\\)` }),
  ] });
}

// ---------- Parameter bestimmen ----------
function bestimmen(stufe) {
  const x = nichtNull(-4, 6), y = nichtNull(-3, 4), c = x + y;
  if (stufe === 'leicht') {
    const t = nichtNull(-5, 6), k = wahl([2, 3, 4]), e = k * x + t * y;
    return folge({ text: `Das System soll die Lösung \\(x = ${x}\\), \\(y = ${y}\\) haben. Bestimme \\(c\\) und \\(t\\).`, tex: system('x + y = c', `${k}x + t\\,y = ${e}`), schritte: [
      zahlSchritt({ id: 'c', titel: 'c bestimmen', frage: 'Setze die Lösung in I ein.', felder: [{ label: 'c =', soll: c }], tipps: [`\\(c = ${x} + ${kl(y)}\\)`], loesung: `\\(c = ${c}\\)` }),
      zahlSchritt({ id: 't', titel: 't bestimmen', frage: 'Setze die Lösung in II ein und löse nach \\(t\\).', felder: [{ label: 't =', soll: t }], tipps: [`\\(${k} \\cdot ${kl(x)} + t \\cdot ${kl(y)} = ${e}\\)`], loesung: `\\(${k * x}${glied(y, 't')} = ${e} \\Rightarrow t = ${t}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const b = nichtNull(-4, 4), k = nichtNull(-3, 3);
    let t; do { t = zufall(-6, 7); } while (t === k * b || t === 0);
    const c1 = x + b * y, e = k * x + t * y;
    return folge({ text: `Für welchen Wert von \\(t\\) hat das System eine Lösung mit \\(y = ${y}\\)?`, tex: system(`x${glied(b, 'y')} = ${c1}`, `${kf(k)}x + t\\,y = ${e}`), schritte: [
      zahlSchritt({ id: 'x', titel: 'x bestimmen', frage: `Berechne \\(x\\) aus I mit \\(y = ${y}\\).`, felder: [{ label: 'x =', soll: x }], tipps: ['Nur I verwenden, dort kommt \\(t\\) nicht vor.'], loesung: `\\(x = ${rueck(c1, b, y)} = ${x}\\)` }),
      zahlSchritt({ id: 't', titel: 'Parameter bestimmen', frage: 'Setze \\(x\\) und \\(y\\) in II ein und löse nach \\(t\\).', felder: [{ label: 't =', soll: t }], tipps: [`\\(${k} \\cdot ${kl(x)} + t \\cdot ${kl(y)} = ${e}\\)`], loesung: `\\(${k * x}${glied(y, 't')} = ${e} \\Rightarrow t = ${t}\\)` }),
    ] });
  }
  // schwer: zwei Parameter a, b aus zwei bekannten Lösungen
  const a = nichtNull(-5, 5), b = nichtNull(-5, 5);
  let u, v; do { u = nichtNull(-4, 4); v = nichtNull(-4, 4); } while (x * v - u * y === 0);
  const r = a * x + b * y, s = a * u + b * v;
  return folge({ text: `Gesucht sind die Zahlen \\(a\\) und \\(b\\): Das Paar \\((${x} \\mid ${y})\\) erfüllt \\(a x + b y = ${r}\\) und \\((${u} \\mid ${v})\\) erfüllt \\(a x + b y = ${s}\\).`, schritte: [
    auswahlSchritt({ id: 'g', titel: 'Ansatz', frage: 'Welches Gleichungssystem für \\(a\\) und \\(b\\) entsteht?', optionen: mischen([{ id: 'r', text: `\\(${system(`${kf(x)}a${glied(y, 'b')} = ${r}`, `${kf(u)}a${glied(v, 'b')} = ${s}`)}\\)` }, { id: 'f', text: `\\(${system(`${kf(x)}a${glied(u, 'b')} = ${r}`, `${kf(y)}a${glied(v, 'b')} = ${s}`)}\\)` }, { id: 'g', text: `\\(${system(`${kf(x)}a${glied(y, 'b')} = ${s}`, `${kf(u)}a${glied(v, 'b')} = ${r}`)}\\)` }]), soll: 'r', tipps: ['Setze jeweils die Koordinaten eines Punktes für \\(x\\) und \\(y\\) ein.'], loesung: `\\(${system(`${kf(x)}a${glied(y, 'b')} = ${r}`, `${kf(u)}a${glied(v, 'b')} = ${s}`)}\\)` }),
    zahlSchritt({ id: 'p', titel: 'Parameter bestimmen', frage: 'Löse das System.', felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }], tipps: ['Nutze das Additionsverfahren.'], loesung: `\\(a = ${a},\\ b = ${b}\\)` }),
  ] });
}

const ARTEN = { kritisch, einsetzen, bestimmen };
export const arten = [
  { id: 'kritisch', titel: 'Wann nicht eindeutig lösbar?' },
  { id: 'einsetzen', titel: 'Für einen Wert lösen' },
  { id: 'bestimmen', titel: 'Parameter bestimmen' },
];
export function neueAufgabe(stufe, art) {
  return (ARTEN[art] || ARTEN[wahl(Object.keys(ARTEN))])(stufe);
}
