/* Fische und Tiere am Grund im Fluss der Startseite: wer wann kommt, wie es schwimmt und wieder geht. Lädt szene-fluss.js erst, wenn der Fluss steht.
   Zeichnen: wasser3d-becken.js, Arten mit Monat und Tageszeit: fluss-wassertiere.js. Maße wie im gerechneten Bild (SzGrund.fluss): x in Metern ab Bildmitte, y ab Wasserlinie, D Entfernung (Scheibe 3 m).
   Schwimmer kommen rechts unter dem Ufer hervor oder tauchen aus der trüben Tiefe auf und gehen auch so, nie plötzlich. Was im gerechneten Bild davor steht, deckt sie ab. Die Bucht links bleibt frei (Larven, Laich, Molche).
   Damit nichts ruckelt: höchstens drei zugleich, ein Schwarm zählt zwei, auf langsamen Geräten nur einer */
window.SzFlussFische = gl => {
"use strict";
const B = Wasser3D.becken(gl), { min, max, sin, cos, atan2, hypot, PI, exp } = Math, z = Math.random, mi = (a, b, k = z()) => a + (b - a) * k, kl = (x, a = 0, b = 1) => min(b, max(a, x)), gl_ = (a, b, x) => { x = kl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
let S = null, T = [], uhr = null, naechst = 2.5, grundAb = 6, geladen = new Set(), holt = null, zuletzt = "";
const an = (T, Y) => { let i = 1; while (i < T.length - 1 && T[i][0] < Y) i++; return mi(T[i - 1][1], T[i][1], kl((Y - T[i - 1][0]) / (T[i][0] - T[i - 1][0]))); };
/* Ort am Grund: t 0 linkes Ufer, 1 rechtes. Tiefe wie boden() in tools/fluss/szene.py */
const xAn = (t, D) => { const K = S.K, l = an(K.L, D), r = an(K.R, D); return (l + (r - l) * t - .5) * K.W / K.f * D; }, tAn = (x, D) => { const K = S.K, l = an(K.L, D), r = an(K.R, D); return (x * K.f / D / K.W + .5 - l) / (r - l); };
const tiefe = (x, D) => { const t = tAn(x, D); return (.15 * gl_(0, .1, t) - .085 * gl_(.17, .29, t) + .39 * gl_(.33, .62, t)) * (1 - gl_(.9, 1, t)); };
/* tiefster Punkt, der noch gut zu sehen ist */ const unten = () => S.unten;
const hoch = (x, D, h) => max(-tiefe(x, D) + h, -unten() + h * .7);
const rechts = h => { const D = mi(2.95, 3.3), x = xAn(1.12, D); return { x, D, y: -.24 - h * .3 }; }, fern = () => { const D = 4.9, x = xAn(mi(.42, .72), D); return { x, D, y: -.34 }; }, kolk = (h, vorn) => { const D = vorn ? mi(2.9, 3.15) : mi(2.95, 3.6), x = xAn(mi(.5, .82), D); return { x, D, y: min(-.09, hoch(x, D, h)) }; }, mitte = h => { const D = mi(3, 3.4), x = xAn(mi(.36, .5), D); return { x, D, y: min(-.08, hoch(x, D, h)) }; };
const px = id => Wasser3D.ARTEN[id].laenge * S.K.f / 3 * S.k * S.q;
const TEMPO = { bachforelle: .30, aesche: .27, elritze: .17 };
function kommt(art, platz, zahl) {
  const h = art === "elritze" ? mi(.20, .30) : mi(.15, .25), rein = z() < .6 ? rechts(h) : fern(), raus = rein.D > 4 || z() < .45 ? rechts(h) : fern(), steht = art !== "elritze" && (platz === "unterstand" || z() < .55), wege = art === "elritze" ? [kolk(h), mitte(h), kolk(h), raus] : steht ? [{ ...kolk(h, true), halt: mi(22, 60) }, ...(z() < .5 ? [{ ...kolk(h, true), halt: mi(12, 30) }] : []), raus] : [kolk(h), ...(z() < .6 ? [mitte(h), ...(raus.D < 4 ? [kolk(h)] : [])] : []), raus], n = art === "elritze" ? (S.schmal ? 5 : zahl) : 1;
  const g = { art, n, zaehlt: n > 1 ? 2 : 1, F: [] }; for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt(i / n) * .24, v = [cos(a) * r, sin(a * 1.7) * r * .32, sin(a) * r * .8], t = B.neu(art, px(art), { saat: 1 + Math.floor(z() * 900), boden: (x, y) => -tiefe(x, 3 - y) }); t.boden = (x, y) => -tiefe(x, 3 - y); const f = { t, i, v, o: { x: rein.x + v[0], y: rein.y + v[1], D: rein.D + v[2] }, W: wege.map(w => ({ ...w })), v0: TEMPO[art] * mi(.9, 1.1), v1: 0, b: 0 }; f.b = blickZu(f, wege[0]); g.F.push(f); }
  T.push(g);
}
const blickZu = (f, w) => atan2(w.D + f.v[2] - f.o.D, w.x + f.v[0] - f.o.x), wink = a => atan2(sin(a), cos(a));
function schwimm(f, dt) {
  const w = f.W[0], o = f.o; if (!w) return; const dx = w.x + f.v[0] - o.x, dD = w.D + f.v[2] - o.D, d = hypot(dx, dD), steht = w.halt !== undefined && (w.da || d < .10); let ziel, soll;
  if (steht) { w.da ??= S.t + w.halt; w.links ??= cos(f.b) < 0; ziel = w.links ? PI - .5 : .5; soll = 0; const wo = [sin(S.t * .37 + f.i) * .03, sin(S.t * .29 + 2) * .02]; o.x += (w.x + wo[0] - o.x) * min(1, dt * .7); o.D += (w.D + wo[1] - o.D) * min(1, dt * .7); if (S.t > w.da) f.W.shift(); }
  else { ziel = blickZu(f, w); soll = f.v0 * (w.halt !== undefined ? kl(d / .35, .35, 1) : 1) * (1 + .22 * sin(S.t * .8 + f.i * 1.9)); if (f.i) ziel += sin(S.t * 1.7 + f.i * 2.3) * .22; if (d < (f.W.length > 1 ? .16 : .12) && w.halt === undefined) f.W.shift(); }
  const dr = wink(ziel - f.b); f.dr = (f.dr || 0) + (kl(dr * 1.8, -1.5, 1.5) - (f.dr || 0)) * min(1, dt * 5); f.b += f.dr * dt; f.v1 += (soll * (.45 + .55 * kl(cos(dr))) - f.v1) * min(1, dt * 1.6); o.x += cos(f.b) * f.v1 * dt; o.D += sin(f.b) * f.v1 * dt; const yz = min(-.07, max(w.y + f.v[1], -tiefe(o.x, o.D) + .05)); o.y += kl(yz - o.y, -.12, .12) * min(1, dt * 1.1);
  f.t.stelle([o.x, o.y + sin(S.t * .9 + f.i) * .004, 3 - o.D], f.b, S.t);
}
/* Groppe, Edelkrebs, Köcherfliegenlarve: leben eine Weile an ihrem Platz und verschwinden sacht zwischen den Steinen */
function amGrund(art, platz) {
  const D = 2.95, t0 = platz === "unterstand" ? mi(.62, .78) : mi(.52, .74), x = xAn(t0, D), b = X => max(-tiefe(X, D), -unten() * .92), r = art === "groppe" ? .16 : art === "edelkrebs" ? .12 : .04, t = B.neu(art, px(art), { saat: 1 + Math.floor(z() * 900), boden: b, platz: [x, b(x), 0], raum: { x: [x - r, x + r], z: [-.05, .05] } }); T.push({ art, n: 1, zaehlt: 1, grund: true, ab: S.t, bis: S.t + mi(90, 240), F: [{ t, o: { x, y: b(x), D } }] });
}
function hole(L) { const fehlt = L.filter(a => !geladen.has(a)); if (!fehlt.length) return true; holt ||= B.lade(fehlt.map(a => [a, px(a)]), "js/").then(() => fehlt.forEach(a => geladen.add(a)), () => {}).finally(() => holt = null); return false; }
let geplant = null, grundPlan = null;
function ziehen(plaetze) { const w = FlussTiere.waehle(S.monat, S.tageszeit, { plaetze, ohne: [zuletzt, ...T.map(g => g.art)] }) || FlussTiere.waehle(S.monat, S.tageszeit, { plaetze, ohne: T.map(g => g.art) }); return w && { art: w[0], platz: w[2], zahl: w[3].zahl }; }
const SCHWIMMT = ["bachforelle", "aesche", "elritze"];
function regie() {
  const voll = T.reduce((s, g) => s + g.zaehlt, 0), platz = S.hoechst - voll;
  if (S.t > naechst && platz > 0) { geplant ||= ziehen(["kolk", "unterstand"]); if (geplant && !SCHWIMMT.includes(geplant.art)) { grundPlan ||= geplant; geplant = null; } else if (geplant && hole([geplant.art])) { kommt(geplant.art, geplant.platz, geplant.zahl); zuletzt = geplant.art; geplant = null; naechst = S.t + mi(18, 55) / S.oft; } else if (!geplant) naechst = S.t + 20; }
  if (S.t > grundAb && platz > 0 && !T.some(g => g.grund)) { grundPlan ||= ziehen(["grund"]); if (grundPlan && hole([grundPlan.art])) { amGrund(grundPlan.art, grundPlan.platz); grundPlan = null; grundAb = S.t + mi(240, 420) / S.oft; } else if (!grundPlan) grundAb = S.t + 60; }
}
/* st und Licht nach jedem neuen Bild der Landschaft */
function lage(st, licht, texturen) {
  const P = st.fluss, K = P.K, v = Szene.viel(), h = st.h, wl = P.y0 + K.wl * P.k, yb = st.held ? st.held + (P.aus[0] + st.hoch - 6 - st.held) * .45 : st.hoch; const neu = !S || S.K !== K || S.k !== P.k;
  S = { ...(S || { t: 0, q: 1 }), K, k: P.k, P, licht, tx: texturen, breit: st.breit, schmal: st.breit < 700, unten: (yb - wl) / (K.m * P.k), aus: st.held ? [st.held + P.aus[0], st.hoch - 6] : null, monat: st.d.getMonth() + 1, tageszeit: h.nacht > .6 ? "nacht" : h.tief > .45 ? "daemm" : "tag", oft: v.oft, hoechst: v.menge < 3 ? 1 : v.menge > 3 ? 3 : 2 };
  if (neu) leer();
}
const leer = () => { T.forEach(g => g.F.forEach(f => f.t.weg())); T = []; };
/* je Bild nach dem Wasser. q: Gerätepunkte je CSS-Punkt der Leinwand, oben: ihr oberer Rand, zeit in s, T0: Uhr des Wassers */
function male(zeit, q, oben, T0, bewegt, lahm) {
  if (!S) return; S.q = q; const dt = uhr === null ? 0 : kl(zeit - uhr, 0, .12); uhr = zeit; if (lahm > 1) S.hoechst = min(S.hoechst, 1);
  if (bewegt) { S.t += dt; regie(); for (const g of T) { if (g.grund) { const l = g.F[0].t.leben; for (let r = dt; r > 1e-5; r -= .02) l.schritt(min(r, .02)); g.weg = S.t > g.bis; } else { for (const f of g.F) schwimm(f, dt); g.weg = g.F.every(f => !f.W.length); } } const w = T.filter(g => g.weg); if (w.length) { w.forEach(g => g.F.forEach(f => f.t.weg())); T = T.filter(g => !g.weg); } }
  else if (!T.length && hole(["bachforelle"])) { const w = { ...kolk(.15, true), halt: 1e9 }; w.x = xAn(.64, w.D); kommt("bachforelle", "kolk", 1); const f = T[0].F[0]; Object.assign(f, { W: [w], o: { ...w }, b: .5 }); for (let i = 0; i < 30; i++) { S.t += .03; schwimm(f, .03); } }
  const { K, P, k, licht: L } = S, sk = sin(.16), alle = []; for (const g of T) for (const f of g.F) alle.push([g, f]); if (!alle.length) return; alle.sort((a, b) => b[1].o.D - a[1].o.D);
  const gruppen = []; for (const [g, f] of alle) { const l = gruppen.at(-1); if (l && l.g === g && Math.abs(l.D - f.o.D) < .12) l.F.push(f); else gruppen.push({ g, D: f.o.D, F: [f] }); }
  for (const { g, D, F } of gruppen) {
    const m = K.f / D * k * q, fernD = gl_(3.9, 4.75, D), an = g.grund ? min(1, (S.t - g.ab) / 4, (g.bis - S.t) / 4) : 1;
    B.male(F.map(f => f.t), { null: [(P.x0 + K.W / 2 * k) * q, (P.y0 + (K.yh + K.f * K.auge / D) * k - oben) * q + (D - 3) * sk * m], mass: m, himmel: L.himmel.map(v => v * (g.grund ? 1.1 : 1.4)), sonne: L.sonne.map(v => v * (g.grund ? .9 : 1.15)), linie: (P.y0 + K.wl * k - oben) * q + 2, wellen: S.tx.wellen, zeit: T0, netz: .4, wasser: L.wasser, dunst: kl(1 - exp(-max(.05, D - 2.7) * .26) + .45 * fernD), deck: an * (1 - fernD), lage: S.tx.lage, ort: [(P.x0 * q), (P.y0 - oben) * q, 1 / (K.W * k * q), 1 / (K.H * k * q)], D: D - .55, aus: S.aus && S.aus.map(y => (y - oben) * q) });
  }
}
/* wo die Tiere gerade sind, in CSS-Punkten der Seite */
const orte = () => S ? T.flatMap(g => g.F.map(f => { const m = S.K.f / f.o.D * S.k, [X, Y] = g.grund ? f.t.leben.S.p : [f.o.x, f.o.y]; return { art: g.art, x: S.P.x0 + S.K.W / 2 * S.k + X * m, y: S.P.y0 + (S.K.yh + S.K.f * S.K.auge / f.o.D) * S.k - Y * m, b: f.t.laenge * m }; })) : [];
return { lage, male, orte, ruf(art, platz = "kolk", zahl = 7) { if (!hole([art])) return false; SCHWIMMT.includes(art) ? kommt(art, platz, zahl) : amGrund(art, platz); return true; }, weg() { leer(); B.weg(); S = null; } };
};
