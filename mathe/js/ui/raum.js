// 3D-Darstellung auf Canvas: drehen (ziehen), zoomen (Rad / zwei Finger), Doppelklick = zurücksetzen
// Objekte: { art: 'punkt'|'vektor'|'strecke'|'gerade'|'ebene'|'dreieck', … , farbe, name }

import { add, sub, mal, kreuz, skalar, betrag } from '../core/raum.js';

const START = { phi: 0.5, theta: 0.32 };
const ACHSE = '#475569', GITTER = 'rgba(148, 163, 184, .28)', TEXT = '#334155';

export class Raum3D {
  constructor(huelle, { bereich = 5 } = {}) {
    this.huelle = huelle;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'raum-canvas';
    huelle.append(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    window.Dunkel?.stift(this.ctx, () => this.zeichne());
    this.objekte = [];
    this.festBereich = null;
    this.bereich = bereich;
    this.zoom = 1;
    this.gitter = { xy: true, xz: false, yz: false };
    Object.assign(this, START);
    this._zeiger = new Map();
    this._ereignisse();
    this._ro = new ResizeObserver(() => this.neu());
    this._ro.observe(huelle);
  }

  zerstoeren() { this._ro.disconnect(); }

  setze(objekte, { bereich } = {}) {
    this.objekte = objekte || [];
    this.festBereich = bereich || null;
    this._passeBereich();
    this.neu();
  }

  setzeGitter(g) { this.gitter = { ...this.gitter, ...g }; this.neu(); }

  zuruecksetzen() { Object.assign(this, START); this.zoom = 1; this.neu(); }

  _passeBereich() {
    if (this.festBereich) { this.bereich = this.festBereich; return; }
    let m = 4;
    const pk = (p) => { if (p) for (const v of p) if (Number.isFinite(v)) m = Math.max(m, Math.abs(v)); };
    for (const o of this.objekte) {
      // Schnittpunkte mit ins Bild holen, sehr weit entfernte aber nicht
      if (o.hilfe) { if (o.art === 'punkt' && o.p.every((v) => Math.abs(v) <= 15)) pk(o.p); continue; }
      if (o.art === 'punkt') pk(o.p);
      if (o.art === 'vektor') { pk(o.von || [0, 0, 0]); pk(add(o.von || [0, 0, 0], o.v)); }
      if (o.art === 'strecke') { pk(o.a); pk(o.b); }
      if (o.art === 'dreieck') o.ecken.forEach(pk);
      if (o.art === 'gerade') pk(o.p);
    }
    // große Zahlen: Bereich auf ein Vielfaches der Karobreite runden
    this.bereich = Math.ceil(Math.min(m, 1e9) + 1);
    const k = karo(this.bereich);
    this.bereich = Math.ceil(this.bereich / k) * k;
  }

  // ---------- Projektion ----------
  _kamera() {
    const { phi, theta } = this;
    const dir = [Math.cos(theta) * Math.cos(phi), Math.cos(theta) * Math.sin(phi), Math.sin(theta)];
    const rechts = [-Math.sin(phi), Math.cos(phi), 0];
    const oben = [-Math.sin(theta) * Math.cos(phi), -Math.sin(theta) * Math.sin(phi), Math.cos(theta)];
    return { dir, rechts, oben };
  }

  p2(p) {
    const { dir, rechts, oben } = this._k;
    const tiefe = skalar(p, dir);
    const D = this.bereich * 7;
    const f = D / (D - tiefe);
    return { x: this.w / 2 + skalar(p, rechts) * this.s * f, y: this.h / 2 - skalar(p, oben) * this.s * f, t: tiefe };
  }

  neu() {
    if (this._frame) return;
    this._frame = requestAnimationFrame(() => { this._frame = 0; this.zeichne(); });
  }

  // ---------- Zeichnen ----------
  zeichne() {
    const r = this.huelle.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dpr = window.devicePixelRatio || 1;
    if (this.canvas.width !== Math.round(r.width * dpr) || this.canvas.height !== Math.round(r.height * dpr)) {
      this.canvas.width = Math.round(r.width * dpr); this.canvas.height = Math.round(r.height * dpr);
    }
    this.w = r.width; this.h = r.height;
    const c = this.ctx;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, this.w, this.h);
    this.s = (Math.min(this.w, this.h) / (this.bereich * 2.75)) * this.zoom;
    this._k = this._kamera();
    const R = this.bereich;

    // Gitter (Karos) in den gewählten Koordinatenebenen
    c.lineWidth = 1;
    const ebenen = { xy: [0, 1], xz: [0, 2], yz: [1, 2] };
    const farben = { xy: GITTER, xz: 'rgba(13, 148, 136, .22)', yz: 'rgba(124, 58, 237, .2)' };
    for (const [name, [a, b]] of Object.entries(ebenen)) {
      if (!this.gitter[name]) continue;
      c.strokeStyle = farben[name];
      const k = karo(R);
      for (let i = -R; i <= R; i += k) {
        const p1 = [0, 0, 0], p2 = [0, 0, 0], q1 = [0, 0, 0], q2 = [0, 0, 0];
        p1[a] = i; p1[b] = -R; p2[a] = i; p2[b] = R;
        q1[a] = -R; q1[b] = i; q2[a] = R; q2[b] = i;
        this._linie(p1, p2); this._linie(q1, q2);
      }
    }

    // Flächen (Ebenen, Dreiecke) von hinten nach vorne
    const flaechen = [];
    for (const o of this.objekte) {
      if (o.sichtbar === false) continue;
      if (o.art === 'ebene') { const poly = ebeneImWuerfel(o.n, o.d, R); if (poly.length >= 3) flaechen.push({ o, poly }); }
      if (o.art === 'dreieck') flaechen.push({ o, poly: o.ecken });
    }
    flaechen.sort((a, b) => mitteTiefe(this, a.poly) - mitteTiefe(this, b.poly));
    for (const { o, poly } of flaechen) this._flaeche(poly, o.farbe, o.art === 'ebene' ? 0.13 : 0.22);

    this._achsen();

    // Linien und Vektoren
    for (const o of this.objekte) {
      if (o.sichtbar === false) continue;
      c.strokeStyle = o.farbe; c.fillStyle = o.farbe;
      if (o.art === 'gerade') {
        const ab = geradeImWuerfel(o.p, o.v, R);
        if (ab) { c.lineWidth = 2.4; this._linie(ab[0], ab[1]); if (o.name) this._text(o.name, ab[1], o.farbe, 8, -8, true); }
      }
      if (o.art === 'strecke') { c.lineWidth = 2.4; if (o.gestrichelt) c.setLineDash([6, 5]); this._linie(o.a, o.b); c.setLineDash([]); }
      if (o.art === 'vektor') {
        const a = o.von || [0, 0, 0], b = add(a, o.v);
        c.lineWidth = 2.6; this._pfeil(a, b, o.farbe);
        if (o.name) this._text(o.name, add(a, mal(o.v, 0.55)), o.farbe, 8, -6, true, true);
      }
      if (o.art === 'dreieck') { c.lineWidth = 1.8; for (let i = 0; i < 3; i++) this._linie(o.ecken[i], o.ecken[(i + 1) % 3]); }
      if (o.art === 'ebene' && o.name) {
        const poly = ebeneImWuerfel(o.n, o.d, R);
        if (poly.length) { const m = poly.reduce((s, p) => add(s, p), [0, 0, 0]).map((v) => v / poly.length); this._text(o.name, m, o.farbe, 0, 0, true); }
      }
    }

    // Punkte (mit Lotlinien in die xy-Ebene)
    const punkte = this.objekte.filter((o) => o.art === 'punkt' && o.sichtbar !== false).sort((a, b) => this.p2(a.p).t - this.p2(b.p).t);
    for (const o of punkte) {
      if (o.lot !== false && Math.abs(o.p[2]) > 1e-9 && Math.abs(o.p[0]) <= R && Math.abs(o.p[1]) <= R) {
        c.strokeStyle = 'rgba(100,116,139,.55)'; c.lineWidth = 1; c.setLineDash([3, 4]);
        this._linie([o.p[0], o.p[1], 0], o.p);
        this._linie([o.p[0], 0, 0], [o.p[0], o.p[1], 0]);
        this._linie([0, o.p[1], 0], [o.p[0], o.p[1], 0]);
        c.setLineDash([]);
      }
      const q = this.p2(o.p);
      c.fillStyle = o.farbe; c.beginPath(); c.arc(q.x, q.y, o.klein ? 3.5 : 5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke();
      if (o.name) this._text(o.name, o.p, o.farbe, 9, -8, true);
    }
  }

  _linie(a, b) {
    const p = this.p2(a), q = this.p2(b), c = this.ctx;
    c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke();
  }

  _pfeil(a, b, farbe) {
    const c = this.ctx, p = this.p2(a), q = this.p2(b);
    const dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy);
    if (l < 1) return;
    const k = Math.min(13, l * 0.4), ux = dx / l, uy = dy / l;
    c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x - ux * k * 0.8, q.y - uy * k * 0.8); c.stroke();
    c.fillStyle = farbe; c.beginPath();
    c.moveTo(q.x, q.y); c.lineTo(q.x - ux * k - uy * k * 0.42, q.y - uy * k + ux * k * 0.42); c.lineTo(q.x - ux * k + uy * k * 0.42, q.y - uy * k - ux * k * 0.42);
    c.closePath(); c.fill();
  }

  _flaeche(poly, farbe, alpha) {
    const c = this.ctx;
    c.beginPath();
    poly.forEach((p, i) => { const q = this.p2(p); c[i ? 'lineTo' : 'moveTo'](q.x, q.y); });
    c.closePath();
    c.save(); c.globalAlpha = alpha; c.fillStyle = farbe; c.fill(); c.restore();
    c.save(); c.globalAlpha = 0.55; c.strokeStyle = farbe; c.lineWidth = 1; c.stroke(); c.restore();
  }

  _text(t, p, farbe, dx = 0, dy = 0, fett = false, mitHinterlegung = false) {
    const c = this.ctx, q = this.p2(p);
    c.font = `${fett ? 600 : 500} 13px Inter, system-ui, sans-serif`;
    c.textAlign = 'left'; c.textBaseline = 'middle';
    if (mitHinterlegung) { c.save(); c.fillStyle = 'rgba(255,255,255,.8)'; const w = c.measureText(t).width; c.fillRect(q.x + dx - 2, q.y + dy - 9, w + 4, 18); c.restore(); }
    c.fillStyle = farbe; c.fillText(String(t).replace(/_\{?(\d)\}?/g, (_, z) => '₀₁₂₃₄₅₆₇₈₉'[z]), q.x + dx, q.y + dy); // E_1 als E₁
  }

  _achsen() {
    const c = this.ctx, R = this.bereich + 0.8;
    let schritt = 1;
    for (let z = 1; this.s * schritt < 28; z *= 10) schritt = [z * 2, z * 5, z * 10].find((k) => this.s * k >= 28) || z * 10;
    [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]].forEach(([n, e]) => {
      c.strokeStyle = ACHSE; c.lineWidth = 1.4;
      this._pfeil(mal(e, -this.bereich), mal(e, R), ACHSE);
      this._text(n, mal(e, R + 0.35), ACHSE, -4, 0, true);
      c.font = '500 11px Inter, system-ui, sans-serif'; c.fillStyle = TEXT;
      for (let i = -this.bereich; i <= this.bereich; i += schritt) {
        if (!i) continue;
        const q = this.p2(mal(e, i));
        c.strokeStyle = ACHSE; c.lineWidth = 1;
        c.beginPath(); c.moveTo(q.x - 3, q.y); c.lineTo(q.x + 3, q.y); c.stroke();
        c.textAlign = 'center'; c.textBaseline = 'top';
        c.fillStyle = 'rgba(71,85,105,.85)';
        c.fillText(String(i).replace('-', '−'), q.x + (n === 'z' ? -12 : 0), q.y + (n === 'z' ? -6 : 5));
      }
    });
  }

  // ---------- Bedienung ----------
  _ereignisse() {
    const el = this.canvas;
    el.style.touchAction = 'none';
    el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); this._zeiger.set(e.pointerId, { x: e.clientX, y: e.clientY }); this._pinch = null; });
    el.addEventListener('pointermove', (e) => {
      const alt = this._zeiger.get(e.pointerId);
      if (!alt) return;
      const neu = { x: e.clientX, y: e.clientY };
      if (this._zeiger.size === 1) {
        this.phi -= (neu.x - alt.x) * 0.008;
        this.theta = Math.max(-1.45, Math.min(1.45, this.theta + (neu.y - alt.y) * 0.008));
      } else if (this._zeiger.size === 2) {
        const [a, b] = [...this._zeiger.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        this._zeiger.set(e.pointerId, neu);
        const [a2, b2] = [...this._zeiger.values()];
        const d2 = Math.hypot(a2.x - b2.x, a2.y - b2.y);
        if (d > 0) this.zoom = Math.max(0.3, Math.min(6, this.zoom * (d2 / d)));
      }
      this._zeiger.set(e.pointerId, neu);
      this.neu();
    });
    const ende = (e) => this._zeiger.delete(e.pointerId);
    el.addEventListener('pointerup', ende); el.addEventListener('pointercancel', ende);
    el.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom = Math.max(0.3, Math.min(6, this.zoom * Math.exp(-e.deltaY * 0.0015))); this.neu(); }, { passive: false });
    el.addEventListener('dblclick', () => this.zuruecksetzen());
  }
}

// ---------- Hilfen ----------
// Karobreite: 1, bei großem Bereich 2, 5, 10 … (höchstens etwa 24 Linien je Richtung)
function karo(R) {
  for (let z = 1; ; z *= 10) for (const k of [z, 2 * z, 5 * z]) if (R / k <= 12) return k;
}
function mitteTiefe(r, poly) { return poly.reduce((s, p) => s + r.p2(p).t, 0) / poly.length; }

// Schnitt der Ebene n·x = d mit dem Würfel [-R, R]³ als Vieleck
export function ebeneImWuerfel(n, d, R) {
  const ecken = [];
  for (const x of [-R, R]) for (const y of [-R, R]) for (const z of [-R, R]) ecken.push([x, y, z]);
  const kanten = [];
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
    const diff = ecken[i].reduce((s, v, k) => s + (v !== ecken[j][k] ? 1 : 0), 0);
    if (diff === 1) kanten.push([ecken[i], ecken[j]]);
  }
  const pkt = [];
  for (const [a, b] of kanten) {
    const fa = skalar(n, a) - d, fb = skalar(n, b) - d;
    if (fa * fb > 0 || fa === fb) continue;
    const t = fa / (fa - fb);
    const p = add(a, mal(sub(b, a), t));
    if (!pkt.some((q) => betrag(sub(p, q)) < 1e-9)) pkt.push(p);
  }
  if (pkt.length < 3) return [];
  const m = pkt.reduce((s, p) => add(s, p), [0, 0, 0]).map((v) => v / pkt.length);
  const u = sub(pkt[0], m), w = kreuz(n, u);
  return pkt.sort((p, q) => Math.atan2(skalar(sub(p, m), w), skalar(sub(p, m), u)) - Math.atan2(skalar(sub(q, m), w), skalar(sub(q, m), u)));
}

// Gerade p + t·v auf den Würfel [-R, R]³ beschränken
export function geradeImWuerfel(p, v, R) {
  let lo = -Infinity, hi = Infinity;
  for (let k = 0; k < 3; k++) {
    if (Math.abs(v[k]) < 1e-12) { if (Math.abs(p[k]) > R) return null; continue; }
    let a = (-R - p[k]) / v[k], b = (R - p[k]) / v[k];
    if (a > b) [a, b] = [b, a];
    lo = Math.max(lo, a); hi = Math.min(hi, b);
  }
  if (lo > hi) return null;
  return [add(p, mal(v, lo)), add(p, mal(v, hi))];
}
