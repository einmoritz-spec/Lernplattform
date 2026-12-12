// Terme vereinfachen in Schulschritten:
// innere Klammern zusammenfassen → Klammern auflösen (innen zuerst) → Produkte ausrechnen → ordnen → zusammenfassen

import { Bruch } from '../../core/bruch.js';
import { MPoly, alsPoly, ausPoly, polyKnoten, summand, tex, kinder, sortiereMonome, vergleicheMonome, gleichartig, EingabeFehler } from '../../core/symbolik.js';

// ---------- Eigenschaften ----------
const istGanzZahl = (k) => k.t === 'z' && k.b.ganz && k.b.z >= 0;

// Ein einzelnes Monom (evtl. noch unausgerechnet): 3, x, 2x², 3·4x, (2x)², x/2, −x
export function monoisch(k) {
  switch (k.t) {
    case 'z': case 'v': case 'mono': return true;
    case 'pow': return istGanzZahl(k.b) && monoisch(k.a);
    case 'mul': return k.a.every(monoisch);
    case 'neg': case 'kl': return monoisch(k.a);
    case 'div': return monoisch(k.z) && k.n.t === 'z' && !k.n.b.null;
  }
  return false;
}
// schon ausgerechnet (so wie man es hinschreibt)
const normiert = (k) => {
  if (!monoisch(k)) return false;
  const p = alsPoly(k);
  if (p.null) return k.t === 'z';
  if (p.terme.length !== 1) return false;
  const n = summand(p.terme[0].c, p.terme[0].e);
  return n.s > 0 && tex(n.k) === tex(k);
};
const flacheSumme = (k) => k.t === 'add' && k.a.every((x) => monoisch(x.k));
const flach = (k) => monoisch(k) || flacheSumme(k) || (k.t === 'kl' && flach(k.a));

const monoVon = (k) => { const p = alsPoly(k); const t = p.terme; return t.length ? t[0] : { c: new Bruch(0), e: {} }; };

// ---------- Ausmultiplizieren (ohne Zusammenfassen) ----------
function roh(k) {
  if (monoisch(k)) { const p = alsPoly(k); return p.null ? [] : p.terme.map((t) => ({ ...t })); }
  switch (k.t) {
    case 'kl': return roh(k.a);
    case 'add': return k.a.flatMap(({ s, k: x }) => roh(x).map((t) => ({ c: s < 0 ? t.c.neg() : t.c, e: t.e })));
    case 'neg': return roh(k.a).map((t) => ({ c: t.c.neg(), e: t.e }));
    case 'mul': {
      let liste = [{ c: new Bruch(1), e: {} }];
      for (const f of k.a) {
        const r = roh(f), neu = [];
        for (const a of liste) for (const b of r) {
          const e = { ...a.e };
          for (const v of Object.keys(b.e)) e[v] = (e[v] || 0) + b.e[v];
          neu.push({ c: a.c.mul(b.c), e });
        }
        liste = neu;
      }
      return liste;
    }
    case 'div': { const n = alsPoly(k.n).wert; return roh(k.z).map((t) => ({ c: t.c.div(n), e: t.e })); }
    case 'pow': {
      const n = k.b.b.z, r = roh(k.a);
      if (n === 0) return [{ c: new Bruch(1), e: {} }];
      if (n === 2 && r.length === 2) {
        const [a, b] = r;
        const ab = { c: a.c.mul(b.c).mul(2), e: { ...a.e } };
        for (const v of Object.keys(b.e)) ab.e[v] = (ab.e[v] || 0) + b.e[v];
        return [{ c: a.c.mul(a.c), e: doppelt(a.e) }, ab, { c: b.c.mul(b.c), e: doppelt(b.e) }];
      }
      let p = MPoly.zahl(new Bruch(1));
      const basis = new MPoly(r);
      for (let i = 0; i < n; i++) p = p.mul(basis);
      return p.sortiert();
    }
  }
  throw new EingabeFehler('Dieser Term lässt sich nicht ausmultiplizieren.');
}
const doppelt = (e) => { const r = {}; for (const v of Object.keys(e)) r[v] = e[v] * 2; return r; };
const rohKnoten = (liste) => polyKnoten(liste.filter((t) => !t.c.null));

// Welche Regel steckt dahinter?
function regel(k, s) {
  const zweiGlieder = (x) => x.t === 'kl' && x.a.t === 'add' && x.a.a.length === 2;
  if (k.t === 'kl') return s < 0 ? 'Minusklammer auflösen – alle Vorzeichen in der Klammer drehen sich um' : 'Plusklammer weglassen';
  if (k.t === 'neg') return 'Minus vor der Klammer – alle Vorzeichen drehen sich um';
  if (k.t === 'div') return 'Jeden Summanden durch den Nenner teilen';
  if (k.t === 'pow') {
    if (k.b.b.z === 2 && zweiGlieder(k.a)) return k.a.a.a[1].s * (alsPoly(k.a.a.a[1].k)?.terme[0]?.c.vz ?? 1) < 0 ? '2. binomische Formel \\((a-b)^2 = a^2 - 2ab + b^2\\)' : '1. binomische Formel \\((a+b)^2 = a^2 + 2ab + b^2\\)';
    return 'Potenz als Produkt ausmultiplizieren';
  }
  if (k.t === 'mul') {
    const kl = k.a.filter((x) => !monoisch(x));
    if (kl.length === 1) return 'Distributivgesetz: den Faktor mit jedem Summanden der Klammer multiplizieren';
    if (kl.length === 2 && zweiGlieder(kl[0]) && zweiGlieder(kl[1])) {
      const [a1, b1] = kl[0].a.a, [a2, b2] = kl[1].a.a;
      const gl = (x, y) => alsPoly(x.k).gleich(alsPoly(y.k));
      if (a1.s === a2.s && gl(a1, a2) && gl(b1, b2) && b1.s !== b2.s) return '3. binomische Formel \\((a+b)(a-b) = a^2 - b^2\\)';
    }
    return 'Jeden Summanden der einen Klammer mit jedem der anderen multiplizieren';
  }
  return 'Ausmultiplizieren';
}

// ---------- Ein Schritt ----------
// liefert { knoten, titel, zeilen[] } oder null, wenn der Term fertig ist

function istFertig(k) {
  const p = alsPoly(k);
  return p && tex(k) === tex(ausPoly(p));
}

// 1) Summen in Klammern zusammenfassen, sobald sie flach sind und gleichartige Glieder haben
function innenZusammenfassen(k, zeilen, oben = true) {
  const rek = (x, oben2) => {
    if (x.t === 'kl' && !oben2 && flacheSumme(x.a)) {
      const p = alsPoly(x.a);
      const vereinfachbar = p.terme.length < x.a.a.length || x.a.a.some((y) => !normiert(y.k));
      if (vereinfachbar) {
        const neu = ausPoly(p);
        zeilen.push(`\\(${tex(x.a)} = ${tex(neu)}\\)`);
        return neu.t === 'add' ? { t: 'kl', a: neu } : neu.t === 'z' && neu.b.vz < 0 ? { t: 'kl', a: neu } : neu;
      }
      return x;
    }
    return abbilden(x, (y) => rek(y, false), oben2);
  };
  return rek(k, oben);
}

function abbilden(x, f, oben) {
  switch (x.t) {
    case 'add': return { ...x, a: x.a.map((y) => ({ s: y.s, k: x.t === 'add' && oben ? f(y.k) : f(y.k) })) };
    case 'mul': return { ...x, a: x.a.map(f) };
    case 'div': return { ...x, z: f(x.z), n: f(x.n) };
    case 'pow': return { ...x, a: f(x.a), b: x.b };
    case 'neg': case 'kl': return { ...x, a: f(x.a) };
  }
  return x;
}

// 2) Innerste Klammern auflösen
function expandierbar(k, inSumme) {
  if (monoisch(k)) return false;
  if (k.t === 'kl') return inSumme && flach(k.a);
  if (k.t === 'mul') return k.a.every(flach);
  if (k.t === 'pow') return istGanzZahl(k.b) && flach(k.a);
  if (k.t === 'div') return flach(k.z) && k.n.t === 'z';
  if (k.t === 'neg') return flach(k.a);
  return false;
}

function aufloesen(k, zeilen) {
  const merk = (orig, s, liste) => zeilen.push(`${regel(orig, s)}: \\(${s < 0 ? '-' : ''}${orig.t === 'kl' ? tex(orig) : tex(orig)} = ${tex(rohKnoten(s < 0 ? liste.map((t) => ({ c: t.c.neg(), e: t.e })) : liste))}\\)`);
  const rek = (x) => {
    if (x.t === 'add') {
      const neu = [];
      for (const { s, k: y } of x.a) {
        if (expandierbar(y, true)) {
          const liste = (regel(y, s).startsWith('3.') ? alsPoly(y).sortiert() : roh(y)).filter((t) => !t.c.null);
          merk(y, s, liste);
          const nurEinFaktor = y.t === 'kl' || y.t === 'neg' || y.t === 'div' || (y.t === 'mul' && y.a.filter((z) => !monoisch(z)).length === 1);
          if (s > 0 || nurEinFaktor) {
            const vor = s < 0 ? liste.map((t) => ({ c: t.c.neg(), e: t.e })) : liste;
            if (!vor.length) neu.push({ s: 1, k: { t: 'z', b: new Bruch(0) } });
            vor.forEach((t) => neu.push(summand(t.c, t.e)));
          } else {
            const inner = rohKnoten(liste);
            neu.push({ s: -1, k: inner.t === 'add' ? { t: 'kl', a: inner } : inner });
          }
        } else neu.push({ s, k: rek(y) });
      }
      return { t: 'add', a: neu };
    }
    if (expandierbar(x, false)) {
      const liste = (regel(x, 1).startsWith('3.') ? alsPoly(x).sortiert() : roh(x)).filter((t) => !t.c.null);
      merk(x, 1, liste);
      const inner = rohKnoten(liste);
      return inner.t === 'add' ? { t: 'kl', a: inner } : inner;
    }
    return abbilden(x, rek, false);
  };
  // oberste Ebene: ganze Klammer / ganzes Produkt
  if (k.t !== 'add' && (expandierbar(k, true))) {
    const liste = (regel(k, 1).startsWith('3.') ? alsPoly(k).sortiert() : roh(k)).filter((t) => !t.c.null);
    merk(k, 1, liste);
    return rohKnoten(liste);
  }
  return rek(k);
}

// 3) Produkte und Potenzen von Monomen ausrechnen
function produkteRechnen(k, zeilen) {
  const rech = (y) => {
    const t = monoVon(y);
    const neu = summand(t.c, t.e);
    zeilen.push(`\\(${tex(y)} = ${neu.s < 0 ? '-' : ''}${tex(neu.k)}\\)`);
    return neu;
  };
  if (k.t === 'add') {
    return { t: 'add', a: k.a.map(({ s, k: y }) => {
      if (normiert(y) || !monoisch(y)) return { s, k: y };
      const n = rech(y);
      return { s: s * n.s, k: n.k };
    }) };
  }
  if (monoisch(k) && !normiert(k)) { const n = rech(k); return n.s < 0 ? { t: 'add', a: [n] } : n.k; }
  return k;
}

export function schritt(k) {
  if (istFertig(k)) return null;
  let zeilen = [];
  // Klammern?
  const innen = innenZusammenfassen(k, zeilen);
  if (zeilen.length) return { knoten: innen, titel: 'In der Klammer zusammenfassen', zeilen };
  if (!flach(k)) {
    const neu = aufloesen(k, zeilen);
    if (zeilen.length) return { knoten: neu, titel: zeilen.length > 1 ? 'Klammern auflösen' : 'Klammer auflösen', zeilen };
    throw new EingabeFehler('Diesen Term kann der Löser noch nicht vereinfachen.');
  }
  const k2 = produkteRechnen(k, zeilen);
  if (zeilen.length) return { knoten: k2, titel: 'Produkte ausrechnen', zeilen };
  // flache Summe aus normierten Gliedern
  const glieder = k.t === 'add' ? k.a : [{ s: 1, k }];
  const mit = glieder.map((g) => ({ g, m: monoVon(g.k) }));
  const gibtGleichartige = mit.some((a, i) => mit.some((b, j) => j !== i && gleichartig(a.m.e, b.m.e)));
  if (gibtGleichartige) {
    // stehen gleichartige schon beieinander?
    const gruppen = [];
    mit.forEach((x) => { const g = gruppen.find((y) => gleichartig(y[0].m.e, x.m.e)); if (g) g.push(x); else gruppen.push([x]); });
    const beieinander = mit.every((x, i) => i === 0 || gleichartig(x.m.e, mit[i - 1].m.e) || !mit.slice(0, i - 1).some((y) => gleichartig(y.m.e, x.m.e)));
    if (!beieinander) {
      gruppen.sort((a, b) => vergleicheMonome(a[0].m.e, b[0].m.e));
      return { knoten: { t: 'add', a: gruppen.flat().map((x) => x.g) }, titel: 'Ordnen', zeilen: ['Gleichartige Glieder nebeneinander schreiben (Kommutativgesetz). Das Vorzeichen wandert mit.'] };
    }
    gruppen.filter((g) => g.length > 1).forEach((g) => {
      const summe = g.reduce((s, x) => s.add(x.g.s < 0 ? x.m.c.neg() : x.m.c), new Bruch(0));
      const links = tex({ t: 'add', a: g.map((x, i) => (i === 0 ? x.g : x.g)) });
      const r = summand(summe, g[0].m.e);
      zeilen.push(`\\(${links} = ${summe.null ? '0' : `${r.s < 0 ? '-' : ''}${tex(r.k)}`}\\)`);
    });
    return { knoten: ausPoly(alsPoly(k)), titel: 'Zusammenfassen', zeilen: ['Gleichartige Glieder addieren: nur die Zahlen davor werden verrechnet.', ...zeilen] };
  }
  return { knoten: ausPoly(alsPoly(k)), titel: 'Ordnen', zeilen: ['Nach Variablen und Potenzen ordnen, die Zahl zum Schluss.'] };
}

export function vereinfache(k, max = 40) {
  const schritte = [];
  let cur = k;
  for (let i = 0; i < max; i++) {
    const s = schritt(cur);
    if (!s) break;
    cur = s.knoten;
    schritte.push({ ...s, tex: tex(cur) });
  }
  return { schritte, ergebnis: cur };
}
