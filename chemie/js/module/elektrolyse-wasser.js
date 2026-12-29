// Hofmannscher Zersetzungsapparat: Wasser wird zu Wasserstoff und Sauerstoff im Verhältnis 2 : 1
import { $, regler, binde, setzeAus, zahl, schleife, ruhig } from './hilfen.js';

export function zeige(el) {
  let v = 0, probe = '';
  el.innerHTML = `<div class="cm cm-hof"><div class="cm-zwei"><div class="cm-bild"></div><div class="cm-text"><dl><div><dt>Minuspol (Kathode)</dt><dd data-h></dd></div><div><dt>Pluspol (Anode)</dt><dd data-o></dd></div></dl><p aria-live="polite" data-p></p><div class="cm-steuer"><button type="button" class="cm-knopf leise" data-t="h">Knallgasprobe</button><button type="button" class="cm-knopf leise" data-t="o">Glimmspanprobe</button></div></div></div>
    <div class="cm-steuer">${regler('t', { min: 0, max: 20, schritt: .5, wert: 0, name: 'Zeit' })}</div></div>`;
  $('.cm-bild', el).innerHTML = `<svg viewBox="0 0 260 320" width="260" role="img" aria-label="Zwei Rohre mit Wasser, links sammelt sich doppelt so viel Gas wie rechts">
    <g class="hof-wasser"><rect x="50" y="40" width="34" height="220"/><rect x="176" y="40" width="34" height="220"/><rect x="84" y="196" width="92" height="20"/><rect x="122" y="90" width="16" height="110"/><path d="M104 60h52l-18 32h-16z"/></g>
    <rect class="hof-gas" data-g="h" x="50" y="40" width="34" height="0"/><rect class="hof-gas" data-g="o" x="176" y="40" width="34" height="0"/><g data-blasen></g>
    <g class="hof-glas"><path d="M50 262V40q0-8 8-10V14h18v16q8 2 8 10V196h38V92L98 48M138 92l24-44M138 92V196h38V40q0-8 8-10V14h18v16q8 2 8 10V262M84 262V216h92V262"/><path d="M52 22h30M178 22h30" stroke-width="5"/><path d="M50 262h34M176 262h34" stroke-width="7"/></g>
    ${[80, 120, 160].map((y, i) => `<path class="hof-strich" d="M50 ${y}h9M176 ${y}h9"/><text x="45" y="${y + 4}" text-anchor="end">${(i + 1) * 10}</text>`).join('')}
    <path class="hof-draht" d="M67 236v66H100M193 236v66H160"/><rect class="hof-platte" x="63" y="222" width="8" height="26"/><rect class="hof-platte" x="189" y="222" width="8" height="26"/><text class="pol" x="112" y="308">−</text><text class="pol" x="140" y="308">+</text></svg>`;
  const malen = () => {
    const h = v * 2; // ml Wasserstoff
    $('[data-g="h"]', el).setAttribute('height', h * 4); $('[data-g="o"]', el).setAttribute('height', h * 2);
    $('[data-h]', el).textContent = `${zahl(h, 1)} ml Wasserstoff`; $('[data-o]', el).textContent = `${zahl(h / 2, 1)} ml Sauerstoff`;
    $('[data-p]', el).textContent = probe === 'h' ? 'Am Minuspol: Das Gas verbrennt mit einem Knall oder Pfeifen. Es ist Wasserstoff.' : probe === 'o' ? 'Am Pluspol: Der glimmende Span flammt auf. Es ist Sauerstoff.' : v ? 'Am Minuspol entsteht immer doppelt so viel Gas wie am Pluspol.' : 'Schiebe die Zeit weiter. Dem Wasser ist etwas Säure oder Natriumsulfat zugesetzt, damit es den Strom leitet.';
    setzeAus(el, 't', `${zahl(v, 1)} min`);
    el.querySelectorAll('[data-t]').forEach((b) => { b.disabled = v < 3; });
  };
  let blasen = [], letzte = 0;
  const stopp = ruhig() ? () => {} : schleife(el, (dt, t) => {
    if (v > 0 && v < 20 && t - letzte > .09) { letzte = t; const links = Math.random() < .67; blasen.push({ x: (links ? 58 : 184) + Math.random() * 18, y: 226, g: links ? v * 8 : v * 4, r: 1 + Math.random() * 1.6 }); }
    blasen = blasen.filter((b) => (b.y -= dt * 90) > 42 + b.g);
    $('[data-blasen]', el).innerHTML = blasen.map((b) => `<circle cx="${b.x}" cy="${b.y}" r="${b.r}" class="hof-blase"/>`).join('');
  });
  const klick = (e) => { const b = e.target.closest('[data-t]'); if (b) { probe = b.dataset.t; malen(); } };
  el.addEventListener('click', klick); malen();
  const weg = binde(el, { reg: { t: (x) => { v = x; probe = ''; malen(); } } });
  return () => { stopp(); weg(); el.removeEventListener('click', klick); };
}
