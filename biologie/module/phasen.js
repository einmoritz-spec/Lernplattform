// Mitose Schritt für Schritt: ein Bild je Phase statt einer langen Bilderreihe
import { BILDER } from '../bilder.js';
import { bildHtml } from '../../gemeinsam/nawi/js/bild.js';
const PH = [['Prophase', 'mitose-2', 'Die Chromosomen verkürzen sich und werden sichtbar. Die Kernhülle löst sich auf, der Spindelapparat entsteht.'], ['Metaphase', 'mitose-3', 'Die Chromosomen ordnen sich in der Mitte der Zelle an. Spindelfasern greifen am Centromer an.'], ['Anaphase', 'mitose-4', 'Die beiden Chromatiden jedes Chromosoms werden getrennt und zu den Polen gezogen.'], ['Telophase', 'mitose-5', 'Zwei neue Kernhüllen entstehen, die Chromosomen entfalten sich. Danach teilt sich das Zellplasma.']];
export default (el) => {
  let i = 0; const box = document.createElement('div'); box.className = 'sim'; el.append(box);
  const zeig = () => { const [n, b, t] = PH[i], { punkte, ...bild } = BILDER[b]; box.innerHTML = `<div class="sim-leiste"><div class="sim-wahl" role="radiogroup" aria-label="Phase"><span>Phase</span><div>${PH.map(([m], j) => `<button type="button" role="radio" data-p="${j}" aria-checked="${j === i}"${j === i ? ' class="an"' : ''}>${m}</button>`).join('')}</div></div></div><div style="padding:0 16px 16px">${bildHtml(bild)}<p><b>${i + 1}. ${n}:</b> ${t}</p><button type="button" class="knopf leise" data-w>${i < 3 ? 'Nächste Phase' : 'Von vorn'}</button></div>`; };
  box.onclick = (e) => { const p = e.target.closest('[data-p]'), w = e.target.closest('[data-w]'); if (!p && !w) return; i = p ? +p.dataset.p : (i + 1) % 4; zeig(); box.querySelector(p ? `[data-p="${i}"]` : '[data-w]').focus({ preventScroll: true }); };
  zeig(); return () => box.remove();
};
