// Trainer: Pascalsches Dreieck und Binomialkoeffizienten
import { zufall, wahl, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Pascalsches Dreieck';
export const stufen = ['leicht', 'mittel', 'schwer'];
const zeile = (n) => { let r = [1]; for (let i = 0; i < n; i++) r = [1, ...r.slice(1).map((v, j) => v + r[j]), 1]; return r; };
const eintraege = (r) => r.join('\\;\\; ');
// Potenz ohne Hochzahl 1: pot('a', 1) = a
const pot = (v, e) => (e === 1 ? v : `${v}^{${e}}`);
const VARIABLEN = [['a', 'b'], ['x', 'y'], ['u', 'v'], ['p', 'q']];

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const art = wahl(['naechste', 'luecken', 'luecken']);
    if (art === 'luecken') {
      // Zwei Zeilen, in der unteren fehlen innere Einträge (Summe der beiden darüber)
      const n = zufall(4, 9), r = zeile(n - 1), nx = zeile(n);
      const anz = n >= 5 ? zufall(2, 3) : 2;
      const fehlt = mischen(Array.from({ length: n - 1 }, (_, i) => i + 1)).slice(0, Math.min(anz, n - 1)).sort((a, b) => a - b);
      const unten = nx.map((v, i) => (fehlt.includes(i) ? '?' : v));
      return folge({ text: `Zeile ${n - 1} und Zeile ${n} des Pascalschen Dreiecks (die oberste Zeile ist Zeile 0). In Zeile ${n} fehlen Einträge:`, tex: `\\begin{array}{c} ${eintraege(r)} \\\\ ${eintraege(unten)} \\end{array}`, schritte: [
        zahlSchritt({ id: 'z', titel: 'Fehlende Einträge', frage: `Ergänze die fehlenden Einträge in Zeile ${n}.`, felder: fehlt.map((i, j) => ({ label: `e_${j + 1} =`, soll: nx[i] })), tipps: ['Jeder Eintrag ist die Summe der beiden Einträge direkt darüber.'], loesung: `\\(${eintraege(nx)}\\)` }),
        zahlSchritt({ id: 's', titel: 'Summe', frage: `Wie groß ist die Summe aller Einträge von Zeile ${n}?`, felder: [{ label: 'S =', soll: 2 ** n }], tipps: ['Die Summe verdoppelt sich von Zeile zu Zeile.'], loesung: `\\(S = 2^{${n}} = ${2 ** n}\\)` }),
      ] });
    }
    const n = zufall(2, 9), r = zeile(n), nx = zeile(n + 1);
    const summeNext = wahl([true, false]);
    const m = summeNext ? n + 1 : n;
    return folge({ text: `Zeile ${n} des Pascalschen Dreiecks (die oberste Zeile ist Zeile 0):`, tex: eintraege(r), schritte: [
      zahlSchritt({ id: 'z', titel: 'Nächste Zeile', frage: `Berechne die inneren Einträge von Zeile ${n + 1} (die Randeinträge sind 1).`, felder: nx.slice(1, -1).map((v, i) => ({ label: `e_${i + 1} =`, soll: v })), tipps: ['Jeder Eintrag ist die Summe der beiden Einträge darüber.'], loesung: `\\(${eintraege(nx)}\\)` }),
      zahlSchritt({ id: 's', titel: 'Summe', frage: `Wie groß ist die Summe aller Einträge von Zeile ${m}?`, felder: [{ label: 'S =', soll: 2 ** m }], tipps: ['Die Summe verdoppelt sich von Zeile zu Zeile.', summeNext ? 'Die Summe von Zeile 0 ist 1.' : `Die Summe von Zeile 0 ist 1, von Zeile 1 ist 2, …`], loesung: `\\(S = 2^{${m}} = ${2 ** m}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const [a, b] = wahl(VARIABLEN);
    const n = zufall(3, 8), k = zufall(1, n - 1), r = zeile(n);
    const term = `${pot(a, n - k)} ${pot(b, k)}`;
    const frageSumme = wahl([true, false]);
    const erst = frageSumme
      ? zahlSchritt({ id: 'z', titel: 'Passende Zeile', frage: `Welche Zeile des Pascalschen Dreiecks liefert die Koeffizienten? (Hinweis: Zeile ${n} hat ${n + 1} Einträge.) Gib die Summe der Einträge dieser Zeile an.`, felder: [{ label: 'S =', soll: 2 ** n }], tipps: [`Zeile \\(${n}\\) gehört zu \\((${a}+${b})^{${n}}\\).`], loesung: `Zeile ${n}: \\(${eintraege(r)}\\), Summe \\(${2 ** n}\\)` })
      : zahlSchritt({ id: 'z', titel: 'Passende Zeile', frage: `Die Koeffizienten stehen in Zeile ${n} des Pascalschen Dreiecks. Wie viele Summanden hat die ausmultiplizierte Entwicklung von \\((${a}+${b})^{${n}}\\)?`, felder: [{ label: 'Anzahl =', soll: n + 1 }], tipps: [`Die Zeile \\(${n}\\) hat einen Eintrag mehr als die Zeilennummer.`], loesung: `Zeile ${n}: \\(${eintraege(r)}\\) – also \\(${n + 1}\\) Summanden` });
    return folge({ text: `Im Term \\((${a} + ${b})^{${n}}\\) kommt \\(${term}\\) vor.`, tex: `(${a} + ${b})^{${n}}`, schritte: [
      erst,
      zahlSchritt({ id: 'k', titel: 'Koeffizient', frage: `Wie lautet der Koeffizient von \\(${term}\\)?`, felder: [{ label: 'K =', soll: r[k] }], tipps: [`Der Eintrag Nummer \\(${k}\\) (von 0 gezählt) der Zeile ${n}.`], loesung: `Eintrag ${k} der Zeile ${n}: \\(${r[k]}\\) (also \\(\\binom{${n}}{${k}} = ${r[k]}\\))` }),
    ] });
  }
  const n = zufall(4, 8), k = zufall(1, n - 1), cAbs = zufall(2, 5), minus = wahl([false, false, true]);
  const c = minus ? -cAbs : cAbs, v = wahl(['x', 'x', 'z', 't']), r = zeile(n);
  const cz = c < 0 ? `(${c})` : `${c}`;
  const ck = c ** k, gesamt = r[k] * ck;
  const klammer = minus ? `(${v} - ${cAbs})^{${n}}` : wahl([true, false]) ? `(${v} + ${cAbs})^{${n}}` : `(${cAbs} + ${v})^{${n}}`;
  // bei „c + v“ kommt die Zahl zuerst, der Exponent der Zahl bleibt k, der von v bleibt n − k
  return folge({ text: `Bestimme den Koeffizienten von \\(${pot(v, n - k)}\\) in der Entwicklung.`, tex: klammer, schritte: [
    zahlSchritt({ id: 'b', titel: 'Binomialkoeffizient', frage: `Lies \\(\\binom{${n}}{${k}}\\) aus dem Pascalschen Dreieck ab.`, felder: [{ label: '\\binom{n}{k} =', soll: r[k] }], tipps: [`Zeile ${n}, Eintrag ${k} (von 0 gezählt).`], loesung: `Zeile ${n}: \\(${eintraege(r)}\\) → \\(${r[k]}\\)` }),
    zahlSchritt({ id: 'p', titel: 'Potenz der Zahl', frage: `Berechne \\(${cz}^{${k}}\\).`, felder: [{ label: `${cz}^{${k}} =`, soll: ck }], tipps: [`\\(${pot(v, n - k)}\\) hat die Zahl \\(${c < 0 ? `-${cAbs}` : c}\\) mit Exponent \\(${k}\\).`], falsch: minus && k % 2 === 1 ? [{ werte: [cAbs ** k], hinweis: 'Bei einer ungeraden Hochzahl bleibt das Minus erhalten.' }] : [], loesung: `\\(${cz}^{${k}} = ${ck}\\)` }),
    zahlSchritt({ id: 'k', titel: 'Koeffizient', frage: 'Multipliziere beides.', felder: [{ label: 'K =', soll: gesamt }], tipps: ['\\(\\binom{n}{k} \\cdot c^k\\)'], loesung: `\\(${r[k]} \\cdot ${ck < 0 ? `(${ck})` : ck} = ${gesamt}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'dreieck', titel: 'Pascalsches Dreieck' },
  { id: 'koeffizient', titel: 'Koeffizient ablesen' },
  { id: 'binomialkoeffizient', titel: 'Mit Binomialkoeffizient' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { dreieck: 'leicht', koeffizient: 'mittel', binomialkoeffizient: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
