// Textaufgaben: Wahrscheinlichkeit, Baumdiagramm, Erwartungswert im Alltag
import { zufall, wahl } from '../gemeinsam.js';
import { zt, zk, gl, geld, prz, wkt, zahl, auswahlSchritt, teile, situationen } from '../binomial/hilfe.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const br = (a, b) => `\\tfrac{${a}}{${b}}`;
const eur = (v) => `${geld(v)}\\,€`;
const sEur = ({ titel, frage, soll, tipps, loesung, falsch = [], label = 'E =' }) => zahl({ titel, frage: `${frage} (in Euro, auf Cent gerundet)`, felder: [{ label, soll, nach: '\\text{ €}' }], tipps, loesung, falsch });
const sAnzahl = ({ titel, frage, soll, tipps, loesung, falsch = [], label = 'n =' }) => zahl({ titel, frage, felder: [{ label, soll }], tol: 0, tipps, loesung, falsch });
const sGunst = (E, was = 'Für wen ist das Spiel auf Dauer günstig?') => auswahlSchritt({
  titel: 'Bewertung', frage: was, optionen: [{ id: 'sp', text: 'für die Spielenden' }, { id: 'be', text: 'für den Betreiber' }, { id: 'fair', text: 'es ist fair' }],
  soll: Math.abs(E) < 1e-9 ? 'fair' : E > 0 ? 'sp' : 'be',
  tipps: ['Schau auf das Vorzeichen des erwarteten Gewinns der Spielenden.', 'Positiv: gut für die Spielenden. Negativ: gut für den Betreiber. Null: fair.'],
  loesung: Math.abs(E) < 1e-9 ? 'Der erwartete Gewinn ist 0, das Spiel ist fair.' : E > 0 ? 'Die Spielenden gewinnen im Mittel.' : 'Der Betreiber verdient im Mittel.',
});

// ---------- Tombola: Ziehen ohne Zurücklegen ----------
const TOMBOLA = [() => `Beim Schulfest ${wahl(['der Goethe-Schule', 'eines Gymnasiums'])}`, () => `Beim Sommerfest ${wahl(['eines Sportvereins', 'der Feuerwehr'])}`];
const tombolaMit = (anlass) => (stufe) => {
  if (stufe === 'schwer') {
    const n = wahl([20, 25, 40, 50]), g = wahl([4, 5, 8]);
    // kleinste Anzahl Lose mit P(mindestens ein Gewinn) ≥ 50 %
    let k = 0, niete = 1;
    while (1 - niete < 0.5) { niete *= (n - g - k) / (n - k); k++; }
    const dritt = ((n - g) / n) * ((n - g - 1) / (n - 1)) * (g / (n - 2));
    return teile(`${anlass()} gibt es eine Tombola mit ${n} Losen, davon ${g} Gewinne. Gezogene Lose werden nicht zurückgelegt.`, [
      wkt({ titel: 'Erst beim dritten Los', frage: 'Jemand zieht nacheinander Lose. Wie wahrscheinlich kommt der erste Gewinn genau mit dem dritten Los? (vier Nachkommastellen)', soll: dritt, tipps: ['Der Pfad lautet: Niete, Niete, Gewinn.', `\\(${br(n - g, n)} \\cdot ${br(n - g - 1, n - 1)} \\cdot ${br(g, n - 2)}\\)`], falsch: [[((n - g) / n) ** 2 * (g / n), 'Die Lose werden nicht zurückgelegt. Zähler und Nenner ändern sich.']], loesung: `\\(${br(n - g, n)} \\cdot ${br(n - g - 1, n - 1)} \\cdot ${br(g, n - 2)} ${gl(dritt)}\\)` }),
      sAnzahl({ titel: 'Genug Lose', frage: 'Wie viele Lose muss man mindestens kaufen, um mit mindestens 50 % Wahrscheinlichkeit einen Gewinn zu haben?', soll: k, tipps: ['Gegenereignis: nur Nieten.', `Multipliziere \\(${br(n - g, n)} \\cdot ${br(n - g - 1, n - 1)} \\cdot \\ldots\\), bis das Produkt höchstens 0,5 ist.`], falsch: [[k - 1, 'Mit so vielen Losen liegt die Gewinnchance noch unter 50 %.'], [Math.ceil(n / (2 * g)), 'Die Chancen lassen sich nicht einfach addieren. Rechne über „nur Nieten“.']], loesung: `Bei ${k} Losen ist \\(P(\\text{nur Nieten}) ${gl(niete)} \\le 0{,}5\\). Also ${k} Lose.` }),
    ]);
  }
  const n = wahl([20, 25, 40, 50, 80]), g = wahl([4, 5, 8, 10]);
  const nn = n - g, zweiN = (nn / n) * ((nn - 1) / (n - 1));
  if (stufe === 'leicht') return teile(`${anlass()} gibt es eine Tombola mit ${n} Losen, davon ${g} Gewinne.`, [
    wkt({ titel: 'Gewinn', frage: 'Wie wahrscheinlich ist ein Gewinn mit dem ersten Los?', soll: g / n, tipps: ['Günstige durch mögliche Ergebnisse.', `${g} Gewinne unter ${n} Losen.`], falsch: [[g / nn, 'Im Nenner stehen alle Lose, nicht nur die Nieten.']], loesung: `\\(${br(g, n)} ${gl(g / n)}\\)` }),
    wkt({ titel: 'Niete', frage: 'Wie wahrscheinlich ist stattdessen eine Niete?', soll: nn / n, tipps: ['Gegenereignis zum Gewinn.', `\\(1 - ${br(g, n)}\\)`], falsch: [[g / n, 'Das ist die Wahrscheinlichkeit für einen Gewinn.']], loesung: `\\(1 - ${br(g, n)} ${gl(nn / n)}\\)` }),
  ]);
  const einer = 2 * (g / n) * (nn / (n - 1));
  return teile(`${anlass()} gibt es eine Tombola mit ${n} Losen, davon ${g} Gewinne. Jemand kauft zwei Lose.`, [
    wkt({ titel: 'Zwei Nieten', frage: 'Wie wahrscheinlich sind zwei Nieten? (vier Nachkommastellen)', soll: zweiN, tipps: ['Ohne Zurücklegen: Beim zweiten Los ist ein Los weniger da.', `\\(${br(nn, n)} \\cdot ${br(nn - 1, n - 1)}\\)`], falsch: [[(nn / n) ** 2, 'Das wäre mit Zurücklegen.'], [(g / n) * ((g - 1) / (n - 1)), 'Das sind zwei Gewinne.']], loesung: `\\(${br(nn, n)} \\cdot ${br(nn - 1, n - 1)} ${gl(zweiN)}\\)` }),
    wkt({ titel: 'Genau ein Gewinn', frage: 'Wie wahrscheinlich ist genau ein Gewinn? (vier Nachkommastellen)', soll: einer, tipps: ['Zwei Pfade: Gewinn–Niete und Niete–Gewinn.', `\\(${br(g, n)} \\cdot ${br(nn, n - 1)} + ${br(nn, n)} \\cdot ${br(g, n - 1)}\\)`], falsch: [[einer / 2, 'Es gibt zwei Pfade mit genau einem Gewinn.']], loesung: `\\(2 \\cdot ${br(g, n)} \\cdot ${br(nn, n - 1)} ${gl(einer)}\\)` }),
    wkt({ titel: 'Mindestens ein Gewinn', frage: 'Wie wahrscheinlich ist mindestens ein Gewinn? (vier Nachkommastellen)', soll: 1 - zweiN, tipps: ['Gegenereignis: zwei Nieten.', '\\(1 - P(\\text{zwei Nieten})\\)'], falsch: [[2 * g / n, 'Addieren zählt den Fall mit zwei Gewinnen doppelt.']], loesung: `\\(1 - ${zt(zweiN)} ${gl(1 - zweiN)}\\)` }),
  ]);
};

// ---------- Medizinischer Test und Spamfilter ----------
const TESTS = [
  { kopf: (a) => `${a} der Untersuchten haben eine bestimmte Krankheit.`, erkennt: (s) => `Ein Test ist bei Kranken mit ${s} Wahrscheinlichkeit positiv.`, falsch: (f) => `Bei Gesunden schlägt er mit ${f} trotzdem an.`, ding: 'Personen', ja: 'krank', nein: 'gesund', pos: 'positiv', neg: 'negativ', K: 'K', q: [0.01, 0.02, 0.05] },
  { kopf: (a) => `${a} aller eingehenden E-Mails eines Büros sind Spam.`, erkennt: (s) => `Ein Filter markiert Spam mit ${s} Wahrscheinlichkeit.`, falsch: (f) => `Eine erwünschte Mail markiert er mit ${f} Wahrscheinlichkeit fälschlich.`, ding: 'E-Mails', ja: 'Spam', nein: 'erwünscht', pos: 'markiert', neg: 'nicht markiert', K: 'S', q: [0.2, 0.3, 0.4] },
];
const testMit = (o) => (stufe) => {
  const kr = wahl(o.q), se = wahl([0.9, 0.95, 0.98]), fp = wahl([0.02, 0.05, 0.1]);
  const rp = kr * se, fpp = (1 - kr) * fp, pos = rp + fpp, pk = rp / pos;
  const text = `${o.kopf(prz(kr))} ${o.erkennt(prz(se))} ${o.falsch(prz(fp))}`;
  const K = o.K, T = 'T', nK = `\\overline{${K}}`;
  if (stufe === 'leicht') {
    const N = 10000, a = Math.round(N * kr), b = Math.round(a * se), c = Math.round((N - a) * fp);
    return teile(`${text} Stell dir ${zk(N, 0)} ${o.ding} vor, bei denen alles genau diesen Anteilen entspricht.`, [
      zahl({ titel: 'Häufigkeiten', frage: `Wie viele sind „${o.ja} und ${o.pos}“, wie viele „${o.nein} und ${o.pos}“?`, felder: [{ label: `\\text{${o.ja}, ${o.pos}}`, soll: b }, { label: `\\text{${o.nein}, ${o.pos}}`, soll: c }], tol: 0.5, tipps: [`Zuerst aufteilen: ${o.ja} sind ${prz(kr)} von ${zk(N, 0)}.`, `${o.ja}: ${zk(a, 0)}, ${o.nein}: ${zk(N - a, 0)}. Davon jeweils den Anteil der Positiven nehmen.`], falsch: [[[c, b], 'Die beiden Felder sind vertauscht.']], loesung: `\\(${zt(a, 0)} \\cdot ${zt(se)} ${gl(a * se, 0)}\\) und \\(${zt(N - a, 0)} \\cdot ${zt(fp)} ${gl((N - a) * fp, 0)}\\)` }),
      wkt({ titel: 'Anteil unter den Positiven', frage: `Welcher Anteil aller Fälle mit Ergebnis „${o.pos}“ ist wirklich ${o.ja}? (vier Nachkommastellen)`, soll: b / (b + c), tipps: ['Nur die Positiven betrachten.', `\\(\\dfrac{${zt(b, 0)}}{${zt(b, 0)} + ${zt(c, 0)}}\\)`], falsch: [[se, 'Das ist der Anteil der Positiven unter denen, die es wirklich sind. Gefragt ist umgekehrt.'], [b / N, 'Teile durch die Zahl aller Positiven, nicht durch alle.']], loesung: `\\(\\dfrac{${zt(b, 0)}}{${zt(b + c, 0)}} ${gl(b / (b + c))}\\)` }),
    ]);
  }
  const pPos = wkt({ titel: 'Ergebnis insgesamt', frage: `Mit welcher Wahrscheinlichkeit ist das Ergebnis „${o.pos}“? (vier Nachkommastellen)`, label: `P(${T}) \\approx`, soll: pos, tipps: ['Zwei Pfade führen zu diesem Ergebnis.', `\\(${zt(kr)} \\cdot ${zt(se)} + ${zt(1 - kr)} \\cdot ${zt(fp)}\\)`], falsch: [[rp, 'Auch der zweite Pfad gehört dazu.'], [se + fp, 'Erst entlang jedes Pfads multiplizieren.']], loesung: `\\(${zt(kr)} \\cdot ${zt(se)} + ${zt(1 - kr)} \\cdot ${zt(fp)} ${gl(pos)}\\)` });
  const pUm = wkt({ titel: 'Rückschluss', frage: `Das Ergebnis ist „${o.pos}“. Wie wahrscheinlich ist der Fall wirklich „${o.ja}“? (vier Nachkommastellen)`, label: `P_T(${K}) \\approx`, soll: pk, tipps: [`\\(P_T(${K}) = \\dfrac{P(${K} \\cap T)}{P(T)}\\)`, `Zähler: \\(${zt(kr)} \\cdot ${zt(se)}\\)`], falsch: [[se, `Das ist \\(P_{${K}}(T)\\). Gefragt ist die Umkehrung.`], [rp, 'Noch durch \\(P(T)\\) teilen.'], [kr, 'Das ist der Anteil vor dem Test.']], loesung: `\\(\\dfrac{${zt(rp)}}{${zt(pos)}} ${gl(pk)}\\)` });
  if (stufe === 'mittel') return teile(text, [pPos, pUm]);
  const nk = ((1 - kr) * (1 - fp)) / (1 - pos), zwei = (kr * se * se) / (kr * se * se + (1 - kr) * fp * fp);
  return teile(text, [
    pUm,
    wkt({ titel: 'Entwarnung?', frage: `Das Ergebnis ist „${o.neg}“. Wie wahrscheinlich ist der Fall dann wirklich „${o.nein}“? (vier Nachkommastellen)`, label: `P_{\\overline{T}}(${nK}) \\approx`, soll: nk, tipps: ['Jetzt zählen nur die Pfade zum negativen Ergebnis.', `\\(\\dfrac{${zt(1 - kr)} \\cdot ${zt(1 - fp)}}{1 - P(T)}\\)`], falsch: [[1 - fp, 'Das ist die Wahrscheinlichkeit für ein negatives Ergebnis, wenn man den Zustand schon kennt.'], [(1 - kr) * (1 - fp), 'Noch durch die Wahrscheinlichkeit für „negativ“ teilen.']], loesung: `\\(\\dfrac{${zt((1 - kr) * (1 - fp))}}{${zt(1 - pos)}} ${gl(nk)}\\)` }),
    wkt({ titel: 'Zweiter Durchgang', frage: `Derselbe Fall wird unabhängig ein zweites Mal geprüft und ist wieder „${o.pos}“. Wie wahrscheinlich ist er jetzt wirklich „${o.ja}“? (vier Nachkommastellen)`, label: 'P \\approx', soll: zwei, tipps: ['Entlang jedes Pfads wird das Testergebnis zweimal multipliziert.', `\\(\\dfrac{${zt(kr)} \\cdot ${zt(se)}^2}{${zt(kr)} \\cdot ${zt(se)}^2 + ${zt(1 - kr)} \\cdot ${zt(fp)}^2}\\)`], falsch: [[pk * pk, 'Die beiden Wahrscheinlichkeiten darf man nicht einfach multiplizieren. Stelle den Baum neu auf.']], loesung: `\\(P ${gl(zwei)}\\)` }),
  ]);
};

// ---------- Zwei Prüfungen ----------
const PRUEF = [['Lea', 'sie', 'den schriftlichen Teil der Führerscheinprüfung', 'die Fahrprüfung'], ['Tarek', 'er', 'die Mathearbeit', 'den Vokabeltest'], ['Nele', 'sie', 'das Probespiel am Klavier', 'die Theorieprüfung'], ['Ben', 'er', 'den Schwimmtest', 'den Lauftest']];
const pruefMit = (stufe) => {
  const [name, pron, a, b] = wahl(PRUEF);
  const p = wahl([0.9, 0.8, 0.85]), q = wahl([0.7, 0.75, 0.6]);
  const kopf = `${name} besteht ${a} mit ${prz(p)} und ${b} mit ${prz(q)} Wahrscheinlichkeit. Beides ist unabhängig voneinander.`;
  if (stufe === 'leicht') return teile(kopf, [
    wkt({ titel: 'Beides', frage: `Wie wahrscheinlich besteht ${pron} beides?`, soll: p * q, tipps: ['Entlang eines Pfads wird multipliziert.', `\\(${zt(p)} \\cdot ${zt(q)}\\)`], falsch: [[Math.min(p, q), 'Beides zusammen ist unwahrscheinlicher als jedes einzeln.']], loesung: `\\(${zt(p)} \\cdot ${zt(q)} ${gl(p * q)}\\)` }),
    wkt({ titel: 'Keines', frage: `Wie wahrscheinlich besteht ${pron} keines von beiden?`, soll: (1 - p) * (1 - q), tipps: ['Zuerst die Gegenwahrscheinlichkeiten bilden.', `\\(${zt(1 - p)} \\cdot ${zt(1 - q)}\\)`], falsch: [[1 - p * q, 'Das ist „nicht beides“. Gefragt ist „keines“.']], loesung: `\\(${zt(1 - p)} \\cdot ${zt(1 - q)} ${gl((1 - p) * (1 - q))}\\)` }),
  ]);
  if (stufe === 'mittel') {
    const eins = p * (1 - q) + (1 - p) * q;
    return teile(kopf, [
      wkt({ titel: 'Genau eines', frage: `Wie wahrscheinlich besteht ${pron} genau eines von beiden? (vier Nachkommastellen)`, soll: eins, tipps: ['Zwei Pfade addieren.', `\\(${zt(p)} \\cdot ${zt(1 - q)} + ${zt(1 - p)} \\cdot ${zt(q)}\\)`], falsch: [[p * (1 - q), 'Das ist nur einer der beiden Pfade.'], [1 - (1 - p) * (1 - q), 'Das ist „mindestens eines“.']], loesung: `\\(${zt(p)} \\cdot ${zt(1 - q)} + ${zt(1 - p)} \\cdot ${zt(q)} ${gl(eins)}\\)` }),
      wkt({ titel: 'Mindestens eines', frage: `Wie wahrscheinlich besteht ${pron} mindestens eines? (vier Nachkommastellen)`, soll: 1 - (1 - p) * (1 - q), tipps: ['Gegenereignis: keines bestehen.', `\\(1 - ${zt(1 - p)} \\cdot ${zt(1 - q)}\\)`], falsch: [[(1 - p) * (1 - q), 'Noch von 1 abziehen.']], loesung: `\\(1 - ${zt(1 - p)} \\cdot ${zt(1 - q)} ${gl(1 - (1 - p) * (1 - q))}\\)` }),
    ]);
  }
  const x = wahl([0.6, 0.7, 0.8, 0.9]), y = wahl([0.7, 0.75, 0.85]);
  const beide = x * y, zweiVer = 1 - (1 - y) ** 2;
  return teile(`${name} muss ${a} und ${b} bestehen. ${a.charAt(0).toUpperCase() + a.slice(1)} schafft ${pron} mit ${prz(x)}. Beide Teile zusammen schafft ${pron} im ersten Anlauf mit ${prz(beide)}. Die Teile sind unabhängig.`, [
    wkt({ titel: 'Fehlende Wahrscheinlichkeit', frage: `Mit welcher Wahrscheinlichkeit besteht ${pron} ${b}?`, soll: y, tipps: ['Bei Unabhängigkeit ist \\(P(A \\cap B) = P(A) \\cdot P(B)\\).', `\\(P(B) = \\dfrac{${zt(beide)}}{${zt(x)}}\\)`], falsch: [[beide * x, 'Hier muss geteilt werden.']], loesung: `\\(\\dfrac{${zt(beide)}}{${zt(x)}} = ${zt(y)}\\)` }),
    wkt({ titel: 'Mit Wiederholung', frage: `${b.charAt(0).toUpperCase() + b.slice(1)} darf man einmal wiederholen, die Chance bleibt gleich. Wie wahrscheinlich besteht ${name} diesen Teil spätestens im zweiten Versuch? (vier Nachkommastellen)`, soll: zweiVer, tipps: ['Gegenereignis: zweimal nicht bestehen.', `\\(1 - ${zt(1 - y)}^2\\)`], falsch: [[y * y, 'Das hieße, zweimal zu bestehen.'], [(1 - y) * y, 'Der Erfolg im ersten Versuch fehlt noch.']], loesung: `\\(1 - ${zt(1 - y)}^2 ${gl(zweiVer)}\\)` }),
  ]);
};

// ---------- Glücksrad ----------
const radMit = (rahmen) => (stufe) => {
  const n = wahl([8, 10, 12, 20]), a = 1, b = zufall(2, 3), gA = wahl([5, 8, 10]), gB = wahl([2, 3]);
  const aus = (a * gA + b * gB) / n;
  const kopf = `${rahmen} steht ein Glücksrad mit ${n} gleich großen Feldern. Bei ${a} Feld bekommt man ${gA} €, bei ${b} Feldern ${gB} €, sonst nichts.`;
  const sAus = sEur({ titel: 'Erwartete Auszahlung', frage: 'Wie viel wird im Mittel pro Drehung ausgezahlt?', soll: aus, tipps: ['Jede Auszahlung mit ihrer Wahrscheinlichkeit malnehmen und addieren.', `\\(${gA} \\cdot ${br(a, n)} + ${gB} \\cdot ${br(b, n)}\\)`], falsch: [[gA + gB, 'Die Beträge müssen noch gewichtet werden.']], loesung: `\\(${gA} \\cdot ${br(a, n)} + ${gB} \\cdot ${br(b, n)} ${gl(aus, 2)}\\,€\\)` });
  if (stufe === 'leicht') return teile(kopf, [sAus, sAnzahl({ titel: 'Viele Drehungen', frage: `Wie viele Auszahlungen (Felder mit Geld) erwartet man bei ${n * 10} Drehungen?`, soll: (a + b) * 10, tipps: ['Wahrscheinlichkeit für ein Geldfeld bestimmen.', `\\(${br(a + b, n)} \\cdot ${n * 10}\\)`], loesung: `\\(${br(a + b, n)} \\cdot ${n * 10} = ${(a + b) * 10}\\)` })]);
  const e = wahl([1, 2]);
  const E = aus - e;
  if (stufe === 'mittel') return teile(`${kopf} Eine Drehung kostet ${e} € Einsatz.`, [
    sEur({ titel: 'Erwarteter Gewinn', frage: 'Wie groß ist der erwartete Gewinn der Spielenden pro Drehung (Auszahlung minus Einsatz)?', soll: E, tipps: ['Zuerst die erwartete Auszahlung berechnen.', `\\(${gA} \\cdot ${br(a, n)} + ${gB} \\cdot ${br(b, n)} - ${e}\\)`], falsch: [[aus, 'Das ist die Auszahlung. Der Einsatz fehlt noch.'], [-E, 'Vorzeichen: Gewinn = Auszahlung minus Einsatz.']], loesung: `\\(${zt(aus, 4)} - ${e} ${gl(E, 2)}\\,€\\)` }),
    sGunst(E),
  ]);
  const ziel = wahl([0.25, 0.5]);
  const xExakt = ((e - ziel) * n - b * gB) / a;
  const drehungen = wahl([200, 400, 500]);
  if (xExakt <= gB) return radMit(rahmen)(stufe);
  return teile(`${rahmen} soll ein Glücksrad mit ${n} gleich großen Feldern stehen. Der Einsatz ist ${e} € pro Drehung. Bei ${b} Feldern werden ${gB} € ausgezahlt, bei einem Hauptfeld ein noch offener Betrag \\(x\\), sonst nichts.`, [
    sEur({ titel: 'Hauptgewinn festlegen', frage: `Der Betreiber möchte im Mittel ${geld(ziel).replace('{,}', ',')} € pro Drehung behalten. Wie groß darf \\(x\\) sein?`, label: 'x =', soll: xExakt, tipps: [`Erwartete Auszahlung = Einsatz − ${geld(ziel).replace('{,}', ',')} €.`, `\\(x \\cdot ${br(1, n)} + ${gB} \\cdot ${br(b, n)} = ${zt(e - ziel)}\\)`], falsch: [[e * n - b * gB, 'Damit wäre das Spiel fair. Der Betreiber will aber etwas behalten.']], loesung: `\\(x \\cdot ${br(1, n)} + ${zt((b * gB) / n, 4)} = ${zt(e - ziel)} \\Rightarrow x = ${geld(xExakt)}\\,€\\)` }),
    sEur({ titel: 'Einnahmen', frage: `Wie viel Überschuss kann der Betreiber bei ${drehungen} Drehungen erwarten?`, label: '\\text{Überschuss} =', soll: ziel * drehungen, tipps: ['Pro Drehung behält er im Mittel den genannten Betrag.', `\\(${drehungen} \\cdot ${geld(ziel)}\\,€\\)`], falsch: [[e * drehungen, 'Das sind die Einsätze. Die Auszahlungen gehen noch ab.']], loesung: `\\(${drehungen} \\cdot ${geld(ziel)}\\,€ = ${geld(ziel * drehungen)}\\,€\\)` }),
  ]);
};

// ---------- Losbude ----------
const budeMit = (rahmen) => (stufe) => {
  const n = wahl([200, 400, 500, 1000]);
  const h = n / 100, k = n / wahl([10, 20]), wh = wahl([20, 25, 30]), wk = wahl([2, 3]);
  const aus = (h * wh + k * wk) / n;
  const kopf = `${rahmen} liegen ${zk(n, 0)} Lose in der Trommel: ${h} Hauptgewinne im Wert von ${wh} € und ${k} Kleingewinne im Wert von ${wk} €. Der Rest sind Nieten.`;
  if (stufe === 'leicht') return teile(kopf, [
    wkt({ titel: 'Irgendein Gewinn', frage: 'Wie wahrscheinlich ist das erste Los ein Gewinn?', soll: (h + k) / n, tipps: ['Haupt- und Kleingewinne zusammenzählen.', `\\(${br(h + k, n)}\\)`], falsch: [[h / n, 'Die Kleingewinne zählen auch.']], loesung: `\\(${br(h + k, n)} ${gl((h + k) / n)}\\)` }),
    sEur({ titel: 'Wert pro Los', frage: 'Wie viel ist ein Los im Mittel wert?', soll: aus, tipps: ['Wert mal Wahrscheinlichkeit, dann addieren.', `\\(${wh} \\cdot ${br(h, n)} + ${wk} \\cdot ${br(k, n)}\\)`], falsch: [[wh + wk, 'Die Werte müssen noch mit den Wahrscheinlichkeiten gewichtet werden.']], loesung: `\\(${wh} \\cdot ${br(h, n)} + ${wk} \\cdot ${br(k, n)} ${gl(aus, 2)}\\,€\\)` }),
  ]);
  const preis = Math.ceil(aus * 2) / 2 + wahl([0.5, 1]);
  if (stufe === 'mittel') return teile(`${kopf} Ein Los kostet ${geld(preis).replace('{,}', ',')} €.`, [
    sEur({ titel: 'Erwarteter Gewinn', frage: 'Welchen Gewinn (Wert minus Preis) hat man im Mittel pro Los?', soll: aus - preis, tipps: ['Mittlerer Wert eines Loses minus Preis.', `\\(${wh} \\cdot ${br(h, n)} + ${wk} \\cdot ${br(k, n)} - ${geld(preis)}\\)`], falsch: [[aus, 'Der Preis fehlt noch.'], [preis - aus, 'Aus Sicht der Käufer ist das ein Verlust, also negativ.']], loesung: `\\(${zt(aus, 4)} - ${geld(preis)} ${gl(aus - preis, 2)}\\,€\\)` }),
    sEur({ titel: 'Einnahmen der Bude', frage: 'Alle Lose werden verkauft. Wie viel bleibt nach Abzug der Gewinne übrig?', label: '\\text{Überschuss} =', soll: n * (preis - aus), tipps: ['Einnahmen minus Wert aller Gewinne.', `\\(${zt(n, 0)} \\cdot ${geld(preis)} - (${h} \\cdot ${wh} + ${k} \\cdot ${wk})\\)`], falsch: [[n * preis, 'Die Gewinne müssen noch abgezogen werden.']], loesung: `\\(${zt(n * preis, 0)} - ${zt(h * wh + k * wk, 0)} = ${geld(n * (preis - aus))}\\,€\\)` }),
  ]);
  const ziel = wahl([150, 200, 300]);
  const neu = aus + ziel / n;
  const teil = wahl([0.6, 0.8]);
  const rest = n * teil * neu - (h * wh + k * wk);
  return teile(kopf, [
    sEur({ titel: 'Lospreis bestimmen', frage: `Werden alle Lose verkauft, sollen nach Abzug der Gewinne ${ziel} € für die Klassenkasse bleiben. Wie teuer muss ein Los sein?`, label: '\\text{Preis} =', soll: neu, tipps: ['Einnahmen = Wert der Gewinne + gewünschter Überschuss.', `\\((${h} \\cdot ${wh} + ${k} \\cdot ${wk} + ${ziel}) : ${zt(n, 0)}\\)`], falsch: [[ziel / n, 'Der Wert der Gewinne fehlt noch.']], loesung: `\\((${zt(h * wh + k * wk, 0)} + ${ziel}) : ${zt(n, 0)} ${gl(neu, 2)}\\,€\\)` }),
    sEur({ titel: 'Nicht alles verkauft', frage: `Nur ${prz(teil)} der Lose werden zu diesem Preis (ungerundet) verkauft, alle Gewinne sind trotzdem bezahlt. Wie groß ist der Überschuss? (negativ bedeutet Verlust)`, label: '\\text{Überschuss} =', soll: rest, tipps: ['Die Einnahmen sinken, die Kosten für die Preise bleiben.', `\\(${zt(n * teil, 0)} \\cdot ${zt(neu, 4)} - ${zt(h * wh + k * wk, 0)}\\)`], falsch: [[ziel * teil, 'Die Kosten für die Gewinne sinken nicht mit.']], loesung: `\\(${zt(n * teil, 0)} \\cdot ${zt(neu, 4)} - ${zt(h * wh + k * wk, 0)} ${gl(rest, 2)}\\,€\\)` }),
  ]);
};

// ---------- Versicherung ----------
const VERS = [
  { ding: 'ein Fahrrad', total: 'gestohlen', teil: 'beschädigt', wert: [800, 1200, 1500], rep: [100, 150, 200] },
  { ding: 'ein Smartphone', total: 'gestohlen', teil: 'mit gebrochenem Display abgegeben', wert: [400, 600, 800], rep: [120, 180, 250] },
];
const versMit = (o) => (stufe) => {
  const w = wahl(o.wert), r = wahl(o.rep), p = wahl([0.01, 0.02, 0.04, 0.05]), q = wahl([0.05, 0.08, 0.1]);
  const E = p * w + q * r;
  const eins = `Eine Versicherung bietet Schutz für ${o.ding} im Wert von ${zk(w, 0)} €. Innerhalb eines Jahres wird es mit der Wahrscheinlichkeit ${prz(p)} ${o.total}. Dann zahlt sie den vollen Wert.`;
  if (stufe === 'leicht') return teile(eins, [
    sEur({ titel: 'Erwartete Zahlung', frage: 'Wie viel zahlt die Versicherung im Mittel pro Vertrag und Jahr?', soll: p * w, tipps: ['Schadenshöhe mal Wahrscheinlichkeit.', `\\(${zt(w, 0)} \\cdot ${zt(p)}\\)`], falsch: [[w, 'Der volle Wert wird nur selten gezahlt.']], loesung: `\\(${zt(w, 0)} \\cdot ${zt(p)} = ${geld(p * w)}\\,€\\)` }),
    sAnzahl({ titel: 'Schadensfälle', frage: 'Die Versicherung hat 2000 solche Verträge. Wie viele Schadensfälle erwartet sie pro Jahr?', soll: 2000 * p, tipps: ['Anzahl der Verträge mal Wahrscheinlichkeit.', `\\(2000 \\cdot ${zt(p)}\\)`], loesung: `\\(2000 \\cdot ${zt(p)} = ${zt(2000 * p, 0)}\\)` }),
  ]);
  const zwei = `${eins} Mit der Wahrscheinlichkeit ${prz(q)} wird es ${o.teil}. Dann zahlt sie ${r} €.`;
  if (stufe === 'mittel') {
    const beitrag = Math.ceil((E * 1.4) / 5) * 5;
    return teile(`${zwei} Der Jahresbeitrag beträgt ${beitrag} €.`, [
      sEur({ titel: 'Erwartete Zahlung', frage: 'Wie viel zahlt die Versicherung im Mittel pro Vertrag?', soll: E, tipps: ['Beide Schadensarten berücksichtigen.', `\\(${zt(w, 0)} \\cdot ${zt(p)} + ${r} \\cdot ${zt(q)}\\)`], falsch: [[p * w, 'Die Reparaturfälle fehlen noch.']], loesung: `\\(${zt(w, 0)} \\cdot ${zt(p)} + ${r} \\cdot ${zt(q)} = ${geld(E)}\\,€\\)` }),
      sEur({ titel: 'Gewinn der Versicherung', frage: 'Welchen Gewinn macht sie im Mittel pro Vertrag (ohne Verwaltungskosten)?', label: 'G =', soll: beitrag - E, tipps: ['Beitrag minus erwartete Zahlung.', `\\(${beitrag} - ${geld(E)}\\)`], falsch: [[E - beitrag, 'Aus Sicht der Versicherung ist der Beitrag die Einnahme.']], loesung: `\\(${beitrag} - ${geld(E)} = ${geld(beitrag - E)}\\,€\\)` }),
    ]);
  }
  const G = wahl([10, 15, 20]), kosten = wahl([5, 8]), vertraege = wahl([1000, 5000]);
  return teile(`${zwei} Pro Vertrag fallen außerdem ${kosten} € Verwaltungskosten an.`, [
    sEur({ titel: 'Beitrag festlegen', frage: `Im Mittel sollen pro Vertrag ${G} € Gewinn bleiben. Wie hoch muss der Jahresbeitrag sein?`, label: 'B =', soll: E + kosten + G, tipps: ['Beitrag = erwartete Zahlung + Kosten + Gewinn.', `\\(${zt(w, 0)} \\cdot ${zt(p)} + ${r} \\cdot ${zt(q)} + ${kosten} + ${G}\\)`], falsch: [[E + G, 'Die Verwaltungskosten fehlen.'], [p * w + kosten + G, 'Die Reparaturfälle fehlen.']], loesung: `\\(${geld(E)} + ${kosten} + ${G} = ${geld(E + kosten + G)}\\,€\\)` }),
    sEur({ titel: 'Schlechtes Jahr', frage: `Bei ${zt(vertraege, 0).replace('\\,', ' ')} Verträgen mit diesem Beitrag ist die Diebstahlquote in einem Jahr doppelt so hoch. Wie groß ist dann der Gesamtgewinn (negativ bedeutet Verlust)?`, label: 'G =', soll: vertraege * (G - p * w), tipps: ['Nur der Anteil für Diebstahl ändert sich.', `Pro Vertrag: \\(${G} - ${zt(w, 0)} \\cdot ${zt(p)}\\), dann mal ${zt(vertraege, 0)}.`], falsch: [[vertraege * G, 'Die zusätzlichen Diebstähle müssen abgezogen werden.'], [G - p * w, 'Das ist der Wert pro Vertrag. Gefragt ist der Gesamtgewinn.']], loesung: `\\(${zt(vertraege, 0)} \\cdot (${G} - ${geld(p * w)}) = ${geld(vertraege * (G - p * w))}\\,€\\)` }),
  ]);
};

// ---------- Glücksspiel mit Würfeln und Münzen ----------
const wuerfelspiel = (stufe) => {
  const wer = wahl(['Kim', 'Ali', 'Sofia']);
  if (stufe === 'leicht') {
    const a = wahl([3, 4, 5, 8]);
    return teile(`${wer} bietet ein Spiel an: Man zahlt 1 € und würfelt einmal. Bei einer Sechs bekommt man ${a} € ausgezahlt, sonst nichts.`, [
      sEur({ titel: 'Erwarteter Gewinn', frage: 'Wie groß ist der erwartete Gewinn pro Spiel für die Person, die würfelt?', soll: a / 6 - 1, tipps: ['Erwartete Auszahlung minus Einsatz.', `\\(${a} \\cdot ${br(1, 6)} - 1\\)`], falsch: [[a / 6, 'Der Einsatz fehlt noch.'], [a - 1, 'Die Sechs fällt nur in einem von sechs Fällen.']], loesung: `\\(${br(a, 6)} - 1 ${gl(a / 6 - 1, 2)}\\,€\\)` }),
      sGunst(a / 6 - 1),
    ]);
  }
  if (stufe === 'mittel') {
    const s = wahl([5, 6, 8, 9]);
    const guenstig = [0, 0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1][s];
    const aus = wahl([4, 5, 6, 8]);
    const E = (guenstig * aus) / 36 - 1;
    return teile(`${wer} bietet ein Spiel an: Man zahlt 1 € und wirft zwei Würfel. Ist die Augensumme genau ${s}, bekommt man ${aus} € ausgezahlt.`, [
      wkt({ titel: 'Gewinnchance', frage: `Wie wahrscheinlich ist die Augensumme ${s}? (vier Nachkommastellen)`, soll: guenstig / 36, tipps: ['Zähle alle passenden Würfelpaare. Es gibt 36 Paare.', `Zum Beispiel \\((1\\mid${s - 1})\\): Zähle auch die vertauschten Paare.`], falsch: [[1 / 11, 'Die Augensummen sind nicht gleich wahrscheinlich.']], loesung: `\\(${br(guenstig, 36)} ${gl(guenstig / 36)}\\)` }),
      sEur({ titel: 'Erwarteter Gewinn', frage: 'Wie groß ist der erwartete Gewinn pro Spiel?', soll: E, tipps: ['Auszahlung mal Gewinnchance minus Einsatz.', `\\(${aus} \\cdot ${br(guenstig, 36)} - 1\\)`], falsch: [[E + 1, 'Der Einsatz fehlt noch.']], loesung: `\\(${aus} \\cdot ${br(guenstig, 36)} - 1 ${gl(E, 2)}\\,€\\)` }),
      sGunst(E),
    ]);
  }
  // Chuck-a-luck mit drei Würfeln
  const einsatz = wahl([1, 2, 5]);
  const E = (einsatz * (-125 + 75 * 1 + 15 * 2 + 1 * 3)) / 216;
  return teile(`Beim Spiel „Chuck a luck“ setzt man ${einsatz} € auf eine Zahl von 1 bis 6. Dann werden drei Würfel geworfen. Zeigt kein Würfel die Zahl, ist der Einsatz weg. Zeigen ein, zwei oder drei Würfel die Zahl, bekommt man den Einsatz zurück und zusätzlich das Ein-, Zwei- oder Dreifache des Einsatzes.`, [
    wkt({ titel: 'Leer ausgehen', frage: 'Wie wahrscheinlich zeigt kein Würfel die gesetzte Zahl? (vier Nachkommastellen)', soll: 125 / 216, tipps: ['Jeder Würfel zeigt mit 5/6 eine andere Zahl.', '\\(\\left(\\tfrac{5}{6}\\right)^3\\)'], falsch: [[0.5, 'Die Chancen der drei Würfel darf man nicht addieren.']], loesung: '\\(\\left(\\tfrac{5}{6}\\right)^3 = \\tfrac{125}{216} \\approx 0{,}5787\\)' }),
    zahl({ titel: 'Erwarteter Gewinn', frage: 'Wie groß ist der erwartete Gewinn pro Spiel? (in Euro, vier Nachkommastellen)', felder: [{ label: 'E \\approx', soll: E, nach: '\\text{ €}' }], tol: 1.01e-4, tipps: ['Die Gewinne sind \\(-e, +e, +2e, +3e\\) mit dem Einsatz \\(e\\).', 'Die Wahrscheinlichkeiten für 0, 1, 2, 3 Treffer sind \\(\\tfrac{125}{216}, \\tfrac{75}{216}, \\tfrac{15}{216}, \\tfrac{1}{216}\\).'], falsch: [[0, 'Das Spiel wirkt nur fair. Rechne die vier Fälle einzeln aus.']], loesung: `\\(E = ${einsatz} \\cdot \\dfrac{-125 + 75 + 2 \\cdot 15 + 3 \\cdot 1}{216} ${gl(E)}\\,€\\)` }),
    sGunst(E),
  ]);
};
const muenzspiel = (stufe) => {
  if (stufe === 'leicht') {
    const a = wahl([3, 4, 5]), e = 1;
    return teile(`Bei einem Münzspiel zahlt man ${e} € und wirft zwei Münzen. Zeigen beide „Kopf“, bekommt man ${a} € ausgezahlt.`, [
      sEur({ titel: 'Erwarteter Gewinn', frage: 'Wie groß ist der erwartete Gewinn pro Spiel?', soll: a / 4 - e, tipps: ['„Zweimal Kopf“ hat die Wahrscheinlichkeit 1/4.', `\\(${a} \\cdot ${br(1, 4)} - ${e}\\)`], falsch: [[a / 2 - e, 'Zweimal Kopf kommt nur in einem von vier Fällen vor.'], [a / 3 - e, 'Es gibt vier gleich wahrscheinliche Ergebnisse, nicht drei.']], loesung: `\\(${br(a, 4)} - ${e} ${gl(a / 4 - e, 2)}\\,€\\)` }),
      sGunst(a / 4 - e),
    ]);
  }
  const e = wahl([1, 2]);
  const stufen3 = [1, 2, 4].map((x) => x * e);
  const aus = stufen3[0] / 2 + stufen3[1] / 4 + stufen3[2] / 8;
  const einsatz = stufe === 'mittel' ? 2 * e : null;
  const kopf = `Eine Münze wird geworfen, bis zum ersten Mal „Kopf“ fällt, höchstens dreimal. Fällt „Kopf“ beim 1., 2. oder 3. Wurf, werden ${stufen3.join(' €, ')} € ausgezahlt. Fällt dreimal „Zahl“, gibt es nichts.`;
  if (stufe === 'mittel') return teile(`${kopf} Der Einsatz ist ${einsatz} €.`, [
    wkt({ titel: 'Leer ausgehen', frage: 'Wie wahrscheinlich bekommt man nichts?', soll: 1 / 8, tipps: ['Dreimal hintereinander „Zahl“.', '\\(\\left(\\tfrac{1}{2}\\right)^3\\)'], falsch: [[1 / 4, 'Es sind drei Würfe.']], loesung: '\\(\\tfrac{1}{8} = 0{,}125\\)' }),
    sEur({ titel: 'Erwarteter Gewinn', frage: 'Wie groß ist der erwartete Gewinn pro Spiel?', soll: aus - einsatz, tipps: ['Die Pfade haben die Wahrscheinlichkeiten 1/2, 1/4, 1/8 und 1/8.', `\\(${stufen3[0]} \\cdot ${br(1, 2)} + ${stufen3[1]} \\cdot ${br(1, 4)} + ${stufen3[2]} \\cdot ${br(1, 8)} - ${einsatz}\\)`], falsch: [[aus, 'Der Einsatz fehlt noch.']], loesung: `\\(${zt(aus)} - ${einsatz} ${gl(aus - einsatz, 2)}\\,€\\)` }),
  ]);
  const x = wahl([8, 12, 16, 20]) * e;
  const einsatzF = aus - stufen3[2] / 8 + x / 8;
  return teile(kopf, [
    sEur({ titel: 'Fairer Einsatz', frage: 'Welcher Einsatz macht das Spiel fair?', label: '\\text{Einsatz} =', soll: aus, tipps: ['Fair: Einsatz = erwartete Auszahlung.', `\\(${stufen3[0]} \\cdot ${br(1, 2)} + ${stufen3[1]} \\cdot ${br(1, 4)} + ${stufen3[2]} \\cdot ${br(1, 8)}\\)`], falsch: [[(stufen3[0] + stufen3[1] + stufen3[2]) / 4, 'Die Pfade sind nicht gleich wahrscheinlich.']], loesung: `\\(E = ${geld(aus)}\\,€\\)` }),
    sEur({ titel: 'Höherer Hauptpreis', frage: `Nun soll der Einsatz ${geld(einsatzF).replace('{,}', ',')} € betragen. Wie hoch muss die Auszahlung beim 3. Wurf sein, damit das Spiel fair bleibt?`, label: 'x =', soll: x, tipps: ['Ersetze die dritte Auszahlung durch x und setze die erwartete Auszahlung gleich dem Einsatz.', `\\(${stufen3[0]} \\cdot ${br(1, 2)} + ${stufen3[1]} \\cdot ${br(1, 4)} + x \\cdot ${br(1, 8)} = ${geld(einsatzF)}\\)`], falsch: [[einsatzF, 'Das ist der Einsatz. Gesucht ist die Auszahlung x.']], loesung: `\\(x \\cdot ${br(1, 8)} = ${geld(einsatzF)} - ${geld(aus - stufen3[2] / 8)} \\Rightarrow x = ${x}\\,€\\)` }),
  ]);
};

const KARTE = situationen([
  { id: 'tombola', titel: 'Tombola', kontexte: TOMBOLA.map(tombolaMit) },
  { id: 'test', titel: 'Medizinischer Test und Spamfilter', kontexte: TESTS.map(testMit) },
  { id: 'pruefung', titel: 'Zwei Prüfungen', kontexte: [pruefMit] },
  { id: 'gluecksrad', titel: 'Glücksrad', kontexte: ['Auf dem Jahrmarkt', 'Beim Stadtfest'].map(radMit) },
  { id: 'losbude', titel: 'Losbude', kontexte: ['An einer Losbude', 'Am Stand der Klasse 10b'].map(budeMit) },
  { id: 'versicherung', titel: 'Versicherung', kontexte: VERS.map(versMit) },
  { id: 'gluecksspiel', titel: 'Glücksspiel', kontexte: [wuerfelspiel, muenzspiel] },
]);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;
