// Trainer: Symmetrie und Kongruenz
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl, mischen, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';
import { zeichnung, dir } from '../geometrie-skizzen.js';

export const titel = 'Symmetrie und Kongruenz';
export const stufen = ['leicht', 'mittel', 'schwer'];
const m = (v) => String(v).replace('-', '−');
const P = (n, p) => `${n}(${m(p[0])} \\mid ${m(p[1])})`;
const eck = (n, dreh = 90) => Array.from({ length: n }, (_, i) => dir(dreh + (i * 360) / n, 3));
// [Name, Achsen, punktsymmetrisch, Ecken]
const FIGUREN = {
  quadrat: ['ein Quadrat', 4, true, [[0, 0], [4, 0], [4, 4], [0, 4]]],
  rechteck: ['ein Rechteck (kein Quadrat)', 2, true, [[0, 0], [6, 0], [6, 3.4], [0, 3.4]]],
  gleichseitig: ['ein gleichseitiges Dreieck', 3, false, eck(3)],
  raute: ['eine Raute (kein Quadrat)', 2, true, [[0, 0], [4, 0], [6.3, 3.27], [2.3, 3.27]]],
  trapez: ['ein gleichschenkliges Trapez', 1, false, [[0, 0], [7, 0], [5, 3], [2, 3]]],
  parallelogramm: ['ein Parallelogramm (kein Rechteck, keine Raute)', 0, true, [[0, 0], [6, 0], [7.8, 3], [1.8, 3]]],
  sechseck: ['ein regelmäßiges Sechseck', 6, true, eck(6, 0)],
  drachen: ['ein Drachenviereck (keine Raute)', 1, false, [[2.5, 0], [5, 3.6], [2.5, 5.2], [0, 3.6]]],
  schenklig: ['ein gleichschenkliges Dreieck (nicht gleichseitig)', 1, false, [[0, 0], [3.4, 0], [1.7, 4.6]]],
  fuenfeck: ['ein regelmäßiges Fünfeck', 5, false, eck(5)],
  herz: ['ein Pfeil', 1, false, [[0, 2], [3, 2], [3, 0.6], [6, 3], [3, 5.4], [3, 4], [0, 4]]],
  kreuz: ['ein Kreuz mit vier gleichen Armen', 4, true, [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]]],
  zet: ['eine Z-förmige Figur', 0, true, [[0, 0], [4, 0], [4, 1], [2, 1], [2, 3], [-2, 3], [-2, 2], [0, 2]]],
};
function figur(id, nr = '') {
  const Z = zeichnung({ breite: 170, hoehe: 130 });
  Z.poly(FIGUREN[id][3]);
  return Z.svg(`Figur ${nr}: ${FIGUREN[id][0]}`, { max: 210 });
}
const achsenSchritt = (id, key, mitBild = true, sid = id) => {
  const [name, n] = FIGUREN[key];
  return zahlSchritt({ id: sid, titel: 'Symmetrieachsen', frage: `Wie viele Symmetrieachsen hat ${name}?${mitBild ? figur(key) : ''}`, felder: [{ label: '\\text{Achsen} =', soll: n }],
    tipps: ['Eine Symmetrieachse teilt die Figur so, dass beide Hälften beim Falten genau aufeinanderliegen.', 'Probiere senkrechte, waagrechte und schräge Faltlinien.'], loesung: `${n} Symmetrieachse${n === 1 ? '' : 'n'}` });
};
const psSchritt = (key) => {
  const [name, , ps] = FIGUREN[key];
  return auswahlSchritt({ id: 'p', titel: 'Punktsymmetrie', frage: `Ist ${name} punktsymmetrisch, sieht also nach einer halben Drehung genauso aus?${figur(key)}`, optionen: [{ id: 'j', text: 'ja' }, { id: 'n', text: 'nein' }], soll: ps ? 'j' : 'n', tipps: ['Drehe die Figur in Gedanken um 180°, also auf den Kopf.'], loesung: ps ? 'Ja, nach einer Drehung um 180° liegt sie wieder auf sich selbst.' : 'Nein, nach einer Drehung um 180° steht sie anders da.' });
};

const BUCHSTABEN = { a: 'AMTUVWYBCDEK', b: 'HIXO', p: 'NSZ', k: 'FGJLPR' };
const SYM = [{ id: 'a', text: 'nur achsensymmetrisch' }, { id: 'p', text: 'nur punktsymmetrisch' }, { id: 'b', text: 'beides' }, { id: 'k', text: 'keines' }];
function buchstabenSchritt() {
  const arten = mischen(['a', 'p', 'b', 'k']).slice(0, 3);
  const reihen = arten.map((t) => { const c = wahl([...BUCHSTABEN[t]]); return { label: `Buchstabe ${c}`, optionen: SYM, soll: t, c }; });
  return reihenSchritt({ id: 'b', titel: 'Buchstaben', frage: 'Welche Symmetrie haben diese Druckbuchstaben (schlicht, ohne Verzierungen)?', reihen, tipps: ['Achsensymmetrie: Es gibt eine Faltlinie. Punktsymmetrie: Auf den Kopf gestellt sieht der Buchstabe gleich aus.'], loesung: reihen.map((r) => `${r.c}: ${SYM.find((s) => s.id === r.soll).text}`).join(', ') });
}

function achsen(stufe) {
  if (stufe === 'leicht') {
    const [a, b] = mischen(['quadrat', 'rechteck', 'gleichseitig', 'schenklig', 'drachen', 'herz', 'kreuz']);
    return folge({ text: 'Zähle die Symmetrieachsen.', schritte: [achsenSchritt('a', a), achsenSchritt('b', b)] });
  }
  if (stufe === 'mittel') {
    const [a, b] = mischen(['raute', 'trapez', 'parallelogramm', 'sechseck', 'fuenfeck', 'zet', 'rechteck', 'gleichseitig']);
    return folge({ text: 'Achsensymmetrie und Punktsymmetrie.', schritte: [achsenSchritt('a', a), psSchritt(b), buchstabenSchritt()] });
  }
  const n = wahl([8, 9, 10, 12, 15, 18, 20, 24]), Z = zeichnung({ breite: 180, hoehe: 160 });
  Z.poly(eck(n));
  return folge({ text: `Ein regelmäßiges ${n}-Eck.${Z.svg(`Regelmäßiges ${n}-Eck`, { max: 220 })}`, schritte: [
    zahlSchritt({ id: 'a', titel: 'Symmetrieachsen', frage: 'Wie viele Symmetrieachsen hat die Figur?', felder: [{ label: '\\text{Achsen} =', soll: n }], tipps: ['Untersuche zuerst ein Quadrat und ein regelmäßiges Fünfeck.', 'Jede Achse geht durch eine Ecke oder durch eine Seitenmitte.'], loesung: `${n} Achsen` }),
    zahlSchritt({ id: 'w', titel: 'Kleinster Drehwinkel', frage: 'Um welchen kleinsten Winkel muss man die Figur um ihren Mittelpunkt drehen, damit sie wieder auf sich selbst liegt?', felder: [{ label: '\\alpha =', soll: 360 / n, nach: '^\\circ' }], tipps: ['Bei jedem Schritt rückt eine Ecke auf die nächste.', `Eine volle Drehung verteilt sich auf ${n} gleiche Schritte.`], loesung: `\\(360^\\circ : ${n} = ${360 / n}^\\circ\\)` }),
    auswahlSchritt({ id: 'p', titel: 'Punktsymmetrie', frage: 'Ist die Figur punktsymmetrisch?', optionen: [{ id: 'j', text: 'ja' }, { id: 'n', text: 'nein' }], soll: n % 2 === 0 ? 'j' : 'n', tipps: ['Gehört \\(180^\\circ\\) zu den Drehungen, die passen?'], loesung: n % 2 === 0 ? `Ja, \\(180^\\circ\\) ist ein Vielfaches von \\(${360 / n}^\\circ\\).` : `Nein, \\(180^\\circ\\) ist kein Vielfaches von \\(${360 / n}^\\circ\\).` }),
  ] });
}

function spiegelBild(achse, punkte) {
  const max = Math.max(6, ...punkte.flatMap(([, p]) => p.map(Math.abs)));
  const strecke = (x, f) => ({ punkte: x, farbe: FARBEN[f], fuellen: false, breite: 2.4 });
  const orig = punkte.filter(([n]) => n.length === 1), bildP = punkte.filter(([n]) => n.length > 1);
  return { funktionen: [], polygone: [...(achse ? [strecke(achse, 2)] : []), ...(orig.length === 2 ? [strecke(orig.map((o) => o[1]), 0)] : []), ...(bildP.length === 2 ? [strecke(bildP.map((o) => o[1]), 1)] : [])],
    punkte: punkte.map(([n, [x, y]]) => ({ x, y, farbe: FARBEN[n.length > 1 ? 1 : 0], r: 4.5, label: n })), mitte: { x: 0, y: 0 }, einheiten: { x: 2 * max + 2, y: 2 * max + 2 } };
}
const bildPunkt = (id, n, soll, tipps, falsch = []) => zahlSchritt({ id, titel: `Bildpunkt ${n}'`, frage: `Bestimme \\(${n}'\\).`, felder: [{ label: 'x =', soll: soll[0] }, { label: 'y =', soll: soll[1] }], tipps, loesung: `\\(${P(`${n}'`, soll)}\\)`, falsch });

function spiegeln(stufe) {
  const senk = wahl([true, false]);
  const k = stufe === 'leicht' ? 0 : nichtNull(-2, 2);
  const sp = ([x, y]) => (senk ? [2 * k - x, y] : [x, 2 * k - y]);
  const ach = senk ? [[k, -40], [k, 40]] : [[-40, k], [40, k]];
  const punkt = () => (senk ? [k + nichtNull(-5, 5), zufall(-5, 5)] : [zufall(-6, 6), k + nichtNull(-4, 4)]);
  let A, B;
  do { A = punkt(); B = punkt(); } while (Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]) < 3);
  const Ap = sp(A), Bp = sp(B);
  const andere = (p) => [{ werte: senk ? [p[0], -p[1]] : [-p[0], p[1]], hinweis: 'Du hast an der falschen Geraden gespiegelt.' }].filter((f) => String(f.werte) !== String(sp(p)));
  const tipps = ['Der Bildpunkt liegt genauso weit hinter der Achse wie der Punkt davor.', senk ? 'Nur die x-Koordinate ändert sich.' : 'Nur die y-Koordinate ändert sich.'];
  const nachher = spiegelBild(ach, [['A', A], ['B', B], ['A′', Ap], ['B′', Bp]]);
  if (stufe !== 'schwer') {
    const achsText = stufe === 'leicht' ? `an der \\(${senk ? 'y' : 'x'}\\)-Achse` : `an der ${senk ? 'senkrechten' : 'waagrechten'} Geraden \\(${senk ? 'x' : 'y'} = ${k}\\) (grün)`;
    return folge({ text: `Spiegle \\(${P('A', A)}\\) und \\(${P('B', B)}\\) ${achsText}.`, grafik: spiegelBild(ach, [['A', A], ['B', B]]), grafikNach: (id) => (id === 'b' ? nachher : null), schritte: [
      bildPunkt('a', 'A', Ap, tipps, andere(A)), bildPunkt('b', 'B', Bp, tipps, andere(B)),
    ] });
  }
  return folge({ text: `Bei einer Spiegelung an einer ${senk ? 'senkrechten' : 'waagrechten'} Geraden wird \\(${P('A', A)}\\) auf \\(${P("A'", Ap)}\\) abgebildet.`, grafik: spiegelBild(null, [['A', A], ['A′', Ap], ['B', B]]), grafikNach: (id) => (id === 'b' ? nachher : null), schritte: [
    zahlSchritt({ id: 'k', titel: 'Spiegelachse', frage: 'Welche Gleichung hat die Spiegelachse?', felder: [{ label: `${senk ? 'x' : 'y'} =`, soll: k }], tipps: ['Die Achse liegt genau in der Mitte zwischen Punkt und Bildpunkt.'], loesung: `\\(${senk ? 'x' : 'y'} = ${k}\\)` }),
    bildPunkt('b', 'B', Bp, [`Auch \\(${P('B', B)}\\) wird an dieser Achse gespiegelt.`, ...tipps]),
  ] });
}

// ---------- Kongruenz ----------
const SAETZE = [{ id: 'sss', text: 'SSS' }, { id: 'sws', text: 'SWS' }, { id: 'wsw', text: 'WSW' }, { id: 'ssw', text: 'SsW' }, { id: 'nein', text: 'nicht eindeutig (kein Kongruenzsatz)' }];
const OPP = { a: '\\alpha', b: '\\beta', c: '\\gamma' };
const ANL = { a: ['\\beta', '\\gamma'], b: ['\\alpha', '\\gamma'], c: ['\\alpha', '\\beta'] };
// Angaben zu einem Dreieck: [Text, Kongruenzsatz-Id, Lösungstext]
function kongruenz(typ) {
  const buch = ['a', 'b', 'c'];
  if (typ === 'sss') {
    let x, y, z; do { [x, y, z] = [zufall(3, 10), zufall(3, 10), zufall(3, 10)]; } while (x + y <= z || x + z <= y || y + z <= x);
    return [`drei Seiten: \\(a = ${x}\\) cm, \\(b = ${y}\\) cm, \\(c = ${z}\\) cm`, 'sss', 'Drei Seiten gegeben: SSS.'];
  }
  if (typ === 'sws') {
    const w = mischen(buch).slice(0, 2).sort(), dritte = buch.find((k) => !w.includes(k));
    return [`\\(${w[0]} = ${zufall(3, 9)}\\) cm, \\(${w[1]} = ${zufall(3, 9)}\\) cm und der Winkel \\(${OPP[dritte]} = ${5 * zufall(6, 21)}^\\circ\\)`, 'sws', 'Der Winkel liegt zwischen den beiden Seiten: SWS.'];
  }
  if (typ === 'wsw') {
    const sd = wahl(buch), [w1, w2] = ANL[sd];
    return [`\\(${sd} = ${zufall(4, 10)}\\) cm und die Winkel \\(${w1} = ${5 * zufall(6, 16)}^\\circ\\), \\(${w2} = ${5 * zufall(6, 16)}^\\circ\\)`, 'wsw', 'Eine Seite und die beiden anliegenden Winkel: WSW.'];
  }
  if (typ === 'ssw') {
    const [lang, kurz] = mischen(buch).slice(0, 2);
    const l = zufall(6, 10), k = l - zufall(1, 3);
    return [`\\(${lang} = ${l}\\) cm, \\(${kurz} = ${k}\\) cm und \\(${OPP[lang]} = ${5 * zufall(6, 18)}^\\circ\\)`, 'ssw', 'Der Winkel liegt gegenüber der längeren Seite: SsW.'];
  }
  if (typ === 'nein-www') {
    let w1, w2; do { w1 = 5 * zufall(6, 20); w2 = 5 * zufall(6, 20); } while (w1 + w2 >= 160);
    return [`drei Winkel: \\(\\alpha = ${w1}^\\circ\\), \\(\\beta = ${w2}^\\circ\\), \\(\\gamma = ${180 - w1 - w2}^\\circ\\)`, 'nein', 'Drei Winkel legen nur die Form fest, nicht die Größe.'];
  }
  let kurz, lang, ang;
  do { lang = zufall(6, 12); ang = wahl([25, 30, 35, 40]); kurz = zufall(3, lang - 1); } while (!(lang * Math.sin((ang * Math.PI) / 180) < kurz - 0.2));
  const [sk, sl] = mischen(buch).slice(0, 2);
  return [`\\(${sk} = ${kurz}\\) cm, \\(${sl} = ${lang}\\) cm und \\(${OPP[sk]} = ${ang}^\\circ\\)`, 'nein', 'Der Winkel liegt gegenüber der kürzeren Seite. Es gibt zwei verschiedene Dreiecke.'];
}
const KTIPP = ['Schreibe auf, ob Seiten (S) oder Winkel (W) gegeben sind.', 'Liegt der Winkel zwischen den Seiten? Wenn nicht: Liegt er gegenüber der längeren oder der kürzeren Seite?'];
const satzSchritt = (id, typ, optionen = SAETZE) => {
  const [t, s, l] = kongruenz(typ);
  return auswahlSchritt({ id, titel: 'Kongruenzsatz', frage: `Gegeben sind ${t}. Ist das Dreieck dadurch eindeutig festgelegt? Nach welchem Satz?`, optionen, soll: s, tipps: KTIPP, loesung: l });
};
const ENTSCHEID = [{ id: 'ja', text: 'Ja, sie sind sicher kongruent.' }, { id: 'nein', text: 'Nein, sie können nicht kongruent sein.' }, { id: 'offen', text: 'Das lässt sich nicht entscheiden.' }];

function kongruenzArt(stufe) {
  if (stufe === 'leicht') {
    const [t1, t2] = mischen(['sss', 'sws', 'wsw']);
    return folge({ text: 'Welcher Kongruenzsatz passt?', schritte: [satzSchritt('k', t1, SAETZE.slice(0, 3)), satzSchritt('l', t2, SAETZE.slice(0, 3))] });
  }
  if (stufe === 'mittel') {
    const t1 = wahl(['ssw', 'sws', 'wsw', 'sss']), t2 = wahl(['nein-www', 'nein-ssw', 'ssw'].filter((x) => x !== t1));
    const [u, v] = mischen([t1, t2]);
    return folge({ text: 'Ist das Dreieck eindeutig festgelegt?', schritte: [satzSchritt('k', u), satzSchritt('l', v)] });
  }
  const fall = wahl(['wsw', 'andere-seite', 'sss', 'www']);
  let al, be;
  do { al = 5 * zufall(7, 16); be = 5 * zufall(7, 16); } while (al === be || al + be > 140 || 180 - al - be === al || 180 - al - be === be);
  const ga = 180 - al - be, c = zufall(5, 9);
  let x, y, z; do { [x, y, z] = [zufall(4, 10), zufall(4, 10), zufall(4, 10)]; } while (x + y <= z || x + z <= y || y + z <= x || x === y || y === z || x === z);
  const erstes = fall === 'sss' ? `\\(a = ${x}\\) cm, \\(b = ${y}\\) cm, \\(c = ${z}\\) cm` : `\\(c = ${c}\\) cm, \\(\\alpha = ${al}^\\circ\\), \\(\\beta = ${be}^\\circ\\)`;
  const zweites = fall === 'wsw' ? `\\(f = ${c}\\) cm, \\(\\delta = ${al}^\\circ\\), \\(\\varphi = ${ga}^\\circ\\)`
    : fall === 'andere-seite' ? `\\(e = ${c}\\) cm, \\(\\delta = ${al}^\\circ\\), \\(\\varphi = ${ga}^\\circ\\)`
      : fall === 'sss' ? `\\(d = ${y}\\) cm, \\(e = ${z}\\) cm, \\(f = ${x}\\) cm` : `\\(\\delta = ${al}^\\circ\\), \\(\\varepsilon = ${be}^\\circ\\), \\(\\varphi = ${ga}^\\circ\\)`;
  const soll = fall === 'andere-seite' ? 'nein' : fall === 'www' ? 'offen' : 'ja';
  const lsg = { wsw: `\\(\\varepsilon = ${be}^\\circ\\). Die Seite \\(f = ${c}\\) cm liegt zwischen \\(\\delta\\) und \\(\\varepsilon\\) wie \\(c\\) zwischen \\(\\alpha\\) und \\(\\beta\\): kongruent nach WSW.`, 'andere-seite': `\\(\\varepsilon = ${be}^\\circ\\). Die ${c} cm lange Seite liegt einmal dem ${ga}°-Winkel und einmal dem ${be}°-Winkel gegenüber. Die Dreiecke sind nicht kongruent.`, sss: 'Beide haben dieselben drei Seitenlängen: kongruent nach SSS.', www: 'Gleiche Winkel bedeuten gleiche Form, die Größe ist offen.' }[fall];
  const text = `Im Dreieck \\(ABC\\) gilt ${erstes}. Im Dreieck \\(DEF\\) gilt ${zweites}. Die Seite \\(d\\) liegt gegenüber von \\(D\\), \\(e\\) gegenüber von \\(E\\) und \\(f\\) gegenüber von \\(F\\). Bei \\(D\\) liegt \\(\\delta\\), bei \\(E\\) \\(\\varepsilon\\), bei \\(F\\) \\(\\varphi\\).`;
  const schritt1 = fall === 'sss'
    ? zahlSchritt({ id: 'r', titel: 'Umfänge', frage: 'Wie groß ist der Umfang von \\(DEF\\)?', felder: [{ label: 'u =', soll: x + y + z, nach: '\\text{ cm}' }], tipps: ['Addiere die drei Seiten.'], loesung: `\\(u = ${y} + ${z} + ${x} = ${x + y + z}\\) cm` })
    : zahlSchritt({ id: 'r', titel: 'Fehlender Winkel', frage: 'Wie groß ist \\(\\varepsilon\\)?', felder: [{ label: '\\varepsilon =', soll: be, nach: '^\\circ' }], tipps: ['Winkelsumme im Dreieck: 180°.'], loesung: `\\(\\varepsilon = 180^\\circ - ${al}^\\circ - ${ga}^\\circ = ${be}^\\circ\\)` });
  return folge({ text, schritte: [schritt1, auswahlSchritt({ id: 'k', titel: 'Kongruent?', frage: 'Sind die beiden Dreiecke kongruent?', optionen: ENTSCHEID, soll, tipps: ['Kongruent heißt deckungsgleich: gleiche Form und gleiche Größe.', 'Prüfe, ob gleich lange Seiten auch zwischen den passenden Winkeln liegen.'], loesung: lsg })] });
}

const GEN = { achsen, spiegeln, kongruenz: kongruenzArt };
export const arten = [
  { id: 'achsen', titel: 'Symmetrieachsen' },
  { id: 'spiegeln', titel: 'Punkte spiegeln' },
  { id: 'kongruenz', titel: 'Kongruenzsätze' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
