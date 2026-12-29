// Reaktionsgleichungen ausgleichen: Anzahlen verstellen, Atome auf beiden Seiten vergleichen
import { $, $$, segment, binde, kugelSvg, radius } from './hilfen.js';
import { MOL, molekuelSvg } from './molekuelbild.js';
import { formelHtml, leseFormel } from '../kern/formel.js';
import { leseGleichung, pruefeGleichung, gleicheAus } from '../kern/gleichung.js';

export const GLEICHUNGEN = {
  leicht: [['Bildung von Wasser', 'H2 + O2 -> H2O'], ['Magnesium verbrennt', 'Mg + O2 -> MgO'], ['Kohlenstoff verbrennt unvollständig', 'C + O2 -> CO'], ['Chlorwasserstoff entsteht', 'H2 + Cl2 -> HCl'], ['Zerlegung von Silberoxid', 'Ag2O -> Ag + O2'], ['Natrium und Chlor', 'Na + Cl2 -> NaCl'], ['Kupfer wird schwarz', 'Cu + O2 -> CuO']],
  mittel: [['Aluminium verbrennt', 'Al + O2 -> Al2O3'], ['Ammoniaksynthese', 'N2 + H2 -> NH3'], ['Methan verbrennt', 'CH4 + O2 -> CO2 + H2O'], ['Eisen und Sauerstoff', 'Fe + O2 -> Fe2O3'], ['Natrium und Wasser', 'Na + H2O -> NaOH + H2'], ['Magnesium und Salzsäure', 'Mg + HCl -> MgCl2 + H2'], ['Kupferoxid und Kohlenstoff', 'CuO + C -> Cu + CO2'], ['Schwefeltrioxid entsteht', 'SO2 + O2 -> SO3']],
  schwer: [['Propan verbrennt', 'C3H8 + O2 -> CO2 + H2O'], ['Hochofen', 'Fe2O3 + CO -> Fe + CO2'], ['Ethan verbrennt', 'C2H6 + O2 -> CO2 + H2O'], ['Thermitreaktion', 'Fe3O4 + Al -> Al2O3 + Fe'], ['Neutralisation', 'Al(OH)3 + H2SO4 -> Al2(SO4)3 + H2O'], ['Ammoniak verbrennt', 'NH3 + O2 -> NO + H2O'], ['Pyrit wird geröstet', 'FeS2 + O2 -> Fe2O3 + SO2']],
};
// Stoffe ohne eigenes Molekülbild: Atome der Formeleinheit dicht zusammen
const haufen = (f) => {
  const a = Object.entries(leseFormel(f).atome).flatMap(([s, n]) => Array(n).fill(s));
  const sp = Math.ceil(Math.sqrt(a.length)), d = 21, r = (s) => radius(s) * .55, z = Math.ceil(a.length / sp);
  return `<svg class="mol" viewBox="-13 -13 ${(sp - 1) * d + 26} ${(z - 1) * d + 26}" width="${(sp - 1) * d + 26}" aria-hidden="true">${a.map((s, i) => kugelSvg((i % sp) * d, Math.floor(i / sp) * d, r(s), s, { text: '' })).join('')}</svg>`;
};
const bild = (f) => (MOL[f] ? molekuelSvg(MOL[f], { mass: 34, buchstaben: false }) : haufen(f));

export function zeige(el, { stufe = 'leicht', nr = 0, nur = null } = {}) {
  let liste = nur || GLEICHUNGEN[stufe], g;
  el.innerHTML = `<div class="cm cm-gl">${nur ? '' : `<div class="cm-steuer">${segment('stufe', [['leicht', 'Leicht'], ['mittel', 'Mittel'], ['schwer', 'Schwer']], stufe, 'Stufe')}</div>`}
    <h3></h3><div class="gl-zeile"></div><div class="gl-tab"></div><p class="cm-satz" aria-live="polite"></p><div class="cm-steuer"><button type="button" class="cm-knopf leise" data-k="loesung">Lösung zeigen</button><button type="button" class="cm-knopf" data-k="weiter">Nächste Gleichung</button></div></div>`;
  const neu = () => { g = leseGleichung(liste[nr][1]); $('h3', el).textContent = liste[nr][0]; malen(); };
  const malen = () => {
    const teil = (x, s, i) => `<div class="gl-stoff"><div class="gl-bilder" aria-hidden="true">${Array.from({ length: Math.min(x.n, 6) }, () => bild(x.f)).join('')}${x.n > 6 ? `<span>+${x.n - 6}</span>` : ''}</div><div class="gl-wahl"><button type="button" data-s="${s}" data-i="${i}" data-d="-1" aria-label="weniger ${x.f}"${x.n < 2 ? ' disabled' : ''}>−</button><b><i>${x.n}</i> ${formelHtml(x.f)}</b><button type="button" data-s="${s}" data-i="${i}" data-d="1" aria-label="mehr ${x.f}"${x.n > 29 ? ' disabled' : ''}>+</button></div></div>`;
    $('.gl-zeile', el).innerHTML = `<div class="gl-seite">${g.links.map((x, i) => teil(x, 'links', i)).join('')}</div><span class="gl-pfeil">→</span><div class="gl-seite">${g.rechts.map((x, i) => teil(x, 'rechts', i)).join('')}</div>`;
    const p = pruefeGleichung(g);
    $('.gl-tab', el).innerHTML = p.tabelle.map((z) => `<span class="${z.links === z.rechts ? 'ok' : 'nein'}"><b>${z.symbol}</b>${z.links} <i>${z.links === z.rechts ? '=' : '≠'}</i> ${z.rechts}</span>`).join('');
    $('.cm-satz', el).textContent = p.ausgeglichen ? (p.kleinste ? 'Ausgeglichen. Links und rechts stehen gleich viele Atome.' : 'Die Atome stimmen. Alle Zahlen lassen sich aber noch kürzen.') : '';
    el.firstElementChild.classList.toggle('fertig', p.kleinste);
  };
  const klick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.d) { const { s, i, d } = b.dataset; g[s][i].n += Number(d); malen(); $(`[data-s="${s}"][data-i="${i}"][data-d="${d}"]`, el)?.focus({ preventScroll: true }); }
    if (b.dataset.k === 'weiter') { nr = (nr + 1) % liste.length; neu(); }
    if (b.dataset.k === 'loesung') { const n = gleicheAus(g); [...g.links, ...g.rechts].forEach((x, i) => { x.n = n[i]; }); malen(); }
  };
  el.addEventListener('click', klick);
  const weg = binde(el, { seg: { stufe: (v) => { liste = GLEICHUNGEN[v]; nr = 0; neu(); } } });
  neu();
  return () => { weg(); el.removeEventListener('click', klick); };
}
