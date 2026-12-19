// Trainer: Baumdiagramm mit bedingten Wahrscheinlichkeiten (Pfadregeln, totale Wahrscheinlichkeit, Umkehrung)
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Baumdiagramm mit Bedingung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { kopf: 'Bei einer Reihenuntersuchung wird getestet, ob eine Person erkrankt ist (\\(K\\)) und ob der Test positiv ausfällt (\\(T\\)).', A: 'K', B: 'T', dassA: 'die Person erkrankt ist', dassNA: 'die Person gesund ist', dassB: 'der Test positiv ausfällt', wennB: 'der Test positiv ausgefallen ist', wennNB: 'der Test negativ ausgefallen ist' },
  { kopf: 'Eine Maschine produziert Bauteile, von denen manche defekt sind (\\(D\\)). Eine Prüfung schlägt bei einem Teil Alarm (\\(A\\)).', A: 'D', B: 'A', dassA: 'das Bauteil defekt ist', dassNA: 'das Bauteil in Ordnung ist', dassB: 'die Prüfung Alarm schlägt', wennB: 'die Prüfung Alarm geschlagen hat', wennNB: 'die Prüfung keinen Alarm geschlagen hat' },
  { kopf: 'In einer Klasse wird erfasst, wer im Sportverein ist (\\(S\\)) und wer mit dem Rad zur Schule fährt (\\(R\\)).', A: 'S', B: 'R', dassA: 'das Kind im Sportverein ist', dassNA: 'das Kind nicht im Sportverein ist', dassB: 'das Kind mit dem Rad kommt', wennB: 'das Kind mit dem Rad gekommen ist', wennNB: 'das Kind nicht mit dem Rad gekommen ist' },
  { kopf: 'Ein Online-Shop erfasst, ob Kunden den Newsletter abonniert haben (\\(N\\)) und ob sie etwas kaufen (\\(K\\)).', A: 'N', B: 'K', dassA: 'der Kunde den Newsletter abonniert hat', dassNA: 'der Kunde den Newsletter nicht abonniert hat', dassB: 'der Kunde etwas kauft', wennB: 'der Kunde etwas gekauft hat', wennNB: 'der Kunde nichts gekauft hat' },
];
const z = (v) => String(+(+v).toFixed(4)).replace('.', '{,}');
const r4 = (v) => Math.round(v * 1e6) / 1e6;
const quer = (x) => `\\overline{${x}}`;
const TOL = 6e-4;
// typische Fehlwerte, die der richtigen Lösung nicht entsprechen dürfen
const ohne = (soll, liste) => liste.filter((f) => f.werte.some((v, i) => Math.abs(v - soll[i]) > 2 * TOL));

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

function neueAufgabeStufe(stufe) {
  const sz = wahl(SZENEN), A = sz.A, B = sz.B;
  const schwer = stufe === 'schwer';
  const pA = schwer ? wahl([0.01, 0.02, 0.05, 0.1]) : wahl([0.1, 0.2, 0.25, 0.3, 0.4, 0.6]);
  const q1 = schwer ? wahl([0.9, 0.95, 0.98, 0.99]) : wahl([0.5, 0.6, 0.7, 0.8, 0.9]);
  let q2 = schwer ? wahl([0.02, 0.05, 0.1]) : wahl([0.1, 0.2, 0.3, 0.4]);
  if (stufe === 'leicht' && q2 === q1) q2 = 0.1;
  const pf = { ab: r4(pA * q1), anb: r4(pA * (1 - q1)), nab: r4((1 - pA) * q2), nanb: r4((1 - pA) * (1 - q2)) };
  const pB = r4(pf.ab + pf.nab), pnB = r4(1 - pB);
  const w = { pA, q1, q2, pf };
  const PAB = pf.ab / pB, PnAnB = pf.nanb / pnB;
  const gleich = (x, y) => `${Math.abs(x - Math.round(x * 1e4) / 1e4) < 1e-9 ? '=' : '\\approx'} ${z(y)}`;
  const text = `${sz.kopf} Es gilt \\(P(${A}) = ${z(pA)}\\), \\(P_{${A}}(${B}) = ${z(q1)}\\) und \\(P_{${quer(A)}}(${B}) = ${z(q2)}\\).`;
  const alles = { pA: true, npA: true, q1: true, nq1: true, q2: true, nq2: true };
  const start = { pA: true, npA: false, q1: true, nq1: false, q2: true, nq2: false };
  const schritte = [];

  if (stufe === 'leicht') {
    schritte.push(zahlSchritt({ id: 'aeste', titel: 'Fehlende Äste', frage: 'Ergänze die fehlenden Wahrscheinlichkeiten im Baum.', felder: [{ label: `P(${quer(A)}) =`, soll: 1 - pA }, { label: `P_{${A}}(${quer(B)}) =`, soll: 1 - q1 }, { label: `P_{${quer(A)}}(${quer(B)}) =`, soll: 1 - q2 }], tipps: ['Die Wahrscheinlichkeiten an den Ästen einer Verzweigung ergeben zusammen 1.', `Jede Verzweigung einzeln: bekannter Ast plus gesuchter Ast ergibt 1, z. B. \\(${z(pA)} + P(${quer(A)}) = 1\\).`], loesung: `\\(P(${quer(A)}) = ${z(1 - pA)}\\), \\(P_{${A}}(${quer(B)}) = ${z(1 - q1)}\\), \\(P_{${quer(A)}}(${quer(B)}) = ${z(1 - q2)}\\)`, tol: TOL,
      falsch: ohne([1 - pA, 1 - q1, 1 - q2], [
        { werte: [1 - pA, q1, q2], hinweis: `Das sind die Äste daneben (\\(P_{${A}}(${B})\\) und \\(P_{${quer(A)}}(${B})\\)). Gesucht sind die Gegenäste: jeweils 1 minus den Ast, der in derselben Verzweigung steht.` },
        { werte: [1 - pA, 1 - q1, 1 - q1], hinweis: `Jede Verzweigung hat ihre eigenen Zahlen: für den unteren Ast von \\(${quer(A)}\\) rechnest du \\(1 - P_{${quer(A)}}(${B})\\), nicht mit dem oberen Ast.` },
        { werte: [1 - pA, 1 - q2, 1 - q2], hinweis: `Jede Verzweigung hat ihre eigenen Zahlen: für den unteren Ast von \\(${A}\\) rechnest du \\(1 - P_{${A}}(${B})\\), nicht mit dem anderen Ast.` },
        { werte: [pA, 1 - q1, 1 - q2], hinweis: `Das ist \\(P(${A})\\) selbst. Gesucht ist \\(P(${quer(A)}) = 1 - P(${A})\\).` },
      ]) }));
    schritte.push(zahlSchritt({ id: 'pfad', titel: '1. Pfadregel', frage: `Wie wahrscheinlich ist es, dass ${sz.dassA} und ${sz.dassB}?`, felder: [{ label: `P(${A} \\cap ${B}) =`, soll: pf.ab }], tipps: ['Entlang des Pfades multiplizieren.', `\\(${z(pA)} \\cdot ${z(q1)}\\)`], loesung: `\\(${z(pA)} \\cdot ${z(q1)} = ${z(pf.ab)}\\)`, tol: TOL, falsch: ohne([pf.ab], [{ werte: [pA], hinweis: 'Das ist nur der erste Ast. Noch mit dem zweiten Ast multiplizieren.' }, { werte: [q1], hinweis: 'Das ist nur der zweite Ast. Der ganze Pfad: erster Ast mal zweiter Ast.' }, { werte: [pA + q1], hinweis: 'Entlang eines Pfades wird multipliziert, nicht addiert. (Addiert werden verschiedene Pfade.)' }, { werte: [pf.anb], hinweis: `Das ist der Pfad zu \\(${A} \\cap ${quer(B)}\\). Gesucht ist der Pfad über \\(${A}\\) zu \\(${B}\\).` }, { werte: [pf.nab], hinweis: `Das ist der Pfad über \\(${quer(A)}\\). Gesucht ist der Pfad über \\(${A}\\) zu \\(${B}\\).` }]) }));
    schritte.push(zahlSchritt({ id: 'pb', titel: '2. Pfadregel', frage: `Wie wahrscheinlich ist es insgesamt, dass ${sz.dassB}?`, felder: [{ label: `P(${B}) =`, soll: pB }], tipps: [`Zwei Pfade führen zu \\(${B}\\): über \\(${A}\\) und über \\(${quer(A)}\\). Die Pfade addieren.`, `Der erste Pfad ist \\(${z(pf.ab)}\\). Berechne den zweiten über \\(${quer(A)}\\): \\(${z(1 - pA)} \\cdot ${z(q2)}\\), und addiere beide.`], loesung: `\\(${z(pf.ab)} + ${z(pf.nab)} = ${z(pB)}\\)`, tol: TOL, falsch: ohne([pB], [{ werte: [pf.ab], hinweis: `Es gibt noch einen zweiten Pfad zu \\(${B}\\): über \\(${quer(A)}\\).` }, { werte: [pf.ab * pf.nab], hinweis: 'Verschiedene Pfade werden addiert, nicht multipliziert.' }, { werte: [q1 + q2], hinweis: 'Erst die Äste jedes Pfades multiplizieren, dann die Pfade addieren.' }, { werte: [pf.nab], hinweis: `Das ist nur der Pfad über \\(${quer(A)}\\). Der Pfad über \\(${A}\\) (${z(pf.ab)}) gehört auch dazu.` }, { werte: [1 - pB], hinweis: `Das ist \\(P(${quer(B)})\\), die Gegenwahrscheinlichkeit. Gesucht ist \\(P(${B})\\).` }]) }));
    return folge({ text, grafik: baum(sz, w, start), schritte, // Pfadwahrscheinlichkeiten erst zeigen, wenn sie erfragt und beantwortet sind (nach „pfad“ nur P(A∩B), die Summe für P(B) erst danach)
    grafikNach: (sid) => baum(sz, w, sid === 'aeste' ? { ...alles } : sid === 'pfad' ? { ...alles, pfade: ['ab'] } : { ...alles, pfade: true }) });
  }

  const grafik = baum(sz, w, alles);
  schritte.push(zahlSchritt({ id: 'pb', titel: 'Totale Wahrscheinlichkeit', frage: `Wie wahrscheinlich ist es insgesamt, dass ${sz.dassB}?`, felder: [{ label: `P(${B}) =`, soll: pB }], tipps: [`Beide Pfade zu \\(${B}\\) berechnen und addieren: \\(P(${A}) \\cdot P_{${A}}(${B}) + P(${quer(A)}) \\cdot P_{${quer(A)}}(${B})\\)`, `Pfad über \\(${A}\\): \\(${z(pA)} \\cdot ${z(q1)}\\). Pfad über \\(${quer(A)}\\): \\(${z(1 - pA)} \\cdot ${z(q2)}\\). Beide addieren.`], loesung: `\\(${z(pA)} \\cdot ${z(q1)} + ${z(1 - pA)} \\cdot ${z(q2)} = ${z(pf.ab)} + ${z(pf.nab)} = ${z(pB)}\\)`, tol: TOL, falsch: ohne([pB], [{ werte: [pf.ab], hinweis: `Es gibt noch einen zweiten Pfad zu \\(${B}\\): über \\(${quer(A)}\\).` }, { werte: [q1 + q2], hinweis: 'Erst die Äste jedes Pfades multiplizieren, dann die Pfade addieren.' }, { werte: [pf.ab * pf.nab], hinweis: 'Verschiedene Pfade werden addiert, nicht multipliziert.' }, { werte: [pf.nab], hinweis: `Das ist nur der Pfad über \\(${quer(A)}\\). Der Pfad über \\(${A}\\) gehört auch dazu.` }, { werte: [(q1 + q2) / 2], hinweis: 'Die beiden Pfade sind nicht gleich wahrscheinlich: Jeder Pfad wird mit der Wahrscheinlichkeit seines Anfangsastes gewichtet, dann addiert.' }, { werte: [1 - pB], hinweis: `Das ist \\(P(${quer(B)})\\), die Gegenwahrscheinlichkeit. Gesucht ist \\(P(${B})\\).` }]) }));
  schritte.push(zahlSchritt({ id: 'bayes', titel: 'Umkehrung', frage: `Man weiß, dass ${sz.wennB}. Wie wahrscheinlich ist es, dass ${sz.dassA}?`, felder: [{ label: `P_{${B}}(${A}) \\approx`, soll: PAB }], tipps: [`\\(P_{${B}}(${A}) = \\frac{P(${A} \\cap ${B})}{P(${B})}\\)`, `\\(\\frac{${z(pf.ab)}}{${z(pB)}}\\)`], loesung: `\\(P_{${B}}(${A}) = \\frac{${z(pf.ab)}}{${z(pB)}} ${gleich(PAB, PAB)}\\)`, tol: TOL, falsch: ohne([PAB], [{ werte: [q1], hinweis: `Das ist \\(P_{${A}}(${B})\\) – gesucht ist die Umkehrung: Bedingung ist \\(${B}\\).` }, { werte: [pf.ab], hinweis: `Noch durch \\(P(${B})\\) teilen.` }, { werte: [pA], hinweis: `Das ist \\(P(${A})\\) ohne Zusatzwissen. Hier ist bekannt, dass \\(${B}\\) eingetreten ist – nur die Pfade zu \\(${B}\\) zählen.` }, { werte: [1 - PAB], hinweis: `Das ist \\(P_{${B}}(${quer(A)})\\), die Gegenwahrscheinlichkeit. Gesucht ist \\(P_{${B}}(${A})\\).` }, { werte: [pf.ab / (pf.ab + pf.anb)], hinweis: `Im Nenner steht \\(P(${B})\\), also beide Pfade zu \\(${B}\\) (über \\(${A}\\) und über \\(${quer(A)}\\)).` }, { werte: [pf.ab / pnB], hinweis: `Im Nenner steht \\(P(${B})\\) (alle Pfade, die zu \\(${B}\\) führen), nicht \\(P(${quer(B)})\\).` }]) }));
  if (schwer) schritte.push(zahlSchritt({ id: 'neg', titel: 'Negatives Ergebnis', frage: `Man weiß, dass ${sz.wennNB}. Wie wahrscheinlich ist es, dass ${sz.dassNA}?`, felder: [{ label: `P_{${quer(B)}}(${quer(A)}) \\approx`, soll: PnAnB }], tipps: [`Bedingung ist „${quer(B)}“: Nur die Pfade zu \\(${quer(B)}\\) zählen. \\(P_{${quer(B)}}(${quer(A)}) = \\frac{P(${quer(A)} \\cap ${quer(B)})}{P(${quer(B)})}\\)`, `\\(\\frac{${z(pf.nanb)}}{${z(pnB)}}\\) – der Nenner ist \\(1 - P(${B}) = ${z(pnB)}\\).`], loesung: `\\(\\frac{${z(pf.nanb)}}{${z(pnB)}} ${gleich(PnAnB, PnAnB)}\\)`, tol: TOL,
    falsch: ohne([PnAnB], [{ werte: [1 - q2], hinweis: `Das ist \\(P_{${quer(A)}}(${quer(B)})\\) – Bedingung und Ergebnis sind vertauscht. Bedingt ist hier \\(${quer(B)}\\).` }, { werte: [pf.nanb], hinweis: `Noch durch \\(P(${quer(B)})\\) teilen.` }, { werte: [1 - PnAnB], hinweis: `Das ist \\(P_{${quer(B)}}(${A})\\), die Gegenwahrscheinlichkeit. Gesucht ist die Wahrscheinlichkeit für \\(${quer(A)}\\).` }, { werte: [1 - pA], hinweis: `Das ist \\(P(${quer(A)})\\) ohne Zusatzwissen. Mit der Information \\(${quer(B)}\\) ändert sich die Wahrscheinlichkeit.` }, { werte: [pf.nanb / pB], hinweis: `Im Nenner steht \\(P(${quer(B)})\\), nicht \\(P(${B})\\).` }]) }));
  return folge({ text, grafik, schritte, grafikNach: () => baum(sz, w, { ...alles, pfade: true }) });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'pfad', titel: 'Baum vervollständigen und Pfadregeln' },
  { id: 'umkehrung', titel: 'Totale Wahrscheinlichkeit und Umkehrung' },
  { id: 'test', titel: 'Tests und negative Ergebnisse' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { pfad: 'leicht', umkehrung: 'mittel', test: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
