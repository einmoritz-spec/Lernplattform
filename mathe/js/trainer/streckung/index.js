// Trainer: Zentrische Streckung – Bildpunkte, Streckfaktor, Längen, Flächen und Volumen

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { nt, nk } from '../koerper/teil.js';

export const titel = 'Zentrische Streckung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const DUNKEL = '#0f172a';
const L = (p, q, farbe, br = 2) => ({ punkte: [p, q], farbe, fuellen: false, breite: br });
const K = (v) => (v < 0 ? `(${nt(v)})` : nt(v));
const punktTex = (n, p) => `${n}(${nt(p[0])} \\mid ${nt(p[1])})`;
const streckeVon = (z, p, k) => [z[0] + k * (p[0] - z[0]), z[1] + k * (p[1] - z[1])];

// Koordinatenbild; das Bilddreieck (und Z, falls gesucht) erscheint erst, wenn gezeigt = true
function bild(Z, P, k, gezeigt, { zeigeZ = true, bildpunkt = null } = {}) {
  const Q = P.map((p) => streckeVon(Z, p, k));
  const nm = (s, p, dx, dy, f = DUNKEL) => ({ x: p[0] + dx, y: p[1] + dy, text: s, farbe: f });
  const alle = [Z, ...P, ...Q];
  const xs = alle.map((p) => p[0]), ys = alle.map((p) => p[1]);
  const breite = Math.max(8, Math.max(...xs) - Math.min(...xs)), hoehe = Math.max(8, Math.max(...ys) - Math.min(...ys));
  const d = Math.max(breite, hoehe) / 22;
  const zz = zeigeZ || gezeigt;
  return {
    raster: true, funktionen: [],
    polygone: [...(gezeigt ? P.map((p, i) => L(k < 0 ? p : Z, k < 0 || k > 1 ? Q[i] : p, '#94a3b8', 1)) : []), { punkte: P, farbe: FARBEN[0], fuellen: false, breite: 2.5 }, ...(gezeigt ? [{ punkte: Q, farbe: FARBEN[1], fuellen: false, breite: 2.5 }] : [])],
    texte: [...(zz ? [nm('Z', Z, -d, -d)] : []), ...P.map((p, i) => nm('ABC'[i], p, d * 0.6, d, FARBEN[0])), ...(gezeigt ? Q.map((p, i) => nm(`${'ABC'[i]}'`, p, d * 0.8, d, FARBEN[1])) : []), ...(bildpunkt && !gezeigt ? [nm("A'", Q[0], d * 0.8, d, FARBEN[1])] : [])],
    punkte: [...(zz ? [{ x: Z[0], y: Z[1], farbe: DUNKEL, r: 5 }] : []), ...P.map(([x, y]) => ({ x, y, farbe: FARBEN[0], r: 4 })), ...(gezeigt ? Q : bildpunkt ? [Q[0]] : []).map(([x, y]) => ({ x, y, farbe: FARBEN[1], r: 4 }))],
    mitte: { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 },
    einheiten: { x: breite * 1.2 + 3, y: hoehe * 1.2 + 3 },
  };
}
// Dreieck mit geraden Koordinaten (damit auch k = 0,5 und 1,5 glatt bleiben)
const dreieck = () => { const a = [zufall(1, 3), zufall(1, 3)], b = [a[0] + zufall(2, 3), a[1] + zufall(0, 1)], c = [a[0] + zufall(0, 2), a[1] + zufall(2, 3)]; return [a, b, c].map(([x, y]) => [x * 2, y * 2]); };

const mitBild = (a, bauen, fertig) => { const gez = new Set(); a.nachSchritt = (sid) => { gez.add(sid); return gez.size >= fertig ? bauen(true) : null; }; return a; };
const punktSchritt = (id, titelText, frage, p, tipps, loesung, falsch = []) => zahlSchritt({ id, titel: titelText, frage, felder: [{ label: 'x =', soll: p[0] }, { label: 'y =', soll: p[1] }], tipps, loesung, falsch: falsch.map(([w, h]) => ({ werte: w, hinweis: h })) });
const zahl1 = (id, titelText, frage, label, soll, tipps, loesung, falsch = []) => zahlSchritt({ id, titel: titelText, frage, felder: [{ label, soll }], tipps, loesung, falsch: falsch.filter(([w]) => Math.abs(w - soll) > 0.02).map(([w, h]) => ({ werte: [w], hinweis: h })) });
const abc = (P) => P.map((p, i) => punktTex('ABC'[i], p)).join(',\\quad ');

// ---------- Bildpunkte (Zentrum im Ursprung) ----------
function bildpunkte(stufe) {
  const Z = [0, 0], P = dreieck();
  if (stufe !== 'schwer') {
    const k = stufe === 'leicht' ? wahl([2, 3]) : wahl([0.5, 1.5, -1, -2, -0.5]);
    const Q = P.map((p) => streckeVon(Z, p, k));
    const nach = (i) => punktSchritt('ABC'[i], `Bildpunkt ${'ABC'[i]}'`, `Berechne die Koordinaten von \\(${'ABC'[i]}'\\).`, Q[i], ['Das Zentrum ist der Ursprung.', `Multipliziere beide Koordinaten mit \\(k = ${nt(k)}\\).`], `\\(${punktTex(`${'ABC'[i]}'`, Q[i])}\\)`, [[[P[i][0] + k, P[i][1] + k], 'Der Streckfaktor wird multipliziert, nicht addiert.']]);
    const a = folge({ text: `Das Dreieck \\(ABC\\) wird vom Zentrum \\(Z(0\\mid 0)\\) aus mit dem Faktor \\(k = ${nt(k)}\\) gestreckt.`, tex: abc(P), grafik: bild(Z, P, k, false), schritte: [nach(0), nach(1)] });
    return mitBild(a, (g) => bild(Z, P, k, g), 2);
  }
  const k = wahl([2, 3, 0.5, 1.5, -1.5, -2, -0.5]), Q = P.map((p) => streckeVon(Z, p, k));
  const a = folge({ text: 'Bei einer zentrischen Streckung mit Zentrum \\(Z(0\\mid 0)\\) wird \\(A\\) auf \\(A\'\\) abgebildet.', tex: [abc(P), punktTex("A'", Q[0])], grafik: bild(Z, P, k, false, { bildpunkt: true }), schritte: [
    zahl1('k', 'Streckfaktor', 'Wie groß ist der Streckfaktor \\(k\\)?', 'k =', k, ['Vergleiche die Koordinaten von \\(A\\) und \\(A\'\\).', 'Liegen \\(A\\) und \\(A\'\\) auf verschiedenen Seiten von \\(Z\\), ist \\(k\\) negativ.'], `\\(k = \\frac{${nt(Q[0][0])}}{${P[0][0]}} = ${nt(k)}\\)`, [[1 / k, 'Teile Bild durch Original, nicht umgekehrt.'], [-k, 'Achte auf das Vorzeichen.']]),
    punktSchritt('B', "Bildpunkt B'", "Berechne \\(B'\\).", Q[1], ['Derselbe Faktor gilt für jeden Punkt.', 'Multipliziere die Koordinaten von \\(B\\) mit \\(k\\).'], `\\(${punktTex("B'", Q[1])}\\)`),
  ] });
  return mitBild(a, (g) => bild(Z, P, k, g), 2);
}

// ---------- mit Vektoren (Zentrum beliebig) ----------
const vektorTex = (v) => `\\begin{pmatrix} ${nt(v[0])} \\\\ ${nt(v[1])} \\end{pmatrix}`;
function vektor(stufe) {
  let z;
  const P = dreieck();
  do { z = [zufall(-3, 3), zufall(-3, 3)]; } while ((z[0] === 0 && z[1] === 0) || P.some((p) => p[0] === z[0] && p[1] === z[1]));
  const ZT = punktTex('Z', z);
  const zurueck = 'Vom Zentrum aus weitergehen: \\(A\' = Z + k \\cdot \\overrightarrow{ZA}\\).';
  if (stufe !== 'schwer') {
    const k = stufe === 'leicht' ? wahl([2, 3]) : wahl([0.5, 1.5, -1, -2, -0.5]);
    const Q = P.map((p) => streckeVon(z, p, k)), v = [P[0][0] - z[0], P[0][1] - z[1]];
    const Asch = punktSchritt('A', "Bildpunkt A'", "Berechne \\(A'\\) mit \\(\\overrightarrow{ZA'} = k \\cdot \\overrightarrow{ZA}\\).", Q[0], [zurueck, 'Erst den Vektor mit \\(k\\) multiplizieren, dann \\(Z\\) addieren.'], `\\(${punktTex("A'", Q[0])}\\)`, [[[k * v[0], k * v[1]], 'Das ist der Vektor \\(\\overrightarrow{ZA\'}\\). Addiere noch \\(Z\\).'], [[k * P[0][0], k * P[0][1]], 'Das Zentrum ist nicht der Ursprung. Nutze \\(\\overrightarrow{ZA}\\).']]);
    const erst = punktSchritt('v', 'Vektor ZA', 'Berechne den Vektor \\(\\overrightarrow{ZA}\\).', v, ['Spitze minus Fuß.', '\\(\\overrightarrow{ZA} = A - Z\\)'], `\\(\\overrightarrow{ZA} = ${vektorTex(v)}\\)`, [[[-v[0], -v[1]], 'Rechne \\(A - Z\\), nicht \\(Z - A\\).']]);
    const vB = [P[1][0] - z[0], P[1][1] - z[1]];
    const Bsch = punktSchritt('B', "Bildpunkt B'", "Berechne ebenso \\(B'\\).", Q[1], [zurueck, `\\(\\overrightarrow{ZB} = ${vektorTex(vB)}\\)`], `\\(${punktTex("B'", Q[1])}\\)`);
    const a = folge({ text: `Das Dreieck \\(ABC\\) wird vom Zentrum \\(${ZT}\\) aus mit dem Faktor \\(k = ${nt(k)}\\) gestreckt.`, tex: abc(P), grafik: bild(z, P, k, false), schritte: stufe === 'leicht' ? [erst, Asch] : [Asch, Bsch] });
    return mitBild(a, (g) => bild(z, P, k, g), 2);
  }
  // schwer: Zentrum gesucht
  const k = wahl([2, 3, -1, -2, 0.5]), Q = P.map((p) => streckeVon(z, p, k));
  const a = folge({ text: `Eine zentrische Streckung mit dem Faktor \\(k = ${nt(k)}\\) bildet \\(A\\) auf \\(A'\\) ab. Das Zentrum \\(Z\\) ist unbekannt.`, tex: [abc(P), punktTex("A'", Q[0])], grafik: bild(z, P, k, false, { zeigeZ: false, bildpunkt: true }), schritte: [
    punktSchritt('Z', 'Zentrum', 'Bestimme die Koordinaten von \\(Z\\).', z, ['Setze \\(Z(x\\mid y)\\) in \\(A\' = Z + k \\cdot (A - Z)\\) ein.', `Für die x-Koordinate: \\(${nt(Q[0][0])} = x + ${K(k)} \\cdot (${P[0][0]} - x)\\).`], `\\(x + ${K(k)} \\cdot (${P[0][0]} - x) = ${nt(Q[0][0])}\\) und entsprechend für \\(y\\): \\(${punktTex('Z', z)}\\)`),
    punktSchritt('B', "Bildpunkt B'", "Berechne nun \\(B'\\).", Q[1], [zurueck, 'Zuerst \\(\\overrightarrow{ZB}\\) bestimmen.'], `\\(${punktTex("B'", Q[1])}\\)`),
  ] });
  return mitBild(a, (g) => bild(z, P, k, g, { zeigeZ: false }), 2);
}

// ---------- Längen und Flächen ----------
const FAKTOR = [2, 3, 0.5, 1.5, 2.5];
function laengen(stufe) {
  const k = wahl(stufe === 'leicht' ? [2, 3, 4] : FAKTOR);
  const a = 2 * zufall(2, 9), b = 2 * zufall(2, 9), F = 4 * zufall(2, 15);
  const text = `Ein Dreieck wird durch zentrische Streckung ${k > 1 ? 'vergrößert' : 'verkleinert'}.`;
  const grafik = bild([0, 0], dreieck(), k, true);
  const laenge = (id, n, v) => zahl1(id, `Länge ${n}'`, `Wie lang ist die Seite \\(${n}'\\) des Bildes (in cm)?`, `${n}' =`, v * k, ['Längen werden mit \\(k\\) multipliziert.'], `\\(${n}' = ${nt(k)} \\cdot ${v} = ${nt(v * k)}\\ \\text{cm}\\)`, [[v + k, 'Multiplizieren, nicht addieren.']]);
  if (stufe === 'leicht') return folge({ text: `${text} Der Faktor ist \\(k = ${nt(k)}\\).`, tex: `a = ${a}\\ \\text{cm},\\quad b = ${b}\\ \\text{cm}`, grafik, schritte: [laenge('a', 'a', a), laenge('b', 'b', b)] });
  if (stufe === 'mittel') {
    return folge({ text, tex: `a = ${a}\\ \\text{cm},\\quad a' = ${nt(a * k)}\\ \\text{cm},\\quad b = ${b}\\ \\text{cm}`, grafik, schritte: [
      zahl1('k', 'Streckfaktor', 'Wie groß ist der Streckfaktor \\(k\\)?', 'k =', k, ['Bildlänge durch Originallänge.'], `\\(k = \\frac{${nt(a * k)}}{${a}} = ${nt(k)}\\)`, [[1 / k, 'Teile die Bildlänge durch die Originallänge.'], [a * k - a, 'Der Faktor ist ein Quotient, keine Differenz.']]),
      laenge('b', 'b', b),
    ] });
  }
  const k2 = 2 * k;
  return folge({ text, tex: `a = ${a}\\ \\text{cm},\\quad A = ${F}\\ \\text{cm}^2,\\quad A' = ${nt(F * k * k)}\\ \\text{cm}^2`, grafik, schritte: [
    zahl1('k', 'Streckfaktor', 'Wie groß ist der Streckfaktor \\(k > 0\\)?', 'k =', k, ['Flächen wachsen mit \\(k^2\\).', "\\(k^2 = \\frac{A'}{A}\\), dann die Wurzel ziehen."], `\\(k = \\sqrt{\\frac{${nt(F * k * k)}}{${F}}} = ${nt(k)}\\)`, [[k * k, 'Das ist \\(k^2\\). Ziehe noch die Wurzel.']]),
    zahl1('a', 'Länge', "Wie lang ist die Seite \\(a'\\) des Bildes (in cm)?", "a' =", a * k, ['Längen werden mit \\(k\\) multipliziert.'], `\\(a' = ${nt(k)} \\cdot ${a} = ${nt(a * k)}\\ \\text{cm}\\)`, [[a * k * k, 'Für Längen gilt \\(k\\), nicht \\(k^2\\).']]),
    zahl1('F', 'Zweites Bild', `Ein zweites Bild entsteht aus dem Original mit \\(k_2 = ${nt(k2)}\\). Wie groß ist sein Flächeninhalt (in cm²)?`, 'A_2 =', F * k2 * k2, ['Wieder gilt: Flächenfaktor \\(= k_2^2\\).'], `\\(A_2 = ${nt(k2)}^2 \\cdot ${F} = ${nt(F * k2 * k2)}\\ \\text{cm}^2\\)`, [[F * k2, 'Bei Flächen gilt der Faktor \\(k^2\\).']]),
  ] });
}

// ---------- Streckfaktor bei Fläche und Volumen ----------
function volumen(stufe) {
  if (stufe === 'leicht') {
    const k = wahl([2, 3, 4, 5, 10]);
    const [ding, was] = wahl([['Ein Würfel', 'Jede Kante wird'], ['Ein Quader', 'Jede Kante wird'], ['Eine Kugel', 'Der Radius wird'], ['Eine Pyramide', 'Jede Kante wird'], ['Eine Spielfigur', 'Jede Länge wird'], ['Ein Zylinder', 'Radius und Höhe werden']]);
    return folge({ text: `${ding} wird mit dem Faktor \\(k = ${k}\\) vergrößert: ${was} ${k}-mal so groß.`, tex: null, schritte: [
      zahl1('A', 'Flächenfaktor', 'Mit welchem Faktor wächst die Oberfläche?', '\\text{Faktor} =', k * k, ['Eine Fläche hat zwei Längen: Länge mal Breite.', 'Jede der beiden wird \\(k\\)-mal so groß.'], `\\(k^2 = ${k}^2 = ${k * k}\\)`, [[k, 'Nur Längen wachsen mit \\(k\\).']]),
      zahl1('V', 'Volumenfaktor', 'Mit welchem Faktor wächst das Volumen?', '\\text{Faktor} =', k ** 3, ['Ein Volumen hat drei Längen.'], `\\(k^3 = ${k}^3 = ${nt(k ** 3)}\\)`, [[k * k, 'Das ist der Faktor für Flächen.'], [3 * k, '\\(k^3\\) heißt \\(k \\cdot k \\cdot k\\).']]),
    ] });
  }
  if (stufe === 'mittel') {
    const k = wahl([2, 3, 4, 1.5]), V = 8 * zufall(3, 40), O = 2 * Math.round(V ** (2 / 3) * zufall(55, 80) / 20); // Oberfläche passt zum Volumen (mind. ca. 4,84 V^(2/3))
    const ding = wahl([['Eine Dose', 'Eine zweite, ähnliche Dose'], ['Eine Flasche', 'Eine zweite, ähnliche Flasche'], ['Eine Schachtel', 'Eine zweite, ähnliche Schachtel'], ['Eine Vase', 'Eine zweite, ähnliche Vase']]);
    return folge({ text: `${ding[0]} hat die Oberfläche ${O} cm² und fasst ${V} cm³. ${ding[1]} ist in jeder Länge ${nk(k)}-mal so groß.`, tex: null, schritte: [
      zahl1('O', 'Oberfläche', 'Wie groß ist ihre Oberfläche (in cm²)?', 'O_2 =', O * k * k, ['Oberflächen sind Flächen.', 'Faktor \\(k^2\\).'], `\\(O_2 = ${nt(k)}^2 \\cdot ${O} = ${nt(O * k * k)}\\text{ cm}^2\\)`, [[O * k, 'Bei Flächen gilt \\(k^2\\).']]),
      zahl1('V', 'Volumen', 'Wie viel fasst sie (in cm³)?', 'V_2 =', V * k ** 3, ['Faktor \\(k^3\\).'], `\\(V_2 = ${nt(k)}^3 \\cdot ${V} = ${nt(V * k ** 3)}\\text{ cm}^3\\)`, [[V * k, 'Beim Volumen gilt \\(k^3\\).'], [V * k * k, 'Das wäre der Faktor für Flächen.']]),
    ] });
  }
  const k = wahl([2, 3, 4, 5]), V = zufall(2, 12) * 5, A = 2 * Math.round((V / 2) ** (2 / 3) * zufall(55, 80) / 20); // Dichte ca. 2 g/cm³, Oberfläche dazu passend
  const m = wahl([['Eine kleine Figur aus Gips', 'die große Figur'], ['Eine kleine Statue aus Gips', 'die große Statue'], ['Eine kleine Pyramide aus Ton', 'die große Pyramide aus Ton']]);
  return folge({ text: `${m[0]} wiegt ${V} g. Aus demselben Material ist ${m[1].replace(/^(das|der|die) /, '$1 ähnliche, ')} massiv gebaut und wiegt ${nk(V * k ** 3)} g. Die Oberfläche des kleinen Körpers ist ${A} cm².`, tex: null, schritte: [
    zahl1('k', 'Streckfaktor', 'Mit welchem Faktor \\(k\\) sind die Längen gewachsen?', 'k =', k, ['Bei gleichem Material wächst die Masse wie das Volumen.', '\\(k^3\\) ist der Quotient der Massen.'], `\\(k^3 = \\frac{${nt(V * k ** 3)}}{${V}} = ${k ** 3} \\Rightarrow k = ${k}\\)`, [[k ** 3, 'Das ist \\(k^3\\). Gesucht ist der Faktor für Längen.']]),
    zahl1('A', 'Oberfläche', 'Wie groß ist die Oberfläche des großen Körpers (in cm²)?', 'O_2 =', A * k * k, ['Für Flächen gilt \\(k^2\\).'], `\\(O_2 = ${k}^2 \\cdot ${A} = ${nt(A * k * k)}\\text{ cm}^2\\)`, [[A * k, 'Flächen wachsen mit \\(k^2\\).'], [A * k ** 3, 'Das wäre der Faktor für Volumen.']]),
  ] });
}

const BAUER = { bildpunkte, vektor, laengen, volumen };
export const arten = [
  { id: 'bildpunkte', titel: 'Bildpunkte' },
  { id: 'vektor', titel: 'Mit Vektoren' },
  { id: 'laengen', titel: 'Längen und Flächen' },
  { id: 'volumen', titel: 'Faktor bei Fläche und Volumen' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const s = stufen.includes(stufe) ? stufe : 'mittel';
  return BAUER[art] ? BAUER[art](s) : BAUER[{ leicht: 'bildpunkte', mittel: 'vektor', schwer: wahl(['laengen', 'volumen']) }[s]](s);
}
