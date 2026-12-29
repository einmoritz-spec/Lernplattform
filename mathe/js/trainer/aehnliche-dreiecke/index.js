// Trainer (Realschule 10): ähnliche Dreiecke, Hauptähnlichkeitssatz, Streckenverhältnisse
import { svg, zug, linie, text as wort, bogen } from '../koerper-skizzen.js';
import { wahl, zufall, mischen, dezTex, dezText } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Ähnliche Dreiecke';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'winkel', titel: 'Sind die Dreiecke ähnlich?' },
  { id: 'seiten', titel: 'Fehlende Seiten berechnen' },
  { id: 'sach', titel: 'Anwendungen: Schatten, Fluss, Baum' },
];
export function neueAufgabe(stufe, art) {
  if (!arten.some((a) => a.id === art)) art = wahl(arten).id;
  return { winkel, seiten, sach }[art](stufe);
}

const z = (v) => dezTex(v, 2), t = (v) => dezText(v, 2);
const zs = (o) => zahlSchritt({ tol: 0.006, ...o });

const JN = [{ id: 'ja', text: 'ja, ähnlich' }, { id: 'nein', text: 'nein, nicht ähnlich' }];
function winkel(stufe) {
  if (stufe === 'schwer') { // über Seitenverhältnisse
    const [a, b, c] = wahl([[3, 4, 6], [4, 5, 7], [5, 6, 8], [4, 6, 9], [6, 7, 10]]), k = wahl([1.5, 2, 2.5, 3]), ja = Math.random() < 0.5, d = ja ? 0 : wahl([1, 2]);
    const g = [a * k, b * k, c * k + d], v = g.map((s, i) => s / [a, b, c][i]);
    return folge({ text: 'Zwei Dreiecke haben diese Seitenlängen (in cm). Sind sie zueinander ähnlich?', tex: [`a = ${a},\\ b = ${b},\\ c = ${c}`, `a' = ${z(g[0])},\\ b' = ${z(g[1])},\\ c' = ${z(g[2])}`], schritte: [
      zs({ id: 'v', titel: 'Verhältnisse', frage: 'Berechne die Verhältnisse einander entsprechender Seiten. Runde auf zwei Nachkommastellen.', felder: [{ label: "a' : a =", soll: v[0] }, { label: "b' : b =", soll: v[1] }, { label: "c' : c =", soll: v[2] }], tipps: ['Teile jeweils die Seite des zweiten Dreiecks durch die passende Seite des ersten.'], loesung: v.map((x) => `\\(${z(x)}\\)`).join('; ') }),
      auswahlSchritt({ id: 'j', titel: 'Entscheiden', frage: 'Sind die Dreiecke ähnlich?', optionen: JN, soll: ja ? 'ja' : 'nein', tipps: ['Bei ähnlichen Dreiecken sind alle drei Verhältnisse gleich.'], loesung: ja ? `Ja, alle Verhältnisse sind \\(${z(k)}\\).` : 'Nein, die Verhältnisse sind nicht alle gleich.' }),
    ] });
  }
  let a, b; do { a = zufall(30, 85); b = zufall(35, 95); } while (a === b || a + b > 140 || 180 - a - b === a || 180 - a - b === b);
  const c = 180 - a - b, ja = Math.random() < 0.55;
  let p = [a, b, c]; if (!ja) p = [a, b + wahl([-8, -5, 5, 8]), 0]; if (!ja) p[2] = 180 - p[0] - p[1];
  const [d, e] = stufe === 'leicht' ? [p[0], p[1]] : [p[2], p[0]];
  return folge({ text: 'Von zwei Dreiecken sind je zwei Winkel bekannt. Sind die Dreiecke zueinander ähnlich?', tex: [`\\text{Dreieck 1:}\\quad ${a}^\\circ,\\ ${b}^\\circ`, `\\text{Dreieck 2:}\\quad ${d}^\\circ,\\ ${e}^\\circ`], schritte: [
    ...(stufe === 'mittel' ? [zs({ id: 'w', titel: 'Dritter Winkel', frage: 'Berechne in beiden Dreiecken den dritten Winkel.', felder: [{ label: '\\text{Dreieck 1:}', soll: c, nach: '^\\circ' }, { label: '\\text{Dreieck 2:}', soll: 180 - d - e, nach: '^\\circ' }], tipps: ['Die Winkelsumme im Dreieck ist \\(180^\\circ\\).'], loesung: `\\(${c}^\\circ\\) und \\(${180 - d - e}^\\circ\\)` })] : []),
    auswahlSchritt({ id: 'j', titel: 'Entscheiden', frage: 'Sind die Dreiecke ähnlich?', optionen: JN, soll: ja ? 'ja' : 'nein', tipps: ['Hauptähnlichkeitssatz: Stimmen zwei Winkel überein, sind die Dreiecke ähnlich.'], loesung: ja ? 'Ja, sie stimmen in zwei Winkeln überein (Hauptähnlichkeitssatz).' : 'Nein, sie stimmen nicht in zwei Winkeln überein.' }),
    ...(stufe === 'leicht' ? [zs({ id: 'w', titel: 'Dritter Winkel', frage: 'Wie groß ist der dritte Winkel in Dreieck 1?', felder: [{ label: '\\gamma =', soll: c, nach: '^\\circ' }], tipps: ['\\(180^\\circ\\) minus die beiden anderen Winkel.'], loesung: `\\(180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ\\)` })] : []),
  ] });
}

// zwei ähnliche Dreiecke nebeneinander, Ecke C oben
function paarBild(k, L1, L2) {
  const s = k > 1 ? [1, Math.min(k, 1.7)] : [1, Math.max(k, 0.6)], C = [1.7, 3.1], B = [5, 0], x2 = 5 * s[0] + 1.6;
  const D = (f, x, l) => { const A = [x, 0], b = [x + B[0] * f, 0], c = [x + C[0] * f, C[1] * f]; return [zug([A, b, c], { zu: true, fuell: '#dbeafe' }), bogen(A, b, c, 'α'), bogen(b, c, A, 'β'), wort([(A[0] + b[0]) / 2, 0], l[2], { dy: 14 }), wort([(b[0] + c[0]) / 2, c[1] / 2], l[0], { dx: 7, anker: 'start' }), wort([(A[0] + c[0]) / 2, c[1] / 2], l[1], { dx: -7, anker: 'end' })]; };
  return svg([...D(s[0], 0, L1), ...D(s[1], x2, L2)], { label: 'Zwei ähnliche Dreiecke mit beschrifteten Seiten (nicht maßstäblich)', breite: 330, hoehe: 160 });
}
function seiten(stufe) {
  const [a, b, c] = wahl(stufe === 'schwer' ? [[4.5, 3.6, 6], [5.4, 4, 7.2], [3.5, 2.8, 5]] : [[4, 3, 6], [5, 4, 8], [6, 4, 8], [7, 5, 10], [6, 5, 9]]), k = wahl({ leicht: [2, 3], mittel: [1.5, 2.5, 0.5], schwer: [0.6, 0.8, 1.2, 1.4] }[stufe]);
  const cm = (v) => `${t(v)} cm`, a2 = a * k, b2 = b * k, c2 = c * k;
  return folge({ text: `Die Dreiecke sind zueinander ähnlich (Skizze nicht maßstäblich).${paarBild(k, [`a = ${cm(a)}`, `b = ${cm(b)}`, `c = ${cm(c)}`], stufe === 'schwer' ? [`a' = ${cm(a2)}`, "b' = ?", "c' = ?"] : ["a' = ?", "b' = ?", `c' = ${cm(c2)}`])}`, schritte: [
    zs({ id: 'k', titel: 'Streckungsfaktor', frage: 'Mit welchem Faktor \\(k\\) wurde das erste Dreieck vergrößert oder verkleinert?', felder: [{ label: 'k =', soll: k }], tipps: [stufe === 'schwer' ? "\\(k = a' : a\\)" : "\\(k = c' : c\\)"], falsch: [{ werte: [1 / k], hinweis: 'Umgekehrt: Teile die neue Länge durch die alte.' }], loesung: stufe === 'schwer' ? `\\(k = ${z(a2)} : ${z(a)} = ${z(k)}\\)` : `\\(k = ${z(c2)} : ${z(c)} = ${z(k)}\\)` }),
    zs({ id: 's', titel: 'Fehlende Seiten', frage: 'Berechne die beiden fehlenden Seiten.', felder: (stufe === 'schwer' ? [["b'", b2], ["c'", c2]] : [["a'", a2], ["b'", b2]]).map(([n, soll]) => ({ label: `${n} =`, soll, nach: '\\text{ cm}' })), tipps: ['Multipliziere jede Seite mit \\(k\\).'], loesung: (stufe === 'schwer' ? [["b'", b, b2], ["c'", c, c2]] : [["a'", a, a2], ["b'", b, b2]]).map(([n, v, w]) => `\\(${n} = ${z(v)} \\cdot ${z(k)} = ${z(w)}\\)`).join(', ') }),
    ...(stufe === 'leicht' ? [] : [zs({ id: 'u', titel: 'Umfang', frage: 'Wie groß ist der Umfang des zweiten Dreiecks?', felder: [{ label: "u' =", soll: a2 + b2 + c2, nach: '\\text{ cm}' }], tipps: ['Der Umfang wächst mit demselben Faktor wie die Seiten.'], loesung: `\\(${z(a2)} + ${z(b2)} + ${z(c2)} = ${z(a2 + b2 + c2)}\\)` })]),
  ] });
}

function schattenBild(h1, s1, s2, was) {
  return svg([linie([0, 0], [3, 0]), linie([0, 0], [0, 2], { breite: 3 }), linie([0, 2], [3, 0], { farbe: '#d97706', strich: true }), wort([0, 1], h1, { dx: -6, anker: 'end' }), wort([1.5, 0], s1, { dy: 14 }),
    linie([5.2, 0], [11.2, 0]), linie([5.2, 0], [5.2, 4], { breite: 3 }), linie([5.2, 4], [11.2, 0], { farbe: '#d97706', strich: true }), wort([5.2, 2], 'h = ?', { dx: -6, anker: 'end' }), wort([8.2, 0], s2, { dy: 14 })], { label: `Zwei ähnliche Dreiecke aus Gegenstand und Schatten: links ein Stab, rechts ${was} (nicht maßstäblich)`, breite: 320, hoehe: 160 });
}
const DINGE = [['der Baum', 'ein Baum'], ['der Fahnenmast', 'ein Fahnenmast'], ['der Kirchturm', 'ein Kirchturm'], ['das Haus', 'ein Haus']];
function sach(stufe) {
  const [der, ein] = wahl(DINGE);
  if (stufe !== 'schwer') {
    const st = stufe === 'leicht' ? 1 : wahl([1.2, 1.5, 1.8]), v = stufe === 'leicht' ? 2 : wahl([1.5, 0.5, 2, 1.25]), s1 = +(st * v).toFixed(3), h = zufall(5, 18), s2 = h * v;
    return folge({ text: `Ein ${t(st)} m hoher Stab wirft einen ${t(s1)} m langen Schatten. Zur gleichen Zeit wirft ${ein} einen ${t(s2)} m langen Schatten. Die beiden Dreiecke aus Gegenstand und Schatten sind ähnlich.${schattenBild(`${t(st)} m`, `${t(s1)} m`, `${t(s2)} m`, ein)}`, schritte: [
      ...(stufe === 'leicht' ? [zs({ id: 'k', titel: 'Faktor', frage: 'Wie viel mal so lang ist der große Schatten?', felder: [{ label: 'k =', soll: s2 / s1 }], tipps: ['Teile den langen Schatten durch den kurzen.'], loesung: `\\(${z(s2)} : ${z(s1)} = ${z(s2 / s1)}\\)` })] : [auswahlSchritt({ id: 'g', titel: 'Verhältnisgleichung', frage: 'Welche Gleichung passt?', optionen: mischen([{ id: 'r', text: `\\(\\frac{h}{${z(st)}} = \\frac{${z(s2)}}{${z(s1)}}\\)` }, { id: 'f', text: `\\(\\frac{h}{${z(st)}} = \\frac{${z(s1)}}{${z(s2)}}\\)` }, { id: 'x', text: `\\(\\frac{h}{${z(s1)}} = \\frac{${z(s2)}}{${z(st)}}\\)` }]), soll: 'r', tipps: ['Groß zu klein: Höhe zu Höhe wie Schatten zu Schatten.'], loesung: `\\(\\frac{h}{${z(st)}} = \\frac{${z(s2)}}{${z(s1)}}\\)` })]),
      zs({ id: 'h', titel: 'Höhe', frage: `Wie hoch ist ${der}?`, felder: [{ label: 'h =', soll: h, nach: '\\text{ m}' }], tipps: ['Die Höhe wächst mit demselben Faktor wie der Schatten.'], loesung: `\\(h = ${z(st)} \\cdot \\frac{${z(s2)}}{${z(s1)}} = ${z(h)}\\) m` }),
    ] });
  }
  // Fluss: rechtwinklige Dreiecke mit Scheitelwinkel
  const a = wahl([10, 12, 15]), b = wahl([4, 5, 6]), c = wahl([6, 8, 9, 10]), x = (c * a) / b;
  const b_ = svg([zug([[-1.5, 0.3], [11.5, 0.3], [11.5, 4], [-1.5, 4]], { zu: true, fuell: '#bae6fd', farbe: '#0284c7', breite: 1 }), linie([0, 0], [6.5, 0]), linie([0, 0], [0, 4.2]), linie([0, 4.2], [6.5, 0]), linie([6.5, 0], [10, 0]), linie([10, 0], [10, -2.26]), linie([6.5, 0], [10, -2.26]),
    wort([0, 2.1], 'x', { dx: -8, anker: 'end' }), wort([3.2, 0], `${a} m`, { dy: 14 }), wort([8.3, 0], `${b} m`, { dy: -10 }), wort([10, -1.1], `${c} m`, { dx: 7, anker: 'start' }), wort([0, 4.2], 'B', { dy: -10 }), wort([0, 0], 'A', { dy: 14 }), wort([6.5, 0], 'C', { dy: 15, dx: -4 }), wort([10, 0], 'D', { dy: -10 }), wort([10, -2.26], 'E', { dy: 14 })], { label: 'Fluss mit zwei rechtwinkligen Dreiecken ABC und DEC, die sich in C berühren (nicht maßstäblich)', breite: 320, hoehe: 210 });
  return folge({ text: `Lina will die Breite \\(x\\) eines Flusses bestimmen und steckt am Ufer zwei rechtwinklige Dreiecke ab (rechte Winkel bei A und D).${b_}`, schritte: [
    auswahlSchritt({ id: 'w', titel: 'Warum ähnlich?', frage: 'Warum sind die Dreiecke ABC und DEC ähnlich?', optionen: mischen([{ id: 'r', text: 'Rechter Winkel und gleiche Scheitelwinkel bei C' }, { id: 'f', text: 'Alle Seiten sind gleich lang' }, { id: 'g', text: 'Sie haben denselben Flächeninhalt' }]), soll: 'r', tipps: ['Zwei gleiche Winkel genügen.'], loesung: 'Beide haben einen rechten Winkel, und bei C liegen gleich große Scheitelwinkel.' }),
    zs({ id: 'k', titel: 'Streckungsfaktor', frage: 'Mit welchem Faktor ist das große Dreieck größer? Runde auf zwei Nachkommastellen.', felder: [{ label: 'k =', soll: a / b }], tipps: ['Vergleiche die Strecken AC und DC.'], loesung: `\\(k = ${a} : ${b} ${Number.isInteger((100 * a) / b) ? '=' : '\\approx'} ${z(a / b)}\\)` }),
    zs({ id: 'x', titel: 'Flussbreite', frage: 'Wie breit ist der Fluss?', felder: [{ label: 'x =', soll: x, nach: '\\text{ m}' }], tol: 0.06, tipps: [`\\(\\frac{x}{${c}} = \\frac{${a}}{${b}}\\)`], loesung: `\\(x = ${c} \\cdot \\frac{${a}}{${b}} = ${z(x)}\\) m` }),
  ] });
}
