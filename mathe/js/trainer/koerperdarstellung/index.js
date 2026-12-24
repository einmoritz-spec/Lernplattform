// Trainer: Körper darstellen – Netze, Zweitafelbild, Schrägbild

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { nt, nk, glatt } from '../koerper/teil.js';
import * as S from '../koerper-skizzen.js';
import * as B from './bilder.js';

export const titel = 'Netze, Schrägbild, Zweitafelbild';
export const stufen = ['leicht', 'mittel', 'schwer'];

const Z = (id, titelText, frage, label, soll, tipps, loesung, falsch = []) =>
  zahlSchritt({ id, titel: titelText, frage, felder: [{ label, soll }], tipps, loesung, falsch: falsch.filter(([w]) => w !== soll).map(([w, h]) => ({ werte: [w], hinweis: h })) });
const W = (id, titelText, frage, optionen, soll, tipps, loesung, hinweise) => auswahlSchritt({ id, titel: titelText, frage, optionen, soll, tipps, loesung, hinweise });

// ---------- Netze ----------
const KOERPER = {
  quader: { name: 'Quader', flaechen: 6, kanten: 12, ecken: 8 },
  zylinder: { name: 'Zylinder', flaechen: 3 },
  kegel: { name: 'Kegel', flaechen: 2 },
  pyramide: { name: 'quadratische Pyramide', flaechen: 5, kanten: 8, ecken: 5 },
  prisma: { name: 'Dreiecksprisma', flaechen: 5, kanten: 9, ecken: 6 },
};

// Würfel über das Gitter abrollen: welche Seite landet auf welchem Feld?
// Seiten: 0/1 unten/oben, 2/3 links/rechts, 4/5 vorne/hinten
export function falte(felder) {
  const key = (x, y) => `${x},${y}`;
  const da = new Map(felder.map(([x, y], i) => [key(x, y), i]));
  const seite = new Array(felder.length).fill(null);
  const lauf = [[0, { u: 0, o: 1, l: 2, r: 3, v: 4, h: 5 }]];
  seite[0] = 0;
  while (lauf.length) {
    const [i, w] = lauf.shift();
    const [x, y] = felder[i];
    const nach = [
      [1, 0, { u: w.r, r: w.o, o: w.l, l: w.u, v: w.v, h: w.h }],
      [-1, 0, { u: w.l, l: w.o, o: w.r, r: w.u, v: w.v, h: w.h }],
      [0, 1, { u: w.h, h: w.o, o: w.v, v: w.u, l: w.l, r: w.r }],
      [0, -1, { u: w.v, v: w.o, o: w.h, h: w.u, l: w.l, r: w.r }],
    ];
    for (const [dx, dy, neu] of nach) {
      const j = da.get(key(x + dx, y + dy));
      if (j !== undefined && seite[j] === null) { seite[j] = neu.u; lauf.push([j, neu]); }
    }
  }
  return seite;
}
const NETZE = [
  [[0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [0, 0]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 0]],
  [[0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [2, 0]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [3, 0]],
  [[0, 1], [1, 1], [2, 1], [3, 1], [1, 2], [1, 0]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 2], [2, 0]],
  [[0, 2], [1, 2], [1, 1], [2, 1], [3, 1], [1, 0]], [[0, 2], [1, 2], [1, 1], [2, 1], [3, 1], [2, 0]],
  [[0, 2], [1, 2], [1, 1], [2, 1], [3, 1], [3, 0]], [[0, 2], [1, 2], [1, 1], [2, 1], [2, 0], [3, 0]],
  [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0], [4, 0]],
];
const KEINE = [
  [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
  [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 2], [2, 2]],
  [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [2, 0]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [2, 2]],
  [[0, 1], [1, 1], [1, 0], [2, 0], [2, 1], [3, 1]], [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0], [1, 1]],
  [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 0]],
];
// Netz zufällig drehen und spiegeln
function drehe(f) {
  const t = zufall(0, 3), sp = Math.random() < 0.5;
  let p = f.map(([x, y]) => [sp ? -x : x, y]);
  for (let i = 0; i < t; i++) p = p.map(([x, y]) => [-y, x]);
  const mx = Math.min(...p.map((q) => q[0])), my = Math.min(...p.map((q) => q[1]));
  return p.map(([x, y]) => [x - mx, y - my]);
}

function netze(stufe) {
  if (stufe === 'leicht') {
    const art = wahl(Object.keys(KOERPER)), k = KOERPER[art];
    const bild = B.netz(art, { a: wahl([3, 4]), b: wahl([2, 2.5]), c: wahl([1.5, 2, 3]), r: 1, s: art === 'kegel' ? wahl([2.5, 3, 4]) : wahl([3, 3.5]), label: 'Netz eines Körpers' });
    const opt = mischen(Object.keys(KOERPER)).map((id) => ({ id, text: KOERPER[id].name }));
    const zweite = k.ecken
      ? Z('z', 'Ecken zählen', 'Wie viele Ecken hat der zusammengefaltete Körper?', '\\text{Ecken} =', k.ecken, ['Stelle dir den gefalteten Körper vor.', 'Im Netz taucht dieselbe Ecke mehrmals auf. Zähle am Körper.'], `Ein ${k.name} hat \\(${k.ecken}\\) Ecken.`, [[k.kanten, 'Das ist die Anzahl der Kanten.']])
      : Z('z', 'Flächen zählen', 'Aus wie vielen Flächenstücken besteht das Netz?', '\\text{Flächen} =', k.flaechen, ['Zähle jede zusammenhängende Form im Netz einzeln.'], `Es sind \\(${k.flaechen}\\) Flächen.`);
    return folge({ text: `Das Netz wird zu einem Körper zusammengefaltet.${bild}`, schritte: [
      W('k', 'Körper erkennen', 'Welcher Körper entsteht?', opt, art, ['Achte auf die Formen: Rechtecke, Dreiecke, Kreise, Kreisausschnitt.', 'Gibt es Kreise, ist es ein Zylinder oder ein Kegel.'], `Es entsteht: ${k.name}.`),
      zweite,
    ] });
  }
  if (stufe === 'mittel') {
    if (Math.random() < 0.4) {
      const r = zufall(2, 6), h = zufall(4, 12), u = 2 * Math.PI * r;
      return folge({ text: `Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm. Du willst sein Netz zeichnen.${B.netz('zylinder', { r: r / 2, c: h / 2, label: `Netz eines Zylinders mit Radius ${r} cm und Höhe ${h} cm`, texte: [[[Math.PI * r / 2, h / 4], '?', { fett: true }]] })}`, schritte: [
        Z('l', 'Breite des Rechtecks', 'Wie lang muss die Rechteckseite sein, die an den Kreisen anliegt (in cm)? Runde auf zwei Nachkommastellen.', 'l \\approx', u, ['Die Seite wird beim Falten um den Kreis gewickelt.', 'Sie ist so lang wie der Kreisumfang \\(2\\pi r\\).'], `\\(l = 2\\pi \\cdot ${r} \\approx ${nt(u)}\\text{ cm}\\)`, [[2 * r, 'Die Seite ist nicht so lang wie der Durchmesser, sondern wie der Umfang.'], [Math.PI * r * r, 'Gesucht ist eine Länge, also der Umfang.']]),
        Z('A', 'Blattfläche', 'Wie groß ist das Rechteck im Netz (in cm²)? Runde auf zwei Nachkommastellen.', 'M \\approx', u * h, ['Länge mal Höhe des Zylinders.'], `\\(M = ${nt(u)} \\cdot ${h} \\approx ${nt(u * h)}\\text{ cm}^2\\)`),
      ] });
    }
    const richtig = drehe(wahl(NETZE)), falsche = mischen(KEINE).slice(0, 3).map(drehe);
    const opt = mischen([['r', richtig], ...falsche.map((f, i) => [`f${i}`, f])]).map(([id, f], i) => ({ id, text: B.wuerfelNetz(f, { klein: true, label: `Netz ${i + 1}` }) }));
    const a = zufall(2, 9);
    return folge({ text: 'Vier Figuren aus je sechs Quadraten. Nur eine lässt sich zu einem Würfel falten.', schritte: [
      W('n', 'Würfelnetz finden', 'Welche Figur ist ein Würfelnetz?', opt, 'r', ['Falte in Gedanken: Ein Quadrat bleibt als Boden liegen.', 'Vier Quadrate in einem Block oder fünf in einer Reihe gehen nie. Zwei Flächen dürfen nicht an derselben Stelle landen.'], 'Nur beim richtigen Netz bekommt jede Würfelseite genau ein Quadrat.'),
      Z('O', 'Papierbedarf', `Die Quadrate haben die Seitenlänge ${a} cm. Wie groß ist das ganze Netz (in cm²)?`, 'O =', 6 * a * a, ['Sechs gleiche Quadrate.'], `\\(O = 6 \\cdot ${a}^2 = ${6 * a * a}\\text{ cm}^2\\)`, [[a ** 3, 'Das ist das Volumen. Das Netz ist die Oberfläche.']]),
    ] });
  }
  // schwer: gegenüberliegende Flächen und Kantenpaare
  const felder = drehe(wahl(NETZE)), seiten = falte(felder);
  const marken = mischen(['A', 'B', 'C', 'D', 'E', 'F']);
  const gegen = (i) => seiten.indexOf(seiten[i] ^ 1);
  const [i, j] = mischen([0, 1, 2, 3, 4, 5]).filter((x, k, l) => k === 0 || x !== gegen(l[0])).slice(0, 2);
  const frage = (idx, id) => W(id, `Gegenüber von ${marken[idx]}`, `Welche Fläche liegt am Würfel gegenüber von ${marken[idx]}?`, ['A', 'B', 'C', 'D', 'E', 'F'].filter((m) => m !== marken[idx]).map((m) => ({ id: m, text: m })), marken[gegen(idx)],
    ['Gegenüberliegende Flächen berühren sich nie an einer Kante oder Ecke.', 'Im Netz liegen sie in einer Reihe oft genau ein Quadrat auseinander.'], `Gegenüber von ${marken[idx]} liegt ${marken[gegen(idx)]}.`);
  return folge({ text: `Das Würfelnetz wird zusammengefaltet.${B.wuerfelNetz(felder, { marken, label: 'Würfelnetz mit den Flächen A bis F' })}`, schritte: [frage(i, 'g1'), frage(j, 'g2')] });
}

// ---------- Zweitafelbild ----------
const ZT = {
  quader: { name: 'Quader', auf: 'rechteck', grund: 'rechteck' },
  zylinder: { name: 'stehender Zylinder', auf: 'rechteck', grund: 'kreis' },
  kegel: { name: 'stehender Kegel', auf: 'dreieck', grund: 'kreispunkt' },
  pyramide: { name: 'quadratische Pyramide', auf: 'dreieck', grund: 'diagonalen' },
  kugel: { name: 'Kugel', auf: 'kreis', grund: 'kreis' },
  dach: { name: 'liegendes Dreiecksprisma (Dachform)', auf: 'dreieck', grund: 'mittellinie' },
  liegend: { name: 'liegender Zylinder (Kreis zeigt nach vorne)', auf: 'kreis', grund: 'rechteck' },
};
const schraeg = {
  quader: (w, h, d) => S.quader({ l: w, b: d, h, label: 'Schrägbild eines Körpers' }),
  zylinder: (w, h) => S.zylinder({ r: w / 2, h, label: 'Schrägbild eines Körpers' }),
  kegel: (w, h) => S.kegel({ r: w / 2, h, label: 'Schrägbild eines Körpers' }),
  pyramide: (w, h) => S.pyramide({ a: w, h, label: 'Schrägbild eines Körpers' }),
  kugel: () => S.kugel({ label: 'Schrägbild eines Körpers' }),
  dach: (w, h, d) => S.prisma3({ g: w, hg: h, l: d, label: 'Schrägbild eines Körpers' }),
};

function zweitafel(stufe) {
  const erkl = 'Beim Zweitafelbild zeigt oben der Aufriss die Ansicht von vorne, unten der Grundriss die Ansicht von oben.';
  if (stufe === 'leicht') {
    const art = wahl(Object.keys(ZT)), k = ZT[art], w = wahl([3, 4, 5]), h = art === 'kugel' || art === 'liegend' ? w : wahl([3, 4, 5]), d = ['zylinder', 'kegel', 'pyramide', 'kugel'].includes(art) ? w : wahl([3, 4, 6]);
    const ids = mischen([art, ...mischen(Object.keys(ZT).filter((x) => x !== art)).slice(0, 3)]);
    const oben = { rechteck: 'ein Rechteck', dreieck: 'ein Dreieck', kreis: 'ein Kreis' };
    return folge({ text: `${erkl}${B.zweitafel({ auf: k.auf, grund: k.grund, w, h, d })}`, schritte: [
      W('a', 'Ansicht von vorne', 'Welche Form sieht man von vorne (im Aufriss)?', Object.entries(oben).map(([id, t]) => ({ id, text: t })), k.auf, ['Der Aufriss liegt über der Linie (bei A).'], `Von vorne sieht man ${oben[k.auf].replace('ein Kreis', 'einen Kreis')}.`),
      W('k', 'Körper zuordnen', 'Zu welchem Körper gehört das Zweitafelbild?', ids.map((id) => ({ id, text: ZT[id].name })), art, ['Aufriss: Ansicht von vorne. Grundriss: Ansicht von oben.', 'Welcher Körper hat von oben genau diese Form?'], `Es ist ein ${k.name}.`.replace('ein Kugel', 'eine Kugel').replace('ein quadratische', 'eine quadratische')),
    ] });
  }
  if (stufe === 'mittel') {
    const art = wahl(['zylinder', 'kegel', 'pyramide', 'quader', 'dach']), w = wahl([4, 5, 6]);
    const h = wahl([3, 5, 7].filter((x) => x !== w)), d = ['zylinder', 'kegel', 'pyramide'].includes(art) ? w : wahl([3, 7, 8].filter((x) => x !== w));
    // Ablenker sehen ähnlich aus: gleiche Vorderansicht oder gleiche Draufsicht
    const aehnlich = Object.keys(ZT).filter((x) => x !== art && x !== 'kugel' && x !== 'liegend' && (ZT[x].auf === ZT[art].auf || ZT[x].grund === ZT[art].grund));
    const rest = mischen(Object.keys(ZT).filter((x) => x !== art && !aehnlich.includes(x)));
    const ids = mischen([art, ...[...mischen(aehnlich), ...rest].slice(0, 3)]);
    const opt = ids.map((id, i) => ({ id, text: B.zweitafel({ auf: ZT[id].auf, grund: ZT[id].grund, w, h: id === 'liegend' ? w : h, d, klein: true, label: `Zweitafelbild ${i + 1}` }) }));
    const flaeche = art === 'quader' || art === 'dach' ? w * d : art === 'pyramide' ? w * w : Math.PI * (w / 2) ** 2;
    return folge({ text: `Das Schrägbild zeigt einen Körper: ${ZT[art].name} mit ${w} cm Breite und ${h} cm Höhe${d !== w ? `, ${d} cm tief` : ''}.${schraeg[art](w, h, d)}`, schritte: [
      W('z', 'Zweitafelbild zuordnen', 'Welches Zweitafelbild passt? (Oben: von vorne, unten: von oben.)', opt, art, ['Überlege zuerst: Welche Form siehst du von vorne?', 'Dann von oben. Sichtbare Kanten werden als Linien gezeichnet.'], `Von vorne und von oben passt nur das Bild zu: ${ZT[art].name}.`),
      Z('G', 'Grundriss', `Wie groß ist die Fläche des Grundrisses (in cm²)?${glatt(flaeche) ? '' : ' Runde auf zwei Nachkommastellen.'}`, `A ${glatt(flaeche) ? '=' : '\\approx'}`, flaeche, ['Der Grundriss ist die Ansicht von oben.', 'Ist er ein Kreis oder ein Rechteck? Nimm die passende Formel.'], `\\(A ${glatt(flaeche) ? '=' : '\\approx'} ${nt(flaeche)}\\text{ cm}^2\\)`),
    ] });
  }
  // schwer: Maße aus dem Zweitafelbild ablesen und rechnen
  const art = wahl(['zylinder', 'kegel', 'pyramide', 'quader', 'dach']), k = ZT[art];
  const w = wahl([4, 6, 8]), h = wahl([3, 5, 7, 9]), d = ['zylinder', 'kegel', 'pyramide'].includes(art) ? w : wahl([3, 5, 10]);
  const V = { quader: w * d * h, zylinder: Math.PI * (w / 2) ** 2 * h, kegel: (Math.PI * (w / 2) ** 2 * h) / 3, pyramide: (w * w * h) / 3, dach: (w * h * d) / 2 }[art];
  const weg = { quader: `${w} \\cdot ${d} \\cdot ${h}`, zylinder: `\\pi \\cdot ${w / 2}^2 \\cdot ${h}`, kegel: `\\tfrac13 \\pi \\cdot ${w / 2}^2 \\cdot ${h}`, pyramide: `\\tfrac13 \\cdot ${w}^2 \\cdot ${h}`, dach: `\\tfrac12 \\cdot ${w} \\cdot ${h} \\cdot ${d}` }[art];
  const ids = mischen([art, ...mischen(Object.keys(ZT).filter((x) => x !== art)).slice(0, 3)]);
  return folge({ text: `${erkl} Lies die Maße ab.${B.zweitafel({ auf: k.auf, grund: k.grund, w, h, d, masse: true, label: 'Zweitafelbild mit Maßen' })}`, schritte: [
    W('k', 'Körper erkennen', 'Welcher Körper ist dargestellt?', ids.map((id) => ({ id, text: ZT[id].name })), art, ['Lies Aufriss und Grundriss zusammen.'], `Es ist: ${k.name}.`),
    Z('V', 'Volumen', `Berechne das Volumen (in cm³).${glatt(V) ? '' : ' Runde auf zwei Nachkommastellen.'}`, `V ${glatt(V) ? '=' : '\\approx'}`, V, ['Welche Maße zeigt der Aufriss, welche der Grundriss?', 'Nimm die Volumenformel für diesen Körper.'], `\\(V = ${weg} ${glatt(V) ? '=' : '\\approx'} ${nt(V)}\\text{ cm}^3\\)`, art === 'quader' || art === 'zylinder' ? [] : [[V * (art === 'dach' ? 2 : 3), 'Bei diesem Körper fehlt noch ein Bruchfaktor in der Formel.']]),
  ] });
}

// ---------- Schrägbild (45°, Tiefenkanten halb so lang) ----------
function schraegbild(stufe) {
  const regel = 'Im Schrägbild (Kavalierperspektive) zeichnest du Kanten nach hinten unter 45° und halb so lang.';
  const a = zufall(3, 8), c = zufall(2, 6), b = 2 * zufall(2, 5);
  if (stufe === 'leicht') {
    return folge({ text: `${regel} Ein Quader ist ${a} cm breit, ${b} cm tief und ${c} cm hoch.`, schritte: [
      Z('t', 'Tiefenkante', 'Wie lang zeichnest du die Kanten nach hinten (in cm)?', 't =', b / 2, ['Die Tiefenkanten werden verkürzt.', `Halbiere die ${b} cm.`], `\\(t = \\frac{${b}}{2} = ${b / 2}\\text{ cm}\\)`, [[b, 'Kanten nach hinten werden nur halb so lang gezeichnet.'], [a / 2, 'Verkürzt wird nur die Tiefe, nicht die Breite.']]),
      W('w', 'Winkel', 'Unter welchem Winkel zur Breite zeichnest du sie?', [30, 45, 60, 90].map((g) => ({ id: String(g), text: `${g}°` })), '45', ['Es ist die Hälfte eines rechten Winkels.'], 'Die Tiefenkanten werden unter \\(45^\\circ\\) gezeichnet.'),
    ] });
  }
  if (stufe === 'mittel') {
    const aa = zufall(4, 6), cc = zufall(2, 4), bb = zufall(4, 6);
    const v = { r: [45, 0.5], f1: [45, 1], f2: [90, 0.5], f3: [15, 0.5] };
    const opt = mischen(Object.keys(v)).map((id, i) => ({ id, text: B.schraegVariante({ a: aa, b: bb, c: cc, w: v[id][0], k: v[id][1], label: `Zeichnung ${i + 1}` }) }));
    const t = zufall(2, 8) / 2, br = zufall(3, 8), ho = zufall(2, 6), real = br * ho * 2 * t;
    return folge({ text: `${regel} Unten siehst du das Schrägbild eines Quaders mit den gezeichneten Längen.${B.schraegMasse(br, ho, t, `Schrägbild: vorne ${br} cm breit und ${ho} cm hoch, Tiefenkante ${nk(t)} cm gezeichnet`)}`, schritte: [
      Z('b', 'Wahre Tiefe', 'Wie tief ist der Quader wirklich (in cm)?', 'b =', 2 * t, ['Gezeichnet ist nur die halbe Länge.'], `\\(b = 2 \\cdot ${nt(t)} = ${nt(2 * t)}\\text{ cm}\\)`, [[t, 'Die gezeichnete Kante ist schon halbiert.'], [t / 2, 'Rückwärts musst du verdoppeln, nicht halbieren.']]),
      Z('V', 'Volumen', 'Wie groß ist das Volumen des Quaders (in cm³)?', 'V =', real, ['Rechne mit der wahren Tiefe.'], `\\(V = ${br} \\cdot ${nt(2 * t)} \\cdot ${ho} = ${nt(real)}\\text{ cm}^3\\)`, [[br * ho * t, 'Du hast die gezeichnete statt der wahren Tiefe benutzt.']]),
      W('s', 'Richtige Zeichnung', `Welche Zeichnung ist ein richtiges Schrägbild eines Quaders mit ${aa} cm Breite, ${bb} cm Tiefe und ${cc} cm Höhe?`, opt, 'r', ['Prüfe den Winkel der Kanten nach hinten.', 'Prüfe auch ihre Länge: halb so lang wie in Wirklichkeit.'], 'Richtig: Kanten nach hinten unter \\(45^\\circ\\) und halb so lang.', { f1: 'Hier sind die Tiefenkanten nicht verkürzt.', f2: 'Hier laufen die Tiefenkanten senkrecht nach oben.', f3: 'Der Winkel ist zu flach.' }),
    ] });
  }
  const m = wahl([2, 5, 10]), A = a * m, Bt = b * m, C = c * m;
  const sum = 4 * a + 4 * c + 4 * (b / 2);
  return folge({ text: `${regel} Ein Schrank ist ${A} dm breit, ${Bt} dm tief und ${C} dm hoch. Du zeichnest sein Schrägbild im Maßstab 1 : ${m}, also 1 cm in der Zeichnung für ${m} dm.`, schritte: [
    zahlSchritt({ id: 'm', titel: 'Gezeichnete Längen', frage: 'Wie lang zeichnest du Breite, Höhe und Tiefenkante (in cm)?', felder: [{ label: '\\text{Breite} =', soll: a }, { label: '\\text{Höhe} =', soll: c }, { label: '\\text{Tiefenkante} =', soll: b / 2 }], tipps: ['Erst den Maßstab anwenden.', 'Die Tiefe wird danach noch halbiert.'], loesung: `Breite \\(${A} : ${m} = ${a}\\) cm, Höhe \\(${C} : ${m} = ${c}\\) cm, Tiefenkante \\(${Bt} : ${m} : 2 = ${b / 2}\\) cm`, falsch: [{ werte: [a, c, b], hinweis: 'Die Tiefenkante wird zusätzlich halbiert.' }] }),
    Z('s', 'Alle Linien', 'Wie viele Zentimeter Linien zeichnest du insgesamt (alle 12 Kanten, auch die verdeckten)?', 'l =', sum, ['Von jeder Sorte gibt es vier Kanten.'], `\\(l = 4 \\cdot ${a} + 4 \\cdot ${c} + 4 \\cdot ${b / 2} = ${sum}\\text{ cm}\\)`, [[4 * (a + c + b), 'Die Tiefenkanten sind nur halb so lang.']]),
    Z('v', 'Verdeckte Kanten', 'Wie viele Kanten zeichnest du gestrichelt?', 'n =', 3, ['Verdeckt ist, was an der hinteren linken unteren Ecke liegt.'], 'Drei Kanten sind verdeckt: Sie treffen sich in der hinteren linken unteren Ecke.'),
  ] });
}

const BAUER = { netze, zweitafel, schraegbild };
export const arten = [
  { id: 'netze', titel: 'Netze' },
  { id: 'zweitafel', titel: 'Zweitafelbild' },
  { id: 'schraegbild', titel: 'Schrägbild' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix' || !BAUER[art]) art = wahl(arten).id;
  return BAUER[art](stufen.includes(stufe) ? stufe : 'mittel');
}
