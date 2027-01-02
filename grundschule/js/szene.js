/* Lebendige Startseite: stille Landschaft am See. Licht nach echtem Sonnenstand, Kleid nach Jahreszeit.
   Ebenen (alle Leinwand, kein Bild): Himmel · Sterne, Sonne, Mond · Wolken · Land mit Spiegelung · Bewegtes. Feste: szene-feste.js, Glas und Lage: szene.css,
   Ein- und Ausschalten: szene-start.js */
window.Szene = (() => {
"use strict";
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const E = { zeit: true, jahr: true, feste: true, blumen: true, voegel: true, tiere: true, spiel: true, ort: "", stil: "leben", aus: [], menge: 3, namen: true };          // Einstellungen
/* Regler „Wie viele Tiere?“ 1 bis 5, 3 = gewöhnlich. zahl: Faktor für die Höchstzahl zugleich, oft: Faktor für die Wahrscheinlichkeit je Zeitfenster, dauer: Länge eines Fensters in s (bis 3 mindestens 15 Minuten derselbe Besuch, darüber wechselt es schneller), neues: Faktor für Begegnungen */
const viel = () => { const i = Math.min(5, Math.max(1, E.menge || 3)) - 1; return { menge: i + 1, zahl: [.4, .7, 1, 1.5, 2.1][i], oft: [.45, .75, 1, 1.25, 1.5][i], dauer: [1200, 1200, 1200, 900, 600][i], neues: [.3, .6, 1, 1.4, 2][i] }; };
let uhr = null;                                                                     // gestellte Zeit (Tests), sonst die echte
const jetzt = () => uhr ? new Date(uhr) : new Date();
const { wuerfel, klemm, weich, TAB, rausch, fbm, grat, rgb, mix, css, lum, leinwand, masse, sonne, JAHR, ORTE, ortAm, KLEID, HUEGEL, KLASSEN, mondAlter, hell, himmelBei, masseSeite, held, randbaeume } = SzGrund, ton = SzGrund.ton, rand = SzGrund.rand;   // Farben, Licht, Lage: szene-grund.js
const ruhig = matchMedia("(prefers-reduced-motion:reduce)"), bewegt = () => E.spiel && !ruhig.matches;

/* ---------- Aufbau ---------- */
let aktiv = false, breit = 0, hoch = 0, sicht = 0, dpr = 1, dunkel = false, st = null, el, hi, ge, wo, la, ti, le, cx, tx, teilchen = [];
const zustand = () => st;
function baue() { if (el) return; ({ el, ge, wo, la, ti, le } = SzGrund.baue()); hi = $(".sz-hi", el); cx = le.getContext("2d"); tx = ti.getContext("2d"); }

/* Vögel, Pfähle, Ast und bewegte Zeichen der Feste gehören zur Landschaft. Am Handy liegen sie deshalb auf einer eigenen Ebene (ti), die der
   Browser mit der Seite scrollt. Auf der stehenden Ebene (le) kämen sie beim Wischen immer ein paar Bilder zu spät. le behält Schnee, Laub, Konfetti.
   Die Ebene reicht bis unter die Fächer (dort sitzen Vögel), aber nie über das Seitenende hinaus. tief = ihre Höhe, 0 = nicht in Gebrauch */
let tief = 0;
function ebene() {
  const s = $(".st-seite"); tief = st.held ? Math.round(Math.max(hoch, Math.min(sicht, s ? s.getBoundingClientRect().bottom + scrollY : 0))) : 0;
  ti.style.height = tief + "px"; masse(ti, tief ? breit * dpr : 1, tief ? tief * dpr : 1); tx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
let wartetLand = false;
function zeichne() {
  if (!aktiv) return; baue(); const d = jetzt(); dpr = Math.min(2, devicePixelRatio || 1);
  st = SzGrund.stell(d, E, window.SzFeste ? SzFeste.heute(d).filter(f => E.feste && !E.aus.includes(f)) : []); ({ breit, hoch, sicht, dunkel } = st); document.body.classList.toggle("sz-ruhe", !bewegt()); document.body.classList.toggle("sz-wald", !!(st.wald || st.schilf || st.alpen)); document.body.classList.toggle("sz-fluss", !!st.fluss);
  window.SzRaketen?.stell(st); if (st.bunt) return buntstift();
  /* Die Landschaft selbst lädt erst, wenn sie gebraucht wird (js/nachher.js). Bis dahin stehen ihre Flächen */
  if (!st.schlicht && window.Landschaft && !Landschaft.da) { runde++; document.body.classList.toggle("sz-wartet", !el.classList.contains("da")); if (!el.classList.contains("da")) SzGrund.flaechen(st, dpr); Landschaft.holen().then(() => { if (!wartetLand) { wartetLand = true; setTimeout(() => { wartetLand = false; zeichne(); }); } }); return; }
  runde++; document.body.classList.toggle("sz-wartet", !st.schlicht && !el.classList.contains("da"));
  if (!st.meer) window.SzKueste?.weg(); if (!st.wald) window.SzWald?.weg(); if (!st.fluss) window.SzFluss?.weg(); if (!st.schilf) window.SzSchilf?.weg(); if (st.ort !== "see") window.SzTal?.weg(); if (!st.alpen) window.SzAlpen?.weg(); else if (window.SzAlpen && st.jahr) st.tl = SzAlpen.tierlicht(st); if (st.fluss && window.SzFluss && st.jahr) st.tl = SzFluss.ton(st);   // dasselbe Licht wie auf Ufer und Pflanzen
  if (!el.classList.contains("da")) SzGrund.flaechen(st, dpr);   // Flächen zuerst, die gezeichnete Landschaft blendet darüber ein
  window.SzFeste?.zeichne(st); masse(le, breit * dpr, sicht * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0); ebene(); kappenBauen(); arbeit(malen()); start(); vorholen();
}
/* Stil „Buntstift“ (szene-bunt.js): Es steht nur ein fertiges Bild da. Nichts wird gerechnet, keine Leinwand belegt Speicher, es läuft kein Bild für Bild. Zeichen der Feste bleiben, aber ohne Bewegung */
async function buntstift() {
  const nr = ++runde, neu = !el.classList.contains("da"); dran = null; bereit = true; boVon = null; boAb = 0; cancelAnimationFrame(lauf); lauf = 0; leeren(); eisWeg();
  for (const m of ["SzKueste", "SzWald", "SzFluss", "SzSchilf", "SzTal", "SzAlpen", "SzVoegel", "SzTiere"]) window[m]?.weg?.(); el.classList.remove("flach"); $$("canvas:not(.sz-ra)", el).forEach(c => masse(c, 1, 1));
  document.body.classList.add("sz-ruhe"); document.body.classList.toggle("sz-wartet", neu); SzBunt.grund(el, st); window.SzFeste?.zeichne(st);
  const da = await SzBunt.lege(el, st); if (nr !== runde || !st) return; if (!da) return zeichne();   // Bild nicht zu laden: Dann gilt für diesen Besuch die lebendige Fassung
  if (neu) { await window.StartVorab?.bereit(); if (nr !== runde || !st) return; el.classList.add("da", "fertig"); document.body.classList.remove("sz-wartet"); window.StartVorab?.auf(); }
  SzBunt.tiere(E, viel().menge, bewegt());
}
/* Beim Laden: Wer da ist, steht mit der Uhr und der Lage (stell) schon fest, bevor etwas gemalt ist. Auch die Pflanzen stehen fest. Ein Bild ins Leere bestellt die Bilder der Tiere,
   dann laden sie, während die Landschaft entsteht, und nicht erst danach */
let geholt = null;
function vorholen() {
  if (!st || st.schlicht || st.bunt || !verdeckt() || geholt === st) return; if (E.blumen && st.jahr) window.SzPflanzen?.vorab(st); window.SzTiere?.bauen(st); window.SzVoegel?.bauen(st);
  if (!(window.SzTiere?.bereit() ?? true) || !(window.SzVoegel?.bereit() ?? true)) return;
  geholt = st; const c = leinwand(1, 1).getContext("2d"), t = performance.now() - versatz; window.SzTiere?.bild(c, 0, t, st, bewegt()); window.SzVoegel?.bild(c, 0, t, st, bewegt());
}
/* Alles Aufwendige läuft in kurzen Stücken neben der Seite her: erst stehen Himmel und Inhalt, dann blendet die Landschaft ein */
let dran = null, wartet = false; const kanal = new MessageChannel();
function arbeit(gen) { dran = gen; if (!wartet) { wartet = true; requestAnimationFrame(() => setTimeout(stueck, 0)); setTimeout(() => wartet && stueck(), 120); } }
function stueck() { wartet = false; if (!dran) return; const ende = performance.now() + 7, g = dran; let f; do f = g.next().done; while (!f && performance.now() < ende); if (dran !== g) return; if (f) dran = null; else { wartet = true; kanal.port2.postMessage(0); } }
kanal.port1.onmessage = stueck;
function* malen() {
  if (st.schlicht) { bereit = true; return; }
  if (st.wald && [SzWald.bilder(st, dpr, zeichne), !window.SzHoehle || SzHoehle.bilder(st, zeichne)].includes(false)) return;   // die Bäume laden noch, solange stehen die Flächen
  if (st.fluss && !SzFluss.bilder(st, zeichne)) return;
  if (st.schilf && SzSchilf.bilder(st, dpr, zeichne) === false) return;
  if (st.alpen && !SzAlpen.bilder(st, dpr, zeichne)) return;
  if (st.jahr && st.tal && window.SzTal && !SzTal.bilder(st, zeichne)) return;   // See und Wiese: die Bilder laden noch
  yield* feldBauen(); if (st.jahr && !(st.tal && window.SzTal?.da(st))) yield* landBauen();
  gestirne(); yield; wolken(); yield; yield* land(); bereit = true; window.SzTiere?.bauen(st); window.SzVoegel?.bauen(st); if (window.SzPflanzen) yield* SzPflanzen.bauen(st, E.blumen && !st.schilf);
  if (!el.classList.contains("da")) oeffne(); else flachLegen();
}
/* Erst wenn auch die Bilder der Tiere und Pflanzen da sind und beim Laden die Seite selbst vollständig ist (start-vorab.js), blendet alles in einem Zug ein. Auf Tiere wartet es höchstens zweieinhalb Sekunden, wer später kommt, blendet für sich ein */
let runde = 0, bilder = 0;
async function oeffne() {
  const nr = ++runde, warte = ms => new Promise(r => setTimeout(r, ms)), ende = performance.now() + 2500; let ruhe = 0;
  /* je Runde ein Bild: Es sagt, welche Tiere da sind, holt ihre Bilder und taucht sie ins Licht. Fertig ist es, wenn zwei Bilder nacheinander nichts mehr fehlt */
  while (ruhe < 2 && nr === runde && performance.now() < ende) { const n = bilder; start(true); await new Promise(r => { requestAnimationFrame(r); setTimeout(r, 250); }); await warte(ruhe ? 0 : 20); ruhe = bilder > n && (window.SzTiere?.geladen() ?? true) && (window.SzVoegel?.geladen() ?? true) && (window.SzPflanzen?.geladen?.() ?? true) ? ruhe + 1 : 0; }
  await window.StartVorab?.bereit(); if (nr !== runde || !st) return;
  requestAnimationFrame(() => { if (nr !== runde || !st) return; el.classList.add("da"); document.body.classList.remove("sz-wartet"); window.StartVorab?.auf(); start(); setTimeout(() => window.Landschaft?.alles(), 1200); setTimeout(() => { if (!el.classList.contains("da")) return; el.classList.add("fertig"); flachLegen(); }, 1200); });
}
let bereit = false, gemalt = null;
let rr = 0; addEventListener("scroll", () => { if (st?.held && !rr) rr = requestAnimationFrame(() => { rr = 0; if (st) rand(); }); }, { passive: true });

/* ---------- Mond: Meere aus Rauschen ---------- */
function mond(d, voll, warm) {
  const n = 128, c = leinwand(n, n), x = c.getContext("2d"), I = x.createImageData(n, n), w = (voll ? .5 : mondAlter(d)) * 2 * Math.PI, lx = Math.sin(w), lz = -Math.cos(w); let p = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++, p += 4) { const u = (i - 63.5) / 61, v = (j - 63.5) / 61, r2 = u * u + v * v; if (r2 > 1.04) continue; const z = Math.sqrt(Math.max(0, 1 - r2)), l = weich(-.04, .22, u * lx + z * lz), m = .84 + .20 * weich(.36, .6, fbm(u * 2.1 + 5, v * 2.1 + 3, 5)) + .06 * (fbm(u * 9, v * 9) - .5), k = l * m + .055;
    I.data[p] = 255 * k; I.data[p + 1] = (warm ? 214 : 248) * k; I.data[p + 2] = (warm ? 158 : 232) * k; I.data[p + 3] = 255 * klemm((1 - Math.sqrt(r2)) * 40) * klemm(l * 1.6 + .015); }
  x.putImageData(I, 0, 0); return c;
}
let mb, mk = ""; const mondBild = (d, spuk) => { const k = Math.floor(d / 36e5) + "|" + spuk; if (k !== mk) { mk = k; mb = mond(d, spuk, spuk); } return mb; };
/* Großer Wagen, Lage der Sterne nach ihren Himmelskoordinaten */
const WAGEN = [[-11.7, 6.7], [-8.4, 1.1], [-4.2, 0], [1.2, -1], [4.2, 2.3], [11.5, -.4], [11.2, -5.75]];
let wagenAn = 0;
/* Der Mond steht nie hinter Datum oder Suche, sonst rückt er darüber */
function mondFrei(x, y, r) {
  const o = $(".st-ohne .st-kw")?.getBoundingClientRect(), u = $(".st-ohne .st-such")?.getBoundingClientRect(), t = $(".st-ohne h1")?.getBoundingClientRect(); if (!o || !u || !t) return [x, y]; const w = st.held ? scrollY : 0, a = r + 8;
  if (y < o.top + w - a || y > u.bottom + w + a || x < Math.min(u.left, st.held ? 0 : u.left) - a || x > u.right + (st.held ? 99 : a)) return [x, y];
  return [st.held ? klemm(x, 104, breit - 124) : x, Math.max(r + 4, o.top + w - r - (st.held ? 8 : 26))];
}
function gestirne() {
  masse(ge, breit * dpr, hoch * dpr); const c = ge.getContext("2d"), { h, g, d, handy } = st; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, breit, hoch); st.wagen = null; st.funkel = []; if (!st.zeit) return;
  const sicht = h.nacht ** 1.4;
  if (sicht > .01) {
    const w = wuerfel(41), n = handy ? 170 : 520, wl = st.wl;
    for (let i = 0; i < n; i++) { const x = w() * breit, y = w() ** 1.15 * wl * .9, m = w() ** 7, r = .35 + m * 1.05, k = (.22 + .78 * w() * (.4 + m)) * sicht * (1 - weich(.5, 1, y / wl) * .8), f = w(); c.globalAlpha = klemm(k); c.fillStyle = f > .8 ? "#ffe9d2" : f < .3 ? "#cfdcff" : "#fff"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); if (m > .55) { const G = c.createRadialGradient(x, y, 0, x, y, r * 6); G.addColorStop(0, "rgba(200,215,255,.35)"); G.addColorStop(1, "rgba(200,215,255,0)"); c.fillStyle = G; c.fillRect(x - 12, y - 12, 24, 24); if (st.funkel.length < 14) st.funkel.push([x, y, r, w() * 6]); } }
    const e = handy ? 4.4 : 8.6, wx = handy ? breit * .25 : breit * .14, wy = handy ? 96 : hoch * .25, P = WAGEN.map(([x, y]) => [wx + x * e, wy + y * e]); st.wagen = { x: wx, y: wy, r: 13 * e };
    if (wagenAn) { c.globalAlpha = .55 * sicht; c.strokeStyle = "#bcd0ff"; c.lineWidth = .8; c.beginPath(); P.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.lineTo(...P[3]); c.stroke(); }
    c.fillStyle = "#fff"; for (const [x, y] of P) { c.globalAlpha = .95 * sicht; c.beginPath(); c.arc(x, y, handy ? 1 : 1.35, 0, 7); c.fill(); }
    c.globalAlpha = 1;
  }
  if (g.sonne && !st.dunkel) { const t = h.tief, r = (handy ? 11 : 15) + (handy ? 8 : 13) * t, warm = mix([255, 255, 252], [255, 226, 176], t), G = c.createRadialGradient(g.x, g.y, 0, g.x, g.y, r * 7); G.addColorStop(0, css(warm, 1)); G.addColorStop(.12, css(warm, 1)); G.addColorStop(.155, css(warm, .55)); G.addColorStop(.4, css(warm, .16)); G.addColorStop(1, css(warm, 0)); c.fillStyle = G; c.fillRect(g.x - r * 7, g.y - r * 7, r * 14, r * 14); }
  else if (!g.sonne) { const spuk = st.feste.includes("halloween"), r = spuk ? (handy ? 24 : 58) : handy ? 17 : 24, [x, y] = spuk ? [breit * (handy ? .915 : .86), hoch * (handy ? .475 : .3)] : mondFrei(g.x, g.y, r); c.globalAlpha = klemm(.5 + h.nacht); c.drawImage(mondBild(d, spuk), x - r, y - r, r * 2, r * 2); c.globalAlpha = 1;
    if (spuk) { const G = c.createRadialGradient(x, y, r * .9, x, y, r * 5); G.addColorStop(0, "rgba(255,190,120,.20)"); G.addColorStop(1, "rgba(255,190,120,0)"); c.fillStyle = G; c.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); } st.mondOrt = { x, y, r }; }
}

/* ---------- Wolken: feine Schleier, vom Licht der Sonne gefärbt ---------- */
let feld, feldKey = "";
function* feldBauen() {
  const B = st.handy ? 200 : 460, H = Math.round(B * .5), key = B + "|" + st.jahr, menge = { winter: .50, herbst: .54, fruehling: .53, sommer: .57 }[st.jahr] ?? .54; if (key === feldKey) return; const neu = new Float32Array(B * H);
  for (let y = 0; y < H; y++) { for (let x = 0; x < B; x++) { const v = y / H, p = 1 / (1.22 - v), u = (x / B - .5) * 3.1 * p + 9, w = p * 3.4, q = fbm(u * .8 + 4, w * 1.1, 3), k = fbm(u * 1.25 + q * 1.5, w * 2.5 + q * 1.1, 6); neu[y * B + x] = weich(menge, menge + .25, k) * weich(0, .16, v) * (1 - weich(.86, 1, v)); } yield; }
  feld = neu; feldKey = key;
}
function wolken() {
  const B = st.handy ? 200 : 460, H = Math.round(B * .5); masse(wo, B, H); const c = wo.getContext("2d"), I = c.createImageData(B, H);
    const { farben: F, schein: G, tief, nacht, tag } = st.h, sx = st.g.x / breit, dn = st.dunkel ? .28 : 1; let p = 0;
  for (let y = 0; y < H; y++) { const v = y / H, grund = mix(mix(F[0], F[1], klemm(v * 1.8)), F[2], klemm(v * 1.8 - .8)); for (let x = 0; x < B; x++, p += 4) { const f = feld[p >> 2]; if (!f) continue; const nah = Math.exp(-Math.abs(x / B - sx) * 2.2) * (st.g.sonne ? 1 : .25), w = klemm(.5 + .45 * nah * tief + .4 * tag), k = 1 - .07 * f * nacht;
    for (let i = 0; i < 3; i++) { const l = (255 * tag + (G[i] + (255 - G[i]) * .34 * (1 - nacht)) * (1 - tag)) * (1 - nacht * .72); I.data[p + i] = (grund[i] + (l - grund[i]) * w * dn) * k; } I.data[p + 3] = 255 * f * (.78 - .38 * nacht) * (st.dunkel ? .55 : 1); } }
  c.putImageData(I, 0, 0);
}

/* ---------- Land ---------- */
/* Eine Fichte: Etagen mit unregelmäßigen Ästen */
function fichte(c, x, y, h, f, w, schnee) {
  const n = Math.round(klemm(h / 5, 6, 30)), b = h * (.17 + w() * .05), links = [], rechts = [];
  for (let i = 0; i <= n; i++) { const t = i / n, q = b * (t ** .82) * (.8 + w() * .4), yy = y - h + h * .97 * t; links.push([x - q * (.86 + w() * .28), yy + h * .022], [x - q * .5, yy - h * .004]); rechts.push([x + q * (.86 + w() * .28), yy + h * .022], [x + q * .5, yy - h * .004]); }
  const pfad = (L, R) => { c.beginPath(); c.moveTo(x, y - h * 1.03); L.forEach(p => c.lineTo(...p)); c.lineTo(x, y); for (let i = R.length - 1; i >= 0; i--) c.lineTo(...R[i]); c.closePath(); };
  c.fillStyle = css(mix(f, [30, 24, 20], .5)); c.fillRect(x - h * .012, y - h * .06, h * .024, h * .08);
  c.fillStyle = css(f); pfad(links, rechts); c.fill();
  c.beginPath(); c.moveTo(x, y - h * 1.03); rechts.forEach(p => c.lineTo(...p)); c.lineTo(x, y); c.closePath(); c.fillStyle = "rgba(10,22,30,.2)"; c.fill();
  if (h > 46) { c.strokeStyle = "rgba(10,22,30,.16)"; c.lineWidth = Math.max(.6, h * .006); c.beginPath(); for (let i = 3; i < links.length; i += 2) { const [a, q] = links[i], m = (x + a) / 2; c.moveTo(m, q + h * .006); c.lineTo(a - (x - a) * .1, q + h * .02); const [e, k] = rechts[i]; c.moveTo((x + e) / 2, k + h * .006); c.lineTo(e + (e - x) * .1, k + h * .02); } c.stroke(); }
  if (schnee) { c.strokeStyle = "rgba(247,250,254,.92)"; c.lineCap = "round"; for (let i = 0; i < n; i++) { const t = i / n; for (const [L, r] of [[links, .8], [rechts, .62]]) { if (w() > r) continue; const [a, q] = L[i * 2], dx = a - x; c.lineWidth = Math.max(.7, h * (.008 + .010 * w())); c.beginPath(); c.moveTo(x + dx * (.15 + w() * .3), q - h * .022); c.quadraticCurveTo(x + dx * .7, q - h * .014, a - dx * .06, q - h * .002); c.stroke(); } } }
}
/* Ein Laubbaum: viele kleine Tupfer, oben links heller */
function laubbaum(c, x, y, h, f, w) {
  c.strokeStyle = css(mix(f, [58, 46, 40], .78)); c.lineCap = "round"; c.lineWidth = Math.max(.8, h * .03); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + h * .02, y - h * .3, x - h * .01, y - h * .6); c.stroke();
  const n = Math.round(klemm(h * 2.2, 22, 420)), rx = h * (.27 + w() * .08), ry = h * .39, my = y - h * .6;
  for (let i = 0; i < n; i++) { const a = w() * 6.28, q = Math.sqrt(w()), u = Math.cos(a) * q, v = Math.sin(a) * q, k = -u * .35 - v * .6 + (w() - .5) * .5, r = h * (n > 200 ? .022 + w() * .03 : .05 + w() * .05); c.fillStyle = css(k > 0 ? mix(f, [255, 250, 225], k * .3) : mix(f, [28, 36, 40], -k * .42)); c.globalAlpha = .9; c.beginPath(); c.ellipse(x + u * rx * (1 + .12 * Math.sin(a * 5 + x)), my + v * ry, r * 1.25, r, 0, 0, 7); c.fill(); }
  c.globalAlpha = 1;
}
/* Fernes Gebirge: Höhenfeld, seitlich beleuchtet, Schnee nach Höhe und Steilheit */
function* gebirge(B, H, hoeheF, k, schnee, fels, welle) {
  const c = leinwand(B, H), x = c.getContext("2d"), I = x.createImageData(B, H), D = I.data, F = rgb(fels), kante = new Float32Array(B); for (let i = 0; i < B; i++) kante[i] = H - hoeheF(i / k) * k;
  const T = (i, j) => { const u = i / k, v = j / k; return grat(u / 78 / welle + v / 150, v / 120 / welle + 3, 5) + .35 * fbm(u / 16, v / 22, 3); }, vor = new Float32Array(B + 1);
  for (let j = 0; j < H; j++) {
    for (let i = 0; i <= B; i++) vor[i] = j >= (kante[Math.min(i, B - 1)] | 0) ? T(i, j) : 0;
    for (let i = 0; i < B; i++) {
      const d = j - kante[i]; if (d < -1) continue; const l = .5 + .5 * klemm((vor[i + 1] - vor[i]) * k * 9 * welle, -1, 1), sn = schnee * weich(.35, .62, l + (schnee > .9 ? .22 : .12) - d / k / (260 * schnee + 1) * .8), p = (j * B + i) * 4, a = .30 * (1 - l), b = .16 * l;
      for (let q = 0; q < 3; q++) { const f0 = F[q] + (SCHATTEN[q] - F[q]) * a, f = f0 + (SONNIG[q] - f0) * b; D[p + q] = f + (SCHNEE0[q] + (SCHNEE1[q] - SCHNEE0[q]) * l - f) * sn; } D[p + 3] = 255 * klemm(d + 1);
    }
    if (j % 3 === 2) yield;
  }
  x.putImageData(I, 0, 0); return c;
}
const SCHATTEN = [40, 55, 78], SONNIG = [255, 250, 240], SCHNEE0 = [176, 194, 220], SCHNEE1 = [252, 253, 255];
let ebenen, landKey = "", ebenenAlt = new Map();
/* Tageslichtfassung aller Ebenen, einmal je Größe und Jahreszeit */
function* landBauen() {
  const { jahr, s: S, handy, meer, wl } = st, key = [jahr, breit, hoch, dpr, meer, st.schilf, st.alpen && SzAlpen.da(), st.wiese, st.wald && window.SzHoehle ? st.d.toDateString() : st.wald, st.wald && SzWald.da(), st.wald && window.SzHoehle?.da(st), st.d.getMonth() === 11 && st.feste.some(f => f === "advent" || f === "weihnachten")].join(); if (key === landKey) return; if (ebenenAlt.has(key)) { ebenen = ebenenAlt.get(key); landKey = key; return; } const fertig = [];
  const K = KLEID[jahr], wi = jahr === "winter", nadel = K.nadel.map(rgb), laub = K.laub?.map(rgb), H = Math.ceil(290 * S), neu = (hh, q = dpr) => { const c = leinwand(breit * q, hh * q), x = c.getContext("2d"); x.setTransform(q, 0, 0, q, 0, 0); return [c, x]; };
  if (st.fluss) { /* gerechnet in tools/fluss, gezeichnet in szene-fluss.js */ } else if (meer) fertig.push(...yield* SzKueste.ebenen(st, neu)); else if (st.schilf) fertig.push(...yield* SzSchilf.ebenen(st, neu, gebirge)); else if (st.wald) fertig.push(...yield* SzWald.ebenen(st, neu, gebirge)); else if (st.alpen) fertig.push(...yield* SzAlpen.ebenen(st, neu)); else {
  {
    fertig.push({ c: yield* gebirge(Math.round(breit * .8), Math.round(H * .8), x => HUEGEL[0](x, S, breit), .8, K.schnee, K.fels, S), h: H, dunst: st.held ? [.20, .84] : [.40, .90], tiefe: .1 });
    { const hh = Math.ceil(170 * S), c = yield* gebirge(breit, hh, x => HUEGEL[1](x, S, breit), 1, wi ? .55 : 0, K.wald, S * .5); fertig.push({ c, h: hh, dunst: [.36, .82], tiefe: .25 }); }
    for (const [nr, groesse, dichte, dunst, tiefe] of [[2, 15, 4.2, [.2, .62], .5], [3, 27, 9, [.07, .16], .8]]) {
      const hh = Math.ceil((nr === 2 ? 122 : 74) * S), [c, x] = neu(hh), w = wuerfel(50 + nr), f = u => hh - HUEGEL[nr](u, S, breit);
      x.beginPath(); x.moveTo(0, hh); for (let i = 0; i <= breit + 6; i += 6) x.lineTo(i, f(i) + 1); x.lineTo(breit, hh); x.closePath(); x.fillStyle = css(nr === 2 ? mix(nadel[0], rgb(K.boden), wi ? .55 : .3) : rgb(K.boden)); x.fill();
      const baeume = []; for (let i = -20; i < breit + 20; i += dichte * S * (.6 + w() * .9)) { const wald = fbm(i / S / (nr === 2 ? 60 : 130) + nr * 7, 3.3, 3); if (nr === 3 && (wald < .43 || Math.abs(i / breit - st.haus()) * breit < 34 * S)) continue; const reihen = nr === 2 ? 4 : 1; for (let r = 0; r < reihen; r++) baeume.push([i + w() * 9, f(i) + (nr === 2 ? r * 11 * S * (.6 + w()) + 3 : 2 + w() * 2), groesse * S * (.62 + w() * .75) * (nr === 3 ? .7 + wald * .8 : 1), w()]); }
      baeume.sort((a, b) => a[1] - b[1]); let n = 0; for (const [a, b, g, q] of baeume) { if (++n % 12 === 0) yield; laub && q < (jahr === "herbst" ? .58 : .42) ? laubbaum(x, a, b, g * .82, laub[Math.floor(q * 97) % laub.length], w) : fichte(x, a, b, g, nadel[Math.floor(q * 97) % nadel.length], w, wi); }
      if (nr === 3) haus(x, st.haus() * breit, f(st.haus() * breit) + 2, S * 1.05, wi);
      fertig.push({ c, h: hh, dunst, tiefe, nr });
    }
  }
  /* Ufer vorn: rahmt links und rechts, die Mitte bleibt frei */
  if (st.wiese) { fertig.push(yield* wiese(K, wi, neu)); }
  const vh = Math.ceil(hoch - wl + 235 * S), [c, x] = neu(vh), w = wuerfel(91), y0 = hoch - wl, ufer = u => st.boden(u) - hoch + vh; yield;
  { const tr = randbaeume(st, w);
    for (const [a, g, q] of tr.sort((a, b) => b[1] - a[1])) laub && q < (jahr === "herbst" ? .42 : .3) && g < 150 * S ? laubbaum(x, a, ufer(a) + 5, g * .86, laub[Math.floor(q * 91) % laub.length], w) : fichte(x, a, ufer(a) + 6, g, mix(nadel[Math.floor(q * 91) % nadel.length], [24, 40, 40], .18), w, wi); }
  x.beginPath(); x.moveTo(-5, vh); for (let i = -5; i <= breit + 6; i += 5) x.lineTo(i, ufer(i)); x.lineTo(breit + 5, vh); x.closePath(); const G = x.createLinearGradient(0, vh - y0, 0, vh), bo = rgb(K.boden); G.addColorStop(0, css(bo)); G.addColorStop(1, css(mix(bo, wi ? [196, 210, 228] : [40, 60, 50], wi ? .5 : .45))); x.fillStyle = G; x.fill();
  if (st.wiese) { feldweg(x, wl, vh - hoch, K, wi); zaun(x, vh - hoch, wi); }
  x.lineCap = "round"; for (let i = 0; i < breit / (wi ? 9 : st.wiese ? .9 : 2.6); i++) { const a = w() * breit, q = st.wiese ? 1 : Math.abs(a / breit - .5) * 2; if (q < (handy ? .5 : .6) || w() > (q - .45) * 1.5) continue; const y = ufer(a) + 3 + w() * (hoch - st.boden(a)) * .8, p = st.wiese && st.weg(y + hoch - vh); if (p && Math.abs(a - p.x) < p.b * .5) continue; const l = S * (7 + w() * 15), k = (w() - .45) * l * .7; x.strokeStyle = css(mix(rgb(K.halm), w() > .5 ? [250, 240, 205] : [40, 55, 45], w() * .4), .85); x.lineWidth = .7 + w() * .7; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a + k * .2, y - l * .6, a + k, y - l); x.stroke(); }
  fertig.push({ c, h: vh, dunst: [0, 0], tiefe: 1, vorn: true });
  }
  if (ebenenAlt.size > 2) ebenenAlt.delete(ebenenAlt.keys().next().value); ebenenAlt.set(key, fertig); ebenen = fertig; landKey = key;
}
/* Wiese: sanfte Wellen bis zum Horizont, nach vorn größer und satter, der Feldweg zur Kirche führt hindurch */
function* wiese(K, wi, neu) {
  const { wl, s: S } = st, D = hoch - wl, hh = Math.ceil(D + 14 * S), [c, x] = neu(hh), w = wuerfel(133), o = hh - D, bo = rgb(K.boden), fern = mix(bo, wi ? [214, 226, 240] : [206, 210, 160], .45), nah = mix(bo, wi ? [205, 218, 234] : rgb(K.halm), .35), W = 7;
  for (let i = 0; i < W; i++) { const t = i / (W - 1), y0 = o + D * t ** 1.7 * .92 - (i ? 0 : 5 * S), f = mix(mix(fern, nah, t), i % 2 ? [255, 246, 205] : [58, 84, 60], wi ? .03 : .07), a = S * (2.5 + 9 * t), G = x.createLinearGradient(0, y0 - a, 0, y0 + D * .3); G.addColorStop(0, css(mix(f, [255, 250, 215], .16))); G.addColorStop(1, css(f)); x.fillStyle = G; x.beginPath(); x.moveTo(-5, hh); for (let u = -5; u <= breit + 8; u += 8) x.lineTo(u, y0 - a * (fbm(u / S / (90 + 240 * t) + i * 5.3, i * 3.1, 3) * 2 - .9)); x.lineTo(breit + 8, hh); x.fill(); yield; }
  x.lineCap = "round"; const n = Math.min(5200, breit * 2.4) * (wi ? .12 : 1); for (let i = 0; i < n; i++) { const t = (i / n), y = o + D * t ** 1.5, a = w() * breit, l = S * (1.2 + 10 * t ** 1.4) * (.6 + w() * .8); if (fbm(a / S / 46, y / S / 9 + 4, 2) < .3 + w() * .25) continue; x.strokeStyle = css(mix(rgb(K.halm), w() > .55 ? [246, 240, 196] : [52, 78, 50], w() * .55), .30 + .4 * t); x.lineWidth = .5 + t * .8; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a + l * .05, y - l * .6, a + (w() - .45) * l * .7, y - l); x.stroke(); if (i % 260 === 0) yield; }
  feldweg(x, st.weg.von, hh - hoch, K, wi);
  return { c, h: hh, dunst: [.42, .01], tiefe: .85, grund: true };
}
/* Feldweg mit zwei Fahrspuren und Grasnarbe, im Winter festgetretener Schnee. dy: Seite → Ebene. Gemalt wird nur, wo schon Boden ist */
function feldweg(x, von, dy, K, wi) {
  const S = st.s, P = []; for (let y = von; y <= hoch + 8; y += 1.5) { const p = st.weg(y); P.push({ y: y + dy, x: p.x, b: p.b, t: p.t, l: (rausch(y / 6 / S, 3) - .5) * .13, r: (rausch(y / 6 / S, 17) - .5) * .13 }); } if (P.length < 2) return;
  const band = (a, e, f, ab = 0) => { const Q = P.filter(p => p.t >= ab); if (Q.length < 2) return; x.beginPath(); Q.forEach((p, i) => { const X = p.x + p.b * (a + p.l); i ? x.lineTo(X, p.y) : x.moveTo(X, p.y); }); for (let i = Q.length - 1; i >= 0; i--) { const p = Q[i]; x.lineTo(p.x + p.b * (e + p.r), p.y); } x.closePath(); x.fillStyle = css(...f); x.fill(); };
  const erde = wi ? [192, 205, 224] : mix([205, 186, 148], rgb(K.boden), .12), spur = wi ? [164, 180, 205] : [184, 162, 124], gras = wi ? [232, 238, 246] : mix(rgb(K.boden), rgb(K.halm), .3), rand = wi ? [168, 183, 206] : mix(rgb(K.boden), [70, 74, 46], .45);
  x.save(); x.globalCompositeOperation = "source-atop"; band(-.57, .57, [rand, .5]); band(-.5, .5, [erde, 1]); band(-.40, -.17, [spur, .55], .05); band(.17, .40, [spur, .55], .05); band(-.10, .10, [gras, .85], .10);
  /* Halme auf der Narbe und am Rand, dazwischen ein paar Steinchen */
  const w = wuerfel(207); x.lineCap = "round"; for (const p of P) { if (p.t < .3) continue; for (const [m, n] of [[0, .16], [-.52, .1], [.52, .1]]) { if (w() > (wi ? .1 : .5)) continue; const X = p.x + p.b * (m + (w() - .5) * n), l = S * (1 + 7 * p.t) * (.5 + w() * .7); x.strokeStyle = css(mix(rgb(K.halm), w() > .5 ? [240, 234, 190] : [58, 82, 50], w() * .5), .75); x.lineWidth = .5 + p.t * .7; x.beginPath(); x.moveTo(X, p.y); x.lineTo(X + (w() - .5) * l * .7, p.y - l); x.stroke(); } if (!wi && w() < .35) { x.fillStyle = css(w() > .5 ? [226, 212, 182] : [146, 128, 100], .7); const g = S * (.3 + 1.3 * p.t) * (.5 + w()); x.beginPath(); x.ellipse(p.x + p.b * (w() < .5 ? -1 : 1) * (.14 + w() * .3), p.y, g, g * .55, 0, 0, 7); x.fill(); } }
  x.restore();
}
/* Alter Weidezaun mit zwei Drähten */
function zaun(x, dy, wi) {
  const P = st.sitze.filter(p => p.art === "pfosten"), S = st.s, w = wuerfel(61); if (!P.length) return;
  x.strokeStyle = "rgba(70,72,74,.75)"; x.lineWidth = Math.max(.6, .8 * S); const E = { ...P.at(-1), x: P.at(-1).x + (P[1].x - P[0].x) }; E.y = st.boden(E.x) - E.h;
  for (const t of [.2, .55]) { x.beginPath(); [...P, E].forEach((p, i, a) => { const X = p.x + p.neig * p.h * (1 - t), Y = p.y + dy + p.h * t; if (!i) return x.moveTo(X, Y); const v = a[i - 1], m = (v.x + p.x) / 2; x.quadraticCurveTo(m, (v.y + v.h * t + p.y + p.h * t) / 2 + dy + 3.4 * S, X, Y); }); x.stroke(); }
  for (const p of P) { x.save(); x.translate(p.x, p.y + dy + p.h + 4 * S); x.rotate(p.neig); const h = p.h + 4 * S, b = p.b, G = x.createLinearGradient(-b, 0, b, 0); G.addColorStop(0, "#a3988a"); G.addColorStop(.45, "#85796c"); G.addColorStop(1, "#574e47"); x.fillStyle = G; x.beginPath(); x.moveTo(-b, 0); x.lineTo(-b * .92, -h + b * .3); x.quadraticCurveTo(-b * .5, -h - b * .14, b * .2, -h); x.lineTo(b * .9, -h + b * .22); x.lineTo(b, 0); x.fill();
    x.strokeStyle = "rgba(48,40,34,.35)"; x.lineWidth = Math.max(.4, .55 * S); for (let i = 0; i < 4; i++) { const u = (w() - .5) * b * 1.5, a = -h * (.15 + w() * .2); x.beginPath(); x.moveTo(u, -h + b * .4 + w() * 6); x.quadraticCurveTo(u + w() * 1.500 - .7, -h * .5, u, a); x.stroke(); }
    x.fillStyle = "rgba(225,214,196,.5)"; x.beginPath(); x.ellipse(0, -h + b * .12, b * .8, b * .2, 0, 0, 7); x.fill(); if (wi) { x.fillStyle = "#f6f9fd"; x.beginPath(); x.moveTo(-b * 1.05, -h + b * .35); x.quadraticCurveTo(-b * .9, -h - b * .75, 0, -h - b * .8); x.quadraticCurveTo(b * .95, -h - b * .7, b * 1.05, -h + b * .3); x.quadraticCurveTo(0, -h + b * .65, -b * 1.05, -h + b * .35); x.fill(); } x.restore(); }
}
function haus(c, x, y, s, wi) { c.save(); c.translate(x, y); c.scale(s, s); const p = (f, ...q) => { c.fillStyle = f; c.beginPath(); q.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.fill(); };
  p("#d9d2c5", [-17, 2], [-17, -10], [17, -10], [17, 2]); p("#c3bbae", [6, 2], [6, -10], [17, -10], [17, 2]); p(wi ? "#eef3f9" : "#6f5d57", [-20, -9], [-14, -20], [14, -20], [20, -9]); p("#d9d2c5", [-4, -14], [-4, -27], [4, -27], [4, -14]); p(wi ? "#f4f7fb" : "#5d4d49", [-5.5, -26], [0, -37], [5.5, -26]); c.fillStyle = "#59636d"; for (const f of FENSTER) c.fillRect(...f); c.restore(); }
const FENSTER = [[-14, -7, 3.2, 4.6], [-8.600, -7, 3.2, 4.6], [-1.600, -7, 3.2, 9], [5, -7, 3.2, 4.6], [10.800, -7, 3.2, 4.6], [-1.400, -23, 2.8, 3.6]];
let tmp, spiegel, lb;
/* Gezeichnet wird auf einer zweiten Leinwand, getauscht erst am Ende: kein Flackern, kein Ruck */
function* land() {
  lb ||= leinwand(1, 1); lb.className = la.className; const la0 = la, la1 = lb; masse(la1, breit * dpr, hoch * dpr); const c = la1.getContext("2d"), fertig = () => { la0.replaceWith(la1); la = la1; lb = la0; }; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, breit, hoch); if (!st.jahr) return fertig(); if (st.fluss) { SzFluss.fertig(st); return fertig(); }
    const { h, wl, g } = st, wi = st.jahr === "winter", mi = (h.licht[0] + h.licht[1] + h.licht[2]) / 3, L = wi ? mix(h.licht, mix([mi * .98 + .03, mi * .96 + .03, mi * 1.1 + .05], [mi * .82, mi * 1.02, mi * 1.75], h.nacht), .75) : h.licht, hor = mix(h.farben[2], h.farben[1], .35), gegen = h.tief * (st.g.sonne ? 1 : .4), male = (e, c0 = c) => {
    tmp ||= leinwand(1, 1); masse(tmp, e.c.width, e.c.height); const x = tmp.getContext("2d"), B = tmp.width, H = tmp.height, k = 1 - (wi ? .16 : st.meer ? .20 : st.wald ? .26 : .42) * gegen * e.tiefe; x.globalCompositeOperation = "copy"; x.drawImage(e.c, 0, 0); if (st.wald) { x.globalCompositeOperation = "source-over"; for (let i = 0; i < 3; i++) x.drawImage(tmp, 0, 0); }   // halb durchsichtige Ränder erst decken, sonst bekommt Laub beim Abdunkeln helle Säume
    x.globalCompositeOperation = "multiply"; x.fillStyle = css(L.map(v => 255 * v * k)); x.fillRect(0, 0, B, H); x.globalCompositeOperation = "destination-in"; x.drawImage(e.c, 0, 0); x.globalCompositeOperation = "source-atop";
    if (e.dunst[1]) { const G = x.createLinearGradient(0, H * .1, 0, H); G.addColorStop(0, css(hor, e.dunst[0])); G.addColorStop(1, css(hor, e.dunst[1])); x.fillStyle = G; x.fillRect(0, 0, B, H); }
    if (st.zeit && st.g.sonne && h.tief > .03) { const q = B / (e.nurB ?? breit), R = breit * .42 * q, gx = (g.x - (e.nurX || 0)) * q, G = x.createRadialGradient(gx, H * .5, 0, gx, H * .5, R), a = .55 * h.tief * (1 - e.tiefe * .72) * (st.dunkel ? .3 : 1); G.addColorStop(0, css(h.schein, a)); G.addColorStop(1, css(h.schein, 0)); x.fillStyle = G; x.fillRect(0, 0, B, H); }
    x.globalCompositeOperation = "source-over"; c0?.drawImage(tmp, e.nurX || 0, e.y ?? (e.vorn || e.grund ? hoch : wl + 1) - e.h, e.nurB ?? breit, e.h); };
  const tal = st.tal && window.SzTal?.da(st) ? SzTal.land(c, st, dpr, L, hor) : null; if (!tal && st.ort === "see") window.SzTal?.weg(); yield;
  if (!tal) for (const e of ebenen) { if (e.vorn || e.grund) continue; male(e); if (e.nr === 3) fenster(c); yield; }
  if (!st.wald && !st.alpen && (st.feste.includes("halloween") || (st.jahr === "herbst" && h.H < 12))) { const n = st.feste.includes("halloween") ? .75 : .45, y0 = wl - 70 * st.s, y1 = wl + (tal ? st.wiese ? 46 : 14 : 4) * (tal ? st.s : 1), G = c.createLinearGradient(0, y0, 0, y1), m = (wl - 12 * st.s - y0) / (y1 - y0); G.addColorStop(0, css(hor, 0)); G.addColorStop(m, css(hor, n)); G.addColorStop(1, css(hor, tal ? 0 : .3)); c.fillStyle = G; c.fillRect(0, y0, breit, y1 - y0);
    if (tal) c.drawImage(tal.c, 0, tal.y, breit, tal.h); }   // was vorn steht, liegt vor dem Nebel
  st.ton = { L, k: 1 - (wi ? .16 : st.meer || tal ? .20 : st.wald ? .26 : .42) * gegen, hor }; window.SzFeste?.land?.(c, st);
  if (st.meer) { SzKueste.meer(st); for (const e of ebenen) if (e.grund) { if (e.buhne) SzKueste.buhneMalen(e, st); male(e); yield; } const v = ebenen[ebenen.length - 1]; male(v); vornMerken(tmp, v.h); SzKueste.halme(v.halme); SzKueste.fertig(st, st.ton); window.SzFeste?.vorn?.(c, st); return fertig(); }
  /* Schilf: Himmel und fernes Ufer spiegeln sich im Wasser, das rechnet die Grafikkarte */
  if (st.schilf) { for (const e of ebenen) if (e.grund) { male(e); yield; } const s = leinwand(breit, wl), x = s.getContext("2d"); x.drawImage(hi, 0, 0, hi.width, hi.height * wl / hoch, 0, 0, breit, wl); x.drawImage(ge, 0, 0, ge.width, wl * dpr, 0, 0, breit, wl); x.globalAlpha = .8; x.drawImage(wo, 0, 0, wo.width, wo.height, 0, 0, breit, hoch * .8); x.globalAlpha = 1; x.drawImage(la1, 0, 0, la1.width, wl * dpr, 0, 0, breit, wl); yield; yield* SzSchilf.fertig(st, s, c); return fertig(); }
  if (st.wald) { st.schichten = []; for (const e of ebenen) { if (e.grund) { male(e); if (e.fuss) st.schichten.push(SzWald.merken(tmp, e)); if (e.ufer) yield* SzWald.wasser(c, st); yield; } }
    /* Fürs Heranzoomen am Spechtbaum: derselbe Streifen der Landschaft ohne den Baum, dazu das Licht für einen größer gezeichneten Baum (js/nah.js) */
    const v = ebenen.at(-1), o = v.ohne; if (o) { const y = hoch - v.h, k = leinwand(Math.ceil(o.b * dpr), Math.ceil(v.h * dpr)), z = k.getContext("2d"); z.drawImage(c.canvas, -o.x * dpr, -y * dpr); z.setTransform(dpr, 0, 0, dpr, -o.x * dpr, -y * dpr); male({ ...v, c: o.c, nurX: o.x, nurB: o.b }, z); st.ohneBaum = { c: k, x: o.x, y, b: o.b, h: v.h }; st.baumFuss = v.fuss2; st.imLicht = (bild, x, b) => { male({ c: bild, nurX: x, nurB: b, h: 1, tiefe: 1, dunst: [0, 0] }, null); const a = leinwand(tmp.width, tmp.height); a.getContext("2d").drawImage(tmp, 0, 0); return a; }; }
    male(ebenen.at(-1)); vornMerken(tmp, ebenen.at(-1).h); SzWald.fertig(st, c); window.SzFeste?.vorn?.(c, st); return fertig(); }
  if (st.alpen) { yield* SzAlpen.berge(c, st, dpr); SzAlpen.talnebel(c, st); yield* SzAlpen.matte(c, st, dpr, [hi, ge, wo]); vornMerken(st.matte.vorn, st.matte.vornH); SzAlpen.fertig(st, c); window.SzFeste?.vorn?.(c, st); return fertig(); }
  if (tal && st.wiese) { vornMerken(tal.c, tal.h); window.SzFeste?.vorn?.(c, st); return fertig(); }
  if (st.wiese) { male(ebenen.find(e => e.grund)); yield; male(ebenen[ebenen.length - 1]); vornMerken(tmp, ebenen[ebenen.length - 1].h); window.SzFeste?.vorn?.(c, st); return fertig(); }
  /* See: spiegelt, was darüber liegt, nach vorn dunkler und welliger */
  const D = hoch - wl, q = 1; spiegel ||= leinwand(1, 1); masse(spiegel, breit * q, wl * q); const x = spiegel.getContext("2d"); x.clearRect(0, 0, breit, wl); x.drawImage(hi, 0, 0, hi.width, hi.height * wl / hoch, 0, 0, breit, wl); x.drawImage(ge, 0, 0, ge.width, wl * dpr, 0, 0, breit, wl); x.globalAlpha = .8; x.drawImage(wo, 0, 0, wo.width, wo.height, 0, 0, breit, hoch * .8); x.globalAlpha = 1; x.drawImage(la1, 0, 0, la1.width, wl * dpr, 0, 0, breit, wl); yield;
  if (tal) { SzTal.wasser(st, spiegel, L, hor); vornMerken(tal.c, tal.h); window.SzFeste?.vorn?.(c, st); return fertig(); }
  for (let y = 0; y < D;) { const t = y / D, sh = 1 + t * 1.6, a = (.4 + t * 5) * st.s, o = Math.sin(y * 1.9 / (1 + t * 2.4)) * a + Math.sin(y * .73 + 2) * a * .6, qy = Math.max(0, wl - 2 - y * 1.55 - Math.sin(y * 1.3) * t * 5); c.drawImage(spiegel, 0, qy, breit, sh + .6, o - 6, wl + y, breit + 12, sh + .6); y += sh; }
  yield;
  const tief = mix([24, 52, 74], [8, 14, 30], st.dunkelheit).map((v, i) => v * (.35 + .65 * L[i])), G = c.createLinearGradient(0, wl, 0, hoch); G.addColorStop(0, css(tief, .06)); G.addColorStop(1, css(tief, st.jahr === "winter" ? .30 : .38)); c.fillStyle = G; c.fillRect(0, wl, breit, D + 1);
  const U = c.createLinearGradient(0, wl - 1, 0, wl + 3 * st.s); U.addColorStop(0, css(mix(h.schein, [255, 255, 255], .3), 0)); U.addColorStop(.5, css(mix(hor, [255, 255, 255], .35 * (1 - h.nacht)), .55)); U.addColorStop(1, css(hor, 0)); c.fillStyle = U; c.fillRect(0, wl - 1, breit, 4 * st.s);
  male(ebenen[ebenen.length - 1]); vornMerken(tmp, ebenen[ebenen.length - 1].h); window.SzFeste?.vorn?.(c, st); fertig();
}
/* Böschung und Bäume vorn im fertigen Licht, damit Vögel dahinter verschwinden können (js/szene-voegel.js) */
let vornC; function vornMerken(t, h) {
  vornC ||= leinwand(1, 1); masse(vornC, t.width, t.height); const x = vornC.getContext("2d"); x.globalCompositeOperation = "copy"; x.drawImage(t, 0, 0); const q = t.height / h, von = st.held + (st.meer ? 24 : 14);
  if (st.held) { const o = hoch - h, G = x.createLinearGradient(0, (von - o) * q, 0, (hoch - 6 - o) * q); for (let i = 0; i < 9; i++) G.addColorStop(i / 8, css(st.grund, weich(0, 1, i / 8))); x.globalCompositeOperation = "source-atop"; x.fillStyle = G; x.fillRect(0, 0, t.width, t.height); }
  st.vorn = { c: vornC, y: hoch - h };
}
function fenster(c) { const an = !st.zeit ? 0 : klemm((2 - st.h.H) / 4); if (an < .03) return; const x = st.haus() * breit, y = st.wl + 1 - HUEGEL[3](x, st.s, breit) + 2, s = st.s * 1.05; c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = an; c.fillStyle = "#ffd894"; FENSTER.forEach((f, i) => i !== 3 && c.fillRect(...f)); c.globalCompositeOperation = "lighter"; const G = c.createRadialGradient(0, -5, 0, 0, -5, 46); G.addColorStop(0, "rgba(255,180,90,.30)"); G.addColorStop(1, "rgba(255,180,90,0)"); c.fillStyle = G; c.fillRect(-46, -51, 92, 60); c.restore(); }

/* ---------- Teilchen: Schnee, Laub, Blüten, Glühwürmchen ---------- */
const FARBEN = { herbst: ["#dc8a28", "#c4502a", "#ecb93e", "#a8402a", "#d8702a"], fruehling: ["#f6dbe1", "#f3c9d4", "#fbeef0"], konfetti: ["#d9a441", "#e9d3a0", "#c65f5a", "#5f86a8", "#f2efe8", "#7ea08a"] };
const flocke = (() => { let c; return () => { if (c) return c; c = leinwand(64, 64); const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.42, "rgba(255,255,255,.9)"); g.addColorStop(.7, "rgba(255,255,255,.3)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c; }; })();
/* ein Buchenblatt, ein Blütenblatt, ein Schnipsel um 0,0 */
function form(c, t) {
  if (t.art === "laub") { c.fillStyle = t.f; c.beginPath(); c.moveTo(0, -8.5); c.bezierCurveTo(3, -6.500, 5.400, -3, 4.800, .5); c.bezierCurveTo(4.300, 3.500, 2, 6, 0, 7.500); c.bezierCurveTo(-2, 6, -4.300, 3.500, -4.800, .5); c.bezierCurveTo(-5.400, -3, -3, -6.500, 0, -8.500); c.fill(); c.fillStyle = "rgba(40,18,8,.16)"; c.beginPath(); c.moveTo(0, -8.500); c.bezierCurveTo(3, -6.500, 5.400, -3, 4.800, .5); c.bezierCurveTo(4.300, 3.500, 2, 6, 0, 7.500); c.fill(); c.strokeStyle = "rgba(60,28,12,.42)"; c.lineWidth = .55; c.beginPath(); c.moveTo(0, -7.500); c.lineTo(.6, 11.500); for (let i = -4; i < 5; i += 2.400) { c.moveTo(0, i + 1.500); c.lineTo(3.400, i - .8); c.moveTo(0, i + 1.500); c.lineTo(-3.400, i - .8); } c.stroke(); }
  else if (t.art === "bluete") { const g = c.createLinearGradient(0, -5, 0, 5); g.addColorStop(0, t.f); g.addColorStop(1, "#e7a9b8"); c.fillStyle = g; c.beginPath(); c.moveTo(0, 5); c.bezierCurveTo(-5, 1.500, -4.500, -5, -1.300, -5); c.lineTo(0, -3.800); c.lineTo(1.300, -5); c.bezierCurveTo(4.500, -5, 5, 1.500, 0, 5); c.fill(); }
  else if (t.art === "konfetti") { c.fillStyle = t.f; c.fillRect(-3.200, -1.900, 6.400, 3.800); }
}
const schneeTon = () => { const l = Math.max(...st.h.licht), g = st.dunkelheit; return mix(mix([255, 255, 255], st.h.schein, .25 * st.h.tief), [178, 194, 226], g * .75 + (1 - g) * .15 * (1 - l)); };
function neu(oben) {
  const j = st.jahr, m = st.handy ? .78 : 1, r = Math.random;
  if (st.feste.includes("fasching")) return { art: "konfetti", x: r() * breit, y: oben ? -10 : r() * sicht, vx: 0, vy: 20 + r() * 26, r: r() * 6, dr: (r() - .5) * 3, s: (.7 + r() * .6) * m, f: FARBEN.konfetti[r() * 6 | 0], p: r() * 6 };
  if (j === "winter") { const t = r() ** 2.2, nah = r() > .955; return nah ? { art: "schnee", nah, x: r() * (breit + 80) - 40, y: oben ? -20 : r() * sicht, vx: 0, vy: 46 + r() * 22, g: (6 + r() * 7) * m, p: r() * 6, o: .20 } : { art: "schnee", x: r() * (breit + 80) - 40, y: oben ? -8 : r() * sicht, vx: 0, vy: 13 + t * 32, g: (.9 + t * 2.300) * m, p: r() * 6, o: .5 + t * .45 }; }
  if (j === "herbst") return { art: "laub", x: r() * breit, y: oben ? -14 : r() * sicht, vx: 9, vy: 17 + r() * 16, r: r() * 6, dr: (r() - .5) * 1.8, s: (.6 + r() * .6) * m, f: FARBEN.herbst[r() * 5 | 0], p: r() * 6 };
  if (j === "fruehling") return { art: "bluete", x: r() * breit, y: oben ? -10 : r() * sicht, vx: 12, vy: 11 + r() * 11, r: r() * 6, dr: (r() - .5) * 1.8, s: (.5 + r() * .5) * m, f: FARBEN.fruehling[r() * 3 | 0], p: r() * 6 };
  return { art: "wurm", x: r() * breit, y: st.held ? st.held * (.8 + r() * .5) : hoch * (.72 + r() * .27), p: r() * 6, q: r() * 6, v: 4 + r() * 6 };
}
const wieViele = () => { if (!bewegt()) return 0; const m = st.handy ? .42 : Math.min(1.6, breit / 1440); if (st.feste.includes("fasching")) return 26 * m; if ((st.meer || st.alpen) && st.jahr !== "winter") return 0; return { winter: st.meer ? 90 : 150, herbst: 16, fruehling: 13, sommer: st.nacht > .5 ? 20 : 0 }[st.jahr] * m || 0; };

/* ---------- Kappen: Schnee und Laub auf Symbolen, Suchfeld und Widgets ---------- */
let kappen = [];
const Y0 = 30, VOLL = 480000; // so lange (ms) schneit eine leere Decke wieder zu
/* Schneestand je Symbol, auch über den Seitenwechsel hinweg: Was heruntergefallen ist, liegt beim Zurückkommen nicht plötzlich wieder da */
const MERK = "gsp.szene.schnee"; let merk = {}; try { merk = JSON.parse(sessionStorage.getItem(MERK)) || {}; } catch { }
const name = (ort, nr) => ort.getAttribute("href") || ort.className.split(" ")[0] + nr;
function sichern() { if (!kappen.length) return; for (const k of kappen) merk[k.name] = { t: Date.now(), jahr: k.jahr, h: k.h.map(x => Math.round(x * 10) / 10), liegt: k.liegt }; try { sessionStorage.setItem(MERK, JSON.stringify(merk)); } catch { } }
addEventListener("pagehide", sichern);
function kappeHolen(k) {
  const m = merk[k.name]; if (!m || m.jahr !== k.jahr || !Array.isArray(m.h) || !m.h.length) return k; if (k.jahr !== "winter") { k.liegt = Array.isArray(m.liegt) ? m.liegt.filter(l => l.x < k.b) : []; return k; }
  const f = klemm((Date.now() - m.t) / VOLL); k.h = k.soll.map((z, i) => { const a = +m.h[Math.round(i * (m.h.length - 1) / (k.n - 1))] || 0; return a < z ? Math.min(z, a + z * f) : Math.min(16, a); }); k.wach = (performance.now() - versatz); return k;
}
function kappenBauen() {
  sichern();
  const da = $$(".st-such,.st-app img,.stw,.st-dock").filter(e => e.offsetWidth), an = st.jahr && st.jahr !== "sommer" && (!st.meer || st.jahr === "winter") && E.spiel;
  if (!an) { kappen.forEach(k => k.c.remove()); kappen = []; return; }
  if (kappen.length === da.length && kappen.every((k, i) => k.el === da[i] && k.b === da[i].offsetWidth && k.jahr === st.jahr && k.c.isConnected)) { kappen.forEach(k => k.alt = true); return; }
  const alt = new Map(kappen.map(k => [k.ort, k])); kappen.forEach(k => k.c.remove());
  kappen = da.map((e, nr) => {
    const c = document.createElement("canvas"), b = e.offsetWidth, r = Math.min(parseFloat(getComputedStyle(e).borderRadius) || 0, 40), n = Math.ceil(b / 2) + 1, app = e.closest(".st-app"), ort = app || e, q = Math.min(2, devicePixelRatio || 1);
    c.className = "sz-kappe"; c.width = b * q; c.height = 52 * q; c.style.cssText = `width:${b}px;height:52px`; if (app) { e.after(c); c.style.left = e.offsetLeft + "px"; c.style.top = e.offsetTop - Y0 + "px"; } else { e.append(c); c.style.left = 0; c.style.top = -Y0 + "px"; }
    const vor = alt.get(ort); if (vor && vor.b === b && vor.jahr === st.jahr) return Object.assign(vor, { el: e, c, x: c.getContext("2d"), q, alt: true });
    const z = wuerfel(100 + nr * 37), sa = z() * 90, maxi = app ? (st.handy ? 8 : 11) : 10, rand = Array.from({ length: n }, (_, i) => { const x = Math.min(i * 2, b - i * 2); return x < r ? r - Math.sqrt(Math.max(0, r * r - (r - x) ** 2)) : 0; });
    const grenze = rand.map((y, i) => y > r * .42 ? 0 : maxi * (1 - y / (r * .42)) ** .7 * (.62 + .62 * fbm(i / 15 + sa, 2, 2))), voll = .55 + z() * .25;
    return kappeHolen({ name: name(ort, nr), el: e, ort, c, x: c.getContext("2d"), q, b, r, n, sa, rand, grenze, soll: grenze.map(g => g * voll), h: grenze.map(g => st.jahr === "winter" ? g * voll : 0), liegt: st.jahr === "winter" || st.alpen ? [] : z() > .62 ? [leg(r + z() * (b - 2 * r), z)] : [], jahr: st.jahr, alt: true, neu: true, app });
  });
}
const leg = (x, z = Math.random) => ({ x, dreh: (st.jahr === "herbst" ? 1.35 : 1) * (z() > .5 ? 1 : -1) + (z() - .5) * .4, art: st.jahr === "herbst" ? "laub" : "bluete", f: FARBEN[st.jahr]?.[Math.floor(z() * 3)] || "#fff", s: st.jahr === "herbst" ? 1 : .85 });
function maleKappe(k) {
  const c = k.x; c.setTransform(k.q, 0, 0, k.q, 0, 0); c.clearRect(0, 0, k.b, 52); k.alt = false;
  if (k.jahr === "winter") {
    /* Zusammenhängende Stücke mit weicher Oberkante: hell oben, kühler Schatten unten, feine Lichtkante */
    const t = schneeTon(), n = k.n, h = i => k.h[klemm(i, 0, n - 1)], hoehe = i => (h(i - 2) + 3 * h(i - 1) + 4 * h(i) + 3 * h(i + 1) + h(i + 2)) / 12, top = i => Y0 + k.rand[i] - hoehe(i) + .3;
    const hell = css(mix(t, [255, 255, 255], .55)), mitte = css(t), unten = css(mix(t, [146, 170, 210], .5)), G = c.createLinearGradient(0, Y0 - 9, 0, Y0 + 5); G.addColorStop(0, hell); G.addColorStop(.55, mitte); G.addColorStop(1, unten);
    for (let a = 0; a < n; a++) {
      if (hoehe(a) <= .3) continue; let z = a; while (z + 1 < n && hoehe(z + 1) > .3) z++; if (z - a < 2) { a = z; continue; }
      const linie = () => { c.moveTo(a * 2, top(a)); for (let i = a + 1; i < z; i++) c.quadraticCurveTo(i * 2, top(i), i * 2 + 1, (top(i) + top(i + 1)) / 2); c.lineTo(z * 2, top(z)); };
      c.beginPath(); linie(); for (let i = z; i >= a; i--) c.lineTo(i * 2, Y0 + k.rand[i] + .3 + Math.min(1, k.h[i] / 5) * 1.700 * weich(.25, .8, fbm(i / 14 + k.sa, 8, 2))); c.closePath();
      c.shadowColor = "rgba(24,44,92,.22)"; c.shadowBlur = 3 * k.q; c.shadowOffsetY = 1.2 * k.q; c.fillStyle = G; c.fill(); c.shadowColor = "transparent";
      c.beginPath(); linie(); c.strokeStyle = css([255, 255, 255], .75 - .45 * st.dunkelheit); c.lineWidth = .7; c.stroke(); a = z;
    }
  } else for (const l of k.liegt) { const i = klemm(Math.round(l.x / 2), 0, k.n - 1); c.save(); c.translate(l.x, Y0 + k.rand[i] - 2.200); c.shadowColor = "rgba(30,30,50,.28)"; c.shadowBlur = 3 * k.q; c.shadowOffsetY = 1.500 * k.q; c.rotate(l.dreh); c.scale(l.s, l.s); if (st.dunkelheit > .3) c.filter = "brightness(.75)"; form(c, l); c.restore(); }
}
/* Schnee wegschieben: Der Finger (oder die Maus) räumt eine Spur, davor türmt es sich auf, Überhang rutscht nach, erst an der Kante rieselt es hinunter.
   k.h ist die Höhe je 2 px, k.soll der Zustand, zu dem es sich in Ruhe langsam wieder zuschneit. */
let zeiger = null;
const pulver = (o, i, menge, vx) => { const k = o.k, r = Math.random; k.los = (k.los || 0) + menge; for (let n = 0; k.los > 2.2 && n < 5; n++) { k.los -= 2.2; if (teilchen.length < 500) teilchen.push({ art: "schnee", frei: true, x: o.l + klemm(i, 0, k.n - 1) * 2 + (r() - .5) * 4, y: o.o + k.rand[klemm(i, 0, k.n - 1)] - 2 - r() * 3, vx: vx * (.4 + r() * .6) + (r() - .5) * 14, vy: -6 - r() * 14, g: .6 + r() ** 2 * 1.5, p: r() * 6, o: .95, schwer: 210, rest: .7 + r() * .5 }); } };
function schieben(o, z, t) {
  const k = o.k, R = z.finger ? 13 : 9, dx = z.x - z.ax; const dy = z.y - z.ay, trifft = y => y > o.o - 34 && y < o.o + (z.finger ? 30 : 12); if (Math.abs(dx) < .5 || Math.max(z.y, z.ay) < o.o - 34 || Math.min(z.y, z.ay) > o.o + (z.finger ? 30 : 12) || Math.max(z.x, z.ax) < o.l - R || Math.min(z.x, z.ax) > o.r + R) return;
  const w = Math.sign(dx), schritte = Math.min(900, Math.ceil(Math.abs(dx) / 2)), tempo = klemm(dx * 4, -70, 70);
  if (k.jahr !== "winter") { if (trifft(z.y)) for (const l of k.liegt) { const x = o.l + l.x; if (x > Math.min(z.x, z.ax) - R && x < Math.max(z.x, z.ax) + R) { l.x = z.x + w * R - o.l; l.dreh += dx * .02; k.alt = k.neu = true; } }
    k.liegt = k.liegt.filter(l => { if (l.x > k.r * .5 && l.x < k.b - k.r * .5) return true; teilchen.push({ ...l, frei: true, x: o.l + l.x, y: o.o + 2, vx: tempo * .6, vy: -12, r: l.dreh, dr: w * 2, schwer: 60, p: 0 }); return false; }); return; }
  for (let s = 1; s <= schritte; s++) {
    const x = z.ax + dx * s / schritte - o.l, y = z.ay + dy * s / schritte; if (!trifft(y)) continue; const m = Math.round(x / 2), b = Math.ceil(R / 2); let last = 0;
    for (let i = Math.max(0, m - b); i <= Math.min(k.n - 1, m + b); i++) { if (k.h[i] <= .02) continue; const d = i * 2 - x, unten = y + Math.sqrt(Math.max(0, R * R - d * d)), frei = Math.max(0, o.o + k.rand[i] - unten), weg = k.h[i] - frei; if (weg > 0) { k.h[i] = frei; last += weg; } }
    if (last < .01) continue; k.wach = t; pulver(o, m + w * b, last * .004, tempo); last *= .996;
    const L = klemm(Math.round(last / 3), 5, 34); for (let q = 1; q <= L; q++) { const i = m + w * (b + q), a = last * 2 * (L + 1 - q) / (L * (L + 1)); if (i >= 0 && i < k.n && k.rand[i] < k.r * .5) k.h[i] += a; else pulver(o, i, a, tempo); }
  }
}
function rutschen(o, t) {
  const k = o.k, h = k.h, y = k.rand; let bewegt = 0;
  for (let u = 0; u < 24; u++) for (let v = 0; v < k.n - 1; v++) { const i = u % 2 ? k.n - 2 - v : v, d = (h[i] - y[i]) - (h[i + 1] - y[i + 1]), a = d > 0 ? i : i + 1, b = d > 0 ? i + 1 : i, s = Math.abs(d), eben = Math.abs(y[i] - y[i + 1]) < .8;
    const m = Math.max(s > .5 ? Math.min((h[a] - k.grenze[a] * 1.15), (s - .5) * .42) : 0, eben && s > 2.4 ? Math.min(h[a], (s - 2.4) * .3) : 0); if (m > .01) { h[a] -= m; h[b] += m; bewegt += m; } }
  /* höher als 16 wird kein Haufen, er geht in die Breite */
  for (let u = 0; u < 40; u++) { let voll = false; for (let v = 0; v < k.n; v++) { const i = u % 2 ? k.n - 1 - v : v, m = h[i] - 16; if (m <= .02) continue; voll = true; h[i] = 16; if (i > 0) h[i - 1] += m / 2; if (i < k.n - 1) h[i + 1] += m / 2; } if (!voll) break; }
  for (let i = 0; i < k.n; i++) { if (y[i] > k.r * .42 && h[i] > .05) { const m = h[i] * .35; h[i] -= m; pulver(o, i, m, i < k.n / 2 ? -16 : 16); bewegt += m; } }
  if (bewegt > .05) k.wach = t; k.alt = k.neu = true;
}
/* Alles fällt herunter: ein Fach oder die Suche geht auf. Die Decke bricht in Stücke, dazwischen stäubt es. Eigene kleine Fläche, damit es vor dem Symbol fällt. Gibt es nichts, ist die Antwort false */
function fallen(ort) {
  const k = kappen.find(k => k.ort === ort); if (!k || !bewegt()) return false; const wi = k.jahr === "winter", r = Math.random, b = k.c.getBoundingClientRect(); if (wi ? Math.max(...k.h) < .8 : !k.liegt.length) return false;
  const R = 40, H = 230, q = k.q, f = document.createElement("canvas"), c = f.getContext("2d"), teile = []; f.className = "sz-fall"; f.width = (b.width + R * 2) * q; f.height = H * q; f.style.cssText = `left:${b.left - R}px;top:${b.top}px;width:${b.width + R * 2}px;height:${H}px`; f.setAttribute("aria-hidden", "true");
  if (wi) {
    const alt = document.createElement("canvas"); alt.width = k.c.width; alt.height = k.c.height; alt.getContext("2d").drawImage(k.c, 0, 0);
    for (let x = 0; x < b.width;) { const w = Math.min(b.width - x, 9 + r() * 15), m = (x + w / 2) / b.width - .5; teile.push({ bild: alt, sx: x, w: w + .6, x: x + w / 2, y: 0, h: b.height, t: -r() * .07, vx: m * 46, vy: 0, a: 0, d: (r() - .5) * 2.4 }); x += w; }
    for (let i = 1, s = Math.max(1, Math.round(k.n / 56)); i < k.n; i += s) if (k.h[i] > .6) teile.push({ g: .7 + r() ** 2 * 1.9, x: i * 2, y: Y0 + k.rand[i] - k.h[i] * r(), t: -r() * .16, vx: (i / k.n - .5) * 70 + (r() - .5) * 40, vy: r() * 40 });
  } else for (const l of k.liegt) teile.push({ l, x: l.x, y: Y0 + k.rand[klemm(Math.round(l.x / 2), 0, k.n - 1)] - 2.2, t: -r() * .06, vx: (r() - .5) * 60, vy: 0, a: l.dreh, d: (r() - .5) * 9 });
  k.h.fill(0); k.liegt = []; k.wach = (performance.now() - versatz); k.alt = k.neu = true; k.c.getContext("2d").clearRect(0, 0, k.c.width, k.c.height); document.body.append(f);
  let vor = performance.now(), zeit = 0;
  (function bild(t) {
    const dt = Math.min(.04, Math.max(0, (t - vor) / 1000)); vor = t; zeit += dt; if (zeit > .7 || !ort.isConnected) return f.remove(); c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, f.width, H); c.translate(R, 0);
    for (const p of teile) {
      if ((p.t += dt) > 0) { p.vy += (p.g ? 1150 : 1500) * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.d) p.a += p.d * dt; } c.globalAlpha = klemm((H - 30 - p.y) / 90) * klemm((.7 - zeit) * 6);
      if (p.g) { c.fillStyle = "#8ea6c6"; c.beginPath(); c.arc(p.x, p.y + .7, p.g, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(p.x, p.y, p.g, 0, 7); c.fill(); continue; }
      c.save(); if (p.l) { c.translate(p.x, p.y); c.rotate(p.a); c.scale(p.l.s, p.l.s); form(c, p.l); } else { c.translate(p.x, p.y + Y0); c.rotate(p.a); c.drawImage(p.bild, p.sx * q, 0, p.w * q, p.bild.height, -p.w / 2, -Y0, p.w, p.h); } c.restore();
    }
    requestAnimationFrame(bild);
  })(vor); return true;
}
/* Fach öffnen: erst rutscht der Schnee ab, dann geht es weiter */
document.addEventListener("click", e => {
  const a = e.target.closest?.(".st-app"); if (!a || !st || !e.isTrusted || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; if (a.dataset.faellt) { e.preventDefault(); e.stopPropagation(); return; } if (!fallen(a)) return;
  e.preventDefault(); e.stopPropagation(); a.dataset.faellt = 1; setTimeout(() => { delete a.dataset.faellt; if (a.isConnected) a.click(); }, 320);
}, true);
/* In Ruhe schneit es ganz langsam wieder zu (rund acht Minuten, vor allem durch die Flocken selbst), Haufen setzen sich */
function zuschneien(k, t) { if (k.jahr !== "winter" || k.wach === undefined || t - k.wach < 12000) return; const f = Math.min(1500, t - (k.zu || t)) / VOLL; k.zu = t; let d = 0; for (let i = 0; i < k.n; i++) { const z = k.soll[i], a = k.h[i] < z ? Math.min(z - k.h[i], z * f) : Math.max(z - k.h[i], -z * f * 3); k.h[i] += a; d = Math.max(d, Math.abs(z - k.h[i])); } k.alt = true; if (d < .05) k.wach = undefined; }

/* ---------- Alles Stehende in einem Bild ----------
   Himmel, Gestirne, Wolken, Land und Körnung sind bildschirmgroße, durchsichtige Ebenen. Solange sich darüber etwas bewegt, mischt der Browser sie alle in jedem Bild neu, auf einem Laptop mit
   feinem Bildschirm sind das über 30 Millionen Punkte. Deshalb liegen sie, sobald alles eingeblendet ist, zusammen in einer undurchsichtigen Leinwand (.sz-bo, Klasse „flach“), die Ebenen selbst sind verborgen.
   Nur wo Wasser unter dem Land läuft, liegt der untere Streifen vom Land als eigene kleine Leinwand darüber (.sz-vo). Die Wolken ziehen etwa einen halben Punkt in der Sekunde, so oft wird das Bild erneuert. Am Handy (held) bleibt es bei Ebenen */
let bo = null, bx = null, vo = null, boAb = 0, korn = null; let boVon = null; const ZUG = 240000;
const wolkenlage = () => { const u = (performance.now() - versatz) / ZUG % 2, e = bewegt() ? .5 - .5 * Math.cos(Math.PI * u) : .5; return (-.03 + .06 * e) * breit * 1.12; };
/* dieselbe Körnung wie .sz-korn in szene.css */
function kornMuster() {
  if (korn) return korn.muster; const k = korn = { muster: null, q: dpr }, i = new Image(); i.onload = () => { const n = Math.round(200 * dpr), c = leinwand(n, n); c.getContext("2d").drawImage(i, 0, 0, n, n); k.muster = bx.createPattern(c, "repeat"); flachLegen(); };
  i.src = getComputedStyle($(".sz-korn", el)).backgroundImage.slice(5, -2).replaceAll('\\"', '"'); return null;
}
/* Milchglas ohne Arbeit: Echte Unschärfe (backdrop-filter) rechnet der Browser bei jedem neuen Bild noch einmal, obwohl sich dahinter fast nichts ändert. Steht alles in einer Leinwand, wird die Landschaft einmal klein verwischt
   und liegt als Bild in Suche, Leiste und Widgets (Klasse „sz-eis“), alle 15 Sekunden frisch. Nur am Computer und nur, wenn die Seite nicht scrollt. Küste und Schilf bewegen sich zu stark, dort bleibt es beim echten Glas */
const GLAS = ".stw,.st-such,.st-anpassen:not(.an),.st-dock,.st-akt,.st-wk a"; let eis = null, eisNr = 0;
const eisWeg = () => { eisNr++; document.body.classList.remove("sz-eis"); if (eis?.url) URL.revokeObjectURL(eis.url); eis = null; };
const eisLage = () => { for (const g of $$(GLAS)) { const r = g.getBoundingClientRect(); if (!r.width) continue; for (const [n, w] of [["--eis-x", r.left + g.clientLeft], ["--eis-y", r.top + g.clientTop]]) if (g.style.getPropertyValue(n) !== -w + "px") g.style.setProperty(n, -w + "px"); } };
async function glasBild(neu) {
  if (!st || st.meer || st.schilf || !("filter" in CanvasRenderingContext2D.prototype) || document.documentElement.scrollHeight > innerHeight + 1) return eisWeg(); if (eis && !neu && performance.now() - eis.t < 15000) return eisLage();
  if (!$$(GLAS).some(g => g.offsetWidth)) return; const nr = ++eisNr, q = .25, k = getComputedStyle(document.body), zahl = n => parseFloat(k.getPropertyValue(n)), staerke = zahl("--g-blur") * (zahl("--hg-blur") || 1), satt = zahl("--g-sat") || 1; if (!(staerke > 2)) return eisWeg();
  const roh = leinwand(breit * q, sicht * q), x = roh.getContext("2d"); x.scale(q, q); x.imageSmoothingQuality = "high"; x.drawImage(bo, 0, 0, breit, hoch); const lege = c => c?.width && c.isConnected && x.drawImage(c, c.offsetLeft, c.offsetTop, c.offsetWidth, c.offsetHeight), ws = $(".sz-ws", el);
  if (ws) { SzTal.male(performance.now() - versatz); lege(ws); } lege(vo); lege($(".sz-pf", el));
  /* erst etwas größer darunter, sonst wird der Rand beim Verwischen durchsichtig */
  const c = leinwand(roh.width, roh.height), y = c.getContext("2d"), r = Math.ceil(staerke * q * 3); y.filter = `blur(${staerke * q}px) saturate(${satt})`; y.drawImage(roh, -r, -r, c.width + 2 * r, c.height + 2 * r); y.drawImage(roh, 0, 0);
  const b = await new Promise(f => c.toBlob(f)); if (!b || nr !== eisNr) return; const url = URL.createObjectURL(b), i = new Image(); i.src = url; await i.decode().catch(() => { }); if (nr !== eisNr || !st) return URL.revokeObjectURL(url);
  const alt = eis?.url, s = document.body.style; eis = { url, t: performance.now() }; eisLage(); s.setProperty("--eis", `url("${url}")`); s.setProperty("--eis-b", `${breit}px ${sicht}px`); document.body.classList.add("sz-eis"); if (alt) setTimeout(() => URL.revokeObjectURL(alt), 1000);
}
function flachLegen() {
  const an = el && st && bereit && !st.bunt && !st.held && !st.schlicht && el.classList.contains("da") && el.classList.contains("fertig"); if (!an) { el?.classList.remove("flach"); eisWeg(); return; } const frischesLand = boVon !== la;
  if (!bo) { bo = document.createElement("canvas"); bo.className = "sz-bo"; bx = bo.getContext("2d", { alpha: false }); el.prepend(bo); vo = document.createElement("canvas"); vo.className = "sz-vo"; } if (korn && korn.q !== dpr) korn = null;
  const fu = $$(".sz-fu", el), w = $(".sz-ws,.sz-me", el) || fu[1], y = w ? klemm(Math.floor((parseFloat(w.style.top) || 0) * dpr) / dpr, 0, hoch) : hoch, wx = wolkenlage(), K = kornMuster(); masse(bo, breit * dpr, hoch * dpr); boAb = performance.now();
  wo.style.transform = `translateX(${wx}px)`; bx.setTransform(dpr, 0, 0, dpr, 0, 0); bx.drawImage(hi, 0, 0, breit, hoch); bx.drawImage(ge, 0, 0, breit, hoch); bx.drawImage(wo, -.04 * breit + wx, 0, breit * 1.12, hoch * .8); if (fu[0]) bx.drawImage(fu[0], 0, 0, breit, hoch);
  if (y > 0) bx.drawImage(la, 0, 0, la.width, y * dpr, 0, 0, breit, y); if (K) { bx.setTransform(1, 0, 0, 1, 0, 0); bx.globalAlpha = .05; bx.globalCompositeOperation = "overlay"; bx.fillStyle = K; bx.fillRect(0, 0, bo.width, bo.height); bx.globalAlpha = 1; bx.globalCompositeOperation = "source-over"; }
  if (y >= hoch) vo.remove(); else if (boVon !== la || !vo.isConnected) { masse(vo, la.width, la.height - y * dpr); vo.style.cssText = `top:${y}px;height:${hoch - y}px`; const x = vo.getContext("2d"); x.globalCompositeOperation = "copy"; x.drawImage(la, 0, -y * dpr); la.after(vo); } boVon = la; el.classList.add("flach"); glasBild(frischesLand);
}
/* Schafft der Rechner es trotzdem nicht: erst ohne Milchglas (wie auf dem Tablet), dann gleichmäßig 30 statt ungleichmäßig 40 Bilder in der Sekunde. Gezählt wird erst, wenn alles steht, und nur, wenn es zweimal nacheinander zu langsam ist */
let stufe = 0; const tempo = { n: 0, s: 0, zu: 0, t: 0 };
function messen(t) {
  const d = t - tempo.t; tempo.t = t; if (stufe > 1 || !el.classList.contains("fertig") || d > 250 || d <= 0) return; tempo.s += d; if (++tempo.n < 90) return;
  tempo.zu = tempo.s / tempo.n > 24 ? tempo.zu + 1 : 0; tempo.n = tempo.s = 0; if (tempo.zu > 1) { tempo.zu = 0; stufe = eis ? 2 : stufe + 1; document.body.classList.add("sz-sparsam"); }
}

/* ---------- Bild für Bild ---------- */
const winde = t => Math.sin(t / 6200) * 11 + Math.sin(t / 2700) * 4; let neuschnee = 0, nk = 0, lauf = 0, reih = 0, vorher = 0, frisch = true;
/* Was in der Landschaft lebt, in Seitenkoordinaten */
function landschaft(c, dt, t, B) {
  if (tief) c.clearRect(0, 0, breit, tief); c.save();
  /* Sterne funkeln, das Licht glitzert auf dem Wasser */
  if (bereit && st.jahr && st.zeit && !st.dunkel && !st.trocken && !st.meer && !st.schilf && !(st.tal && window.SzTal?.da(st))) glitzer(c, t);   // das gerechnete Wasser glitzert selbst
  if (B) for (const [x, y, r, p] of st.funkel || []) { const a = Math.max(0, Math.sin(t / 900 + p)) ** 3 * .8 * st.nacht; if (a > .05) { c.globalAlpha = a; c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, r * 1.35, 0, 7); c.fill(); } } c.globalAlpha = 1;
  if (bereit) { if (st.meer) SzKueste.bild(c, t, st, B); if (st.wald) SzWald.bild(c, t, st, B); if (st.fluss) SzFluss.bild(t, B); if (st.schilf) SzSchilf.bild(c, t, st, B); if (st.alpen) SzAlpen.bild(c, t, st, B); if (st.tal && !st.wiese) window.SzTal?.bild(t, B); window.SzPflanzen?.bild(c, dt, t, st, B); window.SzTiere?.bild(c, dt, t, st, B); window.SzVoegel?.bild(c, dt, t, st, B); if (st.schilf) SzSchilf.zeichne(); window.SzFeste?.bild(c, dt, t, st, B); } c.restore();
}
/* Wie oft? 60-mal je Sekunde nur, wenn man es sieht: Ein Vogel fliegt, ein Tier läuft, Schnee rutscht, der Zeiger wischt hinein, ein Fest oder schnelles Wasser läuft. Sonst reichen 30, das halbiert alles, auch das Mischen im Browser */
let flottBis = 0; const lageAlt = new WeakMap();
function flott(t) {
  for (const L of [window.SzVoegel?.sicht(), window.SzTiere?.sicht()]) for (const s of L || []) { const x = s.z?.x ?? (s.x0 + s.x1) / 2, y = s.z?.y ?? (s.y0 + s.y1) / 2, a = lageAlt.get(s.m); if (!a) { lageAlt.set(s.m, { x, y, t }); continue; } const d = t - a.t; if (d > 0 && d < 200 && Math.hypot(x - a.x, y - a.y) > .07 * d) flottBis = t + 600; a.x = x; a.y = y; a.t = t; }
  if (st.feste.some(f => f !== "silvester") || zeiger && t - zeiger.t < 600 || window.SzTal?.schnell() || window.SzFluss?.schnell() || teilchen.some(p => p.frei) || kappen.some(k => t - k.wach < 1500)) flottBis = t + 200;
}
function bild(t) {
  t -= versatz; lauf = 0; if (!st || document.hidden) return; messen(t); if (t - vorher < (stufe > 1 || t > flottBis ? 26 : 13)) return start(true); bilder++; if (boAb && bewegt() && !dran && performance.now() - boAb > (stufe ? 5000 : 1200) && el.classList.contains("flach")) flachLegen(); const dt = Math.min(.05, (t - vorher) / 1000 || .016); vorher = t; const c = cx;
  c.clearRect(0, 0, breit, sicht); const soll = wieViele(), wi = winde(t), faelle = teilchen.filter(p => !p.frei).length;
  if (faelle < soll) for (let i = faelle; i < soll; i++) teilchen.push(neu(!frisch)); if (soll) frisch = false;
  const B = bewegt();
  if (!tief || scrollY < tief) landschaft(tief ? tx : c, dt, t, B);
  const orte = kappen.map(k => { const b = k.c.getBoundingClientRect(); return { k, l: b.left, o: b.top + Y0, r: b.right }; }), hellerTag = st.dunkelheit < .3, boden = sicht + (st.jahr ? 4 : 20), fl = flocke();
  if (zeiger) { for (const o of orte) schieben(o, zeiger, t); zeiger.ax = zeiger.x; zeiger.ay = zeiger.y; }
  for (const o of orte) if (o.k.jahr === "winter" && t - o.k.wach < 260) rutschen(o, t);
  if (kappen.length && t - neuschnee > 600 / kappen.length) { neuschnee = t; zuschneien(kappen[++nk % kappen.length], t); }
  teilchen = teilchen.filter(p => {
    if (p.art === "wurm") { p.p += dt; p.q += dt * .7; p.x += Math.cos(p.q * 1.3) * p.v * dt; p.y += Math.sin(p.p) * p.v * dt; const a = Math.max(0, Math.sin(p.p * 1.2)) ** 2; if (a > .02) { const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, 9); g.addColorStop(0, `rgba(248,246,180,${a * .95})`); g.addColorStop(.16, `rgba(232,240,140,${a * .5})`); g.addColorStop(1, "rgba(220,240,130,0)"); c.fillStyle = g; c.fillRect(p.x - 9, p.y - 9, 18, 18); } return st.jahr === "sommer" && st.nacht > .3; }
    if (st.fluss && !p.frei && !p.schwer && p.y + (st.held ? scrollY : 0) > st.wl) return false;   // unter der Wasserlinie fällt nichts mehr
    if (p.schwer) p.vy += p.schwer * dt; const y0 = p.y, sn = p.art === "schnee";
    p.p = (p.p || 0) + dt * 1.500; p.x += (p.vx + (p.schwer ? 0 : wi * (sn ? .5 + Math.min(4, p.g) * .2 : 1.1) + Math.sin(p.p) * (sn ? 7 : 20))) * dt; p.y += p.vy * dt * (sn || p.schwer ? 1 : .8 + .4 * Math.cos(p.p)); if (p.dr) p.r += p.dr * dt;
    if (!p.frei && !p.nah) for (const o of orte) if (p.x > o.l && p.x < o.r && p.y >= o.o - 12 && y0 < o.o + 6) { const i = klemm(Math.round((p.x - o.l) / 2), 0, o.k.n - 1), top = o.o + o.k.rand[i] - (o.k.h[i] || 0);
      if (o.k.rand[i] < o.k.r * .42 && y0 <= top + 1 && p.y >= top - 1) { if (t - o.k.wach < 1500) break;
        if (sn && o.k.jahr === "winter") { for (let j = -8; j <= 8; j++) { const q = i + j; if (q >= 0 && q < o.k.n) o.k.h[q] = Math.max(o.k.h[q], Math.min(o.k.grenze[q], o.k.h[q] + p.g * .36 * Math.exp(-j * j / 18))); } o.k.alt = true; return false; }
        if ((p.art === "laub" || p.art === "bluete") && o.k.liegt.length < 1 && Math.random() < .5) { o.k.liegt.push({ ...leg(p.x - o.l), f: p.f }); o.k.alt = true; return false; } } }
    if (p.rest !== undefined && (p.rest -= dt) <= 0) return false;
    if (p.y > boden || p.x < -60 || p.x > breit + 60) return false;
    if (faelle > soll * 1.5 && !p.frei && p.y < 0) return false;
    if (sn) { const g = p.g * 1.5; c.globalAlpha = p.o * (hellerTag ? 1 : .8) * (p.rest === undefined ? 1 : klemm(p.rest * 2.5)); if (hellerTag && !p.nah && p.rest === undefined) { c.globalAlpha = p.o * .22; c.fillStyle = "#5f7ea8"; c.beginPath(); c.arc(p.x, p.y + .8, p.g * 1.05, 0, 7); c.fill(); c.globalAlpha = p.o; } c.drawImage(fl, p.x - g, p.y - g, g * 2, g * 2); }
    else { c.globalAlpha = st.dunkelheit > .5 ? .6 : .94; c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(p.s, p.s * (.3 + .7 * Math.abs(Math.cos(p.p * .9)))); form(c, p); c.restore(); }
    c.globalAlpha = 1; return true;
  });
  for (let i = 0, n = 0; i < kappen.length; i++) { const k = kappen[(i + reih) % kappen.length]; if (k.alt && (k.neu || n++ < 1)) { maleKappe(k); k.neu = false; } } reih++; flott(t); if (B || kappen.some(k => k.alt)) start();
}
let gl; function glitzer(c, t) {
  const { g, h, wl } = st, D = hoch - wl, kraft = g.sonne ? klemm(.25 * h.tag + h.tief) * weich(-5, 1, h.H) : .55 * hell(st.d) * h.nacht; if (kraft < .04) return; gl ||= Array.from({ length: 90 }, () => [Math.random(), Math.random(), Math.random() * 6]); const f = g.sonne ? css(mix(h.schein, [255, 255, 255], .45)) : "#dfe8ff";
  c.fillStyle = f; for (const [a, b, p] of gl) { const y = b ** 1.4, s = Math.max(0, Math.sin((bewegt() ? t / 700 : 1) * (1 + a) + p)) ** 4; if (s < .05) continue; const w = 34 * st.s * (1 + y * 2.4), x = g.x + (a - .5) * 2 * w * (.3 + Math.abs(a - .5)); if (st.ufer(x) < wl + y * D + 4) continue; c.globalAlpha = s * kraft * .75; c.beginPath(); c.ellipse(x, wl + 2 + y * D, (2 + y * 9) * st.s, (.5 + y * .9) * st.s, 0, 0, 7); c.fill(); } c.globalAlpha = 1;
}
/* Heranzoomen (js/nah.js): Die Szene dahinter steht still. Danach geht es genau dort weiter: Ihre Uhr überspringt die Pause, damit kein Vogel inzwischen woanders ist */
let pause = false, ab = 0, versatz = 0; const ruht = an => { if (an === pause) return; pause = an; if (an) { ab = performance.now(); cancelAnimationFrame(lauf); lauf = 0; } else { versatz += performance.now() - ab; if (st) start(); } };
/* Solange beim Laden noch das Schemen steht (sz-wartet), läuft keine Bewegung: Jedes Bild wäre unsichtbar und nähme dem Zeichnen der Landschaft am Handy die meiste Zeit.
   Einzelne Bilder für die Tiere bestellt oeffne() */
const verdeckt = () => document.body.classList.contains("sz-wartet");
const start = einzeln => { if (!lauf && !st?.bunt && !document.hidden && !pause && (einzeln === true || !verdeckt())) lauf = requestAnimationFrame(bild); };
document.addEventListener("visibilitychange", () => { if (!document.hidden) zeichne(); });

/* ---------- Überfahren, Antippen ---------- */
const setze = e => { if (!kappen.length || !bewegt()) return; if (zeiger) { zeiger.x = e.clientX; zeiger.y = e.clientY; } else zeiger = { x: e.clientX, y: e.clientY, ax: e.clientX, ay: e.clientY, finger: e.pointerType !== "mouse" }; zeiger.t = performance.now() - versatz; flottBis = zeiger.t + 600; };
document.addEventListener("pointermove", setze, { passive: true });
for (const n of ["pointerup", "pointercancel"]) document.addEventListener(n, e => { if (e.pointerType !== "mouse") zeiger = null; });
document.documentElement.addEventListener("pointerleave", () => { zeiger = null; });
document.addEventListener("pointerdown", e => {
  if (!st || st.bunt) return; if (e.pointerType !== "mouse") { zeiger = null; setze(e); }
  if (e.target.closest?.("a,button,.stw,.st-such,.overlay,.hg-panel,.st-schub,#kopf,input,label,.sz-fest")) return; const x = e.clientX, y = e.clientY + (st.held ? scrollY : 0);
  if (st.wagen && st.nacht > .3 && Math.hypot(x - st.wagen.x, y - st.wagen.y) < st.wagen.r) { wagenAn ^= 1; gestirne(); flachLegen(); return; }
  window.SzPflanzen?.klick(x, y);
});
let r2; addEventListener("resize", () => { clearTimeout(r2); r2 = setTimeout(() => { if (!st) return; const [b, h] = masseSeite(); if (b !== breit || h !== sicht) zeichne(); }, 120); });
/* Alles neu zu malen kostet einen Ruck. Steht die Sonne hoch oder tief unter dem Horizont, ändert sich das Licht kaum, dann reicht es alle fünf Minuten */
let minute = 0; setInterval(() => { if (!document.hidden && !uhr && (!st?.h || Math.abs(st.h.H) < 12 || ++minute % 5 === 0)) zeichne(); }, 60000);
/* Seite hat neue Teile (Widgets, „Weiterarbeiten“): Schnee, Zeichen und Schriftfarbe nachziehen */
function nachziehen() { if (!st) return; if (st.held && held() !== st.held) return zeichne(); if (st.bunt) { ton(); rand(); window.SzFeste?.zeichne(st); return; } ebene(); ton(); rand(); window.SzFeste?.zeichne(st); kappenBauen(); start(); }
const leeren = () => { sichern(); teilchen = []; frisch = true; kappen.forEach(k => k.c.remove()); kappen = []; };
function an() { const dk = document.documentElement.classList.contains("gs-dunkel"); if (!aktiv || dk !== dunkel) leeren(); aktiv = true;
  /* Kurz weg gewesen: Die Landschaft ist noch gemalt und steht sofort da, sonst blendet sie ein */
  if (el && !(gemalt && Date.now() - gemalt.t < 6e5 && gemalt.breit === innerWidth && gemalt.dunkel === dk && gemalt.stand === JSON.stringify(E))) { el.classList.remove("da", "flach"); eisWeg(); }
  zeichne(); }
function aus() { if (!aktiv) return; aktiv = false; eisWeg(); st = null; dran = null; gemalt = bereit ? { t: Date.now(), breit, sicht, dunkel, stand: JSON.stringify(E) } : null; bereit = false; leeren(); el?.remove(); SzGrund.randWeg(); window.SzBunt?.ruhe(); document.documentElement.style.backgroundColor = ""; window.SzFeste?.weg(); window.SzRaketen?.weg(); window.SzVoegel?.weg(); window.SzTiere?.weg(); window.SzKueste?.weg(); window.SzWald?.weg(); window.SzSchilf?.weg(); window.SzTal?.weg(); document.body.classList.remove(...KLASSEN, "sz-ruhe", "sz-wartet"); runde++; }
/* Oberkante eines Elements samt Schnee, für Vögel, die darauf landen (0 = Kante, negativ = darüber) */
const kante = (e, x) => { const k = kappen.find(k => k.el === e); if (!k) return 0; const i = klemm(Math.round(x / 2), 0, k.n - 1); return k.rand[i] - (k.jahr === "winter" ? k.h[i] * .8 : 0); };
SzGrund.geladen();
/* Schneedecke eines Elements für das Heranzoomen: Höhe je 2 px, geglättet wie gezeichnet */
const decke = e => { const k = kappen.find(k => k.el === e); if (!k || k.jahr !== "winter") return null; const h = i => k.h[klemm(i, 0, k.n - 1)]; return { h: k.h.map((_, i) => (h(i - 2) + 3 * h(i - 1) + 4 * h(i) + 3 * h(i + 1) + h(i + 2)) / 12), ton: schneeTon() }; };
return { E, viel, land: () => la, decke, ruht, versatz: () => versatz, ebenen: () => ebenen, rausch, fbm, kante, rege: () => { if (st) { start(); vorholen(); } }, an, aus, fallen, ORTE, ortAm, schnee: () => kappen.map(k => [...k.h]),  nachziehen, leeren, zeichne, zustand, sonne, stelle: d => { uhr = d; }, jetzt, wuerfel, mix, css, rgb, klemm, weich, leinwand, fichte, form, teilchen: l => teilchen.push(...l), bewegt, FARBEN, JAHR, himmelBei };
})();
if (window.StartVorab?.lebendig()) window.Landschaft?.holen();   // die Seite startet mit der lebendigen Landschaft: ihre Dateien sofort
