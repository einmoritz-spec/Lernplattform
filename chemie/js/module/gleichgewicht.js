// Dynamisches Gleichgewicht A ⇌ B: 120 Teilchen wandeln sich zufällig um, die Kurve läuft mit
import { $, regler, binde, setzeAus, schleife, leinwand, cssFarbe, zahl } from './hilfen.js';
const FA = '#2f6fd6', FB = '#e08a1e';
export function zeige(el) {
  let k1 = 30, k2 = 15, p, kurve, zeit;
  el.innerHTML = `<div class="cm cm-ggw"><div class="cm-zwei"><canvas data-c="t" role="img" aria-label="Teilchen A und B"></canvas><canvas data-c="k" role="img" aria-label="Anzahl der Teilchen im Lauf der Zeit"></canvas></div><p class="cm-satz" aria-live="off"></p>
    <div class="cm-steuer">${regler('k1', { min: 0, max: 60, wert: k1, name: 'Hinreaktion' })}${regler('k2', { min: 0, max: 60, wert: k2, name: 'Rückreaktion' })}</div><div class="cm-steuer"><button type="button" class="cm-knopf" data-k="neu">Neu starten</button><button type="button" class="cm-knopf leise" data-k="a">40 Teilchen A dazugeben</button></div></div>`;
  const T = leinwand($('[data-c="t"]', el), 210), K = leinwand($('[data-c="k"]', el), 210);
  const neuA = (n) => Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), w: Math.random() * 7, b: false, z: 0 }));
  const start = () => { p = neuA(120); kurve = []; zeit = 0; }; start();
  let letzte = 0;
  const stopp = schleife(el, (dt, t) => {
    zeit += dt;
    let hin = 0, her = 0;
    for (const q of p) {
      if (!q.b && Math.random() < k1 / 100 * dt) { q.b = true; q.z = 1; hin++; } else if (q.b && Math.random() < k2 / 100 * dt) { q.b = false; q.z = 1; her++; }
      q.z = Math.max(0, q.z - dt * 2); q.w += (Math.random() - .5) * .5; q.x += Math.cos(q.w) * dt * .16; q.y += Math.sin(q.w) * dt * .24;
      if (q.x < 0 || q.x > 1) { q.x = Math.min(1, Math.max(0, q.x)); q.w = Math.PI - q.w; } if (q.y < 0 || q.y > 1) { q.y = Math.min(1, Math.max(0, q.y)); q.w = -q.w; }
    }
    const c = T.ctx; c.clearRect(0, 0, T.b, T.h);
    for (const q of p) { const x = 9 + q.x * (T.b - 18), y = 9 + q.y * (T.h - 18); c.fillStyle = q.b ? FB : FA; if (q.z) { c.globalAlpha = q.z * .35; c.beginPath(); c.arc(x, y, 5.5 + 9 * q.z, 0, 7); c.fill(); c.globalAlpha = 1; } c.beginPath(); c.arc(x, y, 5.5, 0, 7); c.fill(); }
    const nb = p.filter((q) => q.b).length, na = p.length - nb;
    if (zeit - (kurve.at(-1)?.[0] ?? -1) > .12) kurve.push([zeit, na, nb]);
    const k = K.ctx, ende = Math.max(20, zeit), von = Math.max(0, zeit - 60), max = Math.max(120, p.length), X = (z) => 26 + (z - von) / (ende - von) * (K.b - 32), Y = (n) => K.h - 22 - n / max * (K.h - 34);
    k.clearRect(0, 0, K.b, K.h); k.strokeStyle = cssFarbe(el, '--linie-stark', '#d4dae3'); k.lineWidth = 1.5; k.beginPath(); k.moveTo(26, 6); k.lineTo(26, K.h - 22); k.lineTo(K.b - 4, K.h - 22); k.stroke();
    k.fillStyle = cssFarbe(el, '--grau', '#64748b'); k.font = '600 12px Inter, system-ui, sans-serif'; k.textAlign = 'right'; k.fillText('Zeit', K.b - 4, K.h - 6); k.textAlign = 'left'; k.fillText('Anzahl', 32, 14);
    const sicht = kurve.filter((x) => x[0] >= von);
    for (const [s, f] of [[1, FA], [2, FB]]) { k.strokeStyle = f; k.lineWidth = 2.4; k.beginPath(); sicht.forEach((x, i) => k[i ? 'lineTo' : 'moveTo'](X(x[0]), Y(x[s]))); k.stroke(); }
    if (t - letzte > .4) { letzte = t; $('.cm-satz', el).innerHTML = `<b style="color:${FA}">A: ${na}</b> <b style="color:${FB}">B: ${nb}</b> ${k1 && k2 ? `Das Verhältnis B zu A pendelt sich bei etwa ${zahl(k1 / k2, 1)} ein. Die Teilchen wandeln sich weiter um, nur gleich oft in beide Richtungen.` : 'Ohne Hin- und Rückreaktion gibt es kein Gleichgewicht.'}`; }
  });
  const klick = (e) => { const b = e.target.closest('[data-k]'); if (!b) return; if (b.dataset.k === 'neu') start(); else if (p.length < 240) p.push(...neuA(40)); };
  el.addEventListener('click', klick);
  const w = (v) => (v ? (v < 21 ? 'langsam' : v < 41 ? 'mittel' : 'schnell') : 'aus');
  setzeAus(el, 'k1', w(k1)); setzeAus(el, 'k2', w(k2));
  const weg = binde(el, { reg: { k1: (v) => { k1 = v; setzeAus(el, 'k1', w(v)); }, k2: (v) => { k2 = v; setzeAus(el, 'k2', w(v)); } } });
  return () => { stopp(); weg(); T.weg(); K.weg(); el.removeEventListener('click', klick); };
}
