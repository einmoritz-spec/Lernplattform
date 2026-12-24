// Trainer für Klasse 5/6 – jede Funktion liefert neueAufgabe(stufe) für ein Modul

import { Bruch } from '../core/bruch.js';
import { wahl, zufall, nichtNull, mischen, zahlWert, dezTex } from './gemeinsam.js';
import { zahlTeil, auswahlTeil, felderTeil, teilAufgabe, als, artTeile } from './potenzen/gemeinsam.js';
import { zeichnung, quaderBild, dreieckWSW, viereckWinkel, paraBild, trapBild, kreuzungBild, parallelenBild, feldWinkel, dir, plus, minus, mitte, FARBE } from './geometrie-skizzen.js';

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

// ---------- Auswahl der Teilaufgaben für Rechenregeln, Teilbarkeit, ggT/kgV, Umkehraufgabe ----------
// VORRAT[art][stufe] = Generatoren; jede Stufe hat ihre eigenen. Ohne Art: aus verschiedenen Arten gemischt
const ziehe = (VORRAT, stufe, art, n) => {
  const reihen = (VORRAT[art] ? [art] : mischen(Object.keys(VORRAT))).map((a) => mischen(VORRAT[a][stufe] || VORRAT[a].mittel));
  const teile = [], gesehen = new Set();
  for (let i = 0; teile.length < n && i < 80; i++) {
    const r = reihen[i % reihen.length];
    const t = r[Math.floor(i / reihen.length) % r.length]();
    const k = `${t.tex}|${t.frage || ''}`;
    if (!gesehen.has(k)) { gesehen.add(k); teile.push(t); }
  }
  return teile;
};
const fz = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
// große Ergebnisse dürfen mit Lücken oder Tausenderpunkten eingegeben werden
const locker = (teil) => {
  const p = teil.pruefe;
  teil.pruefe = (w, c) => p({ v: String(w.v).replace(/\\,/g, '').replace(/(?<![\d,])\d{1,3}(?:[ \u00a0\u2009\u202f.]\d{3})+(?!\d)/g, (m) => m.replace(/\D/g, '')) }, c);
  return teil;
};
// Term ausrechnen
const rechne = (tex, soll, tipps, weg, falsch = []) => locker(zahlTeil({ tex, soll, tipps, loesung: weg ? `${weg} = ${fz(soll)}` : fz(soll), falsch: falsch.filter((f) => f.wert !== soll) }));
// Zahl für das Kästchen gesucht
const kasten = (gleichung, soll, tipps, weg) => locker(zahlTeil({ titel: 'Kästchen', frage: `Welche Zahl gehört ins Kästchen? \\(${gleichung}\\)`, tex: '\\square', soll, tipps, loesung: weg }));

// ---------- Rechenregeln ----------
const PUNKT = 'Punkt vor Strich: Rechne zuerst alle Mal- und Geteiltaufgaben.';
const RECHNEN = {
  vorrang: {
    leicht: [
      () => { const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 20); return rechne(`${c} + ${a} \\cdot ${b}`, c + a * b, [PUNKT], `${c} + ${a * b}`, [{ wert: (c + a) * b, hinweis: 'Punkt vor Strich: Erst multiplizieren.' }]); },
      () => { const a = zufall(2, 9), b = zufall(2, 9), c = zufall(1, 20); return rechne(`${a} \\cdot ${b} - ${c > a * b ? 1 : c}`, a * b - (c > a * b ? 1 : c), [PUNKT], `${a * b} - ${c > a * b ? 1 : c}`); },
      () => { const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 9); return rechne(`(${a} + ${b}) \\cdot ${c}`, (a + b) * c, ['Klammern zuerst.'], `${a + b} \\cdot ${c}`, [{ wert: a + b * c, hinweis: 'Die Klammer wird zuerst gerechnet.' }]); },
      () => { const c = zufall(2, 9), q = zufall(2, 9), a = zufall(1, c * q - 1); return rechne(`(${a} + ${c * q - a}) : ${c}`, q, ['Klammern zuerst.'], `${c * q} : ${c}`); },
    ],
    mittel: [
      () => { const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 6), q = zufall(3, 9), e = a * b + zufall(5, 40); return rechne(`${e} - ${a} \\cdot ${b} + ${c * q} : ${c}`, e - a * b + q, [PUNKT, 'Danach von links nach rechts.'], `${e} - ${a * b} + ${q}`); },
      () => { const a = zufall(3, 9), b = zufall(3, 9), c = zufall(12, 20), e = zufall(3, 9); return rechne(`(${a} + ${b}) \\cdot (${c} - ${e})`, (a + b) * (c - e), ['Rechne zuerst beide Klammern aus.', 'Dann die beiden Ergebnisse malnehmen.'], `${a + b} \\cdot ${c - e}`); },
      () => { const b = zufall(12, 30), c = zufall(2, 9), a = zufall(2, 6), e = zufall(10, 40); return rechne(`${e} + ${a} \\cdot (${b} - ${c})`, e + a * (b - c), ['Zuerst die Klammer, dann Punkt, dann Strich.'], `${e} + ${a} \\cdot ${b - c} = ${e} + ${a * (b - c)}`, [{ wert: (e + a) * (b - c), hinweis: 'Vor der Addition muss erst multipliziert werden.' }]); },
      () => { const a = zufall(30, 60), b = zufall(5, 20), c = zufall(2, a - b - 1); return rechne(`${a + 20} - (${b} + ${c}) - ${a + 20 - b - c > 10 ? 10 : 1}`, a + 20 - b - c - (a + 20 - b - c > 10 ? 10 : 1), ['Zuerst die Klammer, dann von links nach rechts.'], `${a + 20} - ${b + c} - ${a + 20 - b - c > 10 ? 10 : 1}`); },
    ],
    schwer: [
      () => { const s = zufall(3, 9), b = zufall(1, s - 1), a = zufall(2, 9) * 10; return rechne(`${a} - (${b} + ${s - b})^2 : ${s}`, a - s, ['Reihenfolge: Klammer, Potenz, Punkt, Strich.'], `${a} - ${s * s} : ${s} = ${a} - ${s}`); },
      () => { const a = zufall(2, 6), b = zufall(8, 15), c = zufall(2, 7), e = zufall(2, 5); return rechne(`${e} \\cdot [${b * 2} - ${a} \\cdot (${c + 1} - ${c - 1})]`, e * (b * 2 - a * 2), ['Arbeite von innen nach außen: zuerst die runde Klammer.', 'In der eckigen Klammer gilt wieder Punkt vor Strich.'], `${e} \\cdot [${b * 2} - ${a} \\cdot 2] = ${e} \\cdot ${b * 2 - a * 2}`); },
      () => { const a = zufall(2, 9), x = zufall(3, 15), b = zufall(2, 9); return kasten(`${a} \\cdot (\\square + ${b}) = ${a * (x + b)}`, x, [`Welche Zahl mal ${a} ergibt ${a * (x + b)}? So groß ist die ganze Klammer.`, `Ziehe dann ${b} ab.`], `${a * (x + b)} : ${a} = ${x + b},\\quad ${x + b} - ${b} = ${x}`); },
      () => { const q = zufall(3, 9), c = zufall(3, 9), a = zufall(2, 9), b = zufall(2, 9), s = a * b + q; return kasten(`${a} \\cdot ${b} + \\square : ${c} = ${s}`, q * c, ['Rechne zuerst das Produkt aus.', `Was fehlt dann noch bis ${s}? So viel ergibt die Division.`], `${s} - ${a * b} = ${q},\\quad ${q} \\cdot ${c} = ${q * c}`); },
    ],
  },
  gesetze: {
    leicht: [
      () => { const a = zufall(13, 87), m = zufall(12, 79), b = 100 - a; return rechne(`${a} + ${m} + ${b}`, 100 + m, ['Welche zwei Zahlen ergeben zusammen 100?', 'Summanden darf man vertauschen.'], `(${a} + ${b}) + ${m} = 100 + ${m}`); },
      () => { const a = zufall(13, 97), [p, q] = wahl([[2, 5], [5, 2], [5, 20], [20, 5]]); return rechne(`${p} \\cdot ${a} \\cdot ${q}`, p * q * a, ['Faktoren darf man vertauschen. Suche zwei, die 10 oder 100 ergeben.'], `(${p} \\cdot ${q}) \\cdot ${a} = ${p * q} \\cdot ${a}`); },
      () => { const a = zufall(11, 45), b = zufall(11, 45), c = 50 - a, e = 50 - b; return rechne(`${a} + ${b} + ${c} + ${e}`, 100, ['Suche Paare, die eine glatte Zahl ergeben.'], `(${a} + ${c}) + (${b} + ${e}) = 50 + 50`); },
    ],
    mittel: [
      () => { const a = zufall(11, 89), [p, q] = wahl([[4, 25], [25, 4], [2, 50], [8, 125]]); return rechne(`${p} \\cdot ${a} \\cdot ${q}`, p * q * a, ['Suche zwei Faktoren, die eine Stufenzahl ergeben (10, 100, 1000).'], `(${p} \\cdot ${q}) \\cdot ${a} = ${fz(p * q)} \\cdot ${a}`); },
      () => { const a = zufall(3, 9), b = zufall(11, 29), ges = wahl([10, 100]), c = zufall(1, ges - 1); return rechne(`${b} \\cdot ${c} + ${b} \\cdot ${ges - c}`, b * ges, ['Beide Produkte haben denselben Faktor. Klammere ihn aus.', `\\(a \\cdot b + a \\cdot c = a \\cdot (b + c)\\)`], `${b} \\cdot (${c} + ${ges - c}) = ${b} \\cdot ${ges}`); },
      () => { const a = zufall(3, 9), z = zufall(2, 9) * 10, e = zufall(2, 9); return rechne(`${a} \\cdot ${z + e}`, a * (z + e), [`Zerlege: \\(${z + e} = ${z} + ${e}\\).`, 'Multipliziere beide Teile und addiere.'], `${a} \\cdot ${z} + ${a} \\cdot ${e} = ${a * z} + ${a * e}`); },
    ],
    schwer: [
      () => { const a = zufall(12, 89), n = wahl([99, 101, 98, 102]), r = n < 100 ? '-' : '+', k = Math.abs(n - 100); return rechne(`${a} \\cdot ${n}`, a * n, [`Schreibe ${n} als \\(100 ${r} ${k}\\).`, 'Dann das Distributivgesetz anwenden.'], `${a} \\cdot 100 ${r} ${a} \\cdot ${k} = ${fz(a * 100)} ${r} ${a * k}`); },
      () => { const a = zufall(3, 9), x = wahl([8, 12, 16, 24, 32]); return rechne(`25 \\cdot ${x} \\cdot ${a}`, 25 * x * a, [`Zerlege ${x} so, dass ein Faktor 4 entsteht.`, '\\(25 \\cdot 4 = 100\\).'], `(25 \\cdot 4) \\cdot ${x / 4} \\cdot ${a} = 100 \\cdot ${(x / 4) * a}`); },
      () => { const b = zufall(23, 89), c = zufall(3, 9) * 10 + zufall(1, 9), ges = 100; return rechne(`${b} \\cdot ${ges + c} - ${b} \\cdot ${c}`, b * ges, ['Beide Produkte haben denselben Faktor.', 'Klammere ihn aus. In der Klammer bleibt eine Differenz.'], `${b} \\cdot (${ges + c} - ${c}) = ${b} \\cdot 100`); },
      () => { const d = wahl([4, 6, 7, 8]), q = zufall(11, 19), t = d * 100; return rechne(`(${t} + ${d * q}) : ${d}`, 100 + q, ['Du darfst jeden Summanden einzeln teilen.'], `${t} : ${d} + ${d * q} : ${d} = 100 + ${q}`); },
    ],
  },
  potenz: {
    leicht: [
      () => { const a = zufall(2, 10); return rechne(`${a}^2`, a * a, [`\\(${a}^2 = ${a} \\cdot ${a}\\)`], `${a} \\cdot ${a}`, [{ wert: 2 * a, hinweis: 'Quadrieren heißt: die Zahl mit sich selbst malnehmen, nicht verdoppeln.' }]); },
      () => { const n = zufall(2, 6); return rechne(`10^{${n}}`, 10 ** n, ['Die Hochzahl gibt bei Zehnerpotenzen die Anzahl der Nullen an.'], '', [{ wert: 10 * n, hinweis: 'Zehnerpotenz: eine 1 mit so vielen Nullen, wie die Hochzahl angibt.' }]); },
      () => { const a = zufall(2, 5); return rechne(`${a}^3`, a ** 3, [`\\(${a}^3\\) heißt: dreimal die ${a} malnehmen.`], `${a} \\cdot ${a} \\cdot ${a}`, [{ wert: 3 * a, hinweis: 'Potenz heißt wiederholt malnehmen, nicht mal die Hochzahl.' }]); },
    ],
    mittel: [
      () => { const a = zufall(11, 20); return rechne(`${a}^2`, a * a, [`\\(${a}^2 = ${a} \\cdot ${a}\\)`], `${a} \\cdot ${a}`, [{ wert: 2 * a, hinweis: 'Quadrieren ist nicht Verdoppeln.' }]); },
      () => { const [a, n] = wahl([[2, 4], [2, 5], [2, 6], [3, 4], [4, 3], [5, 3], [6, 3], [3, 5]]); return rechne(`${a}^{${n}}`, a ** n, [`Die ${a} steht ${n}-mal als Faktor da.`], Array(n).fill(a).join(' \\cdot '), [{ wert: a * n, hinweis: 'Potenz ist wiederholtes Multiplizieren, nicht \\(a \\cdot n\\).' }]); },
      () => { const a = zufall(3, 9), b = zufall(2, 6); return rechne(`${a}^2 + ${b}^3`, a * a + b ** 3, ['Rechne zuerst jede Potenz einzeln aus.'], `${a * a} + ${b ** 3}`); },
      () => { const a = zufall(3, 9), n = zufall(3, 5); return rechne(`${a} \\cdot 10^{${n}}`, a * 10 ** n, ['Potenz vor Punktrechnung.'], `${a} \\cdot ${fz(10 ** n)}`); },
    ],
    schwer: [
      () => { const a = zufall(2, 5), b = zufall(2, 4), c = zufall(2, 4); return rechne(`${a} \\cdot ${b}^3 - ${c}^2`, a * b ** 3 - c * c, ['Potenzen zuerst, dann Punkt, dann Strich.'], `${a} \\cdot ${b ** 3} - ${c * c} = ${a * b ** 3} - ${c * c}`); },
      () => { const a = zufall(3, 12), b = zufall(2, 8); return rechne(`(${a} + ${b})^2 - (${a}^2 + ${b}^2)`, 2 * a * b, ['Links wird zuerst addiert und dann quadriert.', 'Rechts wird zuerst quadriert und dann addiert.'], `${(a + b) ** 2} - ${a * a + b * b}`, [{ wert: 0, hinweis: '\\((a+b)^2\\) ist nicht dasselbe wie \\(a^2+b^2\\). Rechne beide einzeln aus.' }]); },
      () => { const [b, n] = wahl([[2, 5], [2, 6], [2, 7], [3, 4], [3, 3], [4, 3], [5, 3], [5, 4], [6, 3]]); return kasten(`${b}^{\\square} = ${b ** n}`, n, [`Nimm die ${b} so oft mit sich selbst mal, bis ${b ** n} herauskommt. Zähle mit.`], `${Array(n).fill(b).join(' \\cdot ')} = ${b ** n},\\quad \\square = ${n}`); },
      () => { const a = zufall(4, 15), x = zufall(1, 9); return kasten(`\\square^2 + ${x} = ${a * a + x}`, a, ['Ziehe zuerst den zweiten Summanden ab.', 'Welche Zahl ergibt mit sich selbst malgenommen den Rest?'], `\\square^2 = ${a * a},\\quad \\square = ${a}`); },
    ],
  },
  kopf: {
    leicht: [
      () => { const a = zufall(12, 89), b = zufall(3, 9); return rechne(`${a} + ${b}`, a + b, ['Gehe zuerst bis zum nächsten Zehner.'], ''); },
      () => { const a = zufall(21, 99), b = zufall(3, 9); return rechne(`${a} - ${b}`, a - b, ['Gehe zuerst bis zum vorigen Zehner zurück.'], ''); },
      () => { const a = zufall(2, 9), b = zufall(3, 9); return rechne(`${a} \\cdot ${b}`, a * b, ['Das ist eine Aufgabe aus dem kleinen Einmaleins.'], ''); },
      () => { const q = zufall(2, 9), b = zufall(3, 9); return rechne(`${q * b} : ${b}`, q, [`Welche Zahl mal ${b} ergibt ${q * b}?`], ''); },
    ],
    mittel: [
      () => { const a = zufall(36, 89), b = zufall(27, 79); return rechne(`${a} + ${b}`, a + b, ['Addiere erst die Zehner, dann die Einer.'], `${a} + ${b - (b % 10)} + ${b % 10}`); },
      () => { const a = zufall(61, 99), b = zufall(15, a - 7); return rechne(`${a} - ${b}`, a - b, ['Ziehe erst die Zehner ab, dann die Einer.'], `${a} - ${b - (b % 10)} - ${b % 10}`); },
      () => { const a = zufall(3, 9), b = zufall(12, 25); return rechne(`${a} \\cdot ${b}`, a * b, ['Zerlege den zweiten Faktor in Zehner und Einer.'], `${a} \\cdot ${b - (b % 10)} + ${a} \\cdot ${b % 10}`); },
      () => { const q = zufall(3, 9) * 10, b = zufall(3, 9); return rechne(`${q * b} : ${b}`, q, ['Rechne erst ohne die Null am Ende.'], ''); },
    ],
    schwer: [
      () => { const a = zufall(250, 690), b = wahl([99, 98, 199, 198, 297]); return rechne(`${a} + ${b}`, a + b, ['Runde die zweite Zahl auf und ziehe den Rest wieder ab.'], `${a} + ${Math.ceil(b / 100) * 100} - ${Math.ceil(b / 100) * 100 - b}`); },
      () => { const s = 1000, a = zufall(123, 877); return kasten(`${a} + \\square = ${fz(s)}`, s - a, ['Ergänze zuerst bis zum nächsten Zehner, dann bis zum nächsten Hunderter.'], `\\square = ${fz(s)} - ${a} = ${s - a}`); },
      () => { const a = zufall(13, 19), b = zufall(12, 18); return rechne(`${a} \\cdot ${b}`, a * b, ['Zerlege einen Faktor: erst mal 10, dann mal den Rest.'], `${a} \\cdot 10 + ${a} \\cdot ${b - 10} = ${a * 10} + ${a * (b - 10)}`); },
      () => { const d = wahl([4, 6, 7, 8, 12]), q = zufall(13, 29); return rechne(`${d * q} : ${d}`, q, [`Zerlege ${d * q} in Teile, die du leicht durch ${d} teilen kannst.`], `(${d * 10} + ${d * (q - 10)}) : ${d} = 10 + ${q - 10}`); },
    ],
  },
};
const REGEL_TEXT = { vorrang: 'Berechne. Achte auf die Reihenfolge.', gesetze: 'Rechne vorteilhaft mit den Rechengesetzen.', potenz: 'Rechne mit Potenzen.', kopf: 'Rechne im Kopf.' };
export const rechenregeln = mitArten((stufe, art) => teilAufgabe(REGEL_TEXT[art] || 'Berechne. Nutze die Rechenregeln.', ziehe(RECHNEN, stufe, art, 4)), A(['vorrang', 'Reihenfolge: Klammer, Punkt vor Strich'], ['gesetze', 'Rechengesetze: vorteilhaft rechnen'], ['potenz', 'Potenzen und Quadratzahlen'], ['kopf', 'Kopfrechnen']));

// ---------- Teilbarkeit und Primfaktoren ----------
const istPrim = (x) => { if (x < 2) return false; for (let p = 2; p * p <= x; p++) if (x % p === 0) return false; return true; };
const faktoren = (n) => { const f = []; for (let p = 2, m = n; m > 1; p++) while (m % p === 0) { f.push(p); m /= p; } return f; };
const HOCHZ = { '²': '^2', '³': '^3', '⁴': '^4', '⁵': '^5', '⁶': '^6' };
function pfTeil(n) {
  const fak = faktoren(n);
  return {
    art: 'pf', tex: `${n}`, _pf: fak.join('*'),
    eingabe: { art: 'felder', felder: [{ name: 'v', label: `${n} =`, breit: true, platzhalter: 'z. B. 2·2·3', vorschau: false }] },
    pruefe: (w) => {
      const teile = w.v.replace(/[²³⁴⁵⁶]/g, (m) => HOCHZ[m]).split(/[*·⋅x×]/).map((t) => t.trim()).filter(Boolean);
      if (!teile.length || !teile.every((t) => /^\d+(\s*\^\s*\d)?$/.test(t))) return { ok: false, hinweis: 'Schreibe nur Primzahlen mit · dazwischen, z. B. 2·2·3.' };
      const zahlen = teile.flatMap((t) => { const [b, e] = t.split('^'); return Array(+(e || 1)).fill(+b); });
      if (zahlen.reduce((a, b) => a * b, 1) !== n) return { ok: false, hinweis: `Das Produkt ergibt nicht ${n}.` };
      const nicht = zahlen.find((z) => !istPrim(z));
      if (nicht !== undefined) return { ok: false, hinweis: `\\(${nicht}\\) ist keine Primzahl. ${nicht === 1 ? 'Lass die 1 weg.' : 'Zerlege weiter.'}` };
      return { ok: true };
    },
    tipps: ['Teile zuerst durch die kleinste Primzahl, die passt (2, 3, 5, 7, …).', 'Mach mit dem Ergebnis weiter, bis eine Primzahl übrig bleibt.'], loesung: `\\(${n} = ${fak.join(' \\cdot ')}\\)`,
  };
}
const qs = (n) => String(n).split('').reduce((s, z) => s + +z, 0);
const REGEL = {
  2: ['die letzte Ziffer gerade ist', (n) => `Die letzte Ziffer ist ${n % 10}.`],
  3: ['die Quersumme durch 3 teilbar ist', (n) => `Die Quersumme ist ${qs(n)}.`],
  4: ['die letzten beiden Ziffern eine durch 4 teilbare Zahl bilden', (n) => `Die letzten beiden Ziffern bilden die Zahl ${n % 100}.`],
  5: ['die letzte Ziffer 0 oder 5 ist', (n) => `Die letzte Ziffer ist ${n % 10}.`],
  6: ['sie durch 2 und durch 3 teilbar ist', (n) => `Die letzte Ziffer ist ${n % 10}, die Quersumme ist ${qs(n)}.`],
  9: ['die Quersumme durch 9 teilbar ist', (n) => `Die Quersumme ist ${qs(n)}.`],
  10: ['die letzte Ziffer 0 ist', (n) => `Die letzte Ziffer ist ${n % 10}.`],
  12: ['sie durch 3 und durch 4 teilbar ist', (n) => `Die Quersumme ist ${qs(n)}, die letzten beiden Ziffern bilden ${n % 100}.`],
  15: ['sie durch 3 und durch 5 teilbar ist', (n) => `Die letzte Ziffer ist ${n % 10}, die Quersumme ist ${qs(n)}.`],
  25: ['die letzten beiden Ziffern 00, 25, 50 oder 75 sind', (n) => `Die letzten beiden Ziffern bilden die Zahl ${n % 100}.`],
};
const regelTeil = (teiler, lo, hi) => () => {
  const k = wahl(teiler), ja = Math.random() < 0.5;
  let n = k * zufall(Math.ceil(lo / k), Math.floor(hi / k));
  if (!ja) n += zufall(1, k - 1);
  const [regel, check] = REGEL[k];
  return auswahlTeil({ titel: `Teilbar durch ${k}?`, frage: `Ist \\(${fz(n)}\\) durch \\(${k}\\) teilbar?`, optionen: JN, soll: ja ? 'ja' : 'nein', tipps: [`Eine Zahl ist durch ${k} teilbar, wenn ${regel}.`], loesung: `${ja ? 'ja' : 'nein'}. ${check(n)}` });
};
const primTeil = (prim, nicht) => () => {
  const n = wahl(Math.random() < 0.5 ? prim : nicht), p = istPrim(n), t = faktoren(n)[0];
  return auswahlTeil({ titel: 'Primzahl?', frage: `Ist \\(${n}\\) eine Primzahl?`, optionen: JN, soll: p ? 'ja' : 'nein', tipps: ['Eine Primzahl hat genau zwei Teiler: 1 und sich selbst.', 'Probiere die Teiler 2, 3, 5, 7, 11, 13.'], loesung: n === 1 ? 'nein. \\(1\\) hat nur einen Teiler, eine Primzahl hat genau zwei.' : p ? `ja, \\(${n}\\) ist eine Primzahl.` : `nein, denn \\(${n} = ${t} \\cdot ${n / t}\\).` });
};
const zerlegbar = (lo, hi, min) => () => { let n; do n = zufall(lo, hi); while (faktoren(n).length < min || faktoren(n).some((p) => p > 31)); return pfTeil(n); };
const TEILBAR = {
  regeln: {
    leicht: [regelTeil([2], 12, 999), regelTeil([5], 12, 999), regelTeil([10], 20, 999), regelTeil([3], 12, 99)],
    mittel: [regelTeil([3], 100, 9999), regelTeil([4], 100, 9999), regelTeil([9], 100, 9999), regelTeil([3, 9], 1000, 9999)],
    schwer: [
      regelTeil([6, 12, 15], 1000, 99999),
      regelTeil([4, 25], 10000, 999999),
      () => {
        const k = wahl([3, 9]);
        const a = zufall(1, 9), b = zufall(0, 9), c = zufall(0, 9);
        const z = [...Array(10).keys()].find((x) => (a + b + c + x) % k === 0);
        return zahlTeil({ titel: 'Fehlende Ziffer', frage: `In der Zahl \\(${a}${b}\\square${c}\\) fehlt eine Ziffer. Welches ist die <b>kleinste</b> Ziffer, mit der die Zahl durch \\(${k}\\) teilbar ist?`, tex: '\\square', soll: z, tipps: [`Entscheidend ist die Quersumme. Sie muss durch ${k} teilbar sein.`, `Die drei bekannten Ziffern haben die Summe ${a + b + c}.`], loesung: `Quersumme \\(${a + b + c} + ${z} = ${a + b + c + z}\\), das ist durch \\(${k}\\) teilbar.` });
      },
    ],
  },
  prim: {
    leicht: [primTeil([2, 3, 5, 7, 11, 13, 17, 19, 23, 29], [1, 4, 9, 15, 21, 25, 27]), primTeil([11, 13, 17, 19, 23, 29, 31, 37], [12, 14, 15, 21, 27, 33, 35, 39])],
    mittel: [primTeil([41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], [49, 51, 57, 63, 69, 77, 81, 87, 91, 93]), primTeil([31, 37, 41, 53, 67, 79, 89], [39, 49, 51, 57, 87, 91])],
    schwer: [
      primTeil([101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227], [119, 121, 133, 143, 161, 169, 187, 203, 209, 217, 221, 247]),
      () => { const n = zufall(31, 140); let p = n + 1; while (!istPrim(p)) p++; return zahlTeil({ titel: 'Nächste Primzahl', frage: `Wie heißt die kleinste Primzahl, die größer als \\(${n}\\) ist?`, tex: 'p', soll: p, tipps: ['Prüfe die nächsten Zahlen der Reihe nach.', 'Gerade Zahlen und Zahlen mit der Endziffer 5 kannst du gleich weglassen.'], loesung: `\\(p = ${p}\\)` }); },
    ],
  },
  zerlegung: {
    leicht: [zerlegbar(8, 50, 2)],
    mittel: [zerlegbar(48, 200, 3)],
    schwer: [
      zerlegbar(200, 1000, 4),
      () => {
        const [p, q] = wahl([[2, 3], [2, 5], [3, 5], [2, 7]]), a = zufall(2, 3), b = zufall(1, 2), n = p ** a * q ** b;
        const t = [...Array(n)].map((_, i) => i + 1).filter((x) => n % x === 0);
        return zahlTeil({ titel: 'Teiler zählen', frage: `Wie viele Teiler hat die Zahl \\(${n}\\)? (1 und \\(${n}\\) zählen mit.)`, tex: '\\text{Anzahl}', soll: t.length, tipps: ['Schreibe die Teiler als Paare auf: \\(1 \\cdot\\) …, \\(2 \\cdot\\) … und so weiter.'], loesung: `Teiler: ${t.join(', ')}. Das sind \\(${t.length}\\).` });
      },
    ],
  },
};
const TEILBAR_TEXT = { regeln: 'Teilbarkeitsregeln anwenden.', prim: 'Primzahl oder nicht?', zerlegung: 'Zerlege in Primfaktoren. Trenne die Faktoren mit ·, z. B. 2·2·3.' };
export const teilbarkeit = mitArten((stufe, art) => teilAufgabe(TEILBAR_TEXT[art] || 'Teilbarkeit und Primzahlen. Trenne Primfaktoren mit ·, z. B. 2·2·3.', ziehe(TEILBAR, stufe, art, art === 'zerlegung' ? 3 : 4)), A(['regeln', 'Teilbarkeitsregeln'], ['prim', 'Primzahlen erkennen'], ['zerlegung', 'Primfaktorzerlegung']));

// ---------- ggT und kgV ----------
// zwei verschiedene Zahlen g·m und g·n mit teilerfremden m, n: der ggT ist genau g
const paarG = (gs, max) => { const g = wahl(gs); let m, n; do { m = zufall(2, max); n = zufall(2, max); } while (m === n || ggt(m, n) > 1); return [g * m, g * n, g]; };
const GTIPP = ['Schreibe die Teiler der kleineren Zahl auf. Welcher ist auch Teiler der anderen?', 'Oder zerlege beide in Primfaktoren und nimm die gemeinsamen.'];
const KTIPP = ['Schreibe Vielfache der größeren Zahl auf.', 'Das erste, das auch Vielfaches der anderen Zahl ist, ist das kgV.'];
const ggtT = (gs, max) => () => { const [a, b, g] = paarG(gs, max); return zahlTeil({ titel: 'ggT', tex: `\\text{ggT}(${a}, ${b})`, soll: g, tipps: GTIPP, loesung: `\\text{ggT}(${a}, ${b}) = ${g}`, falsch: [{ wert: kgv(a, b), hinweis: 'Das ist das kgV.' }] }); };
const kgvT = (gs, max) => () => { const [a, b] = paarG(gs, max); return zahlTeil({ titel: 'kgV', tex: `\\text{kgV}(${a}, ${b})`, soll: kgv(a, b), tipps: KTIPP, loesung: `\\text{kgV}(${a}, ${b}) = ${kgv(a, b)}`, falsch: [{ wert: a * b, hinweis: 'Das Produkt ist ein gemeinsames Vielfaches, aber nicht das kleinste.' }, { wert: ggt(a, b), hinweis: 'Das ist der ggT.' }] }); };
const bus = (gs, max) => () => {
  const [a, b] = paarG(gs, max), k = kgv(a, b);
  const s = wahl([
    ['Zwei Buslinien fahren gleichzeitig am Bahnhof ab.', `Linie 1 fährt alle ${a} Minuten, Linie 2 alle ${b} Minuten. Nach wie vielen Minuten fahren beide wieder gleichzeitig ab?`, 'min'],
    ['Zwei Leuchttürme blinken gerade gleichzeitig.', `Der eine blinkt alle ${a} Sekunden, der andere alle ${b} Sekunden. Nach wie vielen Sekunden blinken sie wieder gleichzeitig?`, 's'],
    ['Ole und Pia gehen heute beide ins Training.', `Ole trainiert alle ${a} Tage, Pia alle ${b} Tage. Nach wie vielen Tagen treffen sie sich wieder?`, 'Tage'],
  ]);
  return zahlTeil({ titel: 'Wieder gleichzeitig', frage: `${s[0]} ${s[1]}`, tex: 't', einheit: `\\text{ ${s[2]}}`, soll: k, tipps: ['Die gesuchte Zeit muss ein Vielfaches von beiden Zahlen sein.', 'Gesucht ist das kleinste gemeinsame Vielfache.'], loesung: `\\text{kgV}(${a}, ${b}) = ${k}\\text{ ${s[2]}}`, falsch: [{ wert: a * b, hinweis: 'Sie treffen sich schon früher wieder. Suche das kleinste gemeinsame Vielfache.' }] });
};
const teilen = (gs, max) => () => {
  const [a, b, g] = paarG(gs, max);
  const s = wahl([
    { t: 'Körbe', f: `${a} Äpfel und ${b} Birnen werden auf Körbe verteilt. Alle Körbe sollen gleich gefüllt sein, nichts bleibt übrig. Wie viele Körbe sind höchstens möglich?`, x: 'n', e: '' },
    { t: 'Bänder', f: `Zwei Bänder sind ${a} cm und ${b} cm lang. Sie sollen ohne Rest in gleich lange, möglichst lange Stücke geschnitten werden. Wie lang ist ein Stück?`, x: 's', e: '\\text{ cm}' },
    { t: 'Quadratische Fliesen', f: `Ein Raum ist ${a} dm lang und ${b} dm breit. Er soll mit möglichst großen quadratischen Fliesen ohne Zuschnitt ausgelegt werden. Wie lang ist eine Fliesenseite?`, x: 's', e: '\\text{ dm}' },
  ]);
  return zahlTeil({ titel: s.t, frage: s.f, tex: s.x, einheit: s.e, soll: g, tipps: ['Die gesuchte Zahl muss beide Zahlen teilen.', 'Gesucht ist der größte gemeinsame Teiler.'], loesung: `\\text{ggT}(${a}, ${b}) = ${g}${s.e}` });
};
const GKV = {
  ggt: {
    leicht: [ggtT([2, 3, 4, 5, 6], 6)],
    mittel: [ggtT([6, 8, 9, 12, 14, 15, 18], 9)],
    schwer: [
      () => { const g = wahl([6, 8, 9, 12, 14, 15]); let l; do l = mischen([2, 3, 5, 7, 11, 13]).slice(0, 3).map((x) => x * wahl([1, 2])); while (ggt(ggt(l[0], l[1]), l[2]) > 1); const [a, b, c] = l.map((x) => x * g); return zahlTeil({ titel: 'ggT von drei Zahlen', tex: `\\text{ggT}(${a}, ${b}, ${c})`, soll: g, tipps: ['Bestimme erst den ggT der ersten beiden Zahlen.', 'Nimm dann den ggT davon mit der dritten Zahl.'], loesung: `\\text{ggT}(${ggt(a, b)}, ${c}) = ${g}` }); },
      ggtT([12, 16, 18, 21, 24], 17),
      () => { const [a, b, g] = paarG([4, 6, 8, 9, 12], 7); return zahlTeil({ titel: 'Zusammenhang', frage: `Zwei Zahlen haben den ggT \\(${g}\\) und das kgV \\(${kgv(a, b)}\\). Eine der Zahlen ist \\(${a}\\). Wie heißt die andere?`, tex: 'b', soll: b, tipps: ['Es gilt: ggT mal kgV ist gleich dem Produkt der beiden Zahlen.', `Rechne \\(${g} \\cdot ${kgv(a, b)}\\) und teile durch \\(${a}\\).`], loesung: `b = ${g} \\cdot ${kgv(a, b)} : ${a} = ${b}` }); },
    ],
  },
  kgv: {
    leicht: [kgvT([1, 2], 6), kgvT([2, 3], 5)],
    mittel: [kgvT([3, 4, 5, 6, 8], 7)],
    schwer: [
      () => { const l = mischen([4, 6, 8, 9, 10, 12, 15, 18, 20]).slice(0, 3), [a, b, c] = l, k = kgv(kgv(a, b), c); return zahlTeil({ titel: 'kgV von drei Zahlen', tex: `\\text{kgV}(${a}, ${b}, ${c})`, soll: k, tipps: ['Bestimme erst das kgV der ersten beiden Zahlen.', 'Nimm dann das kgV davon mit der dritten Zahl.'], loesung: `\\text{kgV}(${kgv(a, b)}, ${c}) = ${k}` }); },
      kgvT([6, 8, 9, 12, 15], 9),
      () => { const [a, b] = paarG([2, 3, 4, 6], 7), k = kgv(a, b), ab = zufall(3, 8) * 100; const v = Math.floor(ab / k) + 1; return zahlTeil({ titel: 'Gemeinsames Vielfaches', frage: `Welches ist das kleinste gemeinsame Vielfache von \\(${a}\\) und \\(${b}\\), das größer als \\(${ab}\\) ist?`, tex: 'v', soll: v * k, tipps: ['Alle gemeinsamen Vielfachen sind Vielfache des kgV.'], loesung: `\\text{kgV} = ${k},\\quad ${v} \\cdot ${k} = ${v * k}` }); },
    ],
  },
  sach: {
    leicht: [bus([1, 2], 6), teilen([3, 4, 5, 6], 5)],
    mittel: [bus([2, 3, 4, 5], 7), teilen([6, 8, 9, 12, 15], 7)],
    schwer: [
      () => { const [a, b] = paarG([2, 3, 4, 5], 6), k = kgv(a, b), std = wahl([2, 3, 4]); const n = Math.floor((std * 60) / k); return zahlTeil({ titel: 'Wie oft?', frage: `Um 8 Uhr fahren zwei Busse gleichzeitig ab. Einer fährt alle ${a} Minuten, der andere alle ${b} Minuten. Wie oft fahren sie danach bis ${8 + std} Uhr noch gleichzeitig ab? (${8 + std} Uhr zählt mit.)`, tex: 'n', soll: n, tipps: ['Bestimme zuerst, nach wie vielen Minuten sie sich wieder treffen.', `Wie oft passt diese Zeit in ${std * 60} Minuten?`], loesung: `\\text{kgV} = ${k},\\quad ${std * 60} : ${k} = ${n}${(std * 60) % k ? `\\ \\text{Rest}\\ ${(std * 60) % k}` : ''}` }); },
      () => { const [a, b, g] = paarG([6, 8, 12, 15], 7); return zahlTeil({ titel: 'Fliesen zählen', frage: `Ein Boden ist ${a * 10} cm lang und ${b * 10} cm breit. Er wird mit möglichst großen quadratischen Fliesen ohne Zuschnitt belegt. Wie viele Fliesen braucht man?`, tex: 'n', soll: (a / g) * (b / g), tipps: ['Bestimme zuerst die größte mögliche Seitenlänge.', 'Wie viele Fliesen passen dann in die Länge und wie viele in die Breite?'], loesung: `\\text{ggT}(${a * 10}, ${b * 10}) = ${g * 10},\\quad ${a / g} \\cdot ${b / g} = ${(a / g) * (b / g)}` }); },
      () => { const [a, b] = paarG([1, 2], 6), z = a * 6, y = b * 6; return zahlTeil({ titel: 'Zahnräder', frage: `Ein Zahnrad mit ${z} Zähnen greift in ein Zahnrad mit ${y} Zähnen. Wie viele Umdrehungen macht das Rad mit ${z} Zähnen, bis beide wieder in der Startstellung sind?`, tex: 'n', soll: kgv(z, y) / z, tipps: ['Beide Räder müssen gleich viele Zähne weitergedreht haben: ein gemeinsames Vielfaches.', `Teile das kgV durch ${z}.`], loesung: `\\text{kgV}(${z}, ${y}) = ${kgv(z, y)},\\quad ${kgv(z, y)} : ${z} = ${kgv(z, y) / z}` }); },
    ],
  },
};
export const ggtkgv = mitArten((stufe, art) => teilAufgabe(art === 'sach' ? 'Löse mit ggT oder kgV.' : 'Größter gemeinsamer Teiler und kleinstes gemeinsames Vielfaches.', ziehe(GKV, stufe, art, 3)), A(['ggt', 'Größter gemeinsamer Teiler'], ['kgv', 'Kleinstes gemeinsames Vielfaches'], ['sach', 'Sachaufgaben mit ggT und kgV']));

// ---------- Gleichungen mit Umkehraufgabe ----------
const gl = (tex, x, tipps, weg, falsch = []) => zahlTeil({ frage: `Löse die Gleichung \\(${tex}\\).`, tex: 'x', soll: x, tipps, loesung: weg, falsch: falsch.filter((f) => f.wert !== x && f.wert >= 0) });
const raetsel = (frage, x, tipps, weg, falsch) => zahlTeil({ titel: 'Zahlenrätsel', frage, tex: 'x', soll: x, tipps, loesung: weg, falsch });
// Probe: erst beide Seiten ausrechnen, dann entscheiden
const probeTeile = (links, rechts, v, l, r, ein) => [
  zahlTeil({ titel: 'Einsetzen', frage: `Ist \\(x = ${v}\\) eine Lösung von \\(${links} = ${rechts}\\)? Berechne zuerst den Wert der linken Seite.`, tex: '\\text{links}', soll: l, tipps: [`Ersetze jedes \\(x\\) durch \\(${v}\\).`], loesung: `\\text{links: } ${ein} = ${l}` }),
  auswahlTeil({ titel: 'Entscheiden', frage: `Ist also \\(x = ${v}\\) eine Lösung von \\(${links} = ${rechts}\\)?`, optionen: JN, soll: l === r ? 'ja' : 'nein', tipps: ['Lösung heißt: Beide Seiten haben denselben Wert.'], loesung: l === r ? `ja, beide Seiten sind \\(${l}\\).` : `nein: links \\(${l}\\), rechts \\(${r}\\).` }),
];
const PROBE = {
  leicht: () => { const a = zufall(3, 20), x = zufall(4, 25), ja = Math.random() < 0.5, v = ja ? x : x + wahl([-2, -1, 1, 2]), f = wahl([2, 3, 4, 5]); return Math.random() < 0.5 ? probeTeile(`x + ${a}`, x + a, v, v + a, x + a, `${v} + ${a}`) : probeTeile(`${f} \\cdot x`, f * x, v, f * v, f * x, `${f} \\cdot ${v}`); },
  mittel: () => { const a = zufall(3, 9), x = zufall(3, 12), b = zufall(2, a * 2), ja = Math.random() < 0.5, v = ja ? x : x + wahl([-1, 1, 2]); return probeTeile(`${a} \\cdot x - ${b}`, a * x - b, v, a * v - b, a * x - b, `${a} \\cdot ${v} - ${b}`); },
  schwer: () => { const c = zufall(2, 4), a = c + zufall(1, 4), x = zufall(4, 12), b = zufall(1, 9), e = (a - c) * x - b, ja = Math.random() < 0.5, v = ja ? x : x + wahl([-1, 1, 2]); const rechts = `${c} \\cdot x ${e < 0 ? '-' : '+'} ${Math.abs(e)}`, l = a * v - b, r = c * v + e; const [p, q] = probeTeile(`${a} \\cdot x - ${b}`, rechts, v, l, r, `${a} \\cdot ${v} - ${b}`); q.tipps = [`Rechne auch die rechte Seite mit \\(x = ${v}\\) aus und vergleiche.`]; return [p, q]; },
};
const ungl = (rel, x, tipps, weg, falsch = [], kleinste = false) => zahlTeil({ titel: 'Ungleichung', frage: `Welches ist die <b>${kleinste ? 'kleinste' : 'größte'}</b> natürliche Zahl \\(x\\), für die \\(${rel}\\) gilt?`, tex: 'x', soll: x, tipps, loesung: weg, falsch });
const GRENZE = 'Die Grenze selbst erfüllt die Ungleichung nicht. Prüfe durch Einsetzen.';
const GLEICH = 'Löse zuerst die zugehörige Gleichung. Prüfe dann durch Einsetzen.';
const UNGL = {
  leicht: [
    () => { const x = zufall(5, 30), a = zufall(3, 20), c = x + a + 1; return ungl(`x + ${a} < ${c}`, x, [GLEICH, `\\(x + ${a} = ${c}\\) gilt für \\(x = ${c - a}\\).`], `x < ${c - a},\\ \\text{also}\\ x = ${x}`, [{ wert: x + 1, hinweis: GRENZE }]); },
    () => { const a = zufall(2, 9), x = zufall(3, 12), c = a * x + zufall(1, a - 1); return ungl(`${a} \\cdot x < ${c}`, x, [`Suche in der ${a}er-Reihe die letzte Zahl unter ${c}.`], `${a} \\cdot ${x} = ${a * x} < ${c},\\ \\text{aber}\\ ${a} \\cdot ${x + 1} = ${a * (x + 1)} > ${c}`, [{ wert: x + 1, hinweis: 'Setze ein: Dann ist die linke Seite schon zu groß.' }]); },
    () => { const x = zufall(3, 20), a = zufall(10, 30); return ungl(`x - ${a} > 0`, a + 1, [GLEICH], `x > ${a},\\ \\text{also}\\ x = ${a + 1}`, [{ wert: a, hinweis: GRENZE }], true); },
  ],
  mittel: [
    () => { const a = zufall(2, 9), x = zufall(3, 12), b = zufall(3, 20), c = a * x + b + zufall(1, a - 1); return ungl(`${a} \\cdot x + ${b} < ${c}`, x, [`Ziehe zuerst ${b} ab. Wie groß darf \\(${a} \\cdot x\\) höchstens sein?`, 'Suche dann die letzte passende Zahl.'], `${a}x < ${c - b},\\ \\text{also}\\ x = ${x}`, [{ wert: x + 1, hinweis: GRENZE }]); },
    () => { const a = zufall(2, 9), x = zufall(3, 12), b = zufall(3, 20), c = a * x + b; return ungl(`${a} \\cdot x + ${b} \\le ${c}`, x, ['Das Zeichen \\(\\le\\) heißt „kleiner oder gleich“.', 'Löse die Gleichung. Gehört die Grenze dazu?'], `${a}x \\le ${c - b},\\ \\text{also}\\ x = ${x}`, [{ wert: x - 1, hinweis: 'Bei „kleiner oder gleich“ gehört die Grenze noch dazu.' }]); },
    () => { const a = zufall(3, 9), x = zufall(4, 12), b = zufall(2, 15), c = a * x - b - zufall(1, a - 1); return ungl(`${a} \\cdot x - ${b} > ${c}`, x, [`Addiere ${b}. Wie groß muss \\(${a} \\cdot x\\) mindestens sein?`], `${a}x > ${c + b},\\ \\text{also}\\ x = ${x}`, [{ wert: x - 1, hinweis: GRENZE }], true); },
  ],
  schwer: [
    () => { const preis = zufall(3, 9), x = zufall(5, 14), fix = zufall(4, 12), geld = preis * x + fix + zufall(1, preis - 1); return zahlTeil({ titel: 'Reicht das Geld?', frage: `Im Freizeitpark kostet der Eintritt ${fix} € und jede Fahrt ${preis} €. Du hast ${geld} € dabei. Wie viele Fahrten sind höchstens möglich?`, tex: 'x', soll: x, tipps: [`Stelle auf: \\(${preis} \\cdot x + ${fix} \\le ${geld}\\).`, 'Ziehe zuerst den Eintritt ab.'], loesung: `${preis}x \\le ${geld - fix},\\ \\text{also}\\ x = ${x}`, falsch: [{ wert: x + 1, hinweis: 'Dafür reicht das Geld nicht. Runde ab.' }] }); },
    () => { const a = zufall(3, 8), b = zufall(2, 9), x = zufall(3, 12), c = a * (x + b) + zufall(1, a - 1); return ungl(`${a} \\cdot (x + ${b}) < ${c}`, x, [`Wie groß darf die Klammer höchstens sein? Rechne \\(${c} : ${a}\\).`, `Ziehe dann ${b} ab.`], `x + ${b} \\le ${x + b},\\ \\text{also}\\ x = ${x}`, [{ wert: x + 1, hinweis: GRENZE }]); },
    () => { const q = zufall(3, 9), k = zufall(3, 9), b = zufall(2, 12); return ungl(`x : ${k} + ${b} > ${q + b}`, q * k + 1, [`Ziehe ${b} ab. Wie groß muss \\(x : ${k}\\) sein?`, 'Überlege, welche Zahl gerade noch nicht reicht.'], `x : ${k} > ${q},\\ \\text{also}\\ x > ${q * k}\\ \\text{und}\\ x = ${q * k + 1}`, [{ wert: q * k, hinweis: GRENZE }], true); },
  ],
};
const UMKEHR = {
  einschritt: {
    leicht: [
      () => { const x = zufall(3, 20), a = zufall(3, 20); return gl(`x + ${a} = ${x + a}`, x, ['Die Umkehraufgabe zu „plus“ ist „minus“.'], `x = ${x + a} - ${a} = ${x}`); },
      () => { const x = zufall(12, 40), a = zufall(3, 11); return gl(`x - ${a} = ${x - a}`, x, ['Die Umkehraufgabe zu „minus“ ist „plus“.'], `x = ${x - a} + ${a} = ${x}`, [{ wert: x - 2 * a, hinweis: 'Die Umkehraufgabe von „minus“ ist „plus“.' }]); },
      () => { const x = zufall(2, 10), a = zufall(2, 9); return gl(`${a} \\cdot x = ${a * x}`, x, ['Die Umkehraufgabe zu „mal“ ist „geteilt“.'], `x = ${a * x} : ${a} = ${x}`); },
      () => { const q = zufall(2, 10), a = zufall(2, 9); return gl(`x : ${a} = ${q}`, q * a, ['Die Umkehraufgabe zu „geteilt“ ist „mal“.'], `x = ${q} \\cdot ${a} = ${q * a}`); },
    ],
    mittel: [
      () => { const x = zufall(45, 480), a = zufall(38, 390); return gl(`${x + a} = x + ${a}`, x, ['Die Unbekannte steht rechts. Welche Umkehraufgabe liefert \\(x\\)?'], `x = ${x + a} - ${a} = ${x}`); },
      () => { const x = zufall(150, 600), a = zufall(45, 140); return gl(`x - ${a} = ${x - a}`, x, ['Die Umkehraufgabe zu „minus“ ist „plus“.'], `x = ${x - a} + ${a} = ${x}`); },
      () => { const x = zufall(12, 35), a = zufall(4, 12); return gl(`${a} \\cdot x = ${a * x}`, x, [`Teile \\(${a * x}\\) durch \\(${a}\\).`], `x = ${a * x} : ${a} = ${x}`); },
      () => { const q = zufall(12, 45), a = zufall(3, 12); return gl(`x : ${a} = ${q}`, q * a, ['Die Umkehraufgabe zu „geteilt“ ist „mal“.'], `x = ${q} \\cdot ${a} = ${q * a}`); },
    ],
    schwer: [
      () => { const x = zufall(17, 88), a = x + zufall(15, 90); return gl(`${a} - x = ${a - x}`, x, ['Vorsicht: \\(x\\) wird abgezogen.', `Überlege: Was muss man von ${a} wegnehmen, damit ${a - x} bleibt?`], `x = ${a} - ${a - x} = ${x}`, [{ wert: a + (a - x), hinweis: 'Hier ist \\(x\\) die Zahl, die abgezogen wird. Addieren führt nicht zum Ziel.' }]); },
      () => { const x = zufall(3, 12), q = zufall(4, 15); return gl(`${q * x} : x = ${q}`, x, ['Vorsicht: Durch \\(x\\) wird geteilt.', `Wie oft passt ${q} in ${q * x}?`], `x = ${q * x} : ${q} = ${x}`); },
      () => { const x = zufall(2, 20) / 2 + 0.5, a = zufall(3, 8); return gl(`x \\cdot ${a} = ${d(x * a)}`, x, ['Die Umkehraufgabe zu „mal“ ist „geteilt“.', 'Das Ergebnis muss keine ganze Zahl sein.'], `x = ${d(x * a)} : ${a} = ${d(x)}`); },
      () => { const x = zufall(120, 900), a = zufall(110, 800); return gl(`x - ${a} = ${x}`, x + a, ['Die Zahl rechts ist das Ergebnis der Subtraktion.', 'Die Umkehraufgabe zu „minus“ ist „plus“.'], `x = ${x} + ${a} = ${x + a}`); },
    ],
  },
  zweischritt: {
    leicht: [
      () => { const x = zufall(2, 9), a = zufall(2, 5), b = zufall(1, 10); return gl(`${a} \\cdot x + ${b} = ${a * x + b}`, x, ['Mache zuerst den letzten Rechenschritt rückgängig.', `Erst \\(-${b}\\), dann \\(: ${a}\\).`], `${a}x = ${a * x},\\quad x = ${x}`); },
      () => { const x = zufall(2, 9), a = zufall(2, 5), b = zufall(1, a * 2 - 1); return gl(`${a} \\cdot x - ${b} = ${a * x - b}`, x, ['Mache zuerst den letzten Rechenschritt rückgängig.', `Erst \\(+${b}\\), dann \\(: ${a}\\).`], `${a}x = ${a * x},\\quad x = ${x}`); },
    ],
    mittel: [
      () => { const x = zufall(3, 15), a = zufall(4, 12), b = zufall(12, 60); return gl(`${a} \\cdot x + ${b} = ${a * x + b}`, x, ['Mache zuerst den letzten Rechenschritt rückgängig.', `Erst \\(-${b}\\), dann \\(: ${a}\\).`], `${a}x = ${a * x},\\quad x = ${x}`); },
      () => { const q = zufall(3, 12), k = zufall(3, 9), b = zufall(2, 15); return gl(`x : ${k} + ${b} = ${q + b}`, q * k, ['Zuerst die Addition rückgängig machen.', `Erst \\(-${b}\\), dann \\(\\cdot ${k}\\).`], `x : ${k} = ${q},\\quad x = ${q * k}`); },
      () => { const q = zufall(6, 15), k = zufall(3, 9), b = zufall(2, 5); return gl(`x : ${k} - ${b} = ${q - b}`, q * k, ['Zuerst die Subtraktion rückgängig machen.'], `x : ${k} = ${q},\\quad x = ${q * k}`); },
    ],
    schwer: [
      () => { const x = zufall(3, 15), a = zufall(3, 9), b = zufall(3, 12); return gl(`${a} \\cdot (x + ${b}) = ${a * (x + b)}`, x, [`Zuerst die ganze Klammer bestimmen: \\(: ${a}\\).`, `Dann \\(-${b}\\).`], `x + ${b} = ${x + b},\\quad x = ${x}`); },
      () => { const q = zufall(4, 15), a = zufall(3, 9), b = zufall(5, 30); return gl(`(x - ${b}) : ${a} = ${q}`, q * a + b, ['Die Klammer wurde zuerst gerechnet, also löst du sie zuletzt auf.', `Erst \\(\\cdot ${a}\\), dann \\(+${b}\\).`], `x - ${b} = ${q * a},\\quad x = ${q * a + b}`); },
      () => { const x = zufall(3, 12), a = zufall(3, 9), c = a * x + zufall(8, 40); return gl(`${c} - ${a} \\cdot x = ${c - a * x}`, x, [`Bestimme zuerst, wie groß \\(${a} \\cdot x\\) ist.`, `Was muss man von ${c} abziehen, damit ${c - a * x} bleibt?`], `${a}x = ${c} - ${c - a * x} = ${a * x},\\quad x = ${x}`); },
      () => { const x = zufall(3, 12), a = zufall(3, 8), p = zufall(2, 9), r = zufall(2, 9); return gl(`${a} \\cdot x + ${p} \\cdot ${r} = ${a * x + p * r}`, x, ['Rechne zuerst das Produkt ohne \\(x\\) aus.'], `${a}x + ${p * r} = ${a * x + p * r},\\quad ${a}x = ${a * x},\\quad x = ${x}`); },
    ],
  },
  raetsel: {
    leicht: [
      () => { const x = zufall(5, 30), b = zufall(4, 25); return raetsel(`Ich denke mir eine Zahl und addiere ${b}. Ich erhalte ${x + b}. Wie heißt die Zahl?`, x, ['Rechne rückwärts: subtrahieren.'], `${x + b} - ${b} = ${x}`); },
      () => { const x = zufall(20, 60), b = zufall(4, 18); return raetsel(`Ich ziehe von meiner Zahl ${b} ab und erhalte ${x - b}. Wie heißt die Zahl?`, x, ['Rechne rückwärts: addieren.'], `${x - b} + ${b} = ${x}`); },
      () => { const x = zufall(3, 12), a = zufall(3, 9); return raetsel(`Wenn ich meine Zahl mit ${a} multipliziere, erhalte ich ${a * x}. Wie heißt die Zahl?`, x, ['Rechne rückwärts: dividieren.'], `${a * x} : ${a} = ${x}`); },
    ],
    mittel: [
      () => { const x = zufall(4, 25), [wort, k] = wahl([['verdopple', 2], ['verdreifache', 3], ['vervierfache', 4], ['verfünffache', 5]]), b = zufall(5, 30); return raetsel(`Ich denke mir eine Zahl, ${wort} sie und addiere ${b}. Das Ergebnis ist ${k * x + b}. Wie heißt die Zahl?`, x, ['Rechne rückwärts, beginne beim letzten Schritt.', 'Erst subtrahieren, dann teilen.'], `(${k * x + b} - ${b}) : ${k} = ${x}`); },
      () => { const q = zufall(5, 20), k = zufall(3, 8), b = zufall(2, q - 1); return raetsel(`Teilt man eine Zahl durch ${k} und zieht dann ${b} ab, so erhält man ${q - b}. Wie heißt die Zahl?`, q * k, ['Rechne rückwärts: erst addieren, dann malnehmen.'], `(${q - b} + ${b}) \\cdot ${k} = ${q * k}`); },
    ],
    schwer: [
      () => { const h = zufall(3, 20), b = zufall(3, 15), x = 2 * h + b; return raetsel(`Zieht man von einer Zahl ${b} ab und halbiert das Ergebnis, erhält man ${h}. Wie heißt die Zahl?`, x, ['Rechne rückwärts: Was war vor dem Halbieren da?', 'Erst verdoppeln, dann addieren.'], `${h} \\cdot 2 + ${b} = ${x}`, [{ wert: (h + b) * 2, hinweis: 'Zuerst das Halbieren rückgängig machen, dann das Abziehen.' }]); },
      () => { const x = zufall(5, 15), k = zufall(3, 6), b = zufall(2, 9), c = zufall(2, 5), z = (x + b) * k - c; return raetsel(`Zu einer Zahl addiert man ${b}, nimmt das Ergebnis mal ${k} und zieht dann ${c} ab. Man erhält ${z}. Wie heißt die Zahl?`, x, ['Drei Schritte rückwärts, beginne beim letzten.', `Erst \\(+${c}\\), dann \\(: ${k}\\), dann \\(-${b}\\).`], `(${z} + ${c}) : ${k} - ${b} = ${x}`); },
      () => { const x = zufall(8, 40), d2 = zufall(3, 12); return raetsel(`Zwei Zahlen unterscheiden sich um ${d2}. Zusammen ergeben sie ${2 * x + d2}. Wie heißt die kleinere Zahl?`, x, ['Die größere Zahl ist die kleinere plus den Unterschied.', 'Ziehe den Unterschied von der Summe ab. Dann bleiben zwei gleich große Zahlen.'], `(${2 * x + d2} - ${d2}) : 2 = ${x}`); },
    ],
  },
};
const UMKEHR_TEXT = { raetsel: 'Löse die Zahlenrätsel.', probe: 'Mache die Probe: Setze ein und vergleiche.', ungleichung: 'Löse die Ungleichungen. Natürliche Zahlen sind 1, 2, 3, …' };
export const umkehraufgabe = mitArten((stufe, art) => {
  if (art === 'probe') return teilAufgabe(UMKEHR_TEXT.probe, [...PROBE[stufe](), ...PROBE[stufe]()]);
  if (art === 'ungleichung') return teilAufgabe(UMKEHR_TEXT.ungleichung, mischen(UNGL[stufe]).slice(0, 3).map((g) => g()));
  return teilAufgabe(UMKEHR_TEXT[art] || 'Löse mit der Umkehraufgabe.', ziehe(UMKEHR, stufe, art, stufe === 'schwer' ? 3 : 4));
}, A(['einschritt', 'Ein Rechenschritt'], ['zweischritt', 'Zwei Rechenschritte'], ['raetsel', 'Zahlenrätsel'], ['probe', 'Probe: Ist es eine Lösung?'], ['ungleichung', 'Einfache Ungleichungen']));

// ---------- Bruchrechnen, Bruch ↔ Dezimalzahl, Einheiten, Maßstab, Dezimalbrüche, Dreisatz ----------
// Die Generatoren stehen in den Ordnern der Übungen.
export { bruchrechnen } from './bruchrechnen/index.js';
export { bruchdezimal } from './bruchdezimal/index.js';
export { einheiten } from './einheiten/index.js';
export { massstab } from './massstab/index.js';
export { dezimal } from './dezimal/index.js';
export { dreisatz } from './dreisatz/index.js';

// ---------- Flächen und Volumen ----------
// Skizzen: maßstäblich, sehr schmale Figuren werden etwas angeglichen
const glatt = (a, b) => { const g = Math.max(a, b) * 0.35; return [Math.max(a, g), Math.max(b, g)]; };
const ZEICHNUNG = () => zeichnung({ breite: 230, hoehe: 140 });
const rechteckBild = (a, b, ta, tb) => {
  const [x, y] = glatt(a, b);
  return ZEICHNUNG().vieleck([[0, 0], [x, 0], [x, y], [0, y]], { seiten: [ta, tb] }).svg('Skizze eines Rechtecks mit beschrifteten Seiten');
};
// Dreieck mit Grundseite g, Höhe h und Höhenfußpunkt bei x (x < 0 oder x > g: Höhe liegt außen)
const hoehenBild = (g, h, x, tg, th) => {
  const k = Math.max(h, g * 0.35), Z = zeichnung({ breite: 240, hoehe: 140 }), A = [0, 0], B = [g, 0], C = [x, k], F = [x, 0];
  Z.poly([A, B, C]);
  if (x < 0) Z.linie(F, A, { strich: true, farbe: FARBE.grau });
  if (x > g) Z.linie(B, F, { strich: true, farbe: FARBE.grau });
  if (x !== 0 && x !== g) Z.linie(C, F, { strich: true, farbe: FARBE.rot });
  Z.recht(F, x > g / 2 ? A : B, C);
  Z.text([g / 2, 0], tg, { dy: 14 });
  Z.text([x, k / 2], th, x === 0 || x > g ? { dx: x === 0 ? -9 : 9, anker: x === 0 ? 'end' : 'start' } : { dx: 8, anker: 'start' });
  return Z.svg('Skizze eines Dreiecks mit Grundseite und zugehöriger Höhe');
};
// L-Figur: Rechteck B × H, oben rechts fehlt ein Rechteck x × y
const lBild = (B0, H, x, y, t) => {
  const Z = zeichnung({ breite: 240, hoehe: 160 });
  const P = [[0, 0], [B0, 0], [B0, H - y], [B0 - x, H - y], [B0 - x, H], [0, H]];
  Z.vieleck(P, { seiten: [t.unten, t.rechts, t.stufeW, t.stufeH, t.oben, t.links] });
  return Z.svg('Skizze einer L-förmigen Fläche, alle Ecken sind rechtwinklig');
};
const hausBild = (b, h, d0, tb, th, td) => {
  const Z = zeichnung({ breite: 200, hoehe: 170 }), P = [[0, 0], [b, 0], [b, h], [b / 2, h + d0], [0, h]];
  Z.poly(P).linie([0, h], [b, h], { strich: true }).linie([b / 2, h], [b / 2, h + d0], { strich: true, farbe: FARBE.rot }).recht([b / 2, h], [b, h], [b / 2, h + d0], { s: 10 });
  Z.text([b / 2, 0], tb, { dy: 14 }).text([b, h / 2], th, { dx: 8, anker: 'start' }).text([b / 2, h + d0 * 0.35], td, { dx: -7, anker: 'end', farbe: FARBE.rot });
  return Z.svg('Skizze einer Hauswand: unten ein Rechteck, darauf ein Dreieck');
};
const quaderSk = (a, b, c, u = 'cm') => quaderBild(a, b, c, { a: `${a} ${u}`, b: `${b} ${u}`, c: `${c} ${u}` });
const tz = (v) => (v >= 10000 ? String(v).replace(/\B(?=(\d{3})+$)/g, '\\,') : String(v));
const fl = (o) => zahlTeil({ tex: 'A', einheit: '\\text{ cm}^2', ...o });
const lg = (tex, o) => zahlTeil({ tex, einheit: '\\text{ cm}', ...o });
const vo = (o) => zahlTeil({ tex: 'V', einheit: '\\text{ cm}^3', ...o });
const ob = (o) => zahlTeil({ tex: 'O', einheit: '\\text{ cm}^2', ...o });

const FLAECHE = {
  leicht: [
    als('rechteck', () => { const a = zufall(4, 12), b = zufall(2, 8); return fl({ titel: 'Rechteck – Fläche', frage: `Wie groß ist der Flächeninhalt?${rechteckBild(a, b, `${a} cm`, `${b} cm`)}`, soll: a * b, tipps: ['Lege die Fläche in Gedanken mit Quadraten von 1 cm² aus.', '\\(A = a \\cdot b\\)'], loesung: `A = ${a} \\cdot ${b} = ${a * b}\\text{ cm}^2`, falsch: [{ wert: 2 * (a + b), hinweis: 'Das ist der Umfang.' }] }); }),
    als('rechteck', () => { const a = zufall(4, 12), b = zufall(2, 8); return lg('u', { titel: 'Rechteck – Umfang', frage: `Wie groß ist der Umfang?${rechteckBild(a, b, `${a} cm`, `${b} cm`)}`, soll: 2 * (a + b), tipps: ['Der Umfang ist einmal außen herum.', 'Jede der beiden Längen kommt zweimal vor.'], loesung: `u = 2 \\cdot ${a} + 2 \\cdot ${b} = ${2 * (a + b)}\\text{ cm}`, falsch: [{ wert: a * b, hinweis: 'Das ist der Flächeninhalt.' }, { wert: a + b, hinweis: 'Jede Seite kommt zweimal vor.' }] }); }),
    als('rechteck', () => { const a = zufall(2, 6); return vo({ titel: 'Würfel – Volumen', frage: `Ein Würfel hat die Kantenlänge ${a} cm. Berechne sein Volumen.${quaderBild(a, a, a, { a: `${a} cm` }, { label: 'Schrägbild eines Würfels' })}`, soll: a ** 3, tipps: ['Wie viele Würfel mit 1 cm Kantenlänge passen hinein?', '\\(V = a \\cdot a \\cdot a\\)'], loesung: `V = ${a} \\cdot ${a} \\cdot ${a} = ${a ** 3}\\text{ cm}^3`, falsch: [{ wert: 3 * a, hinweis: 'Multipliziere die drei Kanten, addiere sie nicht.' }, { wert: 6 * a * a, hinweis: 'Das ist die Oberfläche.' }] }); }),
    als('dreieck', () => { let g, h; do { g = zufall(4, 12); h = zufall(3, 9); } while ((g * h) % 2); return fl({ titel: 'Rechtwinkliges Dreieck', frage: `Berechne den Flächeninhalt.${hoehenBild(g, h, 0, `${g} cm`, `${h} cm`)}`, soll: (g * h) / 2, tipps: ['Das Dreieck ist genau die Hälfte eines Rechtecks.', '\\(A = \\frac{g \\cdot h}{2}\\)'], loesung: `A = \\frac{${g} \\cdot ${h}}{2} = ${(g * h) / 2}\\text{ cm}^2`, falsch: [{ wert: g * h, hinweis: 'Ein Dreieck ist halb so groß wie das Rechteck.' }] }); }),
    als('dreieck', () => { const a = zufall(3, 8), b = zufall(2, 6), c = zufall(2, 6); return vo({ titel: 'Quader – Volumen', frage: `Berechne das Volumen des Quaders.${quaderSk(a, b, c)}`, soll: a * b * c, tipps: ['Zähle, wie viele 1-cm-Würfel in eine Schicht passen und wie viele Schichten es sind.', '\\(V = a \\cdot b \\cdot c\\)'], loesung: `V = ${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}\\text{ cm}^3`, falsch: [{ wert: a + b + c, hinweis: 'Multipliziere die drei Kanten.' }] }); }),
    als('dreieck', () => { const a = zufall(3, 9), b = zufall(2, 9); return lg('b', { titel: 'Seite gesucht', frage: `Das Rechteck hat den Flächeninhalt ${a * b} cm². Wie lang ist die zweite Seite?${rechteckBild(a, b, `${a} cm`, '?')}`, soll: b, tipps: ['Welche Zahl mal ' + a + ' ergibt ' + a * b + '?', '\\(b = A : a\\)'], loesung: `b = ${a * b} : ${a} = ${b}\\text{ cm}`, falsch: [{ wert: a * b - a, hinweis: 'Umkehraufgabe von „mal“ ist „geteilt“.' }] }); }),
    als('zusammengesetzt', () => { const x = zufall(2, 5), y = zufall(2, 4), B0 = x + zufall(3, 6), H = y + zufall(2, 4); return fl({ titel: 'Ecke ausgeschnitten', frage: `Aus einem Rechteck (${B0} cm × ${H} cm) wird an einer Ecke ein Rechteck (${x} cm × ${y} cm) herausgeschnitten. Wie groß ist die Restfläche?${lBild(B0, H, x, y, { unten: `${B0} cm`, links: `${H} cm`, stufeW: `${x} cm`, stufeH: `${y} cm` })}`, soll: B0 * H - x * y, tipps: ['Berechne erst das ganze Rechteck.', 'Ziehe dann das fehlende Stück ab.'], loesung: `A = ${B0} \\cdot ${H} - ${x} \\cdot ${y} = ${B0 * H - x * y}\\text{ cm}^2`, falsch: [{ wert: B0 * H, hinweis: 'Das ausgeschnittene Stück muss noch weg.' }, { wert: B0 * H + x * y, hinweis: 'Das Stück fehlt, also abziehen.' }] }); }),
    als('zusammengesetzt', () => { const a = zufall(3, 6), b = zufall(3, 6), c = zufall(2, 5), e = zufall(1, b - 1); const Z = zeichnung({ breite: 240, hoehe: 140 }); Z.poly([[0, 0], [a, 0], [a, b], [0, b]]).poly([[a, 0], [a + c, 0], [a + c, e], [a, e]], { fill: FARBE.hell }).text([a / 2, 0], `${a} cm`, { dy: 14 }).text([0, b / 2], `${b} cm`, { dx: -8, anker: 'end' }).text([a + c / 2, 0], `${c} cm`, { dy: 14 }).text([a + c, e / 2], `${e} cm`, { dx: 8, anker: 'start' }); return fl({ titel: 'Zwei Rechtecke', frage: `Die Figur besteht aus zwei Rechtecken. Wie groß ist ihr Flächeninhalt?${Z.svg('Zwei Rechtecke nebeneinander')}`, soll: a * b + c * e, tipps: ['Berechne jedes Rechteck für sich.', 'Addiere die beiden Flächen.'], loesung: `A = ${a} \\cdot ${b} + ${c} \\cdot ${e} = ${a * b + c * e}\\text{ cm}^2`, falsch: [{ wert: (a + c) * b, hinweis: 'Das rechte Rechteck ist nicht so hoch wie das linke.' }] }); }),
    als('zusammengesetzt', () => { const a = zufall(3, 6), b = zufall(2, 5), n = zufall(2, 4); return zahlTeil({ titel: 'Zimmerboden', frage: `In einem ${a} m langen und ${b} m breiten Zimmer liegt ein Teppich von ${n} m². Wie viele Quadratmeter Boden bleiben frei?`, tex: 'A', einheit: '\\text{ m}^2', soll: a * b - n, tipps: ['Wie groß ist der ganze Boden?', 'Ziehe die Teppichfläche ab.'], loesung: `A = ${a} \\cdot ${b} - ${n} = ${a * b - n}\\text{ m}^2` }); }),
  ],
  mittel: [
    als('rechteck', () => { const a = zufall(11, 19) / 10, b = 10 * zufall(3, 8); return fl({ titel: 'Verschiedene Einheiten', frage: `Ein Tischläufer ist ${dt(a)} m lang und ${b} cm breit. Wie groß ist seine Fläche in cm²?`, soll: Math.round(a * 100) * b, tipps: ['Bringe zuerst beide Längen in cm.', `\\(${d(a)}\\text{ m} = ${Math.round(a * 100)}\\text{ cm}\\)`], loesung: `A = ${Math.round(a * 100)} \\cdot ${b} = ${tz(Math.round(a * 100) * b)}\\text{ cm}^2`, falsch: [{ wert: a * b, hinweis: 'Erst beide Längen in dieselbe Einheit umwandeln.' }] }); }),
    als('rechteck', () => { const a = zufall(3, 9); return ob({ titel: 'Würfel – Oberfläche', frage: `Eine würfelförmige Schachtel hat die Kantenlänge ${a} cm. Wie viel Karton braucht man ohne Klebefalze?${quaderBild(a, a, a, { a: `${a} cm` }, { label: 'Schrägbild eines Würfels' })}`, soll: 6 * a * a, tipps: ['Aus wie vielen Quadraten besteht die Schachtel?', '\\(O = 6 \\cdot a \\cdot a\\)'], loesung: `O = 6 \\cdot ${a} \\cdot ${a} = ${6 * a * a}\\text{ cm}^2`, falsch: [{ wert: a ** 3, hinweis: 'Das ist das Volumen.' }, { wert: 4 * a * a, hinweis: 'Ein Würfel hat sechs Flächen, auch Boden und Deckel.' }] }); }),
    als('rechteck', () => { const s = zufall(4, 15); return fl({ titel: 'Quadrat aus dem Umfang', frage: `Ein Quadrat hat den Umfang ${4 * s} cm. Wie groß ist sein Flächeninhalt?`, soll: s * s, tipps: ['Wie lang ist eine Seite?', 'Alle vier Seiten sind gleich lang.'], loesung: `a = ${4 * s} : 4 = ${s}\\text{ cm},\\ A = ${s} \\cdot ${s} = ${s * s}\\text{ cm}^2`, falsch: [{ wert: s, hinweis: 'Das ist erst die Seitenlänge.' }] }); }),
    als('dreieck', () => { let g, h; do { g = zufall(5, 14); h = zufall(3, 9); } while ((g * h) % 2); const x = zufall(2, g - 2); return fl({ titel: 'Dreieck mit Höhe', frage: `Berechne den Flächeninhalt.${hoehenBild(g, h, x, `${g} cm`, `${h} cm`)}`, soll: (g * h) / 2, tipps: ['Die Höhe steht senkrecht auf der Grundseite.', '\\(A = \\frac{g \\cdot h}{2}\\)'], loesung: `A = \\frac{${g} \\cdot ${h}}{2} = ${(g * h) / 2}\\text{ cm}^2`, falsch: [{ wert: g * h, hinweis: 'Ein Dreieck ist halb so groß wie das Rechteck.' }] }); }),
    als('dreieck', () => { const a = zufall(3, 9), b = zufall(2, 7), c = zufall(2, 7), O = 2 * (a * b + a * c + b * c); return ob({ titel: 'Quader – Oberfläche', frage: `Berechne die Oberfläche des Quaders.${quaderSk(a, b, c)}`, soll: O, tipps: ['Der Quader hat drei verschiedene Rechtecke, jedes zweimal.', '\\(O = 2 \\cdot (a \\cdot b + a \\cdot c + b \\cdot c)\\)'], loesung: `O = 2 \\cdot (${a * b} + ${a * c} + ${b * c}) = ${O}\\text{ cm}^2`, falsch: [{ wert: O / 2, hinweis: 'Jede der drei Flächen gibt es zweimal.' }, { wert: a * b * c, hinweis: 'Das ist das Volumen.' }] }); }),
    als('dreieck', () => { const a = zufall(3, 8), b = zufall(2, 6), c = zufall(2, 9); return lg('c', { titel: 'Höhe des Quaders', frage: `Ein Quader hat das Volumen ${a * b * c} cm³. Er ist ${a} cm lang und ${b} cm breit. Wie hoch ist er?`, soll: c, tipps: ['Wie groß ist die Grundfläche?', 'Teile das Volumen durch die Grundfläche.'], loesung: `c = ${a * b * c} : (${a} \\cdot ${b}) = ${c}\\text{ cm}` }); }),
    als('zusammengesetzt', () => { const x = zufall(2, 5), y = zufall(2, 4), B0 = x + zufall(3, 6), H = y + zufall(2, 4); return fl({ titel: 'L-förmige Fläche', frage: `Berechne den Flächeninhalt. Überlege zuerst, welche Länge du brauchst.${lBild(B0, H, x, y, { unten: `${B0} cm`, links: `${H} cm`, oben: `${B0 - x} cm`, rechts: `${H - y} cm` })}`, soll: B0 * H - x * y, tipps: ['Zerlege die Figur in zwei Rechtecke oder ergänze sie zu einem großen.', `Die fehlende Ecke ist \\(${B0} - ${B0 - x}\\) cm breit und \\(${H} - ${H - y}\\) cm hoch.`], loesung: `A = ${B0} \\cdot ${H} - ${x} \\cdot ${y} = ${B0 * H - x * y}\\text{ cm}^2`, falsch: [{ wert: B0 * H, hinweis: 'Die Ecke oben rechts fehlt.' }] }); }),
    als('zusammengesetzt', () => { const b = 2 * zufall(3, 5), h = zufall(3, 5), d0 = zufall(2, 4); return zahlTeil({ titel: 'Hauswand', frage: `Die Giebelwand eines Hauses soll gestrichen werden. Wie groß ist sie?${hausBild(b, h, d0, `${b} m`, `${h} m`, `${d0} m`)}`, tex: 'A', einheit: '\\text{ m}^2', soll: b * h + (b * d0) / 2, tipps: ['Zerlege in ein Rechteck und ein Dreieck.', 'Die Grundseite des Dreiecks ist so lang wie das Rechteck.'], loesung: `A = ${b} \\cdot ${h} + \\frac{${b} \\cdot ${d0}}{2} = ${b * h + (b * d0) / 2}\\text{ m}^2`, falsch: [{ wert: b * h + b * d0, hinweis: 'Beim Dreieck musst du noch durch 2 teilen.' }] }); }),
    als('zusammengesetzt', () => { const l = zufall(4, 8) * 10, b = zufall(2, 4) * 10, h = zufall(3, 5) * 10; return zahlTeil({ titel: 'Aquarium', frage: `Ein Aquarium ist innen ${l} cm lang, ${b} cm breit und ${h} cm hoch. Wie viele Liter passen hinein?`, tex: 'V', einheit: '\\text{ l}', soll: (l * b * h) / 1000, tipps: ['\\(1\\text{ l} = 1\\text{ dm}^3\\)', 'Rechne alle Längen zuerst in dm um.'], loesung: `V = ${l / 10} \\cdot ${b / 10} \\cdot ${h / 10} = ${(l * b * h) / 1000}\\text{ l}`, falsch: [{ wert: l * b * h, hinweis: 'Das sind cm³. 1000 cm³ sind 1 Liter.' }] }); }),
  ],
  schwer: [
    als('rechteck', () => { const a = zufall(5, 15), b = zufall(3, 12); return fl({ titel: 'Erst die Seite, dann die Fläche', frage: `Ein Rechteck hat den Umfang ${2 * (a + b)} cm und ist ${a} cm lang. Wie groß ist sein Flächeninhalt?`, soll: a * b, tipps: ['Länge und Breite zusammen sind der halbe Umfang.', 'Bestimme zuerst die Breite.'], loesung: `b = ${a + b} - ${a} = ${b}\\text{ cm},\\ A = ${a} \\cdot ${b} = ${a * b}\\text{ cm}^2`, falsch: [{ wert: a * (2 * (a + b) - a), hinweis: 'Die Breite ist der halbe Umfang minus die Länge.' }] }); }),
    als('rechteck', () => { const a = zufall(2, 9); return vo({ titel: 'Von der Oberfläche zum Volumen', frage: `Ein Würfel hat die Oberfläche ${6 * a * a} cm². Berechne sein Volumen.`, soll: a ** 3, tipps: ['Wie groß ist eine der sechs Flächen?', 'Aus der Fläche eines Quadrats findest du die Kantenlänge.'], loesung: `${6 * a * a} : 6 = ${a * a},\\ a = ${a}\\text{ cm},\\ V = ${a ** 3}\\text{ cm}^3` }); }),
    als('rechteck', () => { const k = wahl([2, 3]), was = wahl(['V', 'O']), f = was === 'V' ? k ** 3 : k * k; return zahlTeil({ titel: 'Kanten vervielfachen', frage: `Alle Kanten eines Würfels werden ${k === 2 ? 'verdoppelt' : 'verdreifacht'}. Auf das Wievielfache wächst ${was === 'V' ? 'das Volumen' : 'die Oberfläche'}?`, tex: '\\text{Faktor}', soll: f, tipps: ['Probiere es mit der Kantenlänge 1 cm aus.', was === 'V' ? 'Beim Volumen wirkt der Faktor in drei Richtungen.' : 'Bei jeder Fläche wirkt der Faktor in zwei Richtungen.'], loesung: was === 'V' ? `${k} \\cdot ${k} \\cdot ${k} = ${f}` : `${k} \\cdot ${k} = ${f}`, falsch: [{ wert: k, hinweis: 'Der Faktor wirkt in jede Richtung.' }] }); }),
    als('dreieck', () => { let g, h; do { g = zufall(4, 10); h = zufall(3, 9); } while ((g * h) % 2); const x = g + zufall(2, 4); return fl({ titel: 'Höhe außerhalb', frage: `Berechne den Flächeninhalt des blauen Dreiecks.${hoehenBild(g, h, x, `${g} cm`, `${h} cm`)}`, soll: (g * h) / 2, tipps: ['Die Grundseite ist nur die Seite des Dreiecks, nicht die gestrichelte Verlängerung.', 'Die Höhe darf auch außerhalb des Dreiecks liegen.'], loesung: `A = \\frac{${g} \\cdot ${h}}{2} = ${(g * h) / 2}\\text{ cm}^2`, falsch: [{ wert: (x * h) / 2, hinweis: 'Die gestrichelte Verlängerung gehört nicht zur Grundseite.' }] }); }),
    als('dreieck', () => { let g, h; do { g = zufall(4, 14); h = zufall(3, 12); } while ((g * h) % 2); return lg('h', { titel: 'Höhe im Dreieck', frage: `Ein Dreieck mit der Grundseite ${g} cm hat den Flächeninhalt ${(g * h) / 2} cm². Wie lang ist die zugehörige Höhe?`, soll: h, tipps: ['Verdopple zuerst die Fläche: Das ist das Rechteck um das Dreieck.', '\\(h = 2 \\cdot A : g\\)'], loesung: `h = 2 \\cdot ${(g * h) / 2} : ${g} = ${h}\\text{ cm}`, falsch: [{ wert: h / 2, hinweis: 'Beim Dreieck musst du die Fläche zuerst verdoppeln.' }] }); }),
    als('dreieck', () => { const a = zufall(3, 8), b = zufall(2, 6), c = zufall(2, 9), O = 2 * (a * b + a * c + b * c); return lg('c', { titel: 'Höhe aus der Oberfläche', frage: `Ein Quader ist ${a} cm lang und ${b} cm breit. Seine Oberfläche ist ${O} cm². Wie hoch ist er?`, soll: c, tipps: ['Ziehe zuerst Boden und Deckel ab.', `Der Rest ist der Mantel: ein Streifen mit der Länge \\(2 \\cdot (${a} + ${b})\\) und der Höhe \\(c\\).`], loesung: `${O} - 2 \\cdot ${a * b} = ${O - 2 * a * b},\\ c = ${O - 2 * a * b} : ${2 * (a + b)} = ${c}\\text{ cm}` }); }),
    als('zusammengesetzt', () => { const x = zufall(2, 5), y = zufall(2, 4), B0 = x + zufall(3, 6), H = y + zufall(2, 4); return lg('u', { titel: 'Umfang der L-Figur', frage: `Wie groß ist der Umfang dieser Figur?${lBild(B0, H, x, y, { unten: `${B0} cm`, links: `${H} cm`, stufeW: `${x} cm`, stufeH: `${y} cm` })}`, soll: 2 * (B0 + H), tipps: ['Du brauchst zuerst die beiden unbeschrifteten Seiten.', 'Vergleiche den Umfang mit dem des großen Rechtecks.'], loesung: `u = ${B0} + ${H - y} + ${x} + ${y} + ${B0 - x} + ${H} = ${2 * (B0 + H)}\\text{ cm}`, falsch: [{ wert: B0 + H + x + y, hinweis: 'Zwei Seiten sind nicht beschriftet. Sie gehören auch zum Umfang.' }] }); }),
    als('zusammengesetzt', () => { const a = zufall(5, 9), b = zufall(3, 6), w = wahl([1, 2]); const A = (a + 2 * w) * (b + 2 * w) - a * b; const Z = zeichnung({ breite: 240, hoehe: 160 }); Z.poly([[-w, -w], [a + w, -w], [a + w, b + w], [-w, b + w]], { fill: FARBE.hell }).poly([[0, 0], [a, 0], [a, b], [0, b]], { fill: FARBE.dunkel }).text([a / 2, 0], `${a} m`, { dy: -11 }).text([0, b / 2], `${b} m`, { dx: 8, anker: 'start' }).text([a / 2, b * 0.72], 'Beet').linie([a, b * 0.65], [a + w, b * 0.65], { farbe: FARBE.rot }).text([a + w, b * 0.65], `${w} m`, { dx: 8, anker: 'start', farbe: FARBE.rot }); return zahlTeil({ titel: 'Weg um das Beet', frage: `Um ein rechteckiges Beet führt ringsum ein ${w} m breiter Weg. Wie groß ist die Fläche des Weges?${Z.svg('Rechteckiges Beet mit einem gleich breiten Weg ringsum')}`, tex: 'A', einheit: '\\text{ m}^2', soll: A, tipps: ['Rechne: äußeres Rechteck minus Beet.', 'Der Weg liegt auf beiden Seiten, also wird jede Länge um die doppelte Wegbreite größer.'], loesung: `A = ${a + 2 * w} \\cdot ${b + 2 * w} - ${a} \\cdot ${b} = ${A}\\text{ m}^2`, falsch: [{ wert: (a + w) * (b + w) - a * b, hinweis: 'Der Weg liegt auf beiden Seiten: Zähle die Breite zweimal dazu.' }] }); }),
    als('zusammengesetzt', () => { const l = wahl([50, 60, 80]), b = wahl([30, 40]), h = zufall(2, 4) * 10, liter = (l * b * h) / 1000; return lg('h', { titel: 'Wasserhöhe', frage: `In ein Aquarium (innen ${l} cm lang, ${b} cm breit) werden ${liter} Liter Wasser gefüllt. Wie hoch steht das Wasser?`, soll: h, tipps: ['Rechne Liter in cm³ um: \\(1\\text{ l} = 1000\\text{ cm}^3\\).', 'Teile das Volumen durch die Grundfläche.'], loesung: `h = ${tz(liter * 1000)} : (${l} \\cdot ${b}) = ${h}\\text{ cm}` }); }),
  ],
};
export const flaechen56 = mitArten((stufe, art) => teilAufgabe('Berechne.', art ? nimm(FLAECHE, stufe, 3, art) : ['rechteck', 'dreieck', 'zusammengesetzt'].map((x) => wahl(FLAECHE[stufe].filter((g) => g.art === x))())),
  A(['rechteck', 'Rechteck und Würfel'], ['dreieck', 'Dreieck, Quader, Seite gesucht'], ['zusammengesetzt', 'Zusammengesetzt und Sachaufgaben']));

// ---------- Winkelbeziehungen ----------
const wi = (o) => zahlTeil({ einheit: '^\\circ', ...o });
const NEBEN = 'Nebenwinkel ergänzen sich zu 180°.';
// schräge Gerade: nicht zu flach und nicht fast senkrecht, damit die Felder Platz haben
const schraeg56 = () => { let w; do w = zufall(48, 132); while (Math.abs(w - 90) < 8); return w; };
const dreieckBild = (al, be, texte, ecken = ['A', 'B', 'C']) => zeichnung({ breite: 240, hoehe: 150 }).vieleck(dreieckWSW(6, al, be), { ecken, winkel: texte }).svg('Dreieck ABC mit beschrifteten Winkeln');
const vierBild = (al, be, de, texte) => {
  for (const f of [0.7, 0.55, 0.9, 1.15, 0.4]) {
    const v = viereckWinkel(al, be, de, 6, 6 * f);
    if (v) return zeichnung({ breite: 240, hoehe: 160 }).vieleck(v, { ecken: ['A', 'B', 'C', 'D'], winkel: texte }).svg('Viereck ABCD mit beschrifteten Winkeln');
  }
  return '';
};
const WINKEL = {
  leicht: [
    als('geraden', () => { const a = schraeg56(), f = wahl([1, 2]), ist = feldWinkel(a, f); return wi({ titel: 'Nebenwinkel', frage: `Wie groß ist \\(\\beta\\)?${kreuzungBild(a, [{ feld: f, text: `${ist}°` }, { feld: f === 1 ? 2 : 1, text: 'β', farbe: FARBE.gruen }])}`, tex: '\\beta', soll: 180 - ist, tipps: ['Die beiden Winkel liegen nebeneinander an einer Geraden.', NEBEN], loesung: `\\beta = 180^\\circ - ${ist}^\\circ = ${180 - ist}^\\circ` }); }),
    als('geraden', () => { const a = schraeg56(), f = wahl([1, 2]), ist = feldWinkel(a, f); return wi({ titel: 'Scheitelwinkel', frage: `Wie groß ist \\(\\gamma\\)?${kreuzungBild(a, [{ feld: f, text: `${ist}°` }, { feld: f + 2, text: 'γ', farbe: FARBE.gruen }])}`, tex: '\\gamma', soll: ist, tipps: ['Die beiden Winkel liegen sich am Schnittpunkt gegenüber.', 'Scheitelwinkel sind gleich groß.'], loesung: `\\gamma = ${ist}^\\circ`, falsch: [{ wert: 180 - ist, hinweis: 'Das wäre der Nebenwinkel. Gegenüberliegende Winkel sind gleich groß.' }] }); }),
    als('geraden', () => { const x = zufall(20, 70); const Z = zeichnung({ breite: 240, hoehe: 120 }); Z.linie([-4, 0], [4, 0]).linie([0, 0], [0, 3]).linie([0, 0], dir(x, 3.4)).recht([0, 0], [0, 1], [-1, 0], { farbe: FARBE.grau }).bogen([0, 0], [1, 0], dir(x), { text: `${x}°`, r: 34 }).bogen([0, 0], dir(x), [0, 1], { text: 'δ', farbe: FARBE.gruen, r: 24 }); return wi({ titel: 'Drei Winkel an der Geraden', frage: `Wie groß ist \\(\\delta\\)?${Z.svg('Eine Gerade mit einem senkrechten und einem schrägen Strahl')}`, tex: '\\delta', soll: 90 - x, tipps: ['Links ist ein rechter Winkel.', 'Alle drei Winkel zusammen ergeben 180°.'], loesung: `\\delta = 180^\\circ - 90^\\circ - ${x}^\\circ = ${90 - x}^\\circ`, falsch: [{ wert: 180 - x, hinweis: 'Der rechte Winkel links gehört auch zum gestreckten Winkel.' }] }); }),
    als('dreieck', () => { const b = zufall(35, 75), c = zufall(35, 75); return wi({ titel: 'Winkelsumme im Dreieck', frage: `Wie groß ist \\(\\gamma\\)?${dreieckBild(b, c, [`${b}°`, `${c}°`, 'γ'])}`, tex: '\\gamma', soll: 180 - b - c, tipps: ['Die Winkelsumme im Dreieck ist 180°.'], loesung: `\\gamma = 180^\\circ - ${b}^\\circ - ${c}^\\circ = ${180 - b - c}^\\circ`, falsch: [{ wert: 360 - b - c, hinweis: 'Im Dreieck sind es 180°, nicht 360°.' }] }); }),
    als('dreieck', () => { const b = zufall(25, 65); return wi({ titel: 'Rechtwinkliges Dreieck', frage: `Wie groß ist \\(\\beta\\)?${dreieckBild(90, b, [true, 'β', `${90 - b}°`])}`, tex: '\\beta', soll: b, tipps: ['Der rechte Winkel hat 90°.', 'Die beiden spitzen Winkel ergeben zusammen 90°.'], loesung: `\\beta = 180^\\circ - 90^\\circ - ${90 - b}^\\circ = ${b}^\\circ` }); }),
    als('dreieck', () => wi({ titel: 'Gleichseitiges Dreieck', frage: 'Alle drei Seiten eines Dreiecks sind gleich lang. Wie groß ist jeder Winkel?', tex: '\\alpha', soll: 60, tipps: ['Dann sind auch alle drei Winkel gleich groß.', 'Verteile 180° auf drei Winkel.'], loesung: '\\alpha = 180^\\circ : 3 = 60^\\circ' })),
    als('vieleck', () => { let w; do w = [zufall(70, 115), zufall(70, 115), zufall(70, 115)]; while (360 - w[0] - w[1] - w[2] < 50 || 360 - w[0] - w[1] - w[2] > 140 || !vierBild(w[0], w[1], 360 - w[0] - w[1] - w[2], [])); const v = 360 - w[0] - w[1] - w[2]; return wi({ titel: 'Viereck', frage: `Wie groß ist \\(\\delta\\)?${vierBild(w[0], w[1], v, [`${w[0]}°`, `${w[1]}°`, `${w[2]}°`, 'δ'])}`, tex: '\\delta', soll: v, tipps: ['Die Winkelsumme im Viereck ist 360°.'], loesung: `\\delta = 360^\\circ - ${w[0]}^\\circ - ${w[1]}^\\circ - ${w[2]}^\\circ = ${v}^\\circ`, falsch: [{ wert: 180 - w[0] - w[1] - w[2], hinweis: 'Im Viereck sind es 360°, nicht 180°.' }] }); }),
    als('vieleck', () => { const w = zufall(55, 125); return wi({ titel: 'Zwei rechte Winkel', frage: `In einem Viereck sind zwei Winkel rechte Winkel. Ein dritter Winkel ist ${w}° groß. Wie groß ist der vierte?`, tex: '\\delta', soll: 180 - w, tipps: ['Die beiden rechten Winkel sind zusammen 180°.', 'Die Winkelsumme im Viereck ist 360°.'], loesung: `\\delta = 360^\\circ - 2 \\cdot 90^\\circ - ${w}^\\circ = ${180 - w}^\\circ` }); }),
    als('vieleck', () => { const w = wahl([[80, 'Drei Winkel sind je 80°'], [75, 'Drei Winkel sind je 75°'], [95, 'Drei Winkel sind je 95°'], [100, 'Drei Winkel sind je 100°'], [85, 'Drei Winkel sind je 85°'], [105, 'Drei Winkel sind je 105°']]); return wi({ titel: 'Drei gleiche Winkel', frage: `${w[1]} groß. Wie groß ist der vierte Winkel im Viereck?`, tex: '\\delta', soll: 360 - 3 * w[0], tipps: ['Wie groß sind die drei Winkel zusammen?', 'Ergänze auf 360°.'], loesung: `\\delta = 360^\\circ - 3 \\cdot ${w[0]}^\\circ = ${360 - 3 * w[0]}^\\circ` }); }),
  ],
  mittel: [
    als('geraden', () => { const a = schraeg56(), f = wahl([1, 2, 3, 4]), ist = feldWinkel(a, f); return wi({ titel: 'Stufenwinkel', frage: `\\(g\\) und \\(h\\) sind parallel. Wie groß ist \\(\\varepsilon\\)?${parallelenBild(a, [{ an: 'g', feld: f, text: `${ist}°` }, { an: 'h', feld: f, text: 'ε', farbe: FARBE.gruen }])}`, tex: '\\varepsilon', soll: ist, tipps: ['Vergleiche die Lage der beiden Winkel an ihren Schnittpunkten.', 'Stufenwinkel an Parallelen sind gleich groß.'], loesung: `\\varepsilon = ${ist}^\\circ\\ \\text{(Stufenwinkel)}`, falsch: [{ wert: 180 - ist, hinweis: 'Beide Winkel liegen an ihrer Kreuzung an derselben Stelle. Dann sind sie gleich groß.' }] }); }),
    als('geraden', () => { const a = schraeg56(), f = wahl([1, 2]), ist = feldWinkel(a, f); return wi({ titel: 'Wechselwinkel', frage: `\\(g\\) und \\(h\\) sind parallel. Wie groß ist \\(\\delta\\)?${parallelenBild(a, [{ an: 'h', feld: f + 2, text: `${ist}°` }, { an: 'g', feld: f, text: 'δ', farbe: FARBE.gruen }])}`, tex: '\\delta', soll: ist, tipps: ['Die Winkel liegen auf verschiedenen Seiten der schrägen Geraden.', 'Wechselwinkel an Parallelen sind gleich groß.'], loesung: `\\delta = ${ist}^\\circ\\ \\text{(Wechselwinkel)}`, falsch: [{ wert: 180 - ist, hinweis: 'Die beiden Winkel sehen gleich weit geöffnet aus. Es sind Wechselwinkel.' }] }); }),
    als('geraden', () => { const a = schraeg56(), f = wahl([1, 2]), ist = feldWinkel(a, f); return wi({ titel: 'Zwei Schritte', frage: `\\(g\\) und \\(h\\) sind parallel. Wie groß ist \\(\\varphi\\)?${parallelenBild(a, [{ an: 'g', feld: f, text: `${ist}°` }, { an: 'h', feld: f === 1 ? 2 : 1, text: 'φ', farbe: FARBE.gruen }])}`, tex: '\\varphi', soll: 180 - ist, tipps: ['Übertrage zuerst den gegebenen Winkel als Stufenwinkel nach oben.', NEBEN], loesung: `\\text{Stufenwinkel } ${ist}^\\circ,\\ \\varphi = 180^\\circ - ${ist}^\\circ = ${180 - ist}^\\circ`, falsch: [{ wert: ist, hinweis: 'Der gesuchte Winkel ist der Nebenwinkel des Stufenwinkels.' }] }); }),
    als('dreieck', () => { const s = zufall(35, 72); return wi({ titel: 'Gleichschenkliges Dreieck', frage: `Die Seiten \\(AC\\) und \\(BC\\) sind gleich lang. Wie groß ist \\(\\alpha\\)?${dreieckBild(s, s, ['α', 'β', `${180 - 2 * s}°`])}`, tex: '\\alpha', soll: s, tipps: ['Die beiden Basiswinkel \\(\\alpha\\) und \\(\\beta\\) sind gleich groß.', 'Verteile den Rest zu 180° gleichmäßig.'], loesung: `\\alpha = (180^\\circ - ${180 - 2 * s}^\\circ) : 2 = ${s}^\\circ`, falsch: [{ wert: 2 * s, hinweis: 'Das sind beide Basiswinkel zusammen.' }] }); }),
    als('dreieck', () => { const s = zufall(35, 72); return wi({ titel: 'Spitze gesucht', frage: `Die Seiten \\(AC\\) und \\(BC\\) sind gleich lang. Wie groß ist \\(\\gamma\\)?${dreieckBild(s, s, [`${s}°`, '', 'γ'])}`, tex: '\\gamma', soll: 180 - 2 * s, tipps: ['Wie groß ist der zweite Basiswinkel?', 'Die Winkelsumme ist 180°.'], loesung: `\\gamma = 180^\\circ - 2 \\cdot ${s}^\\circ = ${180 - 2 * s}^\\circ`, falsch: [{ wert: 180 - s, hinweis: 'Beide Basiswinkel abziehen.' }] }); }),
    als('dreieck', () => { const b = zufall(35, 70), c = zufall(35, 70); const [P, Q, R] = dreieckWSW(6, b, c), Z = zeichnung({ breite: 260, hoehe: 160 }); Z.vieleck([P, Q, R], { ecken: ['A', '', 'C'], winkel: [`${b}°`, '', `${180 - b - c}°`] }).linie(Q, [8.2, 0], { strich: true }).bogen(Q, [8.2, 0], R, { text: 'δ', farbe: FARBE.gruen }).text(Q, 'B', { dy: 15 }); return wi({ titel: 'Außenwinkel', frage: `Wie groß ist der Außenwinkel \\(\\delta\\)?${Z.svg('Dreieck ABC, die Seite AB ist über B hinaus verlängert')}`, tex: '\\delta', soll: 180 - c, tipps: ['Berechne zuerst den Innenwinkel bei \\(B\\).', 'Außenwinkel und Innenwinkel sind Nebenwinkel.'], loesung: `\\delta = ${b}^\\circ + ${180 - b - c}^\\circ = ${180 - c}^\\circ`, falsch: [{ wert: c, hinweis: 'Das ist der Innenwinkel bei B. Gesucht ist sein Nebenwinkel.' }] }); }),
    als('vieleck', () => { const a = zufall(55, 80); const Z = zeichnung({ breite: 250, hoehe: 140 }), D = dir(a, 4); Z.vieleck([[0, 0], [6, 0], plus([6, 0], D), D], { ecken: ['A', 'B', 'C', 'D'], winkel: [`${a}°`, 'β'] }); return wi({ titel: 'Parallelogramm', frage: `\\(ABCD\\) ist ein Parallelogramm. Wie groß ist \\(\\beta\\)?${Z.svg('Parallelogramm ABCD')}`, tex: '\\beta', soll: 180 - a, tipps: ['Die gegenüberliegenden Seiten sind parallel.', 'Benachbarte Winkel ergänzen sich zu 180°.'], loesung: `\\beta = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ`, falsch: [{ wert: a, hinweis: 'Gleich groß sind nur gegenüberliegende Winkel.' }] }); }),
    als('vieleck', () => { const a = zufall(55, 78); const h = 3, k = h / Math.tan((a * Math.PI) / 180); const Z = zeichnung({ breite: 250, hoehe: 140 }); Z.vieleck([[0, 0], [7, 0], [7 - k, h], [k, h]], { ecken: ['A', 'B', 'C', 'D'], winkel: [`${a}°`, '', 'γ'] }).marke([0, 0], [k, h]).marke([7, 0], [7 - k, h]); return wi({ titel: 'Gleichschenkliges Trapez', frage: `\\(ABCD\\) ist ein gleichschenkliges Trapez. Wie groß ist \\(\\gamma\\)?${Z.svg('Gleichschenkliges Trapez ABCD mit zwei gleich langen Schenkeln')}`, tex: '\\gamma', soll: 180 - a, tipps: ['Bei \\(B\\) ist der Winkel so groß wie bei \\(A\\).', 'An einem Schenkel ergänzen sich die beiden Winkel zu 180°.'], loesung: `\\beta = ${a}^\\circ,\\ \\gamma = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ` }); }),
    als('vieleck', () => { const a = 2 * zufall(30, 55), b = zufall(95, 125); const g = (360 - a - 2 * b); return g < 30 ? wi({ titel: 'Drachenviereck', frage: `In einem Drachenviereck sind die beiden gleich großen Winkel je 100°, ein dritter Winkel ist ${a}°. Wie groß ist der vierte?`, tex: '\\delta', soll: 160 - a, tipps: ['Zwei gegenüberliegende Winkel sind gleich groß.', 'Die Winkelsumme ist 360°.'], loesung: `\\delta = 360^\\circ - 2 \\cdot 100^\\circ - ${a}^\\circ = ${160 - a}^\\circ` }) : wi({ titel: 'Drachenviereck', frage: `In einem Drachenviereck sind die beiden gleich großen Winkel je ${b}°, ein dritter Winkel ist ${a}°. Wie groß ist der vierte?`, tex: '\\delta', soll: g, tipps: ['Zwei gegenüberliegende Winkel sind gleich groß.', 'Die Winkelsumme ist 360°.'], loesung: `\\delta = 360^\\circ - 2 \\cdot ${b}^\\circ - ${a}^\\circ = ${g}^\\circ` }); }),
  ],
  schwer: [
    als('geraden', () => { const k = wahl([2, 3, 4, 5, 8]), x = 180 / (k + 1); return wi({ titel: 'Nebenwinkel mit Faktor', frage: `Zwei Geraden schneiden sich. Ein Winkel ist ${k === 2 ? 'doppelt' : `${k}-mal`} so groß wie sein Nebenwinkel. Wie groß ist der größere Winkel?`, tex: '\\alpha', soll: k * x, tipps: ['Nenne den kleineren Winkel \\(x\\). Wie groß ist dann der andere?', `\\(x + ${k} \\cdot x = 180^\\circ\\)`], loesung: `${k + 1} \\cdot x = 180^\\circ,\\ x = ${x}^\\circ,\\ \\alpha = ${k} \\cdot ${x}^\\circ = ${k * x}^\\circ`, falsch: [{ wert: x, hinweis: 'Das ist der kleinere Winkel.' }] }); }),
    als('geraden', () => { const d0 = 2 * zufall(8, 40), x = 90 + d0 / 2; return wi({ titel: 'Nebenwinkel mit Unterschied', frage: `Zwei Geraden schneiden sich. Ein Winkel ist um ${d0}° größer als sein Nebenwinkel. Wie groß ist der größere Winkel?`, tex: '\\alpha', soll: x, tipps: ['Beide zusammen sind 180°.', `Ziehe die ${d0}° ab. Dann bleiben zwei gleiche Teile.`], loesung: `(180^\\circ - ${d0}^\\circ) : 2 = ${x - d0}^\\circ,\\ \\alpha = ${x - d0}^\\circ + ${d0}^\\circ = ${x}^\\circ`, falsch: [{ wert: x - d0, hinweis: 'Das ist der kleinere Winkel.' }] }); }),
    als('geraden', () => { let a, b; do { a = zufall(40, 70); b = zufall(40, 70); } while (Math.abs(a - b) < 6); const Z = zeichnung({ breite: 250, hoehe: 180 }); const H = 4, S = [0, H], P = [-H / Math.tan((a * Math.PI) / 180), 0], Q = [H / Math.tan((b * Math.PI) / 180), 0], x0 = P[0] - 1.6, x1 = Q[0] + 1.6; Z.linie([x0, 0], [x1, 0]).linie([x0, H], [x1, H]).linie(P, S).linie(Q, S).pfeil([x0 + 0.5, 0], [1, 0]).pfeil([x0 + 0.5, H], [1, 0]).text([x1, 0], 'g', { dx: 12, farbe: FARBE.grau }).text([x1, H], 'h', { dx: 12, farbe: FARBE.grau }).bogen(P, [x1, 0], S, { text: `${a}°` }).bogen(Q, S, [x0, 0], { text: `${b}°` }).bogen(S, P, Q, { text: 'γ', farbe: FARBE.gruen }); return wi({ titel: 'Winkel zwischen Parallelen', frage: `\\(g\\) und \\(h\\) sind parallel. Wie groß ist \\(\\gamma\\)?${Z.svg('Zwischen zwei Parallelen g und h liegt ein Dreieck mit der Spitze auf h')}`, tex: '\\gamma', soll: 180 - a - b, tipps: ['Die Gerade \\(g\\) und die beiden schrägen Strecken bilden ein Dreieck.', 'Winkelsumme im Dreieck: 180°.'], loesung: `\\gamma = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${180 - a - b}^\\circ` }); }),
    als('dreieck', () => { let x, e; do { x = zufall(20, 40); e = 180 - 4 * x; } while (e < 10); return wi({ titel: 'Winkel mit Variable', frage: `In einem Dreieck ist \\(\\beta\\) doppelt so groß wie \\(\\alpha\\). \\(\\gamma\\) ist um ${e}° größer als \\(\\alpha\\). Wie groß ist \\(\\alpha\\)?`, tex: '\\alpha', soll: x, tipps: ['Drücke alle drei Winkel durch \\(\\alpha\\) aus.', `\\(\\alpha + 2\\alpha + (\\alpha + ${e}^\\circ) = 180^\\circ\\)`], loesung: `4\\alpha + ${e}^\\circ = 180^\\circ,\\ \\alpha = ${x}^\\circ` }); }),
    als('dreieck', () => { const s = zufall(40, 70); const [P, Q, R] = dreieckWSW(6, s, s), Z = zeichnung({ breite: 260, hoehe: 160 }); Z.vieleck([P, Q, R], { ecken: ['A', '', 'C'], winkel: ['', '', 'γ'] }).linie(Q, [8.2, 0], { strich: true }).bogen(Q, [8.2, 0], R, { text: `${180 - s}°`, farbe: FARBE.gruen }).text(Q, 'B', { dy: 15 }).marke(P, R).marke(Q, R); return wi({ titel: 'Vom Außenwinkel zur Spitze', frage: `Die Seiten \\(AC\\) und \\(BC\\) sind gleich lang. Wie groß ist \\(\\gamma\\)?${Z.svg('Gleichschenkliges Dreieck ABC mit Außenwinkel bei B')}`, tex: '\\gamma', soll: 180 - 2 * s, tipps: ['Berechne zuerst den Innenwinkel bei \\(B\\).', 'Wie groß ist dann der Winkel bei \\(A\\)?'], loesung: `\\beta = 180^\\circ - ${180 - s}^\\circ = ${s}^\\circ = \\alpha,\\ \\gamma = 180^\\circ - 2 \\cdot ${s}^\\circ = ${180 - 2 * s}^\\circ` }); }),
    als('dreieck', () => { const k = wahl([[1, 2, 3], [2, 3, 4], [3, 4, 5], [1, 1, 2], [1, 4, 5], [2, 3, 5]]), x = 180 / (k[0] + k[1] + k[2]); return wi({ titel: 'Verhältnis der Winkel', frage: `Die Winkel eines Dreiecks verhalten sich wie ${k.join(' : ')}. Wie groß ist der größte Winkel?`, tex: '\\gamma', soll: k[2] * x, tipps: [`Teile 180° in ${k[0] + k[1] + k[2]} gleiche Teile.`, `Der größte Winkel besteht aus ${k[2]} Teilen.`], loesung: `180^\\circ : ${k[0] + k[1] + k[2]} = ${x}^\\circ,\\ \\gamma = ${k[2]} \\cdot ${x}^\\circ = ${k[2] * x}^\\circ` }); }),
    als('vieleck', () => { const n = wahl([5, 6, 8, 9, 10, 12]), P = Array.from({ length: n }, (_, i) => dir(-90 - 180 / n + (i * 360) / n, 3)); const Z = zeichnung({ breite: 170, hoehe: 150 }); Z.vieleck(P, { winkel: ['α'], r: 20 }); return wi({ titel: 'Regelmäßiges Vieleck', frage: `Wie groß ist ein Innenwinkel im regelmäßigen ${n}-Eck?${Z.svg(`Regelmäßiges ${n}-Eck, ein Innenwinkel ist markiert`)}`, tex: '\\alpha', soll: ((n - 2) * 180) / n, tipps: [`Von einer Ecke aus lässt sich das ${n}-Eck in ${n - 2} Dreiecke zerlegen.`, 'Teile die Winkelsumme durch die Anzahl der Ecken.'], loesung: `\\alpha = \\frac{${n - 2} \\cdot 180^\\circ}{${n}} = ${((n - 2) * 180) / n}^\\circ` }); }),
    als('vieleck', () => { const n = wahl([7, 8, 9, 10, 11, 12, 15]); return zahlTeil({ titel: 'Ecken gesucht', frage: `Die Innenwinkel eines Vielecks ergeben zusammen ${(n - 2) * 180}°. Wie viele Ecken hat es?`, tex: 'n', soll: n, tipps: ['Jedes Dreieck der Zerlegung liefert 180°.', 'Ein n-Eck lässt sich in n − 2 Dreiecke zerlegen.'], loesung: `${(n - 2) * 180} : 180 = ${n - 2},\\ n = ${n - 2} + 2 = ${n}`, falsch: [{ wert: n - 2, hinweis: 'Das ist die Anzahl der Dreiecke. Das Vieleck hat zwei Ecken mehr.' }] }); }),
    als('vieleck', () => { const n = wahl([5, 6, 8, 9, 10, 12, 18]), w = ((n - 2) * 180) / n; return zahlTeil({ titel: 'Vom Innenwinkel zum Vieleck', frage: `In einem regelmäßigen Vieleck ist jeder Innenwinkel ${w}° groß. Wie viele Ecken hat es?`, tex: 'n', soll: n, tipps: ['Wie groß ist der Außenwinkel an jeder Ecke?', 'Alle Außenwinkel zusammen ergeben 360°.'], loesung: `180^\\circ - ${w}^\\circ = ${180 - w}^\\circ,\\ n = 360^\\circ : ${180 - w}^\\circ = ${n}` }); }),
  ],
};
const WINKEL_ARTEN = ['geraden', 'dreieck', 'vieleck'];
export const winkelbeziehungen = mitArten((stufe, art) => teilAufgabe('Bestimme die gesuchten Größen.', art ? nimm(WINKEL, stufe, 3, art) : WINKEL_ARTEN.map((x) => wahl(WINKEL[stufe].filter((g) => g.art === x))())),
  A(['geraden', 'Winkel an Geraden'], ['dreieck', 'Winkel im Dreieck'], ['vieleck', 'Winkel in Vierecken und Vielecken']));

// ---------- Vierecke ----------
const VNAMEN = { raute: 'Raute', rechteck: 'Rechteck', trapez: 'Trapez', drachen: 'Drachenviereck', parallelogramm: 'Parallelogramm', quadrat: 'Quadrat' };
const VFORM = {
  quadrat: [[0, 0], [4, 0], [4, 4], [0, 4]], rechteck: [[0, 0], [6, 0], [6, 3.4], [0, 3.4]], raute: [[0, 0], [4, 0], [6.3, 3.27], [2.3, 3.27]],
  parallelogramm: [[0, 0], [6, 0], [7.6, 3], [1.6, 3]], trapez: [[0, 0], [7, 0], [5, 3], [1, 3]], drachen: [[2.5, 0], [5, 3.6], [2.5, 5.2], [0, 3.6]],
};
const nameOptionen = () => mischen(Object.entries(VNAMEN).map(([id, text]) => ({ id, text })));
// Bild eines Vierecks (gedreht), gleiche Strichzahl = gleich lange Seiten
function formBild(id) {
  const w = (wahl([0, 12, 25, -18, 40]) * Math.PI) / 180, P = VFORM[id].map(([x, y]) => [x * Math.cos(w) - y * Math.sin(w), x * Math.sin(w) + y * Math.cos(w)]);
  const Z = zeichnung({ breite: 190, hoehe: 140 });
  Z.poly(P);
  const gleich = { quadrat: [1, 1, 1, 1], raute: [1, 1, 1, 1], rechteck: [1, 2, 1, 2], parallelogramm: [1, 2, 1, 2], trapez: [0, 0, 0, 0], drachen: [1, 2, 2, 1] }[id];
  gleich.forEach((n, i) => n && Z.marke(P[i], P[(i + 1) % 4], n));
  if (id === 'quadrat' || id === 'rechteck') P.forEach((p, i) => Z.recht(p, P[(i + 1) % 4], P[(i + 3) % 4], { s: 10 }));
  if (id === 'trapez') { const d = minus(P[1], P[0]); Z.pfeil(mitte(P[0], P[1]), d).pfeil(mitte(P[3], P[2]), d); }
  return Z.svg('Skizze eines Vierecks. Gleich viele Striche bedeuten gleich lange Seiten.');
}
const VIER_EIG = [
  ['Welches Viereck hat vier gleich lange Seiten, aber nicht unbedingt rechte Winkel?', 'raute', 'Beim Rechteck sind nur die gegenüberliegenden Seiten gleich lang.'],
  ['Welches Viereck hat vier rechte Winkel, aber nicht unbedingt vier gleich lange Seiten?', 'rechteck', 'Das Quadrat hat zusätzlich gleich lange Seiten.'],
  ['Welches Viereck hat genau ein Paar paralleler Seiten?', 'trapez', 'Beim Parallelogramm sind beide Paare parallel.'],
  ['Bei welchem Viereck stehen die Diagonalen senkrecht aufeinander und nur eine wird von der anderen halbiert?', 'drachen', 'Es hat zwei Paare gleich langer Nachbarseiten.'],
  ['Welches Viereck hat zwei Paare paralleler Seiten, aber weder rechte Winkel noch vier gleich lange Seiten?', 'parallelogramm', 'Rechteck und Raute sind Sonderfälle davon.'],
  ['Welches Viereck hat vier gleich lange Seiten und vier rechte Winkel?', 'quadrat', 'Es ist Rechteck und Raute zugleich.'],
  ['Bei welchem Viereck sind die Diagonalen gleich lang und halbieren sich, stehen aber nicht unbedingt senkrecht aufeinander?', 'rechteck', 'Beim Quadrat stehen sie zusätzlich senkrecht.'],
  ['Bei welchem Viereck halbieren sich die Diagonalen und stehen senkrecht aufeinander, sind aber nicht unbedingt gleich lang?', 'raute', 'Alle vier Seiten sind gleich lang.'],
];
const eigTeil = () => { const [frage, soll, tipp] = wahl(VIER_EIG); return auswahlTeil({ titel: 'Eigenschaften', frage, optionen: nameOptionen(), soll, tipps: [tipp], loesung: VNAMEN[soll] }); };
const bildTeil = () => { const id = wahl(Object.keys(VFORM)); return auswahlTeil({ titel: 'Viereck benennen', frage: `Wie heißt dieses Viereck? Wähle den genauesten Namen.${formBild(id)}`, optionen: nameOptionen(), soll: id, tipps: ['Achte auf die Striche (gleich lange Seiten), auf rechte Winkel und auf parallele Seiten.'], loesung: VNAMEN[id] }); };
const aussageTeil = (liste) => () => { const [txt, soll, warum] = wahl(liste); return auswahlTeil({ titel: 'Haus der Vierecke', frage: `Stimmt die Aussage? ${txt}`, optionen: JN, soll, tipps: ['Ein Sonderfall erfüllt alle Eigenschaften des allgemeineren Vierecks.', 'Suche ein Gegenbeispiel.'], loesung: `${soll}: ${warum}` }); };
const AUSSAGEN = [
  ['Jedes Quadrat ist ein Rechteck.', 'ja', 'Es hat vier rechte Winkel.'], ['Jedes Rechteck ist ein Quadrat.', 'nein', 'Die Seiten können verschieden lang sein.'],
  ['Jede Raute ist ein Parallelogramm.', 'ja', 'Gegenüberliegende Seiten sind parallel.'], ['Jedes Trapez ist ein Parallelogramm.', 'nein', 'Beim Trapez muss nur ein Seitenpaar parallel sein.'],
  ['Jedes Parallelogramm ist ein Trapez.', 'ja', 'Es hat mindestens ein Paar paralleler Seiten.'], ['Jedes Drachenviereck ist eine Raute.', 'nein', 'Es müssen nicht alle vier Seiten gleich lang sein.'],
];
const AUSSAGEN_SCHWER = [
  ['Jede Raute ist ein Drachenviereck.', 'ja', 'Sie hat zwei Paare gleich langer Nachbarseiten.'], ['Ein Rechteck mit senkrechten Diagonalen ist ein Quadrat.', 'ja', 'Senkrechte Diagonalen machen alle Seiten gleich lang.'],
  ['Ein Viereck mit gleich langen Diagonalen ist immer ein Rechteck.', 'nein', 'Ein gleichschenkliges Trapez hat auch gleich lange Diagonalen.'], ['Ein Viereck mit senkrechten Diagonalen ist immer eine Raute.', 'nein', 'Auch das Drachenviereck hat senkrechte Diagonalen.'],
  ['Ein Parallelogramm mit einem rechten Winkel ist ein Rechteck.', 'ja', 'Dann sind alle vier Winkel rechte Winkel.'], ['Ein Viereck mit vier gleich langen Seiten ist immer ein Quadrat.', 'nein', 'Es kann auch eine Raute ohne rechte Winkel sein.'],
  ['Ein Drachenviereck, das zugleich ein Parallelogramm ist, ist eine Raute.', 'ja', 'Dann sind alle vier Seiten gleich lang.'],
];
const achsenTeil = () => { const [name, n, warum] = wahl([['ein Quadrat', 4, 'beide Diagonalen und beide Mittellinien'], ['ein Rechteck (kein Quadrat)', 2, 'die beiden Mittellinien'], ['eine Raute (kein Quadrat)', 2, 'die beiden Diagonalen'], ['ein Drachenviereck (keine Raute)', 1, 'eine Diagonale'], ['ein gleichschenkliges Trapez (kein Rechteck)', 1, 'die Gerade durch die Mittelpunkte der parallelen Seiten'], ['ein Parallelogramm (kein Rechteck, keine Raute)', 0, 'keine, es ist nur punktsymmetrisch']]); return zahlTeil({ titel: 'Symmetrieachsen', frage: `Wie viele Symmetrieachsen hat ${name}?`, tex: '\\text{Anzahl}', soll: n, tipps: ['Prüfe die Diagonalen und die Mittellinien: Passt beim Falten alles aufeinander?'], loesung: `${n}\\ \\text{(${warum})}` }); };

const diagBild = (e, f, drachen, te, tf) => {
  const y = drachen ? f * 0.68 : f / 2, Z = zeichnung({ breite: 190, hoehe: 160 }), L = [0, y], R = [e, y], U = [e / 2, 0], O = [e / 2, f];
  Z.poly([U, R, O, L]).linie(L, R, { strich: true, farbe: FARBE.rot }).linie(U, O, { strich: true, farbe: FARBE.gruen }).recht([e / 2, y], R, O, { s: 9, farbe: FARBE.grau });
  Z.text([e * 0.25, y], te, { dy: 13, farbe: FARBE.rot }).text([e / 2, y * 0.45], tf, { dx: 8, anker: 'start', farbe: FARBE.gruen });
  return Z.svg(`${drachen ? 'Drachenviereck' : 'Raute'} mit den beiden Diagonalen`);
};
const paraMasse = () => { const h = zufall(3, 6); return [zufall(5, 10), h, h + zufall(1, 2)]; };
const VIERECK = {
  leicht: [
    als('eigenschaften', bildTeil), als('eigenschaften', bildTeil), als('eigenschaften', aussageTeil(AUSSAGEN.slice(0, 4))),
    als('flaeche', () => { const [g, h, b] = paraMasse(); return fl({ titel: 'Parallelogramm', frage: `Berechne den Flächeninhalt.${paraBild(g, h, b, `${g} cm`, `${h} cm`, `${b} cm`)}`, soll: g * h, tipps: ['Du brauchst die Grundseite und die Höhe, die senkrecht dazu steht.', '\\(A = g \\cdot h\\)'], loesung: `A = ${g} \\cdot ${h} = ${g * h}\\text{ cm}^2`, falsch: [{ wert: g * b, hinweis: 'Nicht die schräge Seite, sondern die Höhe.' }] }); }),
    als('flaeche', () => { const [g, h, b] = paraMasse(); return lg('u', { titel: 'Umfang', frage: `Berechne den Umfang des Parallelogramms.${paraBild(g, h, b, `${g} cm`, `${h} cm`, `${b} cm`)}`, soll: 2 * (g + b), tipps: ['Gegenüberliegende Seiten sind gleich lang.', 'Die Höhe gehört nicht zum Rand.'], loesung: `u = 2 \\cdot ${g} + 2 \\cdot ${b} = ${2 * (g + b)}\\text{ cm}`, falsch: [{ wert: 2 * (g + h), hinweis: 'Die Höhe ist keine Seite. Nimm die schräge Seite.' }] }); }),
    als('flaeche', () => { const e = 2 * zufall(3, 6), f = zufall(4, 9); return fl({ titel: 'Raute', frage: `Berechne den Flächeninhalt der Raute.${diagBild(e, f, false, `e = ${e} cm`, `f = ${f} cm`)}`, soll: (e * f) / 2, tipps: ['Die Raute füllt genau die Hälfte des Rechtecks mit den Seiten e und f.', '\\(A = \\frac{e \\cdot f}{2}\\)'], loesung: `A = \\frac{${e} \\cdot ${f}}{2} = ${(e * f) / 2}\\text{ cm}^2`, falsch: [{ wert: e * f, hinweis: 'Noch durch 2 teilen.' }] }); }),
    als('rueckwaerts', () => { const [g, h, b] = paraMasse(); return lg('h', { titel: 'Höhe gesucht', frage: `Das Parallelogramm hat den Flächeninhalt ${g * h} cm². Wie lang ist die Höhe?${paraBild(g, h, b, `${g} cm`, 'h = ?')}`, soll: h, tipps: ['\\(A = g \\cdot h\\)', 'Teile den Flächeninhalt durch die Grundseite.'], loesung: `h = ${g * h} : ${g} = ${h}\\text{ cm}` }); }),
    als('rueckwaerts', () => { const a = zufall(5, 12), b = zufall(2, 9); return lg('b', { titel: 'Seite gesucht', frage: `Ein Rechteck hat den Umfang ${2 * (a + b)} cm und ist ${a} cm lang. Wie breit ist es?`, soll: b, tipps: ['Der halbe Umfang ist Länge plus Breite.'], loesung: `b = ${a + b} - ${a} = ${b}\\text{ cm}`, falsch: [{ wert: 2 * (a + b) - a, hinweis: 'Halbiere zuerst den Umfang.' }] }); }),
    als('rueckwaerts', () => { const a = zufall(3, 15); return lg('a', { titel: 'Rautenseite', frage: `Eine Raute hat den Umfang ${4 * a} cm. Wie lang ist eine Seite?`, soll: a, tipps: ['Alle vier Seiten sind gleich lang.'], loesung: `a = ${4 * a} : 4 = ${a}\\text{ cm}` }); }),
  ],
  mittel: [
    als('eigenschaften', eigTeil), als('eigenschaften', eigTeil), als('eigenschaften', achsenTeil), als('eigenschaften', aussageTeil(AUSSAGEN)),
    als('flaeche', () => { let a, c, h; do { c = zufall(3, 7); a = c + zufall(2, 6); h = zufall(3, 6); } while (((a + c) * h) % 2); return fl({ titel: 'Trapez', frage: `Berechne den Flächeninhalt.${trapBild(a, c, h, `${a} cm`, `${c} cm`, `${h} cm`)}`, soll: ((a + c) * h) / 2, tipps: ['Addiere zuerst die beiden parallelen Seiten.', '\\(A = \\frac{a + c}{2} \\cdot h\\)'], loesung: `A = \\frac{${a} + ${c}}{2} \\cdot ${h} = ${((a + c) * h) / 2}\\text{ cm}^2`, falsch: [{ wert: (a + c) * h, hinweis: 'Noch durch 2 teilen.' }, { wert: a * h, hinweis: 'Auch die zweite parallele Seite zählt.' }] }); }),
    als('flaeche', () => { const e = 2 * zufall(3, 6), f = zufall(5, 10); return fl({ titel: 'Drachenviereck', frage: `Berechne den Flächeninhalt.${diagBild(e, f, true, `${e} cm`, `${f} cm`)}`, soll: (e * f) / 2, tipps: ['Die beiden Diagonalen stehen senkrecht aufeinander.', '\\(A = \\frac{e \\cdot f}{2}\\)'], loesung: `A = \\frac{${e} \\cdot ${f}}{2} = ${(e * f) / 2}\\text{ cm}^2`, falsch: [{ wert: e * f, hinweis: 'Noch durch 2 teilen.' }] }); }),
    als('flaeche', () => { const g = zufall(12, 25) / 10, h = zufall(4, 9); return fl({ titel: 'Einheiten beachten', frage: `Ein Parallelogramm hat die Grundseite ${dt(g)} dm und die zugehörige Höhe ${h} cm. Berechne den Flächeninhalt in cm².`, soll: Math.round(g * 10) * h, tipps: ['Rechne zuerst dm in cm um.'], loesung: `A = ${Math.round(g * 10)} \\cdot ${h} = ${Math.round(g * 10) * h}\\text{ cm}^2`, falsch: [{ wert: g * h, hinweis: 'Erst beide Längen in cm angeben.' }] }); }),
    als('rueckwaerts', () => { let a, c, h; do { c = zufall(3, 7); a = c + zufall(2, 6); h = zufall(3, 6); } while ((a + c) % 2); const A0 = ((a + c) / 2) * h; return lg('h', { titel: 'Trapezhöhe', frage: `Das Trapez hat den Flächeninhalt ${A0} cm². Wie hoch ist es?${trapBild(a, c, h, `${a} cm`, `${c} cm`, 'h = ?')}`, soll: h, tipps: ['Berechne zuerst die Mittellinie.', '\\(h = A : \\frac{a + c}{2}\\)'], loesung: `h = ${A0} : ${(a + c) / 2} = ${h}\\text{ cm}` }); }),
    als('rueckwaerts', () => { const e = 2 * zufall(2, 6), f = zufall(4, 12); return lg('f', { titel: 'Diagonale gesucht', frage: `Eine Raute hat den Flächeninhalt ${(e * f) / 2} cm². Eine Diagonale ist ${e} cm lang. Wie lang ist die andere?`, soll: f, tipps: ['Verdopple zuerst den Flächeninhalt.', '\\(f = 2 \\cdot A : e\\)'], loesung: `f = ${e * f} : ${e} = ${f}\\text{ cm}`, falsch: [{ wert: f / 2, hinweis: 'Zuerst die Fläche verdoppeln.' }] }); }),
    als('rueckwaerts', () => { const g = zufall(5, 12), b = zufall(3, 9); return lg('b', { titel: 'Schräge Seite', frage: `Ein Parallelogramm hat den Umfang ${2 * (g + b)} cm. Eine Seite ist ${g} cm lang. Wie lang ist die Nachbarseite?`, soll: b, tipps: ['Zwei Nachbarseiten sind zusammen der halbe Umfang.'], loesung: `b = ${g + b} - ${g} = ${b}\\text{ cm}` }); }),
  ],
  schwer: [
    als('eigenschaften', aussageTeil(AUSSAGEN_SCHWER)), als('eigenschaften', aussageTeil(AUSSAGEN_SCHWER)), als('eigenschaften', aussageTeil(AUSSAGEN_SCHWER)), als('eigenschaften', eigTeil),
    als('flaeche', () => { const a = zufall(6, 12), b = 2 * zufall(2, 4), c = zufall(2, 5); const Z = zeichnung({ breite: 250, hoehe: 130 }); Z.poly([[0, 0], [a, 0], [a + c, b / 2], [a, b], [0, b]]).linie([a, 0], [a, b], { strich: true }).linie([a, b / 2], [a + c, b / 2], { strich: true, farbe: FARBE.rot }).recht([a, b / 2], [a + c, b / 2], [a, b], { s: 9 }).text([a / 2, 0], `${a} m`, { dy: 14 }).text([0, b / 2], `${b} m`, { dx: -8, anker: 'end' }).text([a + c / 2, b / 2], `${c} m`, { dy: 13, farbe: FARBE.rot }); return zahlTeil({ titel: 'Grundstück', frage: `Wie groß ist das Grundstück?${Z.svg('Rechteck mit angesetztem Dreieck')}`, tex: 'A', einheit: '\\text{ m}^2', soll: a * b + (b * c) / 2, tipps: ['Zerlege in ein Rechteck und ein Dreieck.', 'Die Grundseite des Dreiecks ist die rechte Rechteckseite.'], loesung: `A = ${a} \\cdot ${b} + \\frac{${b} \\cdot ${c}}{2} = ${a * b + (b * c) / 2}\\text{ m}^2`, falsch: [{ wert: a * b + b * c, hinweis: 'Beim Dreieck noch durch 2 teilen.' }] }); }),
    als('flaeche', () => { const e = 2 * zufall(3, 5), f = 2 * zufall(4, 7); return fl({ titel: 'Drachen aus Leisten', frage: `Für einen Lenkdrachen werden zwei Leisten von ${e * 10} cm und ${f * 10} cm Länge über Kreuz befestigt und an den Enden mit Stoff bespannt. Wie viele cm² Stoff liegen in der Fläche?`, soll: (e * f * 100) / 2, tipps: ['Die Leisten sind die Diagonalen eines Drachenvierecks.'], loesung: `A = \\frac{${e * 10} \\cdot ${f * 10}}{2} = ${(e * f * 100) / 2}\\text{ cm}^2`, falsch: [{ wert: e * f * 100, hinweis: 'Die Fläche ist nur halb so groß wie das Rechteck.' }] }); }),
    als('flaeche', () => { const g = zufall(8, 14), h = zufall(5, 8), w = zufall(2, 3); return zahlTeil({ titel: 'Wiese mit Weg', frage: `Eine Wiese hat die Form eines Parallelogramms (Grundseite ${g} m, Höhe ${h} m). Quer hindurch führt ein Weg, der ebenfalls ein Parallelogramm ist (Grundseite ${w} m, Höhe ${h} m). Wie groß ist die Rasenfläche ohne Weg?`, tex: 'A', einheit: '\\text{ m}^2', soll: (g - w) * h, tipps: ['Berechne Wiese und Weg einzeln.', 'Ziehe den Weg ab.'], loesung: `A = ${g} \\cdot ${h} - ${w} \\cdot ${h} = ${(g - w) * h}\\text{ m}^2` }); }),
    als('rueckwaerts', () => { let a, c, h; do { c = zufall(3, 7); a = c + zufall(2, 6); h = 2 * zufall(2, 4); } while (((a + c) * h) % 2); const A0 = ((a + c) * h) / 2; return lg('c', { titel: 'Parallele Seite gesucht', frage: `Ein Trapez hat den Flächeninhalt ${A0} cm², die Höhe ${h} cm und eine parallele Seite a = ${a} cm. Wie lang ist die andere parallele Seite c?`, soll: c, tipps: ['Bestimme zuerst \\(a + c\\).', '\\(a + c = 2 \\cdot A : h\\)'], loesung: `a + c = ${2 * A0} : ${h} = ${a + c},\\ c = ${a + c} - ${a} = ${c}\\text{ cm}`, falsch: [{ wert: a + c, hinweis: 'Das ist a + c. Ziehe a noch ab.' }] }); }),
    als('rueckwaerts', () => { let g, h, h2, b; do { g = 2 * zufall(3, 8); h = zufall(3, 9); h2 = zufall(3, 9); b = (g * h) / h2; } while (!Number.isInteger(b) || b === g || h > b || h2 > g); return lg('b', { titel: 'Zwei Höhen', frage: `In einem Parallelogramm gehört zur Seite a = ${g} cm die Höhe ${h} cm. Zur Nachbarseite b gehört die Höhe ${h2} cm. Wie lang ist b?`, soll: b, tipps: ['Berechne den Flächeninhalt mit der Seite a.', 'Derselbe Flächeninhalt ist auch b mal der zweiten Höhe.'], loesung: `A = ${g} \\cdot ${h} = ${g * h},\\ b = ${g * h} : ${h2} = ${b}\\text{ cm}` }); }),
    als('rueckwaerts', () => { const s = zufall(3, 9), k = zufall(2, 4); return lg('a', { titel: 'Gleiche Fläche', frage: `Ein Rechteck ist ${s * k * k} cm lang und ${s} cm breit. Wie lang ist die Seite eines Quadrats mit demselben Flächeninhalt?`, soll: s * k, tipps: ['Berechne den Flächeninhalt des Rechtecks.', 'Welche Zahl mal sich selbst ergibt diesen Wert?'], loesung: `A = ${s * s * k * k},\\ a = ${s * k}\\text{ cm}` }); }),
  ],
};
export const vierecke = mitArten((stufe, art) => teilAufgabe(art === 'eigenschaften' ? 'Vierecke und ihre Eigenschaften.' : art ? 'Berechne.' : 'Vierecke: Eigenschaften, Flächen und Seiten.', art ? nimm(VIERECK, stufe, 3, art) : ['eigenschaften', 'flaeche', 'rueckwaerts'].map((x) => wahl(VIERECK[stufe].filter((g) => g.art === x))())),
  A(['eigenschaften', 'Eigenschaften und Haus der Vierecke'], ['flaeche', 'Flächeninhalt und Umfang'], ['rueckwaerts', 'Seiten und Höhen rückwärts']));

// ---------- Kenngrößen ----------
// Kenngrößen: Datenreihen mit passenden Mittelwerten würfeln
const kgSumme = (l) => l.reduce((a, b) => a + b, 0);
const kgSort = (l) => [...l].sort((a, b) => a - b);
const kgMedian = (l) => { const s = kgSort(l), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const kgModi = (l) => { const c = {}; l.forEach((v) => { c[v] = (c[v] || 0) + 1; }); const m = Math.max(...Object.values(c)); return Object.keys(c).filter((k) => c[k] === m).map(Number); };
const kgReihe = (n, a, b, ok) => { let w; do w = Array.from({ length: n }, () => zufall(a, b)); while (!ok(w)); return w; };
const kgListe = (l) => `\\(${l.join(';\\ ')}\\)`;
const KG_KONTEXT = [
  ['Punkte beim Vokabeltest', 1, 15], ['Minuten für den Schulweg', 5, 25], ['Sprungweiten in dm', 24, 40], ['gelesene Seiten pro Tag', 3, 30], ['Körbe beim Basketball', 0, 12],
];
const kgMittel = (daten, komma) => { const m = kgSumme(daten) / daten.length; const glatt = Math.abs(m * 100 - Math.round(m * 100)) < 1e-9; return zahlTeil({ titel: 'Mittelwert', frage: `Daten: ${kgListe(daten)}. Berechne den Mittelwert${komma ? '. Runde auf zwei Nachkommastellen, falls nötig' : ''}.`, tex: '\\bar{x}', soll: m, runden: !glatt, tipps: ['Alle Werte addieren, dann durch die Anzahl teilen.', `Die Summe ist \\(${kgSumme(daten)}\\).`], loesung: `\\bar{x} = \\frac{${kgSumme(daten)}}{${daten.length}} ${glatt ? '=' : '\\approx'} ${dezTex(m, 2)}` }); };
const kgMed = (daten) => zahlTeil({ titel: 'Median', frage: `Daten: ${kgListe(daten)}. Bestimme den Median.`, tex: '\\tilde{x}', soll: kgMedian(daten), tipps: ['Sortiere zuerst die Werte.', daten.length % 2 ? 'Der Median ist der Wert genau in der Mitte.' : 'Nimm den Mittelwert der beiden mittleren Werte.'], loesung: `\\text{sortiert: } ${kgSort(daten).join(';\\ ')} \\Rightarrow \\tilde{x} = ${dezTex(kgMedian(daten), 2)}`, falsch: [{ wert: daten.length % 2 ? daten[(daten.length - 1) / 2] : (daten[daten.length / 2 - 1] + daten[daten.length / 2]) / 2, hinweis: 'Erst sortieren, dann die Mitte suchen.' }].filter((f) => Math.abs(f.wert - kgMedian(daten)) > 0.01) });
const kgSpann = (daten) => zahlTeil({ titel: 'Spannweite', frage: `Daten: ${kgListe(daten)}. Wie groß ist die Spannweite?`, tex: 'w', soll: Math.max(...daten) - Math.min(...daten), tipps: ['Spannweite = größter Wert minus kleinster Wert.'], loesung: `w = ${Math.max(...daten)} - ${Math.min(...daten)} = ${Math.max(...daten) - Math.min(...daten)}` });
const kgModal = (daten) => zahlTeil({ titel: 'Modalwert', frage: `Daten: ${kgListe(daten)}. Wie heißt der Modalwert?`, tex: '\\text{Modalwert}', soll: kgModi(daten)[0], tipps: ['Der Modalwert ist der Wert, der am häufigsten vorkommt.'], loesung: `\\text{Modalwert} = ${kgModi(daten)[0]}` });

const kenngroessenAlt = (stufe) => {
  const [was, a, b] = wahl(KG_KONTEXT);
  if (stufe === 'leicht') {
    const d = kgReihe(5, a, b, (w) => kgSumme(w) % 5 === 0 && new Set(w).size > 2);
    return teilAufgabe(`Kenngrößen: ${was}.`, [kgSpann(d), kgMed(d), kgMittel(d)]);
  }
  if (stufe === 'mittel') {
    const d = kgReihe(7, a, b, (w) => kgModi(w).length === 1 && new Set(w).size < 7 && kgMedian(w) !== w[3]);
    return teilAufgabe(`Kenngrößen: ${was}.`, [kgMittel(d, true), kgSpann(d), kgMed(d), kgModal(d)]);
  }
  // Häufigkeitstabelle
  const noten = [1, 2, 3, 4, 5, 6];
  const h = kgReihe(6, 1, 8, (w) => { const l = noten.flatMap((v, i) => Array(w[i]).fill(v)); return kgModi(l).length === 1 && l.length % 2 === 0; });
  const l = noten.flatMap((v, i) => Array(h[i]).fill(v)), n = l.length, s = kgSumme(l), m = s / n;
  const tab = `Notenspiegel einer Klassenarbeit (Note: Anzahl): ${noten.map((v, i) => `${v}: ${h[i]}-mal`).join(', ')}.`;
  return teilAufgabe(tab, [
    zahlTeil({ titel: 'Anzahl', frage: 'Wie viele Arbeiten wurden geschrieben?', tex: 'n', soll: n, tipps: ['Addiere alle Anzahlen.'], loesung: `n = ${h.join(' + ')} = ${n}`, falsch: [{ wert: 6, hinweis: 'Gesucht ist die Zahl der Arbeiten, nicht die Zahl der Noten.' }] }),
    zahlTeil({ titel: 'Notendurchschnitt', frage: 'Berechne den Notendurchschnitt. Runde auf zwei Nachkommastellen.', tex: '\\bar{x}', soll: m, runden: true, tipps: ['Jede Note so oft zählen, wie sie vorkommt.', 'Note mal Anzahl rechnen, alles addieren, durch \\(n\\) teilen.'], loesung: `\\bar{x} = \\frac{${noten.map((v, i) => `${v} \\cdot ${h[i]}`).join(' + ')}}{${n}} = \\frac{${s}}{${n}} ${Math.abs(m * 100 - Math.round(m * 100)) < 1e-9 ? '=' : '\\approx'} ${dezTex(m, 2)}`, falsch: [{ wert: 3.5, hinweis: 'Du hast nur die Noten gemittelt. Jede Note zählt so oft, wie sie vorkommt.' }].filter((f) => Math.abs(f.wert - m) > 0.01) }),
    zahlTeil({ titel: 'Median', frage: 'Welche Note ist der Median?', tex: '\\tilde{x}', soll: kgMedian(l), tipps: ['Stell dir alle Noten sortiert in einer Reihe vor.', `Gesucht ist der Mittelwert aus der ${n / 2}. und der ${n / 2 + 1}. Note.`], loesung: `${n / 2}.\\text{ und }${n / 2 + 1}.\\text{ Wert: } \\tilde{x} = ${dezTex(kgMedian(l), 1)}` }),
    zahlTeil({ titel: 'Modalwert', frage: 'Welche Note ist der Modalwert?', tex: '\\text{Modalwert}', soll: kgModi(l)[0], tipps: ['Welche Note kommt am häufigsten vor?'], loesung: `\\text{Modalwert} = ${kgModi(l)[0]}`, falsch: [{ wert: Math.max(...h), hinweis: 'Das ist die größte Anzahl. Gefragt ist die zugehörige Note.' }].filter((f) => f.wert !== kgModi(l)[0]) }),
  ]);
};

const KG_NAMEN = ['Mia', 'Yusuf', 'Lena', 'Tom', 'Sara', 'Luis'];
const KENN = {
  leicht: [
    als('rueckwaerts', () => { const m = zufall(4, 9), w = kgReihe(3, 1, 12, (l) => 4 * m - kgSumme(l) >= 0 && 4 * m - kgSumme(l) <= 15), x = 4 * m - kgSumme(w); return zahlTeil({ titel: 'Fehlender Wert', frage: `Vier Zahlen haben den Mittelwert ${m}. Drei davon sind ${w.join(', ')}. Wie heißt die vierte?`, tex: 'x', soll: x, tipps: ['Summe aller Werte = Mittelwert · Anzahl.', `\\(${m} \\cdot 4 = ${4 * m}\\)`], loesung: `x = ${4 * m} - (${w.join(' + ')}) = ${x}`, falsch: x === m ? [] : [{ wert: m, hinweis: 'Die vierte Zahl muss nicht gleich dem Mittelwert sein. Rechne über die Summe.' }] }); }),
    als('rueckwaerts', () => { const n = zufall(4, 9), m = zufall(3, 12); return zahlTeil({ titel: 'Summe', frage: `${n} Zahlen haben den Mittelwert ${m}. Wie groß ist ihre Summe?`, tex: 's', soll: n * m, tipps: ['Mittelwert = Summe : Anzahl. Kehre die Rechnung um.'], loesung: `s = ${m} \\cdot ${n} = ${n * m}` }); }),
    als('rueckwaerts', () => { const n = zufall(4, 9), m = zufall(3, 12); return zahlTeil({ titel: 'Anzahl', frage: `Die Summe mehrerer Werte ist ${n * m}, ihr Mittelwert ist ${m}. Wie viele Werte sind es?`, tex: 'n', soll: n, tipps: ['Anzahl = Summe : Mittelwert.'], loesung: `n = ${n * m} : ${m} = ${n}` }); }),
    als('ausreisser', () => { const basis = Array.from({ length: 5 }, () => zufall(4, 9)); const aus = zufall(30, 60); const daten = mischen([...basis, aus]); return zahlTeil({ titel: 'Ausreißer finden', frage: `Daten: ${kgListe(daten)}. Welcher Wert ist ein Ausreißer?`, tex: 'x', soll: aus, tipps: ['Ein Ausreißer liegt weit weg von allen anderen Werten.'], loesung: `x = ${aus}\\text{, die übrigen liegen zwischen }${Math.min(...basis)}\\text{ und }${Math.max(...basis)}` }); }),
    als('ausreisser', () => { const basis = Array.from({ length: 5 }, () => zufall(21, 29)); const aus = zufall(1, 4); const daten = mischen([...basis, aus]); return zahlTeil({ titel: 'Ausreißer nach unten', frage: `So viele Minuten hat ${wahl(KG_NAMEN)} an sechs Tagen für die Hausaufgaben gebraucht: ${kgListe(daten)}. Welcher Wert passt nicht zu den anderen?`, tex: 'x', soll: aus, tipps: ['Auch ein sehr kleiner Wert kann ein Ausreißer sein.'], loesung: `x = ${aus}` }); }),
    als('ausreisser', () => { const d = kgReihe(4, 5, 9, (l) => kgSumme(l) % 4 === 0), aus = d[0] + 5 * zufall(4, 8); const m1 = kgSumme([...d, aus]) / 5; return zahlTeil({ titel: 'Ohne den Ausreißer', frage: `Daten: ${kgListe([...d, aus])}. Berechne den Mittelwert ohne den Ausreißer ${aus}.`, tex: '\\bar{x}', soll: kgSumme(d) / 4, tipps: ['Lass den Ausreißer weg und teile durch die neue Anzahl.'], loesung: `\\bar{x} = \\frac{${d.join(' + ')}}{4} = ${dezTex(kgSumme(d) / 4, 2)}`, falsch: [{ wert: m1, hinweis: 'Das ist der Mittelwert mit Ausreißer.' }] }); }),
  ],
  mittel: [
    als('rueckwaerts', () => { const m = zufall(8, 14), w = kgReihe(4, 4, 18, (l) => 5 * m - kgSumme(l) >= 0 && 5 * m - kgSumme(l) <= 20), x = 5 * m - kgSumme(w); return zahlTeil({ titel: 'Fehlender Wert', frage: `Fünf Spielerinnen erzielen im Schnitt ${m} Punkte. Vier haben ${w.join(', ')} Punkte. Wie viele Punkte hat die fünfte?`, tex: 'x', soll: x, tipps: ['Gesamtpunktzahl = Mittelwert · Anzahl.', `Ziehe die vier bekannten Werte von \\(${5 * m}\\) ab.`], loesung: `x = ${5 * m} - (${w.join(' + ')}) = ${x}` }); }),
    als('rueckwaerts', () => { const m = zufall(2, 3), noten = kgReihe(4, 1, 5, (l) => 5 * m - kgSumme(l) >= 1 && 5 * m - kgSumme(l) <= 6), x = 5 * m - kgSumme(noten); return zahlTeil({ titel: 'Notenwunsch', frage: `${wahl(KG_NAMEN)} hat die Noten ${noten.join(', ')}. Welche Note braucht es in der fünften Arbeit für den Durchschnitt ${m},0?`, tex: 'x', soll: x, tipps: ['Welche Notensumme ergibt bei fünf Arbeiten diesen Durchschnitt?'], loesung: `x = ${m} \\cdot 5 - ${kgSumme(noten)} = ${x}` }); }),
    als('rueckwaerts', () => { const n = 6, m = zufall(12, 20), d = wahl([6, 12, 18]); return zahlTeil({ titel: 'Ein Wert ändert sich', frage: `${n} Werte haben den Mittelwert ${m}. Einer der Werte wird um ${d} vergrößert. Wie groß ist der neue Mittelwert?`, tex: '\\bar{x}', soll: m + d / n, tipps: ['Um wie viel wächst die Summe?', `Die Erhöhung verteilt sich auf alle ${n} Werte.`], loesung: `\\bar{x} = ${m} + ${d} : ${n} = ${m + d / n}`, falsch: [{ wert: m + d, hinweis: 'Nur ein Wert wächst. Die Erhöhung wird auf alle Werte verteilt.' }] }); }),
    als('ausreisser', () => { const basis = Array.from({ length: 6 }, () => zufall(10, 20)); const aus = zufall(70, 99); const daten = mischen([...basis, aus]); return auswahlTeil({ titel: 'Wirkung eines Ausreißers', frage: `Daten: ${kgListe(daten)}. Welcher Kennwert ändert sich stärker, wenn man den Ausreißer ${aus} weglässt?`, optionen: [{ id: 'mittel', text: 'der Mittelwert' }, { id: 'median', text: 'der Median' }], soll: 'mittel', tipps: ['Der Mittelwert nutzt alle Zahlenwerte, der Median nur die Reihenfolge.'], loesung: `Mittelwert: \\(${dezTex(kgSumme(daten) / 7, 2)} \\to ${dezTex(kgSumme(basis) / 6, 2)}\\), Median: \\(${dezTex(kgMedian(daten), 2)} \\to ${dezTex(kgMedian(basis), 2)}\\). Der Mittelwert ändert sich stärker.` }); }),
    als('ausreisser', () => { const basis = Array.from({ length: 6 }, () => zufall(11, 19)), aus = zufall(80, 99), daten = mischen([...basis, aus]); return zahlTeil({ titel: 'Robuster Kennwert', frage: `Daten: ${kgListe(daten)}. Ein Wert ist ein Ausreißer. Bestimme den Median aller sieben Werte.`, tex: '\\tilde{x}', soll: kgMedian(daten), tipps: ['Sortiere. Der Ausreißer steht am Ende.', 'Der Median ist der 4. Wert.'], loesung: `\\text{sortiert: } ${kgSort(daten).join(';\\ ')} \\Rightarrow \\tilde{x} = ${kgMedian(daten)}` }); }),
    als('ausreisser', () => { const [szene, soll] = wahl([['Fünf Freunde vergleichen ihr Taschengeld. Vier bekommen etwa 20 Euro, einer 200 Euro. Welcher Kennwert beschreibt die Gruppe besser?', 'median'], ['In einer Straße stehen vier Häuser mit 6 m Höhe und ein Turm mit 60 m. Welcher Kennwert beschreibt eine typische Höhe besser?', 'median'], ['Sechs Kinder brauchen 11 bis 13 Minuten zur Schule, eines braucht 75 Minuten. Welcher Kennwert zeigt die typische Zeit besser?', 'median']]); return auswahlTeil({ titel: 'Passender Kennwert', frage: szene, optionen: [{ id: 'mittel', text: 'der Mittelwert' }, { id: 'median', text: 'der Median' }], soll, tipps: ['Welcher Kennwert wird von einem einzelnen sehr großen Wert kaum verändert?'], loesung: 'Der Median, weil der Ausreißer den Mittelwert stark nach oben zieht.' }); }),
  ],
  schwer: [
    als('rueckwaerts', () => { const n = zufall(5, 8), m = zufall(9, 12), neu2 = m + wahl([1, 2]), x = neu2 * (n + 1) - m * n; return zahlTeil({ titel: 'Neuer Mittelwert', frage: `${n} Kinder sind im Schnitt ${m} Jahre alt. Ein weiteres Kind kommt dazu, jetzt liegt der Schnitt bei ${neu2} Jahren. Wie alt ist das neue Kind?`, tex: 'x', einheit: '\\text{ Jahre}', soll: x, tipps: ['Berechne die Alterssumme vorher und nachher.', `\\(${neu2} \\cdot ${n + 1} - ${m} \\cdot ${n}\\)`], loesung: `x = ${neu2 * (n + 1)} - ${m * n} = ${x}`, falsch: [{ wert: neu2, hinweis: 'Ein Kind mit genau diesem Alter würde den Schnitt nicht so weit heben.' }] }); }),
    als('rueckwaerts', () => { const a = zufall(10, 15), b = zufall(10, 15), ma = zufall(8, 12), mb = ma + 5, m = (a * ma + b * mb) / (a + b); return zahlTeil({ titel: 'Zwei Gruppen', frage: `Gruppe A (${a} Kinder) erreicht im Schnitt ${ma} Punkte, Gruppe B (${b} Kinder) im Schnitt ${mb} Punkte. Wie groß ist der Mittelwert aller Kinder? Runde auf zwei Nachkommastellen, falls nötig.`, tex: '\\bar{x}', soll: m, runden: true, tipps: ['Berechne die Punktesumme jeder Gruppe.', 'Teile die Gesamtsumme durch die Zahl aller Kinder.'], loesung: `\\bar{x} = \\frac{${a} \\cdot ${ma} + ${b} \\cdot ${mb}}{${a + b}} ${Math.abs(m * 100 - Math.round(m * 100)) < 1e-9 ? '=' : '\\approx'} ${dezTex(m, 2)}`, falsch: a === b ? [] : [{ wert: (ma + mb) / 2, hinweis: 'Die Gruppen sind verschieden groß. Gewichte die Mittelwerte mit der Anzahl.' }] }); }),
    als('rueckwaerts', () => { const med = zufall(8, 14), d = [...kgReihe(2, 2, med - 1, () => true), ...kgReihe(2, med + 1, med + 9, () => true)]; const m = zufall(med - 1, med + 2), y = 5 * m - kgSumme(d); if (y < 0 || y > 40) return KENN.schwer[2](); return zahlTeil({ titel: 'Mittelwert und fünfter Wert', frage: `Zu den Werten ${kgListe(mischen(d))} kommt ein fünfter. Danach ist der Mittelwert ${m}. Wie heißt der fünfte Wert?`, tex: 'x', soll: y, tipps: ['Wie groß muss die Summe aller fünf Werte sein?'], loesung: `x = 5 \\cdot ${m} - ${kgSumme(d)} = ${y}` }); }),
    als('ausreisser', () => { const d = kgReihe(5, 12, 18, (l) => kgSumme(l) % 5 === 0), aus = zufall(60, 90), m0 = kgSumme(d) / 5, m1 = (kgSumme(d) + aus) / 6; return felderTeil({ titel: 'Ausreißer und Kennwerte', frage: `Daten: ${kgListe(mischen([...d, aus]))}. Um wie viel wird der Mittelwert kleiner, wenn man den Ausreißer ${aus} streicht? Und um wie viel der Median? Runde auf zwei Nachkommastellen, falls nötig.`, felder: [{ label: '\\text{Mittelwert:}', soll: +(m1 - m0).toFixed(2) }, { label: '\\text{Median:}', soll: kgMedian([...d, aus]) - kgMedian(d) }], tol: 0.006, tipps: ['Berechne beide Kennwerte mit und ohne Ausreißer.'], loesung: `Mittelwert: \\(${dezTex(m1, 2)} - ${dezTex(m0, 2)} \\approx ${dezTex(m1 - m0, 2)}\\), Median: \\(${dezTex(kgMedian([...d, aus]), 2)} - ${dezTex(kgMedian(d), 2)} = ${dezTex(kgMedian([...d, aus]) - kgMedian(d), 2)}\\)` }); }),
    als('ausreisser', () => { const d = kgReihe(4, 30, 40, (l) => kgSumme(l) % 4 === 0), m0 = kgSumme(d) / 4, m = m0 - zufall(5, 7), y = 5 * m - kgSumme(d); return zahlTeil({ titel: 'Ausreißer gesucht', frage: `Vier Messwerte sind ${d.join(', ')}. Ein fünfter Wert ist ein Ausreißer und drückt den Mittelwert auf ${m}. Wie heißt er?`, tex: 'x', soll: y, tipps: ['Gesamtsumme = Mittelwert · 5.'], loesung: `x = 5 \\cdot ${m} - ${kgSumme(d)} = ${y}` }); }),
  ],
};
export const kenngroessen = mitArten((stufe, art) => (art && art !== 'berechnen' ? teilAufgabe(art === 'ausreisser' ? 'Ausreißer erkennen und beurteilen.' : 'Rückwärts mit dem Mittelwert rechnen.', nimm(KENN, stufe, 3, art)) : kenngroessenAlt(stufe)), A(['berechnen', 'Kenngrößen berechnen'], ['rueckwaerts', 'Fehlende Werte zum Mittelwert'], ['ausreisser', 'Ausreißer']));

export { nichtNull, zahlWert };
