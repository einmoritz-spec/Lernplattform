// Trainer für Klasse 5/6 – jede Funktion liefert neueAufgabe(stufe) für ein Modul

import { Bruch } from '../core/bruch.js';
import { wahl, zufall, nichtNull, mischen, zahlWert, dezTex } from './gemeinsam.js';
import { zahlTeil, auswahlTeil, teilAufgabe, als, artTeile } from './potenzen/gemeinsam.js';

const B = (z, n = 1) => new Bruch(z, n);
const d = (v) => String(+(+v).toFixed(6)).replace('.', '{,}');
const dt = (v) => String(+(+v).toFixed(6)).replace('.', ',');
const ggt = (a, b) => (b ? ggt(b, a % b) : a);
const kgv = (a, b) => (a * b) / ggt(a, b);
const nimm = (vorrat, stufe, n = 4, art) => (art ? artTeile(vorrat, stufe, art, n) : mischen(vorrat[stufe].filter((g) => !g.neu)).slice(0, n).map((g) => g()));
const neu = (g) => Object.assign(g, { neu: true });
// Aufgabenarten an eine Trainerfunktion hängen; 'mix' wählt zufällig
const mitArten = (fn, arten) => Object.assign((stufe, art) => fn(stufe, art === 'mix' ? wahl(arten).id : art), { arten });
const A = (...l) => l.map(([id, titel]) => ({ id, titel }));
const JN = [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }];

// ---------- Rechenregeln ----------
export const rechenregeln = mitArten((stufe, art) => teilAufgabe(art === 'gesetze' ? 'Rechne vorteilhaft mit den Rechengesetzen.' : art === 'potenz' ? 'Berechne die Potenzen.' : art === 'kopf' ? 'Rechne im Kopf.' : 'Berechne – achte auf die Reihenfolge.', nimm({
  leicht: [
    neu(als('potenz', () => { const a = zufall(11, 20); return zahlTeil({ tex: `${a}^2`, soll: a * a, tipps: [`\\(${a}^2 = ${a} \\cdot ${a}\\)`], loesung: `${a} \\cdot ${a} = ${a * a}`, falsch: [{ wert: 2 * a, hinweis: 'Quadrieren heißt mit sich selbst malnehmen, nicht verdoppeln.' }] }); })),
    neu(als('potenz', () => { const n = zufall(2, 6); return zahlTeil({ tex: `10^{${n}}`, soll: 10 ** n, tipps: ['Die Hochzahl gibt die Anzahl der Nullen an.'], loesung: `${10 ** n}`, falsch: [{ wert: 10 * n, hinweis: 'Zehnerpotenz: eine 1 mit so vielen Nullen, wie die Hochzahl angibt.' }] }); })),
    neu(als('gesetze', () => { const a = zufall(13, 87), m = zufall(12, 79); const b = 100 - a; return zahlTeil({ tex: `${a} + ${m} + ${b}`, soll: a + m + b, tipps: [`Kommutativgesetz: \\(${a} + ${b} = 100\\) zuerst.`], loesung: `${a} + ${b} + ${m} = 100 + ${m} = ${100 + m}` }); })),
    als('vorrang', () => { const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 20); return zahlTeil({ tex: `${c} + ${a} \\cdot ${b}`, soll: c + a * b, tipps: ['Punkt vor Strich.'], loesung: `${c} + ${a * b} = ${c + a * b}`, falsch: [{ wert: (c + a) * b, hinweis: 'Punkt vor Strich: Erst multiplizieren.' }] }); }),
    als('vorrang', () => { const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 9); return zahlTeil({ tex: `(${a} + ${b}) \\cdot ${c}`, soll: (a + b) * c, tipps: ['Klammern zuerst.'], loesung: `${a + b} \\cdot ${c} = ${(a + b) * c}`, falsch: [{ wert: a + b * c, hinweis: 'Klammern zuerst.' }] }); }),
    als('kopf', () => { const a = zufall(12, 99), b = zufall(12, 99); return zahlTeil({ tex: `${a} + ${b}`, soll: a + b, tipps: ['Zehner und Einer getrennt addieren.'], loesung: `${a + b}` }); }),
    als('kopf', () => { const q = zufall(3, 12), b = zufall(3, 9); return zahlTeil({ tex: `${q * b} : ${b}`, soll: q, tipps: ['Welche Zahl mal \\(' + b + '\\) ergibt die erste Zahl?'], loesung: `${q}` }); }),
  ],
  mittel: [
    als('vorrang', () => { const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 6), e = zufall(10, 60); return zahlTeil({ tex: `${e} - ${a} \\cdot ${b} + ${c * 4} : ${c}`, soll: e - a * b + 4, tipps: ['Erst alle Punktrechnungen, dann von links nach rechts.'], loesung: `${e} - ${a * b} + 4 = ${e - a * b + 4}` }); }),
    als('gesetze', () => { const a = zufall(11, 49); return zahlTeil({ tex: `4 \\cdot ${a} \\cdot 25`, soll: 100 * a, tipps: ['Kommutativgesetz: \\(4 \\cdot 25 = 100\\) zuerst.'], loesung: `100 \\cdot ${a} = ${100 * a}` }); }),
    als('gesetze', () => { const a = zufall(2, 9), b = zufall(11, 19); return zahlTeil({ tex: `${a} \\cdot ${b}`, soll: a * b, tipps: [`Distributivgesetz: \\(${a} \\cdot 10 + ${a} \\cdot ${b - 10}\\)`], loesung: `${a * 10} + ${a * (b - 10)} = ${a * b}` }); }),
    als('potenz', () => { const a = zufall(2, 5), n = zufall(2, 4); return zahlTeil({ tex: `${a}^{${n}}`, soll: a ** n, tipps: [`\\(${a}^{${n}}\\) heißt: \\(${n}\\)-mal die ${a} multiplizieren.`], loesung: `${Array(n).fill(a).join(' \\cdot ')} = ${a ** n}`, falsch: [{ wert: a * n, hinweis: 'Potenz ist wiederholtes Multiplizieren, nicht \\(a \\cdot n\\).' }] }); }),
  ],
  schwer: [
    als('vorrang', () => { const a = zufall(2, 6), b = zufall(2, 6), c = zufall(1, 5); return zahlTeil({ tex: `${a * 10} - (${b} + ${c})^2 : ${b + c}`, soll: a * 10 - (b + c), tipps: ['Klammer, dann Potenz, dann Punkt, dann Strich.'], loesung: `${a * 10} - ${(b + c) ** 2} : ${b + c} = ${a * 10 - (b + c)}` }); }),
    als('gesetze', () => { const a = zufall(101, 199), b = zufall(101, 199); return zahlTeil({ tex: `${a} \\cdot 99`, soll: a * 99, tipps: [`\\(${a} \\cdot 100 - ${a}\\)`], loesung: `${a * 100} - ${a} = ${a * 99}` }); }),
    als('gesetze', () => { const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 9); return zahlTeil({ tex: `${a} \\cdot ${b} + ${a} \\cdot ${c}`, soll: a * (b + c), tipps: ['Ausklammern: \\(a \\cdot (b + c)\\).'], loesung: `${a} \\cdot ${b + c} = ${a * (b + c)}` }); }),
    als('potenz', () => { const x = zufall(2, 9), y = zufall(2, 4); return zahlTeil({ tex: `2^{${y}} \\cdot ${x} - ${x}^2`, soll: 2 ** y * x - x * x, tipps: ['Potenzen zuerst ausrechnen.'], loesung: `${2 ** y * x} - ${x * x} = ${2 ** y * x - x * x}` }); }),
  ],
}, stufe, 4, art)), A(['vorrang', 'Reihenfolge: Klammer, Punkt vor Strich'], ['gesetze', 'Rechengesetze: vorteilhaft rechnen'], ['potenz', 'Potenzen und Quadratzahlen'], ['kopf', 'Kopfrechnen']));

// ---------- Teilbarkeit und Primfaktoren ----------
function pfTeil(n) {
  const fak = []; let m = n; for (let p = 2; m > 1; p++) while (m % p === 0) { fak.push(p); m /= p; }
  const prim = (x) => x > 1 && [...Array(Math.floor(Math.sqrt(x)) - 1)].every((_, i) => x % (i + 2) !== 0);
  return {
    art: 'pf', tex: `${n}`, _pf: fak.join('*'),
    eingabe: { art: 'felder', felder: [{ name: 'v', label: `${n} =`, breit: true, platzhalter: 'z. B. 2·2·3', vorschau: false }] },
    pruefe: (w) => {
      const teile = w.v.replace(/\^(\d+)/g, (m0, e) => `^${e}`).split(/[*·x×]/).map((t) => t.trim()).filter(Boolean);
      const zahlen = teile.flatMap((t) => { const [b, e] = t.split('^'); return Array(+(e || 1)).fill(+b); });
      if (zahlen.some((z) => !Number.isInteger(z))) return { ok: false, hinweis: 'Schreibe die Faktoren mit · dazwischen, z. B. 2·2·3.' };
      if (zahlen.reduce((a, b) => a * b, 1) !== n) return { ok: false, hinweis: 'Das Produkt ergibt nicht ' + n + '.' };
      const nicht = zahlen.find((z) => !prim(z));
      if (nicht) return { ok: false, hinweis: `\\(${nicht}\\) ist keine Primzahl – weiter zerlegen.` };
      return { ok: true };
    },
    tipps: ['Teile immer wieder durch die kleinste mögliche Primzahl (2, 3, 5, 7, …).'], loesung: `\\(${n} = ${fak.join(' \\cdot ')}\\)`,
  };
}
const teilbarkeitAlt = (stufe) => {
  const regeln = [[2, 'die letzte Ziffer gerade ist'], [3, 'die Quersumme durch 3 teilbar ist'], [4, 'die letzten beiden Ziffern eine durch 4 teilbare Zahl bilden'], [5, 'die letzte Ziffer 0 oder 5 ist'], [9, 'die Quersumme durch 9 teilbar ist']];
  const t = () => { const [k, r] = wahl(regeln); const n = zufall(100, 9999); const ja = n % k === 0; return auswahlTeil({ titel: `Teilbar durch ${k}?`, frage: `Ist \\(${n}\\) durch \\(${k}\\) teilbar?`, optionen: JN, soll: ja ? 'ja' : 'nein', tipps: [`Eine Zahl ist durch ${k} teilbar, wenn ${r}.`], loesung: ja ? `ja: \\(${n} : ${k} = ${n / k}\\)` : `nein: \\(${n} : ${k} = ${Math.floor(n / k)}\\) Rest \\(${n % k}\\)` }); };
  const prim = () => { const n = wahl([51, 57, 61, 67, 71, 73, 79, 83, 87, 89, 91, 97, 101, 103, 107, 111, 113, 119, 121, 127, 131, 133, 137, 139, 143, 149, 151, 157, 161, 163, 169, 173, 179, 187, 191, 193, 197, 199, 203, 209, 211, 221]); const p = [...Array(Math.floor(Math.sqrt(n)) - 1)].every((_, i) => n % (i + 2) !== 0); return auswahlTeil({ titel: 'Primzahl?', frage: `Ist \\(${n}\\) eine Primzahl?`, optionen: JN, soll: p ? 'ja' : 'nein', tipps: ['Prüfe die Teiler 2, 3, 5, 7, 11, 13 – bis zur Wurzel der Zahl reicht.'], loesung: p ? `ja, \\(${n}\\) ist eine Primzahl` : `nein – ${n} = ${[...Array(n)].map((_, i) => i + 2).find((q) => n % q === 0)} · ${n / [...Array(n)].map((_, i) => i + 2).find((q) => n % q === 0)}` }); };
  const pf = (lo, hi) => () => pfTeil(wahl([...Array(hi - lo)].map((_, i) => lo + i).filter((x) => [...Array(Math.floor(Math.sqrt(x)) - 1)].some((_, i) => x % (i + 2) === 0))));
  if (teilbarkeitAlt.art) {
    const a = teilbarkeitAlt.art; teilbarkeitAlt.art = null;
    const bereich = stufe === 'leicht' ? [12, 60] : stufe === 'mittel' ? [20, 200] : [100, 1000];
    const teile = a === 'regeln' ? [t(), t(), t(), t()] : a === 'prim' ? [prim(), prim(), prim(), prim()] : [pf(...bereich)(), pf(...bereich)(), pf(...bereich)()];
    return teilAufgabe(a === 'regeln' ? 'Teilbarkeitsregeln anwenden.' : a === 'prim' ? 'Primzahl oder nicht?' : 'Zerlege in Primfaktoren (Faktoren mit · trennen, z. B. 2·2·3).', teile);
  }
  const teile = stufe === 'leicht' ? [t(), t(), t(), prim()] : stufe === 'mittel' ? [t(), prim(), pf(20, 100)(), pf(20, 100)()] : [prim(), pf(100, 400)(), pf(100, 400)(), pf(400, 1000)()];
  return teilAufgabe(stufe === 'leicht' ? 'Teilbarkeitsregeln anwenden.' : 'Teilbarkeit und Primfaktorzerlegung (Faktoren mit · trennen, z. B. 2·2·3).', teile);
};
export const teilbarkeit = mitArten((stufe, art) => { teilbarkeitAlt.art = art || null; return teilbarkeitAlt(stufe); }, A(['regeln', 'Teilbarkeitsregeln'], ['prim', 'Primzahlen erkennen'], ['zerlegung', 'Primfaktorzerlegung']));

// ---------- ggT und kgV ----------
const ggtkgvAlt = (stufe) => {
  const paar = () => { const g = wahl(stufe === 'leicht' ? [2, 3, 4, 5, 6] : [4, 6, 8, 9, 12, 15]); let a, b; do { a = g * zufall(2, stufe === 'schwer' ? 12 : 7); b = g * zufall(2, stufe === 'schwer' ? 12 : 7); } while (a === b); return [a, b]; };
  const [a, b] = paar(), [c, e] = paar();
  const teile = [
    zahlTeil({ titel: 'ggT', tex: `\\text{ggT}(${a}, ${b})`, soll: ggt(a, b), tipps: ['Größte Zahl, die beide teilt – Teilermengen oder Primfaktoren vergleichen.'], loesung: `\\text{ggT}(${a}, ${b}) = ${ggt(a, b)}`, falsch: [{ wert: kgv(a, b), hinweis: 'Das ist das kgV.' }] }),
    zahlTeil({ titel: 'kgV', tex: `\\text{kgV}(${c}, ${e})`, soll: kgv(c, e), tipps: ['Kleinste Zahl, die Vielfaches von beiden ist.'], loesung: `\\text{kgV}(${c}, ${e}) = ${kgv(c, e)}`, falsch: [{ wert: c * e, hinweis: 'Das Produkt ist ein gemeinsames Vielfaches, aber nicht unbedingt das kleinste.' }] }),
  ];
  if (stufe !== 'leicht') teile.push(zahlTeil({ titel: 'Sachaufgabe', frage: `Zwei Busse fahren gleichzeitig ab. Der eine fährt alle ${c} Minuten, der andere alle ${e} Minuten. Nach wie vielen Minuten fahren sie wieder gleichzeitig ab?`, tex: 't', einheit: '\\text{ min}', soll: kgv(c, e), tipps: ['Gesucht ist ein gemeinsames Vielfaches.'], loesung: `\\text{kgV} = ${kgv(c, e)}\\text{ min}` }));
  if (stufe === 'schwer') teile.push(zahlTeil({ titel: 'Sachaufgabe', frage: `${a} Äpfel und ${b} Birnen sollen so auf Körbe verteilt werden, dass in jedem Korb gleich viele Äpfel und gleich viele Birnen liegen. Wie viele Körbe sind höchstens möglich?`, tex: 'n', soll: ggt(a, b), tipps: ['Gesucht ist ein gemeinsamer Teiler – der größte.'], loesung: `\\text{ggT} = ${ggt(a, b)}` }));
  return teilAufgabe('Größter gemeinsamer Teiler und kleinstes gemeinsames Vielfaches.', teile);
};

const paarG = (stufe) => { const g = wahl(stufe === 'leicht' ? [2, 3, 4, 5, 6] : [4, 6, 8, 9, 12, 15]); let a, b; do { a = g * zufall(2, stufe === 'schwer' ? 12 : 7); b = g * zufall(2, stufe === 'schwer' ? 12 : 7); } while (a === b); return [a, b]; };
const GGT = Object.fromEntries(['leicht', 'mittel', 'schwer'].map((st) => [st, [
  als('ggt', () => { const [a, b] = paarG(st); return zahlTeil({ titel: 'ggT', tex: `\\text{ggT}(${a}, ${b})`, soll: ggt(a, b), tipps: ['Größte Zahl, die beide teilt – Teilermengen oder Primfaktoren vergleichen.'], loesung: `\\text{ggT}(${a}, ${b}) = ${ggt(a, b)}`, falsch: [{ wert: kgv(a, b), hinweis: 'Das ist das kgV.' }] }); }),
  als('kgv', () => { const [a, b] = paarG(st); return zahlTeil({ titel: 'kgV', tex: `\\text{kgV}(${a}, ${b})`, soll: kgv(a, b), tipps: ['Kleinste Zahl, die Vielfaches von beiden ist.'], loesung: `\\text{kgV}(${a}, ${b}) = ${kgv(a, b)}`, falsch: [{ wert: a * b, hinweis: 'Das Produkt ist ein gemeinsames Vielfaches, aber nicht unbedingt das kleinste.' }] }); }),
  ...(st === 'leicht' ? [] : [als('ggt', () => { const g = wahl([2, 3, 4]); const [a, b, c] = [g * 3, g * 5, g * 7].map((x) => x * wahl([1, 2])); return zahlTeil({ titel: 'ggT von drei Zahlen', tex: `\\text{ggT}(${a}, ${b}, ${c})`, soll: ggt(ggt(a, b), c), tipps: ['Erst ggT der ersten beiden, dann mit der dritten.'], loesung: `${ggt(ggt(a, b), c)}` }); })]),
  als('sach', () => { const [c, e] = paarG(st); return zahlTeil({ titel: 'Busse', frage: `Zwei Busse fahren gleichzeitig ab. Der eine fährt alle ${c} Minuten, der andere alle ${e} Minuten. Nach wie vielen Minuten fahren sie wieder gleichzeitig ab?`, tex: 't', einheit: '\\text{ min}', soll: kgv(c, e), tipps: ['Gesucht ist ein gemeinsames Vielfaches – das kleinste.'], loesung: `\\text{kgV}(${c}, ${e}) = ${kgv(c, e)}\\text{ min}` }); }),
  als('sach', () => { const [a, b] = paarG(st); return zahlTeil({ titel: 'Körbe', frage: `${a} Äpfel und ${b} Birnen sollen so auf Körbe verteilt werden, dass in jedem Korb gleich viele Äpfel und gleich viele Birnen liegen. Wie viele Körbe sind höchstens möglich?`, tex: 'n', soll: ggt(a, b), tipps: ['Gesucht ist ein gemeinsamer Teiler – der größte.'], loesung: `\\text{ggT}(${a}, ${b}) = ${ggt(a, b)}` }); }),
  als('sach', () => { const [a, b] = paarG(st); return zahlTeil({ titel: 'Quadratische Fliesen', frage: `Ein Raum ist ${a} dm lang und ${b} dm breit. Er soll mit möglichst großen quadratischen Fliesen ohne Zuschnitt ausgelegt werden. Wie lang ist eine Fliesenseite?`, tex: 's', einheit: '\\text{ dm}', soll: ggt(a, b), tipps: ['Die Seitenlänge muss beide Maße teilen.'], loesung: `\\text{ggT}(${a}, ${b}) = ${ggt(a, b)}\\text{ dm}` }); }),
]]));
export const ggtkgv = mitArten((stufe, art) => (art ? teilAufgabe(art === 'sach' ? 'Löse mit ggT oder kgV.' : 'Größter gemeinsamer Teiler und kleinstes gemeinsames Vielfaches.', nimm(GGT, stufe, 3, art)) : ggtkgvAlt(stufe)), A(['ggt', 'Größter gemeinsamer Teiler'], ['kgv', 'Kleinstes gemeinsames Vielfaches'], ['sach', 'Sachaufgaben mit ggT und kgV']));

// ---------- Gleichungen mit Umkehraufgabe ----------
export const umkehraufgabe = mitArten((stufe, art) => teilAufgabe(art === 'raetsel' ? 'Löse die Zahlenrätsel.' : 'Löse mit der Umkehraufgabe.', nimm({
  leicht: [
    neu(als('raetsel', () => { const x = zufall(3, 30), b = zufall(4, 25); return zahlTeil({ titel: 'Zahlenrätsel', frage: `Ich denke mir eine Zahl und addiere ${b}. Ich erhalte ${x + b}. Welche Zahl?`, tex: 'x', soll: x, tipps: ['Rückwärts rechnen: subtrahieren.'], loesung: `${x + b} - ${b} = ${x}` }); })),
    neu(als('raetsel', () => { const x = zufall(2, 12), a = zufall(3, 9); return zahlTeil({ titel: 'Zahlenrätsel', frage: `Wenn ich meine Zahl mit ${a} multipliziere, erhalte ich ${a * x}. Welche Zahl ist es?`, tex: 'x', soll: x, tipps: ['Umkehraufgabe: dividieren.'], loesung: `${a * x} : ${a} = ${x}` }); })),
    als('einschritt', () => { const x = zufall(3, 40), a = zufall(5, 50); return zahlTeil({ tex: `x + ${a} = ${x + a} \\Rightarrow x`, soll: x, tipps: ['Umkehraufgabe: subtrahieren.'], loesung: `x = ${x + a} - ${a} = ${x}` }); }),
    als('einschritt', () => { const x = zufall(20, 90), a = zufall(3, 19); return zahlTeil({ tex: `x - ${a} = ${x - a} \\Rightarrow x`, soll: x, tipps: ['Umkehraufgabe: addieren.'], loesung: `x = ${x - a} + ${a} = ${x}`, falsch: [{ wert: x - 2 * a, hinweis: 'Umkehraufgabe von „minus“ ist „plus“.' }] }); }),
    als('einschritt', () => { const x = zufall(2, 12), a = zufall(2, 9); return zahlTeil({ tex: `${a} \\cdot x = ${a * x} \\Rightarrow x`, soll: x, tipps: ['Umkehraufgabe: dividieren.'], loesung: `x = ${a * x} : ${a} = ${x}` }); }),
    als('einschritt', () => { const x = zufall(2, 12) * 3, a = 3; return zahlTeil({ tex: `x : ${a} = ${x / a} \\Rightarrow x`, soll: x, tipps: ['Umkehraufgabe: multiplizieren.'], loesung: `x = ${x / a} \\cdot ${a} = ${x}` }); }),
  ],
  mittel: [
    als('zweischritt', () => { const x = zufall(2, 12), a = zufall(2, 9), b = zufall(1, 20); return zahlTeil({ tex: `${a} \\cdot x + ${b} = ${a * x + b} \\Rightarrow x`, soll: x, tipps: [`Erst \\(-${b}\\), dann \\(: ${a}\\).`], loesung: `${a}x = ${a * x} \\Rightarrow x = ${x}` }); }),
    als('zweischritt', () => { const x = zufall(2, 12), a = zufall(2, 9), b = zufall(1, 15); return zahlTeil({ tex: `${a} \\cdot x - ${b} = ${a * x - b} \\Rightarrow x`, soll: x, tipps: [`Erst \\(+${b}\\), dann \\(: ${a}\\).`], loesung: `${a}x = ${a * x} \\Rightarrow x = ${x}` }); }),
    als('zweischritt', () => { const x = zufall(2, 9) * 4, b = zufall(1, 9); return zahlTeil({ tex: `x : 4 + ${b} = ${x / 4 + b} \\Rightarrow x`, soll: x, tipps: [`Erst \\(-${b}\\), dann \\(\\cdot 4\\).`], loesung: `x : 4 = ${x / 4} \\Rightarrow x = ${x}` }); }),
  ],
  schwer: [
    als('zweischritt', () => { const x = zufall(2, 9), a = zufall(2, 6), b = zufall(2, 9); return zahlTeil({ tex: `${a} \\cdot (x + ${b}) = ${a * (x + b)} \\Rightarrow x`, soll: x, tipps: [`Erst \\(: ${a}\\), dann \\(-${b}\\).`], loesung: `x + ${b} = ${x + b} \\Rightarrow x = ${x}` }); }),
    als('raetsel', () => { const x = zufall(2, 9), b = zufall(2, 20); return zahlTeil({ titel: 'Zahlenrätsel', frage: `Ich denke mir eine Zahl, verdreifache sie und addiere ${b}. Das Ergebnis ist ${3 * x + b}. Welche Zahl?`, tex: 'x', soll: x, tipps: ['Rückwärts rechnen: erst subtrahieren, dann teilen.'], loesung: `(${3 * x + b} - ${b}) : 3 = ${x}` }); }),
    als('raetsel', () => { const x = zufall(10, 30), b = zufall(3, 9); return zahlTeil({ titel: 'Zahlenrätsel', frage: `Wenn man von einer Zahl ${b} abzieht und das Ergebnis halbiert, erhält man ${(x - b) / 2}. Welche Zahl?`.replace(/(\d+)\.5/, '$1,5'), tex: 'x', soll: x, tipps: ['Rückwärts: verdoppeln, dann addieren.'], loesung: `${dt((x - b) / 2)} \\cdot 2 + ${b} = ${x}` }); }),
  ],
}, stufe, stufe === 'leicht' || art ? 4 : 3, art)), A(['einschritt', 'Ein Rechenschritt'], ['zweischritt', 'Zwei Rechenschritte'], ['raetsel', 'Zahlenrätsel']));

// ---------- Bruchrechnen ----------
const bTex = (b) => b.tex();
export const bruchrechnen = mitArten((stufe, art) => {
  const br = () => { let b; do { b = B(zufall(1, 8), zufall(2, 9)); } while (b.n === 1); return b; };
  const vorrat = {
    leicht: [
      neu(als('kuerzen', () => { let z, n; do { z = zufall(1, 5); n = z + zufall(1, 6); } while (ggt(z, n) > 1); const k = wahl([2, 3, 4, 5, 6]); return zahlTeil({ titel: 'Erweitern', frage: `Erweitere \\(\\frac{${z}}{${n}}\\) auf den Nenner ${n * k}. Wie heißt der neue Zähler?`, tex: '\\text{Zähler}', soll: z * k, tipps: [`Der Nenner wurde mit \\(${k}\\) multipliziert – der Zähler auch.`], loesung: `\\frac{${z}}{${n}} = \\frac{${z * k}}{${n * k}}`, falsch: [{ wert: z + (n * k - n), hinweis: 'Beim Erweitern wird multipliziert, nicht addiert.' }] }); })),
      neu(als('anteile', () => { const n = wahl([20, 24, 25, 30, 36]), k = wahl([2, 3, 4, 5, 6].filter((x) => n % x === 0)), z = wahl([1, 2, 3].filter((y) => y < k)); const teil = (n / k) * z; return zahlTeil({ titel: 'Anteil als Bruch', frage: `Von ${n} Kindern einer Klasse spielen ${teil} ein Instrument. Welcher Anteil ist das (gekürzter Bruch)?`, tex: '\\text{Anteil}', soll: teil / n, tipps: ['Anteil = Teil : Ganzes, dann kürzen.'], loesung: `\\frac{${teil}}{${n}} = ${bTex(B(teil, n))}` }); })),
      als('addieren', () => { const n = zufall(3, 12), a = zufall(1, n - 1), b = zufall(1, n - 1); const s = B(a + b, n); return zahlTeil({ tex: `\\frac{${a}}{${n}} + \\frac{${b}}{${n}}`, soll: s.wert, tipps: ['Gleiche Nenner: Zähler addieren, Nenner bleibt.'], loesung: `\\frac{${a + b}}{${n}}${B(a + b, n).n !== n ? ` = ${bTex(s)}` : ''}`, falsch: [{ wert: (a + b) / (2 * n), hinweis: 'Den Nenner nicht addieren.' }] }); }),
      als('kuerzen', () => { const g = zufall(2, 6), z = zufall(1, 7), n = z + zufall(1, 7); return zahlTeil({ titel: 'Kürzen', tex: `\\frac{${z * g}}{${n * g}}`, soll: z / n, tipps: [`Zähler und Nenner durch denselben Teiler teilen.`], loesung: `${bTex(B(z, n))}` }); }),
      als('anteile', () => { const z = zufall(1, 5), n = z + zufall(1, 5), k = zufall(2, 6); return zahlTeil({ titel: 'Anteil', frage: `Wie viel sind \\(\\frac{${z}}{${n}}\\) von \\(${n * k * 10}\\) €?`, tex: 'x', einheit: '\\text{ €}', soll: z * k * 10, tipps: ['Erst durch den Nenner teilen, dann mal den Zähler.'], loesung: `${n * k * 10} : ${n} \\cdot ${z} = ${z * k * 10}\\text{ €}` }); }),
    ],
    mittel: [
      als('addieren', () => { const p = br(), q = br(); return zahlTeil({ tex: `${bTex(p)} + ${bTex(q)}`, soll: p.add(q).wert, tipps: ['Gleichnamig machen (Hauptnenner), dann Zähler addieren.'], loesung: `${bTex(p.add(q))}`, falsch: [{ wert: (p.z + q.z) / (p.n + q.n), hinweis: 'Nenner werden nicht addiert.' }] }); }),
      als('addieren', () => { let p, q; do { p = br(); q = br(); } while (p.wert <= q.wert); return zahlTeil({ tex: `${bTex(p)} - ${bTex(q)}`, soll: p.sub(q).wert, tipps: ['Hauptnenner bilden.'], loesung: `${bTex(p.sub(q))}` }); }),
      als('multiplizieren', () => { const p = br(), q = br(); return zahlTeil({ tex: `${bTex(p)} \\cdot ${bTex(q)}`, soll: p.mul(q).wert, tipps: ['Zähler mal Zähler, Nenner mal Nenner.'], loesung: `${bTex(p.mul(q))}` }); }),
      als('multiplizieren', () => { const p = br(), q = br(); return zahlTeil({ tex: `${bTex(p)} : ${bTex(q)}`, soll: p.div(q).wert, tipps: ['Mit dem Kehrwert multiplizieren.'], loesung: `${bTex(p)} \\cdot ${bTex(B(q.n, q.z))} = ${bTex(p.div(q))}`, falsch: [{ wert: p.mul(q).wert, hinweis: 'Beim Dividieren mit dem Kehrwert multiplizieren.' }] }); }),
    ],
    schwer: [
      als('addieren', () => { const g = zufall(1, 3), p = br(), q = br(); const s = B(g).add(p).sub(q); return zahlTeil({ tex: `${g}${bTex(p)} - ${bTex(q)}`, soll: s.wert, tipps: ['Gemischte Zahl erst in einen Bruch umwandeln.'], loesung: `${bTex(s)}` }); }),
      als('gemischt', () => { const p = br(), q = br(), r = br(); const s = p.add(q.mul(r)); return zahlTeil({ tex: `${bTex(p)} + ${bTex(q)} \\cdot ${bTex(r)}`, soll: s.wert, tipps: ['Punkt vor Strich.'], loesung: `${bTex(s)}`, falsch: [{ wert: p.add(q).mul(r).wert, hinweis: 'Punkt vor Strich.' }] }); }),
      als('anteile', () => { const n = wahl([3, 4, 5, 8]), z = zufall(1, n - 1), ges = zufall(2, 6) * n * 3; return zahlTeil({ titel: 'Rest', frage: `Von ${ges} Schülerinnen und Schülern fahren \\(\\frac{${z}}{${n}}\\) mit dem Rad, \\(\\frac{1}{3}\\) vom Rest mit dem Bus. Wie viele fahren mit dem Bus?`, tex: 'x', soll: (ges - (ges * z) / n) / 3, tipps: ['Erst den Rest berechnen, dann davon ein Drittel.'], loesung: `${ges - (ges * z) / n} : 3 = ${(ges - (ges * z) / n) / 3}`, falsch: [{ wert: ges / 3, hinweis: '„Vom Rest“ – nicht von allen.' }] }); }),
    ],
  };
  return teilAufgabe('Berechne. Ergebnisse als gekürzter Bruch (z. B. 7/12) oder Zahl.', nimm(vorrat, stufe, art ? 4 : stufe === 'leicht' || stufe === 'schwer' ? 3 : 4, art));
}, A(['kuerzen', 'Kürzen und erweitern'], ['addieren', 'Addieren und subtrahieren'], ['multiplizieren', 'Multiplizieren und dividieren'], ['anteile', 'Anteile berechnen'], ['gemischt', 'Gemischte Aufgaben']));

// ---------- Bruch ↔ Dezimalzahl ----------
export const bruchdezimal = mitArten((stufe, art) => teilAufgabe(art === 'vergleichen' ? 'Vergleiche.' : 'Wandle um.', nimm({
  leicht: [
    neu(als('vergleichen', () => { const [z, n] = wahl([[3, 4], [2, 5], [1, 4], [3, 5], [7, 10], [1, 2]]); const v = z / n, w = +(v + wahl([-0.05, 0.05, 0.1, -0.1])).toFixed(2); return zahlTeil({ titel: 'Größere Zahl', frage: `Welche Zahl ist größer: \\(\\frac{${z}}{${n}}\\) oder \\(${d(w)}\\)? Gib die größere als Dezimalzahl an.`, tex: 'x', soll: Math.max(v, w), tipps: ['Den Bruch in eine Dezimalzahl umwandeln, dann vergleichen.'], loesung: `\\frac{${z}}{${n}} = ${d(v)}${v > w ? ' >' : ' <'} ${d(w)}` }); })),
    neu(als('vergleichen', () => { const l = mischen([[1, 2], [2, 5], [3, 4], [1, 5], [7, 10]]).slice(0, 3); const max = l.reduce((m, q) => Math.max(m, q[0] / q[1]), 0); return zahlTeil({ titel: 'Größter Bruch', frage: `Welcher Bruch ist am größten: ${l.map(([z, n]) => `\\(\\frac{${z}}{${n}}\\)`).join(', ')}? Gib ihn als Dezimalzahl an.`, tex: 'x', soll: max, tipps: ['Alle als Dezimalzahl schreiben oder gleichnamig machen.'], loesung: `${l.map(([z, n]) => `\\frac{${z}}{${n}} = ${d(z / n)}`).join(';\\ ')}` }); })),
    als('bruchdez', () => { const [z, n] = wahl([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 10], [7, 10], [1, 8]]); return zahlTeil({ tex: `\\frac{${z}}{${n}}`, soll: z / n, tipps: ['Auf Zehntel, Hundertstel oder Tausendstel erweitern.'], loesung: `${d(z / n)}` }); }),
    als('dezbruch', () => { const v = zufall(1, 99) / 100; return zahlTeil({ titel: 'Als Bruch', frage: `Schreibe \\(${d(v)}\\) als gekürzten Bruch.`, tex: `${d(v)}`, soll: v, tipps: ['Nachkommastellen geben den Nenner: 0,25 = 25/100.'], loesung: `${d(v)} = ${bTex(B(Math.round(v * 100), 100))}` }); }),
    als('prozent', () => { const p = wahl([5, 10, 20, 25, 40, 50, 75]); return zahlTeil({ titel: 'Prozent', frage: `Wie viel Prozent sind \\(${bTex(B(p, 100))}\\)?`, tex: 'p', einheit: '\\,\\%', soll: p, tipps: ['Auf Hundertstel erweitern.'], loesung: `${p}\\,\\%` }); }),
  ],
  mittel: [
    als('bruchdez', () => { const [z, n] = wahl([[3, 8], [5, 8], [7, 20], [9, 25], [11, 40]]); return zahlTeil({ tex: `\\frac{${z}}{${n}}`, soll: z / n, tipps: ['Zähler durch Nenner teilen (schriftlich).'], loesung: `${d(z / n)}` }); }),
    als('dezbruch', () => { const v = zufall(1, 999) / 1000; return zahlTeil({ titel: 'Als Bruch', frage: `Schreibe \\(${d(v)}\\) als gekürzten Bruch.`, tex: `${d(v)}`, soll: v, tipps: ['Drei Nachkommastellen: Tausendstel.'], loesung: `${bTex(B(Math.round(v * 1000), 1000))}` }); }),
    als('bruchdez', () => { const [z, n] = wahl([[1, 3], [2, 3], [1, 6], [5, 6], [1, 9]]); return zahlTeil({ titel: 'Periode', frage: `Wandle \\(\\frac{${z}}{${n}}\\) in eine Dezimalzahl um (auf drei Stellen gerundet).`, tex: `\\frac{${z}}{${n}}`, soll: z / n, tol: 0.0006, tipps: ['Es entsteht eine Periode.'], loesung: `${d(+(z / n).toFixed(3))}\\ldots` }); }),
  ],
  schwer: [
    als('dezbruch', () => { const v = wahl([0.125, 0.375, 0.625, 0.875, 1.25, 2.75]); return zahlTeil({ titel: 'Als Bruch', frage: `Schreibe \\(${d(v)}\\) als gekürzten Bruch.`, tex: `${d(v)}`, soll: v, tipps: ['Tausendstel, dann kürzen.'], loesung: `${bTex(Bruch.ausDezimal(v))}` }); }),
    als('vergleichen', () => { const [z, n] = wahl([[1, 3], [2, 9], [4, 11], [1, 7]]); return zahlTeil({ titel: 'Ordnen', frage: `Welche Zahl ist größer: \\(\\frac{${z}}{${n}}\\) oder \\(${d(+(z / n + 0.01).toFixed(2))}\\)? Gib die größere an.`, tex: 'x', soll: +(z / n + 0.01).toFixed(2), tipps: ['Beide als Dezimalzahl schreiben und vergleichen.'], loesung: `${d(+(z / n + 0.01).toFixed(2))}` }); }),
    als('prozent', () => { const p = wahl([12.5, 37.5, 62.5, 87.5]); return zahlTeil({ titel: 'Prozent als Bruch', frage: `Schreibe \\(${d(p)}\\,\\%\\) als gekürzten Bruch.`, tex: 'x', soll: p / 100, tipps: ['Prozent heißt Hundertstel: 12,5 % = 0,125.'], loesung: `${bTex(Bruch.ausDezimal(p / 100))}` }); }),
  ],
}, stufe, art ? 4 : 3, art)), A(['bruchdez', 'Bruch in Dezimalzahl'], ['dezbruch', 'Dezimalzahl in Bruch'], ['prozent', 'Prozentschreibweise'], ['vergleichen', 'Vergleichen und ordnen']));

// ---------- Einheiten ----------
const EINH = {
  laenge: { e: ['mm', 'cm', 'dm', 'm', 'km'], f: [1, 10, 100, 1000, 1e6] },
  masse: { e: ['mg', 'g', 'kg', 't'], f: [1, 1000, 1e6, 1e9] },
  zeit: { e: ['s', 'min', 'h'], f: [1, 60, 3600] },
  flaeche: { e: ['mm^2', 'cm^2', 'dm^2', 'm^2'], f: [1, 100, 1e4, 1e6] },
  volumen: { e: ['cm^3', 'dm^3', 'm^3'], f: [1, 1000, 1e6] },
};
export const einheiten = mitArten((stufe, art) => {
  const arten = art ? [art, art, art, art] : stufe === 'leicht' ? ['laenge', 'masse', 'zeit'] : stufe === 'mittel' ? ['laenge', 'masse', 'zeit', 'flaeche'] : ['flaeche', 'volumen', 'zeit', 'masse'];
  const teile = mischen(arten).slice(0, 4).map((a) => {
    const E = EINH[a]; let i, j, wert, soll;
    do {
      do { i = zufall(0, E.e.length - 1); j = zufall(0, E.e.length - 1); } while (i === j || Math.abs(i - j) > (stufe === 'leicht' ? 1 : 2));
      wert = a === 'zeit' ? (i > j ? zufall(1, 12) / wahl([1, 2, 4]) : zufall(1, 20) * (j === 2 && i === 0 ? 360 : 15)) : stufe === 'leicht' ? zufall(2, 90) : zufall(1, 999) / wahl([1, 10]);
      soll = (wert * E.f[i]) / E.f[j];
    } while (Math.abs(soll * 1000 - Math.round(soll * 1000)) > 1e-6);
    const ex = (s) => s.replace('^', '^{') + (s.includes('^') ? '}' : '');
    return zahlTeil({ tex: `${d(wert)}\\,\\text{${E.e[i].split('^')[0]}}${E.e[i].includes('^') ? `^${E.e[i].split('^')[1]}` : ''}`, label: '=', einheit: `\\,\\text{${E.e[j].split('^')[0]}}${E.e[j].includes('^') ? `^${E.e[j].split('^')[1]}` : ''}`, soll, tol: Math.abs(soll) * 1e-9 + 1e-9, tipps: [`Umrechnungszahl: ${a === 'zeit' ? '60' : a === 'flaeche' ? '100' : a === 'volumen' ? '1000' : a === 'masse' ? '1000' : '10 bzw. 1000'}. Größere Einheit → kleinere: multiplizieren.`], loesung: `${d(wert)}\\,\\text{${ex(E.e[i])}} = ${d(soll)}\\,\\text{${ex(E.e[j])}}`.replace(/\\text\{([a-z]+)\^\{(\d)\}\}/g, '\\text{$1}^$2'), falsch: [{ wert: (wert * E.f[j]) / E.f[i], hinweis: 'Falsche Richtung: In die kleinere Einheit wird die Zahl größer.' }] });
  });
  return teilAufgabe('Rechne in die angegebene Einheit um.', teile);
}, A(['laenge', 'Längen'], ['masse', 'Massen'], ['zeit', 'Zeit'], ['flaeche', 'Flächeninhalte'], ['volumen', 'Volumen']));

// ---------- Maßstab ----------
export const massstab = (stufe) => {
  const M = wahl(stufe === 'leicht' ? [100, 1000, 10000] : [25000, 50000, 100000, 200000]);
  const karte = zufall(2, 12) + (stufe === 'leicht' ? 0 : wahl([0, 0.5]));
  const real = karte * M; // cm
  const teile = [
    zahlTeil({ titel: 'Wirklichkeit', frage: `Maßstab 1 : ${M.toLocaleString('de-DE')}. Auf der Karte sind es ${dt(karte)} cm. Wie lang ist die Strecke in Wirklichkeit?`, tex: 's', einheit: stufe === 'leicht' ? '\\text{ m}' : '\\text{ km}', soll: stufe === 'leicht' ? real / 100 : real / 100000, tol: 1e-6, tipps: ['Kartenlänge mal Maßstabszahl, dann umrechnen.'], loesung: `${dt(karte)} \\cdot ${M} = ${real}\\text{ cm} = ${stufe === 'leicht' ? `${d(real / 100)}\\text{ m}` : `${d(real / 100000)}\\text{ km}`}` }),
  ];
  const realKm = zufall(2, 30), kartenCm = (realKm * 100000) / M;
  if (stufe !== 'leicht') teile.push(zahlTeil({ titel: 'Karte', frage: `Maßstab 1 : ${M.toLocaleString('de-DE')}. Wie lang sind ${realKm} km auf der Karte?`, tex: 'k', einheit: '\\text{ cm}', soll: kartenCm, tol: 1e-6, tipps: ['km in cm umrechnen, dann durch die Maßstabszahl teilen.'], loesung: `${realKm * 100000} : ${M} = ${d(kartenCm)}\\text{ cm}` }));
  if (stufe === 'schwer') teile.push(zahlTeil({ titel: 'Maßstab bestimmen', frage: `Eine Strecke von 3 km ist auf einem Plan 6 cm lang. Gib die Maßstabszahl an (1 : ?).`, tex: '1 :', label: '', soll: 50000, tipps: ['3 km = 300 000 cm, durch 6 teilen.'], loesung: '1 : 50\\,000' }));
  if (stufe === 'leicht') teile.push(zahlTeil({ titel: 'Vergrößerung', frage: 'Eine Ameise ist 4 mm lang. Im Buch ist sie im Maßstab 10 : 1 abgebildet. Wie lang ist das Bild?', tex: 'b', einheit: '\\text{ cm}', soll: 4, tipps: ['10 : 1 heißt: zehnmal so groß.'], loesung: '40\\text{ mm} = 4\\text{ cm}' }));
  return teilAufgabe('Maßstab.', teile);
};

// ---------- Dezimalbrüche ----------
export const dezimal = mitArten((stufe, art) => teilAufgabe(art === 'runden' ? 'Runde.' : art === 'sach' ? 'Löse die Sachaufgaben.' : 'Rechne mit Dezimalzahlen.', nimm({
  leicht: [
    neu(als('runden', () => { const a = zufall(1001, 9999) / 100, st = wahl([0, 1]); return zahlTeil({ titel: 'Runden', frage: `Runde \\(${d(a)}\\) auf ${st ? 'Zehntel' : 'Ganze'}.`, tex: 'x', soll: +a.toFixed(st), tipps: [`Schau auf die ${st ? 'zweite Nachkommastelle' : 'erste Nachkommastelle'}: ab 5 aufrunden.`], loesung: `${d(a)} \\approx ${d(+a.toFixed(st))}` }); })),
    neu(als('runden', () => { const a = zufall(10001, 99999) / 1000; return zahlTeil({ titel: 'Runden', frage: `Runde \\(${d(a)}\\) auf Hundertstel.`, tex: 'x', soll: +a.toFixed(2), tipps: ['Auf die dritte Nachkommastelle schauen.'], loesung: `${d(a)} \\approx ${d(+a.toFixed(2))}` }); })),
    neu(als('sach', () => { const p = [zufall(89, 399) / 100, zufall(49, 299) / 100, zufall(99, 599) / 100]; const s2 = +(p[0] + p[1] + p[2]).toFixed(2); return zahlTeil({ titel: 'Kassenzettel', frage: `Auf dem Kassenzettel stehen ${p.map((x) => x.toFixed(2).replace('.', ',') + ' €').join(', ')}. Wie viel kostet alles zusammen?`, tex: 'x', einheit: '\\text{ €}', soll: s2, tipps: ['Komma unter Komma addieren.'], loesung: `${d(s2)}\\text{ €}` }); })),
    neu(als('sach', () => { const l = zufall(12, 45) / 10, n = zufall(3, 8); return zahlTeil({ titel: 'Stoffband', frage: `Ein Band ist ${dt(l * n)} m lang und wird in ${n} gleich lange Stücke geschnitten. Wie lang ist ein Stück?`, tex: 'x', einheit: '\\text{ m}', soll: l, tipps: ['Dividieren durch eine natürliche Zahl.'], loesung: `${d(l * n)} : ${n} = ${d(l)}\\text{ m}` }); })),
    als('addsub', () => { const a = zufall(11, 999) / 10, b = zufall(11, 999) / 100; return zahlTeil({ tex: `${d(a)} + ${d(b)}`, soll: +(a + b).toFixed(6), tipps: ['Komma unter Komma schreiben.'], loesung: `${d(+(a + b).toFixed(6))}` }); }),
    als('addsub', () => { const a = zufall(500, 999) / 10, b = zufall(11, 499) / 100; return zahlTeil({ tex: `${d(a)} - ${d(b)}`, soll: +(a - b).toFixed(6), tipps: ['Komma unter Komma, fehlende Stellen mit 0 auffüllen.'], loesung: `${d(+(a - b).toFixed(6))}` }); }),
    als('multdiv', () => { const a = zufall(11, 999) / 100, k = wahl([10, 100, 1000]); return zahlTeil({ tex: `${d(a)} \\cdot ${k}`, soll: +(a * k).toFixed(6), tipps: ['Komma um so viele Stellen nach rechts, wie die Stufenzahl Nullen hat.'], loesung: `${d(+(a * k).toFixed(6))}` }); }),
  ],
  mittel: [
    als('multdiv', () => { const a = zufall(11, 99) / 10, b = zufall(2, 9) / 10; return zahlTeil({ tex: `${d(a)} \\cdot ${d(b)}`, soll: +(a * b).toFixed(6), tipps: ['Ohne Komma multiplizieren, dann so viele Nachkommastellen wie beide Faktoren zusammen.'], loesung: `${d(+(a * b).toFixed(6))}`, falsch: [{ wert: a * b * 10, hinweis: 'Zähle die Nachkommastellen beider Faktoren zusammen.' }] }); }),
    als('multdiv', () => { const q = zufall(11, 99) / 10, b = zufall(2, 9); return zahlTeil({ tex: `${d(+(q * b).toFixed(6))} : ${b}`, soll: q, tipps: ['Beim Überschreiten des Kommas im Ergebnis das Komma setzen.'], loesung: `${d(q)}` }); }),
    als('multdiv', () => { const q = zufall(2, 9), b = zufall(2, 9) / 10; return zahlTeil({ tex: `${d(+(q * b).toFixed(6))} : ${d(b)}`, soll: q, tipps: ['Kommas in beiden Zahlen gleich weit verschieben, bis der Divisor ganz ist.'], loesung: `${d(+(q * b * 10).toFixed(6))} : ${b * 10} = ${q}` }); }),
  ],
  schwer: [
    als('multdiv', () => { const a = zufall(11, 99) / 100, b = zufall(11, 99) / 10, c = zufall(2, 9); return zahlTeil({ tex: `${d(b)} - ${d(a)} \\cdot ${c}`, soll: +(b - a * c).toFixed(6), tipps: ['Punkt vor Strich.'], loesung: `${d(b)} - ${d(+(a * c).toFixed(6))} = ${d(+(b - a * c).toFixed(6))}` }); }),
    als('sach', () => { const p = zufall(11, 99) / 100, m = zufall(2, 9); return zahlTeil({ titel: 'Einkauf', frage: `${m} Brötchen kosten je ${dt(p)} €. Du bezahlst mit 10 €. Wie viel bekommst du zurück?`, tex: 'x', einheit: '\\text{ €}', soll: +(10 - p * m).toFixed(6), tipps: ['Gesamtpreis berechnen, von 10 € abziehen.'], loesung: `10 - ${d(+(p * m).toFixed(6))} = ${d(+(10 - p * m).toFixed(6))}\\text{ €}` }); }),
    als('runden', () => { const a = zufall(101, 999) / 100; return zahlTeil({ titel: 'Runden', frage: `Runde \\(${d(a * 1.37)}\\) auf eine Nachkommastelle.`.replace(/(\d+[.,]\d{4})\d+/, '$1'), tex: 'x', soll: +(+(a * 1.37).toFixed(4)).toFixed(1), tipps: ['Auf die zweite Nachkommastelle schauen: ab 5 aufrunden.'], loesung: `${d(+(+(a * 1.37).toFixed(4)).toFixed(1))}` }); }),
  ],
}, stufe, art ? 4 : 3, art)), A(['addsub', 'Addieren und subtrahieren'], ['multdiv', 'Multiplizieren und dividieren'], ['runden', 'Runden'], ['sach', 'Sachaufgaben mit Geld und Längen']));

// ---------- Dreisatz ----------
const dreisatzAlt = (stufe) => {
  const t = [];
  const m = zufall(2, 8), p = zufall(2, 9) / 2, n = zufall(3, 12);
  t.push(zahlTeil({ titel: 'Proportional', frage: `${m} Hefte kosten ${dt(m * p)} €. Wie viel kosten ${n} Hefte?`, tex: 'x', einheit: '\\text{ €}', soll: n * p, tipps: ['Erst auf 1 Heft, dann auf die gesuchte Anzahl.'], loesung: `${dt(m * p)} : ${m} \\cdot ${n} = ${d(n * p)}\\text{ €}` }));
  const a = wahl([2, 3, 4, 6]), tage = wahl([12, 18, 24, 36]), b = wahl([3, 4, 6, 8, 9].filter((x) => x !== a && (a * tage) % x === 0));
  if (stufe !== 'leicht' && b) t.push(zahlTeil({ titel: 'Antiproportional', frage: `${a} Personen brauchen für eine Arbeit ${tage} Stunden. Wie lange brauchen ${b} Personen?`, tex: 't', einheit: '\\text{ h}', soll: (a * tage) / b, tipps: ['Mehr Personen – weniger Zeit: erst auf 1 Person (mal), dann auf die neue Anzahl (geteilt).'], loesung: `${tage} \\cdot ${a} : ${b} = ${d((a * tage) / b)}\\text{ h}`, falsch: [{ wert: (tage * b) / a, hinweis: 'Das ist antiproportional: Mehr Personen brauchen weniger Zeit.' }] }));
  const l = zufall(20, 60), km = zufall(2, 6) * 100;
  t.push(zahlTeil({ titel: 'Verbrauch', frage: `Ein Auto braucht auf ${km} km ${l} Liter. Wie viel braucht es auf 100 km?`, tex: 'V', einheit: '\\text{ l}', soll: (l * 100) / km, tol: 0.006, tipps: ['Durch die Anzahl der Hunderter teilen.'], loesung: `${l} : ${km / 100} = ${d((l * 100) / km)}\\text{ l}` }));
  if (stufe === 'schwer') { const k = wahl([4, 5, 6]), w = wahl([8, 10, 12]), z = wahl([2, 3]); t.push(zahlTeil({ titel: 'Zweifacher Dreisatz', frage: `${k} Pumpen leeren ein Becken in ${w} Stunden. Wie lange brauchen ${k * z} Pumpen für ein halb so großes Becken?`, tex: 't', einheit: '\\text{ h}', soll: w / z / 2, tipps: ['Erst die Pumpenzahl berücksichtigen, dann die Beckengröße.'], loesung: `${w} : ${z} : 2 = ${d(w / z / 2)}\\text{ h}` })); }
  return teilAufgabe('Dreisatz: proportional und antiproportional.', t);
};

const ZUORD = [{ id: 'p', text: 'proportional' }, { id: 'a', text: 'antiproportional' }, { id: 'n', text: 'weder noch' }];
const DREISATZ = {
  leicht: [
    als('prop', () => { const m = zufall(2, 8), p = zufall(2, 9) / 2; let n; do { n = zufall(3, 12); } while (n === m); return zahlTeil({ titel: 'Hefte', frage: `${m} Hefte kosten ${dt(m * p)} €. Wie viel kosten ${n} Hefte?`, tex: 'x', einheit: '\\text{ €}', soll: n * p, tipps: ['Erst auf 1 Heft, dann auf die gesuchte Anzahl.'], loesung: `${dt(m * p)} : ${m} \\cdot ${n} = ${d(n * p)}\\text{ €}` }); }),
    als('prop', () => { const g = wahl([200, 250, 300]), pers = 4, neu2 = wahl([2, 6, 8, 10]); return zahlTeil({ titel: 'Rezept', frage: `Für ${pers} Personen braucht man ${g} g Mehl. Wie viel Mehl braucht man für ${neu2} Personen?`, tex: 'm', einheit: '\\text{ g}', soll: (g / pers) * neu2, tipps: ['Erst auf 1 Person, dann auf die neue Personenzahl.'], loesung: `${g} : ${pers} \\cdot ${neu2} = ${d((g / pers) * neu2)}\\text{ g}` }); }),
    als('anti', () => { const a = wahl([2, 3, 4, 6]), tage = wahl([12, 18, 24, 36]), b = wahl([3, 4, 6, 8, 9].filter((x) => x !== a && (a * tage) % x === 0)); return zahlTeil({ titel: 'Arbeit teilen', frage: `${a} Personen brauchen für eine Arbeit ${tage} Stunden. Wie lange brauchen ${b} Personen?`, tex: 't', einheit: '\\text{ h}', soll: (a * tage) / b, tipps: ['Mehr Personen – weniger Zeit: erst auf 1 Person (mal), dann auf die neue Anzahl (geteilt).'], loesung: `${tage} \\cdot ${a} : ${b} = ${d((a * tage) / b)}\\text{ h}`, falsch: [{ wert: (tage * b) / a, hinweis: 'Das ist antiproportional: Mehr Personen brauchen weniger Zeit.' }] }); }),
    als('anti', () => { const st = wahl([24, 36, 48]), k = wahl([4, 6, 8].filter((x) => st % x === 0)), k2 = wahl([2, 3, 12].filter((x) => st % x === 0 && x !== k)); return zahlTeil({ titel: 'Gummibärchen', frage: `Eine Tüte Gummibärchen reicht für ${k} Kinder mit je ${st / k} Stück. Wie viele bekommt jedes Kind, wenn ${k2} Kinder teilen?`, tex: 'x', soll: st / k2, tipps: ['Erst die Gesamtzahl berechnen, dann neu aufteilen.'], loesung: `${k} \\cdot ${st / k} = ${st};\\ ${st} : ${k2} = ${st / k2}` }); }),
    als('erkennen', () => { const [txt, soll] = wahl([['Anzahl Brötchen → Preis', 'p'], ['Anzahl der Arbeiter → benötigte Zeit (gleiche Arbeit)', 'a'], ['Alter eines Kindes → Körpergröße', 'n'], ['Geschwindigkeit → Fahrzeit für dieselbe Strecke', 'a'], ['Menge Benzin → Preis an der Zapfsäule', 'p'], ['Seitenlänge eines Quadrats → Flächeninhalt', 'n']]); return auswahlTeil({ titel: 'Zuordnung erkennen', frage: `Welche Zuordnung liegt vor? ${txt}`, optionen: ZUORD, soll, tipps: ['Proportional: doppelt so viel → doppelt so viel. Antiproportional: doppelt so viel → halb so viel.'], loesung: soll === 'p' ? 'proportional (je mehr, desto mehr – im gleichen Verhältnis)' : soll === 'a' ? 'antiproportional (doppelt so viel → halb so viel)' : 'weder noch – kein festes Verhältnis' }); }),
  ],
  mittel: [
    als('prop', () => { const l = zufall(20, 60), km = zufall(2, 6) * 100; return zahlTeil({ titel: 'Verbrauch', frage: `Ein Auto braucht auf ${km} km ${l} Liter. Wie viel braucht es auf 100 km?${Number.isInteger((l * 10000) / km) ? '' : ' (zwei Nachkommastellen)'}`, tex: 'V', einheit: '\\text{ l}', soll: (l * 100) / km, tol: 0.006, tipps: ['Durch die Anzahl der Hunderter teilen.'], loesung: `${l} : ${km / 100} = ${d((l * 100) / km)}\\text{ l}` }); }),
    als('prop', () => { const h = wahl([3, 4, 5, 6]), lohn = wahl([12.5, 13, 14, 15.5]), h2 = h + zufall(2, 6); return zahlTeil({ titel: 'Lohn', frage: `Für ${h} Stunden Arbeit bekommt Mia ${dt(h * lohn)} €. Wie viel bekommt sie für ${h2} Stunden?`, tex: 'L', einheit: '\\text{ €}', soll: h2 * lohn, tipps: ['Erst den Lohn für 1 Stunde berechnen.'], loesung: `${dt(h * lohn)} : ${h} \\cdot ${h2} = ${d(h2 * lohn)}\\text{ €}` }); }),
    als('anti', () => { const v = wahl([60, 80, 100, 120]), t = wahl([2, 3, 4]), v2 = wahl([40, 50, 80, 90, 120, 150, 160].filter((x) => x !== v && (v * t * 4) % x === 0)); return zahlTeil({ titel: 'Fahrzeit', frage: `Bei ${v} km/h dauert eine Fahrt ${t} Stunden. Wie lange dauert sie bei ${v2} km/h?`, tex: 't', einheit: '\\text{ h}', soll: (v * t) / v2, tipps: ['Schneller → kürzere Zeit: antiproportional.'], loesung: `${v} \\cdot ${t} : ${v2} = ${d((v * t) / v2)}\\text{ h}` }); }),
    als('zweifach', () => { const m = wahl([2, 3, 4]), st = wahl([120, 180, 240]), h = wahl([2, 3]), m2 = wahl([5, 6]), h2 = wahl([4, 5]); const proMh = st / (m * h); return zahlTeil({ titel: 'Maschinen', frage: `${m} Maschinen stellen in ${h} Stunden ${st} Teile her. Wie viele Teile stellen ${m2} Maschinen in ${h2} Stunden her?`, tex: 'n', soll: proMh * m2 * h2, tipps: ['Erst: 1 Maschine in 1 Stunde.', `\\(${st} : ${m} : ${h} = ${d(proMh)}\\)`], loesung: `${st} : ${m} : ${h} \\cdot ${m2} \\cdot ${h2} = ${d(proMh * m2 * h2)}` }); }),
    als('erkennen', () => { const k = wahl([2, 3, 4]), ys = [12, 12 * k]; const xs = [3, 3 * k]; const anti = Math.random() < 0.5; const y2 = anti ? 12 / k : 12 * k; return auswahlTeil({ titel: 'Tabelle prüfen', frage: `Zu \\(x = ${xs[0]}\\) gehört \\(y = 12\\), zu \\(x = ${xs[1]}\\) gehört \\(y = ${d(y2)}\\). Welche Zuordnung kann das sein?`, optionen: ZUORD.slice(0, 2), soll: anti ? 'a' : 'p', tipps: ['Quotient \\(\\frac{y}{x}\\) gleich → proportional; Produkt \\(x \\cdot y\\) gleich → antiproportional.'], loesung: anti ? `antiproportional: \\(${xs[0]} \\cdot 12 = ${xs[1]} \\cdot ${d(y2)}\\)` : `proportional: \\(\\frac{12}{${xs[0]}} = \\frac{${d(y2)}}{${xs[1]}}\\)` }); void ys; }),
  ],
  schwer: [
    als('zweifach', () => { const k = wahl([4, 5, 6]), w = wahl([12, 18, 24]), z = wahl([2, 3]); return zahlTeil({ titel: 'Pumpen', frage: `${k} Pumpen leeren ein Becken in ${w} Stunden. Wie lange brauchen ${k * z} Pumpen für ein halb so großes Becken?`, tex: 't', einheit: '\\text{ h}', soll: w / z / 2, tipps: ['Erst die Pumpenzahl berücksichtigen, dann die Beckengröße.'], loesung: `${w} : ${z} : 2 = ${d(w / z / 2)}\\text{ h}` }); }),
    als('anti', () => { const t = wahl([10, 12, 15]), kuehe = wahl([20, 30]); const k2 = kuehe + 10; const tage = (kuehe * t) / k2; return zahlTeil({ titel: 'Futtervorrat', frage: `Ein Futtervorrat reicht für ${kuehe} Kühe ${t} Tage. Wie lange reicht er für ${k2} Kühe?`, tex: 't', einheit: '\\text{ Tage}', soll: tage, tol: 0.006, tipps: ['Mehr Kühe → kürzere Zeit (antiproportional).', `\\(${kuehe} \\cdot ${t} : ${k2}\\)`], loesung: `${kuehe} \\cdot ${t} : ${k2} \\approx ${d(+tage.toFixed(2))}\\text{ Tage}` }); }),
    als('zweifach', () => { const a = wahl([4, 6]), t = wahl([3, 4, 5]), f = a * t * wahl([10, 12]), a2 = wahl([3, 8, 12].filter((x) => x !== a)), f2 = f * wahl([2, 1.5]); const tage = (f2 / f) * ((a * t) / a2); return zahlTeil({ titel: 'Pflastern', frage: `${a} Arbeiter pflastern in ${t} Tagen ${f} m² Fläche. Wie viele Tage brauchen ${a2} Arbeiter für ${d(f2)} m²?${Number.isInteger(tage * 100) ? '' : ' (zwei Nachkommastellen)'}`, tex: 't', einheit: '\\text{ Tage}', soll: tage, tol: 0.006, tipps: ['Erst: Wie viel schafft 1 Arbeiter an 1 Tag?', `\\(${f} : ${a} : ${t} = ${d(f / a / t)}\\) m² pro Arbeiter und Tag.`], loesung: `${d(f2)} : (${a2} \\cdot ${d(f / a / t)}) ${Number.isInteger(tage * 100) ? '=' : '\\approx'} ${d(+tage.toFixed(2))}\\text{ Tage}` }); }),
    als('prop', () => { const l = wahl([5.5, 6, 6.5, 7]), tank = wahl([40, 45, 50]); return zahlTeil({ titel: 'Reichweite', frage: `Ein Auto verbraucht ${dt(l)} l auf 100 km. Wie weit kommt es mit ${tank} l? (ganze km)`, tex: 's', einheit: '\\text{ km}', soll: Math.round((tank / l) * 100), tol: 0.6, tipps: ['Wie oft passen die Liter für 100 km in den Tank?'], loesung: `${tank} : ${dt(l)} \\cdot 100 \\approx ${Math.round((tank / l) * 100)}\\text{ km}` }); }),
    als('anti', () => { const n = wahl([6, 8, 12]), b = wahl([30, 40, 60]), n2 = wahl([4, 10, 15, 20].filter((x) => (n * b) % x === 0)); return zahlTeil({ titel: 'Fliesen', frage: `Für einen Boden braucht man ${n * b} kleine Fliesen. Wie viele Reihen werden es, wenn in jede Reihe ${n2} Fliesen passen?`, tex: 'r', soll: (n * b) / n2, tipps: ['Gesamtzahl durch Fliesen pro Reihe.'], loesung: `${n * b} : ${n2} = ${(n * b) / n2}` }); }),
  ],
};
const dreisatzArt = (stufe, art) => teilAufgabe(art === 'erkennen' ? 'Proportional oder antiproportional?' : 'Löse mit dem Dreisatz.', nimm(DREISATZ, stufe, art === 'erkennen' ? 3 : 3, art));
export const dreisatz = mitArten((stufe, art) => (art ? dreisatzArt(stufe, art) : dreisatzAlt(stufe)), A(['prop', 'Proportionale Zuordnungen'], ['anti', 'Antiproportionale Zuordnungen'], ['zweifach', 'Zusammengesetzter Dreisatz'], ['erkennen', 'Zuordnungen erkennen']));

// ---------- Flächen und Volumen ----------
export const flaechen56 = (stufe) => teilAufgabe('Berechne.', nimm({
  leicht: [
    () => { const a = zufall(2, 15), b = zufall(2, 12); return zahlTeil({ titel: 'Rechteck – Fläche', frage: `Ein Rechteck ist ${a} cm lang und ${b} cm breit.`, tex: 'A', einheit: '\\text{ cm}^2', soll: a * b, tipps: ['\\(A = a \\cdot b\\)'], loesung: `${a} \\cdot ${b} = ${a * b}\\text{ cm}^2`, falsch: [{ wert: 2 * (a + b), hinweis: 'Das ist der Umfang.' }] }); },
    () => { const a = zufall(2, 15), b = zufall(2, 12); return zahlTeil({ titel: 'Rechteck – Umfang', frage: `Ein Rechteck ist ${a} cm lang und ${b} cm breit.`, tex: 'u', einheit: '\\text{ cm}', soll: 2 * (a + b), tipps: ['\\(u = 2a + 2b\\)'], loesung: `2 \\cdot ${a} + 2 \\cdot ${b} = ${2 * (a + b)}\\text{ cm}`, falsch: [{ wert: a * b, hinweis: 'Das ist die Fläche.' }, { wert: a + b, hinweis: 'Jede Seite kommt zweimal vor.' }] }); },
    () => { const a = zufall(2, 9); return zahlTeil({ titel: 'Würfel – Volumen', frage: `Ein Würfel hat die Kantenlänge ${a} cm.`, tex: 'V', einheit: '\\text{ cm}^3', soll: a ** 3, tipps: ['\\(V = a \\cdot a \\cdot a\\)'], loesung: `${a ** 3}\\text{ cm}^3` }); },
  ],
  mittel: [
    () => { const g = zufall(3, 14), h = zufall(2, 10); return zahlTeil({ titel: 'Dreieck', frage: `Ein Dreieck hat die Grundseite ${g} cm und die Höhe ${h} cm.`, tex: 'A', einheit: '\\text{ cm}^2', soll: (g * h) / 2, tol: 0.006, tipps: ['\\(A = \\frac{g \\cdot h}{2}\\)'], loesung: `\\frac{${g} \\cdot ${h}}{2} = ${d((g * h) / 2)}\\text{ cm}^2`, falsch: [{ wert: g * h, hinweis: 'Ein Dreieck ist halb so groß wie das Rechteck.' }] }); },
    () => { const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 9); return zahlTeil({ titel: 'Quader – Oberfläche', frage: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch.`, tex: 'O', einheit: '\\text{ cm}^2', soll: 2 * (a * b + a * c + b * c), tipps: ['Sechs Flächen, je zwei gleich.'], loesung: `${2 * (a * b + a * c + b * c)}\\text{ cm}^2` }); },
    () => { const A = zufall(3, 12) * zufall(2, 9), a = [2, 3, 4, 6].find((x) => A % x === 0) || 1; return zahlTeil({ titel: 'Seite gesucht', frage: `Ein Rechteck hat den Flächeninhalt ${A} cm² und die Länge ${a} cm. Wie breit ist es?`, tex: 'b', einheit: '\\text{ cm}', soll: A / a, tipps: ['\\(b = A : a\\)'], loesung: `${A} : ${a} = ${A / a}\\text{ cm}` }); },
  ],
  schwer: [
    () => { const a = zufall(6, 12), b = zufall(5, 10), c = zufall(2, a - 2), e = zufall(2, b - 2); return zahlTeil({ titel: 'Zusammengesetzte Fläche', frage: `Aus einem Rechteck (${a} cm × ${b} cm) wird an einer Ecke ein Rechteck (${c} cm × ${e} cm) ausgeschnitten. Wie groß ist die Restfläche?`, tex: 'A', einheit: '\\text{ cm}^2', soll: a * b - c * e, tipps: ['Große Fläche minus ausgeschnittene Fläche.'], loesung: `${a * b} - ${c * e} = ${a * b - c * e}\\text{ cm}^2` }); },
    () => { const l = zufall(3, 8) * 10, b = zufall(2, 5) * 10, h = zufall(2, 6) * 10; return zahlTeil({ titel: 'Aquarium', frage: `Ein Aquarium ist ${l} cm lang, ${b} cm breit und ${h} cm hoch. Wie viele Liter passen hinein? (1 l = 1 dm³)`, tex: 'V', einheit: '\\text{ l}', soll: (l * b * h) / 1000, tipps: ['In dm umrechnen: 10 cm = 1 dm.'], loesung: `${l / 10} \\cdot ${b / 10} \\cdot ${h / 10} = ${(l * b * h) / 1000}\\text{ l}`, falsch: [{ wert: l * b * h, hinweis: 'Das sind cm³ – noch in Liter umrechnen.' }] }); },
    () => { const a = zufall(2, 8); return zahlTeil({ titel: 'Kantenlänge verdoppeln', frage: `Die Kantenlänge eines Würfels wird verdoppelt. Wie viel Mal so groß wird das Volumen?`, tex: '\\text{Faktor}', soll: 8, tipps: ['\\((2a)^3 = 8a^3\\)'], loesung: '8', falsch: [{ wert: 2, hinweis: 'Alle drei Kanten werden verdoppelt.' }] }); },
  ],
}, stufe, 3));

// ---------- Winkelbeziehungen ----------
const winkelAlt = (stufe) => {
  const a = zufall(25, 155);
  const t = [
    zahlTeil({ titel: 'Nebenwinkel', frage: `Zwei Nebenwinkel: \\(\\alpha = ${a}^\\circ\\). Wie groß ist \\(\\beta\\)?`, tex: '\\beta', einheit: '^\\circ', soll: 180 - a, tipps: ['Nebenwinkel ergänzen sich zu 180°.'], loesung: `180^\\circ - ${a}^\\circ = ${180 - a}^\\circ` }),
    zahlTeil({ titel: 'Scheitelwinkel', frage: `Zwei Geraden schneiden sich. Ein Winkel ist ${a}°. Wie groß ist sein Scheitelwinkel?`, tex: '\\gamma', einheit: '^\\circ', soll: a, tipps: ['Scheitelwinkel sind gleich groß.'], loesung: `${a}^\\circ`, falsch: [{ wert: 180 - a, hinweis: 'Das ist der Nebenwinkel – der Scheitelwinkel liegt gegenüber.' }] }),
  ];
  const b = zufall(30, 80), c = zufall(30, 80);
  t.push(zahlTeil({ titel: 'Winkelsumme im Dreieck', frage: `In einem Dreieck ist \\(\\alpha = ${b}^\\circ\\) und \\(\\beta = ${c}^\\circ\\).`, tex: '\\gamma', einheit: '^\\circ', soll: 180 - b - c, tipps: ['Die Winkelsumme im Dreieck ist 180°.'], loesung: `180^\\circ - ${b}^\\circ - ${c}^\\circ = ${180 - b - c}^\\circ` }));
  if (stufe !== 'leicht') t.push(zahlTeil({ titel: 'Stufenwinkel', frage: `Zwei parallele Geraden werden von einer dritten geschnitten. Ein Winkel ist ${a}°. Wie groß ist der Wechselwinkel?`, tex: '\\delta', einheit: '^\\circ', soll: a, tipps: ['An Parallelen sind Stufen- und Wechselwinkel gleich groß.'], loesung: `${a}^\\circ` }));
  if (stufe === 'schwer') { const s = zufall(20, 75); t.push(zahlTeil({ titel: 'Gleichschenkliges Dreieck', frage: `In einem gleichschenkligen Dreieck ist der Winkel an der Spitze ${180 - 2 * s}°. Wie groß ist ein Basiswinkel?`, tex: '\\alpha', einheit: '^\\circ', soll: s, tipps: ['Die beiden Basiswinkel sind gleich, zusammen mit der Spitze 180°.'], loesung: `(180^\\circ - ${180 - 2 * s}^\\circ) : 2 = ${s}^\\circ` })); t.push(zahlTeil({ titel: 'Viereck', frage: `In einem Viereck sind drei Winkel 85°, 100° und ${a > 120 ? 70 : a}°. Wie groß ist der vierte?`, tex: '\\delta', einheit: '^\\circ', soll: 360 - 185 - (a > 120 ? 70 : a), tipps: ['Die Winkelsumme im Viereck ist 360°.'], loesung: `${360 - 185 - (a > 120 ? 70 : a)}^\\circ` })); }
  return teilAufgabe('Winkel an Geraden und in Figuren.', t);
};

const WINKEL = {
  leicht: [
    als('geraden', () => { const a = zufall(25, 155); return zahlTeil({ titel: 'Nebenwinkel', frage: `Zwei Nebenwinkel: \\(\\alpha = ${a}^\\circ\\). Wie groß ist \\(\\beta\\)?`, tex: '\\beta', einheit: '^\\circ', soll: 180 - a, tipps: ['Nebenwinkel ergänzen sich zu 180°.'], loesung: `180^\\circ - ${a}^\\circ = ${180 - a}^\\circ` }); }),
    als('geraden', () => { const a = zufall(25, 155); return zahlTeil({ titel: 'Scheitelwinkel', frage: `Zwei Geraden schneiden sich. Ein Winkel ist ${a}°. Wie groß ist sein Scheitelwinkel?`, tex: '\\gamma', einheit: '^\\circ', soll: a, tipps: ['Scheitelwinkel sind gleich groß.'], loesung: `${a}^\\circ`, falsch: [{ wert: 180 - a, hinweis: 'Das ist der Nebenwinkel – der Scheitelwinkel liegt gegenüber und ist gleich groß.' }] }); }),
    als('dreieck', () => { const b = zufall(30, 80), c = zufall(30, 80); return zahlTeil({ titel: 'Winkelsumme im Dreieck', frage: `In einem Dreieck ist \\(\\alpha = ${b}^\\circ\\) und \\(\\beta = ${c}^\\circ\\).`, tex: '\\gamma', einheit: '^\\circ', soll: 180 - b - c, tipps: ['Die Winkelsumme im Dreieck ist 180°.'], loesung: `180^\\circ - ${b}^\\circ - ${c}^\\circ = ${180 - b - c}^\\circ` }); }),
    als('dreieck', () => { const b = zufall(20, 70); return zahlTeil({ titel: 'Rechtwinkliges Dreieck', frage: `In einem rechtwinkligen Dreieck ist ein spitzer Winkel ${b}°. Wie groß ist der andere spitze Winkel?`, tex: '\\beta', einheit: '^\\circ', soll: 90 - b, tipps: ['Der rechte Winkel hat 90°, zusammen sind es 180°.'], loesung: `180^\\circ - 90^\\circ - ${b}^\\circ = ${90 - b}^\\circ` }); }),
    als('vieleck', () => { const w = [zufall(70, 110), zufall(70, 110), zufall(70, 110)]; return zahlTeil({ titel: 'Viereck', frage: `In einem Viereck sind drei Winkel ${w.join('°, ')}°. Wie groß ist der vierte?`, tex: '\\delta', einheit: '^\\circ', soll: 360 - w[0] - w[1] - w[2], tipps: ['Die Winkelsumme im Viereck ist 360°.'], loesung: `360^\\circ - ${w[0] + w[1] + w[2]}^\\circ = ${360 - w[0] - w[1] - w[2]}^\\circ`, falsch: [{ wert: 180 - w[0] - w[1] - w[2], hinweis: 'Im Viereck sind es 360°, nicht 180°.' }] }); }),
  ],
  mittel: [
    als('geraden', () => { const a = zufall(25, 155); return zahlTeil({ titel: 'Wechselwinkel', frage: `Zwei parallele Geraden werden von einer dritten geschnitten. Ein Winkel ist ${a}°. Wie groß ist der Wechselwinkel?`, tex: '\\delta', einheit: '^\\circ', soll: a, tipps: ['An Parallelen sind Stufen- und Wechselwinkel gleich groß.'], loesung: `${a}^\\circ` }); }),
    als('geraden', () => { const a = zufall(25, 155); return zahlTeil({ titel: 'Stufen- und Nebenwinkel', frage: `Zwei parallele Geraden werden von einer dritten geschnitten. An der ersten Parallele ist ein Winkel ${a}°. Wie groß ist der Nebenwinkel seines Stufenwinkels?`, tex: '\\varepsilon', einheit: '^\\circ', soll: 180 - a, tipps: ['Stufenwinkel ist gleich groß, der Nebenwinkel ergänzt zu 180°.'], loesung: `180^\\circ - ${a}^\\circ = ${180 - a}^\\circ` }); }),
    als('dreieck', () => { const s2 = zufall(20, 75); return zahlTeil({ titel: 'Gleichschenkliges Dreieck', frage: `In einem gleichschenkligen Dreieck ist der Winkel an der Spitze ${180 - 2 * s2}°. Wie groß ist ein Basiswinkel?`, tex: '\\alpha', einheit: '^\\circ', soll: s2, tipps: ['Die beiden Basiswinkel sind gleich, zusammen mit der Spitze 180°.'], loesung: `(180^\\circ - ${180 - 2 * s2}^\\circ) : 2 = ${s2}^\\circ` }); }),
    als('dreieck', () => { const b = zufall(30, 70), c = zufall(30, 70); return zahlTeil({ titel: 'Außenwinkel', frage: `In einem Dreieck ist \\(\\alpha = ${b}^\\circ\\) und \\(\\beta = ${c}^\\circ\\). Wie groß ist der Außenwinkel bei \\(\\gamma\\)?`, tex: "\\gamma'", einheit: '^\\circ', soll: b + c, tipps: ['Der Außenwinkel ist Nebenwinkel von \\(\\gamma\\).', 'Er ist so groß wie die beiden nicht anliegenden Innenwinkel zusammen.'], loesung: `\\gamma = ${180 - b - c}^\\circ,\\ \\gamma' = 180^\\circ - ${180 - b - c}^\\circ = ${b + c}^\\circ` }); }),
    als('vieleck', () => { const a = zufall(50, 80); return zahlTeil({ titel: 'Parallelogramm', frage: `In einem Parallelogramm ist ein Winkel ${a}°. Wie groß ist ein benachbarter Winkel?`, tex: '\\beta', einheit: '^\\circ', soll: 180 - a, tipps: ['Benachbarte Winkel im Parallelogramm ergänzen sich zu 180°.'], loesung: `180^\\circ - ${a}^\\circ = ${180 - a}^\\circ` }); }),
  ],
  schwer: [
    als('vieleck', () => { const n = wahl([5, 6, 8]); return zahlTeil({ titel: 'Regelmäßiges Vieleck', frage: `Wie groß ist ein Innenwinkel in einem regelmäßigen ${n}-Eck?`, tex: '\\alpha', einheit: '^\\circ', soll: ((n - 2) * 180) / n, tipps: ['Winkelsumme im n-Eck: \\((n - 2) \\cdot 180^\\circ\\).', 'Dann durch die Anzahl der Ecken teilen.'], loesung: `\\frac{${n - 2} \\cdot 180^\\circ}{${n}} = ${((n - 2) * 180) / n}^\\circ` }); }),
    als('dreieck', () => { const x = zufall(15, 35); return zahlTeil({ titel: 'Winkel mit Variable', frage: `In einem Dreieck ist \\(\\beta\\) doppelt so groß wie \\(\\alpha\\), und \\(\\gamma\\) ist ${180 - 3 * x - x}° größer als \\(\\alpha\\). Wie groß ist \\(\\alpha\\)?`, tex: '\\alpha', einheit: '^\\circ', soll: x, tipps: ['\\(\\alpha + 2\\alpha + (\\alpha + d) = 180^\\circ\\)'], loesung: `4\\alpha + ${180 - 4 * x} = 180 \\Rightarrow \\alpha = ${x}^\\circ` }); }),
    als('geraden', () => { const d2 = wahl([20, 30, 40, 50, 60]); const x = (180 + d2) / 2; return zahlTeil({ titel: 'Nebenwinkel mit Bedingung', frage: `Zwei Geraden schneiden sich. Ein Winkel ist um ${d2}° größer als sein Nebenwinkel. Wie groß ist der größere Winkel?`, tex: '\\alpha', einheit: '^\\circ', soll: x, tipps: ['\\(\\alpha + (\\alpha - ' + d2 + '^\\circ) = 180^\\circ\\)'], loesung: `2\\alpha - ${d2}^\\circ = 180^\\circ \\Rightarrow \\alpha = ${x}^\\circ`, falsch: [{ wert: x - d2, hinweis: 'Das ist der kleinere Winkel.' }] }); }),
  ],
};
export const winkelbeziehungen = mitArten((stufe, art) => (art ? teilAufgabe('Bestimme die gesuchten Winkel.', nimm(WINKEL, stufe, 3, art)) : winkelAlt(stufe)), A(['geraden', 'Winkel an Geraden'], ['dreieck', 'Winkel im Dreieck'], ['vieleck', 'Winkel in Vierecken und Vielecken']));

// ---------- Vierecke ----------
const viereckeAlt = (stufe) => {
  const g = zufall(3, 12), h = zufall(2, 9), a = zufall(4, 12), c = zufall(2, a - 1), e = zufall(3, 10), f = zufall(3, 10);
  const t = [
    (() => { const [frage, soll, tipp] = wahl([
      ['Welches Viereck hat vier gleich lange Seiten, aber nicht unbedingt rechte Winkel?', 'raute', 'Beim Rechteck sind nur gegenüberliegende Seiten gleich lang.'],
      ['Welches Viereck hat vier rechte Winkel, aber nicht unbedingt gleich lange Seiten?', 'rechteck', 'Das Quadrat hat zusätzlich gleich lange Seiten.'],
      ['Welches Viereck hat genau ein Paar paralleler Seiten?', 'trapez', 'Beim Parallelogramm sind beide Paare parallel.'],
      ['Bei welchem Viereck stehen die Diagonalen senkrecht aufeinander und eine halbiert die andere – aber die Seiten sind nicht alle gleich lang?', 'drachen', 'Zwei Paare benachbarter gleich langer Seiten.'],
      ['Welches Viereck hat zwei Paare paralleler Seiten, aber keine rechten Winkel und nicht alle Seiten gleich lang?', 'parallelogramm', 'Rechteck und Raute sind Sonderfälle davon.'],
    ]); return auswahlTeil({ titel: 'Eigenschaften', frage, optionen: mischen([{ id: 'raute', text: 'Raute' }, { id: 'rechteck', text: 'Rechteck' }, { id: 'drachen', text: 'Drachenviereck' }, { id: 'trapez', text: 'Trapez' }, { id: 'parallelogramm', text: 'Parallelogramm' }]), soll, tipps: [tipp], loesung: { raute: 'Raute', rechteck: 'Rechteck', trapez: 'Trapez', drachen: 'Drachenviereck', parallelogramm: 'Parallelogramm' }[soll] }); })(),
    zahlTeil({ titel: 'Parallelogramm', frage: `Ein Parallelogramm hat die Grundseite ${g} cm und die Höhe ${h} cm.`, tex: 'A', einheit: '\\text{ cm}^2', soll: g * h, tipps: ['\\(A = g \\cdot h\\) – nicht die schräge Seite nehmen.'], loesung: `${g} \\cdot ${h} = ${g * h}\\text{ cm}^2` }),
  ];
  if (stufe !== 'leicht') t.push(zahlTeil({ titel: 'Trapez', frage: `Ein Trapez hat die parallelen Seiten ${a} cm und ${c} cm und die Höhe ${h} cm.`, tex: 'A', einheit: '\\text{ cm}^2', soll: ((a + c) / 2) * h, tol: 0.006, tipps: ['\\(A = \\frac{a + c}{2} \\cdot h\\)'], loesung: `\\frac{${a} + ${c}}{2} \\cdot ${h} = ${d(((a + c) / 2) * h)}\\text{ cm}^2` }));
  if (stufe === 'schwer') { t.push(zahlTeil({ titel: 'Drachenviereck', frage: `Ein Drachenviereck hat die Diagonalen ${e} cm und ${f} cm.`, tex: 'A', einheit: '\\text{ cm}^2', soll: (e * f) / 2, tol: 0.006, tipps: ['\\(A = \\frac{e \\cdot f}{2}\\)'], loesung: `\\frac{${e} \\cdot ${f}}{2} = ${d((e * f) / 2)}\\text{ cm}^2` })); t.push(auswahlTeil({ titel: 'Haus der Vierecke', frage: 'Welche Aussage stimmt?', optionen: mischen([{ id: 'a', text: 'Jedes Quadrat ist ein Rechteck.' }, { id: 'b', text: 'Jedes Rechteck ist ein Quadrat.' }, { id: 'c', text: 'Jede Raute ist ein Quadrat.' }, { id: 'd', text: 'Jedes Trapez ist ein Parallelogramm.' }]), soll: 'a', tipps: ['Das Quadrat hat alle Eigenschaften der anderen Vierecke.'], loesung: 'Jedes Quadrat ist ein Rechteck.' })); }
  return teilAufgabe('Vierecke: Eigenschaften und Flächen.', t);
};

const VIER_EIG = [
  ['Welches Viereck hat vier gleich lange Seiten, aber nicht unbedingt rechte Winkel?', 'raute', 'Beim Rechteck sind nur gegenüberliegende Seiten gleich lang.'],
  ['Welches Viereck hat vier rechte Winkel, aber nicht unbedingt gleich lange Seiten?', 'rechteck', 'Das Quadrat hat zusätzlich gleich lange Seiten.'],
  ['Welches Viereck hat genau ein Paar paralleler Seiten?', 'trapez', 'Beim Parallelogramm sind beide Paare parallel.'],
  ['Bei welchem Viereck stehen die Diagonalen senkrecht aufeinander und eine halbiert die andere – aber die Seiten sind nicht alle gleich lang?', 'drachen', 'Zwei Paare benachbarter gleich langer Seiten.'],
  ['Welches Viereck hat zwei Paare paralleler Seiten, aber keine rechten Winkel und nicht alle Seiten gleich lang?', 'parallelogramm', 'Rechteck und Raute sind Sonderfälle davon.'],
  ['Welches Viereck hat vier gleich lange Seiten und vier rechte Winkel?', 'quadrat', 'Es ist Rechteck und Raute zugleich.'],
  ['Bei welchem Viereck sind die Diagonalen gleich lang und halbieren sich, stehen aber nicht senkrecht aufeinander?', 'rechteck', 'Beim Quadrat stünden sie zusätzlich senkrecht.'],
];
const VNAMEN = { raute: 'Raute', rechteck: 'Rechteck', trapez: 'Trapez', drachen: 'Drachenviereck', parallelogramm: 'Parallelogramm', quadrat: 'Quadrat' };
const eigTeil = () => { const [frage, soll, tipp] = wahl(VIER_EIG); return auswahlTeil({ titel: 'Eigenschaften', frage, optionen: mischen(Object.entries(VNAMEN).map(([id, text]) => ({ id, text }))), soll, tipps: [tipp], loesung: VNAMEN[soll] }); };
const VIERECK = {
  leicht: [
    als('eigenschaften', eigTeil), als('eigenschaften', eigTeil),
    als('eigenschaften', () => { const [txt, soll] = wahl([['Jedes Quadrat ist ein Rechteck.', 'ja'], ['Jedes Rechteck ist ein Quadrat.', 'nein'], ['Jede Raute ist ein Parallelogramm.', 'ja'], ['Jedes Trapez ist ein Parallelogramm.', 'nein'], ['Jedes Parallelogramm ist ein Trapez.', 'ja'], ['Jeder Drachen ist eine Raute.', 'nein']]); return auswahlTeil({ titel: 'Haus der Vierecke', frage: `Stimmt die Aussage? ${txt}`, optionen: JN, soll, tipps: ['Ein Sonderfall erfüllt alle Eigenschaften des allgemeineren Vierecks.'], loesung: soll === 'ja' ? 'ja, es ist ein Sonderfall davon' : 'nein, nicht immer' }); }),
    als('flaeche', () => { const g = zufall(3, 12), h = zufall(2, 9); return zahlTeil({ titel: 'Parallelogramm', frage: `Ein Parallelogramm hat die Grundseite ${g} cm und die Höhe ${h} cm.`, tex: 'A', einheit: '\\text{ cm}^2', soll: g * h, tipps: ['\\(A = g \\cdot h\\) – nicht die schräge Seite nehmen.'], loesung: `${g} \\cdot ${h} = ${g * h}\\text{ cm}^2` }); }),
    als('flaeche', () => { const a = zufall(3, 12), b = zufall(2, 9); return zahlTeil({ titel: 'Rechteck – Umfang', frage: `Ein Rechteck ist ${a} cm lang und ${b} cm breit. Berechne den Umfang.`, tex: 'u', einheit: '\\text{ cm}', soll: 2 * (a + b), tipps: ['\\(u = 2a + 2b\\)'], loesung: `2 \\cdot ${a} + 2 \\cdot ${b} = ${2 * (a + b)}\\text{ cm}` }); }),
    als('rueckwaerts', () => { const g = zufall(3, 12), h = zufall(2, 9); return zahlTeil({ titel: 'Höhe gesucht', frage: `Ein Parallelogramm hat den Flächeninhalt ${g * h} cm² und die Grundseite ${g} cm. Wie lang ist die Höhe?`, tex: 'h', einheit: '\\text{ cm}', soll: h, tipps: ['\\(h = A : g\\)'], loesung: `${g * h} : ${g} = ${h}\\text{ cm}` }); }),
    als('rueckwaerts', () => { const a = zufall(3, 12), b = zufall(2, 9); return zahlTeil({ titel: 'Seite gesucht', frage: `Ein Rechteck hat den Umfang ${2 * (a + b)} cm und die Länge ${a} cm. Wie breit ist es?`, tex: 'b', einheit: '\\text{ cm}', soll: b, tipps: ['Halber Umfang = Länge + Breite.'], loesung: `${a + b} - ${a} = ${b}\\text{ cm}` }); }),
  ],
  mittel: [
    als('flaeche', () => { const a = zufall(4, 12), c = zufall(2, a - 1), h = zufall(2, 9); return zahlTeil({ titel: 'Trapez', frage: `Ein Trapez hat die parallelen Seiten ${a} cm und ${c} cm und die Höhe ${h} cm.`, tex: 'A', einheit: '\\text{ cm}^2', soll: ((a + c) / 2) * h, tol: 0.006, tipps: ['\\(A = \\frac{a + c}{2} \\cdot h\\)'], loesung: `\\frac{${a} + ${c}}{2} \\cdot ${h} = ${d(((a + c) / 2) * h)}\\text{ cm}^2` }); }),
    als('flaeche', () => { const e = zufall(3, 10), f = zufall(3, 10); return zahlTeil({ titel: 'Raute', frage: `Eine Raute hat die Diagonalen ${e} cm und ${f} cm.`, tex: 'A', einheit: '\\text{ cm}^2', soll: (e * f) / 2, tol: 0.006, tipps: ['\\(A = \\frac{e \\cdot f}{2}\\)'], loesung: `\\frac{${e} \\cdot ${f}}{2} = ${d((e * f) / 2)}\\text{ cm}^2` }); }),
    als('rueckwaerts', () => { const a = zufall(5, 12), c = zufall(2, a - 1), h = zufall(2, 8); const A0 = ((a + c) / 2) * h; return zahlTeil({ titel: 'Trapezhöhe', frage: `Ein Trapez hat den Flächeninhalt ${d(A0).replace('{,}', ',')} cm² und die parallelen Seiten ${a} cm und ${c} cm. Wie hoch ist es?`, tex: 'h', einheit: '\\text{ cm}', soll: h, tipps: ['\\(h = A : \\frac{a + c}{2}\\)'], loesung: `${d(A0)} : ${d((a + c) / 2)} = ${h}\\text{ cm}` }); }),
    als('eigenschaften', eigTeil),
  ],
  schwer: [
    als('flaeche', () => { const e = zufall(3, 10), f = zufall(3, 10); return zahlTeil({ titel: 'Drachenviereck', frage: `Ein Drachenviereck hat die Diagonalen ${e} cm und ${f} cm.`, tex: 'A', einheit: '\\text{ cm}^2', soll: (e * f) / 2, tol: 0.006, tipps: ['\\(A = \\frac{e \\cdot f}{2}\\)'], loesung: `\\frac{${e} \\cdot ${f}}{2} = ${d((e * f) / 2)}\\text{ cm}^2` }); }),
    als('flaeche', () => { const a = zufall(6, 12), b = zufall(4, 8), c = zufall(2, a - 2); return zahlTeil({ titel: 'Zusammengesetzt', frage: `Ein Grundstück besteht aus einem Rechteck (${a} m × ${b} m) und einem daran anschließenden Dreieck mit Grundseite ${b} m und Höhe ${c} m.`, tex: 'A', einheit: '\\text{ m}^2', soll: a * b + (b * c) / 2, tol: 0.006, tipps: ['Teilflächen einzeln berechnen und addieren.'], loesung: `${a * b} + ${d((b * c) / 2)} = ${d(a * b + (b * c) / 2)}\\text{ m}^2` }); }),
    als('rueckwaerts', () => { const e = zufall(4, 12), f = zufall(4, 12); return zahlTeil({ titel: 'Diagonale gesucht', frage: `Eine Raute hat den Flächeninhalt ${d((e * f) / 2).replace('{,}', ',')} cm², eine Diagonale ist ${e} cm lang. Wie lang ist die andere?`, tex: 'f', einheit: '\\text{ cm}', soll: f, tipps: ['\\(f = 2A : e\\)'], loesung: `2 \\cdot ${d((e * f) / 2)} : ${e} = ${f}\\text{ cm}` }); }),
  ],
};
export const vierecke = mitArten((stufe, art) => (art ? teilAufgabe(art === 'eigenschaften' ? 'Vierecke und ihre Eigenschaften.' : 'Berechne.', nimm(VIERECK, stufe, art === 'eigenschaften' ? 3 : 3, art)) : viereckeAlt(stufe)), A(['eigenschaften', 'Eigenschaften und Haus der Vierecke'], ['flaeche', 'Flächeninhalt und Umfang'], ['rueckwaerts', 'Seiten und Höhen rückwärts']));

// ---------- Kenngrößen ----------
const kenngroessenAlt = (stufe) => {
  const n = stufe === 'leicht' ? 5 : stufe === 'mittel' ? 7 : 8;
  const daten = Array.from({ length: n }, () => zufall(1, 12) * (stufe === 'schwer' ? 1 : 1));
  if (stufe === 'schwer') daten[0] = daten[1];
  const s = [...daten].sort((x, y) => x - y), sum = daten.reduce((x, y) => x + y, 0);
  const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  const t = [
    zahlTeil({ titel: 'Mittelwert', frage: `Daten: \\(${daten.join(';\\ ')}\\)`, tex: '\\bar{x}', soll: sum / n, runden: !Number.isInteger(sum / n), tipps: ['Alle Werte addieren, durch die Anzahl teilen.'], loesung: `\\frac{${sum}}{${n}} ${Number.isInteger(sum / n) ? '=' : '\\approx'} ${dezTex(sum / n, 2)}` }),
    zahlTeil({ titel: 'Spannweite', frage: `Daten: \\(${daten.join(';\\ ')}\\)`, tex: 'w', soll: s[n - 1] - s[0], tipps: ['Größter minus kleinster Wert.'], loesung: `${s[n - 1]} - ${s[0]} = ${s[n - 1] - s[0]}` }),
  ];
  if (stufe !== 'leicht') t.push(zahlTeil({ titel: 'Median', frage: `Daten: \\(${daten.join(';\\ ')}\\)`, tex: '\\tilde{x}', soll: med, tipps: ['Sortieren, dann den mittleren Wert (bzw. Mittelwert der beiden mittleren).'], loesung: `\\text{sortiert: } ${s.join(';\\ ')} \\Rightarrow ${dezTex(med, 2)}` }));
  if (stufe === 'schwer') { const cnt = {}; daten.forEach((v) => { cnt[v] = (cnt[v] || 0) + 1; }); const mx = Math.max(...Object.values(cnt)); const mod = Object.keys(cnt).filter((k) => cnt[k] === mx).map(Number); if (mod.length === 1) t.push(zahlTeil({ titel: 'Modalwert', frage: `Daten: \\(${daten.join(';\\ ')}\\)`, tex: '\\text{Modalwert}', soll: mod[0], tipps: ['Der Wert, der am häufigsten vorkommt.'], loesung: `${mod[0]}` })); }
  return teilAufgabe('Kenngrößen einer Datenreihe.', t);
};

const KENN = {
  leicht: [
    als('rueckwaerts', () => { const n = 4, m = zufall(4, 9); const w = Array.from({ length: n - 1 }, () => zufall(1, 12)); const x = m * n - w.reduce((a, b) => a + b, 0); if (x < 0 || x > 20) return KENN.leicht[0](); return zahlTeil({ titel: 'Fehlender Wert', frage: `Vier Werte haben den Mittelwert ${m}. Drei davon sind ${w.join(', ')}. Wie heißt der vierte?`, tex: 'x', soll: x, tipps: ['Summe aller Werte = Mittelwert · Anzahl.', `\\(${m} \\cdot ${n} = ${m * n}\\)`], loesung: `${m * n} - ${w.reduce((a, b) => a + b, 0)} = ${x}` }); }),
    als('ausreisser', () => { const basis = Array.from({ length: 5 }, () => zufall(4, 9)); const aus = zufall(30, 60); const daten = mischen([...basis, aus]); const s = [...daten].sort((a, b) => a - b); return zahlTeil({ titel: 'Ausreißer', frage: `Daten: \\(${daten.join(';\\ ')}\\). Welcher Wert ist ein Ausreißer?`, tex: 'x', soll: aus, tipps: ['Ein Ausreißer liegt weit weg von allen anderen Werten.'], loesung: `${aus}` + ` – die übrigen liegen zwischen ${s[0]} und ${s[4]}` }); }),
  ],
  mittel: [
    als('rueckwaerts', () => { const n = 5, m = zufall(5, 12); const w = Array.from({ length: n - 1 }, () => zufall(2, 18)); const x = m * n - w.reduce((a, b) => a + b, 0); if (x < 0 || x > 25) return KENN.mittel[0](); return zahlTeil({ titel: 'Fehlender Wert', frage: `Fünf Spieler erzielen im Schnitt ${m} Punkte. Vier haben ${w.join(', ')} Punkte. Wie viele Punkte hat der fünfte?`, tex: 'x', soll: x, tipps: ['Gesamtpunktzahl = Mittelwert · Anzahl.'], loesung: `${m * n} - ${w.reduce((a, b) => a + b, 0)} = ${x}` }); }),
    als('ausreisser', () => { const basis = Array.from({ length: 6 }, () => zufall(10, 20)); const aus = zufall(70, 99); const daten = [...basis, aus]; const s = [...daten].sort((a, b) => a - b); const mo = daten.reduce((a, b) => a + b, 0) / 7, mo2 = basis.reduce((a, b) => a + b, 0) / 6; const med = s[3], med2 = [...basis].sort((a, b) => a - b); const md2 = (med2[2] + med2[3]) / 2; const sm = Math.abs(mo - mo2) > Math.abs(med - md2) ? 'mittel' : 'median'; return auswahlTeil({ titel: 'Wirkung eines Ausreißers', frage: `Daten: \\(${daten.join(';\\ ')}\\). Welcher Kennwert ändert sich stärker, wenn man den Ausreißer ${aus} weglässt?`, optionen: [{ id: 'mittel', text: 'der Mittelwert' }, { id: 'median', text: 'der Median' }], soll: sm, tipps: ['Der Mittelwert nutzt alle Zahlenwerte, der Median nur die Reihenfolge.'], loesung: `Mittelwert: \\(${dezTex(mo, 2)} \\to ${dezTex(mo2, 2)}\\), Median: \\(${dezTex(med, 2)} \\to ${dezTex(md2, 2)}\\) – der ${sm === 'mittel' ? 'Mittelwert' : 'Median'} ändert sich stärker.` }); }),
  ],
  schwer: [
    als('rueckwaerts', () => { const n = zufall(5, 8), m = zufall(6, 10), neu2 = m + wahl([1, 2]); const x = neu2 * (n + 1) - m * n; return zahlTeil({ titel: 'Neuer Mittelwert', frage: `${n} Kinder sind im Schnitt ${m} Jahre alt. Ein weiteres Kind kommt dazu, jetzt liegt der Schnitt bei ${neu2} Jahren. Wie alt ist das neue Kind?`, tex: 'x', einheit: '\\text{ Jahre}', soll: x, tipps: ['Altersumme vorher und nachher berechnen.', `\\(${neu2} \\cdot ${n + 1} - ${m} \\cdot ${n}\\)`], loesung: `${neu2 * (n + 1)} - ${m * n} = ${x}\\text{ Jahre}` }); }),
  ],
};
export const kenngroessen = mitArten((stufe, art) => (art && art !== 'berechnen' ? teilAufgabe(art === 'ausreisser' ? 'Ausreißer erkennen und beurteilen.' : 'Rückwärts mit dem Mittelwert rechnen.', nimm(KENN, stufe, 3, art)) : kenngroessenAlt(stufe)), A(['berechnen', 'Kenngrößen berechnen'], ['rueckwaerts', 'Fehlende Werte zum Mittelwert'], ['ausreisser', 'Ausreißer']));

export { nichtNull, zahlWert };
