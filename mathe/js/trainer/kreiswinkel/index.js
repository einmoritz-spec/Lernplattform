// Trainer: Winkel am Kreis – Satz des Thales, Umfangs- und Mittelpunktswinkel, Sehnen-Tangenten-Winkel, Sehnenviereck

import { wahl, zufall, mischen, artZweig } from '../gemeinsam.js';
import { auf, plus, minus, strecke, rad, DUNKEL, GRAU } from '../kreis/skizze.js';
import { kreisAufgabe, gradSchritt } from '../kreis/aufbau.js';

export const titel = 'Winkel am Kreis';
export const stufen = ['leicht', 'mittel', 'schwer'];

const R = 4, M = [0, 0];
const g = (v) => `${v}^\\circ`;
const dreieck = (A, B, C, farbe = DUNKEL) => [strecke(A, B, farbe), strecke(B, C, farbe), strecke(C, A, farbe)];

// Satz des Thales: AB Durchmesser, C auf dem Kreis
function thales(stufe) {
  const al = zufall(22, 68), be = 90 - al;
  const A = auf(R, 180), B = auf(R, 0), C = auf(R, 2 * al);
  const W = { al: { S: A, P: B, Q: C, sym: 'α', wert: al }, be: { S: B, P: A, Q: C, sym: 'β', wert: be }, ga: { S: C, P: A, Q: B, sym: 'γ', wert: 90, recht: true, zeigeWert: true, abstand: 0.95 }, mu: { S: M, P: A, Q: C, sym: 'μ', wert: 2 * be, abstand: 0.9 } };
  const tGamma = gradSchritt({ id: 'ga', titel: 'Winkel bei C', frage: 'Wie groß ist \\(\\gamma\\)?', label: '\\gamma =', soll: 90, tipps: ['\\(AB\\) ist ein Durchmesser und \\(C\\) liegt auf dem Kreis – Satz des Thales.'], loesung: '\\(\\gamma = 90^\\circ\\) (Satz des Thales)', falsch: [[180 - al, 'Liegt \\(C\\) auf dem Kreis über dem Durchmesser, ist der Winkel bei \\(C\\) immer ein rechter.']] });
  if (stufe === 'leicht') {
    return kreisAufgabe({
      text: '\\(AB\\) ist ein Durchmesser des Kreises, \\(C\\) liegt auf dem Kreis.', tex: `\\alpha = ${g(al)}`,
      punkte: [['A', A], ['B', B], ['C', C], ['M', M, [0, -0.45]]], linien: dreieck(A, B, C),
      winkelListe: [{ ...W.al }, { ...W.ga, schritt: 'ga' }, { ...W.be, schritt: 'be' }],
      schritte: [tGamma, gradSchritt({ id: 'be', titel: 'Winkel bei B', frage: 'Wie groß ist \\(\\beta\\)?', label: '\\beta =', soll: be, tipps: ['Winkelsumme im Dreieck: \\(\\alpha + \\beta + \\gamma = 180^\\circ\\).'], loesung: `\\(\\beta = 180^\\circ - 90^\\circ - ${g(al)} = ${g(be)}\\)`, falsch: [[180 - al, 'Der rechte Winkel bei \\(C\\) zählt in der Winkelsumme mit.']] })],
    });
  }
  return kreisAufgabe({
    text: '\\(AB\\) ist ein Durchmesser des Kreises mit Mittelpunkt \\(M\\), \\(C\\) liegt auf dem Kreis.', tex: `\\beta = ${g(be)}`,
    punkte: [['A', A], ['B', B], ['C', C], ['M', M, [0, -0.45]]], linien: [...dreieck(A, B, C), strecke(M, C, GRAU, 1.6)],
    winkelListe: [{ ...W.be }, { ...W.ga, schritt: 'ga' }, { ...W.al, schritt: 'al' }, { ...W.mu, schritt: 'mu' }],
    schritte: [tGamma,
      gradSchritt({ id: 'al', titel: 'Winkel bei A', frage: 'Wie groß ist \\(\\alpha\\)?', label: '\\alpha =', soll: al, tipps: ['Winkelsumme im Dreieck \\(ABC\\).'], loesung: `\\(\\alpha = 90^\\circ - ${g(be)} = ${g(al)}\\)` }),
      gradSchritt({ id: 'mu', titel: 'Winkel bei M', frage: 'Wie groß ist der Winkel \\(\\mu = \\angle AMC\\)?', label: '\\mu =', soll: 2 * be, tipps: ['Das Dreieck \\(AMC\\) ist gleichschenklig (\\(MA = MC = r\\)) – also ist auch \\(\\angle MCA = \\alpha\\).', '\\(\\mu = 180^\\circ - 2\\alpha\\)'], loesung: `\\(\\mu = 180^\\circ - 2 \\cdot ${g(al)} = ${g(2 * be)}\\)`, falsch: [[180 - al, 'Im Dreieck \\(AMC\\) sind zwei Winkel gleich groß: beide Basiswinkel sind \\(\\alpha\\).']] })],
  });
}

// Umfangs- und Mittelpunktswinkel über der Sehne AB (C, D auf dem großen Bogen)
function umfang(stufe) {
  const mu = 2 * zufall(28, 75), ga = mu / 2;
  const A = auf(R, 270 - mu / 2), B = auf(R, 270 + mu / 2);
  const c = zufall(-25, 25), C = auf(R, 90 + c), D = auf(R, 90 + (c >= 0 ? -70 : 70));
  const wMu = { S: M, P: A, Q: B, sym: 'μ', wert: mu, abstand: 0.85 }, wGa = { S: C, P: A, Q: B, sym: 'γ', wert: ga, abstand: 1.3 };
  const sehne = [strecke(A, B), strecke(M, A, GRAU, 1.6), strecke(M, B, GRAU, 1.6), strecke(C, A), strecke(C, B)];
  if (stufe === 'leicht') {
    return kreisAufgabe({
      text: '\\(M\\) ist der Mittelpunkt. \\(C\\) und \\(D\\) liegen auf demselben Kreisbogen über der Sehne \\(AB\\).', tex: `\\mu = ${g(mu)}`,
      punkte: [['A', A], ['B', B], ['C', C], ['D', D], ['M', M, [0, 0.45]]], linien: [...sehne, strecke(D, A), strecke(D, B)],
      winkelListe: [{ ...wMu }, { ...wGa, schritt: 'ga' }, { S: D, P: A, Q: B, sym: 'δ', wert: ga, schritt: 'de', abstand: 1.3 }],
      schritte: [
        gradSchritt({ id: 'ga', titel: 'Umfangswinkel', frage: 'Wie groß ist der Umfangswinkel \\(\\gamma\\)?', label: '\\gamma =', soll: ga, tipps: ['Mittelpunktswinkel = doppelter Umfangswinkel über derselben Sehne.'], loesung: `\\(\\gamma = \\frac{${mu}^\\circ}{2} = ${g(ga)}\\)`, falsch: [[2 * mu, 'Umgekehrt: Der Umfangswinkel ist halb so groß wie der Mittelpunktswinkel.']] }),
        gradSchritt({ id: 'de', titel: 'Zweiter Umfangswinkel', frage: 'Wie groß ist \\(\\delta\\)?', label: '\\delta =', soll: ga, tipps: ['Alle Umfangswinkel über derselben Sehne (auf demselben Bogen) sind gleich groß.'], loesung: `\\(\\delta = \\gamma = ${g(ga)}\\)` }),
      ],
    });
  }
  return kreisAufgabe({
    text: '\\(M\\) ist der Mittelpunkt, \\(C\\) liegt auf dem Kreis.', tex: `\\gamma = ${g(ga)}`,
    punkte: [['A', A], ['B', B], ['C', C], ['M', M, [0, 0.45]]], linien: sehne,
    winkelListe: [{ ...wGa }, { ...wMu, schritt: 'mu' }, { S: A, P: B, Q: M, sym: 'ε', wert: 90 - ga, schritt: 'ep', abstand: 0.95 }],
    schritte: [
      gradSchritt({ id: 'mu', titel: 'Mittelpunktswinkel', frage: 'Wie groß ist der Mittelpunktswinkel \\(\\mu\\)?', label: '\\mu =', soll: mu, tipps: ['Mittelpunktswinkel = doppelter Umfangswinkel.'], loesung: `\\(\\mu = 2 \\cdot ${g(ga)} = ${g(mu)}\\)`, falsch: [[ga / 2, 'Der Mittelpunktswinkel ist doppelt so groß, nicht halb so groß.']] }),
      gradSchritt({ id: 'ep', titel: 'Basiswinkel', frage: 'Wie groß ist \\(\\varepsilon = \\angle MAB\\)?', label: '\\varepsilon =', soll: 90 - ga, tipps: ['Das Dreieck \\(ABM\\) ist gleichschenklig (\\(MA = MB = r\\)).', '\\(\\varepsilon = \\frac{180^\\circ - \\mu}{2}\\)'], loesung: `\\(\\varepsilon = \\frac{180^\\circ - ${g(mu)}}{2} = ${g(90 - ga)}\\)`, falsch: [[180 - mu, 'Die beiden Basiswinkel teilen sich den Rest: durch 2 teilen.']] }),
    ],
  });
}

// Umfangswinkel auf dem kleinen Bogen
function kleinerBogen() {
  const mu = 2 * zufall(35, 75), ga = mu / 2, ep = 180 - ga;
  const A = auf(R, 270 - mu / 2), B = auf(R, 270 + mu / 2), C = auf(R, 90 + zufall(-20, 20)), E = auf(R, 270 + zufall(-Math.floor(mu / 4), Math.floor(mu / 4)));
  return kreisAufgabe({
    text: '\\(M\\) ist der Mittelpunkt. \\(C\\) liegt auf dem großen, \\(E\\) auf dem kleinen Bogen über der Sehne \\(AB\\).', tex: `\\mu = \\angle AMB = ${g(mu)}`,
    punkte: [['A', A], ['B', B], ['C', C], ['E', E], ['M', M, [0, 0.45]]], linien: [strecke(A, B), strecke(M, A, GRAU, 1.6), strecke(M, B, GRAU, 1.6), strecke(C, A), strecke(C, B), strecke(E, A), strecke(E, B)],
    winkelListe: [{ S: M, P: A, Q: B, sym: 'μ', wert: mu, abstand: 0.85 }, { S: C, P: A, Q: B, sym: 'γ', wert: ga, schritt: 'ga', abstand: 1.3 }, { S: E, P: A, Q: B, sym: 'ε', wert: ep, schritt: 'ep', abstand: 0.75, r: 16 }],
    schritte: [
      gradSchritt({ id: 'ga', titel: 'Umfangswinkel', frage: 'Wie groß ist \\(\\gamma\\)?', label: '\\gamma =', soll: ga, tipps: ['Umfangswinkel = halber Mittelpunktswinkel.'], loesung: `\\(\\gamma = \\frac{${mu}^\\circ}{2} = ${g(ga)}\\)` }),
      gradSchritt({ id: 'ep', titel: 'Winkel auf dem kleinen Bogen', frage: 'Wie groß ist \\(\\varepsilon\\)?', label: '\\varepsilon =', soll: ep, tipps: ['\\(ACBE\\) ist ein Sehnenviereck: gegenüberliegende Winkel ergänzen sich zu \\(180^\\circ\\).'], loesung: `\\(\\varepsilon = 180^\\circ - ${g(ga)} = ${g(ep)}\\)`, falsch: [[ga, 'Auf dem anderen Bogen ist der Umfangswinkel nicht gleich, sondern ergänzt sich mit \\(\\gamma\\) zu \\(180^\\circ\\).']] }),
    ],
  });
}

// Sehnen-Tangenten-Winkel
function tangente() {
  const ta = zufall(25, 75), mu = 2 * ta;
  const A = auf(R, 270 - mu / 2), B = auf(R, 270 + mu / 2), C = auf(R, 90 + zufall(-20, 20));
  const t = [-Math.sin(rad(270 + mu / 2)), Math.cos(rad(270 + mu / 2))];
  const strahl = (t[0] * (A[0] - B[0]) + t[1] * (A[1] - B[1]) > 0) ? t : [-t[0], -t[1]];
  const T = plus(B, strahl, 2.6), T2 = plus(B, strahl, -2.6);
  return kreisAufgabe({
    text: 'Die Gerade \\(t\\) berührt den Kreis im Punkt \\(B\\) (Tangente). \\(C\\) liegt auf dem Kreis.', tex: `\\tau = ${g(ta)}`,
    punkte: [['A', A], ['B', B], ['C', C], ['M', M, [0, 0.45]]], linien: [strecke(T2, T, '#7c3aed', 2.2), strecke(A, B), strecke(C, A), strecke(C, B), strecke(M, A, GRAU, 1.6), strecke(M, B, GRAU, 1.6)],
    winkelListe: [{ S: B, P: A, Q: T, sym: 'τ', wert: ta, abstand: 1 }, { S: M, P: A, Q: B, sym: 'μ', wert: mu, schritt: 'mu', abstand: 0.85 }, { S: C, P: A, Q: B, sym: 'γ', wert: ta, schritt: 'ga', abstand: 1.3 }],
    extra: () => ({ texte: [{ x: T[0] + 0.3 * strahl[0], y: T[1] + 0.3 * strahl[1] + 0.35, text: 't', farbe: '#7c3aed', size: 14 }] }),
    schritte: [
      gradSchritt({ id: 'mu', titel: 'Mittelpunktswinkel', frage: 'Wie groß ist \\(\\mu = \\angle AMB\\)?', label: '\\mu =', soll: mu, tipps: ['Die Tangente steht senkrecht auf dem Radius \\(MB\\): \\(\\angle MBA = 90^\\circ - \\tau\\).', 'Dreieck \\(ABM\\) ist gleichschenklig.'], loesung: `\\(\\mu = 180^\\circ - 2(90^\\circ - ${g(ta)}) = ${g(mu)}\\)`, falsch: [[ta, 'Der Mittelpunktswinkel ist doppelt so groß wie der Sehnen-Tangenten-Winkel.']] }),
      gradSchritt({ id: 'ga', titel: 'Umfangswinkel', frage: 'Wie groß ist \\(\\gamma\\)?', label: '\\gamma =', soll: ta, tipps: ['Umfangswinkel = halber Mittelpunktswinkel – und damit so groß wie der Sehnen-Tangenten-Winkel.'], loesung: `\\(\\gamma = \\frac{\\mu}{2} = \\tau = ${g(ta)}\\)` }),
    ],
  });
}

// Sehnenviereck ABCD
function viereck() {
  let k;
  do { k = [zufall(26, 62), zufall(26, 62), zufall(26, 62)]; k.push(180 - k[0] - k[1] - k[2]); } while (k[3] < 26 || k[3] > 70);
  const b = k.map((x) => 2 * x); // Bögen AB, BC, CD, DA
  const st = zufall(190, 230), wA = st, wB = wA + b[0], wC = wB + b[1], wD = wC + b[2];
  const [A, B, C, D] = [wA, wB, wC, wD].map((w) => auf(R, w));
  const al = (b[1] + b[2]) / 2, be = (b[2] + b[3]) / 2, ga = 180 - al, de = 180 - be;
  return kreisAufgabe({
    text: 'Das Viereck \\(ABCD\\) hat alle Ecken auf dem Kreis (Sehnenviereck).', tex: [`\\alpha = ${g(al)}`, `\\beta = ${g(be)}`],
    punkte: [['A', A], ['B', B], ['C', C], ['D', D]], linien: [strecke(A, B), strecke(B, C), strecke(C, D), strecke(D, A)],
    winkelListe: [{ S: A, P: D, Q: B, sym: 'α', wert: al }, { S: B, P: A, Q: C, sym: 'β', wert: be }, { S: C, P: B, Q: D, sym: 'γ', wert: ga, schritt: 'ga' }, { S: D, P: C, Q: A, sym: 'δ', wert: de, schritt: 'de' }],
    schritte: [
      gradSchritt({ id: 'ga', titel: 'Winkel bei C', frage: 'Wie groß ist \\(\\gamma\\)?', label: '\\gamma =', soll: ga, tipps: ['Im Sehnenviereck ergänzen sich gegenüberliegende Winkel zu \\(180^\\circ\\): \\(\\alpha + \\gamma = 180^\\circ\\).'], loesung: `\\(\\gamma = 180^\\circ - ${g(al)} = ${g(ga)}\\)`, falsch: [[al, 'Gegenüberliegende Winkel sind nicht gleich, sie ergänzen sich zu \\(180^\\circ\\).'], [180 - be, 'Gegenüber von \\(C\\) liegt \\(A\\), nicht \\(B\\).']] }),
      gradSchritt({ id: 'de', titel: 'Winkel bei D', frage: 'Wie groß ist \\(\\delta\\)?', label: '\\delta =', soll: de, tipps: ['\\(\\beta + \\delta = 180^\\circ\\)'], loesung: `\\(\\delta = 180^\\circ - ${g(be)} = ${g(de)}\\)` }),
    ],
  });
}

const VORRAT = {
  leicht: [() => thales('leicht'), () => umfang('leicht')],
  mittel: [() => thales('mittel'), () => umfang('mittel'), viereck],
  schwer: [kleinerBogen, tangente, viereck],
};
const neueAufgabeStufe = (stufe) => wahl(VORRAT[stufe] || VORRAT.mittel)();
void mischen; void minus;

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'thales', titel: 'Thales und Umfangswinkel' },
  { id: 'sehnen', titel: 'Sehnenviereck, Mittelpunktswinkel' },
  { id: 'tangente', titel: 'Umfangswinkel und Tangente' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { thales: 'leicht', sehnen: 'mittel', tangente: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
