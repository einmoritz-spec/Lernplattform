/* Berge der Startseite: eine Schulter an der Baumgrenze, dahinter die Felswände.
   Die Berge sind aus echten Höhendaten gerechnet (Wilder Kaiser von Süden, tools/alpen/LIES_MICH.md) und liegen als Farbe je Jahreszeit und als Sonnenlicht aus fünf Richtungen
   in bilder/alpen. Hier werden Farbe, Sonne und Himmelslicht für die Uhrzeit verrechnet, deshalb wandern die Schatten über den Tag und das Alpenglühen liegt auf den Gipfeln.
   Lage: SzGrund.alpen (szene-grund.js) */
window.SzAlpen = (() => {
"use strict";
const { rgb, mix, css, klemm, weich, wuerfel, leinwand, fbm, rausch } = Szene, { KLEID } = SzGrund;

/* ---------- Bilder: Farbe der Jahreszeit und nur die Lichtrichtungen, die gerade gebraucht werden ---------- */
const RICHTUNG = [0, .2, .5, .8, 1];                                     // Stand der Sonne von links (0) nach rechts (1)
const geholt = new Map();
function lage(st) {
  const { g, h } = st; let u; if (g.sonne || !st.zeit) u = st.zeit ? klemm((h.h - h.auf) / (h.unter - h.auf)) : .42; else u = klemm(g.x / st.breit);
  let i = 0; while (i < 3 && u > RICHTUNG[i + 1]) i++; return { u, a: i, b: i + 1, t: klemm((u - RICHTUNG[i]) / (RICHTUNG[i + 1] - RICHTUNG[i])) };
}
function hole(n, dann) {
  const da = geholt.get(n); if (da) return da; const img = new Image(), e = { img: null, fertig: false }; geholt.set(n, e);
  const zu = ok => { if (e.fertig) return; e.fertig = true; e.img = ok ? img : null; if (!ok) setTimeout(() => geholt.delete(n), 60000); dann(); }; img.src = n[0] === "/" ? BILDORT + `bilder${n}` : BILDORT + `bilder/alpen/${n}.webp`; img.decode().then(() => zu(true), () => zu(false)); setTimeout(() => zu(false), 15000); return e;
}
const namen = st => { const k = st.held ? "-k" : "", { a, b } = lage(st); return [`berge-${st.jahr}${k}`, `ao${k}`, `dunst${k}`, `licht-${a}${k}`, `licht-${b}${k}`]; };
const mattenNamen = st => { const w = st.jahr === "winter" ? "-w" : "", k = st.matte.hk ? "-k" : "", { a, b } = lage(st); return [`matte-${st.jahr}${k}`, `matte-ao${w}${k}`, `matte-licht-${a}${w}${k}`, `matte-licht-${b}${w}${k}`, `matte-fels${w}${k}`]; };
let wartet = null;
/* true, wenn alle Bilder da sind (oder nicht kommen). Sonst meldet sich dann(), sobald die zuletzt gewünschten da sind, auch wenn sie schon eine frühere Zeichnung bestellt hat */
function bilder(st, dpr, dann) {
  const L = [...namen(st), ...mattenNamen(st)], da = () => L.every(n => geholt.get(n)?.fertig), e = wartet = { da, dann }; for (const n of L) hole(n, () => { const w = wartet; if (w?.da()) { wartet = null; w.dann(); } });
  if (!da()) return false; if (wartet === e) wartet = null; return true;
}

/* ---------- Berge im Licht der Uhrzeit ---------- */
const LIN = Float32Array.from({ length: 256 }, (_, i) => (i / 255) ** 2.2), QUAD = Float32Array.from({ length: 256 }, (_, i) => (i / 255) ** 2), HIMMEL = Float32Array.from({ length: 256 }, (_, i) => (i / 255) ** 1.35);
const KURVE = Uint8ClampedArray.from({ length: 4097 }, (_, i) => 255 * Math.min(1, 1.05 * (1 - Math.exp(-i / 4096 * 5)) ** (1 / 2.2)));   // Belichtung: x von 0 bis 4
/* Sonne und Himmelslicht der Stunde */
function stunde(st) {
  const { h } = st;
  /* Sonne: tief steht sie rot und trifft nur noch die Höhen (Alpenglühen), nachts scheint der Mond */
  const tags = st.g.sonne || !st.zeit, li = h.licht.map(v => v ** 1.9), hell = Math.max(...h.licht), mond = tags ? 0 : st.mondhell * h.nacht, lin = f => f.map(v => (v / 255) ** 2.2), HH = st.zeit ? h.H : 40;
  const tief = weich(16, 0, HH), sf = tags ? mix([1, .97, .90], [1.0, .50, .27], tief) : [.55, .70, 1], stark = tags ? 3.3 * weich(-3.2, 5, HH) * (1 - .25 * tief) * (st.dunkel ? .16 : 1) : .20 * mond, sonne = sf.map(v => v * stark);
  const him = lin(mix(h.farben[0], h.farben[1], .5)).map((v, i) => v / Math.max(...lin(mix(h.farben[0], h.farben[1], .5)))), amb = him.map((v, i) => (.46 * v + .04) * (.35 * li[i] + .65 * hell ** 1.9) * (st.dunkel ? .8 : 1) + (tags ? 0 : (.016 + .012 * mond) * [.5, .7, 1.1][i]));
  return { sonne, amb, tags, HH, tief, lin };
}
/* Licht auf Vögeln und Säugetieren, passend zur gerechneten Matte: Steht die Sonne tief, liegt der Boden fast im Schatten */
function tierlicht(st) {
  const { sonne, amb, tags, HH } = stunde(st), flach = tags ? .25 + .75 * weich(0, 20, HH) : 1; return sonne.map((v, i) => klemm(((.62 * v * flach + 1.7 * amb[i]) / 2.05) ** (1 / 2.2), .05, 1));
}
let bild0 = null, schluessel = "";
function* berge(c, st, dpr) {
  const { berg: P, h, held, breit: B, wl, hoch } = st, k = held ? "-k" : "", D = hoch - wl, [f, ao, du, l0, l1] = namen(st).map(n => geholt.get(n)?.img), { a, b, t } = lage(st); if (!f || !ao || !l0 || !l1) return;
  /* Ausschnitt des Bergbilds, der im Fenster liegt */
  const F0 = held ? 440 : 0, F1 = held ? 2120 : P.MB, m0 = klemm(-P.x0 / P.k, F0, F1), m1 = klemm((B - P.x0) / P.k, F0, F1), q = f.naturalWidth / (F1 - F0), sx = (m0 - F0) * q, sb = (m1 - m0) * q, unten = klemm((wl + D * .16 - P.y0) / P.k / P.MH), sh = f.naturalHeight * unten;
  const W = Math.round(Math.min(sb, (m1 - m0) * P.k * dpr)), H = Math.round(W * sh / sb), key = [st.jahr, W, H, Math.round(sx), Math.round(h.H * 5), Math.round(t * 40), a, st.zeit, st.dunkel, st.g.sonne, Math.round(st.nacht * 20)].join();
  const hin = () => c.drawImage(bild0, P.x0 + m0 * P.k, P.y0, (m1 - m0) * P.k, P.MH * P.k * unten); if (key === schluessel) return hin();
  const lies = (img, grau) => { const z = leinwand(W, H), x = z.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; const r = img.naturalWidth / f.naturalWidth; x.drawImage(img, sx * r, 0, sb * r, img.naturalHeight * unten, 0, 0, W, H); return x.getImageData(0, 0, W, H); };
  const I = lies(f), Z = I.data; yield; const A = lies(ao).data; yield; const L0 = lies(l0).data; yield; const L1 = lies(l1).data; yield; const N = du ? lies(du).data : null; yield;
  const { sonne, amb, tags, HH, tief, lin } = stunde(st);
  /* Höhe, bis zu der die tiefe Sonne hinunterreicht: 0 unten .. 1 Gipfel */
  const grenze = tags ? (1.5 - HH) / 5.2 : -1, dunst = lin(mix(mix(h.farben[2], h.farben[1], .5), h.schein, .25 * tief)).map(v => v * .66), dk = (st.jahr === "herbst" ? 1.0 : .86) * (1 + .5 * weich(20, 2, HH));
  const wi = st.jahr === "winter", SL = [0, 1, 2].map(i => sonne[i] * 1024 * (wi ? .55 : 1)), AL = [0, 1, 2].map(i => amb[i] * 1024 * (wi ? [.62, .68, .78][i] : 1)), DU = dunst.map(v => v * 1024);
  for (let y = 0, p = 0; y < H; y++) {
    const hoehe = 1 - y / H, tor0 = klemm((hoehe - grenze) / .22);
    for (let x = 0; x < W; x++, p += 4) {
      if (!Z[p + 3]) continue; const s = (QUAD[L0[p]] * (1 - t) + QUAD[L1[p]] * t) * tor0, o = HIMMEL[A[p]], n = N ? N[p] / 255 / 2.5 * dk * 1.6 : 0, m = 1 - n;
      Z[p] = KURVE[Math.min(4096, (LIN[Z[p]] * (s * SL[0] + o * AL[0]) * m + DU[0] * n) | 0)]; Z[p + 1] = KURVE[Math.min(4096, (LIN[Z[p + 1]] * (s * SL[1] + o * AL[1]) * m + DU[1] * n) | 0)]; Z[p + 2] = KURVE[Math.min(4096, (LIN[Z[p + 2]] * (s * SL[2] + o * AL[2]) * m + DU[2] * n) | 0)];
    }
    if (y % 12 === 11) yield;
  }
  bild0 = leinwand(W, H); bild0.getContext("2d").putImageData(I, 0, 0); schluessel = key; hin();
}

/* ---------- Talnebel: liegt morgens zwischen Bergwald und Matte, im Herbst am dichtesten, nicht an jedem Tag ----------
   Weiche Schwaden, nach allen Seiten auslaufend. Die Matte wird danach darüber gezeichnet, vorn steht er also nie im Weg */
function talnebel(c, st) {
  if (!st.zeit) return; const { h, breit: B, hoch, wl } = st, D = hoch - wl, tag = Math.floor((+st.d - st.d.getTimezoneOffset() * 6e4) / 864e5), w = wuerfel(tag), laune = .35 + .65 * w(), morgen = weich(h.auf - 1.4, h.auf + .3, h.h) * weich(h.auf + 4.2, h.auf + 1.6, h.h), nachts = h.nacht * .35, st0 = { fruehling: .55, sommer: .5, herbst: .95, winter: .45 }[st.jahr] * laune * Math.max(morgen, nachts); if (st0 < .04) return;
  const f = mix(mix(h.farben[2], [255, 255, 255], .45 * (1 - h.nacht)), h.schein, .25 * h.tief), q = .5, W = Math.ceil(B * q), oben = wl - D * .55, H = Math.ceil(D * .95 * q), n = leinwand(W, H), x = n.getContext("2d"), z = wuerfel(tag + 7);
  for (let i = 0; i < 46; i++) { const r = B * (.07 + .15 * z()) * q, X = z() * W, Y = H * (.44 + .34 * z() * z() - .22 * z()), a = .16 + .20 * z(); x.save(); x.translate(X, Y); x.scale(1, .16 + .12 * z()); const G = x.createRadialGradient(0, 0, 0, 0, 0, r); G.addColorStop(0, css(f, a)); G.addColorStop(.5, css(f, a * .5)); G.addColorStop(1, css(f, 0)); x.fillStyle = G; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.restore(); }
  c.save(); c.globalAlpha = Math.min(1, st0 * 1.15); c.imageSmoothingQuality = "high"; c.drawImage(n, 0, oben, B, H / q); c.restore();
}

/* ---------- Matte davor: ein räumliches Modell (tools/alpen/matte.py), genauso ins Licht der Uhrzeit gesetzt ----------
   Bergsee: im Bild ausgespart, darunter liegt die Spiegelung. Bäume, Latschen und Felsen gehören zum Modell, deshalb stimmen Verdeckung, Schatten und Licht. Ihre Maße (SzGrund.alpen, MATTE) brauchen nur die Tiere */
const ebenen = function* () { return []; };
let matte0 = null, matteKey = "";
/* Matte im Licht: eine Leinwand in der Größe des sichtbaren Ausschnitts, dazu die Felsen allein */
function* matteRechnen(st, dpr) {
  const M = st.matte, [f, ao, l0, l1, fe] = mattenNamen(st).map(n => geholt.get(n)?.img), { a, t } = lage(st); if (!f || !ao || !l0 || !l1) return null;
  const m0 = klemm(-M.x0 / M.k, 0, M.W), m1 = klemm((st.breit - M.x0) / M.k, 0, M.W), q = f.naturalWidth / M.W, un = klemm((st.hoch - M.y0) / M.k / M.H), W = Math.round(Math.min((m1 - m0) * Math.max(q, 1), (m1 - m0) * M.k * dpr)), H = Math.round(W * M.H * un / (m1 - m0));
  const key = [st.jahr, W, H, Math.round(m0), Math.round(st.h.H * 5), Math.round(t * 40), a, st.zeit, st.dunkel, st.g.sonne, Math.round(st.nacht * 20)].join(); if (key === matteKey) return matte0;
  const lies = img => { const z = leinwand(W, H), x = z.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; const r = img.naturalWidth / M.W; x.drawImage(img, m0 * r, 0, (m1 - m0) * r, img.naturalHeight * un, 0, 0, W, H); return x.getImageData(0, 0, W, H); };
  const I = lies(f), Z = I.data; yield; const A = lies(ao).data; yield; const L0 = lies(l0).data; yield; const L1 = lies(l1).data; yield; const { sonne, amb, tags, HH } = stunde(st), tor = tags ? weich(-1.2, 3.2, HH) : 1, wi = st.jahr === "winter", SL = sonne.map(v => v * 1024 * tor * (wi ? .40 : 1)), AL = amb.map((v, i) => v * 1024 * (wi ? [.50, .56, .66][i] : 1));   // Schnee ist hell: knapper belichten
  for (let y = 0, p = 0; y < H; y++) { for (let x = 0; x < W; x++, p += 4) { if (!Z[p + 3]) continue; const s = QUAD[L0[p]] * (1 - t) + QUAD[L1[p]] * t, o = HIMMEL[A[p]]; for (let i = 0; i < 3; i++) Z[p + i] = KURVE[Math.min(4096, (LIN[Z[p + i]] * (s * SL[i] + o * AL[i])) | 0)]; } if (y % 12 === 11) yield; }
  const c = leinwand(W, H); c.getContext("2d").putImageData(I, 0, 0); let fels = null; if (fe) { const F = lies(fe), d = F.data; for (let i = 0; i < d.length; i += 4) { d[i + 3] = Math.min(d[i], Z[i + 3]); d[i] = Z[i]; d[i + 1] = Z[i + 1]; d[i + 2] = Z[i + 2]; } yield; fels = leinwand(W, H); fels.getContext("2d").putImageData(F, 0, 0); }
  matteKey = key; return matte0 = { c, fels, x: M.x0 + m0 * M.k, y: M.y0, b: (m1 - m0) * M.k, h: H / W * (m1 - m0) * M.k };
}
/* Bergsee: Himmel und Berge gespiegelt, am fernen Ufer die Matte, dazu der grünblaue Ton klaren Schmelzwassers */
function see(c, st, m, himmel) {
  const M = st.matte, S = { x: M.see[0], y: M.see[1], rx: M.see[2], ry: M.see[3] }, X = M.x0 + S.x * M.k, Y = M.y0 + S.y * M.k, rx = S.rx * M.k * 1.3, ry = S.ry * M.k * 1.45, hz = M.y0 + M.HO * M.k, { breit: B, hoch } = st, q = c.canvas.width / B, o = Y - ry, x0 = Math.max(0, X - rx), b = Math.min(B, X + rx) - x0; if (b < 4) return;
  const tief = Math.ceil(ry * 2 + (Y - hz) * 2) + 20, y0 = Math.max(0, Math.floor(2 * hz - Y - ry * 1.2) - 4), z = leinwand(Math.ceil(b * q), Math.ceil((hz - y0) * q)), x = z.getContext("2d"); x.setTransform(q, 0, 0, q, -x0 * q, -y0 * q);
  for (const e of himmel) x.drawImage(e, 0, 0, B, e === himmel[2] ? hoch * .8 : hoch); x.drawImage(c.canvas, 0, 0, B, hoch);
  c.save(); c.beginPath(); c.rect(x0, o, b, ry * 2); c.clip();
  for (let y = o; y < Y + ry; y += .8) { const t = (y - o) / (2 * ry), qy = 2 * hz - y - Math.sin(y * 2.1) * t * .8, w = Math.sin(y * 1.7) * (.3 + t * 1.2) * st.s; c.drawImage(z, 0, klemm((qy - y0) * q, 0, z.height - 2), z.width, 1.5, x0 + w, y, b, 1.1); }
  /* fernes Ufer spiegelt sich dunkel im Wasser */
  const L = st.ton.L, G = c.createLinearGradient(0, o, 0, Y + ry), U = mix([74, 92, 58], [40, 60, 50], .3).map((v, i) => v * L[i]), W = [26, 74, 80].map((v, i) => v * (.2 + .8 * L[i])); G.addColorStop(0, css(U, .85)); G.addColorStop(.28, css(U, .55)); G.addColorStop(.42, css(W, .20)); G.addColorStop(1, css(W, .55)); c.fillStyle = G; c.fillRect(x0, o, b, ry * 2); c.restore();
}
function* matte(c, st, dpr, himmel) {
  const m = yield* matteRechnen(st, dpr), M = st.matte; st.schichten = [];
  if (m) {
    if (st.jahr !== "winter") see(c, st, m, himmel); yield; c.imageSmoothingQuality = "high"; c.drawImage(m.c, m.x, m.y, m.b, m.h); yield;
    /* Felsen und Bäume, hinter denen Tiere verschwinden: nach Entfernung in Gruppen */
    if (m.fels) { const F = [...M.fels, ...M.baum.filter(b => b[4] > M.F / (M.hk ? 11.5 : 33)).map(([id, x, y, h]) => { const w = h * (/^latsche/.test(id) ? 1.5 : .32); return [x - w, x + w, y - h * 1.03, y]; })].filter(f => (f[3] - f[2]) * M.k > 16).sort((p, q) => p[3] - q[3]), n = Math.min(12, F.length); for (let i = 0; i < n; i++) { const G = F.slice(Math.floor(i * F.length / n), Math.floor((i + 1) * F.length / n)), o = Math.min(...G.map(f => f[2])) - 2, u = Math.max(...G.map(f => f[3])) + 3, k = m.c.width / m.b, z = leinwand(Math.round(st.breit * k), Math.ceil((u - o) * M.k * k)), x = z.getContext("2d"); x.setTransform(k, 0, 0, k, 0, -(M.y0 + o * M.k) * k); x.beginPath(); for (const f of G) x.rect(M.x0 + (f[0] - 2) * M.k, M.y0 + (f[2] - 2) * M.k, (f[1] - f[0] + 4) * M.k, (f[3] - f[2] + 5) * M.k); x.clip(); x.drawImage(m.fels, m.x, m.y, m.b, m.h); st.schichten.push({ c: z, y: M.y0 + o * M.k, h: (u - o) * M.k, fuss: M.y0 + G.reduce((s, f) => s + f[3], 0) / G.length * M.k }); yield; } }
  }
  /* unterster Streifen: dahinter verschwinden Tiere ganz vorn */
  const o = Math.floor(Math.min(...Array.from({ length: 30 }, (_, i) => st.boden(i / 29 * st.breit)))) - 4, h = st.hoch - o, v = leinwand(Math.round(st.breit * dpr), Math.round(h * dpr)), x = v.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, -o * dpr); x.beginPath(); x.moveTo(-5, st.hoch); for (let i = -5; i <= st.breit + 6; i += 3) x.lineTo(i, st.boden(i) - (rausch(i / 2.3, 5) * 5 * st.s)); x.lineTo(st.breit + 6, st.hoch); x.closePath(); x.clip(); if (m) x.drawImage(m.c, m.x, m.y, m.b, m.h); M.vorn = v; M.vornH = h;
}
const fertig = () => { }, bild = () => { }, weg = () => { };
return { tierlicht, talnebel, bilder, berge, ebenen, matte, fertig, bild, weg };
})();
