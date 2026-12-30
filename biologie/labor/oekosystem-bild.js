// Zeichnet die Wiese von oben: Gras, Teich, Felsen, Hasen und Füchse. Farben kommen aus den CSS-Variablen --oe-…
import { ZELLE, zufall } from './oekosystem-modell.js';

export const FARBNAMEN = ['wiese', 'wiese-gras', 'wiese-halm', 'schnee', 'schnee-gras', 'schnee-halm', 'dunkel', 'dunkel-gras', 'dunkel-halm', 'wasser', 'wasser-tief', 'ufer', 'fels', 'fels-hell', 'fels-dunkel', 'schatten', 'fell-dunkel', 'fell-mittel', 'fell-hell', 'fuchs', 'fuchs-dunkel', 'fuchs-hell', 'bluete', 'bluete2', 'ring'];
const rgb = (h) => { const n = parseInt(h.trim().slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const css = (c, a = 1) => `rgba(${c.map((v) => Math.round(v)).join(',')},${a})`;
const misch = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const flaeche = (b, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(b)); c.height = Math.max(1, Math.ceil(h)); return c; };

export function bild(el) {
  const C = {}; let m = 1, tier = 1, W = null, rasen, stein, karte, stufen, hasen = [], fuechse = [], blumen = [], halme = [], altBoden = '';
  const farben = () => { const st = getComputedStyle(el); for (const n of FARBNAMEN) C[n] = rgb(st.getPropertyValue('--oe-' + n) || '#888888'); altBoden = ''; tiere(); };
  const fell = (g) => (g < 0.5 ? misch(C['fell-dunkel'], C['fell-mittel'], g * 2) : misch(C['fell-mittel'], C['fell-hell'], g * 2 - 1));

  /* ---------- Tiere als fertige Bildchen, Blick nach rechts ---------- */
  const el2 = (x, a, b, u, v, w = 0) => { x.beginPath(); x.ellipse(a, b, u, v, w, 0, 7); x.fill(); };
  function sprite(gr, mal) { const s = m * tier, c = flaeche(gr * s, gr * s), x = c.getContext('2d'); x.setTransform(s, 0, 0, s, c.width / 2, c.height / 2); mal(x); return { c, gr }; }
  function hase(x, f, sprung) {
    const k = sprung ? 1.14 : 1, d = misch(f, C['fell-dunkel'], 0.32), h = misch(f, C['fell-hell'], 0.5);
    x.fillStyle = css(C.schatten, 0.2); el2(x, -0.5, 0.6, 10.6 * k, 6.4 / k);
    x.fillStyle = css(d); // Hinterläufe
    el2(x, -5.5 * k, -4.1 / k, 3.7, 1.8, sprung ? 0.1 : -0.35); el2(x, -5.5 * k, 4.1 / k, 3.7, 1.8, sprung ? -0.1 : 0.35);
    if (sprung) { el2(x, 6.6, -2.4, 2.6, 1.1); el2(x, 6.6, 2.4, 2.6, 1.1); }
    x.fillStyle = css(misch(f, C['fell-hell'], 0.8)); el2(x, -9.6 * k, 0, 2.2, 2);
    x.fillStyle = css(d); el2(x, -1.6, 0, 8 * k, 5.1 / k);
    x.fillStyle = css(f); el2(x, -1.7, 0, 7.3 * k, 4.4 / k); el2(x, 6.4 * k, 0, 3.7, 3.1);
    x.fillStyle = css(h, 0.45); el2(x, -2.6, 0, 4.6 * k, 1.9);
    for (const s of [-1, 1]) { x.fillStyle = css(d); el2(x, 2 * k, s * 2.1, 4.6, 1.45, s * -0.2); x.fillStyle = css(misch(f, C.bluete2, 0.35)); el2(x, 2.2 * k, s * 2.1, 3.3, 0.7, s * -0.2); x.fillStyle = css(C['fell-dunkel']); el2(x, 7.3 * k, s * 2, 0.75, 0.65); }
  }
  function fuchs(x, i) {
    const s = [0.28, 0, -0.28, 0][i], l = i % 2 ? 1.6 : -1.6;
    x.fillStyle = css(C.schatten, 0.22); el2(x, 0, 1, 15, 6);
    x.save(); x.translate(-9, 0); x.rotate(s); x.fillStyle = css(C['fuchs-dunkel']); el2(x, -8, 0, 8.4, 3.5); x.fillStyle = css(C.fuchs); el2(x, -7.6, 0, 7.6, 2.8); x.fillStyle = css(C['fuchs-hell']); el2(x, -14, 0, 2.9, 2.1); x.restore();
    x.fillStyle = css(C['fell-dunkel']); for (const q of [-1, 1]) { el2(x, 6 + q * l, q * 4.6, 3.1, 1.25); el2(x, -6 - q * l, q * 4.4, 3.1, 1.3); }
    x.fillStyle = css(C['fuchs-dunkel']); el2(x, 0, 0, 11.4, 5.3); x.fillStyle = css(C.fuchs); el2(x, 0, 0, 10.6, 4.5);
    x.fillStyle = css(misch(C.fuchs, C['fuchs-hell'], 0.35), 0.6); el2(x, -0.5, 0, 7.5, 1.7);
    x.fillStyle = css(C['fuchs-hell']); x.beginPath(); x.moveTo(10, -4.6); x.quadraticCurveTo(15, -3.4, 19.5, 0); x.quadraticCurveTo(15, 3.4, 10, 4.6); x.fill();
    x.fillStyle = css(C.fuchs); x.beginPath(); x.moveTo(8.5, -4.6); x.quadraticCurveTo(13.5, -4, 18.6, -0.4); x.lineTo(18.6, 0.4); x.quadraticCurveTo(13.5, 4, 8.5, 4.6); x.quadraticCurveTo(6.5, 0, 8.5, -4.6); x.fill();
    for (const q of [-1, 1]) { x.fillStyle = css(C['fell-dunkel']); x.beginPath(); x.moveTo(11.6, q * 2); x.lineTo(7, q * 6.4); x.lineTo(7.6, q * 1.8); x.fill(); el2(x, 14.3, q * 1.9, 0.75, 0.6); } el2(x, 19.2, 0, 1.1, 1);
  }
  const N = 21;
  function tiere() {
    if (!C.fuchs) return;
    hasen = []; for (let i = 0; i < N; i++) hasen.push([sprite(28, (x) => hase(x, fell(i / (N - 1)), false)), sprite(28, (x) => hase(x, fell(i / (N - 1)), true))]);
    fuechse = [0, 1, 2, 3].map((i) => sprite(56, (x) => fuchs(x, i)));
  }

  /* ---------- Untergrund ---------- */
  function welt(w, massstab) { // m = Gerätepixel je Welteinheit
    W = w; m = massstab; tier = Math.min(1.45, Math.max(1, 0.85 / (m / Math.min(2, devicePixelRatio || 1))));
    rasen = flaeche(w.B * m, w.H * m); stein = flaeche(w.B * m, w.H * m); karte = flaeche(w.sp, w.ze); altBoden = '';
    const r = zufall(7); halme = []; blumen = [];
    for (let i = 0; i < w.gras.length; i++) halme.push([r(), r(), (r() * 4) | 0, 0.75 + r() * 0.5, r()]);
    tiere(); hindernisse();
  }
  function bueschel() { // 4 Formen
    const f = C[W.boden + '-halm'], g = C[W.boden + '-gras'];
    stufen = [0, 1, 2, 3].map((k) => { const c = flaeche(26 * m, 26 * m), x = c.getContext('2d'), r = zufall(k * 31 + 5); x.setTransform(m, 0, 0, m, c.width / 2, c.height / 2 + 5 * m); x.lineCap = 'round';
      for (let i = 0; i < 9; i++) { const a = (r() - 0.5) * 13, l = 5 + r() * 7, n = (r() - 0.5) * 7 + a * 0.25; x.strokeStyle = css(misch(f, g, r() * 0.75), 0.9); x.lineWidth = 1 + r() * 0.8; x.beginPath(); x.moveTo(a, (r() - 0.5) * 7); x.quadraticCurveTo(a, -l * 0.6, a + n, -l); x.stroke(); } return c; });
  }
  function gras() {
    if (altBoden !== W.boden) { altBoden = W.boden; bueschel(); }
    const k = karte.getContext('2d'), d = k.createImageData(W.sp, W.ze), a = C[W.boden], b = C[W.boden + '-gras'];
    for (let i = 0; i < W.gras.length; i++) { const v = 0.92 + 0.16 * halme[i][4]; for (let j = 0; j < 3; j++) d.data[i * 4 + j] = (a[j] + (b[j] - a[j]) * Math.min(1, W.gras[i] * 1.15)) * (W.boden === 'schnee' ? 1 : v); d.data[i * 4 + 3] = 255; }
    k.putImageData(d, 0, 0);
    const x = rasen.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(karte, 0, 0, rasen.width, rasen.height);
    for (let i = 0; i < W.gras.length; i++) {
      const g = W.gras[i]; if (g < 0.22 || W.sperre[i]) continue; const [u, v, art, gr, z] = halme[i], cx = ((i % W.sp) + u) * ZELLE * m, cy = (((i / W.sp) | 0) + v) * ZELLE * m, s = 26 * m * gr * (0.45 + 0.6 * g);
      if (W.boden !== 'wiese' && z < 0.45) continue;
      x.globalAlpha = Math.min(1, (g - 0.15) * 1.3); x.drawImage(stufen[art], cx - s / 2, cy - s * 0.65, s, s);
      if (W.boden === 'wiese' && z > 0.965 && g > 0.6) { x.fillStyle = css(z > 0.982 ? C.bluete : C.bluete2); for (let q = 0; q < 5; q++) { x.beginPath(); x.arc(cx + Math.cos(q * 1.257) * 2 * m, cy + Math.sin(q * 1.257) * 2 * m, 1.5 * m, 0, 7); x.fill(); } x.fillStyle = css(C.ufer); x.beginPath(); x.arc(cx, cy, 1.3 * m, 0, 7); x.fill(); }
    }
    x.globalAlpha = 1; x.drawImage(stein, 0, 0);
  }
  function teich(x) { // Zellen weichzeichnen und bei festen Höhen abschneiden: runde Ufer statt Treppen
    const q = ZELLE / 2, b = W.sp * q, h = W.ze * q; let a = new Float32Array(b * h), z = new Float32Array(b * h);
    for (let v = 0; v < h; v++) for (let u = 0; u < b; u++) a[v * b + u] = W.sperre[((v / q) | 0) * W.sp + ((u / q) | 0)] === 1 ? 1 : 0;
    const R = 5, weich = (n, l, s, t) => { for (let i = 0; i < n; i++) { const o = i * t; let sum = 0; for (let k = -R; k <= R; k++) sum += a[o + Math.max(0, Math.min(l - 1, k)) * s]; for (let k = 0; k < l; k++) { z[o + k * s] = sum / (2 * R + 1); sum += a[o + Math.min(l - 1, k + R + 1) * s] - a[o + Math.max(0, k - R) * s]; } } [a, z] = [z, a]; };
    for (let i = 0; i < 2; i++) { weich(h, b, 1, b); weich(b, h, b, 1); }
    const c = flaeche(b, h), k = c.getContext('2d'), d = k.createImageData(b, h), st = (v, g) => Math.max(0, Math.min(1, (v - g) / 0.07 + 0.5));
    for (let i = 0; i < a.length; i++) { const v = a[i]; if (v < 0.2) continue; const f = misch(misch(C.ufer, C.wasser, st(v, 0.42)), C['wasser-tief'], Math.max(0, Math.min(1, (v - 0.62) / 0.3))); d.data[i * 4] = f[0]; d.data[i * 4 + 1] = f[1]; d.data[i * 4 + 2] = f[2]; d.data[i * 4 + 3] = 255 * st(v, 0.28); }
    k.putImageData(d, 0, 0); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, W.B, W.H);
  }
  function hindernisse() {
    const x = stein.getContext('2d'); x.setTransform(m, 0, 0, m, 0, 0); x.clearRect(0, 0, W.B, W.H);
    const mitte = []; for (let i = 0; i < W.sperre.length; i++) if (W.sperre[i]) mitte.push([((i % W.sp) + 0.5) * ZELLE, (((i / W.sp) | 0) + 0.5) * ZELLE, i, W.sperre[i]]);
    const wasser = mitte.filter((e) => e[3] === 1), tief = wasser.filter(([, , i]) => [1, -1, W.sp, -W.sp].every((d) => W.sperre[i + d] === 1));
    if (wasser.length) teich(x);
    x.strokeStyle = css(C['fell-hell'], 0.5); x.lineWidth = 1.3; x.lineCap = 'round'; for (const [a, b, i] of tief) if (halme[i][4] > 0.6) { x.beginPath(); x.moveTo(a - 7, b); x.quadraticCurveTo(a - 3, b - 3, a, b); x.quadraticCurveTo(a + 3, b + 2.5, a + 7, b); x.stroke(); }
    for (const [a, b, i, art] of mitte) if (art === 2) {
      const r = zufall(i + 3), e = Array.from({ length: 8 }, (_, k) => { const w = k * 0.785, q = 11.5 + r() * 4.5; return [a + Math.cos(w) * q * 1.1, b + Math.sin(w) * q * 0.92]; });
      const form = (dx, dy, s, f) => { x.fillStyle = f; x.beginPath(); for (let k = 0; k <= 8; k++) { const p = e[k % 8], n = e[(k + 1) % 8], u = (a + ((p[0] + n[0]) / 2 - a) * s) + dx, v = (b + ((p[1] + n[1]) / 2 - b) * s) + dy; if (!k) x.moveTo(u, v); else x.quadraticCurveTo(a + (p[0] - a) * s + dx, b + (p[1] - b) * s + dy, u, v); } x.fill(); };
      form(2.5, 4, 1.08, css(C.schatten, 0.24)); form(0, 0, 1.08, css(C['fels-dunkel'])); form(-0.8, -1.2, 0.97, css(C.fels)); form(-2.6, -3.6, 0.55, css(C['fels-hell']));
    }
  }

  /* ---------- Ein Bild ---------- */
  function mal(x, al, zeit, wahl, zeiger, ruhig) { // x steht in Gerätepixeln mit Ursprung an der Weltecke
    x.drawImage(rasen, 0, 0);
    const setz = (s, px, py, w, gr) => { const g = s.gr * m * tier * gr, c = Math.cos(w), si = Math.sin(w); x.save(); x.translate(px * m, py * m); x.transform(c, si, -si, c, 0, 0); x.drawImage(s.c, -g / 2, -g / 2, g, g); x.restore(); };
    const kreis = (px, py, r, f, b, strich) => { x.beginPath(); x.arc(px * m, py * m, r * m, 0, 7); x.strokeStyle = f; x.lineWidth = b * m; x.setLineDash(strich ? [6 * m, 6 * m] : []); x.stroke(); x.setLineDash([]); };
    for (const e of W.ereignisse) { const t = (W.t - e.t) / 1.6; if (t < 1) kreis(e.x, e.y, 8 + 16 * t, css(C.fuchs, 0.8 * (1 - t)), 3 * (1 - t) + 0.5); }
    if (wahl?.lebt) { const px = wahl.px + (wahl.x - wahl.px) * al, py = wahl.py + (wahl.y - wahl.py) * al; if (wahl.g) { x.fillStyle = css(C.ring, 0.09); x.beginPath(); x.arc(px * m, py * m, wahl.g.sicht * m, 0, 7); x.fill(); kreis(px, py, wahl.g.sicht, css(C.ring, 0.5), 1.4, true); } kreis(px, py, (wahl.g ? 16 : 25) * tier, css(C.ring), 2.6); }
    for (const a of W.hasen) { const g = Math.min(1, 0.55 + a.alter / 20), hop = a.v && !ruhig ? Math.sin(a.lauf / 5.5) : -1; setz(hasen[Math.round(a.g.fell * (N - 1))][hop > 0 ? 1 : 0], a.px + (a.x - a.px) * al, a.py + (a.y - a.py) * al, a.w, g * (hop > 0 ? 1 + hop * 0.1 : 1)); }
    for (const a of W.fuechse) { const g = Math.min(1, 0.6 + a.alter / 40); setz(fuechse[a.v && !ruhig ? ((a.lauf / 9) | 0) % 4 : 1], a.px + (a.x - a.px) * al, a.py + (a.y - a.py) * al, a.w, g); }
    if (zeiger) { kreis(zeiger[0], zeiger[1], 13, css(C.ring), 2.2); kreis(zeiger[0], zeiger[1], 2, css(C.ring), 2.2); }
  }
  return { farben, welt, gras, hindernisse, mal, fell: (g) => css(fell(g)), get tier() { return tier; } };
}
