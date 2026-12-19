// Terme mit Potenzen und Wurzeln vereinfachen (Potenzgesetze, Wurzelgesetze, teilweise Wurzelziehen,
// Nenner rational machen). Rechnet intern mit Gliedern  c · Π basis^exponent  (Exponent: Polynom, auch mit Variablen).

import { Bruch, ggT } from '../../core/bruch.js';
import { MPoly, alsPoly, polyTex, tex, enthaelt, EingabeFehler } from '../../core/symbolik.js';

const F = (m) => new EingabeFehler(m);
const EINS = () => MPoly.zahl(new Bruch(1));
const ohneKl = (k) => (k.t === 'kl' ? ohneKl(k.a) : k);
const konstExp = (e) => (e.konstant ? e.wert : null);

// ---------- Erkennen ----------
const natExp = (k) => { const e = alsPoly(k.b); return e && e.konstant && e.wert.ganz && e.wert.z >= 0; };
export const brauchtPotenzterm = (baum) => enthaelt(baum, (k) => (k.t === 'fn' && k.n === 'sqrt') || (k.t === 'pow' && !natExp(k)));

// ---------- Hilfen für Zahlen ----------
function primfaktoren(n) {
  const r = new Map();
  n = Math.abs(n);
  if (!Number.isSafeInteger(n) || n > 1e12) throw F('Die Zahl ist zu groß.');
  for (let p = 2; p * p <= n; p++) while (n % p === 0) { r.set(p, (r.get(p) || 0) + 1); n /= p; }
  if (n > 1) r.set(n, (r.get(n) || 0) + 1);
  return r;
}
const bruchPow = (b, k) => (k >= 0 ? b.pow(k) : new Bruch(1).div(b.pow(-k)));
const floorB = (b) => Math.floor(b.z / b.n);

// ---------- Glieder ----------
// Glied: { c: Bruch, f: Map(key → { art: 'n'|'v'|'t', b, e: MPoly }) }
//   art n: Zahlbasis (Bruch b > 0), v: Variable (b = Name), t: zusammengesetzter Term (b = { key, summe })
const glied = (c, f = new Map()) => ({ c: Bruch.von(c), f });
const kopie = (g) => ({ c: g.c, f: new Map([...g.f].map(([k, x]) => [k, { ...x }])) });

class Rechner {
  constructor() {
    this.regelnRoh = new Set(); this.zeilen = []; this.annahme = false; this.stil = { wurzel: false, potenz: false }; this.leise = 0; this.zeilenAusk = [];
    const R = this;
    this.regeln = { add: (r) => { if (!R.leise) R.regelnRoh.add(r); }, has: (r) => R.regelnRoh.has(r) };
  }
  zeile(t) { if (!this.zeilen.includes(t)) this.zeilen.push(t); }
  still(fn) { this.leise++; try { return fn(); } finally { this.leise--; } }

  // Faktor einfügen (mit Potenzgesetz bei gleicher Basis)
  setze(g, key, art, b, e) {
    const alt = g.f.get(key);
    if (alt) {
      this.regeln.add(e.konstant && e.wert.vz < 0 && alt.e.konstant && alt.e.wert.vz > 0 ? 'durch' : 'mal');
      const neu = alt.e.add(e);
      if (neu.null) g.f.delete(key); else g.f.set(key, { ...alt, e: neu });
    } else if (!e.null) g.f.set(key, { art, b, e });
  }
  // Zahl b (> 0) hoch e als Faktor
  zahlFaktor(g, b, e) {
    if (b.eq(1)) return;
    const k = konstExp(e);
    if (k) {
      // in Primfaktoren zerlegen, damit z. B. √8 · √2 zusammenpasst
      for (const [p, m] of primfaktoren(b.z)) this.setze(g, `n:${p}`, 'n', new Bruch(p), MPoly.zahl(k.mul(m)));
      for (const [p, m] of primfaktoren(b.n)) this.setze(g, `n:${p}`, 'n', new Bruch(p), MPoly.zahl(k.mul(-m)));
      return;
    }
    this.setze(g, `n:${b.toString()}`, 'n', b, e);
  }

  // ganzzahlige Zahlpotenzen in den Koeffizienten, Wurzelreste auf Exponenten zwischen 0 und 1
  norm(g) {
    let c = g.c;
    const f = new Map();
    // gleicher Exponent: a^n · b^n = (a·b)^n
    const sym = new Map();
    for (const [key, x] of g.f) if (x.art === 'n' && !x.e.konstant) { const k = polyTex(x.e); if (!sym.has(k)) sym.set(k, []); sym.get(k).push(key); }
    if ([...sym.values()].some((l) => l.length > 1)) {
      g = kopie(g);
      for (const l of sym.values()) {
        if (l.length < 2) continue;
        const e = g.f.get(l[0]).e;
        const b = l.reduce((p, key) => p.mul(g.f.get(key).b), new Bruch(1));
        l.forEach((key) => g.f.delete(key));
        if (!b.eq(1)) g.f.set(`n:${b.toString()}`, { art: 'n', b, e });
        this.regeln.add('gleicherExp');
      }
    }
    for (const [key, x] of g.f) {
      if (x.art === 'n') {
        const k = konstExp(x.e);
        if (k) {
          const ganz = floorB(k), rest = k.sub(ganz);
          if (ganz) c = c.mul(bruchPow(x.b, ganz));
          if (!rest.null) f.set(key, { ...x, e: MPoly.zahl(rest) });
          continue;
        }
        // 2^(x+3): bleibt als Potenz stehen
      }
      if (x.art === 't') {
        const k = konstExp(x.e);
        if (k && k.ganz && k.z > 0) { f.set(key, x); continue; } // wird in normS ausmultipliziert
      }
      f.set(key, x);
    }
    return { c, f };
  }

  // ---------- Baum → Summe (Liste von Gliedern, nicht zusammengefasst) ----------
  summe(k) {
    k = ohneKl(k);
    switch (k.t) {
      case 'z': return k.b.null ? [] : [glied(k.b)];
      case 'v': {
        const g = glied(1);
        g.f.set(`v:${k.n}`, { art: 'v', b: k.n, e: EINS() });
        return [g];
      }
      case 'mono': {
        const g = glied(k.c);
        for (const v of Object.keys(k.e)) if (k.e[v]) g.f.set(`v:${v}`, { art: 'v', b: v, e: MPoly.zahl(new Bruch(k.e[v])) });
        return [g];
      }
      case 'neg': return this.summe(k.a).map((g) => ({ ...g, c: g.c.neg() }));
      case 'add': return k.a.flatMap(({ s, k: x }) => this.summe(x).map((g) => (s < 0 ? { ...g, c: g.c.neg() } : g)));
      case 'mul': {
        let r = [glied(1)];
        for (const x of k.a) r = this.malS(r, this.summe(x));
        return r;
      }
      case 'div': {
        const z = this.summe(k.z), n = this.zusammen(this.summe(k.n), false);
        if (!n.length) throw F('Division durch 0.');
        if (n.length === 1) {
          const wurzeln = [...n[0].f.values()].filter((x) => x.art === 'n' && x.e.konstant && !x.e.wert.ganz);
          const zz = this.zusammen(z);
          const nurZahlZaehler = zz.every((g) => [...g.f.values()].every((x) => x.art === 'n'));
          if (wurzeln.length && [...n[0].f.values()].every((x) => x.art === 'n') && nurZahlZaehler) {
            const erg = this.still(() => this.zusammen(this.malS(z, [this.hochG(n[0], MPoly.zahl(new Bruch(-1)), true)])));
            const w = glied(1); wurzeln.forEach((x) => w.f.set(`n:${x.b.toString()}`, { ...x, e: MPoly.zahl(new Bruch(1).sub(x.e.wert)) }));
            const wt = this.texG(w);
            this.zeile(`Nenner rational machen: Zähler und Nenner mit \\(${wt}\\) multiplizieren, dann steht im Nenner keine Wurzel mehr.`);
            this.regelnRoh.add('rationalNenner');
            return erg;
          }
          this.regeln.add('durch');
          return this.malS(z, [this.still(() => this.hochG(n[0], MPoly.zahl(new Bruch(-1)), true))]);
        }
        const kon = this.konjugiert(n);
        if (kon) {
          const nenner = this.still(() => this.zusammen(this.malS(n, kon)));
          if (nenner.length === 1 && !nenner[0].f.size) {
            this.zeile(`Nenner rational machen: Zähler und Nenner mit \\(${this.texS(kon)}\\) multiplizieren. Nach der 3. binomischen Formel wird der Nenner \\(\\left(${this.texS(n)}\\right)\\left(${this.texS(kon)}\\right) = ${this.texS(nenner)}\\).`);
            this.regelnRoh.add('rationalNenner');
            return this.still(() => this.malS(this.malS(z, kon), [glied(new Bruch(1).div(nenner[0].c))]));
          }
        }
        return this.malS(z, [this.atom(n, MPoly.zahl(new Bruch(-1)))]);
      }
      case 'pow': {
        const e = alsPoly(k.b);
        if (!e) throw F('Diesen Exponenten kann der Löser noch nicht verarbeiten.');
        const kw = konstExp(e);
        if (k.wurzel) this.stil.wurzel = true;
        else if (kw && !kw.ganz) this.stil.potenz = true;
        if (kw && kw.ganz && kw.z < 0) this.regeln.add('negativ');
        if (kw && !kw.ganz && !k.wurzel) this.regeln.add('rational');
        if (kw && kw.null) { this.regeln.add('null'); return [glied(1)]; }
        const basis = this.zusammen(this.summe(k.a));
        return this.hochS(basis, e, k);
      }
      case 'fn': {
        if (k.n === 'sqrt') {
          this.stil.wurzel = true;
          return this.hochS(this.zusammen(this.summe(k.a)), MPoly.zahl(new Bruch(1, 2)), k);
        }
        return [this.atomFn(k)];
      }
    }
    throw F('Diesen Term kann der Löser noch nicht vereinfachen.');
  }

  atomFn(k) {
    const g = glied(1);
    g.f.set(`t:${tex(k)}`, { art: 't', b: { key: tex(k), knoten: k }, e: EINS() });
    return g;
  }
  atom(summe, e) {
    const g = glied(1);
    const key = this.texS(summe);
    g.f.set(`t:${key}`, { art: 't', b: { key, summe }, e });
    return g;
  }

  // Basis (Summe) hoch e
  hochS(basis, e, knoten) {
    const kw = konstExp(e);
    if (!basis.length) {
      if (kw && kw.vz > 0) return [];
      throw F(kw && kw.null ? '0 hoch 0 ist nicht festgelegt.' : 'Division durch 0.');
    }
    if (basis.length === 1) return [this.hochG(basis[0], e, false, knoten)];
    if (kw && kw.ganz && kw.z > 0) {
      if (kw.z > 8) throw F('Der Exponent ist zu groß.');
      this.regeln.add(kw.z === 2 && basis.length === 2 ? 'binom' : 'ausmult');
      let r = [glied(1)];
      for (let i = 0; i < kw.z; i++) r = this.malS(r, basis);
      return r;
    }
    if (kw && !kw.ganz && basis.every((g) => !g.f.size)) return [this.hochG(glied(basis.reduce((s, g) => s.add(g.c), new Bruch(0))), e, false, knoten)];
    if (kw && !kw.ganz) {
      if (kw.n % 2 === 0) this.annahme = true;
      return [this.atom(basis, e)];
    }
    return [this.atom(basis, e)];
  }

  // Glied hoch e
  hochG(g, e, ausDiv = false, knoten = null) {
    const kw = konstExp(e);
    const r = glied(1);
    // Koeffizient
    if (!g.c.eq(1)) {
      if (kw && kw.ganz && !g.f.size && g.c.vz > 0) this.zahlFaktor(r, g.c, e);
      else if (kw && kw.ganz) r.c = bruchPow(g.c, kw.z);
      else if (g.c.vz < 0) {
        if (kw && kw.ganz) r.c = bruchPow(g.c, kw.z);
        else throw F(kw ? 'Wurzeln (gebrochene Exponenten) sind nur für Zahlen ≥ 0 festgelegt.' : 'Eine negative Basis mit einer Variablen im Exponenten ist nicht festgelegt.');
      } else {
        if (kw) {
          const vorher = g.c;
          this.zahlFaktor(r, g.c.abs(), e);
          if (!kw.ganz && g.f.size === 0 && vorher.ganz) this.wurzelZeile(vorher, kw, knoten);
        } else this.zahlFaktor(r, g.c, e);
      }
    }
    const wurzel = knoten && (knoten.t === 'fn' || knoten.wurzel);
    if ((g.f.size > 1 || (g.f.size && !g.c.eq(1))) && !ausDiv) this.regeln.add(wurzel ? 'wProdukt' : 'produkt');
    for (const [key, x] of g.f) {
      const neu = x.e.mul(e);
      if ((!x.e.konstant || !x.e.wert.eq(1)) && !ausDiv) this.regeln.add(wurzel ? 'wPotenz' : 'potenzpotenz');
      if (x.art === 'v' && kw && !kw.ganz) { this.annahme ||= kw.n % 2 === 0; }
      if (x.art === 'n') { this.zahlFaktor(r, x.b, neu); continue; }
      this.setze(r, key, x.art, x.b, neu);
    }
    return r;
  }

  // konkrete Zeile fürs teilweise Wurzelziehen: √50 = √(25·2) = 5√2
  wurzelZeile(zahlB, k, knoten) {
    if (!k.z || k.n < 2 || k.z !== 1) return;
    const q = k.n, n = zahlB.z;
    let aussen = 1, innen = 1;
    for (const [p, m] of primfaktoren(n)) { aussen *= p ** Math.floor(m / q); innen *= p ** (m % q); }
    const w = q === 2 ? (t) => `\\sqrt{${t}}` : (t) => `\\sqrt[${q}]{${t}}`;
    if (aussen === 1) return;
    if (innen === 1) this.zeile(`\\(${w(n)} = ${aussen}\\), denn \\(${aussen}^{${q}} = ${n}\\).`);
    else this.zeile(`Teilweise Wurzel ziehen: \\(${w(n)} = ${w(`${aussen ** q} \\cdot ${innen}`)} = ${aussen}${w(innen)}\\)`);
  }

  // a ± b·√p  →  a ∓ b·√p  (sonst null)
  konjugiert(n) {
    if (n.length !== 2) return null;
    const wurzelig = (g) => [...g.f.values()].some((x) => x.art === 'n' && x.e.konstant && x.e.wert.eq(new Bruch(1, 2)));
    const nurZahl = (g) => [...g.f.values()].every((x) => x.art === 'n' && x.e.konstant && x.e.wert.eq(new Bruch(1, 2)));
    if (!n.every(nurZahl) || !n.some(wurzelig)) return null;
    const [a, b] = n;
    return [a, { ...b, c: b.c.neg() }];
  }

  malS(A, B) {
    if (A.length > 1 && B.length > 1) this.regeln.add('ausmult');
    else if ((A.length > 1 && B.length === 1 && (B[0].f.size || !B[0].c.eq(1))) || (B.length > 1 && A.length === 1 && (A[0].f.size || !A[0].c.eq(1)))) this.regeln.add('ausmult');
    const r = [];
    for (const a of A) for (const b of B) r.push(...this.normS(this.malG(a, b)));
    return r;
  }
  malG(a, b) {
    const g = kopie(a);
    g.c = a.c.mul(b.c);
    for (const [key, x] of b.f) {
      if (x.art === 'n' && g.f.has(key) && konstExp(x.e) && konstExp(g.f.get(key).e)
        && !konstExp(x.e).ganz && !konstExp(g.f.get(key).e).ganz) this.regeln.add('wurzelmal');
      this.setze(g, key, x.art, x.b, x.e);
    }
    return g;
  }
  // ganzzahlige Potenzen zusammengesetzter Terme ausmultiplizieren, Zahlen normieren
  normS(g) {
    for (const [key, x] of g.f) {
      const k = konstExp(x.e);
      if (x.art === 't' && x.b.summe && k && k.ganz && k.z > 0) {
        const rest = kopie(g); rest.f.delete(key);
        let r = [rest];
        for (let i = 0; i < k.z; i++) r = this.malS(r, x.b.summe);
        return r;
      }
    }
    return [g];
  }

  // gleichartige Glieder zusammenfassen
  zusammen(liste, ordnen = true) {
    const m = new Map();
    for (const g of liste.map((x) => this.norm(x))) {
      const k = this.schluessel(g);
      const alt = m.get(k);
      if (alt) alt.c = alt.c.add(g.c); else m.set(k, kopie(g));
    }
    const r = [...m.values()].filter((g) => !g.c.null);
    return ordnen ? this.ordne(r) : r;
  }
  // 2^(x+1) und 2^x: Zahlbasen mit Variablen im Exponenten auf gleichen Exponenten bringen
  ausklammern(liste) {
    const sym = (g) => [...g.f.entries()].filter(([, x]) => x.art === 'n' && !x.e.konstant);
    const gruppen = new Map();
    liste.forEach((g, i) => {
      const s = sym(g);
      if (s.length !== 1) return;
      const [key, x] = s[0];
      const ohneKonst = x.e.sub(MPoly.zahl(x.e.wert));
      const rest = kopie(g); rest.f.delete(key);
      const k = `${key}|${polyTex(ohneKonst)}|${this.schluessel(rest)}`;
      if (!gruppen.has(k)) gruppen.set(k, []);
      gruppen.get(k).push({ i, key, x, kon: x.e.wert, ohneKonst });
    });
    let geaendert = false;
    const neu = liste.map(kopie);
    for (const gr of gruppen.values()) {
      if (gr.length < 2) continue;
      const kons = gr.map((y) => y.kon);
      if (!kons.every((k) => k.sub(kons[0]).ganz) || kons.every((k) => k.eq(kons[0]))) continue;
      const min = kons.reduce((a, b) => (b.wert < a.wert ? b : a));
      for (const y of gr) {
        const d = y.kon.sub(min);
        if (d.null) continue;
        const g = neu[y.i];
        g.c = g.c.mul(bruchPow(y.x.b, d.z));
        g.f.set(y.key, { ...y.x, e: y.ohneKonst.add(MPoly.zahl(min)) });
        this.zeilenAusk.push(`\\(${this.texF(y.x.b, 'n', y.x.e)} = ${d.eq(1) ? '' : `${this.texF(y.x.b, 'n', MPoly.zahl(d))} \\cdot ${this.texF(y.x.b, 'n', y.ohneKonst.add(MPoly.zahl(min)))} = `}${bruchPow(y.x.b, d.z).tex()} \\cdot ${this.texF(y.x.b, 'n', y.ohneKonst.add(MPoly.zahl(min)))}\\)`);
        geaendert = true;
      }
    }
    if (!geaendert) return liste;
    this.regelnRoh.add('ausklammern');
    return neu;
  }
  schluessel(g) { return [...g.f.keys()].sort().map((k) => `${k}^${polyTex(g.f.get(k).e)}`).join('*'); }
  ordne(liste) {
    const grad = (g) => [...g.f.values()].reduce((s, x) => s + (x.art !== 'n' && x.e.konstant ? x.e.wert.wert : x.art !== 'n' ? 50 : 0), 0);
    const hatVar = (g) => [...g.f.values()].some((x) => x.art !== 'n');
    const hatWurzel = (g) => [...g.f.values()].some((x) => x.art === 'n');
    return [...liste].sort((a, b) => (hatVar(b) - hatVar(a)) || (grad(b) - grad(a)) || (this.schluessel(a) < this.schluessel(b) ? -1 : this.schluessel(a) > this.schluessel(b) ? 1 : 0) || (hatWurzel(a) - hatWurzel(b)));
  }

  // ---------- Darstellung ----------
  texF(b, art, e) {
    const bt = art === 'n' ? (b.ganz ? b.tex() : `\\left(${b.tex()}\\right)`) : art === 'v' ? (b === 'e' ? '\\mathrm{e}' : b === 'π' ? '\\pi' : b) : (b.summe && b.summe.length > 1 ? `\\left(${b.key}\\right)` : b.key);
    const k = konstExp(e);
    if (k && k.eq(1)) return bt;
    const et = k ? (k.ganz ? k.tex() : `\\frac{${k.z}}{${k.n}}`.replace('{-', '-{')) : polyTex(e);
    return `${bt}^{${et}}`;
  }
  texG(g, mitVz = true) {
    const zaehler = [], nenner = [];
    const wurzeln = new Map(); // q → { innen: [], aussen }
    const imWurzelstil = (x) => x.art === 'n' || this.stil.wurzel || !this.stil.potenz;
    const wurzelZahl = new Map();
    const wurzelRein = (q, t) => { if (!wurzeln.has(q)) wurzeln.set(q, []); if (t.zahl) wurzelZahl.set(q, (wurzelZahl.get(q) || 1) * t.zahl); else wurzeln.get(q).push(t); };
    const eintraege = [...g.f.values()].sort((a, b) => (a.art === 'v' ? 0 : a.art === 't' ? 1 : 2) - (b.art === 'v' ? 0 : b.art === 't' ? 1 : 2) || (String(a.b.key ?? a.b) < String(b.b.key ?? b.b) ? -1 : 1));
    for (const x of eintraege) {
      const k = konstExp(x.e);
      if (k && !k.ganz && imWurzelstil(x) && !(x.art === 't' && !x.b.summe)) {
        // Wurzelschreibweise: ganzer Teil außen, Rest in die Wurzel
        let ganz = floorB(k), rest = k.sub(ganz);
        if (k.vz < 0 && x.art !== 'n') { /* 1/√x → √x / x */ }
        if (ganz > 0) zaehler.push(this.texF(x.b, x.art, MPoly.zahl(new Bruch(ganz))));
        if (ganz < 0) nenner.push(this.texF(x.b, x.art, MPoly.zahl(new Bruch(-ganz))));
        const summe = x.art === 't' && x.b.summe && x.b.summe.length > 1;
        wurzelRein(rest.n, x.art === 'n' && x.b.ganz ? { zahl: x.b.z ** rest.z } : summe && rest.z === 1 ? { t: x.b.key, summe: true } : { t: this.texF(x.b, x.art, MPoly.zahl(new Bruch(rest.z))) });
        continue;
      }
      if (k && k.vz < 0) nenner.push(this.texF(x.b, x.art, MPoly.zahl(k.neg())));
      else zaehler.push(this.texF(x.b, x.art, x.e));
    }
    const wt = [...wurzeln.entries()].sort((a, b) => a[0] - b[0]).map(([q, t]) => {
      if (wurzelZahl.has(q)) t = [{ t: String(wurzelZahl.get(q)) }, ...t];
      const inn = t.map((y) => (y.summe && t.length > 1 ? `\\left(${y.t}\\right)` : y.t)).join(' \\cdot ').replace(/(\d) \\cdot ([a-z])/g, '$1$2');
      return q === 2 ? `\\sqrt{${inn}}` : `\\sqrt[${q}]{${inn}}`;
    });
    const c = g.c.abs();
    const teile = [...zaehler, ...wt];
    const verbinde = (liste) => liste.reduce((s, t, i) => (i === 0 ? t : `${s}${/^[\d\\(]|^\\left/.test(t) && !/^\\sqrt/.test(t) ? ' \\cdot ' : ''}${t}`), '');
    let z = verbinde(teile);
    const cz = new Bruch(c.z), cn = new Bruch(c.n);
    let out;
    if (nenner.length || !c.ganz) {
      const zt = z ? (cz.eq(1) ? z : `${cz.tex()}${/^\d/.test(z) ? ' \\cdot ' : ''}${z}`) : cz.tex();
      const nt = verbinde([...(cn.eq(1) ? [] : [cn.tex()]), ...nenner]);
      out = `\\frac{${zt}}{${nt}}`;
    } else out = z ? (c.eq(1) ? z : `${c.tex()}${/^\d/.test(z) ? ' \\cdot ' : ''}${z}`) : c.tex();
    return mitVz && g.c.vz < 0 ? `-${out}` : out;
  }
  texS(liste) {
    if (!liste.length) return '0';
    return liste.map((g, i) => (i === 0 ? this.texG(g) : `${g.c.vz < 0 ? '-' : '+'} ${this.texG(g, false)}`)).join(' ');
  }
}

// ---------- Regeln als Erklärzeilen ----------
const REGEL = {
  null: 'Jede Zahl (außer 0) hoch 0 ergibt 1: \\(a^0 = 1\\).',
  mal: 'Gleiche Basis multiplizieren: Exponenten addieren, \\(a^m \\cdot a^n = a^{m+n}\\).',
  durch: 'Gleiche Basis dividieren: Exponenten subtrahieren, \\(\\frac{a^m}{a^n} = a^{m-n}\\).',
  potenzpotenz: 'Potenz einer Potenz: Exponenten multiplizieren, \\(\\left(a^m\\right)^n = a^{m \\cdot n}\\).',
  produkt: 'Produkt hoch n: jeder Faktor bekommt den Exponenten, \\((a \\cdot b)^n = a^n \\cdot b^n\\).',
  wProdukt: 'Wurzel aus einem Produkt: \\(\\sqrt{a \\cdot b} = \\sqrt{a} \\cdot \\sqrt{b}\\) – aus jedem Faktor einzeln die Wurzel ziehen.',
  wPotenz: 'Wurzel aus einer Potenz: \\(\\sqrt{a^2} = a\\), \\(\\sqrt{a^3} = a\\sqrt{a}\\) (allgemein \\(\\sqrt[q]{a^p} = a^{\\frac{p}{q}}\\)).',
  negativ: 'Negativer Exponent bedeutet Kehrwert: \\(a^{-n} = \\frac{1}{a^n}\\).',
  rational: 'Gebrochener Exponent bedeutet Wurzel: \\(a^{\\frac{p}{q}} = \\sqrt[q]{a^p}\\).',
  wurzelmal: 'Wurzeln multiplizieren: \\(\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{a \\cdot b}\\), insbesondere \\(\\sqrt{a} \\cdot \\sqrt{a} = a\\).',
  gleicherExp: 'Gleicher Exponent: Basen multiplizieren, \\(a^n \\cdot b^n = (a \\cdot b)^n\\).',
  binom: 'Binomische Formel anwenden: \\((a \\pm b)^2 = a^2 \\pm 2ab + b^2\\).',
  ausmult: 'Ausmultiplizieren: jedes Glied mit jedem multiplizieren.',
  ausklammern: 'Potenzen mit gleicher Basis auf den gleichen Exponenten bringen: \\(a^{x+1} = a \\cdot a^x\\). Dann lassen sich die Glieder zusammenfassen.',
};
const REIHE = ['null', 'negativ', 'rational', 'wProdukt', 'wPotenz', 'produkt', 'potenzpotenz', 'mal', 'durch', 'gleicherExp', 'wurzelmal', 'binom', 'ausmult'];

export function vereinfachePotenzterm(baum) {
  const R = new Rechner();
  const k = ohneKl(baum);
  const glieder = k.t === 'add' ? k.a : [{ s: 1, k }];
  const schritte = [{ titel: 'Term', tex: tex(baum) }];
  let zuletzt = tex(baum);
  const zeige = (titel, zeilen, t) => { if (t !== zuletzt) { schritte.push({ titel, zeilen, tex: t }); zuletzt = t; } };

  // 1) jedes Glied für sich mit den Potenz- und Wurzelgesetzen umformen
  const alle = glieder.flatMap(({ s, k: x }) => {
    const roh = R.summe(x).map((g) => (s < 0 ? { ...g, c: g.c.neg() } : g));
    return glieder.length > 1 ? R.ordne(zusammenOhneAusklammern(R, roh)) : roh.map((g) => R.norm(g));
  });
  let regeln = REIHE.filter((r) => R.regeln.has(r));
  if (regeln.includes('wurzelmal')) regeln = regeln.filter((r) => r !== 'mal');
  if (regeln.includes('binom')) regeln = regeln.filter((r) => r !== 'ausmult');
  const zeilen = [...regeln.map((r) => REGEL[r]), ...R.zeilen];
  if (R.annahme) zeilen.push('Dabei wird angenommen, dass die Variablen unter der Wurzel nicht negativ sind (sonst wäre z. B. \\(\\sqrt{x^2} = |x|\\)).');
  zeige(titelFuer(regeln, R), zeilen, R.texS(alle));
  // 2) Potenzen auf gleiche Exponenten bringen (2^(x+1) = 2 · 2^x)
  const umgeschrieben = R.ausklammern(alle.map((g) => R.norm(g)));
  if (R.regeln.has('ausklammern')) zeige('Gleiche Potenzen herstellen', [REGEL.ausklammern, ...R.zeilenAusk], R.texS(umgeschrieben));
  // 3) zusammenfassen
  const ergebnis = R.zusammen(umgeschrieben);
  const endTex = R.texS(ergebnis);
  zeige('Gleichartige Glieder zusammenfassen', ['Nur Glieder mit gleichen Variablen, Potenzen und Wurzeln lassen sich addieren, z. B. \\(3\\sqrt{2} + 5\\sqrt{2} = 8\\sqrt{2}\\).'], endTex);
  return { schritte, ergebnisTex: endTex, ergebnis, rechner: R, geaendert: endTex !== tex(baum) };
}
function zusammenOhneAusklammern(R, liste) {
  const m = new Map();
  for (const g of liste.map((x) => R.norm(x))) { const k = R.schluessel(g); const alt = m.get(k); if (alt) alt.c = alt.c.add(g.c); else m.set(k, kopie(g)); }
  return [...m.values()].filter((g) => !g.c.null);
}
function titelFuer(regeln, R) {
  const wurzel = R.stil.wurzel || R.zeilen.some((z) => z.includes('sqrt'));
  if (R.regeln.has('rationalNenner')) return 'Nenner rational machen';
  if (regeln.includes('ausmult') || regeln.includes('binom')) return wurzel ? 'Ausmultiplizieren, Wurzeln vereinfachen' : 'Ausmultiplizieren, Potenzgesetze anwenden';
  if (!regeln.length && R.zeilen.some((z) => z.includes('Wurzel ziehen') || z.includes('denn'))) return 'Teilweise Wurzel ziehen';
  return wurzel ? 'Wurzelgesetze anwenden' : 'Potenzgesetze anwenden';
}

// Wert eines Glieds/Ergebnisses zum Nachprüfen
export function wertErgebnis(liste, env) {
  const fw = (x) => {
    if (x.art === 'n') return x.b.wert ** x.e.auswerten(env);
    if (x.art === 'v') return (x.b === 'e' ? Math.E : x.b === 'π' ? Math.PI : env[x.b]) ** x.e.auswerten(env);
    const basis = x.b.summe ? wertErgebnis(x.b.summe, env) : NaN;
    return basis ** x.e.auswerten(env);
  };
  return liste.reduce((s, g) => s + g.c.wert * [...g.f.values()].reduce((p, x) => p * fw(x), 1), 0);
}
