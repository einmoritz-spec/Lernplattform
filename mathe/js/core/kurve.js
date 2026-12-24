// Merkmale von Funktionsgraphen: Nullstellen, Extrem-, Wende-, Schnittpunkte, Tangente, Integral.
// Ganzrational → exakt (Brüche und Wurzeln), sonst numerisch im sichtbaren Bereich.

import { Bruch } from './bruch.js';
import { Zahl } from './zahl.js';
import { Polynom, alsPolynom } from './polynom.js';
import { loesePolynom } from './loesen.js';
import { auswerten, variablen } from './ausdruck.js';
import { derivative, secondDerivative, findRoots, stetigBei, hatLuecke } from './numerik.js';

const dez = (x, n = 2) => {
  const r = Math.abs(x) < 0.5 * 10 ** -n ? 0 : +x.toFixed(n);
  return String(r).replace('.', '{,}');
};

// Parameter (alle Variablen außer x) durch Zahlen ersetzen
export function einsetzen(k, werte) {
  if (k.t === 'var' && k.name !== 'x' && k.name in werte) return { t: 'zahl', b: Bruch.ausDezimal(+werte[k.name].toFixed(6)) };
  if (k.t === 'op') return { ...k, a: einsetzen(k.a, werte), b: einsetzen(k.b, werte) };
  if (k.t === 'neg' || k.t === 'fn') return { ...k, a: einsetzen(k.a, werte) };
  return k;
}

export const parameterVon = (baum) => [...variablen(baum)].filter((v) => v !== 'x' && v !== 'y');

// exakte Zahl in Polynom einsetzen (Horner mit Wurzelzahlen)
function wertExakt(p, z) {
  let r = new Zahl(0);
  for (let i = p.k.length - 1; i >= 0; i--) r = r.mul(z).add(new Zahl(p.k[i]));
  return r;
}

function punkt(x, y, extra = {}) {
  const exakt = x instanceof Zahl;
  const xw = exakt ? x.wert : x;
  const yw = y instanceof Zahl ? y.wert : y;
  return {
    x: xw, y: yw, exakt,
    xTex: exakt ? x.tex() : `\\approx ${dez(xw)}`,
    yTex: y instanceof Zahl ? (y.rational || y.tex().length < 22 ? y.tex() : `\\approx ${dez(yw)}`) : `\\approx ${dez(yw)}`,
    ...extra,
  };
}

// Polynom mit nicht zu „krummen“ Koeffizienten?
const brauchbar = (p) => p && p.grad >= 0 && p.grad <= 8 && p.k.every((c) => c.n <= 1e6 && Math.abs(c.z) <= 1e9);

export class Kurve {
  constructor(baum, werte = {}) {
    this.baum = einsetzen(baum, werte);
    this.f = (x) => { try { return auswerten(this.baum, { x }); } catch { return NaN; } };
    const p = alsPolynom(this.baum);
    this.poly = brauchbar(p) ? p : null;
    this.ganz = !!this.poly;
    this.fp = this.poly ? ((d) => (x) => d.wert(x))(this.poly.ableitung()) : derivative(this.f);
    this.fpp = this.poly ? ((d) => (x) => d.wert(x))(this.poly.ableitung().ableitung()) : secondDerivative(this.f);
  }

  y(x) { return this.poly && x instanceof Zahl ? wertExakt(this.poly, x) : this.f(x instanceof Zahl ? x.wert : x); }

  nullstellen(ber) {
    if (this.poly) {
      if (this.poly.grad <= 0) return [];
      const r = loesePolynom(this.poly);
      if (r.exakt) return r.loesungen.map((z) => punkt(z, new Zahl(0)));
      return r.loesungen.map((z) => punkt(z.wert, 0));
    }
    return findRoots(this.f, ber.xMin, ber.xMax, 1200).map((x) => punkt(x, 0));
  }

  extrema(ber) {
    const liste = [];
    if (this.poly) {
      const d = this.poly.ableitung();
      if (d.grad <= 0) return [];
      const r = loesePolynom(d);
      for (const z of r.loesungen) {
        const x = r.exakt ? z : z.wert;
        const xw = r.exakt ? z.wert : z.wert;
        const k = this.fpp(xw);
        let art;
        if (Math.abs(k) > 1e-9) art = k < 0 ? 'HP' : 'TP';
        else {
          const l = this.fp(xw - 1e-3), rr = this.fp(xw + 1e-3);
          art = l > 0 && rr < 0 ? 'HP' : l < 0 && rr > 0 ? 'TP' : 'SP';
        }
        if (art === 'SP') continue;
        liste.push(punkt(x, r.exakt ? this.y(z) : this.f(xw), { art }));
      }
      return liste;
    }
    const d = Math.max(0.01, (ber.xMax - ber.xMin) * 0.002);
    for (const x of findRoots(this.fp, ber.xMin, ber.xMax, 1200)) {
      if (!stetigBei(this.f, x)) continue;   // Polstelle, kein Extrempunkt
      const l = this.fp(x - d), r = this.fp(x + d);
      if (l > 0 && r < 0) liste.push(punkt(x, this.f(x), { art: 'HP' }));
      else if (l < 0 && r > 0) liste.push(punkt(x, this.f(x), { art: 'TP' }));
    }
    return liste;
  }

  wendepunkte(ber) {
    const liste = [];
    if (this.poly) {
      const d2 = this.poly.ableitung().ableitung();
      if (d2.grad <= 0) return [];
      const r = loesePolynom(d2);
      const d3 = d2.ableitung();
      for (const z of r.loesungen) {
        const xw = z.wert;
        const wechsel = Math.abs(d3.wert(xw)) > 1e-9 || d2.wert(xw - 1e-3) * d2.wert(xw + 1e-3) < 0;
        if (!wechsel) continue;
        const sattel = Math.abs(this.fp(xw)) < 1e-9;
        liste.push(punkt(r.exakt ? z : xw, r.exakt ? this.y(z) : this.f(xw), { art: sattel ? 'SP' : 'WP', m: this.fp(xw) }));
      }
      return liste;
    }
    const d = Math.max(0.02, (ber.xMax - ber.xMin) * 0.004);
    for (const x of findRoots(this.fpp, ber.xMin, ber.xMax, 1200)) {
      // Knick oder Polstelle: kein Wendepunkt
      const h = 2e-3 * Math.max(1, Math.abs(x)), sprung = Math.abs(this.fp(x + h) - this.fp(x - h));
      if (!stetigBei(this.f, x) || !(sprung < Math.max(0.05, 0.05 * Math.abs(this.fp(x))))) continue;
      const l = this.fpp(x - d), r = this.fpp(x + d);
      if (Math.abs(l) > 1e-3 && Math.abs(r) > 1e-3 && l * r < 0) liste.push(punkt(x, this.f(x), { art: Math.abs(this.fp(x)) < 1e-6 ? 'SP' : 'WP', m: this.fp(x) }));
    }
    return liste;
  }

  // Hat der Graph bei x0 eine Tangente? (definiert, ohne Knick, nicht senkrecht)
  glattBei(x0) {
    if (this.poly) return true;
    if (!stetigBei(this.f, x0)) return false;
    const h = 1e-6 * Math.max(1, Math.abs(x0)), y = this.f(x0);
    const l = (y - this.f(x0 - h)) / h, r = (this.f(x0 + h) - y) / h;
    return Math.abs(l - r) < 1e-3 * (1 + Math.abs(l) + Math.abs(r)) && Math.abs(l) < 1e5;
  }

  // Tangente an der Stelle x0: y = m·x + n
  tangente(x0) {
    if (!this.glattBei(x0)) return { fehlt: true, x0, y0: this.f(x0), tex: `\\text{keine Tangente bei } x = ${dez(x0)}` };
    const xb = Math.abs(x0 * 100 - Math.round(x0 * 100)) < 1e-9 ? Bruch.ausDezimal(+x0.toFixed(2)) : null;
    if (this.poly && xb) {
      const m = this.poly.ableitung().wertExakt(xb), y0 = this.poly.wertExakt(xb);
      const n = y0.sub(m.mul(xb));
      return { m: m.wert, n: n.wert, x0, y0: y0.wert, tex: geradeTex(m, n), exakt: true };
    }
    const m = this.fp(x0), y0 = this.f(x0), n = y0 - m * x0;
    return { m, n, x0, y0, tex: geradeTex(m, n), exakt: false };
  }

  normale(x0) {
    const t = this.tangente(x0);
    if (t.fehlt) return { ...t, tex: `\\text{keine Normale bei } x = ${dez(x0)}` };
    if (Math.abs(t.m) < 1e-9) return { senkrecht: true, x0, y0: t.y0, tex: `x = ${dez(x0)}` };
    if (this.poly && t.exakt) {
      const xb = Bruch.ausDezimal(+x0.toFixed(2));
      const mT = this.poly.ableitung().wertExakt(xb);
      const m = new Bruch(-1).div(mT), y0 = this.poly.wertExakt(xb);
      const n = y0.sub(m.mul(xb));
      return { m: m.wert, n: n.wert, x0, y0: y0.wert, tex: geradeTex(m, n) };
    }
    const m = -1 / t.m;
    return { m, n: t.y0 - m * x0, x0, y0: t.y0, tex: geradeTex(m, t.y0 - m * x0) };
  }

  // bestimmtes Integral von a bis b
  integral(a, b) {
    const rund = (v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-9;
    if (this.poly && rund(a) && rund(b)) {
      const F = new Polynom([0, ...this.poly.k.map((c, i) => c.div(i + 1))]);
      const w = F.wertExakt(Bruch.ausDezimal(+b.toFixed(2))).sub(F.wertExakt(Bruch.ausDezimal(+a.toFixed(2))));
      return { wert: w.wert, bruch: w, tex: w.ganz || w.n <= 1000 ? w.tex() : `\\approx ${dez(w.wert, 3)}`, exakt: true };
    }
    const lo = Math.min(a, b), hi = Math.max(a, b);
    if (!this.poly && hatLuecke(this.f, lo, hi)) return { wert: NaN, tex: '', exakt: false, fehlt: true };
    const n = 2000, h = (b - a) / n;
    // Randwerte bei behebbaren Lücken knapp daneben nehmen
    const rand = (x, d) => (Number.isFinite(this.f(x)) ? this.f(x) : this.f(x + d * 1e-12));
    let s = rand(a, h) + rand(b, -h);
    for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * rand(a + i * h, h);
    const w = (s * h) / 3;
    return { wert: w, tex: `\\approx ${dez(w, 3)}`, exakt: false };
  }
}

// y = m·x + n; krumme Werte als Dezimalzahl
function geradeTex(m, n) {
  const exakt = m instanceof Bruch && n instanceof Bruch && m.n <= 100 && n.n <= 100;
  const mW = m instanceof Bruch ? m.wert : m, nW = n instanceof Bruch ? n.wert : n;
  const gl = m instanceof Bruch && n instanceof Bruch ? '=' : '\\approx';
  const zahl = (v, w) => (exakt ? v.tex() : dez(w));
  if (Math.abs(mW) < 1e-9) return `y ${gl} ${zahl(n, nW)}`;
  let mTex = exakt ? m.tex() : dez(mW);
  if (mTex === '1') mTex = ''; else if (mTex === '-1') mTex = '-';
  let nTex = exakt ? n.abs().tex() : dez(Math.abs(nW));
  nTex = nTex === '0' ? '' : `${nW < 0 ? ' - ' : ' + '}${nTex}`;
  return `y ${gl} ${mTex}x${nTex}`;
}

// Schnittpunkte zweier Kurven
export function schnittpunkte(k1, k2, ber) {
  if (k1.poly && k2.poly) {
    const d = k1.poly.sub(k2.poly);
    if (d.grad <= 0) return [];
    const r = loesePolynom(d);
    return r.loesungen.map((z) => (r.exakt ? punkt(z, k1.y(z)) : punkt(z.wert, k1.f(z.wert))));
  }
  const d = (x) => k1.f(x) - k2.f(x);
  return findRoots(d, ber.xMin, ber.xMax, 1500).map((x) => punkt(x, k1.f(x)));
}
