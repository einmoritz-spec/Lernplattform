/* Wie die Bohne wächst: rechnet zu jedem Tag die ganze Pflanze aus, ohne Grafik (gut zu prüfen: tools/test/modell_bohne_test.js).
   Maße in Zentimetern, Zeit in Tagen seit der Aussaat, y = 0 ist die Erdoberfläche. Belege: QUELLEN.md
   Der Stängel bewegt sich (Bogen, Strecken), deshalb rechnet Netz ihn, die Blätter, Blüten und Hülsen für jedes Bild neu.
   Die Wurzeln bleiben, wo sie sind: Sie werden einmal gebaut, jeder Punkt kennt seinen Geburtstag, den Rest macht der Schattierer. */
export const ENDE = 100, TIEFE = 3.1;   // TIEFE: Übergang von der Wurzel zum Stängel
export const klemme = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), misch = (a, b, t) => a + (b - a) * t, stufe = (a, b, x) => { const t = klemme((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export function zufall(a) { return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* glatte Kurve durch die Stützpunkte, ohne Überschwinger (Fritsch und Carlson) */
export function kurve(xs, ys) {
  const n = xs.length, s = [], m = []; for (let i = 0; i < n - 1; i++) s.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  for (let i = 0; i < n; i++) { const a = s[i - 1], b = s[i]; m.push(i === 0 ? b : i === n - 1 ? a : a * b <= 0 ? 0 : 2 * a * b / (a + b)); }
  return x => { if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1]; let i = 0; while (x > xs[i + 1]) i++; const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, u = 1 - t; return ys[i] * (1 + 2 * t) * u * u + m[i] * h * t * u * u + ys[i + 1] * t * t * (3 - 2 * t) - m[i + 1] * h * t * t * u; };
}
/* Regler (0 bis 1) → Tag: Das Keimen bekommt fast die Hälfte des Weges, weil da am meisten geschieht */
const RP = [0, .1, .2, .3, .4, .5, .6, .7, .79, .87, .94, 1], RT = [0, 2, 4, 6, 8.5, 13, 20, 31, 42, 55, 74, ENDE];
export const tagVon = kurve(RP, RT), reglerVon = kurve(RT, RP);

/* Was gerade geschieht: [ab Tag, Satz] */
export const PHASEN = [[0, "Die Bohne liegt in der Erde."], [.4, "Sie saugt Wasser auf und wird dicker."], [2.6, "Die Keimwurzel wächst nach unten."], [4.6, "Der Stängel schiebt sich im Bogen nach oben."], [6.4, "Die Keimblätter kommen ans Licht."],
  [8.6, "Die ersten Laubblätter gehen auf."], [13.5, "Die Keimblätter sind leer und fallen ab."], [20, "Blätter und Wurzeln wachsen weiter."], [42, "Die Bohne blüht."], [51, "Aus den Blüten werden Hülsen."], [70, "Die Hülsen trocknen."], [92, "In den Hülsen liegen neue Bohnen."]];
export const phase = d => PHASEN.findLastIndex(p => d >= p[0]);

/* ---------- kleine Vektoren ---------- */
const plus = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], mal = (a, k) => [a[0] * k, a[1] * k, a[2] * k], kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const laenge = a => Math.hypot(a[0], a[1], a[2]), norm = a => { const l = laenge(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, punkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const zwischen = (a, b, t) => [misch(a[0], b[0], t), misch(a[1], b[1], t), misch(a[2], b[2], t)], drehe = (v, k, w) => { const c = Math.cos(w), s = Math.sin(w), q = kreuz(k, v), d = punkt(k, v) * (1 - c); return [v[0] * c + q[0] * s + k[0] * d, v[1] * c + q[1] * s + k[1] * d, v[2] * c + q[2] * s + k[2] * d]; };
const farbe = h => [h >> 16 & 255, h >> 8 & 255, h & 255].map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), RAD = Math.PI / 180;
const F = Object.fromEntries(Object.entries({ creme: 0xf1e3b8, zart: 0xd9e39a, keim: 0x9cc45a, stiel: 0x8dbb55, stielAlt: 0x6f9a45, rot: 0xb98a78, blattJung: 0xb9dc74, blatt: 0x5f9f3c, blattTief: 0x4a8a35, gelb: 0xe0c04a, braun: 0x9a7440, stroh: 0xd8bd84, strohHell: 0xf0e2bd, huelse: 0x7fb84c, weiss: 0xfdf4f6, rosa: 0xf0b9cf, kelch: 0x86b257 }).map(([k, v]) => [k, farbe(v)]));

/* ---------- Netz: Gitterflächen, die in jedem Bild in derselben Reihenfolge neu gefüllt werden ---------- */
export class Netz {
  constructor(max) { this.pos = new Float32Array(max * 3); this.nor = new Float32Array(max * 3); this.far = new Float32Array(max * 3); this.uv = new Float32Array(max * 2); this.idx = []; this.n = 0; this.fertig = false; }
  beginn() { if (this.n) this.fertig = true; this.n = 0; }
  /* nu × nv Felder; f(u, v) → Ort, farbe(u, v) → Farbe; zu: u läuft im Kreis. Außen ist du × dv. f = null: dieses Teil gibt es gerade nicht */
  gitter(nu, nv, zu, f, fa) {
    const a = this.n, z = nu + 1, P = this.pos, N = this.nor, C = this.far; this.n += z * (nv + 1); if (this.n * 3 > P.length) throw new Error("Netz ist voll");
    if (!this.fertig) for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = a + j * z + i; this.uv[p * 2] = i / nu; this.uv[p * 2 + 1] = j / nv; if (i < nu && j < nv) this.idx.push(p, p + 1, p + z, p + 1, p + z + 1, p + z); }
    if (!f) { P.fill(0, a * 3, this.n * 3); return; }
    for (let j = 0, k = a * 3; j <= nv; j++) for (let i = 0; i <= nu; i++, k += 3) { const q = f(i / nu, j / nv), c = fa(i / nu, j / nv); P[k] = q[0]; P[k + 1] = q[1]; P[k + 2] = q[2]; C[k] = c[0]; C[k + 1] = c[1]; C[k + 2] = c[2]; }
    const o = (i, j) => (a + j * z + i) * 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      let jj = j, x = 0, y = 0, w = 0, l = 0;
      for (let v = 0; v < 2 && l < 1e-12; v++, jj = j < nv / 2 ? j + 1 : j - 1) {   // an den Polen gilt die Richtung vom Ring daneben
        const l0 = o(zu ? (i + nu - 1) % nu : Math.max(i - 1, 0), jj), l1 = o(zu ? (i + 1) % nu : Math.min(i + 1, nu), jj), d0 = o(i, Math.max(jj - 1, 0)), d1 = o(i, Math.min(jj + 1, nv));
        const ax = P[l1] - P[l0], ay = P[l1 + 1] - P[l0 + 1], az = P[l1 + 2] - P[l0 + 2], bx = P[d1] - P[d0], by = P[d1 + 1] - P[d0 + 1], bz = P[d1 + 2] - P[d0 + 2]; x = ay * bz - az * by; y = az * bx - ax * bz; w = ax * by - ay * bx; l = Math.hypot(x, y, w);
      }
      const k = o(i, j); l = l || 1; N[k] = x / l; N[k + 1] = y / l; N[k + 2] = w / l;
    }
  }
  /* Schlauch durch Punkte (glatt verbunden), r(v) Radius, fa(v) Farbe */
  schlauch(nu, nv, pkt, r, fa) {
    if (!pkt) return this.gitter(nu, nv, true, null); const g = mitte(pkt, nv), c = Array.from({ length: nu + 1 }, (_, i) => [Math.cos(i / nu * 2 * Math.PI), Math.sin(i / nu * 2 * Math.PI)]);
    this.gitter(nu, nv, true, (u, v) => { const { p, N, B } = g[Math.round(v * nv)], q = c[Math.round(u * nu)], k = r(v); return [p[0] + (N[0] * q[0] + B[0] * q[1]) * k, p[1] + (N[1] * q[0] + B[1] * q[1]) * k, p[2] + (N[2] * q[0] + B[2] * q[1]) * k]; }, (u, v) => fa(v));
  }
}
/* nv + 1 Punkte mit Rahmen (N × B = Richtung) auf der glatten Kurve durch pkt, ohne Verdrehen */
export function mitte(pkt, nv) {
  const n = pkt.length - 1, g = []; let N = null;
  const ort = t => { const x = klemme(t, 0, 1) * n, i = Math.min(Math.floor(x), n - 1), f = x - i, b = pkt[i], c = pkt[i + 1], a = pkt[i - 1] || plus(b, plus(b, c, -1)), d = pkt[i + 2] || plus(c, plus(c, b, -1)); return [0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f)); };
  for (let j = 0; j <= nv; j++) { const p = ort(j / nv), T = norm(plus(ort((j + .3) / nv), ort((j - .3) / nv), -1)); if (N) { N = plus(N, T, -punkt(N, T)); if (laenge(N) < 1e-3) N = null; } N ||= Math.abs(T[1]) > .8 ? kreuz(T, [0, 0, 1]) : kreuz(T, [0, 1, 0]); N = norm(N); g.push({ p, T, N, B: kreuz(T, N) }); }
  return g;
}

/* ---------- Bohne: Nierenform. L Länge, B Breite, D Dicke (halbe Maße), die hohle Seite zeigt nach +y ---------- */
const L = .78, B = .47, D = .34, ANSATZ = [-.6 * L, .52 * B];   // wo die Keimblätter am Keimling sitzen
const niere = (x, y) => y - .17 * (x / L) ** 2 * -1 - .07;
/* halb = 0: ganze Bohne, 1 und -1: ein Keimblatt mit flacher Innenseite. q: { k Größe, d Dicke, w Krümmung nach außen } */
function bohne(u, v, halb = 0, q = { k: 1, d: 1, w: 0 }) {
  const t = v * Math.PI, s = Math.sin(t), f = u * 2 * Math.PI, x = -Math.cos(t) * L, sf = Math.sin(f), y = Math.cos(f) * s * B * (1 - .1 * x / L); let z = sf * s * D * q.d;
  if (halb) z = halb * Math.max(z * halb, 0) + halb * (.012 - .05 * s * (sf * halb < 0 ? sf * sf : 0) * q.d); return [x * q.k, niere(x, y) * q.k, z * q.k + halb * q.w * (x + L) ** 2];
}

/* ---------- Bauplan der oberen Pflanze ---------- */
/* Knoten am Hauptstängel: Länge des Stängelstücks darunter, Beginn */
const KNOTEN = [{ l: 5.2, t: 7.6 }, { l: 4.8, t: 11.5 }, { l: 4.6, t: 16 }, { l: 4.2, t: 20.500 }, { l: 3.6, t: 25 }, { l: 2.6, t: 29 }];
/* Seitentriebe: aus welchem Knoten, Himmelsrichtung, Stücke */
const ZWEIGE = [{ k: 0, w: 60, t: 19, l: [6, 4.6] }, { k: 0, w: 236, t: 21, l: [5.4, 4.4] }, { k: 1, w: 318, t: 23, l: [5.2, 3.8] }, { k: 2, w: 150, t: 26, l: [4.4, 3.2] }];
const HAUPTWINKEL = i => 24 + i * 168;   // Laubblätter sitzen abwechselnd rechts und links
const TRAUBEN = [{ k: 3, w: 95, t: 41.5, h: 2 }, { k: 4, w: 265, t: 42.5, h: 2 }, { k: 5, w: 20, t: 44, h: 1 }, { z: 0, w: 30, t: 42.5, h: 2 }, { z: 1, w: 215, t: 43.5, h: 1 }, { z: 2, w: 345, t: 43, h: 2 }, { z: 3, w: 160, t: 44.5, h: 1 }];
const wuchs = (d, t, dauer) => stufe(t, t + dauer, d), richtung = (w, e) => [Math.cos(w * RAD) * Math.cos(e * RAD), Math.sin(e * RAD), Math.sin(w * RAD) * Math.cos(e * RAD)];

/* die Achse unter den Keimblättern: gerade hinauf, oben zum Bogen gekrümmt */
const LH = kurve([0, 2.6, 4, 5.2, 6.2, 7.2, 8.6, 11], [.3, .34, .62, 2, 3.9, 5.900, 7.500, 8.3]), BOGEN = kurve([0, 2.6, 4.2, 5.3, 6.6, 7.4, 8.4, 9.2], [98, 98, 118, 158, 160, 110, 22, 0]);
export function achse(d) {
  const l = LH(d), b = BOGEN(d) * RAD, h = Math.min(l * .92, 1.25), n = 34, p = [[0, -TIEFE, 0]], schief = .05 * stufe(5, 10, d); let r = 0;
  for (let i = 1; i <= n; i++) { const s = (i - .5) / n * l; r = b * stufe(l - h, l, s); const q = p[i - 1], e = schief * Math.sin(s * .7); p.push([q[0] + (Math.sin(r) + e) * l / n, q[1] + Math.cos(r) * l / n, q[2] + e * .6 * l / n]); }
  const T = [Math.sin(b), Math.cos(b), 0], E2 = [Math.cos(b), -Math.sin(b), 0], w = 64 * RAD * stufe(6.9, 9.6, d);
  return { p, ende: p[n], T, E2: drehe(E2, T, w), E3: drehe([0, 0, 1], T, w), l };
}

/* ein Blättchen: Ansatz, Richtung, oben; k 0 bis 1 Entfaltung */
function blaettchen(netz, da, q) {
  if (!da) return netz.gitter(8, 13, false, null);
  const { o, v: vor, h: hoch, l, b, k, form, schief = 0, ph = 0, haengt = .5, f, welk = 0 } = q, R = norm(kreuz(vor, hoch)), H = kreuz(R, vor), falt = misch(1.35, .16 + welk * .7, k), c = Math.cos(falt), s = Math.sin(falt), x0 = form === "herz" ? .36 : .5, mx = (x0 / (x0 + .82)) ** x0 * (.82 / (x0 + .82)) ** .82;
  netz.gitter(8, 13, false, (u, v) => {
    const a = u * 2 - 1, m = Math.abs(a), w = v ** x0 * (1 - v) ** .82 / mx * b * (1 + schief * Math.sign(a) * (1 - v * .6)), lap = -.13 * l * m * m * (1 - v) ** 5 * (form === "herz" ? 1.5 : .7);
    const lang = l * v * (1 - .12 * haengt * v * v) + lap, tief = haengt * l * v * v * .42, quer = a * w * c, auf = m * w * s - .1 * w * m * m * k + .028 * l * m * k * Math.sin(v * 11 + ph + a) + welk * .1 * l * Math.sin(v * 7 + ph + a * 3);
    return [o[0] + vor[0] * lang + R[0] * quer + H[0] * auf, o[1] + vor[1] * lang + R[1] * quer + H[1] * auf - tief, o[2] + vor[2] * lang + R[2] * quer + H[2] * auf];
  }, () => f);
}
const blattfarbe = (k, alt, ph) => { let f = zwischen(F.blattJung, zwischen(F.blatt, F.blattTief, ph), stufe(.25, 1, k)); if (alt > 0) f = zwischen(zwischen(f, F.gelb, stufe(0, .55, alt)), F.braun, stufe(.6, 1.1, alt) * .8); return f; };

/* ---------- Die ganze Pflanze an Tag d ---------- */
/* netze: { gruen, blatt, schale, samen } (samen: die neuen Bohnen in den Hülsen). offen: 0 bis 1, der Samen ist aufgeklappt. → Orte für Namen und Lineal */
export function wachse(netze, d, offen = 0) {
  const { gruen, blatt, schale, samen } = netze; for (const n of [gruen, blatt, schale, samen]) n.beginn(); const orte = {}, A = achse(d), spross = stufe(6.3, 9, d), alt = stufe(76, 97, d);
  let hoch = 0; const merk = p => { if (p[1] > hoch) hoch = p[1]; };
  /* Stängel vom Keimling bis zu den Keimblättern, unten mit der Spitze des Würzelchens */
  const unten = 1 - .6 * stufe(3, 4.5, d), sichtbar = Math.max(stufe(2.1, 2.9, d), Math.min(1, offen * 4)), dick = misch(misch(.075, .15, stufe(2, 5, d)), .31, stufe(8, 45, d)), strohig = f => zwischen(f, F.stroh, alt * .85), stiel = zwischen(F.stiel, F.stielAlt, stufe(15, 40, d));
  const kp = [[-.12 * unten, -TIEFE - .34 * unten, 0], [-.05 * unten, -TIEFE - .17 * unten, 0], ...A.p.filter((_, i) => i % 2 === 0)];
  gruen.schlauch(12, 44, kp, v => dick * sichtbar * klemme(v * 9 + .12) * (1 - .4 * stufe(.93, 1, v)), v => { const s = kp[Math.round(v * (kp.length - 1))]; return strohig(zwischen(F.creme, zwischen(F.rot, stiel, stufe(-.6, 3.5, s[1]) * .75 + .25 * stufe(10, 20, d)), spross * stufe(-1.4, .4, s[1]))); }); A.p.forEach(merk);
  orte.keimstaengel = A.p[14]; orte.bogen = A.p[27];

  /* Keimblätter: dicke Vorratsspeicher. Sie gehen auf, werden grün, dann leer und fallen */
  const quell = misch(.88, 1.06, stufe(.2, 2.4, d)), leer = stufe(12.5, 18, d), auf = stufe(7.6, 10.5, d), y0 = A.ende, orteKb = [];
  const zuWelt = (q, T = A.T, E2 = A.E2, E3 = A.E3, o = y0) => { const x = q[0] - ANSATZ[0] * quell, y = q[1] - ANSATZ[1] * quell; return [0, 1, 2].map(i => o[i] + T[i] * x + E2[i] * y + E3[i] * q[2]); };
  for (const s of [1, -1]) {
    const faellt = klemme((d - 18.3 - (s > 0 ? 0 : .8)) / .9), weg = faellt >= 1, w = (auf * 62 + leer * 38) * RAD * s, k = quell * (1 + .12 * auf) * (1 - .3 * leer), q = { k, d: (1 - .72 * leer), w: .05 * auf + .16 * leer }, c = Math.cos(w), si = Math.sin(w), klapp = s > 0 ? offen * 168 * RAD : 0;
    const f = zwischen(zwischen(F.creme, F.keim, stufe(6.8, 9.6, d)), F.braun, leer * .75), innen = zwischen(f, F.strohHell, .3);
    const ort = p => { let [x, y, z] = p; if (klapp) { const h = -B * quell * 1.02, yy = y - h, cc = Math.cos(klapp), ss = Math.sin(klapp); y = h + yy * cc - z * ss * .999; z = yy * ss + z * cc; if (z < 0) z *= .4; }
      const xx = x - ANSATZ[0] * quell; x = ANSATZ[0] * quell + xx * c - z * si * s * s; z = xx * si + z * c; const g = zuWelt([x, y, z]); if (faellt > 0) { g[1] = misch(g[1], .1, faellt * faellt); g[0] += faellt * s * 1.2; } return g; };
    gruen.gitter(22, 16, true, weg ? null : (u, v) => ort(bohne(u, v, s, q)), u => Math.sin(u * 2 * Math.PI) * s < 0 ? innen : f); if (!weg) { const m = ort(bohne(s > 0 ? .25 : .75, .62, s, q)); orteKb.push(m); if (d > 7) merk(m); }
  }
  orte.keimblatt = orteKb[0] || null; orte.keimblatt2 = orteKb[1] || null;

  /* Samenschale: reißt auf und bleibt in der Erde liegen. v-Richtung: Ansatz bei v = 0 */
  const S = achse(Math.min(d, 4.7)), dq = quell * 1.05, schaleDa = offen < .02 && d < 24;
  if (schaleDa) { const k = 1 - .25 * stufe(5, 20, d); schale.gitter(30, 22, true, (u, v) => { const p = bohne(u, v, 0, { k: dq, d: k, w: 0 }), x = p[0] - ANSATZ[0] * quell, y = p[1] - ANSATZ[1] * quell; return [0, 1, 2].map(i => S.ende[i] + S.T[i] * x + S.E2[i] * y + S.E3[i] * p[2]); }, () => [1, 1, 1]); const m = bohne(.6, .6, 0, { k: dq, d: k, w: 0 }); orte.schale = [0, 1, 2].map(i => S.ende[i] + S.T[i] * (m[0] - ANSATZ[0]) + S.E2[i] * (m[1] - ANSATZ[1]) + S.E3[i] * m[2]); } else schale.gitter(30, 22, true, null);

  /* Hauptstängel über den Keimblättern */
  const jung = stufe(7.4, 9.5, d), hauptR = i => misch(.05, [.27, .24, .21, .18, .15, .12][i], stufe(KNOTEN[i].t, KNOTEN[i].t + 22, d)), kn = []; let o = y0, T = A.T;
  for (const [i, n] of KNOTEN.entries()) { const l = (i ? .02 : .06) + n.l * wuchs(d, n.t, 9.5), w = HAUPTWINKEL(i) + 180, nei = 7 + 3 * Math.sin(d * .55 + i) * (1 - stufe(25, 45, d)), r = norm(zwischen(T, richtung(w, 90 - nei), Math.max(jung, i ? 1 : 0))); o = plus(o, r, l); kn.push(o); }
  const alle = [y0, ...kn]; gruen.schlauch(10, 48, alle, v => { const x = v * 6, i = Math.min(5, Math.floor(x)); return misch(hauptR(i), hauptR(Math.min(5, i + 1)), x - i) * misch(.45, 1, jung); }, v => strohig(zwischen(F.creme, zwischen(F.stiel, F.stielAlt, stufe(20, 45, d) * (1 - v)), jung))); kn.forEach(merk); orte.staengel = zwischen(kn[0], kn[1], .5); orte.spitze = kn.at(-1);

  /* Die ersten beiden Laubblätter: einfach und herzförmig, sie liegen schon im Samen bereit */
  const g1 = wuchs(d, 7.9, 6.5), winter = richtungAus(A.E2, 18), fall1 = 57;
  for (const s of [1, -1]) {
    const wi = s > 0 ? winter : winter + 180, klein = misch(.075, 1, g1), a = klemme((d - fall1 + 9) / 10), faellt = klemme((d - fall1 - (s > 0 ? 0 : 3)) / 2.2), da = faellt < 1, raus = richtung(wi, misch(78, 34, g1)), start = d < 7.6 ? norm(plus(A.T, A.E3, .05 * s)) : norm(zwischen(plus(A.T, A.E3, .05 * s), raus, stufe(7.6, 9.4, d))), st = 3.4 * wuchs(d, 9, 7), e = plus(kn[0], start, st + .02), fal = faellt * faellt * Math.max(e[1] - .2, 0), unter = p => [p[0] + Math.sin(faellt * 5) * 1.2 * faellt, p[1] - fal, p[2]];
    gruen.schlauch(7, 8, st > .05 && !faellt ? [kn[0], zwischen(plus(kn[0], start, st * .5), kn[0], -.02), e] : null, () => misch(.05, .1, g1), () => strohig(F.stiel));
    const vor = norm(d < 7.6 ? start : zwischen(start, richtung(wi, misch(60, -14, g1)), stufe(7.6, 11, d))), quer = d < 7.8 ? A.E3.map(x => x * s) : norm(zwischen(A.E3.map(x => x * s), [0, 1, 0], stufe(7.8, 9, d))), h = norm(plus(quer, vor, -punkt(quer, vor)));
    blaettchen(blatt, da, { o: unter(e), v: vor, h, l: 6.6 * klein * (1 - .25 * a), b: 2.75 * klein, k: g1, form: "herz", ph: s, haengt: .55 * g1 + a * .5, welk: a * .8, f: g1 < .02 ? zwischen(F.creme, F.zart, .6) : blattfarbe(g1, a, .4) }); if (da) { const m = plus(unter(e), vor, 3 * klein); if (s > 0) orte.laubblatt1 = m; merk(m); }
  }
  orte.keimling = zwischen(A.ende, plus(kn[0], A.T, .3), .5);

  /* dreiteilige Laubblätter */
  const dreier = (knoten, wi, t, gr, nr) => {
    const g = wuchs(d, t, 11), ph = (nr * .37) % 1, geht = 80 + (nr * 5) % 15, a = klemme((d - geht + 11) / 12), faellt = klemme((d - geht) / 2.4), da = g > 0 && faellt < 1, weg = () => { gruen.schlauch(7, 9, null); for (let i = 0; i < 3; i++) blaettchen(blatt, false); }; if (!da) return weg();
    const st = 7.6 * gr * g + .1, e0 = misch(80, 52, g), p1 = plus(knoten, richtung(wi, e0), st * .5), p2 = plus(p1, richtung(wi, e0 - 16 * g), st * .32), p3 = plus(p2, richtung(wi, e0 - 26 * g - 20 * a), st * .3), fal = faellt * faellt * Math.max(p2[1] - .2, 0), unter = p => [p[0] + Math.sin(faellt * 6 + nr) * faellt * 1.3, p[1] - fal, p[2]];
    gruen.schlauch(7, 9, faellt ? null : [knoten, p1, p2, p3], v => misch(.11, .06, v) * misch(.5, 1, g), () => strohig(F.stiel)); const f = blattfarbe(g, a, ph), kl = misch(.05, 1, g), hang = .35 + .3 * ph, vorne = richtung(wi, misch(74, -8 - 14 * ph, g));
    for (const [i, dw] of [0, 72, -72].entries()) { const w = wi + dw * misch(.25, 1, g), v = i ? richtung(w, misch(70, -10 - 10 * ph - 18 * a, g)) : norm(vorne), o1 = unter(i ? p2 : p3), h0 = [0, 1, 0], h = norm(plus(h0, v, -punkt(h0, v) + 1e-4)); blaettchen(blatt, true, { o: plus(o1, v, .12 * g), v, h, l: (i ? 7.2 : 8) * gr * kl * (1 - .22 * a), b: (i ? 2.75 : 2.95) * gr * kl, k: g, form: "ei", schief: i ? (i === 1 ? .2 : -.2) : 0, ph: nr * 1.7 + i * 2, haengt: hang * g + a * .6, welk: a * .8, f }); const m = plus(o1, v, 4 * gr * kl); merk(m); if (!i && !faellt && g > .4) orte.laubblaetter.push(m); }
  };
  orte.laubblaetter = []; let nr = 0; for (let i = 1; i < KNOTEN.length; i++) dreier(kn[i], HAUPTWINKEL(i), KNOTEN[i].t + 1.6, [0, 1, 1.06, 1, .9, .76][i], ++nr);
  const ze = [];
  for (const z of ZWEIGE) {
    let p = kn[z.k]; const pk = [p], el = [44, 62]; z.l.forEach((l, i) => { p = plus(p, richtung(z.w + i * 14, el[i]), l * wuchs(d, z.t + i * 5, 11) + .01); pk.push(p); }); ze.push(pk);
    gruen.schlauch(8, 14, d > z.t ? pk : null, v => misch(.17, .1, v) * stufe(z.t - 3, z.t + 14, d), () => strohig(F.stiel)); pk.forEach(merk); z.l.forEach((l, i) => dreier(pk[i + 1], z.w + (i ? -70 : 62), z.t + 3.5 + i * 5, i ? .84 : .95, ++nr));
  }

  /* Blüten in Trauben, daraus Hülsen */
  orte.blueten = []; orte.huelsen = []; orte.samen = [];
  for (const [ti, t] of TRAUBEN.entries()) {
    const fuss = t.z === undefined ? kn[t.k] : ze[t.z][2], g = wuchs(d, t.t - 5, 6), schwer = stufe(t.t + 9, t.t + 18, d), da = g > 0, r = richtung(t.w, misch(66, 22, schwer)), s1 = plus(fuss, r, 1.6 * g), s2 = plus(s1, richtung(t.w, misch(74, -4, schwer)), 1.7 * g + .01); if (da) merk(s2);
    gruen.schlauch(6, 8, da ? [fuss, s1, s2] : null, () => .075, () => strohig(F.kelch));
    for (let i = 0; i < 3; i++) {
      const tb = t.t + i * 1.3, b = wuchs(d, tb - 3.5, 4), ab = stufe(tb + 6, tb + 8, d), w = t.w + [0, 125, 235][i], sitz = i ? zwischen(s1, s2, [1, .62, .3][i]) : s2, vor = richtung(w, 24), l = da && b > 0 && ab < 1 ? misch(.2, 1.25, b) * (1 - ab) : 0; bluete(gruen, l, sitz, vor, stufe(tb - 1, tb + 1.5, d)); if (l > .9) orte.blueten.push(plus(sitz, vor, .9));
    }
    for (let i = 0; i < 2; i++) {
      const tb = t.t + 8 + i * 2.6, da2 = i < t.h && d > tb, gr = wuchs(d, tb, 13), reif = stufe(72 + ti * 1.1, 88 + ti, d), auf2 = (ti === 0 || ti === 3 || ti === 6) && i === 0 ? stufe(91 + ti * .6, 97, d) : 0, sitz = i ? zwischen(s1, s2, .45) : s2, m = huelse(gruen, samen, da2, sitz, t.w + i * 130, gr, reif, auf2);
      if (da2 && gr > .3) { orte.huelsen.push(m.mitte); if (auf2 > .5) orte.samen.push(m.samen); }
    }
  }
  orte.hoehe = Math.max(0, hoch); return orte;
}
const richtungAus = (v, plusW) => Math.atan2(v[2], v[0]) / RAD + plusW;

/* Schmetterlingsblüte: Fahne, zwei Flügel, Schiffchen, dahinter der Kelch */
function bluete(netz, l, o, vor, auf) {
  if (l <= 0) { for (let i = 0; i < 4; i++) netz.gitter(6, 6, false, null); netz.gitter(6, 4, true, null); return; }
  const R = norm(kreuz(vor, [0, 1, 0])), H = kreuz(R, vor), ort = (x, y, z) => [0, 1, 2].map(i => o[i] + (vor[i] * x + H[i] * y + R[i] * z) * l), breit = v => Math.sin(Math.PI * Math.min(1, v * .93 + .05)) ** .7;
  netz.gitter(6, 6, false, (u, v) => { const a = u * 2 - 1, w = (.2 + 1.35 * auf) * v; return ort(.35 + .75 * Math.sin(w) / Math.max(w, .01) * v * (1 - .35 * auf), .12 + .85 * v * Math.sin(w * .8 + .1), a * .62 * breit(v) * misch(.35, 1, auf)); }, (u, v) => zwischen(F.rosa, F.weiss, v * .7));
  for (const s of [1, -1]) netz.gitter(6, 6, false, (u, v) => ort(.35 + .8 * v, .02 + (u - .5) * .6 * breit(v) - .12 * v, s * (.08 + (.1 + .32 * auf) * v)), (u, v) => zwischen(F.weiss, F.rosa, v * .85));
  netz.gitter(6, 6, false, (u, v) => { const a = u * Math.PI; return ort(.3 + .6 * v, -.12 - .16 * Math.sin(a) * breit(v) + .2 * v * v, .13 * Math.cos(a) * breit(v)); }, () => F.weiss);
  netz.gitter(6, 4, true, (u, v) => { const a = u * 2 * Math.PI, r = .2 * Math.sqrt(v); return ort(.42 * v, .02 + Math.cos(a) * r, -Math.sin(a) * r); }, () => F.kelch);
}
/* Hülse aus zwei Hälften; reif springt sie auf und zeigt die Bohnen */
function huelse(netz, samen, da, o, w, g, reif, auf) {
  const S = 5; if (!da) { netz.gitter(7, 26, false, null); netz.gitter(7, 26, false, null); for (let i = 0; i < S; i++) samen.gitter(12, 8, true, null); return {}; }
  const l = 11 * g * (1 - .06 * reif) + .3, a = richtung(w, 0), q = [-a[2], 0, a[0]], b = .52 * misch(.25, 1, g), dk = misch(.6, .92, stufe(.6, 1, g)) * (1 - .3 * reif);
  const mitteL = v => { const x = v * l, k = .055; return { p: [0, 1, 2].map(i => o[i] + a[i] * (.35 * x - k * .2 * x * x * .5 + .02 * x * x * .5) + (i === 1 ? -x * .93 + .25 * Math.min(x, 1) : 0)), n: norm(plus(a, [0, 1, 0], .3)) }; }, dreh = auf * 55 * RAD;
  const f = zwischen(zwischen(F.huelse, F.gelb, stufe(0, .5, reif) * .8), F.stroh, stufe(.4, 1, reif)), inn = zwischen(f, F.strohHell, .6);
  for (const s of [1, -1]) netz.gitter(7, 26, false, (u, v) => {
    const { p, n } = mitteL(v), t = u * Math.PI, breit = b * Math.min(1, Math.sin(Math.PI * Math.min(v * 1.02 + .02, 1)) ** .42 * 1.02) * (v > .94 ? misch(1, .15, (v - .94) / .06) : 1), beule = 1 + .28 * g * Math.max(0, Math.cos((v * (S + .6) - .8) * 2 * Math.PI)) * (v > .08 && v < .92 ? 1 : 0), x = Math.cos(t) * breit, y = Math.sin(t) * breit * .56 * dk * beule, tw = dreh * (1 + v * .8), xx = x - breit, cx = Math.cos(tw), sx = Math.sin(tw), X = breit + xx * cx + y * sx, Y = -xx * sx + y * cx;
    return [0, 1, 2].map(i => p[i] + n[i] * -X + q[i] * Y * s);
  }, (u, v) => auf > .05 ? zwischen(f, inn, .35) : zwischen(f, F.stielAlt, (1 - reif) * .35 * Math.abs(Math.cos(u * Math.PI)) ** 6));
  for (let i = 0; i < S; i++) { const { p, n } = mitteL((i + .8) / (S + .6)); samen.gitter(12, 8, true, auf > .02 ? (u, v) => { const x = bohne(u, v, 0, { k: .95, d: .95, w: 0 }); return [0, 1, 2].map(j => p[j] + (j === 1 ? -x[0] : 0) + n[j] * (b * .1 - x[1]) + q[j] * (x[2] + (i % 2 ? .1 : -.1))); } : null, () => [1, 1, 1]); }
  return { mitte: mitteL(.55).p, samen: mitteL(2.8 / (S + .6)).p };
}

/* ---------- Wurzeln ---------- */
/* Zahlen je Punkt: Mitte, Richtung nach außen, [Geburtstag, Endradius, Dicke-Dauer, Art (0 Wurzel, 1 Knöllchen)]. R größte Entfernung von der Mitte, tief: Unterkante der Erde */
export function wurzeln(Rand = 14.2, tief = 24) {
  const z = zufall(11), pos = [], nor = [], w = [], idx = [], haare = { pos: [], nor: [], w: [] }, orte = { haupt: null, seite: null, knollen: [] };
  function strang(o, r, { l, t0, tempo, dick, dauer, zieht, unruhe, ecken, haar = 0, stuecke }) {
    const n = stuecke || Math.max(6, Math.round(l / .55)), s = l / n, p = [o], gb = [t0]; let v = norm(r), wander = [0, 0, 0];
    for (let i = 1; i <= n; i++) { wander = wander.map(x => x * .7 + (z() - .5) * unruhe); v = norm(plus(plus(v, wander), [0, -1, 0], v[1] > -.08 ? zieht + .2 : zieht)); let q = plus(p[i - 1], v, s); const a = Math.hypot(q[0], q[2]); if (a > Rand) { q[0] *= Rand / a; q[2] *= Rand / a; } if (q[1] < -tief) { q[1] = -tief + z() * .1; v[1] = 0; } if (q[1] > -.7) { q[1] = -.7; v[1] = -.2; } p.push(q); gb.push(t0 + tempo(i / n)); }
    const g = mitte(p, n), a = pos.length / 3;
    for (let j = 0; j <= n; j++) for (let i = 0; i < ecken; i++) { const w0 = i / ecken * 2 * Math.PI, c = Math.cos(w0), e = Math.sin(w0), { N, B, p } = g[j]; pos.push(...p); nor.push(...[0, 1, 2].map(k => N[k] * c + B[k] * e)); w.push(gb[j], dick * misch(1, .3, j / n), dauer, 0); if (j < n) { const q = a + j * ecken, i2 = (i + 1) % ecken; idx.push(q + i, q + i2, q + i + ecken, q + i2, q + i2 + ecken, q + i + ecken); } }
    /* feine Wurzelhaare, nur an den ersten Wurzeln: Sie leben kurz */
    for (let k = 0; k < haar * Math.min(l, 7); k++) { const f = z() * n * Math.min(1, 7 / l) * .97, i = Math.floor(f), { N, B } = g[i], ww = z() * 6.283, d = [0, 1, 2].map(q => N[q] * Math.cos(ww) + B[q] * Math.sin(ww) + (z() - .5) * .5), q = zwischen(g[i].p, g[Math.min(i + 1, n)].p, f - i), t = misch(gb[i], gb[Math.min(i + 1, n)], f - i) + .45, h = .1 + z() * .16; haare.pos.push(...q, ...q); haare.nor.push(0, 0, 0, ...d.map(x => x * h)); haare.w.push(t, t); }
    return { g, gb, n };
  }
  const haupt = strang([0, -TIEFE + .15, 0], [.12, -1, 0], { l: 20.6, t0: 2.35, tempo: x => kurveH(x), dick: .27, dauer: 38, zieht: .34, unruhe: .16, ecken: 9, haar: 70, stuecke: 70 }); orte.haupt = haupt;
  const aeste = [];
  const ast = (von, i, wi, el, l, t0, dauerL, dick, zieht) => { const q = strang(von.g[i].p, richtung(wi, el), { l, t0, tempo: x => dauerL * x ** 1.25, dick, dauer: 26, zieht, unruhe: .24, ecken: 6, haar: t0 < 7 ? 40 : 0 }); aeste.push(q); return q; };
  for (let k = 0; k < 9; k++) ast(haupt, 1 + (k % 3), k * 137.5 + 20, -18 - z() * 22, 13 + z() * 6, 4.6 + k * .45, 24 + z() * 8, .11, .035 + z() * .03);
  for (let k = 0; k < 34; k++) { const i = 5 + Math.floor(k * 1.75); ast(haupt, Math.min(i, 66), k * 137.5, -8 - z() * 25, misch(10, 3.5, k / 34) * (.7 + z() * .6), haupt.gb[Math.min(i, 66)] + 2.6 + z() * 2, 16 + z() * 10, .07, .04 + z() * .05); }
  for (const q of [...aeste]) { const n = Math.floor(q.n / 3.4); for (let k = 0; k < n; k++) { const i = Math.min(q.n - 1, 2 + Math.floor((k + z() * .6) * 3.3)); strang(q.g[i].p, plus(richtung(z() * 360, -55 + z() * 45), q.g[i].T, .5), { l: 1.4 + z() * 3.6, t0: q.gb[i] + 4 + z() * 4, tempo: x => 11 * x, dick: .035, dauer: 14, zieht: .06, unruhe: .5, ecken: 4, stuecke: 6 }); } }
  orte.seite = aeste.slice(0, 9).reduce((a, b) => Math.abs(b.g[12].p[0]) > Math.abs(a.g[12].p[0]) ? b : a);
  /* Knöllchen: kleine Kugeln an den Seitenwurzeln */
  for (let k = 0; k < 46; k++) {
    const q = aeste[Math.floor(z() * 26)], i = 2 + Math.floor(z() * Math.min(12, q.n - 3)), ri = norm([z() - .5, z() - .5, z() - .5]), o = plus(q.g[i].p, ri, .13), t = Math.max(17, q.gb[i] + 8) + z() * 8, a = pos.length / 3, r = .15 + z() * .1; orte.knollen.push({ p: o, t });
    for (let j = 0; j <= 5; j++) for (let e = 0; e < 7; e++) { const b = j / 5 * Math.PI, c = e / 7 * 2 * Math.PI; pos.push(...o); nor.push(Math.sin(b) * Math.cos(c), -Math.cos(b), -Math.sin(b) * Math.sin(c)); w.push(t, r, 12, 1); if (j < 5) { const p = a + j * 7, e2 = (e + 1) % 7; idx.push(p + e, p + e2, p + e + 7, p + e2, p + e2 + 7, p + e + 7); } }
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), w: new Float32Array(w), idx, haare, orte };
}
const HT = kurve([0, .4, 2.2, 4.4, 7, 11, 16, 20.6], [0, .45, 1.6, 3.2, 5.8, 10, 18, 31]); function kurveH(x) { return HT(x * 20.6); }
