// Trainer: Römische Zahlen
import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Römische Zahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const TAB = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
export const roemisch = (n) => TAB.reduce((s, [w, z]) => { while (n >= w) { s += z; n -= w; } return s; }, '');
const teile = (n) => TAB.reduce((l, [w, z]) => { while (n >= w) { l.push([z, w]); n -= w; } return l; }, []);
const weg = (n) => `${teile(n).map(([z]) => z).join(' + ')} = ${teile(n).map(([, w]) => w).join(' + ')} = ${n}`;

const REGEL = 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.';
const ABZUG = 'Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen (IV = 4, XC = 90).';
const lesen = (id, n, frage = `Welche Zahl ist <b>${roemisch(n)}</b>?`, titelS = 'Lesen', loesung = null, tipps = null) => zahlSchritt({ id, titel: titelS, frage, felder: [{ label: '\\text{Zahl} =', soll: n }], tipps: tipps || [REGEL, ABZUG], loesung: loesung || `${roemisch(n)}: ${weg(n)}` });

// Auswahl zwischen ähnlich aussehenden Schreibweisen
const optionen = (n) => {
  const kand = [n + 1, n - 1, n + 4, n - 4, n + 10, n - 10, n + 5, n - 5].filter((v) => v > 0).map(roemisch);
  return mischen([roemisch(n), ...mischen([...new Set(kand)].filter((x) => x !== roemisch(n))).slice(0, 3)]).map((t) => ({ id: t, text: t }));
};
const waehlen = (id, n, frage = `Wie schreibt man \\(${n}\\) römisch?`, titelS = 'Schreibweise wählen') => auswahlSchritt({ id, titel: titelS, frage, optionen: optionen(n), soll: roemisch(n), tipps: ['Zerlege in Tausender, Hunderter, Zehner und Einer.', 'Höchstens dreimal dasselbe Zeichen hintereinander.'], loesung: `\\(${n}\\) = ${roemisch(n)}` });

// selbst schreiben: Eingabe als Text
function schreiben(id, n, frage = `Schreibe \\(${n}\\) als römische Zahl.`, titelS = 'Selbst schreiben') {
  const r = roemisch(n);
  const loesung = `\\(${n}\\) = ${teile(n).map(([z]) => z).join(' ')} = ${r}`;
  return {
    id, titel: titelS, frage, _soll: { t: r }, _term: r,
    eingabe: { art: 'felder', felder: [{ name: 't', label: '\\text{römisch} =', breit: true, vorschau: false }] },
    pruefe: (w) => {
      const e = String(w.t).replace(/\s/g, '').toUpperCase();
      if (e === r) return { ok: true };
      if (!/^[IVXLCDM]+$/.test(e)) return { ok: false, hinweis: 'Benutze nur die Zeichen I, V, X, L, C, D und M.' };
      const wert = [...e].reduce((s, z, i, l) => { const v = TAB.find(([, x]) => x === z)[0], nach = TAB.find(([, x]) => x === l[i + 1])?.[0] || 0; return s + (v < nach ? -v : v); }, 0);
      if (wert === n) return { ok: false, hinweis: 'Der Wert passt, aber die Schreibweise verstößt gegen die Regeln. Höchstens dreimal dasselbe Zeichen, und abgezogen wird nur wie bei IV, IX, XL, XC, CD, CM.' };
      return { ok: false, hinweis: 'Zerlege die Zahl zuerst in Tausender, Hunderter, Zehner und Einer.' };
    },
    tipps: [`Zerlege \\(${n}\\) in Tausender, Hunderter, Zehner und Einer und übersetze jeden Teil einzeln.`, ABZUG], loesung, loesungWert: { t: r }, zusammenfassung: () => loesung,
  };
}
const FALSCH = [['IL', 49], ['IC', 99], ['VV', 10], ['XD', 490], ['IIII', 4], ['LL', 100], ['VL', 45], ['IM', 999], ['XM', 990]];
const regelSchritt = () => {
  const [f, n] = wahl(FALSCH);
  const richtige = mischen([14, 40, 90, 44, 400, 19, 29, 900, 39]).slice(0, 3).map(roemisch);
  return auswahlSchritt({ id: 'f', titel: 'Regeln prüfen', frage: 'Welche Schreibweise ist <b>nicht</b> erlaubt?', optionen: mischen([f, ...richtige]).map((t) => ({ id: t, text: t })), soll: f, tipps: ['Nur I, X und C dürfen vor einem größeren Zeichen stehen, und nur vor den beiden nächstgrößeren.', 'V, L und D werden nie wiederholt.'], loesung: `${f} ist nicht erlaubt. Richtig wäre ${roemisch(n)} \\((= ${n})\\).` });
};
const aufgabe = (text, schritte) => folge({ text, schritte });

const ART = {
  lesen: {
    leicht: () => { const a = zufall(2, 20); let b; do b = zufall(14, 39); while (b === a); return aufgabe('Lies die römischen Zahlen.', [lesen('a', a), lesen('b', b)]); },
    mittel: () => { const a = zufall(40, 199), b = zufall(200, 899); return aufgabe('Lies die römischen Zahlen.', [lesen('a', a), lesen('b', b)]); },
    schwer: () => {
      const j = zufall(1500, 1999), jetzt = 2000 + zufall(0, 2) * 25;
      return aufgabe(`Über einer Haustür steht die Jahreszahl <b>${roemisch(j)}</b>.`, [
        lesen('a', j, 'In welchem Jahr wurde das Haus gebaut?', 'Jahreszahl lesen'),
        zahlSchritt({ id: 'b', titel: 'Alter', frage: `Wie alt war das Haus im Jahr ${roemisch(jetzt)}?`, felder: [{ label: '\\text{Alter} =', soll: jetzt - j }], tipps: ['Übersetze auch diese Jahreszahl.', 'Alter = späteres Jahr minus Baujahr.'], loesung: `\\(${jetzt} - ${j} = ${jetzt - j}\\) Jahre` }),
      ]);
    },
  },
  schreiben: {
    leicht: () => { const a = zufall(4, 20), b = zufall(21, 39); return aufgabe('Wähle die richtige römische Schreibweise.', [waehlen('a', a), waehlen('b', b)]); },
    mittel: () => aufgabe('Schreibe mit römischen Zahlzeichen.', [schreiben('a', zufall(40, 99)), schreiben('b', zufall(101, 499))]),
    schwer: () => aufgabe('Jahreszahlen und Regeln.', [schreiben('a', zufall(1400, 2030), undefined, 'Jahreszahl schreiben'), regelSchritt()]),
  },
  rechnen: {
    leicht: () => {
      const a = zufall(3, 20), b = zufall(3, 19);
      return aufgabe(`Rechne mit römischen Zahlen: <b>${roemisch(a)} + ${roemisch(b)}</b>`, [lesen('a', a + b, 'Berechne die Summe. Gib sie zuerst in unseren Ziffern an.', 'Summe', `\\(${a} + ${b} = ${a + b}\\)`, ['Übersetze beide Zahlen einzeln und addiere dann.', ABZUG]), waehlen('r', a + b, 'Wie schreibt man die Summe römisch?', 'Zurück ins Römische')]);
    },
    mittel: () => {
      const a = zufall(60, 189), b = zufall(14, a - 15), minus = Math.random() < 0.5, e = minus ? a - b : a + b;
      return aufgabe(`Berechne: <b>${roemisch(a)} ${minus ? '−' : '+'} ${roemisch(b)}</b>`, [
        zahlSchritt({ id: 'u', titel: 'Übersetzen', frage: 'Gib beide Zahlen in unseren Ziffern an.', felder: [{ label: '\\text{erste} =', soll: a }, { label: '\\text{zweite} =', soll: b }], tipps: [REGEL, ABZUG], loesung: `${roemisch(a)} = ${a}, ${roemisch(b)} = ${b}` }),
        schreiben('r', e, 'Schreibe das Ergebnis als römische Zahl.', 'Ergebnis'),
      ]);
    },
    schwer: () => {
      const a = zufall(12, 49), f = zufall(3, 9), c = zufall(12, 99);
      return aufgabe(`Berechne: <b>${roemisch(a)} · ${roemisch(f)} − ${roemisch(c > a * f - 10 ? 11 : c)}</b>`, (() => {
        const s = c > a * f - 10 ? 11 : c, e = a * f - s;
        return [lesen('a', e, 'Wie groß ist das Ergebnis? Gib es in unseren Ziffern an. (Punkt vor Strich)', 'Rechnen', `\\(${a} \\cdot ${f} - ${s} = ${a * f} - ${s} = ${e}\\)`, ['Übersetze jede Zahl einzeln.', 'Rechne zuerst das Produkt.']), schreiben('r', e, 'Schreibe das Ergebnis als römische Zahl.', 'Ergebnis')];
      })());
    },
  },
};
export const arten = [
  { id: 'lesen', titel: 'Römische Zahlen lesen' },
  { id: 'schreiben', titel: 'Römisch schreiben' },
  { id: 'rechnen', titel: 'Römisch rechnen' },
];
export function neueAufgabe(stufe = 'mittel', art) {
  if (!ART[art]) art = wahl(arten).id;
  return (ART[art][stufe] || ART[art].mittel)();
}
