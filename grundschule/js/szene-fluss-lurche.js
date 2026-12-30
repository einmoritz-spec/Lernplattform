/* Lurche im Fluss der Startseite: Feuersalamander, Frösche und Bergmolch mit Laich, Larven und Quappen. Lädt szene-fluss.js erst, wenn der Fluss steht.
   Zeichnen: lurch3d-becken.js, Arten mit Monat und Tageszeit: fluss-lurche.js. Zugleich höchstens ein Tier am Ufer und eine Art in der ruhigen Bucht links.
   Ufertiere kommen aus den Pflanzen am linken Rand und gehen dorthin zurück. In der Bucht wechselt die Art alle paar Minuten, sacht überblendet.
   PLATZ: Meter ab dem linken Rand des gerechneten Bilds und ab der Wasserlinie, gemessen an der Scheibe. Laich und Ei im Blatt liegen an eigener Stelle */
window.SzFlussLurche = gl => {
"use strict";
const B = Lurch3D.becken(gl), { min, max, PI } = Math, z = Math.random, mi = (a, b) => a + (b - a) * z(), kl = (x, a = 0, b = 1) => min(b, max(a, x));
const PLATZ = {
  breit: { moos: [.52, -.045], ufer: [.60, -.012], stein: [.68, .172], rand: .16, laich: [.80, -.10], bucht: [[.92, -.19], [.80, -.215], [.90, -.27]], weit: .13 },
  tablet: { moos: [.32, -.05], ufer: [.40, -.03], stein: [.46, .172], rand: -.12, laich: [.60, -.10], bucht: [[.72, -.20], [.60, -.20], [.68, -.27]], weit: .11 },
  hoch: { moos: [.23, -.045], ufer: [.28, -.012], stein: [.345, .150], rand: -.12, laich: [.50, -.09], bucht: [[.58, -.19], [.48, -.15], [.54, -.22]], weit: .08 } };
let S = null, land = null, bucht = null, uhr = null, landAb = 5, buchtAb = 1, zuletzt = "", landPlan = null, buchtPlan = null, holt = null; const geladen = new Set();
const hole = a => { if (geladen.has(a)) return true; holt ||= B.lade([a]).then(() => geladen.add(a), () => {}).finally(() => holt = null); return false; };
const ziehen = plaetze => FlussLurche.waehle(S.monat, S.tageszeit, { plaetze, ohne: [zuletzt] }) || FlussLurche.waehle(S.monat, S.tageszeit, { plaetze }), fest = z => z[3].fest;
function ansLand(p) {
  const [art, , wo, w] = p, frosch = /frosch/.test(art), o = wo === "moos" ? S.O.moos : frosch && art !== "jungfrosch" && z() < .5 ? S.O.stein : S.O.ufer, stein = o === S.O.stein, von = stein ? o[0] - .24 : S.O.rand, r = stein ? .05 : min(w.raum[0], S.O.weit), n = S.lahm > 1 ? 1 : w.zahl, T = [];
  for (let i = 0; i < n; i++) { const t = B.neu(art, { saat: 1 + Math.floor(z() * 900), platz: [o[0], o[1], i * .03], raum: { x: [-r, r], z: [-.02, .03] }, blick: mi(-.3, .3) }); t.deckung = 0; t.leben.nach?.((von - o[0]) / t.k, 0); T.push(t); }
  land = { art, T, o, von, w, ab: S.t, bis: S.t + mi(70, 180), ruf: S.t + 9, phase: "da" };
  /* gleich am Rand anfangen: So lange vorspulen, bis das Tier dort steht, dann hineinschicken */ for (const t of T) { for (let i = 0; i < 1500 && t.unterwegs; i++) t.schritt(.05); t.nach(o[0] + mi(-r, r) * .5, 0); }
}
function inBucht(p) {
  const [art, , , w] = p, n = S.lahm > 1 ? Math.ceil(w.zahl / 2) : w.zahl, T = []; for (let i = 0; i < n; i++) { const o = w.fest ? S.O.laich : S.O.bucht[i % 3], r = S.O.weit; T.push(Object.assign(B.neu(art, { nass: true, saat: 1 + Math.floor(z() * 900), platz: [o[0] + (w.fest ? 0 : mi(-.03, .03)), o[1], mi(-.02, .03)], raum: { x: [-r, r], z: [-.04, .05] }, blick: z() < .5 ? mi(-.4, .4) : PI + mi(-.4, .4) }), { deckung: 0 })); if (!w.fest && T[i].laenge < .06) { T[i].k *= 1.5; T[i].laenge *= 1.5; } /* Larven und Quappen etwas größer, sonst sieht man sie kaum */ }
  bucht = { art, T, ab: S.t, bis: S.t + mi(200, 420) / S.oft };
}
function regie() {
  if (!land && S.t > landAb) { landPlan ||= ziehen(["moos", "ufer"]); if (!landPlan) landAb = S.t + 60; else if (hole(landPlan[0])) { zuletzt = landPlan[0]; ansLand(landPlan); landPlan = null; } }
  if (!bucht && S.t > buchtAb) { buchtPlan ||= ziehen(["bucht"]); if (!buchtPlan) buchtAb = S.t + 60; else if (hole(buchtPlan[0])) { zuletzt = buchtPlan[0]; inBucht(buchtPlan); buchtPlan = null; } }
}
function lage(st, licht, texturen) {
  const P = st.fluss, K = P.K, h = st.h, v = Szene.viel(), neu = !S || S.K !== K; S = { ...(S || { t: 0, lahm: 0 }), K, P, O: PLATZ[K.id], licht, tx: texturen, monat: st.d.getMonth() + 1, tageszeit: h.nacht > .6 ? "nacht" : h.tief > .45 ? "daemm" : "tag", oft: v.oft }; if (neu) { land = bucht = null; }
}
function male(zeit, q, oben, T0, bewegt, lahm) {
  if (!S) return; const dt = uhr === null ? 0 : kl(zeit - uhr, 0, .1); uhr = zeit; S.lahm = lahm; if (!bewegt) { if (!bucht) { S.t = max(S.t, 2); regie(); } for (const g of [land, bucht]) if (g && !g.still) { g.still = true; g.T.forEach(t => { for (let i = 0; i < 400 && t.unterwegs; i++) t.schritt(.05); t.deckung = 1; }); } }
  else {
    S.t += dt; regie();
    if (land) { const l = land; for (const t of l.T) { t.schritt(dt); const x = t.ort[0], r = kl((x - l.von) / .07); t.deckung = l.o === S.O.stein ? kl((S.t - l.ab) / .8) * (l.phase === "geht" ? r : 1) : r; } if (l.w.ruft?.includes(S.monat) && S.t > l.ruf && !l.T[0].unterwegs) { l.T[0].tu("rufen"); l.ruf = S.t + mi(7, 18); } if (S.t > l.bis && l.phase === "da") { l.phase = "geht"; l.T.forEach(t => t.nach(l.von, 0)); } if (l.phase === "geht" && (l.T.every(t => !t.unterwegs || t.deckung <= .01) || S.t > l.bis + 60)) { land = null; landAb = S.t + mi(40, 120) / S.oft; } }
    if (bucht) { const b = bucht, d = min(1, (S.t - b.ab) / 3, (b.bis - S.t) / 3); for (const t of b.T) { t.schritt(dt); t.deckung = max(0, d); } if (S.t > b.bis) { bucht = null; buchtAb = S.t + mi(5, 30); } }
  }
  const T = [...(bucht?.T || []), ...(land?.T || [])]; if (!T.length) return; const { K, P, licht: L } = S, k = P.k;
  B.male(T, { null: [P.x0 * q, (P.y0 + K.wl * k - oben) * q], mass: K.m * k * q, himmel: L.himmel, sonne: L.sonne, linie: (P.y0 + K.wl * k - oben) * q + 2, wellen: S.tx.wellen, zeit: T0, netz: .4, wasser: L.wasser, dunst: .16 });
}
const orte = () => S ? [...(bucht?.T || []), ...(land?.T || [])].map(t => { const m = S.K.m * S.P.k, [x, y] = t.ort; return { art: t.id, x: S.P.x0 + x * m, y: S.P.y0 + S.K.wl * S.P.k - y * m, b: t.laenge * m }; }) : [];
/* holt eine Art sofort (Prüfbilder) */ const ruf = art => { const p = FlussLurche.LISTE.find(x => x[0] === art); if (!hole(art)) return false; p[2] === "bucht" ? inBucht(p) : ansLand(p); return true; };
return { lage, male, orte, ruf, weg() { land = bucht = S = null; B.weg(); } };
};
