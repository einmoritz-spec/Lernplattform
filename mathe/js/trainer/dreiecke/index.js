// Trainer: Dreiecke – Arten, Winkelsumme, Flächeninhalt mit Höhe, Umfang
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';
import { zeichnung, dreieckWSW, dreieckSSS, mitte, FARBE } from '../geometrie-skizzen.js';

export const titel = 'Dreiecke';
export const stufen = ['leicht', 'mittel', 'schwer'];

const komma = (v) => String(Math.round(v * 100) / 100).replace('.', '{,}');
const WINKELART = [{ id: 'spitz', text: 'spitzwinklig' }, { id: 'recht', text: 'rechtwinklig' }, { id: 'stumpf', text: 'stumpfwinklig' }];
const SEITENART = [{ id: 'seitig', text: 'gleichseitig' }, { id: 'schenklig', text: 'gleichschenklig (nur zwei Seiten gleich)' }, { id: 'ungleich', text: 'unregelmäßig (alle Seiten verschieden)' }];
const winkelartVon = (w) => (Math.max(...w) > 90 ? 'stumpf' : Math.max(...w) === 90 ? 'recht' : 'spitz');
const seitenartVon = ([a, b, c]) => (a === b && b === c ? 'seitig' : a === b || b === c || a === c ? 'schenklig' : 'ungleich');
const name = (liste, id) => liste.find((x) => x.id === id).text;

// Dreieck mit Winkeln [α, β, γ], die in texte beschriftet werden
function winkelBild([al, be, ga], texte = [`${al}°`, `${be}°`, `${ga}°`], mitNamen = true) {
  const Z = zeichnung({ breite: 250, hoehe: 160 });
  Z.vieleck(dreieckWSW(8, al, be), { ecken: mitNamen ? ['A', 'B', 'C'] : [], winkel: [al, be, ga].map((w, i) => (w === 90 && texte[i] === '90°' ? true : texte[i])), r: 22 });
  const gegeben = texte.map((t, i) => (t && t !== '?' ? `${['bei A', 'bei B', 'bei C'][i]} ${t.replace('°', ' Grad')}` : '')).filter(Boolean);
  return Z.svg(`Dreieck mit den Winkeln ${gegeben.join(', ')}`);
}
// Dreieck mit den Seiten a, b, c (Beschriftung in cm)
function seitenBild([a, b, c]) {
  const Z = zeichnung({ breite: 250, hoehe: 160 });
  Z.vieleck(dreieckSSS(a, b, c), { seiten: [`${c} cm`, `${a} cm`, `${b} cm`] });
  return Z.svg(`Dreieck mit den Seitenlängen ${a} cm, ${b} cm und ${c} cm`);
}
/* Grundseite g = AB, Spitze C über der Stelle p in der Höhe h; die Höhe ist gestrichelt */
function hoehenBild(g, p, h, { tg, th, ta = '', tb = '' }) {
  const Z = zeichnung({ breite: 250, hoehe: 160 }), A = [0, 0], B = [g, 0], C = [p, h], F = [p, 0], s = [(g + p) / 3, h / 3];
  Z.poly([A, B, C]);
  if (p < 0) Z.linie(F, A, { strich: true, farbe: FARBE.grau });
  if (p > g) Z.linie(B, F, { strich: true, farbe: FARBE.grau });
  Z.linie(C, F, { strich: true, farbe: FARBE.rot }).recht(F, p > g / 2 ? A : B, C, { s: 10 });
  Z.seite(A, B, tg, C);
  // Höhe außerhalb: Die schräge Seite wird unten beschriftet, dort ist zwischen ihr und der Höhe am meisten Platz
  const unten = (E) => [(F[0] + E[0]) / 2 + (F[0] - E[0]) * 0.13, h * 0.27];
  if (ta) { if (p > g) Z.text(unten(B), ta, { size: 13 }); else Z.seite(B, C, ta, s); }
  if (tb) { if (p < 0) Z.text(unten(A), tb, { size: 13 }); else Z.seite(C, A, tb, s); }
  // Höhe innen: Beschriftung auf die breitere Seite
  const nachLinks = p < 0 || (p <= g && p > g / 2);
  Z.text([p, h * (p < 0 || p > g ? 0.5 : 0.36)], th, { dx: nachLinks ? -7 : 7, anker: nachLinks ? 'end' : 'start', farbe: FARBE.rot, size: 14 });
  return Z.svg(`Dreieck mit gestrichelt eingezeichneter Höhe ${th} auf die Grundseite ${tg}`);
}

// ---------- Arten ----------
function zufallsWinkel(art) {
  if (art === 'seitig') return [60, 60, 60];
  if (art === 'spitzS') { const x = wahl([50, 55, 65, 70, 75]); return mischen([x, x, 180 - 2 * x]); }
  if (art === 'rechtS') return mischen([45, 45, 90]);
  if (art === 'stumpfS') { const x = wahl([25, 30, 35]); return mischen([x, x, 180 - 2 * x]); }
  let w;
  do {
    const a = 5 * zufall(5, 15), b = art === 'recht' ? 90 - a : 5 * zufall(5, 15);
    w = art === 'recht' ? mischen([a, b, 90]) : [a, b, 180 - a - b];
  } while (seitenartVon(w) !== 'ungleich' || Math.min(...w) < 25 || winkelartVon(w) !== art || (art === 'spitz' && Math.max(...w) > 80) || (art === 'stumpf' && Math.max(...w) < 105));
  return w;
}
function zufallsSeiten(art) {
  if (art === 'seitig') { const a = zufall(4, 9); return [a, a, a]; }
  let s;
  do { const a = zufall(4, 9), b = art === 'schenklig' ? a : zufall(4, 9); s = mischen([a, b, zufall(3, 10)]); } while (seitenartVon(s) !== art || 2 * Math.max(...s) > s[0] + s[1] + s[2] - 2);
  return s;
}

function arten_(stufe) {
  if (stufe === 'leicht') {
    const w = zufallsWinkel(wahl(['spitz', 'recht', 'stumpf'])), s = zufallsSeiten(wahl(['seitig', 'schenklig', 'ungleich']));
    return folge({ text: 'Bestimme die Art der Dreiecke.', schritte: [
      auswahlSchritt({ id: 'w', titel: 'Nach Winkeln', frage: `Welche Art ist das Dreieck nach seinen Winkeln?${winkelBild(w)}`, optionen: WINKELART, soll: winkelartVon(w), tipps: ['Schau auf den größten Winkel.', 'Kleiner als 90°, genau 90° oder größer als 90°?'], loesung: `${name(WINKELART, winkelartVon(w))}: Der größte Winkel ist \\(${Math.max(...w)}^\\circ\\).` }),
      auswahlSchritt({ id: 's', titel: 'Nach Seiten', frage: `Welche Art ist dieses Dreieck nach seinen Seiten?${seitenBild(s)}`, optionen: SEITENART, soll: seitenartVon(s), tipps: ['Zähle, wie viele Seiten gleich lang sind.'], loesung: name(SEITENART, seitenartVon(s)) }),
    ] });
  }
  if (stufe === 'mittel') {
    const w = zufallsWinkel(wahl(['seitig', 'spitzS', 'rechtS', 'stumpfS', 'spitz', 'recht', 'stumpf', 'stumpf'])), [al, be, ga] = w;
    return folge({ text: `In einem Dreieck ist \\(\\alpha = ${al}^\\circ\\) und \\(\\beta = ${be}^\\circ\\).`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Dritter Winkel', frage: 'Wie groß ist \\(\\gamma\\)?', felder: [{ label: '\\gamma =', soll: ga, nach: '^\\circ' }], tipps: ['Die Winkelsumme im Dreieck ist 180°.'], loesung: `\\(\\gamma = 180^\\circ - ${al}^\\circ - ${be}^\\circ = ${ga}^\\circ\\)` }),
      auswahlSchritt({ id: 'w', titel: 'Nach Winkeln', frage: 'Welche Art ist das Dreieck nach seinen Winkeln?', optionen: WINKELART, soll: winkelartVon(w), tipps: ['Der größte Winkel entscheidet.'], loesung: name(WINKELART, winkelartVon(w)) }),
      auswahlSchritt({ id: 's', titel: 'Nach Seiten', frage: 'Welche Art ist es nach seinen Seiten? Schließe aus den Winkeln.', optionen: SEITENART, soll: seitenartVon(w), tipps: ['Gleich große Winkel liegen gleich langen Seiten gegenüber.'], loesung: `${name(SEITENART, seitenartVon(w))}, weil ${{ seitig: 'alle drei Winkel 60° sind', schenklig: 'genau zwei Winkel gleich groß sind', ungleich: 'alle Winkel verschieden sind' }[seitenartVon(w)]}.` }),
    ] });
  }
  const AUSSAGEN = [
    ['rechtwinklig und gleichschenklig', 'ja', 'Winkel 90°, 45°, 45°'], ['rechtwinklig und gleichseitig', 'nein', 'gleichseitig heißt dreimal 60°'], ['stumpfwinklig und gleichschenklig', 'ja', 'z. B. 120°, 30°, 30°'], ['stumpfwinklig und gleichseitig', 'nein', 'gleichseitig heißt dreimal 60°'], ['mit zwei rechten Winkeln', 'nein', 'dann bliebe für den dritten 0°'], ['mit zwei stumpfen Winkeln', 'nein', 'zwei stumpfe Winkel sind zusammen schon über 180°'], ['spitzwinklig und gleichschenklig', 'ja', 'z. B. 70°, 70°, 40°'], ['rechtwinklig und unregelmäßig', 'ja', 'z. B. 90°, 60°, 30°'],
  ];
  const wahlA = mischen(AUSSAGEN).slice(0, 4);
  const [p, q, r] = wahl([[1, 2, 3], [2, 3, 4], [1, 1, 2], [3, 4, 5], [1, 3, 5], [1, 1, 4], [2, 3, 7], [4, 5, 9], [1, 4, 5], [2, 2, 5], [2, 3, 5], [1, 2, 2], [1, 4, 4], [1, 2, 9], [3, 3, 4], [2, 5, 5], [1, 5, 6], [4, 5, 6]]);
  const t = 180 / (p + q + r), w = [p * t, q * t, r * t];
  const JN = [{ id: 'ja', text: 'gibt es' }, { id: 'nein', text: 'gibt es nicht' }];
  return folge({ text: 'Überlege mit der Winkelsumme.', schritte: [
    reihenSchritt({ id: 'r', titel: 'Gibt es das?', frage: 'Gibt es ein Dreieck, das so ist?', reihen: wahlA.map(([text, soll]) => ({ label: text, optionen: JN, soll })), tipps: ['Die drei Winkel ergeben zusammen immer 180°.', 'Suche für jede Zeile drei passende Winkel.'], loesung: wahlA.map(([text, soll, g]) => `${text}: ${soll === 'ja' ? 'gibt es' : 'gibt es nicht'} (${g})`).join('; ') }),
    zahlSchritt({ id: 'w', titel: 'Verhältnis', frage: `In einem Dreieck verhalten sich die Winkel wie \\(\\alpha : \\beta : \\gamma = ${p} : ${q} : ${r}\\). Wie groß ist der größte Winkel?`, felder: [{ label: '\\gamma =', soll: r * t, nach: '^\\circ' }], tipps: ['Zähle die Teile zusammen.', 'Wie viel Grad ist ein Teil?'], loesung: `\\(${p} + ${q} + ${r} = ${p + q + r}\\) Teile, ein Teil ist \\(180^\\circ : ${p + q + r} = ${komma(t)}^\\circ\\). \\(\\gamma = ${r} \\cdot ${komma(t)}^\\circ = ${komma(r * t)}^\\circ\\)`, tol: 0.05 }),
    auswahlSchritt({ id: 'a', titel: 'Art', frage: 'Welche Art ist dieses Dreieck nach seinen Winkeln?', optionen: WINKELART, soll: winkelartVon(w), tipps: ['Vergleiche den größten Winkel mit 90°.'], loesung: name(WINKELART, winkelartVon(w)) }),
  ] });
}

// ---------- Winkelsumme und Basiswinkel ----------
function winkel(stufe) {
  if (stufe === 'leicht') {
    let al, be;
    do { al = 5 * zufall(6, 18); be = 5 * zufall(6, 18); } while (al + be > 150);
    const ga = 180 - al - be;
    return folge({ text: `Gesucht ist der Winkel \\(\\gamma\\).${winkelBild([al, be, ga], [`${al}°`, `${be}°`, '?'])}`, schritte: [
      zahlSchritt({ id: 's', titel: 'Bekannte Winkel', frage: 'Wie groß sind \\(\\alpha\\) und \\(\\beta\\) zusammen?', felder: [{ label: '\\alpha + \\beta =', soll: al + be, nach: '^\\circ' }], tipps: ['Addiere die beiden Winkel aus der Skizze.'], loesung: `\\(${al}^\\circ + ${be}^\\circ = ${al + be}^\\circ\\)` }),
      zahlSchritt({ id: 'g', titel: 'Dritter Winkel', frage: 'Wie groß ist \\(\\gamma\\)?', felder: [{ label: '\\gamma =', soll: ga, nach: '^\\circ' }], tipps: ['Alle drei Winkel ergeben zusammen 180°.'], loesung: `\\(\\gamma = 180^\\circ - ${al + be}^\\circ = ${ga}^\\circ\\)`, falsch: [{ werte: [360 - al - be], hinweis: '360° gilt im Viereck. Im Dreieck sind es 180°.' }] }),
    ] });
  }
  if (stufe === 'mittel') {
    const spitze = Math.random() < 0.5, x = zufall(30, 75), ga = 180 - 2 * x;
    const gegeben = spitze ? `\\(\\gamma = ${ga}^\\circ\\)` : `\\(\\alpha = ${x}^\\circ\\)`;
    const soll = spitze ? x : ga;
    return folge({ text: `Im gleichschenkligen Dreieck \\(ABC\\) ist \\(\\overline{AC} = \\overline{BC}\\) und ${gegeben}.${winkelBild([x, x, ga], spitze ? ['?', '', `${ga}°`] : [`${x}°`, '', '?'])}`, schritte: [
      auswahlSchritt({ id: 'b', titel: 'Basiswinkel', frage: 'Welche zwei Winkel sind gleich groß?', optionen: [{ id: 'ab', text: 'α und β' }, { id: 'ag', text: 'α und γ' }, { id: 'bg', text: 'β und γ' }], soll: 'ab', tipps: ['Die Basiswinkel liegen an der Seite, die kein Schenkel ist.'], loesung: 'α und β sind die Basiswinkel an der Basis AB.' }),
      zahlSchritt({ id: 'x', titel: spitze ? 'Basiswinkel berechnen' : 'Winkel an der Spitze', frage: `Wie groß ist \\(${spitze ? '\\alpha' : '\\gamma'}\\)?`, felder: [{ label: `${spitze ? '\\alpha' : '\\gamma'} =`, soll, nach: '^\\circ' }], tipps: spitze ? ['Ziehe zuerst γ von 180° ab.', 'Der Rest verteilt sich gleich auf α und β.'] : ['β ist so groß wie α.', 'Ziehe beide von 180° ab.'], loesung: spitze ? `\\(\\alpha = (180^\\circ - ${ga}^\\circ) : 2 = ${x}^\\circ\\)` : `\\(\\gamma = 180^\\circ - 2 \\cdot ${x}^\\circ = ${ga}^\\circ\\)`, falsch: [{ werte: [spitze ? 180 - ga : 180 - x], hinweis: spitze ? 'Das sind α und β zusammen.' : 'Ziehe auch β ab.' }] }),
    ] });
  }
  if (Math.random() < 0.5) {
    const k = wahl([2, 3]);
    let al = 0, d = 0;
    do { d = 5 * zufall(1, 12); } while ((180 - d) % (k + 2) !== 0);
    al = (180 - d) / (k + 2);
    const be = k * al, ga = al + d;
    return folge({ text: `In einem Dreieck ist \\(\\beta\\) ${k === 2 ? 'doppelt' : 'dreimal'} so groß wie \\(\\alpha\\). \\(\\gamma\\) ist um \\(${d}^\\circ\\) größer als \\(\\alpha\\).`, schritte: [
      zahlSchritt({ id: 'a', titel: 'Kleinster Baustein', frage: 'Stelle eine Gleichung auf und berechne \\(\\alpha\\).', felder: [{ label: '\\alpha =', soll: al, nach: '^\\circ' }], tipps: ['Schreibe β und γ mit α.', `α + ${k}α + (α + ${d}°) = 180°`], loesung: `\\(\\alpha + ${k}\\alpha + \\alpha + ${d}^\\circ = 180^\\circ\\), also \\(${k + 2}\\alpha = ${180 - d}^\\circ\\) und \\(\\alpha = ${al}^\\circ\\)` }),
      zahlSchritt({ id: 'bg', titel: 'Die anderen Winkel', frage: 'Berechne \\(\\beta\\) und \\(\\gamma\\).', felder: [{ label: '\\beta =', soll: be, nach: '^\\circ' }, { label: '\\gamma =', soll: ga, nach: '^\\circ' }], tipps: ['Setze α ein.'], loesung: `\\(\\beta = ${k} \\cdot ${al}^\\circ = ${be}^\\circ\\), \\(\\gamma = ${al}^\\circ + ${d}^\\circ = ${ga}^\\circ\\)` }),
    ] });
  }
  const x = zufall(40, 75), aussen = 180 - x, ga = 180 - 2 * x;
  const Z = zeichnung({ breite: 270, hoehe: 160 }), P = dreieckWSW(8, x, x);
  Z.vieleck(P, { ecken: ['A', '', 'C'] }).linie(P[1], [11, 0]).bogen(P[1], [11, 0], P[2], { text: `${aussen}°`, r: 22 }).punkt(P[1], 'B', [0, -1]);
  return folge({ text: `Das Dreieck \\(ABC\\) ist gleichschenklig mit \\(\\overline{AC} = \\overline{BC}\\). Der Außenwinkel bei \\(B\\) ist \\(${aussen}^\\circ\\) groß.${Z.svg(`Gleichschenkliges Dreieck ABC, die Seite AB ist über B hinaus verlängert, der Außenwinkel bei B ist ${aussen} Grad`)}`, schritte: [
    zahlSchritt({ id: 'b', titel: 'Innenwinkel bei B', frage: 'Wie groß ist \\(\\beta\\)?', felder: [{ label: '\\beta =', soll: x, nach: '^\\circ' }], tipps: ['Innenwinkel und Außenwinkel sind Nebenwinkel.'], loesung: `\\(\\beta = 180^\\circ - ${aussen}^\\circ = ${x}^\\circ\\)` }),
    zahlSchritt({ id: 'g', titel: 'Winkel an der Spitze', frage: 'Wie groß ist \\(\\gamma\\)?', felder: [{ label: '\\gamma =', soll: ga, nach: '^\\circ' }], tipps: ['α ist so groß wie β.', 'Winkelsumme 180°.'], loesung: `\\(\\gamma = 180^\\circ - 2 \\cdot ${x}^\\circ = ${ga}^\\circ\\)` }),
  ] });
}

// ---------- Flächeninhalt ----------
const flaechenTipps = ['Zum Dreieck passt ein Rechteck aus Grundseite und Höhe. Das Dreieck ist halb so groß.', 'A = g · h : 2'];
function flaeche(stufe) {
  if (stufe === 'leicht') {
    const g = 2 * zufall(3, 6), h = zufall(3, 8), p = Math.round(g * wahl([0.35, 0.5, 0.65]) * 2) / 2;
    return folge({ text: `Berechne den Flächeninhalt.${hoehenBild(g, p, h, { tg: `${g} cm`, th: `${h} cm` })}`, schritte: [
      zahlSchritt({ id: 'r', titel: 'Grundseite mal Höhe', frage: 'Berechne \\(g \\cdot h\\).', felder: [{ label: 'g \\cdot h =', soll: g * h, nach: '\\text{ cm}^2' }], tipps: ['g ist die Grundseite, h die gestrichelte Höhe.'], loesung: `\\(${g} \\cdot ${h} = ${g * h}\\) cm²` }),
      zahlSchritt({ id: 'A', titel: 'Flächeninhalt', frage: 'Wie groß ist der Flächeninhalt des Dreiecks?', felder: [{ label: 'A =', soll: (g * h) / 2, nach: '\\text{ cm}^2' }], tipps: flaechenTipps, loesung: `\\(A = ${g * h} : 2 = ${(g * h) / 2}\\) cm²`, falsch: [{ werte: [g * h], hinweis: 'Das ist das Rechteck. Das Dreieck ist nur halb so groß.' }] }),
    ] });
  }
  if (stufe === 'mittel') {
    // stumpfwinklig: die Höhe liegt außerhalb
    const [u, h, s] = wahl([[3, 4, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [9, 12, 15]]), links = Math.random() < 0.5;
    let g; do g = zufall(4, 9); while (g === h || g === s); // sonst stehen zwei gleiche Antworten zur Wahl
    const bild = hoehenBild(g, links ? -u : g + u, h, { tg: `${g} cm`, th: `${h} cm`, [links ? 'tb' : 'ta']: `${s} cm` });
    return folge({ text: `Berechne den Flächeninhalt. Nicht jede Angabe wird gebraucht.${bild}`, schritte: [
      auswahlSchritt({ id: 'w', titel: 'Passendes Paar', frage: 'Welche zwei Längen gehören für die Flächenformel zusammen?', optionen: mischen([{ id: 'gh', text: `${g} cm und ${h} cm` }, { id: 'gs', text: `${g} cm und ${s} cm` }, { id: 'sh', text: `${s} cm und ${h} cm` }]), soll: 'gh', tipps: ['Die Höhe steht senkrecht auf der Grundseite oder ihrer Verlängerung.'], loesung: `Grundseite ${g} cm und Höhe ${h} cm (rechter Winkel).` }),
      zahlSchritt({ id: 'A', titel: 'Flächeninhalt', frage: 'Wie groß ist der Flächeninhalt?', felder: [{ label: 'A =', soll: (g * h) / 2, nach: '\\text{ cm}^2' }], tipps: flaechenTipps, loesung: `\\(A = ${g} \\cdot ${h} : 2 = ${komma((g * h) / 2)}\\) cm²`, falsch: [{ werte: [g * h], hinweis: 'Vergiss das Halbieren nicht.' }, { werte: [(g * s) / 2], hinweis: `${s} cm ist eine schräge Seite, nicht die Höhe.` }] }),
    ] });
  }
  if (Math.random() < 0.5) {
    const [p, h, b] = wahl([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]);
    let c, hb;
    do { c = zufall(p + 2, p + 9); hb = (c * h) / b; } while (Math.abs(hb * 10 - Math.round(hb * 10)) > 1e-9 || c === b);
    const A = (c * h) / 2;
    return folge({ text: `Im Dreieck ist die Höhe auf die Seite \\(c\\) eingezeichnet. Gesucht ist die Höhe auf die Seite \\(b\\).${hoehenBild(c, p, h, { tg: `c = ${c} cm`, th: `${h} cm`, tb: `b = ${b} cm` })}`, schritte: [
      zahlSchritt({ id: 'A', titel: 'Flächeninhalt', frage: 'Berechne zuerst den Flächeninhalt.', felder: [{ label: 'A =', soll: A, nach: '\\text{ cm}^2' }], tipps: ['Nimm die Seite c und ihre Höhe.'], loesung: `\\(A = ${c} \\cdot ${h} : 2 = ${komma(A)}\\) cm²` }),
      zahlSchritt({ id: 'h', titel: 'Zweite Höhe', frage: 'Wie lang ist die Höhe \\(h_b\\) auf die Seite \\(b\\)?', felder: [{ label: 'h_b =', soll: hb, nach: '\\text{ cm}' }], tipps: ['Der Flächeninhalt bleibt gleich, egal welche Seite Grundseite ist.', 'Löse A = b · h : 2 nach h auf.'], loesung: `\\(h_b = 2 \\cdot ${komma(A)} : ${b} = ${komma(hb)}\\) cm`, falsch: [{ werte: [A / b], hinweis: 'Vor dem Teilen musst du den Flächeninhalt verdoppeln.' }] }),
    ] });
  }
  const g = 2 * zufall(2, 6), h = zufall(3, 9), A = (g * h) / 2, preis = wahl([8, 12, 15]);
  const [ding, stoff] = wahl([['Ein dreieckiges Sonnensegel', 'Stoff'], ['Eine dreieckige Giebelwand', 'Holzverkleidung'], ['Ein dreieckiges Blumenbeet', 'Rindenmulch']]);
  return folge({ text: `${ding} hat eine Grundseite von \\(${g}\\) m. Der Flächeninhalt ist \\(${A}\\) m².`, schritte: [
    zahlSchritt({ id: 'h', titel: 'Höhe', frage: 'Wie groß ist die zugehörige Höhe?', felder: [{ label: 'h =', soll: h, nach: '\\text{ m}' }], tipps: ['Verdopple den Flächeninhalt. Dann hast du das Rechteck.', 'Teile durch die Grundseite.'], loesung: `\\(h = 2 \\cdot ${A} : ${g} = ${h}\\) m`, falsch: [{ werte: [A / g], hinweis: 'Vor dem Teilen musst du den Flächeninhalt verdoppeln.' }] }),
    zahlSchritt({ id: 'k', titel: 'Kosten', frage: `1 m² ${stoff} kostet ${preis} €. Was kostet alles, wenn 10 % mehr gekauft werden?`, felder: [{ label: '\\text{Kosten} =', soll: (A * preis * 11) / 10, nach: '\\text{ €}' }], tipps: ['Berechne zuerst die Fläche mit 10 % Zugabe.', '10 % sind ein Zehntel.'], loesung: `\\(${A} \\cdot 1{,}1 = ${komma(A * 1.1)}\\) m², \\(${komma(A * 1.1)} \\cdot ${preis} = ${komma((A * preis * 11) / 10)}\\) €`, tol: 0.005 }),
  ] });
}

// ---------- Umfang ----------
function umfang(stufe) {
  if (stufe === 'leicht') {
    const s = zufallsSeiten(wahl(['seitig', 'schenklig', 'ungleich'])), u = s[0] + s[1] + s[2];
    return folge({ text: `Schau dir das Dreieck an.${seitenBild(s)}`, schritte: [
      auswahlSchritt({ id: 's', titel: 'Dreiecksart', frage: 'Welche Art ist es nach seinen Seiten?', optionen: SEITENART, soll: seitenartVon(s), tipps: ['Vergleiche die drei Längen.'], loesung: name(SEITENART, seitenartVon(s)) }),
      zahlSchritt({ id: 'u', titel: 'Umfang', frage: 'Wie groß ist der Umfang?', felder: [{ label: 'u =', soll: u, nach: '\\text{ cm}' }], tipps: ['Der Umfang ist die Länge einmal außen herum.'], loesung: `\\(u = ${s[0]} + ${s[1]} + ${s[2]} = ${u}\\) cm` }),
    ] });
  }
  if (stufe === 'mittel') {
    let c, a;
    do { c = zufall(12, 40); a = zufall(12, 45); } while (2 * a <= c + 4 || a === c);
    const u = 2 * a + c;
    const [ding, rand] = wahl([['Ein Wimpel', 'Er wird rundherum mit Band eingefasst. Dafür braucht man'], ['Ein Warnschild', 'Sein Rahmen ist insgesamt'], ['Ein Stück Pappe für eine Girlande', 'Sein Rand ist zusammen']]);
    return folge({ text: `${ding} hat die Form eines gleichschenkligen Dreiecks. ${rand} \\(${u}\\) cm. Die Basis ist \\(${c}\\) cm lang.`, schritte: [
      zahlSchritt({ id: 'r', titel: 'Beide Schenkel', frage: 'Wie lang sind die beiden Schenkel zusammen?', felder: [{ label: '2 \\cdot s =', soll: 2 * a, nach: '\\text{ cm}' }], tipps: ['Ziehe die Basis vom Umfang ab.'], loesung: `\\(${u} - ${c} = ${2 * a}\\) cm` }),
      zahlSchritt({ id: 's', titel: 'Ein Schenkel', frage: 'Wie lang ist ein Schenkel?', felder: [{ label: 's =', soll: a, nach: '\\text{ cm}' }], tipps: ['Die Schenkel sind gleich lang.'], loesung: `\\(s = ${2 * a} : 2 = ${a}\\) cm` }),
    ] });
  }
  const c = zufall(5, 20), d = zufall(2, 9), s = c + d, u = c + 2 * s, gleich = 3 * zufall(4, 15);
  if (gleich === u) return umfang(stufe);
  return folge({ text: `In einem gleichschenkligen Dreieck ist jeder Schenkel \\(${d}\\) cm länger als die Basis. Der Umfang ist \\(${u}\\) cm.`, schritte: [
    zahlSchritt({ id: 'c', titel: 'Basis', frage: 'Wie lang ist die Basis \\(c\\)?', felder: [{ label: 'c =', soll: c, nach: '\\text{ cm}' }], tipps: ['Schreibe den Schenkel als c + etwas.', `u = c + (c + ${d}) + (c + ${d})`], loesung: `\\(3c + ${2 * d} = ${u}\\), also \\(c = (${u} - ${2 * d}) : 3 = ${c}\\) cm` }),
    zahlSchritt({ id: 's', titel: 'Schenkel', frage: 'Wie lang ist ein Schenkel?', felder: [{ label: 's =', soll: s, nach: '\\text{ cm}' }], tipps: ['Addiere den Unterschied zur Basis.'], loesung: `\\(s = ${c} + ${d} = ${s}\\) cm` }),
    zahlSchritt({ id: 'g', titel: 'Gleichseitig', frage: `Zum Vergleich: Ein anderes, gleichseitiges Dreieck hat den Umfang \\(${gleich}\\) cm. Wie lang ist eine Seite?`, felder: [{ label: 'a =', soll: gleich / 3, nach: '\\text{ cm}' }], tipps: ['Alle drei Seiten sind gleich lang.'], loesung: `\\(a = ${gleich} : 3 = ${gleich / 3}\\) cm` }),
  ] });
}

const GEN = { arten: arten_, winkel, flaeche, umfang };
export const arten = [
  { id: 'arten', titel: 'Dreiecksarten' },
  { id: 'winkel', titel: 'Winkelsumme und Basiswinkel' },
  { id: 'flaeche', titel: 'Flächeninhalt mit Höhe' },
  { id: 'umfang', titel: 'Umfang' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
