// Trainer: Satz des Pythagoras – Seiten, Figuren und Körper, Abstand im Koordinatensystem

import { wahl, zufall, mischen, zahlWert, dezTex } from '../gemeinsam.js';
import { bild } from '../trigonometrie/index.js';
import { teilAufgabe } from '../potenzen/gemeinsam.js';
import { teil, nt } from '../koerper/teil.js';
import { quader } from '../koerper-skizzen.js';
import * as B from './bilder.js';

export const titel = 'Pythagoras';
export const stufen = ['leicht', 'mittel', 'schwer'];

const r1 = (v) => Math.round(v * 10) / 10;
const d = (v) => String(v).replace('.', '{,}');
const nahe = (e, s) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= 0.011 + Math.abs(s) * 1e-4; };
const TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]];

const GLEICHUNGEN = [
  { id: 'c', text: '\\(c^2 = a^2 + b^2\\)' },
  { id: 'a', text: '\\(a^2 = c^2 - b^2\\)' },
  { id: 'b', text: '\\(b^2 = c^2 - a^2\\)' },
];

// ---------- Seite berechnen (rechter Winkel bei C) ----------
function seiteDreieck(stufe) {
  const ganz = stufe === 'leicht';
  let a, b, c;
  if (ganz) { [a, b, c] = wahl(TRIPEL); if (Math.random() < 0.5) [a, b] = [b, a]; }
  else { a = r1(zufall(20, 90) / 10); b = r1(zufall(20, 90) / 10); c = Math.hypot(a, b); }
  const ges = ganz ? 'c' : wahl(['a', 'b', 'c']);
  if (ges !== 'c') c = r1(c);
  const D = { a, b, c, gamma: 90 };
  if (ges !== 'c') D[ges] = Math.sqrt(c * c - D[ges === 'a' ? 'b' : 'a'] ** 2);
  const al = (Math.atan2(D.a, D.b) * 180) / Math.PI;
  Object.assign(D, { alpha: al, beta: 90 - al });
  const bekannt = ['a', 'b', 'c'].filter((k) => k !== ges);
  const andere = D[ges === 'a' ? 'b' : 'a'];
  const wurzel = ges === 'c' ? `\\sqrt{${d(a)}^2 + ${d(b)}^2}` : `\\sqrt{${d(c)}^2 - ${d(andere)}^2}`;
  const glattWert = Math.abs(D[ges] * 100 - Math.round(D[ges] * 100)) < 1e-6;
  const zeichen = glattWert ? '=' : '\\approx';
  const fertig = [], gez = new Set();
  const S = {
    gl: () => ({
      id: 'gl', titel: 'Passende Gleichung',
      frage: `Gesucht ist \\(${ges}\\). Welche Gleichung brauchst du? (Der rechte Winkel liegt bei \\(C\\).)`,
      _soll: ges,
      eingabe: { art: 'auswahl', optionen: GLEICHUNGEN },
      pruefe: (w) => (w === ges ? { ok: true, wert: w } : { ok: false, hinweis: 'Die Hypotenuse \\(c\\) liegt gegenüber dem rechten Winkel. Sie ist die längste Seite.' }),
      tipps: ['Suche zuerst die Hypotenuse.', '\\(a^2 + b^2 = c^2\\), dabei ist \\(c\\) die Hypotenuse.'],
      loesung: GLEICHUNGEN.find((g) => g.id === ges).text, loesungWert: ges, zusammenfassung: () => GLEICHUNGEN.find((g) => g.id === ges).text,
    }),
    wert: () => ({
      id: 'wert', titel: `Seite ${ges}`,
      frage: `Berechne \\(${ges}\\)${glattWert ? '' : ' (auf zwei Nachkommastellen)'}.`,
      _soll: [D[ges]],
      eingabe: { art: 'felder', felder: [{ name: 'x', label: `${ges} ${zeichen}`, nach: '\\text{ cm}', vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.x, D[ges])) return { ok: true };
        if (nahe(w.x, D[ges] ** 2)) return { ok: false, hinweis: 'Noch die Wurzel ziehen.' };
        if (ges !== 'c' && nahe(w.x, Math.hypot(c, andere))) return { ok: false, hinweis: 'Gesucht ist eine Kathete. Subtrahiere, statt zu addieren.' };
        if (nahe(w.x, D[bekannt[0]] + D[bekannt[1]]) || nahe(w.x, Math.abs(D[bekannt[1]] - D[bekannt[0]]))) return { ok: false, hinweis: 'Erst quadrieren, dann addieren oder subtrahieren, dann die Wurzel.' };
        return { ok: false, hinweis: 'Quadrieren, rechnen, Wurzel ziehen.' };
      },
      tipps: ['Stelle die Gleichung auf und ziehe am Ende die Wurzel.', `\\(${ges} = ${wurzel}\\)`],
      loesung: `\\(${ges} = ${wurzel} ${zeichen} ${dezTex(D[ges], 2)}\\text{ cm}\\)`,
      loesungWert: true, zusammenfassung: () => `\\(${ges} ${zeichen} ${dezTex(D[ges], 2)}\\text{ cm}\\)`,
    }),
  };
  const zeichne = (g) => bild(D, [...bekannt, ...(g.has('wert') ? [ges] : [])], g.has('wert') ? [] : [ges], true);
  return {
    text: 'Im Dreieck \\(ABC\\) ist \\(\\gamma = 90^\\circ\\).', tex: bekannt.map((k) => `${k} = ${d(D[k])}\\,\\text{cm}`),
    grafik: zeichne(gez), werte: { D, ges },
    nachSchritt: (sid) => { gez.add(sid); const b2 = zeichne(gez); return { polygone: b2.polygone, texte: b2.texte, boegen: b2.boegen }; },
    naechster() { const id = ['gl', 'wert'].find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}

// ---------- mehrschrittig: zwei rechtwinklige Dreiecke hintereinander ----------
const L = (o) => teil({ einheit: 'cm', ...o });
function seiteSchwer() {
  const typ = wahl(['doppel', 'doppel', 'gleichschenklig']);
  if (typ === 'doppel') {
    const [a, b, e] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
    const c = zufall(2, e - 2), dd = Math.sqrt(e * e - c * c);
    const skizze = B.doppel({ a, b, c, d: dd, ta: `${a} cm`, tb: `${b} cm`, tc: `${c} cm` });
    return teilAufgabe(`Zwei rechtwinklige Dreiecke haben die gemeinsame Seite \\(e\\). Bestimme zuerst \\(e\\), dann \\(d\\).${skizze}`, [
      L({ titel: 'Gemeinsame Seite', frage: 'Wie lang ist \\(e\\)?', sym: 'e', soll: e, weg: `\\sqrt{${a}^2 + ${b}^2}`, tipps: ['\\(e\\) ist die Hypotenuse im unteren Dreieck.', `\\(e^2 = ${a}^2 + ${b}^2\\)`], falsch: [[a + b, 'Erst quadrieren, dann addieren, dann die Wurzel ziehen.']] }),
      L({ titel: 'Fehlende Seite', frage: 'Wie lang ist \\(d\\)?', sym: 'd', soll: dd, weg: `\\sqrt{${e}^2 - ${c}^2}`, tipps: ['Im oberen Dreieck ist \\(e\\) die Hypotenuse.', '\\(d\\) ist eine Kathete: subtrahiere.'], falsch: [[Math.hypot(e, c), 'Hier ist \\(e\\) die längste Seite. Subtrahiere.']] }),
    ]);
  }
  const g = 2 * zufall(3, 9), s = zufall(g / 2 + 3, g + 4), h = Math.sqrt(s * s - (g / 2) ** 2);
  return teilAufgabe(`Ein gleichschenkliges Dreieck hat die Basis \\(g = ${g}\\) cm und die Schenkel \\(s = ${s}\\) cm.${B.giebel({ g, h, tg: `${g} cm`, th: 'h', ts: `${s} cm` })}`, [
    L({ titel: 'Höhe', frage: 'Wie lang ist die Höhe \\(h\\)?', sym: 'h', soll: h, weg: `\\sqrt{${s}^2 - ${g / 2}^2}`, tipps: ['Die Höhe halbiert die Basis.', `Im rechtwinkligen Dreieck: Hypotenuse \\(${s}\\), Kathete \\(${g / 2}\\).`], falsch: [[Math.sqrt(Math.abs(s * s - g * g)), 'Nimm nur die halbe Basis.']] }),
    teil({ titel: 'Flächeninhalt', frage: 'Wie groß ist der Flächeninhalt?', sym: 'A', einheit: 'cm^2', soll: (g * h) / 2, weg: `\\tfrac12 \\cdot ${g} \\cdot \\sqrt{${s * s - (g / 2) ** 2}}`, tipps: ['\\(A = \\frac12 g h\\)', 'Rechne mit dem genauen Wert der Höhe weiter.'], falsch: [[g * h, 'Die Dreiecksfläche ist nur die Hälfte.']] }),
  ]);
}

// ---------- Anwendungen in Figuren und Körpern ----------
const FIGUREN = {
  leicht: [
    () => { const s = zufall(3, 12); return L({ titel: 'Quadrat', frage: `Wie lang ist die Diagonale eines Quadrats mit der Seitenlänge ${s} cm?`, bild: B.rechteck({ a: s, b: s, ta: `${s} cm`, tb: `${s} cm`, td: 'd' }), sym: 'd', soll: s * Math.SQRT2, weg: `\\sqrt{${s}^2 + ${s}^2}`, tipps: ['Die Diagonale teilt das Quadrat in zwei rechtwinklige Dreiecke.', '\\(d^2 = s^2 + s^2\\)'], falsch: [[2 * s, 'Die Diagonale ist kürzer als zwei Seiten zusammen.']] }); },
    () => { const [a, b, c] = wahl(TRIPEL); return L({ titel: 'Rechteck', frage: `Wie lang ist die Diagonale eines ${b} cm langen und ${a} cm breiten Rechtecks?`, bild: B.rechteck({ a: b, b: a, ta: `${b} cm`, tb: `${a} cm`, td: 'd' }), sym: 'd', soll: c, weg: `\\sqrt{${b}^2 + ${a}^2}`, tipps: ['Die Diagonale ist die Hypotenuse.', `\\(d^2 = ${b}^2 + ${a}^2\\)`], falsch: [[a + b, 'Erst quadrieren, dann addieren.']] }); },
    () => { const s = 2 * zufall(2, 8), h = (s * Math.sqrt(3)) / 2; return L({ titel: 'Gleichseitiges Dreieck', frage: `Wie hoch ist ein gleichseitiges Dreieck mit der Seitenlänge ${s} cm?`, bild: B.giebel({ g: s, h, tg: `${s} cm`, th: 'h', ts: `${s} cm`, label: `Gleichseitiges Dreieck mit Seitenlänge ${s} cm und Höhe` }), sym: 'h', soll: h, weg: `\\sqrt{${s}^2 - ${s / 2}^2}`, tipps: ['Die Höhe halbiert die Grundseite.', 'Hypotenuse ist die Seite, eine Kathete die halbe Seite.'], falsch: [[Math.hypot(s, s / 2), 'Die Höhe ist kürzer als die Seite. Subtrahiere.']] }); },
  ],
  mittel: [
    () => { const g = 2 * zufall(3, 9), h = zufall(4, 12), s = Math.hypot(g / 2, h); return L({ titel: 'Schenkel', frage: `Ein gleichschenkliges Dreieck hat die Basis ${g} cm und die Höhe ${h} cm. Wie lang ist ein Schenkel?`, bild: B.giebel({ g, h, tg: `${g} cm`, th: `${h} cm`, ts: 's' }), sym: 's', soll: s, weg: `\\sqrt{${g / 2}^2 + ${h}^2}`, tipps: ['Die Höhe halbiert die Basis.', `Katheten: \\(${g / 2}\\) und \\(${h}\\).`], falsch: [[Math.hypot(g, h), 'Nimm nur die halbe Basis.']] }); },
    () => { const e = 2 * zufall(3, 10), f = 2 * zufall(2, 8), s = Math.hypot(e / 2, f / 2); return L({ titel: 'Raute', frage: `Eine Raute hat die Diagonalen \\(e = ${e}\\) cm und \\(f = ${f}\\) cm. Wie lang ist eine Seite?`, bild: B.raute({ e, f, te: `e = ${e}`, tf: `f = ${f}`, ts: 's' }), sym: 's', soll: s, weg: `\\sqrt{${e / 2}^2 + ${f / 2}^2}`, tipps: ['Die Diagonalen halbieren sich und stehen senkrecht aufeinander.', 'Die Katheten sind die halben Diagonalen.'], falsch: [[Math.hypot(e, f), 'Nimm die halben Diagonalen.']] }); },
    () => { const a = zufall(3, 9), b = zufall(2, 7), c = zufall(2, 7), e = Math.sqrt(a * a + b * b + c * c); return L({ titel: 'Raumdiagonale', frage: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie lang ist die Raumdiagonale?`, bild: quader({ l: a, b, h: c, tl: `${a} cm`, tb: `${b} cm`, th: `${c} cm`, raum: 'd', label: 'Quader mit eingezeichneter Raumdiagonale' }), sym: 'd', soll: e, weg: `\\sqrt{${a}^2 + ${b}^2 + ${c}^2}`, tipps: ['Zuerst die Diagonale der Grundfläche, dann noch einmal Pythagoras mit der Höhe.', '\\(d = \\sqrt{a^2 + b^2 + c^2}\\)'], falsch: [[Math.hypot(a, b), 'Das ist nur die Diagonale der Grundfläche.']] }); },
  ],
  schwer: [
    () => { const o = zufall(2, 6), h = zufall(3, 9), c = zufall(3, 9), a = c + 2 * o, s = Math.hypot(o, h); return teil({ titel: 'Trapez', frage: `Ein gleichschenkliges Trapez hat die parallelen Seiten ${a} cm und ${c} cm und die Höhe ${h} cm. Wie groß ist sein Umfang?`, bild: B.trapez({ a, c, h, ta: `${a} cm`, tc: `${c} cm`, th: `${h} cm`, ts: 's' }), sym: 'u', einheit: 'cm', soll: a + c + 2 * s, weg: `${a} + ${c} + 2 \\cdot \\sqrt{${o}^2 + ${h}^2}`, tipps: ['Die Höhe schneidet links und rechts ein rechtwinkliges Dreieck ab.', `Seine waagrechte Kathete ist \\(\\frac{${a} - ${c}}{2}\\).`], falsch: [[a + c + 2 * h, 'Die Schenkel sind schräg und länger als die Höhe.'], [a + c + 2 * Math.hypot(a - c, h), 'Der Unterschied verteilt sich auf beide Seiten.']] }); },
    () => { const s = 2 * zufall(2, 8); return teil({ titel: 'Fläche', frage: `Wie groß ist der Flächeninhalt eines gleichseitigen Dreiecks mit der Seitenlänge ${s} cm?`, bild: B.giebel({ g: s, h: (s * Math.sqrt(3)) / 2, tg: `${s} cm`, ts: `${s} cm`, label: `Gleichseitiges Dreieck mit Seitenlänge ${s} cm` }), sym: 'A', einheit: 'cm^2', soll: (s * s * Math.sqrt(3)) / 4, weg: `\\tfrac12 \\cdot ${s} \\cdot \\sqrt{${s}^2 - ${s / 2}^2}`, tipps: ['Du brauchst zuerst die Höhe.', '\\(h = \\sqrt{s^2 - (\\frac s2)^2}\\), dann \\(A = \\frac12 s h\\).'], falsch: [[(s * s) / 2, 'Die Höhe ist nicht so lang wie die Seite.']] }); },
    () => { const dia = zufall(5, 20); return teil({ titel: 'Quadrat rückwärts', frage: `Die Diagonale eines Quadrats ist ${dia} cm lang. Wie lang ist eine Seite?`, sym: 's', einheit: 'cm', soll: dia / Math.SQRT2, weg: `\\sqrt{\\frac{${dia}^2}{2}}`, tipps: ['\\(s^2 + s^2 = d^2\\)', 'Löse nach \\(s^2\\) auf und ziehe die Wurzel.'], falsch: [[dia / 2, 'Teile nicht die Diagonale durch 2, sondern ihr Quadrat.']] }); },
    () => { const [h2, e2, s] = wahl([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17]]); return L({ titel: 'Raute rückwärts', frage: `Eine Raute hat die Seitenlänge ${s} cm, eine Diagonale ist ${2 * e2} cm lang. Wie lang ist die andere?`, bild: B.raute({ e: 2 * e2, f: 2 * h2, te: '', tf: 'f', ts: `${s} cm` }), sym: 'f', soll: 2 * h2, weg: `2 \\cdot \\sqrt{${s}^2 - ${e2}^2}`, tipps: ['Die Diagonalen halbieren sich im rechten Winkel.', 'Berechne zuerst die halbe gesuchte Diagonale.'], falsch: [[h2, 'Das ist erst die halbe Diagonale.']] }); },
  ],
};

// ---------- Abstand im Koordinatensystem ----------
const pktTex = (n, p) => `${n}(${nt(p[0])} \\mid ${nt(p[1])})`;
const K = (v) => (v < 0 ? `(${v})` : `${v}`);
function abstandTeile(A, C, dx, dy) {
  return [
    teil({ titel: 'Waagrechte Kathete', frage: 'Wie weit liegen die Punkte in x-Richtung auseinander?', sym: '\\Delta x', soll: Math.abs(dx), weg: `|${C[0]} - ${K(A[0])}|`, tipps: ['Nur die x-Koordinaten vergleichen.', 'Bei verschiedenen Vorzeichen zählst du über die y-Achse hinweg.'], falsch: [[Math.abs(C[0] + A[0]), 'Bilde die Differenz. Achte auf die Vorzeichen.']] }),
    teil({ titel: 'Senkrechte Kathete', frage: 'Wie weit liegen sie in y-Richtung auseinander?', sym: '\\Delta y', soll: Math.abs(dy), weg: `|${C[1]} - ${K(A[1])}|`, tipps: ['Jetzt nur die y-Koordinaten vergleichen.'], falsch: [[Math.abs(C[1] + A[1]), 'Bilde die Differenz. Achte auf die Vorzeichen.']] }),
  ];
}
function koordinaten(stufe) {
  if (stufe !== 'schwer') {
    let A, dx, dy;
    if (stufe === 'leicht') {
      const [p, q] = wahl([[3, 4], [4, 3], [6, 8], [8, 6]]);
      A = [zufall(0, 3), zufall(0, 3)]; dx = p; dy = q;
    } else {
      A = [zufall(-6, -1), zufall(-5, 5)]; dx = zufall(3, 10); dy = wahl([-1, 1]) * zufall(2, 7);
    }
    const C = [A[0] + dx, A[1] + dy], e = Math.hypot(dx, dy);
    return teilAufgabe(`Gegeben sind \\(${pktTex('A', A)}\\) und \\(${pktTex('B', C)}\\) (1 Einheit = 1 cm).${B.koordinaten([['A', ...A], ['B', ...C]])}`, [
      ...abstandTeile(A, C, dx, dy),
      teil({ titel: 'Abstand', frage: 'Wie lang ist die Strecke \\(AB\\)?', sym: '\\overline{AB}', soll: e, weg: `\\sqrt{${Math.abs(dx)}^2 + ${Math.abs(dy)}^2}`, tipps: ['Die Strecke ist die Hypotenuse des Steigungsdreiecks.', '\\(\\overline{AB} = \\sqrt{\\Delta x^2 + \\Delta y^2}\\)'], falsch: [[Math.abs(dx) + Math.abs(dy), 'Das wäre der Weg entlang der Kästchen. Nutze Pythagoras.'], [dx * dx + dy * dy, 'Noch die Wurzel ziehen.']] }),
    ]);
  }
  if (Math.random() < 0.5) {
    const A = [zufall(-5, -2), zufall(-4, -1)], C = [zufall(3, 6), zufall(-3, 1)], D = [zufall(-2, 2), zufall(3, 6)];
    const s = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const namen = [['A', ...A], ['B', ...C], ['C', ...D]];
    const teile = [['AB', A, C], ['BC', C, D], ['CA', D, A]].map(([n, p, q]) => teil({ titel: `Seite ${n}`, frage: `Wie lang ist die Seite \\(${n}\\)?`, sym: `\\overline{${n}}`, soll: s(p, q), weg: `\\sqrt{${Math.abs(q[0] - p[0])}^2 + ${Math.abs(q[1] - p[1])}^2}`, tipps: ['Bestimme die Unterschiede in x- und y-Richtung.', 'Dann Pythagoras.'] }));
    return teilAufgabe(`Das Dreieck hat die Ecken \\(${pktTex('A', A)}\\), \\(${pktTex('B', C)}\\) und \\(${pktTex('C', D)}\\).${B.koordinaten(namen, { dreieck: false, kanten: [[0, 1], [1, 2], [2, 0]] })}`, [
      ...teile,
      teil({ titel: 'Umfang', frage: 'Wie groß ist der Umfang?', sym: 'u', soll: s(A, C) + s(C, D) + s(D, A), weg: `${nt(s(A, C))} + ${nt(s(C, D))} + ${nt(s(D, A))}`, tipps: ['Addiere die drei Seiten.'] }),
    ]);
  }
  const [p, q, r] = wahl([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]);
  const A = [zufall(-4, 2), zufall(-4, 2)], y = A[1] + q;
  return teilAufgabe(`Der Punkt \\(${pktTex('A', A)}\\) und der Punkt \\(B(x \\mid ${y})\\) haben den Abstand ${r}. \\(B\\) liegt rechts von \\(A\\).`, [
    teil({ titel: 'Senkrechte Kathete', frage: 'Wie groß ist der Unterschied in y-Richtung?', sym: '\\Delta y', soll: q, weg: `${y} - ${K(A[1])}`, tipps: ['Vergleiche die y-Koordinaten.'] }),
    teil({ titel: 'Waagrechte Kathete', frage: 'Wie groß ist der Unterschied in x-Richtung?', sym: '\\Delta x', soll: p, weg: `\\sqrt{${r}^2 - ${q}^2}`, tipps: ['Der Abstand ist die Hypotenuse.', 'Subtrahiere die Quadrate.'], falsch: [[r - q, 'Erst quadrieren, dann subtrahieren, dann die Wurzel.']] }),
    teil({ titel: 'Koordinate', frage: 'Welche x-Koordinate hat \\(B\\)?', sym: 'x', soll: A[0] + p, weg: `${A[0]} + ${p}`, tipps: ['\\(B\\) liegt rechts von \\(A\\): Zähle \\(\\Delta x\\) dazu.'], falsch: [[p, 'Das ist nur der Unterschied. Starte bei der x-Koordinate von A.']] }),
  ]);
}
const figuren = (stufe) => teilAufgabe('Berechne mit dem Satz des Pythagoras.', mischen(FIGUREN[stufe]).slice(0, 3).map((g) => g()));
const seite = (stufe) => (stufe === 'schwer' ? seiteSchwer() : seiteDreieck(stufe));

export const arten = [
  { id: 'seite', titel: 'Seite berechnen' },
  { id: 'sach', titel: 'Anwendungen in Figuren und Körpern' },
  { id: 'koordinaten', titel: 'Abstand im Koordinatensystem' },
];
const BAUER = { seite, sach: figuren, koordinaten };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const s = stufen.includes(stufe) ? stufe : 'mittel';
  if (BAUER[art]) return BAUER[art](s);
  if (s === 'leicht') return seite(s);
  return s === 'mittel' ? wahl([seite, koordinaten])(s) : wahl([seite, figuren, koordinaten])(s);
}
