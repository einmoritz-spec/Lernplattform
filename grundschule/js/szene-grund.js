/* Lebendige Startseite, Grundlage: Farben, Sonnenstand, Licht, Lage der Landschaft, Himmel und die ersten Flächen.
   Läuft schon im Kopf der Seite (index.html), damit die Startseite sofort in der richtigen Farbe und Helligkeit steht (js/start-vorab.js).
   js/szene.js baut darauf auf und blendet die gezeichnete Landschaft über die Flächen. */
/* Wo die großen Bilder der Startseite liegen (bilder/voegel, tiere, wald, pflanzen und neue Landschaften): online in der Schwesterseite „Lernplattform-Dateien“,
   dort im Ordner docs/, weil eine GitHub-Seite höchstens 1 GB groß sein darf. Gleicher Server, gleiche Herkunft. Lokal und in der Windows-App wie bisher neben der App
   (Verknüpfungen: tools/bilder_verknuepfen.py). Neue Stellen immer BILDORT + "bilder/…" schreiben. Dieselbe Regel steht in gemeinsam/offline.js. */
window.BILDORT ??= /\.github\.io$/.test(location.hostname) ? "/Lernplattform-Dateien/grundschule/" : "";
window.SzGrund = (() => {
"use strict";
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
/* ---------- Zahlen, Rauschen, Farben ---------- */
const wuerfel = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const klemm = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, weich = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const TAB = (() => { const w = wuerfel(77), t = new Float32Array(65536); for (let i = 0; i < 65536; i++) t[i] = w(); return t; })();
function rausch(x, y) {
  const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), i0 = ((X & 255) + 1) * 73, i1 = ((X + 1 & 255) + 1) * 73, j0 = (Y & 255) * 287, j1 = (Y + 1 & 255) * 287;
  const p = TAB[i0 + j0 & 65535], q = TAB[i1 + j0 & 65535], r = TAB[i0 + j1 & 65535], s = TAB[i1 + j1 & 65535]; return p + (q - p) * u + (r - p) * v + (p - q - r + s) * u * v;
}
const fbm = (x, y, n = 5) => { let s = 0, a = .5; for (let i = 0; i < n; i++) { s += a * rausch(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.2; a *= .5; } return s; };
const grat = (x, y, n = 5) => { let s = 0, a = .5; for (let i = 0; i < n; i++) { s += a * (1 - Math.abs(2 * rausch(x, y) - 1)); x = x * 2.07 + 7.7; y = y * 2.07 + 3.1; a *= .5; } return s; };
const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), css = (c, a) => { const s = c.map(v => Math.round(klemm(v, 0, 255))).join(","); return a === undefined ? `rgb(${s})` : `rgba(${s},${a})`; };
const lum = c => { const f = x => { x /= 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
const leinwand = (b, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(b)); c.height = Math.max(1, Math.round(h)); return c; };

/* ---------- Sonne (Mitte Deutschlands, 51° Nord, 10° Ost) ---------- */
const RAD = Math.PI / 180;
function sonne(d) {
  const tag = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5);
  const neig = -23.44 * Math.cos(RAD * 360 / 365 * (tag + 10)) * RAD, b = RAD * 360 / 365 * (tag - 81), phi = 51 * RAD;
  const mittag = 12 - d.getTimezoneOffset() / 60 - 10 / 15 - (9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b)) / 60;
  const halb = Math.acos((Math.sin(-.83 * RAD) - Math.sin(phi) * Math.sin(neig)) / (Math.cos(phi) * Math.cos(neig))) / RAD / 15;
  const h = d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
  const hoehe = x => Math.asin(Math.sin(phi) * Math.sin(neig) + Math.cos(phi) * Math.cos(neig) * Math.cos((x - mittag) * 15 * RAD)) / RAD;
  return { h, mittag, auf: mittag - halb, unter: mittag + halb, hoehe: hoehe(h), max: hoehe(mittag) };
}
const JAHR = ["winter", "winter", "fruehling", "fruehling", "fruehling", "sommer", "sommer", "sommer", "herbst", "herbst", "herbst", "winter"];

/* In den Bergen an der Baumgrenze liegt bis April Schnee, der Frühling ist kurz, im September beginnt der Herbst */
const bergJahr = d => { const m = d.getMonth() + 1; return m < 5 || m > 10 ? "winter" : m === 5 || m === 6 && d.getDate() < 15 ? "fruehling" : m < 9 ? "sommer" : "herbst"; };

/* Landschaften. Neue Landschaft: hier eintragen, dann erscheint sie in den Einstellungen und wird mit ausgelost. da: Datei geladen? */
/* Solange die Dateien der Landschaften noch nicht geholt sind (js/nachher.js), zählen alle als vorhanden: Die stehenden Stile brauchen sie gar nicht */
const gibt = n => vorab || !!window[n] || window.Landschaft?.da === false;
const ORTE = [{ id: "see", n: "See" }, { id: "wiese", n: "Wiese" }, { id: "kueste", n: "Meer", da: () => gibt("SzKueste") }, { id: "wald", n: "Wald", da: () => gibt("SzWald") }, { id: "fluss", n: "Fluss", da: () => gibt("SzFluss") }, { id: "schilf", n: "Schilf", da: () => gibt("SzSchilf") }, { id: "alpen", n: "Berge", da: () => gibt("SzAlpen") }];
/* Ohne feste Wahl lost das Datum die Landschaft aus: neu laden ändert nichts, dieselbe darf auch mehrere Tage bleiben */
const ortAm = d => { const L = ORTE.filter(o => !o.da || o.da()); let h = Math.imul(Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), 0x9E3779B1); h = Math.imul(h ^ h >>> 15, 0x85EBCA6B); h = Math.imul(h ^ h >>> 13, 0xC2B2AE35); return L[((h ^ h >>> 16) >>> 0) % L.length].id; };

/* ---------- Licht: Höhe der Sonne → [oben, Mitte, Horizont, Schein um die Sonne, Licht auf dem Land] ---------- */
const NACHT = ["#060b1e", "#0d1836", "#22365f", "#2c4170", [.13, .18, .33]], TAG = ["#9cc3e6", "#cfe2f1", "#f1f1ec", "#fffaf0", [1, 1, 1]];
const MORGEN = [[-15, ...NACHT], [-9, "#0f1a40", "#2b3a72", "#7f6f98", "#a98699", [.21, .25, .42]], [-4, "#4d6aa6", "#a6a5cb", "#f3b9a8", "#ffc0a0", [.46, .44, .56]], [.5, "#86aad6", "#dccfd8", "#ffd0a2", "#ffd49a", [.82, .70, .64]], [6, "#97bee4", "#d8e2ea", "#fbe9cf", "#fff0cf", [1, .93, .85]], [14, ...TAG]];
const ABEND = [[-15, ...NACHT], [-9, "#0d1638", "#2a2f66", "#7d5578", "#a86a70", [.19, .20, .37]], [-4, "#2f3f7c", "#8b6b98", "#f0896a", "#ff9a62", [.40, .34, .44]], [.5, "#6f8fc4", "#dcaeb4", "#ffad70", "#ffb866", [.84, .60, .48]], [6, "#92b8df", "#e9dcd6", "#ffdaa2", "#ffe2a4", [1, .88, .74]], [14, ...TAG]];
const HAUCH = { fruehling: ["#a4cbe8", "#d6e8ee", "#f3f4e8"], sommer: ["#83b8e8", "#c3def3", "#f3f1e6"], herbst: ["#79aee2", "#bcdaf0", "#fbeccd"], winter: ["#adc3da", "#d5e0eb", "#eef0f3"] };
function licht(d, jahr) {
  const s = sonne(d), reihe = s.h < s.mittag ? MORGEN : ABEND, f = Math.min(1, s.max * .8 / 14), H = s.hoehe > 0 ? s.hoehe / f : s.hoehe;   // im Winter steigt die Sonne nur 15°
  let i = 0; while (i < reihe.length - 2 && H > reihe[i + 1][0]) i++;
  const a = reihe[i], b = reihe[i + 1], t = klemm((H - a[0]) / (b[0] - a[0]));
  let farben = [1, 2, 3].map(k => mix(rgb(a[k]), rgb(b[k]), t)); const schein = mix(rgb(a[4]), rgb(b[4]), t), l = mix(a[5], b[5], t), tag = klemm((H - 1) / 11);
  if (jahr) farben = farben.map((c, k) => mix(c, rgb(HAUCH[jahr][k]), tag * .9));
  return { ...s, farben, schein, licht: l, tag, nacht: klemm((-H - 3) / 8), tief: Math.exp(-((H - 0) ** 2) / 40), H };
}

/* ---------- Aufbau ---------- */
let vorab = true, breit = 0, hoch = 0, sicht = 0, dunkel = false, E, st = null, el, hi, ge, wo, la, ti, le, fl;
function baue() {
  if (el) return { el, ge, wo, la, ti, le };
  el = document.createElement("div"); el.id = "szHimmel"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<canvas class="sz-hi"></canvas><canvas class="sz-fl"></canvas><canvas class="sz-ge"></canvas><canvas class="sz-wo"></canvas><canvas class="sz-la"></canvas><div class="sz-aus"></div><div class="sz-korn"></div><canvas class="sz-ti"></canvas><canvas class="sz-le"></canvas>`;
  [hi, fl, ge, wo, la, ti, le] = $$("canvas", el); return { el, ge, wo, la, ti, le };
}
const masse = (c, b, h) => { b = Math.round(b); h = Math.round(h); if (c.width !== b || c.height !== h) { c.width = b; c.height = h; return true; } };

/* Am Handy zählt die Höhe ohne Adressleiste, sonst würde beim Scrollen ständig neu gezeichnet */
const fern = matchMedia("(pointer:coarse)");
let knapp = 0; const masseSeite = () => { le.style.height = "100svh"; knapp = le.offsetHeight || innerHeight; le.style.height = fern.matches ? "100lvh" : "100vh"; return [innerWidth, Math.round(le.offsetHeight) || innerHeight]; };
/* Handy: Die Landschaft steht als Bild oben auf der Seite, scrollt mit und läuft unter dem See in eine ruhige Fläche aus.
   Suche, Fächer und Karten liegen auf dieser Fläche. held = Höhe der Wasserlinie */
const kurz = () => { const w = $("#stWeiter"); if (w && !w.hidden) return true; try { return !!JSON.parse(localStorage.getItem("gsp.start"))?.reihe && (JSON.parse(localStorage.getItem("gsp.zuletzt")) || []).length > 0; } catch { return false; } };
/* Solange die Startseite noch nicht steht, zählt, ob Widgets gewählt sind */
const ohneWidgets = () => { if ($(".st-seite")) return !!$(".st-ohne"); try { return !JSON.parse(localStorage.getItem("gsp.start"))?.w?.length; } catch { return true; } };
/* Im Advent stehen Kerzen auf der Pille (szene-feste.js), sie brauchen Platz */
let kerzen = 0;
/* Ohne Widgets reicht das Bild so weit hinunter, dass die Fächer (zwei Reihen 338 px, jede weitere 104 px) knapp über der Pille (64 px) enden, gerechnet ohne den Platz der Adressleiste (knapp).
   Ohne Namen unter den Fächern (E.namen) ist jede Reihe 21 px niedriger. Bevor die Seite steht, zählt die Zahl der Fächer vom letzten Mal */
const reihen = () => { let n = $$(".st-app").length; if (!n) try { n = +JSON.parse(localStorage.getItem("lernplattform:vorab"))?.faecher; } catch { } return Math.max(2, Math.ceil((n || 7) / 4)); };
const held = () => breit <= 560 ? Math.round(klemm(!ohneWidgets() || kurz() ? sicht * .305 : Math.min(sicht * .5, knapp - 416 - kerzen - 104 * (reihen() - 2) + (E.namen === false ? 21 * reihen() : 0)), 228, 460)) : 0;
/* Rechnet Licht und Lage für die Zeit d aus und stellt Himmel, ruhige Fläche und Schriftfarben hin. ein: Einstellungen (Szene.E), feste: heutige Feste */
function stell(d, ein, feste = []) {
  E = ein; baue(); if (!el.isConnected) document.body.prepend(el); const jahr = E.jahr ? JAHR[d.getMonth()] : null;
  kerzen = feste.includes("advent") || feste.includes("weihnachten") ? 40 : 0; [breit, sicht] = masseSeite(); const H0 = held(); hoch = H0 ? H0 + 118 : sicht;
  dunkel = document.documentElement.classList.contains("gs-dunkel");
  const m = new Date(d); if (!E.zeit) { const s = sonne(d); m.setHours(0, 0, 0, 0); m.setMinutes(s.mittag * 60); }
  const h = licht(m, jahr), handy = breit < 600;
  if (dunkel) { const t = .8 * (1 - h.nacht) + .2 * h.tag, w = h.tief * (1 - h.tag); h.farben = h.farben.map((c, i) => mix(c, mix([[17, 24, 38], [27, 37, 54], [52, 64, 82]][i], [[20, 26, 50], [44, 38, 62], [112, 66, 58]][i], w), klemm(t))); h.schein = mix(h.schein, [96, 104, 116], t); h.licht = h.licht.map((v, i) => Math.min(v, [.30, .33, .40][i])); }
  const s0 = H0 ? H0 / 470 : (handy ? .74 : 1) * klemm(hoch / 900, .6, 1.5), wahl = ORTE.find(o => o.id === E.ort && (!o.da || o.da())), ort = !jahr ? "" : wahl ? wahl.id : feste.includes("ferien") && gibt("SzKueste") ? "kueste" : ortAm(d), meer = ort === "kueste", wiese = ort === "wiese", wald = ort === "wald", fluss = ort === "fluss", schilf = ort === "schilf", alpen = ort === "alpen", hier = alpen ? bergJahr(d) : jahr, K = ort && !meer && !wald && !fluss && !schilf && !alpen ? tal.format(H0) : null, s = K ? breit / K.W : s0;   // tal: Maßstab der Bilder von See und Wiese. alpen: szene-alpen.js, meer: szene-kueste.js, wald: szene-wald.js, schilf: szene-schilf.js
  if (K && H0) hoch = H0 + Math.round((K.H - K.wl) * s);
  st = { d, ort, tal: K, held: H0, sicht, schlicht: !E.zeit && !E.jahr, jahr: hier, feste, h, breit, hoch, handy, dunkel, s, meer, wiese, wald, fluss, schilf, alpen, trocken: wiese || wald || fluss || alpen, mondhell: hell(d), wl: H0 ? H0 - (meer ? 44 : wald ? 26 : fluss ? 40 : schilf ? 62 : alpen ? 34 : 0) : Math.round(hoch * (meer ? .785 : wald || fluss || alpen ? .80 : schilf ? .757 : wiese ? .835 : handy ? .885 : .875)), zeit: E.zeit, nacht: E.zeit ? h.nacht : 0, dunkelheit: Math.max(E.zeit ? h.nacht : 0, dunkel ? .8 : 0) };
  if (!jahr) st.wl = hoch * 1.02; else if (K && !H0) st.wl = hoch - Math.round((K.H - K[ort]) * s);
  st.bunt = jahr && window.SzBunt?.an(E) ? SzBunt.wahl(st, E.stil) : null; el.classList.toggle("bunt", !!st.bunt); if (!st.bunt) window.SzBunt?.weg();   // Buntstift, Pixel, Papierschnitt: ein fertiges Bild statt der gerechneten Landschaft (szene-bunt.js)
  st.grund = grundTon(); if (st.schlicht) st.held = 0;
  el.style.height = (st.held ? hoch : sicht) + "px"; el.classList.toggle("held", !!st.held); el.classList.toggle("schlicht", st.schlicht);
  lage(); bahn(); if (!st.schlicht) himmel(); auslauf(); ton(); rand();
  return st;
}
/* See und Wiese sind räumlich gerechnete Bilder (js/szene-tal.js, tools/tal). Jedes Format ist so breit wie das Fenster, der Maßstab st.s ist also Fensterbreite durch W.
   Alles, was lage() nennt, hängt nur an st.s und der Breite, deshalb passt es in jeder Größe genau aufs Bild. H Höhe, see und wiese Wasserlinie oder Horizont, held: Handy */
const tal = { STAND: 2, FORMAT: { breit: { W: 1440, H: 900, see: 788, wiese: 752 }, tablet: { W: 625, H: 900, see: 788, wiese: 752 }, hoch: { W: 430, H: 595, wl: 470, held: true }, flach: { W: 700, H: 660, wl: 470, held: true } },
  format(H0) { const F = this.FORMAT, k = H0 ? (breit * 470 / H0 < 550 ? "hoch" : "flach") : breit < hoch ? "tablet" : "breit"; return { id: k, ...F[k] }; } };
/* Lage von Haus, Hügeln und Ufer, für Landschaft und Feste */
function lage() {
  if (!st.jahr) return; const { wl, s: S } = st, handy = st.tal ? !!st.tal.held : st.handy, B = breit, D = hoch - wl, H = hoch;
  st.haus = () => handy ? .63 : .69; st.huegel = (nr, x) => wl - HUEGEL[nr](x, S, B);
  st.ufer = u => { const q = Math.abs(u / B - .5) * 2; return H - D * (.02 + 1.02 * weich(handy ? .5 : .56, 1.02, q)) - S * 5 * (rausch(u / 70 / S, 4) - .3) * weich(.45, .7, q) + S * 5; };
  /* Oberkante des vorderen Bodens: am See das Ufer, an Wiesentagen der vordere Hang */
  st.boden = !st.wiese ? st.ufer : u => { const q = u / B; return H - D * (st.held ? .55 : .26) - D * (st.held ? .13 : .30) * weich(.55, 1.02, q) - D * (st.held ? .16 : .34) * weich(.32, -.02, q) - S * 6 * (rausch(u / 90 / S, 6) - .5); };
  /* Weidezaun: Köpfe der Pfosten sind Sitzplätze */
  st.sitze = []; if (st.wiese) { const n = handy ? 4 : 6, w = wuerfel(23); for (let i = 0; i < n; i++) { const x = B * (handy ? .67 + .1 * i : .70 + .062 * i), h = S * (handy ? 34 : 50) * (.94 + w() * .12); st.sitze.push({ art: "pfosten", x, y: st.boden(x) - h, h, b: S * (handy ? 3.4 : 4.6), neig: (w() - .5) * .07 }); } }
  if (st.meer) kueste.lage(st); if (st.wald) wald.lage(st); if (st.fluss) fluss.lage(st); if (st.schilf) schilf.lage(st); if (st.alpen) alpen.lage(st);
  /* Feldweg: von der Kirchentür in einem Bogen bis zum unteren Bildrand, nach vorn breiter */
  if (st.wiese) { const x0 = st.haus() * B, y0 = wl + 3 - HUEGEL[3](x0, S, B), q = Math.min(B * (handy ? .30 : .27), (H - y0) * 2); st.weg = y => { const t = klemm((y - y0) / (H - y0)), u = t ** .8; return { x: x0 - q * (weich(.04, .95, u) - .08 * Math.sin(u * Math.PI * 2) * u), b: S * (5 + (handy ? 50 : 74) * t ** 1.2), t }; }; st.weg.von = y0; }
}
/* Ruhige Fläche unter der Landschaft: hell wie Papier oder tief wie der Nachthimmel, dazwischen nichts (Lesbarkeit) */
function grundTon() {
  const h = st.h, F = h.farben; if (st.bunt) return st.bunt.grund; if (dunkel) return mix([24, 27, 33], F[0], .28);
  if (st.zeit && h.H < -3.2) return mix(mix([20, 27, 52], F[0], .4), h.schein, .10 * (1 - h.nacht));
  /* Schilf am Handy: Das Wasser läuft unter den Fächern ruhig weiter, hell genug für dunkle Schrift */
  if (st.schilf && st.jahr) return mix(mix(mix(F[1], F[2], .5), { fruehling: [150, 170, 156], sommer: [142, 166, 150], herbst: [176, 160, 128], winter: [172, 184, 192] }[st.jahr], .42), [249, 248, 245], .34);
  return mix(mix([249, 248, 245], F[2], .22 - .10 * h.tief), h.schein, .10 * h.tief);
}
const gdunkel = () => lum(st.grund) < .3;
/* Landschaft nach unten in die Fläche auslaufen lassen */
function auslauf() {
  const a = $(".sz-aus", el); if (!st.held || st.bunt) { a.style.background = ""; return; }
  const von = st.jahr ? st.held + (st.meer ? 24 : st.schilf ? 46 : 14) : hoch * .5; a.style.background = `linear-gradient(${Array.from({ length: 9 }, (_, i) => `${css(st.grund, +weich(0, 1, i / 8).toFixed(3))} ${Math.round(von + (hoch - 6 - von) * i / 8)}px`).join(",")})`;
}
/* Oberer Rand am Handy: Statusleiste und Kopfzeile in der Farbe, die gerade darunter liegt, ohne Kante */
let kopfFarbe = "";
function rand() {
  const b = document.documentElement; let s = $("#szRand");
  if (!st?.held) { s?.remove(); kopfFarbe = ""; return; }
  if (!s) { s = document.createElement("div"); s.id = "szRand"; s.setAttribute("aria-hidden", "true"); document.body.append(s); }
  const y = Math.max(0, scrollY), m = [0, 0, 0]; for (let i = 0; i < 9; i++) himmelBei(breit * (i + .5) / 9, Math.min(y + 2, st.wl - 1)).forEach((v, k) => m[k] += v / 9);
  const f = mix(m, st.grund, weich(st.wl * .45, st.wl + 10, y)), t = css(f); if (t === kopfFarbe) return; kopfFarbe = t;
  b.style.setProperty("--sz-rand", t); const meta = $('meta[name="theme-color"]'); if (meta) meta.content = "#" + f.map(v => Math.round(klemm(v, 0, 255)).toString(16).padStart(2, "0")).join("");
  document.body.classList.toggle("hg-oben-hell", 1.05 / (lum(f) + .05) < (lum(f) + .05) / .058);
}
/* Startseite verlassen: der Rand liegt über allem und muss mit. st bleibt hier stehen, rand() allein würde ihn also behalten */
const randWeg = () => { $("#szRand")?.remove(); kopfFarbe = ""; };
/* Bahn: Die Sonne geht links auf und rechts unter, der Mond folgt ihr nachts */
function bahn() {
  const h = st.h, tags = h.h > h.auf - .6 && h.h < h.unter + .6; let u;
  if (h.h > h.auf - .6 && h.h < h.unter + .6) u = (h.h - h.auf) / (h.unter - h.auf); else { const n = h.h > 12 ? h.h - h.unter : h.h + 24 - h.unter; u = n / (24 - (h.unter - h.auf)); }
  /* An der Küste geht sie im Meer auf und unter, der Untergang liegt links neben den Dünen */
  const q = Math.min(1.25, Math.abs(2 * u - 1)), oben = hoch * (st.handy ? .1 : .12), unten = st.wl + (st.meer ? 22 * st.s : -62 * st.s);
  st.g = { sonne: tags, x: breit * (st.meer ? .10 + (st.held ? .56 : .60) * u : .03 + .94 * u), y: unten - (unten - oben) * (1 - q ** 3.2), q };
}

/* ---------- Himmel ---------- */
let puffer, HB = 0, HH = 0;
function himmel() {
  HB = st.handy ? 120 : 288; HH = Math.round(HB * hoch / breit); if (masse(hi, HB, HH) || !puffer) puffer = hi.getContext("2d").createImageData(HB, HH);
  if (st.bunt) { for (let y = 0, p = 0; y < HH; y++) { const f = st.bunt.farbe(y / HH); for (let x = 0; x < HB; x++, p += 4) { puffer.data[p] = f[0]; puffer.data[p + 1] = f[1]; puffer.data[p + 2] = f[2]; puffer.data[p + 3] = 255; } } return; }   // nur für die Schriftfarben
  const { farben: [a, b, c], schein: G, tag, tief, nacht } = st.h, D = puffer.data, w = st.wl / hoch * HH, sx = st.g.x / breit * HB, sy = Math.min(st.g.y / hoch * HH, w * 1.02), on = st.zeit && st.g.sonne, sk = 1 / HH;
  const nah = on ? .5 + .4 * tief : 0, weit = on ? .10 * tag + .62 * tief : 0, ms = st.zeit ? nacht ** 2 * (st.dunkel ? .5 : 1) * (1 - .55 * hell(st.d)) : 0, mo = st.zeit && !st.g.sonne ? .16 * hell(st.d) * nacht : 0; let p = 0;
  for (let y = 0; y < HH; y++) {
    const v = klemm(y / w), t = v < .55 ? v / .55 : (v - .55) / .45, e = t * t * (3 - 2 * t) * .5 + t * .5, A = v < .55 ? a : b, B = v < .55 ? b : c, r0 = A[0] + (B[0] - A[0]) * e, g0 = A[1] + (B[1] - A[1]) * e, b0 = A[2] + (B[2] - A[2]) * e, dy = (y - sy) * sk * (1 + .9 * tief);
    for (let x = 0; x < HB; x++) {
      const dx = (x - sx) * sk, r = Math.sqrt(dx * dx * (1 - .45 * tief) + dy * dy), m = Math.min(1, nah * Math.exp(-r * 7.5) + weit * Math.exp(-r * 2.3)), k = mo * Math.exp(-r * 5.5), n = (TAB[(p * 7 + y * 13) & 65535] - .5) * 1.4;
      D[p] = r0 + (G[0] - r0) * m + 130 * k + n; D[p + 1] = g0 + (G[1] - g0) * m + 155 * k + n; D[p + 2] = b0 + (G[2] - b0) * m + 215 * k + n; D[p + 3] = 255; p += 4;
    }
  }
  if (ms > .02) { p = 0; for (let y = 0; y < HH; y++) for (let x = 0; x < HB; x++, p += 4) { const a = x / HH, b = y / HH, q = (b - .62 + a * .42) / .19, f = Math.exp(-q * q) * (1 - weich(.45, .85, b)); if (f < .03) continue; const m = (f - .03) * ms * (.25 + 1.5 * weich(.34, .72, fbm(a * 5 + 3, b * 7, 4))) * (1 - .6 * Math.exp(-(((q + .1) * 4) ** 2)) * weich(.4, .6, fbm(a * 8, b * 8 + 5, 3))); D[p] += 34 * m; D[p + 1] += 36 * m; D[p + 2] += 52 * m; } }
  hi.getContext("2d").putImageData(puffer, 0, 0);
}
const himmelBei = (x, y) => { const i = (klemm(Math.round(y / hoch * HH), 0, HH - 1) * HB + klemm(Math.round(x / breit * HB), 0, HB - 1)) * 4; return [puffer.data[i], puffer.data[i + 1], puffer.data[i + 2]]; };

/* ---------- Mond: echte Phase ---------- */
const mondAlter = d => (((d - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588 + 29.530588) % 29.530588 / 29.530588, hell = d => (1 - Math.cos(mondAlter(d) * 2 * Math.PI)) / 2;

/* ---------- Kleid und Hügel ---------- */
const KLEID = {
  fruehling: { fels: "#93a193", schnee: .42, wald: "#7c9a72", nadel: ["#4c6e54", "#5a7b5c", "#42634d"], laub: ["#a4bf78", "#b8cd8c", "#8fb06c", "#e6d3cf"], boden: "#8fae67", halm: "#7f9c55" },
  sommer: { fels: "#87988f", schnee: 0, wald: "#5f8765", nadel: ["#38594a", "#456853", "#2f4f43"], laub: ["#5f8d53", "#73a061", "#4d7b4b"], boden: "#7a9c58", halm: "#8d9a55" },
  herbst: { fels: "#94948d", schnee: .30, wald: "#a68c62", nadel: ["#3f5a4a", "#4b6652"], laub: ["#dc9630", "#c95a2c", "#ecbc44", "#b04428", "#d87e2e"], boden: "#ab9a50", halm: "#c4a04a" },
  winter: { fels: "#8494a8", schnee: .95, wald: "#a9b9ca", nadel: ["#4f6670", "#5b727c", "#465c67"], laub: null, boden: "#eef3f9", halm: "#b9b3a5" },
};
const HUEGEL = [
  (x, S, B) => B <= 560 ? S * (46 + 74 * Math.exp(-(Math.abs((x / B - .24) / .17) ** 1.5)) + 58 * Math.exp(-(Math.abs((x / B - .86) / .15) ** 1.5)) + 96 * grat(x / S / 210 + 3.3, 1.7, 5) ** 1.6) : S * (128 + 118 * grat(x / S / 330 + 3.3, 1.7, 5) ** 1.5 - 28 * Math.exp(-(((x / B - .47) / .2) ** 2))),
  (x, S, B) => S * (52 + 74 * fbm(x / S / 300 + 8.2, 4.4, 4) + 26 * Math.cos((x / B - .5) * 5.4 + 3.14)),
  (x, S, B) => S * (24 + 44 * fbm(x / S / 220 + 1.4, 9.1, 3) + 22 * Math.abs(x / B - .5)),
  (x, S) => S * (4 + 7 * rausch(x / S / 160 + 5, 2.2)),
];

/* ---------- Küste: Gezeiten, Perspektive, Orte (gezeichnet wird sie in szene-kueste.js) ---------- */
const kueste = (() => {
const TAU = Math.PI * 2;
/* Ebbe und Flut im echten Takt (Mond, 12 Stunden 25 Minuten): 1 = Hochwasser, -1 = Niedrigwasser. Uhrzeit frei gewählt, kein Gezeitenkalender */
const flut = d => Math.cos((d / 36e5 % 12.4206) / 12.4206 * TAU);

/* ---------- Perspektive ---------- */
const P = {};
/* Buchten der Wasserlinie, auch im Shader (szene-kueste.js) */
const bucht = l => 2.2 * Math.sin(l * .021 + 1.1) + .7 * Math.sin(l * .083 + 2.3);
/* ort: feste Punkte an Land, d ab der Hochwasserlinie. boden und linie: d ab der Wasserlinie von jetzt */
function ort(d, l, h = 0) { const q = (d - bucht(l)) * P.w + P.c0, z = (l * P.w - P.v * q) / (1 + P.v * P.v), X = P.v * z + q; return { x: P.xc + X / z * P.f, y: P.wl + (P.h - h) * P.f / z, m: P.f / z, z }; }
const boden = (x, y, c = P.c) => { const t = Math.max(.5, y - P.wl), z = P.h * P.f / t, X = P.h * (x - P.xc) / t, l = (z + P.v * X) / P.w; return { d: (X - P.v * z - c) / P.w + bucht(l), l, z }; };
/* Höhe der Linie d = konstant bei x */
function linie(x, d, c = P.c) { let a = P.wl + 1, b = P.wl + (P.hoch - P.wl) * 6; if (boden(x, a, c).d > d) return a; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; boden(x, m, c).d < d ? a = m : b = m; } return (a + b) / 2; }

/* ---------- Orte: wo Wasser, Strand und Dünen sind, wo man sitzen kann ---------- */
function lage(st) {
  const { handy, held, wl, s: S, breit: B, hoch } = st, D = hoch - wl, f = B * (held ? 1.35 : handy ? 1.3 : .86), h = 3.1, xc = B / 2, xf = B * (held ? .90 : .845), v = (xf - xc) / f, w = Math.sqrt(1 + v * v), tide = flut(+st.d), ebbe = (1 - tide) * (held ? 3 : 3.9);   // so viele Meter ist das Wasser gerade hinter der Hochwasserlinie
  /* unten soll die Wasserlinie bei u0 ankommen, mit der Flut weiter vorn */
  const tu = held ? D * .62 : D, u0 = held ? .10 : .13, c0 = h * (u0 * B - xc) / tu - v * h * f / tu;
  Object.assign(P, { B, hoch, D, S, wl, f, h, xc, xf, v, w, held, handy, c0: c0 + 1.8 * w, c: c0 + (1.8 - ebbe) * w, tide, ebbe });
  st.boden = x => { const u = x / B, li = weich(held ? .27 : .25, held ? -.10 : -.05, u), re = weich(held ? .58 : .60, 1.03, u), wv = S * 5 * (rausch(x / 74 / S, 6) - .5) * Math.max(li, re); return hoch + 12 * S - (held ? D * .62 : 0) * 0 - D * (held ? .66 : .47) * li ** .72 - D * (held ? .98 : .86) * re ** 1.25 + wv; };
  const strand = x => linie(x, 0);
  st.ufer = x => Math.min(strand(x), st.boden(x));
  /* Buhne: alte Pfahlreihe vom Strand ins Meer. Feste Lage, Fuß im Wasser oder Sand */
  const buhne = [], r = wuerfel(37), l0 = held ? 34 : 45; for (let i = 0; i < (handy ? 22 : 32); i++) { const p = ort(5.4 - i * 1.02 + (r() - .5) * .22, l0 + (r() - .5) * .35), hh = (.92 - i * .012 + r() * .26 - (r() < .18 ? .34 : 0)) * p.m, x = p.x, y = p.y; if (x < -20 || y > st.boden(x) - 2) continue; buhne.push({ art: "buhne", x, fuss: y, h: hh, y: y - hh, b: Math.max(1.8, .235 * p.m), neig: (r() - .5) * .07, m: p.m, nass: boden(x, y).d < .3 }); }
  /* Dünenzaun: Pfosten rechts auf der vorderen Düne */
  st.sitze = []; const q = wuerfel(29), n = handy ? 4 : 6; for (let i = 0; i < n; i++) { const x = B * (held ? .70 + .083 * i : .735 + .052 * i), hh = S * (held ? 25 : 40) * (.9 + q() * .2); st.sitze.push({ art: "pfosten", x, y: st.boden(x) - hh, h: hh, b: S * (held ? 2.5 : 3.6), neig: (q() - .5) * .16 }); }
  st.kueste = { flut: tide, strand, /* Hochwasserlinie: dazwischen liegt bei Ebbe das Watt */ hochwasser: x => linie(x, 0, P.c0), linie, buhne, ort, boden, /* Bildpunkte je Meter bei Höhe y */ meter: y => Math.max(0, y - wl) / h, mass: y => klemm(.16 + 1.02 * (y - wl) / D, .16, 1.1), turm: turmOrt() };
}
/* Oberkante der Dünenkette bei x, damit der Turm immer auf dem Boden steht */
function kamm(x) { let y = P.wl; for (let l = 1500; l > 16; l *= .985) for (const d of [38, 42, 46, 50, 54]) { const p = ort(d, l, hoeheB(d, l)), n = ort(d, l * .985, hoeheB(d, l * .985)); if (p.z > 4 && n.z > 4 && (p.x - x) * (n.x - x) <= 0) y = Math.min(y, p.y, n.y); } return y; }
const turmOrt = () => { const x = P.B * (P.held ? .945 : .93); return { x, y: kamm(x), h: (P.held ? 58 : 92) * P.S }; };
/* Querschnitt der Kette: Fuß bei 21 m, Kamm bei etwa 46 m */
const hoeheB = (d, l) => { const u = klemm((d - 21 - 3 * Math.sin(l / 17)) / 25); return duenenH(l) * (u * u * (3 - 2 * u)) * (.92 + .16 * fbm(l / 13, d / 9, 2)); };
/* Höhe des Dünenkamms in Metern */
const duenenH = l => 9.5 + 6 * fbm(l / 46 + 3.1, 2.2, 3) + 2.4 * Math.sin(l / 31);
return { P, flut, bucht, ort, boden, linie, hoeheB, duenenH, lage };
})();

/* ---------- Wald: Lichtung, Bäume und alles, was darauf steht (gezeichnet wird in szene-wald.js) ---------- */
const wald = (() => {
/* Der Waldrand steht links und rechts hoch, in der Mitte öffnet er sich zu einer Lücke mit Blick auf ferne Rücken */
const LUECKE = .47, offen = u => Math.min(1.1, Math.abs(u - LUECKE) / .5);
const WALD = { links: ["buche1", "buche2", "eiche", "buche1", "birke", "fichte2"], rechts: ["fichte1", "fichte2", "kiefer", "fichte1", "buche2", "birke"] };
function lage(st) {
  const { held, handy, wl, s: S, breit: B, hoch } = st, D = hoch - wl, w = wuerfel(311), da = (von, bis) => von + (bis - von) * w();
  st.boden = x => { const u = x / B; return hoch - D * (held ? .50 : .20) - D * (held ? .17 : .36) * weich(.58, 1.0, u) - D * (held ? .20 : .38) * weich(.38, .0, u) - S * 6 * (rausch(x / 90 / S, 26) - .5); };
  /* Kante der Lichtung am Waldrand und Höhe der Bäume darüber */
  const kante = x => wl + S * (3 + 5 * rausch(x / 130 / S, 8)) + D * .05 * offen(x / B) ** 2, hoehe = x => S * (held ? 66 + 140 * offen(x / B) ** 1.2 : 92 + 120 * offen(x / B) + 270 * weich(.62, 1, offen(x / B))), art = (u, q) => (q < .5 + .42 * Math.sign(LUECKE - u) * Math.min(1, offen(u) * 2.2) ? WALD.links : WALD.rechts)[Math.floor(w() * 6)];
  const fern = [], hinten = [], mitte = [], nah = [], vorn = [];
  for (let r = 0; r < 3; r++) for (let x = -20; x < B + 20; x += S * da(7, 15)) fern.push({ x, y: wl - ferne(x, S, B) + S * (r * 13 + da(0, 8)), h: S * da(20, 36) * (held ? .8 : 1), id: w() < .52 ? "fichte" + (w() < .5 ? 1 : 2) : "buche" + (w() < .5 ? 1 : 2) });
  for (let r = 0; r < 3; r++) for (let x = -30 * S; x < B + 30 * S;) { const h = hoehe(x) * [1.06, .92, .74][r] * da(.74, 1.12), u = x / B; hinten.push({ x, y: kante(x) - S * (2 - r) * 3.2, h, r, id: art(u, w()), um: w() < .5 }); x += h * (held ? .23 : .20) * da(.7, 1.5) + 5 * S; }
  for (let x = 0; x < B; x += S * da(16, 52)) if (w() < .35 + .5 * offen(x / B)) hinten.push({ x, y: kante(x) + S * da(0, 4), h: S * da(11, 25) * (.7 + .6 * offen(x / B)), r: 3, id: w() < .4 ? "hasel" : w() < .6 ? "busch" : "fichte3", um: w() < .5 });
  /* Baumgruppen links und rechts vor dem Waldrand: dahinter kommen die Tiere hervor. m = Höhe in Metern für alles, was neben Tieren stimmen muss */
  const T = (L, u, t, h, id, um) => L.push({ x: B * u, y: wl + D * t, h: S * h, id, um }), M = (L, u, t, m, id, um) => { const x = B * u, y = L === vorn ? st.boden(x) + D * t : wl + D * t; L.push({ x, y, h: m * meter(st, y), id, um, ding: true }); };
  /* mitte: zweite Reihe, sie engt die Lichtung ein. nah: dritte Reihe, ganz außen, ihre Stämme stehen auf halber Höhe der Lichtung */
  if (held) { T(mitte, .13, .12, 168, "buche2"); T(mitte, .235, .085, 118, "birke", true); T(mitte, .20, .10, 96, "fichte2"); T(mitte, .29, .06, 74, "fichte1"); T(mitte, .86, .12, 172, "fichte1"); T(mitte, .775, .09, 124, "kiefer"); T(mitte, .73, .07, 88, "fichte2", true); T(mitte, .80, .10, 104, "buche1"); M(mitte, .17, .125, 1.5, "busch"); M(mitte, .26, .10, 1.1, "farn"); M(mitte, .82, .13, 1.9, "fichte3"); M(mitte, .745, .10, 1, "farn2"); M(mitte, .655, .05, 1.5, "fichte3"); M(mitte, .62, .035, 1, "busch"); M(mitte, .36, .035, .9, "farn2");
    T(nah, -.01, .30, 262, "buche1"); T(nah, .075, .26, 196, "eiche", true); T(nah, 1.01, .30, 250, "fichte1"); T(nah, .765, .20, 190, "kiefer"); M(nah, .03, .31, 1.7, "hasel"); M(nah, .115, .285, .9, "farn"); M(nah, .885, .27, 1.3, "busch", true); M(nah, .97, .31, 1.0, "farn"); }
  else { T(mitte, .092, .15, 300, "buche2"); T(mitte, .150, .125, 200, "birke", true); T(mitte, .186, .135, 176, "fichte2"); T(mitte, .222, .115, 168, "buche1", true); T(mitte, .262, .13, 176, "fichte1"); T(mitte, .292, .09, 140, "birke"); T(mitte, .322, .075, 126, "fichte2"); T(mitte, .918, .15, 310, "fichte1"); T(mitte, .866, .125, 196, "buche2"); T(mitte, .832, .14, 180, "fichte2", true); T(mitte, .794, .12, 178, "kiefer"); T(mitte, .752, .13, 170, "fichte1"); T(mitte, .718, .10, 150, "buche1"); T(mitte, .684, .07, 122, "fichte2", true);
    M(mitte, .125, .165, 2, "hasel"); M(mitte, .205, .15, 1.6, "busch"); M(mitte, .243, .145, 1.1, "farn"); M(mitte, .282, .135, 1.5, "busch", true); M(mitte, .312, .10, 1, "farn2"); M(mitte, .888, .165, 2.6, "fichte3"); M(mitte, .814, .155, 1.6, "busch", true); M(mitte, .773, .145, 1.2, "farn2"); M(mitte, .732, .14, 2.0, "fichte3"); M(mitte, .700, .115, 1.3, "busch"); M(mitte, .655, .075, 2.1, "fichte3"); M(mitte, .632, .06, 1.1, "busch", true); M(mitte, .585, .045, 1, "farn2"); M(mitte, .548, .03, 1.4, "fichte3", true); M(mitte, .45, .03, 1.1, "busch"); M(mitte, .355, .06, 1.5, "busch", true); M(mitte, .38, .05, 1, "farn");
    T(nah, -.008, .36, 640, "buche1"); T(nah, .040, .29, 500, "eiche"); T(nah, .098, .33, 372, "fichte1", true); T(nah, 1.004, .36, 640, "fichte1", true); T(nah, .962, .30, 520, "buche1", true); T(nah, .858, .27, 400, "kiefer");
    M(nah, .018, .38, 2.7, "hasel"); M(nah, .066, .345, 1.6, "busch"); M(nah, .135, .345, 1.3, "farn"); M(nah, .168, .30, .9, "farn2"); M(nah, .098, .36, .75, "stein1"); M(nah, .985, .38, 2.2, "hasel", true); M(nah, .937, .35, 1.7, "busch", true); M(nah, .872, .345, 1.3, "farn"); M(nah, .842, .30, .9, "farn2"); }
  if (held) { M(vorn, .135, .05, .55, "stubben"); M(vorn, .055, .09, .9, "farn"); M(vorn, .74, .10, .82, "liegend"); M(vorn, .985, .16, .9, "farn2"); }
  else { M(vorn, .118, .10, .62, "stubben"); M(vorn, .038, .13, 1.15, "farn"); M(vorn, .082, .24, .85, "farn2"); M(vorn, .165, .20, .5, "stein2"); M(vorn, .815, .16, .92, "liegend"); M(vorn, .975, .24, 1.15, "farn"); M(vorn, .80, .22, .8, "farn2"); M(vorn, .945, .34, .6, "stein2", true); }
  for (const L of [hinten, mitte, nah, vorn]) L.sort((a, b) => (a.r ?? 0) - (b.r ?? 0) || a.y - b.y);
  st.lichtung = { kante, hoehe, fern, hinten, mitte, nah, vorn, luecke: LUECKE, fuss: wl + D * (held ? .135 : .17), fussNah: wl + D * (held ? .315 : .385), offen };
  /* Kiefer, an der das Eichhörnchen hinauf- und hinunterläuft: linke Kante des Stamms, Höhe bis in die Krone */
  { const k = nah.find(b => b.id === "kiefer"); st.lichtung.kletterbaum = { x: k.x - k.h * .0118, y: k.y, oben: k.h * .70, dick: k.h * .0236 }; }
  /* Tümpel: eine Mulde, in der Wasser steht, ohne Zulauf. st.teich: Mitte, halbe Breite rx, halbe Tiefe ry, m Bildpunkte je Meter, flach Verkürzung des Bodens.
     tiefe(x, y): Meter bis zum Ufer, im Wasser positiv. rand: Uferpunkte { x, y, a }, a = 0 rechts, π/2 vorn, -π/2 hinten. st.tuempel(y): Mitte und Breite des Wassers in dieser Höhe, darüber und darunter null */
  const tx = B * (held ? .37 : .378), ty0 = Math.min(st.boden(tx), hoch) - 9 * S, tm = meter(st, ty0), rx = tm * (held ? 1.75 : 2.55), ry = Math.min(D * .155, rx * (held ? .205 : .152)), TE = st.teich = { x: tx, y: Math.min(st.boden(tx - rx * .85), st.boden(tx), st.boden(tx + rx * .85)) - 6 * S - ry, rx, ry, m: tm, flach: held ? .34 : .24 };
  const form = a => .88 - .065 * Math.cos(4 * a) + .075 * Math.sin(2 * a + .5) + .06 * Math.sin(3 * a + 2.3) + .03 * Math.sin(5 * a + .9) - .15 * Math.exp(-(((a + 1.12) / .34) ** 2));
  TE.tiefe = (x, y) => { const X = (x - TE.x) / tm, Y = (y - TE.y) / tm / TE.flach, u = (x - TE.x) / rx, v = (y - TE.y) / ry, r = Math.hypot(u, v), a = Math.atan2(v, u); return (form(a) - r) * (r > .02 ? Math.hypot(X, Y) / r : rx / tm) + .46 * (fbm(X * 1.5 + 4, Y * 1.5 + 9, 2) - .5) + .07 * (fbm(X * 8 + 1, Y * 8 + 3, 2) - .5); };
  TE.rand = Array.from({ length: 361 }, (_, i) => { const a = -Math.PI + i / 360 * 2 * Math.PI, p = r => [TE.x + Math.cos(a) * r * rx, TE.y + Math.sin(a) * r * ry]; let lo = .3, hi = 1.4; for (let k = 0; k < 14; k++) { const r = (lo + hi) / 2; TE.tiefe(...p(r)) > 0 ? lo = r : hi = r; } const [x, y] = p(lo); return { x, y, a }; });
  { const Y = TE.rand.map(p => p.y), von = Math.min(...Y), bis = Math.max(...Y), n = 80, L = Array.from({ length: n + 1 }, (_, i) => { const y = von + (bis - von) * klemm(i / n, .012, .988); let l = 1e9, r = -1e9; for (let k = 1; k < TE.rand.length; k++) { const p = TE.rand[k - 1], q = TE.rand[k]; if ((p.y - y) * (q.y - y) > 0 || p.y === q.y) continue; const x = p.x + (q.x - p.x) * (y - p.y) / (q.y - p.y); l = Math.min(l, x); r = Math.max(r, x); } return { x: (l + r) / 2, b: Math.max(0, r - l) }; });
    st.tuempel = st.weg = y => y < von || y > bis ? null : L[Math.round((y - von) / (bis - von) * n)]; Object.assign(st.tuempel, { von, bis }); }
  /* Führt ein gerader Weg durch den Tümpel, liefert das den nächsten Punkt außen herum, sonst nichts */
  /* Nächster Punkt auf dem kürzesten Weg außen herum, null heißt: geradeaus geht es. Vier Ecken: links und rechts neben dem Tümpel und dahinter. weit: So viele Bildpunkte weiter außen, damit eine Gruppe nebeneinander bleibt */
  st.umTeich = (x, y, zx, zy, weit = 0) => {
    const r = p => Math.hypot((p[0] - TE.x) / TE.rx, (p[1] - TE.y) / TE.ry), quer = (a, b) => { const g = Math.min(.98, r(a) * .985, r(b) * .985); for (let i = 1; i < 24; i++) if (r([a[0] + (b[0] - a[0]) * i / 24, a[1] + (b[1] - a[1]) * i / 24]) < g) return true; return false; }, S = [x, y], Z = [zx, zy]; if (!quer(S, Z)) return null;
    const E = [[-1.28, 0], [1.28, 0], [-1.1, -1.8], [1.1, -1.8]].map(([u, v]) => [TE.x + u * TE.rx + Math.sign(u) * weit, TE.y + v * TE.ry]).filter(p => Math.hypot(p[0] - x, p[1] - y) > 6), L = (a, b) => Math.hypot(a[0] - b[0], 3 * (a[1] - b[1])); let best = null, B = 1e9;
    const geh = (p, erster, l, rest) => { if (l > B) return; if (!quer(p, Z)) { const s = l + L(p, Z); if (s < B) { B = s; best = erster; } } for (const q of rest) if (!quer(p, q)) geh(q, erster, l + L(p, q), rest.filter(k => k !== q)); };
    for (const q of E) if (!quer(S, q)) geh(q, q, L(S, q), E.filter(k => k !== q)); return best;
  };
  /* Sitzplätze: Stubben, liegender Stamm */
  const sitz = (o, dx, hoch) => ({ art: "holz", x: o.x + dx * o.h, y: o.y - o.h * hoch, h: 0, b: 2, neig: 0 }), o = id => vorn.find(v => v.id === id), moos = st.jahr === "winter" ? 0 : .028; st.sitze = [sitz(o("stubben"), -.30, .84), sitz(o("liegend"), -1.9, .625 + moos), sitz(o("liegend"), -.6, .576 + moos), sitz(o("liegend"), 1.5, .440 + moos)];   // Höhen an den gebackenen Bildern gemessen, sonst schwebt der Vogel aus der Nähe
}
/* Bildpunkte je Meter in der Höhe y: dieselbe Rechnung wie bei Vögeln und Säugetieren (tiefe in szene-voegel.js), auf ein Reh bezogen */
const meter = (st, y) => { const f = klemm((y - st.wl) / (st.hoch - st.wl)); return 95 * (st.held ? (.38 + .6 * f) * .74 : (.28 + .7 * f) * Math.max(1, st.s) ** .6) * (st.handy && !st.held ? .8 : 1); };
/* Bewaldeter Rücken hinter der Lücke */
const ferne = (x, S, B) => S * (20 + 46 * Math.abs(x / B - .5) + 30 * fbm(x / S / 240 + 4.4, 7.7, 3));
return { lage, meter, ferne, offen, LUECKE };
})();

/* ---------- Fluss aus der Nähe: Maße der gerechneten Bilder (tools/fluss/szene.py, FORMAT und ST), gezeichnet wird in szene-fluss.js ---------- */
const fluss = (() => {
const STAND = 18;
/* W, H Bildmaße, m Punkte je Meter an der Scheibe (3 m entfernt), wl Wasserlinie, yh Horizont, steine: u, Entfernung, Größe, Schaum */
const FORMAT = /*FORMAT*/{"breit":{"W":1600,"H":900,"m":380,"wl":720,"yh":585,"L":[[1.2,0.07],[2,0.1],[3,0.165],[4,0.17],[5.2,0.185],[7,0.175],[9,0.22],[11.5,0.335],[15,0.395],[20,0.36],[27,0.27],[40,0.1]],"R":[[1.2,0.955],[2,0.93],[3,0.885],[4,0.905],[5.5,0.915],[7.5,0.87],[9.5,0.8],[12,0.715],[15,0.62],[20,0.515],[27,0.485],[34,0.4],[42,0.2]],"steine":[[0.335,4.4,0.46,0.9],[0.385,5.3,0.34,0.8],[0.3,5.9,0.4,0.5],[0.455,7.0,0.5,1.0],[0.52,8.6,0.42,1.0],[0.44,9.6,0.5,0.8],[0.66,7.6,0.4,0.7],[0.7,9.8,0.6,0.8],[0.6,12.5,0.7,0.7],[0.5,15,0.7,0.6],[0.135,3.15,0.4,0],[0.09,2.6,0.34,0],[0.925,3.6,0.42,0],[0.955,2.6,0.3,0],[0.8,6.6,0.36,0.6]]},"hoch":{"W":430,"H":510,"m":220,"wl":352,"yh":274,"L":[[1.2,0.06],[2,0.1],[3,0.17],[4,0.19],[5.2,0.22],[7,0.2],[9,0.25],[11.5,0.36],[15,0.41],[20,0.37],[27,0.27],[40,0.1]],"R":[[1.2,0.97],[2,0.94],[3,0.88],[4,0.9],[5.5,0.9],[7.5,0.84],[9.5,0.77],[12,0.69],[15,0.6],[20,0.52],[27,0.49],[34,0.4],[42,0.2]],"steine":[[0.335,4.4,0.46,0.9],[0.385,5.3,0.34,0.8],[0.3,5.9,0.4,0.5],[0.455,7.0,0.5,1.0],[0.52,8.6,0.42,1.0],[0.44,9.6,0.5,0.8],[0.66,7.6,0.4,0.7],[0.7,9.8,0.6,0.8],[0.6,12.5,0.7,0.7],[0.5,15,0.7,0.6],[0.135,3.15,0.4,0],[0.09,2.6,0.34,0],[0.925,3.6,0.42,0],[0.955,2.6,0.3,0],[0.8,6.6,0.36,0.6]]},"tablet":{"W":860,"H":1240,"m":300,"wl":992,"yh":885,"L":[[1.2,0.065],[2,0.1],[3,0.1675],[4,0.18],[5.2,0.2025],[7,0.1875],[9,0.235],[11.5,0.3475],[15,0.4025],[20,0.365],[27,0.27],[40,0.1]],"R":[[1.2,0.9625],[2,0.935],[3,0.8825],[4,0.9025],[5.5,0.9075],[7.5,0.855],[9.5,0.785],[12,0.7025],[15,0.61],[20,0.5175],[27,0.4875],[34,0.4],[42,0.2]],"steine":[[0.335,4.4,0.46,0.9],[0.385,5.3,0.34,0.8],[0.3,5.9,0.4,0.5],[0.455,7.0,0.5,1.0],[0.52,8.6,0.42,1.0],[0.44,9.6,0.5,0.8],[0.66,7.6,0.4,0.7],[0.7,9.8,0.6,0.8],[0.6,12.5,0.7,0.7],[0.5,15,0.7,0.6],[0.135,3.15,0.4,0],[0.09,2.6,0.34,0],[0.925,3.6,0.42,0],[0.955,2.6,0.3,0],[0.8,6.6,0.36,0.6]]}}/**/;
for (const id in FORMAT) { const K = FORMAT[id]; K.id = id; K.f = K.m * 3; K.auge = (K.wl - K.yh) / K.m; }
const format = st => FORMAT[st.held ? "hoch" : st.breit < st.hoch * .95 ? "tablet" : "breit"] || FORMAT.breit;
function lage(st) {
  const K = format(st), k = Math.max(st.breit / K.W, st.held ? 0 : st.hoch / K.H, st.held ? st.breit / K.W : 0), x0 = (st.breit - K.W * k) / 2, y0 = st.wl - K.wl * k;
  /* k Vergrößerung, x0 und y0 linke obere Ecke des Bilds. ort(u, Y, z): Punkt in Metern → Seite; meter(y): Punkte je Meter auf dem Wasser in Höhe y */
  st.fluss = { K, k, x0, y0, aus: [22], scheibe: K.m * k, horizont: y0 + K.yh * k, ort: (u, Y, z = 0) => ({ x: x0 + K.W * u * k, y: y0 + (K.yh + K.f * (K.auge - z) / Y) * k, m: K.f / Y * k }) };
  st.boden = st.ufer = () => st.wl; st.sitze = [];
}
const meter = (st, y) => Math.max(1, Math.min(st.fluss.scheibe, (y - st.fluss.horizont) / st.fluss.K.auge));
return { FORMAT, STAND, format, lage, meter };
})();

/* ---------- Schilf: stiller Flachsee aus Kajakhöhe (gezeichnet wird in szene-schilf.js) ----------
   Echte Perspektive: Auge H Meter über dem Wasser, Horizont bei st.wl. x quer und z in die Tiefe in Metern, y Höhe über dem Wasser */
const schilf = (() => {
const P = {};
const ort = (x, z, y = 0) => ({ x: P.xc + x / z * P.f, y: P.wl + (P.h - y) * P.f / z, m: P.f / z });
/* Bildpunkt auf dem Wasser → Meter */
const boden = (x, y) => { const z = P.h * P.f / Math.max(.5, y - P.wl); return { x: (x - P.xc) * z / P.f, z }; };
const meter = (st, y) => Math.max(0, y - st.wl) / P.h;
/* Inseln: von, bis (Anteil der Breite), t = Vorderkante (0 Horizont, 1 unterer Rand), tief = Ausdehnung nach hinten (Anteil der Entfernung), h = Höhe in Metern, n = Dichte */
const INSELN = {
  breit: [{ id: "vornL", von: -.06, bis: .125, t: .86, tief: .55, h: 2.75 }, { id: "vornR", von: .905, bis: 1.06, t: .80, tief: .6, h: 2.65 }, { id: "linksM", von: .06, bis: .285, t: .37, tief: .55, h: 2.6 }, { id: "rechtsM", von: .735, bis: .97, t: .385, tief: .5, h: 2.55 },
    { id: "mitteL", von: .335, bis: .455, t: .185, tief: .5, h: 2.4 }, { id: "mitteR", von: .565, bis: .69, t: .215, tief: .4, h: 2.45 }],
  schmal: [{ id: "vornL", von: -.10, bis: .125, t: .55, tief: .5, h: 2.35 }, { id: "vornR", von: .90, bis: 1.10, t: .53, tief: .5, h: 2.35 }, { id: "linksM", von: .02, bis: .29, t: .29, tief: .5, h: 2.5 }, { id: "rechtsM", von: .69, bis: .99, t: .30, tief: .5, h: 2.5 }, { id: "mitteL", von: .385, bis: .50, t: .155, tief: .4, h: 2.3 }],
};
function lage(st) {
  const { wl, breit: B, hoch, held } = st, D = hoch - wl, h = 1.25; Object.assign(P, { wl, h, f: B * (held ? 1.6 : B < 1000 ? 1.25 : .9), xc: B / 2, D });
  const tief = !held && (hoch > B || B < 1300),   /* dort reichen die Kacheln bis an den Rand, das Schilf vorn bleibt darunter */
     L = INSELN[held ? "schmal" : "breit"].map(i => ({ ...i, t: tief && /vorn/.test(i.id) ? i.t * .74 : i.t }));
  st.sitze = []; st.boden = () => hoch + 40; st.ufer = () => hoch + 40; const o = i => L.find(l => l.id === i);
  st.schilfland = { inseln: L, ort, boden, /* Platz der Rohrdommel: niedergetretenes Altschilf vor der rechten Insel */ horst: { u: held ? .765 : .79, t: o("rechtsM").t * 1.34 } };
}
/* Freies Wasser in der Höhe y: von der Mitte bis zur nächsten Insel, die auf dieser Entfernung steht */
const gasse = (st, y) => { const B = st.breit, f = (y - st.wl) / (st.hoch - st.wl), m = st.held ? .56 : .51; let a = .02, b = .98; for (const i of st.schilfland.inseln) if (f > i.t / (1 + i.tief) * .92 && f < i.t * 1.12) { if (i.bis < m) a = Math.max(a, i.bis + .012); else if (i.von > m) b = Math.min(b, i.von - .012); } return [a * B, b * B]; };
/* Maß der Tiere bei y: Meter dahinter (127 Bildpunkte je Meter = 1), alle etwas größer als echt */
const GROSS = st => st.handy ? 1.45 : 1.15, mass = (st, y) => Math.max(st.handy ? .30 : .22, meter(st, y) / 127 * GROSS(st));
return { P, ort, boden, meter, lage, gasse, mass, GROSS, hoehe: 2.6 };
})();

/* ---------- Alpen: Lage der Berge und der Matte davor (gezeichnet wird in szene-alpen.js) ---------- */
const alpen = (() => {
/* Das Bergbild (tools/alpen) ist MB breit und MH hoch, die Scharte liegt bei MITTE. KAMM: Höhe des Grats von oben alle 40 Bildpunkte */
const MB = 2600, MH = 873, MITTE = 1300, KAMM = [378, 332, 294, 249, 255, 293, 298, 296, 329, 351, 337, 304, 297, 283, 228, 160, 108, 52, 7, 41, 81, 103, 207, 293, 342, 369, 392, 406, 368, 343, 297, 259, 265, 293, 328, 322, 287, 259, 301, 302, 285, 244, 233, 265, 313, 316, 314, 297, 272, 307, 289, 301, 259, 215, 211, 172, 162, 193, 262, 261, 272, 262, 274, 336, 356, 356];
/* Matte vor den Bergen (tools/alpen/matte.py): Maße in Bildpunkten des Modells. kante: Horizont, fels: [links, rechts, oben, Fuß], sitz: [x, y, Bildpunkte je Meter], baum: [Kennung, x, Fuß, Höhe, gespiegelt, hinter der Kante], wipfel: [Kennung, x, y, Bildpunkte je Meter], nur frei stehende Spitzen (plaetze.py) */
const MATTE = /*MATTE*/{"breit":{"baum":[["zirbe1",211,443,340,39.5],["fichte2",406,497,285,36.5],["laerche1",462,494,323,38.4],["fichte1",423,533,299,34.0],["fichte3",596,558,164,35.6],["zirbe2",670,562,226,36.5],["laerche3",780,673,177,34.0],["fichte3",793,574,110,36.5],["latsche1",842,485,65,38.4],["laerche2",487,384,312,47.3],["fichte3",421,393,151,45.8],["zirbe3",654,412,150,44.2],["latsche1",442,544,84,67.0],["latsche2",848,505,69,50.8],["latsche1",767,482,73,48.9],["latsche2",1078,456,51,42.8],["fichte3",1442,517,108,34.8],["laerche3",1495,561,146,33.2],["latsche2",1379,449,57,40.6],["latsche2",1667,529,75,60.2],["latsche1",1543,489,58,52.8],["latsche1",2402,539,85,70.7],["zirbe3",2117,438,233,53.1],["wetterbaum",2218,415,275,51.0],["latsche1",2378,411,79,52.8],["fichte1",2161,486,324,39.5],["zirbe1",2275,457,338,38.4],["laerche1",2299,481,306,35.6],["fichte2",2383,488,278,34.8],["laerche3",2002,509,190,36.5],["fichte3",1940,504,135,37.5],["zirbe2",2510,441,276,40.6]],"W":2600,"H":737,"HO":380,"F":1300,"C":2.7,"kante":[420,423,432,434,420,406,395,390,384,377,380,377,381,388,392,395,402,410,426,434,436,432,424,422,419,421,426,437,447,455,459,459,456,454,446,431,422,412,406,407,412,414,427,423,429,428,425,432,435,438,434,429,424,423,417,411,409,410,410,408,414,421,427,417,418,419],"fels":[[1789,2353,267,558],[272,514,451,534],[501,597,546,591],[86,168,554,583],[552,606,542,567],[502,581,537,576],[524,591,532,561],[293,376,493,524],[551,595,552,565],[406,519,499,557],[420,589,363,424],[531,623,401,448],[361,458,418,455],[307,399,406,440],[556,652,494,524],[372,426,455,475],[586,682,487,521],[550,610,508,527],[873,1020,446,491],[1036,1084,449,469],[816,862,437,457],[1034,1107,472,500],[995,1046,469,498],[872,924,413,439],[1030,1108,477,500],[2299,2542,499,597],[2433,2561,559,604],[2302,2386,542,568],[2303,2407,466,510],[2404,2482,594,621],[2463,2555,521,555],[2489,2605,582,613],[2517,2630,504,541],[1804,1945,499,561],[1704,1739,543,556],[1719,1791,555,582],[1907,1971,549,572],[1721,1749,547,567],[1787,1843,536,556],[1751,1793,535,552],[1976,2006,549,560],[1426,1565,383,422],[1533,1554,402,410],[1383,1413,435,455],[1381,1443,409,441],[1397,1434,414,429],[1400,1455,425,454],[1433,1447,414,422],[854,984,562,621],[954,1021,600,622],[874,910,610,631],[758,839,605,640],[773,824,619,645],[949,1004,591,623],[940,973,600,619],[1485,1591,539,585],[1483,1537,569,592],[1486,1543,573,601],[1540,1581,572,588],[1571,1593,563,574],[1566,1592,540,551],[2138,2383,322,414],[2337,2461,391,435],[2330,2413,408,431],[2353,2429,406,434],[1999,2065,438,473],[2011,2086,452,485],[1310,1366,501,527],[1346,1381,506,522],[1629,1725,634,673],[1585,1624,652,671],[1591,1619,654,669],[1653,1676,651,664],[1607,1632,656,666],[2309,2407,610,670],[2468,2499,672,686],[2450,2513,664,682],[2416,2494,650,681],[2275,2318,649,665],[2242,2295,627,643],[1247,1298,438,473],[1269,1311,462,476],[1325,1342,451,458],[1259,1286,448,462],[1321,1372,509,537],[1281,1316,513,527],[699,758,513,538],[576,670,532,571],[622,679,559,583],[1064,1110,567,589],[1339,1399,537,562]],"sitz":[[1825,482,67.3],[1894,274,63.3],[1948,269,65.9],[1981,268,65.2],[1991,267,65.8],[2111,366,68.0],[2130,366,68.4],[2152,382,69.8],[2193,435,65.6],[2233,439,66.8],[2278,482,67.3],[2316,491,69.2],[459,451,85.5],[570,546,89.5],[449,499,81.1],[498,363,52.7],[585,401,52.2],[408,418,53.6],[372,406,52.5],[608,494,55.0],[632,487,54.9],[588,508,55.7],[945,446,44.3],[1056,449,43.7],[839,437,45.7],[1056,472,45.3],[1032,469,45.9],[904,413,43.3],[1092,477,45.2],[2453,499,76.0],[2490,559,79.6],[2346,542,71.6],[2380,466,66.9],[2546,582,81.5],[2565,504,74.4],[1836,499,79.2],[1475,383,45.0],[1402,409,45.1],[1417,414,42.8],[1437,425,45.8],[941,562,104.5],[1506,539,72.4],[2292,322,54.3],[2391,391,57.7],[2355,408,49.9],[2369,406,55.4],[2043,438,55.9],[2057,452,57.0],[1334,501,52.4],[1294,438,43.2],[1331,509,55.4],[733,513,54.9],[628,532,64.0],[1365,537,64.6]],"see":[1022,555,339,32],"stufen":[[1981,268,65.2,1.86],[2130,366,68.4,0.95],[2233,439,66.8,0.96],[2316,491,69.2,0.9]],"fuss":[[1901,555],[2014,544],[2127,532],[2240,550],[320,542],[368,561],[417,558],[465,546],[534,588],[563,593],[114,574],[139,573],[579,590],[529,587],[553,590],[557,591],[322,538],[346,560],[573,594],[445,553],[479,546],[479,454],[529,451],[563,462],[590,471],[394,566],[424,562],[339,448],[366,448],[589,525],[618,519],[399,567],[619,520],[648,516],[580,523],[924,500],[968,505],[1060,495],[839,510],[1059,495],[1081,497],[1020,503],[898,503],[1057,495],[1080,497],[2347,578],[2396,587],[2444,610],[2493,596],[2477,606],[2516,602],[2331,568],[2356,577],[2339,571],[2370,583],[2454,611],[2495,596],[2522,602],[2529,607],[2564,605],[2556,544],[2590,545],[1853,562],[1895,558],[1744,576],[1765,574],[1735,572],[1815,572],[1474,438],[1516,486],[1398,455],[1412,466],[1415,467],[1427,466],[899,615],[938,602],[987,624],[786,632],[810,634],[798,648],[976,628],[956,627],[1522,599],[1553,583],[1510,596],[1514,598],[1560,586],[2187,536],[2236,549],[2285,450],[2334,437],[2380,432],[2417,434],[2359,430],[2383,433],[2379,432],[2402,433],[2032,543],[2037,542],[2059,542],[1338,538],[1363,517],[2343,663],[2372,671],[1272,469],[1272,469],[1346,551],[1298,523],[728,539],[1087,581]],"wipfel":[["zirbe1",180,110,39.5],["fichte2",408,217,36.5],["laerche2",497,81,47.3],["zirbe3",658,267,44.2],["zirbe3",2118,212,53.1],["wetterbaum",2222,148,51.0],["fichte1",2165,170,39.5],["zirbe1",2257,136,38.4],["fichte2",2391,216,34.8],["zirbe2",2514,176,40.6]],"dinge":[[],[],[],[],[],[],[],[],[566,576,582],[556,579,582],[260,272,401,555,579,582],[242,282,403,554,580,582],[222,300,403,342,348,403,555,582,582],[159,178,403,200,324,403,342,354,403,555,581,582],[151,363,403,380,390,403,555,578,582],[133,397,403,559,565,582],[125,400,403],[109,401,403],[109,403,403],[110,401,403],[123,399,403],[130,400,403],[141,397,403],[143,394,403],[149,386,403],[169,383,403],[166,381,401],[171,374,400,515,521,562],[241,348,400,482,529,564],[241,276,397,291,316,397,477,537,565],[246,251,394,296,309,394,415,454,566,469,541,566],[408,544,566],[406,543,567],[405,558,567],[404,562,567],[402,564,567],[402,565,567],[349,363,566,401,566,567],[294,373,567,402,566,567],[241,376,567,405,567,567],[216,376,567,414,567,567],[216,374,567,413,564,567],[230,563,567],[232,564,567],[228,563,567],[136,144,555,170,555,567],[117,553,567],[94,550,567],[81,547,564],[78,544,564],[80,454,564,471,541,564,551,588,595],[89,539,563,538,589,595],[149,187,555,202,451,555,466,518,555,533,589,595],[168,176,553,205,216,553,235,260,553,276,290,553,305,503,553,533,591,595],[205,211,550,233,256,550,272,285,550,307,450,550,533,591,595],[233,246,547,313,335,547,349,460,547,511,521,527,533,594,595],[360,465,544,498,525,527,532,595,595],[365,473,541,493,526,527,532,595,595],[392,473,539,490,527,527,538,591,595],[393,471,518,489,526,527,536,583,595],[394,469,503,485,522,527,535,552,595],[337,368,443,397,466,473,483,522,527,531,549,595],[306,386,463,435,462,473,481,520,527,528,548,595],[286,398,474,481,521,527,528,556,595],[271,401,483,483,521,527,529,558,595],[267,401,485,485,516,527,529,558,591],[266,405,488,489,515,526,530,560,583],[278,409,489,506,513,522],[286,443,489],[286,463,496],[352,367,489,388,474,502,518,536,539],[394,483,509,513,539,539],[409,485,512,511,539,539],[406,488,512,510,539,539],[403,489,512,511,538,539],[406,488,512,512,537,539],[412,496,512,622,630,649],[410,502,512,613,635,649],[411,509,512,603,643,649],[412,512,512,605,648,649],[411,512,512,605,649,649],[416,510,512,607,638,649],[415,507,512,609,614,649],[420,510,512],[424,511,512],[424,506,512,573,628,629],[439,505,512,564,629,629],[416,507,512,558,623,629],[412,506,511,556,616,629],[410,505,511,556,616,629],[409,503,511,555,615,629],[411,503,511,553,611,629],[423,502,507,552,609,629],[440,504,507,552,605,629],[439,505,507,554,608,628],[440,505,507,557,628,628],[440,505,507,571,628,628],[441,506,507,591,628,628],[443,507,507,592,627,628],[444,504,507,598,624,628],[446,498,507,603,619,628],[424,443,507,466,502,507,609,613,628],[420,451,507,465,504,507],[411,499,507],[410,496,507],[409,496,507],[410,498,504,571,584,593],[409,499,504,569,584,593],[403,498,504,567,586,593],[401,457,504,473,497,504,568,587,593],[401,458,499,475,495,499,570,593,593],[411,456,499],[418,450,499],[424,442,499],[],[],[],[],[],[],[],[],[],[],[440,463,475],[436,468,475],[435,471,475],[435,474,475],[434,474,475,513,527,528],[435,475,475,513,528,528],[414,438,454,514,523,528],[408,449,460,500,518,556],[398,454,460,498,535,556],[398,454,466,497,541,556],[399,447,467,498,554,556],[396,447,467,499,555,556],[390,444,467,502,556,556],[392,441,467,506,516,556,532,554,556],[395,460,467,535,556,556],[396,460,467,541,556,556],[398,466,474],[398,467,481],[400,467,485],[402,465,485],[392,460,487],[378,451,490],[376,439,493],[376,474,494],[376,481,494,540,582,608],[376,485,494,533,600,608],[376,485,505,532,608,608],[376,487,512,532,604,608],[376,490,526,533,604,608],[376,493,530,533,603,608],[377,494,531,534,592,608],[378,492,532,534,585,608],[404,493,533,538,586,608],[434,505,533,540,579,608],[437,512,534,540,545,604],[439,526,534],[441,530,534],[444,531,534],[457,532,534],[465,533,534],[464,532,534,642,649,656],[456,534,534,635,650,656],[454,534,534,634,653,656],[453,533,534,635,654,656],[453,533,534,635,653,656],[461,532,534,636,656,656],[463,531,534,546,557,585,637,655,656],[463,530,534,543,553,585,641,653,656],[466,531,534,544,573,585],[468,532,534,544,577,585],[481,531,533,548,580,585],[479,526,533,555,585,585],[503,516,532,535,545,545,556,577,585],[535,543,545,560,574,585],[536,544,545,565,573,585],[504,537,573],[481,542,573],[473,573,573],[467,572,573],[464,573,573],[462,569,573],[413,565,573],[360,568,573],[296,563,573],[266,560,573],[261,559,573],[261,559,573],[262,557,569],[263,559,568],[260,561,568],[256,552,563],[255,552,561],[255,551,561],[253,548,561],[253,545,561],[253,546,561],[257,545,561],[272,546,552],[294,545,552],[307,544,551],[325,544,548],[288,303,546,326,544,546],[249,264,546,288,542,546],[252,540,546],[242,539,546],[221,538,545],[218,535,544],[211,533,544],[211,532,544],[233,531,543],[218,530,544],[174,532,548],[169,534,549],[173,535,552],[193,538,554],[181,540,554],[159,543,558],[148,544,558],[147,548,559],[155,549,561],[153,552,564],[135,554,570],[135,554,572,628,637,639],[140,450,578,467,558,578,627,636,639],[146,451,580,468,557,580,628,639,639],[159,452,583,470,559,583],[169,561,586,618,629,672],[179,564,589,605,653,672],[204,570,589,603,656,672],[216,572,591,603,663,672],[245,434,604,454,578,604,603,667,672],[279,302,606,323,433,606,454,580,606,604,666,672],[281,432,608,452,583,608,605,671,672],[261,432,612,457,586,612,607,672,672],[216,436,612,453,589,612,610,672,672],[215,436,612,454,589,612,614,665,672],[224,436,612,461,591,612,631,663,672],[257,604,612],[284,606,612,652,664,670],[242,439,612,454,608,612,650,669,670],[222,435,612,462,612,612,650,670,670],[227,432,612,472,612,612,652,668,670],[215,424,612,466,612,612,654,666,670],[200,419,608,472,611,612,657,666,670],[187,422,608,471,605,612],[184,422,608,473,598,612],[177,424,612,485,599,612],[176,425,612,483,605,612],[185,423,432,483,607,612],[192,422,425,484,606,612],[197,217,425,233,420,425,497,605,611],[224,381,425,395,419,425,496,564,607,582,606,607],[222,377,425,407,415,425,496,549,607,583,606,607],[231,256,425,271,337,425,356,373,425,497,549,607,584,606,607],[264,331,425,353,369,425,498,547,607,587,607,607],[263,276,423,313,321,423,351,366,423,500,548,607,591,603,607]]},"handy":{"baum":[["zirbe1",111,523,274,56.0],["fichte2",66,544,277,51.3],["laerche1",201,559,246,52.3],["fichte3",251,538,131,54.5],["laerche3",316,562,144,49.7],["latsche1",306,539,51,53.8],["latsche2",226,547,50,80.5],["latsche1",332,499,50,67.3],["latsche2",553,533,39,70.7],["latsche1",802,607,54,86.4],["zirbe3",758,505,152,66.0],["wetterbaum",825,515,187,62.5],["fichte1",831,529,258,53.7],["laerche2",872,547,265,51.0],["zirbe2",960,518,251,54.5],["fichte3",762,524,122,55.2],["laerche3",592,554,109,47.3]],"W":1000,"H":800,"HO":300,"F":700,"C":3.6,"kante":[481,485,489,492,497,501,503,506,506,505,509,512,515,517,516,510,504,496,493,492,490,491,496,501,509,517,519,520,518,513,502,496,491,487,484,488,492,494,492,491,490,487,482,479,481,485,488,492,496,502,504,506,509,512,513,510,509,507,506,504,501,499,501,499,495,492],"fels":[[542,787,444,625],[153,271,679,757],[282,322,718,753],[75,111,775,801],[106,135,706,728],[162,207,750,786],[714,811,649,708],[752,779,664,679],[847,872,682,698],[725,753,691,708],[702,728,697,707],[679,696,665,676],[172,286,447,519],[212,263,492,517],[203,282,493,525],[178,244,499,527],[213,287,480,515],[296,376,511,545],[555,605,665,696],[577,586,699,705],[559,580,692,704],[538,545,692,698],[578,605,664,682],[454,508,544,569],[496,518,558,570],[454,472,557,565],[506,528,549,563],[259,313,545,585],[240,256,582,589],[259,294,501,517],[256,273,538,550],[728,833,485,538],[791,835,546,562],[829,863,512,532],[489,530,599,619],[206,236,591,608],[111,171,659,693],[451,483,690,713]],"sitz":[[559,569,81.5],[576,538,81.3],[595,444,77.2],[629,449,80.0],[637,448,79.8],[666,495,79.1],[683,506,79.6],[700,523,83.8],[718,532,77.8],[737,542,80.5],[753,563,83.3],[770,572,80.9],[237,679,117.7],[764,649,106.5],[238,447,68.8],[246,492,66.6],[211,493,75.3],[207,499,63.2],[258,480,73.8],[333,511,75.2],[571,665,104.5],[475,544,71.3],[291,545,80.4],[279,501,75.7],[766,485,67.9],[814,546,74.5],[836,512,69.5],[517,599,84.3],[154,659,100.6]],"see":[349,660,180,61],"stufen":[[629,449,80.0,0.81],[718,532,77.8,1.47]],"fuss":[[591,611],[640,628],[689,610],[738,602],[194,736],[229,742],[184,774],[747,690],[777,690],[765,697],[211,548],[246,550],[237,555],[230,558],[254,551],[211,548],[238,555],[261,552],[324,557],[348,562],[591,681],[481,561],[286,589],[276,521],[764,541],[796,543],[813,612],[846,525],[509,622],[221,610],[141,688]],"wipfel":[["zirbe1",91,257,56.0],["laerche1",206,320,52.3],["fichte3",255,410,54.5],["laerche3",313,424,49.7],["zirbe3",747,359,66.0],["fichte1",822,275,53.7],["laerche2",878,291,51.0],["zirbe2",976,276,54.5]],"dinge":[[],[],[],[385,481,499],[350,485,499],[296,485,499],[271,491,499],[271,491,499],[262,494,531],[257,493,541],[258,499,545],[271,497,549],[279,492,558,668,687,691],[280,490,559,659,691,691],[304,484,559,657,689,691],[300,502,559,521,531,559,656,686,691,710,721,752],[348,541,559,657,682,691,698,731,752],[356,363,559,385,545,559,692,734,752,751,770,779],[355,549,559,689,742,752,745,777,779],[330,558,585,688,744,752,745,779,779],[318,559,588,682,745,752],[331,558,590,593,609,610,677,748,752],[361,558,591,593,610,610,675,752,752],[433,559,591,674,751,752],[428,557,591,674,747,752],[409,558,591,681,726,752],[426,585,591,696,716,752],[440,588,591],[450,590,591,717,737,743],[451,480,591,517,591,591,715,739,743],[436,484,591,517,588,591,712,742,743],[421,487,591,512,572,591,712,743,743],[439,492,591,510,558,591,716,737,743],[439,560,591],[450,562,591],[445,563,591],[452,562,591],[457,497,588,518,548,588],[455,478,572],[],[],[],[],[],[],[],[542,556,567],[541,563,567],[541,566,567],[542,567,567,599,621,623],[501,524,609,544,559,567,599,623,623],[493,532,612,601,622,623],[490,539,622,610,619,623],[491,539,624],[491,543,627,570,602,627],[493,605,631],[493,607,631,662,682,685],[493,609,631,661,682,685],[454,612,631,661,684,685],[427,622,631,662,685,685],[427,624,631,667,681,685],[432,627,631],[429,631,631],[429,630,631],[429,630,631],[453,624,631],[465,622,631],[487,620,631],[487,617,631],[490,617,631],[505,610,630],[401,445,630,512,608,630,666,677,701],[379,481,624,514,609,624,656,682,701],[364,607,622,647,688,701],[358,604,620,644,694,701],[359,602,619,642,696,701],[370,606,620,642,701,701],[372,604,622,643,698,701],[399,608,622,647,692,701],[380,615,622,652,686,701],[310,616,622,654,683,701],[278,617,622,663,673,701],[275,619,622],[314,527,620,556,620,622],[336,527,620,567,622,622],[357,527,620,563,620,622],[313,505,619,564,613,622],[289,505,619,574,603,622],[286,502,619],[291,502,619],[323,501,527],[344,497,527],[319,496,527],[318,496,505],[294,496,505],[285,495,502],[281,494,502],[275,487,501],[290,484,497],[294,483,496]]}}/**/;
function lage(st) {
  const { held, handy, wl, s: S, breit: B, hoch } = st, D = hoch - wl, hochkant = !held && B < 1000 && hoch > B * 1.15;
  /* k: Bildpunkte der Seite je Bildpunkt des Bergbilds. Schmale Fenster zeigen die Mitte mit der Scharte */
  const k = held ? Math.max(B / 1660, wl * .00088) : hochkant ? Math.max(B / 1600, hoch * .00045) : Math.max(B / MB, hoch * (handy ? .00054 : .00061)), x0 = klemm(B * .5 - (held || hochkant ? 1190 : MITTE) * k, B - (held ? 2120 : MB) * k, held ? -440 * k : 0);
  st.berg = { k, x0, y0: wl + D * .16 - MH * k, MB, MH, grat: x => { const u = klemm((x - x0) / k, 0, MB - 1) / 40, i = Math.floor(u); return wl + D * .16 - (MH - (KAMM[i] + (KAMM[i + 1] - KAMM[i]) * (u - i))) * k; } };
  const hk = held || hochkant, m = MATTE[hk ? "handy" : "breit"], mk = Math.max(D / (hk ? 306 : 255), B / m.W), mx = klemm(B * .5 - m.W / 2 * mk, B - m.W * mk, 0), my = wl - D * (hk ? .633 : .4) - m.HO * mk;
  st.matte = { ...m, k: mk, hk, x0: mx, y0: my };
  /* Bergsee, Absätze am Felskopf (niedrigste Stufe zuerst) und Baumspitzen: Plätze für die Tiere. Maß 1 = 96 Bildpunkte je Meter, wie tiefe() in szene-tiere.js */
  const X = x => mx + x * mk, Y = y => my + y * mk, [sx, sy, srx, sry] = m.see, T = st.teich = { x: X(sx), y: Y(sy), rx: srx * mk * 1.08, ry: Math.max(3, sry * mk) * 1.15 }, sichtbar = p => p.x > 14 && p.x < B - 14;
  wege(st, m, X, Y, T);
  const fuss = Y(m.fels[0][3]), kopf = m.stufen.map(([x, y, k, breite]) => ({ x: X(x), y: Y(y), m: k * mk / 96, breite, fuss, re: true })).filter(sichtbar); st.absaetze = kopf.sort((p, q) => q.y - p.y);
  st.felsen = m.fels.filter(f => f[1] - f[0] > 40).map(f => { const L = m.fuss.filter(p => p[0] >= f[0] && p[0] <= f[1] && p[1] > f[2]); return [X(f[0]), X(f[1]), Y(f[2]), Math.max(Y(f[3]), ...(L.length ? [Y(Math.max(...L.filter(p => p[1] < f[3] + 50).map(p => p[1]), f[3]))] : []))]; });
  st.felsfuss = m.fuss.map(f => ({ x: X(f[0]), y: Y(f[1]) })).filter(p => sichtbar(p) && p.y < hoch - D * (held ? .5 : .1));
  st.steine = m.sitz.map(([x, y, k]) => ({ x: X(x), y: Y(y), m: k * mk / 96 })).filter(sichtbar); st.wipfel = m.wipfel.map(([id, x, y, k]) => ({ id, x: X(x), y: Y(y), m: k * mk / 96 })).filter(p => sichtbar(p) && p.y > 40); st.latschen = m.baum.filter(b => /^latsche/.test(b[0])).map(([id, x, y, h, k]) => ({ id, x: X(x), y: Y(y - h * .8), fuss: Y(y), m: k * mk / 96 })).filter(sichtbar);
  /* Kante der Schulter, auf der man steht: dahinter fällt das Gelände ins Tal ab */
  st.kante = x => { const u = klemm((x - mx) / mk / m.W, 0, .9999) * (m.kante.length - 1), i = Math.floor(u); return my + mk * (m.kante[i] + (m.kante[i + 1] - m.kante[i]) * (u - i)); };
  st.boden = x => { const u = x / B; return hoch - D * (held ? .50 : .14) - D * (held ? .10 : .14) * weich(.60, 1.0, u) - D * (held ? .12 : .16) * weich(.36, .0, u) - S * 7 * (rausch(x / 80 / S, 36) - .5); };
}
/* Wege und Plätze auf der Matte. m.dinge (tools/alpen/dinge.py): je Spalte von 10 Bildpunkten, was dort steht, [oben, unten, Fuß, …].
   Kein Tier setzt den Fuß auf einen Stein, eine Latsche oder in den See. So ist es immer ganz davor oder ganz dahinter, nie halb */
function wege(st, m, X, Y, T) {
  const B = st.breit, D = st.hoch - st.wl, k = st.matte.k, x0 = st.matte.x0, L = m.dinge, sp = 10 * k, nr = x => Math.floor((x - x0) / sp);
  /* je Spalte und Tierlänge einmal gerechnet: die gesperrten Höhen [von, bis, …]. eng: nur die Füße zählen, der Körper darf einen Stein streifen */
  const sperre = new Map(), gesperrt = (x, l, eng) => { const sx = Math.round(x / 3), sl = Math.ceil(l / 5), key = (sx * 400 + sl) * 2 + !!eng, f = eng ? .2 : .5; let q = sperre.get(key); if (q) return q; x = sx * 3; l = sl * 5; q = []; const a = (x - T.x) / (T.rx + l * .3), vor = 1.5 * st.s + l * .03, hin = 2 * st.s + l * .06; if (Math.abs(a) < 1 && st.jahr !== "winter") { const t = (T.ry * 1.04 + l * .04) * Math.sqrt(1 - a * a); q.push([T.y - t, T.y + t]); }
    for (let i = Math.max(0, nr(x - l * f)), e = Math.min(L.length - 1, nr(x + l * f)); i <= e; i++) for (let n = 0; n < L[i].length; n += 3) q.push([Y(L[i][n]) - hin, Y(L[i][n + 2]) + vor]);
    q.sort((a, b) => a[0] - b[0]); const o = []; for (const [a, b] of q) if (o.length && a <= o.at(-1)) o[o.length - 1] = Math.max(o.at(-1), b); else o.push(a, b); sperre.set(key, o); return o; };
  const belegt = st.belegt = (x, y, l = 0, eng) => { const q = gesperrt(x, l, eng); for (let i = 0; i < q.length; i += 2) if (y > q[i] && y < q[i + 1]) return true; return false; };
  const merk = f => { const M = []; return x => { const i = Math.round(x / 2) + 400; return M[i] ??= f(x); }; }, oben = merk(x => st.kante(x) + D * .035), unten = merk(x => st.held ? st.wl + D * .66 : st.boden(x) - 6 * st.s);
  /* Der nächste freie Platz: in wachsenden Ringen, lieber zur Seite als in die Tiefe */
  st.platz = (x, y, l, lo = B * .1, hi = B * .9) => { let eng = false; const gut = (u, v) => v > oben(u) && v < unten(u) && !belegt(u, v, l, eng); for (; ; eng = true) { if (gut(x, y)) return [x, y]; for (let d = 6; d < B * .7; d += 6) for (let i = 0; i < 16; i++) { const a = (i & 1 ? -1 : 1) * (i + 1 >> 1) * Math.PI / 8 + (x < B / 2 ? 0 : Math.PI), u = klemm(x + Math.cos(a) * d, lo, hi), v = y + Math.sin(a) * d * .45; if (gut(u, v)) return [u, v]; } if (eng) return [x, y]; } };
  /* Was die gerade Strecke kostet: ihre Länge, mehr, wo der Körper einen Stein streift, null, wo die Füße darauf träten. Steht der Anfang oder das Ziel selbst ungünstig, darf er heraus */
  const strecke = (a, b, l) => { const w = Math.hypot(b[0] - a[0], (b[1] - a[1]) * 2.5), n = Math.ceil(w / 6); let i = 1, e = n - 1, k = w; const zu = i => belegt(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, l, true); if (belegt(...a, l, true)) while (i < n && zu(i)) { i++; k += 16; } if (belegt(...b, l, true)) while (e > i && zu(e)) { e--; k += 16; } for (; i <= e; i++) { const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; if (belegt(x, y, l)) { if (belegt(x, y, l, true)) return null; k += 15; } if (y < oben(x) || y > unten(x)) k += 4; } return k; };
  /* Netz freier Punkte, je Größe einmal: von jedem zu jedem der kürzeste Weg */
  const netze = new Map(), netz = l => { let N = netze.get(l); if (N) return N; const P = [], nx = 18, ny = 12; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = B * ((i + (j % 2) * .5) / (nx - .5) * 1.2 - .1), o = oben(x), y = o + (unten(x) - o) * j / (ny - 1); if (!belegt(x, y, l, true)) P.push([x, y]); }
    const n = P.length, G = new Float32Array(n * n).fill(1e9), V = new Int16Array(n * n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) V[i * n + j] = j; for (let i = 0; i < n; i++) { G[i * n + i] = 0; for (let j = 0; j < i; j++) { if (Math.abs(P[i][0] - P[j][0]) > B * .3) continue; const k = strecke(P[i], P[j], l); if (k !== null) G[i * n + j] = G[j * n + i] = k; } }
    for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) { const a = G[i * n + k]; if (a < 1e8) for (let j = 0; j < n; j++) { const s = a + G[k * n + j]; if (s < G[i * n + j]) { G[i * n + j] = s; V[i * n + j] = V[i * n + k]; } } } netze.set(l, N = { P, n, G, V }); return N; };
  /* Ecken eines Wegs außen herum, ohne das Ziel. Leer: geradeaus ist frei, null: kein Weg dorthin */
  st.umweg = (a, b, l) => {
    const g = strecke(a, b, l); if (g !== null && g < Math.hypot(b[0] - a[0], (b[1] - a[1]) * 2.5) * 1.1 + 12) return []; const { P, n, G, V } = netz(Math.ceil(l / 12) * 12);
    const nah = q => { const O = P.map((p, i) => [Math.hypot(p[0] - q[0], (p[1] - q[1]) * 2.5), i]).sort((a, b) => a[0] - b[0]), L = []; for (let i = 0; i < Math.min(O.length, 30) && L.length < 7; i++) { const k = strecke(q, P[O[i][1]], l); if (k !== null) L.push([k, O[i][1]]); } return L; }, A = nah(a), E = nah(b); let best = g ?? 1e8, von = -1, bis = -1;
    for (const [k, i] of A) for (const [q, j] of E) { const s = k + q + G[i * n + j]; if (s < best) { best = s; von = i; bis = j; } } if (von < 0) return g === null ? null : []; const W = [a, P[von]]; while (von !== bis) { von = V[von * n + bis]; W.push(P[von]); } W.push(b);
    /* unnötige Ecken weg */
    for (let i = 1; i < W.length - 1;) { const k = strecke(W[i - 1], W[i + 1], l), h = (strecke(W[i - 1], W[i], l) ?? 1e8) + (strecke(W[i], W[i + 1], l) ?? 1e8); if (k !== null && k <= h + 1) { W.splice(i, 1); i = Math.max(1, i - 1); } else i++; }
    /* nicht jedes Mal genau dieselbe Ecke: jeder Weg etwas anders */
    const w = wuerfel(Math.abs(Math.round(a[0] * 31 + a[1] * 7 + b[0] * 17 + b[1] * 3)) + 1); for (let i = 1; i < W.length - 1; i++) for (let n = 0; n < 4; n++) { const p = [W[i][0] + (w() - .5) * B * .11, W[i][1] + (w() - .5) * D * .1]; if (belegt(...p, l) || p[1] < oben(p[0]) || p[1] > unten(p[0])) continue; const e = strecke(W[i - 1], p, l), f = strecke(p, W[i + 1], l); if (e === null || f === null || e + f > ((strecke(W[i - 1], W[i], l) ?? 1e8) + (strecke(W[i], W[i + 1], l) ?? 1e8)) * 1.2 + 20) continue; W[i] = p; break; }
    return W.slice(1, -1);
  };
  /* Was näher steht als ein Fuß auf der Höhe y, liegt über dem Kasten x, o, w breit bis u */
  st.davor = (c, x, o, w, u, y) => { const e = st.felsbild; if (!e || w <= 0 || u <= o) return; let n = 0; c.save(); c.beginPath(); for (let i = Math.max(0, nr(x)), z = Math.min(L.length - 1, nr(x + w)); i <= z; i++) { const q = L[i]; for (let j = 0; j < q.length; j += 3) if (Y(q[j + 2]) > y && Y(q[j]) < u && Y(q[j + 1]) > o) { n++; c.rect(x0 + i * sp - .3, Y(q[j]) - 3, sp + .6, Y(q[j + 1]) - Y(q[j]) + 6); } } if (n) { c.clip(); const fx = e.c.width / e.b, fy = e.c.height / e.h, a = Math.max(x, e.x), b = Math.min(x + w, e.x + e.b), t = Math.max(o, e.y), v = Math.min(u, e.y + e.h); if (b > a && v > t) c.drawImage(e.c, (a - e.x) * fx, (t - e.y) * fy, (b - a) * fx, (v - t) * fy, a, t, b - a, v - t); } c.restore(); };
}
return { lage, meter: wald.meter, MB, MH, MATTE };
})();

/* ---------- Schrift: je Höhe hell oder dunkel, was besser zu lesen ist ---------- */
const KLASSEN = ["hg", "hg-frost", "hg-ton-hell", "hg-ton-dunkel", "hg-oben-hell", "hg-glas-hell", "hg-glas-dunkel", "sz", "sz-nacht", "sz-namen-hell", "sz-held", "sz-bunt"];
function ton() {
  if (st.schlicht) { document.body.classList.remove(...KLASSEN); const m = $('meta[name="theme-color"]'); if (m) m.content = dunkel ? "#1b1d20" : "#faf8f4"; return; }
  const b = document.body, H = document.documentElement.classList, feld = (y0, y1, a, e) => { let mi = 1, ma = 0; for (let i = 0; i <= 3; i++) for (let k = 0; k <= 8; k++) { const l = lum(himmelBei((a + (e - a) * k / 8) * breit, y0 + (y1 - y0) * i / 3)); mi = Math.min(mi, l); ma = Math.max(ma, l); } return 1.05 / (ma + .05) > (mi + .05) / .058; }, lage = (q, a, e) => { const k = $(q)?.getBoundingClientRect(); const o = st.held ? scrollY : 0; return k && k.height && k.bottom + o > 0 && k.top + o < hoch ? [k.top + o, k.bottom + o] : [hoch * a, hoch * e]; };
  const dkl = (r, a = .32, e = .68) => feld(r[0], r[1], a, e); let mitte = dkl(lage(".st-ohne h1", .25, .3)), glas = dkl(lage(".st-such", .33, .4)), namen = dkl(lage(".st-app b", .6, .63), .1, .9), oben = dkl([10, 46], .02, st.handy ? .98 : .14), R = document.documentElement.style;
  if (st.held) glas = namen = gdunkel(); b.classList.toggle("sz-held", !!st.held); R.setProperty("--sz-wl", st.held + "px"); R.backgroundColor = st.held ? css(st.grund) : "";
  b.classList.add("hg", "hg-frost", "sz"); b.classList.toggle("sz-bunt", !!st.bunt); b.classList.toggle("hg-ton-hell", !mitte); b.classList.toggle("hg-ton-dunkel", mitte); b.classList.toggle("hg-oben-hell", !oben); b.classList.toggle("hg-glas-hell", !glas); b.classList.toggle("hg-glas-dunkel", glas); b.classList.toggle("sz-nacht", glas); b.classList.toggle("sz-namen-hell", namen);
  const meta = $('meta[name="theme-color"]'); if (meta && !st.held) meta.content = css(st.bunt ? st.bunt.farbe(0) : st.h.farben[0]); kopfFarbe = "";
}
/* ---------- Bäume am Rand des Vordergrunds: Lage, für die Flächen und die Zeichnung ---------- */
function randbaeume(st, w) {
  const { breit, s: S } = st, handy = st.tal ? !!st.tal.held : st.handy, tr = []; for (const [von, bis, n] of st.wiese ? (handy ? [[-.04, .12, 4]] : [[-.02, .13, 8]]) : handy ? [[-.04, .14, 4], [.87, 1.04, 5]] : [[-.02, .17, 10], [.85, 1.02, 9]]) for (let i = 0; i < n; i++) { const p = von + (bis - von) * (i + w() * .8) / n, rand = von < .3 ? 1 - (p - von) / (bis - von) : (p - von) / (bis - von); tr.push([p * breit, (58 + 128 * rand ** 1.1) * (.78 + w() * .4) * S * (handy ? .9 : 1), w()]); }
  return tr;
}

/* ---------- Flächen: das erste Bild der Landschaft ----------
   Beim Laden steht sofort jede große Form in ihrer Farbe da, ohne Bäume, Wolken und Halme. Darüber blendet szene.js die gezeichnete Landschaft ein.
   Neue Landschaft: eine Funktion unter ihrer id (ORTE). Sie bekommt st (samt lage()) und gibt die Flächen von hinten nach vorn zurück:
     oben   Oberkante, x → y in Bildpunkten (oder umriss: [[x, y], …], eine geschlossene Form)
     f      Farbe bei Tag [oben, unten]; Licht, Dämmerung und Nacht rechnet flaechen() dazu
     hoehe  so weit reicht der Verlauf von f und dunst nach unten
     dunst  Schleier in der Farbe des Horizonts [oben, unten], tiefe 0 (fern) bis 1 (vorn): beides wie in der Zeichnung
     f gemessen: platz = Stelle in FARBE, nr = Nummer der Ebene in szene.js, -1 = die vorderste
     unten  Unterkante (sonst: Wasserlinie, bei tiefe 1 der untere Rand) · baeume [[x, Fuß, Höhe], …] als spitze Formen
   Oder eine Funktion (c, licht) für etwas Besonderes, etwa Wasser. Die Farben sind an der fertigen Zeichnung gemessen: tools/flaechen_farben.js */
const FARBE = /*FARBE*/{
  see: {
    fruehling: [["#808f8d","#808f8d"],["#536a4b","#536a4b"],["#497734","#425d2b"],["#688641","#688641"],["#5e812c","#517326"]],
    sommer: [["#708084","#708084"],["#485d4a","#485d4a"],["#274929","#32452b"],["#5f7441","#5f7441"],["#617233","#52642c"]],
    herbst: [["#87919a","#87919a"],["#786650","#786650"],["#876b2f","#693f2b"],["#83793f","#83793f"],["#7d7137","#685e2c"]],
    winter: [["#a7bdb9","#a7bdb9"],["#7e8f8b","#7e8f8b"],["#4f6056","#5f665f"],["#a0ada0","#a0ada0"],["#b3bda7","#baccc3"]],
  },
  wiese: {
    fruehling: [["#899797","#899797"],["#637b5b","#637b5b"],["#577d4f","#416224"],["#7b9762","#7b9762"],["#658833","#5b7f2e"],["#89aa53","#4e741b"]],
    sommer: [["#78888c","#78888c"],["#586d5a","#586d5a"],["#446149","#263d1f"],["#628352","#628352"],["#65763a","#5f7035"],["#849953","#5b642e"]],
    herbst: [["#8d98a3","#8d98a3"],["#8e7762","#8e7762"],["#8d8d4f","#713a21"],["#928251","#928251"],["#7e733a","#7e6d37"],["#9c954e","#705e2d"]],
    winter: [["#acc1be","#acc1be"],["#8c9d99","#8c9d99"],["#57695e","#5f675e"],["#a3afb7","#a3afb7"],["#a0a790","#c2d3ca"],["#d6edea","#a0a282"]],
  },
  kueste: {
    fruehling: [["#c7ba98","#c7ba98"],["#889567","#889567"],["#b5b287","#e6d2b6"]],
    sommer: [["#cabb93","#cabb93"],["#839166","#839166"],["#b3b184","#ecd5b1"]],
    herbst: [["#cdb485","#cdb485"],["#a38353","#a38353"],["#cbb37b","#e3caa2"]],
    winter: [["#c3beb2","#c3beb2"],["#a6a086","#a6a086"],["#c7bea7","#d2cdc5"]],
  },
  wald: {
    fruehling: [["#7b9477","#7b9477"],["#6e8964","#6e8964"],["#50623c","#4a5c42"],["#9ba36d","#89a362"],["#768b4d","#5f7750"]],
    sommer: [["#64856d","#64856d"],["#4c6e4e","#4c6e4e"],["#3a4e33","#36493a"],["#969e68","#889c5d"],["#667f46","#586f48"]],
    herbst: [["#9c896b","#9c896b"],["#8f6a43","#8f6a43"],["#5d4d2c","#4d4133"],["#af9e63","#ac9b54"],["#867641","#7a7342"]],
    winter: [["#cad4e2","#9aa9b9"],["#8898a0","#8898a0"],["#737867","#636b5f"],["#dce1dc","#d8ded8"],["#dce0d8","#d8ddd6"]],
  },
  alpen: {
    fruehling: [["#cbcbc0","#88917b"],["#979972","#b3b171"],["#929581","#aea98f"],["#93a6a6","#879b98"]],
    sommer: [["#c2c3b8","#808c76"],["#858e63","#97a561"],["#8f9380","#aaa78e"],["#8ba0a0","#7d9490"]],
    herbst: [["#c5c1b5","#898c70"],["#a29163","#e6c070"],["#949480","#b2a88e"],["#93a3a0","#869591"]],
    winter: [["#c2c2c0","#abaeab"],["#bec1bf","#e9ecee"],["#acaeaa","#bcbbb5"]],
  },
}/**/;
/* Meer: tief und flach (wie MEER in szene-kueste.js), Sand trocken und nass */
const NASS = { fruehling: ["#3f7389", "#86b5ae", "#ead9b8", "#a6977f"], sommer: ["#2f7896", "#8cc6bb", "#f0ddb6", "#a8997e"], herbst: ["#34728f", "#8ac2bb", "#ecd3a6", "#a8957a"], winter: ["#4a6577", "#93a7a9", "#dcd8ce", "#9d9282"] };
const farben = (ort, st) => FARBE[ort]?.[st.jahr] || [];
const FLAECHEN = {
  see: st => { const F = farben("see", st); return [...huegel(st, F), spiegeln, { oben: st.boden, f: F[4], platz: 4, nr: -1, hoehe: st.hoch - st.wl, tiefe: 1, baeume: randbaeume(st, wuerfel(91)).map(([x, h]) => [x, st.boden(x) + 6, h]) }]; },
  wiese: st => { const F = farben("wiese", st), D = st.hoch - st.wl; return [...huegel(st, F),
    { oben: x => st.wl - 5 * st.s - 2 * st.s * Math.sin(x / st.s / 170), unten: st.hoch, f: F[5], platz: 5, nr: 4, hoehe: D, dunst: [.03, 0], tiefe: .85 },
    { oben: st.boden, f: F[4], platz: 4, nr: -1, hoehe: D * .8, tiefe: 1, baeume: randbaeume(st, wuerfel(91)).map(([x, h]) => [x, st.boden(x) + 6, h]) }, wegFlaeche]; },
  wald: st => { const F = farben("wald", st), W = st.lichtung, S = st.s, D = st.hoch - st.wl, B = st.breit, dicht = x => W.kante(x) - W.hoehe(x) * (.60 + .22 * rausch(x / S / 26, 5));
    return [{ oben: x => st.wl - HUEGEL[1](x, S, B), f: F[0], platz: 0, nr: 0, hoehe: 170 * S, von0: st.wl - 170 * S, dunst: [.36, .82], tiefe: .25 }, { oben: x => st.wl - wald.ferne(x, S, B) - 20 * S, f: F[1], platz: 1, nr: 1, hoehe: 110 * S, von0: st.wl - 110 * S, dunst: [.42, .60], tiefe: .4 },
      { oben: dicht, unten: st.wl + D * .12, f: F[2], platz: 2, nr: 2, hoehe: 300 * S, dunst: [.12, .16], tiefe: .7, baeume: W.hinten.filter(b => b.r === 0).map(b => [b.x, b.y, b.h]) },
      { oben: W.kante, unten: st.hoch, f: F[3], platz: 3, nr: 3, hoehe: D, dunst: [.16, 0], tiefe: .85, baeume: W.mitte.filter(b => !b.ding).map(b => [b.x, b.y, b.h]) }, { umriss: st.teich.rand.filter((_, i) => i % 9 === 0).map(p => [p.x, p.y]), f: { fruehling: ["#5f684f", "#788968"], sommer: ["#565e49", "#6f8266"], herbst: ["#676248", "#828366"], winter: ["#999ea1", "#a9aead"] }[st.jahr], hoehe: st.teich.ry * 2, von0: st.teich.y - st.teich.ry, tiefe: .9 }, { oben: st.boden, f: F[4], platz: 4, nr: -1, hoehe: D * .7, tiefe: 1 }, ...(st.jahr === "winter" ? [] : [{ umriss: spechtkrone(st), f: F[2], hoehe: st.hoch, tiefe: .9 }]), { umriss: spechtstamm(st), f: STAMM[st.jahr], hoehe: st.hoch, tiefe: 1 }]; },
  /* Fluss, Farben von Hand abgelesen (gerechnetes Bild ohne Ebenen): ferne Bäume, Wasser, Blick unter Wasser, zuletzt die dunklen Ufer an beiden Rändern */
  fluss: st => { const y = st.fluss.horizont, S = st.s, D = st.hoch - st.wl, W = { fruehling: ["#5f704a", "#6e7760", "#6b7161", "#42443b", "#4b622a", "#373e2d"], sommer: ["#50604a", "#676d5d", "#5a6053", "#3c3f36", "#40522d", "#383e32"], herbst: ["#7a6b4c", "#887f66", "#80775f", "#3f4037", "#92692d", "#4c4031"], winter: ["#7b7f7a", "#6a6d66", "#62655f", "#3c3d36", "#605f54", "#454a44"] }[st.jahr], rand = x => Math.abs(x / st.breit - .5) * 2, wild = x => .85 + .3 * rausch(x / 46 / S, 3);
    const A = y * { breit: .75, tablet: .32, hoch: .42 }[st.fluss.K.id];   // Höhe der Bäume am Rand
    return [{ oben: x => y - A * (.18 + .5 * weich(.2, .75, rand(x))) * wild(x), f: [W[0], W[0]], hoehe: A * .7, dunst: [.08, .02], tiefe: .5, unten: st.hoch }, { oben: () => y + 4 * S, f: [W[1], W[1]], hoehe: st.wl - y, dunst: [0, 0], tiefe: .9, unten: st.hoch }, { oben: () => st.wl, f: [W[2], W[3]], hoehe: D, tiefe: 1, dunst: [0, 0] },
      ...[-1, 1].map(r => { const X = q => r < 0 ? q * st.breit : (1 - q) * st.breit, L = [[X(-.01), st.hoch]]; for (let i = 0; i <= 24; i++) { const q = -.01 + i / 24 * .26; L.push([X(q), y - A * (1 - weich(.03, .25, q)) * wild(X(q)) + (st.wl - y) * weich(.12, .25, q)]); } for (let i = 1; i <= 8; i++) L.push([X(.25 - .17 * Math.sin(i / 8 * 1.57)), st.wl + D * (1 - Math.cos(i / 8 * 1.57))]); return { umriss: L, f: [W[4], W[5]], hoehe: st.hoch - y + A, von0: y - A, dunst: [0, 0], tiefe: 1 }; })]; },
  /* Farben von Hand abgelesen: Fels, Wald und Matte sind ein gerechnetes Bild ohne Ebenen, das Werkzeug misst hier nicht */
  alpen: st => { const F = farben("alpen", st), B = st.berg, D = st.hoch - st.wl, M = st.matte, X = x => M.x0 + x * M.k, Y = y => M.y0 + y * M.k, fels = M.fels.filter(f => f[1] - f[0] > 86).map(([a, b, o, u], nr) => { if (!nr) return { umriss: [[X(a), Y(u)], ...M.sitz.slice(0, 14).map(p => [X(p[0]), Y(p[1])]), [X(b), Y(u - (u - o) * .1)], [X(b - (b - a) * .08), Y(u)]], f: F[2], hoehe: Y(u) - Y(o), von0: Y(o), tiefe: .85 }; const m = (a + b) / 2, r = (b - a) / 2, P = []; for (let i = 0; i <= 16; i++) { const w = Math.PI * (1 - i / 16), q = Math.abs(Math.cos(w)) ** .55 * Math.sign(Math.cos(w)); P.push([X(m + r * q), Y(u - (u - o) * Math.sin(w) ** .5 * (.86 + .14 * rausch(i * .8 + a, 3)))]); } return { umriss: P, f: F[2], hoehe: Y(u) - Y(o), von0: Y(o), tiefe: .85 }; });
    const see = st.jahr === "winter" ? [] : [{ umriss: Array.from({ length: 40 }, (_, i) => [st.teich.x + Math.cos(i * .157) * st.teich.rx, st.teich.y + Math.sin(i * .157) * st.teich.ry]), f: F[3], hoehe: st.teich.ry * 2, von0: st.teich.y - st.teich.ry, tiefe: .5 }];
    return [{ oben: B.grat, unten: st.hoch, f: F[0], hoehe: st.wl - B.y0, von0: B.y0, dunst: st.held ? [.12, .20] : [.55, .05], tiefe: .1 }, { oben: st.kante, unten: st.hoch, f: F[1], hoehe: D, dunst: [.12, 0], tiefe: .85, baeume: M.baum.filter(b => !/^latsche/.test(b[0])).map(b => [X(b[1]), Y(b[2]), b[3] * M.k]) }, ...see, ...fels]; },
  kueste: st => { const F = farben("kueste", st), D = st.hoch - st.wl; return [meerFlaeche,
    { umriss: duenenZug(), f: F[0], platz: 0, nr: 1, hoehe: D, dunst: [.30, 0], tiefe: .55 },
    { oben: st.boden, bis: .5, f: F[1], platz: 1, nr: -1, hoehe: D, tiefe: 1 }, { oben: st.boden, von: .5, f: F[2], platz: 2, nr: -1, hoehe: D, tiefe: 1 }]; },
  /* Schilf: Farben von Hand, denn das Schilf rechnet die Grafikkarte, flaechen_farben.js misst dort nichts */
  schilf: st => { const S = st.s, B = st.breit, D = st.hoch - st.wl, n = monatstag(st.d), K = KLEID[st.jahr], [a, b] = schilffarbe(n), hoch = n > 98 && n < 335 ? .10 + .90 * weich(96, 186, n) ** .85 : .84, alt = n < 98 || n >= 335 ? 1 : 1 - .86 * weich(130, 200, n);
    const insel = i => { const m = schilf.meter(st, st.wl + D * i.t), h = i.h * m * (st.held ? .90 : .76) * Math.max(hoch, alt * .84), rand = i.von <= 0 || i.bis >= 1 ? .045 : st.held ? .03 : .012, x0 = (i.von - (i.von > 0 ? rand : 0)) * B, x1 = (i.bis + (i.bis < 1 ? rand : 0)) * B, y = st.wl + D * i.t, L = []; for (let j = 0; j <= 30; j++) { const u = j / 30, r = Math.min(i.von <= 0 ? 1 : u, i.bis >= 1 ? 1 : 1 - u) * 2; L.push([x0 + (x1 - x0) * u, y - D * i.t * .10 * (1 - weich(0, .7, r)) - h * (.25 * weich(0, .06, r) + .75 * weich(0, .55, r)) * (1 + .14 * rausch(u * 6, i.t * 40))]); } for (let j = 10; j >= 0; j--) { const u = j / 10, r = Math.min(i.von <= 0 ? 1 : u, i.bis >= 1 ? 1 : 1 - u) * 2; L.push([x0 + (x1 - x0) * u, y - D * i.t * .10 * (1 - weich(0, .7, r))]); } return { umriss: L, f: [a, b], hoehe: h * 1.1, dunst: i.t < .3 ? [.14, .10] : [.03, 0], tiefe: .85 }; };
    const I = [...st.schilfland.inseln].sort((p, q) => p.t - q.t).map(insel);
    return [{ oben: x => st.wl - HUEGEL[1](x + 300 * S, S, B) * (st.held ? .72 : .62), f: [K.wald, K.wald], hoehe: 170 * S, von0: st.wl - 170 * S, dunst: [.55, .80], tiefe: .15 },
      { oben: x => st.wl - S * (14 + 40 * fbm(x / B * 5.5 + 2.1, 3.3, 3)), f: [K.wald, K.wald], hoehe: 60 * S, von0: st.wl - 60 * S, dunst: [.34, .46], tiefe: .5 }, { oben: x => st.wl - S * 9, f: [a, a], hoehe: 12 * S, dunst: [.18, .20], tiefe: .6 }, spiegeln, (c, { L }) => schilfspiegel(c, I, b, L), ...I]; },
};
/* Tag im Jahr und mittlere Farbe des Schilfs oben und unten */
const monatstag = d => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 1)) / 864e5) + 1;
const schilffarbe = n => { const P = [[0, [178, 158, 118], [104, 86, 58]], [100, [178, 158, 118], [104, 86, 58]], [150, [150, 146, 96], [82, 88, 54]], [195, [96, 134, 78], [52, 76, 46]], [242, [106, 132, 80], [58, 76, 46]], [288, [186, 154, 74], [66, 54, 30]], [306, [176, 146, 80], [102, 82, 44]], [335, [178, 158, 118], [104, 86, 58]], [367, [178, 158, 118], [104, 86, 58]]], i = Math.max(1, P.findIndex(p => p[0] >= n)), q = (n - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); const x = c => "#" + c.map(v => Math.round(v).toString(16).padStart(2, "0")).join(""); return [x(mix(P[i - 1][1], P[i][1], q)), x(mix(P[i - 1][2], P[i][2], q))]; };
/* Gebirge, Waldhang, Hügel und Ufer hinter Wasser und Wiese */
function huegel(st, F) {
  const S = st.s, o = (nr, d = 0) => x => st.wl - HUEGEL[nr](x, S, st.breit) - d * S;
  return [{ oben: o(0), f: F[0], platz: 0, nr: 0, hoehe: 290 * S, von0: st.wl - 290 * S, dunst: [.55, .55], tiefe: .1 }, { oben: o(1), f: F[1], platz: 1, nr: 1, hoehe: 170 * S, von0: st.wl - 170 * S, dunst: [.16, .16], tiefe: .25 },
    { oben: x => o(2, 6 + 7 * rausch(x / S / 9, 2))(x), f: F[2], platz: 2, nr: 2, hoehe: 122 * S, von0: st.wl - 122 * S, dunst: [.06, .06], tiefe: .5 }, { oben: x => o(3, 9 * weich(.40, .52, fbm(x / S / 130 + 21, 3.3, 3)) * (.6 + .8 * rausch(x / S / 11, 5)))(x), f: F[3], platz: 3, nr: 3, hoehe: 74 * S, von0: st.wl - 74 * S, dunst: [.03, .03], tiefe: .8 }];
}
/* Wasser: das Bild darüber gespiegelt, nach vorn dunkler */
function spiegeln(c, { L }) {
  const { wl, held } = st, D = hoch - wl, k = c.canvas.width / breit; c.save(); c.beginPath(); c.rect(0, wl, breit, D + 1); c.clip(); c.translate(0, wl); c.scale(1, -1 / 1.55);
  c.drawImage(hi, 0, 0, hi.width, hi.height * wl / hoch, 0, -wl, breit, wl); c.drawImage(c.canvas, 0, 0, c.canvas.width, wl * k, 0, -wl, breit, wl); c.restore();
  const t = mix([24, 52, 74], [8, 14, 30], st.dunkelheit).map((v, i) => v * (.35 + .65 * L[i])), G = c.createLinearGradient(0, wl, 0, hoch); G.addColorStop(0, css(t, .06)); G.addColorStop(1, css(t, st.jahr === "winter" ? .30 : .38)); c.fillStyle = G; c.fillRect(0, wl, breit, D + 1);
}
/* Im Schilf ist das Wasser dunkler und grünlich, und die Schilfinseln I spiegeln sich darin */
function schilfspiegel(c, I, farbe, L) {
  const { wl } = st, wi = st.jahr === "winter", ot = st.jahr === "herbst", W = { fruehling: "#55685a", sommer: "#4f6a4c", herbst: "#86683a", winter: "#66717a" }[st.jahr], G = c.createLinearGradient(0, wl, 0, hoch), t = rgb(W).map((v, i) => v * L[i]); G.addColorStop(0, css(t, wi ? .20 : ot ? .5 : .36)); G.addColorStop(1, css(t, wi ? .06 : ot ? .5 : .16)); c.fillStyle = G; c.fillRect(0, wl, breit, hoch - wl + 1);
  c.fillStyle = css(rgb(farbe).map((v, i) => v * L[i]), wi ? .20 : .46); for (const { umriss: U } of I) { const y = Math.max(...U.map(p => p[1])); c.beginPath(); U.forEach(([x, v]) => c.lineTo(x, y + (y - v) * .8)); c.closePath(); c.fill(); }
}
/* Feldweg der Wiese als ein ruhiges Band */
function wegFlaeche(c, { L, gegen }) {
  const wi = st.jahr === "winter", s = 1 - (st.tal ? 0 : wi ? .16 : .42) * gegen, f = wi ? [186, 199, 219] : mix([199, 179, 141], rgb(KLEID[st.jahr].boden), .14), P = []; for (let y = st.weg.von; y <= hoch + 8; y += 4) P.push([st.weg(y), y]);
  c.beginPath(); P.forEach(([p, y]) => c.lineTo(p.x - p.b / 2, y)); P.reverse().forEach(([p, y]) => c.lineTo(p.x + p.b / 2, y)); c.closePath(); c.fillStyle = css(f.map((v, i) => v * L[i] * s), wi ? .5 : 1); c.fill();
}
/* Meer: hinten dunkler, vorn flach und heller, davor der Strand bis zur Wasserlinie von jetzt */
function meerFlaeche(c) {
  const { wl, h } = st, L = h.licht, him0 = .28 * h.tief * (st.g.sonne ? 1 : .5), D = hoch - wl, F = NASS[st.jahr], li = f => rgb(f).map((v, i) => v * L[i]), him = mix(h.farben[2], h.farben[1], .5), zug = (d, c0) => { c.beginPath(); c.moveTo(-5, hoch + 5); for (let x = -5; x <= breit + 6; x += 8) c.lineTo(x, kueste.linie(x, d, c0)); c.lineTo(breit + 6, hoch + 5); c.closePath(); };
  const G = c.createLinearGradient(0, wl, 0, hoch); G.addColorStop(0, css(mix(li(F[0]), him, .62 + him0))); G.addColorStop(.35, css(mix(li(F[0]), him, .34 + him0))); G.addColorStop(1, css(mix(li(F[1]), him, .30 + him0))); c.fillStyle = G; c.fillRect(0, wl, breit, D + 1);
  zug(0); c.fillStyle = css(mix(li(F[3]), him, .18)); c.fill(); zug(0, kueste.P.c0); c.fillStyle = css(li(F[2]).map(v => v * (1 - .2 * h.tief))); c.fill();
}
/* Dünenkette am Strand entlang: Kamm von hinten nach vorn, Fuß wieder zurück */
function duenenZug() {
  const K = kueste, kamm = [], fuss = []; for (let l = 1500; l > 14; l *= .96) { const p = K.ort(46, l, K.hoeheB(46, l)), q = K.ort(21, l, 0); if (p.z > 3 && p.x < breit * 3) kamm.push([p.x, p.y]); if (q.z > 3 && q.x < breit * 3) fuss.push([q.x, q.y]); }
  return [...kamm, ...fuss.reverse()];
}
/* Ort des Spechtbaums im Wald: k Bildpunkte je Meter, Fuß bei x, y. Er steht als einzelner Baum am Rand der Lichtung, ganz zu sehen und nicht vorn am Bildrand, und so weit rechts, dass die Höhlen neben den Kacheln frei bleiben.
   Im Hochformat reichen die Kacheln bis an den Rand, dort liegen die Höhlen um tief Meter weiter unten */
function spechtOrt(st) {
  const b = st.breit, y = st.wl + (st.hoch - st.wl) * (st.held ? .42 : .29), k = (y - (st.held ? 74 : st.hoch * .15)) / 7.7; if (st.held) return { k, x: b - 1.0 * k, y, tief: 0 };
  if (st.hoch > b * 1.1) { const q = Math.min(k, b * .096); return { k: q, x: b - 1.1 * q, y, tief: .9 }; }
  return { k, x: Math.min(b - .5 * k, Math.max(b - 1.75 * k, b >= 1100 ? b / 2 + 526 + .62 * k : 0)), y, tief: 0 };
}
/* Laub des Spechtbaums als eine ruhige Fläche, im Winter ist er kahl */
function spechtkrone(st) {
  const { k, x, y } = spechtOrt(st), P = []; for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283185, r = .86 + .26 * rausch(Math.cos(a) * 3 + 9, Math.sin(a) * 3 + 9) + .08 * rausch(i * .9, 4); P.push([x + (.05 + Math.cos(a) * 1.75 * r) * k, y - (5.65 + Math.sin(a) * 2.15 * r) * k]); } return P;
}
/* Stamm des Spechtbaums: [Höhe, links, rechts] in Metern */
const STAMM = { fruehling: ["#7e826c", "#7e826c"], sommer: ["#7e826c", "#7e826c"], herbst: ["#80846d", "#80846d"], winter: ["#70735c", "#7f836b"] };
function spechtstamm(st) {
  const { k, x, y } = spechtOrt(st), U = [[-.15, -.98, .95], [0, -.88, .86], [.1, -.69, .67], [.3, -.49, .48], [.6, -.38, .37], [1, -.34, .33], [1.6, -.32, .29], [2.2, -.33, .26], [2.8, -.40, .27], [3.1, -.40, .30], [3.6, -.40, .17], [4.2, -.30, .10], [4.8, -.28, .03], [5.6, -.24, -.03], [6.6, -.17, -.11]];
  return [...U.map(u => [x + u[1] * k, y - u[0] * k]), ...U.reverse().map(u => [x + u[2] * k, y - u[0] * k])];
}
/* Umriss und Lage des Farbverlaufs einer Fläche */
function verlauf(e) {
  const vorn = e.tiefe === 1, unten = e.unten ?? (vorn ? hoch : st.wl + 1), a = (e.von ?? 0) * breit - (e.von ? 0 : 6), b = (e.bis ?? 1) * breit + (e.bis ? 0 : 6), U = e.umriss || Array.from({ length: Math.ceil((b - a) / 5) + 1 }, (_, i) => { const x = Math.min(b, a + i * 5); return [x, e.oben(x)]; });
  return { unten, U, o0: e.von0 ?? Math.max(vorn ? 0 : st.wl - 60 * st.s, Math.min(...U.map(p => p[1]))) };
}
/* Zeichnet die Flächen in das Bild .sz-fl, mit demselben Licht wie land() in szene.js */
function flaechen(st, dpr = 1) {
  if (st.bunt) return SzBunt.grund(el, st);
  const c = fl.getContext("2d"), liste = st.jahr && !st.schlicht ? FLAECHEN[st.ort]?.(st) : null, k = dpr; el.classList.remove("fertig"); masse(fl, breit * k, hoch * k); c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, breit, hoch); if (!liste) return;
  const { h, wl, g } = st, wi = st.jahr === "winter", mi = (h.licht[0] + h.licht[1] + h.licht[2]) / 3, L0 = wi ? mix(h.licht, mix([mi * .98 + .03, mi * .96 + .03, mi * 1.1 + .05], [mi * .82, mi * 1.02, mi * 1.75], h.nacht), .75) : h.licht, L = st.alpen ? L0.map((v, i) => v * (1 - [.24, .22, .20][i] * klemm(((wi ? 14 : 28) - h.H) / 10) * klemm((h.H + 3) / 4) + [.36, .28, .06][i] * h.nacht)) : L0, /* tief stehende Sonne: die Berge werfen lange Schatten */ hor = mix(h.farben[2], h.farben[1], .35), gegen = h.tief * (g.sonne ? 1 : .4);
  for (const e of liste) {
    if (typeof e === "function") { e(c, { L, hor, gegen }); continue; }
    const { unten, o0, U } = verlauf(e);
    const s = 1 - (st.tal ? 0 : wi ? .16 : st.meer ? .20 : .42) * gegen * e.tiefe, [da, db] = e.dunst || [0, 0], farbe = t => { const f = mix(rgb(e.f?.[0] || "#808080"), rgb(e.f?.[1] || "#808080"), t).map((v, i) => v * L[i] * s); return css(mix(f, hor, da + (db - da) * klemm((t - .1) / .9))); };
    const G = c.createLinearGradient(0, o0, 0, o0 + e.hoehe); for (let i = 0; i <= 4; i++) G.addColorStop(i / 4, farbe(i / 4)); c.fillStyle = G;
    const zug = () => { c.beginPath(); if (e.umriss) { U.forEach(p => c.lineTo(...p)); return c.closePath(); } c.moveTo(U[0][0], unten + 1); for (const p of U) c.lineTo(p[0], Math.min(p[1], unten + 1)); c.lineTo(U.at(-1)[0], unten + 1); c.closePath(); };
    if (e.baeume) { c.save(); c.fillStyle = farbe(0); for (const [x, y, hh] of e.baeume) { const m = hh * .19; c.fillStyle = css(rgb(e.baum || BAUM[st.jahr]).map((v, i) => v * L[i] * s)); c.beginPath(); c.moveTo(x, y - hh); c.quadraticCurveTo(x + m * .35, y - hh * .45, x + m, y); c.lineTo(x - m, y); c.quadraticCurveTo(x - m * .35, y - hh * .45, x, y - hh); c.fill(); } c.restore(); }
    zug(); c.fill();
    if (st.zeit && g.sonne && h.tief > .03) { const R = breit * .42, m = o0 + (unten - o0) * .5, A = c.createRadialGradient(g.x, m, 0, g.x, m, R), q = .55 * h.tief * (1 - e.tiefe * .72) * (st.dunkel ? .3 : 1); A.addColorStop(0, css(h.schein, q)); A.addColorStop(1, css(h.schein, 0)); c.fillStyle = A; zug(); c.fill(); }
  }
}
const BAUM = { fruehling: "#4a6852", sommer: "#3b5a4b", herbst: "#435240", winter: "#4c626c" };

/* Bild einer Landschaft holen. Nach 15 Sekunden oder einem Fehler geht es ohne weiter (fertig, img leer), kommt es später doch noch, ruft es dann() wieder auf */
function hole(url, dann) {
  const e = { img: null, fertig: false }, weiter = img => { if (e.fertig && !img) return; e.fertig = true; e.img = img; dann(); };
  const los = n => { const img = new Image(); img.src = url; img.decode().then(() => weiter(img), () => { weiter(null); if (n < 6) setTimeout(los, 4000 * 2 ** n, n + 1); }); };
  los(0); setTimeout(() => weiter(null), 15000); return e;
}
/* Takt und Schärfe für bewegtes Wasser (Fluss, See). Vor dem Einblenden misst messe(), was ein Bild die Grafikkarte kostet. Danach steht fest, ob es mit dem Bildschirm läuft (60 je Sekunde) oder 30-mal,
   und wie fein. Unterwegs zählt der Mittelwert: Zu langsam heißt sofort gröber, denn weiches Wasser verträgt das, Ruckeln nicht. Nur wenn auch das gröbste nicht reicht, wird es langsam (10 je Sekunde), sonst stockt die ganze Seite */
const FEIN = [1, .8, .66, .55, .45];
function wassertakt(groesse) {
  let i = 0, ms = 26, letzt = 0, n = 0, s = 0, zu = 0, ab = 0, wofuer = "";
  const W = {
    get fein() { return FEIN[i]; }, get schnell() { return ms < 20; }, get lahm() { return ms > 60 ? 3 : i > 2 ? 2 : 0; }, get stand() { return { fein: FEIN[i], ms }; }, neu() { letzt = n = s = zu = 0; ab = 0; },
    messe(gl, male, st) {
      const k = [st.breit, st.hoch, devicePixelRatio].join(); W.neu(); if (k === wofuer) return; wofuer = k; i = 0; ms = 26; groesse();
      const p = new Uint8Array(4), z = () => { const a = performance.now(); male(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); return performance.now() - a; }; z(); let k1 = z(); if (k1 < 60) k1 = Math.min(k1, z(), z());
      if (k1 < 2 && !st.held) ms = 13; while (i < 2 && k1 * FEIN[i] ** 2 > 9) i++; if (i) groesse();
    },
    /* true: jetzt ist ein Bild dran */
    dran(t) {
      const d = t - letzt; if (letzt && d < ms) return false; const erst = !letzt; letzt = t; ab ||= t + 2500; if (erst || d > 400 || t < ab) return true; s += d; if (++n < 40) return true;
      const m = s / n; n = s = 0; if (ms < 20) { if (m > 21) ms = 26; } else if (ms < 60 && m > 39) { if (i < FEIN.length - 1) { i++; groesse(); } else if (m > 62 && ++zu > 1) ms = 95; } return true;
    } }; return W;
}
return { wassertakt, tal, hole, wuerfel, klemm, weich, TAB, rausch, fbm, grat, rgb, mix, css, lum, leinwand, masse, sonne, JAHR, ORTE, ortAm, KLEID, HUEGEL, KLASSEN, mondAlter, hell, licht, himmelBei, masseSeite, held, randbaeume, kueste, wald, fluss, schilf, alpen, bergJahr, baue, stell, lageJetzt: () => st, ton, rand, randWeg, flaechen, verlauf, spechtOrt, liste: st => FLAECHEN[st.ort]?.(st).filter(e => typeof e === "object") || [],
  /* szene.js ist da: ab jetzt zählt, was wirklich geladen ist */ geladen: () => { vorab = false; } };
})();
