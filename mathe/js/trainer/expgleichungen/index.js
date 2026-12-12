// Trainer: Exponentialgleichungen

import { wahl, zufall, mischen, dezTex } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Exponentialgleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const LEICHT = [
  () => { const b = wahl([2, 3, 5]), k = zufall(2, b === 2 ? 7 : 4); return zahlTeil({ tex: `${b}^x = ${b ** k} \\Rightarrow x`, soll: k, tipps: [`Schreibe \\(${b ** k}\\) als Potenz von \\(${b}\\).`], loesung: `${b}^x = ${b}^{${k}} \\Rightarrow x = ${k}` }); },
  () => { const b = wahl([2, 3]), k = zufall(2, 4), m = zufall(1, 3); return zahlTeil({ tex: `${b}^{x - ${m}} = ${b ** k} \\Rightarrow x`, soll: k + m, tipps: ['Exponenten vergleichen.'], loesung: `x - ${m} = ${k} \\Rightarrow x = ${k + m}`, falsch: [{ wert: k - m, hinweis: `\\(x - ${m} = ${k}\\) – also \\(+${m}\\) rechnen.` }] }); },
  () => { const b = wahl([2, 3, 5]), k = zufall(1, 3); return zahlTeil({ tex: `${b}^x = \\frac{1}{${b ** k}} \\Rightarrow x`, soll: -k, tipps: [`\\(\\frac{1}{${b ** k}} = ${b}^{-${k}}\\)`], loesung: `x = ${-k}` }); },
  () => { const b = wahl([2, 3]), k = zufall(2, 4), c = zufall(2, 5); return zahlTeil({ tex: `${c} \\cdot ${b}^x = ${c * b ** k} \\Rightarrow x`, soll: k, tipps: [`Erst durch \\(${c}\\) teilen.`], loesung: `${b}^x = ${b ** k} \\Rightarrow x = ${k}` }); },
  () => { const k = zufall(2, 4); return zahlTeil({ tex: `4^x = 2^{${2 * k}} \\Rightarrow x`, soll: k, tipps: ['\\(4 = 2^2\\), also \\(4^x = 2^{2x}\\).'], loesung: `2^{2x} = 2^{${2 * k}} \\Rightarrow x = ${k}` }); },
];

const MITTEL = [
  () => { const b = wahl([2, 3, 1.05, 1.1]), c = wahl([10, 20, 50, 7]); const s = Math.log(c) / Math.log(b); return zahlTeil({ tex: `${String(b).replace('.', '{,}')}^x = ${c} \\Rightarrow x`, soll: s, runden: true, tipps: ['Logarithmieren: \\(x = \\frac{\\ln ' + c + '}{\\ln ' + String(b).replace('.', '{,}') + '}\\)'], loesung: `x = \\frac{\\ln ${c}}{\\ln ${String(b).replace('.', '{,}')}} \\approx ${dezTex(s, 2)}` }); },
  () => { const c = wahl([3, 5, 7, 12]); return zahlTeil({ tex: `e^x = ${c} \\Rightarrow x`, soll: Math.log(c), runden: true, tipps: ['\\(\\ln\\) auf beiden Seiten.'], loesung: `x = \\ln ${c} \\approx ${dezTex(Math.log(c), 2)}` }); },
  () => { const a = wahl([2, 3, 4]), k = wahl([2, 3]), c = a * wahl([5, 6, 9, 10]); const s = Math.log(c / a) / k; return zahlTeil({ tex: `${a} e^{${k}x} = ${c} \\Rightarrow x`, soll: s, runden: true, tipps: [`Durch \\(${a}\\) teilen, \\(\\ln\\), dann durch \\(${k}\\).`], loesung: `${k}x = \\ln ${c / a} \\Rightarrow x \\approx ${dezTex(s, 2)}`, falsch: [{ wert: Math.log(c / a), hinweis: `Noch durch \\(${k}\\) teilen.` }, { wert: Math.log(c) / k - Math.log(a), hinweis: 'Erst durch den Faktor vor \\(e\\) teilen, dann logarithmieren.' }] }); },
  () => { const a = wahl([500, 1000, 2000]), p = wahl([0.8, 0.9, 0.95]), z = wahl([0.5, 0.25]); const s = Math.log(z) / Math.log(p); return zahlTeil({ tex: `${a} \\cdot ${String(p).replace('.', '{,}')}^t = ${a * z} \\Rightarrow t`, soll: s, runden: true, tipps: ['Durch den Anfangswert teilen, dann logarithmieren.'], loesung: `t = \\frac{\\ln ${String(z).replace('.', '{,}')}}{\\ln ${String(p).replace('.', '{,}')}} \\approx ${dezTex(s, 2)}` }); },
];

const SCHWER = [
  () => { const [a, b] = wahl([[2, 3], [3, 5], [2, 5]]); const s = Math.log(a) / (Math.log(b) - Math.log(a)); return zahlTeil({ tex: `${a}^{x+1} = ${b}^x \\Rightarrow x`, soll: s, runden: true, tipps: ['Logarithmieren: \\((x+1)\\ln ' + a + ' = x \\ln ' + b + '\\), dann \\(x\\) ausklammern.'], loesung: `x = \\frac{\\ln ${a}}{\\ln ${b} - \\ln ${a}} \\approx ${dezTex(s, 2)}` }); },
  () => { const r = wahl([2, 4, 8]), s2 = -wahl([1, 3, 5]); const p = -(r + s2), q = r * s2; const x = Math.log2(r); return zahlTeil({ tex: `4^x ${p < 0 ? '-' : '+'} ${Math.abs(p)} \\cdot 2^x ${q < 0 ? '-' : '+'} ${Math.abs(q)} = 0 \\Rightarrow x`, soll: x, tipps: ['Substitution \\(u = 2^x\\): \\(u^2 ' + (p < 0 ? '-' : '+') + ' ' + Math.abs(p) + 'u ' + (q < 0 ? '-' : '+') + ' ' + Math.abs(q) + ' = 0\\)', 'Nur positive \\(u\\) sind möglich, denn \\(2^x > 0\\).'], loesung: `u = ${r} \\ (u = ${s2} \\text{ entfällt}) \\Rightarrow 2^x = ${r} \\Rightarrow x = ${x}` }); },
  () => { const c = wahl([2, 3, 4]); const x = Math.log(c); return zahlTeil({ tex: `e^{2x} - ${c + 1}e^x + ${c} = 0,\\ x > 0 \\Rightarrow x`, soll: x, runden: true, tipps: ['Substitution \\(u = e^x\\).', `\\(u^2 - ${c + 1}u + ${c} = 0\\) hat die Lösungen \\(1\\) und \\(${c}\\).`], loesung: `u = ${c} \\Rightarrow x = \\ln ${c} \\approx ${dezTex(x, 2)}` }); },
  () => { const a = wahl([3, 5]), b = wahl([2, 4]); const s = Math.log(b) / Math.log(a); return zahlTeil({ tex: `${a}^{2x} = ${b * b} \\Rightarrow x`, soll: s, runden: true, tipps: [`\\(${a}^{2x} = (${a}^x)^2\\) – oder direkt logarithmieren: \\(2x \\ln ${a} = \\ln ${b * b}\\).`], loesung: `x = \\frac{\\ln ${b * b}}{2 \\ln ${a}} \\approx ${dezTex(s, 2)}` }); },
];

export function neueAufgabe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const teile = mischen(vorrat).slice(0, stufe === 'schwer' ? 3 : 4).map((g) => g());
  return teilAufgabe(stufe === 'leicht' ? 'Löse ohne Taschenrechner.' : 'Löse die Gleichungen (gerundet auf zwei Nachkommastellen).', teile);
}
