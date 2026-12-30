/* Bäume und Büsche der Landschaft Alpen (etwa 1800 m, Kalkalpen). Bausteine aus motor.js und arten.js. Ansehen: node zeigen.js bild.png sommer alpen zirbe1. Als Netz für Blender: node netz.js
   Zirbe: dicht und dunkel, Äste fast bis zum Boden, im Alter zerzaust mit abgestorbenen Spitzen · Lärche: locker und durchsichtig, im Oktober golden, im Winter kahl
   Bergfichte: schmale Säule, damit der Schnee abrutscht · Latsche: niedrige Kiefer, Äste liegen am Boden und steigen vorn auf · Grünerle: Strauch an feuchten Hängen */
"use strict";
const drei = (a, b, f) => [0, 1, 2].map(k => misch(a[k], b[k], f));
/* Nadelbüschel um die Achse d: n Nadeln, l lang, auf = wie weit sie abstehen */
function bueschel(B, p, d, n, l, b, K, auf = .9, hoch = .25, hell = "#9db77c", t2 = .3) {
  const w = B.w, q = norm(kreuz(d, Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), s = kreuz(d, q), g = K[Math.floor(rausch(p[0] * 1.7 + 9, p[1] * 1.7 + p[2] * 1.3) * 97) % K.length];
  for (let i = 0; i < n; i++) { const a = w() * 6.283, o = auf * (.55 + w() * .75), r = norm(add(add(mal(d, Math.cos(o)), mal(add(mal(q, Math.cos(a)), s, Math.sin(a)), Math.sin(o))), [0, 1, 0], hoch * w())), c = M(M(g, K[Math.floor(w() * 97) % K.length], .5), hell, klemm(r[1]) * t2 * w()); B.laub(add(p, d, (w() - .5) * l * .6), r, [(w() - .5) * .6, 1, (w() - .1) * .7], l * (.75 + w() * .5), b, mal(c, .84 + w() * .3), 1.5); }
}
const schneeAuf = (B, p, r, n, d = .1) => { const w = B.w; for (let i = 0; i < n; i++) B.laub([p[0] + (w() - .5) * r * 2, p[1] + d + w() * .05, p[2] + (w() - .5) * r * 2], [w() - .5, -.05, w() - .5], [(w() - .5) * .3, 1, .25], r * (.7 + w() * .6), r * (.5 + w() * .5), mal(SCHNEE, .92 + w() * .08), 2); };
/* Astgerüst aus Quirlen. o.umriss(t) = halbe Breite 0..1, o.neig(t) = Steigung am Ansatz, o.auf = Spitze steigt wieder auf */
function nadelbaum(jahr, o, zweig) {
  const B = new Baum(o.saat), w = B.w, H = o.hoehe, R = o.breite / 2, n = 18, bark = o.rinde(jahr === "winter"), stamm = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [Math.sin(t * 3.4 + o.saat) * (o.krumm ?? .02) * H * t, H * t, Math.cos(t * 4 + o.saat) * .01 * H * t, o.dick * ((1 - t) ** .85 * .95 + .02) * (1 + .55 * Math.exp(-t * 26))]; }); B.rohr(stamm, bark, 12);
  const bei = t => { const f = klemm(t) * n, a = Math.min(n - 1, Math.floor(f)); return [0, 1, 2, 3].map(k => misch(stamm[a][k], stamm[a + 1][k], f - a)); };
  for (let y = H * o.ab; y < H * .985; y += o.quirl * (1 - .45 * y / H)) { const t0 = y / H, z = Math.round(misch(o.zahl ?? 6, 4, t0)), dr = w() * 6.28; for (let i = 0; i < z; i++) {
    const t = klemm(t0 + (w() - .5) * o.quirl / H * .9, 0, .985), a = dr + i / z * 6.283 + (w() - .5) * .7, luecke = o.luecken ? rausch(t * 9 + o.saat, a * 1.3) : 1; if (luecke < (o.luecken || 0)) continue; const l = Math.max(.18, R * o.umriss(t) * (.68 + w() * .42) * misch(.8, 1.12, rausch(t * 6, a * 1.6 + o.saat))), s = bei(t), st = o.neig(t) + (w() - .5) * .22, N = Math.max(4, Math.round(l * 2.2) + 3), P = []; let q = [s[0], s[1], s[2]], e = st, az = a;
    for (let j = 0; j <= N; j++) { const u = j / N; P.push([...q, Math.min(s[3] * .5, .012 + l * .014) * (1 - u) ** .8 + .006]); e += (o.auf * (u > .35 ? 1 : -.45) + (w() - .5) * .22) / N; az += (w() - .5) * .30; q = add(q, [Math.cos(az) * Math.cos(e), Math.sin(e), Math.sin(az) * Math.cos(e)], l / N); }
    B.rohr(P, bark, 4); zweig(B, P, l, t, a); } }
  o.spitze?.(B, bei(1)); return B;
}
const auf = (P, u) => { const f = klemm(u) * (P.length - 1), b = Math.min(P.length - 2, Math.floor(f)); return [drei(P[b], P[b + 1], f - b), norm(add(P[b + 1], P[b], -1))]; };
/* ---------- Zirbe ---------- */
const ZIRBE = { fruehling: ["#456a4c", "#527757", "#395a44"], sommer: ["#43684a", "#517656", "#375842"], herbst: ["#426547", "#4d7050", "#375641"], winter: ["#3c5f4c", "#4a6d58", "#335342"] };
function zirbe(jahr, o) {
  const K = ZIRBE[jahr].map(F), wi = jahr === "winter", alt = o.alt || 0; const B = nadelbaum(jahr, { ab: .05, quirl: .36, zahl: 7, auf: 1.25, krumm: .02, rinde: wi => rinde("#5f564e", "#9a8d80", .15, wi, 1.2), neig: t => misch(-.12, .75, t ** 1.5), umriss: t => Math.sin(Math.PI * klemm(.22 + t * .77) ** .95) ** .62, ...o }, (B, P, l, t, a) => {
    const w = B.w, tot = alt && t > .55 && w() < alt; if (tot) return; const g = o.nadel ?? 1, n = Math.max(4, Math.round(l * 11 / g));
    for (let j = 0; j < n; j++) { const u = .22 + .78 * (j + w()) / n, [p, d] = auf(P, u), s = j % 2 ? 1 : -1, quer = norm(kreuz(d, [0, 1, 0])), zl = Math.min(.8, l * .34) * (1.15 - u * .75) * (.6 + w() * .6), e = norm([d[0] * .7 + quer[0] * s * .8, .35 + w() * .45, d[2] * .7 + quer[2] * s * .8]), Q = add(p, e, zl); B.rohr([[...p, .012], [...Q, .006]], () => F("#75695a"), 3);
      const m = Math.max(2, Math.round(zl / (.15 * g))); for (let k = 0; k < m; k++) { const f = (k + 1) / m, c = drei(p, Q, f); bueschel(B, c, norm(add(e, [0, .35, 0])), k === m - 1 ? 15 : 9, .23 * g, .026 * g, K, k === m - 1 ? .75 : 1.0, .35, "#a3bd92", .42); } if (wi && w() < .62) schneeAuf(B, Q, .13 * g + .03, 3, .1); }
    const [e, d] = auf(P, 1); bueschel(B, e, norm(add(d, [0, .5, 0])), 20, .24 * g, .026 * g, K, .75, .35, "#a3bd92", .42); if (wi) schneeAuf(B, e, .16 * g, 4, .11);
  }); return B;
}
/* ---------- Lärche: Kurztriebe mit Nadelbüscheln an hängenden Zweigen ---------- */
const LAERCHE = { fruehling: ["#9cc65c", "#b0d66e", "#88b64e"], sommer: ["#7ba04e", "#8fb25c", "#698f45"], herbst: ["#e3a72e", "#f0c04a", "#cf8a22", "#dba03a"] };
function laerche(jahr, o) {
  const K = LAERCHE[jahr]?.map(F), wi = jahr === "winter", holz = M("#8a6a4a", "#b3925f", .5), hell = jahr === "herbst" ? "#ffe08a" : jahr === "fruehling" ? "#d6ec98" : "#b9d07e"; return nadelbaum(jahr, { ab: .14, quirl: .5, zahl: 6, auf: .85, krumm: .012, rinde: wi => rinde("#604a3e", "#a5826a", .1, wi, 1.3), neig: t => misch(-.30, .55, t ** 1.6), umriss: t => klemm((t - .06) * 9) ** .5 * (1 - t) ** .78 * 1.08 + .03, ...o }, (B, P, l, t) => {
    const w = B.w, g = o.nadel ?? 1, n = Math.max(5, Math.round(l * (wi ? 13 : 10) / g)); for (let j = 0; j < n; j++) { const u = .12 + .88 * (j + w()) / n, [p, d] = auf(P, u), s = j % 2 ? 1 : -1, quer = norm(kreuz(d, [0, 1, 0])), zl = Math.min(1.0, .22 + l * .30) * (1.1 - u * .7) * (.55 + w() * .7), haengt = w() < .55, Q = [[...p, .009]]; let q = p, e = norm([d[0] * .7 + quer[0] * s * .8, haengt ? -.05 : .22, d[2] * .7 + quer[2] * s * .8]); const m = Math.max(3, Math.round(zl / (.13 * g)));
      for (let k = 1; k <= m; k++) { e = norm(add(e, [0, haengt ? -.30 : -.03, 0], 1.6 / m)); q = add(q, e, zl / m); Q.push([...q, .008 * (1 - k / m) + .0035]); if (K) bueschel(B, q, e, 9, .115 * g, .030 * g, K, 1.25, .2, hell, .5); else { if (w() < .55) B.laub(q, [w() - .5, .3, w() - .5], [0, 1, 0], .035, .03, mal(holz, .5 + w() * .3), 2); if (w() < .10) schneeAuf(B, q, .05, 1, .02); } }
      B.rohr(Q, (u, v, n2) => wi && n2[1] > .82 ? SCHNEE : mal(holz, wi ? .9 : .75), 3); }
    if (wi) for (let j = 0; j < l * 9; j++) { const [p] = auf(P, .05 + .9 * w()); schneeAuf(B, p, .06, 1, .03); } });
}
/* ---------- Bergfichte: schmale Säule aus kurzen, hängenden Ästen ---------- */
const bergfichte = (jahr, o) => fichte(jahr, { form: .62, zweige: 17, quirl: .36, ab: .015, ...o });
/* ---------- Latsche: viele Stämmchen liegen am Boden, die Enden steigen auf ---------- */
const LATSCHE = { fruehling: ["#53743f", "#64864a", "#456438"], sommer: ["#4e7040", "#5f8149", "#426238"], herbst: ["#4c6b3e", "#5b7a47", "#405d37"], winter: ["#43624a", "#527254", "#38543f"] };
function latsche(jahr, o) {
  const B = new Baum(o.saat), w = B.w, K = LATSCHE[jahr].map(F), wi = jahr === "winter", bark = rinde("#54483f", "#85766a", 0, wi, 2), kerze = jahr === "fruehling" ? "#b4c878" : null;
  const trieb = (p, d, l, r, tief) => { const n = Math.max(3, Math.round(l * 4) + 1), P = [[...p, r]]; let q = p, e = d; for (let i = 1; i <= n; i++) { const u = i / n; e = norm([e[0] + (w() - .5) * .35, misch(e[1], .95, (tief ? .30 : .20) * u + .05) + (w() - .5) * .16, e[2] + (w() - .5) * .35]); q = add(q, e, l / n); if (q[1] < .05) q[1] = .05; P.push([...q, r * (1 - .72 * u)]); }
    B.rohr(P, bark, tief ? 4 : 6); if (tief < 2) { const z = tief ? 4 : o.zweige ?? 11; for (let i = 0; i < z; i++) { const u = (tief ? .25 : .12) + (tief ? .67 : .84) * (i + w()) / z, [c, t] = auf(P, u), a = w() * 6.28, quer = norm([Math.cos(a), .35 + w() * .5, Math.sin(a)]); trieb(c, norm(add(mal(t, .75), quer, .75)), Math.max(.35, l * (tief ? .52 : .42)) * (1.15 - u * .5) * (.7 + w() * .5), r * .5, tief + 1); } }
    const L = Math.min(l * .8, .55), m = Math.max(3, Math.round(L / .055)); for (let i = 0; i < m; i++) { const [c, t] = auf(P, 1 - (L / l) * (1 - (i + 1) / m)); bueschel(B, c, norm(add(t, [0, .3, 0])), i === m - 1 ? 16 : 10, .105, .013, K, i === m - 1 ? .7 : .95, .3, "#a9c07c", .45); }
    const E = P.at(-1); if (kerze && tief) B.laub(E, [0, 1, 0], [0, 0, 1], .10, .022, F(kerze), 1.5); if (wi && w() < .75) schneeAuf(B, E, .09 + w() * .05, 5, .05); };
  for (let i = 0; i < o.triebe; i++) { const a = i * 2.39996 + w() * .6, q = Math.sqrt((i + .5) / o.triebe), l = misch(.8, 1.05, w()) * misch(o.hoehe * .95, o.breite * .40, q), st = misch(1.15, .04, q) + (w() - .5) * .15; trieb([Math.cos(a) * q * o.breite * .20, .04, Math.sin(a) * q * o.breite * .16], [Math.cos(a) * Math.cos(st), Math.sin(st), Math.sin(a) * Math.cos(st) * .8], l, .035 + .02 * w(), 0); }
  return B;
}
/* ---------- Wetterbaum: abgestorbene Zirbe, silbergrau, gedrehte Fasern, gebrochene Spitze ---------- */
function wetterbaum(jahr, o) {
  const B = new Baum(o.saat), w = B.w, wi = jahr === "winter", H = o.hoehe, f = (u, v, n, p) => { const q = rausch(v * 34 + p[1] * 2.2, p[1] * .7) * .6 + rausch(v * 80 + p[1] * 4, p[1] * 2) * .4; let c = M("#6f675f", "#cfc8bd", weich(.2, .75, q)); c = M(c, "#8a6a4c", weich(.7, .85, rausch(v * 5 + 3, p[1] * .8)) * .5); return wi ? M(c, SCHNEE, weich(.35, .55, n[1] + (q - .5) * .4)) : c; }, n = 40, stamm = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [Math.sin(t * 3 + 1) * .22 * t * H * .2, H * t, Math.cos(t * 5) * .05, a => o.dick * ((1 - t) ** .8 * .92 + .08 * (1 - t)) * (1 + .7 * Math.exp(-t * 16) * (.5 + .7 * Math.max(0, Math.sin(a * 4 + 1)))) * (1 + .09 * Math.sin(a * 5 + t * 14))]; }); B.rohr(stamm, f, 40);
  const sp = (p, d, l, r, tief) => { const m = 6, P = [[...p, r]]; let q = p, e = d; for (let i = 1; i <= m; i++) { e = norm([e[0] + (w() - .5) * .55, e[1] + (w() - .45) * .45, e[2] + (w() - .5) * .55]); q = add(q, e, l / m); P.push([...q, r * (1 - i / m) ** .8 + .004]); } B.rohr(P, f, 7); if (tief < 2) for (let i = 0; i < (tief ? 2 : 4); i++) { const [c, t] = auf(P, .3 + .6 * w()); sp(c, norm(add(t, [w() - .5, w() * .7 - .1, w() - .5], 1.3)), l * (.28 + w() * .25), r * .45, tief + 1); } };
  for (let i = 0; i < o.aeste; i++) { const t = .22 + .72 * (i + w() * .6) / o.aeste, a = i * 2.39996 + w(), [p] = auf(stamm.map(s => [s[0], s[1], s[2]]), t); sp(p, norm([Math.cos(a), misch(-.15, .7, t), Math.sin(a) * .8]), (o.breite / 2) * Math.sin(Math.PI * klemm(t * .85 + .1)) * (.45 + w() * .7), o.dick * .30 * (1 - t * .6), 0); }
  return B;
}
const ALPENARTEN = {
  zirbe1: [60, j => zirbe(j, { saat: 11, hoehe: 13.5, breite: 7.6, dick: .36 })],
  zirbe2: [60, j => zirbe(j, { saat: 37, hoehe: 11, breite: 7.8, dick: .46, alt: .42, luecken: .30, krumm: .05, quirl: .5 })],
  zirbe3: [90, j => zirbe(j, { saat: 52, hoehe: 4.2, breite: 2.5, dick: .10, quirl: .30, nadel: .78, ab: .03 })],
  laerche1: [60, j => laerche(j, { saat: 19, hoehe: 17, breite: 7.4, dick: .32 })],
  laerche2: [60, j => laerche(j, { saat: 43, hoehe: 12.5, breite: 7.2, dick: .34, krumm: .035, luecken: .22, ab: .18 })],
  laerche3: [90, j => laerche(j, { saat: 66, hoehe: 5, breite: 2.7, dick: .08, quirl: .30, nadel: .8, ab: .06 })],
  fichte1: [50, j => bergfichte(j, { saat: 24, hoehe: 19, breite: 4.4, dick: .27 })],
  fichte2: [55, j => bergfichte(j, { saat: 71, hoehe: 13, breite: 3.8, dick: .2 })],
  fichte3: [85, j => bergfichte(j, { saat: 95, hoehe: 4.6, breite: 2.2, dick: .08, zweige: 24, quirl: .22, nadel: .6, form: .75 })],
  latsche1: [130, j => latsche(j, { saat: 15, hoehe: 1.7, breite: 5.0, triebe: 26 })],
  latsche2: [150, j => latsche(j, { saat: 38, hoehe: 1.2, breite: 3.0, triebe: 17 })],
  gruenerle: [110, j => strauch(j, { saat: 27, laub: "gruenerle", hoehe: 2.3, breite: 3.4, triebe: 34, blatt: .11, dichte: 30, steil: 58, zug: .1 })],
  wetterbaum: [70, j => wetterbaum(j, { saat: 9, hoehe: 7.5, breite: 5, dick: .34, aeste: 15 })],
};
LAUB.gruenerle = { fruehling: ["#8fb450", "#a2c45e", "#7da345"], sommer: ["#527c3b", "#648e46", "#456c33"], herbst: ["#7f8a40", "#98923f", "#6d7a3a"] };
