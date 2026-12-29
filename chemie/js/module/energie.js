// Energiediagramm: exotherm oder endotherm, mit und ohne Katalysator
import { $, segment, binde } from './hilfen.js';

export function zeige(el, { art = 'exo', kat = true, groesse = 'ΔH' } = {}) {
  let mitKat = false;
  el.innerHTML = `<div class="cm cm-energie"><div class="cm-steuer">${segment('art', [['exo', 'Exotherm'], ['endo', 'Endotherm']], art, 'Reaktion')}${kat ? segment('kat', [['', 'Ohne Katalysator'], ['1', 'Mit Katalysator']], '', 'Katalysator') : ''}</div><div class="cm-bild"></div><p class="cm-satz" aria-live="polite"></p></div>`;
  const malen = () => {
    const a = art === 'exo' ? 130 : 200, b = art === 'exo' ? 210 : 110, g = art === 'exo' ? 45 : 35, gk = art === 'exo' ? 95 : 80;
    const kurve = (h) => `M70 ${a}H150C190 ${a} 200 ${h} 235 ${h}S280 ${b} 320 ${b}H410`;
    const h = mitKat ? gk : g;
    $('.cm-bild', el).innerHTML = `<svg class="dia" viewBox="0 0 440 270" role="img" aria-label="Energiediagramm einer ${art === 'exo' ? 'exothermen' : 'endothermen'} Reaktion">
      <path class="achse" d="M50 14V240H424M44 22l6-9 6 9M416 234l9 6-9 6"/><text x="58" y="20">Energie</text><text x="424" y="260" text-anchor="end">Reaktionsverlauf</text>
      ${mitKat ? `<path class="kurve blass" d="${kurve(g)}"/>` : ''}<path class="kurve" d="${kurve(h)}"/>
      <text x="110" y="${a + 20}" text-anchor="middle">Ausgangsstoffe</text><text x="365" y="${art === 'exo' ? b + 20 : b - 10}" text-anchor="middle">Reaktionsprodukte</text>
      <path class="mass" d="M150 ${a}H238M235 ${a - 3}V${h + 4}"/><text class="stark" x="229" y="${(a + h) / 2 + 6}" text-anchor="end">E<tspan font-size="9" dy="3">A</tspan></text>
      <path class="mass zwei" d="M${art === 'exo' ? 340 : 150} ${a}H${art === 'exo' ? 410 : 400}M395 ${a}V${b}"/><text class="stark" x="389" y="${(a + b) / 2 + 5}" text-anchor="end">${groesse} ${art === 'exo' ? '&lt;' : '&gt;'} 0</text></svg>`;
    $('.cm-satz', el).textContent = mitKat ? 'Der Katalysator öffnet einen Weg mit kleinerer Aktivierungsenergie. Die Energie von Ausgangsstoffen und Produkten bleibt gleich, also auch die Reaktionswärme.' : art === 'exo' ? 'Die Produkte sind energieärmer als die Ausgangsstoffe. Der Unterschied wird an die Umgebung abgegeben.' : 'Die Produkte sind energiereicher als die Ausgangsstoffe. Die Reaktion nimmt Energie aus der Umgebung auf.';
  };
  malen();
  return binde(el, { seg: { art: (v) => { art = v; malen(); }, kat: (v) => { mitKat = !!v; malen(); } } });
}
