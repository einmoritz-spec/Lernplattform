// Trainer: Strecke, Gerade, Halbgerade – parallel, senkrecht, Abstand
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl, mischen, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { zeichnung, dir, minus, FARBE } from '../geometrie-skizzen.js';

export const titel = 'Strecken, Geraden, Abstand';
export const stufen = ['leicht', 'mittel', 'schwer'];
const m = (v) => String(v).replace('-', '−');
const P = (n, p) => `${n}(${m(p[0])} \\mid ${m(p[1])})`;
const kl = (v) => (v < 0 ? `(${v})` : String(v));
const ART = [{ id: 's', text: 'Strecke' }, { id: 'h', text: 'Halbgerade (Strahl)' }, { id: 'g', text: 'Gerade' }];
const BEGRIFFE = [
  ['Sie hat einen Anfangs- und einen Endpunkt.', 's', 'Eine Strecke ist durch zwei Endpunkte begrenzt, zum Beispiel \\(\\overline{AB}\\).'],
  ['Sie hat einen Anfangspunkt, aber kein Ende.', 'h', 'Eine Halbgerade beginnt in einem Punkt und geht in eine Richtung unendlich weiter.'],
  ['Sie hat weder Anfang noch Ende.', 'g', 'Eine Gerade ist in beide Richtungen unbegrenzt.'],
  ['Man kann ihre Länge messen.', 's', 'Nur Strecken haben eine Länge.'],
  ['Der Lichtstrahl einer Taschenlampe passt zu welchem Begriff?', 'h', 'Er startet an der Lampe und geht in eine Richtung weiter.'],
  ['Ein straff gespanntes Seil zwischen zwei Pfosten passt zu welchem Begriff?', 's', 'Es hat an beiden Seiten ein Ende.'],
];
const PAR = [{ id: 'p', text: 'parallel' }, { id: 's', text: 'senkrecht' }, { id: 'w', text: 'weder noch' }];
const g = (pts, farbe) => ({ punkte: pts, farbe: FARBEN[farbe], fuellen: false, breite: 2.6 });

// Bild: Strecke, Halbgerade (Endpunkt nur an einer Seite) oder Gerade
function linienBild(typ) {
  const w = wahl([-30, -15, 0, 20, 35]), u = dir(w, 1), at = (t) => [u[0] * t, u[1] * t];
  const Z = zeichnung({ breite: 220, hoehe: 110 });
  Z.linie(at(typ === 'g' ? -4.5 : -3), at(typ === 's' ? 3 : 4.5), { dicke: 2.6 });
  if (typ !== 'g') Z.punkt(at(-3), 'A', [-u[1], u[0]]);
  if (typ === 's') Z.punkt(at(3), 'B', [-u[1], u[0]]);
  if (typ !== 's') { Z.punkt(at(typ === 'g' ? -1.5 : 1.5), typ === 'g' ? 'P' : 'B', [-u[1], u[0]]); if (typ === 'g') Z.punkt(at(1.5), 'Q', [-u[1], u[0]]); }
  return Z.svg('Eine gerade Linie mit zwei markierten Punkten. Endet die Linie an einem Punkt, ist dort eine Grenze.');
}

function begriffe(stufe) {
  if (stufe === 'leicht') {
    const [t1, t2] = mischen(['s', 'h', 'g']);
    return folge({ text: 'Strecke, Halbgerade oder Gerade? Eine Linie, die über einen Punkt hinausläuft, geht dort unbegrenzt weiter.', schritte: [t1, t2].map((t, i) =>
      auswahlSchritt({ id: `b${i}`, titel: 'Was ist zu sehen?', frage: `Wie heißt diese Linie?${linienBild(t)}`, optionen: ART, soll: t, tipps: ['Zähle die Stellen, an denen die Linie aufhört: zwei, eine oder keine.'], loesung: ART.find((a) => a.id === t).text })) });
  }
  if (stufe === 'mittel') {
    const n = zufall(3, 6), a = (n * (n - 1)) / 2;
    return folge({ text: 'Begriffe und Verbindungen.', schritte: [
      ...mischen(BEGRIFFE).slice(0, 2).map(([f, s, l], i) => auswahlSchritt({ id: `b${i}`, titel: 'Begriff', frage: f, optionen: ART, soll: s, tipps: ['Zähle die Begrenzungspunkte: zwei, einer oder keiner.'], loesung: l })),
      zahlSchritt({ id: 'n', titel: 'Verbindungsstrecken', frage: `Jeder von ${n} Punkten wird mit jedem anderen verbunden. Keine drei liegen auf einer Geraden. Wie viele Strecken entstehen?`, felder: [{ label: '\\text{Anzahl} =', soll: a }], tipps: ['Von jedem Punkt gehen \\(n - 1\\) Strecken aus.', 'Dabei wird jede Strecke zweimal gezählt.'], loesung: `\\(${n} \\cdot ${n - 1} : 2 = ${a}\\)`, falsch: [{ werte: [n * (n - 1)], hinweis: 'So zählst du jede Strecke doppelt.' }] }),
    ] });
  }
  const n = zufall(4, 7), strecken = (n * (n - 1)) / 2;
  const namen = 'ABCDEFG'.slice(0, n);
  const Z = zeichnung({ breite: 270, hoehe: 40 });
  Z.linie([-1, 0], [n, 0], { dicke: 2.4 });
  [...namen].forEach((c, i) => Z.punkt([i, 0], c, [0, 1]));
  const k = zufall(3, 4), pkte = k + zufall(2, 3), geraden = (pkte * (pkte - 1)) / 2 - (k * (k - 1)) / 2 + 1;
  return folge({ text: `Auf einer Geraden liegen ${n} Punkte.${Z.svg(`Eine Gerade mit den Punkten ${[...namen].join(', ')}`)}`, schritte: [
    zahlSchritt({ id: 's', titel: 'Strecken auf der Geraden', frage: 'Wie viele verschiedene Strecken mit diesen Punkten als Endpunkten gibt es?', felder: [{ label: '\\text{Strecken} =', soll: strecken }], tipps: ['Zähle erst alle Strecken, die bei A beginnen, dann die neuen ab B und so weiter.'], loesung: `\\(${Array.from({ length: n - 1 }, (_, i) => n - 1 - i).join(' + ')} = ${strecken}\\)`, falsch: [{ werte: [n - 1], hinweis: 'Auch längere Strecken wie AC zählen.' }] }),
    zahlSchritt({ id: 'h', titel: 'Halbgeraden', frage: 'Wie viele verschiedene Halbgeraden auf dieser Geraden beginnen in einem dieser Punkte?', felder: [{ label: '\\text{Halbgeraden} =', soll: 2 * n }], tipps: ['Von jedem Punkt aus kann man in zwei Richtungen gehen.'], loesung: `\\(2 \\cdot ${n} = ${2 * n}\\)`, falsch: [{ werte: [n], hinweis: 'In jedem Punkt beginnen zwei Halbgeraden: eine nach links, eine nach rechts.' }] }),
    zahlSchritt({ id: 'g', titel: 'Geraden', frage: `Jetzt ein anderes Bild: ${pkte} Punkte, davon liegen genau ${k} auf einer gemeinsamen Geraden, sonst nie drei. Wie viele verschiedene Geraden durch je zwei Punkte gibt es?`, felder: [{ label: '\\text{Geraden} =', soll: geraden }], tipps: ['Zähle zuerst so, als lägen keine drei auf einer Geraden.', `Die Paare aus den ${k} Punkten ergeben alle dieselbe Gerade.`], loesung: `\\(${(pkte * (pkte - 1)) / 2} - ${(k * (k - 1)) / 2} + 1 = ${geraden}\\)` }),
  ] });
}

const RICHTUNGEN = [[1, 2], [2, 1], [1, -2], [2, -1], [1, 1], [1, -1], [3, 1], [1, 3]];
function strecken(punkte) {
  const max = Math.max(5, ...punkte.flatMap((p) => p.map(Math.abs)));
  return { funktionen: [], polygone: punkte.length > 2 ? [g([punkte[0], punkte[1]], 0), ...(punkte.length > 3 ? [g([punkte[2], punkte[3]], 1)] : [])] : [], punkte: punkte.map(([x, y], i) => ({ x, y, farbe: FARBEN[i < 2 ? 0 : 1], r: 4.5, label: 'ABCD'[i] })), mitte: { x: 0, y: 0 }, einheiten: { x: 2 * max + 3, y: 2 * max + 3 } };
}
const richtungText = (dx, dy) => `\\(${dx}\\) nach rechts, \\(${dy}\\) nach oben`;

function lage(stufe) {
  if (stufe === 'leicht') {
    // zwei senkrecht oder parallel liegende Geraden entlang des Gitters bzw. der Diagonalen
    const d = wahl([[1, 0], [0, 1], [1, 1], [1, -1]]);
    const Z = zeichnung({ breite: 230, hoehe: 200 });
    const gerade = (start, r, name) => { const l = 3 / Math.hypot(...r); const a = [start[0] - r[0] * l, start[1] - r[1] * l], b = [start[0] + r[0] * l, start[1] + r[1] * l]; Z.linie(a, b, { dicke: 2.4 }).text(b, name, { dx: 9, dy: -7 }); };
    const n = [-d[1], d[0]];
    const par = [[n[0] * 2 / Math.hypot(...n), n[1] * 2 / Math.hypot(...n)], d];
    const t = wahl(['p', 's']), u = wahl(['p', 's', 'w'].filter((x) => x !== t));
    const richtung = (x) => (x === 'p' ? d : x === 's' ? n : [d[0] * 2 - d[1], d[1] * 2 + d[0]]);
    gerade([0, 0], d, 'g');
    gerade(t === 'p' ? par[0] : [d[0], d[1]], richtung(t), 'h');
    gerade(u === 'p' ? [-par[0][0], -par[0][1]] : [-d[0] * 1.5, -d[1] * 1.5], richtung(u), 'i');
    const bild = Z.svg('Drei Geraden g, h und i');
    const L = { p: 'parallel: überall derselbe Abstand', s: 'senkrecht: sie bilden rechte Winkel', w: 'weder parallel noch senkrecht' };
    return folge({ text: `Prüfe mit dem Geodreieck in Gedanken, wie die Geraden zueinander liegen.${bild}`, schritte: [['h', t], ['i', u]].map(([name, s]) =>
      auswahlSchritt({ id: name, titel: `g und ${name}`, frage: `Wie liegen \\(g\\) und \\(${name}\\) zueinander?`, optionen: PAR, soll: s, tipps: ['Parallel: Die Geraden laufen gleich und schneiden sich nie.', 'Senkrecht: An der Kreuzung (auch verlängert) entstehen rechte Winkel.'], loesung: L[s] })) });
  }
  if (stufe === 'mittel') {
    const typ = wahl(['p', 's', 'w']), d = wahl(RICHTUNGEN);
    let A, C, e;
    do {
      A = [zufall(-6, -1), zufall(-5, 1)]; C = [zufall(0, 3), zufall(-3, 2)];
      e = typ === 'p' ? d : typ === 's' ? [-d[1], d[0]] : wahl([[d[0] + 1, d[1]], [d[0], d[1] + 1], [d[1], d[0] + 2]]);
    } while ((C[0] - A[0]) * d[1] === (C[1] - A[1]) * d[0]);
    const B = [A[0] + d[0] * 2, A[1] + d[1] * 2], D = [C[0] + e[0] * 2, C[1] + e[1] * 2];
    return folge({ text: `Untersuche die Strecken \\(\\overline{AB}\\) und \\(\\overline{CD}\\) mit \\(${P('A', A)}\\), \\(${P('B', B)}\\), \\(${P('C', C)}\\), \\(${P('D', D)}\\).`, grafik: strecken([A, B, C, D]), schritte: [
      zahlSchritt({ id: 'r', titel: 'Richtung', frage: 'Wie weit geht es von \\(C\\) nach \\(D\\) nach rechts und nach oben? Links und unten zählen negativ.', felder: [{ label: '\\text{rechts} =', soll: D[0] - C[0] }, { label: '\\text{oben} =', soll: D[1] - C[1] }], tipps: ['Rechne „D minus C“, für x und y getrennt.'], loesung: richtungText(D[0] - C[0], D[1] - C[1]) }),
      auswahlSchritt({ id: 'l', titel: 'Lage', frage: 'Wie liegen die Strecken zueinander?', optionen: PAR, soll: typ, tipps: ['Vergleiche mit dem Weg von A nach B.', 'Parallel: gleiche Steigung. Senkrecht: „rechts“ und „oben“ sind vertauscht, und eine Zahl hat das andere Vorzeichen.'], loesung: { p: 'Gleiche Richtung wie AB: parallel.', s: 'Gegenüber AB um 90° gedreht: senkrecht.', w: 'Weder gleiche Richtung noch um 90° gedreht.' }[typ] }),
    ] });
  }
  let d, A, C, f, k;
  do {
    d = wahl(RICHTUNGEN); A = [zufall(-5, 0), zufall(-4, 1)]; C = [zufall(-1, 3), zufall(-4, 3)]; f = wahl([1, 2]); k = wahl([-2, -1, 1, 2].filter((x) => Math.abs(x) === 1 || Math.max(Math.abs(d[0]), Math.abs(d[1])) < 3));
  } while ((C[0] - A[0]) * d[1] === (C[1] - A[1]) * d[0]);
  const B = [A[0] + 2 * d[0], A[1] + 2 * d[1]], D = [C[0] + f * d[0], C[1] + f * d[1]], E = [C[0] - k * d[1], C[1] + k * d[0]];
  return folge({ text: `Gegeben sind \\(${P('A', A)}\\), \\(${P('B', B)}\\) und \\(${P('C', C)}\\).`, grafik: strecken([A, B, C]), schritte: [
    zahlSchritt({ id: 'd', titel: 'Parallele', frage: `\\(\\overline{CD}\\) soll parallel zu \\(\\overline{AB}\\) sein. \\(D\\) hat die x-Koordinate \\(${D[0]}\\). Wie groß ist seine y-Koordinate?`, felder: [{ label: 'y_D =', soll: D[1] }], tipps: ['Wie weit geht es von A nach B nach rechts und nach oben?', 'Von C nach D geht es im selben Verhältnis.'], loesung: `Von A nach B: ${richtungText(2 * d[0], 2 * d[1])}. Von C nach D: ${richtungText(f * d[0], f * d[1])}. \\(y_D = ${D[1]}\\)` }),
    zahlSchritt({ id: 'e', titel: 'Senkrechte', frage: `\\(\\overline{CE}\\) soll senkrecht zu \\(\\overline{AB}\\) sein. \\(E\\) hat die x-Koordinate \\(${E[0]}\\). Wie groß ist seine y-Koordinate?`, felder: [{ label: 'y_E =', soll: E[1] }], tipps: ['Bei einer Drehung um 90° tauschen „rechts“ und „oben“ die Rollen, eine Zahl wechselt das Vorzeichen.', 'Drehe den Weg von A nach B um 90° und passe seine Länge an.'], loesung: `Von C nach E: ${richtungText(-k * d[1], k * d[0])}. \\(y_E = ${E[1]}\\)` }),
  ] });
}

function abstand(stufe) {
  const senk = Math.random() < 0.5;
  const achse = senk ? 'y' : 'x';
  const linie = (k) => (senk ? [[-40, k], [40, k]] : [[k, -40], [k, 40]]);
  const pkt = (quer, laengs) => (senk ? [laengs, quer] : [quer, laengs]);
  const bildG = (ks, punkte) => {
    const max = Math.max(6, ...ks.map(Math.abs), ...punkte.flatMap(([, p]) => p.map(Math.abs)));
    return { funktionen: [], polygone: ks.map((k, i) => g(linie(k), [0, 2][i])), punkte: punkte.map(([n, [x, y]]) => ({ x, y, farbe: FARBEN[1], r: 5, label: n })),
      texte: ks.map((k, i) => ({ x: senk ? max - 0.3 : k + 0.45, y: senk ? k + 0.55 : max - 0.3, text: 'gh'[i], farbe: FARBEN[[0, 2][i]] })), mitte: { x: 0, y: 0 }, einheiten: { x: 2 * max + 2, y: 2 * max + 2 } };
  };
  const art = senk ? 'waagrecht' : 'senkrecht';
  const k = nichtNull(-3, 3), s = k > 0 ? -1 : 1;
  if (stufe === 'leicht') {
    const a = zufall(2, 5), b = zufall(2, 5), p = pkt(k + s * a, zufall(-5, 5)), q = pkt(k - s * b, zufall(-5, 5));
    return folge({ text: `Die ${art}e Gerade \\(g\\) ist \\(${achse} = ${k}\\).`, grafik: bildG([k], [['P', p], ['Q', q]]), schritte: [['P', p, a], ['Q', q, b]].map(([n, pt, d]) =>
      zahlSchritt({ id: n, titel: `Abstand von ${n}`, frage: `Wie groß ist der Abstand von \\(${P(n, pt)}\\) zu \\(g\\) (in Längeneinheiten)?`, felder: [{ label: `d(${n}, g) =`, soll: d }], tipps: ['Miss senkrecht zur Geraden. Das ist der kürzeste Weg.'], loesung: `\\(d = ${d}\\), gezählt senkrecht zu \\(g\\)` })) });
  }
  if (stufe === 'mittel') {
    const a = zufall(2, 5), k2 = k + s * zufall(2, 4), p = pkt(k - s * a, zufall(-5, 5));
    return folge({ text: `Die ${art}en Geraden \\(g\\) mit \\(${achse} = ${k}\\) und \\(h\\) mit \\(${achse} = ${k2}\\) sind parallel.`, grafik: bildG([k, k2], [['P', p]]), schritte: [
      zahlSchritt({ id: 'a', titel: 'Abstand zu g', frage: `Wie groß ist der Abstand von \\(${P('P', p)}\\) zu \\(g\\)?`, felder: [{ label: 'd(P, g) =', soll: a }], tipps: ['Miss senkrecht zur Geraden.'], loesung: `\\(d = ${a}\\)` }),
      zahlSchritt({ id: 'p', titel: 'Abstand der Parallelen', frage: 'Wie groß ist der Abstand von \\(g\\) und \\(h\\)?', felder: [{ label: 'd(g, h) =', soll: Math.abs(k2 - k) }], tipps: ['Parallele Geraden haben überall denselben Abstand.', 'Wähle einen Punkt auf g und miss senkrecht bis h.'], loesung: `\\(d = |${k2} - ${kl(k)}| = ${Math.abs(k2 - k)}\\)` }),
      zahlSchritt({ id: 'q', titel: 'Abstand zu h', frage: 'Wie groß ist der Abstand von \\(P\\) zu \\(h\\)?', felder: [{ label: 'd(P, h) =', soll: a + Math.abs(k2 - k) }], tipps: ['Liegen g und h auf derselben Seite von P?'], loesung: `\\(${a} + ${Math.abs(k2 - k)} = ${a + Math.abs(k2 - k)}\\)` }),
    ] });
  }
  const a = zufall(2, 5), e = zufall(1, 4), h = k + s * (a + e), mi = (k + h) / 2, halb = (a + e) % 2 === 0;
  const unten = k - a, oben = k + a;
  return folge({ text: `Die ${art}e Gerade \\(g\\) ist \\(${achse} = ${k}\\).`, grafik: bildG([k], []), schritte: [
    zahlSchritt({ id: 'y', titel: 'Zwei Parallelen', frage: `Welche zwei Parallelen zu \\(g\\) haben den Abstand \\(${a}\\) von \\(g\\)? Gib zuerst die kleinere Zahl an.`, felder: [{ label: `${achse}_1 =`, soll: unten }, { label: `${achse}_2 =`, soll: oben }], tipps: ['Eine liegt auf der einen Seite von g, eine auf der anderen.'], loesung: `\\(${achse} = ${kl(k)} - ${a} = ${unten}\\) und \\(${achse} = ${kl(k)} + ${a} = ${oben}\\)` }),
    zahlSchritt({ id: 'h', titel: 'Größerer Abstand', frage: `\\(h\\) ist parallel zu \\(g\\), hat den Abstand \\(${a + e}\\) von \\(g\\) und liegt ${s < 0 ? (senk ? 'unterhalb' : 'links') : (senk ? 'oberhalb' : 'rechts')} von \\(g\\). Gib \\(h\\) an.`, felder: [{ label: `${achse} =`, soll: h }], tipps: [`Gehe von \\(${achse} = ${k}\\) aus ${a + e} Einheiten.`], loesung: `\\(${achse} = ${h}\\)` }),
    zahlSchritt({ id: 'm', titel: 'Mittelparallele', frage: 'Welche Parallele hat von \\(g\\) und von \\(h\\) denselben Abstand?', felder: [{ label: `${achse} =`, soll: mi }], tipps: ['Sie liegt genau in der Mitte zwischen g und h.', halb ? 'Zähle von g aus den halben Abstand ab.' : 'Der halbe Abstand darf eine Kommazahl sein.'], loesung: `\\(${achse} = ${String(mi).replace('.', '{,}')}\\)` }),
  ] });
}

const GEN = { begriffe, lage, abstand };
export const arten = [
  { id: 'begriffe', titel: 'Strecke, Halbgerade, Gerade' },
  { id: 'lage', titel: 'Parallel oder senkrecht' },
  { id: 'abstand', titel: 'Abstände' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
