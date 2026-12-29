// Chemische Schreibweise im Text: {H2SO4}, {Fe^3+}, {2 H2 + O2 -> 2 H2O} werden zu HTML. $…$ bleibt für KaTeX stehen.
const eins = (t) => {
  if (/^CnH2n/.test(t)) return `C<sub>n</sub>H<sub>${t.slice(3)}</sub>`;
  t = t.replace(/\^(\d*[+-])(?=-)/g, (_, a) => `<sup>${a.replace('-', '−')}</sup>`);
  const z = /\((s|l|g|aq)\)$/.exec(t); if (z) t = t.slice(0, z.index);
  let l = '';
  const m = /\^(\d*)([+-])$/.exec(t) || /^(?=.*[A-Za-z\])])()?([+-])$/.exec(t) || /()([+-])$/.exec(t);
  if (m && t.length > 1) { l = `<sup>${m[1] || ''}${m[2].replace('-', '−')}</sup>`; t = t.slice(0, m.index); }
  t = t.replace(/&/g, '&amp;').replace(/([A-Za-z)\]])(\d+|(?<=\))n)/g, '$1<sub>$2</sub>').replace(/(?<=[A-Za-z)>\d])-(?=[A-Z(])/g, '–');
  return `${t}${l}${z ? `<sub class="zustand">(${z[1]})</sub>` : ''}`;
};
const PFEIL = { '->': '→', '<=>': '⇌', '+': '+' };
/** Eine Formel oder Gleichung ohne die Klammern */
export const chemie = (t) => { const w = t.trim().split(/\s+/); return `<span class="ch${w.some((x) => PFEIL[x] && x !== '+') ? ' ch-gl' : ''}">${w.map((x) => PFEIL[x] || eins(x)).join(' ')}</span>`; };
/** Text mit {…} umsetzen */
export const text = (t) => String(t).split(/(\$[^$]+\$)/).map((x, i) => (i % 2 ? x : x.replace(/\{([^{}]+)\}/g, (_, c) => chemie(c)))).join('');
const ROH = new Set(['svg', 'src', 'tex', 'art', 'id', 'url', 'quelle', 'formel', 'gleichung', 'opt']);
/** Alle Texte in Listen und Objekten umsetzen, Aufgaben-Generatoren erst beim Aufruf */
export function alles(x) {
  if (typeof x === 'string') return text(x);
  if (Array.isArray(x)) return x.map(alles);
  if (typeof x === 'function') return () => alles(x());
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k === 'warum' ? k : k, ROH.has(k) ? v : k === 'groessen' && Array.isArray(v) ? v.map(([a, ...b]) => [a, ...alles(b)]) : k === 'warum' ? Object.fromEntries(Object.entries(v).map(([a, b]) => [text(a), text(b)])) : alles(v)]));
  return x;
}
