// Trainer: Vektorrechnung im Raum (Klasse 10)

import * as H from './hilfe.js';
const { wahl, zufall, nichtNull, vt, P, z, kk, add, sub, mal, dot, kreuz, laenge, schritt, zahl, punkt, vektor, aufgabe, oPunkt, oVektor, oStrecke, wurzelTex, quadrate, rechnung, BLAU, ROT, GRUEN, LILA, ORANGE } = H;

export const titel = 'Vektorrechnung';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'abstand', titel: 'Länge und Mittelpunkt' },
  { id: 'winkel', titel: 'Dreieck: Skalarprodukt und Winkel' },
  { id: 'flaeche', titel: 'Dreieck: Flächeninhalt' },
  { id: 'rechnen', titel: 'Addieren und Vervielfachen' },
  { id: 'parallelogramm', titel: 'Fehlender Eckpunkt' },
];

const minus = (b, a) => b.map((x, i) => `${z(x)} - ${kk(a[i])}`).join(',\\quad ');
const verbindung = (id, name, A, B, na, nb) => {
  const v = sub(B, A);
  return vektor({
    id, titel: 'Verbindungsvektor', frage: `Berechne den Vektor von \\(${na}\\) nach \\(${nb}\\).`, name, soll: v,
    tipps: [`\\(\\overrightarrow{${na}${nb}} = ${nb} - ${na}\\) („Spitze minus Fuß“), Koordinate für Koordinate.`, `\\(${minus(B, A)}\\)`],
    loesung: `\\(\\overrightarrow{${na}${nb}} = ${vt(B)} - ${vt(A)} = ${vt(v)}\\)`,
    falsch: [{ werte: mal(-1, v), hinweis: `„Spitze minus Fuß“: \\(${nb} - ${na}\\), nicht umgekehrt.` }, { werte: add(A, B), hinweis: 'Beim Verbindungsvektor wird subtrahiert, nicht addiert.' }],
  });
};
const laengeSchritt = (v, name, id = 'laenge') => {
  const q = dot(v, v), l = Math.sqrt(q), glatt = Number.isInteger(l);
  return zahl({
    id, titel: 'Länge', frage: `Wie lang ist die Strecke \\(\\overline{${name}}\\)?${glatt ? '' : ' Runde auf zwei Nachkommastellen.'}`,
    label: `|\\overrightarrow{${name}}| ${glatt ? '=' : '\\approx'}`, soll: l,
    tipps: ['\\(|\\vec{v}| = \\sqrt{v_1^2 + v_2^2 + v_3^2}\\)', `\\(\\sqrt{${quadrate(v)}}\\)`],
    loesung: `\\(|\\overrightarrow{${name}}| = \\sqrt{${quadrate(v)}} = ${wurzelTex(q)}\\)`,
    falsch: [{ werte: [q], hinweis: 'Noch die Wurzel ziehen.' }, { werte: [v.reduce((s, x) => s + Math.abs(x), 0)], hinweis: 'Erst jede Koordinate quadrieren, dann addieren und die Wurzel ziehen.' }],
  });
};
const mitteSchritt = (A, B) => {
  const M = mal(0.5, add(A, B));
  return punkt({
    id: 'mitte', titel: 'Mittelpunkt', frage: 'Bestimme den Mittelpunkt \\(M\\) der Strecke \\(\\overline{AB}\\).', soll: M,
    tipps: ['\\(M\\) ist der Mittelwert der Koordinaten: \\(\\vec{m} = \\frac{1}{2}(\\vec{a} + \\vec{b})\\).', `\\(x_M = \\frac{${z(A[0])} + ${kk(B[0])}}{2}\\), ebenso \\(y_M\\) und \\(z_M\\).`],
    loesung: `\\(\\vec{m} = \\frac{1}{2}\\left(${vt(A)} + ${vt(B)}\\right) = ${vt(M)}\\), also \\(${P('M', M)}\\)`,
    falsch: [{ werte: mal(0.5, sub(B, A)), hinweis: 'Das ist der halbe Verbindungsvektor. Für den Mittelpunkt werden die Koordinaten addiert.' }, { werte: add(A, B), hinweis: 'Noch durch 2 teilen.' }],
  });
};

function abstand(stufe) {
  const A = H.zvek(-4, 4);
  if (stufe === 'leicht') {
    const { v } = H.ganzVektor(), B = add(A, v);
    return aufgabe({ text: 'Gegeben sind zwei Punkte.', tex: [P('A', A), P('B', B)], schritte: [verbindung('AB', 'AB', A, B, 'A', 'B'), laengeSchritt(v, 'AB')],
      objekte: [oPunkt(A, 'A'), oPunkt(B, 'B'), oVektor(v, 'AB', BLAU, A, 'AB')], werte: { A, B, AB: v, lAB: laenge(v) } });
  }
  if (stufe === 'mittel') {
    let B; do B = H.zvek(-4, 5); while (laenge(sub(B, A)) < 2);
    const v = sub(B, A), M = mal(0.5, add(A, B));
    return aufgabe({ text: 'Gegeben sind zwei Punkte.', tex: [P('A', A), P('B', B)], schritte: [verbindung('AB', 'AB', A, B, 'A', 'B'), laengeSchritt(v, 'AB'), mitteSchritt(A, B)],
      objekte: [oPunkt(A, 'A'), oPunkt(B, 'B'), oVektor(v, 'AB', BLAU, A, 'AB'), oPunkt(M, 'M', GRUEN, 'mitte')], werte: { A, B, AB: v, M, lAB: laenge(v) } });
  }
  // schwer: rückwärts – Endpunkt aus der Mitte, dann fehlende Koordinate aus der Länge
  const { v: h } = H.ganzVektor(QUAD_KLEIN), M = add(A, h), B = add(M, h);
  const { v: w, l } = H.ganzVektor(QUAD_KLEIN.filter((q) => q[0] && q[1] && q[2]));
  const C = add(A, w), k = Math.abs(w[2]);
  return aufgabe({
    text: '\\(M\\) ist der Mittelpunkt der Strecke \\(\\overline{AB}\\).', tex: [P('A', A), P('M', M)],
    schritte: [
      punkt({ id: 'B', titel: 'Endpunkt', frage: 'Bestimme \\(B\\).', soll: B,
        tipps: ['Von \\(A\\) nach \\(M\\) ist es genauso weit wie von \\(M\\) nach \\(B\\).', '\\(\\vec{b} = \\vec{m} + \\overrightarrow{AM}\\), kurz \\(\\vec{b} = 2\\vec{m} - \\vec{a}\\).'],
        loesung: `\\(\\vec{b} = 2 \\cdot ${vt(M)} - ${vt(A)} = ${vt(B)}\\)`,
        falsch: [{ werte: mal(0.5, add(A, M)), hinweis: 'Das ist die Mitte zwischen \\(A\\) und \\(M\\). \\(B\\) liegt hinter \\(M\\).' }] }),
      H.zweiZahlen({ id: 'k', titel: 'Fehlende Koordinate', frage: `Der Punkt \\(${P('C', [C[0], C[1], 'c'])}\\) hat von \\(A\\) den Abstand \\(${l}\\). Gib beide möglichen Werte für \\(c\\) an.`, namen: ['c_1', 'c_2'], soll: [A[2] + k, A[2] - k],
        tipps: [`Setze an: \\(|\\overrightarrow{AC}| = ${l}\\), dann beide Seiten quadrieren.`, `\\(${kk(w[0])}^2 + ${kk(w[1])}^2 + (c - ${kk(A[2])})^2 = ${l * l}\\)`, `\\((c - ${kk(A[2])})^2 = ${k * k}\\) hat zwei Lösungen.`],
        loesung: `\\((c - ${kk(A[2])})^2 = ${l * l} - ${w[0] ** 2} - ${w[1] ** 2} = ${k * k} \\Rightarrow c_1 = ${z(A[2] + k)},\\ c_2 = ${z(A[2] - k)}\\)` }),
    ],
    objekte: [oPunkt(A, 'A'), oPunkt(M, 'M', GRUEN), oPunkt(B, 'B', ROT, 'B')], werte: { A, M, B },
  });
}
const QUAD_KLEIN = [[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6]];

function dreieck(pruef = () => true) {
  for (;;) {
    const A = H.zvek(-3, 3), B = H.zvek(-4, 4), C = H.zvek(-4, 4);
    const AB = sub(B, A), AC = sub(C, A);
    if (laenge(AB) < 2 || laenge(AC) < 2 || H.nullv(kreuz(AB, AC)) || Math.abs(dot(AB, AC)) > 40) continue;
    if (!pruef(AB, AC)) continue;
    return { A, B, C, AB, AC, s: dot(AB, AC), lAB: laenge(AB), lAC: laenge(AC), n: kreuz(AB, AC), flaeche: laenge(kreuz(AB, AC)) / 2, winkel: grad(AB, AC) };
  }
}
const grad = (u, v) => (Math.acos(dot(u, v) / laenge(u) / laenge(v)) * 180) / Math.PI;
const skalarSchritt = (u, v, a = 'AB', b = 'AC', id = 'skalar') => zahl({
  id, titel: 'Skalarprodukt', frage: `Berechne \\(\\overrightarrow{${a}} \\cdot \\overrightarrow{${b}}\\).`, label: `\\overrightarrow{${a}} \\cdot \\overrightarrow{${b}} =`, soll: dot(u, v),
  tipps: ['\\(u_1 v_1 + u_2 v_2 + u_3 v_3\\)', `\\(${rechnung(u, v)}\\)`], loesung: `\\(${rechnung(u, v)} = ${dot(u, v)}\\)`,
});
const winkelSchritt = (u, v, ecke, a, b, id = 'winkel', zeichen = '\\alpha') => {
  const w = grad(u, v);
  return zahl({
    id, titel: `Winkel bei ${ecke}`, frage: `Wie groß ist der Winkel \\(${zeichen}\\) bei \\(${ecke}\\)? Runde auf eine Nachkommastelle (Grad).`, label: `${zeichen} \\approx`, soll: w, tol: 0.11,
    tipps: [`\\(\\cos ${zeichen} = \\frac{\\overrightarrow{${a}} \\cdot \\overrightarrow{${b}}}{|\\overrightarrow{${a}}| \\cdot |\\overrightarrow{${b}}|}\\)`, `\\(\\cos ${zeichen} = \\frac{${dot(u, v)}}{\\sqrt{${dot(u, u)}} \\cdot \\sqrt{${dot(v, v)}}}\\), dann \\(\\cos^{-1}\\) mit dem Rechner auf DEG.`],
    loesung: `\\(\\cos ${zeichen} = \\frac{${dot(u, v)}}{\\sqrt{${dot(u, u)}} \\cdot \\sqrt{${dot(v, v)}}} \\Rightarrow ${zeichen} \\approx ${z(w, 1)}^\\circ\\)`,
    falsch: [{ werte: [180 - w], hinweis: 'Achte auf das Vorzeichen des Skalarprodukts und darauf, dass beide Vektoren vom Scheitel weg zeigen.' }, { werte: [(w * Math.PI) / 180], hinweis: 'Das ist das Bogenmaß. Stelle den Rechner auf DEG.' }],
  });
};
const punkte3 = (d) => [P('A', d.A), P('B', d.B), P('C', d.C)];
const objekte3 = (d, extra = []) => [oPunkt(d.A, 'A'), oPunkt(d.B, 'B'), oPunkt(d.C, 'C'), oVektor(d.AB, 'AB', BLAU, d.A, 'AB'), oVektor(d.AC, 'AC', ROT, d.A, 'AC'), ...extra];
const TEXT_D = 'Gegeben ist das Dreieck \\(ABC\\).';

function winkel(stufe) {
  if (stufe === 'leicht') {
    let u, v;
    do { u = [zufall(-3, 4), zufall(-3, 4), 0]; v = [zufall(-3, 4), zufall(-3, 4), zufall(1, 3)]; } while (H.nullv(u) || dot(u, v) === 0);
    return aufgabe({ text: 'Bestimme den Winkel zwischen den beiden Vektoren.', tex: [`\\vec{u} = ${vt(u)}`, `\\vec{v} = ${vt(v)}`],
      schritte: [
        zahl({ id: 'skalar', titel: 'Skalarprodukt', frage: 'Berechne \\(\\vec{u} \\cdot \\vec{v}\\).', label: '\\vec{u} \\cdot \\vec{v} =', soll: dot(u, v), tipps: ['Koordinaten paarweise multiplizieren, dann addieren.', `\\(${rechnung(u, v)}\\)`], loesung: `\\(${rechnung(u, v)} = ${dot(u, v)}\\)` }),
        zahl({ id: 'winkel', titel: 'Winkel', frage: 'Wie groß ist der Winkel \\(\\varphi\\)? Runde auf eine Nachkommastelle (Grad).', label: '\\varphi \\approx', soll: grad(u, v), tol: 0.11,
          tipps: ['\\(\\cos\\varphi = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|}\\)', `\\(|\\vec{u}| = \\sqrt{${dot(u, u)}}\\), \\(|\\vec{v}| = \\sqrt{${dot(v, v)}}\\)`], loesung: `\\(\\cos\\varphi = \\frac{${dot(u, v)}}{\\sqrt{${dot(u, u)}} \\cdot \\sqrt{${dot(v, v)}}} \\Rightarrow \\varphi \\approx ${z(grad(u, v), 1)}^\\circ\\)` }),
      ],
      objekte: [oVektor(u, 'u', BLAU), oVektor(v, 'v', ROT)] });
  }
  const d = dreieck();
  const basis = [verbindung('AB', 'AB', d.A, d.B, 'A', 'B'), verbindung('AC', 'AC', d.A, d.C, 'A', 'C')];
  if (stufe === 'mittel') {
    return aufgabe({ text: TEXT_D, tex: punkte3(d), schritte: [...basis, skalarSchritt(d.AB, d.AC), winkelSchritt(d.AB, d.AC, 'A', 'AB', 'AC')], objekte: objekte3(d), werte: d });
  }
  const BA = mal(-1, d.AB), BC = sub(d.C, d.B), beta = grad(BA, BC), gamma = 180 - d.winkel - beta;
  return aufgabe({
    text: `${TEXT_D} Bestimme alle drei Innenwinkel.`, tex: punkte3(d),
    schritte: [...basis, winkelSchritt(d.AB, d.AC, 'A', 'AB', 'AC'),
      { ...verbindung('BC', 'BC', d.B, d.C, 'B', 'C') }, winkelSchritt(BA, BC, 'B', 'BA', 'BC', 'beta', '\\beta'),
      zahl({ id: 'gamma', titel: 'Dritter Winkel', frage: 'Wie groß ist \\(\\gamma\\) bei \\(C\\)? Eine Nachkommastelle genügt.', label: '\\gamma \\approx', soll: gamma, tol: 0.16,
        tipps: ['Du kennst zwei Winkel im Dreieck.', '\\(\\gamma = 180^\\circ - \\alpha - \\beta\\)'], loesung: `\\(\\gamma = 180^\\circ - \\alpha - \\beta \\approx ${z(gamma, 1)}^\\circ\\)` })],
    objekte: objekte3(d), werte: d,
  });
}

function flaeche(stufe) {
  const d = dreieck(stufe === 'leicht' ? (u, v) => u[2] === 0 && v[2] === 0 : undefined);
  const nS = vektor({
    id: 'kreuz', titel: 'Vektorprodukt', frage: 'Berechne \\(\\vec{n} = \\overrightarrow{AB} \\times \\overrightarrow{AC}\\).', name: 'n', soll: d.n,
    tipps: ['\\(\\vec{a} \\times \\vec{b} = \\begin{pmatrix} a_2b_3 - a_3b_2 \\\\ a_3b_1 - a_1b_3 \\\\ a_1b_2 - a_2b_1 \\end{pmatrix}\\)', `Erste Koordinate: \\(${kk(d.AB[1])} \\cdot ${kk(d.AC[2])} - ${kk(d.AB[2])} \\cdot ${kk(d.AC[1])}\\)`],
    loesung: `\\(\\vec{n} = ${vt(d.AB)} \\times ${vt(d.AC)} = ${vt(d.n)}\\)`,
    falsch: [{ werte: mal(-1, d.n), hinweis: 'Reihenfolge vertauscht: Das ist \\(\\overrightarrow{AC} \\times \\overrightarrow{AB}\\).' }],
  });
  const q = dot(d.n, d.n), glatt = Number.isInteger(Math.sqrt(q)), gleich = glatt ? '=' : '\\approx';
  const aS = zahl({
    id: 'flaeche', titel: 'Flächeninhalt', frage: `Wie groß ist der Flächeninhalt des Dreiecks?${glatt ? '' : ' Runde auf zwei Nachkommastellen.'}`, label: `A ${gleich}`, soll: d.flaeche,
    tipps: ['\\(A = \\frac{1}{2} |\\overrightarrow{AB} \\times \\overrightarrow{AC}|\\)', `\\(A = \\frac{1}{2} \\sqrt{${quadrate(d.n)}}\\)`],
    loesung: `\\(A = \\frac{1}{2}\\sqrt{${q}} ${gleich} ${z(d.flaeche, 2)}\\)`,
    falsch: [{ werte: [2 * d.flaeche], hinweis: 'Das ist das Parallelogramm. Das Dreieck ist halb so groß.' }],
  });
  const basis = [verbindung('AB', 'AB', d.A, d.B, 'A', 'B'), verbindung('AC', 'AC', d.A, d.C, 'A', 'C')];
  const obj = objekte3(d, [{ art: 'dreieck', ecken: [d.A, d.B, d.C], farbe: LILA, nach: 'flaeche' }, oVektor(mal(3 / laenge(d.n), d.n), 'n', ORANGE, d.A, 'kreuz')]);
  const extra = [];
  if (stufe === 'schwer') {
    const h = (2 * d.flaeche) / d.lAB;
    extra.push(zahl({ id: 'h', titel: 'Höhe', frage: 'Wie lang ist die Höhe \\(h_c\\) auf die Seite \\(\\overline{AB}\\)? Runde auf zwei Nachkommastellen.', label: 'h_c \\approx', soll: h,
      tipps: ['Die Fläche kennst du: \\(A = \\frac{1}{2} \\cdot |\\overrightarrow{AB}| \\cdot h_c\\).', `\\(h_c = \\frac{2A}{|\\overrightarrow{AB}|}\\) mit \\(|\\overrightarrow{AB}| = ${wurzelTex(dot(d.AB, d.AB))}\\)`],
      loesung: `\\(h_c = \\frac{2A}{|\\overrightarrow{AB}|} = \\frac{\\sqrt{${q}}}{\\sqrt{${dot(d.AB, d.AB)}}} \\approx ${z(h, 2)}\\)` }));
  }
  return aufgabe({ text: TEXT_D, tex: punkte3(d), schritte: [...basis, nS, aS, ...extra], objekte: obj, werte: d });
}

function rechnen(stufe) {
  if (stufe === 'leicht') {
    const a = H.zvek0(-5, 6), b = H.zvek0(-5, 6), k = wahl([2, 3, 4, -2, -3]);
    const s = add(a, b), m = mal(k, a);
    return aufgabe({ text: 'Rechne mit den Vektoren.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`],
      schritte: [
        vektor({ id: 'sum', titel: 'Addition', frage: 'Berechne \\(\\vec{s} = \\vec{a} + \\vec{b}\\).', name: 's', soll: s, tipps: ['Vektoren addiert man Koordinate für Koordinate.', `Erste Koordinate: \\(${z(a[0])} + ${kk(b[0])}\\)`], loesung: `\\(\\vec{s} = ${vt(s)}\\)`, falsch: [{ werte: sub(a, b), hinweis: 'Gefragt ist die Summe, nicht die Differenz.' }] }),
        vektor({ id: 'viel', titel: 'Vielfaches', frage: `Berechne \\(\\vec{w} = ${k} \\cdot \\vec{a}\\).`, name: 'w', soll: m, tipps: ['Jede Koordinate wird mit der Zahl multipliziert.', `Erste Koordinate: \\(${k} \\cdot ${kk(a[0])}\\)`], loesung: `\\(\\vec{w} = ${vt(m)}\\)`, falsch: [{ werte: a.map((x) => x + k), hinweis: 'Multiplizieren, nicht addieren.' }] }),
      ], objekte: [oVektor(a, 'a', BLAU), oVektor(b, 'b', ROT, a), oVektor(s, 's', GRUEN, [0, 0, 0], 'sum')] });
  }
  if (stufe === 'mittel') {
    const a = H.zvek0(-4, 5), b = H.zvek0(-4, 5), r = zufall(2, 4), s = zufall(2, 4);
    const v = sub(mal(r, a), mal(s, b));
    if (H.nullv(v)) return rechnen(stufe);
    return aufgabe({ text: 'Rechne mit den Vektoren.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`],
      schritte: [
        vektor({ id: 'lk', titel: 'Linearkombination', frage: `Berechne \\(\\vec{v} = ${r}\\vec{a} - ${s}\\vec{b}\\).`, name: 'v', soll: v,
          tipps: ['Erst beide Vielfache bilden, dann subtrahieren.', `\\(${r}\\vec{a} = ${vt(mal(r, a))},\\quad ${s}\\vec{b} = ${vt(mal(s, b))}\\)`], loesung: `\\(\\vec{v} = ${vt(mal(r, a))} - ${vt(mal(s, b))} = ${vt(v)}\\)`,
          falsch: [{ werte: add(mal(r, a), mal(s, b)), hinweis: 'Zwischen den Vielfachen steht ein Minus.' }] }),
        { ...laengeSchritt(v, 'v'), frage: `Wie lang ist \\(\\vec{v}\\)?${Number.isInteger(laenge(v)) ? '' : ' Runde auf zwei Nachkommastellen.'}` },
      ], objekte: [oVektor(a, 'a', BLAU), oVektor(b, 'b', ROT), oVektor(v, 'v', GRUEN, [0, 0, 0], 'lk')] });
  }
  // schwer: nach unbekanntem Vektor bzw. unbekannten Faktoren auflösen
  const x = H.zvek0(-5, 5), a = H.zvek0(-5, 5), k = wahl([2, 3, 4]), b = add(mal(k, x), a);
  let p, q; do { p = H.zvek0(-3, 3); q = H.zvek0(-3, 3); } while (p[0] * q[1] - p[1] * q[0] === 0);
  const r = nichtNull(-3, 3), s = nichtNull(-3, 3), c = add(mal(r, p), mal(s, q));
  return aufgabe({ text: 'Löse die Vektorgleichungen.', tex: [`${k}\\vec{x} + ${vt(a)} = ${vt(b)}`, `r \\cdot ${vt(p)} + s \\cdot ${vt(q)} = ${vt(c)}`],
    schritte: [
      vektor({ id: 'x', titel: 'Unbekannter Vektor', frage: 'Bestimme \\(\\vec{x}\\) aus der ersten Gleichung.', name: 'x', soll: x,
        tipps: ['Löse wie eine gewöhnliche Gleichung: erst den Vektor abziehen, dann teilen.', `\\(${k}\\vec{x} = ${vt(sub(b, a))}\\)`], loesung: `\\(\\vec{x} = \\frac{1}{${k}}\\left(${vt(b)} - ${vt(a)}\\right) = ${vt(x)}\\)`,
        falsch: [{ werte: sub(b, a), hinweis: `Noch durch ${k} teilen.` }] }),
      schritt({ id: 'rs', titel: 'Unbekannte Faktoren', frage: 'Bestimme \\(r\\) und \\(s\\) aus der zweiten Gleichung.', felder: [{ label: 'r =', soll: r }, { label: 's =', soll: s }],
        tipps: ['Jede Koordinate liefert eine Gleichung. Löse zwei davon und prüfe die dritte.', `\\(\\text{I: } ${H.linear([p[0], q[0]], ['r', 's'])} = ${c[0]}\\), \\(\\text{II: } ${H.linear([p[1], q[1]], ['r', 's'])} = ${c[1]}\\)`], loesung: `\\(r = ${r},\\ s = ${s}\\)`,
        falsch: [{ werte: [s, r], hinweis: '\\(r\\) gehört zum ersten, \\(s\\) zum zweiten Vektor.' }] }),
    ] });
}

function parallelogramm(stufe) {
  let A, B, C;
  do { A = H.zvek(-3, 3); B = H.zvek(-4, 4); C = H.zvek(-4, 4); } while (H.nullv(kreuz(sub(B, A), sub(C, A))) || (stufe === 'leicht' && (A[2] || B[2] || C[2])));
  const D = add(A, sub(C, B)), M = mal(0.5, add(A, C));
  const rahmen = [oStrecke(A, B, BLAU, undefined, false), oStrecke(B, C, BLAU, undefined, false), oStrecke(C, D, BLAU, 'D', false), oStrecke(D, A, BLAU, 'D', false)];
  const dS = punkt({ id: 'D', titel: 'Vierter Eckpunkt', frage: 'Bestimme \\(D\\), sodass \\(ABCD\\) ein Parallelogramm ist.', soll: D,
    tipps: ['Gegenüberliegende Seiten sind gleich: \\(\\overrightarrow{AD} = \\overrightarrow{BC}\\).', `\\(\\vec{d} = \\vec{a} + \\overrightarrow{BC}\\) mit \\(\\overrightarrow{BC} = ${vt(sub(C, B))}\\)`],
    loesung: `\\(\\vec{d} = \\vec{a} + \\overrightarrow{BC} = ${vt(A)} + ${vt(sub(C, B))} = ${vt(D)}\\)`,
    falsch: [{ werte: add(C, sub(C, B)), hinweis: 'Die Ecken werden der Reihe nach benannt: \\(D\\) liegt \\(B\\) gegenüber und ist mit \\(A\\) und \\(C\\) verbunden.' }, { werte: add(A, sub(B, C)), hinweis: 'Es gilt \\(\\overrightarrow{AD} = \\overrightarrow{BC}\\), nicht \\(\\overrightarrow{CB}\\).' }] });
  const eck = [oPunkt(A, 'A'), oPunkt(B, 'B')];
  if (stufe === 'leicht') {
    return aufgabe({ text: '\\(ABCD\\) ist ein Parallelogramm.', tex: [P('A', A), P('B', B), P('C', C)],
      schritte: [vektor({ id: 'BC', titel: 'Gegenseite', frage: 'Berechne \\(\\overrightarrow{BC}\\).', name: 'BC', soll: sub(C, B), tipps: ['Spitze minus Fuß: \\(C - B\\).', `\\(${minus(C, B)}\\)`], loesung: `\\(\\overrightarrow{BC} = ${vt(sub(C, B))}\\)` }), dS],
      objekte: [...eck, oPunkt(C, 'C'), oPunkt(D, 'D', ROT, 'D'), ...rahmen], werte: { A, B, C, D } });
  }
  if (stufe === 'mittel') {
    const mS = { ...mitteSchritt(A, C), frage: 'Wo schneiden sich die Diagonalen? Bestimme den Punkt \\(M\\).', tipps: ['Im Parallelogramm halbieren sich die Diagonalen.', '\\(M\\) ist die Mitte von \\(\\overline{AC}\\).'] };
    return aufgabe({ text: '\\(ABCD\\) ist ein Parallelogramm.', tex: [P('A', A), P('B', B), P('C', C)], schritte: [dS, mS],
      objekte: [...eck, oPunkt(C, 'C'), oPunkt(D, 'D', ROT, 'D'), oPunkt(M, 'M', GRUEN, 'mitte'), ...rahmen], werte: { A, B, C, D, M } });
  }
  // schwer: Diagonalenschnittpunkt gegeben, dazu Art des Vierecks
  const typ = wahl(['raute', 'rechteck', 'quadrat', 'allg']);
  let u, v;
  const Z = H.zvek(-2, 2);
  const SENKRECHT = [[[2, 1, 0], [-1, 2, 0]], [[1, 2, 2], [2, 1, -2]], [[2, -2, 1], [1, 2, 2]]];
  if (typ === 'quadrat') [u, v] = wahl(SENKRECHT);
  if (typ === 'raute') { [u, v] = wahl(SENKRECHT); v = mal(2, v); }
  if (typ === 'rechteck') [u, v] = wahl([[[1, 2, 2], [2, 2, 1]], [[3, 0, 0], [1, 2, 2]], [[2, 1, 2], [2, 2, -1]], [[3, 4, 0], [5, 0, 0]]]);
  if (typ === 'allg') { do { u = H.zvek0(-3, 3); v = H.zvek0(-3, 3); } while (H.nullv(kreuz(u, v)) || dot(u, u) === dot(v, v) || dot(u, v) === 0); }
  // Halbdiagonalen u, v: A = Z + u, C = Z - u, B = Z + v, D = Z - v
  const A2 = add(Z, u), B2 = add(Z, v), C2 = sub(Z, u), D2 = sub(Z, v);
  const s1 = sub(B2, A2), s2 = sub(C2, B2);
  const gleichSeit = Math.abs(laenge(s1) - laenge(s2)) < 1e-9, recht = dot(s1, s2) === 0;
  const art = gleichSeit && recht ? 'quadrat' : gleichSeit ? 'raute' : recht ? 'rechteck' : 'allg';
  return aufgabe({
    text: 'Im Parallelogramm \\(ABCD\\) schneiden sich die Diagonalen im Punkt \\(M\\).', tex: [P('A', A2), P('B', B2), P('M', Z)],
    schritte: [
      punkt({ id: 'C', titel: 'Eckpunkt C', frage: 'Bestimme \\(C\\).', soll: C2, tipps: ['\\(M\\) ist die Mitte der Diagonale \\(\\overline{AC}\\).', '\\(\\vec{c} = 2\\vec{m} - \\vec{a}\\)'], loesung: `\\(\\vec{c} = 2\\vec{m} - \\vec{a} = ${vt(C2)}\\)` }),
      punkt({ id: 'D', titel: 'Eckpunkt D', frage: 'Bestimme \\(D\\).', soll: D2, tipps: ['\\(M\\) ist auch die Mitte von \\(\\overline{BD}\\).', '\\(\\vec{d} = 2\\vec{m} - \\vec{b}\\)'], loesung: `\\(\\vec{d} = 2\\vec{m} - \\vec{b} = ${vt(D2)}\\)` }),
      H.auswahlSchritt({ id: 'art', titel: 'Art des Vierecks', frage: 'Was für ein Parallelogramm ist \\(ABCD\\) genau?', soll: art,
        optionen: [{ id: 'quadrat', text: 'Quadrat' }, { id: 'raute', text: 'Raute (kein Quadrat)' }, { id: 'rechteck', text: 'Rechteck (kein Quadrat)' }, { id: 'allg', text: 'weder Raute noch Rechteck' }],
        tipps: ['Prüfe zwei Nachbarseiten: Sind sie gleich lang? Stehen sie senkrecht?', `\\(\\overrightarrow{AB} = ${vt(s1)},\\ \\overrightarrow{BC} = ${vt(s2)}\\): Vergleiche die Längen und berechne das Skalarprodukt.`],
        loesung: `\\(|AB|^2 = ${dot(s1, s1)},\\ |BC|^2 = ${dot(s2, s2)},\\ \\overrightarrow{AB} \\cdot \\overrightarrow{BC} = ${dot(s1, s2)}\\): ${{ quadrat: 'Quadrat', raute: 'Raute', rechteck: 'Rechteck', allg: 'weder Raute noch Rechteck' }[art]}.` }),
    ],
    objekte: [oPunkt(A2, 'A'), oPunkt(B2, 'B'), oPunkt(Z, 'M', GRUEN), oPunkt(C2, 'C', ROT, 'C'), oPunkt(D2, 'D', ROT, 'D')], werte: { A: A2, B: B2, C: C2, D: D2, M: Z },
  });
}

const BAU = { abstand, winkel, flaeche, rechnen, parallelogramm };
export function neueAufgabe(stufe, art) {
  const [a, s] = H.waehle(stufe, art, arten, ['abstand', 'winkel', 'flaeche']);
  return BAU[a](s);
}
