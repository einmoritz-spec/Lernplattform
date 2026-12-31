/* Zusätzliche Fernbilder für Hühnervögel, Tauben, Eisvogel und Wiedehopf, geladen von blatt.js in die Seite. Nur Bilder, die der Eintrag der Art in bilder/voegel/index.json hat:
     Hühner      x0, x1 Schritte, x2 und s4 Schnabel am Boden, x3 Balz
     Tauben      s4 Schnabel am Boden
     Wiedehopf   x0 Haube aufgestellt, s4 stochert
     Eisvogel    x0 stürzt sich ins Wasser, y0 bis y4 und F0 bis F7 mit Fisch (quer, zur Seite, auf den Ast geschlagen, Kopf hoch, fast geschluckt), A1 bis A3 landet mit Fisch
   Futtersuche und Balz kommen aus dem echten Verhalten (Greif3dLeben), eingefroren zur passenden Sekunde. */
"use strict";
window.BlattLand = ({ Z, P, art, F_, T, neu, gib, AF, gl, G, luft }) => {
  const SK = art.SK, { q, v } = Z, S = -20, hat = n => !!AF[n], satz = F_.satz;
  const setze = (n, H, neig = 6, mehr, flug) => { if (!hat(n)) return; const i = T.findIndex(t => t.id === n); if (i >= 0) T.splice(i, 1); neu(n, H, neig, flug); Object.assign(gib(n), mehr); };
  const fuesse = (gier, vor = [0, 0], hub = [0, 0]) => [1, -1].map((s, i) => { const o = q.dreh(q.a(0, 1, 0, gier * G), [SK.FUSS[0] - .5 * s + vor[i], 0, SK.FUSS[2] * s]); return [o[0], hub[i], o[2], gier * G, hub[i] ? .5 : 0, 0]; });
  const steh = (gier, o = {}) => ({ ...Z.haltung(), plust: .04, fuss: fuesse(gier), ...o, dreh: gier * G });
  /* eine Tätigkeit bis zur Sekunde t laufen lassen. Der Vogel bleibt dabei an seinem Platz, nur die Blickrichtung kommt dazu */
  const tat = (name, t, o = {}) => { const L = P.leben(art, { saat: 7 }); if (!L.taten.includes(name)) return null; L.tu("schauen"); for (let i = 0; i < 4; i++) L.weiter(.05); L.tu(name); let H; for (let i = 0; i < Math.round(t * 60); i++) H = L.weiter(1 / 60); const r = steh(S); for (const n in H) if (typeof H[n] === "number" && !/^(x|y|z|dreh|lid)$/.test(n)) r[n] = H[n]; return Object.assign(r, o); };
  /* feste Füße, damit die Zwischenbilder weich überblenden */ for (const t of T) if (!t.flug && !t.H.fuss) t.H.fuss = fuesse(t.H.dreh / G);
  const futter = tat("picken", satz === "wiedehopf" ? 1.0 : .72, { kd: -.1 }); if (futter) setze("s4", futter);
  if (satz === "huhn") { if (futter) setze("x2", futter); const s = F_.gang?.schritt || 7, h = F_.gang?.hub || 2;
    [[.42, -.46], [-.18, .26]].forEach(([a, b], i) => setze("x" + i, steh(S, { fuss: fuesse(S, [a * s, b * s], [0, i ? h * .8 : 0]), duck: i ? 0 : s * s * .05 / Math.max(6, SK.KNIE[1]), kx: i ? 0 : .4 }))); const b = tat("balz", 4); if (b) setze("x3", b); }
  if (satz === "wiedehopf") setze("x0", steh(S, { haube: 1, hh: .5, nick: .05 }));
  if (satz === "eisvogel") {
    setze("x0", { ...steh(S), nick: -1.25, kn: -1.25, schlank: .6, hv: 1.2, hh: -.4, bodenlos: true, fuss: [1, -1].map(s => { const o = q.dreh(q.a(0, 1, 0, S * G), [SK.HUEFTE[0] - 2.2, SK.HUEFTE[1] + 1.4, .9 * s]); return [...o, S * G, .8, 2.6]; }) });
    const f = (w, s) => ({ fisch: fisch("ukelei", 5.6, w, s) }), quer = { schnabel: .14 };
    setze("y0", steh(S, quer), 6, f(0, 0)); setze("y1", steh(S, { ...quer, kd: -.75 }), 6, f(0, 0)); setze("y2", steh(S, { ...quer, kd: .5, kn: -.7, hv: 1, hh: -.8 }), 6, f(0, 0)); setze("y3", steh(S, { schnabel: .2, kn: .6, hh: 1 }), 6, f(1, 0)); setze("y4", steh(S, { schnabel: .14, kn: .66, hh: 1, kehle: .5 }), 6, f(1, .45));
    for (let i = 0; i < 8; i++) setze("F" + i, { ...luft(i, -14), ...quer }, -5, f(0, 0), 1);
    for (let i = 1; i < 4; i++) { const a = gib("a" + i); if (a) setze("A" + i, { ...a.H, ...quer }, a.neig, f(0, 0)); }
  }
  /* Fisch im Schnabel wie in js/vogel3d-fang.js: w 0 quer bis 1 längs, s wie weit er im Schlund steckt */
  function fisch(sorte, cm, w, s) {
    const V = Vogel3D.v, spitze = SK.SPITZE || SK.SCHNABEL, kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mass = cm / (art.g || 1), KI = [...SK.KIEFER, 0], ab = V.p([...spitze, 0], KI, -1), len = V.l(ab), X = V.e(ab), Y = [-X[1], X[0], 0]; let F, L;
    return { w, s, vorher(B, H, K) { const E = B.gelenke(H).kopf, hi = p => Z.L.pkt(E, p), o0 = hi([0, 0, 0]), ri = d => V.e(V.p(hi(d), o0, -1)), aus = d => [0, 1, 2].map(i => X[i] * d[0] + Y[i] * d[1] + (i === 2 ? d[2] : 0)), d0 = V.e([-.42, .72, -.55].map((x, i) => x + ([-1, .04, 0][i] - x) * w)), o1 = V.e(kreuz(d0, [0, 0, 1])), z1 = kreuz(d0, o1), k = .75 * w, d = ri(aus(d0)), o = ri(aus(o1.map((x, i) => x * Math.cos(k) + z1[i] * Math.sin(k)))), bei = .78 - .1 * w, rein = s * (mass * .54 + bei * len), p = hi(V.p(KI, aus([bei * len - rein, -.03 * len, 0]))), n = ri(X);
      F = Fisch3D.neu(gl, sorte); L = { M: [...d, 0, ...o, 0, ...kreuz(d, o), 0, ...p, 1], mass, V: K.V, auge: K.auge, uL: B.uL, griff: .40 + .06 * w, bieg: [-.55 * (1 - w), .012, 0, 0], klemm: [...n, w > .4 ? V.k(hi(KI), n) + len * .04 : -1e9], licht: B }; F.zeichne(L, "koerper"); },
    nachher() { F.zeichne(L, "flossen"); F.weg(); F = null; } };
  }
};
