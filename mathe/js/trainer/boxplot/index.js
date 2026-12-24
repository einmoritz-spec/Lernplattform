// Trainer: Kenngrößen und Boxplot

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, mischen, dezTex } from '../gemeinsam.js';
import { folge, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';
import { S, nz, gl } from '../diagramme/teile.js';
import { boxplots } from '../diagramme/bild.js';

export const titel = 'Boxplot';
export const stufen = ['leicht', 'mittel', 'schwer'];

const median = (l) => { const n = l.length, m = Math.floor(n / 2); return n % 2 ? l[m] : (l[m - 1] + l[m]) / 2; };
const z = (v) => dezTex(v, 2);
const sortiere = (l) => [...l].sort((a, b) => a - b);
const summe = (l) => l.reduce((a, b) => a + b, 0);

const SZENEN = [
  { text: 'Die Kinder einer Gruppe haben ihre Schlafdauer (in Stunden) notiert', min: 5, max: 12 },
  { text: 'Bei einem Weitsprung wurden folgende Weiten (in dm) gemessen', min: 25, max: 52 },
  { text: 'In einer Klassenarbeit wurden folgende Punktzahlen erreicht', min: 8, max: 40 },
  { text: 'An mehreren Tagen wurden folgende Höchsttemperaturen (in °C) gemessen', min: 12, max: 31 },
  { text: 'So viele Minuten haben Kinder für den Schulweg gebraucht', min: 4, max: 35 },
];

export function quartile(sortiert) {
  const n = sortiert.length, h = Math.floor(n / 2);
  return { q1: median(sortiert.slice(0, h)), q2: median(sortiert), q3: median(sortiert.slice(n % 2 ? h + 1 : h)) };
}

const kennzahlen = (daten) => { const s = sortiere(daten); return { sortiert: s, ...quartile(s), mn: s[0], mx: s[s.length - 1], mw: summe(daten) / daten.length }; };

// ---------- Schritte (die ids und Feldnamen der Grundschritte bleiben stabil) ----------
function schritte(daten, K) {
  const n = daten.length, { sortiert, q1, q2, q3, mn, mx, mw } = K;
  const benannt = (st, namen) => {
    const pruefe = st.pruefe;
    return { ...st, eingabe: { ...st.eingabe, felder: st.eingabe.felder.map((f, i) => ({ ...f, name: namen[i] })) }, pruefe: (w) => pruefe(Object.fromEntries(namen.map((nm, i) => [`v${i}`, w[nm]]))) };
  };
  const sortiertTipp = `Sortiert: \\(${sortiert.join(';\\allowbreak\\ ')}\\)`;
  return {
    minmax: () => benannt(S({ id: 'minmax', titel: 'Minimum und Maximum', frage: 'Ordne die Werte der Größe nach. Was ist der kleinste und der größte Wert?', felder: [{ label: '\\text{Min} =', soll: mn }, { label: '\\text{Max} =', soll: mx }], tipps: ['Erst sortieren, dann den ersten und letzten Wert ablesen.', sortiertTipp], loesung: `\\(\\text{Min} = ${mn},\\ \\text{Max} = ${mx}\\)` }), ['a', 'b']),
    median: () => benannt(S({ id: 'median', titel: 'Median', frage: 'Bestimme den Median (Zentralwert).', felder: [{ label: '\\tilde{x} =', soll: q2 }], tipps: [n % 2 ? `Bei ${n} Werten ist es der ${(n + 1) / 2}. Wert der sortierten Liste.` : `Bei ${n} Werten: Mittelwert aus dem ${n / 2}. und ${n / 2 + 1}. Wert.`, sortiertTipp], loesung: `\\(\\tilde{x} = ${z(q2)}\\)`,
      falsch: [{ wert: mw, hinweis: 'Das ist der Mittelwert. Der Median ist der Wert in der Mitte der sortierten Liste.' }, { wert: median(daten), hinweis: 'Erst sortieren!' }].filter((f) => Math.abs(f.wert - q2) > 0.01) }), ['m']),
    quartile: () => benannt(S({ id: 'quartile', titel: 'Quartile', frage: 'Bestimme das untere und das obere Quartil (Median der unteren und der oberen Hälfte).', felder: [{ label: 'q_1 =', soll: q1 }, { label: 'q_3 =', soll: q3 }], tipps: [n % 2 ? 'Bei ungerader Anzahl gehört der Median zu keiner Hälfte.' : 'Teile die sortierte Liste in zwei gleich große Hälften.', `Untere Hälfte: \\(${sortiert.slice(0, Math.floor(n / 2)).join(';\\allowbreak\\ ')}\\)`], loesung: `\\(q_1 = ${z(q1)},\\ q_3 = ${z(q3)}\\)` }), ['a', 'b']),
    streu: () => benannt(S({ id: 'streu', titel: 'Spannweite und Quartilsabstand', frage: 'Berechne die Spannweite und den Quartilsabstand.', felder: [{ label: 'w =', soll: mx - mn }, { label: 'q_3 - q_1 =', soll: q3 - q1 }], tipps: ['Spannweite = Maximum − Minimum.', 'Quartilsabstand \\(= q_3 - q_1\\).'], loesung: `\\(w = ${mx} - ${mn} = ${mx - mn},\\ q_3 - q_1 = ${z(q3)} - ${z(q1)} = ${z(q3 - q1)}\\)` }), ['a', 'b']),
    mittel: () => benannt(S({ id: 'mittel', titel: 'Arithmetisches Mittel', frage: 'Berechne den Mittelwert. Runde auf zwei Nachkommastellen, falls nötig.', felder: [{ label: '\\bar{x} \\approx', soll: mw, typ: 'r' }], tipps: ['Alle Werte addieren, durch die Anzahl teilen.', `Die Summe ist \\(${summe(daten)}\\).`], loesung: `\\(\\bar{x} = \\frac{${summe(daten)}}{${n}} ${gl(mw, 2)}\\)`, falsch: Math.abs(q2 - mw) > 0.01 ? [{ wert: q2, hinweis: 'Das ist der Median. Mittelwert: alle addieren, durch die Anzahl teilen.' }] : [] }), ['m']),
  };
}

// Aufgabe mit Zahlengerade: Punktdiagramm nach dem Sortieren, Boxplot nach den Quartilen
function mitGrafik(text, daten, reihe, extra = {}) {
  const K = kennzahlen(daten), { sortiert, q1, q2, q3, mn, mx } = K;
  const S0 = { ...schritte(daten, K), ...extra };
  const L = Math.floor(mn / 5) * 5 - 2, R = Math.ceil(mx / 5) * 5 + 2;
  const sk = 20 / (R - L), X = (v) => (v - L) * sk;
  const fertig = [], gez = new Set();
  const bild = () => {
    const polygone = [{ punkte: [[X(L), 0], [X(R), 0]], farbe: '#475569', fuellen: false, breite: 1.5 }];
    const texte = [];
    const schritt = R - L > 30 ? 5 : R - L > 12 ? 2 : 1;
    for (let v = Math.ceil(L / schritt) * schritt; v <= R; v += schritt) { polygone.push({ punkte: [[X(v), -0.15], [X(v), 0.15]], farbe: '#475569', fuellen: false, breite: 1.2 }); texte.push({ x: X(v), y: -0.7, text: `${v}`, farbe: '#64748b', size: 11 }); }
    // Punkte verraten Minimum und Maximum, daher erst nach dem ersten Schritt
    const zeige = gez.size > 0 || !reihe.includes('minmax');
    const punkte = zeige ? sortiert.map((v, i) => ({ x: X(v), y: 0.5 + 0.35 * sortiert.slice(0, i).filter((q) => q === v).length, farbe: '#94a3b8', r: 3.5 })) : [];
    if (gez.has('quartile')) {
      const y0 = 2, y1 = 4, ym = 3, f = FARBEN[0];
      polygone.push({ punkte: [[X(q1), y0], [X(q3), y0], [X(q3), y1], [X(q1), y1]], farbe: f, fuellen: true, breite: 2 });
      polygone.push({ punkte: [[X(q2), y0], [X(q2), y1]], farbe: FARBEN[1], fuellen: false, breite: 2.6 });
      polygone.push({ punkte: [[X(mn), ym], [X(q1), ym]], farbe: f, fuellen: false, breite: 2 });
      polygone.push({ punkte: [[X(q3), ym], [X(mx), ym]], farbe: f, fuellen: false, breite: 2 });
      polygone.push({ punkte: [[X(mn), y0 + 0.5], [X(mn), y1 - 0.5]], farbe: f, fuellen: false, breite: 2 });
      polygone.push({ punkte: [[X(mx), y0 + 0.5], [X(mx), y1 - 0.5]], farbe: f, fuellen: false, breite: 2 });
    }
    return { raster: false, funktionen: [], polygone, texte, punkte };
  };
  return {
    text: `${text}:`, tex: Array.from({ length: Math.ceil(daten.length / 6) }, (_, i) => daten.slice(i * 6, i * 6 + 6).join(';\\ ') + (i < Math.ceil(daten.length / 6) - 1 ? ';' : '')),
    grafik: { ...bild(), mitte: { x: 10, y: 1.8 }, einheiten: { x: 23, y: 9 } }, werte: { daten, ...K },
    nachSchritt: (sid) => { gez.add(sid); const b = bild(); return { polygone: b.polygone, texte: b.texte, punkte: b.punkte }; },
    naechster() { const id = reihe.find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S0[id](); },
  };
}

const daten = (sz, n) => Array.from({ length: n }, () => zufall(sz.min, sz.max));

// ohne Aufgabenart (Klassenarbeit): wachsende Zahl von Schritten
function gemischt(stufe) {
  const sz = wahl(SZENEN);
  const n = stufe === 'leicht' ? wahl([9, 11]) : stufe === 'mittel' ? wahl([10, 12]) : wahl([13, 15, 16]);
  const reihe = stufe === 'leicht' ? ['minmax', 'median', 'quartile'] : stufe === 'mittel' ? ['minmax', 'median', 'quartile', 'streu'] : ['minmax', 'median', 'quartile', 'streu', 'mittel'];
  return mitGrafik(sz.text, daten(sz, n), reihe);
}

function kennwerte(stufe) {
  const sz = wahl(SZENEN);
  if (stufe === 'schwer') {
    const d = daten(sz, 16), K = kennzahlen(d);
    const nach = [...d, sz.max + zufall(4, 9)], K2 = kennzahlen(nach);
    return mitGrafik(sz.text, d, ['median', 'quartile', 'neu'], { neu: () => S({ id: 'neu', titel: 'Ein Wert kommt dazu', frage: `Zusätzlich wird der Wert ${nach[16]} gemessen. Wie heißen jetzt Median und oberes Quartil?`, felder: [{ label: '\\tilde{x} =', soll: K2.q2 }, { label: 'q_3 =', soll: K2.q3 }], tipps: ['Jetzt sind es 17 Werte. Der neue Wert steht ganz rechts.', 'Der Median ist nun der 9. Wert. Die obere Hälfte sind der 10. bis 17. Wert.'], loesung: `\\(\\tilde{x} = ${z(K2.q2)}\\) (vorher \\(${nz(K.q2)}\\)), \\(q_3 = ${z(K2.q3)}\\) (vorher \\(${nz(K.q3)}\\))` }) });
  }
  return mitGrafik(sz.text, daten(sz, stufe === 'leicht' ? wahl([7, 11]) : wahl([10, 12, 14])), ['minmax', 'median', 'quartile']);
}

function streuung(stufe) {
  const sz = wahl(SZENEN);
  if (stufe === 'leicht') return mitGrafik(`${sz.text}, schon der Größe nach sortiert`, sortiere(daten(sz, wahl([7, 11]))), ['quartile', 'streu']);
  if (stufe === 'mittel') return mitGrafik(sz.text, daten(sz, wahl([10, 12, 13])), ['minmax', 'median', 'quartile', 'streu']);
  let d, K, K2, aus;
  do { d = daten(sz, 11); K = kennzahlen(d); aus = K.mx + zufall(10, 20); K2 = kennzahlen([...d, aus]); } while (K.q3 === K.q1);
  return mitGrafik(sz.text, d, ['quartile', 'streu', 'aus'], { aus: () => S({ id: 'aus', titel: 'Mit Ausreißer', frage: `Nun kommt der Wert ${aus} hinzu. Wie groß sind jetzt Spannweite und Quartilsabstand?`, felder: [{ label: 'w =', soll: K2.mx - K2.mn }, { label: 'q_3 - q_1 =', soll: K2.q3 - K2.q1 }], tipps: ['Es sind jetzt 12 Werte, also zwei Hälften zu je 6.', 'Die Quartile sind jeweils der Mittelwert aus dem 3. und 4. Wert einer Hälfte.'], loesung: `\\(w = ${K2.mx} - ${K2.mn} = ${K2.mx - K2.mn}\\), \\(q_3 - q_1 = ${z(K2.q3 - K2.q1)}\\). Die Spannweite wächst viel stärker als der Quartilsabstand (vorher \\(${nz(K.q3 - K.q1)}\\)).` }) });
}

function mittelArt(stufe) {
  const sz = wahl(SZENEN);
  if (stufe === 'leicht') {
    let d; do d = daten(sz, 7); while (summe(d) % 7);
    return mitGrafik(sz.text, d, ['median', 'mittel']);
  }
  if (stufe === 'mittel') return mitGrafik(sz.text, daten(sz, wahl([10, 12])), ['minmax', 'median', 'quartile', 'mittel']);
  // Fehlender Wert aus dem Mittelwert
  let d, mw, x;
  do { d = daten(sz, 7); mw = Math.round(summe(d) / 7) + zufall(-2, 2); x = 8 * mw - summe(d); } while (x < sz.min || x > sz.max);
  const alle = [...d, x], K = kennzahlen(alle);
  const S0 = schritte(alle, K);
  return folge({ text: `${sz.text}. Sieben der acht Werte sind bekannt. Der Mittelwert aller acht Werte ist ${mw}.`, tex: d.join(';\\ '), schritte: [
    S({ id: 'x', titel: 'Fehlender Wert', frage: 'Wie heißt der achte Wert?', felder: [{ label: 'x =', soll: x }], tipps: ['Summe aller Werte = Mittelwert · Anzahl.', `\\(8 \\cdot ${mw} = ${8 * mw}\\)`], loesung: `\\(x = ${8 * mw} - ${summe(d)} = ${x}\\)` }),
    S0.median(), S0.quartile(),
  ] });
}

// ---------- Aus dem Boxplot ablesen ----------
// Fünf verschiedene Kennwerte auf dem Raster
function werte5(min = 4, max = 36) {
  let w;
  do w = sortiere(Array.from({ length: 5 }, () => zufall(min, max))); while (w.some((v, i) => i && v - w[i - 1] < 3));
  return { mn: w[0], q1: w[1], q2: w[2], q3: w[3], mx: w[4] };
}
const SKALA = { min: 0, max: 40, schritt: 1, jede: 5 };
const ABLESEN = ['Minuten für die Hausaufgaben', 'Punkte im Sporttest', 'Körbe in einem Wurfspiel', 'Wartezeiten in Minuten', 'Seitenzahlen gelesener Kapitel'];

function ablesen(stufe) {
  const b = werte5(), was = wahl(ABLESEN), text = `Der Boxplot zeigt: ${was}.${boxplots({ reihen: [b], ...SKALA })}`;
  const K = { ...b };
  const felder = (id, titel2, frage, f, namen, tipps, loesung) => {
    const st = S({ id, titel: titel2, frage, felder: f, tipps, loesung });
    return { ...st, eingabe: { ...st.eingabe, felder: st.eingabe.felder.map((x, i) => ({ ...x, name: namen[i] })) }, pruefe: (w) => st.pruefe(Object.fromEntries(namen.map((nm, i) => [`v${i}`, w[nm]]))) };
  };
  const minmax = felder('minmax', 'Minimum und Maximum', 'Lies den kleinsten und den größten Wert ab.', [{ label: '\\text{Min} =', soll: b.mn }, { label: '\\text{Max} =', soll: b.mx }], ['a', 'b'], ['Die Enden der beiden Antennen.'], `\\(\\text{Min} = ${b.mn},\\ \\text{Max} = ${b.mx}\\)`);
  const med = felder('median', 'Median', 'Lies den Median ab.', [{ label: '\\tilde{x} =', soll: b.q2 }], ['m'], ['Der dicke Strich in der Box.'], `\\(\\tilde{x} = ${b.q2}\\)`);
  const quart = felder('quartile', 'Quartile', 'Lies die beiden Quartile ab.', [{ label: 'q_1 =', soll: b.q1 }, { label: 'q_3 =', soll: b.q3 }], ['a', 'b'], ['Die Ränder der Box.'], `\\(q_1 = ${b.q1},\\ q_3 = ${b.q3}\\)`);
  const streu = felder('streu', 'Spannweite und Quartilsabstand', 'Bestimme die Spannweite und den Quartilsabstand.', [{ label: 'w =', soll: b.mx - b.mn }, { label: 'q_3 - q_1 =', soll: b.q3 - b.q1 }], ['a', 'b'], ['Spannweite = Maximum − Minimum.', 'Quartilsabstand = Breite der Box.'], `\\(w = ${b.mx - b.mn},\\ q_3 - q_1 = ${b.q3 - b.q1}\\)`);
  if (stufe === 'leicht') return { ...folge({ text, schritte: [minmax, med] }), werte: K };
  if (stufe === 'mittel') return { ...folge({ text, schritte: [minmax, med, quart, streu] }), werte: K };
  const N = wahl([40, 80, 120, 200]);
  const OPT = [{ id: 'w', text: 'stimmt' }, { id: 'f', text: 'stimmt nicht' }, { id: 'n', text: 'nicht ablesbar' }];
  const aussagen = mischen([
    wahl([[`Mindestens die Hälfte der Werte ist höchstens ${b.q2}.`, 'w'], [`Mindestens drei Viertel der Werte sind höchstens ${b.q3}.`, 'w'], [`Mindestens ein Viertel der Werte ist mindestens ${b.q3}.`, 'w']]),
    wahl([[`Alle Werte liegen zwischen ${b.q1} und ${b.q3}.`, 'f'], [`Die Spannweite ist ${b.q3 - b.q1}.`, 'f'], [`Kein Wert ist größer als ${b.q3}.`, 'f']]),
    wahl([[`Der Mittelwert ist ${b.q2}.`, 'n'], [`Der Wert ${b.q2} kommt am häufigsten vor.`, 'n'], [`Genau ${N / 4} Werte sind kleiner als ${b.q1}.`, 'n']]),
  ]);
  const antwort = { w: 'stimmt', f: 'stimmt nicht', n: 'nicht ablesbar' };
  return folge({ text: `Der Boxplot zeigt: ${was}. Es wurden ${N} Werte erfasst.${boxplots({ reihen: [b], ...SKALA })}`, schritte: [
    quart,
    S({ id: 'box', titel: 'In der Box', frage: `Wie viele der ${N} Werte liegen ungefähr zwischen ${b.q1} und ${b.q3}?`, felder: [{ label: '\\text{Anzahl} \\approx', soll: N / 2, typ: 'anzahl' }], tipps: ['Die Quartile teilen die Werte in Viertel.', 'In der Box liegt ungefähr die Hälfte.'], loesung: `\\(\\frac{1}{2} \\cdot ${N} = ${N / 2}\\)`, falsch: [{ wert: b.q3 - b.q1, hinweis: 'Das ist der Quartilsabstand, keine Anzahl von Werten.' }] }),
    reihenSchritt({ id: 'aus', titel: 'Aussagen prüfen', frage: 'Was lässt sich aus dem Boxplot schließen?', reihen: aussagen.map(([t, s]) => ({ label: t, optionen: OPT, soll: s })), tipps: ['Ein Boxplot zeigt nur Minimum, Maximum, Median und Quartile.'], loesung: aussagen.map(([t, s]) => `„${t}“ ${antwort[s]}`).join('; ') }),
  ] });
}

// ---------- Zwei Boxplots vergleichen ----------
function vergleich(stufe) {
  const [na, nb, was] = wahl([['7a', '7b', 'Punkte in einem Test'], ['Team A', 'Team B', 'Körbe pro Spiel'], ['Linie 1', 'Linie 2', 'Verspätung in Minuten'], ['Beet A', 'Beet B', 'Höhe von Pflanzen in cm']]);
  const kurz = (b) => ({ med: b.q2, sp: b.mx - b.mn, qa: b.q3 - b.q1 });
  let a, b, A, B;
  do { a = werte5(); b = werte5(); A = kurz(a); B = kurz(b); } while (A.med === B.med || A.sp === B.sp || Math.abs(A.qa - B.qa) < 2);
  const text = `Zwei Datenreihen (${was}) im Vergleich.${boxplots({ reihen: [{ ...a, name: na }, { ...b, name: nb }], ...SKALA, label: 'Zwei Boxplots über derselben Zahlengeraden' })}`;
  const opt = [{ id: 'a', text: na }, { id: 'b', text: nb }];
  const groesser = (id, titel2, frage, x, y, tipp, wort) => auswahlSchritt({ id, titel: titel2, frage, optionen: opt, soll: x > y ? 'a' : 'b', tipps: [tipp], loesung: `${x > y ? na : nb}: ${wort} ${Math.max(x, y)} statt ${Math.min(x, y)}` });
  const med = groesser('med', 'Median', 'Welche Reihe hat den größeren Median?', A.med, B.med, 'Vergleiche die dicken Striche in den Boxen.', 'Median');
  if (stufe === 'leicht') return folge({ text, schritte: [med, groesser('sp', 'Spannweite', 'Welche Reihe hat die größere Spannweite?', A.sp, B.sp, 'Vergleiche, wie weit die Antennen auseinanderreichen.', 'Spannweite')] });
  const qa = S({ id: 'qa', titel: 'Quartilsabstände', frage: 'Bestimme beide Quartilsabstände.', felder: [{ label: `\\text{${na}:}`, soll: A.qa }, { label: `\\text{${nb}:}`, soll: B.qa }], tipps: ['Quartilsabstand = rechter Boxrand minus linker Boxrand.'], loesung: `${na}: \\(${a.q3} - ${a.q1} = ${A.qa}\\), ${nb}: \\(${b.q3} - ${b.q1} = ${B.qa}\\)` });
  const streut = groesser('streut', 'Mittlere Hälfte', 'In welcher Reihe streut die mittlere Hälfte der Werte stärker?', A.qa, B.qa, 'Je breiter die Box, desto stärker die Streuung in der Mitte.', 'Quartilsabstand');
  if (stufe === 'mittel') return folge({ text, schritte: [med, qa, streut] });
  const OPT = [{ id: 'w', text: 'stimmt' }, { id: 'f', text: 'stimmt nicht' }];
  const aussagen = [
    [`Bei ${na} ist mindestens die Hälfte der Werte höchstens ${a.q2}.`, true],
    [`Bei ${nb} liegt der größte Wert bei ${b.q3}.`, false],
    [`Der kleinste Wert beider Reihen stammt aus ${a.mn <= b.mn ? na : nb}.`, true],
    [`Bei ${nb} sind mindestens drei Viertel der Werte mindestens ${b.q1}.`, true],
    [`Bei ${na} liegen alle Werte in der Box.`, false],
  ];
  if (a.mn === b.mn) aussagen.splice(2, 1);
  const drei = mischen(aussagen).slice(0, 3);
  if (drei.every((x) => x[1])) drei[0] = aussagen.find((x) => !x[1]);
  return folge({ text, schritte: [
    qa, streut,
    reihenSchritt({ id: 'aus', titel: 'Aussagen prüfen', frage: 'Stimmen diese Aussagen?', reihen: drei.map(([t, s]) => ({ label: t, optionen: OPT, soll: s ? 'w' : 'f' })), tipps: ['Lies Minimum, Quartile, Median und Maximum für beide Reihen ab.'], loesung: drei.map(([t, s]) => `„${t}“ ${s ? 'stimmt' : 'stimmt nicht'}`).join('; ') }),
  ] });
}

const TYPEN = { kennwerte, streuung, mittel: mittelArt, ablesen, vergleich };
export const arten = [
  { id: 'kennwerte', titel: 'Median und Quartile' },
  { id: 'streuung', titel: 'Mit Spannweite und Quartilsabstand' },
  { id: 'mittel', titel: 'Boxplot und Mittelwert' },
  { id: 'ablesen', titel: 'Boxplot ablesen' },
  { id: 'vergleich', titel: 'Zwei Boxplots vergleichen' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  return TYPEN[art] ? TYPEN[art](stufe) : gemischt(stufe);
}
