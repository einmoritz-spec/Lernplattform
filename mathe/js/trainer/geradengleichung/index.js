// Trainer: Geradengleichung aufstellen
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';
import { Bruch } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { geradenAufgabe, gTex } from '../lineare-funktionen/index.js';

export const titel = 'Geradengleichung';
export const stufen = ['leicht', 'mittel', 'schwer'];

export const arten = [
  { id: 'punktsteigung', titel: 'Punkt und Steigung' },
  { id: 'zweipunkte', titel: 'Zwei Punkte' },
  { id: 'parallelsenkrecht', titel: 'Parallel oder senkrecht' },
];

const zs = (o) => zahlSchritt({ tol: 6e-5, ...o });
const B = (z, n = 1) => new Bruch(z, n);
const kl = (b) => (b.wert < 0 ? `\\left(${b.tex()}\\right)` : b.tex());
const pt = (name, x, y) => `${name}\\left(${x.tex()} \\mid ${y.tex()}\\right)`;
const rhs = (m, n) => gTex(m, n).replace('f(x) = ', '');
const gText = (m, n) => `(${m.wert})*x+(${n.wert})`;
const fSchritt = (m, n, name = 'f') => ({ ...termSchritt({ id: 'f', titel: 'Funktionsgleichung', frage: 'Gib die Funktionsgleichung an.', label: `${name}(x) =`, f: (x) => m.wert * x + n.wert, xs: stellen(-5, 5), tipps: [`\\(${name}(x) = mx + n\\)`], loesung: `\\(${gTex(m, n, name)}\\)` }), _term: gText(m, n), _plain: gText(m, n), _soll: { t: gText(m, n) } });
const mFrage = (m, frage, tipps, weg, falsch = []) => zs({ id: 'm', titel: 'Steigung', frage, felder: [{ label: 'm =', soll: m.wert }], tipps, loesung: `\\(m = ${weg}${m.tex()}\\)`, falsch });
const nFrage = (m, x, y, frage = 'Setze den Punkt in \\(y = mx + n\\) ein und bestimme \\(n\\).') => {
  const n = y.sub(m.mul(x));
  return zs({ id: 'n', titel: 'y-Achsenabschnitt', frage, felder: [{ label: 'n =', soll: n.wert }], tipps: [`\\(${y.tex()} = ${m.tex()} \\cdot ${kl(x)} + n\\)`, 'Stelle nach \\(n\\) um.'], loesung: `\\(${y.tex()} = ${m.tex()} \\cdot ${kl(x)} + n \\Rightarrow n = ${n.tex()}\\)`, falsch: [{ werte: [y.wert + m.wert * x.wert], hinweis: 'Beim Umstellen wird \\(m \\cdot x\\) subtrahiert.' }] });
};

// Gerade(n) und Punkte zeigen; die gesuchte Gerade erst nach dem letzten Schritt
function zeichne(a, m, n, punkte, vorher = []) {
  const basis = { punkte: punkte.map((p) => ({ x: p.x, y: p.y, label: p.label, farbe: FARBEN[5] })) };
  a.grafik = { ...basis, funktionen: vorher, mitte: { x: 0, y: 0 }, einheiten: { x: 16, y: 16 } };
  a.nachSchritt = (sid) => (sid === 'f' || sid === 'x' || sid === 'r' ? { ...basis, funktionen: [...vorher, { f: (x) => m.wert * x + n.wert, farbe: FARBEN[0] }] } : null);
  return a;
}

function punktsteigung(stufe) {
  if (stufe === 'mittel') return geradenAufgabe('leicht');
  if (stufe === 'leicht') {
    const m = B(nichtNull(-3, 3)), x = B(zufall(1, 4)), y = B(zufall(-4, 6)), n = y.sub(m.mul(x));
    return zeichne(folge({ text: 'Bestimme die Gleichung der Geraden mit der Steigung \\(m\\) durch den Punkt \\(P\\).', tex: [`m = ${m.tex()}`, pt('P', x, y)], schritte: [nFrage(m, x, y), fSchritt(m, n)] }), m, n, [{ x: x.wert, y: y.wert, label: 'P' }]);
  }
  // schwer: gebrochene Steigung, danach die Nullstelle
  const [z, q] = wahl([[2, 3], [-2, 3], [3, 4], [-3, 4], [3, 2], [-3, 2], [1, 3], [-4, 3], [5, 2], [-2, 5]]);
  const m = B(z, q);
  let n; do n = B(z * nichtNull(-3, 3), wahl([1, 2])); while (Math.abs(n.wert) > 8);
  let x; do x = B(zufall(-5, 5)); while (x.wert === 0);
  const y = m.mul(x).add(n), x0 = n.neg().div(m);
  return zeichne(folge({ text: 'Eine Gerade hat die Steigung \\(m\\) und geht durch \\(P\\). Bestimme ihre Gleichung und ihre Nullstelle.', tex: [`m = ${m.tex()}`, pt('P', x, y)], schritte: [
    nFrage(m, x, y), fSchritt(m, n),
    zs({ id: 'x', titel: 'Nullstelle', frage: 'Wo schneidet die Gerade die x-Achse? Brüche darfst du als Bruch eingeben.', felder: [{ label: 'x_0 =', soll: x0.wert }], tipps: ['Setze \\(f(x_0) = 0\\).', `\\(0 = ${rhs(m, n)}\\)`], loesung: `\\(0 = ${rhs(m, n)} \\Rightarrow x_0 = ${x0.tex()}\\)`, falsch: [{ werte: [n.wert], hinweis: 'Das ist der y-Achsenabschnitt. Die Nullstelle liegt auf der x-Achse.' }] }),
  ] }), m, n, [{ x: x.wert, y: y.wert, label: 'P' }]);
}

function zweipunkte(stufe) {
  if (stufe === 'mittel') return geradenAufgabe('mittel');
  if (stufe === 'leicht') {
    const m = B(nichtNull(-3, 3)), n = B(zufall(-4, 4)), x = B(zufall(1, 3)), y = m.mul(x).add(n);
    return zeichne(folge({ text: 'Bestimme die Gleichung der Geraden durch \\(P\\) und \\(Q\\).', tex: [pt('P', B(0), n), pt('Q', x, y)], schritte: [
      zs({ id: 'n', titel: 'y-Achsenabschnitt', frage: '\\(P\\) liegt auf der y-Achse. Wie groß ist \\(n\\)?', felder: [{ label: 'n =', soll: n.wert }], tipps: ['Bei \\(x = 0\\) ist \\(y = n\\).'], loesung: `\\(n = ${n.tex()}\\)` }),
      mFrage(m, 'Berechne die Steigung.', ['\\(m = \\frac{y_Q - y_P}{x_Q - x_P}\\)'], `\\frac{${y.tex()} - ${kl(n)}}{${x.tex()}} = `),
      fSchritt(m, n),
    ] }), m, n, [{ x: 0, y: n.wert, label: 'P' }, { x: x.wert, y: y.wert, label: 'Q' }]);
  }
  // schwer: liegt ein dritter Punkt auf derselben Geraden?
  const [z, q] = wahl([[1, 2], [-1, 2], [2, 3], [-2, 3], [3, 4], [-3, 4], [3, 2], [-3, 2]]);
  const m = B(z, q), x1 = B(zufall(-5, -1)), y1 = B(zufall(-4, 4)), n = y1.sub(m.mul(x1));
  const x2 = x1.add(q * wahl([1, 2])), y2 = m.mul(x2).add(n);
  const x3 = x2.add(q * wahl([1, 2])), liegt = Math.random() < 0.5, y3 = m.mul(x3).add(n).add(liegt ? 0 : wahl([-1, 1]));
  return zeichne(folge({ text: 'Liegen die drei Punkte \\(P\\), \\(Q\\) und \\(R\\) auf einer Geraden? Stelle zuerst die Gerade durch \\(P\\) und \\(Q\\) auf.', tex: [pt('P', x1, y1), pt('Q', x2, y2), pt('R', x3, y3)], schritte: [
    mFrage(m, 'Berechne die Steigung der Geraden durch \\(P\\) und \\(Q\\).', ['\\(m = \\frac{y_Q - y_P}{x_Q - x_P}\\)'], `\\frac{${y2.tex()} - ${kl(y1)}}{${x2.tex()} - ${kl(x1)}} = `),
    fSchritt(m, n),
    auswahlSchritt({ id: 'r', titel: 'Dritter Punkt', frage: 'Liegt \\(R\\) auf dieser Geraden?', optionen: [{ id: 'j', text: 'ja' }, { id: 'n', text: 'nein' }], soll: liegt ? 'j' : 'n', tipps: ['Setze die x-Koordinate von \\(R\\) in die Gleichung ein und vergleiche.'], loesung: `\\(f(${x3.tex()}) = ${m.mul(x3).add(n).tex()}\\), \\(R\\) hat \\(y = ${y3.tex()}\\). ${liegt ? 'Also liegt \\(R\\) auf der Geraden.' : 'Also liegt \\(R\\) nicht auf der Geraden.'}` }),
  ] }), m, n, [{ x: x1.wert, y: y1.wert, label: 'P' }, { x: x2.wert, y: y2.wert, label: 'Q' }, { x: x3.wert, y: y3.wert, label: 'R' }]);
}

function parallelsenkrecht(stufe) {
  if (stufe === 'mittel') return geradenAufgabe('schwer');
  if (stufe === 'leicht') {
    const m = B(nichtNull(-3, 3)), n0 = B(zufall(-4, 4)), x = B(nichtNull(-3, 3)), y = B(zufall(-4, 4)), n = y.sub(m.mul(x));
    if (n.eq(n0)) return parallelsenkrecht(stufe);
    return zeichne(folge({ text: 'Die Gerade \\(h\\) ist parallel zu \\(g\\) und geht durch \\(P\\). Bestimme ihre Gleichung.', tex: [gTex(m, n0, 'g'), pt('P', x, y)], schritte: [
      mFrage(m, 'Welche Steigung hat \\(h\\)?', ['Parallele Geraden haben dieselbe Steigung.'], ''),
      nFrage(m, x, y, 'Setze \\(P\\) ein und bestimme \\(n\\).'),
      fSchritt(m, n, 'h'),
    ] }), m, n, [{ x: x.wert, y: y.wert, label: 'P' }], [{ f: (t) => m.wert * t + n0.wert, farbe: FARBEN[2] }]);
  }
  // schwer: g ist durch zwei Punkte gegeben, h steht senkrecht darauf
  const [z, q] = wahl([[1, 2], [-1, 2], [2, 3], [-2, 3], [2, 1], [-2, 1], [3, 2], [-3, 2], [3, 1], [-1, 3]]);
  const mg = B(z, q), ax = B(zufall(-4, 1)), ay = B(zufall(-3, 3)), bx = ax.add(q), by = ay.add(z);
  const m = B(-1).div(mg), x = B(Math.abs(z) * nichtNull(-2, 2)), y = B(zufall(-4, 4)), n = y.sub(m.mul(x));
  const ng = ay.sub(mg.mul(ax));
  return zeichne(folge({ text: 'Die Gerade \\(g\\) geht durch \\(A\\) und \\(B\\). Die Gerade \\(h\\) steht senkrecht auf \\(g\\) und geht durch \\(P\\). Bestimme die Gleichung von \\(h\\).', tex: [pt('A', ax, ay), pt('B', bx, by), pt('P', x, y)], schritte: [
    zs({ id: 'g', titel: 'Steigung von g', frage: 'Berechne die Steigung von \\(g\\).', felder: [{ label: 'm_g =', soll: mg.wert }], tipps: ['\\(m_g = \\frac{y_B - y_A}{x_B - x_A}\\)'], loesung: `\\(m_g = \\frac{${by.tex()} - ${kl(ay)}}{${bx.tex()} - ${kl(ax)}} = ${mg.tex()}\\)` }),
    mFrage(m, 'Welche Steigung hat \\(h\\)? Brüche darfst du als Bruch eingeben.', ['\\(m_g \\cdot m_h = -1\\)', 'Kehrwert bilden und Vorzeichen drehen.'], '-\\frac{1}{m_g} = ', [{ werte: [mg.wert], hinweis: 'Das ist die Steigung von \\(g\\). \\(h\\) steht senkrecht darauf.' }, { werte: [1 / mg.wert], hinweis: 'Das Vorzeichen muss sich auch umdrehen.' }]),
    nFrage(m, x, y, 'Setze \\(P\\) ein und bestimme \\(n\\).'),
    fSchritt(m, n, 'h'),
  ] }), m, n, [{ x: ax.wert, y: ay.wert, label: 'A' }, { x: bx.wert, y: by.wert, label: 'B' }, { x: x.wert, y: y.wert, label: 'P' }], [{ f: (t) => mg.wert * t + ng.wert, farbe: FARBEN[2] }]);
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!art) return geradenAufgabe(stufe);
  return { punktsteigung, zweipunkte, parallelsenkrecht }[art](stufe);
}
