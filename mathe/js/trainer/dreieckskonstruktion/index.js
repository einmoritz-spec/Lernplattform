// Trainer: Dreieckskonstruktion – Kongruenzsätze, Konstruierbarkeit, Konstruktionsschritte

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { zeichnung, dreieckWSW, dreieckSSS, mitte, FARBE } from '../geometrie-skizzen.js';

export const titel = 'Dreiecke konstruieren';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SATZ = [{ id: 'sss', text: 'SSS (drei Seiten)' }, { id: 'sws', text: 'SWS (zwei Seiten und der eingeschlossene Winkel)' }, { id: 'wsw', text: 'WSW (eine Seite und die beiden anliegenden Winkel)' }, { id: 'ssw', text: 'SsW (zwei Seiten und der Gegenwinkel der größeren)' }];
const satzText = (id) => SATZ.find((s) => s.id === id).text;
const rad = (g) => (g * Math.PI) / 180;

/* Planfigur: maßstäbliches Dreieck ABC, die gegebenen Stücke sind rot.
   gegeben: Liste aus 'a','b','c' (Seiten) und 'A','B','C' (Winkel) */
function planfigur([A, B, C], gegeben, texte = {}) {
  const Z = zeichnung({ breite: 250, hoehe: 160 }), s = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  Z.poly([A, B, C], { fill: FARBE.hell });
  const seiten = { a: [B, C], b: [C, A], c: [A, B] }, winkel = { A: [A, B, C, 'α'], B: [B, C, A, 'β'], C: [C, A, B, 'γ'] };
  for (const [k, [p, q]] of Object.entries(seiten)) {
    const rot = gegeben.includes(k);
    if (rot) Z.linie(p, q, { farbe: FARBE.rot, dicke: 3.4 });
    Z.seite(p, q, texte[k] || k, s, { farbe: rot ? FARBE.rot : FARBE.grau });
  }
  for (const [k, [v, p, q, name]] of Object.entries(winkel)) if (gegeben.includes(k)) Z.bogen(v, p, q, { text: texte[k] || name, r: 24 });
  Z.text(A, 'A', { dx: -12, dy: 8 }).text(B, 'B', { dx: 12, dy: 8 }).text(C, 'C', { dy: -12 });
  return Z.svg('Planfigur eines Dreiecks ABC. Die gegebenen Seiten und Winkel sind rot markiert.');
}

// Zufällige, gut zeichenbare Angaben für einen Satz: { satz, text, punkte, gegeben, texte }
function angaben(satz) {
  if (satz === 'sss') {
    let a, b, c;
    do { a = zufall(4, 8); b = zufall(4, 8); c = zufall(5, 9); } while (a + b < c + 2 || a + c < b + 2 || b + c < a + 2);
    return { satz, text: `\\(a = ${a}\\) cm, \\(b = ${b}\\) cm, \\(c = ${c}\\) cm`, punkte: dreieckSSS(a, b, c), gegeben: ['a', 'b', 'c'], texte: { a: `${a} cm`, b: `${b} cm`, c: `${c} cm` }, stuecke: { a, b, c } };
  }
  if (satz === 'sws') {
    const b = zufall(4, 7), c = zufall(5, 8), al = 5 * zufall(8, 20);
    return { satz, text: `\\(b = ${b}\\) cm, \\(c = ${c}\\) cm, \\(\\alpha = ${al}^\\circ\\)`, punkte: [[0, 0], [c, 0], [b * Math.cos(rad(al)), b * Math.sin(rad(al))]], gegeben: ['b', 'c', 'A'], texte: { b: `${b} cm`, c: `${c} cm`, A: `${al}°` }, stuecke: { b, c, al } };
  }
  if (satz === 'wsw') {
    const c = zufall(5, 9), al = 5 * zufall(7, 15), be = 5 * zufall(7, 14);
    return { satz, text: `\\(c = ${c}\\) cm, \\(\\alpha = ${al}^\\circ\\), \\(\\beta = ${be}^\\circ\\)`, punkte: dreieckWSW(c, al, be), gegeben: ['c', 'A', 'B'], texte: { c: `${c} cm`, A: `${al}°`, B: `${be}°` }, stuecke: { c, al, be } };
  }
  // SsW: Winkel α gegenüber der längeren Seite a
  const c = zufall(4, 7), a = c + zufall(1, 3), al = 5 * zufall(8, 20);
  const x = c * Math.cos(rad(al)), b = x + Math.sqrt(x * x - c * c + a * a);
  return { satz: 'ssw', text: `\\(a = ${a}\\) cm, \\(c = ${c}\\) cm, \\(\\alpha = ${al}^\\circ\\)`, punkte: [[0, 0], [c, 0], [b * Math.cos(rad(al)), b * Math.sin(rad(al))]], gegeben: ['a', 'c', 'A'], texte: { a: `${a} cm`, c: `${c} cm`, A: `${al}°` }, stuecke: { a, c, al } };
}
const figur = (g) => planfigur(g.punkte, g.gegeben, g.texte);
const SATZ_TIPPS = ['Welche Stücke sind gegeben? Zähle Seiten (S) und Winkel (W).', 'Schau in der Planfigur: Wo liegt der Winkel im Vergleich zu den gegebenen Seiten?'];
const satzSchritt = (g, id = 'k', optionen = SATZ) => auswahlSchritt({ id, titel: 'Kongruenzsatz', frage: `Gegeben: ${g.text}. Nach welchem Satz ist das Dreieck eindeutig konstruierbar?${figur(g)}`, optionen, soll: g.satz, tipps: SATZ_TIPPS, loesung: satzText(g.satz) });

function kongruenz(stufe) {
  if (stufe === 'leicht') {
    const [s, t] = mischen(['sss', 'sws', 'wsw']);
    return folge({ text: 'Die roten Stücke sind gegeben. Welcher Kongruenzsatz passt?', schritte: [satzSchritt(angaben(s), 'k', SATZ.slice(0, 3)), satzSchritt(angaben(t), 'l', SATZ.slice(0, 3))] });
  }
  if (stufe === 'mittel') {
    const [s, t] = mischen([wahl(['ssw', 'ssw', 'sws']), wahl(['sss', 'wsw'])]);
    const g = angaben(s), h = angaben(t);
    return folge({ text: 'Die roten Stücke sind gegeben. Welcher der vier Kongruenzsätze passt?', schritte: [satzSchritt(g), satzSchritt(h, 'l')] });
  }
  // zwei Winkel, Seite nicht dazwischen: erst den dritten Winkel berechnen
  const c = zufall(5, 9), al = 5 * zufall(7, 15), be = 5 * zufall(7, 14), ga = 180 - al - be;
  const P = dreieckWSW(c, al, be);
  return folge({ text: `Gegeben sind \\(c = ${c}\\) cm, \\(\\alpha = ${al}^\\circ\\) und \\(\\gamma = ${ga}^\\circ\\).${planfigur(P, ['c', 'A', 'C'], { c: `${c} cm`, A: `${al}°`, C: `${ga}°` })}`, schritte: [
    zahlSchritt({ id: 'b', titel: 'Passender Winkel', frage: 'Für die Konstruktion brauchst du beide Winkel an der Seite \\(c\\). Wie groß ist \\(\\beta\\)?', felder: [{ label: '\\beta =', soll: be, nach: '^\\circ' }], tipps: ['Welche Winkel liegen an der Seite c?', 'Winkelsumme im Dreieck: 180°.'], loesung: `\\(\\beta = 180^\\circ - ${al}^\\circ - ${ga}^\\circ = ${be}^\\circ\\)` }),
    auswahlSchritt({ id: 'k', titel: 'Kongruenzsatz', frage: 'Mit welchem Satz kannst du jetzt konstruieren?', optionen: SATZ.slice(0, 3), soll: 'wsw', tipps: ['Gegeben sind nun c und die beiden Winkel an c.'], loesung: satzText('wsw') }),
    wahlSchritt('n', 'Nur Winkel', 'Und wenn nur die drei Winkel gegeben wären: Wie viele Dreiecke passen dazu?', 'Beliebig viele, verschieden groß', ['Genau eines', 'Keines'], ['Vergrößere ein Dreieck: Ändern sich die Winkel?']),
  ] });
}

function konstruierbar(stufe) {
  const JN = [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }];
  if (stufe === 'schwer') {
    let a, b;
    do { a = zufall(4, 12); b = zufall(3, 11); } while (Math.abs(a - b) < 2);
    const min = Math.abs(a - b) + 1, max = a + b - 1;
    return folge({ text: `Von einem Dreieck sind \\(a = ${a}\\) cm und \\(b = ${b}\\) cm gegeben. Die dritte Seite \\(c\\) soll eine ganze Anzahl von Zentimetern lang sein.`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Grenzen für c', frage: 'Wie lang kann \\(c\\) mindestens und höchstens sein?', felder: [{ label: '\\text{mindestens}', soll: min, nach: '\\text{ cm}' }, { label: '\\text{höchstens}', soll: max, nach: '\\text{ cm}' }], tipps: ['c muss kürzer sein als a + b.', 'Auch die längere der beiden Seiten muss kürzer sein als die Summe der anderen zwei.'], loesung: `\\(c\\) muss größer als \\(${Math.abs(a - b)}\\) cm und kleiner als \\(${a + b}\\) cm sein: von \\(${min}\\) cm bis \\(${max}\\) cm.`, falsch: [{ werte: [Math.abs(a - b), a + b], hinweis: 'Die Grenzen selbst ergeben nur eine Strecke, kein Dreieck.' }] }),
      zahlSchritt({ id: 'u', titel: 'Größter Umfang', frage: 'Wie groß ist der größte mögliche Umfang?', felder: [{ label: 'u =', soll: a + b + max, nach: '\\text{ cm}' }], tipps: ['Nimm das größte mögliche c.'], loesung: `\\(u = ${a} + ${b} + ${max} = ${a + b + max}\\) cm` }),
    ] });
  }
  if (stufe === 'leicht') {
    const x = zufall(3, 6), y = zufall(3, 7), z = x + y + wahl([-3, -2, -1, 0, 1, 2]);
    const s = [x, y, z].sort((p, q) => p - q), ok = s[0] + s[1] > s[2];
    const [a, b, c] = mischen([x, y, z]);
    return folge({ text: `Gegeben: \\(a = ${a}\\) cm, \\(b = ${b}\\) cm, \\(c = ${c}\\) cm.`, schritte: [
      zahlSchritt({ id: 's', titel: 'Kurze Seiten', frage: 'Wie lang sind die beiden kürzeren Seiten zusammen?', felder: [{ label: '\\text{Summe} =', soll: s[0] + s[1], nach: '\\text{ cm}' }], tipps: ['Suche zuerst die längste Seite. Die anderen beiden addierst du.'], loesung: `\\(${s[0]} + ${s[1]} = ${s[0] + s[1]}\\) cm` }),
      auswahlSchritt({ id: 'k', titel: 'Konstruierbar?', frage: 'Lässt sich das Dreieck konstruieren?', optionen: JN, soll: ok ? 'ja' : 'nein', tipps: ['Die beiden kürzeren Seiten müssen zusammen länger sein als die längste.'], loesung: ok ? `Ja: \\(${s[0] + s[1]} > ${s[2]}\\).` : `Nein: \\(${s[0] + s[1]}\\) ist nicht größer als \\(${s[2]}\\). Die Kreise treffen sich nicht in einem Punkt neben der Strecke.` }),
    ] });
  }
  const al = 5 * zufall(8, 24), be = 5 * zufall(8, 24), summe = al + be, ok = summe < 180;
  let a, b, c;
  do { a = zufall(3, 9); b = zufall(3, 9); c = zufall(2, 16); } while (c === a + b - 1);
  const s = [a, b, c].sort((p, q) => p - q), ok2 = s[0] + s[1] > s[2];
  return folge({ text: 'Prüfe, ob es ein solches Dreieck gibt.', schritte: [
    auswahlSchritt({ id: 'k', titel: 'Drei Seiten', frage: `Gibt es ein Dreieck mit \\(a = ${a}\\) cm, \\(b = ${b}\\) cm und \\(c = ${c}\\) cm?`, optionen: JN, soll: ok2 ? 'ja' : 'nein', tipps: ['Dreiecksungleichung: Jede Seite ist kürzer als die beiden anderen zusammen.', 'Es genügt, die längste Seite zu prüfen.'], loesung: ok2 ? `Ja: \\(${s[0]} + ${s[1]} > ${s[2]}\\)` : `Nein: \\(${s[0]} + ${s[1]} = ${s[0] + s[1]}\\) ist nicht größer als \\(${s[2]}\\).` }),
    auswahlSchritt({ id: 'w', titel: 'Zwei Winkel', frage: `Gibt es ein Dreieck mit \\(c = ${zufall(4, 8)}\\) cm, \\(\\alpha = ${al}^\\circ\\) und \\(\\beta = ${be}^\\circ\\)?`, optionen: JN, soll: ok ? 'ja' : 'nein', tipps: ['Wie groß wäre der dritte Winkel?'], loesung: ok ? `Ja: \\(\\gamma = ${180 - summe}^\\circ\\).` : `Nein: \\(\\alpha + \\beta = ${summe}^\\circ\\), für \\(\\gamma\\) bleibt nichts übrig. Die Schenkel schneiden sich nicht.` }),
  ] });
}

const optionen = (richtig, ...falsch) => { const l = mischen([richtig, ...falsch]).map((text, i) => ({ id: `o${i}`, text })); return { optionen: l, soll: l.find((o) => o.text === richtig).id }; };
const wahlSchritt = (id, titelText, frage, richtig, falsch, tipps, loesung = richtig) => auswahlSchritt({ id, titel: titelText, frage, ...optionen(richtig, ...falsch), tipps, loesung });

// zwei falsche Längen, die von der richtigen verschieden sind
const andere = (richtig, werte) => [...new Set(werte)].filter((v) => v !== richtig).slice(0, 2);

function reihenfolge(stufe) {
  if (stufe === 'leicht') {
    const g = angaben('wsw'), { c, al, be } = g.stuecke;
    return folge({ text: `Konstruiere ein Dreieck aus ${g.text}.${figur(g)}`, schritte: [
      wahlSchritt('s', 'Erster Schritt', 'Womit beginnst du?', `Strecke AB mit ${c} cm zeichnen`, [`Kreis um A mit ${c} cm Radius zeichnen`, `Den Winkel γ zeichnen`], ['Beginne mit der gegebenen Strecke.']),
      wahlSchritt('w', 'Zweiter Schritt', 'Wie geht es weiter?', `In A den Winkel ${al}° und in B den Winkel ${be}° antragen`, [`In A den Winkel ${be}° und in B den Winkel ${al}° antragen`, 'Um A und B Kreise zeichnen'], ['α liegt bei A, β bei B.']),
      wahlSchritt('c', 'Dritter Punkt', 'Wo liegt C?', 'Im Schnittpunkt der beiden freien Schenkel', ['In der Mitte von AB', 'Irgendwo auf dem Schenkel durch A'], ['C gehört zu beiden Schenkeln.']),
    ] });
  }
  if (stufe === 'mittel') {
    if (Math.random() < 0.5) {
      const g = angaben('sws'), { b, c, al } = g.stuecke;
      return folge({ text: `Konstruiere ein Dreieck aus ${g.text}.${figur(g)}`, schritte: [
        wahlSchritt('s', 'Erster Schritt', 'Womit beginnst du?', `Strecke AB mit ${c} cm zeichnen`, [`Strecke BC mit ${c} cm zeichnen`, 'Einen Kreis um C zeichnen'], ['c liegt zwischen A und B.']),
        wahlSchritt('w', 'Zweiter Schritt', 'Was folgt?', `In A an AB den Winkel ${al}° antragen`, [`In B an AB den Winkel ${al}° antragen`, `Um B einen Kreis mit ${b} cm zeichnen`], ['α ist der Winkel bei A.']),
        wahlSchritt('c', 'Dritter Punkt', 'Wie findest du C?', `Kreis um A mit ${b} cm, er schneidet den freien Schenkel in C`, [`Kreis um B mit ${b} cm, er schneidet den freien Schenkel in C`, 'C ist der Mittelpunkt des Schenkels'], ['b ist die Strecke von A nach C.']),
      ] });
    }
    const g = angaben('sss'), { a, b, c } = g.stuecke;
    return folge({ text: `Konstruiere ein Dreieck aus ${g.text}.${figur(g)}`, schritte: [
      wahlSchritt('s', 'Erster Schritt', 'Womit beginnst du?', `Strecke AB mit ${c} cm zeichnen`, ['Einen rechten Winkel bei A zeichnen', 'Drei Winkel abmessen'], ['Fange mit einer gegebenen Seite an.']),
      wahlSchritt('a', 'Kreis um A', 'Welchen Radius hat der Kreis um \\(A\\)?', `Radius ${b} cm`, andere(b, [a, c, b + 2]).map((v) => `Radius ${v} cm`), ['Der Kreis um A enthält alle Punkte, die von A so weit entfernt sind wie C.']),
      wahlSchritt('b', 'Kreis um B', 'Welchen Radius hat der Kreis um \\(B\\)?', `Radius ${a} cm`, andere(a, [b, c, a + 2]).map((v) => `Radius ${v} cm`), ['a ist die Seite gegenüber von A, also die Strecke von B nach C.']),
    ] });
  }
  // SsW bzw. zwei Lösungen
  if (Math.random() < 0.5) {
    const g = angaben('ssw'), { a, c, al } = g.stuecke;
    return folge({ text: `Konstruiere ein Dreieck aus ${g.text}.${figur(g)}`, schritte: [
      wahlSchritt('s', 'Anfang', 'Welche Reihenfolge ist richtig?', `AB = ${c} cm zeichnen, in A den Winkel ${al}° antragen, Kreis um B mit ${a} cm`, [`AB = ${c} cm zeichnen, in B den Winkel ${al}° antragen, Kreis um A mit ${a} cm`, `AB = ${a} cm zeichnen, Kreis um A mit ${c} cm, dann ${al}° in C antragen`], ['a liegt gegenüber von A, führt also von B nach C.']),
      zahlSchritt({ id: 'n', titel: 'Wie viele Lösungen?', frage: 'In wie vielen Punkten schneidet der Kreis den freien Schenkel (nur auf dem Strahl ab \\(A\\))?', felder: [{ label: '\\text{Anzahl} =', soll: 1 }], tipps: ['Der Kreisradius ist größer als AB. Dann liegt A innerhalb des Kreises.'], loesung: `\\(1\\): Weil \\(a > c\\), liegt \\(A\\) innerhalb des Kreises. Das Dreieck ist eindeutig (SsW).` }),
    ] });
  }
  const c = zufall(7, 9), al = 30, a = zufall(Math.floor(c / 2) + 1, c - 1);
  const x = c * Math.cos(rad(al)), w = Math.sqrt(x * x - c * c + a * a);
  const Z = zeichnung({ breite: 270, hoehe: 160 }), C1 = [(x - w) * Math.cos(rad(al)), (x - w) * 0.5], C2 = [(x + w) * Math.cos(rad(al)), (x + w) * 0.5];
  Z.linie([0, 0], [c, 0], { dicke: 2.6 }).linie([0, 0], [C2[0] * 1.2, C2[1] * 1.2]).linie([c, 0], C1, { strich: true, farbe: FARBE.rot }).linie([c, 0], C2, { strich: true, farbe: FARBE.rot }).bogen([0, 0], [1, 0], C2, { text: `${al}°`, r: 30 });
  Z.punkt([0, 0], 'A', [-1, -0.5]).punkt([c, 0], 'B', [1, -0.5]).punkt(C1, 'C₁', [-0.5, 1]).punkt(C2, 'C₂', [-0.5, 1]).seite([0, 0], [c, 0], `${c} cm`, C2);
  return folge({ text: `Gegeben: \\(c = ${c}\\) cm, \\(\\alpha = ${al}^\\circ\\) und \\(a = ${a}\\) cm. Die Konstruktion sieht so aus.${Z.svg('Strecke AB, ein Schenkel unter dem Winkel alpha und ein Kreisradius um B, der den Schenkel zweimal trifft')}`, schritte: [
    zahlSchritt({ id: 'n', titel: 'Wie viele Dreiecke?', frage: 'Wie viele verschiedene Dreiecke mit diesen Angaben entstehen?', felder: [{ label: '\\text{Anzahl} =', soll: 2 }], tipps: ['Jeder Schnittpunkt liefert ein Dreieck.'], loesung: '2: \\(ABC_1\\) und \\(ABC_2\\)' }),
    wahlSchritt('w', 'Warum?', 'Warum ist das kein Kongruenzsatz?', 'Der gegebene Winkel liegt der kürzeren Seite gegenüber', ['Es sind zu wenige Stücke gegeben', 'Die Winkelsumme ist zu groß'], ['Vergleiche a und c: Welche Seite liegt α gegenüber?']),
  ] });
}

const GEN = { kongruenz, konstruierbar, reihenfolge };
export const arten = [
  { id: 'kongruenz', titel: 'Welcher Kongruenzsatz?' },
  { id: 'konstruierbar', titel: 'Ist das Dreieck konstruierbar?' },
  { id: 'reihenfolge', titel: 'Konstruktionsreihenfolge' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
