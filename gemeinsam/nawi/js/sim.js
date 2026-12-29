// Baukasten für Simulationen auf Canvas: Regler, Schalter, Ziehen, Anzeige, Ablauf.
//   import { sim } from '../../gemeinsam/nawi/js/sim.js';
//   export default (el) => sim(el, {
//     hoehe: 300,                              // Höhe in px (oder Funktion der Breite)
//     regler: [{ id: 'v', name: 'Geschwindigkeit', min: 0, max: 30, schritt: 1, wert: 10, einheit: 'm/s' }],
//     schalter: [{ id: 'pfeile', name: 'Kräfte zeigen', wert: true }],
//     wahl: [{ id: 'stoff', name: 'Stoff', werte: { eisen: 'Eisen', holz: 'Holz' }, wert: 'eisen' }],
//     lauf: true,                              // Zeit läuft (Start/Pause, Zurück); s.t = Sekunden
//     start: (s) => { s.x = 0; },              // Anfangszustand, auch bei „Von vorn“
//     schritt: (s, dt) => { s.x += s.v * dt; },
//     zeichne: (c, s) => { … },                // c: ctx-Helfer (siehe unten), s: alle Werte + s.t
//     zieh: (s, x, y, art) => { … },           // Finger/Maus auf der Fläche, art: 'an' | 'zieh' | 'ab'
//     Regler sperren oder setzen: s.regler('v', { wert: 5, aus: true })  (aus: gesperrt)
//     anzeige: (s) => [['Weg', '12 m']],       // Messwerte unter dem Bild
//   });
import { de, icon, txt, $, $$ } from './kern.js';

const FARBEN = { text: '--text', grau: '--grau', linie: '--linie-stark', fein: '--linie', karte: '--flaeche', grund: '--hell', blau: '--z-blau', rot: '--z-rot', gruen: '--z-gruen', gelb: '--z-gelb', orange: '--z-orange', violett: '--z-violett', tuerkis: '--z-tuerkis', braun: '--z-braun', himmel: '--z-himmel', wasser: '--z-wasser', licht: '--z-licht', nacht: '--z-nacht', metall: '--z-metall' };

export function sim(el, plan) {
  const s = { t: 0, ...(plan.werte || {}) };
  for (const l of [plan.regler, plan.schalter, plan.wahl]) for (const r of l || []) s[r.id] = r.wert;
  const box = document.createElement('div'); box.className = 'sim';
  box.innerHTML = `<canvas role="img" aria-label="${plan.alt || 'Simulation'}"></canvas>
    <div class="sim-werte" aria-live="off"></div>
    <div class="sim-leiste">
      ${plan.lauf ? `<div class="sim-lauf"><button type="button" class="knopf haupt" data-s="play">${icon('play')}<span>Start</span></button><button type="button" class="knopf leise" data-s="neu">${icon('nochmal')}<span>Von vorn</span></button></div>` : ''}
      ${(plan.wahl || []).map((w) => `<div class="sim-wahl" role="radiogroup" aria-label="${w.name}"><span>${txt(w.name)}</span><div>${Object.entries(w.werte).map(([k, n]) => `<button type="button" role="radio" data-w="${w.id}" data-k="${k}">${txt(n)}</button>`).join('')}</div></div>`).join('')}
      ${(plan.regler || []).map((r) => `<label class="sim-regler"><span>${txt(r.name)}<b data-z="${r.id}"></b></span><input type="range" data-r="${r.id}" min="${r.min}" max="${r.max}" step="${r.schritt || 1}" value="${r.wert}"></label>`).join('')}
      ${(plan.schalter || []).map((k) => `<label class="sim-schalter"><input type="checkbox" data-h="${k.id}"${k.wert ? ' checked' : ''}><span>${txt(k.name)}</span></label>`).join('')}
      <button type="button" class="sim-gross" data-s="gross" aria-label="Vollbild" title="Vollbild">${icon('gross')}</button>
    </div>`;
  el.append(box);
  const cv = $('canvas', box), ctx = cv.getContext('2d'), F = {};
  let B = 0, H = 0, voll = false, mal = 1, laeuft = false, uhr = 0, vorher = 0, weg = false;
  const farben = () => { const st = getComputedStyle(document.documentElement); for (const [k, v] of Object.entries(FARBEN)) F[k] = st.getPropertyValue(v).trim() || '#888'; F.fach = st.getPropertyValue('--fach').trim(); };

  // Zeichenhilfen. Farben: c.F.blau … (passen sich dem dunklen Design an)
  const c = {
    ctx, F, get b() { return B; }, get h() { return H; },
    linie(x1, y1, x2, y2, farbe = F.text, dicke = 2, strich = null) { ctx.save(); ctx.strokeStyle = farbe; ctx.lineWidth = dicke; ctx.lineCap = 'round'; if (strich) ctx.setLineDash(strich); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); },
    zug(p, farbe = F.text, dicke = 2, { zu = false, fuell = null, strich = null } = {}) { if (p.length < 2) return; ctx.save(); ctx.lineJoin = ctx.lineCap = 'round'; if (strich) ctx.setLineDash(strich); ctx.beginPath(); p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (zu) ctx.closePath(); if (fuell) { ctx.fillStyle = fuell; ctx.fill(); } if (dicke) { ctx.strokeStyle = farbe; ctx.lineWidth = dicke; ctx.stroke(); } ctx.restore(); },
    kreis(x, y, r, fuell = F.blau, rand = null, dicke = 2) { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, 7); if (fuell) { ctx.fillStyle = fuell; ctx.fill(); } if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = dicke; ctx.stroke(); } },
    kasten(x, y, b, h, fuell = F.grund, { r = 0, rand = null, dicke = 2 } = {}) { ctx.beginPath(); ctx.roundRect(x, y, b, h, r); if (fuell) { ctx.fillStyle = fuell; ctx.fill(); } if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = dicke; ctx.stroke(); } },
    // Pfeil von (x1|y1) nach (x2|y2), z. B. für Kräfte; name steht an der Spitze
    pfeil(x1, y1, x2, y2, farbe = F.rot, { dicke = 3.5, name = '', seite = 1 } = {}) {
      const l = Math.hypot(x2 - x1, y2 - y1); if (l < 1) return; const a = Math.atan2(y2 - y1, x2 - x1), k = Math.min(12, l * 0.6);
      c.linie(x1, y1, x2 - Math.cos(a) * k * 0.7, y2 - Math.sin(a) * k * 0.7, farbe, dicke);
      c.zug([[x2, y2], [x2 - k * Math.cos(a - 0.45), y2 - k * Math.sin(a - 0.45)], [x2 - k * Math.cos(a + 0.45), y2 - k * Math.sin(a + 0.45)]], farbe, 0, { zu: true, fuell: farbe });
      if (name) c.text(name, x2 + Math.cos(a) * 12 + Math.abs(Math.sin(a)) * 12 * seite, y2 + Math.sin(a) * 12, { farbe, fett: true, aus: Math.abs(Math.sin(a)) > 0.7 ? (seite > 0 ? 'left' : 'right') : Math.cos(a) > 0 ? 'left' : 'right' });
    },
    text(t, x, y, { farbe = F.text, gr = 13, fett = false, aus = 'center', grund = false } = {}) { ctx.font = `${fett ? 700 : 550} ${gr}px Inter, system-ui, sans-serif`; ctx.textAlign = aus; ctx.textBaseline = 'middle'; if (grund) { const w = ctx.measureText(t).width, x0 = aus === 'center' ? x - w / 2 : aus === 'right' ? x - w : x; ctx.fillStyle = F.karte; ctx.globalAlpha = 0.85; ctx.fillRect(x0 - 4, y - gr * 0.75, w + 8, gr * 1.5); ctx.globalAlpha = 1; } ctx.fillStyle = farbe; ctx.fillText(t, x, y); },
    // Diagramm mit Achsen; gibt Umrechnung { x(), y() } zurück. kurven: [{ p: [[x, y], …], farbe }]
    diagramm({ x, y, b, h, xMax, yMax, xMin = 0, yMin = 0, xName = '', yName = '', kurven = [], punkte = [] }) {
      const X = (v) => x + ((v - xMin) / (xMax - xMin)) * b, Y = (v) => y + h - ((v - yMin) / (yMax - yMin)) * h;
      const sch = (sp, n) => { const r = sp / n, e = 10 ** Math.floor(Math.log10(r)); return [1, 2, 5, 10].map((q) => q * e).find((q) => q >= r) || r; };
      const dx = sch(xMax - xMin, Math.max(3, b / 60)), dy = sch(yMax - yMin, Math.max(2, h / 38));
      for (let v = Math.ceil(xMin / dx) * dx; v <= xMax + 1e-9; v += dx) { c.linie(X(v), y, X(v), y + h, F.fein, 1); c.text(de(v), X(v), y + h + 12, { gr: 11, farbe: F.grau }); }
      for (let v = Math.ceil(yMin / dy) * dy; v <= yMax + 1e-9; v += dy) { c.linie(x, Y(v), x + b, Y(v), F.fein, 1); if (Math.abs(v) > 1e-9) c.text(de(v), X(Math.max(0, xMin)) - 6, Y(v), { gr: 11, farbe: F.grau, aus: 'right' }); }
      c.linie(x, Y(Math.max(0, yMin)), x + b + 6, Y(Math.max(0, yMin)), F.grau, 1.5); c.linie(X(Math.max(0, xMin)), y + h, X(Math.max(0, xMin)), y - 6, F.grau, 1.5);
      if (xName) c.text(xName, x + b, y + h + 27, { gr: 12, farbe: F.grau, aus: 'right' }); if (yName) c.text(yName, x - 4, y - 14, { gr: 12, farbe: F.grau, aus: 'left' });
      ctx.save(); ctx.beginPath(); ctx.rect(x - 2, y - 2, b + 4, h + 4); ctx.clip(); for (const k of kurven) c.zug(k.p.map(([a, q]) => [X(a), Y(q)]), k.farbe || F.blau, k.dicke || 2.5, { strich: k.strich }); ctx.restore();
      for (const q of punkte) c.kreis(X(q.x), Y(q.y), q.r || 5, q.farbe || F.rot);
      return { x: X, y: Y };
    },
  };
  function zeichne() {
    if (weg || !B) return;
    ctx.clearRect(0, 0, B, H); ctx.save(); plan.zeichne(c, s); ctx.restore();
    if (plan.anzeige) $('.sim-werte', box).innerHTML = plan.anzeige(s).map(([n, w]) => `<span>${txt(n)}<b>${txt(w)}</b></span>`).join('');
  }
  const zahlen = () => { for (const r of plan.regler || []) $(`[data-z="${r.id}"]`, box).innerHTML = r.text ? txt(r.text(s[r.id])) : `${de(s[r.id])}${r.einheit ? ` ${txt(r.einheit)}` : ''}`; for (const k of $$('[data-w]', box)) { const an = s[k.dataset.w] === k.dataset.k; k.classList.toggle('an', an); k.setAttribute('aria-checked', an); } };
  const knopf = () => { const k = $('[data-s="play"]', box); if (k) k.innerHTML = laeuft ? `${icon('pause')}<span>Pause</span>` : `${icon('play')}<span>${s.t > 0 ? 'Weiter' : 'Start'}</span>`; };
  function takt(z) {
    if (!laeuft || weg) return;
    if (!box.isConnected) { weg = true; return; }
    const dt = Math.min(0.05, (z - vorher) / 1000 || 0) * (plan.tempo || 1); vorher = z;
    if (sichtbar) { s.t += dt; if (plan.schritt?.(s, dt) === 'halt') { laeuft = false; knopf(); } zeichne(); }
    uhr = requestAnimationFrame(takt);
  }
  const an = () => { if (laeuft) return; laeuft = true; vorher = performance.now(); knopf(); uhr = requestAnimationFrame(takt); };
  const halt = () => { laeuft = false; cancelAnimationFrame(uhr); knopf(); };
  const neu = () => { s.t = 0; plan.start?.(s); s.fertig = false; knopf(); zeichne(); };
  // Vollbild: gleiche Zeichnung, nur größer. Esc oder der Knopf beendet es
  const gross = (x) => { voll = x; box.classList.toggle('sim-voll', x); document.documentElement.classList.toggle('sim-offen', x); const k = $('[data-s="gross"]', box); k.innerHTML = icon(x ? 'zu' : 'gross'); k.title = x ? 'Vollbild beenden' : 'Vollbild'; k.setAttribute('aria-label', k.title); if (!x) { cv.style.width = ''; cv.style.height = ''; box.scrollIntoView({ block: 'nearest' }); } mass(); };
  const esc = (e) => { if (voll && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); gross(false); } }, fenster = () => voll && mass();
  addEventListener('keydown', esc, true); addEventListener('resize', fenster);
  s.halt = halt; s.los = an;
  s.regler = (id, { wert, aus } = {}) => { const e = $(`[data-r="${id}"]`, box); if (wert !== undefined) { s[id] = wert; e.value = wert; } if (aus !== undefined) e.disabled = aus; zahlen(); };
  box.addEventListener('input', (e) => {
    const r = e.target.dataset.r, h = e.target.dataset.h; if (!r && !h) return;
    if (r) s[r] = +e.target.value; else s[h] = e.target.checked;
    plan.geaendert?.(s, r || h); zahlen(); zeichne();
  });
  box.addEventListener('click', (e) => {
    const k = e.target.closest('[data-s]'), w = e.target.closest('[data-w]');
    if (k?.dataset.s === 'play') { if (laeuft) halt(); else { if (s.fertig) neu(); an(); } }
    if (k?.dataset.s === 'neu') { halt(); neu(); }
    if (k?.dataset.s === 'gross') gross(!voll);
    if (w) { s[w.dataset.w] = w.dataset.k; plan.geaendert?.(s, w.dataset.w); zahlen(); zeichne(); }
  });
  if (plan.zieh) {
    cv.style.touchAction = plan.ziehAchse === 'x' ? 'pan-y' : 'none'; cv.style.cursor = 'grab'; let zieht = false;
    const wo = (e, art) => { const r = cv.getBoundingClientRect(); plan.zieh(s, (e.clientX - r.left) / mal, (e.clientY - r.top) / mal, art, c); for (const g of plan.regler || []) $(`[data-r="${g.id}"]`, box).value = s[g.id]; zahlen(); zeichne(); };
    cv.addEventListener('pointerdown', (e) => { zieht = true; cv.setPointerCapture(e.pointerId); wo(e, 'an'); });
    cv.addEventListener('pointermove', (e) => { if (zieht) wo(e, 'zieh'); });
    for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, (e) => { if (zieht) { zieht = false; wo(e, 'ab'); } });
  }
  function mass() {
    const quer = innerWidth > 900 && innerWidth > innerHeight, platz = voll ? innerWidth - (quer ? 340 : 0) : 0;
    const b = voll ? Math.min(760, platz) : Math.round(cv.clientWidth); if (!b) return;
    const h = typeof plan.hoehe === 'function' ? Math.round(plan.hoehe(b)) : plan.hoehe || 300;
    mal = voll ? Math.max(1, Math.min(platz / b, (quer ? innerHeight : innerHeight * 0.62) / h)) : 1;
    const d = Math.min(2.5, devicePixelRatio || 1) * mal; if (b === B && h === H && cv.width === Math.round(b * d) && !voll) return;
    B = b; H = h; if (voll) cv.style.width = `${b * mal}px`; cv.style.height = `${h * mal}px`; cv.width = Math.round(b * d); cv.height = Math.round(h * d); ctx.setTransform(d, 0, 0, d, 0, 0); if (!s._da) { s._da = true; plan.start?.(s); } zeichne();
  }
  let sichtbar = true;
  const ro = new ResizeObserver(() => voll || mass()), io = new IntersectionObserver((l) => { sichtbar = l.at(-1).isIntersecting; }); ro.observe(cv); io.observe(cv);
  const hell = () => { farben(); zeichne(); }; document.addEventListener('gs-darstellung', hell);
  farben(); zahlen(); mass(); document.fonts?.ready.then(zeichne);
  if (plan.lauf === 'gleich' && !matchMedia('(prefers-reduced-motion: reduce)').matches) an();
  return () => { weg = true; halt(); document.documentElement.classList.remove('sim-offen'); removeEventListener('keydown', esc, true); removeEventListener('resize', fenster); ro.disconnect(); io.disconnect(); document.removeEventListener('gs-darstellung', hell); box.remove(); };
}
