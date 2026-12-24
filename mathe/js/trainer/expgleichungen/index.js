// Trainer: Exponentialgleichungen

import { wahl, zufall, mischen, dezTex } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe, als, artTeile } from '../potenzen/gemeinsam.js';

export const titel = 'Exponentialgleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];

// „… ⇒ x“-Teilaufgaben: Gleichung als Frage zeigen, im Feld nur „x =“, in der Lösung kein doppeltes „x = x =“
function sauber(t) {
  const m = t.tex && String(t.tex).match(/^([\s\S]*) \\Rightarrow ([xt])$/);
  if (!m || t.frage) return t;
  const [, gl, v] = m;
  t.frage = `Löse nach \\(${v}\\): \\(${gl}\\)`;
  t.eingabe.felder[0].label = t.eingabe.felder[0].label.includes('approx') ? `${v} \\approx` : `${v} =`;
  const l = t.loesung.slice(2, -2).replace(`${t.tex} = `, '');
  t.loesung = `\\(${l}\\)`;
  return t;
}
const gleichung = (art, g) => als(art, () => sauber(g()));

const LEICHT = [
  gleichung('basis', () => { const b = wahl([2, 3, 5]), k = zufall(2, b === 2 ? 7 : 4); return zahlTeil({ tex: `${b}^x = ${b ** k} \\Rightarrow x`, soll: k, tipps: [`Schreibe \\(${b ** k}\\) als Potenz von \\(${b}\\).`], loesung: `${b}^x = ${b}^{${k}} \\Rightarrow x = ${k}` }); }),
  gleichung('basis', () => { const b = wahl([2, 3]), k = zufall(2, 4), m = zufall(1, 3); return zahlTeil({ tex: `${b}^{x - ${m}} = ${b ** k} \\Rightarrow x`, soll: k + m, tipps: ['Exponenten vergleichen.'], loesung: `x - ${m} = ${k} \\Rightarrow x = ${k + m}`, falsch: [{ wert: k - m, hinweis: `\\(x - ${m} = ${k}\\) – also \\(+${m}\\) rechnen.` }] }); }),
  gleichung('basis', () => { const b = wahl([2, 3, 5]), k = zufall(1, 3); return zahlTeil({ tex: `${b}^x = \\frac{1}{${b ** k}} \\Rightarrow x`, soll: -k, tipps: [`\\(\\frac{1}{${b ** k}} = ${b}^{-${k}}\\)`], loesung: `x = ${-k}` }); }),
  gleichung('basis', () => { const b = wahl([2, 3]), k = zufall(2, 4), c = zufall(2, 5); return zahlTeil({ tex: `${c} \\cdot ${b}^x = ${c * b ** k} \\Rightarrow x`, soll: k, tipps: [`Erst durch \\(${c}\\) teilen.`], loesung: `${b}^x = ${b ** k} \\Rightarrow x = ${k}` }); }),
  gleichung('basis', () => { const k = zufall(2, 4); return zahlTeil({ tex: `4^x = 2^{${2 * k}} \\Rightarrow x`, soll: k, tipps: ['\\(4 = 2^2\\), also \\(4^x = 2^{2x}\\).'], loesung: `2^{2x} = 2^{${2 * k}} \\Rightarrow x = ${k}` }); }),
];

const dz = (v) => String(v).replace('.', '{,}');
const tsd = (v) => String(v).replace(/^(\d{1,2})(\d{3})(?!\d)/, '$1\\,$2');
const EXTRA = {
  leicht: [
    gleichung('umformen', () => { const b = wahl([2, 3]), k = zufall(1, 4); return zahlTeil({ tex: `${b}^{x+1} + ${b}^x = ${(b + 1) * b ** k} \\Rightarrow x`, soll: k, tipps: [`\\(${b}^x\\) ausklammern: \\(${b}^{x+1} + ${b}^x = ${b}^x \\cdot (${b} + 1)\\).`], loesung: `${b + 1} \\cdot ${b}^x = ${(b + 1) * b ** k} \\Rightarrow ${b}^x = ${b ** k} \\Rightarrow x = ${k}` }); }),
    gleichung('sach', () => { const n0 = wahl([100, 200, 500]), k = zufall(2, 5), T = wahl([2, 3, 4, 5]); return zahlTeil({ titel: 'Verdopplung', frage: `Eine Bakterienkultur verdoppelt sich alle ${T} Stunden: \\(N(t) = ${n0} \\cdot 2^{t/${T}}\\). Nach wie vielen Stunden sind es \\(${n0 * 2 ** k}\\) Bakterien?`, tex: 't', einheit: '\\text{ h}', soll: k * T, tipps: [`Durch \\(${n0}\\) teilen: \\(2^{t/${T}} = ${2 ** k}\\).`, `\\(${2 ** k} = 2^{${k}}\\), also \\(\\frac{t}{${T}} = ${k}\\).`], loesung: `t = ${k} \\cdot ${T} = ${k * T}\\text{ h}`, falsch: [{ wert: k, hinweis: `Das ist \\(\\frac{t}{${T}}\\) – noch mit \\(${T}\\) multiplizieren.` }] }); }),
  ],
  mittel: [
    gleichung('umformen', () => { const b = wahl([2, 3]), m = wahl([1, 2]), k = zufall(1, 3); const f = b ** m - 1; return zahlTeil({ tex: `${b}^{x+${m}} - ${b}^x = ${f * b ** k} \\Rightarrow x`, soll: k, tipps: [`\\(${b}^x\\) ausklammern: \\(${b}^x(${b}^{${m}} - 1) = ${b}^x \\cdot ${f}\\).`], loesung: `${b}^x = ${b ** k} \\Rightarrow x = ${k}` }); }),
    gleichung('sach', () => { const K = wahl([1000, 2000, 5000]), p = wahl([2, 2.5, 3, 4]), f = wahl([1.5, 2]); const t = Math.log(f) / Math.log(1 + p / 100); return zahlTeil({ titel: 'Zinseszins', frage: `${tsd(K)} € werden mit ${String(p).replace('.', ',')} % jährlich verzinst. Nach wie vielen Jahren ist das Kapital auf \\(${tsd(K * f)}\\) € gewachsen? Rechne mit der Formel und runde auf zwei Nachkommastellen.`, tex: 'n', einheit: '\\text{ Jahre}', soll: t, runden: true, tipps: [`\\(${tsd(K)} \\cdot ${dz(1 + p / 100)}^n = ${K * f}\\) – durch \\(${K}\\) teilen und logarithmieren.`, `\\(n = \\frac{\\lg ${dz(f)}}{\\lg ${dz(1 + p / 100)}}\\)`], loesung: `n = \\frac{\\lg ${dz(f)}}{\\lg ${dz(1 + p / 100)}} \\approx ${dezTex(t, 2)}\\text{ Jahre}` }); }),
    gleichung('sach', () => { const T = wahl([5730, 8, 30, 12]), name = { 5730: 'C-14', 8: 'Iod-131 (Tage)', 30: 'Cäsium-137', 12: 'Tritium' }[T], r = wahl([0.25, 0.125, 0.1, 0.3]); const t = (T * Math.log(r)) / Math.log(0.5); const e = T === 8 ? 'Tage' : 'Jahre'; return zahlTeil({ titel: 'Halbwertszeit', frage: `${name.replace(' (Tage)', '')} hat eine Halbwertszeit von ${T} ${e === 'Tage' ? 'Tagen' : 'Jahren'}: \\(m(t) = m_0 \\cdot 0{,}5^{t/${T}}\\). Nach welcher Zeit sind nur noch ${String(r * 100).replace('.', ',')} % übrig? Runde auf eine Nachkommastelle.`, tex: 't', label: '\\approx', einheit: `\\text{ ${e}}`, soll: t, tol: 0.051, tipps: [`\\(0{,}5^{t/${T}} = ${dz(r)}\\) – logarithmieren.`, `\\(t = ${T} \\cdot \\frac{\\lg ${dz(r)}}{\\lg 0{,}5}\\)`], loesung: `t = ${T} \\cdot \\frac{\\lg ${dz(r)}}{\\lg 0{,}5} \\approx ${tsd(dezTex(t, 1))}\\text{ ${e}}` }); }),
  ],
  schwer: [
    gleichung('sach', () => { const a = wahl([2000, 5000]), b = wahl([1000, 1500]), p = wahl([3, 4]), q = wahl([8, 10]); const t = Math.log(a / b) / Math.log((1 + q / 100) / (1 + p / 100)); return zahlTeil({ titel: 'Überholen', frage: `Dorf A hat ${tsd(a)} Einwohner und wächst um ${p} % pro Jahr, Dorf B hat ${tsd(b)} Einwohner und wächst um ${q} % pro Jahr. Nach wie vielen Jahren sind beide gleich groß? Runde auf zwei Nachkommastellen.`, tex: 't', einheit: '\\text{ Jahre}', soll: t, runden: true, tipps: [`\\(${a} \\cdot ${dz(1 + p / 100)}^t = ${b} \\cdot ${dz(1 + q / 100)}^t\\)`, 'Beide Seiten logarithmieren und nach \\(t\\) auflösen.'], loesung: `t = \\frac{\\lg(${a}/${b})}{\\lg(${dz(1 + q / 100)}/${dz(1 + p / 100)})} \\approx ${dezTex(t, 2)}\\text{ Jahre}` }); }),
    gleichung('umformen', () => { const b = wahl([2, 3]), k = zufall(1, 3); return zahlTeil({ tex: `${b}^{2x} - ${b ** k + 1} \\cdot ${b}^x + ${b ** k} = 0,\\ x > 0 \\Rightarrow x`, soll: k, tipps: [`Substitution \\(u = ${b}^x\\): \\(u^2 - ${b ** k + 1}u + ${b ** k} = 0\\).`, `Lösungen \\(u = 1\\) und \\(u = ${b ** k}\\); \\(u = 1\\) gibt \\(x = 0\\).`], loesung: `u = ${b ** k} \\Rightarrow x = ${k}` }); }),
  ],
};

const MITTEL = [
  gleichung('log', () => { const b = wahl([2, 3, 1.05, 1.1]), c = wahl([10, 20, 50, 7]); const s = Math.log(c) / Math.log(b); return zahlTeil({ tex: `${String(b).replace('.', '{,}')}^x = ${c} \\Rightarrow x`, soll: s, runden: true, tipps: ['Logarithmieren: \\(x = \\frac{\\ln ' + c + '}{\\ln ' + String(b).replace('.', '{,}') + '}\\)'], loesung: `x = \\frac{\\ln ${c}}{\\ln ${String(b).replace('.', '{,}')}} \\approx ${dezTex(s, 2)}` }); }),
  gleichung('log', () => { const c = wahl([3, 5, 7, 12]); return zahlTeil({ tex: `e^x = ${c} \\Rightarrow x`, soll: Math.log(c), runden: true, tipps: ['\\(\\ln\\) auf beiden Seiten.'], loesung: `x = \\ln ${c} \\approx ${dezTex(Math.log(c), 2)}` }); }),
  gleichung('log', () => { const a = wahl([2, 3, 4]), k = wahl([2, 3]), c = a * wahl([5, 6, 9, 10]); const s = Math.log(c / a) / k; return zahlTeil({ tex: `${a} e^{${k}x} = ${c} \\Rightarrow x`, soll: s, runden: true, tipps: [`Durch \\(${a}\\) teilen, \\(\\ln\\), dann durch \\(${k}\\).`], loesung: `${k}x = \\ln ${c / a} \\Rightarrow x \\approx ${dezTex(s, 2)}`, falsch: [{ wert: Math.log(c / a), hinweis: `Noch durch \\(${k}\\) teilen.` }, { wert: Math.log(c) / k - Math.log(a), hinweis: 'Erst durch den Faktor vor \\(e\\) teilen, dann logarithmieren.' }] }); }),
  gleichung('log', () => { const a = wahl([500, 1000, 2000]), p = wahl([0.8, 0.9, 0.95]), z = wahl([0.5, 0.25]); const s = Math.log(z) / Math.log(p); return zahlTeil({ tex: `${a} \\cdot ${String(p).replace('.', '{,}')}^t = ${a * z} \\Rightarrow t`, soll: s, runden: true, tipps: ['Durch den Anfangswert teilen, dann logarithmieren.'], loesung: `t = \\frac{\\ln ${String(z).replace('.', '{,}')}}{\\ln ${String(p).replace('.', '{,}')}} \\approx ${dezTex(s, 2)}` }); }),
];

const SCHWER = [
  gleichung('log', () => { const [a, b] = wahl([[2, 3], [3, 5], [2, 5]]); const s = Math.log(a) / (Math.log(b) - Math.log(a)); return zahlTeil({ tex: `${a}^{x+1} = ${b}^x \\Rightarrow x`, soll: s, runden: true, tipps: ['Logarithmieren: \\((x+1)\\ln ' + a + ' = x \\ln ' + b + '\\), dann \\(x\\) ausklammern.'], loesung: `x = \\frac{\\ln ${a}}{\\ln ${b} - \\ln ${a}} \\approx ${dezTex(s, 2)}` }); }),
  gleichung('umformen', () => { const r = wahl([2, 4, 8]), s2 = -wahl([1, 3, 5]); const p = -(r + s2), q = r * s2; const x = Math.log2(r); return zahlTeil({ tex: `4^x ${p < 0 ? '-' : '+'} ${Math.abs(p) === 1 ? '2^x' : `${Math.abs(p)} \\cdot 2^x`} ${q < 0 ? '-' : '+'} ${Math.abs(q)} = 0 \\Rightarrow x`, soll: x, tipps: ['Substitution \\(u = 2^x\\): \\(u^2 ' + (p < 0 ? '-' : '+') + ' ' + (Math.abs(p) === 1 ? '' : Math.abs(p)) + 'u ' + (q < 0 ? '-' : '+') + ' ' + Math.abs(q) + ' = 0\\)', 'Nur positive \\(u\\) sind möglich, denn \\(2^x > 0\\).'], loesung: `u = ${r} \\ (u = ${s2} \\text{ entfällt}) \\Rightarrow 2^x = ${r} \\Rightarrow x = ${x}` }); }),
  gleichung('umformen', () => { const c = wahl([2, 3, 4]); const x = Math.log(c); return zahlTeil({ tex: `e^{2x} - ${c + 1}e^x + ${c} = 0,\\ x > 0 \\Rightarrow x`, soll: x, runden: true, tipps: ['Substitution \\(u = e^x\\).', `\\(u^2 - ${c + 1}u + ${c} = 0\\) hat die Lösungen \\(1\\) und \\(${c}\\).`], loesung: `u = ${c} \\Rightarrow x = \\ln ${c} \\approx ${dezTex(x, 2)}` }); }),
  gleichung('log', () => { const a = wahl([3, 5]), b = wahl([2, 4]); const s = Math.log(b) / Math.log(a); return zahlTeil({ tex: `${a}^{2x} = ${b * b} \\Rightarrow x`, soll: s, runden: true, tipps: [`\\(${a}^{2x} = (${a}^x)^2\\) – oder direkt logarithmieren: \\(2x \\ln ${a} = \\ln ${b * b}\\).`], loesung: `x = \\frac{\\ln ${b * b}}{2 \\ln ${a}} \\approx ${dezTex(s, 2)}` }); }),
];

// ---------- weitere Aufgaben, damit jede Art drei eigene Stufen hat ----------
MITTEL.push(
  gleichung('basis', () => { const k = zufall(2, 4), m = zufall(1, 3); const x = 3 * k - m; return zahlTeil({ tex: `2^{x+${m}} = 8^{${k}} \\Rightarrow x`, soll: x, tipps: ['Schreibe \\(8\\) als \\(2^3\\).', 'Dann die Exponenten gleichsetzen.'], loesung: `2^{x+${m}} = 2^{${3 * k}} \\Rightarrow x = ${x}` }); }),
  gleichung('basis', () => { const b = wahl([2, 3, 5]), x = zufall(1, 4), m = zufall(1, 3), n = 2 * x - m; return zahlTeil({ tex: `${b}^{2x-${m}} = ${n < 0 ? `\\frac{1}{${b ** -n}}` : b ** n} \\Rightarrow x`, soll: x, tipps: [`Schreibe die rechte Seite als Potenz von \\(${b}\\).`, 'Exponenten vergleichen, dann nach \\(x\\) auflösen.'], loesung: `2x - ${m} = ${n} \\Rightarrow x = ${x}` }); }),
  gleichung('basis', () => { const k = zufall(2, 6); return zahlTeil({ tex: `9^x = 3^{${k}} \\Rightarrow x`, soll: k / 2, tipps: ['\\(9 = 3^2\\), also \\(9^x = 3^{2x}\\).'], loesung: `2x = ${k} \\Rightarrow x = ${dz(k / 2)}` }); }),
);
SCHWER.push(
  gleichung('basis', () => { const m = zufall(1, 3); const x = -2 * m; return zahlTeil({ tex: `4^{x-${m}} = 8^{x} \\Rightarrow x`, soll: x, tipps: ['Beide Seiten als Potenz von \\(2\\) schreiben.', `\\(2^{2(x-${m})} = 2^{3x}\\)`], loesung: `2x - ${2 * m} = 3x \\Rightarrow x = ${x}` }); }),
  gleichung('basis', () => { const m = zufall(1, 3), n = zufall(1, 3); const x = 2 * m + 3 * n; return zahlTeil({ tex: `9^{x+${m}} = 27^{x-${n}} \\Rightarrow x`, soll: x, tipps: ['\\(9 = 3^2\\) und \\(27 = 3^3\\).', `\\(2(x+${m}) = 3(x-${n})\\)`], loesung: `2x + ${2 * m} = 3x - ${3 * n} \\Rightarrow x = ${x}` }); }),
  gleichung('basis', () => { const k = zufall(2, 5), m = zufall(1, 4); const x = -k - m; return zahlTeil({ tex: `\\left(\\tfrac{1}{2}\\right)^{x+${m}} = ${2 ** k} \\Rightarrow x`, soll: x, tipps: ['\\(\\tfrac{1}{2} = 2^{-1}\\)', `\\(-(x+${m}) = ${k}\\)`], loesung: `-x - ${m} = ${k} \\Rightarrow x = ${x}` }); }),
);
EXTRA.leicht.push(
  gleichung('log', () => { const c = wahl([7, 20, 50, 300, 4000]); return zahlTeil({ tex: `10^x = ${tsd(c)} \\Rightarrow x`, soll: Math.log10(c), runden: true, tipps: ['Der Zehnerlogarithmus \\(\\lg\\) löst \\(10^x\\) auf.'], loesung: `x = \\lg ${tsd(c)} \\approx ${dezTex(Math.log10(c), 2)}` }); }),
  gleichung('log', () => { const b = wahl([2, 3, 5]), c = wahl([7, 10, 12, 20, 40]); const s = Math.log(c) / Math.log(b); return zahlTeil({ tex: `${b}^x = ${c} \\Rightarrow x`, soll: s, runden: true, tipps: [`\\(x = \\log_{${b}} ${c} = \\frac{\\lg ${c}}{\\lg ${b}}\\)`], loesung: `x = \\frac{\\lg ${c}}{\\lg ${b}} \\approx ${dezTex(s, 2)}` }); }),
  gleichung('umformen', () => { const b = wahl([2, 3, 5]), k = zufall(1, 3), m = zufall(2, 4), n = zufall(2, 4); return zahlTeil({ tex: `${m} \\cdot ${b}^x + ${n} \\cdot ${b}^x = ${(m + n) * b ** k} \\Rightarrow x`, soll: k, tipps: [`Erst \\(${b}^x\\) zusammenfassen, wie \\(${m}a + ${n}a\\).`, `\\(${m + n} \\cdot ${b}^x = ${(m + n) * b ** k}\\)`], loesung: `${b}^x = ${b ** k} \\Rightarrow x = ${k}` }); }),
  gleichung('sach', () => { const n0 = wahl([400, 800, 1600]), T = wahl([2, 3, 6]), k = zufall(2, 4); return zahlTeil({ titel: 'Halbierung', frage: `Von einem Medikament sind \\(${tsd(n0)}\\) mg im Körper. Alle ${T} Stunden halbiert sich die Menge. Nach wie vielen Stunden sind es noch \\(${n0 / 2 ** k}\\) mg?`, tex: 't', einheit: '\\text{ h}', soll: k * T, tipps: ['Wie oft muss man halbieren?', `\\(${tsd(n0)} \\cdot \\left(\\tfrac12\\right)^{t/${T}} = ${n0 / 2 ** k}\\)`], loesung: `t = ${k} \\cdot ${T} = ${k * T}\\text{ h}` }); }),
);
EXTRA.schwer.push(
  gleichung('sach', () => { const p = wahl([2, 3, 4, 5]), f = wahl([2, 3]); const t = Math.log(f) / Math.log(1 + p / 100); return zahlTeil({ titel: f === 2 ? 'Verdopplungszeit' : 'Verdreifachung', frage: `Ein Guthaben wird jährlich mit ${p} % verzinst. Nach wie vielen Jahren hat es sich ${f === 2 ? 'verdoppelt' : 'verdreifacht'}? Runde auf zwei Nachkommastellen.`, tex: 'n', einheit: '\\text{ Jahre}', soll: t, runden: true, tipps: ['Der Anfangsbetrag ist egal: Setze ihn als \\(K\\) an und kürze.', `\\(${dz(1 + p / 100)}^n = ${f}\\)`], loesung: `n = \\frac{\\lg ${f}}{\\lg ${dz(1 + p / 100)}} \\approx ${dezTex(t, 2)}\\text{ Jahre}` }); }),
  gleichung('sach', () => { const p = wahl([10, 15, 20, 25]), r = wahl([10, 20, 25]); const t = Math.log(r / 100) / Math.log(1 - p / 100); return zahlTeil({ titel: 'Abnahme', frage: `In einem See nimmt die Lichtstärke mit jedem Meter Tiefe um ${p} % ab. In welcher Tiefe sind noch ${r} % des Lichts vorhanden? Runde auf zwei Nachkommastellen.`, tex: 'd', einheit: '\\text{ m}', soll: t, runden: true, tipps: [`Pro Meter bleiben \\(${100 - p}\\,\\%\\) übrig.`, `\\(${dz(1 - p / 100)}^d = ${dz(r / 100)}\\)`], loesung: `d = \\frac{\\lg ${dz(r / 100)}}{\\lg ${dz(1 - p / 100)}} \\approx ${dezTex(t, 2)}\\text{ m}`, falsch: [{ wert: Math.log(r / 100) / Math.log(p / 100), hinweis: `Es bleiben \\(${100 - p}\\,\\%\\) übrig, nicht \\(${p}\\,\\%\\).` }] }); }),
);

export const arten = [
  { id: 'basis', titel: 'Gleiche Basis: Exponenten vergleichen' },
  { id: 'log', titel: 'Durch Logarithmieren lösen' },
  { id: 'umformen', titel: 'Ausklammern und Substitution' },
  { id: 'sach', titel: 'Wachstum und Zerfall' },
];
const TEXT = { basis: 'Löse ohne Taschenrechner.', log: 'Löse die Gleichungen (gerundet auf zwei Nachkommastellen).', umformen: 'Löse die Gleichungen.', sach: 'Löse die Sachaufgaben mit einer Exponentialgleichung (gerundet).' };

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art) return teilAufgabe(TEXT[art], artTeile({ leicht: [...LEICHT, ...EXTRA.leicht], mittel: [...MITTEL, ...EXTRA.mittel], schwer: [...SCHWER, ...EXTRA.schwer] }, stufe, art, art === 'sach' ? 3 : 4));
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const teile = mischen(vorrat).slice(0, stufe === 'schwer' ? 3 : 4).map((g) => g());
  return teilAufgabe(stufe === 'leicht' ? 'Löse ohne Taschenrechner.' : 'Löse die Gleichungen (gerundet auf zwei Nachkommastellen).', teile);
}
