/* Die Kleinsten im Schilf der Startseite: Libellen über dem Wasser und die Zwergmaus, die an den Halmen klettert.
   Wie die Vögel reine Funktionen der Uhr: Je Tier und Zeitabschnitt steht ein Ablauf aus Stücken { a, d, f(u) } fest. Gezeichnet wird über SzSchilf.setzeTiere, also zwischen den Halmen und mit Spiegelbild.
   Bilder: tools/schilf/kleine_tiere.js. Libellen fliegen im Raum (x quer, y über dem Wasser, z Entfernung, alles in Metern).
     Königslibelle: große Runden am Schilfrand, steht oft in der Luft, setzt sich selten. Azurjungfer: niedrig von Halm zu Halm, sitzt viel. Heidelibelle: sitzt auf einer Halmspitze, fliegt kurz auf und kehrt an dieselbe Stelle zurück. */
"use strict";
window.SzSchilfKlein = (() => {
const TAU = Math.PI * 2, klemm = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), misch = (a, b, t) => a + (b - a) * t, weich = q => q * q * (3 - 2 * q), zw = (r, a, b) => a + (b - a) * r();
const wurf = (...a) => { let h = 2166136261; for (const c of a.join("|")) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h >>>= 0; return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
/* Wer wann da ist: Monate (Stärke 0 bis 1), Uhrzeit, Länge eines Abschnitts in s, Tempo in m/s, so viel größer als echt */
const ART = {
  koenigslibelle: { mon: { 6: .7, 7: 1, 8: .9, 9: .4 }, von: 9.5, bis: 18.5, d: 420, v: 2.1, gross: 2 },
  azurjungfer: { mon: { 5: .7, 6: 1, 7: 1, 8: .5 }, von: 9, bis: 18.5, d: 420, v: .75, gross: 2.6 },
  heidelibelle: { mon: { 7: .6, 8: 1, 9: 1, 10: .7, 11: .15 }, von: 10, bis: 17.5, d: 420, v: 1.9, gross: 2.3 },
  zwergmaus: { mon: { 4: .5, 5: .7, 6: .8, 7: 1, 8: 1, 9: 1, 10: .7 }, von: 0, bis: 24, d: 900, gross: 1.6 }
};
let blaetter = null, daten = null, st = null, plaene = new Map(), basis = 0, stand = 0;
const lade = () => blaetter ||= (() => { const b = {}, hol = (n, u) => { const i = new Image(); i.src = u; i.decode().then(() => { b[n] = i; Szene.rege?.(); }).catch(() => {}); };
  fetch(BILDORT + "bilder/schilf/libellen.json", { cache: "no-cache" }).then(r => r.json()).then(d => { daten = { ...daten, ...d }; hol("libellen", BILDORT + "bilder/schilf/libellen.webp?" + d.s); }).catch(() => {});
  SzTiere.index?.()?.["zwergmaus-halm"] ? maus(hol) : fetch(BILDORT + "bilder/tiere/index.json", { cache: "no-cache" }).then(r => r.json()).then(d => maus(hol, d)).catch(() => {}); return b; })();
function maus(hol, d = SzTiere.index()) { const m = d["zwergmaus-halm"]; if (!m) return; daten = { ...daten, zwergmaus: m }; hol("zwergmaus", BILDORT + "bilder/tiere/zwergmaus-halm.webp?" + m.s); }

const uhr = (t, B) => { const j = Szene.jetzt().getTime(); if (j !== basis) { basis = j; stand = t + Szene.versatz(); } const z = j + t - stand; return B ? z : Math.floor(z / 60000) * 60000 + 30000; };
const P = () => SzGrund.schilf.P, welt = o => { const p = P(), k = o.z / p.f; return { x: (o.x - p.xc) * k, y: p.h - (o.y - p.wl) * k, z: o.z }; }, seite = w => { const p = P(), k = p.f / w.z; return { x: p.xc + w.x * k, y: p.wl + (p.h - w.y) * k, z: w.z, m: k }; };
const grund = (u, t) => { const p = P(), z = p.h * p.f / (p.D * t); return { x: (u * st.breit - p.xc) * z / p.f, y: 0, z }; };

/* ---------- Libellen ---------- */
function libelle(id, r, L, dauer, i) {
  const A = ART[id], vor = id === "azurjungfer" ? 1.2 : .45, S = []; let t = 0, ort; const rein = r() < .5, stueck = (d, f) => { S.push({ a: t, d, f }); t += d; }, fest = w => () => w;
  const flug = (B, v = A.v) => { const a = ort, w0 = a(performance.now()), w1 = B(performance.now()); if (!w0 || !w1) return; const dx = w1.x - w0.x, dz = w1.z - w0.z, l = Math.hypot(dx, w1.y - w0.y, dz), d = Math.max(.35, l / v + .3), sicht = Math.abs(dz) > 1.6 * Math.abs(dx) ? dz < 0 ? "fz" : "fw" : "fs", re = dx > 0, h = zw(r, -.05, .16) * Math.min(1.5, l), ph = r() * TAU, s = zw(r, .02, .06) * Math.min(1, l);
    stueck(d, (u, T) => { const p = a(T), q = B(T); if (!p || !q) return null; const g = weich(klemm(u / d)), e = Math.sin(Math.PI * klemm(u / d)); return { w: { x: misch(p.x, q.x, g) + e * s * Math.sin(u * 5 + ph), y: Math.max(.08, misch(p.y, q.y, g) + e * (h + s * Math.sin(u * 7.3 + ph))), z: Math.max(1.8, misch(p.z, q.z, g)) }, fr: sicht, re, rot: sicht === "fs" ? -.16 * Math.sin(Math.PI * 2 * klemm(u / d)) : 0 }; }); ort = B; letzteRe = re; };
  let letzteRe = rein; const steh = d => { const a = ort, re = letzteRe, ph = r() * TAU; stueck(d, (u, T) => { const w = a(T), e = klemm(Math.min(u, d - u) * 2.5); return w && { w: { x: w.x + e * .035 * Math.sin(u * 2.3 + ph), y: w.y + e * .03 * Math.sin(u * 3.1 + ph), z: w.z }, fr: "fs", re, rot: 0 }; }); };
  const halm = p => T => { const o = SzSchilf.punkt(p.nr, p.u, T); return o && welt({ x: o.x, y: o.y, z: o.z - vor }); }, sitz = (p, d) => { const spitze = p.u > .97, re = letzteRe, z = [[0, 0]]; let q = 0; while ((q += zw(r, 1.5, 7)) < d) z.push([q, z.length % 2]); stueck(d, (u, T) => { const o = SzSchilf.punkt(p.nr, p.u, T); if (!o) return null; let i = 0; for (const [a, b] of z) if (a <= u) i = b; return { w: welt({ x: o.x, y: o.y, z: o.z - vor }), fr: "s" + i, re, rot: spitze ? 0 : o.neig * (re ? 1 : -1), halt: { nr: p.nr, u: p.u } }; }); };
  const rand = links => { const g = grund(links ? -.06 : 1.06, zw(r, .45, .8)); return fest({ ...g, y: zw(r, .5, 1.2) }); }, frei = (y0, y1, t0 = .42, t1 = .95) => { const g = grund(zw(r, .16, .84), zw(r, t0, t1)); return fest({ ...g, y: zw(r, y0, y1) }); };
  ort = rand(rein); const wahl = () => L[Math.floor(r() * L.length)];
  if (id === "koenigslibelle") { while (t < dauer - 30) { flug(frei(.45, 1.15)); if (r() < .45) steh(zw(r, .8, 3.5)); if (L.length && r() < .07) { const p = wahl(); flug(halm(p), 1.4); sitz(p, zw(r, 10, 30)); } } }
  else if (id === "azurjungfer") { while (t < dauer - 40) { for (let i = 1 + Math.floor(r() * 3); i--;) { flug(frei(.12, .4, .4, .85)); if (r() < .4) steh(zw(r, .5, 1.6)); } if (L.length) { const p = wahl(); flug(halm(p), .6); sitz(p, zw(r, 8, 34)); } } }
  else { if (!L.length) return null; const G = L.filter(p => p.art === "knick"), p = { ...(G.length ? G[(i * 2 + Math.floor(r() * 2)) % G.length] : L[i % L.length]), u: 1 }; flug(halm(p)); while (t < dauer - 20) { sitz(p, zw(r, 6, 26)); const w = halm(p)(performance.now()); if (!w) return null; const re = r() < .5 ? 1 : -1; for (let i = 1 + Math.floor(r() * 2); i--;) { flug(fest({ x: w.x + re * zw(r, .3, 1.1), y: Math.max(.2, w.y + zw(r, -.1, .45)), z: Math.max(2, w.z - zw(r, .1, .8)) })); if (r() < .3) steh(zw(r, .4, 1.2)); } flug(halm(p), 1.5); } }
  flug(rand(r() < .5)); return S;
}

/* ---------- Zwergmaus: klettert von unten herauf, sitzt, schnuppert, putzt sich, frisst und verschwindet wieder nach unten ---------- */
function mausplan(r, L, dauer) {
  const p = L[Math.floor(r() * L.length)]; if (!p) return null; const S = [], k = daten.zwergmaus.halm.k / 100 * mal("zwergmaus") / p.L, re = r() < .5; let t = 0, u = .10; const oben = p.u, stueck = (d, f) => { S.push({ a: t, d, f }); t += d; }, wo = (u, fr) => T => { const o = SzSchilf.punkt(p.nr, u, T); return o && { w: welt({ x: o.x, y: o.y, z: o.z - .30 }), fr, re, rot: o.neig * (re ? 1 : -1), halt: { nr: p.nr, u }, kraft: .035 }; };
  const klettere = (n, hin) => { while (n-- > 0) { if (hin > 0 ? u + k > oben + .08 : u - k < .08) return; if (hin < 0) u -= k; const v = u, d = zw(r, .78, 1.05); stueck(d, (x, T) => { const i = Math.min(5, Math.floor(x / d * 6)); return wo(v, "c" + (hin > 0 ? i : 5 - i))(T); }); if (hin > 0) u += k; if (r() < .16) sitze(zw(r, .8, 3)); } };
  const sitze = d => { const v = u, z = []; let q = 0; while (q < d) { const w = r(), b = w < .4 ? "h0" : w < .62 ? "h1" : w < .82 ? "h2" : w < .91 ? "h3" : "h4"; z.push([q, b]); q += b === "h3" || b === "h4" ? zw(r, 2, 5) : zw(r, .7, 2.6); } stueck(d, (x, T) => { let b = "h0"; for (const [a, f] of z) if (a <= x) b = f; return wo(v, b)(T); }); };
  klettere(200, 1); while (t < dauer - 90) { sitze(zw(r, 8, 28)); klettere(2 + Math.floor(r() * 7), r() < .5 ? 1 : -1); } klettere(300, -1); return S;
}

/* ---------- Wer ist gerade da ---------- */
const mal = id => ART[id].gross * SzGrund.schilf.GROSS(st), kaesten = () => [...document.querySelectorAll(".st-akt,.st-app,.stw")].filter(e => e.offsetWidth).map(e => { const b = e.getBoundingClientRect(), w = st.held ? scrollY : 0; return { left: b.left, right: b.right, top: b.top + w, bottom: b.bottom + w }; });
const ZAHL = { koenigslibelle: m => m > 3 ? 2 : 1, azurjungfer: m => Math.round(m * .8), heidelibelle: m => Math.round(m * .7), zwergmaus: () => 1 };
function plan(id, i, n, L) {
  const A = ART[id], ms = (n * A.d + i * A.d * .37) * 1000, d = new Date(ms + A.d * 300), h = d.getHours() + d.getMinutes() / 60, r = wurf(id, i, n, st.breit, st.hoch), menge = Szene.E.menge ?? 3; if (h < A.von || h > A.bis || r() > (A.mon[d.getMonth() + 1] || 0) * (id === "zwergmaus" ? .2 + .14 * menge : .85)) return null;
  const S = id === "zwergmaus" ? mausplan(r, L.maus, A.d * zw(r, .4, .9)) : libelle(id, r, L.libelle, A.d * .92, i); return S?.length ? { id, ms, S, ph: r(), m: {} } : null;
}
function lage(p, T, t) { const u = (T - p.ms) / 1000; let i = p.S.length - 1; if (u < 0) return null; while (i > 0 && p.S[i].a > u) i--; const s = p.S[i]; return u > s.a + s.d ? null : s.f(u - s.a, t); }
function male(p, z, t) {
  const L = p.id !== "zwergmaus", I = daten[p.id], img = blaetter[L ? "libellen" : "zwergmaus"], f = I.f[/^f/.test(z.fr) ? z.fr + Math.floor(t * .06 + p.ph * 6) % 6 : z.fr]; if (!f) return null; const o = seite(z.w), k = o.m / 100 * mal(p.id) / I.q, r = Math.hypot(Math.max(f[4], f[2] - f[4]), Math.max(f[5], f[3] - f[5])) * k + 2, d = Math.min(2, devicePixelRatio || 1), n = Math.max(8, Math.ceil(2 * r * d)), c = p.m.c ||= document.createElement("canvas"); if (c.width !== n) c.width = c.height = n;
  const x = c.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, n, n); x.setTransform(n / 2 / r, 0, 0, n / 2 / r, n / 2, n / 2); x.scale(z.re ? 1 : -1, 1); if (z.rot) x.rotate(z.rot); x.imageSmoothingQuality = "high"; x.drawImage(img, f[0], f[1], f[2], f[3], -f[4] * k, -f[5] * k, f[2] * k, f[3] * k);
  return { m: p.m, c, x: o.x, y: o.y, r, z: o.z, sink: 0, zug: 0, lang: .05, sitz: z.halt, kraft: z.halt ? z.kraft || .006 : 0 };
}
let zuletzt = [];
function bild(s, t, B) {
  zuletzt = []; if (!Szene.E.tiere) return SzSchilf.setzeTiere([], "klein"); st = s; lade(); if (!daten?.zwergmaus && !daten?.koenigslibelle) return; const T = uhr(t, B), mo = new Date(T).getMonth() + 1, L = [], menge = Szene.E.menge ?? 3; let orte = null;
  const key = [s.breit, s.hoch, s.wl, SzSchilf.stand()].join(); if (plaene.key !== key) { plaene = new Map(); plaene.key = key; }
  for (const id in ART) { const A = ART[id]; if (!A.mon[mo] || !daten[id] || !blaetter[id === "zwergmaus" ? id : "libellen"]) continue; const zahl = Math.max(1, Math.round(ZAHL[id](menge) * (st.held ? .6 : 1)));
    for (let i = 0; i < zahl; i++) { const n = Math.floor(T / 1000 / A.d - i * .37), k = id + i; let p = plaene.get(k); if (p?.n !== n) { orte ||= SzSchilf.kleinplaetze(kaesten()); plaene.set(k, p = { n, p: plan(id, i, n, orte) }); } const z = p.p && lage(p.p, T, t); if (z) { const b = male(p.p, z, t); if (b) { L.push(b); zuletzt.push({ id, x: b.x, y: b.y, z: b.z, fr: z.fr, sitzt: !!z.halt }); } } } }
  SzSchilf.setzeTiere(L, "klein");
}
return { bild, ART, stand: () => zuletzt, plaene: () => plaene };
})();
