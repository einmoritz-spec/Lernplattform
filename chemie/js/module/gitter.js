// Was passiert, wenn man auf Metall, Legierung und Salz drückt? Schichten verschieben, dazu Leitfähigkeit
import { $, segment, regler, binde, schleife, leinwand, kugel, cssFarbe, setzeAus } from './hilfen.js';

const TEXT = {
  metall: ['Metall: Atomrümpfe in einem gemeinsamen Elektronengas', 'Die Schichten gleiten. Die beweglichen Elektronen halten sie auch in der neuen Lage zusammen. Metalle sind verformbar.'],
  legierung: ['Legierung: größere Fremdatome zwischen den Atomrümpfen', 'Die größeren Atome verhaken die Schichten. Sie lassen sich schwerer verschieben. Legierungen sind meist härter als das reine Metall.'],
  salz: ['Salz: Kationen und Anionen im Wechsel', 'Gleich geladene Ionen liegen jetzt voreinander und stoßen sich ab. Der Kristall bricht. Salze sind spröde.'],
};
export function zeige(el, { art = 'metall', arten = ['metall', 'legierung', 'salz'] } = {}) {
  let kraft = 0, strom = false, versatz = 0, spalt = 0;
  el.innerHTML = `<div class="cm cm-gitter">${arten.length > 1 ? `<div class="cm-steuer">${segment('art', arten.map((a) => [a, { metall: 'Metall', legierung: 'Legierung', salz: 'Salz' }[a]]), art, 'Stoff')}</div>` : ''}
    <canvas role="img" aria-label="Gittermodell"></canvas><p class="cm-satz" aria-live="polite"></p>
    <div class="cm-steuer">${regler('kraft', { min: 0, max: 100, wert: 0, name: 'Kraft auf die oberen Schichten' })}<button type="button" class="cm-knopf leise" data-strom aria-pressed="false">Spannung anlegen</button></div></div>`;
  const L = leinwand($('canvas', el), (b) => Math.min(270, Math.max(220, b * .46)));
  let e = [];
  const D = () => Math.min(44, L.b / 11), sp = 7, ze = 4;
  const elektronen = () => { e = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), w: Math.random() * 7 })); };
  elektronen();
  const text = () => {
    const stark = art === 'salz' ? 45 : art === 'legierung' ? 80 : 20;
    $('.cm-satz', el).textContent = strom ? (art === 'salz' ? 'Die Ionen sitzen fest auf ihren Plätzen. Festes Salz leitet nicht, erst die Schmelze oder die Lösung.' : 'Die Elektronen wandern zum Pluspol. Metalle leiten den elektrischen Strom.') : kraft >= stark ? TEXT[art][1] : `${TEXT[art][0]}.`;
    setzeAus(el, 'kraft', kraft ? (kraft < 34 ? 'gering' : kraft < 67 ? 'mittel' : 'groß') : 'keine');
    const k = $('[data-strom]', el); k.setAttribute('aria-pressed', String(strom)); k.textContent = strom ? 'Spannung ausschalten' : 'Spannung anlegen';
  };
  const stopp = schleife(el, (dt, t) => {
    const c = L.ctx, d = D(), k = kraft / 100;
    const zielV = art === 'metall' ? Math.round(k * 2.4) : art === 'legierung' ? (k > .8 ? .35 : k * .1) : Math.min(1, k * 2.2) >= .99 ? 1 : k * .3;
    const zielS = art === 'salz' && k >= .45 ? .75 : 0;
    versatz += (zielV - versatz) * Math.min(1, dt * 5); spalt += (zielS - spalt) * Math.min(1, dt * 6);
    c.clearRect(0, 0, L.b, L.h);
    const x0 = L.b / 2 - (sp - 1) * d / 2 - d * .5, y0 = L.h / 2 - (ze - 1) * d / 2, wackel = (i, j) => Math.sin(t * 9 + i * 2.1 + j * 3.7) * .7;
    if (art !== 'salz') {
      c.fillStyle = 'color-mix(in srgb, #38bdf8 14%, transparent)'; c.beginPath(); c.roundRect(x0 - d * .62, y0 - d * .62, (sp - 1) * d + d * (1.24 + Math.max(0, versatz) + .5), (ze - 1) * d + d * 1.24, 14); c.fill();
    }
    for (let j = 0; j < ze; j++) for (let i = 0; i < sp; i++) {
      const oben = j < 2, x = x0 + i * d + (art !== 'salz' && j % 2 ? d * .5 : 0) + (oben ? versatz * d : 0) + wackel(i, j), y = y0 + j * d * (art === 'salz' ? 1 : .92) - (oben ? spalt * d : 0) + wackel(j, i);
      if (art === 'salz') { const plus = (i + j) % 2 === 0; kugel(c, x, y, plus ? d * .3 : d * .5, plus ? '#9a6ad6' : '#37a84c', plus ? '+' : '−'); }
      else if (art === 'legierung' && [[2, 1], [5, 2], [1, 3], [4, 0]].some(([a, b]) => a === i && b === j)) kugel(c, x, y, d * .52, '#7d8bb0', '+');
      else kugel(c, x, y, d * .42, '#c9763a', '+');
    }
    if (art !== 'salz') {
      const bw = (sp - 1) * d + d * 1.4 + Math.max(0, versatz) * d, bh = (ze - 1) * d + d;
      c.fillStyle = cssFarbe(el, '--blau', '#2563eb');
      for (const q of e) {
        q.w += (Math.random() - .5) * 1.4; q.x += Math.cos(q.w) * dt * .22 + (strom ? dt * .24 : 0); q.y += Math.sin(q.w) * dt * .4;
        if (q.x > 1) { if (strom) q.x = 0; else { q.x = 1; q.w = Math.PI - q.w; } } if (q.x < 0) { q.x = 0; q.w = Math.PI - q.w; } if (q.y > 1 || q.y < 0) { q.y = Math.min(1, Math.max(0, q.y)); q.w = -q.w; }
        c.beginPath(); c.arc(x0 - d * .5 + q.x * bw, y0 - d * .5 + q.y * bh, 3.2, 0, 7); c.fill();
      }
    }
    if (strom) { c.font = '700 20px Inter, system-ui, sans-serif'; c.textAlign = 'center'; c.fillStyle = cssFarbe(el, '--grau', '#64748b'); c.fillText('−', 14, L.h / 2 + 6); c.fillText('+', L.b - 14, L.h / 2 + 6); }
  });
  const klick = (ev) => { if (ev.target.closest('[data-strom]')) { strom = !strom; text(); } };
  el.addEventListener('click', klick); text();
  const weg = binde(el, { seg: { art: (v) => { art = v; versatz = 0; spalt = 0; kraft = 0; $('[data-r="kraft"]', el).value = 0; text(); } }, reg: { kraft: (v) => { kraft = v; text(); } } });
  return () => { stopp(); weg(); L.weg(); el.removeEventListener('click', klick); };
}
