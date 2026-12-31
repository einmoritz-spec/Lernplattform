/* Zusätzliche Fernbilder für Ufer- und Schwimmvögel, geladen von blatt.js in die Seite. Nur Bilder, die der Eintrag der Art in bilder/voegel/index.json hat:
     x0, x1        Schritte, x2 Schnabel am Boden (alle, die x2, aber kein x4 haben)
     Reiher        x0 ruht mit eingezogenem Hals, x1 lauert, x2 stößt zu, x3 und x4 Schritte
     Dommeln       dazu x5 Pfahlstellung, x6 dieselbe von vorn, x7 und x9 dommeln, x8 schluckt
     y0, y3 bis y5 mit Fisch: quer im Schnabel, Kopf hoch, fast geschluckt, beim Hochkommen aus dem Wasser
     j2            sitzt aufgeplustert auf den Küken
     w0 bis w13    schwimmt: Kopf links, rechts, hoch, schläft, putzt sich, vier Drehungen, Flügelschlagen, aufgeplustert
   Haltungen kommen, wo es sie gibt, aus dem echten Verhalten (Greif3dLeben), eingefroren zur passenden Sekunde. */
"use strict";
window.BlattUfer = ({ Z, P, art, F_, T, neu, gib, AF, gl, G }) => {
  const SK = art.SK, m = (art.mcm || 1) * (art.g || 1), WL = (art.wl || 0) / m, ufer = F_.satz === "ufer", hat = n => !!AF[n], id = art.id || "", q = Z.q, BOX = art.box.map(k => k.map(x => x / m)), hoch = BOX[1][1], lang = BOX[0][1] - BOX[0][0];
  /* Füße einzeln: vor je Fuß in Bauplan-cm, hub angehoben */
  const fuesse = (gier, vor = [0, 0], hub = [0, 0]) => [1, -1].map((s, i) => { const o = q.dreh(q.a(0, 1, 0, gier * G), [SK.FUSS[0] - .5 * s + vor[i], 0, SK.FUSS[2] * s]); return [o[0], hub[i], o[2], gier * G, hub[i] ? .5 : 0, 0]; });
  /* ersetzt ein Bild, das blatt.js schon angelegt hat */
  const setze = (n, H, neig = 6, mehr) => { const i = T.findIndex(t => t.id === n); if (i >= 0) T.splice(i, 1); neu(n, H, neig); const t = gib(n); if (t && mehr) Object.assign(t, mehr); };
  const steh = (gier, o = {}) => ({ ...Z.haltung(), plust: .04, fuss: fuesse(gier), ...o, dreh: gier * G });
  /* eine Tätigkeit bis zur Sekunde t laufen lassen, dann den ganzen Vogel samt Füßen um gier drehen */
  const tat = (name, t, gier, { wasser = false, wo, saat = 7, o = {} } = {}) => { const L = P.leben(art, { saat, wasser, still: false }); if (!L.taten.includes(name)) return null; L.tu("schauen"); for (let i = 0; i < 4; i++) L.weiter(.05); L.tu(name, wo); let H; for (let i = 0; i < Math.round(t * 60); i++) H = L.weiter(1 / 60);
    const d = q.a(0, 1, 0, gier * G - H.dreh), r = { ...Z.haltung() }, n0 = H.dreh, mx = H.fuss ? [(H.fuss[0][0] + H.fuss[1][0]) / 2, 0, (H.fuss[0][2] + H.fuss[1][2]) / 2] : [0, 0, 0], soll = q.dreh(q.a(0, 1, 0, gier * G), [SK.FUSS[0], 0, 0]), um = p => { const e = q.dreh(d, [p[0] - mx[0], p[1], p[2] - mx[2]]); return [e[0] + soll[0], e[1], e[2] + soll[2]]; };
    for (const n in H) if (typeof H[n] === "number") r[n] = H[n]; if (H.fuss) r.fuss = H.fuss.map(f => [...um(f), f[3] - n0 + gier * G, ...f.slice(4)]); const p = um([H.x, H.y, H.z]); r.x = p[0]; r.y = p[1]; r.z = p[2]; if (H.bodenlos) r.bodenlos = H.bodenlos; return Object.assign(r, { dreh: gier * G, lid: 0 }, o); };
  const S = -20, schritt = F_.gang?.schritt || 7, hub = F_.gang?.hub || 2;
  /* alle Standbilder bekommen feste Füße, damit die Zwischenbilder weich überblenden */
  for (const t of T) if (!t.flug && !t.H.fuss) t.H.fuss = fuesse(t.H.dreh / G);
  if (ufer) {
    const futter = tat(F_.pick?.g === 0 ? "lauern" : "picken", .5 + F_.pick.takt * .37, S), lauert = tat("lauern", 3.2, S), geh = [[.42, -.46], [-.18, .26]].map(([a, b], i) => steh(S, { ...(F_.lauern?.duck ? { nick: F_.lauern.nick, duck: F_.lauern.duck, hv: lauert.hv, hh: lauert.hh, kn: lauert.kn } : {}), duck: (F_.lauern?.duck || 0) + (i ? 0 : schritt * schritt * .05 / Math.max(6, SK.KNIE[1])), fuss: fuesse(S, [a * schritt, b * schritt], [0, i ? hub * .8 : 0]), kx: (lauert && F_.lauern?.duck ? lauert.kx : 0) + (i ? 0 : .4), ky: lauert && F_.lauern?.duck ? lauert.ky : 0 }));
    const jagt = hat("x5") || hat("x4"), pu = F_.putz.ruecken;
    setze("s6", steh(S, { kd: -pu.kd, kn: pu.kn, hv: pu.hv, hh: pu.hh, hs: -pu.hs, plust: .2 }));
    if (futter) { futter.kd = -.1; setze("s4", futter); if (!jagt) setze("x2", futter); }
    if (!jagt) { setze("x0", geh[0]); setze("x1", geh[1]); } else {
      const ruht = F_.schlaf, lau = lauert, st = (() => { const L = P.leben(art, { saat: 7 }); L.tu("lauern"); for (let i = 0; i < 700; i++) { const H = L.weiter(1 / 60); if ((H.posen?.stoss || 0) > .97) return (i + 3) / 60; } return 0; })(), stoss = st && tat("lauern", st + .2 > 0 ? st : 0, S);
      setze("x0", steh(S, { hv: ruht.hv * .8, hh: ruht.hh * .8, kn: ruht.kn * .25, plust: .25 })); if (lau) setze("x1", lau); if (stoss) setze("x2", stoss);
      if (hat("x3")) { setze("x3", geh[0]); setze("x4", geh[1]); }
      const pf = tat("pfahl", 4, S); if (pf) { setze("x5", pf); const v = tat("pfahl", 4, -84); setze("x6", v); }
      const D = tat("dommeln", 1.1, S); if (D) { setze("x7", { ...D, kehle: .4, plust: .2 }); setze("x9", { ...D, kehle: 1.6, plust: .85 }); } setze("x8", steh(S, { kn: .75, hv: 1, hh: 1.5, schnabel: .12, kehle: .6 }));
      const F = { graureiher: [15, "rotauge"], silberreiher: [13, "rotauge"], rohrdommel: [9, "rotauge"] }[id.replace(/-.*/, "")];
      if (F && hat("y0")) { const f = (w, s) => fisch(F[1], F[0], w, s); setze("y0", steh(S, { schnabel: .16 }), 6, { fisch: f(0, 0) }); setze("y3", steh(S, { kn: .6, hv: .5, hh: 1.5, schnabel: .24 }), 6, { fisch: f(1, 0) }); setze("y4", steh(S, { kn: .66, hv: .5, hh: 1.5, schnabel: .16, kehle: .6 }), 6, { fisch: f(1, .45) }); if (stoss) setze("y5", { ...stoss, schnabel: .16 }, 6, { fisch: f(0, 0) }); } }
    /* hudern: der ganze Vogel sinkt auf den Boden, Hals kurz, Beine verschwinden im Gefieder */
    if (hat("j2")) { const tief = Math.max(2, F_.beinMax ? SK.HUEFTE[1] - 6.2 : 4), H = steh(S, { y: -tief, plust: .6, hv: -1.2, hh: -1.6, bodenlos: true, linie: 0 /* darunter ist nichts mehr zu sehen */ }); H.fuss = H.fuss.map(f => [f[0], -tief + 3.4, f[2], f[3], .8, 0]); setze("j2", H); }
  }
  /* Kormoran trocknet die Flügel: x0 offen, x1 Fächeln, x2 schaut zur Seite */
  if (F_.trocknen && hat("x0")) { const o = (d, mehr) => steh(-46, { fl: .92, fr: .92, al: .40 + d, ar: .40 + d, hl: -.12, hr: -.12, vl: .10, vr: .10, pl: .12, pr: .12, faecher: .5, schwanz: -.1, nick: .05, kn: .1, ...mehr }); neu("x0", o(0), 6); neu("x1", o(.16), 6); neu("x2", o(-.04, { kd: .7 }), 6); }
  if (WL && hat("w0")) {
    const W0 = -10, R = q.a(0, 1, 0, 0), nass = (gier, o = {}) => ({ ...Z.haltung(), plust: .04, ...o, dreh: gier * G, bodenlos: true, y: -WL + (o.y || 0), linie: 0, fuss: [1, -1].map((s, i) => { const p = q.dreh(q.a(0, 1, 0, gier * G), [SK.FUSS[0] + (i ? 1 : -2), -WL + 1, SK.FUSS[2] * .8 * s]); return [...p, gier * G, .2, .9]; }) }), pu = F_.putz.ruecken, sl = F_.schwimmer?.schlaf || F_.schlaf || pu;
    neu("w0", nass(W0), 9); neu("w1", nass(W0, { kd: -.85 }), 9); neu("w2", nass(W0, { kd: .72 }), 9); neu("w3", nass(W0, { kd: -.2, kn: .28, hv: .5 }), 9);
    neu("w4", nass(W0, { kd: sl.kd || 0, kn: sl.kn, hv: sl.hv, hh: sl.hh, hs: sl.hs || 0, plust: .25, lid: .92 }), 9); neu("w5", nass(W0, { kd: -pu.kd, kn: pu.kn, hv: pu.hv, hh: pu.hh, hs: -pu.hs, plust: .2 }), 9);
    [[6, -38], [7, -66], [8, -90], [9, 36]].forEach(([i, g]) => neu("w" + i, nass(g), 9));
    const n = .62, HU = SK.HUEFTE; neu("w10", nass(W0, { nick: n, fl: .96, fr: .96, al: .55, ar: .55, hl: .3, hr: .3, vl: .1, vr: .1, faecher: .6, kn: -.25, y: 1.4 }), 9);
    /* g0, g1 gründelt: Kopf im Wasser, dann kopfüber. t0, t1 taucht ab: Kopf voran, dann halb weg. Aus dem echten Verhalten, die Hüfte bleibt am Platz */
    const tief = (n, name, t) => { if (!hat(n)) return; const H = tat(name, t, W0, { wasser: true, o: { linie: 0, bodenlos: true, plust: .04 } }); if (!H) return; const dx = H.x, dz = H.z; H.x = H.z = 0; H.fuss = H.fuss?.map(f => [f[0] - dx, f[1], f[2] - dz, ...f.slice(3)]); neu(n, H, 9); };
    tief("g0", "gruendeln", .85); tief("g1", "gruendeln", 2.6); tief("t0", "tauchen", .62); tief("t1", "tauchen", 1.0);
    /* mit Fisch */ const FF = { kormoran: 15, haubentaucher: 10, rothalstaucher: 8, zwergtaucher: 4.5, sterntaucher: 12, gaensesaeger: 11, mittelsaeger: 11, zwergsaeger: 7 }[id.replace(/-.*/, "")] || 8, SO = /^kormoran/.test(id) ? "rotauge" : /^(sterntaucher|mittelsaeger)/.test(id) ? "hering" : /^zwergtaucher/.test(id) ? "stichling" : "ukelei";
    [["y0", {}, 0, 0], ["y3", { kn: .5, hv: .4, hh: 1 }, 1, 0], ["y4", { kn: .56, hv: .4, hh: 1, kehle: .5 }, 1, .45]].forEach(([n, o, w, s]) => hat(n) && setze(n, nass(W0, { schnabel: w ? .2 : .16, ...o }), 9, { fisch: fisch(SO, FF, w, s) }));
    neu("w11", nass(W0, { plust: .8 }), 9); neu("w12", nass(W0, { plust: .8, kd: .28, kr: .4, roll: .06 }), 9); neu("w13", nass(W0, { plust: .8, kd: -.28, kr: -.4, roll: -.06 }), 9);
  }
  /* Fisch im Schnabel wie in js/vogel3d-fang.js: w 0 quer bis 1 längs, s wie weit er im Schlund steckt */
  function fisch(sorte, cm, w, s) {
    const v = Vogel3D.v, KI = [...SK.KIEFER, 0], ab = v.p([...SK.SPITZE, 0], KI, -1), len = v.l(ab), X = v.e(ab), Y = [-X[1], X[0], 0], kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mass = cm / (art.g || 1); let F = null, L = null;
    return { vorher(B, H, K) { const E = B.gelenke(H).kopf, hi = p => Z.L.pkt(E, p), o0 = hi([0, 0, 0]), ri = d => v.e(v.p(hi(d), o0, -1)), aus = d => [0, 1, 2].map(i => X[i] * d[0] + Y[i] * d[1] + (i === 2 ? d[2] : 0)), d0 = v.e([-.42, .72, -.55].map((x, i) => x + ([-1, .04, 0][i] - x) * w)), o1 = v.e(kreuz(d0, [0, 0, 1])), z1 = kreuz(d0, o1), k = .75 * w, oo = o1.map((x, i) => x * Math.cos(k) + z1[i] * Math.sin(k)), d = ri(aus(d0)), o = ri(aus(oo)), z = kreuz(d, o), bei = .72 + (.60 - .72) * w, rein = s * (mass * .54 + bei * len), p = hi(v.p(KI, aus([bei * len - rein, -.02 * len, 0]))), n = ri(X), mund = hi(KI);
        F = Fisch3D.neu(gl, sorte); L = { M: [...d, 0, ...o, 0, ...z, 0, ...p, 1], mass, V: K.V, auge: K.auge, uL: B.uL, griff: .40 + .06 * w, bieg: [-.55 * (1 - w), .012, 0, 0], klemm: [...n, w > .4 ? v.k(mund, n) + len * .04 : -1e9], licht: B }; F.zeichne(L, "koerper"); },
      nachher() { F.zeichne(L, "flossen"); F.weg(); F = null; } };
  }
  const nassBild = t => /^[wgt]\d/.test(t.id), M0 = [(BOX[0][0] + BOX[0][1]) / 2, hoch / 2, 0];
  return { mitte: M0, weit: t => Math.max(lang, hoch) * (nassBild(t) ? .66 : 1.0) * (t.fisch || /^(x[2-9]|y|s4)/.test(t.id) ? 1.2 : .8) + 3, anker: t => nassBild(t) ? [SK.HUEFTE[0], 0, 0] : [SK.FUSS[0] + .4, 0, 0] };
};
