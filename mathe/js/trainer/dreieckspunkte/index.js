// Trainer: Besondere Punkte und Linien im Dreieck
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { zeichnung, dreieckWSW, mitte, plus, minus, FARBE } from '../geometrie-skizzen.js';

export const titel = 'Besondere Punkte im Dreieck';
export const stufen = ['leicht', 'mittel', 'schwer'];
const LINIEN = [{ id: 'm', text: 'Mittelsenkrechten' }, { id: 'w', text: 'Winkelhalbierenden' }, { id: 'h', text: 'Höhen' }, { id: 's', text: 'Seitenhalbierenden' }];
const PUNKTE = [
  { f: 'Der Umkreismittelpunkt', kurz: 'Umkreismittelpunkt', soll: 'm', eig: 'von allen drei Ecken gleich weit entfernt ist', l: 'Er hat von allen drei Ecken gleichen Abstand. Das gilt auf jeder Mittelsenkrechten.' },
  { f: 'Der Inkreismittelpunkt', kurz: 'Inkreismittelpunkt', soll: 'w', eig: 'von allen drei Seiten gleich weit entfernt ist', l: 'Er hat von allen drei Seiten gleichen Abstand. Das gilt auf jeder Winkelhalbierenden.' },
  { f: 'Der Schwerpunkt', kurz: 'Schwerpunkt', soll: 's', eig: 'im Gleichgewicht hält', l: 'Die Seitenhalbierenden schneiden sich im Schwerpunkt und teilen sich dort 2 : 1.' },
  { f: 'Der Höhenschnittpunkt', kurz: 'Höhenschnittpunkt', soll: 'h', eig: null, l: 'Die drei Höhen schneiden sich in einem Punkt.' },
];
const LINIE_NAME = { m: 'Mittelsenkrechten', w: 'Winkelhalbierenden', h: 'Höhen', s: 'Seitenhalbierenden' };
const PUNKT_OPT = PUNKTE.map((p) => ({ id: p.soll, text: p.kurz }));
// Rechtwinklige Dreiecke (a, b, c); r = (a + b - c)/2 ist immer ganzzahlig
const PYTH = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [15, 20, 25], [7, 24, 25], [10, 24, 26], [20, 21, 29], [9, 40, 41], [12, 35, 37], [18, 24, 30], [15, 36, 39]];
const komma = (v) => String(v).replace('.', '{,}');

const laenge = (v) => Math.hypot(v[0], v[1]);
// Fußpunkt des Lots von P auf die Gerade QR
function fuss(P, Q, R) {
  const d = minus(R, Q), t = ((P[0] - Q[0]) * d[0] + (P[1] - Q[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
  return plus(Q, d, t);
}
function umkreis([ax, ay], [bx, by], [cx, cy]) {
  const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by)), q = (x, y) => x * x + y * y;
  return [(q(ax, ay) * (by - cy) + q(bx, by) * (cy - ay) + q(cx, cy) * (ay - by)) / d, (q(ax, ay) * (cx - bx) + q(bx, by) * (ax - cx) + q(cx, cy) * (bx - ax)) / d];
}
const ecken = (Z, [A, B, C]) => Z.text(A, 'A', { dx: -12, dy: 8 }).text(B, 'B', { dx: 12, dy: 8 }).text(C, 'C', { dy: -12 });

// Spitzwinkliges Dreieck mit den drei Linien einer Sorte
function linienBild(art) {
  const [al, be] = wahl([[45, 75], [40, 70], [75, 45], [50, 80], [80, 40]]);
  const P = dreieckWSW(8, al, be), Z = zeichnung({ breite: 250, hoehe: 190 });
  Z.poly(P, { fill: FARBE.hell });
  const M = umkreis(...P);
  P.forEach((E, i) => {
    const Q = P[(i + 1) % 3], R = P[(i + 2) % 3], stil = { farbe: FARBE.rot, dicke: 1.8 };
    if (art === 'm') {
      const m = mitte(Q, R), d = minus(M, m), l = laenge(d);
      Z.linie(plus(m, d, -0.5 / l), plus(M, d, 0.9 / l), stil).recht(m, R, M, { farbe: FARBE.rot, s: 10 }).marke(Q, m, i + 1).marke(m, R, i + 1);
    } else if (art === 'h') {
      const f = fuss(E, Q, R);
      Z.linie(E, f, stil).recht(f, R, E, { s: 10 });
    } else if (art === 's') {
      const m = mitte(Q, R);
      Z.linie(E, m, stil).marke(Q, m, i + 1).marke(m, R, i + 1);
    } else {
      const x = laenge(minus(Q, E)), y = laenge(minus(R, E)), f = plus(Q, minus(R, Q), x / (x + y));
      Z.linie(E, f, stil).bogen(E, Q, f, { r: 22 }).bogen(E, f, R, { r: 22 });
      // je ein Punkt in beiden Hälften: die Winkel sind gleich groß
      const einheit = (v) => plus([0, 0], v, 1 / laenge(v));
      for (const S of [Q, R]) { const u = einheit(plus(einheit(minus(S, E)), einheit(minus(f, E)))); Z.text(E, '•', { dx: 32 * u[0], dy: -32 * u[1], farbe: FARBE.rot, size: 11 }); }
    }
  });
  ecken(Z, P);
  const zeichen = { m: 'drei Linien mit rechtem Winkel durch die Seitenmitten', h: 'drei Linien von den Ecken mit rechtem Winkel zur Gegenseite', s: 'drei Linien von den Ecken zu markierten Seitenmitten', w: 'drei Linien von den Ecken mit zwei Winkelbögen' }[art];
  return Z.svg(`Dreieck ABC mit ${zeichen}`);
}

// Eine Frage zu einem Punkt: Form A (Punkt -> Linien), B (Eigenschaft -> Linien), C (Linien -> Punkt)
function punktFrage(p, i) {
  const formen = p.eig ? ['A', 'B', 'C'] : ['A', 'C'];
  const form = wahl(formen);
  if (form === 'C') {
    return auswahlSchritt({ id: `p${i}`, titel: LINIE_NAME[p.soll], frage: `Die ${LINIE_NAME[p.soll]} eines Dreiecks schneiden sich im …`, optionen: PUNKT_OPT, soll: p.soll, tipps: ['Überlege, welche Eigenschaft der Schnittpunkt dieser Linien hat.'], loesung: `${p.f}. ${p.l}` });
  }
  const frage = form === 'A' ? `${p.f} ist der Schnittpunkt der …`
    : p.soll === 's' ? 'Du willst ein Dreieck aus Pappe auf einer Nadelspitze balancieren. Welche Linien schneiden sich in diesem Punkt?'
      : `Welche Linien schneiden sich in dem Punkt, der ${p.eig}?`;
  return auswahlSchritt({ id: `p${i}`, titel: p.kurz, frage, optionen: LINIEN, soll: p.soll, tipps: ['Überlege, welche Eigenschaft der Punkt haben soll (gleicher Abstand zu Ecken, zu Seiten, …).'], loesung: p.l });
}

function begriffe(stufe) {
  if (stufe === 'leicht') {
    const p = wahl(PUNKTE);
    return folge({ text: `Im Dreieck sind drei besondere Linien eingezeichnet.${linienBild(p.soll)}`, schritte: [
      auswahlSchritt({ id: 'l', titel: 'Linien', frage: 'Welche Linien sind das?', optionen: LINIEN, soll: p.soll, tipps: ['Achte auf die Zeichen: rechte Winkel, gleich lange Stücke, gleich große Winkel.', 'Beginnt jede Linie in einer Ecke?'], loesung: LINIE_NAME[p.soll] }),
      auswahlSchritt({ id: 'p', titel: 'Schnittpunkt', frage: 'Wie heißt der Punkt, in dem sie sich schneiden?', optionen: PUNKT_OPT, soll: p.soll, tipps: ['Jede Liniensorte hat ihren eigenen Punkt.'], loesung: `${p.f}. ${p.l}` }),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: 'Beantworte die Fragen zu den besonderen Punkten im Dreieck.', schritte: mischen(PUNKTE).slice(0, 3).map((p, i) => punktFrage(p, i)) });
  }
  const typ = wahl(['spitz', 'recht', 'stumpf']);
  let al, ga;
  do { al = 5 * zufall(7, 14); ga = typ === 'recht' ? 90 : typ === 'stumpf' ? 5 * zufall(21, 24) : 5 * zufall(11, 16); } while (180 - al - ga < 25 || (typ === 'spitz' && 180 - al - ga > 85));
  const be = 180 - al - ga, P = dreieckWSW(8, al, be), Z = zeichnung({ breite: 260, hoehe: 160 });
  Z.poly(P);
  Z.bogen(P[0], P[1], P[2], { text: `${al}°`, r: 22 }).bogen(P[1], P[2], P[0], { text: `${be}°`, r: 22 });
  ecken(Z, P);
  const k = zufall(2, 7), s = 3 * k;
  const lage = (id, name, soll, tipps, loesung) => auswahlSchritt({ id, titel: name, frage: `Wo liegt der ${name} dieses Dreiecks?`, optionen: [{ id: 'innen', text: 'im Inneren' }, { id: 'rand', text: 'auf dem Rand (Seite oder Ecke)' }, { id: 'aussen', text: 'außerhalb' }], soll, tipps, loesung });
  const ort = { spitz: 'innen', recht: 'rand', stumpf: 'aussen' }[typ];
  return folge({ text: `Im Dreieck \\(ABC\\) ist \\(\\alpha = ${al}^\\circ\\) und \\(\\beta = ${be}^\\circ\\).${Z.svg(`Dreieck ABC mit den Winkeln ${al} Grad bei A und ${be} Grad bei B`)}`, schritte: [
    lage('u', 'Umkreismittelpunkt', ort, ['Berechne zuerst den dritten Winkel. Ist das Dreieck spitz-, recht- oder stumpfwinklig?', 'Denke an den Satz des Thales.'], `\\(\\gamma = ${ga}^\\circ\\). ${{ spitz: 'Spitzwinklig: im Inneren.', recht: 'Rechtwinklig: in der Mitte der Hypotenuse, also auf dem Rand.', stumpf: 'Stumpfwinklig: außerhalb.' }[typ]}`),
    lage('h', 'Höhenschnittpunkt', ort, ['Zeichne in Gedanken zwei Höhen ein. Im rechtwinkligen Dreieck sind zwei Höhen die Katheten.'], { spitz: 'Spitzwinklig: im Inneren.', recht: 'Rechtwinklig: in der Ecke mit dem rechten Winkel.', stumpf: 'Stumpfwinklig: außerhalb.' }[typ]),
    zahlSchritt({ id: 's', titel: 'Schwerpunkt', frage: `Die Seitenhalbierende von \\(A\\) aus ist \\(${s}\\) cm lang. Wie weit ist der Schwerpunkt \\(S\\) von \\(A\\) entfernt?`, felder: [{ label: '\\overline{AS} =', soll: 2 * k, nach: '\\text{ cm}' }], tipps: ['S teilt jede Seitenhalbierende im Verhältnis 2 : 1.', 'Das längere Stück liegt an der Ecke.'], loesung: `\\(\\overline{AS} = \\frac{2}{3} \\cdot ${s} = ${2 * k}\\) cm`, falsch: [{ werte: [k], hinweis: 'Das ist das kurze Stück von S bis zur Seitenmitte.' }] }),
  ] });
}

// rechtwinkliges Dreieck, rechter Winkel bei C
function rechtBild(a, b, texte) {
  const c = Math.hypot(a, b), P = [[0, 0], [c, 0], [(b * b) / c, (a * b) / c]], Z = zeichnung({ breite: 260, hoehe: 150 }), s = [(P[0][0] + P[1][0] + P[2][0]) / 3, P[2][1] / 3];
  Z.poly(P).recht(P[2], P[0], P[1]);
  const seiten = { a: [P[1], P[2]], b: [P[2], P[0]], c: [P[0], P[1]] };
  for (const [name, [p, q]] of Object.entries(seiten)) Z.seite(p, q, texte[name] || name, s);
  ecken(Z, P);
  return Z.svg(`Rechtwinkliges Dreieck ABC mit dem rechten Winkel bei C, Seiten ${['a', 'b', 'c'].map((n) => texte[n] || n).join(', ')}`);
}

function radien(stufe) {
  let [x, y, c] = wahl(PYTH);
  const [a, b] = wahl([[x, y], [y, x]]), R = c / 2, r = (a + b - c) / 2;
  const schrittR = zahlSchritt({ id: 'R', titel: 'Umkreisradius', frage: 'Wie groß ist der Umkreisradius \\(R\\)?', felder: [{ label: 'R =', soll: R, nach: '\\text{ cm}' }], tipps: ['Der Umkreismittelpunkt liegt auf der Hypotenuse (Satz des Thales).', 'Er halbiert die Hypotenuse.'], loesung: `\\(R = \\frac{c}{2} = ${komma(R)}\\) cm`, falsch: [{ werte: [c], hinweis: 'Das ist der Durchmesser.' }] });
  const schrittr = zahlSchritt({ id: 'r', titel: 'Inkreisradius', frage: 'Berechne den Inkreisradius mit \\(r = \\frac{a + b - c}{2}\\).', felder: [{ label: 'r =', soll: r, nach: '\\text{ cm}' }], tipps: ['Die Formel gilt im rechtwinkligen Dreieck. Setze die drei Seiten ein.'], loesung: `\\(r = \\frac{${a} + ${b} - ${c}}{2} = ${r}\\) cm` });
  if (stufe === 'leicht') {
    const g = zufall(6, 30);
    return folge({ text: `Ein rechtwinkliges Dreieck hat die Hypotenuse \\(c = ${g}\\) cm.${rechtBild(3, 4, { c: `${g} cm` })}`, schritte: [
      auswahlSchritt({ id: 'M', titel: 'Lage von M', frage: 'Wo liegt der Umkreismittelpunkt \\(M\\)?', optionen: [{ id: 'mitte', text: 'in der Mitte der Hypotenuse' }, { id: 'ecke', text: 'in der Ecke C' }, { id: 'innen', text: 'im Inneren des Dreiecks' }], soll: 'mitte', tipps: ['Satz des Thales: Wo liegt C auf dem Kreis über der Hypotenuse?'], loesung: 'In der Mitte der Hypotenuse (Satz des Thales).' }),
      zahlSchritt({ id: 'R', titel: 'Umkreisradius', frage: 'Wie groß ist der Umkreisradius \\(R\\)?', felder: [{ label: 'R =', soll: g / 2, nach: '\\text{ cm}' }], tipps: ['M halbiert die Hypotenuse.'], loesung: `\\(R = ${g} : 2 = ${komma(g / 2)}\\) cm`, falsch: [{ werte: [g], hinweis: 'Das ist der Durchmesser.' }] }),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: `Ein Dreieck ist rechtwinklig mit den Katheten \\(a = ${a}\\) cm und \\(b = ${b}\\) cm.${rechtBild(a, b, { a: `${a} cm`, b: `${b} cm` })}`, schritte: [
      zahlSchritt({ id: 'c', titel: 'Hypotenuse', frage: 'Berechne die Hypotenuse \\(c\\).', felder: [{ label: 'c =', soll: c, nach: '\\text{ cm}' }], tipps: ['Satz des Pythagoras: a² + b² = c².'], loesung: `\\(c = \\sqrt{${a}^2 + ${b}^2} = ${c}\\) cm` }),
      schrittR, schrittr,
    ] });
  }
  return folge({ text: `Ein rechtwinkliges Dreieck hat den Umkreisradius \\(R = ${komma(R)}\\) cm und die Kathete \\(a = ${a}\\) cm.${rechtBild(a, b, { a: `${a} cm` })}`, schritte: [
    zahlSchritt({ id: 'c', titel: 'Hypotenuse', frage: 'Wie lang ist die Hypotenuse \\(c\\)?', felder: [{ label: 'c =', soll: c, nach: '\\text{ cm}' }], tipps: ['Wo liegt der Umkreismittelpunkt im rechtwinkligen Dreieck?'], loesung: `\\(c = 2R = ${c}\\) cm`, falsch: [{ werte: [R], hinweis: 'R ist nur die halbe Hypotenuse.' }] }),
    zahlSchritt({ id: 'b', titel: 'Zweite Kathete', frage: 'Berechne die zweite Kathete \\(b\\).', felder: [{ label: 'b =', soll: b, nach: '\\text{ cm}' }], tipps: ['Satz des Pythagoras, nach der Kathete umgestellt.'], loesung: `\\(b = \\sqrt{${c}^2 - ${a}^2} = ${b}\\) cm` }),
    schrittr,
  ] });
}

// Dreieck mit den Winkelhalbierenden AI und BI; texte = { A, B, I }
function inkreisBild(al, be, texte, label) {
  const P = dreieckWSW(8, al, be), [A, B, C] = P, a = laenge(minus(B, C)), b = laenge(minus(C, A)), c = 8;
  const I = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)];
  const Z = zeichnung({ breite: 270, hoehe: 180 });
  Z.poly(P, { fill: FARBE.hell }).linie(A, I, { farbe: FARBE.rot }).linie(B, I, { farbe: FARBE.rot });
  if (texte.A) Z.bogen(A, B, C, { text: texte.A, r: 22, farbe: FARBE.linie });
  if (texte.B) Z.bogen(B, C, A, { text: texte.B, r: 22, farbe: FARBE.linie });
  Z.bogen(I, A, B, { text: texte.I, r: 16 }).punkt(I, 'I', [0, 1]);
  ecken(Z, P);
  return Z.svg(label);
}

function winkel(stufe) {
  const zentri = (ga) => zahlSchritt({ id: 'm', titel: 'Winkel am Umkreismittelpunkt', frage: '\\(M\\) ist der Umkreismittelpunkt. Berechne \\(\\angle AMB\\).', felder: [{ label: '\\angle AMB =', soll: 2 * ga, nach: '^\\circ' }], tipps: ['Mittelpunktswinkelsatz: Der Winkel bei M ist doppelt so groß wie der Winkel bei C.'], loesung: `\\(\\angle AMB = 2 \\cdot ${ga}^\\circ = ${2 * ga}^\\circ\\)`, falsch: [{ werte: [ga], hinweis: 'Am Mittelpunkt ist der Winkel doppelt so groß.' }] });
  if (stufe === 'leicht') {
    const x = zufall(48, 76), ga = 180 - 2 * x;
    return folge({ text: `Im gleichschenkligen Dreieck \\(ABC\\) mit \\(\\overline{AC} = \\overline{BC}\\) ist \\(\\alpha = ${x}^\\circ\\).`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Winkel an der Spitze', frage: 'Wie groß ist \\(\\gamma\\)?', felder: [{ label: '\\gamma =', soll: ga, nach: '^\\circ' }], tipps: ['Die beiden Basiswinkel α und β sind gleich groß.', 'Winkelsumme: 180°.'], loesung: `\\(\\gamma = 180^\\circ - 2 \\cdot ${x}^\\circ = ${ga}^\\circ\\)` }),
      zentri(ga),
    ] });
  }
  let al, be, ga;
  do { al = 2 * zufall(20, 42); be = 2 * zufall(20, 42); ga = 180 - al - be; } while (ga >= 90 || ga < 30);
  if (stufe === 'mittel') {
    return folge({ text: `Im Dreieck \\(ABC\\) ist \\(\\alpha = ${al}^\\circ\\) und \\(\\beta = ${be}^\\circ\\). \\(I\\) ist der Inkreismittelpunkt.${inkreisBild(al, be, { A: `${al}°`, B: `${be}°`, I: '?' }, `Dreieck ABC mit den Winkelhalbierenden durch A und B, die sich in I schneiden`)}`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Dritter Winkel', frage: 'Berechne \\(\\gamma\\).', felder: [{ label: '\\gamma =', soll: ga, nach: '^\\circ' }], tipps: ['Winkelsumme 180°.'], loesung: `\\(\\gamma = 180^\\circ - ${al}^\\circ - ${be}^\\circ = ${ga}^\\circ\\)` }),
      zahlSchritt({ id: 'i', titel: 'Winkel am Inkreismittelpunkt', frage: 'Berechne \\(\\angle AIB\\).', felder: [{ label: '\\angle AIB =', soll: 90 + ga / 2, nach: '^\\circ' }], tipps: ['\\(I\\) liegt auf den Winkelhalbierenden.', 'Im Dreieck \\(ABI\\) sind die Winkel \\(\\frac{\\alpha}{2}\\) und \\(\\frac{\\beta}{2}\\).'], loesung: `\\(\\angle AIB = 180^\\circ - ${al / 2}^\\circ - ${be / 2}^\\circ = ${90 + ga / 2}^\\circ\\)`, falsch: [{ werte: [180 - al - be], hinweis: 'In ABI stecken nur die halben Winkel.' }] }),
      zentri(ga),
    ] });
  }
  const aib = 90 + ga / 2;
  return folge({ text: `\\(I\\) ist der Inkreismittelpunkt eines spitzwinkligen Dreiecks \\(ABC\\). Es ist \\(\\angle AIB = ${aib}^\\circ\\).${inkreisBild(al, be, { I: `${aib}°` }, `Dreieck ABC mit den Winkelhalbierenden durch A und B, der Winkel bei I ist ${aib} Grad`)}`, schritte: [
    zahlSchritt({ id: 'g', titel: 'Rückwärts zu γ', frage: 'Wie groß ist \\(\\gamma\\)?', felder: [{ label: '\\gamma =', soll: ga, nach: '^\\circ' }], tipps: ['Berechne zuerst im Dreieck ABI die Summe der beiden halben Winkel.', 'Verdopple sie: Das ist α + β.'], loesung: `\\(\\frac{\\alpha + \\beta}{2} = 180^\\circ - ${aib}^\\circ = ${180 - aib}^\\circ\\), also \\(\\gamma = 180^\\circ - ${360 - 2 * aib}^\\circ = ${ga}^\\circ\\)`, falsch: [{ werte: [180 - aib], hinweis: 'Das ist erst die halbe Summe von α und β.' }] }),
    zentri(ga),
    zahlSchritt({ id: 'h', titel: 'Winkel am Höhenschnittpunkt', frage: '\\(H\\) ist der Höhenschnittpunkt. Berechne \\(\\angle AHB\\).', felder: [{ label: '\\angle AHB =', soll: 180 - ga, nach: '^\\circ' }], tipps: ['Die Höhen durch A und B bilden mit den Seiten bei C ein Viereck mit zwei rechten Winkeln.', 'Die Winkelsumme im Viereck ist 360°.'], loesung: `\\(\\angle AHB = 360^\\circ - 90^\\circ - 90^\\circ - ${ga}^\\circ = ${180 - ga}^\\circ\\)` }),
  ] });
}

const GEN = { begriffe, radien, winkel };
export const arten = [
  { id: 'begriffe', titel: 'Besondere Punkte' },
  { id: 'radien', titel: 'Umkreis- und Inkreisradius' },
  { id: 'winkel', titel: 'Winkel am Inkreis- und Umkreismittelpunkt' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
