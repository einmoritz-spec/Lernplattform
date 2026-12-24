// Trainer: Dezimalbrüche – rechnen, runden, Sachaufgaben
import { d, dt, geld, teil, wahlTeil, baue, wahl, zufall } from '../bruchrechnen/teile.js';

export const titel = 'Dezimalbrüche';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'addsub', titel: 'Addieren und subtrahieren' },
  { id: 'multdiv', titel: 'Multiplizieren und dividieren' },
  { id: 'runden', titel: 'Runden' },
  { id: 'sach', titel: 'Sachaufgaben mit Geld und Längen' },
];

const r6 = (v) => +v.toFixed(6);
const zahl = (a, b, st) => zufall(a, b) / 10 ** st;
// Dezimalzahl ohne Null am Ende
const ungerade = (a, b, st) => { let v; do v = zufall(a, b); while (v % 10 === 0); return v / 10 ** st; };
const stellenNach = (v) => (String(r6(v)).split('.')[1] || '').length;

const rechne = (tex, soll, tipps, loesung, falsch = []) => teil({ tex, soll: r6(soll), form: 'dez', tipps, loesung: loesung ?? `${tex} = ${d(soll)}`, falsch });
const KOMMA = ['Schreibe die Zahlen untereinander, Komma unter Komma.', 'Fehlende Nachkommastellen füllst du mit Nullen auf.'];

const plus = (a, b) => rechne(`${d(a)} + ${d(b)}`, a + b, KOMMA);
const minus = (a, b) => rechne(`${d(a)} - ${d(b)}`, a - b, KOMMA);
const mal = (a, b) => {
  const s = stellenNach(a) + stellenNach(b), A = Math.round(a * 10 ** stellenNach(a)), Bz = Math.round(b * 10 ** stellenNach(b));
  return rechne(`${d(a)} \\cdot ${d(b)}`, a * b, ['Rechne zuerst ohne Komma.', `\\(${A} \\cdot ${Bz}\\). Das Ergebnis hat \\(${s}\\) Nachkommastelle${s === 1 ? '' : 'n'}.`], `${d(a)} \\cdot ${d(b)} = ${d(a * b)} \\quad (${A} \\cdot ${Bz} = ${d(A * Bz)})`, [{ wert: r6(a * b * 10), hinweis: 'Zähle die Nachkommastellen beider Faktoren zusammen.' }, { wert: r6(a * b / 10), hinweis: 'Zähle die Nachkommastellen beider Faktoren zusammen.' }]);
};
const durch = (q, b) => {
  const a = r6(q * b), s = stellenNach(b), f = 10 ** s;
  return rechne(`${d(a)} : ${d(b)}`, q, s ? ['Verschiebe bei beiden Zahlen das Komma gleich weit, bis der Divisor ganz ist.', `Rechne \\(${d(a * f)} : ${d(b * f)}\\).`] : ['Teile wie bei natürlichen Zahlen.', 'Sobald du beim Teilen das Komma überschreitest, setzt du es auch im Ergebnis.'], s ? `${d(a)} : ${d(b)} = ${d(a * f)} : ${d(b * f)} = ${d(q)}` : undefined);
};
const stufenzahl = (teilen) => () => {
  const a = ungerade(11, 9999, 2), k = wahl([10, 100, 1000]), n = String(k).length - 1;
  const soll = teilen ? a / k : a * k;
  return rechne(`${d(a)} ${teilen ? ':' : '\\cdot'} ${d(k)}`, soll, [`Wie viele Nullen hat \\(${d(k)}\\)?`, `Das Komma wandert um ${n} Stelle${n > 1 ? 'n' : ''} nach ${teilen ? 'links' : 'rechts'}.`]);
};

// ---------- Runden ----------
const NAMEN = ['Ganze', 'Zehntel', 'Hundertstel', 'Tausendstel'];
const rundTeil = (v, st, rechnung = '') => {
  const soll = +(Math.round(v * 10 ** st + 1e-7) / 10 ** st).toFixed(st);
  return teil({ titel: 'Runden', frage: rechnung ? `Berechne \\(${rechnung}\\). Runde das Ergebnis auf ${NAMEN[st]}.` : `Runde \\(${d(v)}\\) auf ${NAMEN[st]}.`, label: '\\approx', soll, antwort: st ? soll.toFixed(st).replace('.', ',') : String(soll), form: 'dez',
    tipps: [`Schau auf die Ziffer direkt hinter der ${['Einerstelle', '1.', '2.', '3.'][st]}${st ? ' Nachkommastelle' : ''}.`, 'Bei 0 bis 4 rundest du ab, bei 5 bis 9 auf.'], loesung: `${rechnung ? `${rechnung} = ` : ''}${d(v)} \\approx ${soll.toFixed(st).replace('.', '{,}')}` });
};
const grenzen = () => {
  const st = wahl([1, 2]), x = (st === 1 ? zufall(12, 98) : zufall(105, 995)) / 10 ** st, klein = Math.random() < 0.5;
  const soll = +(x + (klein ? -5 : 4) / 10 ** (st + 1)).toFixed(st + 1);
  return teil({ titel: klein ? 'Kleinste Zahl' : 'Größte Zahl', frage: `Eine Zahl mit ${st + 1} Nachkommastellen ergibt auf ${NAMEN[st]} gerundet \\(${x.toFixed(st).replace('.', '{,}')}\\). Wie heißt die ${klein ? 'kleinste' : 'größte'} solche Zahl?`, soll, form: 'dez',
    tipps: [klein ? 'Ab der Ziffer 5 wird aufgerundet.' : 'Bis zur Ziffer 4 wird abgerundet.', 'Probiere aus und runde zur Kontrolle zurück.'], loesung: `${d(soll)} \\approx ${x.toFixed(st).replace('.', '{,}')}` });
};
const runRechnen = () => { let a, b, v; do { a = ungerade(12, 98, 1); b = ungerade(13, 97, 2); v = r6(a * b); } while (stellenNach(v) < 2); return rundTeil(v, stellenNach(v) > 2 ? wahl([1, 2]) : 1, `${d(a)} \\cdot ${d(b)}`); };

// ---------- Sachaufgaben ----------
const kasse = () => {
  const l = [zufall(89, 399) / 100, zufall(49, 299) / 100, zufall(99, 599) / 100], was = wahl([['Brot', 'Milch', 'Käse'], ['Heft', 'Stift', 'Kleber'], ['Saft', 'Müsli', 'Obst']]), s = r6(l[0] + l[1] + l[2]);
  return teil({ titel: 'Kassenzettel', frage: `Auf dem Kassenzettel stehen ${was.map((w, i) => `${w} ${geld(l[i])} €`).join(', ')}. Wie viel kostet alles zusammen?`, einheit: '\\text{ €}', soll: s, form: 'dez', tipps: ['Addiere Komma unter Komma.'], loesung: `${l.map(d).join(' + ')} = ${d(s)}\\text{ €}` });
};
const band = () => {
  const l = zufall(12, 45) / 10, n = zufall(3, 8), was = wahl(['Ein Band', 'Eine Leiste', 'Ein Kabel']);
  return teil({ titel: 'Gleich große Stücke', frage: `${was} ist ${dt(r6(l * n))} m lang und wird in ${n} gleich lange Stücke geschnitten. Wie lang ist ein Stück?`, einheit: '\\text{ m}', soll: l, form: 'dez', tipps: ['Teile die Länge durch die Anzahl der Stücke.'], loesung: `${d(l * n)} : ${n} = ${d(l)}\\text{ m}` });
};
const rueckgeld = () => {
  const p = zufall(35, 95) / 100, m = zufall(3, 9), schein = 10, ding = wahl(['Brötchen', 'Äpfel', 'Brezeln']), soll = r6(schein - p * m);
  return teil({ titel: 'Rückgeld', frage: `${m} ${ding} kosten je ${geld(p)} €. Du bezahlst mit ${schein} €. Wie viel bekommst du zurück?`, einheit: '\\text{ €}', soll, form: 'dez', tipps: ['Wie viel kostet alles zusammen?', 'Ziehe den Gesamtpreis vom Schein ab.'], loesung: `${schein} - ${m} \\cdot ${d(p)} = ${schein} - ${d(p * m)} = ${d(soll)}\\text{ €}`, falsch: [{ wert: r6(p * m), hinweis: 'Das ist der Preis. Gefragt ist das Rückgeld.' }] });
};
const kilopreis = () => {
  const kg = wahl([1.5, 2.5, 3, 4, 0.5]), pk = wahl([1.8, 2.4, 3.2, 4.6, 5.8]), ges = r6(kg * pk), ware = wahl(['Kirschen', 'Trauben', 'Tomaten', 'Pflaumen']);
  return teil({ titel: 'Preis je Kilogramm', frage: `${dt(kg)} kg ${ware} kosten ${geld(ges)} €. Wie viel kostet 1 kg?`, einheit: '\\text{ €}', soll: pk, form: 'dez', tipps: ['Teile den Preis durch die Anzahl der Kilogramm.'], loesung: `${d(ges)} : ${d(kg)} = ${d(pk)}\\text{ €}`, falsch: [{ wert: r6(ges * kg), hinweis: 'Für 1 kg musst du durch das Gewicht teilen.' }] });
};
const angebote = () => {
  const g1 = wahl([0.5, 0.75]), g2 = wahl([1.5, 2]), k1 = zufall(20, 36) / 10, k2 = k1 + wahl([-0.4, -0.2, 0.2, 0.4]);
  const p1 = r6(g1 * k1), p2 = r6(g2 * k2), was = wahl(['Saft', 'Waschmittel', 'Olivenöl']);
  return wahlTeil({ titel: 'Angebote vergleichen', frage: `${was}: Flasche A enthält ${dt(g1)} l für ${geld(p1)} €, Flasche B enthält ${dt(g2)} l für ${geld(p2)} €. Wo ist 1 l günstiger?`, optionen: [['a', 'Flasche A'], ['b', 'Flasche B']], soll: k1 < k2 ? 'a' : 'b', tipps: ['Berechne für beide Flaschen den Preis für 1 l.'], loesung: `A: \\(${d(p1)} : ${d(g1)} = ${d(k1)}\\) €, B: \\(${d(p2)} : ${d(g2)} = ${d(k2)}\\) € je Liter` });
};
const sparen = () => {
  const preis = zufall(1200, 2900) / 100, hat = zufall(300, 900) / 100, woche = wahl([1.5, 2, 2.5, 3]), n = Math.ceil(r6((preis - hat) / woche));
  const name = wahl(['Ida', 'Malik', 'Paula', 'Finn']);
  return teil({ titel: 'Sparen', frage: `${name} möchte ein Spiel für ${geld(preis)} € kaufen. Im Sparschwein sind ${geld(hat)} €, jede Woche kommen ${geld(woche)} € dazu. Nach wie vielen Wochen reicht das Geld?`, label: '=', einheit: '\\text{ Wochen}', soll: n, form: 'zahl', tipps: ['Wie viel Geld fehlt noch?', 'Teile den fehlenden Betrag durch den Wochenbetrag und runde auf.'], loesung: `(${d(preis)} - ${d(hat)}) : ${d(woche)} \\approx ${d(+((preis - hat) / woche).toFixed(2))} \\;\\Rightarrow\\; ${n}\\text{ Wochen}` });
};
const zaun = () => {
  const a = zufall(32, 95) / 10, b = zufall(21, 60) / 10, tor = wahl([1.2, 1.5, 0.9]), soll = r6(2 * a + 2 * b - tor);
  return teil({ titel: 'Zaun', frage: `Ein rechteckiges Beet ist ${dt(a)} m lang und ${dt(b)} m breit. Es bekommt ringsum einen Zaun, nur ${dt(tor)} m bleiben für den Eingang frei. Wie viele Meter Zaun braucht man?`, einheit: '\\text{ m}', soll, form: 'dez', tipps: ['Berechne zuerst den Umfang.', 'Ziehe dann den Eingang ab.'], loesung: `2 \\cdot ${d(a)} + 2 \\cdot ${d(b)} - ${d(tor)} = ${d(soll)}\\text{ m}` });
};

const V = {
  addsub: {
    leicht: [() => plus(ungerade(11, 99, 1), ungerade(11, 99, 1)), () => { const b = ungerade(11, 49, 1); return minus(r6(b + ungerade(11, 49, 1)), b); }],
    mittel: [() => plus(ungerade(11, 999, 1), ungerade(11, 999, 2)), () => minus(zufall(12, 90), ungerade(101, 999, 2)), () => minus(ungerade(500, 999, 1), ungerade(1001, 4999, 3))],
    schwer: [
      () => { const a = ungerade(101, 499, 2), b = ungerade(11, 99, 1), c = ungerade(101, 399, 2); return rechne(`${d(r6(a + c))} + ${d(b)} - ${d(c)}`, a + b, ['Schau genau hin: Zwei Zahlen passen gut zusammen.', `Rechne zuerst \\(${d(r6(a + c))} - ${d(c)}\\).`]); },
      () => { const x = ungerade(101, 999, 2), a = ungerade(101, 999, 2), s = r6(x + a), links = Math.random() < 0.5, gl = links ? `\\square + ${d(a)} = ${d(s)}` : `${d(s)} - \\square = ${d(a)}`; return teil({ titel: 'Lücke', frage: `Welche Zahl gehört in das Kästchen? \\(${gl}\\)`, tex: gl, label: '\\square =', soll: x, form: 'dez', tipps: ['Rechne rückwärts mit der Umkehraufgabe.', `Rechne \\(${d(s)} - ${d(a)}\\).`], loesung: `\\square = ${d(s)} - ${d(a)} = ${d(x)}` }); },
      () => { const a = ungerade(105, 395, 2), b = ungerade(11, 99, 1), c = ungerade(1001, 2999, 3); const s = r6(a + b + c); return rechne(`20 - (${d(a)} + ${d(b)} + ${d(c)})`, 20 - s, ['Die Klammer zuerst.', `\\(${d(a)} + ${d(b)} + ${d(c)} = ${d(s)}\\)`], `20 - ${d(s)} = ${d(20 - s)}`); },
    ],
  },
  multdiv: {
    leicht: [stufenzahl(false), stufenzahl(true), () => mal(ungerade(11, 49, 1), zufall(2, 9)), () => durch(ungerade(11, 49, 1), zufall(2, 6))],
    mittel: [() => mal(ungerade(12, 99, 1), ungerade(2, 9, 1)), () => durch(ungerade(101, 499, 2), zufall(3, 9)), () => durch(zufall(3, 25), ungerade(2, 9, 1)), () => mal(ungerade(2, 9, 1), ungerade(2, 9, 2))],
    schwer: [
      () => durch(ungerade(11, 99, 1), ungerade(11, 45, 2)),
      () => { const a = ungerade(2, 9, 1), c = zufall(2, 9), b = ungerade(101, 199, 1); return rechne(`${d(b)} - ${d(a)} \\cdot ${c}`, b - a * c, ['Punkt vor Strich.'], `${d(b)} - ${d(a * c)} = ${d(b - a * c)}`); },
      () => { const s = ungerade(2, 9, 1), a = ungerade(11, 49, 1), b = r6(10 - a); return rechne(`${d(a)} \\cdot ${d(s)} + ${d(b)} \\cdot ${d(s)}`, 10 * s, ['Klammere den gemeinsamen Faktor aus.', `\\(${d(a)} + ${d(b)} = 10\\)`], `(${d(a)} + ${d(b)}) \\cdot ${d(s)} = 10 \\cdot ${d(s)} = ${d(10 * s)}`); },
      () => { const x = ungerade(11, 99, 1), a = wahl([0.4, 0.5, 0.8, 1.2, 2.5]); return teil({ titel: 'Lücke', frage: `Welche Zahl gehört in das Kästchen? \\(\\square \\cdot ${d(a)} = ${d(x * a)}\\)`, tex: `\\square \\cdot ${d(a)} = ${d(x * a)}`, label: '\\square =', soll: x, form: 'dez', tipps: ['Die Umkehrung von „mal“ ist „geteilt“.', `Rechne \\(${d(x * a)} : ${d(a)}\\).`], loesung: `\\square = ${d(x * a)} : ${d(a)} = ${d(x)}` }); },
    ],
  },
  runden: {
    leicht: [() => rundTeil(ungerade(101, 9999, 2), 0), () => rundTeil(ungerade(101, 9999, 2), 1)],
    mittel: [() => rundTeil(ungerade(10001, 99999, 3), 2), () => rundTeil(ungerade(100001, 999999, 4), 3), () => rundTeil(r6(zufall(1, 30) + wahl([0.996, 0.995, 0.997])), 2)],
    schwer: [grenzen, grenzen, runRechnen],
  },
  sach: {
    leicht: [kasse, band],
    mittel: [rueckgeld, kilopreis, zaun],
    schwer: [angebote, sparen],
  },
};

export function neueAufgabe(stufe, art) {
  return baue(V, stufe, art, { n: art === 'sach' ? 3 : 4, text: (a) => (a === 'runden' ? 'Runde.' : a === 'sach' ? 'Löse die Sachaufgaben.' : 'Rechne mit Dezimalzahlen.') });
}
export const dezimal = Object.assign(neueAufgabe, { arten });
