/* Bilder für Blätter, Bohnen und Lineal, auf der Leinwand gezeichnet statt geladen. */
import { zufall } from "./pflanze.js";
const leinwand = (b, h) => { const c = document.createElement("canvas"); c.width = b; c.height = h; return [c, c.getContext("2d")]; };

/* Blattadern: u quer, v vom Ansatz (unten) zur Spitze. → [Farbe, Höhe]; die Farbe wird mit der Blattfarbe malgenommen */
export function blatt(g = 512) {
  const z = zufall(5), [c, x] = leinwand(g, g), [h, y] = leinwand(g, g), P = (u, v) => [u * g, (1 - v) * g];
  x.fillStyle = "#d9d9d9"; x.fillRect(0, 0, g, g); y.fillStyle = "#777"; y.fillRect(0, 0, g, g);
  for (let i = 0; i < 1500; i++) { const [a, b] = P(z(), z()), r = 4 + z() * 13; x.fillStyle = `rgba(${z() < .5 ? "255,255,240" : "120,140,110"},.05)`; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }
  const adern = [[[.5, 0], [.5, .5], [.5, 1], 7]];
  for (const s of [-1, 1]) { const q = (u, v) => [.5 + s * u, v]; adern.push([q(0, .015), q(.24, .1), q(.45, .5), 4.6]); for (let i = 0; i < 6; i++) { const v = .13 + i * .125 + (s > 0 ? .02 : 0); adern.push([q(0, v), q(.2, v + .06), q(.47, v + .24 - i * .012), 3.8 - i * .3]); }
    for (let i = 0; i < 4; i++) adern.push([q(.17 + i * .07, .1 + i * .08), q(.3 + i * .05, .1 + i * .07), q(.49, .16 + i * .1), 2.2]); }
  const strich = (k, [a, b, d, w], f, breit) => { k.strokeStyle = f; k.lineWidth = w * breit * g / 512; k.lineCap = "round"; k.beginPath(); k.moveTo(...P(...a)); k.quadraticCurveTo(...P(...b), ...P(...d)); k.stroke(); };
  /* zwischen den Adern wölbt sich das Blatt */
  y.filter = `blur(${g / 48}px)`; for (const a of adern) strich(y, a, "rgba(20,20,20,.75)", 4.2); y.filter = "none"; for (const a of adern) strich(y, a, "rgba(0,0,0,.5)", 1);
  for (let i = 0; i < 420; i++) { const u = z(), v = z(), a = z() * 7, l = .02 + z() * .035, q = [[u, v], [u + Math.cos(a) * l * .5, v + Math.sin(a) * l * .6], [u + Math.cos(a) * l, v + Math.sin(a) * l], 1]; strich(x, q, "rgba(255,255,235,.22)", 1); strich(y, q, "rgba(0,0,0,.18)", 1.6); }
  x.filter = `blur(${g / 100}px)`; for (const a of adern) strich(x, a, "rgba(60,80,40,.22)", 4.5); x.filter = "none"; for (const a of adern) strich(x, a, "rgba(255,255,225,.8)", .75);
  return [c, h];
}
/* Höhenbild → Normalenbild */
export function normalen(h, k) {
  const g = h.width, a = h.getContext("2d").getImageData(0, 0, g, g).data, [c, x] = leinwand(g, g), o = x.createImageData(g, g), H = (i, j) => a[(Math.min(g - 1, Math.max(0, j)) * g + Math.min(g - 1, Math.max(0, i))) * 4] / 255;
  for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) { const dx = (H(i - 1, j) - H(i + 1, j)) * k, dy = (H(i, j + 1) - H(i, j - 1)) * k, l = Math.hypot(dx, dy, 1), p = (j * g + i) * 4; o.data[p] = (dx / l * .5 + .5) * 255; o.data[p + 1] = (dy / l * .5 + .5) * 255; o.data[p + 2] = (1 / l * .5 + .5) * 255; o.data[p + 3] = 255; }
  x.putImageData(o, 0, 0); return c;
}
/* gesprenkelte Bohne (wie Borlotti-Bohnen); u rundherum (0 = hohle Seite mit dem Nabel), v der Länge nach */
export function sprenkel(b = 512, h = 384) {
  const z = zufall(23), [c, x] = leinwand(b, h); x.fillStyle = "#f0dcc0"; x.fillRect(0, 0, b, h);
  const fleck = (u, v, r, f) => { const s = Math.max(.25, Math.sin(v * Math.PI)); x.fillStyle = f; for (const du of [-1, 0, 1]) { x.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.283, q = r * (.7 + .5 * Math.sin(a * 2 + u * 40) * Math.sin(a * 3 + v * 60) + .12 * Math.sin(a * 7 + u * 90)); x[i ? "lineTo" : "moveTo"]((u + du) * b + Math.cos(a) * q / s, v * h + Math.sin(a) * q * 1.35); } x.closePath(); x.fill(); } };
  for (let i = 0; i < 70; i++) fleck(z(), .03 + z() * .94, 5 + z() * z() * 25, `rgba(${125 + z() * 30 | 0},${28 + z() * 22 | 0},${46 + z() * 18 | 0},.86)`);
  for (let i = 0; i < 260; i++) fleck(z(), .02 + z() * .96, 1 + z() * 3.2, "rgba(130,35,52,.8)");
  for (const u of [0, 1]) { x.fillStyle = "#fbf3e4"; x.beginPath(); x.ellipse(u * b, h * .47, 15, 42, 0, 0, 7); x.fill(); x.strokeStyle = "#8a5a35"; x.lineWidth = 5; x.stroke(); }
  return c;
}
/* Zufallsbild für n3 in glsl.js: Grün ist Rot, um (37, 17) verschoben */
export function rauschen() {
  const g = 256, z = zufall(3), r = Uint8Array.from({ length: g * g }, () => z() * 256), a = new Uint8Array(g * g * 4);
  for (let y = 0; y < g; y++) for (let x = 0; x < g; x++) { const p = (y * g + x) * 4; a[p] = r[y * g + x]; a[p + 1] = r[(y + 17 & 255) * g + (x + 37 & 255)]; a[p + 3] = 255; } return a;
}
/* Holzlineal, cm Zentimeter hoch, 3 cm breit, die Null ganz unten */
export function lineal(cm, m = 44) {
  const b = Math.round(3 * m), h = Math.round(cm * m), [c, x] = leinwand(b, h); x.fillStyle = "#f1d9a6"; x.fillRect(0, 0, b, h); for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(170,115,50,${.03 + (i * 7 % 5) * .012})`; x.fillRect((i * 37 % 100) / 100 * b, 0, 2 + i % 6, h); }
  x.fillStyle = x.strokeStyle = "#33210f"; x.textAlign = "right"; x.textBaseline = "middle";
  for (let i = 0; i < cm * 2; i++) { const y = h - i * m / 2, ganz = i % 2 === 0, fuenf = i % 10 === 0; x.lineWidth = fuenf ? 6 : ganz ? 3 : 1.500; x.beginPath(); x.moveTo(0, y); x.lineTo(fuenf ? m * 1.05 : ganz ? m * .7 : m * .4, y); x.stroke(); if (ganz && i) { x.font = `800 ${fuenf ? m * 1.3 : m * .62}px Nunito, system-ui, sans-serif`; x.fillText(i / 2, b - m * .14, y); } }
  return c;
}
