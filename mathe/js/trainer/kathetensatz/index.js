// Trainer: Kathetensatz und Höhensatz im rechtwinkligen Dreieck

import { wahl, zufall, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Kathetensatz und Höhensatz';
export const stufen = ['leicht', 'mittel', 'schwer'];

const L = (p, q, farbe, br = 2) => ({ punkte: [p, q], farbe, fuellen: false, breite: br });
const DUNKEL = '#0f172a', GRAU = '#64748b';

// Dreieck ABC, rechter Winkel bei C, Hypotenuse AB = c = p + q, Höhe CH = h
function bild(p, q, h, stufeBeschr) {
  const A = [0, 0], B = [p + q, 0], Hf = [q, 0], C = [q, h];
  const t = (s, P, dx, dy, farbe = DUNKEL) => ({ x: P[0] + dx, y: P[1] + dy, text: s, farbe });
  const s = Math.max(p + q, h) * 0.07;
  return {
    raster: false, funktionen: [],
    polygone: [L(A, B, DUNKEL), L(B, C, DUNKEL), L(C, A, DUNKEL), L(C, Hf, FARBEN[1], 2.5), L([q - s, 0], [q - s, s], GRAU, 1.2), L([q - s, s], [q, s], GRAU, 1.2)],
    texte: [t('A', A, -s * 1.4, -s * 1.4), t('B', B, s * 0.8, -s * 1.4), t('C', C, 0, s * 1.6), t('H', Hf, 0, -s * 1.8), t('q', [q / 2, 0], 0, -s * 1.8, FARBEN[2]), t('p', [q + p / 2, 0], 0, -s * 1.8, FARBEN[0]), t('h', Hf, s * 1.2, h / 2, FARBEN[1])],
    punkte: [A, B, C, Hf].map(([x, y]) => ({ x, y, farbe: DUNKEL, r: 3.5 })),
    mitte: { x: (p + q) / 2, y: h / 2 }, einheiten: { x: (p + q) * 1.3 + 2, y: Math.max(h * 1.4 + 2, (p + q) * 0.9) },
  };
}

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    // p = m s², q = m t² → h = m s t (Höhensatz)
    const [s0, t0, m] = wahl([[1, 2, 1], [1, 2, 2], [1, 2, 3], [1, 3, 1], [1, 3, 2], [2, 3, 1], [2, 3, 2], [1, 4, 1], [1, 4, 2], [2, 4, 1], [3, 4, 1], [1, 5, 1], [2, 5, 1], [3, 5, 1], [4, 5, 1], [1, 6, 1], [2, 6, 1], [3, 6, 1]]);
    const [s, t] = wahl([true, false]) ? [s0, t0] : [t0, s0];
    const p = m * s * s, q = m * t * t, h = m * s * t;
    if (wahl([true, false])) {
      return folge({ text: 'Im rechtwinkligen Dreieck \\(ABC\\) teilt die Höhe \\(h\\) die Hypotenuse in \\(p\\) und \\(q\\).', tex: `p = ${p},\\quad q = ${q}`, grafik: bild(p, q, h), schritte: [
        zahlSchritt({ id: 'h', titel: 'Höhensatz', frage: 'Berechne die Höhe \\(h\\) mit dem Höhensatz.', felder: [{ label: 'h =', soll: h }], tipps: ['Höhensatz: \\(h^2 = p \\cdot q\\)'], loesung: `\\(h^2 = ${p} \\cdot ${q} = ${p * q} \\Rightarrow h = ${h}\\)` }),
        zahlSchritt({ id: 'c', titel: 'Hypotenuse', frage: 'Wie lang ist die Hypotenuse \\(c\\)?', felder: [{ label: 'c =', soll: p + q }], tipps: ['\\(c = p + q\\)'], loesung: `\\(c = ${p} + ${q} = ${p + q}\\)` }),
      ] });
    }
    // Abschnitt und Höhe gegeben: der andere Abschnitt folgt aus h² = p·q
    const gegP = wahl([true, false]), ge = gegP ? p : q, ges = gegP ? q : p, gn = gegP ? 'p' : 'q', sn = gegP ? 'q' : 'p';
    return folge({ text: 'Im rechtwinkligen Dreieck \\(ABC\\) teilt die Höhe \\(h\\) die Hypotenuse in \\(p\\) und \\(q\\).', tex: `${gn} = ${ge},\\quad h = ${h}`, grafik: bild(p, q, h), schritte: [
      zahlSchritt({ id: 'q', titel: 'Höhensatz', frage: `Berechne den Abschnitt \\(${sn}\\) mit dem Höhensatz.`, felder: [{ label: `${sn} =`, soll: ges }], tipps: ['Höhensatz: \\(h^2 = p \\cdot q\\) – nach dem gesuchten Abschnitt umstellen.'], loesung: `\\(${h}^2 = ${ge} \\cdot ${sn} \\Rightarrow ${sn} = \\frac{${h * h}}{${ge}} = ${ges}\\)` }),
      zahlSchritt({ id: 'c', titel: 'Hypotenuse', frage: 'Wie lang ist die Hypotenuse \\(c\\)?', felder: [{ label: 'c =', soll: p + q }], tipps: ['\\(c = p + q\\)'], loesung: `\\(c = ${p} + ${q} = ${p + q}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    // c und ein Abschnitt gegeben: Kathete² = c · Abschnitt (Kathetensatz)
    const c0 = wahl([4, 8, 9, 12, 16, 18, 20, 25, 27, 32, 36, 45, 50]);
    const sf = (() => { let s = c0, f = 1; for (let k = 2; k * k <= c0; k++) while (s % (k * k) === 0) { s /= k * k; f *= k; } return { s, m: f }; })();
    const kmax = Math.floor(Math.sqrt((c0 - 1) / sf.s));
    const k = zufall(1, Math.max(1, kmax)), X = sf.s * k * k, kat = sf.s * sf.m * k;
    // gegeben ist wahlweise p (neben B, Kathete a = BC) oder q (neben A, Kathete b = AC)
    const gegP = wahl([true, false]);
    const p0 = gegP ? X : c0 - X, q0 = gegP ? c0 - X : X;
    const ge = X, ges = c0 - X, gn = gegP ? 'p' : 'q', sn = gegP ? 'q' : 'p', kn = gegP ? 'a' : 'b', kp = gegP ? 'BC' : 'AC', nb = gegP ? 'B' : 'A';
    return folge({ text: `Im rechtwinkligen Dreieck \\(ABC\\) (rechter Winkel bei \\(C\\)) teilt die Höhe die Hypotenuse \\(c\\) in die Abschnitte \\(p\\) (neben \\(B\\)) und \\(q\\) (neben \\(A\\)).`, tex: `c = ${c0},\\quad ${gn} = ${ge}`, grafik: bild(p0, q0, Math.sqrt(p0 * q0)), schritte: [
      zahlSchritt({ id: 'q', titel: 'Hypotenusenabschnitt', frage: `Berechne \\(${sn}\\).`, felder: [{ label: `${sn} =`, soll: ges }], tipps: ['\\(c = p + q\\)'], loesung: `\\(${sn} = ${c0} - ${ge} = ${ges}\\)` }),
      zahlSchritt({ id: 'a', titel: 'Kathetensatz', frage: `Berechne die Kathete \\(${kn} = ${kp}\\).`, felder: [{ label: `${kn} =`, soll: kat }], tipps: [`Kathetensatz: \\(${kn}^2 = c \\cdot ${gn}\\) (der Abschnitt neben \\(${nb}\\))`], loesung: `\\(${kn}^2 = ${c0} \\cdot ${ge} = ${c0 * ge} \\Rightarrow ${kn} = ${kat}\\)` }),
    ] });
  }
  // schwer: Dreiecke aus (s, t)-Paaren mit s² + t² = Quadrat: p = m s², q = m t², c = m (s² + t²)
  const [s, t, m] = wahl([[3, 4, 1], [3, 4, 2], [3, 4, 3], [4, 3, 1], [4, 3, 2], [4, 3, 3], [5, 12, 1], [12, 5, 1]]);
  const p = m * s * s, q = m * t * t, h = m * s * t, c = p + q, a = Math.round(Math.sqrt(c * p)), b = Math.round(Math.sqrt(c * q));
  const typ = wahl(['ab', 'ab', 'kat', 'kat', 'hoehe', 'katen']);
  if (typ === 'katen') {
    // beide Katheten gegeben: c, dann Abschnitt und Höhe
    const gesAb = wahl(['p', 'q']), ab = gesAb === 'p' ? p : q, kn = gesAb === 'p' ? 'a' : 'b', kv = gesAb === 'p' ? a : b;
    return folge({ text: 'Im rechtwinkligen Dreieck \\(ABC\\) (rechter Winkel bei \\(C\\)) sind beide Katheten gegeben.', tex: `a = ${a},\\quad b = ${b}`, grafik: bild(p, q, h), schritte: [
      zahlSchritt({ id: 'c', titel: 'Hypotenuse', frage: 'Berechne die Hypotenuse \\(c\\).', felder: [{ label: 'c =', soll: c }], tipps: ['Satz des Pythagoras.'], loesung: `\\(c = \\sqrt{${a}^2 + ${b}^2} = ${c}\\)` }),
      zahlSchritt({ id: 'p', titel: 'Hypotenusenabschnitt', frage: `Berechne den Abschnitt \\(${gesAb}\\) unter der Kathete \\(${kn}\\).`, felder: [{ label: `${gesAb} =`, soll: ab }], tipps: [`Kathetensatz: \\(${kn}^2 = c \\cdot ${gesAb}\\)`], loesung: `\\(${gesAb} = \\frac{${kv}^2}{${c}} = ${ab}\\)` }),
      zahlSchritt({ id: 'h', titel: 'Höhe', frage: 'Berechne die Höhe \\(h\\) auf der Hypotenuse.', felder: [{ label: 'h =', soll: h }], tipps: ['Zweiten Abschnitt bestimmen, dann Höhensatz \\(h^2 = p \\cdot q\\) (oder Flächeninhalt auf zwei Arten).'], loesung: `\\(h = ${h}\\)` }),
    ] });
  }
  if (typ === 'hoehe') {
    // Höhe und ein Abschnitt gegeben
    const gegP = wahl([true, false]), ge = gegP ? p : q, ges = gegP ? q : p, gn = gegP ? 'p' : 'q', sn = gegP ? 'q' : 'p', kn = gegP ? 'b' : 'a', kv = gegP ? b : a;
    return folge({ text: 'Im rechtwinkligen Dreieck \\(ABC\\) (rechter Winkel bei \\(C\\)) teilt die Höhe \\(h\\) die Hypotenuse in \\(p\\) und \\(q\\).', tex: `h = ${h},\\quad ${gn} = ${ge}`, grafik: bild(p, q, h), schritte: [
      zahlSchritt({ id: 'q', titel: 'Höhensatz', frage: `Berechne den Abschnitt \\(${sn}\\).`, felder: [{ label: `${sn} =`, soll: ges }], tipps: ['Höhensatz: \\(h^2 = p \\cdot q\\) – nach dem gesuchten Abschnitt umstellen.'], loesung: `\\(${sn} = \\frac{${h}^2}{${ge}} = ${ges}\\)` }),
      zahlSchritt({ id: 'p', titel: 'Hypotenuse', frage: 'Berechne die Hypotenuse \\(c\\).', felder: [{ label: 'c =', soll: c }], tipps: ['\\(c = p + q\\)'], loesung: `\\(c = ${p} + ${q} = ${c}\\)` }),
      zahlSchritt({ id: 'k', titel: 'Kathetensatz', frage: `Berechne die Kathete \\(${kn}\\).`, felder: [{ label: `${kn} =`, soll: kv }], tipps: [`Kathetensatz: \\(${kn}^2 = c \\cdot ${sn}\\) (Abschnitt unter \\(${kn}\\))`], loesung: `\\(${kn}^2 = ${c} \\cdot ${ges} = ${c * ges} \\Rightarrow ${kn} = ${kv}\\)` }),
    ] });
  }
  if (typ === 'ab') {
    // beide Abschnitte gegeben
    const gesK = wahl(['a', 'b']), kat = gesK === 'a' ? a : b, ab = gesK === 'a' ? p : q, abn = gesK === 'a' ? 'p' : 'q';
    return folge({ text: 'Im rechtwinkligen Dreieck \\(ABC\\) teilt die Höhe \\(h\\) die Hypotenuse in die Abschnitte \\(p\\) und \\(q\\).', tex: `p = ${p},\\quad q = ${q}`, grafik: bild(p, q, h), schritte: [
      zahlSchritt({ id: 'h', titel: 'Höhe', frage: 'Berechne die Höhe \\(h\\).', felder: [{ label: 'h =', soll: h }], tipps: ['Höhensatz: \\(h^2 = p \\cdot q\\)'], loesung: `\\(h^2 = ${p} \\cdot ${q} = ${p * q} \\Rightarrow h = ${h}\\)` }),
      zahlSchritt({ id: 'p', titel: 'Hypotenuse', frage: 'Berechne die Hypotenuse \\(c\\).', felder: [{ label: 'c =', soll: c }], tipps: ['\\(c = p + q\\)'], loesung: `\\(c = ${p} + ${q} = ${c}\\)` }),
      zahlSchritt({ id: 'k', titel: 'Kathetensatz', frage: `Berechne die Kathete \\(${gesK}\\).`, felder: [{ label: `${gesK} =`, soll: kat }], tipps: [`Kathetensatz: \\(${gesK}^2 = c \\cdot ${abn}\\) (Abschnitt unter der Kathete)`], loesung: `\\(${gesK}^2 = ${c} \\cdot ${ab} = ${c * ab} \\Rightarrow ${gesK} = ${kat}\\)` }),
    ] });
  }
  // eine Kathete und die Hypotenuse gegeben
  const tausch = wahl([true, false]), gA = tausch ? b : a, pa = tausch ? q : p, kn = tausch ? 'b' : 'a', an = tausch ? 'q' : 'p';
  return folge({ text: `Im rechtwinkligen Dreieck \\(ABC\\) ist eine Kathete \\(${kn} = ${gA}\\) und die Hypotenuse \\(c = ${c}\\) gegeben.`, tex: '', grafik: bild(p, q, h), schritte: [
    zahlSchritt({ id: 'p', titel: 'Hypotenusenabschnitt', frage: `Berechne den Abschnitt \\(${an}\\) unter der Kathete \\(${kn}\\).`, felder: [{ label: `${an} =`, soll: pa }], tipps: [`Kathetensatz: \\(${kn}^2 = c \\cdot ${an}\\)`], loesung: `\\(${an} = \\frac{${gA}^2}{${c}} = ${pa}\\)` }),
    zahlSchritt({ id: 'h', titel: 'Höhe', frage: 'Berechne die Höhe \\(h\\) auf der Hypotenuse.', felder: [{ label: 'h =', soll: h }], tipps: ['Zweiten Abschnitt \\(c - \\text{Abschnitt}\\) bestimmen, dann Höhensatz \\(h^2 = p \\cdot q\\).'], loesung: `\\(h^2 = ${p} \\cdot ${q} = ${p * q} \\Rightarrow h = ${h}\\)` }),
    zahlSchritt({ id: 'k', titel: 'Zweite Kathete', frage: `Berechne die andere Kathete \\(${tausch ? 'a' : 'b'}\\).`, felder: [{ label: `${tausch ? 'a' : 'b'} =`, soll: tausch ? a : b }], tipps: ['Satz des Pythagoras oder Kathetensatz mit dem anderen Abschnitt.'], loesung: `\\(${tausch ? 'a' : 'b'} = ${tausch ? a : b}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'hoehensatz', titel: 'Höhensatz' },
  { id: 'kathetensatz', titel: 'Kathetensatz' },
  { id: 'kombiniert', titel: 'Alle Sätze kombiniert' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { hoehensatz: 'leicht', kathetensatz: 'mittel', kombiniert: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
