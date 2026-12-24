// Trainer: Drehung in der Ebene (um den Ursprung und um einen Punkt)
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Drehung';
export const stufen = ['leicht', 'mittel', 'schwer'];
const m = (v) => String(v).replace('-', '−');
const P = (n, p) => `${n}(${m(p[0])} \\mid ${m(p[1])})`;
// Drehung um w Grad (gegen den Uhrzeigersinn, w Vielfaches von 90)
const dreh = ([x, y], w) => { const k = ((w % 360) + 360) % 360; return k === 0 ? [x, y] : k === 90 ? [-y, x] : k === 180 ? [-x, -y] : [y, -x]; };
const um = (p, Z, w) => { const v = dreh([p[0] - Z[0], p[1] - Z[1]], w); return [Z[0] + v[0], Z[1] + v[1]]; };

// Bild: Punkte [Name, [x, y], Farbe] und Strecken [p, q, Farbe]
function bild(punkte, strecken = []) {
  const max = Math.max(5, ...punkte.flatMap(([, p]) => p.map(Math.abs)));
  return { funktionen: [], polygone: strecken.map(([p, q, f = 0]) => ({ punkte: [p, q], farbe: FARBEN[f], fuellen: false, breite: 2.4 })),
    punkte: punkte.map(([n, [x, y], f = 0]) => ({ x, y, farbe: FARBEN[f], r: 4.5, label: n })), mitte: { x: 0, y: 0 }, einheiten: { x: 2 * max + 3, y: 2 * max + 3 } };
}
const O = ['O', [0, 0], 5];
const QUADRANT = [{ id: '1', text: 'I (oben rechts)' }, { id: '2', text: 'II (oben links)' }, { id: '3', text: 'III (unten links)' }, { id: '4', text: 'IV (unten rechts)' }];
const quadrant = ([x, y]) => (x > 0 ? (y > 0 ? 1 : 4) : y > 0 ? 2 : 3);
const ROEM = ['', 'I', 'II', 'III', 'IV'];
const REGEL = { 90: '\\((x \\mid y) \\to (-y \\mid x)\\)', 180: '\\((x \\mid y) \\to (-x \\mid -y)\\)', 270: '\\((x \\mid y) \\to (y \\mid -x)\\)' };
const koord = ({ id, name, soll, tipps, falsch = [], titel: t = `Bildpunkt ${name}` }) => zahlSchritt({ id, titel: t, frage: `Bestimme die Koordinaten von \\(${name}\\).`, felder: [{ label: 'x =', soll: soll[0] }, { label: 'y =', soll: soll[1] }], tipps, loesung: `\\(${P(name, soll)}\\)`, falsch });
const andersHerum = (p, w, Z = [0, 0]) => (w === 180 ? [] : [{ werte: um(p, Z, -w), hinweis: 'Du hast in die falsche Richtung gedreht.' }]);
const winkelSchritt = (w, p, q) => auswahlSchritt({ id: 'w', titel: 'Drehwinkel', frage: `Um welchen Winkel wurde gegen den Uhrzeigersinn gedreht, damit \\(${p}\\) auf \\(${q}\\) landet?`, optionen: [90, 180, 270].map((x) => ({ id: String(x), text: `\\(${x}^\\circ\\)` })), soll: String(w),
  tipps: ['Zeichne die Strecken vom Ursprung zu beiden Punkten.', 'Eine Vierteldrehung sind 90°. Zähle die Vierteldrehungen gegen den Uhrzeigersinn.'], loesung: `\\(${w}^\\circ\\)` });

function punkt(stufe) {
  if (stufe === 'leicht') {
    const p = [zufall(1, 6), zufall(1, 6)], w = wahl([90, 180]), q = dreh(p, w);
    const f = folge({ text: `Drehe \\(${P('P', p)}\\) um den Ursprung \\(O\\) um \\(${w}^\\circ\\) gegen den Uhrzeigersinn.`, grafik: bild([O, ['P', p]], [[[0, 0], p]]), grafikNach: (id) => (id === 'k' ? bild([O, ['P', p], ['P′', q, 1]], [[[0, 0], p], [[0, 0], q, 1]]) : null), schritte: [
      auswahlSchritt({ id: 'q', titel: 'Wohin?', frage: "In welchem Quadranten liegt der Bildpunkt \\(P'\\)?", optionen: QUADRANT, soll: String(quadrant(q)), tipps: ['Eine Drehung um 90° führt genau einen Quadranten weiter.', 'Gegen den Uhrzeigersinn geht es von I nach II nach III.'], loesung: `Quadrant ${ROEM[quadrant(q)]}` }),
      koord({ id: 'k', name: "P'", soll: q, tipps: ['Drehe das Dreieck aus O, P und den Kästchen mit (z. B. auf Karopapier).', w === 180 ? 'Bei 180° liegt der Bildpunkt genau gegenüber, beide Vorzeichen wechseln.' : 'Bei 90° wird aus „nach rechts“ ein „nach oben“ und aus „nach oben“ ein „nach links“.'], falsch: andersHerum(p, w) }),
    ] });
    return f;
  }
  if (stufe === 'mittel') {
    const p = [nichtNull(-6, 6), nichtNull(-6, 6)], uhr = wahl([90, 270]), w = 360 - uhr, q = dreh(p, w);
    return folge({ text: `Drehe \\(${P('P', p)}\\) um den Ursprung um \\(${uhr}^\\circ\\) im Uhrzeigersinn.`, grafik: bild([O, ['P', p]], [[[0, 0], p]]), grafikNach: (id) => (id === 'k' ? bild([O, ['P', p], ['P′', q, 1]], [[[0, 0], p], [[0, 0], q, 1]]) : null), schritte: [
      zahlSchritt({ id: 'w', titel: 'Andere Richtung', frage: 'Welche Drehung gegen den Uhrzeigersinn hat dieselbe Wirkung?', felder: [{ label: '\\alpha =', soll: w, nach: '^\\circ' }], tipps: ['Eine volle Umdrehung sind 360°.'], loesung: `\\(360^\\circ - ${uhr}^\\circ = ${w}^\\circ\\)`, falsch: [{ werte: [uhr], hinweis: 'In die andere Richtung muss man den Rest zu 360° drehen.' }] }),
      koord({ id: 'k', name: "P'", soll: q, tipps: [`Regel für ${w}° gegen den Uhrzeigersinn: ${REGEL[w]}`], falsch: andersHerum(p, w) }),
    ] });
  }
  let p, r;
  do { p = [nichtNull(-5, 5), nichtNull(-5, 5)]; r = [nichtNull(-5, 5), nichtNull(-5, 5)]; } while (String(p) === String(r));
  const w = wahl([90, 180, 270]), q = dreh(p, w), rr = dreh(r, w);
  return folge({ text: `Bei einer Drehung um den Ursprung wird \\(${P('P', p)}\\) auf \\(${P("P'", q)}\\) abgebildet. Der Punkt \\(R\\) aus der Zeichnung wird genauso gedreht.`, grafik: bild([O, ['P', p], ['P′', q, 1], ['R', r, 2]]), schritte: [
    winkelSchritt(w, 'P', "P'"),
    koord({ id: 'k', name: "R'", soll: rr, titel: 'Zweiter Punkt', tipps: [`Dieselbe Drehung wirkt auf \\(${P('R', r)}\\).`, 'Übertrage die Regel, die du an P erkannt hast.'], falsch: andersHerum(r, w) }),
  ] });
}

function strecke(stufe) {
  let A, B;
  do { A = [zufall(-5, 5), zufall(-5, 5)]; B = [A[0] + nichtNull(-4, 4), A[1] + nichtNull(-4, 4)]; } while (String(A) === '0,0' || String(B) === '0,0' || Math.max(...B.map(Math.abs)) > 6);
  const w = stufe === 'leicht' ? 180 : wahl(stufe === 'mittel' ? [90, 270] : [90, 180, 270]), a = dreh(A, w), b = dreh(B, w);
  const vorher = bild([O, ['A', A], ['B', B]], [[A, B]]), nachher = bild([O, ['A', A], ['B', B], ['A′', a, 1], ['B′', b, 1]], [[A, B], [a, b, 1]]);
  const tipp = [w === 180 ? 'Bei 180° wechseln beide Vorzeichen.' : `Regel für ${w}° gegen den Uhrzeigersinn: ${REGEL[w]}`];
  if (stufe !== 'schwer') {
    return folge({ text: `Drehe die Strecke \\(\\overline{AB}\\) mit \\(${P('A', A)}\\) und \\(${P('B', B)}\\) um den Ursprung um \\(${w}^\\circ\\) gegen den Uhrzeigersinn.`, grafik: vorher, grafikNach: (id) => (id === 'b' ? nachher : null), schritte: [
      koord({ id: 'a', name: "A'", soll: a, tipps: tipp, falsch: andersHerum(A, w) }),
      koord({ id: 'b', name: "B'", soll: b, tipps: tipp, falsch: andersHerum(B, w) }),
    ] });
  }
  return folge({ text: `Die Strecke \\(\\overline{AB}\\) mit \\(${P('A', A)}\\) und \\(${P('B', B)}\\) wird um den Ursprung gedreht. Dabei landet \\(A\\) auf \\(${P("A'", a)}\\).`, grafik: bild([O, ['A', A], ['B', B], ['A′', a, 1]], [[A, B]]), grafikNach: (id) => (id === 'b' ? nachher : null), schritte: [
    winkelSchritt(w, 'A', "A'"),
    koord({ id: 'b', name: "B'", soll: b, tipps: ['B wird um denselben Winkel gedreht wie A.', ...tipp], falsch: andersHerum(B, w) }),
  ] });
}

function zentrum(stufe) {
  if (stufe === 'leicht') {
    const Z = [zufall(-2, 2), zufall(-2, 2)], d = zufall(2, 4), r = wahl([[1, 0], [0, 1], [-1, 0], [0, -1]]), w = wahl([90, 180, 270]);
    const p = [Z[0] + r[0] * d, Z[1] + r[1] * d], q = um(p, Z, w);
    return folge({ text: `Drehe \\(${P('P', p)}\\) um das Zentrum \\(${P('Z', Z)}\\) um \\(${w}^\\circ\\) gegen den Uhrzeigersinn.`, grafik: bild([['Z', Z, 5], ['P', p]], [[Z, p]]), grafikNach: (id) => (id === 'q' ? bild([['Z', Z, 5], ['P', p], ['P′', q, 1]], [[Z, p], [Z, q, 1]]) : null), schritte: [
      zahlSchritt({ id: 'd', titel: 'Abstand zum Zentrum', frage: 'Wie lang ist die Strecke \\(\\overline{ZP}\\)?', felder: [{ label: '|ZP| =', soll: d }], tipps: ['Zähle die Einheiten zwischen Z und P.'], loesung: `\\(|ZP| = ${d}\\)` }),
      koord({ id: 'q', name: "P'", soll: q, tipps: ['Der Bildpunkt hat denselben Abstand zu Z.', 'Drehe die Strecke ZP wie einen Uhrzeiger, aber gegen den Uhrzeigersinn.'], falsch: [...andersHerum(p, w, Z), { werte: dreh(p, w), hinweis: 'Gedreht wird um Z, nicht um den Ursprung.' }] }),
    ] });
  }
  if (stufe === 'mittel') {
    let Z, p;
    do { Z = [nichtNull(-3, 3), nichtNull(-3, 3)]; p = [Z[0] + nichtNull(-4, 4), Z[1] + nichtNull(-4, 4)]; } while (Math.abs(p[0] - Z[0]) === Math.abs(p[1] - Z[1]));
    const w = wahl([90, 180, 270]), v = [p[0] - Z[0], p[1] - Z[1]], vd = dreh(v, w), q = um(p, Z, w);
    return folge({ text: `Drehe \\(${P('P', p)}\\) um das Zentrum \\(${P('Z', Z)}\\) um \\(${w}^\\circ\\) gegen den Uhrzeigersinn.`, grafik: bild([['Z', Z, 5], ['P', p]], [[Z, p]]), grafikNach: (id) => (id === 'q' ? bild([['Z', Z, 5], ['P', p], ['P′', q, 1]], [[Z, p], [Z, q, 1]]) : null), schritte: [
      zahlSchritt({ id: 'v', titel: 'Weg von Z nach P', frage: 'Wie weit geht es von \\(Z\\) nach \\(P\\) nach rechts und nach oben? Links und unten zählen negativ.', felder: [{ label: '\\text{rechts} =', soll: v[0] }, { label: '\\text{oben} =', soll: v[1] }], tipps: ['Rechne „Koordinaten von P minus Koordinaten von Z“.'], loesung: `\\(${v[0]}\\) nach rechts, \\(${v[1]}\\) nach oben` }),
      zahlSchritt({ id: 'd', titel: 'Weg drehen', frage: 'Wie verläuft der gedrehte Weg von \\(Z\\) zum Bildpunkt?', felder: [{ label: '\\text{rechts} =', soll: vd[0] }, { label: '\\text{oben} =', soll: vd[1] }], tipps: [`Drehe den Weg wie einen Punkt um den Ursprung: ${REGEL[w]}`], loesung: `\\(${vd[0]}\\) nach rechts, \\(${vd[1]}\\) nach oben` }),
      koord({ id: 'q', name: "P'", soll: q, titel: 'Bildpunkt', tipps: ['Starte bei Z und gehe den gedrehten Weg.'], falsch: andersHerum(p, w, Z) }),
    ] });
  }
  let Z, p, r;
  do { Z = [zufall(-2, 2), zufall(-2, 2)]; p = [Z[0] + nichtNull(-4, 4), Z[1] + nichtNull(-3, 3)]; r = [Z[0] + nichtNull(-3, 3), Z[1] + nichtNull(-3, 3)]; } while (String(p) === String(r));
  const q = um(p, Z, 180), w = wahl([90, 270]), rr = um(r, Z, w);
  return folge({ text: `Bei einer Drehung um \\(180^\\circ\\) wird \\(${P('P', p)}\\) auf \\(${P("P'", q)}\\) abgebildet. Danach wird \\(${P('R', r)}\\) um dasselbe Zentrum um \\(${w}^\\circ\\) gegen den Uhrzeigersinn gedreht.`, grafik: bild([['P', p], ['P′', q, 1], ['R', r, 2]]), grafikNach: (id) => (id === 'r' ? bild([['Z', Z, 5], ['P', p], ['P′', q, 1], ['R', r, 2], ['R′', rr, 3]], [[p, q, 5], [Z, r, 2], [Z, rr, 3]]) : null), schritte: [
    koord({ id: 'z', name: 'Z', soll: Z, titel: 'Zentrum finden', tipps: ['Bei 180° liegen P, das Zentrum und P′ auf einer Geraden.', 'Das Zentrum ist genau die Mitte der Strecke PP′.'] }),
    koord({ id: 'r', name: "R'", soll: rr, tipps: ['Bestimme zuerst den Weg von Z nach R.', `Drehe diesen Weg: ${REGEL[w]}`], falsch: andersHerum(r, w, Z) }),
  ] });
}

const GEN = { punkt, strecke, zentrum };
export const arten = [
  { id: 'punkt', titel: 'Punkt um den Ursprung' },
  { id: 'strecke', titel: 'Strecke drehen' },
  { id: 'zentrum', titel: 'Um ein Zentrum drehen' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
