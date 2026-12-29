/* Spechtbaum im Wald der Startseite: ein abgebrochener Stamm vorn am Rand, in dem Spechte ihre Höhle bauen.
   Alles hängt nur am Datum, nichts wird gespeichert: Im Spechtjahr (Oktober bis September) gehört der Baum einer Art. Im Herbst zimmert sie eine Schlafhöhle, im Frühling eine Bruthöhle.
   Mehr entsteht in dieser Zeit nicht. Die Bruthöhle durchläuft: bauen, ruhen, brueten, fuettern, junge (gucken heraus, jeden Tag weiter), fluegge, fertig.
   Die Bruthöhle vom Vorjahr ist noch zu sehen, ihr Holz ist nachgedunkelt. Dauer von Bau, Brut und Nestlingszeit nach NABU und Wikipedia, der Beginn ist ausgelost.
   stand(datum) was gerade ist · lage(st) Ort und Maß des Stamms · male(c, st) Stamm mit Höhlen · besuch(W, …) Auftritte für szene-voegel.js · imLoch() Vogel schaut aus dem Loch · nah() Stamm aus der Nähe (nah.js) */
window.SzHoehle = (() => {
"use strict";
const BAUM = /*BAUM*/{"buche":{"g":[297,1573],"a":[160,1556.3],"q":300,"u":[[-0.325,0.329],[-0.292,0.29],[-0.272,0.263],[-0.264,0.245],[-0.256,0.232],[-0.251,0.224],[-0.246,0.218],[-0.243,0.215],[-0.242,0.214],[-0.24,0.212],[-0.238,0.211],[-0.235,0.212],[-0.233,0.212],[-0.232,0.212],[-0.229,0.212],[-0.225,0.213],[-0.225,0.214],[-0.223,0.219],[-0.221,0.217],[-0.218,0.211],[-0.217,0.209],[-0.214,0.209],[-0.211,0.209],[-0.21,0.209],[-0.209,0.209],[-0.207,0.208],[-0.205,0.208],[-0.204,0.208],[-0.204,0.207],[-0.203,0.208],[-0.202,0.209],[-0.2,0.209],[-0.2,0.215],[-0.2,0.227],[-0.199,0.227],[-0.199,0.213],[-0.204,0.207],[-0.216,0.204],[-0.209,0.2],[-0.199,0.199],[-0.199,0.199],[-0.198,0.196]],"s":"4bed29"},"fichte":{"g":[324,1616],"a":[143.4,1600.1],"q":300,"u":[[-0.288,0.303],[-0.26,0.269],[-0.241,0.252],[-0.231,0.234],[-0.226,0.228],[-0.217,0.22],[-0.21,0.22],[-0.204,0.216],[-0.199,0.22],[-0.197,0.22],[-0.196,0.222],[-0.192,0.221],[-0.189,0.223],[-0.186,0.231],[-0.186,0.241],[-0.18,0.235],[-0.174,0.23],[-0.164,0.232],[-0.161,0.236],[-0.156,0.24],[-0.157,0.243],[-0.152,0.241],[-0.148,0.244],[-0.144,0.241],[-0.144,0.242],[-0.138,0.245],[-0.134,0.25],[-0.129,0.252],[-0.128,0.255],[-0.124,0.255],[-0.123,0.255],[-0.119,0.254],[-0.115,0.259],[-0.111,0.257],[-0.113,0.257],[-0.11,0.265],[-0.108,0.272],[-0.107,0.269],[-0.113,0.265],[-0.12,0.264],[-0.119,0.266],[-0.108,0.265],[-0.104,0.264]],"s":"db169a"}}/**/;
const klemm = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, weich = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); }, misch = (a, b, t) => a + (b - a) * t, TAU = Math.PI * 2;
function wurf(...k) { let h = 2166136261; for (const c of k.join("|")) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* cm Länge · g Gewicht im Los · loch [Breite, Höhe] cm · bau, brut, nest Tage [von, bis] · ab Beginn des Baus im Frühling [Tag des Jahres von, bis] · kopf Mitte des Kopfs über dem Fuß in cm, a Altvogel (Bild x1), j Jungvogel (Bild x7) */
const ART = {
  buntspecht: { cm: 23, g: .40, baum: "buche", loch: [5.6, 6], bau: [14, 20], brut: [11, 13], nest: [20, 24], ab: [88, 108], kopf: { a: [4.5, 3.4], j: [3.5, 3.7] } },
  schwarzspecht: { cm: 46, g: .28, baum: "buche", loch: [9.6, 13], bau: [24, 28], brut: [12, 14], nest: [25, 29], ab: [70, 88], kopf: { a: [8.5, 7.3], j: [7.6, 7.5] } },
  mittelspecht: { cm: 21, g: .23, baum: "buche", loch: [5, 5.4], bau: [14, 24], brut: [11, 13], nest: [20, 24], ab: [92, 110], kopf: { a: [4.1, 3.1], j: [3.2, 3.4] } },
  dreizehenspecht: { cm: 22, g: .09, baum: "fichte", loch: [5.3, 5.6], bau: [14, 22], brut: [11, 13], nest: [22, 25], ab: [100, 116], kopf: { a: [4.3, 3.3], j: [3.4, 3.6] } }
};
const GUCKT = 9, FLUEGGE = 10;   // so viele Tage schauen die Jungen heraus, so lange bleiben sie danach noch am Baum
const nummer = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), jahrestag = (j, t) => Math.round(Date.UTC(j, 0, 1) / 864e5) + t;
/* Plan eines Spechtjahrs, j = Jahr des Frühlings */
const plaene = new Map();
function plan(j) {
  let p = plaene.get(j); if (p) return p; const r = wurf("specht", j), zw = ([a, b]) => Math.round(a + (b - a) * r()); let z = r(), id = "buntspecht"; for (const [k, a] of Object.entries(ART)) if ((z -= a.g) <= 0) { id = k; break; }
  const A = ART[id], g = ((j % 2) + 2) % 2, h0 = jahrestag(j - 1, 276 + Math.floor(r() * 26)), f0 = jahrestag(j, zw(A.ab)), bau = zw(A.bau), leg = f0 + bau + 3 + Math.floor(r() * 4), brut = leg + (id === "schwarzspecht" ? 4 : 5), schlupf = brut + zw(A.brut), aus = schlupf + zw(A.nest);
  p = { j, id, baum: A.baum, herbst: { art: id, h: g ? 2.62 : 3.0, u: g ? .30 : .46, ab: h0, bau: zw([10, 14]), saat: j * 2 }, brut: { art: id, h: g ? 1.95 : 2.36, u: g ? .47 : .28, ab: f0, bau, saat: j * 2 + 1 }, f0, leg, brut0: brut, schlupf, aus }; plaene.set(j, p); return p;
}
const fertigBis = (l, t) => klemm((t - l.ab) / l.bau);
/* t Tagesnummer mit Bruchteil. bau 0..1, tag Tag der Phase, von so viele Tage hat sie */
function stand(d) {
  const t = nummer(d) + (d.getHours() + d.getMinutes() / 60) / 24, j = d.getFullYear() + (d.getMonth() > 8 ? 1 : 0), p = plan(j), v = plan(j - 1), L = []; if (v.baum === p.baum) for (const l of [v.brut]) L.push({ ...l, q: 1, alt: (t - l.ab) / 365 }); for (const l of [p.herbst, p.brut]) if (t > l.ab) L.push({ ...l, q: fertigBis(l, t), alt: Math.max(0, t - l.ab - l.bau) / 365 });
  const ph = (n, loch, a, b) => ({ phase: n, loch, tag: Math.floor(t - a) + 1, von: Math.round(b - a), q: klemm((t - a) / (b - a)) }), H = p.herbst, B = p.brut, gu = p.aus - GUCKT; let z;
  if (t < H.ab) z = ph("frei", null, t - 1, t); else if (t < H.ab + H.bau) z = ph("bauen", H, H.ab, H.ab + H.bau); else if (t < B.ab) z = ph("schlafen", H, H.ab + H.bau, B.ab); else if (t < B.ab + B.bau) z = ph("bauen", B, B.ab, B.ab + B.bau); else if (t < p.brut0) z = ph("ruhen", B, B.ab + B.bau, p.brut0); else if (t < p.schlupf) z = ph("brueten", B, p.brut0, p.schlupf); else if (t < gu) z = ph("fuettern", B, p.schlupf, gu); else if (t < p.aus) z = ph("junge", B, gu, p.aus); else if (t < p.aus + FLUEGGE) z = ph("fluegge", B, p.aus, p.aus + FLUEGGE); else z = ph("frei", null, t - 1, t);
  return { id: p.id, baum: p.baum, loecher: L, ...z };
}

/* ---------- Ort ---------- */
/* k Bildpunkte je Meter am Stamm, c Bildpunkte je cm beim Vogel (etwas größer als echt, damit man ihn erkennt; das Loch wächst mit) */
function lage(st) {
  if (st.specht) return st.specht; const z = stand(st.d), B = BAUM[z.baum], k = st.held ? 92 : 150 * Math.min(1.35, st.s), y = st.held ? st.hoch + .86 * k : st.hoch + .10 * k, x = st.breit - (st.handy || st.held ? 20 : Math.max(42 * k / 150, st.breit * .044)), cm = id => k * (ART[id].cm > 40 ? 1.25 : 1.55) / 100, c = cm(z.id);
  const rand = (h, v = 0) => { const U = B.u, i = klemm(h * 10, 0, U.length - 1.001), a = Math.floor(i); return x + misch(U[a][v], U[a + 1][v], i - a) * k; };
  const L = z.loecher.map(l => { const A = ART[l.art], li = rand(l.h), re = rand(l.h, 1); return { ...l, x: li + (re - li) * l.u, y: y - l.h * k, w: A.loch[0] * cm(l.art) * .9, hh: A.loch[1] * cm(l.art) }; });
  return st.specht = { ...z, x, y, k, c, rand, L, jetzt: z.loch && L.find(l => l.saat === z.loch.saat) };
}

/* ---------- Bild ---------- */
const geholt = new Map();
/* true, wenn das Bild da ist oder nicht kommt */
function bilder(st, dann) {
  const n = lage(st).baum; let e = geholt.get(n); if (e) return e.fertig; const img = new Image(); e = { img: null, fertig: false }; geholt.set(n, e);
  const zu = ok => { if (e.fertig) return; e.fertig = true; e.img = ok ? img : null; if (!ok) setTimeout(() => geholt.delete(n), 60000); dann(); }; img.src = `bilder/wald/specht-${n}.webp?${BAUM[n].s}`; img.decode().then(() => zu(true), () => zu(false)); setTimeout(() => zu(false), 15000); return false;
}
const FARBE = { buche: { rinde: [128, 128, 118], frisch: [226, 194, 146], alt: [112, 100, 82] }, fichte: { rinde: [134, 110, 86], frisch: [230, 196, 146], alt: [104, 82, 62] } };
const css = (f, a = 1) => `rgba(${f.map(v => Math.round(klemm(v, 0, 255))).join()},${a})`, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/* Loch bei x, y mit Breite w und Höhe h. q wie weit gebaut: erst abgeschlagene Rinde, dann eine Mulde, dann das tiefe Loch. alt in Jahren, L Licht, fein: aus der Nähe */
function loch(c, x, y, w, h, { q = 1, alt = 0, baum = "buche", saat = 1, L = [1, 1, 1], fein = false }) {
  const F = FARBE[baum], r = wurf("loch", saat), li = f => f.map((v, i) => v * L[i]), holz = mix(F.frisch, F.alt, weich(.05, .9, alt)), rauh = fein ? 120 : 26, tief = weich(.28, .62, q), gr = weich(0, .45, q), R = Array.from({ length: 24 }, () => r()), Z = Array.from({ length: rauh }, (_, i) => { if (!fein) return R[i % 24]; const u = i / rauh * 24, a = Math.floor(u), f = weich(0, 1, u - a); return misch(R[a % 24], R[(a + 1) % 24], f) * .72 + r() * .28; });
  const form = (s, z, dy = 0) => { c.beginPath(); for (let i = 0; i < rauh; i++) { const a = i / rauh * TAU, k = s * (1 + (Z[i] - .5) * z + .05 * Math.sin(a * 3 + saat)); c.lineTo(x + Math.cos(a) * w / 2 * k, y + dy + Math.sin(a) * h / 2 * k); } c.closePath(); };
  c.save(); c.lineJoin = "round";
  /* abgeschlagene Rinde, das helle Holz darunter */
  form(misch(.55, 1.28, gr), .20); c.fillStyle = css(li(mix(holz, F.rinde, .35)), .95); c.fill(); form(misch(.45, 1.20, gr), .12); { const G = c.createLinearGradient(x - w * .5, y - h * .6, x + w * .5, y + h * .7); G.addColorStop(0, css(li(mix(holz, [70, 54, 38], .38)))); G.addColorStop(.6, css(li(holz))); G.addColorStop(1, css(li(mix(holz, [255, 244, 218], .28)))); c.fillStyle = G; c.fill(); }
  if (fein) { c.save(); form(misch(.45, 1.20, gr), .16); c.clip(); for (let i = 0; i < 150; i++) { const a = r() * TAU, k = .84 + r() * .4, X = x + Math.cos(a) * w / 2 * k, Y = y + Math.sin(a) * h / 2 * k, l = w * (.03 + r() * .07); c.strokeStyle = css(li(r() < .5 ? mix(holz, [60, 42, 26], .55) : mix(holz, [255, 246, 224], .5)), .55); c.lineWidth = w * (.006 + r() * .012); c.beginPath(); c.moveTo(X, Y); c.lineTo(X + Math.cos(a) * l * .6 + (r() - .5) * l, Y + Math.sin(a) * l * .6 + l * .5); c.stroke(); } c.restore(); }
  /* Mulde, dann das dunkle Innere. Rechts an der Innenwand fällt noch etwas Licht hinein */
  if (q > .1) { form(misch(.35, 1, weich(.1, .5, q)), .07); c.fillStyle = css(li(mix(holz, [58, 40, 26], .55))); c.fill(); }
  if (tief > 0) { form(misch(.4, .97, tief), .05); c.save(); c.clip(); const G = c.createLinearGradient(x - w * .45, y - h * .3, x + w * .5, y + h * .25); G.addColorStop(0, css([14, 9, 6], .55 + .45 * tief)); G.addColorStop(.62, css([20, 13, 8], .55 + .45 * tief)); G.addColorStop(1, css(li(mix(holz, [46, 30, 18], .72)))); c.fillStyle = G; c.fillRect(x - w, y - h, w * 2, h * 2);
    const D = c.createLinearGradient(0, y - h * .5, 0, y + h * .1); D.addColorStop(0, "rgba(6,4,3,.85)"); D.addColorStop(1, "rgba(6,4,3,0)"); c.fillStyle = D; c.fillRect(x - w, y - h, w * 2, h * 2); c.restore();
    /* schräge Unterkante, hier läuft der Regen ab */
    c.strokeStyle = css(li(mix(holz, [255, 246, 224], .35)), .9); c.lineWidth = h * .07; c.lineCap = "round"; c.beginPath(); c.ellipse(x, y, w * .49, h * .50, 0, .35, Math.PI - .5); c.stroke(); }
  c.restore();
}
/* Stamm mit allen Höhlen. Wird im Tageslicht in die vorderste Ebene gemalt, Licht und Nacht kommen dort dazu */
function male(c, st, saum) {
  const S = lage(st), B = BAUM[S.baum], e = geholt.get(S.baum); if (!e?.img) return; const q = S.k / B.q, wi = st.jahr === "winter"; c.save(); c.imageSmoothingQuality = "high"; if (st.held) { c.beginPath(); c.moveTo(st.breit + 9, S.y - 9 * S.k); c.lineTo(0, S.y - 9 * S.k); for (let h = 4.2; h > 3; h -= .1) c.lineTo(S.rand(h), S.y - h * S.k); c.lineTo(0, S.y - 3 * S.k); c.lineTo(0, S.y + S.k); c.lineTo(st.breit + 9, S.y + S.k); c.clip(); }   /* am Handy ohne den linken Aststummel, er läge hinter der Suche */
  c.drawImage(e.img, S.x - B.a[0] * q, S.y - B.a[1] * q, B.g[0] * q, B.g[1] * q); c.restore();
  if (wi) { const r = wurf("schnee"); c.fillStyle = "#f4f8fd"; for (let h = .2; h < 3.9; h += .012) { if (r() < .55) continue; const X = S.rand(h), b = S.k * (.006 + .022 * r()) * (.5 + Math.abs(Math.sin(h * 3.1))); c.beginPath(); c.ellipse(X + b * .55, S.y - h * S.k, b, S.k * .012, 0, 0, TAU); c.fill(); } }
  for (const l of S.L) loch(c, l.x, l.y, l.w, l.hh, { ...l, baum: S.baum });
  /* frische Späne am Fuß */
  if (S.phase === "bauen" && !st.held) { const r = wurf("spaene", S.jetzt.saat), n = 26 + 70 * S.q; for (let i = 0; i < n; i++) { const X = S.x + (r() + r() - 1.15) * S.k * .55, Y = Math.min(st.hoch - 2, S.y - S.k * .13 + r() * S.k * .12); c.save(); c.translate(X, Y); c.rotate(r() * 3); c.fillStyle = css(mix([232, 202, 154], [180, 146, 100], r())); c.fillRect(0, 0, S.k * (.012 + .02 * r()), S.k * .008); c.restore(); } }
}

/* ---------- Auftritte (W: Bausteine aus szene-voegel.js) ---------- */
/* Welche Art hat den Baum gerade für sich? */
const besitzer = st => { const S = lage(st); return /frei|schlafen/.test(S.phase) ? null : S.id; };
/* Freie Plätze am Stamm für andere Gäste, ein Stück unter den Löchern */
function plaetze(st) { const S = lage(st); if (besitzer(st)) return []; const m = 1.2 * S.k / 100; return (st.held ? [1.72, 2.05, 3.3] : [1.35, 1.7, 3.35]).map(h => ({ art: "k", m: () => m, p: () => ({ x: S.rand(h) + 1, y: S.y - h * S.k }) })); }
function besuch(W, st, r, ms, dauer) {
  const S = lage(st), z = S.jetzt, A = ART[S.id], d = new Date(ms), ph = W.phase(ms), nacht = ph === 4; if (!z || !W.da(S.id) || nacht) return null;
  const s = A.cm * S.c / W.laenge(S.id), M = [], alt = f => W.vogel(S.id, f, d, S.id, r()), P = { art: "k", m: () => s, p: () => ({ x: Math.max(S.rand(z.h) + 1, z.x - z.w * .46), y: z.y + A.kopf.a[1] * S.c }) }, G = { x: z.x, y: z.y, w: z.w, h: z.hh };
  /* Kopf im Loch: a 0 drinnen, 1 weit draußen. o Versatz für Geschwister */
  const kopf = (k, a, ox = 0, oy = 0) => ({ x: z.x + (misch(.95, A.cm > 40 ? -.26 : -.42, a) + ox) * z.w - k[0] * S.c, y: z.y + (.02 + oy) * z.hh + k[1] * S.c });
  const kommen = (m, t) => { m.t = t; m.re = true; m.nur = "k"; const o = P.p(); W.flug(m, { x: -70 + r() * st.breit * .4, y: o.y - 20 - r() * 90 }, P.p, { s0: s * .85, s1: s, an: true, zuMitte: true, hoch: 12 }); W.falte(m, false, W.amPlatz(m, P)); };
  const gehen = m => { W.falte(m, true, W.amPlatz(m, P)); const o = P.p(); W.flug(m, P.p, { x: -80, y: Math.max(30, o.y - 60 - r() * 150) }, { s0: s, s1: s * .8, ab: true, vonMitte: true }); };
  const bleibe = (m, L, D) => { L.push([D - .2, "s0"]); const p = W.posen(m, L.sort((a, b) => a[0] - b[0]), .8); W.stueck(m, D, u => ({ ...P.p(), ...p(u, true), re: true, s, sitzt: true })); };
  /* aus dem Loch schauen: E = [[Zeit, a, Bild]] */
  const guckt = (m, E, k, ox = 0, oy = 0, D = dauer) => { const p = W.posen(m, E.map(e => [e[0], e[2]])), wo = u => { let i = 0; while (i < E.length - 1 && E[i + 1][0] <= u) i++; const v = E[i - 1]?.[1] ?? 0; return misch(v, E[i][1], weich(0, .55, u - E[i][0])); }; m.t = 0; m.nur = "k"; W.stueck(m, D, u => { const a = wo(u); return a < .02 ? null : { ...kopf(k, a, ox, oy + .012 * Math.sin(u * 2.2 + m.ph * 9)), ...p(u, false), re: false, s, sitzt: true, loch: { ...G, a, kinn: z.y + (.02 + oy) * z.hh + A.cm * .078 * S.c } }; }); };
  if (S.phase === "bauen" || S.phase === "ruhen" || S.phase === "schlafen" && ph === 2) {
    if (r() > { bauen: .82, ruhen: .4, schlafen: .3 }[S.phase] * (ph ? 1 : .5)) return null; const m = alt(r() < (S.id === "dreizehenspecht" || S.phase === "schlafen" ? 0 : .35) ? "w" : "m"); if (!m) return null; kommen(m, r() * 5); const D = dauer * (.80 + r() * .06) - m.t, L = [[0, "s0"]], ta = m.t; let t = 1; const hackt = S.phase === "bauen" ? 1 : .25;
    while (t < D - 2) { if (r() < .62 * hackt + .05) { const n = 3 + Math.floor(r() * 7); for (let i = 0; i < n; i++) { L.push([t, "x0"], [t + .09, "x1"]); if (hackt === 1 && r() < .6) m.fx.push({ a: ta + t + .1, d: 1.1, span: 1, x: z.x - z.w * .3, y: z.y + z.hh * .15, k: S.k, g: r() }); t += .24 + r() * .06; } L.push([t, "s0"]); t += .5 + r() * 2.2; } else { L.push([t, ["s1", "s2", "s3", "s4", "s7", "s0"][Math.floor(r() * 6)]]); t += .9 + r() * 2.6; L.push([t, "s0"]); t += .4 + r() * 1.4; } }
    bleibe(m, L, D); gehen(m); return [m];
  }
  if (S.phase === "schlafen" || S.phase === "brueten") {   // morgens und abends, beim Brüten auch am Tag: Der Altvogel schaut aus dem Loch
    if (S.phase === "schlafen" ? r() > .7 : r() > .8) return null; const m = alt(ph === 0 || S.phase === "schlafen" ? "m" : r() < .5 ? "w" : "m"); if (!m) return null; const E = [[0, 0, "x1"]]; let t = 2 + r() * 14; while (t < dauer - 70) { const a = .55 + r() * .45; E.push([t, a, "x1"]); t += 14 + r() * 50; if (r() < .5) { E.push([t, a * .7, "x1"]); t += 4 + r() * 12; } E.push([t, 0, "x1"]); t += S.phase === "schlafen" ? 6 + r() * 30 : 20 + r() * 80; } E.push([dauer - 3, 0, "x1"]); guckt(m, E, A.kopf.a); return [m];
  }
  /* Füttern: Die Eltern kommen abwechselnd mit Futter */
  const T = [], jung = S.phase === "junge", gross = jung ? klemm((S.tag - 1) / (GUCKT - 1)) : 0; { let t = 6 + r() * 30; while (t < dauer - 40) { T.push([t, 5 + r() * 6]); t += jung ? 80 + r() * 110 : 100 + r() * 150; } }
  if (S.phase === "fuettern" || jung) {
    const an = []; T.forEach(([t, D], i) => { const m = alt(i % 2 ? "w" : "m"); if (!m) return; m.last = .34; kommen(m, t); const L = [[0, "s0"]]; an.push([m.t, m.t + D]); let q = .4; while (q < D - 1) { L.push([q, "x1"]); q += .5 + r() * .5; L.push([q, "s3"]); q += .4 + r() * .7; } bleibe(m, L, D); gehen(m); M.push(m); });
    /* Junge: am ersten Tag nur kurz und tief im Loch, dann jeden Tag öfter und weiter draußen. Kommt Futter, sperren sie */
    if (jung) for (let i = 0; i < (A.cm > 40 ? 2 : 1); i++) { const m = W.vogel(S.id + "-jung", "", d, S.id, r()); if (!m) break; m.last = .5; m.jung = true; const E = [[0, 0, "x7"]], weit = misch(.42, .92, gross), ox = i ? .10 : 0, oy = A.cm > 40 ? (i ? .22 : -.24) : 0, q = W.wurf(S.id, ms, "jung", i); let t = 1 + q() * 6; const futter = [...an];
      while (t < dauer - 8) { const f = futter[0]; if (f && f[0] - t < 3) { futter.shift(); if (f[1] < t) continue; t = Math.max(t, f[0] - 2.5); E.push([t, Math.min(1, weit + .12), "x6"]); while (t < f[1]) { t += .22 + q() * .3; E.push([t, Math.min(1, weit + .12), "x7"]); t += .14 + q() * .2; E.push([t, Math.min(1, weit + .12), "x6"]); } E.push([t + .3, weit, "x7"]); t += 2 + q() * 4; continue; }
        const lang = misch(5, 32, gross) * (.6 + q()), bis = Math.min(t + lang, dauer - 6, f ? f[0] - 2.6 : 1e9); E.push([t, weit * (.75 + q() * .25), "x7"]); if (q() < misch(.15, .5, gross)) { let u = t + 1 + q() * 3; for (let n = 0; n < 5 && u < bis - 1; n++) { E.push([u, weit, "x6"]); u += .2 + q() * .2; E.push([u, weit, "x7"]); u += .25 + q() * .6; } } t = Math.max(bis, t + 1.2); E.sort((a, b) => a[0] - b[0]);
        if (q() < misch(.8, .22, gross)) { E.push([t, 0, "x7"]); t += misch(26, 5, gross) * (.5 + q()); } else t += .6; }
      E.push([dauer - 3, 0, "x7"]); guckt(m, E.sort((a, b) => a[0] - b[0]), A.kopf.j, ox, oy); M.push(m); }
    return M;
  }
  /* flügge: Die Jungen klettern am Stamm, ein Altvogel füttert noch */
  if (r() > .72) return null; const O = (st.held ? [1.75, 2.45] : [1.5, 2.6]).slice(0, S.tag < 6 ? 2 : 1); O.forEach((h, i) => { const Q = { art: "k", m: () => s, p: () => ({ x: S.rand(h) + 1, y: S.y - h * S.k }) }, m = i || S.tag > 7 ? W.vogel(S.id + "-jung", "", d, S.id, r()) : W.vogel(S.id, "m", d, S.id, r()); if (!m) return; m.last = .6; const l = W.klettert(r, m, Q, dauer, 2 + i * 6); if (l) M.push(l); }); return M;
}
/* Wo ein Vogel zu sehen ist, der aus dem Loch schaut: rechts verschwindet er im Dunkeln, unten hinter der Kante */
function oeffnung(c, l) {
  c.beginPath(); c.moveTo(l.x - l.w * 2.6, l.y - l.h * 1.1); c.lineTo(l.x, l.y - l.h * 1.1); c.lineTo(l.x, l.y - l.h * .46); c.ellipse(l.x, l.y, l.w * .48, l.h * .48, 0, -Math.PI / 2, Math.PI / 2); c.ellipse(l.x, l.y, l.w * .48, l.h * .48, 0, Math.PI / 2, Math.PI * .86); c.lineTo(l.x - l.w * .44, Math.min(l.kinn, l.y + l.h * .30)); c.lineTo(l.x - l.w * 2.6, Math.min(l.kinn, l.y + l.h * .30)); c.closePath();
}
/* Schatten der Höhle auf dem Vogel */
function dunkel(c, l) {
  c.save(); c.beginPath(); c.ellipse(l.x, l.y, l.w * .48, l.h * .48, 0, 0, TAU); c.clip(); const G = c.createLinearGradient(l.x - l.w * .5, 0, l.x + l.w * .5, 0), t = misch(.75, 0, l.a); G.addColorStop(0, `rgba(10,7,5,${t})`); G.addColorStop(.42, `rgba(10,7,5,${t})`); G.addColorStop(1, "rgba(10,7,5,.88)"); c.fillStyle = G; c.fillRect(l.x - l.w, l.y - l.h, l.w * 2, l.h * 2); c.restore();
}
function imLoch(c, l, zeichne) { c.save(); oeffnung(c, l); c.clip(); zeichne(); c.restore(); dunkel(c, l); }
/* Späne fliegen beim Hacken */
function spaene(c, e, u, st) { const r = wurf(e.a), li = st.h.licht; c.fillStyle = `rgb(${[236, 208, 160].map((v, i) => Math.round(v * (li[i] * .85 + .12)))})`; for (let i = 0; i < 3; i++) { const vx = -(8 + r() * 34) * e.k / 150, vy = -(4 + r() * 22) * e.k / 150, y = vy * u + 150 * e.k / 150 * u * u; c.globalAlpha = klemm((e.d - u) * 3); c.save(); c.translate(e.x + vx * u, e.y + y); c.rotate(u * 9 * (r() - .5) + r() * 3); c.fillRect(-e.k * .009, -e.k * .004, e.k * .018, e.k * .008); c.restore(); } c.globalAlpha = 1; }

/* ---------- Heranzoomen ---------- */
/* Was nah.js zum Stamm hinter dem Vogel wissen muss, alles in cm vom Fuß des Vogels aus: Ränder (kante: d cm unter dem Fuß, v 0 links, 1 rechts), Baumart, Löcher (in Seitenkoordinaten) und bei einem Kopf im Loch dessen Mitte */
function nah(st, z, s0) {
  if (!st?.wald) return null; const S = lage(st), h = (S.y - z.y) / S.k, l = S.rand(h), r = S.rand(h, 1); if (z.x < l - 60 || z.x > r + 60) return null;   return { baum: S.baum, links: (l - z.x) / s0, rechts: (r - z.x) / s0, L: S.L, kante: (d, v) => (S.rand((S.y - z.y - d * s0) / S.k, v) - z.x) / s0, innen: z.loch && { dx: (z.loch.x - z.x) / s0, dy: (z.loch.y - z.y) / s0 } };
}
return { ART, plan, stand, lage, bilder, male, loch, plaetze, besitzer, besuch, imLoch, oeffnung, dunkel, spaene, nah };
})();
