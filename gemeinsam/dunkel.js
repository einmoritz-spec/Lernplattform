/* Dunkles Design für Mathe, Englisch, Krimi und Meine Schüler: ein Schalter für alles, derselbe wie in der Grundschule
   (Klasse gs-dunkel am <html>, gespeichert als gsp.dunkel „1“/„0“, dort: grundschule/js/darstellung.js).
   Im <head> ohne defer laden, dann blitzt nichts hell auf. data-leiste: Farbe der Handy-Leiste im Dunkeln.
     <button data-dunkel role="switch">…  schaltet um (Aussehen: dunkel.css), ebenso <input type="checkbox" data-dunkel>
     Dunkel.stift(ctx, neu)  übersetzt die hellen Farben eines Canvas; neu() zeichnet sofort neu, wenn umgeschaltet wird
     Dunkel.pause(true)      hält die Seite hell, etwa in der Druckansicht; beim Drucken geschieht das von selbst
   Die dunklen Stylesheets baut tools/dunkel_bauen.js. */
(() => {
  'use strict';
  const html = document.documentElement, leiste = document.currentScript?.dataset.leiste, daten = document.currentScript?.dataset;
  const lies = () => { try { return localStorage.getItem('gsp.dunkel') === '1'; } catch { return an; } };
  let an = false, pausen = 0;
  an = lies();
  const istAn = () => an && !pausen;

  function zeige() {
    const d = istAn(), vorher = html.classList.contains('gs-dunkel');
    html.classList.toggle('gs-dunkel', d);
    if (daten && 'thema' in daten) html.dataset.theme = d ? 'dark' : 'light';
    document.body?.classList.toggle('ab-dunkel', d);
    if (leiste) document.querySelectorAll('meta[name="theme-color"]').forEach((m) => { m.dataset.hell ??= m.content; m.content = d ? leiste : m.dataset.hell; });
    knoepfe();
    if (vorher === d) return;
    document.querySelectorAll('canvas').forEach((c) => c.dunkelNeu?.());
    document.dispatchEvent(new CustomEvent('gs-darstellung'));
  }
  const knoepfe = () => document.querySelectorAll('[data-dunkel]').forEach((k) => { if (k.type === 'checkbox') k.checked = an; else k.setAttribute('aria-checked', String(an)); });
  function stell(neu) { an = !!neu; try { localStorage.setItem('gsp.dunkel', an ? '1' : '0'); } catch { /* gilt dann nur für diese Seite */ } zeige(); }
  function pause(ja) { pausen = Math.max(0, pausen + (ja ? 1 : -1)); zeige(); }

  /* ---------- Farben für Zeichnungen auf Canvas ---------- */
  const FEST = { '#2563eb': '#6f9bff', '#0d9488': '#4fd1bd', '#1e293b': '#e8edf6', '#0f172a': '#e8edf6', '#e11d48': '#ff7a93', '#7c3aed': '#b79bff', '#16a34a': '#4ade80', '#ea580c': '#fb923c', '#eef1f5': '#1c2332', '#e2e7ee': '#2a3346', '#334155': '#a9b5ca', '#64748b': '#94a1b8', '#475569': '#a9b5ca', '#fff': '#181e2b', '#ffffff': '#181e2b' };
  const merk = new Map();
  function rechne(s) {
    const t = s.toLowerCase(); if (FEST[t]) return FEST[t];
    let r, g, b, a = 1; const m = t.match(/^rgba?\(([^)]+)\)$/);
    if (m) [r, g, b, a = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    else if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(t)) [r, g, b] = (t.length === 4 ? [...t.slice(1)].map((x) => x + x) : t.slice(1).match(/../g)).map((x) => parseInt(x, 16));
    else return s;
    const o = Math.max(r, g, b) / 255, u = Math.min(r, g, b) / 255, l = (o + u) / 2, d = o - u, zu = (c) => `rgba(${c.join(',')},${a})`;
    if (d < .16) return zu(l > .9 ? [24, 30, 43] : l < .36 ? [232, 237, 246] : l < .7 ? [169, 181, 202] : [70, 83, 108]);
    if (a < .3 || l > .7) return s;
    const f = (.72 - l) / (1 - l);   // bunt: zur Helligkeit .72 hin mit Weiß mischen
    return zu([r, g, b].map((x) => Math.round(x + (255 - x) * Math.max(0, f))));
  }
  const farbe = (s) => { if (!istAn() || typeof s !== 'string') return s; if (!merk.has(s)) merk.set(s, rechne(s)); return merk.get(s); };
  function stift(ctx, neu) {
    if (neu) ctx.canvas.dunkelNeu = neu;
    if (ctx.dunkelStift) return ctx;
    for (const p of ['fillStyle', 'strokeStyle']) {
      const e = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, p);
      Object.defineProperty(ctx, p, { configurable: true, get() { return e.get.call(this); }, set(v) { e.set.call(this, farbe(v)); } });
    }
    ctx.dunkelStift = true; return ctx;
  }

  window.Dunkel = { an: () => an, sichtbar: istAn, stell, pause, farbe, stift };
  zeige();
  document.addEventListener('DOMContentLoaded', zeige);
  document.addEventListener('click', (e) => { const k = e.target.closest?.('button[data-dunkel]'); if (k) stell(!an); });
  document.addEventListener('change', (e) => { if (e.target.matches?.('input[data-dunkel]')) stell(e.target.checked); });
  addEventListener('storage', (e) => { if (e.key === 'gsp.dunkel' || e.key === null) { an = lies(); zeige(); } });
  addEventListener('pageshow', (e) => { if (e.persisted) { an = lies(); zeige(); } });
  let druckt = false;
  addEventListener('beforeprint', () => { if (!druckt) { druckt = true; pause(true); } });
  addEventListener('afterprint', () => { if (druckt) { druckt = false; pause(false); } });
})();
