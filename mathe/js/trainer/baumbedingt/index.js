// Trainer: Baumdiagramm mit bedingten Wahrscheinlichkeiten (Pfadregeln, totale Wahrscheinlichkeit, Umkehrung)
import { wahl } from '../gemeinsam.js';
import { zahl, folge, zt } from '../binomial/hilfe.js';

export const titel = 'Baumdiagramm mit Bedingung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { kopf: 'Bei einer Reihenuntersuchung wird getestet, ob eine Person erkrankt ist (\\(K\\)) und ob der Test positiv ausfällt (\\(T\\)).', A: 'K', B: 'T', dassA: 'die Person erkrankt ist', dassNA: 'die Person gesund ist', dassB: 'der Test positiv ausfällt', wennB: 'der Test positiv ausgefallen ist', wennNB: 'der Test negativ ausgefallen ist' },
  { kopf: 'Eine Maschine produziert Bauteile, von denen manche defekt sind (\\(D\\)). Eine Prüfung schlägt bei einem Teil Alarm (\\(A\\)).', A: 'D', B: 'A', dassA: 'das Bauteil defekt ist', dassNA: 'das Bauteil in Ordnung ist', dassB: 'die Prüfung Alarm schlägt', wennB: 'die Prüfung Alarm geschlagen hat', wennNB: 'die Prüfung keinen Alarm geschlagen hat' },
  { kopf: 'In einer Klasse wird erfasst, wer im Sportverein ist (\\(S\\)) und wer mit dem Rad zur Schule fährt (\\(R\\)).', A: 'S', B: 'R', dassA: 'das Kind im Sportverein ist', dassNA: 'das Kind nicht im Sportverein ist', dassB: 'das Kind mit dem Rad kommt', wennB: 'das Kind mit dem Rad gekommen ist', wennNB: 'das Kind nicht mit dem Rad gekommen ist' },
  { kopf: 'Ein Online-Shop erfasst, ob Kunden den Newsletter abonniert haben (\\(N\\)) und ob sie etwas kaufen (\\(K\\)).', A: 'N', B: 'K', dassA: 'der Kunde den Newsletter abonniert hat', dassNA: 'der Kunde den Newsletter nicht abonniert hat', dassB: 'der Kunde etwas kauft', wennB: 'der Kunde etwas gekauft hat', wennNB: 'der Kunde nichts gekauft hat' },
];
const z = (v) => zt(v, 4);
const r4 = (v) => Math.round(v * 1e6) / 1e6;
const quer = (x) => `\\overline{${x}}`;
const TOL = 1.01e-4;
const prz = (v) => `${String(+(v * 100).toFixed(2)).replace('.', ',')} %`;
const gl = (v) => `${Math.abs(v - Math.round(v * 1e4) / 1e4) < 1e-9 ? '=' : '\\approx'} ${z(v)}`;
const P = ({ id, titel, frage, label, soll, tipps, falsch, loesung, felder }) => zahl({ id, titel, frage, felder: felder || [{ label, soll }], tol: TOL, prozent: true, tipps, falsch, loesung });

// Baum zeichnen: Zahlen oder „?“ an den Ästen
function baum(sz, w, zeig) {
  const K = { w: [0, 0], a: [4.2, 3.2], na: [4.2, -3.2], ab: [9, 4.6], anb: [9, 1.8], nab: [9, -1.8], nanb: [9, -4.6] };
  const polygone = [], texte = [];
  const kante = (von, nach, wert, ok) => {
    polygone.push({ punkte: [K[von], K[nach]], farbe: '#94a3b8', fuellen: false, breite: 1.8 });
    texte.push({ x: (K[von][0] + K[nach][0]) / 2 - 0.4, y: (K[von][1] + K[nach][1]) / 2 + (K[nach][1] > K[von][1] ? 0.6 : -0.6), text: ok ? z(wert).replace('{,}', ',') : '?', farbe: ok ? '#334155' : '#e11d48', size: 13 });
  };
  kante('w', 'a', w.pA, zeig.pA); kante('w', 'na', 1 - w.pA, zeig.npA);
  kante('a', 'ab', w.q1, zeig.q1); kante('a', 'anb', 1 - w.q1, zeig.nq1);
  kante('na', 'nab', w.q2, zeig.q2); kante('na', 'nanb', 1 - w.q2, zeig.nq2);
  texte.push({ x: K.a[0] - 0.7, y: K.a[1], text: sz.A, farbe: '#2563eb', size: 14 }, { x: K.na[0] - 0.7, y: K.na[1], text: `¬${sz.A}`, farbe: '#2563eb', size: 14 });
  const blatt = [['ab', `${sz.A}∩${sz.B}`, 'ab'], ['anb', `${sz.A}∩¬${sz.B}`, 'anb'], ['nab', `¬${sz.A}∩${sz.B}`, 'nab'], ['nanb', `¬${sz.A}∩¬${sz.B}`, 'nanb']];
  for (const [k, t] of blatt) texte.push({ x: K[k][0] + 1.4, y: K[k][1], text: t, farbe: '#0f172a', size: 12 });
  if (zeig.pfade) for (const [k] of blatt) if (zeig.pfade === true || zeig.pfade.includes(k)) texte.push({ x: K[k][0] + 4, y: K[k][1], text: z(w.pf[k]).replace('{,}', ','), farbe: '#475569', size: 12 });
  return { polygone, texte, raster: false, funktionen: [], mitte: { x: 6.5, y: 0 }, einheiten: { x: 17.5, y: 11.5 } };
}

const ALLES = { pA: true, npA: true, q1: true, nq1: true, q2: true, nq2: true };

// Werte eines zweistufigen Baums
function werte(pA, q1, q2) {
  const pf = { ab: r4(pA * q1), anb: r4(pA * (1 - q1)), nab: r4((1 - pA) * q2), nanb: r4((1 - pA) * (1 - q2)) };
  const pB = r4(pf.ab + pf.nab), pnB = r4(1 - pB);
  return { pA, q1, q2, pf, pB, pnB, PAB: pf.ab / pB, PnAnB: pf.nanb / pnB };
}
const leicht = () => { const pA = wahl([0.1, 0.2, 0.25, 0.3, 0.4, 0.6]), q1 = wahl([0.5, 0.6, 0.7, 0.8, 0.9]); return werte(pA, q1, wahl([0.1, 0.2, 0.3, 0.4])); };
const selten = () => werte(wahl([0.01, 0.02, 0.05, 0.1]), wahl([0.9, 0.95, 0.98, 0.99]), wahl([0.02, 0.05, 0.1]));

const gegeben = (sz, w) => `${sz.kopf} Es gilt \\(P(${sz.A}) = ${z(w.pA)}\\), \\(P_{${sz.A}}(${sz.B}) = ${z(w.q1)}\\) und \\(P_{${quer(sz.A)}}(${sz.B}) = ${z(w.q2)}\\).`;

const sPB = (sz, w) => P({
  id: 'pb', titel: 'Totale Wahrscheinlichkeit', frage: `Wie wahrscheinlich ist es insgesamt, dass ${sz.dassB}?`, label: `P(${sz.B}) =`, soll: w.pB,
  tipps: [`Zwei Pfade führen zu \\(${sz.B}\\): über \\(${sz.A}\\) und über \\(${quer(sz.A)}\\). Beide addieren.`, `\\(${z(w.pA)} \\cdot ${z(w.q1)} + ${z(1 - w.pA)} \\cdot ${z(w.q2)}\\)`],
  falsch: [[w.pf.ab, `Es gibt noch den Pfad über \\(${quer(sz.A)}\\).`], [w.pf.nab, `Es gibt noch den Pfad über \\(${sz.A}\\).`], [w.q1 + w.q2, 'Erst entlang jedes Pfads multiplizieren, dann addieren.'], [(w.q1 + w.q2) / 2, 'Die beiden Pfade sind nicht gleich wahrscheinlich.'], [w.pnB, `Das ist \\(P(${quer(sz.B)})\\).`]],
  loesung: `\\(${z(w.pA)} \\cdot ${z(w.q1)} + ${z(1 - w.pA)} \\cdot ${z(w.q2)} ${gl(w.pB)}\\)`,
});
const sBayes = (sz, w) => P({
  id: 'bayes', titel: 'Umkehrung', frage: `Man weiß, dass ${sz.wennB}. Wie wahrscheinlich ist es, dass ${sz.dassA}? (vier Nachkommastellen)`, label: `P_{${sz.B}}(${sz.A}) \\approx`, soll: w.PAB,
  tipps: [`\\(P_{${sz.B}}(${sz.A}) = \\dfrac{P(${sz.A} \\cap ${sz.B})}{P(${sz.B})}\\)`, `\\(\\dfrac{${z(w.pf.ab)}}{${z(w.pB)}}\\)`],
  falsch: [[w.q1, `Das ist \\(P_{${sz.A}}(${sz.B})\\). Gesucht ist die Umkehrung.`], [w.pf.ab, `Noch durch \\(P(${sz.B})\\) teilen.`], [w.pA, 'Das gilt ohne Zusatzwissen. Hier zählen nur die Pfade, die zur Bedingung führen.'], [1 - w.PAB, 'Das ist die Gegenwahrscheinlichkeit.']],
  loesung: `\\(\\dfrac{${z(w.pf.ab)}}{${z(w.pB)}} ${gl(w.PAB)}\\)`,
});
const sNeg = (sz, w) => P({
  id: 'neg', titel: 'Negatives Ergebnis', frage: `Man weiß, dass ${sz.wennNB}. Wie wahrscheinlich ist es, dass ${sz.dassNA}? (vier Nachkommastellen)`, label: `P_{${quer(sz.B)}}(${quer(sz.A)}) \\approx`, soll: w.PnAnB,
  tipps: [`Bedingung ist „\\(${quer(sz.B)}\\)“: Nur die Pfade dorthin zählen.`, `\\(\\dfrac{${z(w.pf.nanb)}}{${z(w.pnB)}}\\)`],
  falsch: [[1 - w.q2, 'Bedingung und Ergebnis sind vertauscht.'], [w.pf.nanb, `Noch durch \\(P(${quer(sz.B)})\\) teilen.`], [1 - w.PnAnB, 'Das ist die Gegenwahrscheinlichkeit.'], [1 - w.pA, 'Das gilt ohne Zusatzwissen.']],
  loesung: `\\(\\dfrac{${z(w.pf.nanb)}}{${z(w.pnB)}} ${gl(w.PnAnB)}\\)`,
});
const mitBaum = (sz, w, schritte, text, start, nach) => folge({ text, grafik: baum(sz, w, start), schritte, grafikNach: (sid) => baum(sz, w, nach ? nach(sid) : { ...ALLES, pfade: true }) });

// Häufigkeiten: 10 000 Fälle
function haeufig(sz) {
  const w = werte(wahl([0.01, 0.02, 0.05, 0.1]), wahl([0.9, 0.95, 0.98]), wahl([0.02, 0.05, 0.1]));
  const N = 10000, ab = Math.round(N * w.pf.ab), nab = Math.round(N * w.pf.nab);
  return { w, N, ab, nab, text: `${gegeben(sz, w)} Stell dir \\(10\\,000\\) Fälle vor, die sich genau so verteilen.` };
}

// drei Zweige: Maschinen
function dreiBaum(a, d, zeig) {
  const polygone = [], texte = [];
  const linie = (p1, p2) => polygone.push({ punkte: [p1, p2], farbe: '#94a3b8', fuellen: false, breite: 1.8 });
  const t = (x, y, text, farbe = '#334155', size = 13) => texte.push({ x, y, text, farbe, size });
  [4.4, 0, -4.4].forEach((y, i) => {
    linie([0, 0], [4, y]);
    t(1.8, y * 0.5 + (i === 2 ? -0.6 : 0.6), z(a[i]).replace('{,}', ','));
    t(3.6, y + 0.65, `M${i + 1}`, '#2563eb', 14);
    linie([4, y], [9, y + 1.2]); linie([4, y], [9, y - 1.2]);
    t(6.4, y + 1.15, z(d[i]).replace('{,}', ','));
    t(6.4, y - 1.15, z(r4(1 - d[i])).replace('{,}', ','));
    t(9.6, y + 1.2, 'D', '#0f172a'); t(9.6, y - 1.2, '¬D', '#0f172a');
    if (zeig) t(11.6, y + 1.2, z(r4(a[i] * d[i])).replace('{,}', ','), '#475569', 12);
  });
  return { polygone, texte, raster: false, funktionen: [], mitte: { x: 6, y: 0 }, einheiten: { x: 15, y: 13 } };
}

const ART = {
  pfad(stufe) {
    const sz = wahl(SZENEN), A = sz.A, B = sz.B;
    if (stufe === 'leicht') {
      const w = leicht(), { pA, q1, q2, pf } = w;
      const start = { pA: true, npA: false, q1: true, nq1: false, q2: true, nq2: false };
      return mitBaum(sz, w, [
        P({ id: 'aeste', titel: 'Fehlende Äste', frage: 'Ergänze die fehlenden Wahrscheinlichkeiten im Baum.', felder: [{ label: `P(${quer(A)}) =`, soll: 1 - pA }, { label: `P_{${A}}(${quer(B)}) =`, soll: 1 - q1 }, { label: `P_{${quer(A)}}(${quer(B)}) =`, soll: 1 - q2 }], tipps: ['Die Äste einer Verzweigung ergeben zusammen 1.', `Zum Beispiel \\(${z(pA)} + P(${quer(A)}) = 1\\).`], falsch: [[[1 - pA, q1, q2], 'Gesucht sind die Gegenäste: 1 minus den Ast in derselben Verzweigung.']], loesung: `\\(P(${quer(A)}) = ${z(1 - pA)}\\), \\(P_{${A}}(${quer(B)}) = ${z(1 - q1)}\\), \\(P_{${quer(A)}}(${quer(B)}) = ${z(1 - q2)}\\)` }),
        P({ id: 'pfad', titel: '1. Pfadregel', frage: `Wie wahrscheinlich ist es, dass ${sz.dassA} und ${sz.dassB}?`, label: `P(${A} \\cap ${B}) =`, soll: pf.ab, tipps: ['Entlang eines Pfads wird multipliziert.', `\\(${z(pA)} \\cdot ${z(q1)}\\)`], falsch: [[pA + q1, 'Entlang eines Pfads wird multipliziert, nicht addiert.'], [pf.anb, `Das ist der Pfad zu \\(${quer(B)}\\).`], [pf.nab, `Das ist der Pfad über \\(${quer(A)}\\).`]], loesung: `\\(${z(pA)} \\cdot ${z(q1)} = ${z(pf.ab)}\\)` }),
        { ...sPB(sz, w), titel: '2. Pfadregel' },
      ], sz.kopf + ` Es gilt \\(P(${A}) = ${z(pA)}\\), \\(P_{${A}}(${B}) = ${z(q1)}\\) und \\(P_{${quer(A)}}(${B}) = ${z(q2)}\\).`, start, (sid) => (sid === 'aeste' ? ALLES : sid === 'pfad' ? { ...ALLES, pfade: ['ab'] } : { ...ALLES, pfade: true }));
    }
    const w = leicht(), { pA, q1, q2, pf } = w;
    if (stufe === 'mittel') {
      const text = `${sz.kopf} In ${prz(pA)} aller Fälle ist es so, dass ${sz.dassA}. Trifft das zu, dann ist es in ${prz(q1)} der Fälle so, dass ${sz.dassB}. Trifft es nicht zu, dann ist das nur in ${prz(q2)} der Fälle so.`;
      const start = { pA: false, npA: false, q1: false, nq1: false, q2: false, nq2: false };
      return mitBaum(sz, w, [
        P({ id: 'nab', titel: 'Ein Pfad', frage: `Wie wahrscheinlich ist es, dass „\\(${A}\\)“ nicht zutrifft und trotzdem ${sz.dassB}?`, label: `P(${quer(A)} \\cap ${B}) =`, soll: pf.nab, tipps: [`Zuerst \\(P(${quer(A)}) = 1 - ${z(pA)}\\).`, `\\(${z(1 - pA)} \\cdot ${z(q2)}\\)`], falsch: [[pf.ab, `Das ist der Pfad über \\(${A}\\).`], [pA * q2, `Der erste Ast ist \\(P(${quer(A)})\\).`], [q2, 'Das ist nur der zweite Ast.']], loesung: `\\(${z(1 - pA)} \\cdot ${z(q2)} = ${z(pf.nab)}\\)` }),
        sPB(sz, w),
        P({ id: 'gegen', titel: 'Gegenereignis', frage: `Wie wahrscheinlich ist es, dass \\(${B}\\) nicht eintritt?`, label: `P(${quer(B)}) =`, soll: w.pnB, tipps: ['Gegenereignis: 1 minus die Wahrscheinlichkeit von eben.', `\\(1 - ${z(w.pB)}\\)`], falsch: [[pf.nanb, 'Es gibt noch einen zweiten Pfad ohne dieses Ergebnis.'], [1 - q1, 'Das ist nur ein Ast.']], loesung: `\\(1 - ${z(w.pB)} = ${z(w.pnB)}\\)` }),
      ], text, start);
    }
    const start = { pA: true, npA: false, q1: true, nq1: false, q2: false, nq2: false };
    return mitBaum(sz, w, [
      P({ id: 'q2', titel: 'Rückwärts zum Ast', frage: `Bestimme \\(P_{${quer(A)}}(${B})\\) (vier Nachkommastellen).`, label: `P_{${quer(A)}}(${B}) =`, soll: q2, tipps: [`Totale Wahrscheinlichkeit: \\(P(${B}) = P(${A}) \\cdot P_{${A}}(${B}) + P(${quer(A)}) \\cdot x\\)`, `\\(${z(w.pB)} = ${z(pf.ab)} + ${z(1 - pA)} \\cdot x\\)`], falsch: [[w.pB - pf.ab, `Das ist der ganze Pfad. Noch durch \\(P(${quer(A)})\\) teilen.`], [(w.pB - q1) / (1 - pA), 'Zieh den ganzen Pfad ab, nicht nur den zweiten Ast.']], loesung: `\\(x = \\dfrac{${z(w.pB)} - ${z(pf.ab)}}{${z(1 - pA)}} = ${z(q2)}\\)` }),
      P({ id: 'nanb', titel: 'Weder noch', frage: `Wie wahrscheinlich tritt weder \\(${A}\\) noch \\(${B}\\) ein?`, label: `P(${quer(A)} \\cap ${quer(B)}) =`, soll: pf.nanb, tipps: ['Gesucht ist der Pfad ganz unten im Baum.', `\\(${z(1 - pA)} \\cdot ${z(1 - q2)}\\)`], falsch: [[w.pnB, `Das ist \\(P(${quer(B)})\\), beide Pfade zusammen.`], [1 - w.pB - pA, 'Zeichne den Pfad und multipliziere entlang.']], loesung: `\\(${z(1 - pA)} \\cdot ${z(1 - q2)} = ${z(pf.nanb)}\\)` }),
    ], `${sz.kopf} Es gilt \\(P(${A}) = ${z(pA)}\\), \\(P_{${A}}(${B}) = ${z(q1)}\\) und \\(P(${B}) = ${z(w.pB)}\\).`, start);
  },

  umkehrung(stufe) {
    if (stufe === 'schwer') {
      const [a, d] = [wahl([[0.5, 0.3, 0.2], [0.4, 0.4, 0.2], [0.6, 0.3, 0.1], [0.2, 0.3, 0.5]]), wahl([[0.02, 0.04, 0.05], [0.01, 0.03, 0.05], [0.05, 0.02, 0.1], [0.04, 0.05, 0.02]])];
      const pD = r4(a[0] * d[0] + a[1] * d[1] + a[2] * d[2]);
      const i = wahl([0, 1, 2]), PD = (a[i] * d[i]) / pD;
      const text = `Drei Maschinen stellen dieselben Teile her. \\(M_1\\) liefert ${prz(a[0])}, \\(M_2\\) ${prz(a[1])} und \\(M_3\\) ${prz(a[2])} der Produktion. Defekt (\\(D\\)) sind bei \\(M_1\\) ${prz(d[0])}, bei \\(M_2\\) ${prz(d[1])} und bei \\(M_3\\) ${prz(d[2])} der Teile.`;
      return folge({ text, grafik: dreiBaum(a, d, false), grafikNach: () => dreiBaum(a, d, true), schritte: [
        P({ id: 'pd', titel: 'Ausschuss insgesamt', frage: 'Wie wahrscheinlich ist ein zufällig gewähltes Teil defekt?', label: 'P(D) =', soll: pD, tipps: ['Drei Pfade führen zu „defekt“.', `\\(${a.map((x, j) => `${z(x)} \\cdot ${z(d[j])}`).join(' + ')}\\)`], falsch: [[(d[0] + d[1] + d[2]) / 3, 'Die Maschinen liefern verschieden viel. Gewichte mit den Anteilen.'], [d[0] + d[1] + d[2], 'Erst entlang jedes Pfads multiplizieren.']], loesung: `\\(P(D) = ${a.map((x, j) => `${z(x)} \\cdot ${z(d[j])}`).join(' + ')} = ${z(pD)}\\)` }),
        P({ id: 'herkunft', titel: 'Woher kommt das Teil?', frage: `Ein Teil ist defekt. Wie wahrscheinlich stammt es von \\(M_${i + 1}\\)? (vier Nachkommastellen)`, label: `P_D(M_${i + 1}) \\approx`, soll: PD, tipps: ['Der passende Pfad geteilt durch alle Pfade zu „defekt“.', `\\(\\dfrac{${z(a[i])} \\cdot ${z(d[i])}}{${z(pD)}}\\)`], falsch: [[d[i], 'Das ist die Ausschussquote dieser Maschine. Gefragt ist umgekehrt.'], [a[i], 'Das gilt für irgendein Teil. Hier ist bekannt, dass es defekt ist.'], [a[i] * d[i], 'Noch durch \\(P(D)\\) teilen.']], loesung: `\\(\\dfrac{${z(r4(a[i] * d[i]))}}{${z(pD)}} ${gl(PD)}\\)` }),
      ] });
    }
    const sz = wahl(SZENEN);
    if (stufe === 'mittel') {
      const w = leicht();
      return mitBaum(sz, w, [sPB(sz, w), sBayes(sz, w)], gegeben(sz, w), ALLES);
    }
    // leicht: Pfadwerte stehen schon am Baum
    const w = werte(wahl([0.2, 0.4, 0.5, 0.6]), wahl([0.5, 0.6, 0.8, 0.9]), wahl([0.1, 0.2, 0.3, 0.4]));
    return mitBaum(sz, w, [
      { ...sPB(sz, w), tipps: ['Addiere die Pfadwahrscheinlichkeiten aller Pfade, die zum Ereignis führen.', `\\(${z(w.pf.ab)} + ${z(w.pf.nab)}\\)`] },
      sBayes(sz, w),
    ], `${sz.kopf} Im Baum stehen rechts die fertigen Pfadwahrscheinlichkeiten.`, { ...ALLES, pfade: true });
  },

  test(stufe) {
    const sz = wahl([SZENEN[0], SZENEN[1]]), A = sz.A, B = sz.B;
    if (stufe === 'leicht') {
      const { w, ab, nab, text } = haeufig(sz);
      return mitBaum(sz, w, [
        zahl({ id: 'anz', titel: 'Häufigkeiten', frage: `In wie vielen Fällen tritt \\(${B}\\) ein, mit \\(${A}\\) und ohne \\(${A}\\)?`, felder: [{ label: `${A} \\cap ${B}:`, soll: ab }, { label: `${quer(A)} \\cap ${B}:`, soll: nab }], tol: 0.5, tipps: ['Zuerst die 10 000 Fälle auf die erste Stufe aufteilen.', `\\(10\\,000 \\cdot ${z(w.pA)}\\) Fälle mit \\(${A}\\). Davon der Anteil \\(${z(w.q1)}\\).`], falsch: [[[nab, ab], 'Die beiden Felder sind vertauscht.']], loesung: `\\(${A} \\cap ${B}\\): ${ab}, \\(${quer(A)} \\cap ${B}\\): ${nab}` }),
        P({ id: 'anteil', titel: 'Anteil', frage: `Man weiß, dass ${sz.wennB}. Wie groß ist die Wahrscheinlichkeit, dass ${sz.dassA}? (vier Nachkommastellen)`, label: `P_{${B}}(${A}) \\approx`, soll: ab / (ab + nab), tipps: [`Nur die Fälle mit \\(${B}\\) zählen.`, `\\(\\dfrac{${ab}}{${ab} + ${nab}}\\)`], falsch: [[w.q1, 'Das ist die Umkehrung.'], [ab / 10000, 'Teile nur durch die Fälle, die zur Bedingung gehören.']], loesung: `\\(\\dfrac{${ab}}{${ab + nab}} ${gl(ab / (ab + nab))}\\)` }),
      ], text, ALLES);
    }
    const w = selten();
    if (stufe === 'mittel') return mitBaum(sz, w, [sBayes(sz, w), sNeg(sz, w)], gegeben(sz, w), ALLES);
    const zwei = (w.pA * w.q1 ** 2) / (w.pA * w.q1 ** 2 + (1 - w.pA) * w.q2 ** 2);
    return mitBaum(sz, w, [sBayes(sz, w), sNeg(sz, w),
      P({ id: 'zwei', titel: 'Zweite Prüfung', frage: `Derselbe Fall wird unabhängig noch einmal geprüft, wieder mit dem Ergebnis \\(${B}\\). Wie wahrscheinlich ist jetzt, dass ${sz.dassA}? (vier Nachkommastellen)`, label: 'P \\approx', soll: zwei, tipps: [`Entlang jedes Pfads kommt der zweite Ast zu \\(${B}\\) dazu.`, `\\(\\dfrac{${z(w.pA)} \\cdot ${z(w.q1)}^2}{${z(w.pA)} \\cdot ${z(w.q1)}^2 + ${z(1 - w.pA)} \\cdot ${z(w.q2)}^2}\\)`], falsch: [[w.PAB ** 2, 'Stelle den Baum mit drei Stufen neu auf. Die Werte von eben darf man nicht einfach multiplizieren.'], [w.PAB, 'Die zweite Prüfung liefert zusätzliche Information.']], loesung: `\\(P ${gl(zwei)}\\)` }),
    ], gegeben(sz, w), ALLES);
  },
};

export const arten = [
  { id: 'pfad', titel: 'Baum vervollständigen und Pfadregeln' },
  { id: 'umkehrung', titel: 'Totale Wahrscheinlichkeit und Umkehrung' },
  { id: 'test', titel: 'Tests und negative Ergebnisse' },
];
export function neueAufgabe(stufe, art) {
  return (ART[art] || ART[wahl(Object.keys(ART))])(stufe);
}
