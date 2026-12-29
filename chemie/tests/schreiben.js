/* Tippt jede Formel und Gleichung der Themen Zeichen für Zeichen und prüft, dass sie richtig gesetzt und gelesen wird. Dazu Rückmeldungen und Rechnen.
     node chemie/tests/schreiben.js */
import fach from '../fach.js';
import { schreibe, loeschLaenge } from '../js/kern/schreiben.js';
import { vergleiche } from '../js/kern/formel.js';
import { pruefeReaktion } from '../js/arten.js';
import { deute } from '../js/module/rechner.js';
import { zahlOderRechnung, ergebnis, istRechnung } from '../../gemeinsam/nawi/js/rechnen.js';
let fehler = 0, n = 0;
const gleich = (was, ist, soll) => { n++; if (ist !== soll) { fehler++; console.log(`✗ ${was}: ${JSON.stringify(ist)} statt ${JSON.stringify(soll)}`); } };
const tippe = (t, g) => { let v = ''; for (const c of t) v = schreibe(v + c, g); return v; };

for (const [a, b] of [['H2O', 'H₂O'], ['SO42-', 'SO₄²⁻'], ['Mg2+', 'Mg²⁺'], ['Mg^2+', 'Mg²⁺'], ['NH4+', 'NH₄⁺'], ['Cr2O72-', 'Cr₂O₇²⁻'], ['CuSO4*5H2O', 'CuSO₄·5H₂O'], ['C17H35COO-', 'C₁₇H₃₅COO⁻'], ['H2PO4-', 'H₂PO₄⁻'], ['e-', 'e⁻'], ['O2-', 'O²⁻']]) gleich(a, tippe(a), b);
for (const [a, b] of [['2H2+O2->2H2O', '2 H₂ + O₂ → 2 H₂O'], ['Ag++Cl-->AgCl', 'Ag⁺ + Cl⁻ → AgCl'], ['Zn+2H+->Zn2++H2', 'Zn + 2 H⁺ → Zn²⁺ + H₂'], ['N2+3H2<=>2NH3', 'N₂ + 3 H₂ ⇌ 2 NH₃']]) gleich(a, tippe(a, true), b);
for (const [a, b] of [['Na', 2], ['SO₄²⁻', 2], ['H₂ + ', 3], ['H₂O', 1], ['Ca(', 1]]) gleich(`Löschen ${a}`, loeschLaenge(a), b);

for (const t of fach.themen) for (const u of (await t.laden()).default.uebungen) for (const s of ['leicht', 'mittel', 'schwer']) for (let a of u[s] || []) {
  if (typeof a === 'function') a = a();
  if (a.formel) for (const f of a.formel.split('|')) for (const x of [f, f.replace('^', '')]) { const v = tippe(x); gleich(`${t.id} ${x}`, vergleiche(v, f), 'gleich'); gleich(`${t.id} ${x} stabil`, schreibe(v), v); }
  if (a.gleichung) for (const x of [a.gleichung, a.gleichung.replace(/ /g, '')]) { const v = tippe(x, true); gleich(`${t.id} ${x}`, pruefeReaktion(v, a.gleichung).ok, true); gleich(`${t.id} ${x} stabil`, schreibe(v, true), v); }
}

const AL = '4 Al + 3 O2 -> 2 Al2O3', muss = (ein, soll, teil) => { const r = pruefeReaktion(schreibe(ein, true), soll); n++; if (r.ok || !r.hinweis.includes(teil)) { fehler++; console.log(`✗ ${ein}: ${JSON.stringify(r)}`); } };
muss('Al + O2 -> Al2O3', AL, 'Zähle Al nach'); muss('8 Al + 6 O2 -> 4 Al2O3', AL, 'kleineren Zahlen'); muss('Al + O -> Al2O3', AL, 'zwei Atomen'); muss('Al + O2 -> AlO', AL, 'passt hier rechts nicht');
muss('Al2O3 -> Al + O2', AL, 'andere Seite'); muss('4 Al -> 2 Al2O3', AL, 'fehlt noch ein Stoff'); muss('4 Al + 3 O2', AL, 'Reaktionspfeil'); muss('4 Al + 3 Oo -> 2 Al2O3', AL, 'keine lesbare Formel');
gleich('Reihenfolge der Stoffe', pruefeReaktion('3 O2 + 4 Al -> 2 Al2O3', AL).ok, true); gleich('Summenformel', pruefeReaktion('C2H6O + 3 O2 -> 2 CO2 + 3 H2O', 'C2H5OH + 3 O2 -> 2 CO2 + 3 H2O').ok, true);

for (const [t, w] of [['12,5 : 36,5', '0,3425'], ['2·10^-3 · 5', '0,01'], ['-lg(1,8·10⁻⁵)', '4,745'], ['√(16)+2²', '8'], ['2(3+4)', '14'], ['1.200:2', '600'], ['-2²', '−4'], ['(3+4', '7'], ['6,022·10²³ : 2', '3,011 · 10²³']]) gleich(t, ergebnis(zahlOderRechnung(t)), w);
for (const t of ['3+', 'alert(1)', '1:0', '()']) gleich(t, Number.isNaN(zahlOderRechnung(t)), true);
gleich('nur Zahl', istRechnung('3·10⁻⁵') || istRechnung('-12,5'), false);
gleich('Rechner gleicht aus', deute(schreibe('C8H18+O2->CO2+H2O', true)).g.links[1].n, 25); gleich('Rechner Hinweis', /Wasserstoff kommt nur/.test(deute('CH₄ → C').fehler), true);
console.log(`${n} Prüfungen, ${fehler} Fehler`); process.exit(fehler ? 1 : 0);
