/* Die Arten: jede Funktion bekommt die Jahreszeit und gibt einen fertigen Baum zurück. px = Bildpunkte je Meter im Bild */
"use strict";
const LAUB = {
  buche: { fruehling: ["#9abf5c", "#aecb6c", "#86aa50"], sommer: ["#5f8a45", "#739a50", "#4e763d"], herbst: ["#c8722a", "#dd9a3c", "#a8501f", "#d9ae4a"] },
  eiche: { fruehling: ["#a8b956", "#b9c566", "#94a94a"], sommer: ["#657f42", "#7a914f", "#536a38"], herbst: ["#a8752f", "#c0923f", "#87562a", "#8f8a3a"] },
  birke: { fruehling: ["#a5cc5c", "#b9d86e", "#8fba4c"], sommer: ["#7a9c52", "#8fad60", "#678646"], herbst: ["#e0b53a", "#efcb58", "#c9962c"] },
  hasel: { fruehling: ["#9cc455", "#b0d068", "#86b048"], sommer: ["#6a9048", "#7fa256", "#577a3d"], herbst: ["#d0a83c", "#b98b34", "#9c9a3e"] },
};
const NADEL = { fruehling: ["#42654a", "#527650", "#365542"], sommer: ["#3d6047", "#4c6f4e", "#31503e"], herbst: ["#3c5a46", "#49684a", "#304b3d"], winter: ["#35564a", "#42645a", "#2b483f"] }, TRIEB = { fruehling: "#7fa850", sommer: "#54804a", herbst: "#4a7044", winter: "#4c7060" };
const SCHNEE = F("#f3f6fb");
const rinde = (f1, f2, moos = 0, wi = false, fein = 1) => (u, v, n, p) => { const r = rausch(v * 9 * fein + p[0], p[1] * 1.6) * .6 + rausch(v * 26 * fein, p[1] * 5) * .4; let c = M(f1, f2, r); if (moos) c = M(c, "#5f7a35", weich(.1, .7, moos * (1.1 - p[1] / 2.4) + (r - .5) * .6 - n[0] * .15)); if (wi) c = M(c, SCHNEE, weich(.42, .62, n[1] + (r - .5) * .5)); return c; };
/* Ast mit Verzweigung. o: { knick, zug (− hängt, + strebt hoch), teile: [Zahl der Zweige je Stufe], lang: Anteil, winkel, ende(p, d, stufe) } */
function ast(B, p, d, l, r, stufe, o, farbe) {
  const w = B.w, n = Math.max(3, Math.round(5 - stufe + l * .5)), P = [[...p, r]]; let q = p, e = norm(d); const zug = Array.isArray(o.zug) ? o.zug[stufe] ?? o.zug.at(-1) : o.zug || 0;
  const re = []; for (let i = 1; i <= n; i++) { const k = o.knick * (stufe ? 1.2 : .7); e = norm([e[0] + (w() - .5) * k, e[1] + (w() - .5) * k * .7 + zug / n, e[2] + (w() - .5) * k]); q = add(q, e, l / n); P.push([...q, r * (1 - .82 * i / n)]); re.push(e); }
  if (r > (o.mindest ?? .004)) B.rohr(P, farbe, stufe === 0 ? 6 : stufe === 1 ? 4 : 3); const tief = o.teile.length;
  if (stufe < tief) { const z = o.teile[stufe]; for (let i = 0; i < z; i++) { const t = (o.ab ?? .22) + (1 - (o.ab ?? .22)) * (i + w() * .8) / z, a = Math.min(n - 1, Math.floor(t * n)), f = t * n - a, s = P[a], u = P[a + 1], m = [0, 1, 2].map(k => misch(s[k], u[k], f)), dr = re[a], quer = norm(kreuz(dr, norm([w() - .5, (w() - .5) * (o.flach ?? .7), w() - .5]))), wi = (o.winkel ?? 48) * (.75 + w() * .5) * Math.PI / 180; ast(B, m, norm(add(mal(dr, Math.cos(wi)), quer, Math.sin(wi))), l * (o.lang ?? .46) * (1 - t * .55) * (.7 + w() * .6), misch(s[3], u[3], f) * .6, stufe + 1, o, farbe); } }
  if (stufe >= tief - 1 || stufe === 0 && w() < .5) o.ende?.(P, re, stufe, l);
}
/* Laubbaum: Stamm, dann Äste, deren Länge der Umriss der Krone bestimmt */
function laubbaum(jahr, o) {
  const B = new Baum(o.saat), w = B.w, wi = jahr === "winter", K = LAUB[o.laub][jahr]?.map(F), fr = jahr === "fruehling", H = o.hoehe, R = o.breite / 2, farbe = o.rinde(wi), stamm = [];
  const sx = o.schief ?? 0, n = 14; for (let i = 0; i <= n; i++) { const t = i / n; stamm.push([sx * t * t * H * .2 + Math.sin(t * 5 + o.saat) * H * (o.krumm ?? .006) * t, H * .93 * t, Math.cos(t * 4 + o.saat) * H * .006 * t, o.dick * ((1 - t) ** .75 * .92 + .05) * (1 + .55 * Math.exp(-t * 34))]); }
  B.rohr(stamm, farbe, 14); const bei = t => { const f = klemm(t) * n, a = Math.min(n - 1, Math.floor(f)); return [0, 1, 2, 3].map(k => misch(stamm[a][k], stamm[a + 1][k], f - a)); };
  const L = o.blatt ?? .3, ende = (P, re, stufe, l) => { if (!K) return; const z = Math.round((o.dichte ?? 26) * (fr ? .8 : 1) * (.5 + l * .35)); for (let i = 0; i < z; i++) { const t = .15 + .85 * w(), f = t * (P.length - 1), a = Math.min(P.length - 2, Math.floor(f)), p = [0, 1, 2].map(k => misch(P[a][k], P[a + 1][k], f - a) + (w() - .5) * L * (o.streu ?? 1.5)), g = rausch(p[0] * .8 + 5, p[1] * .8 + p[2]), c = M(K[Math.floor(w() * 97) % K.length], K[Math.floor(g * 97) % K.length], .55), d = [re[a][0] + (w() - .5) * 1.5, re[a][1] * .5 + (w() - .6) * 1.1 + (o.haengt ?? 0), re[a][2] + (w() - .5) * 1.5]; B.laub(p, d, [(w() - .5) * .9, .85, (w() - .2) * .9], L * (.65 + w() * .7) * (fr ? .85 : 1), L * (.42 + w() * .25) * (fr ? .85 : 1), mal(c, .86 + w() * .3)); } };
  const Z = o.aeste, krone = o.krone ?? (t => Math.sin(Math.PI * klemm(t * .9 + .08) ** .72) ** .75); for (let i = 0; i < Z; i++) { const t = (i + w() * .7) / Z, y = misch(o.ab, .965, t), s = bei(y), a = i * 2.39996 + w() * .7, steil = misch(o.steil?.[0] ?? 32, o.steil?.[1] ?? 68, t) * Math.PI / 180, r = R * krone(t) * (.72 + w() * .42), l = Math.max(.5, r / Math.cos(steil) ** .8); ast(B, s, [Math.cos(a) * Math.cos(steil), Math.sin(steil), Math.sin(a) * Math.cos(steil)], l, s[3] * (o.astdick ?? .42) + .015, 0, { knick: o.knick ?? .32, zug: o.zug ?? [.1, 0, 0], teile: wi ? o.teileWinter ?? [9, 6] : o.teile ?? [8, 4], lang: o.lang ?? .46, winkel: o.winkel ?? 46, ab: .2, ende }, farbe); }
  return B;
}
/* Fichte: Quirle mit durchhängenden Ästen, an denen die Zweige herabhängen */
function fichte(jahr, o) {
  const B = new Baum(o.saat), w = B.w, wi = jahr === "winter", K = NADEL[jahr].map(F), TR = F(TRIEB[jahr]), H = o.hoehe, R = o.breite / 2, bark = rinde("#5a463a", "#7d6353", .5, false), stamm = Array.from({ length: 10 }, (_, i) => [Math.sin(i + o.saat) * .03, H * i / 9, 0, o.dick * (1 - i / 9 * .97)]); B.rohr(stamm, bark, 9);
  for (let y = H * (o.ab ?? .04); y < H * .985; y += (o.quirl ?? .46) * (1 - .35 * y / H)) { const y1 = y, t = y / H, z = Math.round(misch(8, 5, t)), dreh = w() * 6; for (let i = 0; i < z; i++) {
    const y = y1 + (w() - .5) * (o.quirl ?? .46) * 1.15, a = dreh + i / z * 6.283 + (w() - .5) * .5, l = (R * (1 - t) ** (o.form ?? .82) * (.55 + w() * .55 + .22 * rausch(y1 * .7, a * 2)) + .16) * (t < .1 ? .7 + t * 3 : 1), N = Math.max(3, Math.round(l * 2.6) + 2), P = [], hang = misch(.34, -.45, t ** .8) * (wi ? 1.25 : 1); for (let j = 0; j <= N; j++) { const u = j / N; P.push([Math.cos(a) * l * u, y + (w() - .5) * .04 - hang * l * (u * 1.25 - .62 * u * u * u * 1.15), Math.sin(a) * l * u, o.dick * .13 * (1 - t * .5) * (1 - .9 * u) + .006]); } B.rohr(P, bark, 3);
    const quer = [-Math.sin(a), 0, Math.cos(a)]; for (let j = 0; j < l * (o.zweige ?? 15); j++) { const u = .12 + .88 * (j + w()) / (l * (o.zweige ?? 15)), f = u * N, b = Math.min(N - 1, Math.floor(f)), p = [0, 1, 2].map(k => misch(P[b][k], P[b + 1][k], f - b)), seite = j % 2 ? 1 : -1, zl = Math.min(.62, l * .36) * (1.08 - u * .75) * (.7 + w() * .6), d = norm([Math.cos(a) * .75 + quer[0] * seite * (1 - u * .4), -.62 * (1 - t * .75) - w() * .5, Math.sin(a) * .75 + quer[2] * seite * (1 - u * .4)]);
      for (let k = 0; k < 7; k++) { const q = add(p, d, zl * k / 7 + w() * .04), s = (k % 2 ? 1 : -1), c = M(M(K[Math.floor(w() * 97) % 3], K[Math.floor(rausch(q[0] * 1.3, q[1] * 1.3 + q[2]) * 97) % 3], .6), TR, (k / 7) ** 2 * (jahr === "fruehling" ? .85 : .4) * w()); B.laub(q, [d[0] + (w() - .5) * .5, d[1] - .12, d[2] + (w() - .5) * .5], [(w() - .5) * .7, 1, (w() - .1) * .6], (.20 + w() * .18) * (o.nadel ?? 1), (.05 + w() * .03) * (o.nadel ?? 1), mal(c, .85 + w() * .3), 1.5); } }
    if (wi) for (let j = 0; j < l * 26; j++) { const u = .12 + .88 * Math.sqrt(w()), f = u * N, b = Math.min(N - 1, Math.floor(f)), p = [0, 1, 2].map(k => misch(P[b][k], P[b + 1][k], f - b)), v = (w() - .5) * l * .5 * (1.05 - u); if (rausch(p[0] * 1.1 + 3, p[1] * .9 + p[2] * 1.1) < .38) continue; B.laub([p[0] + quer[0] * v, p[1] + .05 - Math.abs(v) * .3, p[2] + quer[2] * v], [Math.cos(a), -.25, Math.sin(a)], [(w() - .5) * .3, 1, (w() - .3) * .4], .20 + w() * .22, .10 + w() * .12, mal(SCHNEE, .9 + w() * .1), 2); }
  } }
  return B;
}
/* Kiefer: hoher kahler Stamm, oben rötlich, schirmartige Krone aus Nadelbüscheln */
function kiefer(jahr, o) {
  const B = new Baum(o.saat), w = B.w, wi = jahr === "winter", K = ["#4f7148", "#5d7f50", "#416140"].map(F), H = o.hoehe, stamm = Array.from({ length: 14 }, (_, i) => { const t = i / 13; return [Math.sin(t * 4 + o.saat) * .22 * t, H * .95 * t, Math.cos(t * 3) * .1, o.dick * (1 - t * .72) * (1 + .4 * Math.exp(-t * 30))]; }), bark = (u, v, n, p) => { const r = rausch(v * 9, p[1] * 2.2) * .6 + rausch(v * 22, p[1] * 7) * .4; let c = M(M("#5b4a40", "#8a7364", r), M("#b0683c", "#cf8a55", r), weich(H * .34, H * .56, p[1])); return wi && n[1] > .5 ? SCHNEE : c; };
  B.rohr(stamm, bark, 12); const bei = t => { const f = t * 13, a = Math.min(12, Math.floor(f)); return [0, 1, 2, 3].map(k => misch(stamm[a][k], stamm[a + 1][k], f - a)); };
  for (let i = 0; i < o.aeste; i++) { const t = (i + w() * .6) / o.aeste, y = misch(.54, .99, t), s = bei(y), a = i * 2.39996 + w(), st = misch(8, 58, t) * Math.PI / 180, l = o.breite / 2 * Math.sin(Math.PI * klemm(t * .8 + .22)) ** .7 * (.65 + w() * .5);
    ast(B, s, [Math.cos(a) * Math.cos(st), Math.sin(st), Math.sin(a) * Math.cos(st)], l, s[3] * .42 + .02, 0, { knick: .55, zug: [.35, .5], teile: [7, 3], lang: .42, winkel: 50, ab: .35, ende: (P) => { const e = P.at(-1), m = P[P.length - 2]; for (const q of [e, m]) for (let j = 0; j < 46; j++) { const d = norm([(w() - .5) * 2, w() * 1.3 - .25, (w() - .5) * 2]), g = M(K[Math.floor(w() * 97) % 3], "#7b9a5c", d[1] * .35); B.laub(add(q, d, .06), d, [(w() - .5), 1, .4], .30 + w() * .16, .05, mal(g, .85 + w() * .3), 1.5); } if (wi) for (let j = 0; j < 22; j++) B.laub([e[0] + (w() - .5) * .5, e[1] + .22 + w() * .08, e[2] + (w() - .5) * .5], [w() - .5, 0, w() - .5], [0, 1, .2], .28, .2, SCHNEE, 2); } }, bark); }
  return B;
}
/* Strauch: viele Stämmchen aus dem Boden */
function strauch(jahr, o) {
  const B = new Baum(o.saat), w = B.w, wi = jahr === "winter", K = LAUB[o.laub][jahr]?.map(F), farbe = rinde("#6b5a48", "#8d7a63", 0, wi), L = o.blatt ?? .2;
  const ende = (P, re, stufe, l) => { if (!K) return; for (let i = 0; i < (o.dichte ?? 14); i++) { const f = (.2 + .8 * w()) * (P.length - 1), a = Math.min(P.length - 2, Math.floor(f)), p = [0, 1, 2].map(k => misch(P[a][k], P[a + 1][k], f - a) + (w() - .5) * L * 1.5); if (p[1] < .04) continue; const c = M(K[Math.floor(w() * 97) % K.length], K[Math.floor(rausch(p[0] * 2, p[1] * 2) * 97) % K.length], .5); B.laub(p, [re[a][0] + (w() - .5) * 1.4, (w() - .6), re[a][2] + (w() - .5) * 1.4], [(w() - .5) * .9, .85, w() * .8], L * (.7 + w() * .6), L * (.5 + w() * .25), mal(c, .85 + w() * .32)); } };
  for (let i = 0; i < o.triebe; i++) { const a = i * 2.4 + w(), s = (o.steil ?? 62) * (.75 + w() * .45) * Math.PI / 180; ast(B, [Math.cos(a) * .18 * o.breite * w(), 0, Math.sin(a) * .18 * o.breite * w()], [Math.cos(a) * Math.cos(s), Math.sin(s), Math.sin(a) * Math.cos(s)], o.hoehe * (.65 + w() * .5), .022 * o.hoehe ** .5, 0, { knick: .4, zug: [o.zug ?? -.35, -.1], teile: wi ? [7, 4] : [6, 3], lang: .42, winkel: 46, ab: .2, ende }, farbe); }
  return B;
}
/* Wurmfarn: Trichter aus Wedeln */
function farn(jahr, o) {
  const B = new Baum(o.saat), w = B.w, K = { fruehling: ["#86b04a", "#9cc25a"], sommer: ["#5f9440", "#76a84c"], herbst: ["#b98a3c", "#9c6a30", "#8b8f42"] }[jahr].map(F);
  for (let i = 0; i < o.wedel; i++) { const a = i / o.wedel * 6.283 + (w() - .5) * .5, l = o.hoehe * (.8 + w() * .45), N = 22, P = []; let q = [0, 0, 0], s = 1.25 - w() * .25; for (let j = 0; j <= N; j++) { P.push([...q, .008 * (1 - j / N) + .002]); q = add(q, [Math.cos(a) * Math.cos(s), Math.sin(s), Math.sin(a) * Math.cos(s)], l / N); s -= (.045 + .055 * j / N) * (o.bogen ?? 1); }
    B.rohr(P, () => F("#7a7a3c"), 3); const quer = [-Math.sin(a), 0, Math.cos(a)], c0 = K[Math.floor(w() * 97) % K.length]; for (let j = 2; j <= N; j++) for (const v of [1, -1]) for (const h of [0, .5]) { const p = P[Math.min(N, j)], t = (j + h) / N, b = l * .30 * Math.sin(Math.PI * klemm(t * .86 + .13)) ** .8, vor = norm(add(P[Math.min(N, j)], P[j - 1], -1)), d = norm(add(mal(quer, v), vor, .45)); B.laub(add(p, vor, h * l / N), [d[0], d[1] - .12, d[2]], add([0, 1, 0], vor, -.3), b, l * .042, mal(c0, .82 + w() * .32)); } }
  return B;
}
/* Stubben, liegender Stamm, Findling */
const HOLZ = (f, v) => M("#c9a877", "#9c7848", (Math.sin(f * 34 + Math.sin(v * 12.566) * .5) * .5 + .5) * .5 + rausch(f * 6, v * 9) * .35);
function stubben(jahr, o) {
  const B = new Baum(o.saat), wi = jahr === "winter", h = o.hoehe, r = o.r, R = (t, w) => r * (1 + .5 * Math.exp(-t * 7) * (.55 + .6 * Math.max(0, Math.sin(w * 5 + o.saat))) + .035 * Math.sin(w * 7) + .03 * rausch(w * 9, t * 2)), f = (u, v, n, p) => { const q = rausch(v * 60, p[1] * 5) * .55 + rausch(v * 150, p[1] * 14) * .45; return M("#4b3e35", "#8f7b68", o.nah ? q * .62 + rausch(v * 420, p[1] * 40) * .22 + rausch(v * 1100, p[1] * 130) * .16 : q); }, n = o.nah ? 260 : 26;
  B.rohr(Array.from({ length: n }, (_, i) => { const t = i / (n - 1); return [0, h * t, 0, w => R(t, w)]; }), f, o.nah ? 900 : 110, (q, v) => wi ? SCHNEE : HOLZ(q, v));
  if (!wi) moos(B, o.nah ? 60000 : 5200, w => { const a = w() * 6.283, t = w(); if (w() < .12) { const q = (.75 + .25 * w()) * r; return [[Math.cos(a) * q, h + .01, Math.sin(a) * q], [0, 1, 0], .55]; } const q = R(t, a) + .004; return [[Math.cos(a) * q, h * t, Math.sin(a) * q], [Math.cos(a), .75 * (1 - t) + .1, Math.sin(a)], .42]; }); return B;
}
function liegend(jahr, o) {
  const B = new Baum(o.saat), wi = jahr === "winter", l = o.lang, r = o.r, f = (u, v, n, p) => { const q = rausch(p[0] * 3, v * 60) * .55 + rausch(p[0] * 9, v * 130) * .45, c = M("#4e4138", "#8d7a69", o.nah ? q * .62 + rausch(p[0] * 34, v * 420) * .22 + rausch(p[0] * 110, v * 1100) * .16 : q); return wi ? M(c, SCHNEE, weich(.3, .5, n[1] + (q - .5) * .4)) : c; }, A = t => [l * (t - .5), r * (1.0 - t * .30) + Math.sin(t * 5) * .03, Math.sin(t * 3) * .12, r * (1 - t * .34) * (1 + .1 * rausch(t * 14, 5))];
  B.rohr(Array.from({ length: o.nah ? 2200 : 70 }, (_, i) => A(i / (o.nah ? 2199 : 69))), f, o.nah ? 500 : 80, HOLZ); { const e = A(0), P = [[e[0] + .02, e[1], e[2], e[3]], [e[0], e[1], e[2], e[3]]]; B.rohr(P, f, 40, HOLZ); }
  for (const [t, a, z] of [[.3, 60, .5], [.52, 118, .34], [.74, 52, .62]]) { const x = l * (t - .5), P = []; for (let i = 0; i <= 5; i++) P.push([x + Math.cos(a / 57.3) * z * i / 5, r * 1.2 + Math.sin(a / 57.3) * z * i / 5 + r * .3, .12 * i / 5, .05 * (1 - i / 6)]); B.rohr(P, f, 10, HOLZ); }
  if (!wi) moos(B, o.nah ? 150000 : 15000, w => { const t = w(), a = w() * 6.283, e = A(t), n = [0, Math.sin(a), Math.cos(a)]; return [[e[0], e[1] + n[1] * e[3], e[2] + n[2] * e[3]], n, .5]; }); return B;
}
function stein(jahr, o) {
  const B = new Baum(o.saat), wi = jahr === "winter", nu = 70, nv = 100, P = (u, v) => { const a = u * Math.PI, b = v * 2 * Math.PI, n = [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)], k = 1 + .30 * (rausch(n[0] * 1.6 + o.saat, n[1] * 1.6 + n[2] * 1.3) - .5) + .12 * (rausch(n[0] * 5 + 9, n[1] * 5 + n[2] * 4) - .5), e = 1 / Math.max(Math.abs(n[0]), Math.abs(n[1]) * 1.1, Math.abs(n[2])); const s = misch(1, e, .45) * k; return [n[0] * s * o.b, Math.max(-.02, n[1] * s * o.h * .62 + o.h * .42), n[2] * s * o.b * .7]; }, ix = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const p = P(i / nu, j / nv), a = add(P(Math.min(1, (i + .6) / nu), j / nv), P(Math.max(0, (i - .6) / nu), j / nv), -1), b = add(P(i / nu, (j + .6) / nv), P(i / nu, (j - .6) / nv), -1); let n = norm(kreuz(b, a)); if (dot(n, [p[0], p[1] - o.h * .4, p[2]]) < 0) n = mal(n, -1); if (i === 0) n = [0, 1, 0]; const r = rausch(p[0] * 7, p[1] * 7 + p[2] * 5); let c = M("#7d7f7a", "#a7a69d", r); c = M(c, "#c9cbb2", weich(.72, .8, rausch(p[0] * 11 + 4, p[1] * 11)));  if (wi) c = M(c, SCHNEE, weich(.35, .55, n[1] + (r - .5) * .3)); ix.push(B.punkt(p, n, c, 0, klemm(.35 + p[1] / o.h))); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = ix[i * (nv + 1) + j], b = ix[(i + 1) * (nv + 1) + j]; B.I.push(a, b, a + 1, a + 1, b, b + 1); }
  if (!wi) { const D = B.D.slice(); moos(B, 9000, w => { const i = Math.floor(w() * nu * .7) * (nv + 1) + Math.floor(w() * nv), q = i * 11; return [[D[q] + (w() - .5) * .04, D[q + 1], D[q + 2] + (w() - .5) * .04], [D[q + 3], D[q + 4], D[q + 5]], .62]; }); } return B;
}
/* Moospolster: feine Halme auf allem, was nach oben zeigt */
function moos(B, n, wo) { const w = B.w; for (let i = 0; i < n; i++) { const q = wo(w); if (!q) continue; const [p, nn, k] = q; if (nn[1] * .8 + (rausch(p[0] * 2.6 + 7, p[2] * 2.6 + p[1] * 2) - .5) * 1.5 < (k ?? .45)) continue; const d = norm([nn[0] + (w() - .5) * 1.4, nn[1] + (w() - .5) * 1.2, nn[2] + (w() - .5) * 1.4]); B.laub(p, d, [nn[0], nn[1] + .6, nn[2] + .3], .035 + w() * .03, .013 + w() * .01, mal(M(M("#6f8a44", "#8fa85a", w()), "#a9b96c", rausch(p[0] * 9, p[2] * 9) * .6), .8 + w() * .35), 1.5); } return B; }
/* Hochsitz: Leiter und Kanzel aus Stangen */
function hochsitz(jahr) {
  const B = new Baum(5), wi = jahr === "winter", f = rinde("#7a6a58", "#a08e76", 0, wi), st = (a, b, r = .06) => B.rohr([[...a, r], [...[0, 1, 2].map(i => (a[i] + b[i]) / 2), r], [...b, r]], f, 7), H = 3.4, brett = (x0, x1, y0, y1, z, z1 = z) => { for (let i = 0, n = 6; i < n; i++) { const a = y0 + (y1 - y0) * i / n, b = y0 + (y1 - y0) * (i + .9) / n, c = M("#7d6c58", "#a8957b", rausch(i * 3.1, x0 * 3 + z)), k = [[x0, a, z], [x1, a, z1], [x1, b, z1], [x0, b, z]].map(p => B.punkt(p, norm([z1 - z, .1, x1 - x0]), c, 0)); B.I.push(k[0], k[1], k[2], k[0], k[2], k[3]); } };
  for (const x of [-.62, .62]) for (const z of [-.55, .55]) st([x * 1.35, 0, z * 1.35], [x, H + (z > 0 ? 1.95 : 1.75), z], .065); st([-.8, 1.2, .72], [.72, 2.7, .64], .04); st([.8, 1.2, .72], [-.72, 2.7, .64], .04); for (const y of [H, H + .02]) { st([-.75, y, .6], [.75, y, .6]); st([-.75, y, -.6], [.75, y, -.6]); }
  brett(-.66, .66, H, H + .95, .58); brett(-.66, -.66, H, H + .95, -.58, .58); brett(.66, .66, H, H + .95, -.58, .58); for (let i = 0; i < 9; i++) { const z = -.85 + i * .2, y = H + 1.78 + (z + .85) * .16; const c = wi ? SCHNEE : M("#6b5d4e", "#8f7d68", rausch(i * 2.3, 1)), k = [[-.9, y, z], [.9, y, z], [.9, y + .03, z + .2], [-.9, y + .03, z + .2]].map(p => B.punkt(p, [0, 1, .2], c, 0)); B.I.push(k[0], k[1], k[2], k[0], k[2], k[3]); } st([-.92, H + 2.02, .92], [.92, H + 2.02, .92], wi ? .09 : .05);
  for (const x of [.95, 1.35]) st([x + .75, 0, .5], [x - .28, H + .35, .5], .045); for (let i = 1; i < 11; i++) { const t = i / 11, x = .95 + .75 - 1.03 * t, y = (H + .35) * t; st([x - .03, y, .5], [x + .43, y, .5], .03); } return B;
}
const ARTEN = {
  buche1: [40, j => laubbaum(j, { saat: 21, laub: "buche", hoehe: 24, breite: 13.5, dick: .42, ab: .16, aeste: 46, rinde: wi => rinde("#77756c", "#9d9b8f", .55, wi, .6), dichte: 44, teile: [9, 5] })],
  buche2: [38, j => laubbaum(j, { saat: 58, laub: "buche", hoehe: 19, breite: 11, dick: .32, ab: .2, aeste: 38, rinde: wi => rinde("#77756c", "#9d9b8f", .45, wi, .6), dichte: 44, teile: [9, 5], schief: .12 })],
  eiche: [40, j => laubbaum(j, { saat: 33, laub: "eiche", hoehe: 18, breite: 16, dick: .55, ab: .2, aeste: 34, rinde: wi => rinde("#544a40", "#857668", .6, wi, 1.4), knick: .62, astdick: .5, krumm: .015, steil: [18, 66], dichte: 46, blatt: .27, teile: [9, 5] })],
  birke: [40, j => laubbaum(j, { saat: 72, laub: "birke", hoehe: 18, breite: 7.6, dick: .19, ab: .26, aeste: 40, rinde: wi => (u, v, n, p) => { const q = rausch(v * 4 + p[0] * 2, p[1] * 5.5), t = weich(.66, .74, q) * weich(.02, .1, 1); let c = M("#e9e6de", "#cfcac0", rausch(v * 9, p[1] * 2)); c = M(c, "#3b3733", t * .85 + weich(.9, .1, p[1]) * .6); if (p[1] > 6 && Math.hypot(p[0], p[2]) > .9) c = M("#6d5a50", "#8d7a6d", q); return wi && n[1] > .6 ? SCHNEE : c; }, steil: [48, 74], zug: [-.15, -1.1, -1.4], teile: [9, 4], lang: .42, dichte: 27, blatt: .2, haengt: -.5, streu: 1.1 })],
  fichte1: [40, j => fichte(j, { saat: 13, hoehe: 25, breite: 8, dick: .32, zweige: 13, quirl: .5 })],
  fichte2: [40, j => fichte(j, { saat: 47, hoehe: 18, breite: 6.6, dick: .24, zweige: 14 })],
  fichte3: [56, j => fichte(j, { saat: 88, hoehe: 5.2, breite: 3, dick: .09, zweige: 22, quirl: .27, nadel: .62, ab: .02 })],
  kiefer: [38, j => kiefer(j, { saat: 29, hoehe: 23, breite: 9, dick: .34, aeste: 20 })],
  hasel: [70, j => strauch(j, { saat: 17, laub: "hasel", hoehe: 3.4, breite: 3, triebe: 15, blatt: .19, dichte: 13 })],
  busch: [90, j => strauch(j, { saat: 65, laub: "buche", hoehe: 1.5, breite: 2.6, triebe: 17, blatt: .12, dichte: 11, steil: 48 })],
  farn: [130, j => j === "winter" ? null : farn(j, { saat: 9, hoehe: 1.05, wedel: 13 })],
  farn2: [130, j => j === "winter" ? null : farn(j, { saat: 31, hoehe: .8, wedel: 9, bogen: 1.35 })],
  stubben: [170, j => stubben(j, { saat: 4, hoehe: .55, r: .38 })],
  liegend: [110, j => liegend(j, { saat: 8, lang: 5.2, r: .34 })],
  stein1: [150, j => stein(j, { saat: 3, b: .85, h: .9 })],
  stein2: [150, j => stein(j, { saat: 14, b: .55, h: .5 })],
  hochsitz: [64, j => hochsitz(j)],
};
/* Spechtbaum: dicker abgebrochener Stamm nah am Betrachter. Eigenes Blatt (bilder/wald/specht-<art>.webp), weil er viel größer im Bild steht als die anderen */
function spechtbaum(o) {
  const B = new Baum(o.saat), w = B.w, H = o.hoehe, nv = 180, N = 520, bu = o.art === "buche";
  const mitte = y => [Math.sin(y * .55 + o.saat) * .045 + o.neig * y, 0, 0], zacke = a => .55 * Math.max(0, Math.sin(a + .9)) ** 1.5 + .26 * rausch(a * 2.2 + 3, 5) + .13 * rausch(a * 9, 7) + .05 * rausch(a * 26, 9);
  const beule = (a, y) => o.aeste.reduce((s, [b, h, r]) => { const d = Math.atan2(Math.sin(a - b), Math.cos(a - b)); return s + r * .7 * Math.exp(-((d / .34) ** 2) - ((y - h) / .13) ** 2); }, 0);
  const R = (a, y) => o.r * (1 - .035 * y) * (1 + .62 * Math.exp(-y * 3.4) * (.45 + .55 * Math.max(0, Math.sin(a * 5 + 1.2))) + .045 * Math.sin(a * 2 + y * .5) + .05 * (rausch(a * 2.2 + 9, y * .8) - .5)) + beule(a, y) + (bu ? .004 : .016) * (rausch(a * 14 + 3, y * (bu ? 6 : 5)) - .5);
  const P = (a, y) => { const m = mitte(y), r = R(a, y); return [m[0] + Math.cos(a) * r, y, Math.sin(a) * r]; };
  const farbe = (a, y, n) => { let c; const g = rausch(a * 5, y * 1.1) * .6 + rausch(a * 13, y * 3) * .4;
    if (bu) { c = M("#6d6d65", "#a5a497", g); const quer = rausch(a * 3.2 + 2, y * 46); c = M(c, "#5a5a52", weich(.70, .92, quer) * .42); c = M(c, "#b9bdaa", weich(.60, .78, rausch(a * 7 + 40, y * 6 + 9)) * .6); for (const [b, h, r] of o.narben) { const d = Math.atan2(Math.sin(a - b), Math.cos(a - b)) * o.r, e = Math.abs(d) / r, l = (y - h + e * e * .05) / .012; if (e < 1) c = M(c, "#3c3b36", Math.exp(-l * l) * (1 - e * e) * .85); } }
    else { const riss = rausch(a * 16, y * 7) * .55 + rausch(a * 34, y * 17) * .45; c = M("#4a3a30", "#8b7160", riss); const kahl = weich(.50, .56, rausch(a * 1.5 + 6, y * .62 + 2) + .10 * rausch(a * 9, y * 5) - .04); c = M(c, M("#b39a7c", "#8d765d", rausch(a * 40, y * 1.6)), kahl); }
    c = M(c, "#66704a", weich(.35, .9, 1.05 - y / .9 + (rausch(a * 7, y * 5) - .5) * 1.1 - n[0] * .3) * .75); return M(c, bu ? "#7f7a5e" : "#6b5a48", weich(H - .5, H + .2, y) * .5); };
  let alt = null; for (let i = 0; i <= N; i++) { const ring = []; for (let k = 0; k <= nv; k++) { const a = k / nv * 2 * Math.PI, y = i / N * (H + zacke(a)), p = P(a, y), e = .012, u = add(P(a + .03, y), P(a - .03, y), -1), v = add(P(a, y + e), P(a, y - e), -1), n = norm(kreuz(v, u)); ring.push(B.punkt(p, n, farbe(a, y, n), 0, 1)); } if (alt) for (let k = 0; k < nv; k++) B.I.push(alt[k], ring[k], alt[k + 1], alt[k + 1], ring[k], ring[k + 1]); alt = ring; }
  /* Bruch: helles, faseriges Holz nach innen */
  alt = null; for (let i = 0; i <= 14; i++) { const t = i / 14, ring = []; for (let k = 0; k <= nv; k++) { const a = k / nv * 2 * Math.PI, y0 = H + zacke(a), q = 1 - t * .98, y = misch(y0, H + .12 + .3 * rausch(a * 7, t * 6), weich(0, .55, t)) - t * .1, m = mitte(y0), r = R(a, y0) * q; ring.push(B.punkt([m[0] + Math.cos(a) * r, y, Math.sin(a) * r], norm([-Math.cos(a) * .6, .8, -Math.sin(a) * .6 + .3]), M(M("#d1b287", "#94744e", rausch(a * 22, t * 3)), "#54442f", t * .7), 0, 1 - t * .6)); } if (alt) for (let k = 0; k < nv; k++) B.I.push(alt[k], ring[k], alt[k + 1], alt[k + 1], ring[k], ring[k + 1]); alt = ring; }
  /* Aststummel */
  for (const [a, h, r, l, st] of o.aeste) { const s = P(a, h), d = norm([Math.cos(a), st, Math.sin(a)]), Q = []; for (let j = 0; j <= 12; j++) { const t = j / 12; Q.push([...add(s, d, (t - .12) * l).map((v, i) => i === 1 ? v + t * t * l * .22 : v), r * (1 - t * .55) * (1 + .1 * rausch(t * 8, a))]); } B.rohr(Q, (u, v, n, p) => farbe(a + v * 2, p[1] + u, [0, 0, 0]), 22, (f, v) => M(HOLZ(f, v), "#7d6547", .4)); }
  /* Baumpilze: Konsolen, oben graubraun gezont, unten hell */
  for (const [a, h, b] of o.pilze) { const s = P(a, h), d = [Math.cos(a), 0, Math.sin(a)], q = [-Math.sin(a), 0, Math.cos(a)], n = 22, m = 30; for (const oben of [1, 0]) { let vor = null; for (let i = 0; i <= n; i++) { const t = i / n, ring = []; for (let k = 0; k <= m; k++) { const v = (k / m - .5) * Math.PI, x = Math.cos(v) * b * .78 * t, z = Math.sin(v) * b * t, y = oben ? b * .62 * (1 - t ** 2.4) : -b * .10 * (1 - t), p = [0, 1, 2].map(j => s[j] - d[j] * .02 + d[j] * x + q[j] * z + (j === 1 ? y : 0)); ring.push(B.punkt(p, norm(oben ? [d[0] * t * .8 + q[0] * z, .8, d[2] * t * .8 + q[2] * z] : [d[0] * .5, -.5, d[2] * .5 + .3]), oben ? M(M("#6f665b", "#a89a86", Math.sin(t * 24) * .5 + .5), "#d8c4a0", weich(.86, .97, t)) : F("#cbb894"), 0, oben ? 1 : .6)); } if (vor) for (let k = 0; k < m; k++) B.I.push(vor[k], ring[k], vor[k + 1], vor[k + 1], ring[k], ring[k + 1]); vor = ring; } } }
  moos(B, 26000, w => { const a = w() * 6.283, y = w() ** 1.9 * 1.5, p = P(a, y); if (rausch(a * 3, y * 4) < .35 + y * .25) return null; return [p, [Math.cos(a), .7, Math.sin(a)], .2]; });
  /* Umriss alle 10 cm: linker und rechter Rand in Metern, dort sitzen die Spechte */
  B.umriss = Array.from({ length: Math.round((H - .1) * 10) }, (_, i) => { let l = 9, r = -9; for (let a = 0; a < 6.3; a += .05) { const x = P(a, i / 10)[0]; l = Math.min(l, x); r = Math.max(r, x); } return [+l.toFixed(3), +r.toFixed(3)]; });
  return B;
}
const SPECHTBAUM = {
  buche: () => spechtbaum({ art: "buche", saat: 12, hoehe: 4.25, r: .22, neig: -.012, aeste: [[2.75, 3.72, .044, .44, .75], [.15, 3.35, .036, .26, .6], [.45, 1.75, .03, .10, .5]], narben: [[1.75, 1.5, .10], [1.1, 2.6, .08], [2.0, .95, .07], [1.35, 3.5, .08]], pilze: [[.35, 1.2, .11], [.55, 1.45, .08], [2.62, .75, .075]] }),
  fichte: () => spechtbaum({ art: "fichte", saat: 31, hoehe: 4.4, r: .20, neig: .008, aeste: [[2.9, 3.95, .02, .4, .1], [.2, 3.6, .018, .36, .05], [.5, 2.75, .017, .3, -.05], [3.0, 1.45, .014, .2, -.1], [.1, 1.4, .014, .2, -.1]], narben: [], pilze: [[.5, .85, .085]] }),
};
