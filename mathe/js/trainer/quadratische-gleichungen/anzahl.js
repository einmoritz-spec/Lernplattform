// Aufgabenart „Anzahl der Lösungen“: Diskriminante, Entscheiden ohne Rechnung, Parameter
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';
import { zufall, wahl, nichtNull, mischen } from '../gemeinsam.js';
import { polyTex } from '../poly.js';

const zs = (o) => zahlSchritt({ tol: 6e-5, ...o });
const dz = (v) => String(v).replace('.', '{,}');
const ANZ = [{ id: '0', text: 'keine' }, { id: '1', text: 'genau eine' }, { id: '2', text: 'zwei' }];
const WORT = ['keine Lösung', 'genau eine Lösung', 'zwei Lösungen'];

// Gleichungen, deren Lösungsanzahl man sieht: [TeX, Anzahl, Begründung]
const SEHEN = [
  () => { const k = zufall(2, 30); return [`x^2 + ${k} = 0`, 0, `\\(x^2 = -${k}\\): Ein Quadrat ist nie negativ.`]; },
  () => { const k = zufall(2, 30); return [`x^2 - ${k} = 0`, 2, `\\(x^2 = ${k} > 0\\), also \\(x = \\pm\\sqrt{${k}}\\).`]; },
  () => { const r = nichtNull(-9, 9); return [`(x ${r < 0 ? '+' : '-'} ${Math.abs(r)})^2 = 0`, 1, 'Nur eine Zahl macht die Klammer zu 0.']; },
  () => { const r = nichtNull(-9, 9), k = zufall(2, 20); return [`(x ${r < 0 ? '+' : '-'} ${Math.abs(r)})^2 = ${k}`, 2, 'Die Klammer kann \\(+\\sqrt{}\\) oder \\(-\\sqrt{}\\) sein.']; },
  () => { const r = nichtNull(-9, 9), k = zufall(2, 20); return [`(x ${r < 0 ? '+' : '-'} ${Math.abs(r)})^2 + ${k} = 0`, 0, 'Quadrat plus positive Zahl ist immer größer als 0.']; },
  () => { const k = nichtNull(-9, 9); return [`x^2 ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}x = 0`, 2, '\\(x\\) ausklammern: ein Faktor ist \\(x\\), der andere liefert eine zweite Zahl.']; },
  () => { const a = zufall(2, 6); return [`${a}x^2 = 0`, 1, 'Nur \\(x = 0\\).']; },
  () => { const p = nichtNull(-9, 9), q = zufall(2, 20); return [`x^2 ${p < 0 ? '-' : '+'} ${Math.abs(p) === 1 ? '' : Math.abs(p)}x - ${q} = 0`, 2, '\\(q < 0\\): Dann ist \\(\\left(\\frac{p}{2}\\right)^2 - q\\) sicher positiv.']; },
];

export function anzahlAufgabe(stufe) {
  if (stufe === 'leicht') {
    const n = wahl([0, 1, 2, 2]), h = nichtNull(-6, 6), p = 2 * h;
    const D = n === 1 ? 0 : n === 2 ? zufall(1, 12) : -zufall(1, 9), q = h * h - D;
    if (!q) return anzahlAufgabe(stufe);
    return folge({ text: 'Wie viele Lösungen hat die Gleichung? Nutze die Diskriminante.', tex: `${polyTex([1, p, q])} = 0`, schritte: [
      zs({ id: 'D', titel: 'Diskriminante', frage: 'Berechne \\(D = \\left(\\frac{p}{2}\\right)^2 - q\\).', felder: [{ label: 'D =', soll: D }], tipps: [`\\(p = ${p}\\), \\(q = ${q}\\)`, 'Erst \\(p\\) halbieren, dann quadrieren, dann \\(q\\) abziehen.'], loesung: `\\(D = ${h < 0 ? `(${h})` : h}^2 - ${q < 0 ? `(${q})` : q} = ${D}\\)` }),
      auswahlSchritt({ id: 'anz', titel: 'Anzahl der Lösungen', frage: 'Wie viele Lösungen gibt es?', optionen: ANZ, soll: String(n), tipps: ['Unter der Wurzel steht \\(D\\). Was bedeutet sein Vorzeichen?'], loesung: `\\(D ${n === 2 ? '> 0' : n === 1 ? '= 0' : '< 0'}\\): ${WORT[n]}.` }),
    ] });
  }
  if (stufe === 'mittel') {
    let l;
    do l = mischen(SEHEN).slice(0, 3).map((g) => g()); while (new Set(l.map((e) => e[1])).size < 2);
    const [t4, n4, why] = wahl(SEHEN)();
    return folge({ text: 'Entscheide, ohne die Lösungsformel zu benutzen.', tex: null, schritte: [
      reihenSchritt({ id: 'r', titel: 'Auf einen Blick', frage: 'Wie viele Lösungen hat jede Gleichung?', reihen: l.map(([t, n]) => ({ label: `\\(${t}\\)`, optionen: ANZ, soll: String(n) })), tipps: ['Stelle gedanklich nach dem Quadrat um: Kann ein Quadrat diesen Wert haben?', 'Ein Produkt ist 0, wenn ein Faktor 0 ist.'], loesung: l.map(([t, n, w]) => `\\(${t}\\): ${WORT[n]}. ${w}`).join(' ') }),
      auswahlSchritt({ id: 'anz', titel: 'Noch eine', frage: `Wie viele Lösungen hat \\(${t4}\\)?`, optionen: ANZ, soll: String(n4), tipps: ['Du musst die Lösungen nicht ausrechnen.'], loesung: `${WORT[n4]}. ${why}` }),
    ] });
  }
  // schwer: Parameter
  if (Math.random() < 0.5) {
    const h = nichtNull(-7, 7), b = wahl([2 * h, 2 * h, 2 * h + 1]), c = (b * b) / 4;
    const gl = `x^2 ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x + c = 0`;
    return folge({ text: 'Die Gleichung enthält den Parameter \\(c\\).', tex: gl, schritte: [
      zs({ id: 'c', titel: 'Genau eine Lösung', frage: 'Für welches \\(c\\) hat die Gleichung genau eine Lösung?', felder: [{ label: 'c =', soll: c }], tipps: ['Genau eine Lösung heißt \\(D = 0\\).', `\\(D = \\left(\\frac{${b}}{2}\\right)^2 - c\\)`], loesung: `\\(\\left(\\frac{${b}}{2}\\right)^2 - c = 0 \\Rightarrow c = ${dz(c)}\\)` }),
      auswahlSchritt({ id: 'k', titel: 'Keine Lösung', frage: 'Für welche \\(c\\) hat die Gleichung keine Lösung?', optionen: [{ id: 'g', text: `für \\(c > ${dz(c)}\\)` }, { id: 'k', text: `für \\(c < ${dz(c)}\\)` }, { id: 'n', text: 'für alle negativen \\(c\\)' }], soll: 'g', tipps: ['Keine Lösung heißt \\(D < 0\\).'], loesung: `\\(D < 0 \\iff c > ${dz(c)}\\)` }),
    ] });
  }
  const k = zufall(2, 9), q = k * k;
  return folge({ text: 'Die Gleichung enthält den Parameter \\(p\\).', tex: `x^2 + p x + ${q} = 0`, schritte: [
    zs({ id: 'p', titel: 'Genau eine Lösung', frage: 'Für welche zwei Werte von \\(p\\) gibt es genau eine Lösung? (\\(p_1 < p_2\\))', felder: [{ label: 'p_1 =', soll: -2 * k }, { label: 'p_2 =', soll: 2 * k }], tipps: ['Setze \\(D = 0\\).', `\\(\\left(\\frac{p}{2}\\right)^2 = ${q}\\)`], loesung: `\\(\\left(\\frac{p}{2}\\right)^2 = ${q} \\Rightarrow \\frac{p}{2} = \\pm ${k} \\Rightarrow p = \\pm ${2 * k}\\)`, falsch: [{ werte: [-k, k], hinweis: 'Das sind die Werte von \\(\\frac{p}{2}\\). Gesucht ist \\(p\\).' }] }),
    auswahlSchritt({ id: 'z', titel: 'Zwei Lösungen', frage: 'Für welche \\(p\\) gibt es zwei Lösungen?', optionen: [{ id: 'a', text: `für \\(p < -${2 * k}\\) oder \\(p > ${2 * k}\\)` }, { id: 'i', text: `für \\(-${2 * k} < p < ${2 * k}\\)` }, { id: 'g', text: `nur für \\(p > ${2 * k}\\)` }], soll: 'a', tipps: ['Zwei Lösungen heißt \\(D > 0\\). Probiere einen großen negativen Wert für \\(p\\).'], loesung: `\\(D > 0 \\iff \\left(\\frac{p}{2}\\right)^2 > ${q}\\), also \\(p < -${2 * k}\\) oder \\(p > ${2 * k}\\).` }),
  ] });
}
