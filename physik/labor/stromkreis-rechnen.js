// Stromkreis-Baukasten: Modell und Rechnung, ohne DOM.
// Knotenpotenzialverfahren: jedes Bauteil wird zu Leitwert + Stromquelle, Nichtlineares (Lampe, LED) wird nach Newton wiederholt.

export const DREH = [[1, 0], [0, 1], [-1, 0], [0, -1]];
export const INNEN = 0.5;          // Innenwiderstand der Batterie in Ω
const DRAHT = 0.001, GMIN = 1e-9;
const NVT = 0.0517, LED_RS = 5;    // Emissionskoeffizient 2 bei 25 °C, Bahnwiderstand
export const LED_FARBEN = { rot: 2.0, gruen: 2.2, blau: 3.0 };  // Durchlassspannung bei 20 mA
export const LED_MAX = 0.05;

export const REIHEN = {
  batterie: Array.from({ length: 48 }, (_, i) => (i + 1) / 2),
  widerstand: [1, 2, 5, 10, 22, 47, 100, 150, 200, 220, 300, 330, 470, 680, 1000, 2000, 2200, 4700, 10000],
  lampe: [1.5, 3.5, 6, 12, 24],
  sicherung: [0.05, 0.1, 0.2, 0.5, 1, 2],
  kondensator: [100, 220, 470, 1000, 2200, 4700, 10000],   // µF
};
export const ARTEN = {
  draht: {}, batterie: { wert: 6 }, lampe: { wert: 6 }, widerstand: { wert: 100 }, schalter: { zu: false }, wechsel: { pos: 0, s: 1 },
  led: { farbe: 'rot' }, motor: {}, sicherung: { wert: 0.2 }, amperemeter: {}, kondensator: { wert: 1000 },
};

export const knoten = (x, y) => `${x},${y}`;
export function enden(t) {
  const [dx, dy] = DREH[t.d], b = [t.x + dx, t.y + dy];
  if (t.art !== 'wechsel') return [[t.x, t.y], b];
  return [[t.x, t.y], b, [b[0] - dy * t.s, b[1] + dx * t.s]];
}
export const kante = (a, b) => { const [p, q] = a[1] < b[1] || (a[1] === b[1] && a[0] < b[0]) ? [a, b] : [b, a]; return `${p[0]},${p[1]},${q[0]},${q[1]}`; };
export const kanteVon = (t) => { const [a, b] = enden(t); return kante(a, b); };

/* ---------- Prüfen (Speicher, Beispiele) ---------- */
const ganz = (n, a, b) => Number.isInteger(n) && n >= a && n <= b;
export function pruefe(roh) {
  if (!roh || typeof roh !== 'object' || !Array.isArray(roh.teile) || roh.teile.length > 200) return null;
  const teile = [], belegt = new Set();
  for (const r of roh.teile) {
    if (!r || typeof r !== 'object' || !Object.hasOwn(ARTEN, r.art) || !ganz(r.x, -40, 40) || !ganz(r.y, -40, 40) || !ganz(r.d, 0, 3)) return null;
    const t = { art: r.art, x: r.x, y: r.y, d: r.d, ...ARTEN[r.art] };
    if (Object.hasOwn(REIHEN, t.art)) { if (typeof r.wert !== 'number' || !REIHEN[t.art].includes(r.wert)) return null; t.wert = r.wert; }
    if (t.art === 'schalter') t.zu = r.zu === true;
    if (t.art === 'wechsel') { if (![1, -1].includes(r.s) || ![0, 1].includes(r.pos)) return null; t.s = r.s; t.pos = r.pos; }
    if (t.art === 'led') { if (!Object.hasOwn(LED_FARBEN, r.farbe)) return null; t.farbe = r.farbe; }
    if (r.defekt === true && ['lampe', 'led', 'sicherung'].includes(t.art)) t.defekt = true;
    const k = kanteVon(t); if (belegt.has(k)) return null; belegt.add(k); teile.push(t);
  }
  let sonden = null;
  const p = (q) => Array.isArray(q) && q.length === 2 && ganz(q[0], -41, 41) && ganz(q[1], -41, 41);
  if (roh.sonden && p(roh.sonden.rot) && p(roh.sonden.schwarz)) sonden = { rot: [...roh.sonden.rot], schwarz: [...roh.sonden.schwarz] };
  return { teile, sonden };
}

/* ---------- Kennlinien ---------- */
export function lampeI(u, nenn) {                       // Glühdraht: kalt ein Zehntel des Widerstands, nenn V bei 0,1 A
  const rn = nenn / 0.1, rk = rn / 10, a = (rn - rk) / Math.sqrt(nenn), w = Math.sqrt(Math.abs(u)), r = rk + a * w;
  return { i: u / r, g: (rk + (a * w) / 2) / (r * r), r };
}
const ledIs = (farbe) => 0.02 / Math.exp((LED_FARBEN[farbe] - 0.02 * LED_RS) / NVT);
export function ledI(u, farbe) {
  const is = ledIs(farbe);
  if (u <= 0) return { i: -is, g: GMIN };
  let v = Math.min(u, LED_FARBEN[farbe] + 0.15);
  for (let n = 0; n < 80; n++) { const e = Math.exp(v / NVT), f = v + LED_RS * is * (e - 1) - u, d = f / (1 + (LED_RS * is * e) / NVT); v -= d; if (Math.abs(d) < 1e-10) break; }
  const i = is * (Math.exp(v / NVT) - 1);
  return { i, g: Math.max(GMIN, 1 / (NVT / (i + is) + LED_RS)) };
}

function gauss(A, b) {
  const n = b.length;
  for (let k = 0; k < n; k++) {
    let p = k; for (let i = k + 1; i < n; i++) if (Math.abs(A[i][k]) > Math.abs(A[p][k])) p = i;
    if (p !== k) { [A[k], A[p]] = [A[p], A[k]]; [b[k], b[p]] = [b[p], b[k]]; }
    const Ak = A[k], d = Ak[k];
    for (let i = k + 1; i < n; i++) { const Ai = A[i], f = Ai[k] / d; if (!f) continue; for (let j = k; j < n; j++) Ai[j] -= f * Ak[j]; b[i] -= f * b[k]; }
  }
  const x = new Array(n);
  for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; }
  return x;
}

/**
 * teile: Bauteile; mem: Map Bauteil → Zustand { uc (Kondensator), e (Motor, Gegenspannung), winkel, u (letzte Spannung) }
 * dt > 0: ein Zeitschritt; dt = 0: Augenblick (Kondensator hält seine Spannung); dt = Infinity: Endzustand.
 * Ergebnis: werte (je Bauteil u = φa − φb, i von a nach b durch das Bauteil, p), v(punkt), verbunden(p, q)
 */
export function loese(teile, mem = new Map(), dt = 0) {
  const nr = new Map(), eltern = [];
  const n = (p) => { const k = knoten(p[0], p[1]); let i = nr.get(k); if (i === undefined) { i = nr.size; nr.set(k, i); eltern.push(i); } return i; };
  const wurzel = (i) => { while (eltern[i] !== i) i = eltern[i] = eltern[eltern[i]]; return i; };
  const z = (t) => { let m = mem.get(t); if (!m) mem.set(t, (m = { uc: 0, e: 0, winkel: 0, u: 0 })); return m; };
  const el = teile.map((t) => {
    const p = enden(t), ids = p.map(n), m = z(t);
    const e = { t, m, a: ids[0], b: ids[t.art === 'wechsel' ? 1 + t.pos : 1], g: 0, q: 0, nl: null };   // i = g·u + q
    if (t.defekt) return e;
    switch (t.art) {
      case 'draht': case 'amperemeter': case 'wechsel': e.g = 1 / DRAHT; break;
      case 'schalter': e.g = t.zu ? 1 / DRAHT : 0; break;
      case 'batterie': e.g = 1 / INNEN; e.q = t.wert / INNEN; e.quelle = true; break;       // a ist der Pluspol
      case 'widerstand': e.g = 1 / t.wert; break;
      case 'sicherung': e.g = 1 / 0.1; break;
      case 'motor': e.g = 1 / 20; e.q = -m.e / 20; break;
      case 'kondensator': {
        const c = t.wert * 1e-6;
        if (dt === Infinity) e.g = 0; else { const h = dt > 0 ? dt : 1e-7; e.g = c / h; e.q = -e.g * m.uc; }
        break;
      }
      case 'lampe': case 'led': e.nl = t.art; break;
    }
    return e;
  });
  for (const e of el) if (e.g > 1e-7 || e.nl) eltern[wurzel(e.a)] = wurzel(e.b);
  const N = nr.size;
  let V = new Array(N).fill(0);
  const nl = el.filter((e) => e.nl), us = nl.map((e) => e.m.u || 0);
  let runden = 0, fertig = false;
  while (!fertig && runden < 200) {
    runden++;
    const A = Array.from({ length: N }, (_, i) => { const z0 = new Array(N).fill(0); z0[i] = GMIN; return z0; }), b = new Array(N).fill(0);
    const rein = (a, c, g, q) => { A[a][a] += g; A[c][c] += g; A[a][c] -= g; A[c][a] -= g; b[a] -= q; b[c] += q; };
    // Batterie: Strom im Bauteil von a nach b ist (u − U) / Ri
    for (const e of el) if (!e.nl && e.g) rein(e.a, e.b, e.g, e.quelle ? -e.q : e.q);
    nl.forEach((e, k) => { const u = us[k], f = e.nl === 'lampe' ? lampeI(u, e.t.wert) : ledI(u, e.t.farbe); rein(e.a, e.b, f.g, f.i - f.g * u); });
    V = gauss(A, b);
    fertig = true;
    nl.forEach((e, k) => {
      const neu = V[e.a] - V[e.b], alt = us[k]; let u = neu;
      if (Math.abs(neu - alt) > 1e-7) fertig = false;
      if (e.nl === 'led') { const knick = LED_FARBEN[e.t.farbe] - 0.4; if (neu > knick && neu - alt > 0.1) u = Math.max(alt, knick) + 0.1; }
      else if (runden > 30) u = (alt + neu) / 2;
      us[k] = u;
    });
  }
  const werte = new Map();
  for (const e of el) {
    const u = V[e.a] - V[e.b];
    let i = 0;
    if (e.nl === 'lampe') i = lampeI(u, e.t.wert).i;
    else if (e.nl === 'led') i = ledI(u, e.t.farbe).i;
    else if (e.g) i = e.quelle ? e.g * u - e.q : e.g * u + e.q;
    if (Math.abs(i) < 2e-7) i = 0;
    if (e.nl) e.m.u = u;
    if (dt && e.t.art === 'kondensator') e.m.uc = u;
    const w = { u: Math.abs(u) < 1e-6 ? 0 : u, i, p: Math.abs(u * i), pol: null };
    if (e.t.art === 'wechsel') { const ids = enden(e.t).map(n); w.kontakt = 1 + e.t.pos; w.u = V[ids[0]] - V[ids[1 + e.t.pos]]; }
    if (e.quelle) { w.klemme = u; w.p = Math.abs(u * i); w.kurz = Math.abs(i) > 0.7 * (e.t.wert / INNEN); }
    werte.set(e.t, w);
  }
  const hat = (p) => nr.get(knoten(p[0], p[1]));
  return {
    werte, runden, fertig,
    v: (p) => { const i = hat(p); return i === undefined ? null : V[i]; },
    verbunden: (p, q) => { const a = hat(p), b = hat(q); return a !== undefined && b !== undefined && wurzel(a) === wurzel(b); },
  };
}

/* ---------- Zeit: Motor läuft an, Kondensator lädt, Überlast zerstört ---------- */
export function schritt(teile, mem, dt) {
  const teil = teile.some((t) => t.art === 'kondensator') ? 4 : 1, h = dt / teil;
  let erg; const kaputt = [];
  for (let k = 0; k < teil; k++) {
    erg = loese(teile, mem, h);
    for (const t of teile) {
      const w = erg.werte.get(t), m = mem.get(t);
      if (t.art === 'motor') { m.e += h * 45 * (w.i - m.e / 180); m.winkel += h * m.e * 4; }
      if (t.defekt) continue;
      const zuviel = t.art === 'lampe' ? Math.abs(w.u) > t.wert * 1.5 : t.art === 'led' ? w.i > LED_MAX : t.art === 'sicherung' ? Math.abs(w.i) > t.wert * 1.05 : false;
      m.heiss = zuviel ? (m.heiss || 0) + h : 0;
      if (m.heiss > (t.art === 'lampe' ? 0.35 : t.art === 'led' ? 0.12 : 0.08)) { t.defekt = true; m.heiss = 0; m.u = 0; kaputt.push(t); }
    }
  }
  if (kaputt.length) erg = loese(teile, mem, 0);
  erg.kaputt = kaputt;
  return erg;
}
export const helligkeit = (t, w) => {
  if (t.defekt || !w) return 0;
  if (t.art === 'lampe') return Math.min(1.5, w.p / (t.wert * 0.1));
  if (t.art === 'led') return Math.min(1.5, Math.max(0, w.i) / 0.02);
  return 0;
};

/* Wechselschaltung: Ändert jeder der beiden Wechselschalter in jeder Stellung den Zustand derselben Lampe? */
export function istWechselschaltung(teile) {
  const w = teile.filter((t) => t.art === 'wechsel'), lampen = teile.filter((t) => t.art === 'lampe' && !t.defekt);
  if (w.length !== 2 || !lampen.length) return false;
  const an = [];
  for (const a of [0, 1]) for (const b of [0, 1]) {
    const kopie = teile.map((t) => ({ ...t }));
    const [s1, s2] = kopie.filter((t) => t.art === 'wechsel'); s1.pos = a; s2.pos = b;
    const e = loese(kopie, new Map(), 0);
    an.push(kopie.filter((t) => t.art === 'lampe' && !t.defekt).map((t) => e.werte.get(t).p > t.wert * 0.05));
  }
  return lampen.some((_, i) => an[0][i] === an[3][i] && an[1][i] === an[2][i] && an[0][i] !== an[1][i]);
}
