/* Basstölpel, Umrisse vom Profilfoto abgemessen (cm). Steht aufrecht wie am Brutfelsen, die Fassung "wasser" schwimmt,
   "flug" ist schon gestreckt gebaut, damit Hals und Nacken in der Luft glatt sind. Kopf, Farben und Flügel sind in allen gleich.
   Das Gesicht (Haut am Schnabel, schwarze Linien, Rand ums Auge) liegt als eigenes glattes Netz auf den Federn, siehe gesicht() */
const G = require("./_gaense-taucher.js");
const KOPF = 5.4, SCHWARZ = "#101214", HAUT = "#9dabb1";
const FLUG = [[-28, 32.4, 2], [-19, 32.2, 5], [-8.6, 32, 7.8], [2, 32.2, 9.2], [10, 32.8, 8.8], [17, 34, 7.3], [22.6, 35, 6], [26.6, 35.6, 5.5], [29.6, 35.9, 5.4], [32.4, 35.8, KOPF]];
const STAND = [[-43.5, 7.6, 1.4], [-35, 11.2, 4.2], [-22.4, 17.6, 8.3], [-9, 22.4, 10.4], [1.4, 28.2, 10.2], [5.8, 35.2, 7.6], [5.8, 42.2, 5.6], [3.8, 48, 4.6], [3.6, 52.8, 4.7], [5.6, 57.4, KOPF]];
const WASSER = [[-28, 29.4, 2], [-19.4, 28.2, 5.6], [-8.6, 27.2, 8.8], [2, 27, 10], [10, 29, 8.9], [14.2, 34.6, 6.7], [14.4, 40.4, 5.2], [12.8, 45.6, 4.6], [12.8, 49.8, 4.7], [14.8, 53.8, KOPF]];
const BREIT = [1.3, 1.2, 1.14, 1.12, 1.2, 1.26, 1.24, 1.22, 1.2, 1.04];
/* Schnabel [Anteil, oben, unten, halbe Breite, Spalte], die Spitze des Oberschnabels greift über */
const FORM = [[0, 2.3, -2.4, 2.1, -.1], [.2, 2.45, -2.5, 1.75, -.1], [.5, 2.0, -1.9, 1.22, -.1], [.8, 1.32, -1.25, .75, -.2], [.93, .72, -1.0, .44, -.55], [1, -.35, -.72, .1, -.7]];
const S0 = [7.5, -.7], SL = 15, SW = -6.5 * Math.PI / 180, AUGE = [5.6, .95], stufe = (P, x) => { let i = 1; while (i < P.length - 1 && P[i][0] < x) i++; const a = P[i - 1], b = P[i], t = G.klemm((x - a[0]) / (b[0] - a[0])); return a.map((v, k) => v + (b[k] - v) * t); };
/* Ränder der nackten Haut, vom Kopfmittelpunkt aus: oben unter dem Auge durch zur Schnabelwurzel, unten zum Kinn */
const OBEN = [[2.7, -1.7], [3.8, -.85], [5.6, -.3], [7.6, .25], [10.6, 1.35]], UNTEN = [[2.7, -1.7], [4.2, -2.5], [6.8, -3.1], [9.4, -3.25], [10.6, -3.3]], BRAUE = [[3.0, -1.4], [3.5, -.55], [4.0, .5], [4.3, 1.55], [4.9, 2.25], [5.6, 2.45], [6.4, 2.25], [7.4, 1.7], [9, 1.35], [10.6, 1.3]];

function gesicht(v, X) {
  const { F, spline } = X, H = [v.kopf.x, v.kopf.y], ca = Math.cos(SW), sa = Math.sin(SW), KN = 60;
  const zS = (x, y) => { const dx = x - S0[0], dy = y - S0[1], t = (dx * ca + dy * sa) / SL, q = -dx * sa + dy * ca; if (t < 0 || t > 1) return 0; const [, o, u, b, m] = stufe(FORM, t), r = q > m ? (q - m) / (o - m) : (m - q) / (m - u); return r < 1 ? b * Math.sqrt(1 - r * r) : 0; };
  const zK = (x, y) => { let z = 8; if (v.probe(H[0] + x, H[1] + y, 0) > 0) return 0; while (z > 0 && v.probe(H[0] + x, H[1] + y, z) > 0) z -= .04; return z; };
  const flaeche = (n, m, ort, farbe, hoch, glanz = .3) => { const P = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const [x, y] = ort(i / n, j / m), k = zK(x, y), s = zS(x, y), w = s > 0 ? G.auf(7.4, 9.8, x) : 0; P.push([x, y, Math.max(k + hoch, s + hoch * .3) * (1 - w) + Math.max(s + hoch * .3, 0) * w, w]); }
    const w = m + 1, bei = (i, j) => P[Math.max(0, Math.min(n, i)) * w + Math.max(0, Math.min(m, j))];
    for (const z of [1, -1]) { const i0 = v.n; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const p = bei(i, j), a = bei(i + 1, j), b = bei(i - 1, j), c = bei(i, j + 1), d = bei(i, j - 1), A = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], B = [c[0] - d[0], c[1] - d[1], c[2] - d[2]]; let N = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]]; const l = Math.hypot(...N) || 1; N = N.map(q => q / l * (N[2] < 0 ? -1 : 1)); if (l < 1e-6) N = [0, 0, 1];
        /* am Schnabel dieselbe Rundung wie dort, sonst sieht man eine Naht */ if (p[3] > 0) { const dx = p[0] - S0[0], dy = p[1] - S0[1], t = G.klemm((dx * ca + dy * sa) / SL), h = -dx * sa + dy * ca, [, o, u, , m] = stufe(FORM, t), r = G.klemm(h > m ? (h - m) / (o - m) : (m - h) / (m - u)), ny = h > m ? r : -r, B = [-ny * sa + .05, ny * ca, Math.sqrt(1 - r * r) * 1.1], lb = Math.hypot(...B); N = N.map((q, k) => q * (1 - p[3]) + B[k] / lb * p[3]); } v.punkt([H[0] + p[0], H[1] + p[1], p[2] * z], [N[0], N[1], N[2] * z], 0, 0, F(typeof farbe === "function" ? farbe(i / n, j / m) : farbe), { glanz }, KN); }
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i0 + i * w + j; v.I.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); } } };
  const linie = (P, breit, hoch) => flaeche(40, 4, (t, q) => { const a = spline(P, t), b = spline(P, Math.min(1, t + .02)), c = spline(P, Math.max(0, t - .02)), l = Math.hypot(b[0] - c[0], b[1] - c[1]) || 1, w = (q - .5) * 2 * (typeof breit === "function" ? breit(t) : breit); return [a[0] - (b[1] - c[1]) / l * w, a[1] + (b[0] - c[0]) / l * w]; }, SCHWARZ, hoch, .25);
  const auf = (t, q) => { const [, o, u, , m] = stufe(FORM, t), h = m + (q > 0 ? (o - m) * q : (m - u) * q), x = t * SL; return [S0[0] + x * ca - h * sa, S0[1] + x * sa + h * ca]; };
  /* glatte Stirn unter den kurzen Federn, damit zwischen ihnen nichts durchscheint */
  const oben = x => { let y = 7; while (y > 0 && v.probe(H[0] + x, H[1] + y, 0) > 0) y -= .05; return y; };
  flaeche(20, 14, (t, q) => { const x = 3.5 + t * 6, a = stufe(BRAUE, x)[1] - .1, b = Math.max(a, oben(x) - .12); return [x, a + (b - a) * Math.sin(q * Math.PI / 2)]; }, "#f3e2c6", -.12, .05);
  /* graue Haut, darüber Zügel und Augenrand, dann die feinen Linien */
  flaeche(24, 10, (t, q) => { const x = 2.7 + t * 7.5; return [x, stufe(UNTEN, x)[1] + (stufe(OBEN, x)[1] - stufe(UNTEN, x)[1]) * q]; }, (t) => X.M(HAUT, "#9eacb2", t), .28, .4);
  flaeche(44, 8, (t, q) => { const x = 3 + t * 6.7; return [x, stufe(OBEN, x)[1] + (stufe(BRAUE, x)[1] - stufe(OBEN, x)[1]) * q]; }, SCHWARZ, .32, .2);
  /* blauer Lidring */ flaeche(48, 3, (t, q) => { const w = t * 2 * Math.PI, r = .88 + q * .24; return [AUGE[0] + Math.cos(w) * r, AUGE[1] + Math.sin(w) * r]; }, (t, q) => q > .9 ? "#1c6f8c" : "#2fa6cb", .42, .5);
  linie(OBEN.slice(0, 4), t => .05 + .16 * Math.min(1, t * 3), .36);
  linie([...UNTEN.slice(0, 3), auf(.02, -.95), auf(.12, -.88), auf(.2, -.8)], t => .05 + .11 * Math.min(1, t * 3), .36);
  linie([[2.8, -1.66], [4.4, -1.45], [6.4, -1.05], ...[.06, .2, .4, .6, .78, .9].map(t => auf(t, 0))], t => .14 - .06 * t, .36);
  linie([.2, .3, .42, .55, .68, .82].map(t => auf(t, .74 - .22 * t)), t => .17 - .13 * t, .2);
}

module.exports = (alt, kleid, X) => { const { M } = X, weiss = ["#faf9f6", "#f1f1ee"], nass = kleid.includes("wasser"), luft = kleid.includes("flug"), K = (luft ? FLUG : nass ? WASSER : STAND).map((p, i) => [...p, BREIT[i]]);
  const H = K[9], um = (dx, dy, ...r) => [H[0] + dx, H[1] + dy, 0, ...r], kipp = 31 * Math.PI / 180, dreh = (x, y) => luft ? [x, y + 5] : nass ? [x, y] : [K[3][0] + (x - 2) * 1.12 * Math.cos(kipp) - (y - 27) * 1.12 * Math.sin(kipp), K[3][1] + (x - 2) * 1.12 * Math.sin(kipp) + (y - 27) * 1.12 * Math.cos(kipp)];
  const mulde = G.mulde(nass ? 9.4 : luft ? 8.6 : 10.4, -8, 31.4).map(p => [...dreh(p[0], p[1]), ...p.slice(2)]);
  return {
  kette: K, halsAb: 5.2, kopfAb: 8.2, wasser: nass, linie: nass ? 21.5 : undefined,
  /* Gesicht läuft schmal zum Schnabel zu, von vorn sitzen die Augen dadurch neben der Schnabelwurzel. Mulde unter der Braue */
  plus: [um(-1.6, .2, 5.2, 5.2, 6.6, 3), um(4.5, .55, 5.9, 4.75, 2.75, 2.6), [H[0] + 6.4, H[1] + .6, 4.6, 3.0, 1.6, 1.7, 1, true], ...mulde],
  schnabel: { ...alt.schnabel, ort: S0.map(x => x / KOPF), winkel: -6.5, laenge: SL, nase: false, unter: .95, form: FORM,
    farbe: (t, h, z, ob) => ({ c: M(M("#98a7ae", "#b9c2c2", t), "#a89c86", G.auf(.86, 1, t) * .7), glanz: .4 }) },
  auge: { ...alt.auge, ort: AUGE.map(x => x / KOPF), r: .175, vor: .3, farbe: "#b4d3d8", ring: "#249cc4", pupille: .46, lid: undefined },
  zusatz(v) { gesicht(v, X); },
  feder: { kopf: 1.5 },
  farbe(p) { p = G.gerade(p, this.kette); const { s, kx, ky, w } = p, x = kx * KOPF, y = ky * KOPF;
    if (s > .84 && x > 2.6) { /* unter dem Gesichtsnetz und rund ums Auge keine Federn */
      if (x < 10.4 && y > stufe(UNTEN, x)[1] + .1 && y < stufe(OBEN, x)[1] - .1) return { c: HAUT, kahl: true }; if (x > 3 && y >= stufe(OBEN, x)[1] - .1 && y < stufe(BRAUE, x)[1] - .1 || Math.hypot(x - AUGE[0], y - AUGE[1]) < 1.55) return { c: SCHWARZ, kahl: true }; }
    if (s > .5) { const o = G.auf(.56, .82, s + (w - .5) * .03) * (1 - .62 * G.auf(-.2, 1.7, kx) - .75 * G.auf(-.05, -.8, ky) * G.auf(-.5, .6, kx)); return { c: M(M(...weiss, w), M("#d99f58", "#e2ae6c", w), G.klemm(o)), b: .4, l: s > .84 ? (1 - .55 * G.auf(1.1, 1.7, kx)) : 1, heb: 0 }; }
    return { c: M("#f7f8fc", "#eeeff4", w), saum: ["#d9d9dc", .10], b: .5 }; },
  /* schwarz sind Handschwingen, Handdecken und Daumenfittich, alles andere weiß mit feinen Schattenrändern */
  schwinge(g, i, n, seite) { return g === "HS" ? { c: seite === "u" ? "#45403c" : t => !luft && t < .42 ? weiss[0] : M("#1f2023", "#2c2826", t), saum: ["#4a4541", .08] } : g === "HD" ? { c: "#242427", saum: ["#46423f", .12] } : seite === "u" ? { c: "#ffffff" } : luft && g === "AS" && i === 0 ? { c: t => t < .55 ? weiss[0] : "#26221f" } : luft && g === "SF" ? { c: weiss[0] } : { c: M(...weiss, i % 3 / 2), saum: g === "AS" ? ["#e6e5e1", .08] : luft ? ["#e2e1df", .08] : ["#a8a9b0", .2] }; },
  fluegel: { ...alt.fluegel, schulter: luft || nass ? dreh(12.5, 32) : [1, 31], spitze: luft ? [-46, 35] : nass ? [-46, 31] : [-54, 5.4], hoehe: luft || nass ? 14 : 17, flanke: .25, aussen: luft || nass ? 0 : 1.1, schulterfedern: 1.2, armEnde: .72, schirm: .76, ende: .11, gd: .05, hd: .004 },
  offen: { ...alt.offen, ort: [7, 33, 6], arm: 48, hand: 22, hs: [47, 46, 43, 39, 35, 31.5, 28.5, 26, 24, 22.5], breite: 5, tiefe: 17.6, innen: 1.24, winkel: [5, 84, 1.5], knick: [.19, 26] },
  schwanz: { ...alt.schwanz, ort: luft ? [-25.4, 32.6] : nass ? [-25, 29.4] : [-40, 8.8], winkel: luft ? 2 : nass ? -1 : 22, breite: luft ? 5.2 : 3.6, dach: .9, ruhe: 6, laengen: luft || nass ? [22, 19, 16, 13.4, 11.4, 9.6] : [18, 15.6, 13.4, 11.4, 9.8, 8.4] },
  bein: { ...alt.bein, linie: "#a9c46a", ...(luft ? { ort: [-7, 25, 4], fuss: [-6, 14], lauf: 6 } : nass ? {} : { ort: [-1.5, 12.4, 4.8], fuss: [0, 0], lauf: 6 }), farbe: "#2c3032" },
  haltungen: { ruhe: nass ? { beine: false } : {},
    /* Hals gereckt */ sitz: { kette: K.map((p, i) => i > 5 ? [p[0] - .3 * (i - 5), p[1] + 1.1 * (i - 5)] : []) },
    /* nach unten schauen */ picken: { beine: !nass, kette: K.map((p, i) => i > 4 ? [p[0] + [.8, 3, 5.6, 7.4, 9.4][i - 5], p[1] - [1, 2.6, 4.6, 6.6, 9.4][i - 5]] : []), kopf: -48 },
    /* Schnabel im Rückengefieder */ schlaf: { beine: !nass, kette: K.map((p, i) => i > 5 ? [p[0] - [.2, 1.2, 3, 5.4][i - 6], p[1] - [.6, 1.6, 2.6, 4.4][i - 6]] : []), gier: 160, nick: -16 },
    flug: { beine: false, faecher: 15, kopf: luft ? -12 : -14, kette: FLUG.map((p, i) => luft ? p.slice(0, 3) : [p[0] - [0, .2, .8, 2, 3.4][Math.max(0, i - 5)], p[1] + [0, .8, 2.2, 3.8, 5][Math.max(0, i - 5)], p[2]]) } },
  d3: { ...alt.d3, bau: nass ? "schwimmer" : "steher", schlag: 3.2, gleiten: .6, wesen: { schlank: .06, flugfaecher: .05, gewichte: nass ? { gruendeln: 0, picken: 0, tauchen: 0, schwimmen: 4, fluegelschlagen: .8, schlafen: .6 } : { picken: 0, lauern: 0, schreiten: 1, schauen: 4, putzen: 1.6, strecken: .5, schlafen: .4 } } },
}; };
module.exports.fassungen = { wasser: "", flug: "" };
