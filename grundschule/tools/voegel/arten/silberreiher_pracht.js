/* Silberreiher im Prachtkleid (März bis Juni): Schnabel schwarz mit gelbem Grund, Zügel grün, lange feine Schmuckfedern vom Rücken über den Schwanz */
kleid("silberreiher", "pracht", "Prachtkleid", a => ({
  schnabel: { ...a.schnabel, farbe: (t, h, z, ob) => M(ob ? "#b9983a" : "#c4a545", "#1f1e1e", weich(.10, .34, t)) },
  farbe(p) { const r = a.farbe.call(this, p); return r.kahl ? { ...r, c: "#7fa56a" } : r; },
  zusatz(v, h) {
    a.zusatz?.(v, h); if (h.fluegel) return; const g = wuerfel(33), N = 26; for (let i = 0; i < N; i++) for (const s of [1, -1]) {
      const f = i / (N - 1), l = misch(24, 38, g()), x0 = misch(-9, 3, g()), y0 = misch(41, 52, f), z0 = v.seite(x0, y0) * misch(1, .3, f) + 1.5 + g() * .8, w0 = misch(222, 212, f) + g() * 6, fall = misch(-8, 16, g()), n = 12, P = [];
      let x = x0, y = y0; for (let j = 0; j <= n; j++) { const b = (w0 + fall * j / n) * G; P.push([x, y, b]); x += Math.cos(b) * l / n; y += Math.sin(b) * l / n; }
      const bu = Math.min(KN * .4, v.nah(x0, y0, 0)), br = .55 + g() * .3, hell = g(); v.feder(l, br, n, 2, (t, q) => { const [X, Y, b] = P[Math.round(t * n)], B = br * q * (1 - .75 * t); return { p: [X - Math.sin(b) * B, Y + Math.cos(b) * B, s * (z0 * (1 - .55 * t) + (1 - q * q) * .15)], n: V.norm([-Math.sin(b) * q * .4, .3 + Math.cos(b) * q * .4, s]) }; }, M("#efede8", "#dcdad4", hell), { saat: g(), saum: ["#cfcdc7", .12] }, bu, 3);
    }
  } }));
