// Trainer: Klassen und Histogramm – Werte einteilen, relative Häufigkeiten, Histogramm lesen, Mittelwert aus Klassenmitten

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';
import { S, nz, gz, pz, gl } from '../diagramme/teile.js';
import { histogramm } from '../diagramme/bild.js';

export const titel = 'Klassen und Histogramm';
export const stufen = ['leicht', 'mittel', 'schwer'];

const KONTEXT = [
  { was: 'Körpergrößen (in cm)', einheit: 'cm', wer: 'Kinder', start: 130, b: 10 },
  { was: 'Fahrzeiten zur Schule (in Minuten)', einheit: 'min', wer: 'Kinder', start: 0, b: 10 },
  { was: 'Weiten beim Weitsprung (in cm)', einheit: 'cm', wer: 'Kinder', start: 250, b: 50 },
  { was: 'Punkte in einer Klassenarbeit', einheit: 'Punkte', wer: 'Arbeiten', start: 10, b: 5 },
  { was: 'Altersangaben der Mitglieder eines Vereins (in Jahren)', einheit: 'Jahre', wer: 'Personen', start: 10, b: 10 },
  { was: 'Massen von Äpfeln (in g)', einheit: 'g', wer: 'Äpfel', start: 100, b: 20 },
];
const summe = (l) => l.reduce((a, b) => a + b, 0);
const grenzen = (c, k) => Array.from({ length: k + 1 }, (_, i) => c.start + i * c.b);
const klasse = (g, i) => `${g[i]} bis unter ${g[i + 1]}`;
const anz = (label, soll) => ({ label, soll, typ: 'anzahl' });
const proz = (label, soll) => ({ label, soll, typ: 'p', nach: '\\%' });
const tabelle = (g, h, kopf = 'Anzahl') => `\\begin{array}{l|${'c'.repeat(h.length)}} \\text{Klasse} & ${h.map((_, i) => `${g[i]}\\text{–}${g[i + 1]}`).join(' & ')} \\\\ \\hline \\text{${kopf}} & ${h.join(' & ')} \\end{array}`;
const LEGENDE = 'Die Klasse „a–b“ enthält alle Werte von a bis unter b.';
// Häufigkeiten mit eindeutiger größter Klasse
function haeufig(k, a, b) { let h; do h = Array.from({ length: k }, () => zufall(a, b)); while (h.filter((x) => x === Math.max(...h)).length > 1); return h; }
// h mit vorgegebener Summe n
function mitSumme(k, n) { let h; do { h = Array.from({ length: k - 1 }, () => zufall(1, Math.floor((2 * n) / k))); h.push(n - summe(h)); } while (h[k - 1] < 1 || h.filter((x) => x === Math.max(...h)).length > 1); return h; }

// ---------- Werte einteilen ----------
function einteilen(stufe) {
  const c = wahl(KONTEXT), k = stufe === 'leicht' ? 3 : 4, g = grenzen(c, k);
  const n = stufe === 'leicht' ? 12 : stufe === 'mittel' ? 18 : 24;
  let d, h;
  do {
    d = Array.from({ length: n }, () => zufall(g[0], g[k] - 1));
    // Werte genau auf einer Grenze gehören dazu
    d[0] = g[1]; if (stufe !== 'leicht') { d[1] = g[2]; d[2] = g[3] - 1; }
    d = mischen(d);
    h = g.slice(0, k).map((u, i) => d.filter((x) => x >= u && x < g[i + 1]).length);
  } while (h.some((x) => x === 0) || h.filter((x) => x === Math.max(...h)).length > 1);
  const liste = d.join(';\\allowbreak\\ ');
  const zaehlen = (idx) => S({ id: 'z', titel: 'Einteilen', frage: stufe === 'schwer' ? 'Wie viele Werte liegen in den einzelnen Klassen?' : 'Teile die Werte in die Klassen ein. Wie viele Werte liegen in jeder Klasse?', felder: idx.map((i) => anz(`\\text{${g[i]}–${g[i + 1]}:}`, h[i])),
    tipps: ['Streiche jeden Wert ab, sobald du ihn gezählt hast.', `Ein Wert genau auf der Grenze (zum Beispiel ${g[1]}) gehört in die Klasse, die dort beginnt.`], loesung: idx.map((i) => `${klasse(g, i)}: ${h[i]}`).join('; ') + `. Kontrolle: \\(${h.join(' + ')} = ${n}\\)` });
  const alle = g.slice(0, k).map((_, i) => i);
  const max = h.indexOf(Math.max(...h));
  if (stufe === 'schwer') {
    const mn = Math.min(...d), mx = Math.max(...d);
    const noetig = Math.floor((mx - c.start) / c.b) + 1;
    return folge({ text: `Diese ${c.was} wurden erfasst. Sie sollen in Klassen der Breite ${c.b} eingeteilt werden, die erste beginnt bei ${c.start}.`, tex: liste, schritte: [
      S({ id: 'k', titel: 'Klassen planen', frage: 'Wie groß ist die Spannweite, und wie viele Klassen brauchst du mindestens?', felder: [{ label: 'w =', soll: mx - mn }, anz('\\text{Klassen} =', noetig)], tipps: ['Suche den kleinsten und den größten Wert.', `Zähle die Klassen ab ${c.start}, bis der größte Wert hineinpasst.`], loesung: `\\(w = ${mx} - ${mn} = ${mx - mn}\\). Der größte Wert ${mx} liegt in der ${noetig}. Klasse.` }),
      zaehlen(alle),
      S({ id: 'rel', titel: 'Relative Häufigkeit', frage: `Welche relative Häufigkeit hat die Klasse ${klasse(g, max)}? Gib sie in Prozent an und runde auf eine Nachkommastelle.`, felder: [proz('h =', (100 * h[max]) / n)], tipps: ['Anzahl in der Klasse durch alle Werte.'], loesung: `\\(\\frac{${h[max]}}{${n}} ${pz(h[max] / n)}\\)` }),
    ] });
  }
  return folge({ text: `Diese ${c.was} wurden erfasst. Klassen: ${alle.map((i) => klasse(g, i)).join(', ')}.`, tex: liste, schritte: [
    zaehlen(alle),
    auswahlSchritt({ id: 'm', titel: 'Häufigste Klasse', frage: 'In welcher Klasse liegen die meisten Werte?', optionen: alle.map((i) => ({ id: String(i), text: klasse(g, i) })), soll: String(max), tipps: ['Vergleiche deine Anzahlen.'], loesung: `${klasse(g, max)} mit ${h[max]} Werten` }),
  ] });
}

// ---------- relative Häufigkeiten ----------
function relativ(stufe) {
  const c = wahl(KONTEXT), k = 4, g = grenzen(c, k);
  const n = wahl(stufe === 'leicht' ? [20, 25, 50] : stufe === 'mittel' ? [20, 25, 40, 50] : [40, 60, 80, 120]);
  const h = mitSumme(k, n), text = `${c.was}: Ergebnis einer Erhebung. ${LEGENDE}`;
  const i = zufall(0, 3), j = zufall(1, 2);
  if (stufe === 'leicht') return folge({ text, tex: tabelle(g, h), schritte: [
    S({ id: 'n', titel: 'Gesamtzahl', frage: 'Wie viele Werte wurden insgesamt erfasst?', felder: [anz('n =', n)], tipps: ['Addiere alle Anzahlen.'], loesung: `\\(n = ${h.join(' + ')} = ${n}\\)` }),
    S({ id: 'r', titel: 'Relative Häufigkeit', frage: `Wie groß ist die relative Häufigkeit der Klasse ${klasse(g, i)}? Gib sie in Prozent an.`, felder: [proz('h =', (100 * h[i]) / n)], tipps: ['Anzahl der Klasse durch Gesamtzahl.'], loesung: `\\(\\frac{${h[i]}}{${n}} = ${nz((100 * h[i]) / n)}\\,\\%\\)` }),
  ] });
  if (stufe === 'mittel') return folge({ text, tex: tabelle(g, h), schritte: [
    S({ id: 'r', titel: 'Alle relativen Häufigkeiten', frage: 'Berechne für jede Klasse die relative Häufigkeit in Prozent.', felder: h.map((x, l) => proz(`\\text{${g[l]}–${g[l + 1]}:}`, (100 * x) / n)), tipps: [`Zuerst die Gesamtzahl bestimmen.`, 'Kontrolle: Alle Prozentwerte zusammen ergeben 100 %.'], loesung: `\\(n = ${n}\\). ` + h.map((x, l) => `\\(\\frac{${x}}{${n}} = ${nz((100 * x) / n)}\\,\\%\\)`).join(', ') }),
    S({ id: 'u', titel: 'Zusammenfassen', frage: `Wie viel Prozent der Werte liegen unter ${g[j + 1]}?`, felder: [proz('p =', (100 * summe(h.slice(0, j + 1))) / n)], tipps: ['Addiere alle Klassen unterhalb der Grenze.'], loesung: `\\(\\frac{${h.slice(0, j + 1).join(' + ')}}{${n}} = ${nz((100 * summe(h.slice(0, j + 1))) / n)}\\,\\%\\)` }),
  ] });
  // rückwärts: Prozente gegeben
  let p;
  do { p = [5 * zufall(2, 8), 5 * zufall(2, 8), 5 * zufall(2, 8)]; p.push(100 - summe(p)); } while (p[3] < 5 || p.some((x) => (x * n) % 100));
  const f = zufall(0, 3), gezeigt = p.map((x, l) => (l === f ? '?' : x));
  return folge({ text: `${c.was}: Von ${n} erfassten Werten sind nur die relativen Häufigkeiten (in %) bekannt, eine fehlt. ${LEGENDE}`, tex: tabelle(g, gezeigt, 'h in \\%'), schritte: [
    S({ id: 'f', titel: 'Fehlende Klasse', frage: `Wie groß ist die relative Häufigkeit der Klasse ${klasse(g, f)}?`, felder: [proz('h =', p[f])], tipps: ['Alle relativen Häufigkeiten ergeben zusammen 100 %.'], loesung: `\\(100\\,\\% - (${p.filter((_, l) => l !== f).join(' + ')})\\,\\% = ${p[f]}\\,\\%\\)` }),
    S({ id: 'a', titel: 'Anzahlen', frage: 'Wie viele Werte liegen in jeder Klasse?', felder: p.map((x, l) => anz(`\\text{${g[l]}–${g[l + 1]}:}`, (x * n) / 100)), tipps: [`\\(h \\cdot ${n}\\) für jede Klasse.`], loesung: p.map((x, l) => `\\(${nz(x / 100)} \\cdot ${n} = ${(x * n) / 100}\\)`).join(', ') }),
    S({ id: 'm', titel: 'Mindestens', frage: `Wie viele Werte sind mindestens ${g[j]}?`, felder: [anz('\\text{Anzahl} =', (summe(p.slice(j)) * n) / 100)], tipps: [`Alle Klassen ab ${g[j]} zählen.`], loesung: `\\(${p.slice(j).map((x) => (x * n) / 100).join(' + ')} = ${(summe(p.slice(j)) * n) / 100}\\)` }),
  ] });
}

// ---------- Histogramm lesen ----------
function lesen(stufe) {
  const c = wahl(KONTEXT), k = stufe === 'leicht' ? 4 : 5, g = grenzen(c, k);
  const bild = (w, extra) => histogramm({ grenzen: g, werte: w, xTitel: c.einheit, label: `Histogramm mit ${k} Klassen`, ...extra });
  if (stufe === 'schwer') {
    let p; do { p = [5 * zufall(1, 4), 5 * zufall(2, 6), 5 * zufall(3, 7), 5 * zufall(2, 6)]; p.push(100 - summe(p)); } while (p[4] < 5 || p[4] > 35);
    const n = wahl([60, 80, 120, 200, 300]), i = zufall(0, 4), j = zufall(2, 3);
    const OPT = [{ id: 'w', text: 'stimmt' }, { id: 'f', text: 'stimmt nicht' }, { id: 'n', text: 'nicht ablesbar' }];
    const unter = summe(p.slice(0, j));
    const aussagen = mischen([
      [`Weniger als die Hälfte der Werte liegt unter ${g[j]}.`, unter < 50 ? 'w' : 'f'],
      [`Der größte Wert ist genau ${g[k] - 1}.`, 'n'],
      [`Kein Wert ist kleiner als ${g[0]}.`, 'w'],
      [`In der Klasse ${klasse(g, 0)} liegen mehr Werte als in ${klasse(g, 2)}.`, p[0] > p[2] ? 'w' : 'f'],
    ]).slice(0, 3);
    const wort = { w: 'stimmt', f: 'stimmt nicht', n: 'nicht ablesbar' };
    return folge({ text: `${c.was}. Erfasste Werte: ${n}. Die Hochachse zeigt die relative Häufigkeit in Prozent.${bild(p, { schritt: 5, titel: 'relative Häufigkeit in %' })}`, schritte: [
      S({ id: 'abs', titel: 'Absolute Häufigkeit', frage: `Wie viele ${c.wer} gehören zur Klasse ${klasse(g, i)}?`, felder: [anz('\\text{Anzahl} =', (p[i] * n) / 100)], tipps: ['Lies den Prozentwert ab.', `Berechne den Anteil von ${n}.`], loesung: `\\(${nz(p[i] / 100)} \\cdot ${n} = ${(p[i] * n) / 100}\\)` }),
      S({ id: 'u', titel: 'Unterhalb', frage: `Wie viel Prozent der Werte liegen unter ${g[j]}?`, felder: [proz('p =', unter)], tipps: ['Addiere die Säulen links von der Grenze.'], loesung: `\\(${p.slice(0, j).join(' + ')} = ${unter}\\), also ${unter} %` }),
      reihenSchritt({ id: 'aus', titel: 'Aussagen prüfen', frage: 'Was lässt sich aus dem Histogramm schließen?', reihen: aussagen.map(([t, s]) => ({ label: t, optionen: OPT, soll: s })), tipps: ['Innerhalb einer Klasse kennt man die einzelnen Werte nicht.'], loesung: aussagen.map(([t, s]) => `„${t}“ ${wort[s]}`).join('; ') }),
    ] });
  }
  const h = haeufig(k, 2, 12), n = summe(h), max = h.indexOf(Math.max(...h)), i = (max + zufall(1, k - 1)) % k, j = zufall(1, k - 2);
  const text = `${c.was}.${bild(h, {})}`;
  const lies = S({ id: 'abl', titel: 'Ablesen', frage: `Wie viele Werte liegen in der Klasse ${klasse(g, i)}?`, felder: [anz('\\text{Anzahl} =', h[i])], tipps: ['Gehe vom oberen Rand der Säule waagrecht zur Achse.'], loesung: `${h[i]}` });
  const gesamt = S({ id: 'n', titel: 'Gesamtzahl', frage: 'Wie viele Werte wurden insgesamt erfasst?', felder: [anz('n =', n)], tipps: ['Addiere die Höhen aller Säulen.'], loesung: `\\(n = ${h.join(' + ')} = ${n}\\)` });
  if (stufe === 'leicht') return folge({ text, schritte: [
    lies,
    auswahlSchritt({ id: 'max', titel: 'Häufigste Klasse', frage: 'Welche Klasse kommt am häufigsten vor?', optionen: h.map((_, l) => ({ id: String(l), text: klasse(g, l) })), soll: String(max), tipps: ['Die höchste Säule.'], loesung: klasse(g, max) }),
    gesamt,
  ] });
  const ab = summe(h.slice(j));
  return folge({ text, schritte: [
    gesamt,
    S({ id: 'ab', titel: 'Mindestens', frage: `Wie viele Werte sind mindestens ${g[j]}?`, felder: [anz('\\text{Anzahl} =', ab)], tipps: [`Alle Säulen rechts von ${g[j]}.`], loesung: `\\(${h.slice(j).join(' + ')} = ${ab}\\)` }),
    S({ id: 'p', titel: 'Anteil', frage: 'Wie viel Prozent aller Werte sind das? Runde auf eine Nachkommastelle.', felder: [proz('p =', (100 * ab) / n)], tipps: ['Anzahl durch Gesamtzahl.'], loesung: `\\(\\frac{${ab}}{${n}} ${pz(ab / n)}\\)` }),
  ] });
}

// ---------- Mittelwert aus Klassenmitten ----------
function mittelwert(stufe) {
  const c = wahl(KONTEXT), k = stufe === 'leicht' ? 3 : stufe === 'mittel' ? 4 : 5, g = grenzen(c, k);
  const n = stufe === 'leicht' ? 10 : wahl([20, 25, 30, 40]);
  const h = mitSumme(k, n), m = h.map((_, i) => g[i] + c.b / 2), sum = summe(h.map((x, i) => x * m[i])), mw = sum / n;
  const formel = `\\(\\bar x \\approx \\dfrac{${h.map((x, i) => `${x} \\cdot ${nz(m[i])}`).join(' + ')}}{${n}} = \\dfrac{${sum >= 10000 ? gz(sum) : nz(sum)}}{${n}} ${gl(mw, 1)}\\)`;
  const xs = S({ id: 'x', titel: 'Mittelwert', frage: 'Schätze den Mittelwert mit den Klassenmitten. Runde auf eine Nachkommastelle.', felder: [{ label: '\\bar x \\approx', soll: mw, typ: 'r', st: 1 }], tipps: ['Rechne so, als lägen alle Werte einer Klasse in ihrer Mitte.', 'Klassenmitte mal Anzahl, alles addieren, durch die Gesamtzahl teilen.'], loesung: formel, falsch: [{ wert: summe(m) / k, hinweis: 'Jede Klassenmitte zählt so oft, wie Werte in der Klasse liegen.' }].filter((f) => Math.abs(f.wert - mw) > 0.1) });
  const mitten = S({ id: 'mi', titel: 'Klassenmitten', frage: 'Bestimme die Mitte jeder Klasse.', felder: m.map((v, i) => ({ label: `\\text{${g[i]}–${g[i + 1]}:}`, soll: v })), tipps: ['Untere und obere Grenze addieren und durch 2 teilen.'], loesung: m.map((v, i) => `\\(\\frac{${g[i]} + ${g[i + 1]}}{2} = ${nz(v)}\\)`).join(', ') });
  if (stufe === 'schwer') {
    let kum = 0, med = 0; while (kum + h[med] < (n + 1) / 2) { kum += h[med]; med++; }
    // bei gerader Anzahl müssen beide mittleren Werte in derselben Klasse liegen
    if (n % 2 === 0 && kum + h[med] === n / 2) return mittelwert(stufe);
    return folge({ text: `${c.was}.${histogramm({ grenzen: g, werte: h, xTitel: c.einheit, label: `Histogramm mit ${k} Klassen` })}`, schritte: [
      S({ id: 'n', titel: 'Gesamtzahl', frage: 'Wie viele Werte sind dargestellt?', felder: [anz('n =', n)], tipps: ['Addiere alle Säulenhöhen.'], loesung: `\\(${h.join(' + ')} = ${n}\\)` }),
      xs,
      auswahlSchritt({ id: 'med', titel: 'Median', frage: 'In welcher Klasse liegt der Median?', optionen: h.map((_, i) => ({ id: String(i), text: klasse(g, i) })), soll: String(med), tipps: ['Der Median ist der Wert in der Mitte der sortierten Liste.', 'Zähle die Säulen von links zusammen, bis du die Mitte erreichst.'], loesung: `Die Mitte liegt bei Wert Nummer \\(${nz((n + 1) / 2)}\\). Bis zur Klasse davor sind es ${kum} Werte, also liegt er in ${klasse(g, med)}.` }),
    ] });
  }
  return folge({ text: `${c.was}. ${LEGENDE}`, tex: tabelle(g, h), schritte: [mitten, xs] });
}

const TYPEN = { einteilen, relativ, lesen, mittelwert };
export const arten = [
  { id: 'einteilen', titel: 'Werte in Klassen einteilen' },
  { id: 'relativ', titel: 'Relative Häufigkeiten' },
  { id: 'lesen', titel: 'Histogramm lesen' },
  { id: 'mittelwert', titel: 'Mittelwert aus Klassenmitten' },
];
export function neueAufgabe(stufe, art) {
  return (TYPEN[art] || TYPEN[wahl(arten).id])(stufe);
}
