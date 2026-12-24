// Trainer: Bruch ↔ Dezimalzahl ↔ Prozent, periodische Dezimalbrüche, Vergleichen
import { B, bt, gem, d, dt, ggt, teil, textTeil, wahlTeil, baue, wahl, zufall, mischen } from '../bruchrechnen/teile.js';

export const titel = 'Bruch ↔ Dezimalzahl';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'bruchdez', titel: 'Bruch in Dezimalzahl' },
  { id: 'dezbruch', titel: 'Dezimalzahl in Bruch' },
  { id: 'prozent', titel: 'Prozentschreibweise' },
  { id: 'vergleichen', titel: 'Vergleichen und ordnen' },
  { id: 'periode', titel: 'Periodische Dezimalbrüche' },
];

const teilerfremd = (n) => { let z; do z = zufall(1, n - 1); while (ggt(z, n) > 1); return z; };
const rund6 = (v) => +v.toFixed(6);

// Dezimalschreibweise eines Bruchs: { ganz, vor, per }
export function periode(z, n) {
  const ganz = Math.floor(z / n); let r = z % n;
  const gesehen = new Map(); let ziffern = '';
  while (r && !gesehen.has(r)) { gesehen.set(r, ziffern.length); r *= 10; ziffern += Math.floor(r / n); r %= n; }
  if (!r) return { ganz, vor: ziffern, per: '' };
  return { ganz, vor: ziffern.slice(0, gesehen.get(r)), per: ziffern.slice(gesehen.get(r)) };
}
const perTex = ({ ganz, vor, per }) => `${ganz}${vor || per ? `{,}${vor}${per ? `\\overline{${per}}` : ''}` : ''}`;
const perText = ({ ganz, vor, per }) => `${ganz}${vor || per ? `,${vor}${per ? `(${per})` : ''}` : ''}`;

// ---------- Bruch → Dezimalzahl ----------
const zuDez = (z, n, tipps) => teil({ titel: 'Als Dezimalzahl', frage: 'Schreibe als Dezimalzahl.', tex: bt(z, n), soll: rund6(z / n), form: 'dez', tipps, loesung: loesungDez(z, n) });
function loesungDez(z, n) {
  const g = ggt(z, n), a = z / g, b = n / g;
  const h = [10, 100, 1000, 10000].find((x) => x % b === 0);
  const kurz = g > 1 ? ` = ${bt(a, b)}` : '';
  if (!h) return `${bt(z, n)} = ${d(z / n)}`;
  return `${bt(z, n)}${kurz}${b !== h ? ` = \\frac{${d(a * (h / b))}}{${d(h)}}` : ''} = ${d(z / n)}`;
}
const ERW = ['Kannst du den Bruch auf Zehntel, Hundertstel oder Tausendstel erweitern?', 'Geht das nicht direkt, teile Zähler durch Nenner.'];

// ---------- Dezimalzahl → Bruch ----------
const zuBruch = (v, stellen) => {
  const h = 10 ** stellen, z = Math.round(v * h), r = B(z, h);
  return teil({ titel: 'Als Bruch', frage: `Schreibe \\(${d(v)}\\) als vollständig gekürzten Bruch.`, label: '=', soll: r, form: 'bruch',
    tipps: [`Die Zahl hat ${stellen} Nachkommastelle${stellen > 1 ? 'n' : ''}. Welcher Nenner passt dazu?`, `Schreibe sie mit dem Nenner \\(${d(h)}\\) und kürze dann.`],
    loesung: `${d(v)} = ${bt(z, h)}${r.n !== h ? ` = ${r.tex()}` : ''}` });
};

// ---------- Prozent ----------
const zuProzent = (z, n) => teil({ titel: 'In Prozent', frage: `Wie viel Prozent sind \\(${bt(z, n)}\\)?`, einheit: '\\,\\%', soll: rund6((100 * z) / n), form: 'dez',
  tipps: ['Prozent heißt Hundertstel.', [20, 25, 50, 4, 5, 10, 2].includes(n) ? `Erweitere auf den Nenner 100.` : 'Schreibe den Bruch zuerst als Dezimalzahl und verschiebe das Komma um zwei Stellen.'],
  loesung: `${bt(z, n)} = ${d(z / n)} = ${d((100 * z) / n)}\\,\\%` });
const prozentDez = (p) => teil({ titel: 'Als Dezimalzahl', frage: `Schreibe \\(${d(p)}\\,\\%\\) als Dezimalzahl.`, soll: rund6(p / 100), form: 'dez', tipps: ['Prozent heißt „von Hundert“: teile durch 100.'], loesung: `${d(p)}\\,\\% = ${d(p / 100)}`, falsch: [{ wert: p / 10, hinweis: 'Teile durch 100, das Komma wandert zwei Stellen.' }] });
const prozentBruch = (p) => {
  const r = B(Math.round(p * 10), 1000);
  return teil({ titel: 'Als Bruch', frage: `Schreibe \\(${d(p)}\\,\\%\\) als vollständig gekürzten Bruch.`, soll: r, form: 'bruch', tipps: ['Prozent heißt Hundertstel. Schreibe zuerst als Bruch mit Nenner 100.', Number.isInteger(p) ? 'Kürze den Bruch.' : 'Erweitere mit 10, damit kein Komma mehr im Zähler steht.'], loesung: `${d(p)}\\,\\% = ${Number.isInteger(p) ? bt(p, 100) : bt(Math.round(p * 10), 1000)} = ${r.tex()}` });
};
const anteilProzent = () => {
  const n = wahl([4, 5, 8, 20, 25, 40]), z = teilerfremd(n), k = wahl([2, 3, 6]);
  const [was, wer] = wahl([['Lose', 'Gewinne'], ['Kinder', 'Linkshänder'], ['Schüsse aufs Tor', 'Treffer'], ['Plätze im Bus', 'besetzt']]);
  return teil({ titel: 'Anteil in Prozent', frage: wer === 'besetzt' ? `Von ${n * k} ${was}n sind ${z * k} besetzt. Wie viel Prozent sind das?` : `Von ${n * k} ${was === 'Schüsse aufs Tor' ? 'Schüssen aufs Tor' : was === 'Lose' ? 'Losen' : 'Kindern'} sind ${z * k} ${wer}. Wie viel Prozent sind das?`, einheit: '\\,\\%', soll: rund6((100 * z) / n), form: 'dez',
    tipps: ['Schreibe den Anteil als Bruch und kürze.', 'Wandle den gekürzten Bruch in eine Dezimalzahl um, dann in Prozent.'], loesung: `${bt(z * k, n * k)} = ${bt(z, n)} = ${d((100 * z) / n)}\\,\\%` });
};

// ---------- Periodische Dezimalbrüche ----------
const HILFE_PER = 'Schreibe die Periode in Klammern: 0,(3) bedeutet 0,333…';
function periodenTeil(z, n) {
  const p = periode(z, n), muster = perText(p), wert = z / n;
  const tipps = ['Teile schriftlich, Zähler durch Nenner.', 'Sobald sich ein Rest wiederholt, wiederholen sich auch die Ziffern.'];
  return textTeil({ titel: 'Periode', frage: `Schreibe \\(${bt(z, n)}\\) als periodische Dezimalzahl. ${HILFE_PER}`, antwort: muster, platzhalter: 'z. B. 0,1(6)', tipps,
    loesung: `\\(${bt(z, n)} = ${perTex(p)}\\)`,
    pruefe: (roh) => {
      const s = roh.replace(/\s/g, '').replace(/\./g, ',');
      if (s === muster) return true;
      const m = s.match(/^(\d+),(\d*)\((\d+)\)$/);
      if (!m) return /\(|\)/.test(s) ? 'So kann ich die Zahl nicht lesen. Beispiel: 0,1(6).' : `Die Zahl hat eine Periode. ${HILFE_PER}`;
      const [, g, vor, per] = m;
      const x = +g + (vor ? +vor / 10 ** vor.length : 0) + +per / (10 ** per.length - 1) / 10 ** vor.length;
      if (Math.abs(x - wert) < 1e-10) return 'Der Wert stimmt. Schreibe die Periode so kurz wie möglich und beginne sie so früh wie möglich.';
      return tipps[0];
    } });
}
const perBruch = (z, n) => periodenTeil(z, n);
const artVon = () => {
  const n = wahl([3, 4, 6, 7, 8, 9, 11, 12, 15, 20, 25, 40]), z = teilerfremd(n), p = periode(z, n);
  return wahlTeil({ titel: 'Abbrechend oder periodisch?', frage: `Ist die Dezimalzahl von \\(${bt(z, n)}\\) abbrechend oder periodisch?`, optionen: [['a', 'abbrechend'], ['p', 'periodisch']], soll: p.per ? 'p' : 'a',
    tipps: ['Zerlege den gekürzten Nenner in Primfaktoren.', 'Enthält er nur die Faktoren 2 und 5, bricht die Zahl ab.'], loesung: `\\(${bt(z, n)} = ${perTex(p)}\\), also ${p.per ? 'periodisch' : 'abbrechend'}.` });
};
const perZurueck = () => {
  const n = wahl([9, 99]), z = n === 9 ? wahl([1, 2, 4, 5, 7, 8, 3, 6]) : wahl([12, 27, 36, 45, 54, 63, 72, 81, 15, 7]);
  const r = B(z, n), p = periode(z, n);
  return teil({ titel: 'Zurück zum Bruch', frage: `Schreibe \\(${perTex(p)}\\) als vollständig gekürzten Bruch.`, soll: r, form: 'bruch',
    tipps: ['Denke an \\(\\tfrac{1}{9} = 0{,}\\overline{1}\\) und \\(\\tfrac{1}{99} = 0{,}\\overline{01}\\).', `Die Periode hat ${p.per.length} Ziffer${p.per.length > 1 ? 'n' : ''}, der Nenner ist \\(${n}\\). Dann kürzen.`], loesung: `${perTex(p)} = ${bt(z, n)}${r.n !== n ? ` = ${r.tex()}` : ''}` });
};

// ---------- Vergleichen ----------
const ZEICHEN = [['<', '\\(<\\)'], ['=', '\\(=\\)'], ['>', '\\(>\\)']];
const vgl = (a, b, tipps, weg) => {
  const s = Math.abs(a.wert - b.wert) < 1e-12 ? '=' : a.wert < b.wert ? '<' : '>';
  return wahlTeil({ titel: 'Vergleichen', frage: `Welches Zeichen passt? \\(${a.t} \\;\\square\\; ${b.t}\\)`, optionen: ZEICHEN, soll: s, tipps, loesung: `\\(${weg ? `${weg}, also ` : ''}${a.t} ${s} ${b.t}\\)` });
};
const vglEinfach = () => {
  const [z, n] = wahl([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10]]);
  const w = rund6(z / n + wahl([-0.1, -0.05, 0, 0, 0.05, 0.1]));
  return vgl({ t: bt(z, n), wert: z / n }, { t: d(w), wert: w }, ['Schreibe den Bruch als Dezimalzahl.'], `${bt(z, n)} = ${d(z / n)}`);
};
const vglPeriode = () => {
  const [z, n] = wahl([[1, 3], [2, 3], [1, 6], [5, 6], [1, 9], [4, 9], [2, 11], [5, 11]]), p = periode(z, n);
  const st = wahl([1, 2, 3]), w = +(wahl([Math.floor, Math.ceil])((z / n) * 10 ** st) / 10 ** st).toFixed(st);
  return vgl({ t: perTex(p), wert: z / n }, { t: d(w), wert: w }, ['Schreibe bei der periodischen Zahl mehr Stellen aus.', 'Vergleiche dann Stelle für Stelle.'], `${perTex(p)} = ${d(+(z / n).toFixed(5)).slice(0, -1)}\\ldots`);
};
const reihe = (zahlen, tipps) => {
  const sort = [...zahlen].sort((a, b) => a.wert - b.wert);
  const k = (l) => `\\(${l.map((x) => x.t).join(' < ')}\\)`;
  const [a, b, c] = sort;
  return wahlTeil({ titel: 'Ordnen', frage: `Ordne der Größe nach: \\(${zahlen.map((x) => x.t).join(';\\ ')}\\). Welche Kette stimmt?`, optionen: [[a, b, c], [a, c, b], [b, a, c], [c, b, a]].map((l, i) => [String(i), k(l)]), soll: '0', mischeln: true, tipps, loesung: `${k(sort)}` });
};
const groesste = () => {
  let l;
  do { l = mischen([[1, 2], [2, 5], [3, 4], [1, 5], [7, 10], [3, 5], [5, 8], [9, 20]]).slice(0, 2).map(([z, n]) => ({ t: bt(z, n), wert: z / n })); const w = zufall(15, 85) / 100; l.push({ t: d(w), wert: w }); } while (new Set(l.map((x) => x.wert)).size < 3);
  return reihe(mischen(l), ['Schreibe alle drei Zahlen als Dezimalzahlen.']);
};
const ordnenSchwer = () => {
  const [z, n] = wahl([[1, 3], [2, 3], [4, 9], [5, 6], [2, 11], [1, 6]]), p = periode(z, n);
  const st = 2, unten = Math.floor((z / n) * 100) / 100, proz = Math.ceil((z / n) * 100);
  return reihe(mischen([{ t: perTex(p), wert: z / n }, { t: d(unten), wert: unten }, { t: `${proz}\\,\\%`, wert: proz / 100 }]), ['Schreibe alles als Dezimalzahl mit drei Stellen nach dem Komma.', `\\(${perTex(p)} = ${(z / n).toFixed(st + 1).replace('.', '{,}')}\\ldots\\)`]);
};
const gemDez = () => {
  const n = wahl([4, 5, 8, 20, 25]), z = teilerfremd(n), g = zufall(1, 6), w = rund6(g + z / n);
  return teil({ titel: 'Gemischte Zahl', frage: 'Schreibe als Dezimalzahl.', tex: gem(g, z, n), soll: w, form: 'dez', tipps: ['Die Ganzen stehen vor dem Komma.', `Wandle nur \\(${bt(z, n)}\\) um.`], loesung: `${gem(g, z, n)} = ${g} + ${d(z / n)} = ${d(w)}`, falsch: [{ wert: rund6(z / n), hinweis: 'Die Ganzen gehören dazu.' }] });
};
const erstKuerzen = () => {
  const n = wahl([4, 5, 8, 20, 25]), z = teilerfremd(n), k = wahl([3, 6, 7, 9, 12]);
  return zuDez(z * k, n * k, ['Kürze zuerst, dann wird der Nenner freundlicher.', `Kürze mit \\(${k}\\).`]);
};

const V = {
  bruchdez: {
    leicht: [() => { const [z, n] = wahl([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]]); return zuDez(z, n, ERW); }, () => { const n = wahl([10, 100]), z = zufall(1, n - 1); return zuDez(z, n, ['Zehntel stehen eine Stelle, Hundertstel zwei Stellen nach dem Komma.']); }],
    mittel: [() => { const n = wahl([8, 20, 25, 40, 50]); return zuDez(teilerfremd(n), n, ERW); }, gemDez],
    schwer: [erstKuerzen, () => { const n = wahl([16, 125, 80]); return zuDez(teilerfremd(n), n, ['Teile schriftlich: Zähler durch Nenner.', `\\(${d(10000 / n)} \\cdot ${n} = 10\\,000\\)`]); }],
  },
  dezbruch: {
    leicht: [() => zuBruch(wahl([1, 3, 7, 9, 2, 4, 5, 6, 8]) / 10, 1), () => zuBruch(wahl([25, 75, 5, 15, 35, 45, 12, 4, 36]) / 100, 2)],
    mittel: [() => { let v; do v = zufall(2, 996); while (v % 10 === 0 || ggt(v, 1000) < 2); return zuBruch(v / 1000, 3); }, () => { let v; do v = zufall(105, 495); while (v % 100 === 0 || v % 5); return zuBruch(v / 100, 2); }],
    schwer: [
      () => { const a = wahl([1, 2, 3, 4, 6]) / 10, b = wahl([25, 15, 5, 35, 45]) / 100, r = B(Math.round((a + b) * 100), 100); return teil({ titel: 'Summe als Bruch', frage: `Berechne \\(${d(a)} + ${d(b)}\\) und gib das Ergebnis als gekürzten Bruch an.`, soll: r, form: 'bruch', tipps: ['Addiere zuerst die Dezimalzahlen: Komma unter Komma.', 'Schreibe das Ergebnis als Hundertstel und kürze.'], loesung: `${d(a + b)} = ${r.tex()}` }); },
      () => { const n = wahl([8, 20, 40, 25]), z = teilerfremd(n), v = z / n, k = wahl([2, 3]); return teil({ titel: 'Passender Zähler', frage: `Welche Zahl gehört in das Kästchen? \\(${d(v)} = ${bt('\\square', n * k)}\\)`, label: '\\square =', soll: z * k, form: 'zahl', tipps: ['Schreibe die Dezimalzahl zuerst als gekürzten Bruch.', `Erweitere dann auf den Nenner \\(${n * k}\\).`], loesung: `${d(v)} = ${bt(z, n)} = ${bt(z * k, n * k)}` }); },
      () => zuBruch(wahl([625, 875, 375, 1125, 2375, 45, 16]) / 1000, 3),
    ],
  },
  prozent: {
    leicht: [() => { const [z, n] = wahl([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 10], [3, 10], [7, 100], [23, 100]]); return zuProzent(z, n); }, () => prozentDez(wahl([5, 8, 12, 30, 45, 60, 75, 99, 1]))],
    mittel: [() => { const n = wahl([20, 25, 50, 8]); return zuProzent(teilerfremd(n), n); }, () => prozentBruch(wahl([5, 15, 20, 24, 35, 40, 60, 64, 80, 85]))],
    schwer: [() => prozentBruch(wahl([12.5, 37.5, 62.5, 87.5, 2.5, 150, 125])), anteilProzent],
  },
  vergleichen: {
    leicht: [vglEinfach, vglEinfach],
    mittel: [groesste, vglPeriode],
    schwer: [ordnenSchwer, vglPeriode],
  },
  periode: {
    leicht: [() => perBruch(wahl([1, 2]), 3), () => perBruch(wahl([1, 2, 4, 5, 7, 8]), 9), () => perBruch(zufall(1, 9), 11), artVon],
    mittel: [() => perBruch(wahl([1, 5]), 6), () => perBruch(wahl([1, 5, 7, 11]), 12), () => { const n = wahl([3, 9, 11]); return perBruch(n + teilerfremd(n), n); }, artVon],
    schwer: [() => perBruch(teilerfremd(15), 15), () => perBruch(teilerfremd(7), 7), () => { const n = wahl([18, 22, 24]); return perBruch(teilerfremd(n), n); }, perZurueck, perZurueck],
  },
};

export function neueAufgabe(stufe, art) {
  return baue(V, stufe, art, { n: 4, text: (a) => (a === 'vergleichen' ? 'Vergleiche und ordne.' : a === 'periode' ? 'Periodische und abbrechende Dezimalzahlen.' : 'Wandle um.') });
}
export const bruchdezimal = Object.assign(neueAufgabe, { arten });
