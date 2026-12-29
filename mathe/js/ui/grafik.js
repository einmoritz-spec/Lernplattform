// Koordinatensystem als Baustein: gleiche Einheiten, Zoom (Rad, Knöpfe, zwei Finger), Verschieben.

import { Plane } from './ebene.js';
import { icon } from './icons.js';

export const FARBEN = ['#2563eb', '#e11d48', '#0d9488', '#7c3aed', '#d97706', '#0f172a'];

const begrenzt = (zoom) => Math.max(0.02, Math.min(50, zoom));

export class Grafik {
  constructor(huelle, { mitte = { x: 0, y: 0 }, einheiten = { x: 10, y: 8 }, zeiger = null, extra = null } = {}) {
    this.zeiger = zeiger;   // { down(q, e) → true wenn übernommen, move(q, e), up(q, e), hover(q) }
    this.extra = extra;     // (ebene) → zusätzlich zeichnen
    this.huelle = huelle;
    huelle.classList.add('grafik');
    huelle.innerHTML = `<canvas></canvas>
      <div class="grafik-zoom">
        <button data-z="rein" aria-label="Hineinzoomen" data-tip="Hineinzoomen">${icon('plus')}</button>
        <button data-z="raus" aria-label="Herauszoomen" data-tip="Herauszoomen">${icon('minus')}</button>
        <button data-z="null" aria-label="Ausschnitt zurücksetzen" data-tip="Ausschnitt zurücksetzen">${icon('reset')}</button>
      </div>`;
    this.canvas = huelle.querySelector('canvas');
    this.view = { xMin: -5, xMax: 5, yMin: -4, yMax: 4 };
    this.ebene = new Plane(this.canvas, this.view);
    this.start = { ...mitte };
    this.einheiten = einheiten;
    this.kam = { cx: mitte.x, cy: mitte.y, zoom: 1 };
    this.inhalt = { funktionen: [], punkte: [], kreuze: [], flaechen: [], polygone: [], texte: [], boegen: [], raster: true };
    this._frame = 0;

    huelle.querySelector('[data-z="rein"]').onclick = () => this.zoomUm(0.8);
    huelle.querySelector('[data-z="raus"]').onclick = () => this.zoomUm(1.25);
    huelle.querySelector('[data-z="null"]').onclick = () => { this.kam = { cx: this.start.x, cy: this.start.y, zoom: 1 }; this.neu(); this.beiAnsicht?.(); };
    this._gesten();
    this.canvas.dunkelNeu = () => this.zeichne();
    new ResizeObserver(() => this.neu()).observe(huelle);
  }

  setze(inhalt) { Object.assign(this.inhalt, inhalt); this.neu(); }
  zentriere(x, y) { this.start = { x, y }; this.kam.cx = x; this.kam.cy = y; this.neu(); }

  groesse() { const r = this.canvas.getBoundingClientRect(); return { w: Math.max(1, r.width), h: Math.max(1, r.height) }; }
  basis(w, h) { return Math.min(w / this.einheiten.x, h / this.einheiten.y); }
  // Einheit je Achse (bei einheiten.frei unabhängig skaliert, sonst gleich)
  einheitXY(w, h) {
    const z = this.kam.zoom;
    if (this.einheiten.frei) return { ux: (w / this.einheiten.x) * z, uy: (h / this.einheiten.y) * z };
    const u = this.basis(w, h) * z; return { ux: u, uy: u };
  }

  _ansicht() {
    const { w, h } = this.groesse();
    const { ux, uy } = this.einheitXY(w, h);
    Object.assign(this.view, {
      xMin: this.kam.cx - w / 2 / ux, xMax: this.kam.cx + w / 2 / ux,
      yMin: this.kam.cy - h / 2 / uy, yMax: this.kam.cy + h / 2 / uy,
    });
  }

  zoomUm(f, q) {
    const { w, h } = this.groesse();
    q ??= { x: w / 2, y: h / 2 };
    this._ansicht();
    const a = this.ebene.toMath(q.x, q.y);
    const zoom = begrenzt(this.kam.zoom / f);
    this.kam.zoom = zoom;
    const { ux, uy } = this.einheitXY(w, h);
    this.kam = { zoom, cx: a.x - (q.x - w / 2) / ux, cy: a.y + (q.y - h / 2) / uy };
    this.neu();
    this.beiAnsicht?.();
  }

  verschiebe(dx, dy) {
    const { w, h } = this.groesse();
    const { ux, uy } = this.einheitXY(w, h);
    this.kam.cx -= dx / ux; this.kam.cy += dy / uy;
    this.neu();
    this.beiAnsicht?.();
  }

  _gesten() {
    const c = this.canvas;
    const finger = new Map();
    let geste = null, zug = null, eigen = null;
    const lokal = (e) => { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

    c.addEventListener('pointerdown', (e) => {
      c.setPointerCapture(e.pointerId);
      finger.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (finger.size === 2) {
        const [a, b] = [...finger.values()];
        this._ansicht();
        const r = c.getBoundingClientRect();
        const m = { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top };
        geste = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, z0: this.kam.zoom, anker: this.ebene.toMath(m.x, m.y) };
        if (eigen) { this.zeiger?.abbruch?.(); eigen = null; }
        zug = null;
      } else if (finger.size === 1) {
        this._ansicht();
        if (e.button === 0 && this.zeiger?.down(lokal(e), e)) { eigen = e.pointerId; this.neu(); return; }
        zug = { x: e.clientX, y: e.clientY };
      }
    });
    c.addEventListener('pointermove', (e) => {
      if (!finger.has(e.pointerId)) { if (e.pointerType === 'mouse') { this._ansicht(); this.zeiger?.hover?.(lokal(e), e); } return; }
      if (eigen === e.pointerId) { this._ansicht(); this.zeiger.move(lokal(e), e); this.neu(); finger.set(e.pointerId, { x: e.clientX, y: e.clientY }); return; }
      finger.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (geste && finger.size >= 2) {
        const [a, b] = [...finger.values()];
        const r = c.getBoundingClientRect();
        const m = { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top };
        const { w, h } = this.groesse();
        const zoom = begrenzt(geste.z0 * Math.hypot(a.x - b.x, a.y - b.y) / geste.d0);
        this.kam.zoom = zoom;
        const { ux, uy } = this.einheitXY(w, h);
        this.kam = { zoom, cx: geste.anker.x - (m.x - w / 2) / ux, cy: geste.anker.y + (m.y - h / 2) / uy };
        this.neu();
        this.beiAnsicht?.();
      } else if (zug) {
        this.verschiebe(e.clientX - zug.x, e.clientY - zug.y);
        zug = { x: e.clientX, y: e.clientY };
      }
    });
    const ende = (e) => {
      if (eigen === e.pointerId) { this.zeiger.up?.(lokal(e), e); eigen = null; this.neu(); }
      finger.delete(e.pointerId);
      if (finger.size < 2) geste = null;
      if (!finger.size) zug = null;
    };
    c.addEventListener('pointerup', ende);
    c.addEventListener('pointercancel', ende);
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      const k = e.ctrlKey ? Math.exp(e.deltaY * 0.01) : e.deltaY > 0 ? 1.12 : 1 / 1.12;
      this.zoomUm(k, lokal(e));
    }, { passive: false });
  }

  neu() {
    if (!this._frame) this._frame = requestAnimationFrame(() => { this._frame = 0; this.zeichne(); });
  }

  // Fläche zwischen f und g (oder x-Achse) von a bis b
  _flaeche(p, { f, g = () => 0, a, b, farbe = FARBEN[0] }) {
    const { ctx } = p, n = 240, k = (y) => (Number.isFinite(y) ? Math.max(-1e4, Math.min(1e4, y)) : 0);
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; ctx[i ? 'lineTo' : 'moveTo'](p.px(x), p.py(k(f(x)))); }
    for (let i = n; i >= 0; i--) { const x = a + ((b - a) * i) / n; ctx.lineTo(p.px(x), p.py(k(g(x)))); }
    ctx.closePath(); ctx.fillStyle = farbe; ctx.globalAlpha = 0.18; ctx.fill(); ctx.restore();
  }

  _polygon(p, { punkte, farbe = FARBEN[0], fuellen = true, breite = 2.4 }) {
    const { ctx } = p;
    ctx.save(); ctx.beginPath();
    punkte.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](p.px(x), p.py(y)));
    ctx.closePath();
    if (fuellen) { ctx.globalAlpha = 0.1; ctx.fillStyle = farbe; ctx.fill(); ctx.globalAlpha = 1; }
    ctx.strokeStyle = farbe; ctx.lineWidth = breite; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  }

  // Winkelbogen an (x, y) von Richtung a nach b (Bogenmaß, mathematisch positiv)
  _bogen(p, { x, y, a, b, r = 26, farbe = '#e11d48', recht = false }) {
    const { ctx } = p, X = p.px(x), Y = p.py(y);
    ctx.save(); ctx.strokeStyle = farbe; ctx.fillStyle = farbe; ctx.lineWidth = 1.8;
    if (recht) {
      const s = r * 0.6, u = [Math.cos(a), -Math.sin(a)], v = [Math.cos(b), -Math.sin(b)];
      ctx.beginPath(); ctx.moveTo(X + u[0] * s, Y + u[1] * s); ctx.lineTo(X + (u[0] + v[0]) * s, Y + (u[1] + v[1]) * s); ctx.lineTo(X + v[0] * s, Y + v[1] * s); ctx.stroke();
      ctx.beginPath(); ctx.arc(X + (u[0] + v[0]) * s * 0.5, Y + (u[1] + v[1]) * s * 0.5, 1.8, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.globalAlpha = 0.15; ctx.beginPath(); ctx.moveTo(X, Y); ctx.arc(X, Y, r, -a, -b, true); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(X, Y, r, -a, -b, true); ctx.stroke();
    }
    ctx.restore();
  }

  zeichne() {
    this._ansicht();
    const p = this.ebene;
    p.begin();
    if (this.inhalt.raster !== false) p.grid();
    this.extra?.vorher?.(p);
    for (const pg of this.inhalt.polygone || []) this._polygon(p, pg);
    for (const b of this.inhalt.boegen || []) this._bogen(p, b);
    for (const fl of this.inhalt.flaechen || []) this._flaeche(p, fl);
    for (const f of this.inhalt.funktionen) {
      if (f.sichtbar === false) continue;
      if (f.gestrichelt) { p.ctx.save(); p.ctx.setLineDash([7, 6]); }
      p.curve(f.f, f.farbe || FARBEN[0], f.breite || 2.8);
      if (f.gestrichelt) p.ctx.restore();
    }
    this.extra?.nachher?.(p);
    for (const k of this.inhalt.kreuze) p.cross(k.x, k.y ?? 0, k.farbe);
    for (const q of this.inhalt.punkte) {
      p.point(q.x, q.y, q.farbe || FARBEN[0], q.r || 5.5);
      if (q.label) p.label(q.label, q.x, q.y, q.farbe || FARBEN[0], { align: 'left', base: 'bottom', dx: 8, dy: -6 });
    }
    for (const t of this.inhalt.texte || []) p.label(t.text, t.x, t.y, t.farbe || '#0f172a', { base: 'middle', size: t.size || 14 });
    this.extra?.oben?.(p);
  }
}
