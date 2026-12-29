// Materialien zum Auswerten: Liniendiagramm, Balkendiagramm und Tabelle als SVG, Breite 360. Farben über das Gerüst, passt in beide Designs und auf Papier.
import { de } from '../gemeinsam/nawi/js/kern.js';
const FARBE = ['blau', 'orange', 'gruen', 'violett', 'rot'], esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const T = (x, y, t, { a = 'middle', c = 'text', f = 500, g = 13 } = {}) => `<text x="${x}" y="${y}" font-size="${g}" font-weight="${f}" text-anchor="${a}" fill="var(--${c})">${esc(t)}</text>`;
const zahl = (v) => (Math.abs(v) >= 10000 ? Math.round(v).toLocaleString('de-DE').replace(/\./g, '\u202f') : de(+v.toFixed(3)));
const breite = (t, g = 13) => String(t).length * g * 0.56;
const svg = (h, s) => `<svg style="max-width:480px;display:block;margin:0 auto" viewBox="0 0 360 ${Math.ceil(h)}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">${s}</svg>`;
// runde Teilung mit höchstens n Schritten
function teile(min, max, n) {
  const roh = (max - min) / n || 1, p = 10 ** Math.floor(Math.log10(roh)), s = [1, 2, 2.5, 5, 10].map((x) => x * p).find((x) => x >= roh - 1e-9), l = [];
  for (let v = Math.floor(min / s + 1e-9) * s; v < max + s * 0.999; v += s) l.push(+v.toFixed(10));
  return l;
}
// Text in Zeilen brechen, damit er in b passt
function brich(t, b, g = 13) {
  const z = ['']; for (const w of String(t).split(' ')) { const n = z.at(-1) ? `${z.at(-1)} ${w}` : w; if (breite(n, g) > b && z.at(-1)) z.push(w); else z[z.length - 1] = n; } return z;
}
const legende = (namen, y) => { let x = 8, s = ''; namen.forEach((n, i) => { const b = breite(n) + 32; if (x + b > 356 && x > 8) { x = 8; y += 20; } s += `<rect x="${x}" y="${y - 10}" width="14" height="10" rx="3" fill="var(--z-${FARBE[i]})"/>${T(x + 19, y, n, { a: 'start' })}`; x += b; }); return [s, y]; };

// reihen: [[Name, [[x, y], …]], …]
export function linien({ titel, x, y, reihen, art = 'linie', modell }) {
  const P = reihen.flatMap((r) => r[1]), xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
  const yt = teile(Math.min(0, ...ys), Math.max(...ys), 5), xt = teile(Math.min(...xs) >= 0 && Math.min(...xs) < Math.max(...xs) * 0.3 ? 0 : Math.min(...xs), Math.max(...xs), 6).filter((v) => v <= Math.max(...xs) + 1e-9 || true);
  const jahr = xt[0] > 1000 && xt.at(-1) < 3000, zx = (v) => (jahr ? String(v) : zahl(v));
  let [leg, o] = reihen.length > 1 ? legende(reihen.map((r) => r[0]), 16) : ['', 0]; o += 22;
  const li = 14 + Math.max(...yt.map((v) => breite(zahl(v)))), re = 346, ob = o + 14, un = ob + 170;
  const X = (v) => li + (v - xt[0]) / (xt.at(-1) - xt[0]) * (re - li), Y = (v) => un - (v - yt[0]) / (yt.at(-1) - yt[0]) * (un - ob);
  let s = leg + T(4, o, y, { a: 'start', c: 'grau' });
  yt.forEach((v) => { s += `<path d="M${li} ${Y(v)}H${re}" stroke="var(--linie-stark)" stroke-width="${v === 0 ? 1.6 : 0.6}"/>${T(li - 6, Y(v) + 4.5, zahl(v), { a: 'end', c: 'grau' })}`; });
  xt.forEach((v, i) => { s += `<path d="M${X(v)} ${un}v5" stroke="var(--grau)"/>${T(X(v), un + 19, zx(v), { c: 'grau', a: i === xt.length - 1 ? 'end' : 'middle' }).replace(`x="${X(v)}"`, `x="${i === xt.length - 1 ? 352 : X(v)}"`)}`; });
  reihen.forEach(([, p], i) => { const f = `var(--z-${FARBE[i]})`; if (art === 'linie') s += `<path d="${p.map(([a, b], k) => `${k ? 'L' : 'M'}${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join('')}" fill="none" stroke="${f}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`; s += p.map(([a, b]) => `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="${art === 'linie' ? 3.4 : 5}" fill="${f}"/>`).join(''); });
  s += T(re + 6, un + 37, x, { a: 'end', c: 'grau' });
  return { svg: svg(un + 44, s), alt: `${art === 'linie' ? 'Liniendiagramm' : 'Punktdiagramm'}: ${titel}`, unterschrift: titel + (modell ? ' (vereinfachte Modellwerte)' : ''), hoch: true };
}
// reihen: [[Name, [Wert, …]], …], namen: Beschriftung der Balkengruppen; liegende Balken, damit lange Namen passen
export function balken({ titel, y, namen, reihen, modell }) {
  let [s, o] = reihen.length > 1 ? legende(reihen.map((r) => r[0]), 16) : ['', 0]; o += 20; s += T(4, o, y, { a: 'start', c: 'grau' }); o += 14;
  const w = reihen.flatMap((r) => r[1]), min = Math.min(0, ...w), max = Math.max(0, ...w), zb = Math.max(...w.map((v) => breite(zahl(v)))) + 8, li = 6 + (min < 0 ? zb : 0), sk = (354 - li - zb) / (max - min || 1), X = (v) => li + (v - min) * sk;
  namen.forEach((n, i) => { for (const z of brich(n, 345)) { o += 14; s += T(4, o, z, { a: 'start', f: 600 }); } o += 6; reihen.forEach(([, v], k) => { const a = X(Math.min(0, v[i])), b = Math.max(2, Math.abs(v[i]) * sk); s += `<rect x="${a.toFixed(1)}" y="${o}" width="${b.toFixed(1)}" height="17" rx="3" fill="var(--z-${FARBE[k]})"/>${v[i] < 0 ? T(a - 5, o + 13, zahl(v[i]), { a: 'end' }) : T(a + b + 5, o + 13, zahl(v[i]), { a: 'start' })}`; o += 20; }); o += 6; });
  return { svg: svg(o + 4, s), alt: `Balkendiagramm: ${titel}`, unterschrift: titel + (modell ? ' (vereinfachte Modellwerte)' : ''), hoch: true };
}
export function tabelle({ titel, kopf, zeilen, modell }) {
  const g = 13, n = kopf.length, alle = [kopf, ...zeilen], wort = (t) => Math.max(...String(t).split(' ').map((w) => breite(w, g))) + 14;
  const mind = kopf.map((_, i) => Math.max(...alle.map((z) => wort(z[i])))), ganz = kopf.map((_, i) => Math.max(...alle.map((z) => breite(z[i], g))) + 14), sm = mind.reduce((a, b) => a + b), rest = Math.max(0, 352 - sm), mehr = ganz.map((x, i) => x - mind[i]), sum = mehr.reduce((a, b) => a + b) || n;
  const b = mind.map((x, i) => x + rest * ((mehr[i] || (sum === n ? 1 : 0)) / sum)), f = Math.min(1, 352 / Math.max(352, sm)); let y = 4, s = '';
  alle.forEach((z, k) => { const c = z.map((t, i) => brich(t, b[i] - 12, g)), h = Math.max(...c.map((x) => x.length)) * 17 + 12; let x = 4; if (!k) s += `<rect x="0" y="${y}" width="${352 / f + 8}" height="${h}" rx="6" fill="var(--hell)"/>`; c.forEach((l, i) => { l.forEach((t, j) => { s += T(x + 4, y + 19 + j * 17, t, { a: 'start', f: !k || !i ? 650 : 500, c: k ? 'text' : 'grau' }); }); x += b[i]; }); y += h; s += `<path d="M0 ${y}H${352 / f + 8}" stroke="var(--linie-stark)" stroke-width="0.8"/>`; });
  return { svg: svg(y * f + 4, `<g transform="scale(${f.toFixed(3)})">${s}</g>`), alt: `Tabelle: ${titel}. ${alle.map((z) => z.join(', ')).join('; ')}`, unterschrift: titel + (modell ? ' (vereinfachte Modellwerte)' : ''), hoch: true };
}
