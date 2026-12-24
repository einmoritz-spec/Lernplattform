// Trainer: Lineare Gleichungssysteme mit zwei Variablen – Gleichsetzungs-, Einsetzungs-, Additionsverfahren, Lösbarkeit

import { FARBEN } from '../../ui/grafik.js';
import { Bruch } from '../../core/bruch.js';
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { linTerm, gl } from './term.js';

export const titel = 'Gleichungssysteme lösen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
const k = (v) => (v < 0 ? `(${v})` : `${v}`);
const bt = (z, n) => new Bruch(z, n).tex();
const VERFAHREN = [{ id: 'g', text: 'Gleichsetzungsverfahren' }, { id: 'e', text: 'Einsetzungsverfahren' }, { id: 'a', text: 'Additionsverfahren' }];
const VERF_TIPP = 'Beide Gleichungen nach derselben Variablen aufgelöst → gleichsetzen. Eine Gleichung aufgelöst → einsetzen. Beide in der Form \\(ax + by = c\\) → addieren.';
const ANZAHL = [{ id: '1', text: 'genau eine Lösung' }, { id: '0', text: 'keine Lösung' }, { id: 'u', text: 'unendlich viele Lösungen' }];
const mal = (m, v) => (m === 1 ? k(v) : m === -1 ? `-${k(v)}` : `${m} \\cdot ${k(v)}`);
const plus = (n) => (n ? ` ${n < 0 ? '-' : '+'} ${Math.abs(n)}` : '');
const loes = (x, y) => `\\(\\mathbb{L} = \\{(${x} \\mid ${y})\\}\\)`;
const fak = (f, n) => (f === 1 ? `\\text{${n}}` : `${k(f)} \\cdot \\text{${n}}`);

// Gerade a·x + b·y = c (b ≠ 0) als Funktion
const gerade = (g) => (x) => (g.c - g.a * x) / g.b;
function mitBild(a, gs, xs, ys, wann, extra = {}) {
  const gez = new Set();
  const bild = () => ({
    // Beide Geraden (Schnittpunkt = Lösung, Lage = Lösungsanzahl) erst nach dem letzten Schritt zeigen; eine einzelne gegebene Gerade bleibt sichtbar
    funktionen: gs.length === 1 || gez.has(wann) ? gs.map((g, i) => ({ f: gerade(g), farbe: FARBEN[i], breite: 2.4, gestrichelt: i === 1 && g.gleich })) : [],
    punkte: xs != null && gez.has(wann) ? [{ x: xs, y: ys, farbe: FARBEN[5], r: 5.5, label: `(${xs} | ${ys})` }] : [],
  });
  a.grafik = { ...bild(), mitte: { x: 0, y: 0 }, einheiten: { x: 16, y: 14 }, ...extra };
  a.nachSchritt = (s) => { gez.add(s); return bild(); };
  return a;
}

function loesung() { let x, y; do { x = zufall(-5, 5); y = zufall(-5, 5); } while (!x && !y); return [x, y]; }
const verfSchritt = (soll, hinweise = {}) => auswahlSchritt({ id: 'v', titel: 'Verfahren', frage: 'Welches Verfahren bietet sich hier an?', optionen: VERFAHREN, soll, tipps: [VERF_TIPP], loesung: VERFAHREN.find((o) => o.id === soll).text, hinweise });

// Gleichsetzungsverfahren
function gleichsetzen(stufe = 'mittel') {
  if (stufe === 'schwer') return gleichsetzenUmstellen();
  let [x, y] = loesung();
  let m1, m2; do { m1 = zufall(-3, 3); m2 = zufall(-3, 3); } while (m1 === m2);
  if (stufe === 'leicht') { x = zufall(1, 4); y = zufall(3, 9); do { m1 = zufall(1, 3); m2 = zufall(1, 4); } while (m1 === m2); }
  const n1 = y - m1 * x, n2 = y - m2 * x;
  const t1 = linTerm([m1, n1], ['x', '']), t2 = linTerm([m2, n2], ['x', '']);
  return mitBild(folge({
    text: 'Löse das Gleichungssystem.', tex: [`\\text{I: } y = ${t1}`, `\\text{II: } y = ${t2}`],
    schritte: [
      verfSchritt('g', { e: 'Geht auch – aber beide Gleichungen sind schon nach \\(y\\) aufgelöst: Gleichsetzen ist am schnellsten.', a: 'Beide Gleichungen sind nach \\(y\\) aufgelöst – setze sie gleich.' }),
      zahlSchritt({ id: 'x', titel: 'Gleichsetzen', frage: 'Setze die rechten Seiten gleich und löse nach \\(x\\).', felder: [{ label: 'x =', soll: x }], tipps: [`\\(${t1} = ${t2}\\)`, `\\(${linTerm([m1 - m2], ['x'])} = ${n2 - n1}\\)`], loesung: `\\(${t1} = ${t2} \\Rightarrow ${linTerm([m1 - m2], ['x'])} = ${n2 - n1} \\Rightarrow x = ${x}\\)` }),
      zahlSchritt({ id: 'y', titel: 'Zweite Variable', frage: 'Setze \\(x\\) in eine Gleichung ein.', felder: [{ label: 'y =', soll: y }], tipps: [`\\(y = ${mal(m1, x)}${plus(n1)}\\)`], loesung: `\\(y = ${y}\\), ${loes(x, y)}` }),
    ],
  }), [{ a: -m1, b: 1, c: n1 }, { a: -m2, b: 1, c: n2 }], x, y, 'y');
}

// Gleichsetzen, wenn beide Gleichungen erst nach y aufgelöst werden müssen
function gleichsetzenUmstellen() {
  const [x, y] = loesung();
  let m1, m2; do { m1 = nichtNull(-3, 3); m2 = nichtNull(-3, 3); } while (m1 === m2);
  const n1 = y - m1 * x, n2 = y - m2 * x, f = wahl([2, 3, -2]);
  const t1 = linTerm([m1, n1], ['x', '']), t2 = linTerm([m2, n2], ['x', '']);
  return mitBild(folge({
    text: 'Löse das Gleichungssystem.', tex: [`\\text{I: } ${linTerm([f], ['y'])} = ${linTerm([f * m1, f * n1], ['x', ''])}`, `\\text{II: } ${gl([-m2, 1], ['x', 'y'], n2)}`],
    schritte: [
      zahlSchritt({ id: 'u', titel: 'Nach y auflösen', frage: 'Löse beide Gleichungen nach \\(y\\) auf: \\(y = m_1 x + n_1\\) und \\(y = m_2 x + n_2\\).', felder: [{ label: 'm_1 =', soll: m1 }, { label: 'n_1 =', soll: n1 }, { label: 'm_2 =', soll: m2 }, { label: 'n_2 =', soll: n2 }], tipps: [`Teile Gleichung I durch \\(${f}\\).`, `In Gleichung II bringst du den \\(x\\)-Term auf die rechte Seite.`], loesung: `\\(\\text{I: } y = ${t1},\\quad \\text{II: } y = ${t2}\\)` }),
      zahlSchritt({ id: 'x', titel: 'Gleichsetzen', frage: 'Setze die rechten Seiten gleich und löse nach \\(x\\).', felder: [{ label: 'x =', soll: x }], tipps: [`\\(${t1} = ${t2}\\)`, `\\(${linTerm([m1 - m2], ['x'])} = ${n2 - n1}\\)`], loesung: `\\(${linTerm([m1 - m2], ['x'])} = ${n2 - n1} \\Rightarrow x = ${x}\\)` }),
      zahlSchritt({ id: 'y', titel: 'Zweite Variable', frage: 'Setze \\(x\\) ein.', felder: [{ label: 'y =', soll: y }], tipps: [`\\(y = ${mal(m1, x)}${plus(n1)}\\)`], loesung: `\\(y = ${y}\\), ${loes(x, y)}` }),
    ],
  }), [{ a: -m1, b: 1, c: n1 }, { a: -m2, b: 1, c: n2 }], x, y, 'y');
}

// Einsetzungsverfahren, wenn zuerst eine Gleichung umgestellt werden muss
function einsetzenUmstellen() {
  const [x, y] = loesung();
  let m, a, b; do { m = nichtNull(-4, 4); a = nichtNull(-5, 5); b = nichtNull(-4, 4); } while (a + b * m === 0 || Math.abs(b) < 2);
  const n = y - m * x, t = linTerm([m, n], ['x', '']), c = a * x + b * y;
  return mitBild(folge({
    text: 'Löse das Gleichungssystem mit dem Einsetzungsverfahren.', tex: [`\\text{I: } ${gl([-m, 1], ['x', 'y'], n)}`, `\\text{II: } ${gl([a, b], ['x', 'y'], c)}`],
    schritte: [
      zahlSchritt({ id: 'u', titel: 'Umstellen', frage: 'Löse Gleichung I nach \\(y\\) auf: \\(y = m x + n\\).', felder: [{ label: 'm =', soll: m }, { label: 'n =', soll: n }], tipps: ['In Gleichung I steht \\(y\\) ohne Vorzahl. Bringe den \\(x\\)-Term auf die rechte Seite.'], loesung: `\\(y = ${t}\\)` }),
      zahlSchritt({ id: 'x', titel: 'Einsetzen', frage: 'Setze in Gleichung II ein und löse nach \\(x\\).', felder: [{ label: 'x =', soll: x }], tipps: [`\\(${linTerm([a], ['x'])} ${b < 0 ? '-' : '+'} ${Math.abs(b)}(${t}) = ${c}\\)`, `\\(${linTerm([a + b * m], ['x'])} = ${c - b * n}\\)`], loesung: `\\(${linTerm([a + b * m], ['x'])} = ${c - b * n} \\Rightarrow x = ${x}\\)` }),
      zahlSchritt({ id: 'y', titel: 'Zweite Variable', frage: 'Setze \\(x\\) ein.', felder: [{ label: 'y =', soll: y }], tipps: [`\\(y = ${mal(m, x)}${plus(n)}\\)`], loesung: `\\(y = ${y}\\), ${loes(x, y)}` }),
    ],
  }), [{ a: -m, b: 1, c: n }, { a, b, c }], x, y, 'y');
}

// Einsetzungsverfahren (I nach y oder x aufgelöst)
function einsetzen(nachX = false, leicht = false) {
  let [x, y] = loesung();
  let m, a, b; do { m = nichtNull(-3, 3); a = nichtNull(-4, 4); b = nichtNull(-4, 4); } while (nachX ? a * m + b === 0 : a + b * m === 0);
  if (leicht) { x = zufall(1, 5); y = zufall(1, 6); m = zufall(1, 3); a = zufall(1, 4); b = zufall(1, 3); }
  const c = a * x + b * y;
  if (!nachX) {
    const n = y - m * x, t = linTerm([m, n], ['x', '']);
    return mitBild(folge({
      text: 'Löse das Gleichungssystem.', tex: [`\\text{I: } y = ${t}`, `\\text{II: } ${gl([a, b], ['x', 'y'], c)}`],
      schritte: [
        verfSchritt('e', { g: 'Nur Gleichung I ist nach \\(y\\) aufgelöst – setze sie in II ein.', a: 'Gleichung I ist schon nach \\(y\\) aufgelöst – einsetzen geht schneller.' }),
        zahlSchritt({ id: 'x', titel: 'Einsetzen', frage: 'Setze I in II ein und löse nach \\(x\\).', felder: [{ label: 'x =', soll: x }], tipps: [`\\(${linTerm([a], ['x'])} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(${t}) = ${c}\\)`, `\\(${linTerm([a + b * m], ['x'])} = ${c - b * n}\\)`], loesung: `\\(${linTerm([a + b * m], ['x'])} ${b * n ? `${b * n < 0 ? '-' : '+'} ${Math.abs(b * n)}` : ''} = ${c} \\Rightarrow x = ${x}\\)` }),
        zahlSchritt({ id: 'y', titel: 'Zweite Variable', frage: 'Setze \\(x\\) in Gleichung I ein.', felder: [{ label: 'y =', soll: y }], tipps: [`\\(y = ${mal(m, x)}${plus(n)}\\)`], loesung: `\\(y = ${y}\\), ${loes(x, y)}` }),
      ],
    }), [{ a: -m, b: 1, c: n }, { a, b, c }], x, y, 'y');
  }
  const n = x - m * y, t = linTerm([m, n], ['y', '']);
  return mitBild(folge({
    text: 'Löse das Gleichungssystem.', tex: [`\\text{I: } x = ${t}`, `\\text{II: } ${gl([a, b], ['x', 'y'], c)}`],
    schritte: [
      verfSchritt('e', { g: 'Nur Gleichung I ist nach \\(x\\) aufgelöst – setze sie in II ein.', a: 'Gleichung I ist schon nach \\(x\\) aufgelöst – einsetzen geht schneller.' }),
      zahlSchritt({ id: 'y', titel: 'Einsetzen', frage: 'Setze I in II ein und löse nach \\(y\\).', felder: [{ label: 'y =', soll: y }], tipps: [`\\(${a === 1 ? '' : a === -1 ? '-' : a}(${t}) ${b < 0 ? '-' : '+'} ${linTerm([Math.abs(b)], ['y'])} = ${c}\\)`, `\\(${linTerm([a * m + b], ['y'])} = ${c - a * n}\\)`], loesung: `\\(${linTerm([a * m + b], ['y'])} = ${c - a * n} \\Rightarrow y = ${y}\\)` }),
      zahlSchritt({ id: 'x', titel: 'Zweite Variable', frage: 'Setze \\(y\\) in Gleichung I ein.', felder: [{ label: 'x =', soll: x }], tipps: [`\\(x = ${mal(m, y)}${plus(n)}\\)`], loesung: `\\(x = ${x}\\), ${loes(x, y)}` }),
    ],
  }), [{ a: 1, b: -m, c: n }, { a, b, c }], x, y, 'x');
}

// Additionsverfahren; direkt: y fällt beim Addieren weg, sonst Gleichungen vorher multiplizieren
function addieren(art = 'direkt', klammern = false) {
  const [x, y] = loesung();
  const p = wahl([2, 3, -2]), q = nichtNull(-3, 3); // Klammerform: p(x + q) + b1·y = c1 + p·q
  let a1, b1, a2, b2;
  do {
    a1 = klammern ? p : nichtNull(-5, 5); b1 = nichtNull(-5, 5);
    if (art === 'direkt') { a2 = nichtNull(-5, 5); b2 = -b1; }
    else if (art === 'einmal') { a2 = nichtNull(-5, 5); b2 = b1 * wahl([2, 3, -2, -3]); }
    else { a2 = nichtNull(-6, 6); b2 = nichtNull(-6, 6); }
  } while (a1 * b2 - a2 * b1 === 0 || (art === 'beide' && (Math.abs(b2) % Math.abs(b1) === 0 || Math.abs(b1) % Math.abs(b2) === 0)));
  const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
  const L = Math.abs(b1 * b2) / ggt(b1, b2), f1 = L / b1, f2 = L / b2; // f1·I − f2·II: y fällt weg
  const ax = f1 * a1 - f2 * a2, cx = f1 * c1 - f2 * c2;
  const komb = art === 'direkt' ? '\\text{I} + \\text{II}' : `${fak(f1, 'I')} - ${fak(f2, 'II')}`;
  let tex = [`\\text{I: } ${gl([a1, b1], ['x', 'y'], c1)}`, `\\text{II: } ${gl([a2, b2], ['x', 'y'], c2)}`];
  const schritte = [];
  if (klammern) {
    tex[0] = `\\text{I: } ${p === -2 ? '-2' : p}(${linTerm([1, q], ['x', ''])}) ${b1 < 0 ? '-' : '+'} ${linTerm([Math.abs(b1)], ['y'])} = ${c1 + p * q}`;
    schritte.push(zahlSchritt({ id: 'o', titel: 'Ordnen', frage: 'Löse in Gleichung I die Klammer auf und bringe sie auf die Form \\(ax + by = c\\).', felder: [{ label: 'a =', soll: a1 }, { label: 'b =', soll: b1 }, { label: 'c =', soll: c1 }], tipps: ['Klammer ausmultiplizieren, Zahlen auf die rechte Seite bringen.'], loesung: `\\(${gl([a1, b1], ['x', 'y'], c1)}\\)` }));
  } else schritte.push(verfSchritt('a', { g: 'Keine Gleichung ist nach einer Variablen aufgelöst – das Additionsverfahren spart das Umstellen.', e: 'Keine Gleichung ist nach einer Variablen aufgelöst – das Additionsverfahren spart das Umstellen.' }));
  schritte.push(
    zahlSchritt({ id: 'x', titel: 'y eliminieren', frage: art === 'direkt' ? 'Addiere die Gleichungen und löse nach \\(x\\).' : 'Multipliziere passend, sodass \\(y\\) beim Addieren/Subtrahieren wegfällt. Löse nach \\(x\\).', felder: [{ label: 'x =', soll: x }],
      tipps: [art === 'direkt' ? `Die \\(y\\)-Glieder \\(${linTerm([b1], ['y'])}\\) und \\(${linTerm([b2], ['y'])}\\) heben sich auf.` : `\\(${komb}\\): Die \\(y\\)-Glieder werden gleich groß.`, `\\(${komb}:\\ ${linTerm([ax], ['x'])} = ${cx}\\)`], loesung: `\\(${komb}:\\ ${linTerm([ax], ['x'])} = ${cx} \\Rightarrow x = ${x}\\)` }),
    zahlSchritt({ id: 'y', titel: 'Zweite Variable', frage: 'Setze \\(x\\) in eine der Gleichungen ein.', felder: [{ label: 'y =', soll: y }], tipps: [`\\(${mal(a1, x)} ${b1 < 0 ? '-' : '+'} ${linTerm([Math.abs(b1)], ['y'])} = ${c1}\\)`], loesung: `\\(${linTerm([b1], ['y'])} = ${c1 - a1 * x} \\Rightarrow y = ${y}\\), ${loes(x, y)}` }),
  );
  return mitBild(folge({ text: 'Löse das Gleichungssystem.', tex, schritte }), [{ a: a1, b: b1, c: c1 }, { a: a2, b: b2, c: c2 }], x, y, 'y');
}

// Lösbarkeit: Steigungen vergleichen
function loesbarkeit(stufe = 'mittel') {
  const art = wahl(['0', 'u', '1']);
  const a1 = nichtNull(-4, 4), b1 = stufe === 'leicht' ? 1 : nichtNull(-4, 4), c1 = zufall(-8, 8);
  let a2, b2, c2;
  if (art === '1') { do { a2 = nichtNull(-4, 4); b2 = stufe === 'leicht' ? 1 : nichtNull(-4, 4); } while (a1 * b2 === a2 * b1); c2 = zufall(-8, 8); }
  else { const f = stufe === 'leicht' ? 1 : wahl([2, 3, -1, -2, -3]); a2 = f * a1; b2 = f * b1; c2 = art === 'u' ? f * c1 : f * c1 + nichtNull(-4, 4); }
  const m1 = -a1 / b1, m2 = -a2 / b2, n1 = c1 / b1, n2 = c2 / b2;
  // y = m x + n sauber setzen
  const yForm = (a, b, c) => {
    const m = new Bruch(-a, b), n = new Bruch(c, b);
    const mx = m.wert === 1 ? 'x' : m.wert === -1 ? '-x' : `${m.tex()}x`;
    return `y = ${mx}${n.wert === 0 ? '' : n.wert < 0 ? ` - ${new Bruch(-c * Math.sign(b), Math.abs(b)).tex()}` : ` + ${n.tex()}`}`;
  };
  const I = stufe === 'leicht' ? yForm(a1, b1, c1) : gl([a1, b1], ['x', 'y'], c1);
  const II = stufe === 'leicht' || (stufe === 'schwer' && art === 'u') ? yForm(a2, b2, c2) : gl([a2, b2], ['x', 'y'], c2);
  const felder = [{ label: 'm_{\\text{I}} =', soll: m1 }, { label: 'm_{\\text{II}} =', soll: m2 }];
  if (stufe === 'schwer') felder.splice(1, 0, { label: 'n_{\\text{I}} =', soll: n1 }), felder.push({ label: 'n_{\\text{II}} =', soll: n2 });
  const a = folge({
    text: 'Untersuche, wie viele Lösungen das Gleichungssystem hat.', tex: [`\\text{I: } ${I}`, `\\text{II: } ${II}`],
    schritte: [
      zahlSchritt({ id: 'm', titel: stufe === 'schwer' ? 'Steigungen und Achsenabschnitte' : 'Steigungen', frage: stufe === 'leicht' ? 'Welche Steigungen haben die beiden Geraden?' : stufe === 'schwer' ? 'Bringe beide Gleichungen auf die Form \\(y = mx + n\\). Gib alle vier Werte an (als Bruch oder auf zwei Nachkommastellen gerundet).' : 'Löse beide Gleichungen nach \\(y\\) auf. Welche Steigungen haben die Geraden? (Als Bruch oder auf zwei Nachkommastellen gerundet.)', felder, tol: 0.006, tipps: [stufe === 'leicht' ? 'In \\(y = mx + n\\) ist \\(m\\) die Steigung.' : 'Bringe zuerst den \\(x\\)-Term nach rechts, dann teile durch die Zahl vor \\(y\\).'], loesung: `\\(\\text{I: } ${yForm(a1, b1, c1)},\\quad \\text{II: } ${yForm(a2, b2, c2)}\\)` }),
      auswahlSchritt({ id: 'n', titel: 'Anzahl der Lösungen', frage: 'Wie viele Lösungen hat das System?', optionen: ANZAHL, soll: art, tipps: ['Vergleiche zuerst die Steigungen.', 'Gleiche Steigung: Vergleiche auch die \\(y\\)-Achsenabschnitte.'],
        loesung: art === '1' ? 'Verschiedene Steigungen: Die Geraden schneiden sich in genau einem Punkt.' : art === '0' ? 'Gleiche Steigung, verschiedene Achsenabschnitte: parallele Geraden, keine Lösung.' : 'Gleiche Steigung und gleicher Achsenabschnitt: identische Geraden, unendlich viele Lösungen.' }),
    ],
  });
  return mitBild(a, [{ a: a1, b: b1, c: c1 }, { a: a2, b: b2, c: c2, gleich: art === 'u' }], null, null, 'n', { mitte: { x: 0, y: n1 } });
}

// Parameter
function parameter(stufe = 'mittel') {
  const a1 = nichtNull(-4, 4), b1 = stufe === 'leicht' ? 1 : nichtNull(-4, 4), c1 = zufall(-6, 6), f = wahl([2, 3, -2, 4]);
  const bild = (a) => mitBild(a, [{ a: a1, b: b1, c: c1 }], null, null, 'n', { mitte: { x: 0, y: c1 / b1 } });
  const andere = (t) => auswahlSchritt({ id: 'n', titel: 'Andere Werte', frage: `Wie viele Lösungen hat das System für \\(t \\ne ${t}\\)?`, optionen: ANZAHL, soll: '1', tipps: ['Dann haben die Geraden verschiedene Steigungen.'], loesung: 'Genau eine Lösung: Die Geraden schneiden sich.' });
  if (stufe === 'leicht') {
    const m = -a1, n2 = c1 + nichtNull(-5, 5);
    return bild(folge({ text: 'Für welchen Wert von \\(t\\) hat das Gleichungssystem keine Lösung?', tex: [`\\text{I: } y = ${linTerm([m, c1], ['x', ''])}`, `\\text{II: } y = t\\,x${plus(n2)}`], schritte: [
      zahlSchritt({ id: 't', titel: 'Parameter', frage: 'Bestimme \\(t\\).', felder: [{ label: 't =', soll: m }], tipps: ['Keine Lösung heißt: Die Geraden sind parallel.', 'Parallele Geraden haben dieselbe Steigung.'], loesung: `\\(t = ${m}\\): gleiche Steigung, aber \\(${n2} \\ne ${c1}\\)` }),
      andere(m),
    ] }));
  }
  const t = f * b1;
  if (stufe === 'schwer') {
    const u = f * c1;
    return bild(folge({ text: 'Für welche Werte von \\(t\\) und \\(u\\) hat das Gleichungssystem unendlich viele Lösungen?', tex: [`\\text{I: } ${gl([a1, b1], ['x', 'y'], c1)}`, `\\text{II: } ${linTerm([f * a1], ['x'])} + t\\,y = u`], schritte: [
      zahlSchritt({ id: 't', titel: 'Parameter', frage: 'Bestimme \\(t\\) und \\(u\\).', felder: [{ label: 't =', soll: t }, { label: 'u =', soll: u }], tipps: ['Unendlich viele Lösungen: Gleichung II ist ein Vielfaches von Gleichung I.', `Vergleiche die Zahlen vor \\(x\\): \\(${f * a1} = ${k(f)} \\cdot ${k(a1)}\\).`], loesung: `II ist das \\(${f}\\)-Fache von I: \\(t = ${t},\\ u = ${u}\\)` }),
      auswahlSchritt({ id: 'n', titel: 'Anderes u', frage: `Wie viele Lösungen gibt es für \\(t = ${t}\\) und \\(u \\ne ${u}\\)?`, optionen: ANZAHL, soll: '0', tipps: ['Die linken Seiten passen noch zusammen, die rechten nicht.'], loesung: 'Keine Lösung: parallele Geraden.' }),
    ] }));
  }
  const c2 = f * c1 + nichtNull(-5, 5);
  return bild(folge({
    text: 'Für welchen Wert von \\(t\\) hat das Gleichungssystem keine Lösung?', tex: [`\\text{I: } ${gl([a1, b1], ['x', 'y'], c1)}`, `\\text{II: } ${linTerm([f * a1], ['x'])} + t\\,y = ${c2}`],
    schritte: [
      zahlSchritt({ id: 't', titel: 'Parameter', frage: 'Keine Lösung heißt: parallele Geraden. Bestimme \\(t\\).', felder: [{ label: 't =', soll: t }], tipps: [`Die linke Seite von II muss ein Vielfaches der linken Seite von I sein: \\(${f * a1} = ${k(f)} \\cdot ${k(a1)}\\).`, `\\(t = ${k(f)} \\cdot ${k(b1)}\\)`], loesung: `\\(t = ${f} \\cdot ${k(b1)} = ${t}\\). Dann ist die linke Seite von II das \\(${f}\\)-Fache von I, die rechte aber nicht (\\(${c2} \\ne ${f * c1}\\)).` }),
      andere(t),
    ],
  }));
}

const VORRAT = {
  leicht: [() => gleichsetzen('leicht'), () => einsetzen(false, true), () => addieren('direkt')],
  mittel: [() => einsetzen(true), () => addieren('einmal'), () => loesbarkeit('mittel'), () => gleichsetzen('mittel')],
  schwer: [() => addieren('beide'), () => addieren('einmal', true), () => loesbarkeit('schwer'), () => parameter('schwer'), () => gleichsetzen('schwer'), einsetzenUmstellen],
};
export const arten = [
  { id: 'gleichsetzen', titel: 'Gleichsetzungsverfahren' },
  { id: 'einsetzen', titel: 'Einsetzungsverfahren' },
  { id: 'addieren', titel: 'Additionsverfahren' },
  { id: 'loesbarkeit', titel: 'Anzahl der Lösungen' },
  { id: 'parameter', titel: 'Gleichungssysteme mit Parameter' },
];
const ARTEN = {
  gleichsetzen: { leicht: [() => gleichsetzen('leicht')], mittel: [() => gleichsetzen('mittel')], schwer: [() => gleichsetzen('schwer')] },
  einsetzen: { leicht: [() => einsetzen(false, true)], mittel: [() => einsetzen(false), () => einsetzen(true)], schwer: [einsetzenUmstellen] },
  addieren: { leicht: [() => addieren('direkt')], mittel: [() => addieren('einmal')], schwer: [() => addieren('beide'), () => addieren('einmal', true)] },
  loesbarkeit: { leicht: [() => loesbarkeit('leicht')], mittel: [() => loesbarkeit('mittel')], schwer: [() => loesbarkeit('schwer')] },
  parameter: { leicht: [() => parameter('leicht')], mittel: [() => parameter('mittel')], schwer: [() => parameter('schwer')] },
};
export const neueAufgabe = (stufe, art) => {
  if (art === 'mix') art = wahl(arten).id;
  if (ARTEN[art]) return wahl(ARTEN[art][stufe] || ARTEN[art].mittel)();
  return wahl(VORRAT[stufe] || VORRAT.mittel)();
};

