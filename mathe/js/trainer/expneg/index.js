// Trainer: negative Exponenten und wissenschaftliche Schreibweise
import { zufall, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Zehnerpotenzen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const dez = (v) => String(+(+v).toFixed(6)).replace('.', '{,}');
const tsd = (v) => String(v).replace(/^\d{5,}/, (z) => z.replace(/\B(?=(\d{3})+$)/g, '\\,'));
const f = (x) => (x < 0 ? `(${x})` : x);
// ganze Ergebnisse müssen genau stimmen, Brüche und Dezimalzahlen auf drei gültige Ziffern
// (ohne tol prüft zahlSchritt große ganze Zahlen exakt)
const zs = ({ felder, tol, ...o }) => zahlSchritt({ ...o, felder, tol: felder.every((x) => Number.isInteger(x.soll)) && felder.some((x) => Math.abs(x.soll) >= 100) ? undefined : tol ?? Math.min(6e-5, ...felder.map((x) => Math.abs(x.soll) * 2e-3 || 6e-5)) });
// m · 10^e als Dezimalzahl in TeX, ohne Rundungsfehler
function dezimalTex(m, e) {
  const [g, n = ''] = String(m).split('.');
  const ziffern = g + n, komma = g.length + e;
  if (komma <= 0) return `0{,}${'0'.repeat(-komma)}${ziffern}`;
  if (komma >= ziffern.length) return tsd(ziffern + '0'.repeat(komma - ziffern.length));
  return `${tsd(ziffern.slice(0, komma))}{,}${ziffern.slice(komma)}`;
}
const MANT = [1.2, 2.5, 3.6, 4.5, 5.4, 7.8, 9.1, 6.3, 8.2];

export const arten = [
  { id: 'negativ', titel: 'Negative Exponenten' },
  { id: 'wissenschaftlich', titel: 'Wissenschaftliche Schreibweise' },
  { id: 'rechnen', titel: 'Rechnen mit Zehnerpotenzen' },
];

function negativ(stufe) {
  if (stufe === 'leicht') {
    const a = wahl([2, 3, 4, 5, 6, 7]), n = a > 3 ? 2 : zufall(2, 4), k = zufall(2, 4);
    return folge({ text: 'Schreibe ohne negativen Exponenten.', tex: `${a}^{-${n}}\\quad\\text{und}\\quad 10^{-${k}}`, schritte: [
      zs({ id: 'n', titel: 'Negativer Exponent', frage: `Wie groß ist \\(N\\) in \\(${a}^{-${n}} = \\frac{1}{N}\\)?`, felder: [{ label: 'N =', soll: a ** n }], tipps: ['\\(a^{-n} = \\frac{1}{a^n}\\)'], loesung: `\\(${a}^{-${n}} = \\frac{1}{${a}^{${n}}} = \\frac{1}{${a ** n}}\\)` }),
      zs({ id: 'z', titel: 'Als Dezimalzahl', frage: `Schreibe \\(10^{-${k}}\\) als Dezimalzahl.`, felder: [{ label: `10^{-${k}} =`, soll: 10 ** -k }], tipps: [`\\(10^{-${k}} = \\frac{1}{${tsd(10 ** k)}}\\)`], loesung: `\\(10^{-${k}} = \\frac{1}{${tsd(10 ** k)}} = ${dezimalTex(1, -k)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const [p, q] = wahl([[2, 3], [3, 4], [2, 5], [4, 3], [5, 2], [3, 2], [5, 3]]), m = zufall(2, 3), a = wahl([2, 4, 5]), c = zufall(2, 9);
    return folge({ text: 'Berechne ohne Taschenrechner. Brüche darfst du als Bruch eingeben.', tex: `\\left(\\frac{${p}}{${q}}\\right)^{-${m}}\\quad\\text{und}\\quad ${c}^{0} + ${a}^{-1}`, schritte: [
      zs({ id: 'b', titel: 'Bruch hoch minus', frage: `Berechne \\(\\left(\\frac{${p}}{${q}}\\right)^{-${m}}\\).`, felder: [{ label: 'x =', soll: q ** m / p ** m }], tipps: ['Negativer Exponent: Bruch umdrehen.', `\\(\\left(\\frac{${q}}{${p}}\\right)^{${m}}\\)`], loesung: `\\(\\left(\\frac{${q}}{${p}}\\right)^{${m}} = \\frac{${q ** m}}{${p ** m}}\\)`, falsch: [{ werte: [p ** m / q ** m], hinweis: 'Beim negativen Exponenten wird der Bruch umgedreht.' }] }),
      zs({ id: 's', titel: 'Hoch null und hoch minus eins', frage: `Berechne \\(${c}^{0} + ${a}^{-1}\\).`, felder: [{ label: 'y =', soll: 1 + 1 / a }], tipps: ['\\(a^0 = 1\\)', '\\(a^{-1} = \\frac{1}{a}\\)'], loesung: `\\(1 + \\frac{1}{${a}} = ${dez(1 + 1 / a)}\\)`, falsch: [{ werte: [1 / a], hinweis: '\\(a^0 = 1\\), nicht 0.' }] }),
    ] });
  }
  const b = wahl([2, 3, 5]), n = zufall(2, b === 2 ? 6 : 3), p = wahl([2, 4, 5]), q = wahl([3, 6, 10].filter((x) => x !== p));
  const s = 1 / p + 1 / q;
  return folge({ text: 'Denke rückwärts und rechne weiter.', tex: `${b}^{x} = \\frac{1}{${b ** n}}\\quad\\text{und}\\quad \\left(${p}^{-1} + ${q}^{-1}\\right)^{-1}`, schritte: [
    zs({ id: 'x', titel: 'Exponent gesucht', frage: `Für welches \\(x\\) gilt \\(${b}^{x} = \\frac{1}{${b ** n}}\\)?`, felder: [{ label: 'x =', soll: -n }], tipps: [`Schreibe \\(${b ** n}\\) als Potenz von \\(${b}\\).`, '\\(\\frac{1}{a^n} = a^{-n}\\)'], loesung: `\\(\\frac{1}{${b}^{${n}}} = ${b}^{-${n}}\\), also \\(x = -${n}\\)` }),
    zs({ id: 'i', titel: 'Innen zuerst', frage: `Berechne \\(${p}^{-1} + ${q}^{-1}\\) als Bruch.`, felder: [{ label: 's =', soll: s }], tipps: [`\\(\\frac{1}{${p}} + \\frac{1}{${q}}\\)`, 'Bringe auf den Hauptnenner.'], loesung: `\\(\\frac{1}{${p}} + \\frac{1}{${q}} = \\frac{${p + q}}{${p * q}}\\)` }),
    zs({ id: 'k', titel: 'Dann der Kehrwert', frage: `Berechne \\(\\left(${p}^{-1} + ${q}^{-1}\\right)^{-1}\\).`, felder: [{ label: 'y =', soll: (p * q) / (p + q) }], tipps: ['Hoch \\(-1\\) bildet den Kehrwert.'], loesung: `\\(\\left(\\frac{${p + q}}{${p * q}}\\right)^{-1} = \\frac{${p * q}}{${p + q}}\\)`, falsch: [{ werte: [p + q], hinweis: '\\((a^{-1} + b^{-1})^{-1}\\) ist nicht \\(a + b\\). Addiere zuerst die Brüche.' }] }),
  ] });
}

const mSchritt = (m) => zs({ id: 'm', titel: 'Vorfaktor', frage: 'Welcher Vorfaktor \\(m\\) mit \\(1 \\le m \\lt 10\\) entsteht?', felder: [{ label: 'm =', soll: m }], tol: 1e-9, tipps: ['Setze das Komma hinter die erste Ziffer, die nicht 0 ist.'], loesung: `\\(m = ${dez(m)}\\)` });
const eSchritt = (m, e, tx) => zs({ id: 'e', titel: 'Exponent', frage: 'Gib den Exponenten \\(n\\) in \\(m \\cdot 10^{n}\\) an.', felder: [{ label: 'n =', soll: e }], tipps: ['Zähle, um wie viele Stellen das Komma wandert.', 'Zahlen unter 1 haben einen negativen Exponenten.'], loesung: `\\(${tx} = ${dez(m)} \\cdot 10^{${e}}\\)`, falsch: [{ werte: [-e], hinweis: 'Das Vorzeichen stimmt nicht: Große Zahlen haben positive, kleine negative Exponenten.' }] });
const SCHREIB = 'Schreibe in wissenschaftlicher Schreibweise \\(m \\cdot 10^n\\) mit \\(1 \\le m \\lt 10\\).';

function wissenschaftlich(stufe) {
  if (stufe === 'leicht') {
    const m = zufall(2, 9), e = wahl([3, 4, 5, 6, -2, -3, -4]), tx = dezimalTex(m, e);
    return folge({ text: SCHREIB, tex: tx, schritte: [mSchritt(m), eSchritt(m, e, tx)] });
  }
  if (stufe === 'mittel') {
    const m = wahl(MANT), e = wahl([-7, -6, -5, -4, -3, 3, 4, 5, 6, 8]), tx = dezimalTex(m, e);
    return folge({ text: SCHREIB, tex: tx, schritte: [mSchritt(m), eSchritt(m, e, tx)] });
  }
  const [was, einheit, kurz, e0] = wahl([['Ein Virus ist', 'Nanometer', 'nm', -9], ['Ein Bakterium ist', 'Mikrometer', '\\mu m', -6], ['Eine Festplatte fasst', 'Terabyte', 'TB', 12], ['Ein Kraftwerk leistet', 'Megawatt', 'MW', 6], ['Ein Staubkorn wiegt', 'Mikrogramm', '\\mu g', -6], ['Ein Laserpuls dauert', 'Nanosekunden', 'ns', -9]]);
  const m = wahl(MANT), k = wahl([1, 2]), wert = Math.round(m * 10 ** k), e = k + e0;
  const basis = kurz.replace(/^(\\mu |n|T|M)/, '');
  return folge({ text: `${was} \\(${wert}\\,\\mathrm{${kurz}}\\) (${einheit}). Schreibe die Angabe in \\(\\mathrm{${basis}}\\) in wissenschaftlicher Schreibweise \\(m \\cdot 10^n\\).`, tex: null, schritte: [
    zs({ id: 'v', titel: 'Vorsatz', frage: `Für welche Zehnerpotenz steht der Vorsatz in „${einheit}“? Gib den Exponenten an.`, felder: [{ label: 'v =', soll: e0 }], tipps: ['Kilo ist \\(10^3\\), Mega \\(10^6\\), Tera \\(10^{12}\\).', 'Milli ist \\(10^{-3}\\), Mikro \\(10^{-6}\\), Nano \\(10^{-9}\\).'], loesung: `\\(1\\,\\mathrm{${kurz}} = 10^{${e0}}\\,\\mathrm{${basis}}\\)` }),
    mSchritt(m),
    eSchritt(m, e, `${wert} \\cdot 10^{${e0}}`),
  ] });
}

function rechnen(stufe) {
  const zweiter = (m, e, roh) => zs({ id: 'n', titel: 'Normieren', frage: 'Schreibe das Ergebnis mit \\(1 \\le m \\lt 10\\).', felder: [{ label: 'm =', soll: m }, { label: 'n =', soll: e }], tol: 1e-9, tipps: [roh >= 10 ? 'Der Vorfaktor ist 10 oder größer: Komma nach links, Exponent um 1 erhöhen.' : roh < 1 ? 'Der Vorfaktor ist kleiner als 1: Komma nach rechts, Exponent um 1 verringern.' : 'Der Vorfaktor liegt schon zwischen 1 und 10.'], loesung: `\\(${dez(m)} \\cdot 10^{${e}}\\)` });
  if (stufe !== 'schwer') {
    let m1, m2, e1, e2;
    if (stufe === 'leicht') { [m1, m2] = wahl([[2, 3], [2, 4], [3, 3], [2, 2], [4, 2], [3, 2], [5, 1.5], [1.5, 2], [2.5, 3]]); e1 = zufall(2, 6); e2 = zufall(2, 5); } else { do { m1 = zufall(3, 9); m2 = zufall(3, 9); } while (m1 * m2 < 10); e1 = zufall(-6, 6); e2 = zufall(-6, -1); }
    const M = +(m1 * m2).toFixed(3), E = e1 + e2, gross = M >= 10, m = gross ? M / 10 : M, e = gross ? E + 1 : E;
    const sch = [zs({ id: 'p', titel: 'Zahlen und Zehnerpotenzen', frage: 'Multipliziere die Vorfaktoren und addiere die Exponenten: \\(M \\cdot 10^{E}\\).', felder: [{ label: 'M =', soll: M }, { label: 'E =', soll: E }], tol: 1e-9, tipps: ['\\(10^a \\cdot 10^b = 10^{a+b}\\)'], loesung: `\\(${dez(m1)} \\cdot ${dez(m2)} = ${dez(M)}\\), \\(${e1} + ${f(e2)} = ${E}\\)` })];
    sch.push(stufe === 'leicht'
      ? zs({ id: 'z', titel: 'Als Zahl', frage: `Schreibe \\(${dez(M)} \\cdot 10^{${E}}\\) ohne Zehnerpotenz.`, felder: [{ label: 'x =', soll: Math.round(M * 10 ** E) }], tol: 1e-9, tipps: [`Verschiebe das Komma um ${E} Stellen nach rechts.`], loesung: `\\(${dezimalTex(M, E)}\\)` })
      : zweiter(m, e, M));
    return folge({ text: stufe === 'leicht' ? 'Berechne.' : 'Berechne und gib das Ergebnis in wissenschaftlicher Schreibweise an.', tex: `(${dez(m1)} \\cdot 10^{${e1}}) \\cdot (${dez(m2)} \\cdot 10^{${e2}})`, schritte: sch });
  }
  // schwer: Quotient oder Potenz, Vorfaktor muss nach oben oder unten normiert werden
  if (Math.random() < 0.6) {
    const q = wahl([0.25, 0.5, 0.4, 0.2, 0.75, 0.8, 0.6]), b = wahl([2, 4, 5, 8]), a = +(q * b).toFixed(3), e1 = zufall(-6, 8), e2 = zufall(-8, -1);
    const E = e1 - e2;
    return folge({ text: 'Berechne und gib das Ergebnis in wissenschaftlicher Schreibweise an.', tex: `(${dez(a)} \\cdot 10^{${e1}}) : (${b} \\cdot 10^{${e2}})`, schritte: [
      zs({ id: 'p', titel: 'Zahlen und Zehnerpotenzen', frage: 'Dividiere die Vorfaktoren und subtrahiere die Exponenten: \\(M \\cdot 10^{E}\\).', felder: [{ label: 'M =', soll: q }, { label: 'E =', soll: E }], tol: 1e-9, tipps: ['\\(10^a : 10^b = 10^{a-b}\\)', `\\(${e1} - (${e2})\\)`], loesung: `\\(${dez(a)} : ${b} = ${dez(q)}\\), \\(${e1} - (${e2}) = ${E}\\)`, falsch: [{ werte: [q, e1 + e2], hinweis: 'Beim Dividieren werden die Exponenten subtrahiert.' }] }),
      zweiter(+(q * 10).toFixed(3), E - 1, q),
    ] });
  }
  const m0 = wahl([4, 5, 6, 7, 8, 9]), n = 2, e1 = wahl([-5, -4, -3, 3, 4, 5]), M = m0 ** n, E = e1 * n;
  return folge({ text: 'Berechne und gib das Ergebnis in wissenschaftlicher Schreibweise an.', tex: `(${m0} \\cdot 10^{${e1}})^{${n}}`, schritte: [
    zs({ id: 'p', titel: 'Klammer potenzieren', frage: 'Potenziere beide Faktoren: \\(M \\cdot 10^{E}\\).', felder: [{ label: 'M =', soll: M }, { label: 'E =', soll: E }], tol: 1e-9, tipps: ['\\((a \\cdot b)^n = a^n \\cdot b^n\\)', '\\((10^a)^n = 10^{a \\cdot n}\\)'], loesung: `\\(${m0}^{${n}} = ${M}\\), \\((10^{${e1}})^{${n}} = 10^{${E}}\\)` }),
    zweiter(M / 10, E + 1, M),
  ] });
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!art) art = { leicht: 'negativ', mittel: 'wissenschaftlich', schwer: 'rechnen' }[stufe];
  return { negativ, wissenschaftlich, rechnen }[art](stufe);
}
