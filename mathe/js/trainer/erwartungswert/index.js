// Trainer: Zufallsgrößen: Verteilung, Erwartungswert, Varianz, Standardabweichung
import { Bruch } from '../../core/bruch.js';
import { wahl, zufall, mischen, T, dezTex } from '../gemeinsam.js';
import { zahl, auswahlSchritt, folge } from '../binomial/hilfe.js';

export const titel = 'Erwartungswert';
export const stufen = ['leicht', 'mittel', 'schwer'];

const B = (z, n = 1) => new Bruch(z, n);
const summe = (l) => l.reduce((s, b) => s.add(b), B(0));
const rund2 = (b) => Math.abs(b.wert * 100 - Math.round(b.wert * 100)) < 1e-9;
const wertTex = (b) => (b.n === 1 ? T(b) : `${T(b)} ${rund2(b) ? '=' : '\\approx'} ${dezTex(b.wert, 2)}`);
const kl = (x) => (x.wert < 0 ? `(${T(x)})` : T(x));
const bk = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return Math.round(v); };

const tabelleTex = (xs, ps, name = 'x', xTex = null) => `\\begin{array}{c|${'c'.repeat(xs.length)}} ${name} & ${(xTex || xs.map(T)).join(' & ')} \\\\ \\hline P(X = ${name}) & ${ps.map((p) => (p ? T(p) : '?')).join(' & ')} \\end{array}`;

// Kennzahlen einer Verteilung (dazu die Lösungsschritte)
function verteilung(xs, ps, Sz = {}) {
  const E = summe(xs.map((x, i) => x.mul(ps[i])));
  const Var = summe(xs.map((x, i) => x.sub(E).mul(x.sub(E)).mul(ps[i])));
  return { xs, ps, E, Var, sigma: Math.sqrt(Var.wert), Sz };
}
const ETex = ({ xs, ps }) => xs.map((x, i) => `${kl(x)} \\cdot ${T(ps[i])}`).join(' + ');
const listeTex = ({ xs, ps }) => xs.map((x, i) => `P(X = ${T(x)}) = ${T(ps[i])}`).join(',\\quad ');

// ---------- Schritte ----------
const sFehlt = (v, i) => zahl({
  id: 'fehlt', titel: 'Fehlende Wahrscheinlichkeit', frage: `Bestimme \\(P(X = ${T(v.xs[i])})\\).`, felder: [{ label: `P(X = ${T(v.xs[i])}) =`, soll: v.ps[i].wert }], tol: 1e-9,
  tipps: ['Alle Wahrscheinlichkeiten zusammen ergeben 1.', `\\(1 - (${v.ps.filter((_, j) => j !== i).map(T).join(' + ')})\\)`],
  falsch: [[1 - v.ps[i].wert, 'Das ist die Summe der anderen Wahrscheinlichkeiten. Zieh sie noch von 1 ab.']],
  loesung: `\\(P(X = ${T(v.xs[i])}) = 1 - (${v.ps.filter((_, j) => j !== i).map(T).join(' + ')}) = ${T(v.ps[i])}\\)`,
});
const sVert = (v, tipps, falsch = []) => zahl({
  id: 'vert', titel: 'Wahrscheinlichkeitsverteilung', frage: 'Mit welcher Wahrscheinlichkeit nimmt \\(X\\) die Werte an? (Brüche oder vier Nachkommastellen)', felder: v.xs.map((x, i) => ({ label: `P(X = ${T(x)}) =`, soll: v.ps[i].wert })), tol: 1.01e-4,
  tipps, falsch, hinweis: 'Prüfe jede Wahrscheinlichkeit einzeln. Zusammen müssen sie 1 ergeben.', loesung: `\\(${listeTex(v)}\\)`,
});
const sE = (v, extra = [], frage = 'Berechne den Erwartungswert \\(E(X)\\) (Bruch oder zwei Nachkommastellen).') => zahl({
  id: 'E', titel: 'Erwartungswert', frage, felder: [{ label: 'E(X) =', soll: v.E.wert }],
  tipps: ['Jeder Wert zählt mit seiner Wahrscheinlichkeit: \\(E(X) = x_1 \\cdot p_1 + x_2 \\cdot p_2 + \\dots\\)', `\\(${ETex(v)}\\)`],
  falsch: [[summe(v.xs).div(v.xs.length).wert, 'Nicht einfach den Mittelwert der Werte bilden: Jeder Wert zählt mit seiner Wahrscheinlichkeit.'], [summe(v.xs.map((x, i) => B(Math.abs(x.z), x.n).mul(v.ps[i]))).wert, 'Ein Verlust ist ein negativer Gewinn. Diese Werte zählen mit Minus.'], ...extra],
  loesung: `\\(E(X) = ${ETex(v)} = ${wertTex(v.E)}\\)`,
});
const sV = (v) => {
  const quad = summe(v.xs.map((x, i) => x.mul(x).mul(v.ps[i])));
  return zahl({
    id: 'V', titel: 'Varianz und Standardabweichung', frage: 'Berechne die Varianz \\(V(X)\\) und die Standardabweichung \\(\\sigma\\) (zwei Nachkommastellen).',
    felder: [{ label: 'V(X) =', soll: v.Var.wert }, { label: '\\sigma \\approx', soll: v.sigma }],
    tipps: ['\\(V(X) = (x_1 - \\mu)^2 \\cdot p_1 + (x_2 - \\mu)^2 \\cdot p_2 + \\dots\\) mit \\(\\mu = E(X)\\)', 'Kürzer: \\(V(X) = E(X^2) - \\mu^2\\). Danach \\(\\sigma = \\sqrt{V(X)}\\).'],
    falsch: [[[v.sigma, v.sigma], 'Im ersten Feld steht die Varianz, also \\(\\sigma^2\\).'], [[quad.wert, Math.sqrt(quad.wert)], 'Das ist \\(E(X^2)\\). Davon noch \\(\\mu^2\\) abziehen.'], [[v.Var.wert, v.Var.wert], 'Für \\(\\sigma\\) noch die Wurzel ziehen.']],
    loesung: `\\(V(X) = ${v.xs.map((x, i) => `\\left(${T(x)} - ${kl(v.E)}\\right)^2 \\cdot ${T(v.ps[i])}`).join(' + ')} = ${wertTex(v.Var)},\\quad \\sigma \\approx ${dezTex(v.sigma, 2)}\\)`,
  });
};
const sFair = (v) => {
  const soll = v.E.null ? 'fair' : v.E.wert > 0 ? 'spieler' : 'betreiber';
  return auswahlSchritt({
    id: 'fair', titel: 'Faires Spiel?', frage: 'Wie ist das Spiel zu bewerten?',
    optionen: [{ id: 'fair', text: 'fair' }, { id: 'spieler', text: 'günstig für die Spielenden' }, { id: 'betreiber', text: 'günstig für den Betreiber' }], soll,
    tipps: ['Fair heißt \\(E(X) = 0\\), wenn \\(X\\) der Gewinn ist.', 'Positiver Erwartungswert: Die Spielenden gewinnen im Mittel. Negativer: Der Betreiber gewinnt.'],
    loesung: `\\(E(X) = ${wertTex(v.E)}\\), also ${soll === 'fair' ? 'fair' : soll === 'spieler' ? 'günstig für die Spielenden' : 'günstig für den Betreiber'}.`,
  });
};
const sEinsatz = (soll, { frage, tipps, falsch = [], loesung, label = '\\text{Einsatz} =' }) => zahl({ id: 'einsatz', titel: 'Einsatz', frage, felder: [{ label, soll, nach: '\\text{ €}' }], tipps, falsch, loesung });

const auf = (v, text, schritte, tex = null) => ({ ...folge({ text, tex, schritte }), werte: v });

// ---------- Verteilungen ----------
// Tabelle mit Zehnteln, ein Wert fehlt
function tabelle(werte = [0, 1, 2, 3, 4, 5, 10]) {
  const xs = mischen(werte).slice(0, 4).sort((a, b) => a - b).map((x) => B(x));
  let r;
  do { r = [zufall(1, 5), zufall(1, 5), zufall(1, 5)]; } while (r[0] + r[1] + r[2] > 9);
  const ps = [...r, 10 - r[0] - r[1] - r[2]].map((z) => B(z, 10));
  const fehlt = zufall(0, 3);
  return verteilung(xs, ps, { fehlt });
}
const zeigTabelle = (v) => tabelleTex(v.xs, v.ps.map((p, i) => (i === v.Sz.fehlt ? null : p)));

function urne(stufe) {
  const r = zufall(2, 5), b = zufall(2, 5), N = r + b;
  if (stufe === 'mit') {
    return { v: verteilung([B(0), B(1), B(2)], [B(b * b, N * N), B(2 * r * b, N * N), B(r * r, N * N)]), r, b, text: `In einer Urne liegen ${r} rote und ${b} blaue Kugeln. Es wird zweimal mit Zurücklegen gezogen. \\(X\\) ist die Anzahl der roten Kugeln.` };
  }
  if (stufe === 'ohne') {
    return { v: verteilung([B(0), B(1), B(2)], [B(b * (b - 1), N * (N - 1)), B(2 * r * b, N * (N - 1)), B(r * (r - 1), N * (N - 1))]), r, b, text: `In einer Urne liegen ${r} rote und ${b} blaue Kugeln. Es werden zwei Kugeln ohne Zurücklegen gezogen. \\(X\\) ist die Anzahl der roten Kugeln.` };
  }
  const rr = zufall(3, 5), bb = zufall(3, 5), M = rr + bb;
  const wer = wahl([['Urne', 'rote', 'blaue Kugeln', 'drei Kugeln', 'roten Kugeln'], ['Lostrommel', 'Gewinnlose', 'Nieten', 'drei Lose', 'Gewinnlose']]);
  return { v: verteilung([B(0), B(1), B(2), B(3)], [0, 1, 2, 3].map((x) => B(bk(rr, x) * bk(bb, 3 - x), bk(M, 3)))), r: rr, b: bb, text: `In einer ${wer[0]} liegen ${rr} ${wer[1]} und ${bb} ${wer[2]}. Es werden ${wer[3]} ohne Zurücklegen gezogen. \\(X\\) ist die Anzahl der ${wer[4]}.` };
}
const urnenFalsch = (u, ohne) => {
  const [p0, p1, p2] = u.v.ps.map((p) => p.wert);
  return [[[p0, p1 / 2, p2], 'Für „genau eine“ gibt es zwei Pfade: rot-blau und blau-rot.'], ...(ohne ? (() => { const N = u.r + u.b; return [[[(u.b / N) ** 2, 2 * u.r * u.b / N ** 2, (u.r / N) ** 2], 'Das wäre mit Zurücklegen. Hier fehlt beim zweiten Zug eine Kugel.']]; })() : [])];
};

// Glücksrad: Gewinn = Auszahlung − Einsatz
function rad() {
  const n = wahl([5, 6, 8, 9, 10, 12]), k2 = zufall(2, Math.max(2, Math.floor(n / 3)));
  const a1 = wahl([4, 5, 10, 15, 20]), a2 = wahl([2, 3]), einsatz = wahl([1, 2]);
  const v = verteilung([B(a1 - einsatz), B(a2 - einsatz), B(-einsatz)], [B(1, n), B(k2, n), B(n - 1 - k2, n)], { einsatz, a1, a2 });
  const rahmen = wahl(['Auf dem Jahrmarkt steht ein', 'Beim Schulfest gibt es ein', 'Ein Verein baut ein']);
  return { v, n, k2, text: `${rahmen} Glücksrad mit ${n} gleich großen Feldern: 1 Feld zahlt ${a1} €, ${k2} Felder zahlen ${a2} €, der Rest zahlt nichts. Ein Spiel kostet ${einsatz} € Einsatz. \\(X\\) ist der Gewinn (Auszahlung minus Einsatz).` };
}
const radTipps = ['Anzahl der passenden Felder durch Anzahl aller Felder.', 'Der Wert 0 € Auszahlung bedeutet: Der Einsatz ist verloren.'];

// zwei Münzen, Würfel oder Drehungen: binomial mit zwei Versuchen
const BERN = [
  [1, 6, 'Ein Würfel wird zweimal geworfen. \\(X\\) ist die Anzahl der Sechsen.'], [1, 3, 'Ein Würfel wird zweimal geworfen. \\(X\\) ist die Anzahl der Würfe mit mindestens 5 Augen.'], [1, 2, 'Eine Münze wird zweimal geworfen. \\(X\\) ist die Anzahl von „Zahl“.'], [1, 4, 'Ein Glücksrad hat vier gleich große Felder, eines davon ist rot. Es wird zweimal gedreht. \\(X\\) zählt die Drehungen mit Rot.'], [2, 3, 'Ein Würfel wird zweimal geworfen. \\(X\\) ist die Anzahl der Würfe mit höchstens 4 Augen.'], [1, 5, 'Ein Glücksrad hat fünf gleich große Felder, eines davon ist golden. Es wird zweimal gedreht. \\(X\\) zählt die goldenen Treffer.'], [3, 4, 'Eine Spielerin verwandelt einen Elfmeter mit der Wahrscheinlichkeit \\(\\frac{3}{4}\\) und schießt zwei nacheinander. \\(X\\) ist die Anzahl der Tore.'], [2, 5, 'Aus einer sehr großen Lostrommel mit \\(40\\,\\%\\) Gewinnen werden zwei Lose gezogen. \\(X\\) ist die Anzahl der Gewinne.'],
];
function bern() {
  const [z, n, text] = wahl(BERN);
  return { v: verteilung([B(0), B(1), B(2)], [B((n - z) ** 2, n * n), B(2 * z * (n - z), n * n), B(z * z, n * n)]), p: z / n, text };
}
// Würfelspiel mit nur einem Gewinnfall
function wuerfelspiel() {
  const [was, g, m] = wahl([['eine Sechs', 1, 6], ['eine gerade Zahl', 1, 2], ['mindestens eine Fünf', 1, 3], ['eine Eins oder Zwei', 1, 3]]);
  const einsatz = wahl([1, 2]), aus = wahl([2, 3, 4, 6, 8, 12].filter((x) => x > einsatz));
  const v = verteilung([B(aus - einsatz), B(-einsatz)], [B(g, m), B(m - g, m)], { einsatz });
  return { v, text: `Ein Spiel kostet ${einsatz} €. Man würfelt einmal. Für ${was} bekommt man ${aus} € ausgezahlt, sonst nichts. \\(X\\) ist der Gewinn (Auszahlung minus Einsatz).`, aus };
}

const ART = {
  erwartung(stufe) {
    if (stufe === 'leicht') {
      const v = tabelle();
      return auf(v, 'Die Tabelle zeigt die Wahrscheinlichkeitsverteilung einer Zufallsgröße \\(X\\). Ein Wert fehlt.', [sFehlt(v, v.Sz.fehlt), sE(v)], zeigTabelle(v));
    }
    if (stufe === 'mittel') {
      const u = urne(wahl(['mit', 'ohne']));
      return auf(u.v, u.text, [sVert(u.v, ['Zeichne ein Baumdiagramm mit zwei Stufen.', 'Entlang eines Pfads multiplizieren, passende Pfade addieren.']), sE(u.v)]);
    }
    // schwer: rückwärts, ein Wert der Zufallsgröße ist unbekannt
    const xs = mischen([0, 1, 2, 3, 4, 5]).slice(0, 3).sort((a, b) => a - b).map((x) => B(x));
    const x = zufall(8, 20);
    const teile = mischen([[3, 4, 2, 1], [2, 3, 3, 2], [4, 3, 1, 2], [3, 3, 3, 1], [2, 2, 2, 4], [5, 2, 2, 1]])[0];
    const ps = teile.map((z) => B(z, 10));
    const v = verteilung([...xs, B(x)], ps, { fehlt: 3 });
    const rest = summe(xs.map((w, i) => w.mul(ps[i])));
    const xSchritt = zahl({ id: 'wert', titel: 'Unbekannter Wert', frage: 'Bestimme den Wert \\(a\\).', felder: [{ label: 'a =', soll: x }], tol: 1e-9, tipps: ['Setze \\(E(X)\\) als Gleichung mit der Unbekannten \\(a\\) an.', `\\(${xs.map((w, i) => `${T(w)} \\cdot ${T(ps[i])}`).join(' + ')} + a \\cdot ${T(ps[3])} = ${wertTex(v.E).split(' ')[0]}\\)`], falsch: [[v.E.wert, 'Das ist der Erwartungswert. Gesucht ist der Wert \\(a\\).']], loesung: `\\(${T(rest)} + a \\cdot ${T(ps[3])} = ${T(v.E)} \\Rightarrow a = ${x}\\)` });
    return auf(v, `Die Zufallsgröße \\(X\\) hat den Erwartungswert \\(E(X) = ${dezTex(v.E.wert, 2)}\\). In der Tabelle fehlen eine Wahrscheinlichkeit und der Wert \\(a\\).`,
      [sFehlt(v, 3), xSchritt].map((s, i) => (i === 0 ? { ...s, frage: 'Bestimme \\(P(X = a)\\).', eingabe: { ...s.eingabe, felder: [{ ...s.eingabe.felder[0], label: 'P(X = a) =' }] }, loesung: `\\(P(X = a) = ${T(ps[3])}\\)`, zusammenfassung: () => `\\(P(X = a) = ${T(ps[3])}\\)` } : s)),
      tabelleTex(v.xs, ps.map((p, i) => (i === 3 ? null : p)), 'x', [...xs.map(T), 'a']));
  },

  varianz(stufe) {
    if (stufe === 'leicht') {
      // symmetrische Verteilung: glatter Erwartungswert
      const m = zufall(3, 8), d = zufall(1, 3), r = zufall(1, 4);
      const v = verteilung([B(m - d), B(m), B(m + d)], [B(r, 10), B(10 - 2 * r, 10), B(r, 10)]);
      return auf(v, 'Die Zufallsgröße \\(X\\) hat diese Wahrscheinlichkeitsverteilung.', [sE(v), sV(v)], tabelleTex(v.xs, v.ps));
    }
    if (stufe === 'mittel') {
      const v = tabelle([-5, -2, -1, 0, 1, 2, 3, 4, 5, 10]);
      return auf(v, 'Die Tabelle zeigt die Wahrscheinlichkeitsverteilung einer Zufallsgröße \\(X\\). Ein Wert fehlt.', [sFehlt(v, v.Sz.fehlt), sE(v), sV(v)], zeigTabelle(v));
    }
    // schwer: zwei Spiele mit gleichem Erwartungswert vergleichen
    const m = zufall(4, 6), d1 = 1, d2 = zufall(2, 4), r1 = zufall(3, 4), r2 = zufall(1, 2);
    const a = verteilung([B(m - d1), B(m), B(m + d1)], [B(r1, 10), B(10 - 2 * r1, 10), B(r1, 10)]);
    const b = verteilung([B(m - d2), B(m), B(m + d2)], [B(r2, 10), B(10 - 2 * r2, 10), B(r2, 10)]);
    const sa = a.sigma, sb = b.sigma;
    const gleich = Math.abs(sa - sb) < 1e-9;
    return auf(b, 'Zwei Spiele haben als Auszahlung (in Euro) die Zufallsgrößen \\(X\\) (Spiel A) und \\(Y\\) (Spiel B).', [
      sE(a, [], 'Berechne \\(E(X)\\). Prüfe im Kopf: \\(E(Y)\\) ist genauso groß.'),
      zahl({ id: 'sigmas', titel: 'Streuung beider Spiele', frage: 'Berechne die Standardabweichungen (zwei Nachkommastellen).', felder: [{ label: '\\sigma_X \\approx', soll: sa }, { label: '\\sigma_Y \\approx', soll: sb }], tipps: ['\\(\\sigma = \\sqrt{V}\\) mit \\(V = \\sum (x_i - \\mu)^2 \\cdot p_i\\)', `Beide Verteilungen haben \\(\\mu = ${m}\\). Die mittlere Spalte trägt nichts zur Varianz bei.`], falsch: [[[a.Var.wert, b.Var.wert], 'Das sind die Varianzen. Zieh noch die Wurzel.']], loesung: `\\(\\sigma_X = \\sqrt{${dezTex(a.Var.wert)}} \\approx ${dezTex(sa, 2)},\\quad \\sigma_Y = \\sqrt{${dezTex(b.Var.wert)}} \\approx ${dezTex(sb, 2)}\\)` }),
      auswahlSchritt({ id: 'risiko', titel: 'Vergleich', frage: 'Bei welchem Spiel schwankt die Auszahlung stärker?', optionen: [{ id: 'a', text: 'bei Spiel A' }, { id: 'b', text: 'bei Spiel B' }, { id: 'g', text: 'bei beiden gleich stark' }], soll: gleich ? 'g' : sa > sb ? 'a' : 'b', tipps: ['Die Standardabweichung misst die Streuung um den Erwartungswert.', 'Vergleiche die beiden Werte von \\(\\sigma\\).'], hinweise: { g: 'Gleicher Erwartungswert heißt nicht gleiche Streuung.' }, loesung: gleich ? 'Beide gleich stark.' : `Bei Spiel ${sa > sb ? 'A' : 'B'}, denn dort ist \\(\\sigma\\) größer.` }),
    ], [tabelleTex(a.xs, a.ps), tabelleTex(b.xs, b.ps, 'y').replace('P(X = y)', 'P(Y = y)')]);
  },

  fair(stufe) {
    if (stufe === 'leicht') {
      const w = wuerfelspiel();
      return auf(w.v, w.text, [sE(w.v, [[w.v.E.wert + w.v.Sz.einsatz, 'Das ist die erwartete Auszahlung. \\(X\\) ist der Gewinn, also noch den Einsatz abziehen.']]), sFair(w.v)]);
    }
    if (stufe === 'mittel') {
      const r = rad();
      return auf(r.v, r.text, [sVert(r.v, radTipps), sE(r.v, [[r.v.E.wert + r.v.Sz.einsatz, 'Das ist die erwartete Auszahlung. Der Einsatz fehlt noch.']]), sFair(r.v)]);
    }
    // schwer: Urnenspiel ohne Zurücklegen, Auszahlung für gleiche und verschiedene Farben
    const r = zufall(2, 4), b = zufall(2, 4), N = r + b;
    const gleich = B(r * (r - 1) + b * (b - 1), N * (N - 1));
    const einsatz = wahl([1, 2]), aus = wahl([2, 3, 4, 5].filter((x) => x > einsatz));
    const v = verteilung([B(aus - einsatz), B(-einsatz)], [gleich, B(1).sub(gleich)], { einsatz });
    return auf(v, `Aus einer Urne mit ${r} roten und ${b} blauen Kugeln zieht man zwei ohne Zurücklegen. Der Einsatz ist ${einsatz} €. Haben beide Kugeln dieselbe Farbe, bekommt man ${aus} € ausgezahlt. \\(X\\) ist der Gewinn.`, [
      sVert(v, ['„Gleiche Farbe“ heißt rot-rot oder blau-blau.', `\\(P(\\text{gleich}) = \\frac{${r}}{${N}} \\cdot \\frac{${r - 1}}{${N - 1}} + \\frac{${b}}{${N}} \\cdot \\frac{${b - 1}}{${N - 1}}\\)`]),
      sE(v), sFair(v),
    ]);
  },

  verteilung(stufe) {
    if (stufe === 'leicht') {
      const g = bern();
      const [p0, p1, p2] = g.v.ps.map((p) => p.wert);
      return auf(g.v, g.text, [sVert(g.v, ['Zeichne ein Baumdiagramm mit zwei Stufen.', 'Für „genau einmal“ gibt es zwei Pfade.'], [[[p0, p1 / 2, p2], 'Für \\(X = 1\\) gibt es zwei Pfade.']]), sE(g.v)]);
    }
    if (stufe === 'mittel') {
      const u = urne('ohne');
      return auf(u.v, u.text, [sVert(u.v, ['Zeichne ein Baumdiagramm mit zwei Stufen. Achte darauf, was nach dem ersten Zug noch in der Urne liegt.', 'Entlang eines Pfads multiplizieren, passende Pfade addieren.'], urnenFalsch(u, true)), sE(u.v)]);
    }
    const u = urne('drei');
    return auf(u.v, u.text, [sVert(u.v, ['Baumdiagramm mit drei Stufen oder die Pfade zählen.', 'Für „genau eins“ und „genau zwei“ gibt es je drei Pfade, die alle gleich wahrscheinlich sind.'], [[[u.v.ps[0].wert, u.v.ps[1].wert / 3, u.v.ps[2].wert / 3, u.v.ps[3].wert], 'Zähle alle drei Pfade, nicht nur einen.']]), sE(u.v), sV(u.v)]);
  },

  einsatz(stufe) {
    const n = wahl([8, 10, 12, 20]), k = zufall(2, 3), a1 = wahl([10, 12, 20]), a2 = wahl([2, 4, 5]);
    const v = verteilung([B(a1), B(a2), B(0)], [B(1, n), B(k, n), B(n - 1 - k, n)], { einsatz: 0, a1, a2 });
    const kopf = `Ein Glücksrad hat ${n} gleich große Felder: 1 Feld zahlt ${a1} €, ${k} Felder zahlen ${a2} €, der Rest zahlt nichts.`;
    const fairS = { frage: 'Welcher Einsatz macht das Spiel fair? (Bruch oder zwei Nachkommastellen)', tipps: ['Fair heißt: Einsatz = erwartete Auszahlung.', `\\(${a1} \\cdot \\frac{1}{${n}} + ${a2} \\cdot \\frac{${k}}{${n}}\\)`], loesung: `Fairer Einsatz \\(= E(X) ${rund2(v.E) ? '=' : '\\approx'} ${dezTex(v.E.wert, 2)}\\,€\\)`, falsch: [[a1 + a2, 'Die Beträge müssen mit den Wahrscheinlichkeiten gewichtet werden.']] };
    if (stufe === 'leicht') return auf(v, `${kopf} \\(X\\) ist die Auszahlung.`, [sE(v), sEinsatz(v.E.wert, fairS)]);
    if (stufe === 'mittel') {
      const g = wahl([0.5, 1, 1.5]);
      return auf(v, `${kopf} \\(X\\) ist die Auszahlung. Der Betreiber möchte im Mittel ${dezTex(g, 2).replace('{,}', ',')} € pro Spiel behalten.`, [
        sE(v),
        sEinsatz(v.E.wert + g, { frage: 'Welchen Einsatz muss er verlangen? (zwei Nachkommastellen)', tipps: ['Einsatz = erwartete Auszahlung + gewünschter Gewinn des Betreibers.', `Addiere \\(${dezTex(g, 2)}\\,€\\) zu \\(E(X)\\).`], falsch: [[v.E.wert - g, 'Der Gewinn des Betreibers kommt oben drauf.'], [v.E.wert, 'So wäre das Spiel fair. Der Betreiber soll aber etwas behalten.']], loesung: `\\(E(X) + ${dezTex(g, 2)}\\,€ ${rund2(v.E) ? '=' : '\\approx'} ${dezTex(v.E.wert + g, 2)}\\,€\\)` }),
      ]);
    }
    // schwer: Hauptgewinn x gesucht, danach Einnahmen über viele Spiele
    const spiele = wahl([200, 300, 500]), g = wahl([0.25, 0.5]), rest = B(a2 * k, n);
    let e, x;
    do { e = wahl([2, 3, 4]); x = B(e * n - a2 * k); } while (x.wert - g * n < a2);
    const vx = verteilung([x, B(a2), B(0)], v.ps, { einsatz: e });
    const xNeu = x.wert - g * n;
    return auf(vx, `Ein Glücksrad hat ${n} gleich große Felder: 1 Feld zahlt den Hauptgewinn \\(a\\), ${k} Felder zahlen ${a2} €, der Rest zahlt nichts. Der Einsatz beträgt ${e} €.`, [
      sEinsatz(x.wert, { label: 'a =', frage: 'Wie groß muss \\(a\\) sein, damit das Spiel fair ist?', tipps: ['Fair: erwartete Auszahlung = Einsatz.', `\\(a \\cdot \\frac{1}{${n}} + ${a2} \\cdot \\frac{${k}}{${n}} = ${e}\\)`], falsch: [[e * n, 'Die kleinen Gewinne zählen auch zur Auszahlung.']], loesung: `\\(\\frac{a}{${n}} + ${T(rest)} = ${e} \\Rightarrow a = ${x.wert}\\,€\\)` }),
      zahl({ id: 'betreiber', titel: 'Gewinn für den Betreiber', frage: `Der Betreiber senkt den Hauptgewinn auf ${String(+xNeu.toFixed(2)).replace('.', ',')} €. Wie viel kann er bei ${spiele} Spielen voraussichtlich behalten?`, felder: [{ label: '\\text{Gewinn} =', soll: (e - (xNeu / n + rest.wert)) * spiele, nach: '\\text{ €}' }], tipps: ['Berechne zuerst den mittleren Gewinn des Betreibers pro Spiel: Einsatz minus erwartete Auszahlung.', 'Danach mit der Anzahl der Spiele malnehmen.'], falsch: [[e * spiele, 'Von den Einsätzen gehen noch die Auszahlungen ab.']], loesung: `\\((${e} - ${dezTex(xNeu / n + rest.wert, 4)}) \\cdot ${spiele} = ${dezTex((e - (xNeu / n + rest.wert)) * spiele, 2)}\\,€\\)` }),
    ]);
  },
};

export const arten = [
  { id: 'erwartung', titel: 'Erwartungswert' },
  { id: 'fair', titel: 'Faires Spiel' },
  { id: 'verteilung', titel: 'Verteilung aufstellen' },
  { id: 'varianz', titel: 'Varianz und Standardabweichung' },
  { id: 'einsatz', titel: 'Einsatz und Gewinn bestimmen' },
];
export function neueAufgabe(stufe, art) {
  return (ART[art] || ART[wahl(Object.keys(ART))])(stufe);
}
