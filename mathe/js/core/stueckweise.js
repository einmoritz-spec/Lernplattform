// Abschnittsweise Funktionen: „x^2 für x < 1; 2x - 1 für x ≥ 1“, auch „… sonst“ und ein einzelner Term mit Bedingung.
// Knoten: {t:'stueck', teile:[{term, lo, loOk, hi, hiOk} | {term, sonst:true}]}; lo/hi sind Termbäume oder null (unbegrenzt).

import { Bruch } from './bruch.js';
import { Zahl } from './zahl.js';
import { alsPolynom } from './polynom.js';
import { einlesen, auswerten, variablen, tex } from './ausdruck.js';
import { Kurve, einsetzen, schnittpunkte as schnittZweier } from './kurve.js';

const WORT = /für|fuer|falls|wenn/i;
const zeichen = (s) => s.replace(/<=|=</g, '≤').replace(/>=|=>/g, '≥').replace(/!=|<>/g, '≠');
export const istStueckweise = (roh) => /[;<>≤≥≠\n]|für|fuer|falls|wenn|sonst/i.test(roh);

// Eine Funktion einlesen: gewöhnlicher Term oder mehrere Abschnitte
export function einlesenFunktion(roh) {
  if (!istStueckweise(roh)) return einlesen(roh);
  const stuecke = zeichen(String(roh)).split(/[;\n]/).map((s) => s.trim()).filter(Boolean);
  if (!stuecke.length) throw new Error('Bitte etwas eingeben.');
  const teile = [];
  stuecke.forEach((s, i) => {
    const nr = stuecke.length > 1 ? `Abschnitt ${i + 1}: ` : '';
    const sonst = /^(.*?),?\s*sonst\s*$/is.exec(s);
    if (sonst) {
      if (i < stuecke.length - 1) throw new Error('„sonst“ gehört in den letzten Abschnitt.');
      if (!teile.length) throw new Error('Vor „sonst“ fehlt ein Abschnitt mit einer Bedingung.');
      teile.push({ term: term(sonst[1], nr), sonst: true });
      return;
    }
    const w = WORT.exec(s);
    if (!w) throw new Error(`${nr}Schreibe dazu, für welche x der Term gilt, zum Beispiel „für x < 1“.`);
    const t = term(s.slice(0, w.index).replace(/,\s*$/, ''), nr);
    for (const b of bedingung(s.slice(w.index + w[0].length), nr)) teile.push({ term: t, ...b });
  });
  return { t: 'stueck', teile };
}

function term(s, nr) {
  if (!s.trim()) throw new Error(`${nr}Der Term fehlt.`);
  try { return einlesen(s); } catch (e) { throw new Error(nr + e.message); }
}

// „x < 1“, „0 ≤ x < 3“, „x ≥ 0 und x < 3“, „x = 2“, „x ≠ 1“ → Liste von Bereichen
function bedingung(s, nr) {
  const fehler = () => new Error(`${nr}Schreibe die Bedingung so: „x < 1“ oder „0 ≤ x < 3“.`);
  const grenze = (g) => {
    let b; try { b = einlesen(g); } catch { throw fehler(); }
    if (variablen(b).has('x')) throw fehler();
    return b;
  };
  const r = { lo: null, loOk: false, hi: null, hiOk: false };
  const unten = (g, ok) => { if (r.lo) throw fehler(); r.lo = grenze(g); r.loOk = ok; };
  const oben = (g, ok) => { if (r.hi) throw fehler(); r.hi = grenze(g); r.hiOk = ok; };
  const teile = s.split(/\s+und\s+|∧/i);
  for (const teil of teile) {
    const m = teil.split(/([<>≤≥≠=])/).map((x) => x.trim());
    const istX = (x) => /^x$/i.test(x || '');
    if (m.length === 3) {
      let [a, o, b] = m;
      if (istX(b) && !istX(a)) { [a, b] = [b, a]; o = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[o] || o; }
      if (!istX(a)) throw fehler();
      if (o === '=') { unten(b, true); oben(b, true); }
      else if (o === '≠') {
        if (teile.length > 1) throw fehler();
        const g = grenze(b);
        return [{ lo: null, loOk: false, hi: g, hiOk: false, ungleich: true }, { lo: g, loOk: false, hi: null, hiOk: false, folge: true }];
      } else if (o === '<' || o === '≤') oben(b, o === '≤');
      else unten(b, o === '≥');
    } else if (m.length === 5 && istX(m[2])) {
      if (/[<≤]/.test(m[1]) && /[<≤]/.test(m[3])) { unten(m[0], m[1] === '≤'); oben(m[4], m[3] === '≤'); }
      else if (/[>≥]/.test(m[1]) && /[>≥]/.test(m[3])) { oben(m[0], m[1] === '≥'); unten(m[4], m[3] === '≥'); }
      else throw fehler();
    } else throw fehler();
  }
  return [r];
}

// ---------- LaTeX ----------
function bedTex(t) {
  if (t.sonst) return '\\text{sonst}';
  if (t.ungleich) return `\\text{für } x \\neq ${tex(t.hi)}`;
  if (t.lo && t.hi && t.loOk && t.hiOk && tex(t.lo) === tex(t.hi)) return `\\text{für } x = ${tex(t.lo)}`;
  if (t.lo && t.hi) return `\\text{für } ${tex(t.lo)} ${t.loOk ? '\\le' : '<'} x ${t.hiOk ? '\\le' : '<'} ${tex(t.hi)}`;
  if (t.hi) return `\\text{für } x ${t.hiOk ? '\\le' : '<'} ${tex(t.hi)}`;
  return `\\text{für } x ${t.loOk ? '\\ge' : '>'} ${tex(t.lo)}`;
}
const faelle = (zeilen) => (zeilen.length === 1 ? `${zeilen[0][0]} \\;\\; ${zeilen[0][1]}` : `\\begin{cases} ${zeilen.map(([a, b]) => `${a} & ${b}`).join(' \\\\ ')} \\end{cases}`);
export function funktionTex(baum) {
  if (baum.t !== 'stueck') return tex(baum);
  return faelle(baum.teile.filter((t) => !t.folge).map((t) => [tex(t.term), bedTex(t)]));
}

export function parameterVonFunktion(baum) {
  const m = new Set();
  if (baum.t === 'stueck') for (const t of baum.teile) for (const k of [t.term, t.lo, t.hi]) { if (k) variablen(k, m); }
  else variablen(baum, m);
  return m;
}

// ---------- Kurve aus mehreren Abschnitten, gleiche Methoden wie Kurve ----------
export const kurveAus = (baum, werte = {}) => (baum.t === 'stueck' ? new StueckKurve(baum, werte) : new Kurve(baum, werte));

const EPS = 1e-9;
const gleich = (a, b) => Math.abs(a - b) < EPS * Math.max(1, Math.abs(a), Math.abs(b));
const fastGleich = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));

export class StueckKurve {
  constructor(baum, werte = {}) {
    const zahl = (k) => {
      if (!k) return null;
      const b = einsetzen(k, werte), w = auswerten(b);
      if (!Number.isFinite(w)) throw new Error('Eine Grenze ist keine Zahl.');
      const p = alsPolynom(b);
      return { w, z: p && p.grad <= 0 ? new Zahl(p.koef(0)) : null };
    };
    const st = [];
    let sonst = null;
    for (const t of baum.teile) {
      const k = new Kurve(t.term, werte);
      if (t.sonst) { sonst = k; continue; }
      const lo = zahl(t.lo), hi = zahl(t.hi);
      const s = { k, lo: lo ? lo.w : -Infinity, loOk: t.loOk, loZ: lo?.z, hi: hi ? hi.w : Infinity, hiOk: t.hiOk, hiZ: hi?.z };
      if (s.lo > s.hi || (gleich(s.lo, s.hi) && !(s.loOk && s.hiOk))) continue;   // leerer Bereich
      st.push(s);
    }
    st.sort((a, b) => a.lo - b.lo || a.hi - b.hi);
    for (let i = 1; i < st.length; i++) {
      const a = st[i - 1], b = st[i];
      const ueber = b.lo < a.hi && !gleich(b.lo, a.hi);
      const doppelt = gleich(b.lo, a.hi) && a.hiOk && b.loOk && !fastGleich(a.k.f(b.lo), b.k.f(b.lo));
      if (ueber || doppelt) throw new Error(doppelt ? `Bei x = ${kurz(b.lo)} gibt es zwei verschiedene Werte.` : 'Zwei Abschnitte überschneiden sich.');
    }
    if (sonst) {
      const luecken = [];
      let lo = -Infinity, loOk = false, loZ = null;
      for (const s of st) {
        const mitte = gleich(lo, s.lo) && loOk && !s.loOk;
        if ((lo < s.lo && !gleich(lo, s.lo)) || mitte) luecken.push({ k: sonst, lo, loOk, loZ, hi: s.lo, hiOk: !s.loOk, hiZ: s.loZ });
        lo = s.hi; loOk = !s.hiOk; loZ = s.hiZ;
      }
      if (lo < Infinity) luecken.push({ k: sonst, lo, loOk, loZ, hi: Infinity, hiOk: false, hiZ: null });
      st.push(...luecken);
      st.sort((a, b) => a.lo - b.lo || a.hi - b.hi);
    }
    if (!st.length) throw new Error('Die Bedingungen treffen auf kein x zu.');
    this.st = st;
    this.poly = null;
    this.ganz = st.every((s) => s.k.poly);          // alle Abschnitte ganzrational: exakt gerechnet
    this.grenzen = [];
    for (const s of st) for (const [w, z] of [[s.lo, s.loZ], [s.hi, s.hiZ]]) if (Number.isFinite(w) && !this.grenzen.some((g) => gleich(g.w, w))) this.grenzen.push({ w, z });
    this.grenzen.sort((a, b) => a.w - b.w);
    for (const g of this.grenzen) {
      g.l = st.find((s) => s.lo < g.w && !gleich(s.lo, g.w) && gleich(s.hi, g.w))?.k;
      g.r = st.find((s) => s.hi > g.w && !gleich(s.hi, g.w) && gleich(s.lo, g.w))?.k;
      g.y = this.f(g.w);
      g.stetig = !!(g.l && g.r) && fastGleich(g.l.f(g.w), g.y) && fastGleich(g.r.f(g.w), g.y);
      g.glatt = g.stetig && Math.abs(g.l.fp(g.w) - g.r.fp(g.w)) < 1e-6 * (1 + Math.abs(g.l.fp(g.w)));
    }
    this.fp = (x) => this.#abl(x, 'fp');
    this.fpp = (x) => this.#abl(x, 'fpp');
  }

  // Abschnitt, in dem x liegt (Rand nur, wenn er dazugehört)
  #bei(x) {
    return this.st.find((s) => (gleich(x, s.lo) ? s.loOk : x > s.lo) && (gleich(x, s.hi) ? s.hiOk : x < s.hi));
  }
  #grenze(x) { return this.grenzen.find((g) => gleich(g.w, x)); }
  #abl(x, art) {
    const g = this.#grenze(x);
    if (g && !g.glatt) return NaN;
    return (g ? g.l : this.#bei(x)?.k)?.[art](x) ?? NaN;
  }
  f = (x) => { const s = this.#bei(x); return s ? s.k.f(x) : NaN; };

  #sammle(art, ber, amRand) {
    const liste = [];
    for (const s of this.st) for (const p of s.k[art](ber)) {
      const innen = p.x > s.lo && !gleich(p.x, s.lo) && p.x < s.hi && !gleich(p.x, s.hi);
      const rand = amRand && ((gleich(p.x, s.lo) && s.loOk) || (gleich(p.x, s.hi) && s.hiOk));
      if ((innen || rand) && !liste.some((q) => gleich(q.x, p.x))) liste.push(p);
    }
    return liste;
  }
  // Punkt an einer Nahtstelle, wenn möglich exakt
  #naht(g, extra) {
    const y = g.z && g.l.poly ? g.l.y(g.z) : g.y;
    const exakt = y instanceof Zahl;
    const n = (v) => { const r = +v.toFixed(2) + 0; return String(r).replace('.', '{,}'); };
    return { x: g.w, y: g.y, exakt, xTex: g.z ? g.z.tex() : `\\approx ${n(g.w)}`, yTex: exakt ? y.tex() : `\\approx ${n(g.y)}`, ...extra };
  }
  #seiten(g, art) { const d = 1e-4 * Math.max(1, Math.abs(g.w)); return [g.l[art](g.w - d), g.r[art](g.w + d)]; }

  nullstellen(ber) { return this.#sammle('nullstellen', ber, true).sort((a, b) => a.x - b.x); }

  extrema(ber) {
    const liste = this.#sammle('extrema', ber, false);
    for (const g of this.grenzen) {
      if (!g.stetig) continue;
      const [l, r] = this.#seiten(g, 'fp');
      if (l > 0 && r < 0) liste.push(this.#naht(g, { art: 'HP' }));
      if (l < 0 && r > 0) liste.push(this.#naht(g, { art: 'TP' }));
    }
    return liste.sort((a, b) => a.x - b.x);
  }

  wendepunkte(ber) {
    const liste = this.#sammle('wendepunkte', ber, false);
    for (const g of this.grenzen) {
      if (!g.glatt) continue;
      const [l, r] = this.#seiten(g, 'fpp'), m = g.l.fp(g.w);
      if (l * r < 0 && Math.abs(l) > 1e-3 && Math.abs(r) > 1e-3) liste.push(this.#naht(g, { art: Math.abs(m) < 1e-6 ? 'SP' : 'WP', m }));
    }
    return liste.sort((a, b) => a.x - b.x);
  }

  // Abschnitt für Tangente und Normale: im Innern oder an einer glatten Nahtstelle
  #glatt(x0) { const g = this.#grenze(x0); return g ? (g.glatt ? g.l : null) : this.#bei(x0)?.k; }
  glattBei(x0) { return !!this.#glatt(x0)?.glattBei(x0); }
  tangente(x0) { return this.#linie(x0, 'tangente', 'Tangente'); }
  normale(x0) { return this.#linie(x0, 'normale', 'Normale'); }
  #linie(x0, art, wort) {
    const k = this.#glatt(x0);
    return k ? k[art](x0) : { fehlt: true, x0, y0: this.f(x0), tex: `\\text{keine ${wort} bei } x = ${kurz(x0).replace(',', '{,}')}` };
  }

  integral(a, b) {
    if (a > b) { const r = this.integral(b, a); return r.fehlt ? r : { ...r, wert: -r.wert, bruch: r.bruch?.neg(), tex: r.bruch ? r.bruch.neg().tex() : `\\approx ${kurz(-r.wert, 3).replace(',', '{,}')}` }; }
    let laenge = 0, wert = 0, bruch = new Bruch(0);
    for (const s of this.st) {
      const l = Math.max(a, s.lo), r = Math.min(b, s.hi);
      if (!(r > l) || gleich(l, r)) continue;
      const I = s.k.integral(l, r);
      if (I.fehlt) return I;
      laenge += r - l; wert += I.wert;
      bruch = bruch && I.bruch ? bruch.add(I.bruch) : null;
    }
    if (Math.abs(laenge - (b - a)) > 1e-6) return { wert: NaN, tex: '', exakt: false, fehlt: true };
    const exakt = !!bruch && (bruch.ganz || bruch.n <= 1000);
    return { wert, bruch: exakt ? bruch : null, exakt, tex: exakt ? bruch.tex() : `\\approx ${kurz(wert, 3).replace(',', '{,}')}` };
  }

  // Randpunkte für die Zeichnung: voll = gehört dazu, sonst Kreis
  raender() {
    const liste = [];
    for (const g of this.grenzen) {
      if (g.stetig) continue;
      for (const k of [g.l, g.r]) {
        const y = k?.f(g.w);
        if (!Number.isFinite(y) || liste.some((p) => p.x === g.w && fastGleich(p.y, y))) continue;
        liste.push({ x: g.w, y, voll: fastGleich(y, g.y) });
      }
      if (Number.isFinite(g.y) && !liste.some((p) => p.x === g.w && p.voll)) liste.push({ x: g.w, y: g.y, voll: true });
    }
    return liste;
  }

  // Ableitung als Term, wenn alle Abschnitte ganzrational sind
  ableitungTex() {
    if (!this.ganz) return null;
    const zahlTex = (w, z) => (z ? z.tex() : kurz(w).replace(',', '{,}'));
    const zeilen = this.st.filter((s) => !gleich(s.lo, s.hi)).map((s) => {
      const lo = Number.isFinite(s.lo) ? zahlTex(s.lo, s.loZ) : null, hi = Number.isFinite(s.hi) ? zahlTex(s.hi, s.hiZ) : null;
      const lOk = s.loOk && this.#grenze(s.lo)?.glatt, hOk = s.hiOk && this.#grenze(s.hi)?.glatt;
      const bed = lo && hi ? `${lo} ${lOk ? '\\le' : '<'} x ${hOk ? '\\le' : '<'} ${hi}` : hi ? `x ${hOk ? '\\le' : '<'} ${hi}` : lo ? `x ${lOk ? '\\ge' : '>'} ${lo}` : 'x \\in \\mathbb{R}';
      return [s.k.poly.ableitung().tex(), `\\text{für } ${bed}`];
    });
    return zeilen.length ? faelle(zeilen) : null;
  }
}

const kurz = (x, n = 2) => String(+x.toFixed(n) + 0).replace('.', ',');

// Schnittpunkte, auch wenn eine Funktion aus Abschnitten besteht
export function schnittpunkte(k1, k2, ber) {
  if (!(k1 instanceof StueckKurve) && !(k2 instanceof StueckKurve)) return schnittZweier(k1, k2, ber);
  const ganz = (k) => (k instanceof StueckKurve ? k.st : [{ k, lo: -Infinity, hi: Infinity }]);
  const drin = (s, x) => (gleich(x, s.lo) ? s.loOk : x > s.lo) && (gleich(x, s.hi) ? s.hiOk : x < s.hi);
  const liste = [];
  for (const a of ganz(k1)) for (const b of ganz(k2)) {
    if (Math.max(a.lo, b.lo) > Math.min(a.hi, b.hi) + EPS) continue;
    for (const p of schnittZweier(a.k, b.k, ber)) if (drin(a, p.x) && drin(b, p.x) && !liste.some((q) => gleich(q.x, p.x))) liste.push(p);
  }
  return liste.sort((p, q) => p.x - q.x);
}
