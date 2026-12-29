// Gemeinsames für die interaktiven Modelle. Jedes Modell: export function zeige(el, opt) { …; return aufraeumen; }
import { element } from '../kern/elemente.js';

/** Atomfarben wie im Molekülbaukasten (CPK) */
export const FARBE = { H: '#e9edf3', C: '#475569', N: '#3b6fe0', O: '#e0403a', S: '#e3b71d', P: '#ef8a2b', Cl: '#37a84c', F: '#6cc070', Br: '#9a3b26', Na: '#9a6ad6', K: '#8250c4', Li: '#b98ae0', Mg: '#4fa58c', Ca: '#6b9c3f', Al: '#93a1b5', Fe: '#c46a35', Cu: '#c9763a', Zn: '#7d8bb0', Si: '#b08d57', Ag: '#a7b2c2', Pb: '#5d6b82' };
export const farbe = (s) => FARBE[s] || { m: '#8b9bb4', h: '#a89368', n: '#5aa6a0' }[element(s)?.art] || '#888';
export const schrift = (s) => (['H', 'S', 'F', 'Ag', 'Al'].includes(s) ? '#0f172a' : '#fff');
/** Zeichenradius: Metalle groß, Wasserstoff klein (Verhältnisse vereinfacht) */
export const radius = (s) => ({ H: 11, C: 16, N: 15.5, O: 15, F: 14.5, S: 20, P: 20, Cl: 19, Br: 21 })[s] || (element(s)?.art === 'm' ? 20 : 17);

export const zahl = (x, n = 0) => Number(x).toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n }).replace('-', '−');
export const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = (s, r) => r.querySelector(s);
export const $$ = (s, r) => [...r.querySelectorAll(s)];

export const segment = (name, optionen, aktiv, beschriftung) => `<div class="cm-seg" role="group" data-seg="${name}"${beschriftung ? ` aria-label="${beschriftung}"` : ''}>${optionen.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(aktiv)}">${t}</button>`).join('')}</div>`;
export const regler = (id, { min, max, schritt = 1, wert, name }) => `<label class="cm-regler"><span>${name}<output data-aus="${id}"></output></span><input type="range" data-r="${id}" min="${min}" max="${max}" step="${schritt}" value="${wert}"></label>`;

/** Segmente und Regler verbinden */
export function binde(el, { seg = {}, reg = {} }) {
  const klick = (e) => {
    const b = e.target.closest('[data-seg] button');
    if (!b || !el.contains(b)) return;
    const s = b.closest('[data-seg]'), f = seg[s.dataset.seg];
    if (!f) return;
    $$('button', s).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    f(b.dataset.v);
  };
  const ein = (e) => { const f = reg[e.target.dataset?.r]; if (f) f(Number(e.target.value)); };
  el.addEventListener('click', klick); el.addEventListener('input', ein);
  return () => { el.removeEventListener('click', klick); el.removeEventListener('input', ein); };
}
export const setzeAus = (el, id, t) => { const o = $(`[data-aus="${id}"]`, el); if (o) o.textContent = t; const r = $(`[data-r="${id}"]`, el); if (r) r.setAttribute('aria-valuetext', t); };

/** Bildschleife, die nur läuft, solange das Modell zu sehen ist */
export function schleife(el, tick) {
  let id = 0, sichtbar = true, alt = 0, aus = false;
  const lauf = (t) => { id = 0; if (aus) return; const dt = Math.min(.05, (t - alt) / 1000 || .016); alt = t; tick(dt, t / 1000); an(); };
  const an = () => { if (!id && sichtbar && !aus && !document.hidden) id = requestAnimationFrame(lauf); };
  const io = new IntersectionObserver((e) => { sichtbar = e.at(-1).isIntersecting; an(); });
  io.observe(el); document.addEventListener('visibilitychange', an); an();
  return () => { aus = true; cancelAnimationFrame(id); io.disconnect(); document.removeEventListener('visibilitychange', an); };
}

/** Leinwand in Gerätepunkten; zeichne(ctx, breite, hoehe) in logischen Punkten */
export function leinwand(c, hoehe) {
  const ctx = c.getContext('2d');
  const m = { b: 0, h: 0, ctx };
  const passe = () => { const d = Math.min(3, devicePixelRatio || 1), b = c.clientWidth || 320, h = typeof hoehe === 'function' ? hoehe(b) : hoehe; c.style.height = `${h}px`; c.width = Math.round(b * d); c.height = Math.round(h * d); ctx.setTransform(d, 0, 0, d, 0, 0); m.b = b; m.h = h; m.neu?.(); };
  const ro = new ResizeObserver(() => { if (Math.abs((c.clientWidth || 320) - m.b) > 1) passe(); });
  ro.observe(c); passe();
  m.weg = () => ro.disconnect();
  return m;
}
export const cssFarbe = (el, name, sonst) => getComputedStyle(el).getPropertyValue(name).trim() || sonst;

/** Kugel mit Glanz auf der Leinwand */
export function kugel(ctx, x, y, r, f, text, tf) {
  const g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
  g.addColorStop(0, `color-mix(in srgb, ${f} 55%, #fff)`); g.addColorStop(.55, f); g.addColorStop(1, `color-mix(in srgb, ${f} 78%, #000)`);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = g; ctx.fill();
  if (text) { ctx.fillStyle = tf || '#fff'; ctx.font = `700 ${Math.round(r * .85)}px Inter, system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y + .5); }
}
/** dieselbe Kugel als SVG */
export const kugelSvg = (x, y, r, s, { text = s } = {}) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${farbe(s)}" stroke="rgba(15,23,42,.28)"/><ellipse cx="${x - r * .32}" cy="${y - r * .4}" rx="${r * .34}" ry="${r * .24}" fill="#fff" opacity=".45"/>${text ? `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${r * .9}" font-weight="700" fill="${schrift(s)}">${text}</text>` : ''}</g>`;
