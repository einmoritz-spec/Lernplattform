// Trainer: absolute und relative Häufigkeit, Gegenereignis, Vorhersagen (Klasse 7/8)

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { auswahlSchritt as A, folge } from '../funktionsklassen/gemeinsam.js';
import { S, nz, dk, gz, pz, gl } from '../diagramme/teile.js';

export const titel = 'Häufigkeiten und Wahrscheinlichkeit';
export const stufen = ['leicht', 'mittel', 'schwer'];

const VERSUCHE = [
  { was: 'Eine Reißzwecke wird geworfen', e: 'Spitze nach oben', p: [0.35, 0.4, 0.6, 0.65] },
  { was: 'Ein Kronkorken wird geworfen', e: 'Öffnung nach oben', p: [0.3, 0.45, 0.55] },
  { was: 'Ein Legostein wird geworfen', e: 'Noppen nach oben', p: [0.2, 0.25, 0.3] },
  { was: 'Eine Streichholzschachtel wird geworfen', e: 'auf der großen Fläche', p: [0.6, 0.65, 0.7] },
  { was: 'Ein Marmeladenbrot fällt vom Tisch (im Versuch mit einem Schaumstoffbrot)', e: 'beschmierte Seite unten', p: [0.5, 0.55, 0.6] },
];
const NAMEN = ['Aylin', 'Ben', 'Clara', 'Deniz', 'Emil', 'Frieda', 'Jakob', 'Nele'];
const anz = (label, soll) => ({ label, soll, typ: 'anzahl' });
const H = (label, soll) => ({ label, soll, typ: 'w' });
const absolut = (v, n) => Math.min(n - 2, Math.max(2, Math.round(n * wahl(v.p)) + zufall(-3, 3)));
const hFrage = (e) => `Berechne die relative Häufigkeit von „${e}“ als Dezimalzahl (drei Nachkommastellen) oder in Prozent (eine Nachkommastelle).`;
const hTipp = '\\(h = \\dfrac{\\text{absolute Häufigkeit}}{\\text{Anzahl der Versuche}}\\)';

function relativ(stufe) {
  if (stufe === 'schwer') {
    const [a, b] = mischen(NAMEN);
    let n1, n2, k1, k2;
    do { n1 = 5 * zufall(4, 8); n2 = 5 * zufall(10, 16); k1 = zufall(Math.round(n1 * 0.45), Math.round(n1 * 0.85)); k2 = zufall(Math.round(n2 * 0.45), Math.round(n2 * 0.85)); } while (Math.abs(k1 / n1 - k2 / n2) < 0.04 || (k1 > k2) === (k1 / n1 > k2 / n2));
    const h1 = k1 / n1, h2 = k2 / n2, besser = h1 > h2 ? 'a' : 'b';
    return folge({ text: `Beim Basketball trifft ${a} ${k1} von ${n1} Freiwürfen, ${b} trifft ${k2} von ${n2}.`, schritte: [
      S({ id: 'h', titel: 'Trefferquoten', frage: 'Berechne beide relativen Häufigkeiten in Prozent. Runde auf eine Nachkommastelle.', felder: [{ label: `\\text{${a}:}`, soll: 100 * h1, typ: 'p', nach: '\\%' }, { label: `\\text{${b}:}`, soll: 100 * h2, typ: 'p', nach: '\\%' }], tipps: [hTipp, 'Treffer durch Würfe, dann mal 100.'], loesung: `\\(\\frac{${k1}}{${n1}} ${pz(h1)},\\quad \\frac{${k2}}{${n2}} ${pz(h2)}\\)` }),
      A({ id: 'wer', titel: 'Vergleichen', frage: 'Wer wirft besser?', optionen: [{ id: 'a', text: a }, { id: 'b', text: b }], soll: besser, tipps: ['Vergleiche die relativen Häufigkeiten, nicht die Trefferzahlen.'], loesung: `${besser === 'a' ? a : b}, obwohl ${besser === 'a' ? b : a} öfter getroffen hat.` }),
      S({ id: 'zus', titel: 'Zusammen', frage: 'Wie groß ist die relative Häufigkeit für beide zusammen? Runde auf eine Nachkommastelle (Prozent).', felder: [{ label: 'h =', soll: (100 * (k1 + k2)) / (n1 + n2), typ: 'p', nach: '\\%' }], tipps: ['Addiere Treffer und Würfe getrennt.', `\\(\\frac{${k1} + ${k2}}{${n1} + ${n2}}\\)`], loesung: `\\(\\frac{${k1 + k2}}{${n1 + n2}} ${pz((k1 + k2) / (n1 + n2))}\\)`, falsch: [{ wert: 50 * (h1 + h2), hinweis: 'Nicht die Quoten mitteln: Die Anzahl der Würfe ist verschieden.' }] }),
    ] });
  }
  const v = wahl(VERSUCHE);
  const n = wahl(stufe === 'leicht' ? [20, 25, 50, 100] : [80, 120, 150, 240, 300, 450]);
  const k = absolut(v, n), h = k / n;
  return folge({ text: `${v.was}. Bei ${n} Versuchen trat ${k}-mal „${v.e}“ ein.`, schritte: [
    S({ id: 'abs', titel: 'Gegenereignis', frage: `Wie oft trat „${v.e}“ nicht ein?`, felder: [anz('H(\\overline{E}) =', n - k)], tipps: ['Alle Versuche minus die Treffer.'], loesung: `\\(${n} - ${k} = ${n - k}\\)` }),
    S({ id: 'rel', titel: 'Relative Häufigkeit', frage: hFrage(v.e), felder: [H('h =', h)], tipps: [hTipp], loesung: `\\(h = \\dfrac{${k}}{${n}} ${gl(h)} ${pz(h)}\\)`, falsch: [{ wert: n / k, hinweis: 'Umgedreht: Treffer durch Versuche.' }, { wert: k / (n - k), hinweis: 'Teile durch alle Versuche, nicht durch die Fehlschläge.' }] }),
    S({ id: 'gegen', titel: 'Relative Häufigkeit des Gegenereignisses', frage: 'Wie groß ist die relative Häufigkeit des Gegenereignisses? Gleiche Rundung wie eben.', felder: [H('h(\\overline{E}) =', 1 - h)], tipps: ['\\(h(\\overline{E}) = 1 - h(E)\\)'], loesung: `\\(\\dfrac{${n - k}}{${n}} ${gl(1 - h)}\\)` }),
  ] });
}

function prognose(stufe) {
  const v = wahl(VERSUCHE);
  if (stufe === 'leicht') {
    const p = Math.round(100 * wahl(v.p)) + wahl([-5, 0, 5]), N = wahl([200, 300, 400, 500, 600, 1000]); // passend zum Versuch
    return folge({ text: `${v.was}. Aus langen Versuchsreihen weiß man: „${v.e}“ tritt mit einer relativen Häufigkeit von etwa ${p} % ein.`, schritte: [
      S({ id: 'prog', titel: 'Vorhersage', frage: `Wie oft erwartest du „${v.e}“ bei ${N} Versuchen?`, felder: [anz('\\text{Anzahl} \\approx', (p * N) / 100)], tipps: [`\\(${p}\\,\\%\\) von ${N} berechnen.`], loesung: `\\(${nz(p / 100)} \\cdot ${N} = ${(p * N) / 100}\\)` }),
      S({ id: 'nicht', titel: 'Gegenereignis', frage: `Und wie oft erwartest du das Gegenteil?`, felder: [anz('\\text{Anzahl} \\approx', N - (p * N) / 100)], tipps: ['Alle Versuche minus die erwarteten Treffer.'], loesung: `\\(${N} - ${(p * N) / 100} = ${N - (p * N) / 100}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const n = wahl([50, 80, 120, 200, 250]), k = absolut(v, n), f = wahl([4, 5, 8, 10, 20]), N = n * f;
    return folge({ text: `${v.was}. Bei ${n} Versuchen trat ${k}-mal „${v.e}“ ein.`, schritte: [
      S({ id: 'rel', titel: 'Relative Häufigkeit', frage: hFrage(v.e), felder: [H('h =', k / n)], tipps: [hTipp], loesung: `\\(h = \\dfrac{${k}}{${n}} ${gl(k / n)}\\)` }),
      S({ id: 'prog', titel: 'Vorhersage', frage: `Schätze: Wie oft tritt „${v.e}“ bei ${gz(N).replace(/\\,/g, ' ')} Versuchen ein?`, felder: [anz('\\text{Anzahl} \\approx', k * f)], tipps: ['Die relative Häufigkeit ist ein Schätzwert für die Wahrscheinlichkeit.', `\\(h \\cdot ${N}\\)`], loesung: `\\(\\dfrac{${k}}{${n}} \\cdot ${N} = ${k * f}\\)` }),
    ] });
  }
  let n1, n2, k1, k2;
  do { n1 = 50 * zufall(1, 4); n2 = 50 * zufall(5, 12); k1 = absolut(v, n1); k2 = Math.round(n2 * wahl(v.p)) + zufall(-6, 6); } while ((10000 * (k1 + k2)) % (n1 + n2) !== 0 || Math.abs(k1 / n1 - k2 / n2) < 0.01);
  const h = (k1 + k2) / (n1 + n2), N = 10000, z = 100 * zufall(2, 9), noetig = Math.ceil(z / h - 1e-9);
  return folge({ text: `${v.was}. Gruppe A: ${k1}-mal „${v.e}“ bei ${n1} Versuchen. Gruppe B: ${k2}-mal bei ${n2} Versuchen.`, schritte: [
    S({ id: 'rel', titel: 'Bester Schätzwert', frage: 'Fasse beide Reihen zusammen: Welche relative Häufigkeit ergibt sich? Dezimalzahl mit mindestens drei Nachkommastellen oder Prozent.', felder: [H('h =', h)], tipps: ['Mehr Versuche geben einen besseren Schätzwert.', `\\(\\frac{${k1} + ${k2}}{${n1} + ${n2}}\\)`], loesung: `\\(h = \\dfrac{${k1 + k2}}{${n1 + n2}} ${gl(h, 4)}\\)`, falsch: [{ wert: (k1 / n1 + k2 / n2) / 2, hinweis: 'Nicht die beiden Quoten mitteln: Gruppe B hat viel öfter geworfen.' }] }),
    S({ id: 'prog', titel: 'Vorhersage', frage: `Wie oft erwartest du „${v.e}“ bei 10 000 Versuchen?`, felder: [anz('\\text{Anzahl} \\approx', h * N)], tipps: ['\\(h \\cdot N\\)'], loesung: `\\(${nz(h, 4)} \\cdot 10\\,000 = ${gz(Math.round(h * N))}\\)` }),
    S({ id: 'noetig', titel: 'Rückwärts', frage: `Wie viele Versuche braucht man ungefähr, um ${z}-mal „${v.e}“ zu erwarten? Runde auf eine ganze Zahl auf.`, felder: [{ label: 'N \\approx', soll: noetig, typ: 'z' }], tipps: ['Gesucht ist \\(N\\) mit \\(N \\cdot h = \\) gewünschte Anzahl.', `\\(N = ${z} : h\\)`], loesung: `\\(${z} : ${nz(h, 4)} ${gl(z / h, 2)}\\), also ${noetig} Versuche` }),
  ] });
}

const AUSSAGEN = [
  { r: 'Bei sehr vielen Versuchen stabilisiert sich die relative Häufigkeit in der Nähe eines festen Werts.', f: ['Nach vielen Treffern wird der nächste Treffer unwahrscheinlicher.', 'Bei 10 Versuchen ist die relative Häufigkeit genau die Wahrscheinlichkeit.'] },
  { r: 'Nach fünfmal „Kopf“ ist „Zahl“ beim nächsten Wurf genauso wahrscheinlich wie vorher.', f: ['Nach fünfmal „Kopf“ ist jetzt „Zahl“ fällig.', 'Nach fünfmal „Kopf“ bleibt die Münze eher bei „Kopf“.'] },
  { r: 'Eine längere Versuchsreihe liefert meist einen besseren Schätzwert als eine kurze.', f: ['Die kurze Reihe ist genauer, weil weniger Fehler passieren.', 'Beide Reihen liefern immer denselben Wert.'] },
];

function gesetz(stufe) {
  if (stufe === 'leicht') {
    const x = wahl(AUSSAGEN);
    const n = wahl([10, 20]), k = zufall(2, n - 2);
    return folge({ text: `${wahl(NAMEN)} wirft eine Münze ${n}-mal und erhält ${k}-mal „Kopf“.`, schritte: [
      S({ id: 'h', titel: 'Relative Häufigkeit', frage: 'Wie groß ist die relative Häufigkeit für „Kopf“? Gib einen Bruch oder Prozent an.', felder: [H('h =', k / n)], tipps: [hTipp], loesung: `\\(h = \\dfrac{${k}}{${n}} ${pz(k / n)}\\)` }),
      A({ id: 'gesetz', titel: 'Gesetz der großen Zahlen', frage: 'Welche Aussage stimmt?', optionen: mischen([{ id: 'r', text: x.r }, { id: 'a', text: x.f[0] }, { id: 'b', text: x.f[1] }]), soll: 'r', tipps: ['Der Zufall hat kein Gedächtnis. Erst viele Versuche gleichen sich aus.'], loesung: x.r }),
    ] });
  }
  if (stufe === 'mittel') {
    const v = wahl(VERSUCHE), p = wahl(v.p);
    const ns = [20, 200, 2000], ks = ns.map((n, i) => Math.round(n * p) + [wahl([-3, -2, 2, 3]), wahl([-7, -5, 5, 7]), wahl([-12, -8, 8, 12])][i]);
    const hs = ks.map((k, i) => k / ns[i]);
    return folge({ text: `${v.was}. Gezählt wurde „${v.e}“: nach ${ns[0]} Versuchen ${ks[0]}-mal, nach ${ns[1]} Versuchen ${ks[1]}-mal, nach ${ns[2]} Versuchen ${ks[2]}-mal.`, schritte: [
      S({ id: 'h', titel: 'Drei relative Häufigkeiten', frage: 'Berechne die drei relativen Häufigkeiten in Prozent. Runde auf eine Nachkommastelle.', felder: ns.map((n, i) => ({ label: `n = ${n}:`, soll: 100 * hs[i], typ: 'p', nach: '\\%' })), tipps: [hTipp], loesung: ns.map((n, i) => `\\(\\frac{${ks[i]}}{${n}} ${pz(hs[i])}\\)`).join(', ') }),
      A({ id: 'best', titel: 'Bester Schätzwert', frage: 'Welchen Wert nimmst du als Schätzung für die Wahrscheinlichkeit?', optionen: ns.map((n, i) => ({ id: String(i), text: `den Wert nach ${n} Versuchen` })), soll: '2', tipps: ['Wie verändert sich die relative Häufigkeit bei vielen Versuchen?'], loesung: 'den Wert nach 2000 Versuchen, denn er schwankt am wenigsten.' }),
    ] });
  }
  const n1 = 100, n2 = 10000, d1 = zufall(4, 9), d2 = 10 * zufall(4, 9), k1 = 50 + d1, k2 = 5000 + d2;
  return folge({ text: `Eine faire Münze wird simuliert. Nach ${n1} Würfen: ${k1}-mal „Kopf“. Nach 10 000 Würfen: ${gz(k2).replace(/\\,/g, ' ')}-mal „Kopf“.`, schritte: [
    S({ id: 'abw', titel: 'Absolute Abweichung', frage: 'Um wie viele Würfe weicht die Anzahl „Kopf“ jeweils von der Hälfte ab?', felder: [anz('n = 100:', d1), anz('n = 10\\,000:', d2)], tipps: ['Die Hälfte ist 50 beziehungsweise 5000.'], loesung: `${d1} und ${d2}` }),
    S({ id: 'rel', titel: 'Relative Abweichung', frage: 'Um wie viele Prozentpunkte weicht die relative Häufigkeit jeweils von 50 % ab?', felder: [{ label: 'n = 100:', soll: d1 }, { label: 'n = 10\\,000:', soll: d2 / 100 }], tipps: ['Teile die Abweichung durch die Anzahl der Würfe und rechne in Prozent um.'], loesung: `\\(\\frac{${d1}}{100} = ${d1}\\,\\%,\\quad \\frac{${d2}}{10\\,000} = ${nz(d2 / 100)}\\,\\%\\), also ${d1} und ${dk(d2 / 100)} Prozentpunkte` }),
    A({ id: 'folg', titel: 'Folgerung', frage: 'Was zeigt das?', optionen: mischen([{ id: 'r', text: 'Die relative Häufigkeit nähert sich 50 %, obwohl die absolute Abweichung wachsen kann.' }, { id: 'a', text: 'Die Münze ist unfair, weil die absolute Abweichung größer wird.' }, { id: 'b', text: 'Bei vielen Würfen ist genau die Hälfte „Kopf“.' }]), soll: 'r', tipps: ['Vergleiche beide Abweichungen.'], loesung: 'Die relative Häufigkeit stabilisiert sich. Die absolute Abweichung muss dabei nicht kleiner werden.' }),
  ] });
}

const TYPEN = { relativ, prognose, gesetz };
export const arten = [
  { id: 'relativ', titel: 'Relative Häufigkeit und Gegenereignis' },
  { id: 'prognose', titel: 'Vorhersagen' },
  { id: 'gesetz', titel: 'Gesetz der großen Zahlen' },
];
export function neueAufgabe(stufe, art) {
  return (TYPEN[art] || TYPEN[wahl(arten).id])(stufe);
}
