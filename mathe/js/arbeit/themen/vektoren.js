// Klassenarbeit: Vektoren (Klasse 10)

import { zahl, auswahl, aufgabe, wahl, zufall, nz, pkt, vek, sub, add, mal, betrag, skalar, zt, mischen, reihen, wahrfalsch, beispiel } from '../gemeinsam.js';

const p3 = (lo = -4, hi = 6) => [zufall(lo, hi), zufall(lo, hi), zufall(lo, hi)];
const wurzel = (q) => (Number.isInteger(Math.sqrt(q)) ? String(Math.sqrt(q)) : `\\sqrt{${q}}`);
const q = (v) => v.reduce((s, x) => s + x * x, 0);
const qd = (v) => String(q(v)).replace('.', '{,}');
const fmt = (x) => String(+x.toFixed(2)).replace('.', '{,}');
const kl = (x) => (x < 0 ? `(${x})` : String(x));

function vektorAB() {
  const A = p3(), B = p3();
  if (A.join() === B.join()) return vektorAB();
  const v = sub(B, A);
  return aufgabe({
    text: 'Gegeben sind die Punkte \\(A\\) und \\(B\\).',
    tex: `${pkt('A', A)}\\quad ${pkt('B', B)}`,
    teile: [
      zahl('Bestimme den Vektor \\(\\overrightarrow{AB}\\).', [{ label: 'x =', soll: v[0] }, { label: 'y =', soll: v[1] }, { label: 'z =', soll: v[2] }], { p: 2, afb: 1, loesung: `\\(\\overrightarrow{AB} = ${vek(v)}\\)` }),
      zahl('Berechne die Länge von \\(\\overrightarrow{AB}\\) (auf zwei Nachkommastellen).', [{ label: '|AB| ≈', soll: betrag(v) }], { p: 2, afb: 2, tol: 0.011, loesung: `\\(\\sqrt{${q(v)}} \\approx ${fmt(betrag(v))}\\)` }),
      zahl('Bestimme den Mittelpunkt \\(M\\) der Strecke \\(AB\\).', [0, 1, 2].map((i) => ({ label: ['x =', 'y =', 'z ='][i], soll: (A[i] + B[i]) / 2 })), { p: 2, afb: 2, loesung: `\\(M = ${pkt('', A.map((a, i) => (a + B[i]) / 2))}\\)` }),
    ],
  });
}

function dreieck() {
  for (;;) {
    const A = p3(0, 5), B = p3(-2, 6), C = p3(-2, 6);
    const ab = sub(B, A), ac = sub(C, A);
    const kr = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]];
    if (!q(kr) || !skalar(ab, ac)) continue;
    const alpha = (Math.acos(skalar(ab, ac) / (betrag(ab) * betrag(ac))) * 180) / Math.PI, F = betrag(kr) / 2;
    return aufgabe({
      text: 'Das Dreieck \\(ABC\\) hat die Eckpunkte',
      tex: `${pkt('A', A)}\\quad ${pkt('B', B)}\\quad ${pkt('C', C)}`,
      teile: [
        zahl('Berechne die Vektoren \\(\\overrightarrow{AB}\\) und \\(\\overrightarrow{AC}\\) (Komponenten von oben nach unten).', [...ab.map((v, i) => ({ label: `AB_${'xyz'[i]} =`, soll: v })), ...ac.map((v, i) => ({ label: `AC_${'xyz'[i]} =`, soll: v }))], { p: 3, afb: 1, loesung: `\\(\\overrightarrow{AB} = ${vek(ab)},\\ \\overrightarrow{AC} = ${vek(ac)}\\)` }),
        zahl('Berechne das Skalarprodukt \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC}\\).', [{ label: '', soll: skalar(ab, ac) }], { p: 2, afb: 2, loesung: `\\(${skalar(ab, ac)}\\)` }),
        zahl('Berechne den Winkel \\(\\alpha\\) bei \\(A\\) (auf eine Nachkommastelle).', [{ label: 'α ≈', soll: alpha, nach: '^\\circ' }], { p: 3, afb: 2, tol: 0.06, loesung: `\\(\\alpha \\approx ${fmt(alpha)}^\\circ\\)` }),
        zahl('Berechne den Flächeninhalt des Dreiecks (zwei Nachkommastellen).', [{ label: 'A ≈', soll: F, nach: '\\text{ FE}' }], { p: 3, afb: 3, tol: 0.011, tipps: ['Betrag des Kreuzprodukts halbieren.'], loesung: `\\(\\tfrac12 \\cdot \\sqrt{${q(kr)}} \\approx ${fmt(F)}\\)` }),
      ],
    });
  }
}

function orthogonal() {
  let a, b, c, x, y; // s soll ganzzahlig sein
  do { a = nz(-3, 4); b = nz(-3, 4); c = nz(1, 4); x = zufall(-3, 3); y = zufall(-3, 3); } while ((a * x + b * y) % c !== 0);
  const t = -(a * x + b * y) / c || 0;
  const v = [a, b, c];
  return aufgabe({
    text: 'Gegeben sind die Vektoren',
    tex: `\\vec{u} = ${vek(v)}\\quad \\vec{w} = ${vek([x, y, 's'])}`.replace("'s'", 's'),
    teile: [
      zahl('Für welches \\(s\\) stehen \\(\\vec{u}\\) und \\(\\vec{w}\\) senkrecht aufeinander?', [{ label: 's =', soll: t }], { p: 3, afb: 2, tipps: ['Skalarprodukt gleich 0.'], loesung: `\\(${a}\\cdot ${kl(x)} + ${kl(b)}\\cdot ${kl(y)} + ${c}s = 0 \\Rightarrow s = ${t}\\)` }),
    ],
  });
}

function lagerhalle() {
  const L = wahl([20, 24, 30]), Bb = wahl([10, 12, 15]), H = wahl([5, 6, 8]), D = wahl([2, 3, 4]);
  const A = [0, 0, 0], Bp = [L, 0, 0], C = [L, Bb, 0], E = [0, 0, H], S = [L / 2, Bb / 2, H + D];
  const dach = betrag(sub(S, E)), dachGes = 4 * dach;
  const vol = L * Bb * H + (L * Bb * D) / 3;
  const rWand = betrag(sub(C, A));
  return aufgabe({
    text: `Eine Lagerhalle hat einen rechteckigen Grundriss (${L} m × ${Bb} m), die Wände sind ${H} m hoch. Das Dach ist eine Pyramide mit der Spitze \\(S\\) genau über der Mitte, ${D} m über der Traufe. Koordinatenursprung ist die Ecke \\(A\\), die \\(x\\)-Achse verläuft entlang der langen Seite.`,
    tex: `${pkt('A', A)}\\ ${pkt('B', Bp)}\\ ${pkt('C', C)}\\ ${pkt('S', S)}`,
    teile: [
      zahl('Gib die Koordinaten der Dachspitze \\(S\\) an.', [{ label: 'x =', soll: S[0] }, { label: 'y =', soll: S[1] }, { label: 'z =', soll: S[2] }], { p: 2, afb: 1, loesung: `\\(S = ${pkt('', S)}\\)` }),
      zahl('Wie lang ist eine Dachkante, die von einer Traufecke zur Spitze führt, z. B. von \\(E\\) nach \\(S\\)? (zwei Nachkommastellen)', [{ label: '|ES| ≈', soll: dach, nach: '\\text{ m}' }], { p: 3, afb: 2, tol: 0.011, tipps: [`\\(E = ${pkt('', E)}\\)`], loesung: `\\(|\\overrightarrow{ES}| = \\sqrt{${qd(sub(S, E))}} \\approx ${fmt(dach)}\\text{ m}\\)` }),
      zahl('Wie viel Meter Dachkante (alle vier) müssen insgesamt verkleidet werden? (zwei Nachkommastellen)', [{ label: 'L ≈', soll: dachGes, nach: '\\text{ m}' }], { p: 1, afb: 2, tol: 0.05, loesung: `\\(4 \\cdot ${fmt(dach)} \\approx ${fmt(dachGes)}\\text{ m}\\)` }),
      zahl('Wie lang ist die Diagonale der Grundfläche von \\(A\\) nach \\(C\\)? (zwei Nachkommastellen)', [{ label: '|AC| ≈', soll: rWand, nach: '\\text{ m}' }], { p: 2, afb: 2, tol: 0.011, loesung: `\\(\\sqrt{${q(C)}} \\approx ${fmt(rWand)}\\text{ m}\\)` }),
      zahl('Berechne das gesamte Volumen von Halle und Dach. (auf ganze m³)', [{ label: 'V ≈', soll: vol, nach: '\\text{ m}^3' }], { p: 3, afb: 3, tol: 0.51, tipps: ['Quader + Pyramide: \\(V = G \\cdot h\\) bzw. \\(\\frac13 G h\\).'], loesung: `\\(${L}\\cdot ${Bb}\\cdot ${H} + \\tfrac13 \\cdot ${L}\\cdot ${Bb}\\cdot ${D} \\approx ${Math.round(vol)}\\text{ m}^3\\)` }),
      zahl(`Ein Kran fährt vom Punkt \\(K = ${pkt('', [L / 2, 0, 0])}\\) geradlinig zur Spitze \\(S\\). Wie lang ist die Strecke? (zwei Nachkommastellen)`, [{ label: '|KS| ≈', soll: betrag(sub(S, [L / 2, 0, 0])), nach: '\\text{ m}' }], { p: 3, afb: 3, tol: 0.011, loesung: `\\(\\sqrt{${qd(sub(S, [L / 2, 0, 0]))}} \\approx ${fmt(betrag(sub(S, [L / 2, 0, 0])))}\\text{ m}\\)` }),
    ],
  });
}


// ---------- Weitere Aufgabentypen ----------
const parallel = (a, b) => { const k = a.findIndex((x) => x); return a.every((x, i) => Math.abs(x * b[k] - b[i] * a[k]) < 1e-9); };

function vekWahrfalsch() {
  const a = p3(-3, 3), b = p3(-3, 3), r = skalar(a, b), falsch = Math.random() < 0.5;
  const pool = [
    { text: `Das Skalarprodukt von \\(${vek(a)}\\) und \\(${vek(b)}\\) ist \\(${falsch ? r + wahl([-2, 1, 3]) : r}\\).`, wahr: !falsch, grund: `Es ist ${r}.` },
    { text: 'Das Skalarprodukt zweier Vektoren ist eine Zahl.', wahr: true },
    { text: 'Das Kreuzprodukt zweier Vektoren im Raum ist wieder ein Vektor.', wahr: true },
    { text: 'Die Länge eines Vektors kann negativ sein.', wahr: false, grund: 'Längen sind nie negativ.' },
    { text: 'Zwei Vektoren mit Skalarprodukt 0 sind immer parallel.', wahr: false, grund: 'Sie stehen senkrecht aufeinander.' },
    { text: 'Der Vektor \\(\\overrightarrow{BA}\\) ist der Gegenvektor von \\(\\overrightarrow{AB}\\).', wahr: true },
    { text: 'Parallele Vektoren haben immer die gleiche Länge.', wahr: false, grund: 'Sie sind nur Vielfache voneinander.' },
    { text: 'Für das Kreuzprodukt gilt \\(\\vec{a} \\times \\vec{b} = \\vec{b} \\times \\vec{a}\\).', wahr: false, grund: 'Das Vorzeichen kehrt sich um.' },
  ];
  const a4 = mischen([pool[0], ...mischen(pool.slice(1)).slice(0, 3)]);
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', a4)] });
}

function vekFehler() {
  const a = p3(-4, 4), b = p3(-4, 4), fz = wahl([1, 2, 3]);
  const prod = a.map((x, i) => x * b[i]);
  const r = prod[0] + prod[1] + prod[2];
  let p1 = [...prod], summe = r;
  if (fz === 1) { const i = zufall(0, 2); p1[i] = prod[i] + nz(-3, 3); }
  if (fz === 3) summe = r + nz(-3, 3);
  if (fz === 1) summe = p1[0] + p1[1] + p1[2];
  if (fz === 2) { const i = zufall(0, 2); p1[i] = -prod[i] || 1; summe = p1[0] + p1[1] + p1[2]; if (!prod[i]) p1[i] = prod[i]; }
  if (fz === 2 && prod.every((x) => x === 0)) return vekFehler();
  const fehlerOk = fz === 3 ? summe !== r : p1.some((x, i) => x !== prod[i]);
  if (!fehlerOk) return vekFehler();
  const zeilenTex = [`\\vec{a} \\cdot \\vec{b} = ${a[0]} \\cdot ${b[0] < 0 ? `(${b[0]})` : b[0]} + ${a[1] < 0 ? `(${a[1]})` : a[1]} \\cdot ${b[1] < 0 ? `(${b[1]})` : b[1]} + ${a[2] < 0 ? `(${a[2]})` : a[2]} \\cdot ${b[2] < 0 ? `(${b[2]})` : b[2]}`,
    `= ${p1[0]} + ${p1[1] < 0 ? `(${p1[1]})` : p1[1]} + ${p1[2] < 0 ? `(${p1[2]})` : p1[2]}`, `= ${summe}`];
  const wo = fz === 3 ? 3 : (fz === 1 ? 2 : 2);
  return aufgabe({
    text: `Jonas berechnet das Skalarprodukt von \\(\\vec{a} = ${vek(a)}\\) und \\(\\vec{b} = ${vek(b)}\\). In seiner Rechnung steckt genau ein Fehler.`,
    tex: zeilenTex,
    teile: [
      auswahl('In welcher Zeile steckt der Fehler?', ['In der ersten Zeile', 'In der zweiten Zeile', 'In der dritten Zeile'], wo - 1, { mischen: false, p: 1, afb: 2, loesung: wo === 2 ? 'Eines der Produkte ist falsch.' : 'Die Summe stimmt nicht.' }),
      zahl('Wie lautet das richtige Skalarprodukt?', [{ label: '', soll: r }], { p: 2, afb: 2, loesung: `\\(${prod.map(kl).join(' + ')} = ${r}\\)` }),
    ],
  });
}

function vekZuordnen() {
  const t = mischen(['par', 'orth', 'weder']);
  const mk = (typ) => {
    const a = [nz(-3, 3), nz(1, 4), nz(-3, 3)];
    if (typ === 'par') return [a, mal(wahl([-2, 2, 3]), a)];
    if (typ === 'orth') return [a, [a[1], -a[0], 0]];
    let b; do b = p3(-3, 3); while (parallel(a, b) || skalar(a, b) === 0 || !b.some((x) => x)); return [a, b];
  };
  const paare = t.map(mk);
  const opt = [{ id: 'p', text: 'parallel' }, { id: 'o', text: 'orthogonal' }, { id: 'w', text: 'weder noch' }];
  const kz = { par: 'p', orth: 'o', weder: 'w' };
  return aufgabe({
    text: 'Untersuche die Lage der Vektorpaare zueinander.',
    teile: [reihen('Wie liegen die Vektoren zueinander?', paare.map((q, i) => ({ label: `Paar ${i + 1}: \\(${vek(q[0])}\\) und \\(${vek(q[1])}\\)`, soll: kz[t[i]] })), opt, { afb: 2, loesung: t.map((x, i) => `Paar ${i + 1}: ${{ par: 'parallel', orth: 'orthogonal', weder: 'weder noch' }[x]}`).join('<br>') })],
  });
}

function vekBegruenden() {
  const a = [nz(-3, 3), nz(1, 4), nz(-3, 3)], b = [a[1], -a[0], 0];
  return aufgabe({
    text: `Gegeben sind \\(\\vec{u} = ${vek(a)}\\) und \\(\\vec{v} = ${vek(b)}\\).`,
    teile: [auswahl('Welche Begründung zeigt, dass \\(\\vec{u}\\) und \\(\\vec{v}\\) senkrecht aufeinander stehen?', [
      `Das Skalarprodukt \\(\\vec{u} \\cdot \\vec{v}\\) ist \\(0\\).`, 'Beide Vektoren haben gleich viele Komponenten.', 'Die Komponenten von \\(\\vec{v}\\) sind kleiner als die von \\(\\vec{u}\\).', 'Das Kreuzprodukt der Vektoren ist \\(0\\).',
    ], 0, { p: 2, afb: 3, loesung: `\\(${kl(a[0])}\\cdot ${kl(b[0])} + ${kl(a[1])}\\cdot ${kl(b[1])} + ${kl(a[2])}\\cdot 0 = 0\\)` })],
  });
}

function vekBeispiel() {
  const a = [nz(-3, 3), nz(1, 4), nz(-3, 3)];
  return aufgabe({
    text: `Gegeben ist \\(\\vec{v} = ${vek(a)}\\). Gib einen Vektor \\(\\vec{w} \\neq \\vec{0}\\) an, der senkrecht auf \\(\\vec{v}\\) steht.`,
    teile: [beispiel('Gib die Komponenten von \\(\\vec{w}\\) an.', [{ label: 'w_1 =', soll: a[1] }, { label: 'w_2 =', soll: -a[0] }, { label: 'w_3 =', soll: 0 }],
      (v) => (!v.some((x) => x) ? 'Der Nullvektor ist nicht erlaubt.' : Math.abs(skalar(a, v)) < 1e-9 || 'Das Skalarprodukt muss 0 sein.'),
      { p: 3, afb: 3, tipps: ['Skalarprodukt gleich 0 setzen.'], loesung: `z. B. \\(\\vec{w} = ${vek([a[1], -a[0], 0])}\\)` })],
  });
}

function vekBewerten() {
  const v = wahl([[1, 2, 2], [2, 3, 6], [2, 6, 9], [4, 4, 7]]);
  const summe = v[0] + v[1] + v[2], l = Math.sqrt(q(v));
  return aufgabe({
    text: `Mia berechnet die Länge von \\(\\vec{v} = ${vek(v)}\\) so: \\(|\\vec{v}| = ${v[0]} + ${v[1]} + ${v[2]} = ${summe}\\).`,
    teile: [
      auswahl('Ist Mias Rechnung richtig?', ['ja', 'nein'], 1, { mischen: false, p: 1, afb: 3, loesung: 'Man muss die Komponenten quadrieren, addieren und die Wurzel ziehen.' }),
      zahl('Wie lang ist \\(\\vec{v}\\) tatsächlich?', [{ label: '|v| =', soll: l }], { p: 2, afb: 2, loesung: `\\(\\sqrt{${q(v)}} = ${l}\\)` }),
    ],
  });
}

export const kurz = [
  () => { const a = p3(-5, 5), b = p3(-5, 5); return zahl(`Berechne \\(${vek(a)} + ${vek(b)}\\). Gib die \\(y\\)-Komponente an.`, [{ label: 'y =', soll: a[1] + b[1] }], { loesung: `\\(${a[1] + b[1]}\\)` }); },
  () => { const a = p3(-3, 3), k = nz(-3, 3); return zahl(`Berechne \\(${k}\\cdot ${vek(a)}\\). Gib die \\(z\\)-Komponente an.`, [{ label: 'z =', soll: k * a[2] }], { loesung: `\\(${k * a[2]}\\)` }); },
  () => { const a = p3(-4, 4), b = p3(-4, 4); return zahl(`Berechne das Skalarprodukt von \\(${vek(a)}\\) und \\(${vek(b)}\\).`, [{ label: '', soll: skalar(a, b) }], { loesung: `\\(${skalar(a, b)}\\)` }); },
  () => { const k = wahl([[1, 2, 2, 3], [2, 3, 6, 7], [2, 6, 9, 11], [4, 4, 7, 9]]); return zahl(`Berechne die Länge des Vektors \\(${vek(k.slice(0, 3))}\\).`, [{ label: '|v| =', soll: k[3] }], { loesung: `\\(\\sqrt{${q(k.slice(0, 3))}} = ${k[3]}\\)` }); },
  () => { const A = p3(-3, 5), B = p3(-3, 5); return zahl(`Für \\(${pkt('A', A)}\\) und \\(${pkt('B', B)}\\): Wie groß ist die \\(x\\)-Komponente des Vektors \\(\\overrightarrow{AB}\\)?`, [{ label: 'x =', soll: B[0] - A[0] }], { loesung: `\\(${B[0]} - ${kl(A[0])} = ${B[0] - A[0]}\\)` }); },
  () => { const A = p3(-3, 5), B = A.map((a) => a + 2 * zufall(-3, 3)); return zahl(`Wie groß ist die \\(z\\)-Koordinate des Mittelpunkts von \\(${pkt('A', A)}\\) und \\(${pkt('B', B)}\\)?`, [{ label: 'z =', soll: (A[2] + B[2]) / 2 }], { loesung: `\\(\\frac{${A[2]} + ${kl(B[2])}}{2} = ${(A[2] + B[2]) / 2}\\)` }); },
  () => { const a = nz(-3, 3), b = nz(1, 4), c = zufall(-3, 3), k = nz(-3, 3), ja = Math.random() < 0.5; const v = [a, b, c], w = mal(k, v); if (!ja) w[0] += 1; return auswahl(`Sind \\(${vek(v)}\\) und \\(${vek(w)}\\) parallel?`, ['ja', 'nein'], ja ? 0 : 1, { mischen: false, loesung: ja ? `Der zweite Vektor ist das \\(${k}\\)-fache.` : 'Es gibt kein gemeinsames Vielfaches.' }); },
  () => { return auswahl(`Das Skalarprodukt zweier Vektoren (beide ungleich dem Nullvektor) ist \\(0\\). Welche Aussage stimmt?`, ['Die Vektoren stehen senkrecht aufeinander.', 'Die Vektoren sind parallel.', 'Die Vektoren sind gleich lang.', 'Einer der Vektoren ist der Ortsvektor.'], 0, { loesung: 'Skalarprodukt \\(0\\) bedeutet orthogonal (sofern beide ungleich dem Nullvektor).' }); },
  () => { const v = p3(-4, 4); return zahl(`Wie groß ist die \\(x\\)-Komponente des Gegenvektors von \\(${vek(v)}\\)?`, [{ label: 'x =', soll: -v[0] }], { loesung: `\\(${-v[0]}\\)` }); },
];

export const bausteine = [
  { id: 'vek:ab', typ: 'rechnen', afb: [1, 2, 2], min: 8, pt: 6, erzeuge: vektorAB },
  { id: 'vek:orthogonal', typ: 'rechnen', afb: 2, min: 5, pt: 3, erzeuge: orthogonal },
  { id: 'vek:dreieck', typ: 'komplex', afb: [1, 2, 2, 3], min: 14, pt: 11, erzeuge: dreieck },
  { id: 'vek:text-trainer', typ: 'text', afb: 2, min: 12, quelle: { trainer: 'text-vektoren', stufe: 'mittel' }, trainer: 'text-vektoren' },
  { id: 'vek:wahrfalsch', typ: 'wahrfalsch', afb: 2, min: 4, pt: 4, erzeuge: vekWahrfalsch },
  { id: 'vek:zuordnen', typ: 'zuordnen', afb: 2, min: 4, pt: 3, erzeuge: vekZuordnen },
  { id: 'vek:fehler', typ: 'fehler', afb: [2, 2], min: 6, pt: 3, erzeuge: vekFehler },
  { id: 'vek:begruenden', typ: 'begruenden', afb: 3, min: 4, pt: 2, erzeuge: vekBegruenden },
  { id: 'vek:beispiel', typ: 'beispiel', afb: 3, min: 5, pt: 3, erzeuge: vekBeispiel },
  { id: 'vek:bewerten', typ: 'bewerten', afb: [3, 2], min: 4, pt: 3, erzeuge: vekBewerten },
  { id: 'vek:linabh-leicht', typ: 'rechnen', afb: 1, min: 4, quelle: { trainer: 'linabh', stufe: 'leicht' }, trainer: 'linabh', teil: 'linabh' },
  { id: 'vek:linabh-mittel', typ: 'rechnen', afb: 2, min: 7, quelle: { trainer: 'linabh', stufe: 'mittel' }, trainer: 'linabh', teil: 'linabh' },
  { id: 'vek:linabh-schwer', typ: 'rechnen', afb: 3, min: 8, quelle: { trainer: 'linabh', stufe: 'schwer' }, trainer: 'linabh', teil: 'linabh' },
  { id: 'vek:determinante-leicht', typ: 'rechnen', afb: 1, min: 5, quelle: { trainer: 'determinante', stufe: 'leicht' }, trainer: 'determinante', teil: 'determinante' },
  { id: 'vek:determinante-mittel', typ: 'rechnen', afb: 2, min: 6, quelle: { trainer: 'determinante', stufe: 'mittel' }, trainer: 'determinante', teil: 'determinante' },
  { id: 'vek:determinante-schwer', typ: 'rechnen', afb: 3, min: 8, quelle: { trainer: 'determinante', stufe: 'schwer' }, trainer: 'determinante', teil: 'determinante' },
  { id: 'vek:strecketeilen-leicht', typ: 'rechnen', afb: 1, min: 4, quelle: { trainer: 'strecketeilen', stufe: 'leicht' }, trainer: 'strecketeilen', teil: 'strecketeilen' },
  { id: 'vek:strecketeilen-mittel', typ: 'rechnen', afb: 2, min: 6, quelle: { trainer: 'strecketeilen', stufe: 'mittel' }, trainer: 'strecketeilen', teil: 'strecketeilen' },
  { id: 'vek:strecketeilen-schwer', typ: 'rechnen', afb: 3, min: 8, quelle: { trainer: 'strecketeilen', stufe: 'schwer' }, trainer: 'strecketeilen', teil: 'strecketeilen' },
  { id: 'vek:matrizen-leicht', typ: 'rechnen', afb: 1, min: 5, quelle: { trainer: 'matrizen', stufe: 'leicht' }, trainer: 'matrizen', teil: 'matrizen' },
  { id: 'vek:matrizen-mittel', typ: 'rechnen', afb: 2, min: 6, quelle: { trainer: 'matrizen', stufe: 'mittel' }, trainer: 'matrizen', teil: 'matrizen' },
  { id: 'vek:matrizen-schwer', typ: 'rechnen', afb: 3, min: 8, quelle: { trainer: 'matrizen', stufe: 'schwer' }, trainer: 'matrizen', teil: 'matrizen' },
  { id: 'vek:kreuz-leicht', typ: 'rechnen', afb: 1, min: 5, quelle: { trainer: 'vektorprodukt', stufe: 'leicht' }, trainer: 'vektorprodukt', teil: 'vektorprodukt' },
  { id: 'vek:kreuz-mittel', typ: 'rechnen', afb: 2, min: 7, quelle: { trainer: 'vektorprodukt', stufe: 'mittel' }, trainer: 'vektorprodukt', teil: 'vektorprodukt' },
  { id: 'vek:kreuz-schwer', typ: 'rechnen', afb: 3, min: 9, quelle: { trainer: 'vektorprodukt', stufe: 'schwer' }, trainer: 'vektorprodukt', teil: 'vektorprodukt' },
  { id: 'vek:skalar-leicht', typ: 'rechnen', afb: 1, min: 4, quelle: { trainer: 'skalarprodukt', stufe: 'leicht' }, trainer: 'skalarprodukt', teil: 'skalarprodukt' },
  { id: 'vek:skalar-mittel', typ: 'rechnen', afb: 2, min: 6, quelle: { trainer: 'skalarprodukt', stufe: 'mittel' }, trainer: 'skalarprodukt', teil: 'skalarprodukt' },
  { id: 'vek:skalar-schwer', typ: 'rechnen', afb: 3, min: 7, quelle: { trainer: 'skalarprodukt', stufe: 'schwer' }, trainer: 'skalarprodukt', teil: 'skalarprodukt' },
  { id: 'vek:lagerhalle', typ: 'text', afb: [1, 2, 2, 2, 3, 3], min: 22, pt: 14, erzeuge: lagerhalle },
];
for (const b of bausteine) b.teil ??= ["vek:text-trainer", "vek:lagerhalle"].includes(b.id) ? 'text-vektoren' : 'vektoren';
kurz.forEach((f) => { f.teil = 'vektoren'; });
export const trainer = ['vektoren', 'matrizen', 'determinante', 'strecketeilen', 'linabh', 'vektorprodukt', 'skalarprodukt', 'text-vektoren'];
void add; void zt; void wurzel;
