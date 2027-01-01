/* Silvester auf der Startseite: Ganz hinten, hinter Bergen, Wald oder Schilf, steigt ab und zu eine kleine Rakete auf. Tagsüber sehr selten, ab dem Nachmittag langsam mehr, ab 22 Uhr regelmäßig,
   um Mitternacht am meisten (ABSTAND). Gilt für beide Stile. Neues Bild einer Rakete: Eintrag in ARTEN.
   Sparsam: Je Rakete gibt es eine kleine Leinwand, nur so groß wie nötig und nur, solange sie fliegt. Dazwischen läuft nichts außer einem Blick auf die Uhr je Sekunde, und auch der nur an Silvester und Neujahr.
   Wo der Himmel aufhört, sagt bei „Buntstift“ szene-horizont.js, sonst die gemalte Landschaft selbst (kante) */
window.SzRaketen = (() => {
"use strict";
const { klemm, weich, mix, css, leinwand } = Szene, zz = (a, b) => a + Math.random() * (b - a), wahl = L => L[Math.floor(Math.random() * L.length)];
/* Stunden seit dem 31.12., 0 Uhr → mittlerer Abstand zweier Raketen in Sekunden. Dazwischen gleitend */
const ABSTAND = [[0, 1500], [7, 1500], [10, 900], [15, 600], [17, 360], [18, 240], [19, 180], [20, 120], [21, 70], [22, 28], [23, 18], [23.7, 13], [23.95, 7], [24, 2], [24.2, 2.5], [24.6, 8], [25, 25], [26, 120], [27, 600], [29, 1500], [40, 1500], [42, 700], [45, 700], [48, 1800]];
function abstand(d) {
  const h = (d.getMonth() ? 0 : 24) + d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; let i = 0; while (i < ABSTAND.length - 2 && h > ABSTAND[i + 1][0]) i++;
  const [a, x] = ABSTAND[i], [b, y] = ABSTAND[i + 1]; return x * (y / x) ** klemm((h - a) / (b - a));
}

const F = { rot: [255, 58, 50], orange: [255, 138, 44], gold: [255, 198, 92], gruen: [84, 230, 118], tuerkis: [70, 224, 226], blau: [86, 138, 255], violett: [186, 104, 255], pink: [255, 100, 176], silber: [232, 238, 255] };
const PAARE = [["rot", "gold"], ["blau", "silber"], ["violett", "gruen"], ["pink", "tuerkis"], ["gold", "blau"], ["gruen", "rot"], ["tuerkis", "orange"], ["silber", "violett"]], BUNT = [["rot", "gold", "gruen", "blau"], ["pink", "violett", "tuerkis", "silber"], ["orange", "rot", "pink", "gold"], ["blau", "tuerkis", "gruen", "silber"]];
/* n Sterne auf einer Kugelschale vom Radius r, f = Nummer der Farbe */
const kugel = (n, r, f = () => 0, streu = .13) => Array.from({ length: n }, (_, i) => { const z = 1 - 2 * (i + .5) / n, a = i * 2.39996 + zz(-.2, .2), q = Math.sqrt(1 - z * z), k = r * zz(1 - streu, 1 + streu); return { x: Math.cos(a) * q * k, y: z * k, f: f(i), p: Math.random() }; });
/* Häufigkeit und Aussehen. S Sterne, C Farben, C2 Farben am Ende, d Dauer in s, zug Länge der Spur in s, fall Schwerkraft, brems wie schnell die Sterne langsamer werden, flirr ab wann sie flackern */
const ARTEN = {
  rot: [15, () => ({ S: kugel(84, 1), C: ["rot"] })],
  einfarbig: [15, () => ({ S: kugel(84, 1), C: [wahl(["gold", "gruen", "blau", "violett", "pink", "silber"])] })],
  zweifarbig: [22, () => ({ S: [...kugel(72, 1), ...kugel(34, .5, () => 1)], C: wahl(PAARE) })],
  bunt: [18, () => ({ S: kugel(92, 1, i => i % 4), C: wahl(BUNT), flirr: .55 })],
  wechsel: [12, () => { const [a, b] = wahl(PAARE); return { S: kugel(84, 1), C: [a], C2: [b], d: 2.7 }; }],
  weide: [9, () => ({ S: kugel(60, .92, () => 0, .2), C: ["gold"], C2: ["orange"], d: 3.9, zug: 1.1, fall: .115, brems: 1.7, flirr: .6 })],
  ring: [6, () => { const [a, b] = wahl(PAARE), k = zz(-.5, .5), e = zz(.28, .5); return { S: [...Array.from({ length: 34 }, (_, i) => { const w = i / 34 * 6.2832, x = Math.cos(w) * 1.08, y = Math.sin(w) * e; return { x: x * Math.cos(k) - y * Math.sin(k), y: x * Math.sin(k) + y * Math.cos(k), f: 0, p: Math.random() }; }), ...kugel(24, .52, () => 1)], C: [a, b] }; }],
  palme: [5, () => ({ S: Array.from({ length: 30 }, (_, i) => { const w = -1.5708 + (i / 29 - .5) * 4.4 + zz(-.12, .12), k = zz(.55, 1.12); return { x: Math.cos(w) * k, y: Math.sin(w) * k, f: 0, p: Math.random() }; }), C: [wahl(["gold", "silber", "gruen"])], d: 2.9, zug: .9, fall: .12, brems: 1.9, dick: 1.15 })],
};
const losen = () => { let r = Math.random() * Object.values(ARTEN).reduce((s, a) => s + a[0], 0); for (const k in ARTEN) if ((r -= ARTEN[k][0]) < 0) return k; return "rot"; };

/* ---------- Wo hört der Himmel auf? ---------- */
let merk = null;
/* { ziel: Element, davor die Leinwand kommt · b, h: Maße · kante(x): Höhe des Landes bei x } oder null, solange nichts Fertiges da steht */
function ort(st) {
  const el = document.querySelector("#szHimmel.da"); if (!el || !st.jahr) return null; let R, b, h, eltern, vor;
  if (st.bunt) {
    if (st.bunt.stil !== "bunt") return null;   // Pixel und Papierschnitt: kein gemessener Horizont
    const L = el.querySelectorAll(".sz-blatt"), bl = L[L.length - 1], z = window.SZ_HORIZONT?.[`${st.ort}-${st.bunt.name.split("-").pop()}`]; if (!bl || !z) return null; b = bl.offsetWidth; h = bl.offsetHeight; eltern = bl; vor = bl.firstChild.nextSibling;
    R = merk?.z === z && merk.h === h ? merk.R : z.match(/.{3}/g).map(v => parseInt(v, 16) / 4095 * h); merk = { z, h, R };
  } else {
    b = st.breit; h = st.hoch; const la = Szene.land(), key = [st.ort, b, h, st.jahr].join(); if (!la?.isConnected || la.width < 2) return null; eltern = el; vor = la.nextSibling;
    if (merk?.key !== key) { const B = Math.min(480, Math.round(b / 2)), H = Math.round(B * h / b), c = leinwand(B, H), x = c.getContext("2d", { willReadFrequently: true }); for (const q of [la, st.fluss && el.querySelector(".sz-fu")]) if (q?.width > 1) x.drawImage(q, 0, 0, B, H);
      const d = x.getImageData(0, 0, B, H).data, W = Math.min(H, st.wl / h * H); merk = { key, R: Array.from({ length: B }, (_, i) => { let y = 0; while (y < W && d[(y * B + i) * 4 + 3] < 120) y++; return Math.min(y, W) * h / H; }) }; }
    R = merk.R;
  }
  const n = R.length; return { eltern, vor, b, h, kante: x => { const u = klemm(x / b * n - .5, 0, n - 1), i = Math.floor(u), k = Math.min(n - 1, i + 1); return R[i] + (R[k] - R[i]) * (u - i); } };
}
/* Mehrere Stellen würfeln und die beste nehmen: weit hinten (tiefer Horizont, nicht hinter einem nahen Baum) und nicht hinter Suche, Datum oder Fächern */
function platz(o, r, nahe) {
  const E = o.eltern.getBoundingClientRect(), D = [...document.querySelectorAll(".st-seite h1,.st-such,.st-app,.stw,.st-akt")].map(e => e.getBoundingClientRect()).filter(q => q.width); let best = null, tief = 0; for (let i = 0; i < 24; i++) tief = Math.max(tief, o.kante((i + .5) / 24 * o.b));
  for (let i = 0; i < 16; i++) {
    const x = nahe && i < 9 ? nahe + zz(-3.4, 3.4) * r : zz(.03, .97) * o.b, k = o.kante(x), y = Math.max(r * 1.15 + 6, k - r * zz(.55, 1.3) - o.h * .1 * Math.random() ** 1.4), X = E.left + x, Y = E.top + y; if (X < r || X > innerWidth - r) continue;
    let m = Math.random() * .5 + (tief - k) / o.h * 5 + Math.abs(o.kante(x - r) - o.kante(x + r)) / r * .5; for (const q of D) { const dx = Math.max(q.left - X, 0, X - q.right), dy = Math.max(q.top - Y, 0, Y - q.bottom), a = Math.hypot(dx, dy); if (a < r) m += 2.5 * (1 - a / r); }
    for (const a of flug) if (Math.abs(a.x - x) < r * 1.5) m += .6; if (!best || m < best.m) best = { x, y, m };
  }
  return best;
}

/* ---------- Eine Rakete ---------- */
let st = null, takt = 0, flug = [], lauf = 0, vorher = 0, last = 0, spaeter = [];
function schiess(wunsch = {}) {
  const o = st && ort(st); if (!o) return null; const S = st.held ? klemm(st.held / 420, .55, .8) : klemm(st.hoch / 900, .7, 1.35), r = (wunsch.r || zz(19, 36) * (Math.random() < .12 ? 1.25 : 1)) * S, p = wunsch.x ? { x: wunsch.x * o.b, y: o.kante(wunsch.x * o.b) - r * 1.4 } : platz(o, r, wunsch.nahe); if (!p) return null;
  const art = wunsch.art || losen(), A = { d: 2.3, zug: .5, fall: .05, brems: 2.3, flirr: .72, dick: 1, ...ARTEN[art][1]() };
  /* Nur der Ausschnitt, in dem sie zu sehen ist: oben der Schein, unten der Horizont */
  const q = Math.min(2, devicePixelRatio || 1), l = Math.floor(p.x - r * 1.75), b = Math.ceil(r * 3.5), oben = Math.max(0, Math.floor(p.y - r * 1.75)); let unten = 0; const K = []; for (let x = 0; x <= b; x += 3) { const k = o.kante(l + x); K.push([x, k - oben]); unten = Math.max(unten, k); }
  const h = Math.ceil(Math.min(unten, p.y + r * 5) - oben) + 1; if (h < 8) return null; const c = leinwand(b * q, h * q); c.className = "sz-ra"; c.style.cssText = `left:${l}px;top:${oben}px;width:${b}px;height:${h}px`; const x = c.getContext("2d"); x.scale(q, q);
  x.beginPath(); x.moveTo(0, 0); for (const k of K) x.lineTo(...k); x.lineTo(b, 0); x.closePath(); x.clip(); x.lineCap = "round";
  const n = st.bunt ? (st.bunt.schleier ? 1 : [.1, .36, 1][st.bunt.licht]) : klemm(st.dunkelheit * 1.3), ton = f => mix(F[f].map(v => v * .74), F[f], weich(.1, .6, n)), start = Math.min(h + 4, o.kante(p.x) - oben + 6), hub = zz(1.35, 1.8);
  const R = { ...A, art, c, x: p.x, ctx: x, b, h, r, n, mx: b / 2, my: p.y - oben, sx: b / 2 + zz(-.45, .45) * r, start, hub, t: 0, C: A.C.map(ton), C2: (A.C2 || A.C).map(ton) };
  o.eltern.insertBefore(c, o.vor); flug.push(R); if (!lauf) { vorher = 0; lauf = requestAnimationFrame(bild); } return R;
}
function male(R) {
  const { ctx: c, r, n, mx, my } = R, t = R.t - R.hub; c.globalAlpha = 1; c.clearRect(0, 0, R.b, R.h);
  const schein = (x, y, g, f, a) => { const G = c.createRadialGradient(x, y, 0, x, y, g); G.addColorStop(0, css(f, a)); G.addColorStop(.35, css(f, a * .34)); G.addColorStop(1, css(f, 0)); c.fillStyle = G; c.fillRect(x - g, y - g, g * 2, g * 2); };
  if (t < 0) {   // Aufstieg: glimmender Punkt mit kurzem Schweif, oben wird er langsamer
    const wo = u => { u = klemm(u); const k = 1 - (1 - u) ** 2; return [R.sx + (mx - R.sx) * k + Math.sin(u * 9) * .5, R.start + (my - R.start) * k]; }, u = R.t / R.hub, f = n > .4 ? [255, 214, 150] : [196, 120, 60], aus = 1 - weich(.86, 1, u) * .7;
    for (let i = 0; i < 6; i++) { const [a, b] = wo(u - i * .028), [e, g] = wo(u - (i + 1) * .028); c.strokeStyle = css(f, (1 - i / 6) * .7 * aus); c.lineWidth = 1.25 - i * .12; c.beginPath(); c.moveTo(a, b); c.lineTo(e, g); c.stroke(); }
    const [a, b] = wo(u); c.fillStyle = css(mix(f, [255, 255, 255], .5), aus); c.beginPath(); c.arc(a, b, .95, 0, 7); c.fill(); return;
  }
  const u = t / R.d, hell = 1 - weich(.5, 1, u);
  if (n < .5) schein(mx + t * 2, my, r * (.5 + .5 * weich(0, .5, u)), [120, 124, 134], .17 * weich(0, .15, u) * (1 - weich(.5, 1, u)) * (1 - n));   // am Tag bleibt ein Rauchwölkchen
  schein(mx, my, r * 1.7, R.C[0], (.42 * (1 - weich(0, .3, u)) + .10 * hell) * (.25 + .75 * n)); if (t < .16) schein(mx, my, r * .55, [255, 250, 236], (1 - t / .16) * .95);
  const wo = (s, t) => { const k = (1 - Math.exp(-R.brems * t)) * r; return [mx + s.x * k, my + s.y * k + R.fall * r * t * t]; }, weiss = 1 - weich(0, .22, u), um = weich(.4, .58, u), N = 4; if (n > .4) c.globalCompositeOperation = "lighter";
  for (let f = 0; f < R.C.length; f++) {
    const farbe = mix(mix(R.C[f], R.C2[f], um), [255, 255, 255], (n > .4 ? .62 : .1) * weiss + .06 * n), L = R.S.filter(s => s.f === f && (u < R.flirr + s.p * .1 || Math.sin(t * 34 + s.p * 40) > -.1) && u < .8 + s.p * .2);
    /* alle Sterne einer Farbe in einem Zug: erst das dünne Ende der Spur, dann der helle Kopf */
    for (let i = N - 1; i >= 0; i--) { const t0 = Math.max(0, t - R.zug * i / N), t1 = Math.max(0, t - R.zug * (i + 1) / N); const w = R.dick * klemm(r / 34, .75, 1.25); c.strokeStyle = css(farbe); c.beginPath(); for (const s of L) { const [a, b] = wo(s, t0), [e, g] = wo(s, t1); c.moveTo(e, g); c.lineTo(a, b + .01); }
      if (i < 2 && n > .4) { c.globalAlpha = hell * [.11, .07][i]; c.lineWidth = 3.4 * w; c.stroke(); } c.globalAlpha = hell * [1, .62, .36, .16][i]; c.lineWidth = [1.2, .9, .7, .55][i] * w; c.stroke(); }
  }
  c.globalCompositeOperation = "source-over";
}
function bild(jetzt) {
  lauf = flug.length ? requestAnimationFrame(bild) : 0; if (!lauf || jetzt - vorher < 30) return; const dt = vorher ? Math.min(.09, (jetzt - vorher) / 1000) : .016; vorher = jetzt; const a = performance.now();   // 30 Bilder in der Sekunde reichen für etwas so Kleines
  flug = flug.filter(R => { R.t += dt; if (R.t < R.hub + R.d && R.c.isConnected) { male(R); return true; } R.c.remove(); R.c.width = 0; return false; }); last += ((performance.now() - a) - last) * .1;
}

/* ---------- Wann? ---------- */
function blick() {
  if (document.hidden || !st || st.held && scrollY > st.wl || document.documentElement.classList.contains("nah-an")) return; const m = abstand(Szene.jetzt()); if (flug.length >= (last > 5 ? 1 : m < 6 ? 6 : 3)) return;
  if (Math.random() > 1 / m) return; const R = schiess(); if (R && m < 300 && Math.random() < .3) for (let i = 0, w = 0, k = Math.random() < .35 ? 2 : 1; i < k; i++) spaeter.push(setTimeout(() => st && !document.hidden && flug.length < 6 && schiess({ nahe: R.x }), w += zz(350, 1300)));   // manchmal zwei oder drei kurz nacheinander
}
function weg() { clearInterval(takt); takt = 0; spaeter.forEach(clearTimeout); spaeter = []; cancelAnimationFrame(lauf); lauf = 0; flug.forEach(R => R.c.remove()); flug = []; st = null; }
/* von Szene.zeichne(), mindestens alle fünf Minuten */
function stell(z) { if (!z?.jahr || !z.feste.includes("silvester") || !Szene.bewegt()) { if (st) weg(); return; } if (st && (st.breit !== z.breit || st.hoch !== z.hoch || st.ort !== z.ort || !st.bunt !== !z.bunt)) weg(); st = z; takt ||= setInterval(blick, 1000); }
stell(Szene.zustand());
return { stell, weg, schiess, abstand, ARTEN, flug: () => flug, last: () => last };
})();
