// Diamant, Graphit, Fulleren und Nanoröhre zum Drehen (Kugel-Stab-Bild auf der Leinwand)
import { $, segment, binde, schleife, leinwand, cssFarbe, ruhig } from './hilfen.js';

const V = { len: (a) => Math.hypot(...a) };
function bindungen(p, d) { const b = []; for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) { const x = V.len([0, 1, 2].map((k) => p[i][k] - p[j][k])); if (x < d * 1.15) b.push([i, j]); } return b; }
const mitte = (p) => { const m = [0, 1, 2].map((k) => p.reduce((s, x) => s + x[k], 0) / p.length); return p.map((x) => x.map((v, k) => v - m[k])); };
function diamant() {
  const f = [[0, 0, 0], [0, 2, 2], [2, 0, 2], [2, 2, 0], [1, 1, 1], [1, 3, 3], [3, 1, 3], [3, 3, 1]], p = [];
  for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) for (const a of f) { const q = [a[0] + 4 * x, a[1] + 4 * y, a[2] + 4 * z]; if (q.every((v) => v <= 8)) p.push(q); }
  const d = Math.sqrt(3); let b = bindungen(p, d); const n = p.map((_, i) => b.filter((x) => x.includes(i)).length);
  const an = p.map((_, i) => n[i] > 1), nr = []; let k = 0; p.forEach((_, i) => { nr[i] = an[i] ? k++ : -1; });
  return { p: mitte(p.filter((_, i) => an[i])), b: b.filter((x) => x.every((i) => an[i])).map((x) => x.map((i) => nr[i])), z: 27 };
}
function wabe(nx, ny) { const p = []; const s = Math.sqrt(3); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (const [x, y] of [[0, 0], [1, 0], [1.5, s / 2], [2.5, s / 2]]) p.push([i * 3 + x, j * s + y, 0]); return p; }
function graphit() {
  const e = mitte(wabe(3, 4)); let p = [], b = [];
  for (let k = 0; k < 3; k++) { const t = e.map(([x, y]) => [x + (k % 2 ? 1 : 0), y, (k - 1) * 2.36]), n = p.length; p = p.concat(t); b = b.concat(bindungen(t, 1).map((x) => x.map((i) => i + n))); } // Schichtabstand 335 pm, Bindung 142 pm
  return { p, b, z: 28, schichten: true };
}
function fulleren() {
  const g = (1 + Math.sqrt(5)) / 2, p = [];
  for (const [a, b, c] of [[0, 1, 3 * g], [1, 2 + g, 2 * g], [g, 2, 2 * g + 1]]) for (const s of [[a, b, c], [b, c, a], [c, a, b]]) for (let v = 0; v < 8; v++) { const q = s.map((x, i) => (v >> i & 1 ? -x : x)); if (!p.some((r) => V.len(r.map((x, i) => x - q[i])) < .01)) p.push(q); }
  return { p, b: bindungen(p, 2), z: 24 };
}
function roehre() {
  const n = 8, s = Math.sqrt(3), R = n * s / (2 * Math.PI), p = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < n; j++) for (const [x, y] of [[0, 0], [1, 0], [1.5, s / 2], [2.5, s / 2]]) { const w = (j * s + y) / R; p.push([i * 3 + x, R * Math.cos(w), R * Math.sin(w)]); }
  return { p: mitte(p), b: bindungen(p, 1), z: 30 };
}
const MODELLE = {
  diamant: ['Diamant', diamant, 'Jedes Kohlenstoffatom ist mit vier anderen fest verbunden, in alle Richtungen des Raums. Das macht Diamant extrem hart. Alle Außenelektronen stecken in Bindungen, Diamant leitet deshalb den Strom nicht.'],
  graphit: ['Graphit', graphit, 'Jedes Atom hat nur drei Nachbarn. Das vierte Außenelektron ist in der Schicht beweglich, Graphit leitet den Strom. Zwischen den Schichten wirken nur schwache Kräfte. Sie gleiten leicht aneinander vorbei, darum schreibt ein Bleistift.'],
  fulleren: ['Fulleren', fulleren, '60 Atome bilden einen Käfig aus 12 Fünfecken und 20 Sechsecken, wie ein Fußball. Fullerene sind Moleküle und lösen sich in unpolaren Lösungsmitteln.'],
  roehre: ['Nanoröhre', roehre, 'Eine aufgerollte Graphitschicht mit wenigen Nanometern Durchmesser. Nanoröhren sind sehr zugfest und machen Kunststoffe stabiler oder leitfähig.'],
};
export function zeige(el, { start = 'diamant', arten = Object.keys(MODELLE) } = {}) {
  let m, wx = -.35, wy = .5, zieht = null, frei = true;
  el.innerHTML = `<div class="cm cm-kohle"><div class="cm-steuer">${segment('m', arten.map((k) => [k, MODELLE[k][0]]), start, 'Modell')}</div><canvas role="img" aria-label="Drehbares Gittermodell"></canvas><p class="cm-satz" aria-live="polite"></p></div>`;
  const c = $('canvas', el); c.style.cursor = 'grab'; c.style.touchAction = 'pan-y';
  const L = leinwand(c, (b) => Math.min(380, Math.max(280, b * .6)));
  const setze = (k) => { m = MODELLE[k][1](); $('.cm-satz', el).textContent = MODELLE[k][2]; wx = k === 'graphit' ? 1.25 : -.35; wy = .5; frei = true; };
  setze(start);
  const malen = (dt = 0) => {
    if (frei && !zieht && !ruhig()) wy += dt * .25;
    const x = L.ctx, max = Math.max(...m.p.map(V.len)), sk = Math.min(L.b * .46, L.h * .46) / max * 1.02, cy = Math.cos(wy), sy = Math.sin(wy), cx = Math.cos(wx), sx = Math.sin(wx);
    const q = m.p.map(([a, b, z]) => { const u = a * cy + z * sy, w = -a * sy + z * cy, v = b * cx - w * sx, t = b * sx + w * cx, f = 1 + t / max * .16; return [L.b / 2 + u * sk * f, L.h / 2 + v * sk * f, t / max]; });
    x.clearRect(0, 0, L.b, L.h);
    const hint = cssFarbe(el, '--flaeche', '#fff'), dunkel = '#475569', r0 = Math.min(9, sk * .3);
    const teile = m.b.map(([i, j]) => ({ t: (q[i][2] + q[j][2]) / 2 - .02, i, j })).concat(q.map((_, i) => ({ t: q[i][2], k: i }))).sort((a, b) => a.t - b.t);
    for (const e of teile) {
      const an = Math.round(38 + 62 * (e.t + 1) / 2);
      x.strokeStyle = x.fillStyle = `color-mix(in srgb, ${dunkel} ${an}%, ${hint})`;
      if (e.k == null) { x.lineWidth = r0 * .42; x.beginPath(); x.moveTo(q[e.i][0], q[e.i][1]); x.lineTo(q[e.j][0], q[e.j][1]); x.stroke(); }
      else { const [a, b] = q[e.k], r = r0 * (1 + e.t * .2); x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); x.fillStyle = `rgba(255,255,255,${.12 + .2 * (e.t + 1) / 2})`; x.beginPath(); x.arc(a - r * .3, b - r * .35, r * .35, 0, 7); x.fill(); }
    }
  };
  const ab = (e) => { zieht = [e.clientX, e.clientY]; frei = false; c.setPointerCapture(e.pointerId); c.style.cursor = 'grabbing'; }, zieh = (e) => { if (!zieht) return; wy -= (e.clientX - zieht[0]) * .009; wx += (e.clientY - zieht[1]) * .009; zieht = [e.clientX, e.clientY]; }, los = () => { zieht = null; c.style.cursor = 'grab'; };
  c.addEventListener('pointerdown', ab); c.addEventListener('pointermove', zieh); c.addEventListener('pointerup', los); c.addEventListener('pointercancel', los);
  const stopp = schleife(el, malen), weg = binde(el, { seg: { m: setze } });
  return () => { stopp(); weg(); L.weg(); };
}
