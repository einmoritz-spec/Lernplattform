// Trainer: Hypothesentest (Binomialverteilung): rechtsseitig, linksseitig, zweiseitig
import { wahl } from '../gemeinsam.js';
import { kum, bin } from '../binomial/index.js';
import { zahl, auswahlSchritt, folge, zt, gl, TOL_P } from '../binomial/hilfe.js';

export const titel = 'Hypothesentest';
export const stufen = ['leicht', 'mittel', 'schwer'];
const prz = (p) => `${zt(p * 100, 1).replace('{,}', ',')} %`;

const RECHTS = [
  { satz: (p) => `Ein Hersteller behauptet, dass höchstens ${p} seiner Bauteile defekt sind.`, ding: 'defekte Teile', X: 'der defekten Teile' },
  { satz: (p) => `Ein Versandhaus behauptet, dass höchstens ${p} der Pakete zu spät ankommen.`, ding: 'verspätete Pakete', X: 'der verspäteten Pakete' },
  { satz: (p) => `Eine Fluggesellschaft behauptet, dass höchstens ${p} der Koffer beschädigt ankommen.`, ding: 'beschädigte Koffer', X: 'der beschädigten Koffer' },
];
const LINKS = [
  { satz: (p) => `Ein Saatguthändler behauptet, dass mindestens ${p} seiner Samen keimen.`, ding: 'keimende Samen', X: 'der keimenden Samen' },
  { satz: (p) => `Eine Spielerin behauptet, dass sie mindestens ${p} ihrer Freiwürfe trifft.`, ding: 'Treffer', X: 'der Treffer' },
  { satz: (p) => `Eine Schule behauptet, dass mindestens ${p} ihrer Lernenden mit dem Rad oder zu Fuß kommen.`, ding: 'Lernende ohne Auto oder Bus', X: 'der Befragten, die mit dem Rad oder zu Fuß kommen,' },
];
const ZWEI = [
  { satz: (p) => `Ein Glücksrad soll mit der Wahrscheinlichkeit ${p} auf Rot stehen bleiben. Geprüft wird, ob das stimmt.`, ding: 'Drehungen auf Rot', X: 'der Drehungen auf Rot' },
  { satz: (p) => `Bisher haben ${p} der Kundschaft einer Bäckerei mit Karte bezahlt. Geprüft wird, ob sich der Anteil geändert hat.`, ding: 'Kartenzahlungen', X: 'der Kartenzahlungen' },
  { satz: (p) => `Laut Züchter blüht eine Blumensorte mit der Wahrscheinlichkeit ${p} weiß. Geprüft wird, ob das zutrifft.`, ding: 'weiße Blüten', X: 'der weißen Blüten' },
];

// kleinstes k mit P(X ≥ k) ≤ a bzw. größtes k mit P(X ≤ k) ≤ a
const grenzeRechts = (n, p, a) => { for (let k = 0; k <= n + 1; k++) if (1 - kum(n, p, k - 1) <= a) return k; return n + 1; };
const grenzeLinks = (n, p, a) => { let g = -1; for (let k = 0; k <= n; k++) if (kum(n, p, k) <= a) g = k; return g; };

function lage(art, alpha = 0.05) {
  const seite = art === 'zwei' ? 'zwei' : wahl(['rechts', 'links']);
  for (;;) {
    const n = wahl([20, 25, 50, 100]);
    const p = seite === 'rechts' ? wahl([0.05, 0.1, 0.2, 0.25, 0.3]) : seite === 'links' ? wahl([0.7, 0.75, 0.8, 0.9]) : wahl([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]);
    const sz = wahl(seite === 'rechts' ? RECHTS : seite === 'links' ? LINKS : ZWEI);
    const kl = seite === 'rechts' ? -1 : grenzeLinks(n, p, seite === 'zwei' ? alpha / 2 : alpha);
    const kr = seite === 'links' ? n + 1 : grenzeRechts(n, p, seite === 'zwei' ? alpha / 2 : alpha);
    if ((seite !== 'rechts' && kl < 0) || (seite !== 'links' && kr > n)) continue;
    const links = kl >= 0 ? `0;\\ \\ldots;\\ ${kl}` : null, rechts = kr <= n ? `${kr};\\ \\ldots;\\ ${n}` : null;
    const A = seite === 'zwei' ? `\\{${links}\\} \\cup \\{${rechts}\\}` : seite === 'rechts' ? `\\{${rechts}\\}` : `\\{${links}\\}`;
    const stern = (kl >= 0 ? kum(n, p, kl) : 0) + (kr <= n ? 1 - kum(n, p, kr - 1) : 0);
    return { seite, n, p, sz, kl, kr, A, alpha, stern, inA: (x) => x <= kl || x >= kr };
  }
}
const H0 = (L) => (L.seite === 'zwei' ? `p = ${zt(L.p)}` : L.seite === 'rechts' ? `p \\le ${zt(L.p)}` : `p \\ge ${zt(L.p)}`);
const intro = (L) => `${L.sz.satz(prz(L.p))} Getestet wird mit \\(n = ${L.n}\\) auf dem Signifikanzniveau \\(\\alpha = ${zt(L.alpha * 100, 0)}\\,\\%\\). \\(X\\) ist die Anzahl ${L.sz.X} in der Stichprobe.`;

const sH0 = (L) => auswahlSchritt({
  id: 'h', titel: 'Nullhypothese', frage: 'Welche Nullhypothese wird getestet?',
  optionen: [{ id: 'rechts', text: `\\(H_0: p \\le ${zt(L.p)}\\)` }, { id: 'links', text: `\\(H_0: p \\ge ${zt(L.p)}\\)` }, { id: 'zwei', text: `\\(H_0: p = ${zt(L.p)}\\)` }], soll: L.seite,
  tipps: ['Die Behauptung wird zur Nullhypothese.', 'Achte auf das Signalwort: „höchstens“, „mindestens“ oder genau dieser Wert.'],
  loesung: `\\(H_0: ${H0(L)}\\), also ein ${L.seite === 'zwei' ? 'zweiseitiger' : L.seite === 'rechts' ? 'rechtsseitiger' : 'linksseitiger'} Test.`,
});
const sEntscheid = (L, x) => {
  const abl = L.inA(x);
  return auswahlSchritt({
    id: 'e', titel: 'Entscheidung', frage: `In der Stichprobe findet man \\(${x}\\) ${L.sz.ding}. Wie wird entschieden?`,
    optionen: [{ id: 'a', text: '\\(H_0\\) wird abgelehnt' }, { id: 'b', text: '\\(H_0\\) wird nicht abgelehnt' }], soll: abl ? 'a' : 'b',
    tipps: ['Liegt der Wert im Ablehnungsbereich?', `Vergleiche \\(${x}\\) mit \\(\\bar{A} = ${L.A}\\). Die Grenzen gehören dazu.`],
    loesung: abl ? `\\(${x} \\in \\bar{A}\\): \\(H_0\\) wird abgelehnt.` : `\\(${x} \\notin \\bar{A}\\): \\(H_0\\) wird nicht abgelehnt.`,
  });
};
const sGrenzen = (L) => {
  const a2 = L.seite === 'zwei' ? L.alpha / 2 : L.alpha;
  const felder = L.seite === 'zwei' ? [{ label: 'k_l =', soll: L.kl }, { label: 'k_r =', soll: L.kr }] : [{ label: 'k =', soll: L.seite === 'rechts' ? L.kr : L.kl }];
  const frage = L.seite === 'zwei' ? `Bestimme den Ablehnungsbereich \\(\\{0;\\ \\ldots;\\ k_l\\} \\cup \\{k_r;\\ \\ldots;\\ ${L.n}\\}\\). Auf jeder Seite darf höchstens \\(\\frac{\\alpha}{2} = ${zt(a2)}\\) liegen.`
    : L.seite === 'rechts' ? `Bestimme das kleinste \\(k\\) mit \\(P(X \\ge k) \\le ${zt(a2)}\\) (Ablehnungsbereich \\(\\{k;\\ \\ldots;\\ ${L.n}\\}\\)).` : `Bestimme das größte \\(k\\) mit \\(P(X \\le k) \\le ${zt(a2)}\\) (Ablehnungsbereich \\(\\{0;\\ \\ldots;\\ k\\}\\)).`;
  const erkl = [];
  if (L.seite !== 'rechts') erkl.push(`\\(P(X \\le ${L.kl}) ${gl(kum(L.n, L.p, L.kl))} \\le ${zt(a2)}\\), aber \\(P(X \\le ${L.kl + 1}) ${gl(kum(L.n, L.p, L.kl + 1))}\\)`);
  if (L.seite !== 'links') erkl.push(`\\(P(X \\ge ${L.kr}) ${gl(1 - kum(L.n, L.p, L.kr - 1))} \\le ${zt(a2)}\\), aber \\(P(X \\ge ${L.kr - 1}) ${gl(1 - kum(L.n, L.p, L.kr - 2))}\\)`);
  const falsch = L.seite === 'zwei'
    ? [[[grenzeLinks(L.n, L.p, L.alpha), grenzeRechts(L.n, L.p, L.alpha)], 'Beim zweiseitigen Test wird \\(\\alpha\\) auf beide Seiten aufgeteilt.']]
    : [[L.seite === 'rechts' ? L.kr - 1 : L.kl + 1, 'Bei diesem Wert ist die Wahrscheinlichkeit noch größer als \\(\\alpha\\).'], [L.seite === 'rechts' ? L.kr + 1 : L.kl - 1, 'Die Bedingung gilt, aber der Ablehnungsbereich soll so groß wie möglich sein.'], [Math.round(L.n * L.p), 'Das ist der Erwartungswert. Die Grenze liegt weiter außen.']];
  return zahl({ id: 'k', titel: 'Ablehnungsbereich', frage, felder, tol: 0, falsch,
    tipps: [`Kumulierte Binomialverteilung mit \\(n = ${L.n}\\), \\(p = ${zt(L.p)}\\): Probiere Werte aus.`, L.seite === 'links' ? 'Gehe so weit, wie \\(P(X \\le k)\\) noch höchstens \\(\\alpha\\) ist.' : 'Rechne \\(P(X \\ge k) = 1 - P(X \\le k - 1)\\).'],
    loesung: `${erkl.join('; ')}. \\(\\bar{A} = ${L.A}\\)` });
};
const sAlpha = (L) => {
  const beide = L.seite === 'zwei';
  const term = beide ? `P(X \\le ${L.kl}) + P(X \\ge ${L.kr})` : L.seite === 'rechts' ? `P(X \\ge ${L.kr})` : `P(X \\le ${L.kl})`;
  return zahl({ id: 'a', titel: 'Fehler 1. Art', frage: 'Wie groß ist die Wahrscheinlichkeit für einen Fehler 1. Art (vier Nachkommastellen)?', felder: [{ label: '\\alpha^* =', soll: L.stern }], tol: TOL_P, prozent: true,
    tipps: ['Gesucht ist die Wahrscheinlichkeit des Ablehnungsbereichs, berechnet mit dem \\(p\\) aus \\(H_0\\).', `\\(${term}\\) mit \\(n = ${L.n}\\), \\(p = ${zt(L.p)}\\)`],
    falsch: [[L.alpha, 'Das ist nur die Obergrenze. Berechne die tatsächliche Wahrscheinlichkeit.'], [1 - L.stern, 'Das ist die Wahrscheinlichkeit des Annahmebereichs.'], ...(beide ? [[kum(L.n, L.p, L.kl), 'Beide Teile des Ablehnungsbereichs zählen.']] : [])],
    loesung: `\\(\\alpha^* = ${term} ${gl(L.stern)}\\)` });
};
const sBeta = (L) => {
  // wahres p auf der Seite der Alternative
  let p1 = L.seite === 'rechts' ? L.p + 0.15 : L.seite === 'links' ? L.p - 0.15 : L.p + (L.p < 0.5 ? 0.15 : -0.15);
  p1 = Math.round(p1 * 100) / 100;
  const oben = L.kr <= L.n ? L.kr - 1 : L.n, unten = L.kl;
  const beta = kum(L.n, p1, oben) - kum(L.n, p1, unten);
  const annahme = L.seite === 'rechts' ? `P(X \\le ${L.kr - 1})` : L.seite === 'links' ? `P(X \\ge ${L.kl + 1})` : `P(${L.kl + 1} \\le X \\le ${L.kr - 1})`;
  return zahl({ id: 'b', titel: 'Fehler 2. Art', frage: `In Wahrheit ist \\(p = ${zt(p1)}\\). Wie wahrscheinlich wird \\(H_0\\) trotzdem nicht abgelehnt (vier Nachkommastellen)?`, felder: [{ label: '\\beta =', soll: beta }], tol: TOL_P, prozent: true,
    tipps: ['Berechne die Wahrscheinlichkeit des Annahmebereichs mit dem wahren \\(p\\).', `\\(${annahme}\\) mit \\(p = ${zt(p1)}\\)`],
    falsch: [[1 - beta, 'Das ist die Wahrscheinlichkeit, \\(H_0\\) abzulehnen.'], [1 - L.stern, 'Hier gilt das wahre \\(p\\), nicht das aus \\(H_0\\).'], [L.stern, 'Das ist der Fehler 1. Art.']],
    loesung: `\\(\\beta = ${annahme} ${gl(beta)}\\)` });
};
const sFehlerart = (L, x) => {
  const abl = L.inA(x);
  return auswahlSchritt({ id: 'welcher', titel: 'Möglicher Fehler', frage: 'Welcher Fehler kann bei dieser Entscheidung passiert sein?',
    optionen: [{ id: '1', text: 'Fehler 1. Art' }, { id: '2', text: 'Fehler 2. Art' }, { id: '0', text: 'sicher keiner' }], soll: abl ? '1' : '2',
    hinweise: { 0: 'Ein Test beruht auf einer Stichprobe. Ein Irrtum ist immer möglich.', [abl ? '2' : '1']: abl ? 'Fehler 2. Art heißt: eine falsche \\(H_0\\) wird beibehalten. Hier wurde sie abgelehnt.' : 'Fehler 1. Art heißt: eine wahre \\(H_0\\) wird abgelehnt. Hier wurde sie nicht abgelehnt.' },
    tipps: ['Fehler 1. Art: wahre \\(H_0\\) abgelehnt. Fehler 2. Art: falsche \\(H_0\\) beibehalten.', 'Schau, ob abgelehnt wurde oder nicht.'],
    loesung: abl ? 'Fehler 1. Art: \\(H_0\\) könnte trotz Ablehnung wahr sein.' : 'Fehler 2. Art: \\(H_0\\) könnte falsch sein, obwohl sie nicht abgelehnt wurde.' });
};
// Beobachtung in der Nähe einer Grenze
const beobachtung = (L) => {
  const k = L.seite === 'rechts' ? L.kr : L.seite === 'links' ? L.kl : wahl([L.kl, L.kr]);
  return Math.max(0, Math.min(L.n, k + wahl([-2, -1, 0, 1, 2])));
};
const gegeben = (L) => `${intro(L)} Der Ablehnungsbereich ist \\(\\bar{A} = ${L.A}\\).`;

const ART = {
  entscheidung(stufe) {
    const L = lage('ein'), x = beobachtung(L);
    if (stufe === 'leicht') return folge({ text: gegeben(L), schritte: [sH0(L), sEntscheid(L, x)] });
    if (stufe === 'mittel') {
      const re = L.seite === 'rechts';
      const pw = re ? 1 - kum(L.n, L.p, x - 1) : kum(L.n, L.p, x);
      const term = re ? `P(X \\ge ${x})` : `P(X \\le ${x})`;
      return folge({ text: `${intro(L)} In der Stichprobe findet man \\(${x}\\) ${L.sz.ding}.`, schritte: [
        zahl({ id: 'pw', titel: 'Wie ungewöhnlich?', frage: `Berechne \\(${term}\\) unter \\(H_0\\) mit \\(p = ${zt(L.p)}\\) (vier Nachkommastellen).`, felder: [{ label: `${term} \\approx`, soll: pw }], tol: TOL_P, prozent: true, tipps: ['Kumulierte Binomialverteilung.', re ? `\\(1 - P(X \\le ${x - 1})\\)` : `Obergrenze ist \\(${x}\\).`], falsch: [[bin(L.n, L.p, x), 'Nicht nur genau dieser Wert, sondern auch alle noch extremeren.'], [1 - pw, 'Das ist das Gegenereignis.']], loesung: `\\(${term} ${gl(pw)}\\)` }),
        auswahlSchritt({ id: 'e', titel: 'Entscheidung', frage: 'Wie wird entschieden?', optionen: [{ id: 'a', text: '\\(H_0\\) wird abgelehnt' }, { id: 'b', text: '\\(H_0\\) wird nicht abgelehnt' }], soll: pw <= L.alpha ? 'a' : 'b', tipps: ['Vergleiche die Wahrscheinlichkeit mit \\(\\alpha\\).', 'Höchstens \\(\\alpha\\) heißt: Der Wert liegt im Ablehnungsbereich.'], loesung: pw <= L.alpha ? `\\(${zt(pw)} \\le ${zt(L.alpha)}\\): ablehnen.` : `\\(${zt(pw)} > ${zt(L.alpha)}\\): nicht ablehnen.` }),
      ] });
    }
    return folge({ text: gegeben(L), schritte: [sEntscheid(L, x), sFehlerart(L, x), sAlpha(L)] });
  },
  ablehnung(stufe) {
    if (stufe === 'leicht') {
      const L = lage('ein');
      const re = L.seite === 'rechts';
      const k = re ? L.kr : L.kl;
      const zeilen = [-2, -1, 0, 1, 2].map((d) => k + d).filter((v) => v >= (re ? 1 : 0) && v <= L.n);
      const tab = `\\begin{array}{c|${'c'.repeat(zeilen.length)}} k & ${zeilen.join(' & ')} \\\\ \\hline ${re ? 'P(X \\ge k)' : 'P(X \\le k)'} & ${zeilen.map((v) => zt(re ? 1 - kum(L.n, L.p, v - 1) : kum(L.n, L.p, v))).join(' & ')} \\end{array}`;
      return folge({ text: `${intro(L)} Die Tabelle zeigt Werte unter \\(H_0\\).`, tex: tab, schritte: [sH0(L), sGrenzen(L)] });
    }
    const L = lage('ein', stufe === 'schwer' ? wahl([0.01, 0.02]) : 0.05);
    if (stufe === 'mittel') return folge({ text: intro(L), schritte: [sH0(L), sGrenzen(L), sAlpha(L)] });
    return folge({ text: intro(L), schritte: [sGrenzen(L), sAlpha(L), sEntscheid(L, beobachtung(L))] });
  },
  fehler2(stufe) {
    const L = lage('ein');
    if (stufe === 'leicht') return folge({ text: gegeben(L), schritte: [sAlpha(L), sBeta(L)] });
    if (stufe === 'mittel') return folge({ text: intro(L), schritte: [sGrenzen(L), sBeta(L)] });
    return folge({ text: intro(L), schritte: [sH0(L), sGrenzen(L), sAlpha(L), sBeta(L)] });
  },
  zweiseitig(stufe) {
    const L = lage('zwei', stufe === 'schwer' ? wahl([0.05, 0.1, 0.02]) : wahl([0.05, 0.1]));
    if (stufe === 'leicht') return folge({ text: gegeben(L), schritte: [sH0(L), sEntscheid(L, beobachtung(L))] });
    if (stufe === 'mittel') return folge({ text: intro(L), schritte: [sGrenzen(L), sEntscheid(L, beobachtung(L))] });
    return folge({ text: intro(L), schritte: [sGrenzen(L), sAlpha(L), sBeta(L)] });
  },
};

export const arten = [
  { id: 'entscheidung', titel: 'Entscheidung und Fehler 1. Art' },
  { id: 'ablehnung', titel: 'Ablehnungsbereich bestimmen' },
  { id: 'fehler2', titel: 'Mit Fehler 2. Art' },
  { id: 'zweiseitig', titel: 'Zweiseitiger Test' },
];
export function neueAufgabe(stufe, art) {
  return (ART[art] || ART[wahl(Object.keys(ART))])(stufe);
}
