// Trainer: Zahlenfolgen
import { zufall, wahl, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Zahlenfolgen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const liste = (l) => `${l.join(';\\ ')};\\ \\ldots`;
const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const k = (v) => (v < 0 ? `(${v})` : String(v));
const zs = (id, titelS, frage, soll, tipps, loesung, label = '=') => zahlSchritt({ id, titel: titelS, frage, felder: [{ label, soll }], tipps, loesung });
const naechste = (werte, ab, tipps, loesung) => zahlSchritt({ id: 'n', titel: 'Nächste Glieder', frage: `Wie lauten das ${ab}. und ${ab + 1}. Glied?`, felder: [{ label: `a_{${ab}} =`, soll: werte[0] }, { label: `a_{${ab + 1}} =`, soll: werte[1] }], tipps, loesung });

// ---------- Fortsetzen ----------
const FORT = {
  leicht: () => {
    const minus = Math.random() < 0.3, d = minus ? -zufall(2, 6) : zufall(2, 9), a = minus ? zufall(30, 60) : zufall(1, 20), f = reihe(5, (i) => a + i * d);
    return folge({ text: 'Setze die Zahlenfolge fort.', tex: liste(f), schritte: [
      zs('d', 'Regel', 'Um wie viel ändert sich die Zahl von Glied zu Glied? (Mit Minus, wenn sie kleiner wird.)', d, ['Zweites Glied minus erstes Glied.'], `\\(${f[1]} - ${f[0]} = ${d}\\)`, 'd ='),
      naechste([a + 5 * d, a + 6 * d], 6, [d < 0 ? `Ziehe jedes Mal \\(${-d}\\) ab.` : `Addiere jedes Mal \\(${d}\\).`], `\\(a_6 = ${a + 5 * d}\\), \\(a_7 = ${a + 6 * d}\\)`),
    ] });
  },
  mittel: () => {
    if (Math.random() < 0.5) {
      const p = zufall(4, 9), q = zufall(1, p - 1), f = [zufall(2, 20)];
      for (let i = 1; i < 8; i++) f.push(f[i - 1] + (i % 2 ? p : -q));
      return folge({ text: 'Hier wechseln sich zwei Rechenschritte ab.', tex: liste(f.slice(0, 6)), schritte: [
        zahlSchritt({ id: 'd', titel: 'Regel', frage: 'Welche beiden Zahlen werden abwechselnd addiert und subtrahiert?', felder: [{ label: '\\text{plus}', soll: p }, { label: '\\text{minus}', soll: q }], tipps: ['Schreibe zwischen je zwei Glieder, wie sich die Zahl ändert.'], loesung: `immer abwechselnd \\(+${p}\\) und \\(-${q}\\)` }),
        naechste([f[6], f[7]], 7, ['Achte darauf, welcher Schritt gerade an der Reihe ist.'], `\\(a_7 = ${f[6]}\\), \\(a_8 = ${f[7]}\\)`),
      ] });
    }
    const q = wahl([2, 3, -2]), a = q === 2 ? zufall(3, 9) : zufall(1, 4), f = reihe(7, (i) => a * q ** i);
    return folge({ text: 'Setze die Zahlenfolge fort.', tex: liste(f.slice(0, 5)), schritte: [
      zs('d', 'Faktor', 'Mit welcher Zahl wird von Glied zu Glied malgenommen?', q, ['Teile das zweite Glied durch das erste.', 'Achte auf die Vorzeichen.'], `\\(${f[1]} : ${a} = ${q}\\)`, 'q ='),
      naechste([f[5], f[6]], 6, [`Nimm jedes Mal mit \\(${k(q)}\\) mal.`], `\\(a_6 = ${f[5]}\\), \\(a_7 = ${f[6]}\\)`),
    ] });
  },
  schwer: () => {
    if (Math.random() < 0.5) {
      const a = zufall(2, 15), d = zufall(3, 8), b = zufall(40, 90), e = zufall(2, 7);
      const f = reihe(10, (i) => (i % 2 ? b - ((i - 1) / 2) * e : a + (i / 2) * d));
      return folge({ text: 'In dieser Folge stecken zwei Folgen, die sich abwechseln.', tex: liste(f.slice(0, 8)), schritte: [
        zahlSchritt({ id: 'd', titel: 'Beide Regeln', frage: 'Um wie viel ändern sich die Glieder an den Stellen 1, 3, 5, …? Und an den Stellen 2, 4, 6, …? (Mit Vorzeichen.)', felder: [{ label: '\\text{ungerade:}', soll: d }, { label: '\\text{gerade:}', soll: -e }], tipps: ['Betrachte nur jedes zweite Glied.'], loesung: `\\(+${d}\\) und \\(-${e}\\)` }),
        naechste([f[8], f[9]], 9, ['Das 9. Glied gehört zur ersten Teilfolge, das 10. zur zweiten.'], `\\(a_9 = ${f[8]}\\), \\(a_{10} = ${f[9]}\\)`),
      ] });
    }
    const s = zufall(2, 15), p = zufall(1, 4), z = zufall(1, 3), f = [s];
    for (let i = 1; i < 8; i++) f.push(f[i - 1] + p + (i - 1) * z);
    const luecke = 3, zeig = f.slice(0, 7).map((v, i) => (i === luecke ? '\\square' : v));
    return folge({ text: 'Die Abstände wachsen gleichmäßig. Ein Glied fehlt.', tex: liste(zeig), schritte: [
      zs('l', 'Lücke', 'Welche Zahl gehört ins Kästchen?', f[luecke], ['Berechne die Abstände, die du kennst. Um wie viel wachsen sie?'], `Die Abstände sind \\(${reihe(6, (i) => p + i * z).join(', ')}\\). Also \\(${f[2]} + ${p + 2 * z} = ${f[3]}\\).`, '\\square ='),
      zs('n', 'Nächstes Glied', 'Wie heißt das 8. Glied?', f[7], ['Der nächste Abstand ist wieder etwas größer.'], `\\(${f[6]} + ${p + 6 * z} = ${f[7]}\\)`, 'a_8 ='),
    ] });
  },
};

// ---------- Bildungsgesetz ----------
const GESETZE = {
  arith: { text: 'Es wird immer dieselbe Zahl addiert.', f: () => { const a = zufall(2, 20), d = zufall(3, 12); return { f: reihe(6, (i) => a + i * d), l: (f) => `\\(${f[4]} + ${d} = ${f[5]}\\)` }; } },
  geo: { text: 'Es wird immer mit derselben Zahl multipliziert.', f: () => { const q = wahl([2, 3]), a = zufall(q === 2 ? 3 : 1, q === 2 ? 9 : 4); return { f: reihe(6, (i) => a * q ** i), l: (f) => `\\(${f[4]} \\cdot ${q} = ${f[5]}\\)` }; } },
  quad: { text: 'Es sind die Quadratzahlen nacheinander.', f: () => { const s = zufall(1, 6); return { f: reihe(6, (i) => (i + s) ** 2), l: (f) => `\\(${5 + s}^2 = ${f[5]}\\)` }; } },
  fib: { text: 'Jedes Glied ist die Summe der beiden vorigen.', f: () => { const f = [zufall(1, 5), zufall(3, 8)]; while (f.length < 6) f.push(f.at(-1) + f.at(-2)); return { f, l: (g) => `\\(${g[3]} + ${g[4]} = ${g[5]}\\)` }; } },
  wachs: { text: 'Der Abstand wird jedes Mal um 1 größer.', f: () => { const s = zufall(3, 20), p = zufall(2, 6), f = [s]; for (let i = 1; i < 6; i++) f.push(f[i - 1] + p + i - 1); return { f, l: (g) => `Abstand \\(${p + 4}\\): \\(${g[4]} + ${p + 4} = ${g[5]}\\)` }; } },
  doppelt: { text: 'Es wird immer verdoppelt und dann 1 addiert.', f: () => { const f = [zufall(2, 7)]; while (f.length < 6) f.push(2 * f.at(-1) + 1); return { f, l: (g) => `\\(2 \\cdot ${g[4]} + 1 = ${g[5]}\\)` }; } },
  minus: { text: 'Es wird immer verdoppelt und dann 1 subtrahiert.', f: () => { const f = [zufall(3, 8)]; while (f.length < 6) f.push(2 * f.at(-1) - 1); return { f, l: (g) => `\\(2 \\cdot ${g[4]} - 1 = ${g[5]}\\)` }; } },
  wechsel: { text: 'Es wird abwechselnd verdoppelt und 3 addiert.', f: () => { const f = [zufall(2, 9)]; while (f.length < 6) f.push(f.length % 2 ? f.at(-1) * 2 : f.at(-1) + 3); return { f, l: (g) => `\\(${g[4]} \\cdot 2 = ${g[5]}\\)` }; } },
};
const gesetz = (typen, pool) => () => {
  const typ = wahl(typen), { f, l } = GESETZE[typ].f();
  const opt = mischen([typ, ...mischen(pool.filter((x) => x !== typ)).slice(0, 3)]);
  return folge({ text: 'Finde das Bildungsgesetz.', tex: liste(f.slice(0, 5)), schritte: [
    auswahlSchritt({ id: 'a', titel: 'Bildungsgesetz', frage: 'Welche Regel passt zu <b>allen</b> Gliedern?', optionen: opt.map((id) => ({ id, text: GESETZE[id].text })), soll: typ, tipps: ['Prüfe die Regel an jedem Übergang, nicht nur am ersten.', 'Sieh dir die Abstände und die Faktoren an.'], loesung: GESETZE[typ].text }),
    zs('n', 'Nächstes Glied', 'Wie lautet das 6. Glied?', f[5], ['Wende die Regel auf das 5. Glied an.'], l(f), 'a_6 ='),
  ] });
};
const GES = {
  leicht: gesetz(['arith', 'geo', 'quad'], ['arith', 'geo', 'quad', 'fib']),
  mittel: gesetz(['quad', 'fib', 'wachs'], ['arith', 'geo', 'quad', 'fib', 'wachs']),
  schwer: gesetz(['doppelt', 'minus', 'wechsel'], ['doppelt', 'minus', 'wechsel', 'geo', 'wachs']),
};

// ---------- Arithmetische Folgen ----------
const FORMEL = 'a_n = a_1 + (n - 1) \\cdot d';
const ARI = {
  leicht: () => {
    const a = zufall(2, 12), d = zufall(2, 9), n = zufall(8, 12);
    return folge({ text: `Eine Folge beginnt mit \\(a_1 = ${a}\\). Von Glied zu Glied kommt immer \\(d = ${d}\\) dazu.`, schritte: [
      zs('a', '5. Glied', 'Berechne \\(a_5\\).', a + 4 * d, ['Vom 1. bis zum 5. Glied sind es 4 Schritte.'], `\\(a_5 = ${a} + 4 \\cdot ${d} = ${a + 4 * d}\\)`, 'a_5 ='),
      zs('b', `${n}. Glied`, `Berechne \\(a_{${n}}\\).`, a + (n - 1) * d, [`Wie viele Schritte sind es vom 1. bis zum ${n}. Glied?`], `\\(a_{${n}} = ${a} + ${n - 1} \\cdot ${d} = ${a + (n - 1) * d}\\)`, `a_{${n}} =`),
    ] });
  },
  mittel: () => {
    const a = zufall(1, 9), d = zufall(2, 6), n = zufall(15, 30), an = a + (n - 1) * d, a10 = a + 9 * d;
    return folge({ text: `Eine arithmetische Folge beginnt mit \\(a_1 = ${a}\\) und hat die Differenz \\(d = ${d}\\).`, tex: FORMEL, schritte: [
      zs('g', 'Glied berechnen', `Berechne \\(a_{${n}}\\).`, an, [`\\(a_{${n}} = ${a} + ${n - 1} \\cdot ${d}\\)`], `\\(a_{${n}} = ${a} + ${n - 1} \\cdot ${d} = ${an}\\)`, `a_{${n}} =`),
      zs('s', 'Summe der ersten 10 Glieder', 'Berechne die Summe \\(a_1 + a_2 + \\ldots + a_{10}\\).', 5 * (a + a10), ['Bestimme zuerst \\(a_{10}\\).', 'Gauß: Das erste und das letzte Glied, das zweite und das vorletzte, … ergeben immer dieselbe Summe.'], `\\(a_{10} = ${a10},\\quad S_{10} = 5 \\cdot (${a} + ${a10}) = ${5 * (a + a10)}\\)`, 'S_{10} ='),
    ] });
  },
  schwer: () => {
    const a = zufall(2, 15), d = zufall(3, 9), i = zufall(3, 4), j = i + zufall(3, 5), n = zufall(20, 40), g = wahl([20, 40, 50, 60, 100]);
    return folge({ text: `Von einer arithmetischen Folge kennst du \\(a_{${i}} = ${a + (i - 1) * d}\\) und \\(a_{${j}} = ${a + (j - 1) * d}\\).`, tex: FORMEL, schritte: [
      zs('d', 'Differenz', 'Wie groß ist \\(d\\)?', d, [`Wie viele Schritte liegen zwischen dem ${i}. und dem ${j}. Glied?`], `\\(d = (${a + (j - 1) * d} - ${a + (i - 1) * d}) : ${j - i} = ${d}\\)`, 'd ='),
      zs('a', 'Anfangsglied', 'Wie groß ist \\(a_1\\)?', a, [`Gehe von \\(a_{${i}}\\) rückwärts.`], `\\(a_1 = ${a + (i - 1) * d} - ${i - 1} \\cdot ${d} = ${a}\\)`, 'a_1 ='),
      zs('n', 'Welche Nummer?', `Das wievielte Glied ist \\(${a + (n - 1) * d}\\)?`, n, [`Wie oft muss man \\(${d}\\) zu \\(a_1\\) addieren?`, 'Die Nummer ist um 1 größer als die Anzahl der Schritte.'], `\\((${a + (n - 1) * d} - ${a}) : ${d} = ${n - 1}\\), also ist es das \\(${n}\\). Glied.`, 'n ='),
      zs('g', 'Gauß', `Berechne \\(1 + 2 + 3 + \\ldots + ${g}\\).`, (g * (g + 1)) / 2, ['Bilde Paare aus der ersten und der letzten Zahl.', `Jedes Paar hat die Summe \\(${g + 1}\\).`], `\\(${g / 2} \\cdot ${g + 1} = ${(g * (g + 1)) / 2}\\)`),
    ] });
  },
};

const ART = { fortsetzen: FORT, gesetz: GES, arithmetisch: ARI };
export const arten = [
  { id: 'fortsetzen', titel: 'Folge fortsetzen' },
  { id: 'gesetz', titel: 'Bildungsgesetz finden' },
  { id: 'arithmetisch', titel: 'Arithmetische Folgen' },
];
export function neueAufgabe(stufe = 'mittel', art) {
  if (!ART[art]) art = wahl(arten).id;
  return (ART[art][stufe] || ART[art].mittel)();
}
