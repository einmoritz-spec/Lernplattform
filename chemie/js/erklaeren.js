// Lösungswege, die sich aus Formel oder Gleichung selbst ergeben: Ionen und Verhältnis, Atome im Molekül, Kontrolle der Atomzahlen.
import { element } from './kern/elemente.js';
import { leseFormel, glaetten } from './kern/formel.js';
import { leseGleichung, pruefeGleichung } from './kern/gleichung.js';

const KATIONEN = { Li: 1, Na: 1, K: 1, Ag: 1, NH4: 1, Mg: 2, Ca: 2, Ba: 2, Zn: 2, Cu: [2, 1], Pb: 2, Mn: 2, Fe: [2, 3], Al: 3, Cr: 3 };
const ANIONEN = { F: 1, Cl: 1, Br: 1, I: 1, OH: 1, NO3: 1, NO2: 1, HCO3: 1, HSO4: 1, CH3COO: 1, O: 2, S: 2, SO4: 2, SO3: 2, CO3: 2, PO4: 3, N: 3 };
const ZAHL = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
const ggt = (a, b) => (b ? ggt(b, a % b) : a);
const mit = (g, n) => (n === 1 ? g : /^[A-Z][a-z]?$/.test(g) ? `${g}${n}` : `(${g})${n}`);
const ion = (g, q, v) => `{${g}^${q > 1 ? q : ''}${v}}`;

/** „Ca(OH)2“ → { kat: 'Ca', q: 2, an: 'OH', p: 1, x: 1, y: 2 } oder null */
export function zerlegeSalz(f) {
  for (const [kat, qs] of Object.entries(KATIONEN)) for (const q of [qs].flat()) for (const [an, p] of Object.entries(ANIONEN)) {
    const t = ggt(q, p), x = p / t, y = q / t;
    if (f === mit(kat, x) + mit(an, y) || (x === 1 && y === 1 && f === an + kat)) return { kat, q, an, p, x, y };
  }
  return null;
}
const aufzaehlen = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} und ${l.at(-1)}` : l[0]);
export function erklaereFormel(formel) {
  const f = glaetten(formel), a = leseFormel(f), s = Object.entries(a.atome);
  if (a.ladung) {
    const q = `${Math.abs(a.ladung) > 1 ? Math.abs(a.ladung) : ''}${a.ladung > 0 ? '+' : '−'}`, n = Math.abs(a.ladung), e = n > 1 ? `${ZAHL[n]} Elektronen` : 'ein Elektron';
    return s.length === 1 && s[0][1] === 1 ? `Das Atom hat ${e} ${a.ladung > 0 ? 'abgegeben' : 'aufgenommen'}. Die Ladung ist ${q}.` : `Das Ion trägt insgesamt die Ladung ${q}.`;
  }
  const z = zerlegeSalz(f);
  if (z) return `Aufgebaut aus ${ion(z.kat, z.q, '+')} und ${ion(z.an, z.p, '-')}. Im Verhältnis ${z.x} : ${z.y} gleichen sich die Ladungen aus.`;
  if (s.some(([x]) => element(x).art === 'm')) return '';
  return `Ein Molekül enthält ${aufzaehlen(s.map(([x, n]) => `${ZAHL[n] || n} ${element(x).name}${n > 1 ? 'atome' : 'atom'}`))}.`;
}
export function erklaereGleichung(t) {
  const p = pruefeGleichung(leseGleichung(t)), q = p.ladung[0];
  return `Kontrolle, auf beiden Seiten gleich: ${p.tabelle.map((x) => `${x.symbol} ${x.links}-mal`).join(', ')}${/\^|e-/.test(t) ? `, Ladung ${q > 0 ? '+' : q < 0 ? '−' : ''}${Math.abs(q)}` : ''}.`;
}
const ergaenze = (a) => {
  if (a.erkl || a.weg?.length) return a;
  const erkl = a.art === 'formel' ? erklaereFormel(a.formel.split('|')[0]) : a.art === 'gleichung' || a.art === 'reaktion' ? erklaereGleichung(a.gleichung) : '';
  return erkl ? { ...a, erkl } : a;
};
export const mitErklaerung = (uebungen) => uebungen.map((u) => ({ ...u, ...Object.fromEntries(['leicht', 'mittel', 'schwer'].map((s) => [s, (u[s] || []).map((a) => (typeof a === 'function' ? () => ergaenze(a()) : ergaenze(a)))])) }));
