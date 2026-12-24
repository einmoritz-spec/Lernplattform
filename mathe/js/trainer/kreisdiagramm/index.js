// Trainer: Kreisdiagramm – Anteile, Winkel, Anzahlen
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { S, nz, dk, pz, gl } from '../diagramme/teile.js';
import { kreis } from '../diagramme/bild.js';

export const titel = 'Kreisdiagramm';
export const stufen = ['leicht', 'mittel', 'schwer'];
const THEMEN = [
  { th: 'Lieblingsfächern', kat: ['Sport', 'Mathe', 'Kunst', 'Musik'], was: 'Kinder' },
  { th: 'Haustieren', kat: ['Hund', 'Katze', 'Fisch', 'kein Tier'], was: 'Kinder' },
  { th: 'Schulwegen', kat: ['Bus', 'Rad', 'zu Fuß', 'Auto'], was: 'Kinder' },
  { th: 'Eissorten', kat: ['Vanille', 'Schoko', 'Erdbeere', 'Zitrone'], was: 'Gäste' },
  { th: 'Sportarten', kat: ['Fußball', 'Turnen', 'Tanzen', 'Judo'], was: 'Kinder' },
];
const grad = (label, soll) => ({ label, soll, nach: '^\\circ' });
const proz = (label, soll) => ({ label, soll, typ: 'p', nach: '\\%' });
const anz = (label, soll) => ({ label, soll, typ: 'anzahl' });
// n Winkel in Vielfachen von schritt, Summe 360, jeder mindestens min
function teilung(n, schritt, min) {
  let w;
  do { w = Array.from({ length: n - 1 }, () => schritt * zufall(Math.ceil(min / schritt), Math.floor(200 / schritt))); w.push(360 - w.reduce((a, b) => a + b, 0)); } while (w[n - 1] < min || w[n - 1] > 200 || new Set(w).size < n);
  return w;
}
const bild = (kat, winkel, texte) => kreis({ teile: winkel.map((w, i) => ({ winkel: w, name: kat[i], text: texte[i] })), label: `Kreisdiagramm mit ${kat.length} Ausschnitten` });

function prozentAufgabe(stufe) {
  const t = wahl(THEMEN);
  if (stufe === 'leicht') {
    const p = 10 * zufall(1, 9), a = t.kat[zufall(0, 3)];
    return folge({ text: `In einer Umfrage zu ${t.th} entfallen ${p} % der Stimmen auf „${a}“. Das soll in ein Kreisdiagramm.`, tex: '\\text{ganzer Kreis: } 360^\\circ \\mathrel{\\widehat{=}} 100\\,\\%', schritte: [
      S({ id: 'e', titel: '10 Prozent', frage: 'Wie viel Grad gehören zu 10 %?', felder: [grad('10\\,\\% \\mathrel{\\widehat{=}}', 36)], tipps: ['10 % ist der zehnte Teil des Kreises.'], loesung: '\\(360^\\circ : 10 = 36^\\circ\\)' }),
      S({ id: 'w', titel: 'Winkel', frage: `Wie groß ist der Winkel für „${a}“?`, felder: [grad('\\alpha =', 3.6 * p)], tipps: [`Wie oft stecken 10 % in ${p} %?`], loesung: `\\(${p / 10} \\cdot 36^\\circ = ${nz(3.6 * p)}^\\circ\\)`, falsch: [{ wert: p, hinweis: 'Prozent und Grad sind nicht dasselbe: 100 % sind 360°.' }] }),
    ] });
  }
  if (stufe === 'mittel') {
    let p;
    do { p = [5 * zufall(2, 9), 5 * zufall(2, 9), 5 * zufall(2, 9)]; p.push(100 - p[0] - p[1] - p[2]); } while (p[3] < 10 || new Set(p).size < 4);
    const w = p.map((x) => (360 * x) / 100);
    return folge({ text: `Ergebnis einer Umfrage zu ${t.th}: „${t.kat[0]}“ ${p[0]} %, „${t.kat[1]}“ ${p[1]} %, „${t.kat[2]}“ ${p[2]} %, der Rest „${t.kat[3]}“. Zeichne ein Kreisdiagramm.`, schritte: [
      S({ id: 'rest', titel: 'Rest', frage: `Wie viel Prozent entfallen auf „${t.kat[3]}“?`, felder: [proz('p =', p[3])], tipps: ['Alle Anteile zusammen ergeben 100 %.'], loesung: `\\(100\\,\\% - ${p[0]}\\,\\% - ${p[1]}\\,\\% - ${p[2]}\\,\\% = ${p[3]}\\,\\%\\)` }),
      S({ id: 'w', titel: 'Winkel', frage: `Wie groß sind die Winkel für „${t.kat[0]}“ und „${t.kat[1]}“?`, felder: [grad(`\\text{${t.kat[0]}:}`, w[0]), grad(`\\text{${t.kat[1]}:}`, w[1])], tipps: ['1 % entspricht 3,6°.'], loesung: `\\(${p[0]} \\cdot 3{,}6^\\circ = ${nz(w[0])}^\\circ,\\quad ${p[1]} \\cdot 3{,}6^\\circ = ${nz(w[1])}^\\circ\\)` }),
      S({ id: 'w4', titel: 'Letzter Ausschnitt', frage: `Wie groß ist der Winkel für „${t.kat[3]}“?`, felder: [grad('\\delta =', w[3])], tipps: ['Rechne aus dem Prozentwert oder ziehe die anderen Winkel von 360° ab.'], loesung: `\\(${p[3]} \\cdot 3{,}6^\\circ = ${nz(w[3])}^\\circ\\)` }),
    ] });
  }
  const w = teilung(4, 9, 36), k = zufall(0, 2), frei = 3;
  return folge({ text: `Das Kreisdiagramm zeigt eine Umfrage zu ${t.th}. Zwei Winkel fehlen.${bild(t.kat, w, w.map((x, i) => (i === frei || i === k ? '?' : `${x}°`)))}Der Ausschnitt „${t.kat[k]}“ steht für ${dk(w[k] / 3.6)} %.`, schritte: [
    S({ id: 'w', titel: 'Aus Prozent', frage: `Wie groß ist der Winkel für „${t.kat[k]}“?`, felder: [grad('\\alpha =', w[k])], tipps: ['1 % entspricht 3,6°.'], loesung: `\\(${nz(w[k] / 3.6)} \\cdot 3{,}6^\\circ = ${w[k]}^\\circ\\)` }),
    S({ id: 'rest', titel: 'Fehlender Winkel', frage: `Wie groß ist der Winkel für „${t.kat[frei]}“?`, felder: [grad('\\delta =', w[frei])], tipps: ['Alle Winkel zusammen ergeben 360°.'], loesung: `\\(360^\\circ - ${w.slice(0, 3).map((x) => `${x}^\\circ`).join(' - ')} = ${w[frei]}^\\circ\\)` }),
    S({ id: 'p', titel: 'In Prozent', frage: `Wie viel Prozent sind das? Runde auf eine Nachkommastelle, falls nötig.`, felder: [proz('p =', w[frei] / 3.6)], tipps: ['Teile den Winkel durch 3,6°.'], loesung: `\\(${w[frei]}^\\circ : 3{,}6^\\circ ${gl(w[frei] / 3.6, 1)}\\,\\%\\)` }),
  ] });
}

function anzahlAufgabe(stufe) {
  const t = wahl(THEMEN), a = t.kat[0];
  if (stufe === 'leicht') {
    const N = wahl([12, 18, 24, 36, 45, 60, 72]), k = zufall(2, Math.floor(N / 2)), e = 360 / N;
    return folge({ text: `${N} ${t.was} wurden zu ${t.th} befragt. ${k} davon haben „${a}“ gewählt.`, schritte: [
      S({ id: 'e', titel: 'Eine Person', frage: 'Wie viel Grad bekommt eine Person im Kreisdiagramm?', felder: [grad('\\text{1 Person:}', e)], tipps: ['360° werden gerecht auf alle Personen verteilt.'], loesung: `\\(360^\\circ : ${N} = ${nz(e)}^\\circ\\)` }),
      S({ id: 'w', titel: 'Winkel', frage: `Wie groß ist der Ausschnitt für „${a}“?`, felder: [grad('\\alpha =', k * e)], tipps: [`${k} Personen bekommen ${k}-mal so viel wie eine.`], loesung: `\\(${k} \\cdot ${nz(e)}^\\circ = ${nz(k * e)}^\\circ\\)`, falsch: [{ wert: k, hinweis: 'Die Anzahl ist noch nicht der Winkel.' }] }),
    ] });
  }
  if (stufe === 'mittel') {
    const N = wahl([20, 30, 40, 50, 60]), k = zufall(3, N / 2 - 1), w = (360 * k) / N;
    return folge({ text: `${N} ${t.was} wurden zu ${t.th} befragt. ${k} davon haben „${a}“ gewählt.`, schritte: [
      S({ id: 'a', titel: 'Anteil', frage: 'Wie viel Prozent sind das? Runde auf eine Nachkommastelle, falls nötig.', felder: [proz('p =', (100 * k) / N)], tipps: ['Anteil = Anzahl durch Gesamtzahl.', `\\(\\frac{${k}}{${N}} \\cdot 100\\,\\%\\)`], loesung: `\\(\\frac{${k}}{${N}} ${pz(k / N)}\\)` }),
      S({ id: 'w', titel: 'Winkel', frage: 'Wie groß ist der Kreisausschnitt? Runde auf eine Nachkommastelle, falls nötig.', felder: [{ label: '\\alpha =', soll: w, typ: 'r', st: 1, nach: '^\\circ' }], tipps: ['Nimm den Anteil von 360°.', `\\(\\frac{${k}}{${N}} \\cdot 360^\\circ\\)`], loesung: `\\(\\frac{${k}}{${N}} \\cdot 360^\\circ ${gl(w, 1)}^\\circ\\)` }),
    ] });
  }
  const N = wahl([24, 36, 40, 45, 60, 72]);
  let z;
  do { z = [zufall(3, N / 2), zufall(3, N / 2), zufall(3, N / 2)]; z.push(N - z[0] - z[1] - z[2]); } while (z[3] < 3 || new Set(z).size < 4);
  const w = z.map((x) => (360 * x) / N);
  return folge({ text: `Eine Umfrage zu ${t.th}: „${t.kat[0]}“ ${z[0]}, „${t.kat[1]}“ ${z[1]}, „${t.kat[2]}“ ${z[2]}, „${t.kat[3]}“ ${z[3]} ${t.was}.`, schritte: [
    S({ id: 'n', titel: 'Gesamtzahl', frage: 'Wie viele Personen wurden befragt?', felder: [anz('n =', N)], tipps: ['Addiere alle Anzahlen.'], loesung: `\\(${z.join(' + ')} = ${N}\\)` }),
    S({ id: 'w', titel: 'Alle Winkel', frage: 'Berechne die vier Winkel. Runde auf eine Nachkommastelle, falls nötig.', felder: w.map((x, i) => ({ label: `\\text{${t.kat[i]}:}`, soll: x, typ: 'r', st: 1, nach: '^\\circ' })), tipps: [`Eine Person bekommt \\(360^\\circ : ${N}\\).`, 'Kontrolle: Alle Winkel zusammen ergeben 360°.'], loesung: w.map((x, i) => `${t.kat[i]}: \\(\\frac{${z[i]}}{${N}} \\cdot 360^\\circ ${gl(x, 1)}^\\circ\\)`).join('; ') }),
    S({ id: 'zus', titel: 'Zusammenfassen', frage: `Wie viel Prozent haben „${t.kat[0]}“ oder „${t.kat[1]}“ gewählt? Runde auf eine Nachkommastelle, falls nötig.`, felder: [proz('p =', (100 * (z[0] + z[1])) / N)], tipps: ['Addiere zuerst die beiden Anzahlen.'], loesung: `\\(\\frac{${z[0] + z[1]}}{${N}} ${pz((z[0] + z[1]) / N)}\\)` }),
  ] });
}

function rueckAufgabe(stufe) {
  const t = wahl(THEMEN), a = t.kat[0];
  if (stufe === 'leicht') {
    const [w, z, n] = wahl([[90, 1, 4], [180, 1, 2], [120, 1, 3], [72, 1, 5], [60, 1, 6], [36, 1, 10], [270, 3, 4], [45, 1, 8]]);
    const N = n * zufall(3, 12);
    return folge({ text: `Im Kreisdiagramm gehört zu „${a}“ ein Winkel von ${w}°.${bild([a, 'andere'], [w, 360 - w], [`${w}°`, ''])}Insgesamt wurden ${N} ${t.was} befragt.`, schritte: [
      S({ id: 'anteil', titel: 'Anteil', frage: 'Welcher Bruchteil des ganzen Kreises ist das?', felder: [{ label: '\\text{Anteil} =', soll: z / n, typ: 'w' }], tipps: ['Wie oft passt der Winkel in 360°?', `Kürze \\(\\frac{${w}}{360}\\).`], loesung: `\\(\\frac{${w}}{360} = \\frac{${z}}{${n}}\\)` }),
      S({ id: 'z', titel: 'Anzahl', frage: `Wie viele haben „${a}“ gewählt?`, felder: [anz('\\text{Anzahl} =', (N * z) / n)], tipps: [`Berechne \\(\\frac{${z}}{${n}}\\) von ${N}.`], loesung: `\\(\\frac{${z}}{${n}} \\cdot ${N} = ${(N * z) / n}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const N = wahl([40, 60, 72, 90, 120, 180]), k = zufall(4, Math.floor(N / 3)), w = (360 * k) / N;
    return folge({ text: `Im Kreisdiagramm zu ${t.th} hat „${a}“ einen Winkel von \\(${nz(w)}^\\circ\\). Insgesamt wurden ${N} ${t.was} befragt.`, schritte: [
      S({ id: 'p', titel: 'Anteil', frage: 'Wie viel Prozent sind das? Runde auf eine Nachkommastelle, falls nötig.', felder: [proz('p =', w / 3.6)], tipps: ['100 % entsprechen 360°.', 'Teile den Winkel durch 3,6°.'], loesung: `\\(${nz(w)}^\\circ : 3{,}6^\\circ ${gl(w / 3.6, 1)}\\,\\%\\)` }),
      S({ id: 'z', titel: 'Anzahl', frage: 'Wie viele Personen sind das?', felder: [anz('\\text{Anzahl} =', k)], tipps: [`\\(\\frac{${nz(w)}}{360} \\cdot ${N}\\)`], loesung: `\\(\\frac{${nz(w)}}{360} \\cdot ${N} = ${k}\\)` }),
      S({ id: 'r', titel: 'Rest', frage: 'Wie viel Grad bleiben für alle anderen Antworten zusammen?', felder: [grad('\\beta =', 360 - w)], tipps: ['Der Vollkreis hat 360°.'], loesung: `\\(360^\\circ - ${nz(w)}^\\circ = ${nz(360 - w)}^\\circ\\)` }),
    ] });
  }
  // aus einem bekannten Ausschnitt auf die Gesamtzahl schließen
  let w, N;
  do { w = teilung(3, 15, 45); N = wahl([48, 72, 96, 120, 144, 240]); } while (w.some((x) => (x * N) % 360));
  const z = w.map((x) => (x * N) / 360);
  return folge({ text: `Das Kreisdiagramm zeigt eine Umfrage zu ${t.th}.${bild(t.kat.slice(0, 3), w, [`${w[0]}°`, `${w[1]}°`, ''])}„${t.kat[0]}“ wurde ${z[0]}-mal gewählt.`, schritte: [
    S({ id: 'N', titel: 'Gesamtzahl', frage: 'Wie viele Personen wurden insgesamt befragt?', felder: [anz('n =', N)], tipps: [`Zu ${w[0]}° gehören ${z[0]} Personen. Was gehört dann zu 360°?`, `Eine Person bekommt \\(${w[0]}^\\circ : ${z[0]}\\).`], loesung: `\\(${w[0]}^\\circ : ${z[0]} = ${nz(w[0] / z[0])}^\\circ\\) pro Person, \\(360^\\circ : ${nz(w[0] / z[0])}^\\circ = ${N}\\)` }),
    S({ id: 'b', titel: 'Zweiter Ausschnitt', frage: `Wie viele haben „${t.kat[1]}“ gewählt?`, felder: [anz('\\text{Anzahl} =', z[1])], tipps: ['Nutze den Winkel pro Person.'], loesung: `\\(\\frac{${w[1]}}{360} \\cdot ${N} = ${z[1]}\\)` }),
    S({ id: 'c', titel: 'Dritter Ausschnitt', frage: `Wie viele haben „${t.kat[2]}“ gewählt?`, felder: [anz('\\text{Anzahl} =', z[2])], tipps: ['Gesamtzahl minus die beiden anderen.'], loesung: `\\(${N} - ${z[0]} - ${z[1]} = ${z[2]}\\)` }),
  ] });
}

const TYPEN = { prozent: prozentAufgabe, anzahl: anzahlAufgabe, rueckwaerts: rueckAufgabe };
export const arten = [
  { id: 'prozent', titel: 'Winkel aus Prozent' },
  { id: 'anzahl', titel: 'Winkel aus Anzahlen' },
  { id: 'rueckwaerts', titel: 'Aus dem Winkel zurückrechnen' },
];
export function neueAufgabe(stufe, art) {
  return (TYPEN[art] || TYPEN[wahl(arten).id])(stufe);
}
