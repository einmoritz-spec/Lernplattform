// Trainer: Drehung in der Ebene (um den Ursprung und um einen Punkt)
import { zufall, wahl, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Drehung';
export const stufen = ['leicht', 'mittel', 'schwer'];
const P = (n, p) => `${n}(${p[0]}\\mid ${p[1]})`;
// Drehung um w Grad (gegen den Uhrzeigersinn, w Vielfaches von 90)
const dreh = ([x, y], w) => { const m = ((w % 360) + 360) % 360; return m === 0 ? [x, y] : m === 90 ? [-y, x] : m === 180 ? [-x, -y] : [y, -x]; };

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const p = [nichtNull(-6, 6), nichtNull(-6, 6)], w = wahl([90, 180, 270]), q = dreh(p, w);
    return folge({ text: `Drehe \\(P\\) um den Ursprung um \\(${w}^\\circ\\) gegen den Uhrzeigersinn.`, tex: P('P', p), schritte: [
      zahlSchritt({ id: 'q', titel: 'Bildpunkt', frage: 'Bestimme die Koordinaten von \\(P\'\\).', felder: [{ label: "x_{P'} =", soll: q[0] }, { label: "y_{P'} =", soll: q[1] }], tipps: ['90°: \\((x\\mid y) \\to (-y\\mid x)\\); 180°: \\((-x\\mid -y)\\); 270°: \\((y\\mid -x)\\).'], loesung: `\\(${P("P'", q)}\\)` }),
      zahlSchritt({ id: 'r', titel: 'Abstand zum Ursprung', frage: 'Wie ändert sich der Abstand zum Ursprung? Gib das Verhältnis \\(|OP\'| : |OP|\\) an.', felder: [{ label: '\\text{Verhältnis} =', soll: 1 }], tipps: ['Drehungen sind Kongruenzabbildungen.'], loesung: 'Der Abstand bleibt gleich: Verhältnis 1.' }),
    ] });
  }
  if (stufe === 'mittel') {
    const A = [zufall(-5, 5), zufall(-5, 5)], B = [A[0] + nichtNull(-4, 4), A[1] + nichtNull(-4, 4)], w = wahl([90, 180, 270]);
    const a2 = dreh(A, w), b2 = dreh(B, w);
    return folge({ text: `Drehe die Strecke \\(\\overline{AB}\\) um den Ursprung um \\(${w}^\\circ\\) gegen den Uhrzeigersinn.`, tex: `${P('A', A)},\\quad ${P('B', B)}`, schritte: [
      zahlSchritt({ id: 'a', titel: 'Bildpunkt A\'', frage: 'Bestimme \\(A\'\\).', felder: [{ label: "x_{A'} =", soll: a2[0] }, { label: "y_{A'} =", soll: a2[1] }], tipps: ['90°: \\((-y\\mid x)\\), 180°: \\((-x\\mid -y)\\), 270°: \\((y\\mid -x)\\).'], loesung: `\\(${P("A'", a2)}\\)` }),
      zahlSchritt({ id: 'b', titel: 'Bildpunkt B\'', frage: 'Bestimme \\(B\'\\).', felder: [{ label: "x_{B'} =", soll: b2[0] }, { label: "y_{B'} =", soll: b2[1] }], tipps: ['Gleiche Regel wie bei \\(A\\).'], loesung: `\\(${P("B'", b2)}\\)` }),
    ] });
  }
  const Z = [zufall(-3, 3), zufall(-3, 3)], p = [Z[0] + nichtNull(-4, 4), Z[1] + nichtNull(-4, 4)], w = wahl([90, 180, 270]);
  const v = [p[0] - Z[0], p[1] - Z[1]], vd = dreh(v, w), q = [Z[0] + vd[0], Z[1] + vd[1]];
  return folge({ text: `Drehe \\(P\\) um das Zentrum \\(Z\\) um \\(${w}^\\circ\\) gegen den Uhrzeigersinn.`, tex: `${P('Z', Z)},\\quad ${P('P', p)}`, schritte: [
    zahlSchritt({ id: 'v', titel: 'Vektor von Z nach P', frage: 'Bestimme \\(\\overrightarrow{ZP}\\).', felder: [{ label: 'v_1 =', soll: v[0] }, { label: 'v_2 =', soll: v[1] }], tipps: ['Endpunkt minus Anfangspunkt.'], loesung: `\\(\\overrightarrow{ZP} = \\begin{pmatrix} ${v[0]} \\\\ ${v[1]} \\end{pmatrix}\\)` }),
    zahlSchritt({ id: 'd', titel: 'Vektor drehen', frage: 'Drehe den Vektor um den Ursprung.', felder: [{ label: 'w_1 =', soll: vd[0] }, { label: 'w_2 =', soll: vd[1] }], tipps: ['90°: \\((v_1, v_2) \\to (-v_2, v_1)\\).'], loesung: `\\(\\begin{pmatrix} ${vd[0]} \\\\ ${vd[1]} \\end{pmatrix}\\)` }),
    zahlSchritt({ id: 'q', titel: 'Bildpunkt', frage: 'Addiere den gedrehten Vektor zu \\(Z\\): Koordinaten von \\(P\'\\).', felder: [{ label: "x_{P'} =", soll: q[0] }, { label: "y_{P'} =", soll: q[1] }], tipps: ["\\(P' = Z + \\vec{w}\\)"], loesung: `\\(${P("P'", q)}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'punkt', titel: 'Punkt um den Ursprung' },
  { id: 'strecke', titel: 'Strecke drehen' },
  { id: 'zentrum', titel: 'Um ein Zentrum drehen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { punkt: 'leicht', strecke: 'mittel', zentrum: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
