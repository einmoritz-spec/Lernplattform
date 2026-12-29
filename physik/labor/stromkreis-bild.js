// Stromkreis-Baukasten: Bauteile zeichnen, als Schaltzeichen (DIN EN 60617) oder als Bild.
// Gezeichnet wird in einem Maß von 72 Einheiten je Rasterkante, x läuft von Anschluss a nach b.
import { de } from '../../gemeinsam/nawi/js/kern.js';

export const NAMEN = { draht: 'Leitung', batterie: 'Batterie', lampe: 'Lampe', widerstand: 'Widerstand', schalter: 'Schalter', wechsel: 'Wechsel­schalter', led: 'LED', motor: 'Motor', sicherung: 'Sicherung', amperemeter: 'Ampere­meter', kondensator: 'Kondensator' };
export const ohm = (r) => (r >= 1000 ? `${de(r / 1000, 1)} kΩ` : `${de(r, r < 10 ? 1 : 0)} Ω`);
export const ampere = (i) => { const a = Math.abs(i); return a < 5e-5 ? '0 mA' : a < 1 ? `${de(a * 1000, a < 0.01 ? 2 : a < 0.1 ? 1 : 0)} mA` : `${de(a, 2)} A`; };
export const volt = (u) => { const a = Math.abs(u); return `${a < 0.005 ? '0' : de(a, a < 10 ? 2 : 1)} V`; };
export const watt = (p) => (p < 5e-6 ? '0 W' : p < 1 ? `${de(p * 1000, p < 0.01 ? 2 : 0)} mW` : `${de(p, 2)} W`);
export const wertText = (t) => ({ batterie: () => `${de(t.wert, 1)} V`, lampe: () => `${de(t.wert, 1)} V`, widerstand: () => ohm(t.wert), sicherung: () => `${de(t.wert, 2)} A`, kondensator: () => `${de(t.wert, 0)} µF` })[t.art]?.() || '';

const RINGE = ['#1a1a1a', '#8b4513', '#d92d20', '#f57c00', '#f6d000', '#2e9d46', '#2563eb', '#7c3aed', '#8a8f98', '#ffffff'];
export function ringe(r) {
  let e = Math.floor(Math.log10(r)) - 1, m = Math.round(r / 10 ** e); if (m >= 100) { m /= 10; e++; }
  return [RINGE[Math.floor(m / 10)], RINGE[m % 10], e === -1 ? '#c9a227' : RINGE[e]];
}
export const LED_TON = { rot: '#ef4444', gruen: '#22c55e', blau: '#3b82f6' };

/* ---------- kleine Helfer auf dem Canvas ---------- */
const linie = (c, p, farbe, dicke = 2.2) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = farbe; c.lineWidth = dicke; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
const kreis = (c, x, y, r, fuell, rand, dicke = 2.2) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (fuell) { c.fillStyle = fuell; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = dicke; c.stroke(); } };
const rechteck = (c, x, y, b, h, r, fuell, rand, dicke = 2.2) => { c.beginPath(); c.roundRect(x, y, b, h, r); if (fuell) { c.fillStyle = fuell; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = dicke; c.stroke(); } };
const vieleck = (c, p, fuell, rand, dicke = 2.2) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); if (fuell) { c.fillStyle = fuell; c.fill(); } if (rand) { c.lineJoin = 'round'; c.strokeStyle = rand; c.lineWidth = dicke; c.stroke(); } };
const wort = (c, t, x, y, farbe, gr, dreh = 0) => { c.save(); c.translate(x, y); c.rotate(dreh); c.fillStyle = farbe; c.font = `700 ${gr}px Inter, system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 1); c.restore(); };

export function glimmen(c, x, y, r, farbe, staerke) {
  if (staerke <= 0.01) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, farbe); g.addColorStop(1, /^#[0-9a-f]{6}$/i.test(farbe) ? `${farbe}00` : 'transparent');
  c.save(); c.globalAlpha = Math.min(0.9, staerke); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore();
}

// Anschlussdrähte links und rechts bis zum Körper der Breite ±w
export function draehte(c, F, w, plan) { const d = plan ? 2.2 : 4; linie(c, [[-36, 0], [-w, 0]], F.draht, d); linie(c, [[w, 0], [36, 0]], F.draht, d); }
export const KOERPER = { draht: 0, batterie: [5, 24], lampe: [13, 16], widerstand: [17, 19], schalter: [15, 16], led: [10, 13], motor: [14, 18], sicherung: [17, 21], amperemeter: [13, 19], kondensator: [5, 15] };

/**
 * Ein Bauteil um den Ursprung zeichnen. o: { plan, dreh (Winkel der Kante, für aufrechte Schrift), hell 0…1.5, winkel, ladung −1…1, heiss }
 */
export function zeichneTeil(c, F, t, o = {}) {
  const { plan, dreh = 0, hell = 0, winkel = 0 } = o, art = t.art, T = F.text, B = F.flaeche;
  if (art === 'draht') { linie(c, [[-36, 0], [36, 0]], F.draht, plan ? 2.2 : 4); return; }
  if (!o.ohneDraht) draehte(c, F, KOERPER[art][plan ? 0 : 1], plan);
  if (art === 'batterie') {
    if (plan) { linie(c, [[-5, -16], [-5, 16]], T, 2.2); linie(c, [[5, -8], [5, 8]], T, 5.5); }
    else {
      rechteck(c, -27, -5, 6, 10, 2, F.metall, T, 1.5);
      rechteck(c, -23, -14, 46, 28, 5, o.heiss ? F.rot : '#334155', T, 1.5);
      c.save(); c.beginPath(); c.roundRect(-23, -14, 46, 28, 5); c.clip(); c.fillStyle = '#d97706'; c.fillRect(-23, -14, 17, 28); c.restore();
      wort(c, '+', -14, 0, '#fff', 15, -dreh); wort(c, '−', 12, 0, '#fff', 15, -dreh);
    }
  } else if (art === 'lampe') {
    const h = Math.min(1, hell);
    if (plan) {
      kreis(c, 0, 0, 14, B, null); if (h > 0.01) { c.save(); c.globalAlpha = Math.min(1, 0.15 + 0.85 * h); kreis(c, 0, 0, 14, F.licht); c.restore(); }
      kreis(c, 0, 0, 14, null, T); const k = 9.9, strich = h > 0.3 ? '#1f2937' : T; linie(c, [[-k, -k], [k, k]], strich); linie(c, [[-k, k], [k, -k]], strich);
    } else {
      kreis(c, 0, 0, 18, F.metall, T, 1.5);
      kreis(c, 0, 0, 14, B, null); c.save(); c.globalAlpha = t.defekt ? 0.5 : Math.min(1, 0.12 + 0.95 * h); kreis(c, 0, 0, 14, t.defekt ? F.grau : F.licht); c.restore(); kreis(c, 0, 0, 14, null, T, 1.2);
      const gl = t.defekt ? T : h > 0.05 ? '#c2410c' : T;
      if (t.defekt) { linie(c, [[-12, 0], [-7, 0], [-3, -6]], gl, 1.8); linie(c, [[12, 0], [7, 0], [5, 5]], gl, 1.8); }
      else linie(c, [[-13, 0], [-7, 0], [-5, -6], [-2, 5], [1, -6], [4, 5], [6, -4], [8, 0], [13, 0]], gl, 1.8);
    }
  } else if (art === 'widerstand') {
    if (plan) rechteck(c, -18, -8, 36, 16, 0, B, T);
    else { rechteck(c, -20, -10, 40, 20, 9, '#e8cfa0', T, 1.5); [...ringe(t.wert), '#c9a227'].forEach((f, i) => { c.fillStyle = f; c.fillRect([-13, -6, 1, 11][i], -10, 4.5, 20); }); }
  } else if (art === 'schalter') {
    if (!plan) rechteck(c, -23, -8, 46, 16, 6, F.hell, F.stark, 1.5);
    const w = t.zu ? 0 : -0.62, ex = -14 + Math.cos(w) * 28, ey = Math.sin(w) * 28;
    linie(c, [[-14, 0], [ex, ey]], plan ? T : '#b45309', plan ? 2.4 : 5);
    if (!plan) kreis(c, -14 + Math.cos(w) * 20, Math.sin(w) * 20, 4.5, '#dc2626', T, 1.2);
    for (const x of [-14, 14]) kreis(c, x, 0, plan ? 3.4 : 4.6, plan ? B : F.metall, T, plan ? 2 : 1.5);
  } else if (art === 'led') {
    const ton = LED_TON[t.farbe], h = t.defekt ? 0 : Math.min(1, hell);
    if (plan) {
      vieleck(c, [[-10, -11], [-10, 11], [9, 0]], B, T); if (h > 0.01) { c.save(); c.globalAlpha = 0.2 + 0.8 * h; vieleck(c, [[-10, -11], [-10, 11], [9, 0]], ton, null); c.restore(); vieleck(c, [[-10, -11], [-10, 11], [9, 0]], null, T); }
      linie(c, [[-10, 0], [10, 0]], T, 2); linie(c, [[10, -11], [10, 11]], T, 2.6);
      for (const x of [-3, 6]) { linie(c, [[x, -14], [x + 8, -23]], T, 1.6); vieleck(c, [[x + 9.5, -24.5], [x + 3.5, -22], [x + 7, -18.5]], T, null); }
    } else {
      c.beginPath(); c.arc(0, 0, 14, 0.62, -0.62 + 2 * Math.PI); c.closePath(); c.fillStyle = B; c.fill();
      c.save(); c.globalAlpha = t.defekt ? 0.25 : 0.45 + 0.55 * h; c.fillStyle = t.defekt ? F.grau : ton; c.fill(); c.restore(); c.strokeStyle = T; c.lineWidth = 1.5; c.stroke();
      vieleck(c, [[-6, -6.5], [-6, 6.5], [4, 0]], 'rgba(255,255,255,.85)', null); linie(c, [[5, -6.5], [5, 6.5]], 'rgba(255,255,255,.85)', 2.4);
    }
    if (t.defekt) { linie(c, [[-7, -12], [1, -2], [-3, 1], [6, 12]], F.rot, 2.6); }
  } else if (art === 'motor') {
    if (plan) { kreis(c, 0, 0, 15, B, T); wort(c, 'M', 0, 0, T, 16, -dreh); if (Math.abs(o.tempo) > 0.2) { const r = o.tempo > 0 ? 1 : -1; for (let k = 0; k < 2; k++) { const a = winkel + k * Math.PI; c.beginPath(); c.arc(0, 0, 21, a, a + 1.5); c.strokeStyle = F.blau; c.lineWidth = 2.6; c.stroke(); const s = r > 0 ? a + 1.5 : a; vieleck(c, [[Math.cos(s + r * 0.32) * 21, Math.sin(s + r * 0.32) * 21], [Math.cos(s) * 17, Math.sin(s) * 17], [Math.cos(s) * 25, Math.sin(s) * 25]], F.blau, null); } } }
    else {
      kreis(c, 0, 0, 19, F.metall, T, 1.5);
      c.save(); c.rotate(winkel); c.globalAlpha = 0.95;
      for (let k = 0; k < 3; k++) { c.rotate((2 * Math.PI) / 3); c.beginPath(); c.ellipse(13, 0, 13, 6.5, 0.35, 0, 7); c.fillStyle = F.blau; c.fill(); c.strokeStyle = T; c.lineWidth = 1; c.stroke(); }
      c.restore(); kreis(c, 0, 0, 5, F.hell, T, 1.5);
    }
  } else if (art === 'sicherung') {
    if (plan) { rechteck(c, -18, -8, 36, 16, 0, B, T); if (t.defekt) { linie(c, [[-18, 0], [-6, 0]], T); linie(c, [[6, 0], [18, 0]], T); linie(c, [[-4, -5], [4, 5]], F.rot, 2.4); linie(c, [[-4, 5], [4, -5]], F.rot, 2.4); } else linie(c, [[-18, 0], [18, 0]], T); }
    else {
      rechteck(c, -18, -9, 36, 18, 3, B, T, 1.3);
      if (t.defekt) { c.save(); c.globalAlpha = 0.35; kreis(c, 0, 0, 7, '#3f3f46'); c.restore(); linie(c, [[-14, 0], [-6, 0], [-3, 4]], T, 1.6); linie(c, [[14, 0], [6, 0], [4, -5]], T, 1.6); }
      else linie(c, [[-14, 0], [-7, -4], [0, 0], [7, 4], [14, 0]], T, 1.6);
      for (const x of [-22, 12]) rechteck(c, x, -10, 10, 20, 2, F.metall, T, 1.3);
    }
  } else if (art === 'amperemeter') {
    if (plan) { kreis(c, 0, 0, 14, B, T); wort(c, 'A', 0, 0, T, 15, -dreh); }
    else {
      c.save(); c.rotate(-dreh); rechteck(c, -19, -17, 38, 34, 6, B, T, 1.8);
      c.beginPath(); c.arc(0, 7, 15, Math.PI * 1.22, Math.PI * 1.78); c.strokeStyle = F.grau; c.lineWidth = 1.5; c.stroke();
      const a = -Math.PI / 2 + (Math.min(1, Math.sqrt(Math.abs(o.strom || 0) / 0.5)) - 0.5) * 1.6;
      linie(c, [[0, 7], [Math.cos(a) * 17, 7 + Math.sin(a) * 17]], F.orange, 2.2); kreis(c, 0, 7, 2.5, T); wort(c, 'A', -11, 9, T, 10); c.restore();
    }
  } else if (art === 'kondensator') {
    const q = o.ladung || 0;
    if (plan) { linie(c, [[-5, -15], [-5, 15]], T, 3); linie(c, [[5, -15], [5, 15]], T, 3); }
    else { rechteck(c, -15, -15, 30, 30, 7, F.blau, T, 1.5); linie(c, [[-5, -11], [-5, 11]], '#fff', 3); linie(c, [[5, -11], [5, 11]], '#fff', 3); }
    const n = Math.min(4, Math.ceil(Math.abs(q) * 4 - 0.08));
    for (let k = 0; k < n; k++) { const y = (k - (n - 1) / 2) * 8 ; const x = plan ? 12 : 21; wort(c, q > 0 ? '+' : '−', -x, y, F.violett, 12, -dreh); wort(c, q > 0 ? '−' : '+', x, y, F.violett, 12, -dreh); }
  }
}

/* Wechselschalter in Weltmaß: Drehpunkt p, Anschlüsse q1 und q2, k = Maßstab. Die Kontakte sitzen so, dass der Hebel sichtbar schräg steht. */
export function zeichneWechsel(c, F, p, q1, q2, pos, k, plan) {
  const d = plan ? 2.2 : 4, einh = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], n = Math.hypot(x, y); return [x / n, y / n]; };
  const r = einh(p, q1), n = einh(q1, q2), an = (q, vor, quer) => [q[0] + (r[0] * vor + n[0] * quer) * k, q[1] + (r[1] * vor + n[1] * quer) * k];
  const p0 = an(p, 15, 0), c1 = an(q1, -20, -13), c2 = an(q2, -20, -34), z = pos ? c2 : c1;
  linie(c, [p, p0], F.draht, d * k); linie(c, [c1, an(q1, -10, 0), q1], F.draht, d * k); linie(c, [c2, an(q2, -10, 0), q2], F.draht, d * k);
  linie(c, [p0, z], plan ? F.text : '#b45309', (plan ? 2.4 : 5) * k);
  if (!plan) kreis(c, p0[0] + (z[0] - p0[0]) * 0.65, p0[1] + (z[1] - p0[1]) * 0.65, 4.5 * k, '#dc2626', F.text, 1.2);
  for (const q of [p0, c1, c2]) kreis(c, q[0], q[1], (plan ? 3.4 : 4.6) * k, plan ? F.flaeche : F.metall, F.text, (plan ? 2 : 1.5) * k);
  return [[p, p0, c1, an(q1, -10, 0), q1], [p, p0, c2, an(q2, -10, 0), q2]];   // Stromwege je Stellung
}

/* Kleines Zeichen für die Bauteilleiste */
export function symbol(cv, F, art, plan) {
  const d = Math.min(2.5, devicePixelRatio || 1), b = 48, h = 34; cv.width = b * d; cv.height = h * d;
  const c = cv.getContext('2d'); c.scale(d, d); c.translate(b / 2, h / 2);
  if (art === 'wechsel') { c.scale(0.66, 0.66); zeichneWechsel(c, F, [-36, 0], [36, 0], [36, 26], 0, 1, plan); return; }
  if (art === 'voltmeter') { linie(c, [[-19, 9], [-9, 0]], F.violett, 2); linie(c, [[19, 9], [9, 0]], F.violett, 2); kreis(c, 0, -1, 11, F.flaeche, F.violett, 2); wort(c, 'V', 0, -1, F.violett, 12); kreis(c, -19, 10, 2.5, '#dc2626'); kreis(c, 19, 10, 2.5, F.text); return; }
  if (art === 'radierer') { c.rotate(-0.6); rechteck(c, -14, -7, 28, 14, 3, F.flaeche, F.text, 2); c.fillStyle = F.rot; c.fillRect(-13, -6, 10, 12); return; }
  if (art === 'draht') { linie(c, [[-16, 7], [-4, 7], [-4, -7], [16, -7]], F.text, 2.4); kreis(c, -16, 7, 3.5, F.text); kreis(c, 16, -7, 3.5, F.text); return; }
  c.scale(0.64, 0.64);
  zeichneTeil(c, F, { art, wert: art === 'widerstand' ? 100 : 6, farbe: 'rot', zu: false }, { plan, hell: art === 'led' || art === 'lampe' ? 0.7 : 0, tempo: 0 });
}
