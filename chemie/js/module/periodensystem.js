// Periodensystem zum Antippen: gekürzt (acht Hauptgruppen) oder vollständig
import { ELEMENTE, schalen } from '../kern/elemente.js';
import { $, $$, segment, binde, zahl } from './hilfen.js';
import { schalenBild } from './schalenmodell.js';

const ROEM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const ART = { m: 'Metall', h: 'Halbmetall', n: 'Nichtmetall' };
const GRUPPE = { 1: 'Alkalimetalle', 2: 'Erdalkalimetalle', 7: 'Halogene', 8: 'Edelgase' };
// Eigenschaften und Aufbau der Elemente ab 100 sind kaum untersucht: kein Aggregatzustand angeben
const zustand = (e) => (e.symbol === 'C' ? 'fest' : e.z > 98 || (e.schmelz == null && e.symbol !== 'He') ? 'unbekannt' : e.siede != null && e.siede < 20 ? 'gasförmig' : e.schmelz != null && e.schmelz < 20 ? 'flüssig' : 'fest');

export function zeige(el, { start = 'Na', ansicht = innerWidth < 760 ? 'kurz' : 'voll' } = {}) {
  let art = ansicht, farbeNach = 'art', aktiv = ELEMENTE.find((e) => e.symbol === start) || ELEMENTE[10];
  el.innerHTML = `<div class="cm cm-pse"><div class="cm-steuer">${segment('ansicht', [['kurz', 'Hauptgruppen'], ['voll', 'Alle Elemente']], art, 'Umfang')}${segment('farbe', [['art', 'Metall oder nicht'], ['zustand', 'Bei 20 °C']], farbeNach, 'Färbung')}</div>
    <div class="pse-rolle"><div class="pse-netz"></div></div><div class="pse-legende"></div><div class="pse-info" aria-live="polite"></div></div>`;
  const netz = $('.pse-netz', el);
  const klasse = (e) => (farbeNach === 'art' ? `a-${e.art}` : `z-${{ fest: 'f', flüssig: 'l', gasförmig: 'g', unbekannt: 'u' }[zustand(e)]}`);
  const malen = () => {
    const kurz = art === 'kurz', kopf = [];
    netz.className = `pse-netz ${art}`;
    const zelle = (e, s, z) => `<button type="button" class="pse-e ${klasse(e)}" data-z="${e.z}" style="grid-column:${s};grid-row:${z}" aria-label="${e.name}, Ordnungszahl ${e.z}" aria-pressed="${e === aktiv}"><i>${e.z}</i><b>${e.symbol}</b></button>`;
    if (kurz) {
      for (let g = 1; g <= 8; g++) kopf.push(`<span class="pse-k" style="grid-column:${g + 1};grid-row:1">${g < 3 ? g : g + 10}</span>`);
      for (let p = 1; p <= 6; p++) kopf.push(`<span class="pse-k" style="grid-column:1;grid-row:${p + 1}">${p}</span>`);
      netz.innerHTML = kopf.join('') + ELEMENTE.filter((e) => e.periode <= 6 && (e.hauptgruppe)).map((e) => zelle(e, e.hauptgruppe + 1, e.periode + 1)).join('');
    } else {
      for (let g = 1; g <= 18; g++) kopf.push(`<span class="pse-k" style="grid-column:${g + 1};grid-row:1">${g}</span>`);
      for (let p = 1; p <= 7; p++) kopf.push(`<span class="pse-k" style="grid-column:1;grid-row:${p + 1}">${p}</span>`);
      kopf.push('<span class="pse-platz" style="grid-column:4;grid-row:7">57–71</span><span class="pse-platz" style="grid-column:4;grid-row:8">89–103</span>');
      netz.innerHTML = kopf.join('') + ELEMENTE.map((e) => (e.gruppe ? zelle(e, e.gruppe + 1, e.periode + 1) : zelle(e, e.z - (e.periode === 6 ? 57 : 89) + 4, e.periode + 4))).join('');
    }
    $('.pse-legende', el).innerHTML = (farbeNach === 'art' ? [['a-m', 'Metall'], ['a-h', 'Halbmetall'], ['a-n', 'Nichtmetall']] : [['z-f', 'fest'], ['z-l', 'flüssig'], ['z-g', 'gasförmig'], ...(art === 'voll' ? [['z-u', 'unbekannt']] : [])]).map(([k, t]) => `<span><i class="${k}"></i>${t}</span>`).join('');
  };
  const info = () => {
    const e = aktiv, s = schalen(e.z);
    const zeilen = [['Atommasse', `${zahl(e.masse, e.masse < 100 && !e.radioaktiv ? 2 : e.radioaktiv ? 0 : 1)} u`], ['Protonen', e.z], ['Periode', e.periode],
      [e.gruppe ? 'Gruppe' : 'Reihe', e.hauptgruppe ? `${e.gruppe}${GRUPPE[e.hauptgruppe] && e.symbol !== 'H' ? ` (${GRUPPE[e.hauptgruppe]})` : ` (Hauptgruppe ${ROEM[e.hauptgruppe]})`}` : e.gruppe ? `${e.gruppe} (Nebengruppe)` : e.periode === 6 ? 'Lanthanoide' : 'Actinoide'],
      ['Bei 20 °C', zustand(e)], e.schmelz != null && ['Schmelztemperatur', `${zahl(e.schmelz)} °C`], e.siede != null && ['Siedetemperatur', `${zahl(e.siede)} °C`],
      e.dichte != null && ['Dichte', e.dichte < .02 ? `${zahl(e.dichte * 1000, 2)} g/l` : `${zahl(e.dichte, 2)} g/cm³`], e.en != null && ['Elektronegativität', zahl(e.en, 1)]].filter(Boolean);
    $('.pse-info', el).innerHTML = `<div class="pse-kopf"><span class="pse-gross ${klasse(e)}"><i>${e.z}</i><b>${e.symbol}</b></span><div><h3>${e.name}</h3><p>${ART[e.art]}${e.radioaktiv ? ', radioaktiv' : ''}</p></div></div>
      <dl>${zeilen.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${s ? `<div class="pse-schalen">${schalenBild(e.z)}</div>` : ''}`;
  };
  const klick = (ev) => { const b = ev.target.closest('[data-z]'); if (!b) return; aktiv = ELEMENTE[b.dataset.z - 1]; $$('.pse-e', netz).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); info(); };
  netz.addEventListener('click', klick);
  malen(); info();
  return binde(el, { seg: { ansicht: (v) => { art = v; if (v === 'kurz' && (!aktiv.hauptgruppe || aktiv.periode > 6)) { aktiv = ELEMENTE[10]; info(); } malen(); }, farbe: (v) => { farbeNach = v; malen(); info(); } } });
}
