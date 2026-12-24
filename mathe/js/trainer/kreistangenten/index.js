// Trainer: Tangenten am Kreis – Berührradius, Tangentenabschnitte, Winkel zwischen zwei Tangenten

import { wahl, zufall } from '../gemeinsam.js';
import { zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { kreisAufgabe, gradSchritt } from '../kreis/aufbau.js';
import { strecke, plus, minus, zahl, GRAU, DUNKEL, BLAU, ROT, GRUEN } from '../kreis/skizze.js';

export const titel = 'Tangenten am Kreis';
export const stufen = ['leicht', 'mittel', 'schwer'];

// Tripel (r, t, d): Radius, Tangentenabschnitt, Abstand Mittelpunkt–Punkt
const TRIPEL = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29], [21, 20, 29]];
const EINHEITEN = ['cm', 'mm', 'dm', 'm'];
const ATAN = (y, x) => (Math.atan2(y, x) * 180) / Math.PI;

// Lage: M links, P rechts auf der Achse, Berührpunkte B1 (oben), B2 (unten); Maßstab so, dass alles passt
function lage(r, d) {
  const s = 8.6 / (d + r), M = [-(d - r) * s / 2, 0], P = [M[0] + d * s, 0];
  const t = Math.sqrt(d * d - r * r);
  const B1 = [M[0] + (r * r / d) * s, (r * t / d) * s], B2 = [B1[0], -B1[1]];
  return { s, M, P, B1, B2, R: r * s, Z: [(M[0] - r * s + P[0]) / 2, 0] };
}
const beschr = (p, q, text, farbe, dx = 0, dy = 0.4) => ({ x: (p[0] + q[0]) / 2 + dx, y: (p[1] + q[1]) / 2 + dy, text, farbe, size: 13 });
const ansicht = (L) => ({ x: L.P[0] - L.M[0] + L.R + 2.6, y: 2 * L.R + 2.4 });

// eine Tangente von P aus; gesucht t oder d
function laenge(stufe) {
  const [r, t, d] = wahl(TRIPEL.slice(0, stufe === 'leicht' ? 10 : TRIPEL.length));
  const ges = stufe === 'leicht' ? wahl(['t', 't', 'd']) : wahl(['t', 'd', 'r']);
  const u = wahl(EINHEITEN), cm = `\\text{ ${u}}`;
  const L = lage(r, d), werte = { r, t, d };
  const text = { r: `r = ${r}\\,\\text{${u}}`, t: `\\overline{BP} = ${t}\\,\\text{${u}}`, d: `\\overline{MP} = ${d}\\,\\text{${u}}` };
  const formel = { t: `\\overline{BP} = \\sqrt{${d}^2 - ${r}^2} = ${t}${cm}`, d: `\\overline{MP} = \\sqrt{${r}^2 + ${t}^2} = ${d}${cm}`, r: `r = \\sqrt{${d}^2 - ${t}^2} = ${r}${cm}` };
  const lab = { t: '\\overline{BP} =', d: '\\overline{MP} =', r: 'r =' };
  const linie = { r: [L.M, L.B1], t: [L.B1, L.P], d: [L.M, L.P] };
  return kreisAufgabe({
    text: 'Die Gerade durch \\(P\\) berührt den Kreis mit Mittelpunkt \\(M\\) im Punkt \\(B\\).', tex: Object.keys(text).filter((k) => k !== ges).map((k) => text[k]),
    R: L.R, mitte: L.M, zentrum: L.Z, ansicht: ansicht(L),
    punkte: [['M', L.M, [-0.5, 0]], ['B', L.B1], ['P', L.P]],
    linien: [strecke(L.M, L.B1, DUNKEL), strecke(plus(L.B1, minus(L.B1, L.P), 0.35), L.P, '#7c3aed', 2.2), strecke(L.M, L.P, DUNKEL)],
    winkelListe: [{ S: L.B1, P: L.M, Q: L.P, sym: '', wert: 90, schritt: 'w', recht: true }],
    extra: (gez) => ({ texte: ['r', 't', 'd'].map((k) => (k === ges ? beschr(...linie[k], gez.has('l') ? `${werte[k]} ${u}` : '?', gez.has('l') ? GRUEN : ROT, k === 'd' ? 0 : -0.35, k === 'd' ? -0.45 : 0.4) : beschr(...linie[k], `${werte[k]} ${u}`, BLAU, k === 'd' ? 0 : -0.35, k === 'd' ? -0.45 : 0.4))) }),
    schritte: [
      gradSchritt({ id: 'w', titel: 'Winkel bei B', frage: 'Wie groß ist der Winkel \\(\\angle MBP\\) zwischen Berührradius und Tangente?', label: '\\angle MBP =', soll: 90, tipps: ['Eine Tangente steht immer senkrecht auf dem Berührradius.'], loesung: '\\(\\angle MBP = 90^\\circ\\) – das Dreieck \\(MBP\\) ist rechtwinklig.' }),
      zahlSchritt({ id: 'l', titel: 'Länge', frage: `Berechne \\(${lab[ges].slice(0, -2)}\\).`, felder: [{ label: lab[ges], soll: werte[ges], nach: cm }], tipps: [ges === 'd' ? '\\(\\overline{MP}\\) liegt dem rechten Winkel gegenüber – sie ist die Hypotenuse.' : 'Pythagoras im Dreieck \\(MBP\\); die Hypotenuse ist \\(\\overline{MP}\\).', `\\(${formel[ges].split(' = ').slice(0, 2).join(' = ')}\\)`], loesung: `\\(${formel[ges]}\\)`,
        falsch: ges === 'd' ? [{ werte: [Math.sqrt(Math.abs(t * t - r * r))], hinweis: 'Gesucht ist die Hypotenuse – addieren.' }] : [{ werte: [Math.hypot(d, ges === 't' ? r : t)], hinweis: 'Gesucht ist eine Kathete – subtrahieren.' }] }),
    ],
  });
}

// zwei Tangenten von P aus, Winkel bei P gegeben
function zweiWinkel() {
  const ph = 2 * zufall(15, 60), r = 3, d = r / Math.sin((ph / 2) * Math.PI / 180);
  const L = lage(r, d);
  return kreisAufgabe({
    text: 'Von \\(P\\) aus berühren zwei Tangenten den Kreis mit Mittelpunkt \\(M\\) in \\(A\\) und \\(B\\).', tex: `\\varphi = \\angle APB = ${ph}^\\circ`,
    R: L.R, mitte: L.M, zentrum: L.Z, ansicht: ansicht(L),
    punkte: [['M', L.M, [-0.5, 0]], ['A', L.B1], ['B', L.B2], ['P', L.P]],
    linien: [strecke(L.M, L.B1, GRAU, 1.6), strecke(L.M, L.B2, GRAU, 1.6), strecke(L.B1, L.P, '#7c3aed', 2.2), strecke(L.B2, L.P, '#7c3aed', 2.2), strecke(L.M, L.P, GRAU, 1.4)],
    winkelListe: [
      { S: L.P, P: L.B1, Q: L.B2, sym: 'φ', wert: ph, abstand: 1.5, dy: 0.4 },
      { S: L.B1, P: L.M, Q: L.P, sym: '', wert: 90, schritt: 'mu', recht: true, nurNach: true },
      { S: L.B2, P: L.M, Q: L.P, sym: '', wert: 90, schritt: 'mu', recht: true, nurNach: true },
      { S: L.M, P: L.B1, Q: L.B2, sym: 'μ', wert: 180 - ph, schritt: 'mu', abstand: 0.75 },
      { S: L.P, P: L.M, Q: L.B1, sym: 'ψ', wert: ph / 2, schritt: 'ps', abstand: 1.9, nurNach: true, r: 40 },
    ],
    schritte: [
      gradSchritt({ id: 'mu', titel: 'Winkel bei M', frage: 'Wie groß ist \\(\\mu = \\angle AMB\\)?', label: '\\mu =', soll: 180 - ph, tipps: ['Bei \\(A\\) und \\(B\\) sind rechte Winkel (Tangente ⟂ Radius).', 'Winkelsumme im Viereck \\(MAPB\\): \\(360^\\circ\\).'], loesung: `\\(\\mu = 360^\\circ - 90^\\circ - 90^\\circ - ${ph}^\\circ = ${180 - ph}^\\circ\\)`, falsch: [[360 - ph, 'Die beiden rechten Winkel bei \\(A\\) und \\(B\\) gehören auch zur Winkelsumme.'], [2 * ph, 'Hier gibt es keinen Umfangswinkel – nutze die Winkelsumme im Viereck.']] }),
      gradSchritt({ id: 'ps', titel: 'Halber Winkel', frage: 'Die Strecke \\(MP\\) halbiert den Winkel bei \\(P\\). Wie groß ist \\(\\psi = \\angle MPA\\)?', label: '\\psi =', soll: ph / 2, tipps: ['Die Figur ist symmetrisch zur Geraden \\(MP\\) (Drachenviereck).'], loesung: `\\(\\psi = \\frac{${ph}^\\circ}{2} = ${ph / 2}^\\circ\\)` }),
    ],
  });
}

// Drachenviereck MAPB: Tangentenabschnitt, Fläche, Winkel
const stufenSchritte = (stufe, [t, A, w, s]) => ({ leicht: [t, A], mittel: [t, A, s], schwer: [t, w, s] })[stufe];
function drachen(stufe) {
  const [r, t, d] = wahl(TRIPEL), u = wahl(EINHEITEN), cm = `\\text{ ${u}}`;
  const L = lage(r, d), ph = 2 * ATAN(r, t);
  return kreisAufgabe({
    text: 'Von \\(P\\) aus berühren zwei Tangenten den Kreis mit Mittelpunkt \\(M\\) in \\(A\\) und \\(B\\).', tex: [`r = ${r}\\,\\text{${u}}`, `\\overline{MP} = ${d}\\,\\text{${u}}`],
    R: L.R, mitte: L.M, zentrum: L.Z, ansicht: ansicht(L),
    punkte: [['M', L.M, [-0.5, 0]], ['A', L.B1], ['B', L.B2], ['P', L.P]],
    linien: [strecke(L.M, L.B1, DUNKEL), strecke(L.M, L.B2, DUNKEL), strecke(L.B1, L.P, '#7c3aed', 2.2), strecke(L.B2, L.P, '#7c3aed', 2.2), strecke(L.M, L.P, GRAU, 1.4)],
    winkelListe: [
      { S: L.B1, P: L.M, Q: L.P, sym: '', wert: 90, schritt: 't', recht: true, nurNach: true },
      { S: L.B2, P: L.M, Q: L.P, sym: '', wert: 90, schritt: 't', recht: true, nurNach: true },
      { S: L.P, P: L.B1, Q: L.B2, sym: 'φ', wert: ph, text: `${zahl(ph, 1)}°`, schritt: 'w', abstand: 1.5, dy: 0.4 },
    ],
    extra: (gez) => ({ polygone: gez.has('A') ? [{ punkte: [L.M, L.B1, L.P, L.B2], farbe: '#0d9488', fuellen: true, breite: 0.1 }] : [], texte: [beschr(L.B1, L.P, gez.has('t') ? `${t} ${u}` : '?', gez.has('t') ? GRUEN : ROT, 0.2, 0.4)] }),
    schritte: stufenSchritte(stufe, [
      zahlSchritt({ id: 't', titel: 'Tangentenabschnitt', frage: 'Wie lang ist \\(\\overline{AP}\\)?', felder: [{ label: '\\overline{AP} =', soll: t, nach: cm }], tipps: ['Dreieck \\(MAP\\) ist rechtwinklig bei \\(A\\), Hypotenuse \\(\\overline{MP}\\).'], loesung: `\\(\\overline{AP} = \\sqrt{${d}^2 - ${r}^2} = ${t}${cm}\\)`, falsch: [{ werte: [Math.hypot(d, r)], hinweis: 'Gesucht ist eine Kathete – subtrahieren.' }] }),
      zahlSchritt({ id: 'A', titel: 'Fläche des Drachenvierecks', frage: 'Wie groß ist der Flächeninhalt des Vierecks \\(MAPB\\)?', felder: [{ label: 'A =', soll: r * t, nach: `\\text{ ${u}}^2` }], tipps: ['Das Viereck besteht aus zwei rechtwinkligen Dreiecken \\(MAP\\) und \\(MBP\\).', '\\(A = 2 \\cdot \\frac{1}{2} \\cdot r \\cdot \\overline{AP}\\)'], loesung: `\\(A = 2 \\cdot \\frac{1}{2} \\cdot ${r} \\cdot ${t} = ${r * t}${cm}^2\\)`, falsch: [{ werte: [r * t / 2], hinweis: 'Das ist nur ein Dreieck – es sind zwei.' }] }),
      zahlSchritt({ id: 'w', titel: 'Winkel zwischen den Tangenten', frage: 'Wie groß ist \\(\\varphi = \\angle APB\\) (auf eine Nachkommastelle)?', felder: [{ label: '\\varphi \\approx', soll: ph, nach: '^\\circ' }], tol: 0.06, tipps: ['Im Dreieck \\(MAP\\): \\(\\tan\\frac{\\varphi}{2} = \\frac{r}{\\overline{AP}}\\).'], loesung: `\\(\\frac{\\varphi}{2} = \\tan^{-1}\\left(\\frac{${r}}{${t}}\\right) \\approx ${zahl(ph / 2, 2).replace(',', '{,}')}^\\circ \\Rightarrow \\varphi \\approx ${zahl(ph, 1).replace(',', '{,}')}^\\circ\\)`, falsch: [{ werte: [ph / 2], hinweis: 'Das ist erst der halbe Winkel.' }] }),
      zahlSchritt({ id: 's', titel: 'Berührsehne', frage: 'Wie lang ist die Sehne \\(\\overline{AB}\\)? Runde auf zwei Nachkommastellen.', felder: [{ label: '\\overline{AB} \\approx', soll: (2 * r * t) / d, nach: cm }], tipps: ['Im Drachenviereck stehen die Diagonalen senkrecht aufeinander.', 'Fläche \\(A = \\tfrac12 \\cdot \\overline{MP} \\cdot \\overline{AB}\\), nach \\(\\overline{AB}\\) umstellen.'], loesung: `\\(\\overline{AB} = \\frac{2 \\cdot ${r * t}}{${d}} \\approx ${zahl((2 * r * t) / d, 2).replace(',', '{,}')}${cm}\\)` }),
    ]),
  });
}

// Punkt im Abstand a von der Kreislinie: Radius rückwärts
function radiusGesucht() {
  const [r, t, d] = wahl(TRIPEL), k = wahl([1, 2, 3]), u = wahl(EINHEITEN), cm = `\\text{ ${u}}`;
  const [R, T, D] = [r * k, t * k, d * k], a = D - R, L = lage(R, D);
  return kreisAufgabe({
    text: `Ein Punkt \\(P\\) ist ${a} ${u} von der Kreislinie entfernt (gemessen in Richtung Mittelpunkt \\(M\\)). Der Tangentenabschnitt von \\(P\\) zum Berührpunkt \\(B\\) ist ${T} ${u} lang.`, tex: [`a = ${a}\\,\\text{${u}}`, `\\overline{BP} = ${T}\\,\\text{${u}}`],
    R: L.R, mitte: L.M, zentrum: L.Z, ansicht: ansicht(L),
    punkte: [['M', L.M, [-0.5, 0]], ['B', L.B1], ['P', L.P]],
    linien: [strecke(L.M, L.B1, DUNKEL), strecke(L.B1, L.P, '#7c3aed', 2.2), strecke(L.M, L.P, DUNKEL)],
    winkelListe: [{ S: L.B1, P: L.M, Q: L.P, sym: '', wert: 90, recht: true }],
    extra: (gez) => ({ texte: [beschr(L.M, L.B1, gez.has('r') ? `r = ${R}` : 'r = ?', gez.has('r') ? GRUEN : ROT, -0.45, 0.4), beschr(L.B1, L.P, `${T}`, BLAU), beschr([L.M[0] + L.R, 0], L.P, `a = ${a}`, BLAU, 0, -0.45)] }),
    schritte: [
      zahlSchritt({ id: 'r', titel: 'Radius', frage: 'Wie groß ist der Radius \\(r\\)?', felder: [{ label: 'r =', soll: R, nach: cm }], tipps: [`Es gilt \\(\\overline{MP} = r + ${a}\\).`, `Pythagoras: \\(r^2 + ${T}^2 = (r + ${a})^2\\). Die \\(r^2\\) fallen weg.`], loesung: `\\(r^2 + ${T}^2 = r^2 + ${2 * a}r + ${a * a} \\Rightarrow r = \\frac{${T * T} - ${a * a}}{${2 * a}} = ${R}${cm}\\)` }),
      zahlSchritt({ id: 'd', titel: 'Abstand zum Mittelpunkt', frage: 'Wie weit ist \\(P\\) vom Mittelpunkt entfernt?', felder: [{ label: '\\overline{MP} =', soll: D, nach: cm }], tipps: ['\\(\\overline{MP} = r + a\\)'], loesung: `\\(\\overline{MP} = ${R} + ${a} = ${D}${cm}\\)` }),
    ],
  });
}

// zwei Tangenten: Winkel bei M gegeben
function zweiRueckwaerts() {
  const ph = 2 * zufall(15, 60), r = 3, L = lage(r, r / Math.sin((ph / 2) * Math.PI / 180)), mu = 180 - ph;
  return kreisAufgabe({
    text: 'Von \\(P\\) aus berühren zwei Tangenten den Kreis mit Mittelpunkt \\(M\\) in \\(A\\) und \\(B\\).', tex: `\\mu = \\angle AMB = ${mu}^\\circ`,
    R: L.R, mitte: L.M, zentrum: L.Z, ansicht: ansicht(L),
    punkte: [['M', L.M, [-0.5, 0]], ['A', L.B1], ['B', L.B2], ['P', L.P]],
    linien: [strecke(L.M, L.B1, GRAU, 1.6), strecke(L.M, L.B2, GRAU, 1.6), strecke(L.B1, L.P, '#7c3aed', 2.2), strecke(L.B2, L.P, '#7c3aed', 2.2), strecke(L.B1, L.B2, DUNKEL, 1.6)],
    winkelListe: [{ S: L.M, P: L.B1, Q: L.B2, sym: 'μ', wert: mu, abstand: 0.75 }, { S: L.P, P: L.B1, Q: L.B2, sym: 'φ', wert: ph, schritt: 'ph', abstand: 1.5, dy: 0.4 }, { S: L.B1, P: L.P, Q: L.B2, sym: 'β', wert: mu / 2, schritt: 'be', abstand: 0.9 }],
    schritte: [
      gradSchritt({ id: 'ph', titel: 'Winkel bei P', frage: 'Wie groß ist \\(\\varphi = \\angle APB\\)?', label: '\\varphi =', soll: ph, tipps: ['Bei \\(A\\) und \\(B\\) sind rechte Winkel.', 'Winkelsumme im Viereck \\(MAPB\\): \\(360^\\circ\\).'], loesung: `\\(\\varphi = 180^\\circ - ${mu}^\\circ = ${ph}^\\circ\\)` }),
      gradSchritt({ id: 'be', titel: 'Winkel an der Sehne', frage: 'Wie groß ist \\(\\beta = \\angle BAP\\)?', label: '\\beta =', soll: mu / 2, tipps: ['Tangentenabschnitte sind gleich lang: \\(\\overline{AP} = \\overline{BP}\\).', 'Das Dreieck \\(ABP\\) ist gleichschenklig.'], loesung: `\\(\\beta = \\frac{180^\\circ - ${ph}^\\circ}{2} = ${mu / 2}^\\circ\\)` }),
    ],
  });
}

// Dreieck mit Inkreis: Tangentenabschnitte aus den drei Seiten
function inkreis() {
  let x, y, z;
  do { x = zufall(2, 9); y = zufall(2, 9); z = zufall(2, 9); } while (new Set([x, y, z]).size < 3);
  const c = x + y, a = y + z, b = x + z, s = x + y + z, u = 'cm';
  const rr = Math.sqrt((x * y * z) / s), k = 9 / c;
  const A = [-4.5, 0], B = [4.5, 0], cx = (b * b + c * c - a * a) / (2 * c), cy = Math.sqrt(b * b - cx * cx);
  const C = [A[0] + cx * k, cy * k], M = [A[0] + x * k, rr * k];
  const auf = (P, Q, len) => { const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + ((Q[0] - P[0]) / l) * len * k, P[1] + ((Q[1] - P[1]) / l) * len * k]; };
  const D = auf(A, B, x), E = auf(B, C, y), F = auf(A, C, x);
  const mitte = (P, Q, text, dx, dy) => ({ x: (P[0] + Q[0]) / 2 + dx, y: (P[1] + Q[1]) / 2 + dy, text, farbe: BLAU, size: 13 });
  const zentrum = [(A[0] + B[0]) / 2, C[1] / 2];
  return kreisAufgabe({
    text: `Der Inkreis des Dreiecks \\(ABC\\) berührt die Seite \\(AB\\) in \\(D\\), die Seite \\(BC\\) in \\(E\\) und die Seite \\(CA\\) in \\(F\\).`, tex: [`a = ${a}\\,\\text{cm}`, `b = ${b}\\,\\text{cm}`, `c = ${c}\\,\\text{cm}`],
    R: rr * k, mitte: M, zentrum, ansicht: { x: Math.max(11.5, C[1] * 1.3), y: C[1] + 2.4 },
    punkte: [['A', A, [-0.4, -0.3]], ['B', B, [0.4, -0.3]], ['C', C, [0, 0.45]], ['D', D, [0, -0.45]], ['E', E, [0.4, 0.25]], ['F', F, [-0.4, 0.25]]],
    linien: [strecke(A, B, DUNKEL), strecke(B, C, DUNKEL), strecke(C, A, DUNKEL)],
    extra: (gez) => ({ texte: [mitte(A, D, gez.has('x') ? `${x}` : 'x', 0, 0.4)] }),
    schritte: [
      zahlSchritt({ id: 's', titel: 'Halber Umfang', frage: 'Wie groß ist der halbe Umfang \\(s\\) des Dreiecks?', felder: [{ label: 's =', soll: s, nach: `\\text{ ${u}}` }], tipps: ['Alle drei Seiten addieren und halbieren.'], loesung: `\\(s = \\frac{${a} + ${b} + ${c}}{2} = ${s}\\text{ cm}\\)` }),
      zahlSchritt({ id: 'x', titel: 'Abschnitt bei A', frage: 'Wie lang ist \\(x = \\overline{AD}\\)?', felder: [{ label: 'x =', soll: x, nach: `\\text{ ${u}}` }], tipps: ['Von jeder Ecke sind beide Tangentenabschnitte gleich lang: \\(\\overline{AD} = \\overline{AF}\\).', 'Es gilt \\(x + a = s\\).'], loesung: `\\(x = s - a = ${s} - ${a} = ${x}\\text{ cm}\\)` }),
      zahlSchritt({ id: 'y', titel: 'Abschnitt bei B', frage: 'Wie lang ist \\(\\overline{BE}\\)?', felder: [{ label: '\\overline{BE} =', soll: y, nach: `\\text{ ${u}}` }], tipps: ['\\(\\overline{BE} = \\overline{BD}\\) und \\(\\overline{AD} + \\overline{DB} = c\\).'], loesung: `\\(\\overline{BE} = c - x = ${c} - ${x} = ${y}\\text{ cm}\\)` }),
    ],
  });
}

// Aufgabenarten: jede Art hat eigene Aufgaben in drei Stufen
const BAU = {
  eine: { leicht: () => laenge('leicht'), mittel: () => laenge('mittel'), schwer: radiusGesucht },
  zwei: { leicht: zweiWinkel, mittel: zweiRueckwaerts, schwer: inkreis },
  drachen: { leicht: () => drachen('leicht'), mittel: () => drachen('mittel'), schwer: () => drachen('schwer') },
};
export const arten = [
  { id: 'eine', titel: 'Eine Tangente' },
  { id: 'zwei', titel: 'Zwei Tangenten von außen' },
  { id: 'drachen', titel: 'Tangentenabschnitt und Drachenviereck' },
];
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(Object.keys(BAU));
  return (BAU[art][stufe] || BAU[art].mittel)();
}
