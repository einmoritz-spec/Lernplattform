// Zeichnen des Planeten-Sandkastens. Der Himmel ist in beiden Designs dunkel, deshalb feste Farben.
import { art } from './planeten-physik.js';

export const FARBE = { himmel: '#0a0e1a', text: '#e8edf6', grau: '#8d9ab3', tempo: '#60a5fa', kraft: '#f87171', fein: 'rgba(148,163,184,.22)' };
const STIL = {
  sonne: '#ffd257', rot: '#ff8a5c', blau: '#9cc8ff', merkur: '#b4aca2', venus: '#ecd09a', erde: '#3d86f0', mars: '#d9653f', jupiter: '#d9ad7f',
  mond: '#c6c9d1', io: '#e8d26a', europa: '#d5cfc0', ganymed: '#a89888', kallisto: '#847a70', komet: '#c9f1ff', sonde: '#f4f7ff', asteroid: '#a8a29a',
  neuMond: '#c6c9d1', neuErde: '#3fb59a', neuJupiter: '#c98bd0', neuStern: '#fff0b0',
};
export const farbeVon = (b) => STIL[b.stil] || '#ccc';
// Gezeichneter Radius in Pixel: wächst nur logarithmisch mit der Masse, also nicht maßstäblich
export const radiusPx = (m) => (art(m) === 'asteroid' ? 2.6 : art(m) === 'stern' ? Math.min(19, 14 + 3 * Math.log10(m / 20000) / 1.2) : Math.max(3.5, 5.6 + 1.9 * Math.log10(m)));
export const radiusBild = (b) => (b.stil === 'komet' ? 3.5 : b.stil === 'sonde' ? 4 : radiusPx(b.m));

export function himmel(b, h, d) {
  const cv = document.createElement('canvas'); cv.width = Math.round(b * d); cv.height = Math.round(h * d);
  const c = cv.getContext('2d'); c.scale(d, d); c.fillStyle = FARBE.himmel; c.fillRect(0, 0, b, h);
  let z = 7; const zufall = () => (z = (z * 16807) % 2147483647) / 2147483647;
  for (let i = 0, n = (b * h) / 1700; i < n; i++) {
    const x = zufall() * b, y = zufall() * h, r = zufall() ** 3 * 1.1 + 0.35;
    c.globalAlpha = 0.18 + zufall() * 0.55; c.fillStyle = zufall() < 0.15 ? '#ffe3c2' : zufall() < 0.3 ? '#bcd4ff' : '#fff';
    c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  return cv;
}

const kreis = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); };

export function koerperMalen(c, b, x, y, r, licht) {
  const f = farbeVon(b);
  if (art(b.m) === 'stern') {
    const g = c.createRadialGradient(x, y, r * 0.7, x, y, r * 3.2);
    g.addColorStop(0, f + '66'); g.addColorStop(0.4, f + '1c'); g.addColorStop(1, f + '00');
    c.fillStyle = g; kreis(c, x, y, r * 3.2); c.fill();
    const k = c.createRadialGradient(x, y, 0, x, y, r);
    k.addColorStop(0, '#fffdf2'); k.addColorStop(0.55, f); k.addColorStop(1, f);
    c.fillStyle = k; kreis(c, x, y, r); c.fill();
    return;
  }
  if (b.stil === 'komet' && licht) {
    // Schweif zeigt von der Sonne weg und wird in Sonnennähe länger
    const a = Math.atan2(y - licht.y, x - licht.x), l = Math.max(10, Math.min(95, 24 / (licht.d * licht.d + 0.05)));
    const ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l, g = c.createLinearGradient(x, y, ex, ey);
    g.addColorStop(0, 'rgba(190,236,255,.75)'); g.addColorStop(1, 'rgba(190,236,255,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(x - Math.sin(a) * r, y + Math.cos(a) * r); c.lineTo(ex - Math.sin(a) * l * 0.12, ey + Math.cos(a) * l * 0.12); c.lineTo(ex + Math.sin(a) * l * 0.12, ey - Math.cos(a) * l * 0.12); c.lineTo(x + Math.sin(a) * r, y - Math.cos(a) * r); c.fill();
  }
  if (b.stil === 'sonde') {
    c.fillStyle = f; c.beginPath(); c.moveTo(x, y - r * 1.3); c.lineTo(x + r * 1.3, y); c.lineTo(x, y + r * 1.3); c.lineTo(x - r * 1.3, y); c.closePath(); c.fill();
    return;
  }
  c.fillStyle = f; kreis(c, x, y, r); c.fill();
  if (r < 4.5) return;
  c.save(); kreis(c, x, y, r); c.clip();
  if (b.stil === 'jupiter' || b.stil === 'neuJupiter') {
    c.fillStyle = 'rgba(120,70,45,.45)';
    for (const [o, h] of [[-0.62, 0.17], [-0.2, 0.2], [0.3, 0.16], [0.68, 0.14]]) c.fillRect(x - r, y + o * r, 2 * r, h * r);
  } else if (b.stil === 'erde' || b.stil === 'neuErde') {
    c.fillStyle = b.stil === 'erde' ? '#5fbf77' : '#d9e8b0';
    for (const [dx, dy, ra, rb] of [[-0.35, -0.3, 0.45, 0.3], [0.3, 0.15, 0.3, 0.5], [-0.3, 0.6, 0.3, 0.18]]) { c.beginPath(); c.ellipse(x + dx * r, y + dy * r, ra * r, rb * r, 0.5, 0, 7); c.fill(); }
  } else if (art(b.m) === 'mond' && b.stil !== 'venus') {
    c.fillStyle = 'rgba(40,40,50,.2)';
    for (const [dx, dy, ra] of [[-0.35, -0.2, 0.28], [0.3, 0.35, 0.2], [0.25, -0.45, 0.14]]) { kreis(c, x + dx * r, y + dy * r, ra * r); c.fill(); }
  }
  if (licht) {
    // Tagseite zur Sonne hin, Nachtseite dunkel
    const a = Math.atan2(licht.y - y, licht.x - x), g = c.createLinearGradient(x + Math.cos(a) * r, y + Math.sin(a) * r, x - Math.cos(a) * r, y - Math.sin(a) * r);
    g.addColorStop(0.35, 'rgba(5,8,20,0)'); g.addColorStop(0.7, 'rgba(5,8,20,.62)');
    c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  c.restore();
}

export function pfeil(c, x1, y1, x2, y2, farbe, dicke = 2.5) {
  const l = Math.hypot(x2 - x1, y2 - y1); if (l < 2) return;
  const a = Math.atan2(y2 - y1, x2 - x1), k = Math.min(10, l * 0.6);
  c.strokeStyle = c.fillStyle = farbe; c.lineWidth = dicke; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(a) * k * 0.8, y2 - Math.sin(a) * k * 0.8); c.stroke();
  c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - k * Math.cos(a - 0.45), y2 - k * Math.sin(a - 0.45)); c.lineTo(x2 - k * Math.cos(a + 0.45), y2 - k * Math.sin(a + 0.45)); c.fill();
}

export function schrift(c, t, x, y, { farbe = FARBE.text, gr = 12, fett = false, aus = 'center', grund = true } = {}) {
  c.font = `${fett ? 700 : 550} ${gr}px Inter, system-ui, sans-serif`; c.textAlign = aus; c.textBaseline = 'middle';
  if (grund) { c.lineJoin = 'round'; c.lineWidth = 3.5; c.strokeStyle = 'rgba(10,14,26,.85)'; c.strokeText(t, x, y); }
  c.fillStyle = farbe; c.fillText(t, x, y);
}

// Spur: alte Teile blasser. p: [[x, y, t]] im Bezugssystem, P rechnet in Pixel um
export function spur(c, p, P, farbe, ende) {
  const n = p.length; if (n < 2) return;
  c.strokeStyle = farbe; c.lineWidth = 1.6; c.lineJoin = 'round'; c.lineCap = 'butt';
  const stufen = 6;
  for (let s = 0; s < stufen; s++) {
    const a = Math.floor((s * n) / stufen), e = Math.floor(((s + 1) * n) / stufen);
    c.globalAlpha = 0.08 + 0.7 * ((s + 1) / stufen) ** 1.5; c.beginPath();
    let [x, y] = P(p[a][0], p[a][1]); c.moveTo(x, y);
    for (let i = a + 1; i <= Math.min(e, n - 1); i++) { [x, y] = P(p[i][0], p[i][1]); c.lineTo(x, y); }
    if (s === stufen - 1 && ende) c.lineTo(ende[0], ende[1]);
    c.stroke();
  }
  c.globalAlpha = 1;
}
