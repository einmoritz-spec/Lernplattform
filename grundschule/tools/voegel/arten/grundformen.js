/* Werkzeuge für abgeleitete Arten: Größe ändern, Zeichnung aus Zonen, Schwingen aus einer Tabelle, dazu die Zusätze zum Motor, die sonst jede Datei einzeln mitbringt */
/* Steuerfedern bei steil hängendem Schwanz, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube, Schmuckfedern) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
/* Glanzpunkt auf dem Auge */
Vogel.glanzpunkt ??= (v, gr = .33) => { const E = v.ges.P.filter(p => p.e === 7), er = v.a.auge.r * v.kopf.r; for (const e of [E[0], E[E.length / 2]]) { const c = V.sub(e.p, V.mul(e.n, er)), g = V.norm(V.add(V.mul(e.n, .8), [-.30, .56, 0])), qx = V.norm(V.cross([0, 1, 0], g)), qy = V.cross(g, qx), i0 = v.n, p = n => v.punkt(V.add(c, V.mul(n, er * 1.03)), n, 0, 0, F("#ffffff"), {}, KN - .001, 7); p(g); for (let j = 0; j <= 14; j++) { const w = j / 7 * Math.PI; p(V.norm(V.add(g, V.add(V.mul(qx, Math.cos(w) * gr), V.mul(qy, Math.sin(w) * gr))))); if (j) v.I.push(i0, i0 + j, i0 + j + 1); } } };

/* Ganze Art im Maßstab m, auch mit lückenhaften Haltungen, Wasserlinie und eigenen Bildern */
function skaliert(a, m) {
  const z = v => Array.isArray(v) ? v.map(z) : typeof v === "number" ? v * m : v, teil = (o, N) => { if (!o) return o; const r = { ...o }; for (const k of N) if (r[k] !== undefined) r[k] = z(r[k]); return r; };
  const kette = K => K.map(p => p && p.length ? [p[0] * m, p[1] * m, ...(p[2] === undefined ? [] : [p[2] * m]), ...(p[3] === undefined ? [] : [p[3]])] : p), H = {};
  for (const [n, h] of Object.entries(a.haltungen)) H[n] = h.kette ? { ...h, kette: kette(h.kette) } : h;
  const r = { ...a, kette: kette(a.kette), plus: a.plus && a.plus.map(p => [...p.slice(0, 7).map(v => v * m), ...p.slice(7)]), schnabel: { ...a.schnabel, laenge: a.schnabel.laenge * m, form: a.schnabel.form.map(q => [q[0], ...q.slice(1).map(v => v * m)]) }, bein: teil(a.bein, ["ort", "lauf", "dicke", "zehe", "hose", "hoseFeder", "fuss"]), feder: teil(a.feder, ["kopf", "rumpf"]),
    fluegel: teil(a.fluegel, ["schulter", "spitze", "hoehe", "dicke"]), offen: teil(a.offen, ["ort", "arm", "hand", "hs", "breite", "tiefe"]), schwanz: teil(a.schwanz, ["ort", "laengen", "breite", "weite"]), haltungen: H };
  if (a.linie !== undefined) r.linie = a.linie * m; if (a.laenge) r.laenge = a.laenge * m; return r;
}
/* Abgeleitete Art: Vorlage im Maßstab m, darüber Eigenes (bis in die zweite Ebene) */
const nach = (vorlage, m, eigen) => abart(skaliert(vorlage, m), eigen);
/* Kleid aus Zonen, die erste passende gilt: [bedingung(p), farbe1, farbe2, extra]. extra darf Funktion sein */
const zonen = (Z, ab = .6, grund = { b: .34 }) => function (p) { return Vogel.fein(this, p, q => { for (const [t, a, b, x] of Z) if (t(q)) return { c: b ? M(a, b, q.w) : a, ...grund, ...(typeof x === "function" ? x(q) : x) }; return { c: "#888888" }; }, ab); };
const immer = () => true;
/* Striche und Felder am Kopf, breit in Kopfhalbmessern */
const strich = (P, b) => p => linie(P, p.kx, p.ky, b) > .5, feld = P => p => flaeche(P, p.kx, p.ky, .04) > .5, fleck = (cx, cy, rx, ry) => p => oval(cx, cy, rx, ry, p.kx, p.ky, .05) > .5;
/* Schwingen aus Tabellen: Farbe, [Farbe, Farbe, extra], fertiges Objekt oder Funktion (i, n). x gilt für alles Übrige */
const schwingen = (o, u = {}) => (g, i, n, seite) => { const T = seite === "u" ? { HS: "#8d877f", AS: "#8d877f", ST: "#8a857e", x: "#d2cec5", ...u } : o; let e = T[g] ?? T.x; if (typeof e === "function") e = e(i, n); return typeof e === "string" ? { c: e } : Array.isArray(e) ? { c: M(e[0], e[1] ?? e[0], i % 4 / 4), ...e[2] } : e; };
const saum = (c, s, b = .12) => ({ c, saum: [s, b] }), spitze = (c, s, t = .78, x) => ({ c: v => v > t ? s : c, ...x });
/* Schwanzwippen als x0 und x1 */
const wippend = (auf = -12, ab = 9) => function (l) { const h = this.haltungen.ruhe, k = { gier: -20, neig: 6 }; return [...l, { id: "x0", haltung: { ...h, schwanz: auf }, blick: k }, { id: "x1", haltung: { ...h, schwanz: ab }, blick: k }]; };
/* Kopf und Schnabel der Enten in Kopfhalbmessern. K = Kopfpunkt der Kette [x, y, r]. Volle Wangen, Stirn trifft den Schnabel im Winkel, Oberkante des Schnabels hohl geschwungen, vorn breit.
   entenkopf: stirn (Höhe), vor (Länge des Gesichts), wange, scheitel [x, y, Höhe], nacken. entenschnabel: lang, hoch, breit, spatel (Breite vorn), winkel */
function entenkopf([kx, ky, , ...x], r, { stirn = 0, vor = 0, wange = 1, scheitel = [-.30, .12, .92], nacken = .78 } = {}) {
  const e = (x, y, z, a, b, c, k) => [kx + x * r, ky + y * r, z * r, a * r, b * r, c * r, k * r];
  return [e(.50 + vor, -.22 + stirn, 0, .84, .74, .62, .30), e(.20, -.52, .26, .88, .62 * wange, .56 * wange, .34), e(scheitel[0], scheitel[1], 0, .90, scheitel[2], .74, .34), e(-.62, -.42, 0, .62, nacken, .60, .40)];
}
const entenschnabel = (r, { lang = 1.9, hoch = 1, breit = 1, spatel = 1, winkel = -11, ort = [1.02, -.34], hohl = 1, nase } = {}) => ({ ort, winkel, laenge: lang * r, flach: true, bogen: .02, unter: .95, nase: nase ?? [.27, .80, .035],
  form: [[0, .50, -.36, .42, -.17], [.14, .42, -.35, .40, -.17], [.30, .30 - .02 * hohl, -.32, .37, -.16], [.46, .21 - .03 * hohl, -.29, .37, -.14], [.62, .155 - .03 * hohl, -.25, .39 * spatel, -.12], [.76, .125 - .02 * hohl, -.22, .42 * spatel, -.10], [.88, .11, -.18, .40 * spatel, -.085], [.95, .08, -.15, .31 * spatel, -.075], [1, -.02, -.10, .13 * spatel, -.07]].map(([t, o, u, b, m]) => [t, o * hoch * r, u * hoch * r, b * breit * r, m * hoch * r]) });
/* Hals unter dem Kopf schlanker, damit sich der Kopf absetzt */
const schlank = (R, f) => R.map((p, i) => i === 6 || i === 7 ? [p[0], p[1], p[2] * f, ...p.slice(3)] : p);
/* Gesicht der Eulen: feine Federn strahlen vom Auge weg, die Farbe wird an jeder Stelle der Feder abgefragt. Werte in Kopfhalbmessern, A = Auge [hoch, seitlich].
   F0: schleier [hell, dunkel], ringe 0..1 feine Kreise, augenring + augenweit, braue + braueBreit + brauen (eigene Linien), zuegel dunkler Keil zum Schnabel, rand + randAb + randBreit, borsten Farbe über der Schnabelwurzel, form(ky, kz) eigener Abstand zum Rand (< 0 innen) */
const BRAUEN = [[[.05, -.10], [.13, .30], [.30, .74]], [[.08, -.16], [.17, -.36], [.30, -.50]]];
function eulengesicht(a, p, A, F0) {
  const { kx, ky, kz, w } = p, K = a.kette[a.kette.length - 1], kr = K[2], l0 = a.feder.kopf, ab = F0.randAb ?? .60, rb = F0.randBreit ?? .10;
  const mass = (y, z) => F0.form ? F0.form(y, z) + ab : Math.hypot((y - A[0]) * (F0.hoch ?? .90), z - A[1]);
  if (p.s < .74 || kx < .12 || ky < -1.25) return null; const d0 = mass(ky, kz); if (d0 > ab + rb) return null;
  const dy = ky - A[0], dz = kz - A[1], L = Math.hypot(dy, dz) || 1, mitte = kz < .13 && ky < A[0] + .02 && ky > -.62, l = mitte ? 1.5 : d0 > ab - .06 ? .8 : 1.35, zug = l * l0 / kr, tupf = (w - .5) * .22;
  const farbe = (y, z) => {
    const Z = Math.abs(z), d = mass(y, Z), e = Math.hypot(y - A[0], Z - A[1]); let c = M(F0.schleier[0], F0.schleier[1], .5 + tupf * 1.6 + (F0.ringe ?? .3) * .5 * Math.sin(d * 46));
    c = M(c, F0.augenring ?? "#4b3a2e", weich((F0.augenweit ?? .36) + .05, (F0.augenweit ?? .36) - .10, e + tupf * .25));
    if (F0.zuegel) c = M(c, F0.zuegel, linie([[A[1] - .10, A[0] - .06], [.13, -.20]], Z, y, F0.zuegelBreit ?? .08, .6));
    for (const P of F0.brauen || BRAUEN) c = M(c, F0.braue, linie(P, Z, y, F0.braueBreit ?? .075, .45));
    c = M(c, F0.rand, weich(ab - .035, ab + .015, d + tupf * .12)); if (F0.saumhell) c = M(c, F0.saumhell, weich(ab + rb * .55, ab + rb * .8, d + tupf * .2) * weich(.30, .52, kx + tupf * .5)); return c;
  };
  return { c: (t, q) => { const u = (t - .25) * zug - .42 * l0 / kr * 0; return V.mul(farbe(ky + dy / L * u, kz + dz / L * u), 1 + (w * 7 % 1 - .5) * .10); }, b: mitte ? .10 : .13, l, heb: mitte ? .30 : .08 };
}
/* Schleier-Eulen: Bau wie der Waldkauz, Kleid aus Farben. ohr = [Länge, Breite, Farbe] setzt Federohren auf */
function eule(m, F0, eigen, ohr) {
  const A = [.06, .40], vor = ARTEN.waldkauz;
  return nach(vor, m, {
    strich(p, s) { const K = this.kette[this.kette.length - 1], kx = (p[0] - K[0]) / K[2]; if (s < .86 || kx < .42) return [0, 0, 0]; const y = (p[1] - K[1]) / K[2] - A[0], z = Math.abs(p[2]) / K[2] - A[1], l = Math.hypot(y, z) || 1; return [0, y / l * 5, z / l * 5 * Math.sign(p[2] || 1)]; },
    farbe(p) {
      const { kx, ky, kz, w, s, v } = p;
      const g = eulengesicht(this, p, A, F0); if (g) return g; if (F0.kehle && s > .70 && ky < -.62 && kx > .15) return { c: F0.kehle, b: .34 };
      if (s > .70 && s < .80 && v < .5) return { c: M(...(kx > .1 ? F0.unter : F0.ober), w), muster: [F0.strich, 1, .2], b: .3, l: 1.7, heb: .22 };
      if (s > .74) return { c: M(...F0.ober, w), muster: F0.kopfmuster ?? [F0.strich, 1, .22], b: .4 };
      if (v > .3) return { c: M(...F0.ober, w), muster: F0.ruecken ?? [F0.strich, 1, .24], saum: [F0.saum, .1] };
      return { c: M(...F0.unter, w), muster: p.y > this.kette[3][1] ? F0.brust ?? [F0.strich, 1, .2] : F0.bauch ?? [F0.strich, 1, .13], b: .42, l: 1.05 };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" || g === "AS" ? { c: F0.unten ?? "#d9cdb8", muster: [F0.band, 2, g === "HS" ? 5 : 4] } : g === "ST" ? { c: F0.unten ?? "#d0c3ad", muster: [F0.band, 2, 6] } : { c: F0.unten ?? "#d9cdb8" };
      if (g === "HS" || g === "AS" || g === "TF" || g === "ST") return { c: F0.schwinge, muster: [F0.band, 2, 5.5] };
      return { c: i % 4 === 1 && F0.tupfen ? (t, q) => t > .66 && q > 0 ? F0.tupfen : F0.ober[0] : M(...F0.ober, i % 4 / 4), muster: F0.decken ? F0.decken(i) : [F0.strich, 9, g === "SF" ? 3.2 : 2.6] };
    },
    zusatz(v) {
      if (!ohr) return; const k = v.kopf, [l, b, c] = ohr;
      for (const z of [1, -1]) for (let j = 0; j < 7; j++) for (const s of [1, -1]) { const q0 = (j - 3) * .11, L = l * (1 - Math.abs(j - 3) * .13 - (j % 2) * .05), d = V.norm([-.34, 1, z * (.46 - q0 * .55)]), a = [k.x + k.r * (.42 - Math.abs(j - 3) * .03 + (j % 2) * .02), k.y + k.r * .56, z * k.r * (.50 + q0 * .62)], quer = V.norm([.12, -.36, z * .92]);
        v.feder(L, b, 6, 2, (t, q) => ({ p: V.add(V.add(a, V.mul(d, L * t)), V.add(V.mul(quer, q * b * .5 * (1 - .55 * t)), [s * .03, 0, 0])), n: V.norm([s, .25, z * .3]) }), (t, q) => V.mul(M(c[0], c[1], j === 3 ? weich(.35, .8, Math.abs(q)) * .5 : weich(-.2, .35, Math.abs(q)) * (1 - t * .3)), .86 + (j * 3 % 5) * .08), { saat: j * .17 }, KN - .001, 1); }
    }, ...eigen });
}
/* Weihen: schlank, langer Schwanz, lange Flügel, im Gleiten flaches V */
const weihe = (m, e) => nach(ARTEN.maeusebussard, m, { kreist: true, kette: skaliert(ARTEN.maeusebussard, m).kette.map((k, i) => [k[0], k[1], k[2] * (i < 5 ? .86 : .88), k[3]]), plus: undefined, schnabel: { ort: [.96, -.10], laenge: 2.1 * m },
    offen: { hs: [19, 26, 31, 33, 32, 28, 24, 21.5, 20, 19].map(v => v * m), tiefe: 18.5 * m, breite: 2.3 * m, arm: 27 * m, finger: 5 }, schwanz: { laengen: [26, 26, 25.8, 25.4, 24.6, 23.6].map(v => v * m), breite: 3.9 * m, winkel: 60 }, fluegel: { spitze: [-20 * m, -10 * m], hoehe: 10.4 * m }, bein: { hose: 3 * m, dicke: .42, lauf: 4 }, gleiten: { arm: 16, hand: 9, pfeil: -4, pfeilHand: 8, biegung: .06 }, schlag: { amp: 34, hub: 14, falte: 28 }, ...e });
/* Zonen in Einheiten der Vorlage: Maßstab m und Hub dy werden vor dem Vergleich herausgerechnet */
const zonenIn = (m, dy, Z, ab, grund) => zonen(Z.map(([t, ...r]) => [p => t({ ...p, x: p.x / m, y: p.y / m - dy }), ...r]), ab, grund);
/* Watvögel nach dem Kiebitz ohne Haube: b.lang/dick/bogen Schnabel (Kiebitz-Einheiten), hub längere Beine, kurz eingezogener Hals */
function watvogel(m, b, eigen) {
  const K = ARTEN.kiebitz, hub = b.hub ?? (b.kurz ? -2 : 0), k = b.kurz ? [-.7, -1.5] : [0, 0], sch = b.schlank || 1, kette = K.kette.map((p, i) => [p[0] + k[0] * [0, 0, 0, 0, 0, .6, 1, 1][i], p[1] + k[1] * [0, 0, 0, 0, 0, .5, 1, 1][i], p[2] * (i > 0 && i < 6 ? sch : b.kopf || 1), p[3]]);
  let a = abart(K, { zusatz: undefined, kette, plus: [[11 + k[0], 20.1 + k[1], 0, 1.4, 1.4, 1.15, .9].map((v, i) => i > 2 ? v * (b.kopf || 1) : v), K.plus[1]], bein: { dicke: b.beinDick || .2, lauf: 5 + hub * .62 }, fluegel: { hoehe: 5.2 * sch, spitze: [-14.6, 9.8], ende: .16 },
    schnabel: { laenge: b.lang, bogen: b.bogen || 0, winkel: b.winkel ?? -9, form: b.form || [[0, .40, -.36, .32, -.04], [.25, .28, -.27, .22, -.03], [.7, .17, -.17, .14, -.02], [.94, .12, -.13, .11, -.01], [1, .01, -.05, .04, -.02]].map(q => [q[0], ...q.slice(1).map(v => v * (b.dick || 1))]) },
    offen: { arm: 10.4, hand: 6.4, hs: [16.6, 16.8, 16, 14.8, 13.4, 12, 10.8, 9.9, 9.2, 8.8], breite: 1.35, tiefe: 8.8, nAS: 14, winkel: [8, 85, .85] }, schwanz: { laengen: b.schwanz || [7.6, 7.5, 7.4, 7.2, 7], breite: 1.8 }, gleiten: { arm: 10, hand: -10, pfeil: -6, pfeilHand: 20, biegung: .03 } });
  a = gestellt(a, 0, hub); const kopfY = b.lang * .93 + 1.1, P = K.haltungen.picken.kette.map(p => p.slice()), q = P[4]; for (let i = 0; i < 5; i++) P[i][1] += hub * (i > 2 ? .75 : 1); [[.42, 0], [.76, 0], [1, 0]].forEach(([t], i) => { P[5 + i][0] = q[0] + 7 * Math.pow(t, .9); P[5 + i][1] = misch(q[1], Math.max(3.4, kopfY), Math.pow(t, 1.25)); });
  a = { ...a, haltungen: { ...a.haltungen, picken: { ...K.haltungen.picken, kette: P, kopf: b.lang > 5 ? -72 : -66 } } };
  const { zone, schwinge, ...rest } = eigen; return nach(a, m, { ...rest, farbe: zonenIn(m, hub, zone, .56), schwinge: schwingen(...schwinge) });
}
/* Gänse nach der Graugans, Zonen in deren Einheiten (17 = Wasserlinie). hals < 1 kürzt den Hals */
function gans(m, eigen, hals = 1) {
  const A = ARTEN.graugans, k0 = A.kette, y0 = 30, kz = K => K.map((p, i) => p.length && i > 5 ? [p[0], y0 + (p[1] - y0) * hals, ...p.slice(2)] : p), { zone, schwinge, ...rest } = eigen, H = { ...A.haltungen, sitz: { ...A.haltungen.sitz, kette: A.haltungen.sitz.kette.map((p, i) => i > 5 ? [p[0], 38.5 + (p[1] - 38.5) * hals, ...p.slice(2)] : p) } };
  const d = (54.4 - y0) * (hals - 1), a = { ...A, kette: kz(k0), plus: A.plus.map((p, i) => i ? p : [p[0], p[1] + d, ...p.slice(2)]), haltungen: H };
  return nach(a, m, { ...rest, farbe: zonenIn(m, 0, zone, .56), schwinge: schwingen(...schwinge) });
}
const gansSaum = (a, b, s) => [a, b, { saum: [s, .14] }];
/* Möwen und Seeschwalben nach der Lachmöwe: b.zone Kopfzeichnung, b.mantel Rücken, b.spitze schwarze Flügelspitze, b.schwalbe Schwanzlängen */
function moewe(m, b, eigen) {
  const L = ARTEN.lachmoewe, [m1, m2] = b.mantel, sch = b.schlank || 1, mantel = [m1, m2, { saum: [b.saum || m2, .08] }], fluss = b.schwalbe;
  return nach(L, m, { kette: skaliert(L, m).kette.map((p, i) => [p[0], p[1], p[2] * (i > 0 && i < 6 ? sch : b.kopf || 1), p[3]]), wasser: b.wasser ?? true, farbe: zonenIn(m, 0, [...(b.zone || []), [p => p.x < 3.5 && p.v > .5 && p.x > -7, m1, m2], [p => b.bauch && p.y < 13.4 && p.v < .1 && p.x < 5, ...(b.bauch || ["#fff", "#fff"])], [immer, "#e3e2de", "#ebeae7"]], .6),
    schwinge: (g, i, n, seite) => {
      if (g === "ST") return b.band ? { c: t => t > .8 ? "#2b2a2b" : "#e8e7e3" } : { c: "#e8e7e3", saum: ["#d6d5d1", .07] };
      const sw = b.spitze || "#1d1e21", ab = b.ab ?? .62;
      if (seite === "u") return g === "HS" ? { c: fluss ? t => t > .84 && i < 6 ? "#5b5d61" : "#e2e1de" : t => t > ab + i * .055 ? "#2b2c2f" : b.dunkel ? "#8b8f93" : "#d9d9d6" } : g === "AS" ? { c: b.dunkel ? "#a4a8ab" : "#d5d6d5" } : { c: "#e4e3e0" };
      if (g === "HS" && n === 7) return { c: fluss ? "#7b8187" : t => t > .56 ? (t > .955 && i > 0 ? "#e3e2de" : sw) : m1, saum: ["#a9adb0", fluss ? .08 : .02] };
      if (g === "HS") return fluss ? { c: M(i < 5 ? "#8d9499" : m2, m2, i / 9), saum: ["#a9afb3", .08] } : { c: t => i < 8 && t > ab + i * .055 ? (t > .955 || i < 2 && t > .82 && t < .92 ? "#e6e5e1" : sw) : t > .94 ? "#e3e2de" : m1 };
      if (g === "AS" || g === "TF") return { c: t => t > .90 && !fluss ? "#e8e7e3" : m1 };
      return { c: M(...b.mantel, i % 3 / 3), saum: [b.saum || m2, .08] };
    }, ...eigen });
}
/* Seeschwalben: schlank, schmale lange Flügel, tief gegabelter Schwanz, Kappe */
const seeschwalbe = (m, b, eigen) => { const d = 3 * m, t = seeschwalbeHoch(m, b, eigen), f = t.farbe, r = gestellt(t, 0, -d), S = r.haltungen.sitz; return { ...r, farbe(p) { return f.call({ ...this, kette: t.kette }, { ...p, y: p.y + d }); }, haltungen: { ...r.haltungen, sitz: { ...S, kette: S.kette.map(q => [q[0], q[1] - d, ...q.slice(2)]) } } }; };
const seeschwalbeHoch = (m, b, eigen) => moewe(m, { wasser: false, schlank: .80, kopf: .92, schwalbe: true, mantel: ["#a3abb1", "#aeb5ba"], ...b }, { sitzt: true, linie: undefined, schwanz: { laengen: (b.gabel || [7.2, 7.8, 9, 11.4, 15, 19.5]).map(v => v * m), breite: 1.7 * m, ruhe: 5, spitz: true }, fluegel: { spitze: [-23 * m, 14.4 * m], hoehe: 5.2 * m }, offen: { arm: 13 * m, hand: 8.4 * m, hs: [31, 30, 27, 23.6, 20.4, 17.4, 15, 13.2, 12, 11.2].map(v => v * m), breite: 1.8 * m, tiefe: 8.6 * m }, bein: { lauf: 2.4 * m, schwimm: false, ...(eigen.bein || {}) }, gleiten: { arm: 12, hand: -14, pfeil: -8, pfeilHand: 26, biegung: .02 }, schlag: { amp: 42, hub: 8, falte: 22 }, ...Object.fromEntries(Object.entries(eigen).filter(([k]) => k !== "bein")) });
const kappe = (ab = .10, stirn = 9) => [[p => p.s > .72 && p.ky > ab - (p.kx < -.2 ? (-.2 - p.kx) * .55 : 0) && p.kx < stirn, "#1b1b1e", "#272629", { glanz: .3 }]];
