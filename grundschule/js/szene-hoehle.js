/* Spechtbaum im Wald der Startseite: ein alter Baum ganz vorn am Rand, in dem Spechte ihre Höhle bauen (Modell: tools/baeume/spechtbaum.js).
   Alles hängt nur am Datum, nichts wird gespeichert: Im Spechtjahr (Oktober bis September) gehört der Baum einer Art. Im Herbst zimmert sie eine Schlafhöhle, im Frühling eine Bruthöhle.
   Mehr entsteht in dieser Zeit nicht. Die Bruthöhle durchläuft: bauen, ruhen, brueten, fuettern, junge (gucken heraus, erst kleine, jeden Tag weiter), fluegge (sitzen auf dem Ast), fertig.
   Die Bruthöhle vom Vorjahr ist noch zu sehen, ihr Holz ist nachgedunkelt. Dauer von Bau, Brut und Nestlingszeit nach NABU und Wikipedia, der Beginn ist ausgelost.
   stand(datum) was gerade ist · lage(st) Ort und Maß des Baums · male(c, st) Baum mit Höhlen · besuch(W, …) Auftritte für szene-voegel.js · imLoch() Vogel schaut aus dem Loch · nah(), nahBild() Baum aus der Nähe (nah.js) */
window.SzHoehle = (() => {
"use strict";
const BAUM = /*BAUM*/{"buche":{"b":{"fruehling":[1329,2356,687.6,2265.6,270,"b7b2b8"],"ast-fruehling":[1040,900,1200,3400,1000,"7121b1"],"nah":[920,1560,460,2860,1000,"17160f"],"sommer":[1333,2357,689,2266.5,270,"07fde7"],"ast-sommer":[1040,900,1200,3400,1000,"04831c"],"winter":[1375,2393,777,2303.8,270,"5a772c"],"nah-winter":[920,1560,460,2860,1000,"dc0b7d"],"herbst":[1423,2379,744.4,2284.2,270,"6158a3"]},"u":[[-0.883,0.863],[-0.69,0.673],[-0.566,0.554],[-0.488,0.481],[-0.437,0.433],[-0.403,0.397],[-0.381,0.374],[-0.365,0.358],[-0.353,0.344],[-0.346,0.332],[-0.338,0.325],[-0.332,0.315],[-0.328,0.31],[-0.327,0.308],[-0.326,0.301],[-0.324,0.297],[-0.322,0.292],[-0.323,0.286],[-0.322,0.281],[-0.324,0.278],[-0.325,0.271],[-0.328,0.267],[-0.334,0.261],[-0.342,0.26],[-0.351,0.255],[-0.362,0.256],[-0.379,0.259],[-0.389,0.262],[-0.404,0.272],[-0.409,0.282],[-0.401,0.296],[-0.393,0.307],[-0.402,0.307],[-0.414,0.27],[-0.425,0.219],[-0.426,0.184],[-0.399,0.165],[-0.354,0.153],[-0.324,0.14],[-0.312,0.13],[-0.307,0.12],[-0.304,0.108],[-0.302,0.097],[-0.298,0.086],[-0.294,0.073],[-0.292,0.061],[-0.288,0.049],[-0.284,0.041],[-0.28,0.029],[-0.276,0.019],[-0.273,0.011],[-0.267,0.002],[-0.264,-0.006],[-0.262,-0.013],[-0.258,-0.019],[-0.253,-0.027],[-0.249,-0.034],[-0.243,-0.041]],"sitz":[[-0.346,2.928],[-0.428,2.933],[-0.511,2.934],[-0.595,2.933],[-0.678,2.93],[-0.759,2.919],[-0.838,2.91],[-0.913,2.897],[-0.983,2.883],[-1.05,2.872],[-1.107,2.859],[-1.163,2.851],[-1.219,2.836],[-1.281,2.825],[-1.345,2.808],[-1.409,2.787],[-1.471,2.761],[-1.531,2.739],[-1.595,2.726],[-1.66,2.726],[-1.722,2.726]]},"fichte":{"b":{"nah":[920,1560,460,2860,1000,"be759e"],"ast-fruehling":[1040,900,1200,3400,1000,"be0e61"],"fruehling":[1140,2225,618.9,2144.7,270,"17ce9d"],"ast-sommer":[1040,900,1200,3400,1000,"5de30e"],"sommer":[1140,2225,618.9,2144.7,270,"a11087"],"nah-winter":[920,1560,460,2860,1000,"046a43"],"winter":[1268,2225,692.2,2142.6,270,"47d008"],"herbst":[1140,2225,618.9,2144.7,270,"f551a1"]},"u":[[-0.762,0.705],[-0.599,0.557],[-0.499,0.467],[-0.434,0.411],[-0.399,0.372],[-0.376,0.345],[-0.354,0.33],[-0.341,0.317],[-0.326,0.304],[-0.322,0.306],[-0.315,0.307],[-0.309,0.299],[-0.307,0.299],[-0.3,0.304],[-0.29,0.293],[-0.292,0.299],[-0.293,0.295],[-0.29,0.292],[-0.293,0.293],[-0.291,0.29],[-0.293,0.285],[-0.296,0.284],[-0.295,0.283],[-0.295,0.279],[-0.298,0.278],[-0.305,0.276],[-0.305,0.275],[-0.316,0.269],[-0.317,0.266],[-0.322,0.265],[-0.32,0.269],[-0.305,0.262],[-0.306,0.259],[-0.297,0.246],[-0.292,0.239],[-0.278,0.226],[-0.271,0.216],[-0.27,0.208],[-0.265,0.195],[-0.261,0.191],[-0.254,0.176],[-0.251,0.164],[-0.243,0.158],[-0.239,0.143],[-0.236,0.142],[-0.23,0.132],[-0.226,0.119],[-0.22,0.111],[-0.216,0.103],[-0.214,0.096],[-0.208,0.088],[-0.2,0.08],[-0.195,0.073],[-0.194,0.069],[-0.187,0.06],[-0.183,0.056],[-0.177,0.051],[-0.17,0.046]],"sitz":[[-0.287,2.924],[-0.369,2.917],[-0.452,2.904],[-0.536,2.891],[-0.619,2.873],[-0.702,2.856],[-0.784,2.831],[-0.864,2.802],[-0.941,2.768],[-1.017,2.738],[-1.096,2.715],[-1.179,2.701],[-1.261,2.691],[-1.345,2.687],[-1.429,2.685],[-1.514,2.685],[-1.598,2.687],[-1.682,2.688],[-1.767,2.684],[-1.851,2.672]]}}/**/;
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
  p = { j, id, baum: A.baum, herbst: { art: id, h: g ? 2.50 : 2.58, u: g ? .34 : .52, ab: h0, bau: zw([10, 14]), saat: j * 2 }, brut: { art: id, h: g ? 1.93 : 2.22, u: g ? .46 : .30, ab: f0, bau, saat: j * 2 + 1 }, f0, leg, brut0: brut, schlupf, aus }; plaene.set(j, p); return p;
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
  if (st.specht) return st.specht; const z = stand(st.d), B = BAUM[z.baum], { k, x, y, tief } = SzGrund.spechtOrt(st), cm = id => k * (ART[id].cm > 40 ? 1.45 : 1.5) / 100, c = cm(z.id);
  const rand = (h, v = 0) => { const U = B.u, i = klemm(h * 10, 0, U.length - 1.001), a = Math.floor(i); return x + misch(U[a][v], U[a + 1][v], i - a) * k; };
  const L = z.loecher.map(l0 => { const l = { ...l0, h: l0.h - tief }, A = ART[l.art], li = rand(l.h), re = rand(l.h, 1); return { ...l, x: li + (re - li) * l.u, y: y - l.h * k, w: A.loch[0] * cm(l.art) * .9, hh: A.loch[1] * cm(l.art) }; });
  const ast = (B.sitz || []).map(([a, b]) => [x + a * k, y - b * k]);   // Oberkante des Asts, auf dem die Jungen sitzen
  const b = B.b[st.jahr], rahmen = [b[2] / b[4] + .05, (b[0] - b[2]) / b[4] + .05, b[3] / b[4] + .05];   // Platz des ganzen Baums in Metern: links, rechts, oben
  return st.specht = { ...z, rahmen, x, y, k, c, rand, ast, L, jetzt: z.loch && L.find(l => l.saat === z.loch.saat) };
}

/* ---------- Bild ---------- */
const geholt = new Map();
/* true, wenn das Bild da ist oder nicht kommt */
function bilder(st, dann) {
  const n = lage(st).baum, k = n + "-" + st.jahr; let e = geholt.get(k); if (e) return e.fertig; const img = new Image(); e = { img: null, fertig: false }; geholt.set(k, e);
  const zu = ok => { if (e.fertig) return; e.fertig = true; e.img = ok ? img : null; if (!ok) setTimeout(() => geholt.delete(k), 60000); dann(); }; img.src = `${BILDORT}bilder/wald/specht-${k}.webp?${BAUM[n].b[st.jahr][5]}`; img.decode().then(() => zu(true), () => zu(false)); setTimeout(() => zu(false), 15000); return false;
}
/* Feine Bilder für das Heranzoomen: der Stamm um die Höhlen und, wenn es ihn gibt, der Ast. Liefert { fertig, L: [{ img, m }] } */
function nahBild(st) {
  const n = lage(st).baum, B = BAUM[n].b, wi = st.jahr === "winter", N = [wi && B["nah-winter"] ? "nah-winter" : "nah", "ast-" + st.jahr].filter(k => B[k]), k = n + N.join(); let e = geholt.get(k); if (e) return e; e = { fertig: false, L: [] }; geholt.set(k, e);
  Promise.all(N.map(async a => { const img = new Image(); img.src = `${BILDORT}bilder/wald/specht-${n}-${a}.webp?${B[a][5]}`; try { await img.decode(); e.L.push({ img, m: B[a] }); } catch { setTimeout(() => geholt.delete(k), 60000); } })).then(() => { e.fertig = true; }); return e;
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
/* Baum mit allen Höhlen. Wird im Tageslicht in die vorderste Ebene gemalt, Licht und Nacht kommen dort dazu */
function male(c, st) {
  const S = lage(st), B = BAUM[S.baum].b[st.jahr], e = geholt.get(S.baum + "-" + st.jahr); if (!e?.img) return; const q = S.k / B[4]; c.save(); c.imageSmoothingQuality = "high"; c.drawImage(e.img, S.x - B[2] * q, S.y - B[3] * q, B[0] * q, B[1] * q); c.restore();
  /* hinter Datum und Knöpfen oben wird das Laub lichter, damit man sie gut lesen kann */
  const hell = (x, y, a, b, t) => { c.save(); c.globalCompositeOperation = "destination-out"; c.translate(x, y); c.scale(1, b / a); const G = c.createRadialGradient(0, 0, 0, 0, 0, a); G.addColorStop(0, `rgba(0,0,0,${t})`); G.addColorStop(.55, `rgba(0,0,0,${t * .8})`); G.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = G; c.fillRect(-a, -a, a * 2, a * 2); c.restore(); }; if (st.held) hell(st.breit * .5, 94, 190, 64, .8); else if (st.breit > 700) { hell(st.breit - 77, 26, 110, 56, .5); hell(st.breit * .5, st.hoch * .272, 330, 84, .85); }
  for (const l of S.L) loch(c, l.x, l.y, l.w, l.hh, { ...l, baum: S.baum });
  /* frische Späne am Fuß */
  if (S.phase === "bauen" && !st.held) { const r = wurf("spaene", S.jetzt.saat), n = 40 + 110 * S.q; for (let i = 0; i < n; i++) { const X = S.x + (r() + r() - 1.25) * S.k * .55, Y = Math.min(st.hoch - 2, S.y - S.k * .06 + r() * S.k * .14); c.save(); c.translate(X, Y); c.rotate(r() * 3); c.fillStyle = css(mix([232, 202, 154], [180, 146, 100], r())); c.fillRect(0, 0, S.k * (.012 + .02 * r()), S.k * .008); c.restore(); } }
}

/* ---------- Auftritte (W: Bausteine aus szene-voegel.js) ---------- */
/* Welche Art hat den Baum gerade für sich? */
const besitzer = st => { const S = lage(st); return /frei|schlafen/.test(S.phase) ? null : S.id; };
/* Freie Plätze am Stamm für andere Gäste, ein Stück unter den Löchern */
function plaetze(st) { const S = lage(st); if (besitzer(st)) return []; const m = 1.2 * S.k / 100; return (st.held ? [1.72, 2.60] : [1.40, 1.68, 2.60]).map(h => ({ art: "k", m: () => m, p: () => ({ x: S.rand(h) + 1, y: S.y - h * S.k }) })); }
function besuch(W, st, r, ms, dauer) {
  const S = lage(st), z = S.jetzt, A = ART[S.id], d = new Date(ms), ph = W.phase(ms); if (!z || !W.da(S.id) || ph === 4) return null;   // ph: 0 früh, 1 und 2 am Tag, 3 abends, 4 nachts
  const s = A.cm * S.c / W.laenge(S.id), gr = A.cm / 23, M = [], alt = f => { const m = W.vogel(S.id, f, d, S.id, r()); if (m) { m.nur = "k"; m.re = true; } return m; }, G = { x: z.x, y: z.y, w: z.w, h: z.hh };
  const an = (h, dx = 0) => ({ art: "k", m: () => s, p: () => ({ x: S.rand(h) + 1 + dx, y: S.y - h * S.k }) }), P = { art: "k", m: () => s, p: () => ({ x: Math.max(S.rand(z.h) + 1, z.x - z.w * .46), y: z.y + A.kopf.a[1] * S.c }) }, W2 = an(z.h - .30 - .12 * gr);
  const paar = r() < .5 ? ["m", "w"] : ["w", "m"], pech = L => L[Math.floor(r() * L.length)];
  /* Kopf im Loch: a 0 drinnen, 1 weit draußen. ox, oy Versatz für Geschwister, g Größe */
  const kopf = (k, a, ox = 0, oy = 0, g = 1) => ({ x: z.x + (misch(.95, A.cm > 40 ? -.10 : -.12, weich(0, .55, a)) + ox - .05 * Math.max(0, a - .6)) * z.w - k[0] * S.c * g, y: z.y + (-.03 + oy) * z.hh + k[1] * S.c * g });
  const kommen = (m, Q = P) => { m.re = true; const o = Q.p(); W.flug(m, { x: -70, y: Math.max(40, o.y - 40 - r() * 150) }, Q.p, { s0: s * .85, s1: s, an: true, zuMitte: true, hoch: 12 }); W.falte(m, false, W.amPlatz(m, Q)); };
  const gehen = (m, Q = P) => { W.falte(m, true, W.amPlatz(m, Q)); const o = Q.p(); W.flug(m, Q.p, { x: -80, y: Math.max(30, o.y - 60 - r() * 150) }, { s0: s, s1: s * .8, ab: true, vonMitte: true }); };
  const bleibe = (m, L, D, Q = P) => { L.push([D - .2, "s0"]); const p = W.posen(m, L.sort((a, b) => a[0] - b[0]), .8); W.stueck(m, D, u => ({ ...Q.p(), ...p(u, true), re: true, s, sitzt: true })); };
  const warte = (m, D) => W.stueck(m, D, () => null);
  const span = (m, t, n = 1, x = z.x - z.w * .3) => { for (let i = 0; i < n; i++) m.fx.push({ a: m.t + t + i * .04, d: 1.3, span: 1, x, y: z.y + z.hh * .15, k: S.k, g: r() }); };
  /* hämmert D Sekunden an der Höhle, dazwischen schaut er sich um. fleiss 0..1 */
  const hackt = (m, D, fleiss, Q = P) => { const L = [[0, "s0"]]; let t = .6; while (t < D - 1.6) { if (r() < .14 + .62 * fleiss) { const n = 4 + Math.floor(r() * 8); for (let i = 0; i < n && t < D - 1; i++) { L.push([t, "x0"], [t + .09, "x1"]); if (Q === P && fleiss > .4 && r() < .6) span(m, t + .1); t += .24 + r() * .06; } L.push([t, "s0"]); t += .5 + r() * 1.8; } else { L.push([t, pech(["s1", "s2", "s3", "s4"])]); t += .9 + r() * 2.2; L.push([t, "s0"]); t += .4 + r() * 1.1; } } bleibe(m, L, D, Q); };
  /* schlüpft kopfüber hinein: kippt zum Loch und schiebt sich in den Stamm */
  const rein = m => { const o = P.p(), zy = z.y + 3.9 * gr * S.c; W.stueck(m, 1.05, u => { const a = weich(0, .42, u), b = weich(.30, 1.02, u); return b > .995 ? null : { x: o.x + b * A.cm * 1.12 * S.c - a * 2.5 * gr * S.c, y: misch(o.y, zy, a) - b * A.cm * .25 * S.c, rot: 1.36 * a, fr: "s0", re: true, s, sitzt: true, loch: { ...G, rein: true, a: 1 } }; }); };
  /* schaut aus dem Loch: E = [[Zeit, a, Bild]] */
  const guckt = (m, E, k, D, ox = 0, oy = 0, g = 1) => { const p = W.posen(m, E.map(e => [e[0], e[2]])), wo = u => { let i = 0; while (i < E.length - 1 && E[i + 1][0] <= u) i++; const v = E[i - 1]?.[1] ?? 0; return misch(v, E[i][1], weich(0, .5, u - E[i][0])); }; W.stueck(m, D, u => { const a = wo(u); return a < .02 ? null : { ...kopf(k, a, ox, oy + .012 * Math.sin(u * 2.2 + m.ph * 9), g), ...p(u, false), re: false, s: s * g, sitzt: true, loch: { ...G, a, kinn: z.y + (-.03 + oy) * z.hh + A.cm * .042 * S.c * g } }; }); };
  /* erscheint im Loch, schaut sich um und fliegt hinaus */
  const raus = (m, D = 2.5 + r() * 5) => { guckt(m, [[0, 0, "x1"], [.1, .6, "x1"], [D * .5, 1, "x1"]], A.kopf.a, D); const i = m.S.length; W.flug(m, { x: z.x - z.w * .3, y: z.y }, { x: -80, y: Math.max(30, z.y - 40 - r() * 150) }, { s0: s, s1: s * .8, ab: true }); const q = m.S[i], f = q?.z; if (f) q.z = u => { const o = f(u); return o && u < .22 ? { ...o, loch: { ...G, rein: true, a: 1 } } : o; }; };
  if (S.phase === "bauen") {
    if (r() > (ph ? .85 : .5)) return null; const m = alt(r() < (S.id === "dreizehenspecht" ? 0 : .35) ? "w" : "m"); if (!m) return null; m.t = r() * 5;
    while (m.t < dauer - 45) {
      kommen(m); hackt(m, 12 + r() * 26, 1);
      if (S.q > .45 && r() < .8) {   // tief genug: Er arbeitet innen und wirft die Späne hinaus
        rein(m); for (let n = 2 + Math.floor(r() * 3); n--;) { warte(m, 3 + r() * 6); const D = 1.5 + r() * 1.2, E = [[0, 0, "x1"], [.05, .8, "x1"]]; span(m, .45, 5, z.x - z.w * .5); if (D > 2) span(m, 1.5, 4, z.x - z.w * .5); E.push([D - .55, 0, "x1"]); guckt(m, E, A.kopf.a, D); } warte(m, 1 + r() * 3); raus(m);
      } else gehen(m);
      warte(m, 14 + r() * 40);
    }
    return [m];
  }
  if (S.phase === "schlafen" || S.phase === "ruhen") {
    if (r() > .74) return null; const m = alt(S.phase === "schlafen" ? "m" : paar[0]); if (!m) return null;
    if (ph === 0 && S.phase === "schlafen") { warte(m, 3 + r() * 20); const E = [[0, 0, "x1"], [.2, .6, "x1"], [6, .9, "x1"], [15 + r() * 10, .3, "x1"], [30, 1, "x1"]]; guckt(m, E, A.kopf.a, 40 + r() * 60); raus(m, 3); return [m]; }   // morgens kommt er heraus
    if (ph === 3) { m.t = r() * dauer * .3; kommen(m); hackt(m, 6 + r() * 8, .1); rein(m); const D = dauer - m.t - 1, E = [[0, 0, "x1"]]; let t = 3 + r() * 5; while (t < D - 30) { E.push([t, .6 + r() * .4, "x1"]); t += 8 + r() * 20; E.push([t, 0, "x1"]); t += 20 + r() * 60; } if (D > 5) guckt(m, E, A.kopf.a, D); return [m]; }   // abends geht er schlafen
    m.t = r() * 6; while (m.t < dauer - 60) { const Q = r() < .5 ? W2 : P; kommen(m, Q); hackt(m, 14 + r() * 26, .35, Q); if (Q === P && r() < .75) { rein(m); warte(m, 3 + r() * 9); const D = 10 + r() * 22; guckt(m, [[0, 0, "x1"], [.2, .6 + r() * .4, "x1"], [D * .5, 1, "x1"], [D - .7, .5, "x1"]], A.kopf.a, D); raus(m); } else gehen(m, Q); warte(m, 25 + r() * 70); } return [m];
  }
  if (S.phase === "brueten") {   // Einer sitzt drin und schaut ab und zu heraus, dann löst der andere ihn ab
    if (r() > .85) return null; const a = alt(paar[0]), b = alt(paar[1]); if (!a) return null; const E = [[0, 0, "x1"]], tw = 25 + r() * Math.min(150, dauer * .4); let t = 2 + r() * 8; while (t < tw - 12) { E.push([t, .55 + r() * .45, "x1"]); t += 6 + r() * 16; E.push([t, 0, "x1"]); t += 10 + r() * 30; } guckt(a, E, A.kopf.a, tw); if (!b) return [a];
    b.t = Math.max(0, tw - 2.5); kommen(b, W2); raus(a, Math.max(1.6, b.t - a.t + 1.2)); bleibe(b, [[0, "s0"], [.7, "s3"], [1.4, "s0"]], Math.max(1.5, a.t - b.t - 1)); { const o = W2.p(), q = P.p(); W.stueck(b, 1.5, u => ({ x: misch(o.x, q.x, weich(0, 1.4, u)), y: misch(o.y, q.y, weich(0, 1.4, u)) - Math.abs(Math.sin(u * 6.3)) * 2, fr: "s0", re: true, s, sitzt: true })); } bleibe(b, [[0, "s0"], [.3, "x1"], [.9, "s3"]], 1.8); rein(b);
    const D = dauer - b.t - 1, F = [[0, 0, "x1"]]; t = 8 + r() * 20; while (t < D - 20) { F.push([t, .55 + r() * .45, "x1"]); t += 6 + r() * 16; F.push([t, 0, "x1"]); t += 30 + r() * 80; } if (D > 5) guckt(b, F, A.kopf.a, D); return [a, b];
  }
  const jung = S.phase === "junge", gross = jung ? klemm((S.tag - 1) / (GUCKT - 1)) : 0, V = [alt(paar[0]), alt(paar[1])].filter(Boolean), zeiten = []; { let t = 4 + r() * 12; while (t < dauer - 45) { zeiten.push(t); t += 32 + r() * 55; } }
  if (S.phase === "fuettern") {   // kleine Küken: Die Eltern bringen Futter und verschwinden damit im Loch. Später füttern sie vom Eingang aus
    zeiten.forEach((t, i) => { const m = V[i % V.length]; if (!m) return; m.last = .34; m.t = Math.max(m.t, t); kommen(m); if (S.q < .7 || r() < .3) { bleibe(m, [[0, "s0"], [.5, "s2"]], 1.4 + r()); rein(m); warte(m, 4 + r() * 6); raus(m, 1.6 + r() * 2); } else { const D = 4 + r() * 4, L = [[0, "s0"]]; for (let q = .4; q < D - 1;) { L.push([q, "x1"]); q += .5 + r() * .5; L.push([q, "s3"]); q += .4 + r() * .7; } bleibe(m, L, D); gehen(m); } }); return V;
  }
  if (jung) {   // Junge schauen heraus: am ersten Tag klein, kurz und tief im Loch, dann jeden Tag größer, öfter und weiter draußen. Kommt Futter, sperren sie
    const da = []; zeiten.forEach((t, i) => { const m = V[i % V.length]; if (!m) return; m.last = .34; m.t = Math.max(m.t, t); kommen(m); const D = 5 + r() * 5, L = [[0, "s0"]]; da.push([m.t, m.t + D]); for (let q = .4; q < D - 1;) { L.push([q, "x1"]); q += .5 + r() * .5; L.push([q, "s3"]); q += .4 + r() * .7; } bleibe(m, L, D); gehen(m); M.push(...(M.includes(m) ? [] : [m])); }); da.sort((a, b) => a[0] - b[0]);
    for (let i = 0; i < (A.cm > 40 ? 2 : 1); i++) { const m = W.vogel(S.id + "-jung", "", d, S.id, r()); if (!m) break; m.last = .5; m.jung = true; m.nur = "k"; const E = [[0, 0, "x7"]], g = misch(.80, 1, gross), weit = misch(.74, .97, gross), ox = i ? .10 : 0, oy = A.cm > 40 ? (i ? .17 : -.24) : .10 * (1 - gross), q = W.wurf(S.id, ms, "jung", i); let t = 1 + q() * 6; const futter = [...da];
      while (t < dauer - 8) { const f = futter[0]; if (f && f[0] - t < 3) { futter.shift(); if (f[1] < t) continue; t = Math.max(t, f[0] - 2.5); E.push([t, Math.min(1, weit + .12), "x6"]); while (t < f[1]) { t += .22 + q() * .3; E.push([t, Math.min(1, weit + .12), "x7"]); t += .14 + q() * .2; E.push([t, Math.min(1, weit + .12), "x6"]); } E.push([t + .3, weit, "x7"]); t += 2 + q() * 4; continue; }
        const lang = misch(7, 32, gross) * (.6 + q()), bis = Math.min(t + lang, dauer - 6, f ? f[0] - 2.6 : 1e9); E.push([t, weit * (.75 + q() * .25), "x7"]); if (q() < misch(.15, .5, gross)) { let u = t + 1 + q() * 3; for (let n = 0; n < 5 && u < bis - 1; n++) { E.push([u, weit, "x6"]); u += .2 + q() * .2; E.push([u, weit, "x7"]); u += .25 + q() * .6; } } t = Math.max(bis, t + 1.2); E.sort((a, b) => a[0] - b[0]);
        if (q() < misch(.8, .22, gross)) { E.push([t, 0, "x7"]); t += misch(12, 4, gross) * (.5 + q()); if (futter[0] && futter[0][0] > bis - 1) t = Math.min(t, Math.max(bis + 1, futter[0][0] - 2.6)); } else t += .6; }
      E.push([dauer - 3, 0, "x7"]); guckt(m, E.sort((a, b) => a[0] - b[0]), A.kopf.j, dauer, ox, oy, g); M.push(m); }
    return M;
  }
  /* flügge: Die Jungen sitzen auf dem Ast am Baum, die Eltern landen daneben und füttern. Gegen Ende ist nur noch eines da und klettert auch am Stamm */
  if (r() > .88 || !S.ast.length) return null; if (S.tag > 6 && r() < .4) { const m = W.vogel(S.id + "-jung", "", d, S.id, r()); if (!m) return null; m.last = .6; const l = W.klettert(r, m, an(1.7), dauer, 3); return l && [l]; }
  const R = .52, auf = x => { const X = S.x - x * S.k; let i = 1; while (i < S.ast.length - 1 && S.ast[i][0] > X) i++; const [a, b] = [S.ast[i - 1], S.ast[i]], t = klemm((X - a[0]) / (b[0] - a[0])); return { x: X, y: misch(a[1], b[1], t) + 1.3 * S.c * gr }; }, Q = x => ({ art: "k", m: () => s, p: () => auf(x) }), sitzt = (m, L, D, x, re) => { const p = W.posen(m, L.sort((a, b) => a[0] - b[0]), .8); W.stueck(m, D, u => ({ ...auf(x), rot: R, ...p(u, re), re, s, sitzt: true, ast: true })); }, falte = (m, zu, x) => W.falte(m, zu, () => ({ ...auf(x), rot: R, s, sitzt: true, ast: true }));
  const O = A.cm > 40 ? [.66] : S.tag > 5 ? [.58] : [.74, .52], E = A.cm > 40 ? 1.08 : O[0] + .22, da = []; for (const m of V) m.last = .4;
  zeiten.forEach((t, i) => { const m = V[i % V.length]; if (!m || t < 14) return; m.t = Math.max(m.t, t); const o = auf(E); m.re = true; W.flug(m, { x: -70, y: o.y - 40 - r() * 80 }, Q(E).p, { s0: s * .85, s1: s, an: true, zuMitte: true, hoch: 12 }); falte(m, false, E); const D = 4 + r() * 4, L = [[0, "s0"]]; da.push([m.t, m.t + D]); for (let q = .5; q < D - 1;) { L.push([q, "x1"]); q += .4 + r() * .4; L.push([q, "s0"]); q += .5 + r() * .7; } L.push([D - .4, "s0"]); sitzt(m, L, D, E, true); falte(m, true, E); W.flug(m, Q(E).p, { x: st.breit * (.1 + r() * .2), y: -60 }, { s0: s, s1: s * .8, ab: true, vonMitte: true }); if (!M.includes(m)) M.push(m); }); da.sort((a, b) => a[0] - b[0]);
  O.forEach((x, i) => { const m = W.vogel(S.id + "-jung", "", d, S.id, r()); if (!m) return; m.last = .6; m.jung = true; m.nur = "k"; m.t = .5 + i * 2.2 + r(); m.re = false; const o = auf(x); W.flug(m, { x: st.breit + 60, y: o.y - 60 - r() * 60 }, Q(x).p, { s0: s * .9, s1: s, an: true, zuMitte: true }); falte(m, false, x); const D = dauer - m.t - 6, L = [[0, "s0"]]; let t = .8; while (t < D - 3) { const f = da.find(f => f[1] > m.t + t), v = f ? f[0] - m.t - 2 : 1e9; if (v <= t && f) { const e = f[1] - m.t; if (!i || r() < .4) while (t < e) { L.push([t, "x5"]); t += .3 + r() * .4; L.push([t, "s0"]); t += .15 + r() * .2; } else t = e; t += .5; continue; } L.push([t, pech(["s1", "s2", "s3", "s4", "s0"])]); t += 1.2 + r() * 3; if (t > v) t = v; else { L.push([t, "s0"]); t += .6 + r() * 2.4; } } L.push([D - .4, "s0"]); sitzt(m, L, D, x, false); falte(m, true, x); W.flug(m, Q(x).p, { x: -80, y: o.y - 120 }, { s0: s, s1: s * .8, ab: true, vonMitte: true }); M.push(m); });
  return M;
}
/* Wo ein Vogel zu sehen ist, der aus dem Loch schaut: rechts verschwindet er im Dunkeln, unten hinter der Kante */
function oeffnung(c, l) {
  c.beginPath(); if (l.rein) { const g = l.h * 30; c.moveTo(l.x, l.y - g); c.lineTo(l.x, l.y - l.h * .48); c.ellipse(l.x, l.y, l.w * .48, l.h * .48, 0, -Math.PI / 2, Math.PI / 2); c.lineTo(l.x, l.y + g); c.lineTo(l.x - g, l.y + g); c.lineTo(l.x - g, l.y - g); c.closePath(); return; }   // schlüpft gerade hinein oder heraus
  c.moveTo(l.x - l.w * 2.6, l.y - l.h * 1.1); c.lineTo(l.x, l.y - l.h * 1.1); c.lineTo(l.x, l.y - l.h * .46); c.ellipse(l.x, l.y, l.w * .48, l.h * .48, 0, -Math.PI / 2, Math.PI / 2); c.ellipse(l.x, l.y, l.w * .48, l.h * .48, 0, Math.PI / 2, Math.PI * .86); c.lineTo(l.x - l.w * .44, Math.min(l.kinn, l.y + l.h * .42)); c.lineTo(l.x - l.w * 2.6, Math.min(l.kinn, l.y + l.h * .42)); c.closePath();
}
/* Schatten der Höhle auf dem Vogel */
function dunkel(c, l) {
  if (l.rein) return;
  c.save(); c.beginPath(); c.ellipse(l.x, l.y, l.w * .48, l.h * .48, 0, 0, TAU); c.clip(); const G = c.createLinearGradient(l.x - l.w * .5, 0, l.x + l.w * .5, 0), t = misch(.6, 0, weich(0, .8, l.a)); G.addColorStop(0, `rgba(10,7,5,${t})`); G.addColorStop(.42, `rgba(10,7,5,${t})`); G.addColorStop(1, "rgba(10,7,5,.88)"); c.fillStyle = G; c.fillRect(l.x - l.w, l.y - l.h, l.w * 2, l.h * 2);
  const y0 = Math.max(l.y + l.h * .10, (l.kinn ?? l.y) - l.h * .02), y1 = y0 + l.h * .30, U = c.createLinearGradient(0, y0, 0, y1); U.addColorStop(0, "rgba(10,7,5,0)"); U.addColorStop(.45, "rgba(10,7,5,.62)"); U.addColorStop(1, "rgba(10,7,5,.92)"); c.fillStyle = U; c.fillRect(l.x - l.w, y0, l.w * 2, l.h); c.restore();   // Hals und Brust stecken schon im Stamm
}
function imLoch(c, l, zeichne) { c.save(); oeffnung(c, l); c.clip(); zeichne(); c.restore(); dunkel(c, l); }
/* Späne fliegen beim Hacken */
function spaene(c, e, u, st) { const r = wurf(e.a), li = st.h.licht; c.fillStyle = `rgb(${[236, 208, 160].map((v, i) => Math.round(v * (li[i] * .85 + .12)))})`; for (let i = 0; i < 3; i++) { const vx = -(8 + r() * 34) * e.k / 150, vy = -(4 + r() * 22) * e.k / 150, y = vy * u + 150 * e.k / 150 * u * u; c.globalAlpha = klemm((e.d - u) * 3); c.save(); c.translate(e.x + vx * u, e.y + y); c.rotate(u * 9 * (r() - .5) + r() * 3); c.fillRect(-e.k * .009, -e.k * .004, e.k * .018, e.k * .008); c.restore(); } c.globalAlpha = 1; }

/* ---------- Heranzoomen ---------- */
/* Was nah.js zum Stamm hinter dem Vogel wissen muss, alles in cm vom Fuß des Vogels aus: Ränder (kante: d cm unter dem Fuß, v 0 links, 1 rechts), Baumart, Löcher (in Seitenkoordinaten) und bei einem Kopf im Loch dessen Mitte */
function nah(st, z, s0) {
  if (!st?.wald) return null; const S = lage(st), h = (S.y - z.y) / S.k, l = S.rand(h), r = S.rand(h, 1); const nahe = 4 + S.k * .05; if (!z.ast && (z.x < l - nahe || z.x > r + nahe)) return null;   /* sonst klettert er an der Kiefer daneben */   return { baum: S.baum, links: (l - z.x) / s0, rechts: (r - z.x) / s0, L: S.L, kante: (d, v) => (S.rand((S.y - z.y - d * s0) / S.k, v) - z.x) / s0, innen: z.loch && { dx: (z.loch.x - z.x) / s0, dy: (z.loch.y - z.y) / s0 } };
}
return { ART, plan, stand, lage, bilder, nahBild, male, loch, plaetze, besitzer, besuch, imLoch, oeffnung, dunkel, spaene, nah };
})();
