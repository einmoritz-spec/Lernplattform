/* Verdeckte Übergänge beim Heranzoomen (Entwurf, vier Fassungen): Etwas verdeckt kurz das Bild, dahinter baut js/nah.js die nahe Ansicht fertig auf, beim Aufdecken steht das Tier schon da.
   NahTricks.art = "" (Kamerafahrt wie bisher) | "fernglas" | "kamera" | "laub" | "schwenk"
   js/nah.js ruft: neu(n) beim Antippen (verdeckt sofort) → { zu Versprechen: ganz verdeckt, schnapp(leinwand) unscharfe Fassungen vom ersten nahen Bild, auf() aufdecken, zurueck(mitte) verdecken, mitte() aufrufen, aufdecken, weg() }
   Verdeckt wird nur mit transform und Deckkraft fertiger Bilder. Das rechnet der Browser neben der Seite und bleibt flüssig, während der Aufbau rechnet. Aufgedeckt wird erst, wenn nichts Schweres mehr läuft. */
window.NahTricks = (() => {
"use strict";
const klemm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), misch = (a, b, t) => a + (b - a) * t, weich = (a, b, x) => { const t = klemm((x - a) / (b - a)); return t * t * (3 - 2 * t); }, TAU = Math.PI * 2;
const lw = (b, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(b)); c.height = Math.max(1, Math.round(h)); return c; }, wuerfel = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pause = ms => new Promise(r => setTimeout(r, ms)), fertig = a => a.finished.catch(() => { });
/* Stützstellen einer Bewegung: f(t 0…1) → Eigenschaften */
const film = (el, dauer, f, mehr = {}, n = 36) => el.animate(Array.from({ length: n + 1 }, (_, i) => ({ offset: i / n, ...f(i / n) })), { duration: dauer, fill: "both", easing: "linear", ...mehr });
/* Läuft Bild für Bild, für alles, was erst nach dem Aufbau kommt */
const lauf = (dauer, f, lebt) => new Promise(r => { let t0 = 0; f(0); const g = j => { t0 ||= j; const t = klemm((j - t0) / dauer); if (!lebt()) return r(); f(t); t < 1 ? requestAnimationFrame(g) : r(); }; requestAnimationFrame(g); });
/* Weichzeichnen von Hand (Safari kennt ctx.filter nicht): quer rx, hoch ry, drei Durchgänge */
function weichzeichnen(c, rx, ry = rx) {
  const x = c.getContext("2d", { willReadFrequently: true }), b = c.width, h = c.height, I = x.getImageData(0, 0, b, h), d = I.data; let a = new Float32Array(b * h * 4), z = new Float32Array(b * h * 4); for (let i = 0; i < d.length; i += 4) { const v = d[i + 3] / 255; a[i] = d[i] * v; a[i + 1] = d[i + 1] * v; a[i + 2] = d[i + 2] * v; a[i + 3] = d[i + 3]; }
  const zug = (r, n, m, sn, sm) => { if (r < 1) return; for (let j = 0; j < m; j++) for (let k = 0; k < 4; k++) { const o = j * sm + k, w = 2 * r + 1; let s = 0; for (let i = -r; i <= r; i++) s += a[o + klemm(i, 0, n - 1) * sn]; for (let i = 0; i < n; i++) { z[o + i * sn] = s / w; s += a[o + Math.min(n - 1, i + r + 1) * sn] - a[o + Math.max(0, i - r) * sn]; } } [a, z] = [z, a]; };
  for (let i = 0; i < 3; i++) { zug(Math.round(rx), b, h, 4, b * 4); zug(Math.round(ry), h, b, b * 4, 4); } for (let i = 0; i < d.length; i += 4) { const v = a[i + 3] / 255 || 1; d[i] = a[i] / v; d[i + 1] = a[i + 1] / v; d[i + 2] = a[i + 2] / v; d[i + 3] = a[i + 3]; } x.putImageData(I, 0, 0); return c;
}
const klein = (q, b, h) => { let c = q; while (c.width > b * 2.2) { const k = lw(c.width / 2, c.height / 2); k.getContext("2d").drawImage(c, 0, 0, k.width, k.height); c = k; } const k = lw(b, h); k.getContext("2d").drawImage(c, 0, 0, k.width, k.height); return k; };

/* ---------- Fernglas: drei Ebenen eines 3D-Modells (tools/fernglas), dazu beim Aufdecken das Sehfeld ---------- */
const FG = { b: 1200, h: 744, V: [600, -303.7], M: [600, 515.6], E: [["hinten", 43.09], ["mitte", 36.19], ["vorn", 31.58]] };
let glas = null; const glasLaden = () => glas ||= FG.E.map(([n]) => { const i = new Image(); i.src = `bilder/nah/fernglas-${n}.webp`; i.decode().catch(() => { }); return i; });
const fernglas = {
  bereit: glasLaden,
  decke(o, n, zurueck) { return zurueck ? this.sehfeld(o, n, true) : this.heben(o, n, false); },
  oeffne(o, n, zurueck) { return zurueck ? this.heben(o, n, true) : this.sehfeld(o, n, false); },
  /* Glas ans Auge heben, senken = dieselbe Bewegung rückwärts */
  heben(o, n, senken) {
    o.replaceChildren(); const { W, H } = n, q = Math.min(W * .94, H * .72) / FG.b, nacht = 1 - .5 * klemm(n.st.dunkelheit ?? 0), D = senken ? 620 : 760, dir = { direction: senken ? "reverse" : "normal" }, d0 = FG.E[2][1];
    /* vor = wie weit das Glas schon beim Auge ist. Jede Ebene wächst nach ihrem Abstand, so entsteht Tiefe */
    const ort = t => { const hoch = 1 - (1 - klemm(t / .62)) ** 3, vor = weich(.42, 1, t) ** 1.35, naeh = misch(-7, d0 * .86, vor); return { naeh, x: W / 2 + W * .10 * (1 - hoch), y: misch(H + FG.h * q * .75, H * misch(.60, .47, vor), hoch), r: 9 * (1 - hoch) - 1.5 * Math.sin(hoch * 3.1) }; };
    glasLaden().forEach((q0, i) => { const e = lw(FG.b, FG.h), a = FG.E[i][1]; const x = e.getContext("2d"); x.drawImage(q0, 0, 0); if (nacht < .98) { x.globalCompositeOperation = "source-atop"; x.fillStyle = `rgba(6,10,20,${1 - nacht})`; x.fillRect(0, 0, FG.b, FG.h); }
      e.style.cssText = `width:${FG.b}px;height:${FG.h}px`; e.className = "nt-teil"; o.append(e);
      film(e, D, t => { const p = ort(t), s = a / Math.max(1.2, a - p.naeh) * q, sv = d0 / Math.max(1.2, d0 - p.naeh) * q, vx = 0, vy = -(FG.M[1] - FG.V[1]) * sv; return { transform: `translate(${p.x}px,${p.y}px) rotate(${p.r}deg) translate(${vx}px,${vy}px) scale(${s}) translate(${-FG.V[0]}px,${-FG.V[1]}px)` }; }, dir); });
    const s = document.createElement("div"); s.className = "nt-voll"; s.style.background = "#030405"; o.append(s);
    /* Dauert der Aufbau länger, schimmert im Dunkeln die Vergütung der Linse */ if (senken) return fertig(film(s, D, t => ({ opacity: weich(.62, .93, t) }), dir)); const g = document.createElement("div"); g.className = "nt-voll nt-glanz"; o.append(g); g.animate([{ opacity: 0, transform: "translate(-6%,4%)" }, { opacity: .8, transform: "translate(3%,-2%)" }, { opacity: 0, transform: "translate(9%,-5%)" }], { duration: 2200, delay: D + 120, iterations: Infinity, fill: "backwards", easing: "ease-in-out" });
    return fertig(film(s, D, t => ({ opacity: weich(.70, .93, t) })));
  },
  /* Sehfeld: zwei Kreise finden zusammen, das Bild wird scharf gestellt, dann weitet sich der Blick */
  sehfeld(o, n, zurueck) {
    const { W, H } = n, c = lw(W / 2, H / 2), x = c.getContext("2d"), r0 = Math.min(W * .43, H * .40), D = zurueck ? 420 : 1250, mx = misch(W / 2, n.xE, .7), my = H * .43, weit = Math.hypot(Math.max(mx, W - mx), Math.max(my, H - my)) * 1.12; c.className = "nt-voll"; if (!zurueck) unscharf(o, n, [[1, .16, .40], [1, .34, .62]], D); o.replaceChildren(...[...o.children].filter(e => e.dataset.u), c);
    if (!zurueck) atem(n, D + 700);
    return lauf(D, t0 => { const t = zurueck ? 1 - t0 : t0;
      const auf = zurueck ? weich(0, .35, t) : weich(0, .14, t), g = zurueck ? weich(.25, 1, t) : weich(.60, 1, t) ** 1.6, r = misch(r0 * misch(.80, 1, weich(0, .30, t)), weit, g), a = r0 * misch(misch(.62, .42, weich(.04, .42, t)), 0, weich(0, .6, g));
      x.setTransform(.5, 0, 0, .5, 0, 0); x.globalCompositeOperation = "source-over"; x.fillStyle = "#030405"; x.fillRect(0, 0, W, H);
      const saum = misch(.10, .30, g); for (const s of [-1, 1]) { const X = mx + s * a, G = x.createRadialGradient(X, my, r * (1 - saum), X, my, r); G.addColorStop(0, `rgba(0,0,0,${auf})`); G.addColorStop(.55, `rgba(0,0,0,${auf * .86})`); G.addColorStop(1, "rgba(0,0,0,0)"); x.globalCompositeOperation = "destination-out"; x.fillStyle = G; x.beginPath(); x.arc(X, my, r, 0, TAU); x.fill(); }
      /* feiner Farbsaum am Rand der Linse */ x.globalCompositeOperation = "destination-over"; for (const s of [-1, 1]) { const X = mx + s * a, G = x.createRadialGradient(X, my, r * .84, X, my, r); G.addColorStop(0, "rgba(120,170,255,0)"); G.addColorStop(.6, `rgba(90,140,255,${.16 * auf * (1 - g)})`); G.addColorStop(1, "rgba(150,70,190,0)"); x.fillStyle = G; x.beginPath(); x.arc(X, my, r, 0, TAU); x.fill(); }
      /* nur außen, nicht dort, wo sich die Kreise überschneiden */ x.globalCompositeOperation = "destination-out"; for (const s of [-1, 1]) { const X = mx + s * a, G = x.createRadialGradient(X, my, r * .80, X, my, r * .99); G.addColorStop(0, `rgba(0,0,0,${auf})`); G.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = G; x.beginPath(); x.arc(X, my, r, 0, TAU); x.fill(); }
      c.style.opacity = 1 - weich(.86, 1, t);
    }, () => c.isConnected);
  } };

/* ---------- Kamera: Messfeld springt aufs Tier, sechs Lamellen schließen sich. Jede ist ein Keil von 60 Grad, zusammen bedecken sie immer genau alles außer dem Sechseck ---------- */
let keil = null; const LAM = 6, KB = 820;
function lamelle() {
  if (keil) return keil; const h = KB * Math.sin(TAU / LAM) + 4, c = keil = lw(KB, h), x = c.getContext("2d"), w = TAU / LAM; x.beginPath(); x.moveTo(0, 0); x.lineTo(KB, 0); x.lineTo(KB, h); x.lineTo((h) / Math.tan(w), h); x.closePath(); x.clip();
  const g = x.createLinearGradient(0, 0, -Math.sin(w) * 300 + 260, 300); g.addColorStop(0, "#2c3036"); g.addColorStop(.25, "#1b1e23"); g.addColorStop(1, "#0d0f12"); x.fillStyle = g; x.fillRect(0, 0, KB, h);
  /* Schatten der Nachbarlamelle, feiner Schliff, helle Kante */
  const s = x.createLinearGradient(0, 0, 0, 80); s.addColorStop(0, "rgba(0,0,0,.8)"); s.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = s; x.fillRect(0, 0, KB, 80); const z = wuerfel(5); for (let i = 0; i < 240; i++) { x.strokeStyle = z() < .5 ? "rgba(255,255,255,.018)" : "rgba(0,0,0,.05)"; x.lineWidth = 1; x.beginPath(); x.moveTo(0, z() * h); x.lineTo(KB, z() * h * .2 + i / 240 * h * .8); x.stroke(); }
  x.rotate(w); x.fillStyle = "rgba(190,200,215,.5)"; x.fillRect(0, -1.6, KB * 1.3, 1.6); x.fillStyle = "rgba(190,200,215,.10)"; x.fillRect(0, -5, KB * 1.3, 3.4); return c;
}
function blende(o, n, mx, my, zu, dauer, warte = 0) {
  const { W, H } = n, weit = Math.hypot(Math.max(mx, W - mx), Math.max(my, H - my)) * 1.17, k = weit * 2.1 / KB, L = o.querySelectorAll(".nt-lam"), M = L.length ? [...L] : Array.from({ length: LAM }, () => { const e = lw(KB, lamelle().height); e.getContext("2d").drawImage(lamelle(), 0, 0); e.className = "nt-teil nt-lam"; o.append(e); return e; });
  return Promise.all(M.map((e, i) => fertig(film(e, dauer, t => { const u = zu ? 1 - (t < 1 ? 1 - (1 - t) ** 2.2 : 1) : t ** 1.7 * (1.6 - .6 * t), r = weit * u * 1.02, a = i * TAU / LAM + .5 + u * .62; return { transform: `translate(${mx + Math.cos(a) * r}px,${my + Math.sin(a) * r}px) rotate(${a + TAU / LAM}rad) translate(-1px,-1px) scale(${k})` }; }, { delay: warte }))));
}
const kamera = {
  bereit: lamelle,
  decke(o, n, zurueck) {
    if (zurueck) return blende(o, n, n.W / 2, n.H * .45, true, 200);
    const g = Math.max(74, Math.min(190, Math.max(n.bb, n.bh) * n.s0 * 1.7)), x = klemm(n.x0, g * .5, n.W - g * .5), y = n.y0 - (n.luft ? 0 : n.bh * n.s0 * .45), r = document.createElement("div"); r.className = "nt-mess"; r.style.cssText = `left:${x - g / 2}px;top:${y - g / 2}px;width:${g}px;height:${g}px`; r.innerHTML = "<i></i><i></i><i></i><i></i>"; o.append(r);
    film(r, 230, t => { const u = 1 - (1 - klemm(t / .75)) ** 3; return { opacity: klemm(t * 5), transform: `scale(${misch(1.75, 1, u)})` }; }); setTimeout(() => r.classList.add("scharf"), 190); return blende(o, n, misch(x, n.W / 2, .4), misch(y, n.H / 2, .4), true, 210, 290).then(() => { r.remove(); });
  },
  oeffne(o, n, zurueck) { if (!zurueck) { unscharf(o, n, [[0, 0, 1], [1, .25, .85]], 620); atem(n, 700, 1.05); } return blende(o, n, zurueck ? n.x0 : n.W / 2, zurueck ? n.y0 : n.H * .43, false, zurueck ? 300 : 430); },
  async klick(o, n) { await blende(o, n, n.W / 2, n.H * .43, true, 95); await blende(o, n, n.W / 2, n.H * .43, false, 210); } };

/* ---------- Laub: ganz nah vor dem Auge, deshalb unscharf. Schließt sich von beiden Seiten und wird dann zur Seite gebogen ---------- */
const LF = { fruehling: ["#7fa343", "#9dbd5c", "#64863a", "#b3cd77"], sommer: ["#4d7030", "#67913f", "#3a5826", "#87ab52"], herbst: ["#b8762c", "#a14f28", "#d29a3c", "#7a5a2a"], winter: ["#2f4a3a", "#3f6049", "#223a2f", "#567862"] };
const zweige = new Map();
function zweigBild(jahr, li, i) {
  const k = jahr + li.map(v => Math.round(v * 12)) + i; if (zweige.has(k)) return zweige.get(k); if (zweige.size > 12) zweige.clear(); const B = 300, H = 380, c = lw(B, H), x = c.getContext("2d"), w = wuerfel(i * 91 + 7), F = LF[jahr], ton = (h, m) => { const n = parseInt(h.slice(1), 16); return `rgb(${[n >> 16, n >> 8 & 255, n & 255].map((v, j) => Math.round(klemm(v * m * misch(.22, 1, klemm(li[j])), 0, 255)))})`; }, nah = i % 3;
  /* Wuchs von links nach rechts, Zweige fächern auf. Winter: Fichte mit Schnee */
  const blatt = (X, Y, r, l, f) => { x.save(); x.translate(X, Y); x.rotate(r); x.fillStyle = f; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(l * .25, -l * .42, l * .7, -l * .34, l, 0); x.bezierCurveTo(l * .7, l * .34, l * .25, l * .42, 0, 0); x.fill(); x.restore(); };
  for (let z = 0; z < (nah ? 9 : 12); z++) { let X = -30, Y = H * (.17 + .66 * (z + .5) / (nah ? 9 : 12)) + (w() - .5) * 24, r = (Y / H - .5) * .9 + (w() - .5) * .4; const lang = B * (.62 + w() * .36), n = 26; x.lineCap = "round"; for (let j = 0; j < n; j++) { const X1 = X + Math.cos(r) * lang / n * 1.15, Y1 = Y + Math.sin(r) * lang / n * 1.15; x.strokeStyle = ton("#4a3b2e", .9); x.lineWidth = 7 * (1 - j / n) + 1.5; x.beginPath(); x.moveTo(X, Y); x.lineTo(X1, Y1); x.stroke(); X = X1; Y = Y1; r += (w() - .5) * .16;
      const hell = .55 + .65 * w() * (1 - Math.abs(Y / H - .35)); if (jahr === "winter") { for (const s of [-1, 1]) for (let q = 0; q < 5; q++) { x.strokeStyle = ton(F[Math.floor(w() * 4)], hell); x.lineWidth = 3.4; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(r + s * (.5 + w() * .6)) * 34, Y + Math.sin(r + s * (.5 + w() * .6)) * 34); x.stroke(); } if (w() < .45) { x.fillStyle = ton("#eef4fb", .95); x.beginPath(); x.ellipse(X, Y - 5, 15, 6.5, r, 0, TAU); x.fill(); } } else for (const s of [-1, 1]) if (w() < .8) blatt(X, Y, r + s * (.55 + w() * .6), 34 + w() * 30, ton(F[Math.floor(w() * 4)], hell)); } }
  weichzeichnen(c, [5, 7, 4][nah]);
  /* Zum Rand hin auslaufen, sonst sieht man die Kante des Bilds */ x.globalCompositeOperation = "destination-in"; for (const [x1, y1, a, b] of [[0, H, .0, .16], [B, 0, .0, .10]]) { const g = x.createLinearGradient(0, 0, x1, y1); g.addColorStop(a, x1 ? "#000" : "rgba(0,0,0,0)"); g.addColorStop(b, "#000"); g.addColorStop(1 - (x1 ? .22 : b), "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, B, H); } x.globalCompositeOperation = "source-over"; zweige.set(k, c); return c;
}
const laub = {
  bereit: n => { const st = n?.st || window.Szene?.zustand?.(); if (st?.jahr) for (let i = 0; i < 6; i++) zweigBild(st.jahr, st.h.licht, i); },
  baue(o, n) {
    if (o.laub) return o.laub; const { W, H } = n, li = n.st.h.licht, L = [], m = n.st.jahr === "winter" ? [26, 42, 35] : n.st.jahr === "herbst" ? [96, 62, 30] : [48, 72, 32], g = document.createElement("div"); g.className = "nt-voll"; g.style.background = `rgb(${m.map((v, j) => Math.round(v * misch(.2, .9, klemm(li[j]))))})`; o.append(g);
    /* seite, Höhe, Größe, Reihe: hinten zuerst */ for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, c = lw(300, 380), z = zweigBild(n.st.jahr, li, i), h = H * [1.5, 1.5, 1.15, 1.15, 1.0, 1.0][i], b = Math.max(W * 1.05, h * .66), y = H * [.5, .5, .22, .74, .82, .20][i]; c.getContext("2d").drawImage(z, 0, 0); c.className = "nt-teil"; c.style.cssText = `width:${b}px;height:${h}px`; o.append(c); L.push({ c, s, b, h, y, i }); c.animate({ transform: ["translate(0,0) rotate(0deg)", `translate(${s * 7}px,${i % 3 * 4 - 5}px) rotate(${s * .7}deg)`] }, { duration: 1500 + i * 170, iterations: Infinity, direction: "alternate", easing: "ease-in-out", composite: "add" }); } return o.laub = { g, L };
  },
  /* u 0 = weg, 1 = zu */
  lage(n, l, u, r = 0) { const { W } = n, tief = 1 + (l.i >> 1) * .22, x = l.s < 0 ? misch(-l.b * 1.15 * tief, -l.b * .06, u) : W + misch(l.b * 1.15 * tief, l.b * .06, u); return `translate(${x}px,${l.y}px) scale(${-l.s},1) rotate(${(1 - u) * [16, 14, 26, -24, -32, 30][l.i] + r}deg) translate(0,${-l.h / 2}px)`; },
  /* Erst liegen die Zweige fertig neben dem Bild, dann bewegen sie sich: sonst stünde kurz nur die Fläche dahinter da */ async decke(o, n) { const { g, L } = this.baue(o, n); g.style.opacity = 0; for (const l of L) l.c.style.transform = this.lage(n, l, .02); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); for (const l of L) film(l.c, 430, t => { const v = klemm(t * 1.25 - (l.i >> 1) * .10), u = 1 - (1 - v) ** 2.6; return { transform: this.lage(n, l, u) }; }); return fertig(film(g, 430, t => ({ opacity: weich(.62, .95, t) }))); },
  oeffne(o, n, zurueck) { const D = zurueck ? 520 : 900, { g, L } = this.baue(o, n); if (!zurueck) { unscharf(o, n, [[1, .10, .42], [1, .32, .74]], D); atem(n, D + 200, 1.10); } film(g, D, t => ({ opacity: 1 - weich(.02, .28, t) })); return Promise.all(L.map(l => fertig(film(l.c, D, t => { const v = klemm(t * 1.22 - (2 - (l.i >> 1)) * .09), u = 1 - (v < .5 ? 2 * v * v : 1 - 2 * (1 - v) ** 2); return { transform: this.lage(n, l, u, 5 * Math.sin(v * 5) * (1 - v)) }; })))); } };

/* ---------- Reißschwenk: Die Landschaft verwischt quer, wie wenn man die Kamera herumreißt, und bleibt beim Tier stehen ---------- */
function streifen(male, b, h) { const c = lw(96, 160), x = c.getContext("2d"); male(x, 96, 160); weichzeichnen(c, 9, 0); const d = lw(192, 160), y = d.getContext("2d"); y.drawImage(c, 0, 0); y.translate(192, 0); y.scale(-1, 1); y.drawImage(c, 0, 0); y.setTransform(1, 0, 0, 1, 0, 0); const w = wuerfel(3); for (let i = 0; i < 160; i++) { y.fillStyle = w() < .5 ? `rgba(255,255,255,${.05 * w()})` : `rgba(0,0,0,${.035 * w()})`; y.fillRect(0, i, 192, 1); } const e = lw(384, 160), z = e.getContext("2d"); z.drawImage(d, 0, 0); z.drawImage(d, 192, 0); e.className = "nt-teil"; e.style.cssText = `width:${b * 4}px;height:${h}px`; return e; }
/* Am Handy endet die Landschaft über den Fächern: Dann füllt sie im Schwenk trotzdem das ganze Bild */
const heimBild = (x, b, h, n) => { const T1 = n.st.held ? Math.min(n.H, n.st.held) : n.H, hi = document.getElementById("szHimmel"), o = hi.getBoundingClientRect(); x.fillStyle = `rgb(${n.st.grund.map(Math.round)})`; x.fillRect(0, 0, b, h); x.imageSmoothingQuality = "high"; for (const e of hi.children) { if (e.tagName !== "CANVAS" || !e.width) continue; const r = e.getBoundingClientRect(), s = getComputedStyle(e); if (!r.width || s.display === "none") continue; x.globalAlpha = +s.opacity; try { x.drawImage(e, r.left / n.W * b, r.top / T1 * h, r.width / n.W * b, r.height / T1 * h); } catch { } } x.globalAlpha = 1; };
const schwenk = {
  bereit() { },
  decke(o, n, zurueck) {
    const { W, H } = n, s = o.richtung = n.x0 < W / 2 ? 1 : -1, e = o.st = streifen(zurueck ? (x, b, h) => x.drawImage(o.nah || window.NahTricks.leinwand(), 0, 0, b, h) : (x, b, h) => heimBild(x, b, h, n), W, H); o.append(e);
    const ab = s > 0 ? -3 * W : 0; film(e, 200, t => ({ opacity: weich(0, .8, t), transform: `translateX(${ab + s * W * .9 * t * t}px)` }));
    /* bis alles bereit ist, zieht das Bild gleichmäßig weiter (es wiederholt sich nach zwei Breiten) */ e.animate([{ transform: `translateX(${ab + s * W * .9}px)` }, { transform: `translateX(${ab + s * W * 2.9}px)` }], { duration: 420, delay: 200, iterations: Infinity }); return pause(200);
  },
  oeffne(o, n, zurueck) {
    const { W, H } = n, s = o.richtung || 1, D = zurueck ? 420 : 620, alt = o.st, e = streifen(zurueck ? (x, b, h) => heimBild(x, b, h, n) : (x, b, h) => x.drawImage(o.nah, 0, 0, b, h), W, H); o.append(e); const ab = s > 0 ? -2.6 * W : -.4 * W, weg = t => 1 - (1 - t) ** 3.2;
    film(alt, D, t => ({ opacity: 1 - weich(.10, .3, t) })); film(e, D, t => ({ opacity: weich(0, .14, t) * (1 - weich(.26, .72, t)), transform: `translateX(${ab + s * W * 1.3 * weg(t)}px)` }));
    if (!zurueck && n.bildEl) film(n.bildEl, D + 260, t => { const v = weg(klemm(t * 1.05)), u = 1 - v; return { transform: `translateX(${-s * W * .16 * u + s * W * .012 * Math.sin(t * Math.PI) * v}px) scale(${1 + .36 * u + .03 * Math.sin(t * Math.PI)})` }; }, { fill: "none" }); return pause(D);
  } };

/* ---------- Gemeinsames ---------- */
/* Zwei unscharfe Fassungen des ersten nahen Bilds liegen darüber und gehen nacheinander weg: scharf stellen, ohne dass die Grafikkarte weichzeichnen muss. stufen: [[Deckkraft, von, bis] sehr unscharf, wenig unscharf] */
function unscharf(o, n, stufen, D) { if (!o.nah) return; const L = [[.055, 5], [.13, 3]]; for (const i of [1, 0]) { const [a, von, bis] = stufen[i]; if (!a) continue; const c = weichzeichnen(klein(o.nah, n.W * L[i][0] * 1.6, n.H * L[i][0] * 1.6), L[i][1]); c.className = "nt-voll"; c.dataset.u = 1; o.prepend(c); if (i === 0) o.children[0].after(...[]); film(c, D, t => ({ opacity: a * (1 - weich(von, bis, t)) })); } const u = [...o.querySelectorAll("[data-u]")]; if (u.length > 1) u[0].before(u[1]); }
/* Ruhige Hand: Das Bild setzt sich */
function atem(n, D, von = 1.07) { if (n.bildEl) film(n.bildEl, D, t => { const u = (1 - t) ** 2.4, w = Math.sin(t * Math.PI) ** 2; return { transform: `translate(${(Math.sin(t * 9) * 3.2 * w).toFixed(2)}px,${(Math.sin(t * 7 + 1) * 3.6 * w).toFixed(2)}px) scale(${1 + (von - 1) * u + .022 * w})` }; }, { fill: "none" }); }

const ARTEN = { fernglas, kamera, laub, schwenk };
function neu(n) {
  const A = ARTEN[T.art]; if (!A) return null; const o = document.createElement("div"); o.id = "nahTrick"; o.setAttribute("aria-hidden", "true"); document.body.append(o); let lebt = true;
  const leer = () => { o.replaceChildren(); o.laub = o.st = null; }, zu = Promise.resolve(A.decke(o, n, false)).catch(e => console.error("Übergang:", e));
  return { zu, schnapp(c) { const k = o.nah = lw(c.width / 2, c.height / 2); k.getContext("2d").drawImage(c, 0, 0, k.width, k.height); },
    async auf(zurueck) { await A.oeffne(o, n, zurueck); if (lebt) { leer(); if (zurueck) this.weg(); } },
    async zurueck(mitte) { leer(); await A.decke(o, n, true); if (!lebt) return; mitte(); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); if (lebt) await this.auf(true); },
    klick: A.klick && (() => A.klick(o, n).then(() => lebt && leer())), weg() { lebt = false; o.remove(); } };
}
const T = { art: "", ARTEN: Object.keys(ARTEN), neu, leinwand: () => document.querySelector(".nah-bild"), bereit: () => ARTEN[T.art]?.bereit?.() };
return T;
})();
