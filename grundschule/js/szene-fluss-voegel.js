/* Vögel am Fluss der Startseite: wer wohin gehört, wo sie schwimmen, waten und sitzen. Ablauf und Zeichnen stehen in szene-voegel.js, das diese Datei am Fluss
   statt der gewöhnlichen Kanäle fragt. Plätze in Metern: szene-fluss-orte.js. Maß 1 heißt wie überall 127 Bildpunkte je Meter.
   Platzarten: stein, ansitz (toter Ast), weide (Büsche und Kronen), wurzel, steilwand, kies, flach, hinten, schwimm, luft */
window.SzFlussVoegel = (() => {
"use strict";
const { klemm } = Szene, O = () => window.SzFlussOrte, zw = (r, a, b) => a + (b - a) * r();
/* Bis die Daten fl tragen: [wie gern 0 bis 3, Platzarten] */
const ARTEN = Object.fromEntries("eisvogel 3 ansitz|wasseramsel 3 stein|gebirgsstelze 3 stein kies|bachstelze 2 stein kies|flussuferlaeufer 2 kies stein|flussregenpfeifer 2 kies|gaensesaeger 2.4 schwimm|stockente 2.4 schwimm|krickente .8 schwimm|teichhuhn .8 schwimm|zwergtaucher 1.2 schwimm|graureiher 2.4 hinten luft|silberreiher .8 hinten luft|schwarzstorch .8 hinten luft|rabenkraehe .4 kies luft|uferschwalbe 2 luft|rauchschwalbe 1.6 luft|mehlschwalbe 1 luft|rotmilan 1.4 luft|schwarzmilan 1.4 luft|maeusebussard 1.2 luft|fischadler .8 luft|kormoran 1 luft|zaunkoenig 2 ansitz wurzel|rotkehlchen 1.4 ansitz wurzel weide|nachtigall 1.4 weide|pirol 1 weide|blaumeise 1.6 weide|schwanzmeise 1.4 weide|erlenzeisig 1.8 weide|stieglitz 1 weide|zilpzalp 2 weide|moenchsgrasmuecke 1.6 weide|beutelmeise .8 weide|singdrossel 1 weide|kuckuck .8 weide".split("|").map(z => { const [i, g, ...o] = z.split(" "); return [i, [+g, o]]; }));
const FACH = { z: /stein/, p: /ansitz|wurzel/, q: /weide/, b: /kies/, u: /hinten/, w: /schwimm/, l: /luft/ };
/* Ob eine Art zu einem Kanalort passt. t: auf den Kacheln der Seite singen dieselben, die sonst in den Büschen sitzen */
const hier = (id, ort, fl, f) => !!fl && (ort === "t" ? /weide|ansitz/.test(fl) && !!f.s0 && id !== "eisvogel" : !!FACH[ort]?.test(fl)) && (ort === "w" ? !!f.w0 : ort === "l" ? !!f.f0 : !!f.s0);

/* ---------- Maß und Wasser ---------- */
let grund = 0;   // Höhe des Bodens in Metern, solange ein Weg über Kies geplant wird
const mass = (st, y) => { const F = st.fluss; return klemm((y - F.horizont) / Math.max(.05, F.K.auge - grund), 24, F.scheibe) / 127; };
const mit = (z, f) => { grund = z; try { return f(); } finally { grund = 0; } };
/* Schwimmen: Streifen zwischen Horizont (0) und Wasserlinie (1), etwa 3,7 bis 4,4 m weg. Dort liegt kein Stein, und die Leiste mit den Schnellzugriffen steht darüber */
const zone = [.69, .80], gasse = st => [st.fluss.ort(.385, 4).x, st.fluss.ort(.84, 4).x];

/* ---------- Sitzplätze ---------- */
const ORT = { z: ["stein"], p: ["ansitz", "wurzel"], q: ["weide"] };
const zu = st => [...document.querySelectorAll(".st-akt,.st-app,.stw,.st-such")].filter(e => e.offsetWidth).map(e => { const b = e.getBoundingClientRect(), w = st.held ? scrollY : 0; return [b.left - 8, b.right + 8, b.top + w - 4, b.bottom + w + 34]; });
function plaetze(st, ort) {
  const U = zu(st), frei = s => !U.some(b => s.x > b[0] && s.x < b[1] && s.y > b[2] && s.y < b[3]);
  const L = (ORT[ort] || []).flatMap(a => O()?.sitze(st, a).filter(s => a !== "weide" || s.y > 40 && s.Y < 16).filter(frei).map(s => ({ ...s, sorte: a })) || []);
  return L.map(s => ({ art: ort === "q" ? "a" : "z", sorte: s.sorte, Y: s.Y, tief: st.fluss.ort(0, s.Y).y - s.y, m: () => s.m / 127, p: () => ({ x: s.x, y: s.y }) }));
}

/* ---------- Auftritte ---------- */
/* Welcher Kanal am Fluss was tut */
const KANAL = {
  w1: "w", w2: null, w3: null, w4: null, w5: null, p: "p", u: "u", b: "b", b2: "b", v: "z", z: "z", q: "q", s1: "t", s3: "q", s4: "z", s5: "t", l: "l", l2: "l", l3: "l"
};
function besuch(W, st, r, ms, k, n) {
  const o = KANAL[k.n]; if (!o || !O()?.sitze) return null; if (o === "l") return W.luft(r, ms, k, n); if (o === "t") return st.held && k.n !== "s1" ? null : W.singvogel(r, ms, k);
  const id = W.waehle(r, ms, o, { w: 5, p: 4, z: 5, q: 6, b: 4, f: 4, u: 3 }[o]); if (!id) return null;
  if (o === "w") return W.wasser(r, id, ms, k.d - 40, k); if (o === "u") return reiher(W, st, r, id, ms, k.d); if (o === "b" || o === "f") return waten(W, st, r, id, ms, k.d, o === "f"); return W.sitzbesuch(r, id, o, ms, k.d, k);
}
/* Wer am Wasser entlangläuft: auf der Kiesbank links hinten oder vorn durchs flache Wasser der Bucht */
const WEGE = { kies: { Y: 10.6, u: [.225, .29] }, flach: { Y: 4.75, u: [.245, .285] } };
function waten(W, st, r, id, ms, dauer, flach) {
  const G = flach ? WEGE.flach : WEGE.kies, z0 = flach ? 0 : O().boden(st, .25, G.Y), d = new Date(ms), n = W.ART[id].t && r() < .35 ? 2 : 1, kl = W.paarung(r, id, n), re = r() < .3, M = [];
  return mit(z0, () => { kl.forEach((f, i) => {
    const q = W.wurf(id, ms, i, "fluss"), m = W.vogel(id, f, d, id, q()); if (!m) return; m.t = 2 + i * 1.5; m.nur = "s"; m.Y = G.Y + i * .25; m.eilig = 1.1;
    const ort = u => { const p = flach ? O().wasser(st, u, m.Y) : O().punkt(st, u, m.Y); return { x: p.x, y: flach ? p.y : st.fluss.ort(u, m.Y, z0).y }; }, u0 = () => zw(q, ...G.u); let z = ort(u0()); Object.assign(m, z); m.s = mass(st, z.y); m.re = re; m.wat = flach;
    if (!W.flug(m, W.rand(q, re, st.wl * .45, st.wl * .68), z, { s0: m.s * .85, s1: m.s, an: true, zuMitte: true })) return; W.falte(m, false, W.amBoden(m, flach)); const ende = dauer * zw(q, .82, .88);
    while (m.t < ende) { W.stehe(m, q, Math.min(zw(q, 4, 14), ende - m.t + 1), ms, flach); if (m.t < ende - 8) { const p = ort(u0()), a = m.S.length; W.gehe(m, q, p.x, m.y, !!m.b.F.x0); if (flach) for (const S of m.S.slice(a)) { const f = S.z; S.z = u => { const l = f(u); return { ...l, boden: false, wat: 1.6 * m.s }; }; } } }
    W.wende(m, !re, W.amBoden(m, flach)); W.falte(m, true, W.amBoden(m, flach)); W.flug(m, { x: m.x, y: m.y }, W.rand(q, re, st.wl * .4, st.wl * .6), { s0: m.s, s1: m.s * .8, ab: true, vonMitte: true }); M.push(m);
  }); return M; });
}
/* Reiher und Schwarzstorch stehen im flachen Wasser der Bucht, ganz nah */
function reiher(W, st, r, id, ms, dauer) {
  const Y = 4.3, d = new Date(ms), m = W.vogel(id, "", d, id, r()); if (!m) return null; const ort = u => O().wasser(st, u, Y), tief = 9; let u = zw(r, .235, .26), p = ort(u); m.t = zw(r, 0, 15); m.Y = Y; m.x = p.x; m.y = p.y; m.s = mass(st, p.y); m.re = true; m.wat = true;
  if (!W.flug(m, W.rand(r, r() < .5, st.wl * .25, st.wl * .45), { x: p.x, y: p.y + tief * m.s }, { s0: m.s * .8, s1: m.s, an: true, zuMitte: true })) return null; W.ringe(m, m.t, p.x, p.y, .7, 3); W.falte(m, false, W.amBoden(m, true)); const ende = dauer * zw(r, .8, .88);
  while (m.t < ende) { W.stehe(m, r, Math.min(zw(r, 14, 40), ende - m.t + 1), ms, true); if (m.t < ende - 30 && r() < .7) { u = zw(r, .23, .27); const x = ort(u).x, a = m.S.length; W.ringe(m, m.t + .6, m.x, m.y, .4); W.gehe(m, r, x, m.y, true); for (const S of m.S.slice(a)) { const f = S.z; S.z = q => ({ ...f(q), boden: false, wat: tief * m.s }); } } }
  W.falte(m, true, W.amBoden(m, true)); W.flug(m, { x: m.x, y: m.y + tief * m.s }, W.rand(r, !m.re, st.wl * .2, st.wl * .4), { s0: m.s, s1: m.s * .75, ab: true, vonMitte: true }); return [m];
}
/* Wasseramsel: knickst auf dem Stein, taucht daneben ein, sucht am Grund und kommt mit Ringen wieder herauf */
function wasseramsel(W, st, m, r, ende, P, ms) {
  const o = P.p(), s = P.m(), y = o.y + P.tief;
  while (m.t < ende) {
    W.sitz(m, r, Math.min(zw(r, 12, 34), Math.max(1, ende - m.t)), P, ms); if (m.t > ende - 20) continue; const re = m.re, dir = re ? 1 : -1, x = o.x + dir * zw(r, 40, 52) * s, H = 16 * s, F = m.b.F, bild = F.f2 ? "f2" : "s0";
    W.falte(m, true, W.amPlatz(m, P)); W.spritz(m, m.t + .42, x, y, .6); W.stueck(m, .5, u => { const q = u / .5; return { x: o.x + (x - o.x) * q, y: o.y - W.mitte(m, s) + (y - o.y) * q * q - Math.sin(q * Math.PI) * 8 * s, fr: bild, re, rot: .5 * q, s, luft: true, nass: true, ganz: true, linie: y, unter: H * klemm((q - .8) * 5) }; }); W.stueck(m, zw(r, 5, 11), () => null);
    const X = x + dir * zw(r, 4, 16) * s; if (F.w0) { W.ringe(m, m.t, X, y, .6, 3); m.x = X; m.y = y; m.s = s; W.stueck(m, zw(r, 1.6, 3.2), u => ({ x: X, y: y + Math.sin(u * 3) * .8, fr: "w0", re: !re, s, nass: true, sink: H * (1 - klemm(u / .4)) })); }
    W.spritz(m, m.t, X, y, .5); m.re = !re; W.flug(m, { x: X, y }, P.p, { s0: s, s1: s, an: true, ab: true, zuMitte: true, v: 130 }); W.falte(m, false, W.amPlatz(m, P));
  }
}
/* Gras, Steine und Pflanzen, die näher sind als der Vogel, liegen davor */
function davor(c, st, h, m, z) { if (h) O().davor(c, st, m.Y || st.fluss.K.f * st.fluss.K.auge * st.fluss.k / Math.max(4, z.y - st.fluss.horizont), h.x0 - 2, h.y0 - 2, h.x1 + 2, h.y1 + 2); }
return { ARTEN, hier, mass, gasse, zone, plaetze, besuch, wasseramsel, davor };
})();
