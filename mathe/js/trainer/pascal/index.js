// Trainer: Pascalsches Dreieck und Binomialkoeffizienten
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { zahl } from '../terme/helfer.js';

export const titel = 'Pascalsches Dreieck';
export const stufen = ['leicht', 'mittel', 'schwer'];
const zeile = (n) => { let r = [1]; for (let i = 0; i < n; i++) r = [1, ...r.slice(1).map((v, j) => v + r[j]), 1]; return r; };
const eintraege = (r) => r.map((v) => (v === '?' ? v : zahl(v))).join('\\;\\; ');
// Potenz ohne Hochzahl 1: pot('a', 1) = a
const pot = (v, e) => (e === 0 ? '' : e === 1 ? v : `${v}^{${e}}`);
const kl = (v) => (v < 0 ? `(${zahl(v)})` : zahl(v));
const VARIABLEN = [['a', 'b'], ['x', 'y'], ['u', 'v'], ['p', 'q']];
const REGEL = 'Jeder Eintrag ist die Summe der beiden Einträge direkt darüber.';
const KOPF = '(die oberste Zeile ist Zeile 0)';

const summeSchritt = (m, tipp = 'Die Summe verdoppelt sich von Zeile zu Zeile.') => zahlSchritt({ id: 's', titel: 'Summe', frage: `Wie groß ist die Summe aller Einträge von Zeile ${m}?`, felder: [{ label: 'S =', soll: 2 ** m }], tipps: [tipp, 'Zeile 0 hat die Summe 1.'], loesung: `\\(S = 2^{${m}} = ${zahl(2 ** m)}\\)` });

// ---------- Art 1: das Dreieck selbst ----------
const DREIECK = {
  leicht() {
    const n = zufall(2, 5), r = zeile(n), nx = zeile(n + 1);
    return folge({ text: `Zeile ${n} des Pascalschen Dreiecks ${KOPF}:`, tex: eintraege(r), schritte: [
      zahlSchritt({ id: 'z', titel: 'Nächste Zeile', frage: `Berechne die inneren Einträge von Zeile ${n + 1}. Am Rand steht immer 1.`, felder: nx.slice(1, -1).map((v, i) => ({ label: `e_${i + 1} =`, soll: v })), tipps: ['Addiere immer zwei Nachbarn.', REGEL], loesung: `\\(${eintraege(nx)}\\)` }),
      summeSchritt(n + 1),
    ] });
  },
  mittel() {
    const n = zufall(6, 9), r = zeile(n - 1), nx = zeile(n);
    const fehlt = mischen(Array.from({ length: n - 1 }, (_, i) => i + 1)).slice(0, 3).sort((a, b) => a - b);
    const unten = nx.map((v, i) => (fehlt.includes(i) ? '?' : v));
    return folge({ text: `Zeile ${n - 1} und Zeile ${n} des Pascalschen Dreiecks ${KOPF}. In Zeile ${n} fehlen Einträge:`, tex: `\\begin{array}{c} ${eintraege(r)} \\\\ ${eintraege(unten)} \\end{array}`, schritte: [
      zahlSchritt({ id: 'z', titel: 'Fehlende Einträge', frage: `Ergänze die fehlenden Einträge in Zeile ${n}.`, felder: fehlt.map((i, j) => ({ label: `e_${j + 1} =`, soll: nx[i] })), tipps: ['Suche über jeder Lücke die beiden Nachbarn.', REGEL], loesung: `\\(${eintraege(nx)}\\)` }),
      summeSchritt(n),
    ] });
  },
  schwer() {
    if (wahl([true, false])) {
      // rückwärts: aus Zeile n die Zeile darüber
      const n = zufall(5, 8), r = zeile(n - 1), nx = zeile(n);
      return folge({ text: `Zeile ${n} des Pascalschen Dreiecks ${KOPF}:`, tex: eintraege(nx), schritte: [
        zahlSchritt({ id: 'z', titel: 'Zeile darüber', frage: `Rechne rückwärts: Bestimme die inneren Einträge von Zeile ${n - 1}.`, felder: r.slice(1, -1).map((v, i) => ({ label: `e_${i + 1} =`, soll: v })), tipps: ['Fange links an: Die erste 1 und der nächste Eintrag darüber ergeben zusammen den zweiten Eintrag unten.', 'Ziehe also immer den schon bekannten Eintrag oben vom Eintrag unten ab.'], loesung: `\\(${eintraege(r)}\\)` }),
        summeSchritt(n - 1),
      ] });
    }
    const n = zufall(7, 12), k = wahl([2, 3]), r = zeile(n);
    return folge({ text: `Die Einträge einer Zeile des Pascalschen Dreiecks ${KOPF} haben zusammen die Summe \\(${zahl(2 ** n)}\\).`, tex: null, schritte: [
      zahlSchritt({ id: 'n', titel: 'Zeile finden', frage: 'Welche Zeile ist das?', felder: [{ label: 'n =', soll: n }], tipps: ['Die Summe von Zeile \\(n\\) ist \\(2^n\\).', 'Verdopple von 1 aus und zähle mit.'], loesung: `\\(2^{${n}} = ${zahl(2 ** n)}\\), also Zeile ${n}` }),
      zahlSchritt({ id: 'e', titel: 'Eintrag', frage: `Wie groß ist Eintrag Nummer ${k} dieser Zeile? Die erste 1 hat die Nummer 0.`, felder: [{ label: 'e =', soll: r[k] }], tipps: ['Schreibe die Zeile auf oder nutze den Binomialkoeffizienten.', `Gesucht ist \\(\\binom{n}{${k}}\\) mit deiner Zeilennummer \\(n\\).`], loesung: `\\(\\binom{${n}}{${k}} = ${zahl(r[k])}\\)` }),
    ] });
  },
};

// ---------- Art 2: Koeffizient in (a + b)^n ----------
const KOEFF = {
  leicht() {
    const [a, b] = wahl(VARIABLEN), n = zufall(2, 4), k = zufall(1, n - 1), r = zeile(n);
    const term = `${pot(a, n - k)} ${pot(b, k)}`;
    return folge({ text: `Multipliziere nicht aus, sondern nutze das Pascalsche Dreieck.`, tex: `(${a} + ${b})^{${n}}`, schritte: [
      zahlSchritt({ id: 'z', titel: 'Anzahl der Summanden', frage: 'Wie viele Summanden hat die ausmultiplizierte Form?', felder: [{ label: 'Anzahl =', soll: n + 1 }], tipps: [`Die Zahlen stehen in Zeile ${n} des Dreiecks.`, `Zeile ${n} hat einen Eintrag mehr als die Zeilennummer.`], loesung: `Zeile ${n}: \\(${eintraege(r)}\\), also \\(${n + 1}\\) Summanden` }),
      zahlSchritt({ id: 'k', titel: 'Koeffizient', frage: `Welche Zahl steht vor \\(${term}\\)?`, felder: [{ label: 'K =', soll: r[k] }], tipps: [`Die Summanden beginnen mit \\(${pot(a, n)}\\). Zähle von dort.`, `Nimm Eintrag Nummer ${k} der Zeile (die erste 1 hat die Nummer 0).`], loesung: `\\(${r[k]} ${term}\\)` }),
    ] });
  },
  mittel() {
    const [a, b] = wahl(VARIABLEN), n = zufall(5, 8), k = zufall(2, n - 2), r = zeile(n);
    const term = `${pot(a, n - k)} ${pot(b, k)}`;
    return folge({ text: `Gesucht ist die Zahl vor \\(${term}\\).`, tex: `(${a} + ${b})^{${n}}`, schritte: [
      zahlSchritt({ id: 'z', titel: 'Passende Zeile', frage: 'Wie groß ist die Summe aller Zahlen der passenden Zeile des Dreiecks?', felder: [{ label: 'S =', soll: 2 ** n }], tipps: ['Die Hochzahl der Klammer gibt die Zeile an.', 'Die Summe von Zeile \\(n\\) ist \\(2^n\\).'], loesung: `Zeile ${n}: \\(${eintraege(r)}\\), Summe \\(${zahl(2 ** n)}\\)` }),
      zahlSchritt({ id: 'k', titel: 'Koeffizient', frage: `Wie lautet der Koeffizient von \\(${term}\\)?`, felder: [{ label: 'K =', soll: r[k] }], tipps: [`Schau auf die Hochzahl von \\(${b}\\).`, `Eintrag Nummer ${k} (von 0 gezählt) der Zeile ${n}.`], loesung: `\\(\\binom{${n}}{${k}} = ${r[k]}\\)` }),
    ] });
  },
  schwer() {
    const [a, b] = wahl(VARIABLEN), n = zufall(4, 6), r = zeile(n), m = wahl([2, 3]), minus = wahl([true, false]);
    const k = zufall(1, n - 1), c = minus ? -1 : 1, K = r[k] * m ** (n - k) * c ** k;
    const term = `${pot(a, n - k)} ${pot(b, k)}`, klammer = `(${m}${a} ${minus ? '-' : '+'} ${b})^{${n}}`;
    return folge({ text: `Gesucht ist die Zahl vor \\(${term}\\).`, tex: klammer, schritte: [
      zahlSchritt({ id: 'z', titel: 'Zahl aus dem Dreieck', frage: `Welcher Eintrag aus dem Pascalschen Dreieck gehört zu \\(${term}\\)?`, felder: [{ label: 'E =', soll: r[k] }], tipps: [`Zeile ${n} des Dreiecks.`, `Eintrag Nummer ${k} (von 0 gezählt).`], loesung: `Zeile ${n}: \\(${eintraege(r)}\\), also \\(${r[k]}\\)` }),
      zahlSchritt({ id: 'k', titel: 'Koeffizient', frage: `Berücksichtige jetzt auch die \\(${m}\\)${minus ? ' und das Minus' : ''}. Wie lautet der Koeffizient?`, felder: [{ label: 'K =', soll: K }], tipps: [`Statt \\(${a}\\) steht \\(${m}${a}\\) in der Klammer. Die \\(${m}\\) wird mit potenziert.`, `\\(K = E \\cdot ${m}^{${n - k}}${minus ? ` \\cdot (-1)^{${k}}` : ''}\\)`], falsch: [{ werte: [r[k] * m * c ** k], hinweis: `Die \\(${m}\\) muss mit der Hochzahl ${n - k} potenziert werden.` }, ...(minus && k % 2 ? [{ werte: [-K], hinweis: 'Bei ungerader Hochzahl bleibt das Minus erhalten.' }] : [])].filter((f) => f.werte[0] !== K), loesung: `\\(K = ${r[k]} \\cdot ${m ** (n - k)}${c ** k < 0 ? ' \\cdot (-1)' : ''} = ${zahl(K)}\\)` }),
    ] });
  },
};

// ---------- Art 3: Binomialkoeffizienten ----------
function binomAufgabe(n, k, p, c, klammer, v) {
  // Koeffizient von v^(n-k) in (p·v + c)^n
  const r = zeile(n), K = r[k] * p ** (n - k) * c ** k;
  const vp = pot(v, n - k);
  const schritte = [
    zahlSchritt({ id: 'b', titel: 'Binomialkoeffizient', frage: `Bestimme \\(\\binom{${n}}{${k}}\\).`, felder: [{ label: '\\binom{n}{k} =', soll: r[k] }], tipps: ['Nutze das Pascalsche Dreieck oder die Formel mit Fakultäten.', `Zeile ${n}, Eintrag ${k} (von 0 gezählt).`], loesung: `Zeile ${n}: \\(${eintraege(r)}\\), also \\(${r[k]}\\)` }),
    zahlSchritt({ id: 'p', titel: 'Potenz der Zahl', frage: `Berechne \\(${kl(c)}^{${k}}\\).`, felder: [{ label: `${kl(c)}^{${k}} =`, soll: c ** k }], tipps: [`In \\(${vp}\\) kommt die Zahl \\(${c}\\) mit der Hochzahl \\(${k}\\) vor.`], falsch: c < 0 && k % 2 === 1 ? [{ werte: [(-c) ** k], hinweis: 'Bei ungerader Hochzahl bleibt das Minus erhalten.' }] : [], loesung: `\\(${kl(c)}^{${k}} = ${zahl(c ** k)}\\)` }),
  ];
  if (p !== 1) schritte.push(zahlSchritt({ id: 'v', titel: `Potenz vor ${v}`, frage: `Berechne \\(${p}^{${n - k}}\\). So oft steckt die ${p} in \\((${p}${v})^{${n - k}}\\).`, felder: [{ label: `${p}^{${n - k}} =`, soll: p ** (n - k) }], tipps: [`Die ${p} wird mit potenziert.`], loesung: `\\(${p}^{${n - k}} = ${zahl(p ** (n - k))}\\)` }));
  schritte.push(zahlSchritt({ id: 'k', titel: 'Koeffizient', frage: `Wie lautet der Koeffizient von \\(${vp}\\)?`, felder: [{ label: 'K =', soll: K }], tipps: ['Multipliziere alle Ergebnisse.'], loesung: `\\(K = ${r[k]} \\cdot ${kl(c ** k)}${p !== 1 ? ` \\cdot ${p ** (n - k)}` : ''} = ${zahl(K)}\\)` }));
  return folge({ text: `Bestimme den Koeffizienten von \\(${vp}\\) in der Entwicklung.`, tex: klammer, schritte });
}
const BINOM = {
  leicht() {
    const n = zufall(4, 6), k = zufall(2, n - 2), r = zeile(n);
    return folge({ text: 'Binomialkoeffizienten stehen im Pascalschen Dreieck.', tex: `\\binom{${n}}{${k}}`, schritte: [
      zahlSchritt({ id: 'b', titel: 'Wert bestimmen', frage: `Wie groß ist \\(\\binom{${n}}{${k}}\\)?`, felder: [{ label: '\\binom{n}{k} =', soll: r[k] }], tipps: [`Die obere Zahl ist die Zeile, die untere die Nummer des Eintrags.`, `Zeile ${n}, Eintrag ${k} (von 0 gezählt).`], loesung: `Zeile ${n}: \\(${eintraege(r)}\\), also \\(${r[k]}\\)` }),
      zahlSchritt({ id: 's', titel: 'Symmetrie', frage: `Für welche andere Zahl \\(m\\)${2 * k === n ? ' (oder für dieselbe)' : ''} gilt \\(\\binom{${n}}{m} = \\binom{${n}}{${k}}\\)?`, felder: [{ label: 'm =', soll: n - k }], tipps: ['Jede Zeile liest sich von links wie von rechts.', `\\(\\binom{n}{k} = \\binom{n}{n - k}\\)`], loesung: `\\(m = ${n} - ${k} = ${n - k}\\)` }),
    ] });
  },
  mittel() {
    const n = zufall(4, 7), k = zufall(2, n - 1), c = zufall(2, 4), v = wahl(['x', 'z', 't']);
    return binomAufgabe(n, k, 1, c, wahl([`(${v} + ${c})^{${n}}`, `(${c} + ${v})^{${n}}`]), v);
  },
  schwer() {
    const n = zufall(4, 6), k = zufall(1, n - 2), p = wahl([2, 3]), c = zufall(2, 4), v = wahl(['x', 'z', 't']);
    return binomAufgabe(n, k, p, -c, `(${p}${v} - ${c})^{${n}}`, v);
  },
};

export const arten = [
  { id: 'dreieck', titel: 'Pascalsches Dreieck' },
  { id: 'koeffizient', titel: 'Koeffizient ablesen' },
  { id: 'binomialkoeffizient', titel: 'Mit Binomialkoeffizient' },
];
const POOLS = { dreieck: DREIECK, koeffizient: KOEFF, binomialkoeffizient: BINOM };
export function neueAufgabe(stufe, art) {
  if (!art || art === 'mix') art = wahl(arten).id;
  return POOLS[art][stufe]();
}
