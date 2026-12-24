// Trainer: Winkel – Winkelarten erkennen und schätzen, am Winkelmesser ablesen, Winkel berechnen

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { zeichnung, winkelmesserBild, dreieckWSW, viereckWinkel, dir, plus, minus, FARBE } from '../geometrie-skizzen.js';

export const titel = 'Winkel erkennen und berechnen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ART = [{ id: 'spitz', text: 'spitz (< 90°)' }, { id: 'recht', text: 'rechter Winkel (90°)' }, { id: 'stumpf', text: 'stumpf (90° bis 180°)' }, { id: 'gestreckt', text: 'gestreckt (180°)' }, { id: 'ueber', text: 'überstumpf (> 180°)' }];
const artVon = (g) => (g < 90 ? 'spitz' : g === 90 ? 'recht' : g < 180 ? 'stumpf' : g === 180 ? 'gestreckt' : 'ueber');
const artText = (g) => ART.find((a) => a.id === artVon(g)).text;
const winkelFeld = (label, soll) => ({ label, soll, nach: '^\\circ' });

// ein Winkel mit Scheitel S; erster Schenkel in Richtung a0
function winkelBild(g, a0) {
  const Z = zeichnung({ breite: 230, hoehe: 170 }), S = [0, 0], P = dir(a0, 4), Q = dir(a0 + g, 4);
  Z.linie(S, P, { dicke: 2.6 }).linie(S, Q, { dicke: 2.6 }).bogen(S, P, Q, { r: 26 }).punkt(S, 'S', minus(S, dir(a0 + g / 2)));
  return Z.svg('Winkel mit dem Scheitel S und zwei Schenkeln');
}
const schaetzSchritt = (g, andere) => auswahlSchritt({ id: 's', titel: 'Schätzen', frage: 'Welche Größe passt am besten?',
  optionen: mischen([g, ...mischen(andere.filter((x) => Math.abs(x - g) >= 35)).slice(0, 3)]).map((x) => ({ id: String(x), text: `\\(${x}^\\circ\\)` })), soll: String(g),
  tipps: ['Vergleiche mit dem rechten Winkel (\\(90^\\circ\\)) und dem gestreckten Winkel (\\(180^\\circ\\)).', 'Die Hälfte eines rechten Winkels sind \\(45^\\circ\\).'], loesung: `ungefähr \\(${g}^\\circ\\)` });

function uhrBild(h, halb) {
  const Z = zeichnung({ breite: 170, hoehe: 170 }), M = [0, 0];
  Z.kreis(M, 4, { farbe: FARBE.tinte, dicke: 2.4, fill: '#fff' });
  for (let i = 1; i <= 12; i++) { const r = 90 - 30 * i; Z.linie(dir(r, 3.6), dir(r, 4), { farbe: FARBE.tinte, dicke: i % 3 ? 1.2 : 2.6 }); if (i % 3 === 0) Z.text(dir(r, 2.9), String(i), { size: 14 }); }
  const std = 90 - 30 * h - (halb ? 15 : 0), min = halb ? -90 : 90;
  Z.linie(M, dir(std, 1.7), { dicke: 4.5, farbe: FARBE.linie }).linie(M, dir(min, 2.45), { dicke: 2.5, farbe: FARBE.rot }).punkt(M);
  return Z.svg(`Uhr, die ${h} Uhr${halb ? ' 30' : ''} anzeigt`, { max: 200 });
}

function artAufgabe(stufe) {
  if (stufe === 'schwer') {
    const halb = Math.random() < 0.5, h = wahl(halb ? [1, 2, 3, 4, 7, 8, 9, 10] : [1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
    const std = 30 * h + (halb ? 15 : 0), diff = Math.abs(std - (halb ? 180 : 0)), w = Math.min(diff, 360 - diff);
    const uhr = `${h}${halb ? ':30' : ':00'} Uhr`;
    return folge({ text: `Die Uhr zeigt ${uhr}.${uhrBild(h, halb)}`, schritte: [
      zahlSchritt({ id: 'w', titel: 'Kleinerer Winkel', frage: 'Wie groß ist der kleinere Winkel zwischen den beiden Zeigern?', felder: [winkelFeld('\\alpha =', w)],
        tipps: ['Von einer Zahl zur nächsten sind es \\(360^\\circ : 12 = 30^\\circ\\).', halb ? 'Um halb steht der Stundenzeiger genau zwischen zwei Zahlen.' : 'Zähle die Zahlenschritte zwischen den Zeigern.'],
        loesung: halb ? `Der Stundenzeiger steht bei \\(${std}^\\circ\\), der Minutenzeiger bei \\(180^\\circ\\) (ab der 12). \\(\\alpha = ${w}^\\circ\\)` : (w === 30 ? `Ein Zahlenschritt: \\(${w}^\\circ\\)` : `\\(${w / 30} \\cdot 30^\\circ = ${w}^\\circ\\)`),
        falsch: halb ? [{ werte: [Math.abs(30 * h - 180) > 180 ? 360 - Math.abs(30 * h - 180) : Math.abs(30 * h - 180)], hinweis: 'Um halb ist der Stundenzeiger schon eine halbe Stunde weitergewandert.' }] : [] }),
      zahlSchritt({ id: 'r', titel: 'Größerer Winkel', frage: 'Wie groß ist der überstumpfe Winkel, der den Kreis ergänzt?', felder: [winkelFeld('\\beta =', 360 - w)],
        tipps: ['Beide Winkel zusammen ergeben den Vollwinkel \\(360^\\circ\\).'], loesung: `\\(\\beta = 360^\\circ - ${w}^\\circ = ${360 - w}^\\circ\\)` }),
    ] });
  }
  const g = stufe === 'leicht' ? wahl([30, 45, 60, 90, 120, 135, 150]) : wahl([30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]);
  const a0 = stufe === 'leicht' ? wahl([0, 0, 15, 30]) : 5 * zufall(0, 71);
  return folge({ text: `Betrachte den Winkel.${winkelBild(g, a0)}`, schritte: [
    auswahlSchritt({ id: 'a', titel: 'Winkelart', frage: 'Welche Winkelart ist markiert?', optionen: stufe === 'leicht' ? ART.slice(0, 3) : ART, soll: artVon(g),
      tipps: ['Ein rechter Winkel sieht aus wie die Ecke eines Blattes.', 'Achte darauf, auf welcher Seite der Bogen liegt.'], loesung: artText(g) }),
    schaetzSchritt(g, stufe === 'leicht' ? [30, 60, 90, 120, 150, 170] : [30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]),
  ] });
}

function messenAufgabe(stufe) {
  let schenkel, g, wo;
  if (stufe === 'leicht') { g = wahl([20, 30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150, 160]); schenkel = [0, g]; wo = 'außen'; }
  else if (stufe === 'mittel') {
    do g = zufall(17, 163); while (Math.abs(g - 90) < 4 || g % 5 === 0);
    const links = Math.random() < 0.6; schenkel = links ? [180, 180 - g] : [0, g]; wo = links ? 'innen' : 'außen';
  } else {
    let a, b;
    do { a = 5 * zufall(2, 14); b = a + 5 * zufall(5, 24); } while (b > 170 || b - a === 90);
    schenkel = [a, b]; g = b - a; wo = 'beide';
  }
  const bild = winkelmesserBild(schenkel, { label: 'Winkelmesser mit zwei Skalen und zwei Schenkeln durch den Scheitel S' });
  const artSchritt = auswahlSchritt({ id: 'a', titel: 'Erst schauen', frage: 'Ist der Winkel zwischen den roten Schenkeln spitz oder stumpf?', optionen: [ART[0], ART[2]], soll: artVon(g),
    tipps: ['Kleiner als die Ecke eines Blattes: spitz. Größer: stumpf.'], loesung: artText(g) });
  const lese = zahlSchritt({ id: 'g', titel: 'Ablesen', frage: 'Wie groß ist der Winkel zwischen den beiden Schenkeln?', felder: [winkelFeld('\\alpha =', g)], tol: 1.01,
    tipps: wo === 'beide'
      ? ['Kein Schenkel liegt bei 0. Lies beide Schenkel auf derselben Skala ab.', 'Der Winkel ist der Unterschied der beiden Werte.']
      : [`Ein Schenkel liegt auf der Grundlinie. Nimm die Skala, die dort bei 0 beginnt.`, 'Zähle von 0 aus: große Striche sind Zehner, mittlere Fünfer, kleine Einer.'],
    loesung: wo === 'beide' ? `Äußere Skala: \\(${schenkel[1]}^\\circ - ${schenkel[0]}^\\circ = ${g}^\\circ\\)` : `Die ${wo === 'innen' ? 'innere' : 'äußere'} Skala beginnt am Schenkel bei 0: \\(\\alpha = ${g}^\\circ\\)`,
    falsch: wo === 'beide'
      ? [{ werte: [schenkel[1]], hinweis: 'Du hast nur einen Schenkel abgelesen. Der andere liegt nicht bei 0.' }]
      : [{ werte: [180 - g], hinweis: 'Du hast die andere Skala abgelesen. Beginne dort bei 0, wo der Schenkel auf der Grundlinie liegt.' }] });
  const schritte = [artSchritt, lese];
  if (stufe === 'schwer') schritte.push(zahlSchritt({ id: 'u', titel: 'Überstumpfer Winkel', frage: 'Wie groß ist der überstumpfe Winkel, den dieselben Schenkel bilden?', felder: [winkelFeld('\\beta =', 360 - g)], tol: 1.01,
    tipps: ['Der Winkelmesser reicht nur bis \\(180^\\circ\\). Nutze den Vollwinkel.'], loesung: `\\(\\beta = 360^\\circ - ${g}^\\circ = ${360 - g}^\\circ\\)` }));
  return folge({ text: `Lies den Winkel am Winkelmesser ab. Eine Abweichung von \\(1^\\circ\\) ist in Ordnung.${bild}`, schritte });
}

function dreieckMitAussen(a, b) {
  const [A, B, C] = dreieckWSW(6, a, b), D = [8.2, 0];
  const Z = zeichnung({ breite: 270, hoehe: 170 });
  Z.vieleck([A, B, C], { ecken: ['A', '', 'C'], winkel: [`${a}°`, '', 'γ'] });
  Z.text(B, 'B', { dy: 15 });
  Z.linie(B, D, { strich: true }).bogen(B, C, A, { text: `${b}°`, r: 22 }).bogen(B, D, C, { text: 'δ', farbe: FARBE.gruen, r: 18 });
  return Z.svg('Dreieck ABC, die Seite AB ist über B hinaus verlängert. Bei B liegt außen der Winkel delta.');
}

function berechnenAufgabe(stufe) {
  if (stufe === 'leicht') {
    let a, k;
    do a = 5 * zufall(5, 31); while (a === 90);
    k = zufall(15, 75);
    const neben = zeichnung({ breite: 240, hoehe: 110 });
    neben.linie([-4, 0], [4, 0]).linie([0, 0], dir(a, 3)).bogen([0, 0], [1, 0], dir(a), { text: `${a}°` }).bogen([0, 0], dir(a), [-1, 0], { text: 'β', farbe: FARBE.gruen });
    const ecke = zeichnung({ breite: 150, hoehe: 130 });
    ecke.linie([0, 0], [4, 0]).linie([0, 0], [0, 4]).linie([0, 0], dir(k, 4)).bogen([0, 0], [1, 0], dir(k), { text: `${k}°`, r: 34 }).bogen([0, 0], dir(k), [0, 1], { text: 'ε', farbe: FARBE.gruen, r: 24 }).recht([0, 0], [1, 0], [0, 1], { farbe: FARBE.grau, s: 11 });
    return folge({ text: 'Berechne die grün markierten Winkel.', schritte: [
      zahlSchritt({ id: 'n', titel: 'An der Geraden', frage: `Wie groß ist \\(\\beta\\)?${neben.svg('Halbgerade auf einer Geraden, links der Winkel beta, rechts der gegebene Winkel')}`, felder: [winkelFeld('\\beta =', 180 - a)],
        tipps: ['Beide Winkel bilden zusammen einen gestreckten Winkel.'], loesung: `\\(\\beta = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ\\)`, falsch: [{ werte: [360 - a], hinweis: 'Ein gestreckter Winkel hat \\(180^\\circ\\), nicht \\(360^\\circ\\).' }] }),
      zahlSchritt({ id: 'e', titel: 'Im rechten Winkel', frage: `Der rechte Winkel ist geteilt. Wie groß ist \\(\\varepsilon\\)?${ecke.svg('Rechter Winkel, durch einen Strahl in zwei Teile geteilt')}`, felder: [winkelFeld('\\varepsilon =', 90 - k)],
        tipps: ['Beide Teile zusammen ergeben \\(90^\\circ\\).'], loesung: `\\(\\varepsilon = 90^\\circ - ${k}^\\circ = ${90 - k}^\\circ\\)`, falsch: [{ werte: [180 - k], hinweis: 'Hier ist es ein rechter Winkel: \\(90^\\circ\\).' }] }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = zufall(35, 75), b = zufall(35, 75), c = 180 - a - b;
    return folge({ text: `Im Dreieck \\(ABC\\) sind zwei Winkel gegeben.${dreieckMitAussen(a, b)}`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Dritter Winkel', frage: 'Wie groß ist \\(\\gamma\\)?', felder: [winkelFeld('\\gamma =', c)], tipps: ['Die Winkelsumme im Dreieck ist \\(180^\\circ\\).'], loesung: `\\(\\gamma = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ\\)` }),
      zahlSchritt({ id: 'd', titel: 'Außenwinkel', frage: 'Wie groß ist \\(\\delta\\) außen bei \\(B\\)?', felder: [winkelFeld('\\delta =', 180 - b)], tipps: ['\\(\\delta\\) und der Innenwinkel bei \\(B\\) sind Nebenwinkel.'], loesung: `\\(\\delta = 180^\\circ - ${b}^\\circ = ${180 - b}^\\circ\\)` }),
    ] });
  }
  let d, x;
  do { x = zufall(20, 45); d = 180 - 3 * x; } while (d < 30 || d === x || d === 2 * x);
  const Z = zeichnung({ breite: 290, hoehe: 130 });
  Z.linie([-4, 0], [4, 0]).linie([0, 0], dir(x, 3.2)).linie([0, 0], dir(x + d, 3.2))
    .bogen([0, 0], [1, 0], dir(x), { text: 'α', r: 40 }).bogen([0, 0], dir(x), dir(x + d), { text: `${d}°`, farbe: FARBE.gruen, r: 26 }).bogen([0, 0], dir(x + d), [-1, 0], { text: 'β', r: 34 });
  return folge({ text: `Auf einer Geraden liegen drei Winkel nebeneinander. \\(\\beta\\) ist doppelt so groß wie \\(\\alpha\\).${Z.svg('Gestreckter Winkel, durch zwei Strahlen in die Winkel alpha, einen gegebenen Winkel und beta geteilt')}`, schritte: [
    zahlSchritt({ id: 'x', titel: 'Kleiner Winkel', frage: 'Wie groß ist \\(\\alpha\\)?', felder: [winkelFeld('\\alpha =', x)],
      tipps: [`Ziehe zuerst die \\(${d}^\\circ\\) von \\(180^\\circ\\) ab.`, 'Der Rest besteht aus drei gleichen Teilen: einmal \\(\\alpha\\) und zweimal \\(\\alpha\\).'], loesung: `\\((180^\\circ - ${d}^\\circ) : 3 = ${x}^\\circ\\)`, falsch: [{ werte: [(180 - d) / 2], hinweis: '\\(\\beta\\) ist doppelt so groß wie \\(\\alpha\\). Es sind also drei Teile, nicht zwei.' }] }),
    zahlSchritt({ id: 'b', titel: 'Großer Winkel', frage: 'Wie groß ist \\(\\beta\\)?', felder: [winkelFeld('\\beta =', 2 * x)], tipps: ['\\(\\beta = 2 \\cdot \\alpha\\)'], loesung: `\\(\\beta = 2 \\cdot ${x}^\\circ = ${2 * x}^\\circ\\)` }),
  ] });
}

// Viereck mit den gegebenen Winkeln zeichnen; null, wenn keine schöne Figur entsteht
function viereck(al, be, de) {
  for (const f of [0.7, 0.55, 0.9, 1.15, 0.4]) { const v = viereckWinkel(al, be, de, 6, 6 * f); if (v) return v; }
  return null;
}
function viereckBild(v, winkel) {
  const Z = zeichnung({ breite: 250, hoehe: 180 });
  Z.vieleck(v, { ecken: ['A', 'B', 'C', 'D'], winkel });
  return Z.svg('Viereck ABCD mit beschrifteten Winkeln');
}

function viereckAufgabe(stufe) {
  if (stufe === 'leicht') {
    let b, v;
    do { b = zufall(50, 130); v = b !== 90 && viereck(90, b, 90); } while (!v);
    const de = 180 - b;
    return folge({ text: `Ein Viereck hat bei \\(A\\) und bei \\(D\\) einen rechten Winkel.${viereckBild(v, [true, `${b}°`, 'γ', true])}`, schritte: [
      zahlSchritt({ id: 'd', titel: 'Vierter Winkel', frage: 'Wie groß ist \\(\\gamma\\)?', felder: [winkelFeld('\\gamma =', de)], tipps: ['Die Winkelsumme im Viereck ist \\(360^\\circ\\).', 'Die beiden rechten Winkel sind zusammen \\(180^\\circ\\).'], loesung: `\\(\\gamma = 360^\\circ - 90^\\circ - 90^\\circ - ${b}^\\circ = ${de}^\\circ\\)` }),
      auswahlSchritt({ id: 'a', titel: 'Winkelart', frage: 'Welche Winkelart ist \\(\\gamma\\)?', optionen: ART.slice(0, 3), soll: artVon(de), tipps: ['Vergleiche mit \\(90^\\circ\\).'], loesung: artText(de) }),
    ] });
  }
  if (stufe === 'mittel') {
    let a, b, c, d, v;
    do { a = zufall(55, 125); b = zufall(55, 125); c = zufall(55, 125); d = 360 - a - b - c; v = d >= 50 && d <= 140 && viereck(a, b, d); } while (!v);
    return folge({ text: `Im Viereck \\(ABCD\\) sind drei Winkel gegeben.${viereckBild(v, [`${a}°`, `${b}°`, `${c}°`, 'δ'])}`, schritte: [
      zahlSchritt({ id: 'd', titel: 'Vierter Winkel', frage: 'Wie groß ist \\(\\delta\\)?', felder: [winkelFeld('\\delta =', d)], tipps: ['Die Winkelsumme im Viereck ist \\(360^\\circ\\).'], loesung: `\\(\\delta = 360^\\circ - ${a}^\\circ - ${b}^\\circ - ${c}^\\circ = ${d}^\\circ\\)`, falsch: [{ werte: [180 - a - b - c], hinweis: 'Im Viereck sind es \\(360^\\circ\\), nicht \\(180^\\circ\\).' }] }),
      zahlSchritt({ id: 'n', titel: 'Nebenwinkel', frage: 'Wie groß ist der Nebenwinkel von \\(\\delta\\)?', felder: [winkelFeld('\\delta\' =', 180 - d)], tipps: ['Nebenwinkel ergänzen sich zu \\(180^\\circ\\).'], loesung: `\\(180^\\circ - ${d}^\\circ = ${180 - d}^\\circ\\)` }),
    ] });
  }
  let b, c, d, v;
  do { b = zufall(60, 130); c = zufall(60, 130); const rest = 360 - b - c; d = rest / 3; v = Number.isInteger(d) && d >= 40 && 2 * d <= 140 && viereck(2 * d, b, d); } while (!v);
  return folge({ text: `Im Viereck \\(ABCD\\) ist \\(\\alpha\\) doppelt so groß wie \\(\\delta\\).${viereckBild(v, ['α', `${b}°`, `${c}°`, 'δ'])}`, schritte: [
    zahlSchritt({ id: 's', titel: 'Rest zur Winkelsumme', frage: 'Wie groß sind \\(\\alpha\\) und \\(\\delta\\) zusammen?', felder: [winkelFeld('\\alpha + \\delta =', 3 * d)], tipps: ['Die Winkelsumme im Viereck ist \\(360^\\circ\\).'], loesung: `\\(360^\\circ - ${b}^\\circ - ${c}^\\circ = ${3 * d}^\\circ\\)` }),
    zahlSchritt({ id: 'w', titel: 'Beide Winkel', frage: 'Wie groß sind \\(\\alpha\\) und \\(\\delta\\)?', felder: [winkelFeld('\\alpha =', 2 * d), winkelFeld('\\delta =', d)], tipps: ['\\(\\alpha\\) sind zwei Teile, \\(\\delta\\) ist ein Teil.'], loesung: `\\(\\delta = ${3 * d}^\\circ : 3 = ${d}^\\circ\\), \\(\\alpha = 2 \\cdot ${d}^\\circ = ${2 * d}^\\circ\\)`, falsch: [{ werte: [d, 2 * d], hinweis: '\\(\\alpha\\) ist der größere Winkel.' }] }),
  ] });
}

const GEN = { art: artAufgabe, berechnen: berechnenAufgabe, viereck: viereckAufgabe, messen: messenAufgabe };
export const arten = [
  { id: 'art', titel: 'Winkelart und Schätzen' },
  { id: 'messen', titel: 'Winkel ablesen' },
  { id: 'berechnen', titel: 'Fehlende Winkel' },
  { id: 'viereck', titel: 'Winkel im Viereck' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
