// Trainer: Binomische Formeln – vorwärts, rückwärts, Lücken, quadratische Ergänzung, Kopfrechnen

import { wahl, zufall, mischen, termGleich } from '../gemeinsam.js';
import { formTeil, zahlTeil } from '../potenzen/gemeinsam.js';
import { summeTex, summeText } from '../terme/index.js';
import { artAufgabe, zahl as z } from '../terme/helfer.js';

export const titel = 'Binomische Formeln';
export const stufen = ['leicht', 'mittel', 'schwer'];

// (p·u ± q·w)² ; u, w Variablen oder '' (Zahl)
const glied = (k, v) => (v ? `${k === 1 ? '' : k}${v}` : `${k}`);
function quadrat(p, u, q, w, plus) {
  const s = plus ? 1 : -1;
  const sq = (v) => (v ? `${v}^2` : '');
  const misch = u && w ? `${u}${w}` : u || w;
  return { tex: `(${glied(p, u)} ${plus ? '+' : '-'} ${glied(q, w)})^2`, soll: [[p * p, sq(u)], [2 * p * q * s, misch], [q * q, sq(w)]] };
}
const vorwaerts = (p, u, q, w, plus, vars = ['x']) => {
  const Q = quadrat(p, u, q, w, plus), a = `${p}*${u || 1}`, b = `${q}*${w || 1}`;
  return formTeil({ tex: Q.tex, soll: summeText(Q.soll), vars, tipps: [`${plus ? '1.' : '2.'} binomische Formel: \\((a ${plus ? '+' : '-'} b)^2 = a^2 ${plus ? '+' : '-'} 2ab + b^2\\)`, `Hier ist \\(a = ${glied(p, u)}\\) und \\(b = ${glied(q, w)}\\).`], loesung: summeTex(Q.soll),
    falsch: [{ term: `(${a})^2+(${b})^2`, hinweis: 'Das gemischte Glied \\(2ab\\) fehlt.' }, ...(plus ? [] : [{ term: `(${a})^2+(${b})^2`, hinweis: 'Das gemischte Glied fehlt.' }, { term: `(${a})^2-2*${a}*${b}-(${b})^2`, hinweis: 'Das letzte Glied \\(b^2\\) ist immer positiv.' }]), ...(p > 1 ? [{ term: `${p}*x^2${plus ? '+' : '-'}${2 * p * q}*x+${q * q}`, hinweis: `\\((${p}x)^2 = ${p * p}x^2\\): Die Zahl wird mitquadriert.` }] : [])] });
};
const dritte = (p, u, q, w, vars = ['x']) => {
  const soll = [[p * p, `${u}^2`], [-q * q, w ? `${w}^2` : '']];
  return formTeil({ tex: `(${glied(p, u)} + ${glied(q, w)})(${glied(p, u)} - ${glied(q, w)})`, soll: summeText(soll), vars, tipps: ['3. binomische Formel: \\((a + b)(a - b) = a^2 - b^2\\)'], loesung: summeTex(soll), falsch: [{ term: `(${p}*${u})^2+(${q}*${w || 1})^2`, hinweis: 'Bei der 3. binomischen Formel steht ein Minus.' }] });
};
const PM = () => Math.random() < 0.5;

const AUS = {
  leicht: [
    () => vorwaerts(1, 'x', zufall(1, 9), '', true),
    () => vorwaerts(1, 'x', zufall(1, 9), '', false),
    () => dritte(1, 'x', zufall(1, 12), ''),
    () => vorwaerts(1, 'y', zufall(1, 9), '', PM(), ['y']),
  ],
  mittel: [
    () => vorwaerts(zufall(2, 5), 'x', zufall(1, 7), '', PM()),
    () => vorwaerts(zufall(1, 4), 'a', zufall(2, 5), 'b', PM(), ['a', 'b']),
    () => dritte(zufall(2, 7), 'x', zufall(1, 9), ''),
    () => dritte(zufall(1, 5), 'a', zufall(2, 6), 'b', ['a', 'b']),
  ],
  schwer: [
    () => { const a = zufall(1, 6), b = zufall(1, 6); const soll = [[2, 'x^2'], [2 * a - 2 * b, 'x'], [a * a + b * b, '']]; return formTeil({ tex: `(x + ${a})^2 + (x - ${b})^2`, soll: summeText(soll), tipps: ['Beide Klammern einzeln ausrechnen, dann zusammenfassen.'], loesung: summeTex(soll) }); },
    () => { const a = zufall(2, 7), b = zufall(1, 6); const soll = [[2 * a + 2 * b, 'x'], [a * a - b * b, '']]; return formTeil({ tex: `(x + ${a})^2 - (x - ${b})^2`, soll: summeText(soll), tipps: ['Setze die zweite ausmultiplizierte Klammer in eine Klammer.', 'Das Minus davor dreht alle drei Vorzeichen.'], loesung: summeTex(soll), falsch: [{ term: summeText([[2, 'x^2'], [2 * a - 2 * b, 'x'], [a * a + b * b, '']]), hinweis: 'Zwischen den Klammern steht ein Minus.' }] }); },
    () => { const k = zufall(2, 5), a = zufall(1, 6), plus = PM(); const soll = [[k, 'x^2'], [(plus ? 2 : -2) * a * k, 'x'], [k * a * a, '']]; return formTeil({ tex: `${k}(x ${plus ? '+' : '-'} ${a})^2`, soll: summeText(soll), tipps: ['Erst quadrieren, dann mit dem Faktor multiplizieren.'], loesung: summeTex(soll) }); },
    () => { const p = zufall(2, 4), q = zufall(1, 5); const soll = [[p * p, 'x^2'], [2 * p * q, 'x'], [q * q, '']]; return formTeil({ tex: `(-${p}x - ${q})^2`, soll: summeText(soll), tipps: ['Beim Quadrieren fällt ein Minus vor der ganzen Klammer weg.', `\\((-${p}x - ${q})^2 = (${p}x + ${q})^2\\)`], loesung: summeTex(soll) }); },
  ],
};

// ---------- rückwärts ----------
const rueck = (p, q, plus) => { const Q = quadrat(p, 'x', q, '', plus); return formTeil({ tex: summeTex(Q.soll), soll: `(${p}*x${plus ? '+' : '-'}${q})^2`, form: 'produkt', tipps: [`\\(${p === 1 ? 'x^2' : `${p * p}x^2 = (${p}x)^2`}\\) und \\(${q * q} = ${q}^2\\). Prüfe dann das mittlere Glied.`, `Das mittlere Glied ist \\(2 \\cdot ${glied(p, 'x')} \\cdot ${q}\\).`], loesung: `(${glied(p, 'x')} ${plus ? '+' : '-'} ${q})^2` }); };
const RUECK = {
  leicht: [
    () => rueck(1, zufall(1, 9), true),
    () => rueck(1, zufall(1, 9), false),
    () => { const a = zufall(2, 12); return formTeil({ tex: summeTex([[1, 'x^2'], [-a * a, '']]), soll: `(x+${a})*(x-${a})`, form: 'produkt', tipps: ['Differenz zweier Quadrate: 3. binomische Formel.'], loesung: `(x + ${a})(x - ${a})` }); },
  ],
  mittel: [
    () => rueck(zufall(2, 6), zufall(1, 7), true),
    () => rueck(zufall(2, 6), zufall(1, 7), false),
    () => { const p = zufall(2, 6), q = zufall(1, 9); return formTeil({ tex: summeTex([[p * p, 'x^2'], [-q * q, '']]), soll: `(${p}*x+${q})*(${p}*x-${q})`, form: 'produkt', tipps: [`\\(${p * p}x^2 = (${p}x)^2\\)`], loesung: `(${p}x + ${q})(${p}x - ${q})` }); },
    () => { const p = zufall(2, 5), q = zufall(2, 5); return formTeil({ tex: summeTex([[p * p, 'a^2'], [-q * q, 'b^2']]), soll: `(${p}*a+${q}*b)*(${p}*a-${q}*b)`, vars: ['a', 'b'], form: 'produkt', tipps: [`\\(${p * p}a^2 = (${p}a)^2\\)`], loesung: `(${p}a + ${q}b)(${p}a - ${q}b)` }); },
  ],
  schwer: [
    () => { const k = zufall(2, 5), a = zufall(1, 7), plus = PM(); return formTeil({ tex: summeTex([[k, 'x^2'], [(plus ? 2 : -2) * a * k, 'x'], [k * a * a, '']]), soll: `${k}*(x${plus ? '+' : '-'}${a})^2`, form: 'produkt', tipps: ['Klammere zuerst den gemeinsamen Faktor aus.', 'In der Klammer steht dann eine binomische Formel.'], loesung: `${k}(x ${plus ? '+' : '-'} ${a})^2` }); },
    () => { const k = zufall(2, 6), a = zufall(1, 7); return formTeil({ tex: summeTex([[k, 'x^2'], [-k * a * a, '']]), soll: `${k}*(x+${a})*(x-${a})`, form: 'produkt', tipps: ['Erst ausklammern, dann die 3. binomische Formel.'], loesung: `${k}(x + ${a})(x - ${a})` }); },
    () => { const p = zufall(2, 4), q = zufall(2, 5), plus = PM(); const Q = quadrat(p, 'a', q, 'b', plus); return formTeil({ tex: summeTex(Q.soll), soll: `(${p}*a${plus ? '+' : '-'}${q}*b)^2`, vars: ['a', 'b'], form: 'produkt', tipps: [`\\(${p * p}a^2 = (${p}a)^2\\), \\(${q * q}b^2 = (${q}b)^2\\)`], loesung: `(${p}a ${plus ? '+' : '-'} ${q}b)^2` }); },
  ],
};

// ---------- Lücken ergänzen ----------
const luecke = (frage, soll, ltex, tipps, falsch = [], vars = ['x']) => ({
  art: 'term', tex: '\\Box', titel: 'Lücke', frage, _soll: soll,
  eingabe: { art: 'felder', felder: [{ name: 'v', label: '\\Box =', breit: true }] },
  pruefe: (w) => {
    if (termGleich(w.v, soll, vars)) return { ok: true };
    for (const f of falsch) if (termGleich(w.v, f.term, vars)) return { ok: false, hinweis: f.hinweis };
    return { ok: false, hinweis: tipps[0] };
  },
  tipps, loesung: `\\(\\Box = ${ltex}\\)`,
});
const LUECKE = {
  leicht: [
    () => { const a = zufall(2, 9), plus = PM(), s = plus ? '+' : '-'; return luecke(`Ergänze: \\((x ${s} \\Box)^2 = x^2 ${s} ${2 * a}x + ${a * a}\\)`, `${a}`, `${a}`, [`Welche Zahl im Quadrat ergibt \\(${a * a}\\)?`]); },
    () => { const a = zufall(2, 9), plus = PM(), s = plus ? '+' : '-'; return luecke(`Ergänze das mittlere Glied: \\((x ${s} ${a})^2 = x^2 ${s} \\Box + ${a * a}\\)`, `${2 * a}*x`, `${2 * a}x`, ['Das mittlere Glied ist \\(2ab\\).'], [{ term: `${a}*x`, hinweis: 'Vergiss den Faktor 2 nicht.' }, { term: `${2 * a}`, hinweis: 'Das \\(x\\) gehört dazu.' }]); },
    () => { const a = zufall(2, 9); return luecke(`Ergänze: \\((x + ${a})(x - \\Box) = x^2 - ${a * a}\\)`, `${a}`, `${a}`, ['3. binomische Formel.']); },
  ],
  mittel: [
    () => { const p = zufall(2, 5), q = zufall(2, 7), plus = PM(), s = plus ? '+' : '-'; return luecke(`Ergänze: \\((\\Box ${s} ${q})^2 = ${p * p}x^2 ${s} ${2 * p * q}x + ${q * q}\\)`, `${p}*x`, `${p}x`, [`Was ergibt quadriert \\(${p * p}x^2\\)?`], [{ term: `${p * p}*x`, hinweis: 'Gesucht ist, was quadriert das erste Glied ergibt.' }]); },
    () => { const p = zufall(2, 5), q = zufall(2, 7), plus = PM(), s = plus ? '+' : '-'; return luecke(`Ergänze: \\((${p}x ${s} ${q})^2 = ${p * p}x^2 ${s} \\Box + ${q * q}\\)`, `${2 * p * q}*x`, `${2 * p * q}x`, [`\\(2 \\cdot ${p}x \\cdot ${q}\\)`], [{ term: `${p * q}*x`, hinweis: 'Vergiss den Faktor 2 nicht.' }]); },
    () => { const q = zufall(2, 8), a = zufall(1, 6), plus = PM(), s = plus ? '+' : '-'; return luecke(`Ergänze: \\((x ${s} \\Box)^2 = x^2 ${s} ${2 * a * q}y x + \\ldots\\) Was gehört in das Kästchen?`, `${a * q}*y`, `${a * q}y`, ['Das mittlere Glied ist \\(2 \\cdot x \\cdot b\\). Teile durch \\(2x\\).'], [], ['y']); },
  ],
  schwer: [
    () => { const p = zufall(2, 5), q = zufall(2, 6); return luecke(`Ergänze: \\((\\Box - ${q}b)^2 = ${p * p}a^2 - ${2 * p * q}ab + ${q * q}b^2\\)`, `${p}*a`, `${p}a`, ['Welcher Term ergibt quadriert das erste Glied?'], [], ['a', 'b']); },
    () => { const p = zufall(2, 4), q = zufall(2, 6); return luecke(`Ergänze: \\((${p}x + \\Box)^2 = ${p * p}x^2 + ${2 * p * q}x + \\ldots\\)`, `${q}`, `${q}`, [`Das mittlere Glied ist \\(2 \\cdot ${p}x \\cdot b\\).`, `\\(${2 * p * q}x : ${2 * p}x\\)`]); },
    () => { const p = zufall(2, 5), q = zufall(2, 6); return luecke(`Ergänze: \\((${p}x + \\ldots)(\\ldots - ${q}) = \\Box - ${q * q}\\)`, `${p * p}*x^2`, `${p * p}x^{2}`, ['3. binomische Formel: Beide Klammern enthalten dieselben Terme.'], [{ term: `${p}*x^2`, hinweis: 'Die Zahl wird mitquadriert.' }]); },
  ],
};

// ---------- quadratische Ergänzung vorbereiten ----------
const erg = (b) => {
  const h = b / 2, s = b < 0 ? '-' : '+';
  return zahlTeil({ tex: 'c', frage: `Welche Zahl \\(c\\) macht \\(x^2 ${s} ${Math.abs(b)}x + c\\) zu einem Quadrat \\((x + d)^2\\)?`, soll: h * h,
    tipps: ['Die Zahl vor \\(x\\) ist \\(2d\\). Bestimme zuerst \\(d\\).', `\\(c = d^2\\) mit \\(d = ${b < 0 ? '-' : ''}${Math.abs(b)} : 2\\)`], loesung: `c = \\left(\\frac{${Math.abs(b)}}{2}\\right)^2 = ${z(h * h)}, \\text{ denn } x^2 ${s} ${Math.abs(b)}x + ${z(h * h)} = (x ${s} ${z(Math.abs(h))})^2`,
    falsch: [{ wert: h, hinweis: 'Das ist \\(d\\). Gesucht ist \\(d^2\\).' }, { wert: b * b, hinweis: 'Erst halbieren, dann quadrieren.' }] });
};
const scheitel = (p, k) => {
  const b = 2 * p, c = p * p + k, soll = `(x+(${p}))^2+(${k})`;
  const loes = `(x ${p < 0 ? '-' : '+'} ${Math.abs(p)})^2${k ? ` ${k < 0 ? '-' : '+'} ${Math.abs(k)}` : ''}`;
  const tex = summeTex([[1, 'x^2'], [b, 'x'], [c, '']]);
  return { art: 'term', tex, _soll: soll,
    eingabe: { art: 'felder', felder: [{ name: 'v', label: `${tex} =`, breit: true }] },
    pruefe: (w) => {
      const e = w.v.replace(/\s/g, '');
      if (!termGleich(e, soll, ['x'])) return { ok: false, hinweis: 'Welches Quadrat liefert das \\(x\\)-Glied? Was muss man danach noch addieren oder abziehen?' };
      return /\)(\^2|²)/.test(e) ? { ok: true } : { ok: false, hinweis: 'Gleichwertig. Gesucht ist die Form \\((x + d)^2 + e\\).' };
    },
    tipps: [`Das Quadrat \\((x ${p < 0 ? '-' : '+'} ${Math.abs(p)})^2\\) liefert \\(${summeTex([[1, 'x^2'], [b, 'x']])}\\).`, `Es bringt aber auch \\(+${p * p}\\) mit. Gleiche das aus.`], loesung: `\\(${tex} = ${loes}\\)` };
};
const ERG = {
  leicht: [() => erg(2 * zufall(1, 9)), () => erg(-2 * zufall(1, 9))],
  mittel: [() => erg(wahl([3, 5, 7, 9, 11, 13])), () => erg(-wahl([3, 5, 7, 9, 11])), () => erg(2 * zufall(6, 15) * wahl([1, -1]))],
  schwer: [
    () => scheitel(zufall(1, 7), zufall(1, 9) * wahl([1, -1])),
    () => scheitel(-zufall(1, 7), zufall(1, 9) * wahl([1, -1])),
    () => { const a = zufall(2, 4), h = zufall(2, 6); return zahlTeil({ tex: 'c', frage: `Welche Zahl \\(c\\) macht \\(${a * a}x^2 + ${2 * a * h}x + c\\) zu einem Quadrat?`, soll: h * h, tipps: [`\\(${a * a}x^2 = (${a}x)^2\\). Vergleiche das mittlere Glied mit \\(2 \\cdot ${a}x \\cdot d\\).`], loesung: `c = ${h}^2 = ${h * h}, \\text{ denn } (${a}x + ${h})^2`, falsch: [{ wert: (a * h) ** 2, hinweis: 'Teile das mittlere Glied durch \\(2 \\cdot a x\\), nicht nur durch 2.' }] }); },
  ],
};

// ---------- geschickt rechnen ----------
const kopf = (frageTex, soll, tipps, weg) => zahlTeil({ tex: frageTex, soll, tipps, loesung: `${frageTex} = ${weg} = ${z(soll, 4)}` });
const KOPF = {
  leicht: [
    () => { const n = wahl([20, 30, 40, 50]), d = 1; return kopf(`${n + d}^2`, (n + d) ** 2, [`\\(${n + d} = ${n} + ${d}\\)`, '1. binomische Formel.'], `${n * n} + ${2 * n} + 1`); },
    () => { const n = wahl([20, 30, 40, 50, 60]); return kopf(`${n - 1}^2`, (n - 1) ** 2, [`\\(${n - 1} = ${n} - 1\\)`, '2. binomische Formel.'], `${n * n} - ${2 * n} + 1`); },
    () => { const n = wahl([20, 30, 40, 50]), d = zufall(1, 3); return kopf(`${n - d} \\cdot ${n + d}`, n * n - d * d, ['Beide Zahlen liegen gleich weit von einer glatten Zahl entfernt.', `\\((${n} - ${d})(${n} + ${d})\\)`], `${n * n} - ${d * d}`); },
  ],
  mittel: [
    () => { const n = wahl([50, 60, 70, 80, 100]), d = zufall(1, 4); return kopf(`${n - d} \\cdot ${n + d}`, n * n - d * d, ['Nutze die 3. binomische Formel.', `Die Mitte ist \\(${n}\\).`], `${z(n * n)} - ${d * d}`); },
    () => { const n = wahl([100, 200]), d = zufall(1, 4); return kopf(`${n - d}^2`, (n - d) ** 2, [`\\(${n} - ${d}\\)`, '2. binomische Formel.'], `${z(n * n)} - ${2 * n * d} + ${d * d}`); },
    () => { const n = wahl([60, 70, 100]), d = zufall(2, 5); return kopf(`${n + d}^2`, (n + d) ** 2, [`\\(${n} + ${d}\\)`], `${z(n * n)} + ${2 * n * d} + ${d * d}`); },
  ],
  schwer: [
    () => { const d = zufall(1, 4) / 10, n = zufall(2, 9); return kopf(`${z(n - d)} \\cdot ${z(n + d)}`, +(n * n - d * d).toFixed(4), ['3. binomische Formel mit Dezimalzahlen.', `\\((${n} - ${z(d)})(${n} + ${z(d)})\\)`], `${n * n} - ${z(d * d)}`); },
    () => { const b = zufall(11, 60), a = 100 - b; return kopf(`${a}^2 - ${b}^2`, a * a - b * b, ['Lies die Formel rückwärts: \\(a^2 - b^2 = (a + b)(a - b)\\).'], `(${a} + ${b}) \\cdot (${a} - ${b}) = 100 \\cdot ${a - b < 0 ? `(${a - b})` : a - b}`); },
    () => { const d = zufall(1, 4); return kopf(`${1000 - d}^2`, (1000 - d) ** 2, [`\\(1000 - ${d}\\)`], `${z(1000000)} - ${z(2000 * d)} + ${d * d}`); },
    () => { const a = zufall(21, 79), b = 10 * zufall(1, 2) - a % 10 || 10; return kopf(`${a}^2 + 2 \\cdot ${a} \\cdot ${b} + ${b}^2`, (a + b) ** 2, ['Erkennst du eine binomische Formel?'], `(${a} + ${b})^2 = ${a + b}^2`); },
  ],
};

const POOLS = { ausmultiplizieren: AUS, rueckwaerts: RUECK, luecken: LUECKE, ergaenzen: ERG, kopf: KOPF };
const TEXTE = {
  ausmultiplizieren: 'Multipliziere mit den binomischen Formeln aus.', rueckwaerts: 'Schreibe als Produkt (binomische Formeln rückwärts).', luecken: 'Ergänze die Lücken.',
  ergaenzen: 'Ergänze zu einem Quadrat.', kopf: 'Rechne geschickt im Kopf, mit einer binomischen Formel.', alle: 'Arbeite mit den binomischen Formeln.',
};

export const arten = [
  { id: 'ausmultiplizieren', titel: 'Ausmultiplizieren' },
  { id: 'rueckwaerts', titel: 'Als Produkt schreiben' },
  { id: 'luecken', titel: 'Lücken ergänzen' },
  { id: 'ergaenzen', titel: 'Quadratische Ergänzung vorbereiten' },
  { id: 'kopf', titel: 'Geschickt im Kopf rechnen' },
];
export const neueAufgabe = (stufe, art) => artAufgabe(POOLS, TEXTE, stufe, art);
export { mischen };
