// Trainer: Körper und Netze (Klasse 5/6) – Ecken, Kanten, Flächen, Würfel- und Quadernetze, Oberfläche, Volumen

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';
import { zeichnung, koerper, regelEcken, quaderBild, quadratNetz, netzZeichnen, FARBE } from '../geometrie-skizzen.js';
import { NETZE, KEINE, EINFACH, gegenueber, drehe } from './netze.js';

export const titel = 'Körper und Netze';
export const stufen = ['leicht', 'mittel', 'schwer'];

const EINHEITEN = ['cm', 'dm', 'm'];
const nach = (e, h = 1) => `\\text{ ${e}}${h > 1 ? `^${h}` : ''}`;
const QU = { 2: '²', 3: '³' };

// ---------- Ecken, Kanten, Flächen ----------
const prisma = (n, name) => ({ n: `${name} Prisma`, art: 'Ein', der: 'das', e: 2 * n, k: 3 * n, f: n + 2, bild: [n, false], drei: n === 3 ? 2 : 0 });
const pyramide = (n, name) => ({ n: `${name} Pyramide`, art: 'Eine', e: n + 1, k: 2 * n, f: n + 1, bild: [n, true], drei: n === 3 ? 4 : n });
const WUERFEL = { n: 'Würfel', art: 'Ein', e: 8, k: 12, f: 6, bild: null };
const QUADER = { n: 'Quader', art: 'Ein', e: 8, k: 12, f: 6, bild: null };
function koerperBild(q) {
  const label = `Schrägbild: ${q.n}. Verdeckte Kanten sind gestrichelt.`;
  if (q === WUERFEL) return quaderBild(4, 4, 4, {}, { label, breite: 170, hoehe: 130 });
  if (q === QUADER) return quaderBild(6, 3, 3.5, {}, { label, breite: 200, hoehe: 130 });
  const Z = zeichnung({ breite: 170, hoehe: 150 }), { ecken, flaechen } = regelEcken(...q.bild);
  koerper(Z, ecken, flaechen);
  return Z.svg(label, { max: 210 });
}
const GR = { f: ['Flächen', 'Zähle auch die Flächen, die hinten und unten liegen.'], k: ['Kanten', 'Zähle erst die Kanten unten, dann oben bzw. zur Spitze, dann die übrigen. Gestrichelte Kanten zählen mit.'], e: ['Ecken', 'Ecken sind die Punkte, an denen Kanten zusammentreffen. Zähle auch die verdeckten.'] };

function zaehlen(stufe) {
  if (stufe === 'schwer') {
    const n = zufall(5, 12), typ = wahl(['prisma', 'pyramide']), gegeben = wahl(['k', 'e']);
    const w = typ === 'prisma' ? { e: 2 * n, k: 3 * n, f: n + 2 } : { e: n + 1, k: 2 * n, f: n + 1 };
    const rest = ['e', 'k', 'f'].filter((x) => x !== gegeben);
    const name = typ === 'prisma' ? 'Ein Prisma' : 'Eine Pyramide';
    return folge({ text: `${name} hat ${w[gegeben]} ${GR[gegeben][0]}.`, schritte: [
      zahlSchritt({ id: 'n', titel: 'Grundfläche', frage: 'Wie viele Ecken hat die Grundfläche?', felder: [{ label: 'n =', soll: n }],
        tipps: [typ === 'prisma' ? 'Ein Prisma hat zwei gleiche Grundflächen, die durch Kanten verbunden sind.' : 'Eine Pyramide hat eine Grundfläche und eine Spitze.', typ === 'prisma' ? (gegeben === 'k' ? 'Es gibt \\(n\\) Kanten unten, \\(n\\) oben und \\(n\\) dazwischen.' : 'Jede Grundfläche hat \\(n\\) Ecken.') : (gegeben === 'k' ? 'Es gibt \\(n\\) Kanten am Boden und \\(n\\) zur Spitze.' : 'Alle Ecken bis auf die Spitze gehören zur Grundfläche.')],
        loesung: typ === 'prisma' ? `\\(n = ${w[gegeben]} : ${gegeben === 'k' ? 3 : 2} = ${n}\\)` : (gegeben === 'k' ? `\\(n = ${w.k} : 2 = ${n}\\)` : `\\(n = ${w.e} - 1 = ${n}\\)`) }),
      zahlSchritt({ id: 'r', titel: `${GR[rest[0]][0]} und ${GR[rest[1]][0]}`, frage: `Wie viele ${GR[rest[0]][0]} und ${GR[rest[1]][0]} hat der Körper?`, felder: rest.map((x) => ({ label: `\\text{${GR[x][0]}} =`, soll: w[x] })),
        tipps: ['Stelle dir den Körper mit dieser Grundfläche vor oder skizziere ihn.', 'Zur Kontrolle: Ecken + Flächen − Kanten = 2.'], loesung: rest.map((x) => `\\(${w[x]}\\) ${GR[x][0]}`).join(', ') }),
    ] });
  }
  if (stufe === 'leicht') {
    const q = wahl([WUERFEL, QUADER, prisma(3, 'dreiseitiges'), pyramide(4, 'quadratische')]);
    const erst = wahl(['f', 'k', 'e']), rest = ['f', 'k', 'e'].filter((x) => x !== erst);
    return folge({ text: `${q.art} ${q.n}.${koerperBild(q)}`, schritte: [
      zahlSchritt({ id: erst, titel: GR[erst][0], frage: `Wie viele ${GR[erst][0]} hat der Körper?`, felder: [{ label: `\\text{${GR[erst][0]}} =`, soll: q[erst] }], tipps: [GR[erst][1]], loesung: `\\(${q[erst]}\\) ${GR[erst][0]}` }),
      zahlSchritt({ id: 'r', titel: `${GR[rest[0]][0]} und ${GR[rest[1]][0]}`, frage: `Wie viele ${GR[rest[0]][0]} und wie viele ${GR[rest[1]][0]} hat er?`, felder: rest.map((x) => ({ label: `\\text{${GR[x][0]}} =`, soll: q[x] })), tipps: rest.map((x) => GR[x][1]), loesung: rest.map((x) => `\\(${q[x]}\\) ${GR[x][0]}`).join(', ') }),
    ] });
  }
  const q = wahl([prisma(5, 'fünfseitiges'), prisma(6, 'sechsseitiges'), prisma(7, 'siebenseitiges'), prisma(8, 'achtseitiges'), prisma(10, 'zehnseitiges'), pyramide(5, 'fünfseitige'), pyramide(6, 'sechsseitige'), pyramide(7, 'siebenseitige'), pyramide(8, 'achtseitige'), pyramide(10, 'zehnseitige')]);
  const ist = q.bild[1], n = q.bild[0];
  return folge({ text: `${q.art} ${q.n}.${koerperBild(q)}`, schritte: [
    zahlSchritt({ id: 'a', titel: 'Alles zählen', frage: 'Wie viele Ecken, Kanten und Flächen hat der Körper?', felder: ['e', 'k', 'f'].map((x) => ({ label: `\\text{${GR[x][0]}} =`, soll: q[x] })), tipps: [`Die Grundfläche ist ein ${n}-Eck.`, ist ? 'Zur Grundfläche kommt eine Spitze dazu.' : 'Oben liegt dieselbe Fläche noch einmal.'], loesung: `\\(${q.e}\\) Ecken, \\(${q.k}\\) Kanten, \\(${q.f}\\) Flächen` }),
    zahlSchritt({ id: 's', titel: 'Seitenflächen', frage: `Wie viele ${ist ? 'dreieckige' : 'rechteckige'} Seitenflächen hat er?`, felder: [{ label: '\\text{Anzahl} =', soll: n }], tipps: ['An jeder Kante der Grundfläche steht eine Seitenfläche.'], loesung: `\\(${n}\\), eine an jeder Seite der Grundfläche` }),
  ] });
}

// ---------- Würfel und Quader: rechnen ----------
function wuerfelRechnen(stufe) {
  const a = zufall(2, 9), u = wahl(EINHEITEN), sum = 12 * a, ofl = 6 * a * a, vol = a ** 3;
  const bild = quaderBild(4, 4, 4, { a: `${a} ${u}` }, { label: 'Schrägbild eines Würfels', breite: 170, hoehe: 130 });
  const sO = zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Wie groß ist die Oberfläche (die Fläche des Netzes)?', felder: [{ label: 'O =', soll: ofl, nach: nach(u, 2) }], tipps: ['Das Netz besteht aus 6 Quadraten.', '\\(O = 6 \\cdot a \\cdot a\\)'], loesung: `\\(O = 6 \\cdot ${a} \\cdot ${a} = ${ofl}${nach(u, 2)}\\)` });
  const sV = zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Wie groß ist das Volumen?', felder: [{ label: 'V =', soll: vol, nach: nach(u, 3) }], tipps: ['\\(V = a \\cdot a \\cdot a\\)'], loesung: `\\(V = ${a} \\cdot ${a} \\cdot ${a} = ${vol}${nach(u, 3)}\\)` });
  const sK = zahlSchritt({ id: 'g', titel: 'Alle Kanten', frage: 'Wie lang sind alle Kanten zusammen?', felder: [{ label: '\\text{Summe} =', soll: sum, nach: nach(u) }], tipps: ['Ein Würfel hat 12 gleich lange Kanten.'], loesung: `\\(12 \\cdot ${a} = ${sum}${nach(u)}\\)` });
  const sA = zahlSchritt({ id: 'g', titel: 'Kantenlänge', frage: 'Wie lang ist eine Kante?', felder: [{ label: 'a =', soll: a, nach: nach(u) }], tipps: ['Ein Würfel hat 12 gleich lange Kanten.'], loesung: `\\(a = ${sum} : 12 = ${a}${nach(u)}\\)` });
  if (stufe === 'leicht') return folge({ text: `Ein Würfel hat die Kantenlänge \\(a = ${a}\\,\\text{${u}}\\).${bild}`, schritte: [sK, sO] });
  if (stufe === 'mittel') return folge({ text: `Die Kanten eines Würfels sind zusammen \\(${sum}\\,\\text{${u}}\\) lang.`, schritte: [sA, sO, sV] });
  if (Math.random() < 0.5) {
    return folge({ text: `Die Oberfläche eines Würfels ist \\(${ofl}\\,\\text{${u}}^2\\) groß.`, schritte: [
      zahlSchritt({ id: 'f', titel: 'Eine Seitenfläche', frage: 'Wie groß ist eine einzelne Seitenfläche?', felder: [{ label: 'A =', soll: a * a, nach: nach(u, 2) }], tipps: ['Das Netz besteht aus 6 gleich großen Quadraten.'], loesung: `\\(${ofl} : 6 = ${a * a}${nach(u, 2)}\\)` }),
      zahlSchritt({ id: 'g', titel: 'Kantenlänge', frage: 'Wie lang ist eine Kante?', felder: [{ label: 'a =', soll: a, nach: nach(u) }], tipps: ['Welche Zahl mal sich selbst ergibt die Fläche eines Quadrats?'], loesung: `\\(a = ${a}${nach(u)}\\), denn \\(${a} \\cdot ${a} = ${a * a}\\)` }),
      sV,
    ] });
  }
  const b = zufall(6, 15), draht = 12 * b + zufall(3, 20);
  return folge({ text: `Aus ${draht} cm Draht wird das Kantenmodell eines Würfels mit ${b} cm Kantenlänge gebogen. Danach werden seine Flächen mit Papier beklebt.`, schritte: [
    zahlSchritt({ id: 'r', titel: 'Drahtrest', frage: 'Wie viel Draht bleibt übrig?', felder: [{ label: '\\text{Rest} =', soll: draht - 12 * b, nach: nach('cm') }], tipps: ['Wie viele Kanten hat ein Würfel?', 'Berechne zuerst die Länge aller Kanten.'], loesung: `\\(${draht} - 12 \\cdot ${b} = ${draht - 12 * b}\\text{ cm}\\)` }),
    zahlSchritt({ id: 'o', titel: 'Papier', frage: 'Wie viel Papier braucht man für alle Flächen?', felder: [{ label: 'O =', soll: 6 * b * b, nach: nach('cm', 2) }], tipps: ['\\(O = 6 \\cdot a \\cdot a\\)'], loesung: `\\(6 \\cdot ${b} \\cdot ${b} = ${6 * b * b}\\text{ cm}^2\\)` }),
  ] });
}

function quader(stufe) {
  let a, b, c;
  do { [a, b, c] = [zufall(2, 9), zufall(2, 8), zufall(2, 8)]; } while (a === b && b === c);
  const bild = quaderBild(a, b, c, { a: `a = ${a} cm`, b: `b = ${b} cm`, c: `c = ${c} cm` });
  const O = 2 * (a * b + a * c + b * c), V = a * b * c;
  const sV = zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Berechne das Volumen.', felder: [{ label: 'V =', soll: V, nach: '\\text{ cm}^3' }], tipps: ['\\(V = a \\cdot b \\cdot c\\)'], loesung: `\\(V = ${a} \\cdot ${b} \\cdot ${c} = ${V}\\,\\text{cm}^3\\)` });
  if (stufe === 'leicht') {
    return folge({ text: `Ein Quader.${bild}`, schritte: [
      zahlSchritt({ id: 'k', titel: 'Alle Kanten', frage: 'Wie lang sind alle Kanten zusammen?', felder: [{ label: '\\text{Summe} =', soll: 4 * (a + b + c), nach: '\\text{ cm}' }], tipps: ['Von jeder der drei Längen gibt es vier Kanten.'], loesung: `\\(4 \\cdot (${a} + ${b} + ${c}) = ${4 * (a + b + c)}\\,\\text{cm}\\)`, falsch: [{ werte: [a + b + c], hinweis: 'Jede Kantenlänge kommt viermal vor.' }] }),
      sV,
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: `Ein Quader.${bild}`, schritte: [
      zahlSchritt({ id: 'f', titel: 'Teilflächen', frage: 'Berechne die drei verschiedenen Rechtecke des Netzes.', felder: [{ label: 'a \\cdot b =', soll: a * b }, { label: 'a \\cdot c =', soll: a * c }, { label: 'b \\cdot c =', soll: b * c }], tipps: ['Je zwei gegenüberliegende Flächen sind gleich groß.'], loesung: `\\(${a * b},\\ ${a * c},\\ ${b * c}\\ \\text{cm}^2\\)` }),
      zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Berechne die Oberfläche.', felder: [{ label: 'O =', soll: O, nach: '\\text{ cm}^2' }], tipps: ['Jedes der drei Rechtecke kommt zweimal vor.'], loesung: `\\(2 \\cdot (${a * b} + ${a * c} + ${b * c}) = ${O}\\,\\text{cm}^2\\)`, falsch: [{ werte: [O / 2], hinweis: 'Jede Fläche gibt es zweimal.' }] }),
      sV,
    ] });
  }
  return folge({ text: `Ein Quader hat das Volumen \\(${V}\\,\\text{cm}^3\\). Er ist \\(${a}\\,\\text{cm}\\) lang und \\(${b}\\,\\text{cm}\\) breit.`, schritte: [
    zahlSchritt({ id: 'c', titel: 'Höhe', frage: 'Wie hoch ist der Quader?', felder: [{ label: 'c =', soll: c, nach: '\\text{ cm}' }], tipps: ['Wie groß ist die Grundfläche?', '\\(c = V : (a \\cdot b)\\)'], loesung: `\\(c = ${V} : (${a} \\cdot ${b}) = ${c}\\,\\text{cm}\\)` }),
    zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Berechne die Oberfläche.', felder: [{ label: 'O =', soll: O, nach: '\\text{ cm}^2' }], tipps: ['\\(O = 2 \\cdot (a \\cdot b + a \\cdot c + b \\cdot c)\\)'], loesung: `\\(2 \\cdot (${a * b} + ${a * c} + ${b * c}) = ${O}\\,\\text{cm}^2\\)` }),
  ] });
}

// ---------- Netze ----------
const lage = (z) => drehe(z, zufall(0, 3), Math.random() < 0.5);
const netzBild = (z, texte = [], nr = '') => quadratNetz(z, texte, { label: `Netz ${nr} aus sechs Quadraten`, kante: 28 });
const ziehe = (liste, n) => mischen(liste).slice(0, n);

// Auswahl: genau eine Figur hat die gesuchte Eigenschaft
function netzWahl(id, titelText, frage, richtig, andere, tipps, loesung) {
  const opt = mischen([richtig, ...andere]);
  return auswahlSchritt({ id, titel: titelText, frage, optionen: opt.map((z, i) => ({ id: `n${i + 1}`, text: `${netzBild(z, [], i + 1)}Figur ${i + 1}` })), soll: `n${opt.indexOf(richtig) + 1}`, tipps, loesung: loesung(opt.indexOf(richtig) + 1) });
}
// Netz mit den Zahlen 1–6: gegenüberliegende Flächen
function zahlNetz(z) {
  const zahlen = mischen([1, 2, 3, 4, 5, 6]), op = gegenueber(z);
  return { bild: netzBild(z, zahlen.map(String)), gegen: (v) => zahlen[op[zahlen.indexOf(v)]], zahlen };
}
const FALTEN = ['Stelle dir ein Quadrat als Boden vor und klappe die anderen nach oben.', 'In einer Reihe liegen zwei gegenüberliegende Flächen immer mit genau einem Quadrat dazwischen.'];

function wuerfelNetz(stufe) {
  if (stufe === 'leicht') {
    const richtig = lage(wahl(EINFACH));
    const falsch = ziehe(KEINE, 3).map(lage);
    const z = zahlNetz(lage(wahl(EINFACH))), v = zufall(1, 6);
    return folge({ text: 'Ein Würfelnetz lässt sich ohne Lücke und ohne doppelte Fläche zu einem Würfel falten.', schritte: [
      netzWahl('n', 'Würfelnetz finden', 'Welche Figur ist ein Würfelnetz?', richtig, falsch, FALTEN, (i) => `Figur ${i} lässt sich falten. Bei den anderen würden zwei Quadrate aufeinanderliegen.`),
      zahlSchritt({ id: 'g', titel: 'Gegenüber', frage: `Das Netz wird zum Würfel gefaltet. Welche Zahl liegt der ${v} gegenüber?${z.bild}`, felder: [{ label: '\\text{Zahl} =', soll: z.gegen(v) }], tipps: FALTEN, loesung: `Gegenüber der \\(${v}\\) liegt die \\(${z.gegen(v)}\\).` }),
    ] });
  }
  if (stufe === 'mittel') {
    const anzJa = zufall(1, 2);
    const liste = mischen([...ziehe(NETZE, anzJa).map((f) => [lage(f), 'ja']), ...ziehe(KEINE, 3 - anzJa).map((f) => [lage(f), 'nein'])]);
    const JN = [{ id: 'ja', text: 'Würfelnetz' }, { id: 'nein', text: 'kein Würfelnetz' }];
    const z = zahlNetz(lage(wahl(NETZE))), v = z.zahlen[0], w = z.zahlen.find((x) => x !== v && x !== z.gegen(v));
    return folge({ text: 'Falte die Figuren in Gedanken zu einem Würfel.', schritte: [
      reihenSchritt({ id: 'r', titel: 'Netz oder nicht?', frage: 'Entscheide für jede Figur.', reihen: liste.map(([f, s], i) => ({ label: `Figur ${i + 1}${netzBild(f, [], i + 1)}`, optionen: JN, soll: s })), tipps: FALTEN, loesung: liste.map(([, s], i) => `Figur ${i + 1}: ${s === 'ja' ? 'Würfelnetz' : 'kein Würfelnetz'}`).join(', ') }),
      zahlSchritt({ id: 'g', titel: 'Gegenüberliegende Flächen', frage: `Dieses Netz wird zum Würfel gefaltet. Welche Zahlen liegen der ${v} und der ${w} gegenüber?${z.bild}`, felder: [{ label: `\\text{gegenüber ${v}:}`, soll: z.gegen(v) }, { label: `\\text{gegenüber ${w}:}`, soll: z.gegen(w) }], tipps: FALTEN, loesung: `Gegenüber der \\(${v}\\) liegt die \\(${z.gegen(v)}\\), gegenüber der \\(${w}\\) liegt die \\(${z.gegen(w)}\\).` }),
    ] });
  }
  // Spielwürfel: gegenüberliegende Augenzahlen ergeben 7
  const form = lage(wahl(NETZE)), op = gegenueber(form);
  const paare = []; op.forEach((j, i) => { if (i < j) paare.push(mischen([i, j])); });
  const werte = []; const augen = mischen([1, 2, 3]);
  paare.forEach(([i, j], k) => { const v = Math.random() < 0.5 ? augen[k] : 7 - augen[k]; werte[i] = v; werte[j] = 7 - v; });
  const texte = form.map(() => ''); const leer = [];
  paare.forEach(([i, j]) => { texte[i] = String(werte[i]); leer.push(j); });
  const reihenfolge = mischen(leer); reihenfolge.forEach((j, k) => { texte[j] = 'ABC'[k]; });
  const falsch = lage(wahl(KEINE.filter((f) => f.reduce((s, [x, y]) => s + f.filter(([a, b]) => Math.abs(a - x) + Math.abs(b - y) === 1).length, 0) === 10)));
  return folge({ text: `Bei einem Spielwürfel ergeben gegenüberliegende Augenzahlen zusammen immer 7.`, schritte: [
    zahlSchritt({ id: 'a', titel: 'Augenzahlen ergänzen', frage: `Welche Augenzahlen gehören auf die Felder A, B und C?${netzBild(form, texte)}`, felder: reihenfolge.map((j, k) => ({ label: `${'ABC'[k]} =`, soll: werte[j] })), tipps: ['Finde zu jedem Buchstaben die Fläche, die beim Falten gegenüberliegt.', 'Gegenüber heißt: zusammen 7.'], loesung: reihenfolge.map((j, k) => `\\(${'ABC'[k]} = 7 - ${7 - werte[j]} = ${werte[j]}\\)`).join(', ') }),
    netzWahl('n', 'Kein Netz', 'Welche Figur ist kein Würfelnetz?', falsch, ziehe(NETZE, 3).map(lage), FALTEN, (i) => `Figur ${i} ist kein Würfelnetz: Beim Falten liegen zwei Quadrate aufeinander.`),
  ] });
}

// Quadernetz: Reihe a, c, a, c mit Höhe b; Deckel und Boden über bzw. unter einer a-Fläche
function quaderNetzBild(a, b, c, texte, masse) {
  const unten = masse.unten ?? 0;
  const Z = zeichnung({ breite: 270, hoehe: 200 });
  const x = [0, a, a + c, 2 * a + c];
  const q = [
    { x: x[0], y: 0, w: a, h: b }, { x: x[1], y: 0, w: c, h: b }, { x: x[2], y: 0, w: a, h: b }, { x: x[3], y: 0, w: c, h: b },
    { x: unten === 0 ? x[0] : x[2], y: b, w: a, h: c }, { x: x[0], y: -c, w: a, h: c },
  ];
  netzZeichnen(Z, q.map((r, i) => ({ ...r, text: texte[i], betont: i === masse.betont })));
  return { Z, q };
}
function quadernetz(stufe) {
  let a, b, c;
  do { a = zufall(3, 7); b = zufall(2, 6); c = zufall(2, 5); } while (a === c || a === b || b === c);
  const O = 2 * (a * b + a * c + b * c);
  const sOpp = () => {
    const namen = mischen(['A', 'B', 'C', 'D', 'E', 'F']);
    const paar = [2, 3, 0, 1, 5, 4];
    const i = zufall(0, 5);
    const { Z } = quaderNetzBild(a, b, c, namen, { betont: i });
    return auswahlSchritt({ id: 'g', titel: 'Gegenüber', frage: `Das Netz wird zum Quader gefaltet. Welche Fläche liegt der blau hervorgehobenen Fläche ${namen[i]} gegenüber?${Z.svg('Netz eines Quaders mit den Flächen A bis F')}`, optionen: ['A', 'B', 'C', 'D', 'E', 'F'].filter((x) => x !== namen[i]).map((x) => ({ id: x, text: x })), soll: namen[paar[i]], tipps: ['Gegenüberliegende Flächen sind gleich groß.', 'Sie berühren sich im Netz nie an einer Kante.'], loesung: `Fläche ${namen[paar[i]]}` });
  };
  if (stufe === 'mittel') {
    const { Z } = quaderNetzBild(a, b, c, [], {});
    Z.text([a / 2, -c], `${a} cm`, { dy: 14 }).text([0, b / 2], `${b} cm`, { dx: -8, anker: 'end' }).text([0, -c / 2], `${c} cm`, { dx: -8, anker: 'end' });
    return folge({ text: 'Untersuche das Netz eines Quaders.', schritte: [
      sOpp(),
      zahlSchritt({ id: 'o', titel: 'Fläche des Netzes', frage: `Wie groß ist die Oberfläche des Quaders?${Z.svg('Netz eines Quaders mit drei beschrifteten Kantenlängen')}`, felder: [{ label: 'O =', soll: O, nach: '\\text{ cm}^2' }], tipps: ['Im Netz kommt jedes Rechteck zweimal vor.', 'Die drei Rechtecke sind ' + `${a} × ${b}, ${c} × ${b} und ${a} × ${c}.`], loesung: `\\(O = 2 \\cdot (${a * b} + ${c * b} + ${a * c}) = ${O}\\,\\text{cm}^2\\)` }),
    ] });
  }
  const breit = 2 * a + 2 * c, hoch = b + 2 * c;
  const { Z } = quaderNetzBild(a, b, c, [], {});
  Z.linie([0, -c - 0.7], [breit, -c - 0.7], { farbe: FARBE.rot }).linie([0, -c - 0.95], [0, -c - 0.45], { farbe: FARBE.rot }).linie([breit, -c - 0.95], [breit, -c - 0.45], { farbe: FARBE.rot }).text([breit * 0.62, -c - 0.7], `${breit} cm`, { dy: 12, farbe: FARBE.rot });
  const xr = breit + 0.7;
  Z.linie([xr, -c], [xr, b + c], { farbe: FARBE.gruen }).linie([xr - 0.25, -c], [xr + 0.25, -c], { farbe: FARBE.gruen }).linie([xr - 0.25, b + c], [xr + 0.25, b + c], { farbe: FARBE.gruen }).text([xr, b / 2], `${hoch} cm`, { dx: 7, anker: 'start', farbe: FARBE.gruen });
  Z.text([a / 2, b + c], `${a} cm`, { dy: -11 });
  return folge({ text: `Dieses Quadernetz ist insgesamt ${breit} cm breit und ${hoch} cm hoch.${Z.svg('Quadernetz mit Gesamtbreite, Gesamthöhe und einer Kantenlänge')}`, schritte: [
    zahlSchritt({ id: 'k', titel: 'Fehlende Kanten', frage: `Die obere Fläche ist ${a} cm breit. Wie lang sind die beiden anderen Kanten? \\(c\\) ist die Höhe der oberen Fläche, \\(b\\) die Höhe der mittleren Reihe.`, felder: [{ label: 'c =', soll: c, nach: '\\text{ cm}' }, { label: 'b =', soll: b, nach: '\\text{ cm}' }], tipps: [`In der mittleren Reihe liegen die Breiten \\(a, c, a, c\\) nebeneinander.`, 'Von oben nach unten liegen \\(c, b, c\\).'], loesung: `\\(c = (${breit} - 2 \\cdot ${a}) : 2 = ${c}\\), \\(b = ${hoch} - 2 \\cdot ${c} = ${b}\\)` }),
    zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Welches Volumen hat der gefaltete Quader?', felder: [{ label: 'V =', soll: a * b * c, nach: '\\text{ cm}^3' }], tipps: ['\\(V = a \\cdot b \\cdot c\\)'], loesung: `\\(V = ${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}\\,\\text{cm}^3\\)` }),
  ] });
}

const netze = (stufe) => (stufe === 'leicht' || Math.random() < 0.6 ? wuerfelNetz(stufe) : quadernetz(stufe));

const GEN = { zaehlen, netze, wuerfel: wuerfelRechnen, quader };
export const arten = [
  { id: 'zaehlen', titel: 'Ecken, Kanten, Flächen' },
  { id: 'netze', titel: 'Netze' },
  { id: 'wuerfel', titel: 'Würfel vorwärts und rückwärts' },
  { id: 'quader', titel: 'Quader: Oberfläche und Volumen' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
