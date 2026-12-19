// Trainer: Ganzrationale Funktionen – Grad, Verlauf im Unendlichen, Symmetrie, Vielfachheit von Nullstellen
import { wahl, zufall, nichtNull, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { polyTex, linf } from '../poly.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Ganzrationale Funktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const VERLAUF = [{ id: 'uo', text: 'von links unten nach rechts oben' }, { id: 'ou', text: 'von links oben nach rechts unten' }, { id: 'oo', text: 'links oben und rechts oben' }, { id: 'uu', text: 'links unten und rechts unten' }];
const SYM = [{ id: 'a', text: 'achsensymmetrisch zur y-Achse' }, { id: 'p', text: 'punktsymmetrisch zum Ursprung' }, { id: 'k', text: 'keine dieser Symmetrien' }];
const verlauf = (n, a) => (n % 2 ? (a > 0 ? 'uo' : 'ou') : a > 0 ? 'oo' : 'uu');
const tippV = 'Nur der Summand mit der höchsten Potenz zählt: Grad gerade → beide Enden gleich, ungerade → entgegengesetzt; das Vorzeichen des Leitkoeffizienten entscheidet rechts.';

export const arten = [
  { id: 'verlauf', titel: 'Grad, Verlauf, Symmetrie' },
  { id: 'nullstellen', titel: 'Berühren oder schneiden' },
];
export function neueAufgabe(stufe, aart) {
  ({ stufe } = artZweig(aart, { verlauf: 'leicht', nullstellen: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    const n = zufall(2, 5), a = nichtNull(-3, 3), art = wahl(['a', 'p', 'k']);
    const k = Array.from({ length: n + 1 }, (_, i) => { const e = n - i; if (i === 0) return a; if (art === 'a' && e % 2) return 0; if (art === 'p' && e % 2 === 0) return 0; return wahl([0, nichtNull(-6, 6)]); });
    if (art === 'k') { k[n] = nichtNull(-5, 5); k[n - 1] = nichtNull(-4, 4); if (n % 2 === 0) k[1] = k[1] || 1; }
    const ex = k.map((c, i) => (c ? n - i : null)).filter((e) => e !== null), sym = ex.every((e) => e % 2 === 0) ? 'a' : ex.every((e) => e % 2) ? 'p' : 'k';
    return folge({ text: 'Untersuche die Funktion.', tex: `f(x) = ${polyTex(k)}`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Grad und Leitkoeffizient', frage: 'Welchen Grad hat \\(f\\), und wie heißt der Leitkoeffizient?', felder: [{ label: 'Grad =', soll: n }, { label: 'a_n =', soll: a }], tipps: ['Grad: höchste Potenz von \\(x\\). Leitkoeffizient: die Zahl davor.', `Suche das \\(x\\) mit dem größten Exponenten – hier ganz vorne. Das Vorzeichen gehört zum Leitkoeffizienten.`],
        falsch: [{ werte: [n, -a], hinweis: 'Das Vorzeichen vor dem Summanden gehört zum Leitkoeffizienten.' }, { werte: [k.filter((c) => c).length, a], hinweis: 'Der Grad ist der höchste Exponent – nicht die Anzahl der Summanden.' }].filter((x) => x.werte[0] !== n || x.werte[1] !== a), loesung: `Grad \\(${n}\\), \\(a_${n} = ${a}\\)` }),
      auswahlSchritt({ id: 'v', titel: 'Verlauf im Unendlichen', frage: 'Wie verläuft der Graph?', optionen: VERLAUF, soll: verlauf(n, a), tipps: [tippV, `Setze große Zahlen ein: Wie verhält sich \\(${a}x^{${n}}\\) für \\(x = 100\\) und \\(x = -100\\)?`], loesung: VERLAUF.find((x) => x.id === verlauf(n, a)).text }),
      auswahlSchritt({ id: 's', titel: 'Symmetrie', frage: 'Welche Symmetrie hat der Graph?', optionen: SYM, soll: sym, tipps: ['Nur gerade Exponenten (auch die Zahl ohne \\(x\\)): achsensymmetrisch. Nur ungerade: punktsymmetrisch.', 'Die Zahl ohne \\(x\\) zählt als \\(x^0\\) – also gerade.'],
        hinweise: { a: 'Achsensymmetrisch nur, wenn alle Exponenten gerade sind.', p: 'Punktsymmetrisch nur, wenn alle Exponenten ungerade sind – eine Zahl ohne \\(x\\) (also \\(x^0\\)) stört das.', k: 'Schau dir alle Exponenten an: Sind sie alle gerade oder alle ungerade?' }, loesung: SYM.find((x) => x.id === sym).text }),
    ] });
  }
  // Produktform mit Vielfachheiten
  const m = stufe === 'mittel' ? 2 : 3, a = wahl([1, -1, 2, -2, 0.5]);
  let ns; do ns = Array.from({ length: m }, () => zufall(-4, 4)); while (new Set(ns).size < m);
  ns.sort((x, y) => x - y);
  const v = ns.map(() => wahl([1, 2, 3])), n = v.reduce((s, x) => s + x, 0);
  const f = (x) => a * ns.reduce((p, r, i) => p * (x - r) ** v[i], 1), y0 = f(0);
  const term = `${a === 1 ? '' : a === -1 ? '-' : String(a).replace('.', '{,}')}${ns.map((r, i) => `${linf(r)}${v[i] > 1 ? `^${v[i]}` : ''}`).join('')}`;
  const ber = ns.findIndex((_, i) => v[i] % 2 === 0), optB = [...ns.map((r) => ({ id: String(r), text: `bei \\(x = ${r}\\)` })), { id: 'k', text: 'nirgends' }];
  const schritte = [
    zahlSchritt({ id: 'g', titel: 'Grad', frage: 'Welchen Grad hat \\(f\\)?', felder: [{ label: 'Grad =', soll: n }], tipps: ['Exponenten der Linearfaktoren addieren.', 'Jede Klammer ohne Exponent zählt 1, mit Exponent zählt der Exponent.'],
      falsch: n !== m ? [{ werte: [m], hinweis: 'Das ist die Anzahl der Klammern – die Exponenten zählen mit.' }] : [], loesung: `\\(${v.join(' + ')} = ${n}\\)` }),
    auswahlSchritt({ id: 'b', titel: 'Berühren oder schneiden', frage: 'Wo berührt der Graph die x-Achse nur (ohne Vorzeichenwechsel)?', optionen: optB, soll: ber < 0 ? 'k' : String(ns[ber]), tipps: ['Gerade Vielfachheit: Berührpunkt. Ungerade: Schnittpunkt (bei 3 mit Sattel).', 'Suche die Klammer mit Exponent 2 – ihre Nullstelle ist ein Berührpunkt.'], loesung: ber < 0 ? 'nirgends – alle Vielfachheiten sind ungerade' : `bei \\(x = ${ns[ber]}\\) (doppelte Nullstelle)` }),
    auswahlSchritt({ id: 'v', titel: 'Verlauf im Unendlichen', frage: 'Wie verläuft der Graph?', optionen: VERLAUF, soll: verlauf(n, a), tipps: [tippV], loesung: VERLAUF.find((x) => x.id === verlauf(n, a)).text }),
  ];
  if (ns.filter((_, i) => v[i] % 2 === 0).length > 1) schritte[1] = zahlSchritt({ id: 'b', titel: 'Berührpunkte', frage: 'An wie vielen Stellen berührt der Graph die x-Achse nur?', felder: [{ label: 'Anzahl =', soll: v.filter((x) => x % 2 === 0).length }], tipps: ['Gerade Vielfachheit: Berührpunkt.', 'Zähle die Klammern mit geradem Exponenten (2, 4, …).'], loesung: `\\(${v.filter((x) => x % 2 === 0).length}\\)` });
  if (stufe === 'schwer') schritte.push(zahlSchritt({ id: 'y', titel: 'Schnittpunkt mit der y-Achse', frage: 'Wo schneidet der Graph die y-Achse?', felder: [{ label: 'f(0) =', soll: y0 }], tipps: ['\\(x = 0\\) in die Produktform einsetzen.', `Jede Klammer \\((x - r)\\) wird zu \\((-r)\\); Potenzen und den Faktor \\(${a}\\) nicht vergessen.`], falsch: [{ werte: [-y0], hinweis: 'Vorzeichen: Bei \\(x = 0\\) wird aus \\((x - r)\\) die Zahl \\(-r\\) – auf die Potenzen achten.' }].filter(() => y0 !== 0), loesung: `\\(f(0) = ${String(y0).replace('.', '{,}')}\\)` }));
  return folge({ text: 'Die Funktion ist in Produktform gegeben.', tex: `f(x) = ${term}`, schritte });
}
