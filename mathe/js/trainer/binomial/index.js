// Trainer: Binomialverteilung
import { zufall, wahl } from '../gemeinsam.js';
import { C, bin, kum, zt, gl, prz, zk, wkt, zahl, auswahlSchritt, folge } from './hilfe.js';

export { bin, kum };
export const titel = 'Binomialverteilung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { text: (n, p) => `Eine Basketballspielerin trifft bei einem Freiwurf mit der Wahrscheinlichkeit ${prz(p)}. Sie wirft ${n}-mal. \\(X\\) ist die Anzahl der Treffer.`, p: [0.6, 0.7, 0.75, 0.8], n: [8, 10, 12, 15, 20], oft: 'Wie oft muss sie mindestens werfen', erfolg: 'Treffer', ein: 'einen Treffer zu erzielen', allg: (p) => `Eine Basketballspielerin trifft bei einem Freiwurf mit der Wahrscheinlichkeit ${prz(p)}.` },
  { text: (n) => `Ein Würfel wird ${n}-mal geworfen. \\(X\\) ist die Anzahl der Sechsen.`, p: [1 / 6], n: [6, 10, 12, 18, 20], oft: 'Wie oft muss man mindestens würfeln', erfolg: 'Sechsen', ein: 'eine Sechs zu werfen', allg: () => 'Ein fairer Würfel wird mehrmals geworfen.' },
  { text: (n, p) => `Von den Glühlampen einer sehr großen Lieferung sind ${prz(p)} defekt. Es werden ${n} Lampen zufällig entnommen. \\(X\\) ist die Anzahl der defekten Lampen.`, p: [0.05, 0.1, 0.15, 0.2], n: [10, 20, 25, 30], oft: 'Wie viele Lampen muss man mindestens prüfen', erfolg: 'defekte Lampen', ein: 'eine defekte Lampe zu finden', allg: (p) => `Von den Glühlampen einer sehr großen Lieferung sind ${prz(p)} defekt.` },
  { text: (n) => `Bei einem Test mit ${n} Fragen gibt es jeweils 4 Antworten, von denen genau eine richtig ist. Jemand rät bei jeder Frage. \\(X\\) ist die Anzahl der richtigen Antworten.`, p: [0.25], n: [8, 10, 12, 16, 20], oft: 'Bei wie vielen Fragen muss man mindestens raten', erfolg: 'richtige Antworten', ein: 'eine Frage richtig zu haben', allg: () => 'Bei jeder Frage eines Tests ist genau eine von 4 Antworten richtig. Jemand rät.' },
  { text: (n) => `Eine faire Münze wird ${n}-mal geworfen. \\(X\\) ist die Anzahl der Würfe, bei denen „Zahl“ oben liegt.`, p: [0.5], n: [8, 10, 12, 16, 20], oft: 'Wie oft muss man die Münze mindestens werfen', erfolg: '„Zahl“-Würfe', ein: 'einmal „Zahl“ zu werfen', allg: () => 'Eine faire Münze wird mehrmals geworfen.' },
  { text: (n, p) => `Von den Samen einer Sorte keimen erfahrungsgemäß ${prz(p)} nicht. Es werden ${n} Samen ausgesät. \\(X\\) ist die Anzahl der Samen, die nicht keimen.`, p: [0.05, 0.1, 0.15, 0.2], n: [10, 20, 25, 30], oft: 'Wie viele Samen muss man mindestens aussäen', erfolg: 'nicht keimende Samen', ein: 'einen nicht keimenden Samen zu erhalten', allg: (p) => `Von den Samen einer Sorte keimen erfahrungsgemäß ${prz(p)} nicht.` },
  { text: (n, p) => `Bei Kontrollen haben erfahrungsgemäß ${prz(p)} der Fahrräder eine defekte Beleuchtung. Es werden ${n} Fahrräder kontrolliert. \\(X\\) ist die Anzahl der Fahrräder mit defekter Beleuchtung.`, p: [0.1, 0.12, 0.2, 0.25], n: [10, 15, 20, 25], oft: 'Wie viele Fahrräder muss man mindestens kontrollieren', erfolg: 'Fahrräder mit Defekt', ein: 'ein Fahrrad mit defekter Beleuchtung zu finden', allg: (p) => `Erfahrungsgemäß haben ${prz(p)} der Fahrräder eine defekte Beleuchtung.` },
  { text: (n, p) => `Ein Glücksrad bleibt mit der Wahrscheinlichkeit ${prz(p)} auf „Gewinn“ stehen. Es wird ${n}-mal gedreht. \\(X\\) ist die Anzahl der Gewinne.`, p: [0.3, 0.4, 0.45], n: [8, 10, 12, 15, 20], oft: 'Wie oft muss man mindestens drehen', erfolg: 'Gewinne', ein: 'einmal zu gewinnen', allg: (p) => `Ein Glücksrad bleibt mit der Wahrscheinlichkeit ${prz(p)} auf „Gewinn“ stehen.` },
];

const pTex = (p) => (Math.abs(p - 1 / 6) < 1e-12 ? '\\tfrac{1}{6}' : zt(p, 4));
const qTex = (p) => (Math.abs(p - 1 / 6) < 1e-12 ? '\\tfrac{5}{6}' : zt(1 - p, 4));
// für Potenzen: Brüche einklammern
const klam = (t) => (t.includes('frac') ? `\\left(${t}\\right)` : t);
const formelTex = (n, p, k) => `\\binom{${n}}{${k}} \\cdot ${klam(pTex(p))}^{${k}} \\cdot ${klam(qTex(p))}^{${n - k}}`;
const reihe = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const summeTex = (l) => l.map((k) => `P(X = ${k})`).join(' + ');
const tr = (n, p) => `Taschenrechner (kumulierte Verteilung, binomcdf / Bcd) mit \\(n = ${n}\\) und \\(p = ${pTex(p)}\\)`;

// ---------- Wahrscheinlichkeitsschritte ----------
const sGenau = (n, p, k, id = 'gleich') => wkt({
  id, titel: `Genau ${k}`, frage: `Berechne \\(P(X = ${k})\\) (vier Nachkommastellen).`, label: `P(X = ${k}) \\approx`, soll: bin(n, p, k),
  tipps: ['Bernoulli-Formel: \\(P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1-p)^{n-k}\\)', `Hier ist \\(n = ${n}\\), \\(k = ${k}\\), \\(p = ${pTex(p)}\\).`],
  falsch: [
    [p ** k * (1 - p) ** (n - k), `Es fehlt der Binomialkoeffizient \\(\\binom{${n}}{${k}}\\): So viele Pfade gibt es.`],
    [kum(n, p, k), 'Das ist \\(P(X \\le k)\\). Gesucht ist genau \\(k\\).'],
    [1 - kum(n, p, k - 1), 'Das ist \\(P(X \\ge k)\\). Gesucht ist genau \\(k\\).'],
    [bin(n, 1 - p, k), 'Treffer und Niete sind vertauscht: \\(p\\) gehört zur Hochzahl \\(k\\).'],
    [C(n, k) * p ** k, `Es fehlt der Faktor \\((1-p)^{${n - k}}\\) für die Nieten.`],
    [bin(n, p, k - 1), `Das ist \\(P(X = ${k - 1})\\).`], [bin(n, p, k + 1), `Das ist \\(P(X = ${k + 1})\\).`],
  ],
  loesung: `\\(P(X = ${k}) = ${formelTex(n, p, k)} ${gl(bin(n, p, k))}\\)`,
});
// P(a ≤ X ≤ b) mit frei wählbarer Schreibweise
function sBereich({ n, p, a, b, id, titel, ereignis, frage }) {
  const w = kum(n, p, b) - kum(n, p, a - 1);
  const rechnung = a <= 0 ? `P(X \\le ${b})` : b >= n ? `1 - P(X \\le ${a - 1})` : `P(X \\le ${b}) - P(X \\le ${a - 1})`;
  const kette = rechnung === ereignis ? ereignis : `${ereignis} = ${rechnung}`;
  const falsch = [
    [1 - w, 'Das ist das Gegenereignis.'],
    [a > 0 ? kum(n, p, b) - kum(n, p, a) : NaN, `\\(X = ${a}\\) gehört dazu.`],
    [b < n ? kum(n, p, b - 1) - kum(n, p, a - 1) : NaN, `\\(X = ${b}\\) gehört dazu.`],
    [b < n ? kum(n, p, b + 1) - kum(n, p, a - 1) : NaN, `\\(X = ${b + 1}\\) gehört nicht mehr dazu.`],
    [a > 0 ? kum(n, p, b) - kum(n, p, a - 2) : NaN, `\\(X = ${a - 1}\\) gehört nicht mehr dazu.`],
    [bin(n, p, a <= 0 ? b : a), 'Das ist nur ein einzelner Wert. Gesucht sind mehrere.'],
  ];
  return wkt({
    id, titel, frage: frage || `Berechne \\(${ereignis}\\) (vier Nachkommastellen).`, label: `${ereignis} \\approx`, soll: w, falsch,
    tipps: [a <= 0 ? `Gezählt werden alle Werte von 0 bis ${b}.` : b >= n ? `Gezählt werden die Werte von ${a} bis ${n}. Kürzer geht es über das Gegenereignis „höchstens ${a - 1}“.` : `Gezählt werden die Werte von ${a} bis ${b}. Ziehe von „höchstens ${b}“ die Werte unter ${a} ab.`, `\\(${kette}\\). ${tr(n, p)}.`],
    loesung: `\\(${kette} ${gl(w)}\\)`,
  });
}
const sKenn = (n, p) => {
  const mu = n * p, s = Math.sqrt(n * p * (1 - p));
  return zahl({
    id: 'kenn', titel: 'Erwartungswert und Standardabweichung', frage: 'Berechne \\(\\mu = E(X)\\) und \\(\\sigma\\) (zwei Nachkommastellen).',
    felder: [{ label: '\\mu =', soll: mu }, { label: '\\sigma \\approx', soll: s }], tipps: ['\\(\\mu = n \\cdot p\\) und \\(\\sigma = \\sqrt{n \\cdot p \\cdot (1-p)}\\)', `Setze \\(n = ${n}\\) und \\(p = ${pTex(p)}\\) ein.`],
    falsch: [[[mu, s * s], 'Das ist die Varianz. Zieh noch die Wurzel.'], [[mu, Math.sqrt(mu)], 'Unter der Wurzel fehlt der Faktor \\((1-p)\\).'], [[n * (1 - p), s], 'Das ist \\(n \\cdot (1-p)\\), der Erwartungswert der Nieten.']],
    loesung: `\\(\\mu = ${n} \\cdot ${pTex(p)} ${gl(mu, 2)},\\quad \\sigma = \\sqrt{${n} \\cdot ${pTex(p)} \\cdot ${qTex(p)}} ${gl(s, 2)}\\)`,
  });
};

function mitSaeulen(text, n, p, schritte, zeigt) {
  // Säulen erst nach dem Schritt einblenden, sonst liest man die Werte ab
  const v = reihe(0, n).map((k) => bin(n, p, k));
  const sichtbar = new Set();
  const a = folge({ text, tex: `X \\sim B(${n};\\ ${pTex(p)})`, schritte, balken: { werte: v.map(() => 0), markiert: [] } });
  a.nachSchritt = (sid) => {
    const m = zeigt[sid] || [];
    m.forEach((k) => sichtbar.add(k));
    const fertig = sid === schritte[schritte.length - 1].id;
    return { balken: { werte: v.map((x, k) => (fertig || sichtbar.has(k) ? x : 0)), markiert: m, ...(fertig ? { erwartung: n * p } : {}) } };
  };
  return a;
}

const szeneMit = (filter) => { const sz = wahl(SZENEN.filter(filter || (() => true))); return { sz, p: wahl(sz.p), n: wahl(sz.n) }; };

// ---------- Aufgabenarten ----------
const ART = {
  genau(stufe) {
    if (stufe === 'leicht') {
      const n = zufall(4, 6), k = zufall(1, n - 2), p = wahl([0.5, 0.2, 0.4, 0.1, 0.3]);
      const text = wahl([`Eine Bernoulli-Kette hat die Länge \\(n = ${n}\\) und die Trefferwahrscheinlichkeit \\(p = ${zt(p)}\\).`, `Ein Glücksrad zeigt mit der Wahrscheinlichkeit \\(p = ${zt(p)}\\) einen Stern. Es wird ${n}-mal gedreht; \\(X\\) zählt die Sterne.`, `Ein Bogenschütze trifft die Mitte mit der Wahrscheinlichkeit \\(p = ${zt(p)}\\). Er schießt ${n}-mal; \\(X\\) zählt diese Treffer.`]);
      const kk = zahl({ id: 'koeff', titel: 'Anzahl der Pfade', frage: `Wie viele Pfade mit genau ${k} Treffern gibt es bei ${n} Versuchen?`, felder: [{ label: `\\binom{${n}}{${k}} =`, soll: C(n, k) }], tol: 0, tipps: ['Gesucht ist der Binomialkoeffizient \\(\\binom{n}{k}\\).', `\\(\\binom{${n}}{${k}} = \\dfrac{${n}!}{${k}! \\cdot ${n - k}!}\\), am Taschenrechner die Taste nCr.`], falsch: [[n * k, 'Nicht \\(n \\cdot k\\). Nutze den Binomialkoeffizienten (nCr).'], [2 ** n, 'Das sind alle Pfade. Gesucht sind nur die mit genau so vielen Treffern.']], loesung: `\\(\\binom{${n}}{${k}} = ${C(n, k)}\\)` });
      return mitSaeulen(text, n, p, [kk, sGenau(n, p, k)], { gleich: [k] });
    }
    const { sz, n, p } = szeneMit();
    const mu = Math.round(n * p);
    if (stufe === 'mittel') {
      const k = Math.max(1, Math.min(n - 1, mu + zufall(-2, 1)));
      const k2 = k + 1 <= n && bin(n, p, k + 1) > 0.02 ? k + 1 : k - 1;
      return mitSaeulen(sz.text(n, p), n, p, [sGenau(n, p, k), sGenau(n, p, k2, 'zweite')], { gleich: [k], zweite: [k2] });
    }
    // schwer: wahrscheinlichste Anzahl und genau k Nieten
    const werte = reihe(0, n).map((k) => bin(n, p, k));
    const modus = werte.indexOf(Math.max(...werte));
    const eindeutig = werte.filter((v) => Math.abs(v - werte[modus]) < 1e-12).length === 1;
    const k = Math.max(1, Math.min(n - 1, n - mu + zufall(-1, 1)));
    const nieten = sGenau(n, p, n - k, 'nieten');
    nieten.titel = `Genau ${k} Nieten`;
    nieten.frage = `Ein Versuch ohne Treffer heißt Niete. Wie wahrscheinlich sind genau ${k} Nieten (vier Nachkommastellen)?`;
    nieten.eingabe.felder[0].label = 'P \\approx';
    nieten.tipps = [`${k} Nieten bei ${n} Versuchen: Wie viele Treffer sind das?`, `Berechne \\(P(X = ${n} - ${k})\\).`];
    nieten._falsch = [{ werte: [bin(n, p, k)], hinweis: `Das ist \\(P(X = ${k})\\), also ${k} Treffer. Gefragt sind ${k} Nieten.` }];
    nieten.loesung = `\\(P(X = ${n - k}) = ${formelTex(n, p, n - k)} ${gl(bin(n, p, n - k))}\\)`;
    const s = [nieten];
    if (eindeutig) {
      s.push(zahl({ id: 'modus', titel: 'Wahrscheinlichste Anzahl', frage: 'Welche Trefferzahl \\(k\\) ist am wahrscheinlichsten, und wie groß ist \\(P(X = k)\\) (vier Nachkommastellen)?', felder: [{ label: 'k =', soll: modus }, { label: 'P(X = k) \\approx', soll: bin(n, p, modus) }], tol: 1.01e-4, tipps: ['Der größte Wert liegt in der Nähe des Erwartungswerts \\(n \\cdot p\\).', `Vergleiche \\(P(X = k)\\) für die ganzen Zahlen rund um \\(${zt(n * p, 2)}\\).`], falsch: modus - 1 >= 0 ? [[[modus - 1, bin(n, p, modus - 1)], 'Prüfe auch den nächsten Wert, er ist noch wahrscheinlicher.'], [[modus + 1, bin(n, p, modus + 1)], 'Prüfe auch den vorherigen Wert, er ist noch wahrscheinlicher.']] : [], loesung: `\\(k = ${modus}\\) mit \\(P(X = ${modus}) ${gl(bin(n, p, modus))}\\)` }));
    } else s.push(sGenau(n, p, mu));
    return mitSaeulen(sz.text(n, p), n, p, s, { nieten: [n - k], modus: [modus], gleich: [mu] });
  },

  kumuliert(stufe) {
    if (stufe === 'leicht') {
      const { sz, p } = szeneMit((s) => s.p.some((x) => x >= 0.1 && x <= 0.5));
      const n = zufall(4, 7), k = wahl([1, 1, 2]);
      return mitSaeulen(sz.text(n, p), n, p, [sGenau(n, p, 0, 'null'), sBereich({ n, p, a: 0, b: k, id: 'hoechstens', titel: `Höchstens ${k}`, ereignis: `P(X \\le ${k})` })], { null: [0], hoechstens: reihe(0, k) });
    }
    const { sz, n, p } = szeneMit();
    const mu = Math.round(n * p);
    if (stufe === 'mittel') {
      const kl = Math.max(1, Math.min(n - 1, mu + zufall(-2, 1))), kg = Math.max(2, Math.min(n, mu + zufall(-1, 2)));
      return mitSaeulen(sz.text(n, p), n, p, [
        sBereich({ n, p, a: 0, b: kl, id: 'hoechstens', titel: `Höchstens ${kl}`, ereignis: `P(X \\le ${kl})` }),
        sBereich({ n, p, a: kg, b: n, id: 'mindestens', titel: `Mindestens ${kg}`, ereignis: `P(X \\ge ${kg})` }),
      ], { hoechstens: reihe(0, kl), mindestens: reihe(kg, n) });
    }
    const kw = Math.max(2, Math.min(n - 1, mu + zufall(0, 1))), km = Math.max(1, Math.min(n - 2, mu + zufall(-1, 1)));
    return mitSaeulen(sz.text(n, p), n, p, [
      sBereich({ n, p, a: 0, b: kw - 1, id: 'weniger', titel: `Weniger als ${kw}`, ereignis: 'P(A)', frage: `\\(A\\): „weniger als ${kw} ${sz.erfolg}“. Berechne \\(P(A)\\) (vier Nachkommastellen).` }),
      sBereich({ n, p, a: km + 1, b: n, id: 'mehr', titel: `Mehr als ${km}`, ereignis: 'P(B)', frage: `\\(B\\): „mehr als ${km} ${sz.erfolg}“. Berechne \\(P(B)\\) (vier Nachkommastellen).` }),
    ], { weniger: reihe(0, kw - 1), mehr: reihe(km + 1, n) });
  },

  zwischen(stufe) {
    if (stufe === 'leicht') {
      const { sz, p } = szeneMit((s) => s.p.some((x) => x >= 0.2));
      const n = zufall(5, 8), a = Math.max(1, Math.round(n * p) - 1), b = Math.min(n - 1, a + 1);
      return mitSaeulen(sz.text(n, p), n, p, [sGenau(n, p, a, 'erst'), sBereich({ n, p, a, b, id: 'zwischen', titel: `${a} oder ${b}`, ereignis: `P(${a} \\le X \\le ${b})` })], { erst: [a], zwischen: reihe(a, b) });
    }
    if (stufe === 'mittel') {
      const { sz, n, p } = szeneMit();
      const mu = Math.round(n * p);
      const a = Math.max(1, mu - zufall(1, 2)), b = Math.min(n - 1, Math.max(a + 3, mu + zufall(1, 2)));
      return mitSaeulen(sz.text(n, p), n, p, [
        sBereich({ n, p, a, b, id: 'zwischen', titel: 'Grenzen eingeschlossen', ereignis: `P(${a} \\le X \\le ${b})` }),
        sBereich({ n, p, a: a + 1, b: b - 1, id: 'offen', titel: 'Grenzen ausgeschlossen', ereignis: `P(${a} < X < ${b})` }),
      ], { zwischen: reihe(a, b), offen: reihe(a + 1, b - 1) });
    }
    // schwer: σ-Umgebung des Erwartungswerts
    let n, p, mu, s, a, b;
    const sz = wahl(SZENEN);
    p = wahl(sz.p); n = wahl([40, 50, 60, 80, 100]);
    mu = n * p; s = Math.sqrt(n * p * (1 - p)); a = Math.ceil(mu - s); b = Math.floor(mu + s);
    return mitSaeulen(sz.text(n, p), n, p, [
      sKenn(n, p),
      zahl({ id: 'grenzen', titel: 'σ-Umgebung', frage: 'Welche ganzen Zahlen liegen im Bereich \\([\\mu - \\sigma;\\ \\mu + \\sigma]\\)? Gib die kleinste und die größte an.', felder: [{ label: '\\text{von}', soll: a }, { label: '\\text{bis}', soll: b }], tol: 0, tipps: ['Berechne beide Grenzen und nimm nur ganze Zahlen, die innerhalb liegen.', `\\(\\mu - \\sigma ${gl(mu - s, 2)}\\) wird aufgerundet, \\(\\mu + \\sigma ${gl(mu + s, 2)}\\) abgerundet.`], falsch: [[[Math.round(mu - s), Math.round(mu + s)], 'Nicht kaufmännisch runden: Die Werte müssen innerhalb des Bereichs liegen.']], loesung: `von ${a} bis ${b}` }),
      sBereich({ n, p, a, b, id: 'zwischen', titel: 'Wahrscheinlichkeit der σ-Umgebung', ereignis: `P(${a} \\le X \\le ${b})` }),
    ], { zwischen: reihe(a, b) });
  },

  kenn(stufe) {
    if (stufe === 'leicht') {
      // glatte Standardabweichung
      const [n, p] = wahl([[100, 0.5], [400, 0.5], [100, 0.2], [100, 0.1], [400, 0.1], [225, 0.2], [64, 0.5], [900, 0.1], [625, 0.2], [144, 0.5]]);
      const mu = n * p, s = Math.sqrt(n * p * (1 - p));
      const mitte = zahl({ id: 'mu', titel: 'Erwartungswert', frage: 'Berechne \\(\\mu = E(X)\\).', felder: [{ label: '\\mu =', soll: mu }], tol: 1e-9, tipps: ['\\(\\mu = n \\cdot p\\)', `\\(${n} \\cdot ${zt(p)}\\)`], loesung: `\\(\\mu = ${n} \\cdot ${zt(p)} = ${zt(mu)}\\)` });
      const sig = zahl({ id: 'sigma', titel: 'Standardabweichung', frage: 'Berechne \\(\\sigma\\).', felder: [{ label: '\\sigma =', soll: s }], tipps: ['\\(\\sigma = \\sqrt{n \\cdot p \\cdot (1-p)}\\)', `\\(\\sqrt{${n} \\cdot ${zt(p)} \\cdot ${zt(1 - p)}}\\)`], falsch: [[s * s, 'Das ist die Varianz. Zieh noch die Wurzel.'], [Math.sqrt(mu), 'Unter der Wurzel fehlt der Faktor \\((1-p)\\).']], loesung: `\\(\\sigma = \\sqrt{${n} \\cdot ${zt(p)} \\cdot ${zt(1 - p)}} = \\sqrt{${zt(s * s)}} = ${zt(s)}\\)` });
      return folge({ text: `\\(X\\) ist binomialverteilt mit \\(n = ${n}\\) und \\(p = ${zt(p)}\\).`, schritte: [mitte, sig] });
    }
    if (stufe === 'mittel') {
      const { sz, n, p } = szeneMit();
      const mu = n * p, s = Math.sqrt(n * p * (1 - p));
      const ueber = Math.ceil(mu - 1e-9) + (Math.abs(mu - Math.round(mu)) < 1e-9 ? 1 : 0);
      return mitSaeulen(sz.text(n, p), n, p, [sKenn(n, p), sBereich({ n, p, a: ueber, b: n, id: 'ueber', titel: 'Über dem Erwartungswert', ereignis: `P(X > ${zt(mu, 2)})`, frage: `Wie wahrscheinlich ist \\(X\\) größer als der Erwartungswert (vier Nachkommastellen)?` })], { ueber: reihe(ueber, n) });
    }
    // schwer: rückwärts aus μ und σ
    const [n, p] = wahl([[50, 0.2], [100, 0.2], [80, 0.25], [48, 0.25], [150, 0.4], [96, 0.25], [200, 0.1], [75, 0.4], [180, 0.5], [72, 0.5], [120, 0.3], [60, 0.6], [250, 0.6], [90, 0.8]]);
    const mu = n * p, v = n * p * (1 - p);
    return folge({ text: `Eine binomialverteilte Zufallsgröße \\(X\\) hat den Erwartungswert \\(\\mu = ${zt(mu)}\\) und die Varianz \\(\\sigma^2 = ${zt(v)}\\).`, schritte: [
      zahl({ id: 'p', titel: 'Trefferwahrscheinlichkeit', frage: 'Bestimme \\(p\\).', felder: [{ label: 'p =', soll: p }], tol: 1e-6, tipps: ['Es gilt \\(\\mu = n p\\) und \\(\\sigma^2 = n p (1-p)\\). Teile die beiden Gleichungen.', `\\(1 - p = \\dfrac{\\sigma^2}{\\mu} = \\dfrac{${zt(v)}}{${zt(mu)}}\\)`], falsch: [[1 - p, 'Das ist \\(1 - p\\).']], loesung: `\\(1 - p = \\frac{\\sigma^2}{\\mu} = ${zt(1 - p)} \\Rightarrow p = ${zt(p)}\\)` }),
      zahl({ id: 'n', titel: 'Kettenlänge', frage: 'Bestimme \\(n\\).', felder: [{ label: 'n =', soll: n }], tol: 1e-6, tipps: ['\\(\\mu = n \\cdot p\\) nach \\(n\\) auflösen.', `\\(n = \\dfrac{${zt(mu)}}{p}\\)`], loesung: `\\(n = \\frac{\\mu}{p} = \\frac{${zt(mu)}}{${zt(p)}} = ${n}\\)` }),
    ] });
  },

  mindestn(stufe) {
    const sz = wahl(stufe === 'leicht' ? SZENEN.filter((s) => s.p[0] >= 0.15) : SZENEN);
    const p = stufe === 'leicht' ? wahl(sz.p.filter((x) => x >= 0.15)) : wahl(sz.p.filter((x) => x <= 0.5).concat(sz.p[0] > 0.5 ? sz.p : []));
    const q = 1 - p;
    const ziel = stufe === 'leicht' ? 0.9 : wahl([0.9, 0.95, 0.99]);
    const pz = prz(ziel);
    if (stufe !== 'schwer') {
      const nMin = Math.ceil(Math.log(1 - ziel) / Math.log(q));
      const n0 = Math.max(2, Math.min(6, nMin - zufall(1, 3)));
      const erst = stufe === 'leicht'
        ? wkt({ id: 'probe', titel: 'Zum Ausprobieren', frage: `Wie wahrscheinlich ist bei \\(n = ${n0}\\) Versuchen mindestens ein Treffer (vier Nachkommastellen)?`, label: 'P(X \\ge 1) \\approx', soll: 1 - q ** n0, tipps: ['Gegenereignis: gar kein Treffer.', `\\(P(X \\ge 1) = 1 - ${klam(qTex(p))}^{${n0}}\\)`], falsch: [[q ** n0, 'Das ist „kein Treffer“. Zieh es noch von 1 ab.'], [bin(n0, p, 1), 'Das ist „genau ein Treffer“.']], loesung: `\\(1 - ${klam(qTex(p))}^{${n0}} ${gl(1 - q ** n0)}\\)` })
        : auswahlSchritt({ id: 'ansatz', titel: 'Ansatz', frage: 'Mit welcher Ungleichung findest du die kleinste Anzahl \\(n\\)?', optionen: [{ id: 'r', text: `\\(1 - ${klam(qTex(p))}^n \\ge ${zt(ziel)}\\)` }, { id: 'p', text: `\\(1 - ${klam(pTex(p))}^n \\ge ${zt(ziel)}\\)` }, { id: 'o', text: `\\(${klam(qTex(p))}^n \\ge ${zt(ziel)}\\)` }].filter((o) => o.id !== 'p' || Math.abs(p - q) > 1e-9).sort(() => Math.random() - 0.5), soll: 'r', tipps: ['Gegenereignis von „mindestens ein Treffer“ ist „kein Treffer“.', `Kein Treffer in \\(n\\) Versuchen: \\(${klam(qTex(p))}^n\\).`], hinweise: { p: 'In die Potenz gehört die Wahrscheinlichkeit für „kein Treffer“, also \\(1-p\\).', o: 'Das wäre die Wahrscheinlichkeit für „kein Treffer“. Verlangt ist mindestens ein Treffer.' }, loesung: `\\(1 - ${klam(qTex(p))}^n \\ge ${zt(ziel)}\\)` });
      const n = zahl({ id: 'mindestN', titel: 'Mindestens wie oft?', frage: `${sz.oft}, um mit mindestens ${pz} Wahrscheinlichkeit mindestens ${sz.ein}?`, felder: [{ label: 'n =', soll: nMin }], tol: 0,
        tipps: [`Löse \\(1 - ${klam(qTex(p))}^n \\ge ${zt(ziel)}\\).`, `\\(${klam(qTex(p))}^n \\le ${zt(1 - ziel)}\\). Logarithmiere und drehe das Zeichen um, wenn du durch \\(\\ln ${qTex(p)} < 0\\) teilst.`],
        falsch: [[nMin - 1, 'Runde auf: Mit dieser Anzahl wird die Grenze noch nicht erreicht.'], [nMin + 1, 'Das reicht, aber es geht auch mit einem Versuch weniger.'], [Math.ceil(Math.log(1 - ziel) / Math.log(p)), 'Du hast mit \\(p\\) statt mit \\(1-p\\) gerechnet.']],
        loesung: `\\(n \\ge \\dfrac{\\ln ${zt(1 - ziel)}}{\\ln ${qTex(p)}} \\approx ${zt(Math.log(1 - ziel) / Math.log(q), 2)}\\), also \\(n = ${nMin}\\)` });
      return folge({ text: sz.allg(p), schritte: [erst, n] });
    }
    const k = wahl([2, 2, 3]);
    let nMin = k;
    while (1 - kum(nMin, p, k - 1) < ziel && nMin < 2000) nMin++;
    const n0 = Math.max(k + 1, Math.round((nMin * 2) / 3));
    const w1 = 1 - kum(nMin, p, k - 1), w2 = 1 - kum(nMin - 1, p, k - 1);
    return folge({ text: sz.allg(p), schritte: [
      sBereich({ n: n0, p, a: k, b: n0, id: 'probe', titel: 'Zum Ausprobieren', ereignis: `P(X \\ge ${k})`, frage: `\\(X\\) zählt die Treffer bei \\(n = ${n0}\\) Versuchen. Berechne \\(P(X \\ge ${k})\\) (vier Nachkommastellen).` }),
      zahl({ id: 'mindestN', titel: `Mindestens ${k} Treffer`, frage: `Wie viele Versuche braucht man mindestens, damit mit mindestens ${pz} Wahrscheinlichkeit mindestens ${k} Treffer dabei sind?`, felder: [{ label: 'n =', soll: nMin }], tol: 0,
        tipps: [`\\(P(X \\ge ${k}) = 1 - P(X \\le ${k - 1}) \\ge ${zt(ziel)}\\). Nach \\(n\\) auflösen geht hier nicht: probiere am Taschenrechner.`, `Vergrößere \\(n\\) von ${n0} aus, bis \\(P(X \\le ${k - 1}) \\le ${zt(1 - ziel)}\\) ist.`],
        falsch: [[nMin - 1, 'Mit dieser Anzahl liegt die Wahrscheinlichkeit noch knapp darunter.'], [nMin + 1, 'Das reicht, aber es geht auch mit einem Versuch weniger.']],
        loesung: `\\(n = ${nMin}\\): \\(P(X \\ge ${k}) ${gl(w1)}\\), bei \\(n = ${nMin - 1}\\) nur \\(${zt(w2)}\\).` }),
    ] });
  },

  histogramm(stufe) {
    const komma = (v) => zk(v, 2);
    const ungefaehr = (wert, abstand) => {
      // drei klar unterscheidbare Näherungswerte
      const r = +wert.toFixed(2);
      const kand = [r - 2 * abstand, r - abstand, r + abstand, r + 2 * abstand].filter((v) => v > 0.005 && v < 0.995).sort(() => Math.random() - 0.5).slice(0, 2);
      return [r, ...kand].sort((a, b) => a - b).map((v) => ({ id: komma(v), text: `etwa ${komma(v)}` }));
    };
    const bild = (a, n, p, markiert = []) => ({ ...a, balken: { werte: reihe(0, n).map((k) => bin(n, p, k)), markiert, alleFarbig: !markiert.length } });
    const modusVon = (n, p) => { const v = reihe(0, n).map((k) => bin(n, p, k)); return v.indexOf(Math.max(...v)); };
    const sModus = (n, p) => { const m = modusVon(n, p); return zahl({ id: 'hmodus', titel: 'Höchste Säule', frage: 'Welche Trefferzahl ist am wahrscheinlichsten?', felder: [{ label: 'k =', soll: m }], tol: 0, tipps: ['Suche die höchste Säule.', 'Lies unter der höchsten Säule den Wert \\(k\\) ab.'], loesung: `\\(k = ${m}\\)` }); };
    if (stufe === 'leicht') {
      // p so, dass es genau eine höchste Säule gibt
      const n = wahl([6, 8, 10]), p = wahl([0.3, 0.4, 0.5, 0.6, 0.7]), m = modusVon(n, p), w = bin(n, p, m);
      return bild(folge({ text: `Das Säulendiagramm zeigt eine Binomialverteilung mit \\(n = ${n}\\).`, schritte: [sModus(n, p),
        auswahlSchritt({ id: 'hwert', titel: 'Säulenhöhe ablesen', frage: `Wie groß ist \\(P(X = ${m})\\) ungefähr?`, optionen: ungefaehr(w, 0.1), soll: komma(+w.toFixed(2)), tipps: ['Die Höhe der Säule ist die Wahrscheinlichkeit.', 'Geh von der Säulenspitze waagerecht nach links zur Skala.'], loesung: `\\(P(X = ${m}) \\approx ${zt(w, 2)}\\)` })] }), n, p);
    }
    if (stufe === 'mittel') {
      const n = wahl([10, 12, 20]), p = wahl([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), m = modusVon(n, p);
      const a = Math.max(0, m - 1), b = Math.min(n, m + 1), w = kum(n, p, b) - kum(n, p, a - 1);
      const ps = [p - 0.3, p, p + 0.3].map((v) => +v.toFixed(1));
      const opts = (p - 0.3 > 0.05 && p + 0.3 < 0.95 ? ps : p < 0.5 ? [p, p + 0.3, p + 0.6] : [p - 0.6, p - 0.3, p]).map((v) => +v.toFixed(1));
      return bild(folge({ text: `Das Säulendiagramm zeigt eine Binomialverteilung mit \\(n = ${n}\\). Die Trefferwahrscheinlichkeit \\(p\\) ist unbekannt.`, schritte: [
        auswahlSchritt({ id: 'hsumme', titel: 'Säulen addieren', frage: `Wie groß ist \\(P(${a} \\le X \\le ${b})\\) ungefähr?`, optionen: ungefaehr(w, 0.18), soll: komma(+w.toFixed(2)), tipps: ['Addiere die Höhen der passenden Säulen.', `Gefragt sind die Säulen ${a} bis ${b}.`], loesung: `\\(P(${a} \\le X \\le ${b}) \\approx ${zt(w, 2)}\\)` }),
        auswahlSchritt({ id: 'hp', titel: 'Welches p?', frage: 'Welche Trefferwahrscheinlichkeit passt zum Diagramm?', optionen: opts.map((v) => ({ id: String(v), text: `\\(p = ${zt(v)}\\)` })), soll: String(p), tipps: ['Die höchste Säule liegt nahe beim Erwartungswert \\(\\mu = n \\cdot p\\).', `Die höchste Säule liegt bei \\(k = ${m}\\). Also ist \\(p \\approx \\frac{${m}}{${n}}\\).`], loesung: `\\(p = ${zt(p)}\\), denn \\(\\mu = ${n} \\cdot ${zt(p)} = ${zt(n * p)}\\)` }),
      ] }), n, p);
    }
    const n = wahl([20, 30, 40]), p = wahl([0.2, 0.25, 0.3, 0.7, 0.75, 0.8]);
    const andere = [[n, +(1 - p).toFixed(2)], [n, 0.5]];
    const opts = [[n, p], ...andere].sort(() => Math.random() - 0.5).map(([m, q]) => ({ id: `${m}/${q}`, text: `\\(B(${m};\\ ${zt(q)})\\)` }));
    return bild(folge({ text: 'Das Säulendiagramm zeigt eine Binomialverteilung.', schritte: [
      auswahlSchritt({ id: 'hwelche', titel: 'Verteilung erkennen', frage: 'Zu welcher Verteilung gehört das Diagramm?', optionen: opts, soll: `${n}/${p}`, tipps: ['Achte darauf, wo die höchste Säule liegt.', 'Vergleiche die Lage des höchsten Werts mit \\(\\mu = n \\cdot p\\).'], loesung: `\\(B(${n};\\ ${zt(p)})\\), denn \\(\\mu = ${zt(n * p)}\\)` }),
      auswahlSchritt({ id: 'hspiegel', titel: 'Parameter ändern', frage: `Wie sieht das Diagramm aus, wenn man \\(p\\) durch \\(1 - p = ${zt(1 - p)}\\) ersetzt und \\(n\\) gleich lässt?`, optionen: [{ id: 'sp', text: 'gespiegelt an der Mitte \\(k = \\frac{n}{2}\\)' }, { id: 'gl', text: 'unverändert' }, { id: 'br', text: 'deutlich breiter, gleiche Mitte' }], soll: 'sp', tipps: ['Aus Treffern werden Nieten.', '\\(P_{1-p}(X = k) = P_p(X = n - k)\\)'], hinweise: { br: 'Die Breite hängt von \\(\\sigma = \\sqrt{n p (1-p)}\\) ab. Dieser Wert bleibt gleich.', gl: 'Der Erwartungswert \\(n \\cdot p\\) ändert sich, also auch die Lage.' }, loesung: 'Es wird an der Mitte gespiegelt: \\(P_{1-p}(X = k) = P_p(X = n-k)\\).' }),
    ] }), n, p);
  },
};

export const arten = [
  { id: 'genau', titel: 'Genau k Treffer' },
  { id: 'kumuliert', titel: 'Höchstens und mindestens' },
  { id: 'zwischen', titel: 'Zwischen zwei Werten' },
  { id: 'kenn', titel: 'Erwartungswert und Standardabweichung' },
  { id: 'mindestn', titel: 'Mindestanzahl n' },
  { id: 'histogramm', titel: 'Histogramm lesen' },
];
export function neueAufgabe(stufe, art) {
  return (ART[art] || ART[wahl(Object.keys(ART))])(stufe);
}
