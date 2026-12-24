// Trainer: Geraden im Raum (Parameterform, Punktprobe, Spurpunkte, Strecken)
import * as H from '../vektoren/hilfe.js';

export const titel = 'Geraden im Raum';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'aufstellen', titel: 'Geradengleichung aufstellen' },
  { id: 'punktprobe', titel: 'Punktprobe' },
  { id: 'spurpunkte', titel: 'Spurpunkte' },
  { id: 'strecke', titel: 'Punkt auf der Strecke' },
];

const { wahl, zufall, nichtNull, add, sub, mal, P, vt, kk, z } = H;
const vekNN = (a, b) => [nichtNull(a, b), nichtNull(a, b), nichtNull(a, b)];
const linie = (p, u) => `\\(\\vec{x} = ${vt(p)} + t \\cdot ${vt(u)}\\)`;
const JN = [{ id: 'ja', text: 'ja, der Punkt liegt darauf' }, { id: 'nein', text: 'nein' }];

const richtung = (A, B, name = 'u', frage = 'Berechne den Richtungsvektor \\(\\overrightarrow{AB}\\).') => H.vektor({ id: 'u', titel: 'Richtungsvektor', frage, name, soll: sub(B, A), vielfach: true,
  tipps: ['„Spitze minus Fuß“: \\(\\overrightarrow{AB} = B - A\\).', `Erste Koordinate: \\(${z(B[0])} - ${kk(A[0])}\\)`],
  loesung: `\\(\\overrightarrow{AB} = ${vt(sub(B, A))}\\)`,
  falsch: [{ werte: add(A, B), hinweis: 'Es wird subtrahiert: \\(B - A\\).' }] });

function aufstellen(stufe) {
  if (stufe === 'leicht') {
    const A = H.zvek(-4, 5), B = add(A, vekNN(-4, 4)), u = sub(B, A);
    return H.aufgabe({ text: 'Die Gerade \\(g\\) verläuft durch die Punkte \\(A\\) und \\(B\\). Stelle eine Parametergleichung auf.', tex: [P('A', A), P('B', B)],
      objekte: [H.oPunkt(A, 'A'), H.oPunkt(B, 'B'), H.oGerade(A, u, 'g', H.BLAU, 'gl')],
      schritte: [richtung(A, B), H.geradeSchritt({ frage: 'Gib nun eine Parametergleichung von \\(g\\) an.', p: A, v: u, tipps: ['\\(\\vec{x} = \\vec{a} + t \\cdot \\overrightarrow{AB}\\)', 'Als Stützvektor nimmst du die Koordinaten von \\(A\\).'] })] });
  }
  if (stufe === 'mittel') {
    const A = H.zvek(-4, 5), B = H.zvek(-4, 5);
    let M, C;
    do { M = H.zvek(-3, 4); C = sub(mal(2, M), B); } while (H.nullv(sub(M, A)) || H.nullv(sub(C, B)) || H.parallel(sub(M, A), sub(C, B)));
    const u = sub(M, A);
    return H.aufgabe({ text: 'Im Dreieck \\(ABC\\) verläuft die Seitenhalbierende \\(s\\) von \\(A\\) zum Mittelpunkt \\(M\\) der Seite \\(\\overline{BC}\\).', tex: [P('A', A), P('B', B), P('C', C)],
      objekte: [{ art: 'dreieck', ecken: [A, B, C], farbe: H.TUERKIS }, H.oPunkt(A, 'A'), H.oPunkt(B, 'B'), H.oPunkt(C, 'C'), H.oPunkt(M, 'M', H.ROT, 'M'), H.oGerade(A, u, 's', H.BLAU, 'gl')],
      schritte: [
        H.punkt({ id: 'M', titel: 'Mittelpunkt', frage: 'Bestimme den Mittelpunkt \\(M\\) von \\(\\overline{BC}\\).', soll: M, tipps: ['\\(M = \\frac{1}{2}(B + C)\\)', `Erste Koordinate: \\(\\frac{${z(B[0])} + ${kk(C[0])}}{2}\\)`], loesung: `\\(${P('M', M)}\\)`, falsch: [{ werte: add(B, C), hinweis: 'Noch durch 2 teilen.' }] }),
        H.geradeSchritt({ name: 's', frage: 'Gib eine Gleichung der Seitenhalbierenden \\(s\\) an.', p: A, v: u, tipps: ['\\(s\\) geht durch \\(A\\) und \\(M\\).', '\\(\\vec{x} = \\vec{a} + t \\cdot \\overrightarrow{AM}\\) mit \\(\\overrightarrow{AM} = M - A\\).'] }),
      ] });
  }
  // schwer: Parallele durch P, dann Punkt in bestimmter Höhe
  const A = H.zvek(-4, 4), u = [nichtNull(-3, 3), nichtNull(-3, 3), nichtNull(-2, 2)], B = add(A, u);
  let Pp; do Pp = H.zvek(-4, 5); while (H.aufGerade(Pp, A, u));
  const t = nichtNull(-4, 4), Q = add(Pp, mal(t, u));
  return H.aufgabe({ text: 'Die Gerade \\(h\\) geht durch \\(P\\) und ist parallel zur Geraden durch \\(A\\) und \\(B\\).', tex: [P('A', A), P('B', B), P('P', Pp)],
    objekte: [H.oGerade(A, u, 'AB', H.ORANGE), H.oPunkt(Pp, 'P'), H.oGerade(Pp, u, 'h', H.BLAU, 'gl'), H.oPunkt(Q, 'Q', H.ROT, 'Q')],
    schritte: [
      H.geradeSchritt({ name: 'h', frage: 'Stelle eine Gleichung von \\(h\\) auf.', p: Pp, v: u, tipps: ['Parallele Geraden haben die gleiche Richtung (oder ein Vielfaches davon).', 'Richtungsvektor: \\(\\overrightarrow{AB}\\). Stützpunkt: \\(P\\).'] }),
      H.punkt({ id: 'Q', titel: 'Punkt in gegebener Höhe', frage: `Welcher Punkt \\(Q\\) von \\(h\\) hat die \\(z\\)-Koordinate \\(${Q[2]}\\)?`, soll: Q, tipps: [`Setze die \\(z\\)-Zeile gleich \\(${Q[2]}\\) und bestimme den Parameter.`, `\\(${Pp[2]} + t \\cdot ${kk(u[2])} = ${Q[2]}\\). Dann \\(t\\) in alle Zeilen einsetzen.`], loesung: `\\(t = ${t}\\) (bei \\(\\vec{u} = \\overrightarrow{AB}\\)), also \\(${P('Q', Q)}\\)` }),
    ] });
}

function punktprobe(stufe) {
  const p = H.zvek(-4, 5), u = vekNN(-3, 3);
  if (stufe === 'schwer') {
    const t = nichtNull(-4, 4), X = add(p, mal(t, u)), i = zufall(0, 2), rest = [0, 1, 2].filter((j) => j !== i);
    const namen = ['a', 'b'];
    const punktTex = `Q(${[0, 1, 2].map((j) => (j === i ? X[j] : namen[rest.indexOf(j)])).join(' \\mid ')})`;
    return H.aufgabe({ text: 'Der Punkt \\(Q\\) soll auf der Geraden \\(g\\) liegen. Bestimme die fehlenden Koordinaten.', tex: [H.geradeTex(p, u), punktTex],
      schritte: [
        H.zahl({ id: 't', titel: 'Parameter', frage: 'Welcher Parameterwert \\(t\\) gehört zu \\(Q\\)?', label: 't =', soll: t, tipps: [`Nur in der ${'xyz'[i]}-Zeile ist alles bis auf \\(t\\) bekannt.`, `\\(${p[i]} + t \\cdot ${kk(u[i])} = ${X[i]}\\)`], loesung: `\\(t = ${t}\\)` }),
        H.koord({ id: 'c', titel: 'Fehlende Koordinaten', frage: 'Berechne \\(a\\) und \\(b\\).', namen, soll: rest.map((j) => X[j]), tipps: ['Setze \\(t\\) in die beiden anderen Zeilen ein.', `\\(a = ${p[rest[0]]} + t \\cdot ${kk(u[rest[0]])}\\)`], loesung: `\\(a = ${X[rest[0]]},\\ b = ${X[rest[1]]}\\)` }),
      ] });
  }
  const liegt = wahl([true, false]);
  const t = stufe === 'leicht' ? zufall(2, 4) : wahl([-3, -2, -1.5, -0.5, 0.5, 1.5, 2.5, 3]);
  const uu = stufe === 'leicht' ? u : u.map((x) => 2 * x);
  const X = add(p, mal(t, uu));
  if (!liegt) X[wahl([1, 2])] += nichtNull(-3, 3);
  const B = add(p, uu);
  const tS = H.zahl({ id: 't', titel: 'Parameter aus der x-Zeile', frage: 'Für welches \\(t\\) stimmt die \\(x\\)-Koordinate?', label: 't =', soll: t, tipps: ['Setze die Koordinaten von \\(Q\\) für \\(\\vec{x}\\) ein. Nimm zuerst nur die erste Zeile.', `\\(${p[0]} + t \\cdot ${kk(uu[0])} = ${z(X[0])}\\)`], loesung: `\\(t = ${z(t)}\\)` });
  const jn = H.auswahlSchritt({ id: 'l', titel: 'Entscheidung', frage: 'Liegt \\(Q\\) auf \\(g\\)?', optionen: JN, soll: liegt ? 'ja' : 'nein', tipps: ['Prüfe die anderen beiden Zeilen mit demselben \\(t\\).', 'Nur wenn alle drei Zeilen stimmen, liegt der Punkt darauf.'], loesung: liegt ? `Ja: Mit \\(t = ${z(t)}\\) stimmen alle drei Zeilen.` : `Nein: Mit \\(t = ${z(t)}\\) stimmen nicht alle Zeilen, \\(g(${z(t)}) = ${vt(add(p, mal(t, uu)))}\\).` });
  if (stufe === 'leicht') return H.aufgabe({ text: 'Prüfe, ob der Punkt \\(Q\\) auf der Geraden \\(g\\) liegt.', tex: [H.geradeTex(p, uu), P('Q', X)], schritte: [tS, jn] });
  return H.aufgabe({ text: 'Die Gerade \\(g\\) geht durch \\(A\\) und \\(B\\). Prüfe, ob \\(Q\\) auf \\(g\\) liegt.', tex: [P('A', p), P('B', B), P('Q', X)],
    schritte: [
      H.geradeSchritt({ frage: 'Stelle zuerst eine Gleichung von \\(g\\) auf.', p, v: uu, tipps: ['Stützpunkt \\(A\\), Richtung \\(\\overrightarrow{AB}\\).', '\\(\\overrightarrow{AB} = B - A\\)'] }),
      { ...tS, frage: 'Nutze \\(\\vec{x} = \\vec{a} + t \\cdot \\overrightarrow{AB}\\). Für welches \\(t\\) stimmt die \\(x\\)-Koordinate von \\(Q\\)?' }, jn,
    ] });
}

const EBENEN = [['xy', 2, 'z'], ['xz', 1, 'y'], ['yz', 0, 'x']];
const spur = (p, u, [name, i, k]) => {
  const t = -p[i] / u[i], S = add(p, mal(t, u)).map((x) => +x.toFixed(6) + 0);
  return { S, t, schritt: H.punkt({ id: `S${name}`, titel: `Spurpunkt S_${name}`.replace(/S_(\w+)/, 'in der $1-Ebene'), frage: `Wo durchstößt \\(g\\) die \\(${name}\\)-Ebene? Gib Brüche oder zwei Nachkommastellen an.`, soll: S,
    tipps: [`In der \\(${name}\\)-Ebene ist \\(${k} = 0\\).`, `\\(${p[i]} + t \\cdot ${kk(u[i])} = 0\\), dann \\(t\\) einsetzen.`], loesung: `\\(t = ${H.bruch(-p[i], u[i])},\\ ${P(`S_{${name}}`, S.map((x) => z(x, 2)))}\\)` }) };
};

function spurpunkte(stufe) {
  if (stufe === 'schwer') {
    // eine Koordinate der Richtung ist 0 → dieser Spurpunkt fehlt
    const k = zufall(0, 2), u = vekNN(-4, 4), p = vekNN(-5, 5);
    u[k] = 0;
    const fehlt = EBENEN.find((e) => e[1] === k), andere = EBENEN.filter((e) => e !== fehlt);
    return H.aufgabe({ text: 'Untersuche die Spurpunkte der Geraden \\(g\\), also ihre Schnittpunkte mit den Koordinatenebenen.', tex: H.geradeTex(p, u),
      objekte: [H.oGerade(p, u, 'g'), ...andere.map((e) => H.oPunkt(spur(p, u, e).S, `S_${e[0]}`, H.ROT, `S${e[0]}`))],
      schritte: [
        H.auswahlSchritt({ id: 'f', titel: 'Fehlender Spurpunkt', frage: 'Welche Koordinatenebene trifft \\(g\\) nicht?', optionen: EBENEN.map((e) => ({ id: e[0], text: `${e[0]}-Ebene` })), soll: fehlt[0], tipps: ['Schau auf den Richtungsvektor: Welche Koordinate ändert sich nie?', 'Ist eine Koordinate überall gleich und nicht 0, wird die passende Ebene nie erreicht.'], loesung: `\\(${fehlt[2]} = ${p[k]}\\) für alle \\(t\\): \\(g\\) ist parallel zur \\(${fehlt[0]}\\)-Ebene.` }),
        ...andere.map((e) => spur(p, u, e).schritt),
      ] });
  }
  // ganzzahlige Spurpunkte
  let u, p, wahlE;
  const n = stufe === 'leicht' ? 1 : 2;
  do {
    u = vekNN(-3, 3); p = H.zvek(-6, 6);
    wahlE = H.wahl([[0, 1], [0, 2], [1, 2]]).map((i) => EBENEN[i]).slice(0, n);
    if (stufe === 'leicht') wahlE = [EBENEN[0]];
    for (const e of wahlE) p[e[1]] = u[e[1]] * nichtNull(-3, 3);
  } while (wahlE.length === 2 && H.nullv(sub(spur(p, u, wahlE[0]).S, spur(p, u, wahlE[1]).S)));
  const liste = wahlE.map((e) => spur(p, u, e));
  const objekte = [H.oGerade(p, u, 'g'), ...liste.map((s, i) => H.oPunkt(s.S, `S_${wahlE[i][0]}`, H.ROT, s.schritt.id))];
  if (stufe === 'leicht') {
    const e = wahlE[0], i = e[1];
    return H.aufgabe({ text: `Bestimme den Spurpunkt der Geraden \\(g\\) in der \\(${e[0]}\\)-Ebene.`, tex: H.geradeTex(p, u), objekte,
      schritte: [H.zahl({ id: 't', titel: 'Parameter', frage: `In der \\(${e[0]}\\)-Ebene gilt \\(${e[2]} = 0\\). Welches \\(t\\) gehört dazu?`, label: 't =', soll: liste[0].t, tipps: [`Schreibe die ${e[2]}-Zeile auf und setze sie gleich 0.`, `\\(${p[i]} + t \\cdot ${kk(u[i])} = 0\\)`], loesung: `\\(t = ${z(liste[0].t)}\\)`, falsch: [{ werte: [-liste[0].t], hinweis: 'Achte auf das Vorzeichen beim Umstellen.' }] }), { ...liste[0].schritt, frage: 'Setze \\(t\\) ein. Wie lautet der Spurpunkt?' }] });
  }
  return H.aufgabe({ text: 'Bestimme die beiden Spurpunkte der Geraden \\(g\\).', tex: H.geradeTex(p, u), objekte, schritte: liste.map((s) => s.schritt) });
}

function strecke(stufe) {
  if (stufe === 'leicht') {
    const [zz, nn, wort] = wahl([[1, 2, 'in der Mitte'], [1, 4, 'nach einem Viertel'], [3, 4, 'nach drei Vierteln'], [1, 3, 'nach einem Drittel'], [2, 3, 'nach zwei Dritteln']]);
    const A = H.zvek(-4, 5), d = vekNN(-2, 2).map((x) => x * nn), B = add(A, d), X = add(A, mal(zz, d.map((x) => x / nn)));
    return H.aufgabe({ text: `Der Punkt \\(Q\\) liegt auf der Strecke \\(\\overline{AB}\\), und zwar von \\(A\\) aus ${wort} der Strecke.`, tex: [P('A', A), P('B', B)],
      objekte: [H.oStrecke(A, B, H.BLAU, undefined, false), H.oPunkt(A, 'A'), H.oPunkt(B, 'B'), H.oPunkt(X, 'Q', H.ROT, 'Q')],
      schritte: [richtung(A, B), H.punkt({ id: 'Q', titel: 'Punkt', frage: 'Bestimme \\(Q\\).', soll: X, tipps: [`\\(\\vec{q} = \\vec{a} + \\frac{${zz}}{${nn}} \\cdot \\overrightarrow{AB}\\)`, 'Rechne jede Koordinate einzeln.'], loesung: `\\(\\vec{q} = ${vt(A)} + \\frac{${zz}}{${nn}} \\cdot ${vt(d)} = ${vt(X)}\\)`, falsch: [{ werte: mal(zz / nn, d), hinweis: 'Du musst noch bei \\(A\\) starten.' }] })] });
  }
  if (stufe === 'mittel') {
    const fall = wahl(['auf', 'verl', 'nicht']);
    const A = H.zvek(-4, 4), d = vekNN(-2, 2).map((x) => 4 * x), B = add(A, d);
    const t = fall === 'verl' ? wahl([-0.5, -0.25, 1.25, 1.5]) : wahl([0.25, 0.5, 0.75]);
    const X = add(A, mal(t, d));
    if (fall === 'nicht') X[wahl([1, 2])] += nichtNull(-3, 3);
    return H.aufgabe({ text: 'Liegt der Punkt \\(Q\\) auf der Strecke \\(\\overline{AB}\\)?', tex: [P('A', A), P('B', B), P('Q', X)],
      schritte: [
        H.zahl({ id: 't', titel: 'Parameter', frage: 'Setze \\(\\vec{q} = \\vec{a} + t \\cdot \\overrightarrow{AB}\\). Welches \\(t\\) liefert die \\(x\\)-Zeile?', label: 't =', soll: t, tipps: ['Berechne zuerst \\(\\overrightarrow{AB} = B - A\\).', `\\(${A[0]} + t \\cdot ${kk(d[0])} = ${z(X[0])}\\)`], loesung: `\\(t = ${z(t)}\\)` }),
        H.auswahlSchritt({ id: 'l', titel: 'Lage', frage: 'Wo liegt \\(Q\\)?', optionen: [{ id: 'auf', text: 'auf der Strecke AB' }, { id: 'verl', text: 'auf der Geraden, aber außerhalb der Strecke' }, { id: 'nicht', text: 'gar nicht auf der Geraden' }], soll: fall, tipps: ['Passt das \\(t\\) auch in den anderen beiden Zeilen?', 'Auf der Strecke liegt ein Punkt nur für \\(0 \\le t \\le 1\\).'], loesung: fall === 'nicht' ? 'Die anderen Zeilen passen nicht: \\(Q\\) liegt nicht auf der Geraden.' : `Alle Zeilen passen mit \\(t = ${z(t)}\\), ${fall === 'auf' ? 'und \\(0 \\le t \\le 1\\).' : 'aber \\(t\\) liegt nicht zwischen 0 und 1.'}` }),
      ] });
  }
  // schwer: zwei Punkte in gegebenem Abstand von A
  const { v, l } = H.ganzVektor([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11]]);
  const m = wahl([2, 3]), k = wahl([1, 2, 4, 5].filter((x) => x !== m)), A = H.zvek(-4, 4), B = add(A, mal(m, v));
  const s1 = add(A, mal(k, v)), s2 = sub(A, mal(k, v));
  return H.aufgabe({ text: `Welche Punkte der Geraden durch \\(A\\) und \\(B\\) sind genau \\(${k * l}\\) Längeneinheiten von \\(A\\) entfernt?`, tex: [P('A', A), P('B', B)],
    objekte: [H.oGerade(A, v, 'AB'), H.oPunkt(A, 'A'), H.oPunkt(B, 'B'), H.oPunkt(s1, 'Q_1', H.ROT, 'Q'), H.oPunkt(s2, 'Q_2', H.ROT, 'Q')],
    schritte: [
      H.zahl({ id: 'd', titel: 'Länge', frage: 'Berechne \\(|\\overrightarrow{AB}|\\).', label: '|AB| =', soll: m * l, tipps: ['Erst den Vektor \\(\\overrightarrow{AB}\\) bilden.', `\\(\\overrightarrow{AB} = ${vt(mal(m, v))}\\), dann die Wurzel aus der Summe der Quadrate.`], loesung: `\\(|\\overrightarrow{AB}| = ${m * l}\\)`, falsch: [{ werte: [(m * l) ** 2], hinweis: 'Noch die Wurzel ziehen.' }] }),
      H.frei({ id: 'Q', titel: 'Beide Punkte', frage: 'Gib beide Punkte an (Reihenfolge egal). Gib Brüche oder zwei Nachkommastellen an.', felder: [...s1, ...s2].map((x, i) => ({ label: `${'xyz'[i % 3]}_${i < 3 ? 1 : 2} =`, soll: x })),
        pruefe: (w) => {
          const a = w.slice(0, 3), b = w.slice(3);
          if ((H.gleich(a, s1, 0.011) && H.gleich(b, s2, 0.011)) || (H.gleich(a, s2, 0.011) && H.gleich(b, s1, 0.011))) return true;
          return [a, b].some((q) => H.gleich(q, s1, 0.011) || H.gleich(q, s2, 0.011)) ? 'Ein Punkt stimmt. Der zweite liegt auf der anderen Seite von \\(A\\).' : null;
        },
        tipps: [`Gehe von \\(A\\) aus den Bruchteil \\(\\frac{${k * l}}{${m * l}}\\) von \\(\\overrightarrow{AB}\\), einmal vorwärts und einmal rückwärts.`, `\\(\\vec{q} = \\vec{a} \\pm ${H.bruch(k, m)} \\cdot \\overrightarrow{AB}\\)`],
        loesung: `\\(${P('Q_1', s1)},\\ ${P('Q_2', s2)}\\)` }),
    ] });
}

const BAU = { aufstellen, punktprobe, spurpunkte, strecke };
export function neueAufgabe(stufe, art) {
  const [a, s] = H.waehle(stufe, art, arten, ['aufstellen', 'punktprobe', 'spurpunkte']);
  return BAU[a](s);
}
