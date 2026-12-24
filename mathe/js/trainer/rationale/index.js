// Trainer: Rechnen mit rationalen Zahlen (Vorzeichen, Brüche, Vorrangregeln)

import { Bruch } from '../../core/bruch.js';
import { zufall, nichtNull, wahl, T } from '../gemeinsam.js';
import { zahlTeil } from '../potenzen/gemeinsam.js';
import { zahl as z, kl as k, artAufgabe } from '../terme/helfer.js';

export const titel = 'Rechnen mit rationalen Zahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const kb = (b) => (b.wert < 0 ? `\\left(${b.tex()}\\right)` : b.tex());
const bruch = (max = 9) => { const n = zufall(2, max); return new Bruch(nichtNull(1 - n, n - 1), n); };
const dez = (von, bis) => +((nichtNull(von, bis)) / 10).toFixed(1);
const R = (v) => +v.toFixed(8);
const t = (tex, soll, tipps, loesung, falsch = []) => zahlTeil({ tex, soll, tipps, loesung, falsch: falsch.filter((f) => Math.abs(f.wert - soll) > 0.01) });

// ---------- Addieren und subtrahieren ----------
const A1 = [
  () => { const a = nichtNull(-12, 12), b = nichtNull(-12, 12); return t(`${a} + ${k(b)}`, a + b, ['Plus eine negative Zahl heißt: Du subtrahierst ihren Betrag.'], `${a} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${a + b}`); },
  () => { const a = nichtNull(-12, 12), b = nichtNull(-12, 12); return t(`${a} - ${k(b)}`, a - b, ['Minus eine negative Zahl heißt: Du addierst.'], `${a} ${b < 0 ? '+' : '-'} ${Math.abs(b)} = ${a - b}`, [{ wert: a + b, hinweis: 'Prüfe das Vorzeichen: \\(-(-b) = +b\\).' }]); },
];
const A2 = [
  () => { const a = dez(-60, 60), b = dez(-60, 60); return t(`${z(a)} - ${k(b)}`, R(a - b), ['Erst die beiden Zeichen vor der zweiten Zahl zusammenfassen.', 'Dann am Zahlenstrahl überlegen, ob das Ergebnis positiv oder negativ ist.'], `${z(a)} ${b < 0 ? '+' : '-'} ${z(Math.abs(b))} = ${z(a - b)}`); },
  () => { const p = bruch(), q = bruch(), s = p.add(q); return t(`${p.tex()} + ${kb(q)}`, s.wert, ['Bilde den Hauptnenner.', 'Dann nur die Zähler addieren, Vorzeichen beachten.'], `${s.tex()}`, [{ wert: (p.z + q.z) / (p.n + q.n), hinweis: 'Nenner werden nicht addiert. Mache die Brüche zuerst gleichnamig.' }]); },
  () => { const p = bruch(), q = bruch(), s = p.sub(q); return t(`${p.tex()} - ${kb(q)}`, s.wert, ['Bilde den Hauptnenner.', 'Minus eine negative Zahl wird Plus.'], `${s.tex()}`); },
];
const A3 = [
  () => { const a = nichtNull(-15, 15), b = nichtNull(-15, 15), c = nichtNull(-15, 15), d = nichtNull(-15, 15); return t(`${a} - ${k(b)} + ${k(c)} - ${k(d)}`, a - b + c - d, ['Fasse zuerst bei jedem Summanden Rechen- und Vorzeichen zusammen.'], `${a} ${b < 0 ? '+' : '-'} ${Math.abs(b)} ${c < 0 ? '-' : '+'} ${Math.abs(c)} ${d < 0 ? '+' : '-'} ${Math.abs(d)} = ${a - b + c - d}`); },
  () => { const p = bruch(6), d = dez(-25, 25), q = bruch(6), s = p.add(q).wert - d; return t(`${p.tex()} - ${k(d)} + ${kb(q)}`, s, ['Schreibe die Dezimalzahl als Bruch.', 'Dann alle drei auf einen Hauptnenner bringen.'], `${p.add(q).sub(Bruch.ausDezimal(d)).tex()}`); },
  () => { const a = nichtNull(-20, 20), c = nichtNull(-20, 20), x = a - c; return zahlTeil({ tex: '\\Box', frage: `Welche Zahl fehlt? \\(${a} - \\Box = ${c}\\)`, soll: x, tipps: ['Rechne rückwärts.', `\\(\\Box = ${a} - ${k(c)}\\)`], loesung: `\\Box = ${a} - ${k(c)} = ${x}` }); },
];

// ---------- Multiplizieren und dividieren ----------
const M1 = [
  () => { const a = nichtNull(-9, 9), b = nichtNull(-9, 9); return t(`${k(a)} \\cdot ${k(b)}`, a * b, ['Gleiche Vorzeichen ergeben Plus, verschiedene Minus.'], `${a * b}`, [{ wert: -a * b, hinweis: 'Prüfe die Vorzeichenregel.' }]); },
  () => { const b = nichtNull(-9, 9), q = nichtNull(-9, 9); return t(`${k(b * q)} : ${k(b)}`, q, ['Beim Teilen gilt dieselbe Vorzeichenregel wie beim Multiplizieren.'], `${q}`, [{ wert: -q, hinweis: 'Prüfe die Vorzeichenregel.' }]); },
];
const M2 = [
  () => { const p = bruch(), q = bruch(), s = p.mul(q); return t(`${kb(p)} \\cdot ${kb(q)}`, s.wert, ['Erst das Vorzeichen bestimmen.', 'Zähler mal Zähler, Nenner mal Nenner, dann kürzen.'], `${s.tex()}`); },
  () => { const p = bruch(), q = bruch(), s = p.div(q); return t(`${kb(p)} : ${kb(q)}`, s.wert, ['Durch einen Bruch teilen heißt: mit dem Kehrwert multiplizieren.'], `${kb(p)} \\cdot ${kb(new Bruch(1).div(q))} = ${s.tex()}`, [{ wert: p.mul(q).wert, hinweis: 'Multipliziere mit dem Kehrwert, nicht mit dem Bruch selbst.' }]); },
  () => { const a = dez(-9, 9), b = dez(-49, 49), s = R(a * b); return t(`${k(a)} \\cdot ${k(b)}`, s, ['Rechne zuerst ohne Komma und ohne Vorzeichen.', 'Dann Komma setzen und Vorzeichen bestimmen.'], `${z(s, 4)}`); },
];
const M3 = [
  () => { const a = -zufall(2, 6), b = nichtNull(-6, 6), c = -zufall(2, 5), d = wahl([2, 4, 5, 10]); const s = (a * b * c) / d; return t(`${k(a)} \\cdot ${k(b)} \\cdot ${k(c)} : ${d}`, s, ['Zähle zuerst die Minuszeichen.', 'Gerade Anzahl: positiv. Ungerade Anzahl: negativ.'], `${z(s, 4)}`); },
  () => { const p = bruch(), d = wahl([0.2, 0.4, 0.5, -0.2, -0.5, 1.5, -2.5]), s = p.div(Bruch.ausDezimal(d)); return t(`${kb(p)} : ${k(d)}`, s.wert, ['Schreibe die Dezimalzahl als Bruch.', 'Dann mit dem Kehrwert multiplizieren.'], `${s.tex()}`); },
  () => { const a = nichtNull(-9, 9), q = nichtNull(-9, 9), c = a * q; return zahlTeil({ tex: '\\Box', frage: `Welche Zahl fehlt? \\(\\Box \\cdot ${k(a)} = ${c}\\)`, soll: q, tipps: ['Rechne rückwärts mit der Umkehraufgabe.'], loesung: `\\Box = ${c} : ${k(a)} = ${q}` }); },
];

// ---------- Vorrang ----------
const V1 = [
  () => { const a = nichtNull(-9, 9), b = nichtNull(2, 6), c = nichtNull(-6, 6); return t(`${a} + ${b} \\cdot ${k(c)}`, a + b * c, ['Punkt vor Strich.'], `${a} + ${k(b * c)} = ${a + b * c}`, [{ wert: (a + b) * c, hinweis: 'Erst multiplizieren, dann addieren.' }]); },
  () => { const a = nichtNull(-9, 9), b = nichtNull(-9, 9), c = nichtNull(-5, 5); return t(`(${a} - ${k(b)}) \\cdot ${k(c)}`, (a - b) * c, ['Klammer zuerst.'], `${k(a - b)} \\cdot ${k(c)} = ${(a - b) * c}`); },
];
const V2 = [
  () => { const a = nichtNull(-6, 6), b = nichtNull(-5, 5), c = nichtNull(2, 4), d = nichtNull(-5, 5); return t(`${a} - ${c} \\cdot (${b} - ${k(d)})`, a - c * (b - d), ['Klammer zuerst.', 'Dann Punkt vor Strich.'], `${a} - ${c} \\cdot ${k(b - d)} = ${a} - ${k(c * (b - d))} = ${a - c * (b - d)}`, [{ wert: (a - c) * (b - d), hinweis: 'Punkt vor Strich: erst multiplizieren, dann subtrahieren.' }]); },
  () => { const c = nichtNull(-6, 6), q = nichtNull(-6, 6), a = nichtNull(-6, 6), b = nichtNull(-6, 6); return t(`${k(q * c)} : ${k(c)} - ${k(a)} \\cdot ${k(b)}`, q - a * b, ['Erst die beiden Punktrechnungen, dann subtrahieren.'], `${k(q)} - ${k(a * b)} = ${q - a * b}`); },
  () => { const p = bruch(6), q = bruch(6), r = bruch(6), s = p.add(q.mul(r)); return t(`${p.tex()} + ${kb(q)} \\cdot ${kb(r)}`, s.wert, ['Erst multiplizieren.', 'Dann auf den Hauptnenner bringen.'], `${p.tex()} + ${kb(q.mul(r))} = ${s.tex()}`, [{ wert: p.add(q).mul(r).wert, hinweis: 'Punkt vor Strich: erst multiplizieren.' }]); },
];
const V3 = [
  () => { const a = nichtNull(-4, 4), b = zufall(2, 4), c = nichtNull(-9, 9), d = nichtNull(-9, 9); const s = a * (b * c - d) - b * b; return t(`${k(a)} \\cdot [${b} \\cdot ${k(c)} - ${k(d)}] - ${b}^2`, s, ['Von innen nach außen: erst in der eckigen Klammer.', 'Dort gilt Punkt vor Strich. Die Potenz kommt vor der Subtraktion.'], `${k(a)} \\cdot ${k(b * c - d)} - ${b * b} = ${s}`); },
  () => { const x = wahl([2, 3, 4, 5, 6]), a = nichtNull(-9, 9), s = nichtNull(-6, 6); const c = s * x - a * a; return t(`\\frac{${k(a)}^2 + ${k(c)}}{${-x}}`, -s, ['Der Bruchstrich wirkt wie eine Klammer: erst den Zähler ausrechnen.'], `\\frac{${a * a + c}}{${-x}} = ${-s}`); },
  () => { const a = nichtNull(-9, 9), b = nichtNull(-9, 9), f = wahl([-4, -3, -2, 2, 3, 4]); return t(`${f} \\cdot ${k(a)} + ${k(f)} \\cdot ${k(b)}`, f * (a + b), ['Du darfst den gemeinsamen Faktor ausklammern (Distributivgesetz).', `\\(${f} \\cdot (${a} + ${k(b)})\\)`], `${f} \\cdot ${k(a + b)} = ${f * (a + b)}`); },
];

// ---------- Potenzen ----------
const P1 = [
  () => { const a = -zufall(1, 6), n = wahl([2, 3]); return t(`(${a})^{${n}}`, a ** n, ['Schreibe die Potenz als Produkt.'], `${Array(n).fill(`(${a})`).join(' \\cdot ')} = ${a ** n}`, [{ wert: -(a ** n), hinweis: 'Prüfe das Vorzeichen: Minus mal Minus ergibt Plus.' }]); },
  () => { const a = zufall(2, 9); return t(`-${a}^2`, -a * a, ['Ohne Klammer gehört das Minus nicht zur Basis.', 'Erst quadrieren, dann das Minus.'], `-(${a} \\cdot ${a}) = ${-a * a}`, [{ wert: a * a, hinweis: 'Ohne Klammer wird nur die Zahl quadriert. Das Minus bleibt davor.' }]); },
];
const P2 = [
  () => { const p = bruch(6), n = wahl([2, 3]); return t(`\\left(${p.tex()}\\right)^{${n}}`, p.wert ** n, ['Zähler und Nenner einzeln potenzieren.', 'Überlege dir das Vorzeichen an der Hochzahl.'], `${new Bruch(p.z ** n, p.n ** n).tex()}`); },
  () => { const a = wahl([-0.1, -0.2, -0.3, -0.5, -1.2, -0.4]), n = wahl([2, 3]); return t(`(${z(a)})^{${n}}`, R(a ** n), ['Rechne Schritt für Schritt als Produkt.'], `${z(R(a ** n), 4)}`); },
  () => { const a = zufall(2, 4), n = wahl([2, 3]); return t(`-${a}^{${n}} + (-${a})^{${n}}`, -(a ** n) + (-a) ** n, ['Beim ersten Term gehört das Minus nicht zur Basis.', 'Beim zweiten Term wird die ganze Klammer potenziert.'], `${-(a ** n)} + ${k((-a) ** n)} = ${-(a ** n) + (-a) ** n}`); },
];
const P3 = [
  () => { const a = zufall(2, 5), e = zufall(11, 20), w = (-1) ** e * a * a - (-a) ** 3; return t(`(-1)^{${e}} \\cdot ${a}^2 - (-${a})^3`, w, ['Bei \\((-1)^n\\) entscheidet nur, ob \\(n\\) gerade oder ungerade ist.', `\\((-${a})^3 = ${-(a ** 3)}\\)`], `${(-1) ** e} \\cdot ${a * a} - (${-(a ** 3)}) = ${w}`); },
  () => { const b = zufall(2, 6), n = wahl([2, 3, 4, 5]); const x = -b; return zahlTeil({ tex: 'x', label: '=', frage: n % 2 ? `Welche Zahl erfüllt \\(x^{${n}} = ${x ** n}\\)?` : `Welche negative Zahl erfüllt \\(x^{${n}} = ${x ** n}\\)?`, soll: x, tipps: ['Welches Vorzeichen muss die Basis haben?', 'Probiere kleine Zahlen.'], loesung: `x = ${x}, \\text{ denn } (${x})^{${n}} = ${x ** n}` }); },
  () => { const p = bruch(5), s = p.mul(p).sub(p); return t(`\\left(${p.tex()}\\right)^2 - ${kb(p)}`, s.wert, ['Erst quadrieren, dann subtrahieren.'], `${p.mul(p).tex()} - ${kb(p)} = ${s.tex()}`); },
];

// ---------- Wurzeln ----------
const rund = (tex, wert, tipp) => zahlTeil({ tex, frage: `Berechne \\(${tex}\\) auf zwei Nachkommastellen.`, soll: wert, label: '\\approx', tol: 0.0051, tipps: [tipp], loesung: `${tex} \\approx ${z(wert)}` });
const W1 = [
  () => { const a = zufall(2, 15); return t(`\\sqrt{${a * a}}`, a, ['Welche positive Zahl mal sich selbst ergibt die Zahl unter der Wurzel?'], `\\sqrt{${a * a}} = ${a}, \\text{ denn } ${a}^2 = ${a * a}`); },
  () => { const a = zufall(2, 9); return t(`-\\sqrt{${a * a}}`, -a, ['Erst die Wurzel ziehen, dann das Minus davor setzen.'], `-${a}`); },
];
const W2 = [
  () => { const a = zufall(1, 15); return t(`\\sqrt{${z(a * a / 100)}}`, a / 10, ['Schreibe die Dezimalzahl als Bruch mit dem Nenner 100.'], `\\sqrt{\\frac{${a * a}}{100}} = \\frac{${a}}{10} = ${z(a / 10)}`, [{ wert: a / 100, hinweis: 'Die Wurzel hat nur halb so viele Nachkommastellen.' }]); },
  () => { const x = zufall(1, 9), n = x + zufall(1, 6); return t(`\\sqrt{\\frac{${x * x}}{${n * n}}}`, x / n, ['Ziehe die Wurzel aus Zähler und Nenner einzeln.'], `\\frac{${x}}{${n}}`); },
  () => { const [a, b] = wahl([[3, 4], [6, 8], [5, 12], [8, 15]]); return t(`\\sqrt{${a * a} + ${b * b}}`, Math.hypot(a, b), ['Die Wurzel wirkt wie eine Klammer: erst die Summe berechnen.'], `\\sqrt{${a * a + b * b}} = ${Math.hypot(a, b)}`, [{ wert: a + b, hinweis: 'Aus einer Summe darf man nicht einzeln die Wurzel ziehen.' }]); },
];
const W3 = [
  () => { const a = wahl([2, 3, 5, 7, 10, 20, 50, 70]), b = zufall(2, 6); return rund(`\\sqrt{${a}} - ${b}`, Math.sqrt(a) - b, 'Erst die Wurzel mit dem Taschenrechner, erst ganz am Ende runden.'); },
  () => { const a = zufall(3, 12); return t(`\\sqrt{${a * a}} - \\sqrt{${4 * a * a}} + (-${a})^2`, a * a - a, ['Berechne die Wurzeln und die Potenz einzeln.'], `${a} - ${2 * a} + ${a * a} = ${a * a - a}`); },
  () => { const n = zufall(20, 150); const u = Math.floor(Math.sqrt(n)); if (u * u === n) return W3[2](); return zahlTeil({ tex: 'u', frage: `Zwischen welchen zwei aufeinanderfolgenden ganzen Zahlen liegt \\(-\\sqrt{${n}}\\)? Gib die kleinere an.`, soll: -u - 1, tipps: ['Zwischen welchen Quadratzahlen liegt die Zahl unter der Wurzel?', 'Bei negativen Zahlen ist die kleinere weiter links.'], loesung: `u = ${-u - 1}, \\text{ denn } ${-u - 1} < -\\sqrt{${n}} < ${-u}`, falsch: [{ wert: -u, hinweis: 'Das ist die größere Grenze. Bei negativen Zahlen liegt die kleinere weiter links.' }] }); },
];

const POOLS = {
  addsub: { leicht: A1, mittel: A2, schwer: A3 },
  multdiv: { leicht: M1, mittel: M2, schwer: M3 },
  vorrang: { leicht: V1, mittel: V2, schwer: V3 },
  potenz: { leicht: P1, mittel: P2, schwer: P3 },
  wurzel: { leicht: W1, mittel: W2, schwer: W3 },
};
const B = 'Berechne. Brüche bitte als Bruch angeben (z. B. -7/12).';
const TEXTE = { addsub: B, multdiv: B, vorrang: B, potenz: B, wurzel: 'Ziehe die Wurzel bzw. berechne.', alle: B };

export const arten = [
  { id: 'addsub', titel: 'Addieren und subtrahieren' },
  { id: 'multdiv', titel: 'Multiplizieren und dividieren' },
  { id: 'vorrang', titel: 'Klammern und Vorrangregeln' },
  { id: 'potenz', titel: 'Potenzen mit negativer Basis' },
  { id: 'wurzel', titel: 'Quadratwurzeln und Näherungswerte' },
];
export const neueAufgabe = (stufe, art) => artAufgabe(POOLS, TEXTE, stufe, art);

export { T };
