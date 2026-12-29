/* Heranzoomen: Tippt man auf der Startseite ein Tier oder eine Pflanze an, fährt die Kamera hin. Erst raten, dann den Namen aufdecken.
   Aufruf durch js/sammlung.js:
     Nah.vor(treffer)   Finger liegt auf: Modell schon rechnen
     Nah.auf(treffer, { A Artbeschreibung, kleid Text, frage, aufgedeckt() → true wenn neu, ziel Adresse in der Sammlung }) → false, wenn das Gerät es nicht kann (dann Namensschild)
   Treffer der Quellen, nur für das Heranzoomen: Vögel (szene-voegel.js) m, z, bf Bildausschnitt, k Maß, bild; Säugetiere (szene-tiere.js) dazu haltung und ganz (deren Bildausschnitt, daraus die Größe im Bild); Pflanzen (szene-pflanzen.js) p, nachbarn.
   Gezeichnet wird in js/nah-bild.js (dort steht die Raumrechnung), das räumliche Tier rechnet js/nah-werkstatt.js. */
window.Nah = (() => {
"use strict";
const klemm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), misch = (a, b, t) => a + (b - a) * t, weich = (a, b, x) => { const t = klemm((x - a) / (b - a)); return t * t * (3 - 2 * t); }, TAU = Math.PI * 2;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])), wuerfel = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const lw = (b, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(b)); c.height = Math.max(1, Math.round(h)); return c; }, hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255].map(v => v / 255); };
const RUHE = matchMedia("(prefers-reduced-motion:reduce)"), GROB = matchMedia("(pointer:coarse)").matches;

/* ---------- Werkstatt neben der Seite ---------- */
let arbeiter = null, nr = 0; const wartet = new Map(), fertig = new Map();
function modell(id, art) {
  const k = id + "|" + art; if (fertig.has(k)) return fertig.get(k); const p = new Promise((ja, nein) => { if (!arbeiter) { arbeiter = new Worker("js/nah-werkstatt.js"); arbeiter.onmessage = ({ data }) => { const w = wartet.get(data.nr); wartet.delete(data.nr); if (w) data.fehler ? w[1](new Error(data.fehler)) : w[0](data); }; arbeiter.onerror = e => { for (const w of wartet.values()) w[1](e); wartet.clear(); arbeiter = null; }; } wartet.set(++nr, [ja, nein]); arbeiter.postMessage({ nr, id, art }); });
  fertig.set(k, p); p.catch(() => { }); while (fertig.size > 2) fertig.delete(fertig.keys().next().value); return p;
}
/* In einer ruhigen Minute alles bereitlegen, was beim ersten Antippen sonst stocken würde: Zeichenprogramme der Grafikkarte und Werkstatt */
function vorwaermen() { if (!document.body.classList.contains("startseite") || !kann()) return; R ||= NahBild.neu(document.createElement("canvas"), GROB); modell("", "vorab").then(d => R?.tierProgramm(d.FS)).catch(() => { }); }
addEventListener("load", () => setTimeout(() => (window.requestIdleCallback || setTimeout)(() => { try { vorwaermen(); } catch (e) { console.error(e); } }), 3000));
const artVon = t => t.z?.loch ? "loch:" + (/x\d/.exec(t.z.fr || "")?.[0] || (/jung/.test(t.m.b.n) ? "x7" : "x1")) : t.haltung ? "stand:" + t.haltung : t.z.luft ? "flug" : t.z.nass ? "wasser" : t.m.nur && !/^[skzp]$/.test(t.m.nur) ? "sitz" : "stand";   // sitz: auf dem Ast, Zehen umgreifen ihn
function vor(t) { if (t?.m?.b && t.z && kann()) modell(t.m.b.n, artVon(t)); if (!R && kann()) setTimeout(() => R || (R = NahBild.neu(document.createElement("canvas"), GROB)), 0); }

let R = null, geht; const kann = () => geht ??= !!window.NahBild && !!window.Worker && (() => { try { const g = document.createElement("canvas").getContext("webgl2"); g?.getExtension("WEBGL_lose_context")?.loseContext(); return !!g; } catch { return false; } })();

/* ---------- Landschaft der Startseite in ein Bild ---------- */
function landschaft(st, H, pflanzen, ohneBaum) {
  const q = Math.min(2, devicePixelRatio || 1, 2560 / st.breit), hoch = st.held ? Math.max(st.hoch, scrollY + H) : H, c = lw(st.breit * q, hoch * q), x = c.getContext("2d"), hi = document.getElementById("szHimmel"), o = hi.getBoundingClientRect(), oben = st.held ? 0 : o.top;
  x.fillStyle = `rgb(${st.grund.map(Math.round)})`; x.fillRect(0, 0, c.width, c.height); x.scale(q, q);
  for (const e of hi.children) { if (e.tagName !== "CANVAS" || /sz-(ti|le)/.test(e.className) || !pflanzen && e.className === "sz-pf" || !e.width) continue; const b = e.getBoundingClientRect(), s = getComputedStyle(e); if (!b.width || s.display === "none") continue; x.globalAlpha = +s.opacity; const X = b.left - o.left, Y = b.top - o.top + oben, S = ohneBaum && e === Szene.land() && st.ohneBaum; try { if (S) { x.save(); x.beginPath(); x.rect(X, Y, S.x, b.height); x.clip(); } x.drawImage(e, X, Y, b.width, b.height); if (S) { x.restore(); x.drawImage(S.c, X + S.x, Y + S.y, S.b, S.h); } } catch { } } x.globalAlpha = 1;
  ausblenden(x, st, hoch);
  return { c, hoch };
}

/* Am Handy läuft die Landschaft unten in den Seitengrund aus */
function ausblenden(x, st, hoch) {
  if (!st.held || !document.querySelector("#szHimmel .sz-aus")) return; const von = st.held + (st.meer ? 24 : 14), g = x.createLinearGradient(0, von, 0, st.hoch - 6), f = st.grund.map(Math.round); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, `rgba(${f},${weich(0, 1, i / 8)})`); x.fillStyle = g; x.fillRect(0, von, st.breit + 400, hoch - von);
}

/* ---------- Farben des Bodens ---------- */
const WIESE = { fruehling: ["#5f8440", "#86a955", "#b9cf7c"], sommer: ["#557a3a", "#7f9f4d", "#c2c878"], herbst: ["#6f6a35", "#a2914d", "#d6b869"], winter: ["#8d8467", "#b8ab85", "#ddd2ab"] };
const TUPFER = { fruehling: [[1, .97, .93], [.98, .86, .22], [.93, .78, .90]], sommer: [[1, .98, .95], [.98, .84, .20], [.55, .52, .86], [.90, .40, .42]], herbst: [[.95, .86, .55], [.80, .62, .80]], winter: [] };
function halme(L, sE, W, H, f, st, sorte) {
  const w = wuerfel(L * 977 | 0), schnee = st.jahr === "winter" && sorte !== "sand", n = Math.round((GROB ? 2200 : 5600) * (sorte === "sand" ? .035 : schnee ? .028 : 1)), aus = [], tu = [], weit = W / (sE * L) * .62, tief = f / (sE * L), hoch = (sorte === "pflanze" ? .30 : .27) * (sorte === "sand" ? 1.5 : schnee ? 1.5 : 1);
  const vorn = -Math.min(2.2, tief * .62), nest = Array.from({ length: 60 }, () => [w() * 2 - 1, w()]);
  for (let i = 0; i < n; i++) {
    const u = w(), dz = u < .46 ? w() ** 1.4 * 4.2 - .15 : u < .66 ? 4 + w() ** 1.5 * 22  : u < .88 ? vorn * w() ** .8 : vorn * (1 + 2.4 * w()), b = weit * Math.max(.35, 1 + dz / tief) * (w() < .28 ? 3.2 : 1.15); let x = (w() * 2 - 1) * b; if (sorte !== "wiese" && sorte !== "pflanze" || w() < .4) x = nest[i % 60][0] * b + (w() - .5) * .28;
    /* vor dem Tier bleibt es niedrig, damit es frei steht; seitlich vorn darf es hoch und unscharf hereinragen */
    const frei = sorte === "pflanze" ? .16 : .62, mitte = Math.exp(-((x / frei) ** 2) * .8), v = dz < .12 ? 1 - mitte * (sorte === "pflanze" ? .55 : misch(.74, .45, weich(-.35, -1, dz))) : 1, nah = dz < -.5 ? misch(.55, 1.5, weich(.35, 1, Math.abs(x) / b)) : 1, h = hoch * (.45 + w() ** 1.6 * 1.0) * v * nah * (w() < .04 && dz > .3 ? 1.6 : 1);
    aus.push([x, dz, h, (w() - .5) * .9, w(), w(), (.012 + w() * .014) * (sorte === "pflanze" ? .8 : schnee || sorte === "sand" ? .55 : 1), w()]);
  }
  if (!schnee && sorte !== "sand") { const F = TUPFER[st.jahr]; if (F.length) for (let i = 0; i < (GROB ? 26 : 60); i++) { const dz = .9 + w() ** 1.3 * 14, x = (w() * 2 - 1) * weit * (1 + dz / tief), f = F[Math.floor(w() * F.length)], r = .016 + w() * .016; tu.push([x, dz, hoch * (.65 + w() * .55), r, ...f, 1]); } }
  return [aus, tu];
}

/* ---------- Sitzplätze, groß und scharf gezeichnet ---------- */
/* q: Bildpunkte je cm im großen Bild, L Körperlänge, li Licht. Anker (ax, ay) = Stelle unter den Füßen */
function ast(L, q, B, st, li) {
  const w = wuerfel(L * 131 | 0), b = B, h = L * q * 1.5, c = lw(b, h), x = c.getContext("2d"), dick = klemm(L * .15, 1.4, 5) * q, ax = b * .5, y0 = h * .5, F = (f, a = 1) => `rgba(${(typeof f === "string" ? hex(f) : f).map((v, i) => Math.round(255 * klemm(v * li[i])))},${a})`, Y = t => { const d = t - .5, frei = weich(.03, .16, Math.abs(d)); return y0 + dick * .5 + Math.sin(d * 3.1) * h * .05 * frei + (Math.sin(t * 17 + 1) - Math.sin(9.5)) * dick * .07 * frei; }, D = t => dick * misch(1.35, .55, t) * (1 + .06 * Math.sin(t * 43)), schnee = st.jahr === "winter"; x.lineCap = "round";
  /* Zweige und Laub hinter dem Ast */
  const zweig = (t, r, l, d) => { const P = [[t * b, Y(t)]]; let a = r; for (let i = 0; i < 14; i++) { a += (w() - .5) * .16; const p = P[i]; P.push([p[0] + Math.cos(a) * l / 14, p[1] + Math.sin(a) * l / 14]); } for (let i = 1; i < P.length; i++) { x.strokeStyle = F("#55463b"); x.lineWidth = d * (1 - i / 17); x.beginPath(); x.moveTo(...P[i - 1]); x.lineTo(...P[i]); x.stroke(); x.strokeStyle = F("#947f6b", .6); x.lineWidth = d * .28 * (1 - i / 17); x.beginPath(); x.moveTo(P[i - 1][0] - d * .1, P[i - 1][1] - d * .16); x.lineTo(P[i][0] - d * .1, P[i][1] - d * .16); x.stroke(); } return P; };
  const FB = { fruehling: ["#8fb04e", "#a7c465", "#7b9c42"], sommer: ["#5d8238", "#6f9545", "#4d7030"], herbst: ["#c98a34", "#b5602f", "#d9ab4c"], winter: [] }[st.jahr] || [];
  const blatt = (X, Y1, r, l, f) => { x.save(); x.translate(X, Y1); x.rotate(r); const g = x.createLinearGradient(0, -l * .3, 0, l * .3); g.addColorStop(0, F(f.map(v => v * 1.18))); g.addColorStop(.5, F(f)); g.addColorStop(.52, F(f.map(v => v * .84))); g.addColorStop(1, F(f.map(v => v * .94))); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(l * .22, -l * .36, l * .68, -l * .30, l, 0); x.bezierCurveTo(l * .68, l * .30, l * .22, l * .36, 0, 0); x.fill(); x.strokeStyle = F(f.map(v => v * 1.35), .6); x.lineWidth = l * .014; x.beginPath(); x.moveTo(-l * .12, 0); x.lineTo(l * .95, 0); for (let i = 1; i < 6; i++) { const u = i / 6.5; x.moveTo(l * u, 0); x.lineTo(l * (u + .15), -l * .24 * Math.sin(u * 2.7 + .35)); x.moveTo(l * u, 0); x.lineTo(l * (u + .15), l * .24 * Math.sin(u * 2.7 + .35)); } x.stroke(); x.restore(); };
  for (const [t, r] of [[.10, -1.05], [.24, .95], [.76, .85], [.86, -.75], [.95, -.35], [.03, .6]]) { const P = zweig(t, r, L * q * (.45 + w() * .3), dick * .34); if (FB.length) for (let i = 4; i < P.length; i += 2) blatt(...P[i], r + (i % 4 ? .75 : -.75) + (w() - .5) * .4, L * q * (.15 + w() * .07) * klemm(18 / L, .45, 1.2), hex(FB[Math.floor(w() * 3)])); else if (schnee) { x.fillStyle = F("#5f4a3d"); for (let i = 5; i < P.length; i += 3) { x.beginPath(); x.ellipse(P[i][0], P[i][1], dick * .15, dick * .08, r, 0, TAU); x.fill(); } } }
  /* Ast mit Rinde: oben hell, unten dunkel, feine Risse und Flechten */
  const N = 160, um = () => { x.beginPath(); for (let i = 0; i <= N; i++) x.lineTo(i / N * b, Y(i / N) - D(i / N) / 2); for (let i = N; i >= 0; i--) x.lineTo(i / N * b, Y(i / N) + D(i / N) / 2); x.closePath(); }; um(); x.save(); x.clip();
  for (let i = 0; i < b; i += 3) { const t = i / b, y = Y(t), d = D(t), g = x.createLinearGradient(0, y - d / 2, 0, y + d / 2); g.addColorStop(0, F("#a8937e")); g.addColorStop(.3, F("#86715f")); g.addColorStop(.75, F("#54463b")); g.addColorStop(1, F("#3b312b")); x.fillStyle = g; x.fillRect(i, y - d / 2 - 1, 4, d + 2); }
  for (let i = 0; i < 620; i++) { const t = w(), v = w() - .5, l = (.004 + w() * .022), y = Y(t) + D(t) * v; x.strokeStyle = w() < .5 ? F("#2e2520", .12 + w() * .3) : F("#c9b59d", .06 + w() * .22); x.lineWidth = dick * (.008 + w() * .022); x.beginPath(); x.moveTo(t * b, y); x.quadraticCurveTo((t + l / 2) * b, y + (w() - .5) * dick * .08, (t + l) * b, Y(t + l) + D(t + l) * v); x.stroke(); }
  for (let i = 0; i < 46; i++) { const t = w(), y = Y(t) + D(t) * (w() * .7 - .45), r = dick * (.03 + w() * .07); x.fillStyle = F(w() < .6 ? "#a9b08a" : "#c7b45e", .32); for (let k = 0; k < 6; k++) { x.beginPath(); x.ellipse(t * b + (w() - .5) * r * 3, y + (w() - .5) * r * 1.6, r * (.4 + w() * .5), r * (.3 + w() * .3), w() * 3, 0, TAU); x.fill(); } } x.restore();
  if (schnee) { const S = t => dick * .34 * (.55 + .45 * Math.sin(t * 9 + 1)) * weich(0, .10, Math.abs(t - .5)) * weich(-.35, .25, Math.sin(t * 21 + 2)); x.fillStyle = F([.96, .98, 1]); x.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; x.lineTo(t * b, Y(t) - D(t) / 2 - S(t)); } for (let i = N; i >= 0; i--) { const t = i / N; x.lineTo(t * b, Y(t) - D(t) / 2 + S(t) * .35); } x.fill(); }
  /* Schatten des Vogels auf der Rinde; die Füße stehen ein wenig tiefer als die Oberkante, so greifen sie um den Ast */
  const oben = Y(.5) - D(.5) / 2; x.save(); x.globalCompositeOperation = "source-atop"; x.translate(ax, oben + dick * .1); x.scale(1, dick * .75 / (L * q * .3)); const sg = x.createRadialGradient(0, 0, 0, 0, 0, L * q * .3); sg.addColorStop(0, "rgba(20,14,10,.55)"); sg.addColorStop(1, "rgba(20,14,10,0)"); x.fillStyle = sg; x.fillRect(-L * q * .3, -L * q * .3, L * q * .6, L * q * .6); x.restore();
  return { c, b, h, ax, ay: oben + dick * .1, q };
}
function pfosten(L, q, H, breit, st, li, pfahl) {
  const w = wuerfel(17), b = klemm(breit, L * .42, L * 1.6) * q, h = H, c = lw(b * 1.5, h), x = c.getContext("2d"), l = b * .25, ry = b * .13, y0 = ry * 1.6 + b * .12, F = (f, a = 1) => `rgba(${hex(f).map((v, i) => Math.round(255 * klemm(v * li[i])))},${a})`; const g = x.createLinearGradient(l, 0, l + b, 0); for (const [t, f] of [[0, "#5d5248"], [.22, "#a08d78"], [.42, "#8d7a67"], [.8, "#54483e"], [1, "#3d342d"]]) g.addColorStop(t, F(f)); x.fillStyle = g; x.beginPath(); x.moveTo(l, y0); x.lineTo(l, h); x.lineTo(l + b, h); x.lineTo(l + b, y0); x.ellipse(l + b / 2, y0, b / 2, ry, 0, 0, Math.PI); x.fill(); x.save(); x.beginPath(); x.rect(l, y0, b, h); x.clip();
  for (let i = 0; i < 170; i++) { let X = l + w() * b, y = y0 + w() ** 1.3 * h; x.strokeStyle = w() < .6 ? F("#2c2420", .10 + w() * .35) : F("#cdbba4", .08 + w() * .2); x.lineWidth = b * (.003 + w() * .012); x.beginPath(); x.moveTo(X, y); for (let k = 0; k < 8; k++) { X += (w() - .5) * b * .015; y += h * .035; x.lineTo(X, y); } x.stroke(); }
  if (pfahl) { const m = x.createLinearGradient(0, h * .45, 0, h); m.addColorStop(0, F("#3d4a35", 0)); m.addColorStop(1, F("#2f3b2a", .85)); x.fillStyle = m; x.fillRect(l, 0, b, h); } x.restore();
  x.fillStyle = F("#b7a48d"); x.beginPath(); x.ellipse(l + b / 2, y0, b / 2, ry, 0, 0, TAU); x.fill(); x.strokeStyle = F("#7b6956", .7); for (let i = 1; i < 7; i++) { x.lineWidth = b * .006; x.beginPath(); x.ellipse(l + b * .48, y0, b * .5 * i / 7, ry * i / 7, 0, 0, TAU); x.stroke(); } x.strokeStyle = F("#5a4a3c", .7); x.lineWidth = b * .01; x.beginPath(); x.moveTo(l + b * .48, y0); x.lineTo(l + b * .9, y0 + ry * .35); x.stroke();
  if (st.jahr === "winter") { x.fillStyle = F("#f5f9ff"); x.beginPath(); x.ellipse(l + b / 2, y0 - ry * .25, b * .47, ry * .95, 0, 0, TAU); x.fill(); } return { c, b: c.width, h, ax: l + b / 2, ay: y0 - (st.jahr === "winter" ? ry * .25 : 0), q };
}
/* Baumstamm für Spechte: Die Rinde beginnt links am Fuß und füllt den Rand */
function stamm(L, q, W, H, st, li) {
  const w = wuerfel(L * 7 | 0), b = L * q * 1.25, h = H * 2.4, c = lw(b, h), x = c.getContext("2d"), l = b * .04, F = (f, a = 1) => `rgba(${hex(f).map((v, i) => Math.round(255 * klemm(v * li[i])))},${a})`, k = y => l + Math.sin(y / h * 9 + 1.2) * b * .012 - Math.sin(5.7) * b * .012, r = y => b * .97 + Math.sin(y / h * 7) * b * .015;
  const g = x.createLinearGradient(l, 0, b, 0); for (const [t, f] of [[0, "#75675a"], [.14, "#a8977f"], [.36, "#8d7b68"], [.75, "#55483d"], [1, "#352c26"]]) g.addColorStop(t, F(f)); x.beginPath(); for (let i = 0; i <= 60; i++) x.lineTo(k(h * i / 60), h * i / 60); for (let i = 60; i >= 0; i--) x.lineTo(r(h * i / 60), h * i / 60); x.closePath(); x.fillStyle = g; x.fill(); x.save(); x.clip(); x.lineCap = "round";
  /* Borke: senkrechte Platten mit dunklen Furchen und heller Kante */
  for (let i = 0; i < 900; i++) { const u = w(), X = l + b * (.5 - .5 * Math.cos(Math.PI * u)), y = w() * h, d = b * (.006 + .018 * w()) * (.35 + Math.sin(Math.PI * u)), n = b * (.05 + w() * .16), z = (w() - .5) * b * .03; for (const [f, a, o] of [["#241c17", .5, 0], ["#cdbaa1", .28, d * .8]]) { x.strokeStyle = F(f, a); x.lineWidth = o ? d * .5 : d; x.beginPath(); x.moveTo(X + o, y); x.quadraticCurveTo(X + z + o, y + n / 2, X + o, y + n); x.stroke(); } }
  for (let i = 0; i < 60; i++) { const X = l + w() * b * .8, y = w() * h, m = b * (.01 + w() * .03); x.fillStyle = F(w() < .6 ? "#9aa679" : "#bfb060", .28); for (let j = 0; j < 7; j++) { x.beginPath(); x.ellipse(X + (w() - .5) * m * 3, y + (w() - .5) * m * 3, m * (.3 + w() * .5), m * (.3 + w() * .4), 0, 0, TAU); x.fill(); } } x.restore();
  return { c, b, h, ax: l, ay: h * .5, q };
}

/* Der Spechtbaum aus der Nähe (szene-hoehle.js, nah). Maße in cm vom Fuß des Vogels aus. Er wird nicht gespiegelt, auch wenn der Vogel nach links schaut */
function spechtbaum(n, q, W, H, li) {
  const { st, t: { z }, s0 } = n, T = n.baum, w = wuerfel(4711), rand = 6; q = Math.min(q, 3600 / (T.rechts - T.links + rand * 2)); const b = (T.rechts - T.links + rand * 2) * q, h = H * 2.2, c = lw(b, h), x = c.getContext("2d"), l0 = rand * q, B = (T.rechts - T.links) * q, y0 = h * .5, ax = l0 - T.links * q, F = (f, a = 1) => `rgba(${hex(f).map((v, i) => Math.round(255 * klemm(v * li[i])))},${a})`, bu = T.baum === "buche", L = y => ax + T.kante((y - y0) / q, 0) * q, R = y => ax + T.kante((y - y0) / q, 1) * q;
  const g = x.createLinearGradient(l0, 0, l0 + B, 0); for (const [t, f] of bu ? [[0, "#8b8b7e"], [.12, "#a9a897"], [.40, "#97978a"], [.75, "#6b6d65"], [1, "#4a4e49"]] : [[0, "#8a6f58"], [.14, "#b1967a"], [.40, "#a08468"], [.75, "#6d5645"], [1, "#46372d"]]) g.addColorStop(t, F(f)); x.beginPath(); for (let i = 0; i <= 60; i++) x.lineTo(L(h * i / 60), h * i / 60); for (let i = 60; i >= 0; i--) x.lineTo(R(h * i / 60), h * i / 60); x.closePath(); x.fillStyle = g; x.fill(); x.save(); x.clip(); x.lineCap = "round"; const X = () => l0 + B * (.5 - .5 * Math.cos(Math.PI * w()));
  if (bu) {   /* Buche: glatt, mit weichen Flecken, feinen Querrissen und Poren */
    for (let i = 0; i < 90; i++) { const a = X(), y = w() * h, r = q * (1.2 + w() * 3.4); x.save(); x.translate(a, y); x.scale(.42, 1); const G = x.createRadialGradient(0, 0, 0, 0, 0, r); G.addColorStop(0, F(w() < .5 ? "#c4c5b3" : "#5d6058", .20)); G.addColorStop(1, F("#8a8a7e", 0)); x.fillStyle = G; x.fillRect(-r, -r, r * 2, r * 2); x.restore(); }
    for (let i = 0; i < 420; i++) { const a = X(), y = w() * h, r = q * (.12 + w() * .55), d = q * (.02 + w() * .05); x.strokeStyle = F("#3f423c", .14 + w() * .26); x.lineWidth = d; x.beginPath(); x.moveTo(a - r, y); x.quadraticCurveTo(a, y + r * .16, a + r, y + (w() - .5) * r * .2); x.stroke(); x.strokeStyle = F("#d2d2c2", .14); x.beginPath(); x.moveTo(a - r, y + d * 1.4); x.quadraticCurveTo(a, y + r * .16 + d * 1.4, a + r, y + d * 1.4); x.stroke(); }
    for (let i = 0; i < 1500; i++) { x.fillStyle = F(w() < .5 ? "#474a44" : "#cfd0c0", .10 + w() * .18); x.beginPath(); x.ellipse(X(), w() * h, q * (.02 + w() * .06), q * (.02 + w() * .05), 0, 0, TAU); x.fill(); } }
  else for (let i = 0; i < 1300; i++) { const a = X(), y = w() * h, d = q * (.03 + w() * .12), m = q * (1 + w() * 5), z = (w() - .5) * q * .3; for (const [f, k, o] of [["#33261d", .34, 0], ["#dcc19c", .22, d * .9]]) { x.strokeStyle = F(f, k); x.lineWidth = o ? d * .5 : d; x.beginPath(); x.moveTo(a + o, y); x.quadraticCurveTo(a + z + o, y + m / 2, a + o, y + m); x.stroke(); } }
  /* Krustenflechten: ausgefranste Flecken aus vielen feinen Körnchen, in der Mitte dichter */
  for (let i = 0; i < 16; i++) { const a = X(), y = w() * h, m = q * (.5 + w() * 1.3), f = w() < .65 ? "#b3bca0" : "#bdb584", v = w() * 6; for (let j = 0; j < 190; j++) { const k = w() * TAU, u = Math.sqrt(w()) * (1 + .28 * Math.sin(k * 3 + v) + .16 * Math.sin(k * 7 + v * 2)), r = q * (.03 + w() * .09); x.fillStyle = F(w() < .8 ? f : "#6f7562", (.30 - .16 * u) * (.5 + w() * .5)); x.beginPath(); x.ellipse(a + Math.cos(k) * m * u * .7, y + Math.sin(k) * m * u, r, r * (.6 + w() * .5), k, 0, TAU); x.fill(); } }
  const seite = x => x.setTransform(q / s0, 0, 0, q / s0, ax - z.x * q / s0, y0 - z.y * q / s0);
  x.save(); seite(x); for (const o of T.L) if (Math.abs(o.y - z.y) * q / s0 < h * .6) SzHoehle.loch(x, o.x, o.y, o.w, o.hh, { ...o, baum: T.baum, L: li, fein: true }); x.restore(); x.restore();
  /* oben und unten weich auslaufend, während der Fahrt ist dort noch der ganze Baum zu sehen */
  x.globalCompositeOperation = "destination-in"; const G = x.createLinearGradient(0, 0, 0, h); for (const [t, a] of [[0, 0], [.14, 1], [.86, 1], [1, 0]]) G.addColorStop(t, `rgba(0,0,0,${a})`); x.fillStyle = G; x.fillRect(0, 0, b, h);
  return { sitz: { c, b, h, ax: n.dir < 0 ? b - ax : ax, ay: y0, q, fest: true }, vor: z.loch && { ...davor(c, z.loch, seite), b, h, ax, ay: y0, q } };
}
/* Derselbe Stamm mit ausgesparter Öffnung */
function davor(c, l, seite) { const k = lw(c.width, c.height), x = k.getContext("2d"); x.drawImage(c, 0, 0); seite(x); x.globalCompositeOperation = "destination-out"; SzHoehle.oeffnung(x, l); x.fill(); x.globalCompositeOperation = "source-over"; SzHoehle.dunkel(x, l); return { c: k }; }
/* Der ganze Baum, wie er auf der Startseite steht, nur feiner gezeichnet: Mit ihm beginnt die Fahrt, die Landschaft dahinter ist ohne Baum */
function ganzerBaum(n) {
  const { st, t: { z }, s0 } = n, S = SzHoehle.lage(st), x0 = Math.floor(S.x - 1.2 * S.k), y0 = Math.floor(S.y - 5.35 * S.k), b = S.x + .7 * S.k - x0, h = S.y - y0, u = Math.min(4, 2800 / h), roh = lw(b * u, h * u), x = roh.getContext("2d"); x.setTransform(u, 0, 0, u, -x0 * u, -y0 * u); SzHoehle.male(x, st); st.baumFuss?.(x); const c = st.imLicht(roh, x0, b), k = c.getContext("2d"); k.setTransform(u, 0, 0, u, -x0 * u, -y0 * u); k.globalCompositeOperation = "source-atop"; ausblenden(k, st, S.y + 9);
  const m = { b: c.width, h: c.height, ax: (z.x - x0) * u, ay: (z.y - y0) * u, q: u * s0 }; return { fern: { c, ...m }, fernVor: z.loch && { ...davor(c, z.loch, x => x.setTransform(u, 0, 0, u, -x0 * u, -y0 * u)), ...m } };
}

/* ---------- Ablauf ---------- */
let N = null;
const BODEN = { see: 1, meer: 2, wiese: 3, sand: 4, schnee: 5 };
/* Bildausschnitt des kleinen Vogels, unter der Wasserlinie abgeschnitten */
function kleinVogel(t, s0) { const { bf: f, k, z } = t, tief = ((z.sink || 0) + (z.wat || 0)) / k, h = z.nass || z.wat ? klemm(f[5] - tief, 2, f[3]) : f[3], c = lw(f[2], h); c.getContext("2d").drawImage(t.bild, f[0], f[1], f[2], h, 0, 0, f[2], h); return { c, b: f[2], h, ax: f[4], ay: f[5] - tief, q: s0 / k, rot: z.rot || 0 }; }
function auf(t, o) {
  const st = window.Szene?.zustand?.(); if (N || !st?.jahr || st.schlicht || !kann() || !(t.z && t.m?.b && t.bf || t.p)) return false;
  try { R ||= NahBild.neu(document.createElement("canvas"), GROB); if (!R || R.g.isContextLost()) { R = null; return false; } } catch (e) { console.error(e); return false; }
  const W = innerWidth, H = innerHeight, rollt = st.held ? scrollY : 0, pr0 = Math.min(devicePixelRatio || 1, 2), P = t.p, z = t.z, n = N = { t, o, st, W, H, pr: pr0, e: 0, ziel: 1, T0: performance.now(), letzte: performance.now(), zeiten: [], gier: 0, gierZ: 0, neig: 0, neigZ: 0, kopf: [0, 0, 0], kopfZ: [0, 0, 0], kopfAb: 0, modell: 0, dir: P ? 1 : z.re === false ? -1 : 1, ruhig: RUHE.matches || !Szene.bewegt() };
  const li0 = st.h.licht, li = li0.map(v => klemm(v * .9 + .10)), hell = st.dunkelheit; const L = n.L = P ? Math.max(4, P.t.a.h) : t.m.b.L, s0 = n.s0 = P ? P.hoehe / L : t.k * t.m.b.q * (t.bf[6] || 1);
  if (P) { n.bb = L * .7; n.bh = L; } else { const g = t.m.b.q * (t.bf[6] || 1); const F = t.ganz || t.bf; n.bb = Math.max(L * .92, F[2] / g); n.bh = Math.max(F[3] / g, z.luft ? L : 0); }
  /* Spechtbaum im Wald: Der Stamm dahinter ist derselbe mit denselben Löchern. Schaut ein Vogel aus dem Loch, steht das Loch in der Mitte, der Körper bleibt hinter dem Stamm */
  n.baum = !P && st.ohneBaum && (t.m.nur === "k" || z.loch) && window.SzHoehle?.nah(st, z, s0) || null; const im = n.im = n.baum?.innen; if (im) { n.bb = L * .74; n.bh = L * .56; }
  const schmal = W < 700; n.sE = Math.max(s0 * 1.15, P ? Math.min(H * .60 / n.bh, W * (schmal ? .95 : .5) / n.bb) : Math.min(W * (schmal ? .84 : z.luft ? .40 : .50) / n.bb, H * (z.luft ? .46 : schmal ? .44 : .52) / n.bh));
  n.x0 = P ? P.x : z.x; n.y0 = (P ? P.y : z.y) - rollt;
  /* Wo ist es: Boden, Wasser, Luft oder ein Sitzplatz */
  n.steil = !P && Math.abs(z.rot || 0) > 1 && !z.luft ? z.rot : 0; const nur = P ? null : t.m.nur || (z.loch ? "k" : ""), luft = !P && z.luft && !z.nass, sitz = !P && !luft && !z.nass && !z.wat && nur && nur !== "s" ? nur : null; n.luft = luft; n.sitzt = sitz; const winter = st.jahr === "winter";
  const wasser = !P && (z.nass || z.wat), art = luft || sitz ? 0 : wasser ? (st.meer ? 2 : 1) : st.meer ? 4 : winter ? 5 : 3; n.boden = art;
  n.xE = W * .5; n.yE = P ? H * (schmal ? .76 : .80) : luft ? H * .45 : Math.min(H * (sitz ? .64 : .72), H * (schmal ? .43 : .445) + n.bh * n.sE * .5); if (im) { n.xE -= im.dx * n.sE; n.yE = H * (schmal ? .40 : .42) - im.dy * n.sE; } n.hyE = art ? n.yE - H * (P ? .20 : wasser ? .30 : .27) : 0;
  oberflaeche(n); menueWeg(n); Szene.ruht?.(true); if (!P) modell(t.m.b.n, artVon(t));
  /* Aufbau in kleinen Stücken, eines je Bild: Währenddessen gehen Menü, Suche und Symbole weich weg. Erst wenn alles liegt und das Menü fast weg ist, malt die Grafikkarte das erste Bild und die Kamera fährt los */
  const t0 = performance.now(), g = aufbau(n, { st, W, H, P, z, t, rollt, li0, li, hell, L, s0, art, sitz }), stueck = () => { if (N !== n) return; if (!n.ziel) return ende(); try { if (g.next().done) return setTimeout(() => N === n && (n.ziel ? los(n) : ende()), n.ruhig ? 0 : 300 - (performance.now() - t0)); } catch (e) { console.error("Heranzoomen:", e); return ende(); } requestAnimationFrame(() => setTimeout(stueck, 0)); }; requestAnimationFrame(() => setTimeout(stueck, 0)); return true;
}
function* aufbau(n, { st, W, H, P, z, t, rollt, li0, li, hell, L, s0, art, sitz }) {
  const { c, hoch } = landschaft(st, H, !art, !!n.baum); yield; n.hoch = st.held ? st.hoch * .82 : H; n.K = Math.max(art ? 1.9 : 1.7, art ? n.hyE / st.wl * 1.02 : H / n.hoch * 1.04); n.wl = st.wl; n.rollt = rollt;
  const f = H * 1.9, S = { seite: c, breit: st.breit, hoch, wl: st.wl, weich: GROB ? [2, 4] : [3, 5], f, L, li: li0.map(v => Math.max(v, .16 + .08 * hell)), ton: li.map((v, i) => Math.max(v, [.44, .48, .60][i])), saum: st.h.schein.map(v => v / 255 * misch(.30, .22, hell)), boden: art, wind: n.ruhig ? 0 : .55, sch: st.h.schein.map(v => v / 255), G: [st.g?.x ?? st.breit * .5, 0], glanz: st.zeit === false ? .3 : klemm(.35 + st.h.tief * .8) * (st.g?.sonne === false && hell < .5 ? .3 : 1), scharf: [-.9, 2.6], schatten: z?.wat ? 0 : 1 };
  const G = WIESE[st.jahr].map(hex); [S.H1, S.H2, S.H3] = G; if (art === 1) { S.F1 = [.10, .22, .27]; S.F2 = [.24, .42, .47]; } else if (art === 2) { S.F1 = [.08, .24, .30]; S.F2 = [.25, .47, .50]; } else if (art === 4) { S.F1 = [.93, .85, .69]; S.F2 = [.80, .69, .52]; S.H1 = hex("#7c7d4c"); S.H2 = hex("#aeae78"); S.H3 = hex("#d9d3a0"); } else if (art === 5) { S.F1 = [.98, .99, 1]; S.F2 = [.78, .84, .93]; } else { S.F1 = G[0].map(v => v * .85); S.F2 = G[1]; }
  if (art > 2 && !st.wiese && !st.wald) S.uferab = st.meer ? 5 : 3.2; if (art > 2) [S.halme, S.tupfer] = halme(L, n.sE, W, H, f, st, art === 4 ? "sand" : P ? "pflanze" : "wiese"); n.S = S; yield;
  R.groesse(W, H, n.pr); R.szene(S); yield;
  if (P) yield* pflanze(n, P, st); else if (t.bild) R.dazu.klein(n.klein = kleinVogel(t, s0));
  if (n.baum) { yield; const F = ganzerBaum(n); yield; const N = spechtbaum(n, Math.min(n.sE * n.pr, 60), W * n.pr, H * n.pr, st.imLicht ? st.ton.L.map(v => v * st.ton.k) : li); yield; R.dazu.sitz(N.sitz); R.dazu.baum({ ...F, nahVor: N.vor }); } else if (sitz) { yield; sitzplatz(n, sitz, li); }
}
function los(n) {
  n.T0 = n.letzte = performance.now(); if (!n.t.p) tier(n); const c = R.c; c.className = "nah-bild"; c.setAttribute("aria-hidden", "true"); bild(n.T0); document.getElementById("szHimmel").after(c); c.animate({ opacity: [0, 1] }, { duration: 180, easing: "linear" });
}

/* ---------- Menü, Suche, Symbole und Karten gehen und kommen ----------
   Jedes Teil für sich, vom angetippten Punkt weg und kurz nacheinander. Bewegt werden nur Deckkraft, translate und scale: Das rechnet der Browser neben der Seite, es bleibt also flüssig,
   auch wenn gerade die nahe Landschaft entsteht. Nie einen Behälter ausblenden, sonst verlieren Glasflächen darin schlagartig ihre Unschärfe */
const TEIL = ".st-app,.st-such,.stw,.st-dock,.st-akt,button,a,h1,svg,.sz-fest,.sz-fall";
function teile(e, L) {
  if (e.id === "szHimmel" || e.id === "nah" || /^(SCRIPT|STYLE|TEMPLATE|LINK)$/.test(e.tagName) || e.classList?.contains("nah-bild")) return L; const s = getComputedStyle(e); if (s.display === "none" || s.visibility === "hidden" && !e.children.length) return L;
  const flaeche = s.backgroundImage !== "none" || !/, 0\)$|^transparent$/.test(s.backgroundColor) || s.boxShadow !== "none" || (s.backdropFilter || "none") !== "none", text = [...e.childNodes].some(k => k.nodeType === 3 && k.data.trim());
  if (e !== document.body && (e.matches(TEIL) || !e.children.length || flaeche || text)) { const r = e.getBoundingClientRect(); if (r.width && r.height && r.bottom > -40 && r.top < innerHeight + 40 && +s.opacity) L.push([e, r]); return L; } for (const k of e.children) teile(k, L); return L;
}
/* Vögel auf Symbolen und Suche gehen mit ihrem Sitzplatz, sonst schweben sie kurz in der Luft: aus der Landschaft ausschneiden und als eigenes Bild mitbewegen */
function mitfahrer(n) {
  const w = n.st.held ? scrollY : 0, le = document.querySelector(n.st.held ? "#szHimmel>.sz-ti" : "#szHimmel>.sz-le"), b = le?.getBoundingClientRect(), a = n.t.z && { x0: n.x0 - 30, x1: n.x0 + 30, y0: n.y0 - 40, y1: n.y0 + 20 }; if (!b?.width) return [];
  const q = le.width / b.width; return (window.SzVoegel?.sicht?.() || []).filter(s => s.vorn && !(a && s.x0 < a.x1 && s.x1 > a.x0 && s.y0 - w < a.y1 && s.y1 - w > a.y0)).map(s => {
    const x = s.x0 - 3, y = s.y0 - w - 3, B = s.x1 - s.x0 + 6, h = s.y1 - s.y0 + 6, c = lw(B * q, h * q), P = [(x - b.left) * q, (y - b.top) * q, B * q, h * q]; c.getContext("2d").drawImage(le, ...P, 0, 0, c.width, c.height); const z = le.getContext("2d"); z.save(); z.setTransform(1, 0, 0, 1, 0, 0); z.clearRect(...P); z.restore();
    c.className = "nah-mit"; c.style.cssText = `left:${x}px;top:${y}px;width:${B}px;height:${h}px`; document.getElementById("szHimmel").after(c); return [c, { x, y, width: B, height: h }]; });
}
function menueWeg(n) {
  const L = teile(document.body, []).concat(n.mit = mitfahrer(n)), weit = Math.hypot(n.W, n.H);
  n.teile = L.map(([e, r]) => { const dx = r.x + r.width / 2 - n.x0, dy = r.y + r.height / 2 - n.y0, d = Math.hypot(dx, dy) || 1, w = 10 + 16 * (1 - d / weit), breit = r.width > n.W * .9; return e.animate(n.ruhig ? { opacity: 0 } : { opacity: 0, translate: breit ? "0px 0px" : `${(dx / d * w).toFixed(1)}px ${(dy / d * w).toFixed(1)}px`, scale: breit ? "1" : ".97" }, { duration: n.ruhig ? 120 : 340, delay: n.ruhig ? 0 : Math.min(130, d / weit * 170), easing: "cubic-bezier(.35,0,.25,1)", fill: "forwards" }); });
}
function menueDa(n) { if (n.zurueck) return; n.zurueck = true; for (const a of n.teile || []) { a.playbackRate = -.85; a.play(); a.onfinish = () => a.cancel(); } }
function sitzplatz(n, sitz, li) {
  const { st, W, H, sE, L, pr, t } = n, q = Math.min(sE * pr, 60); let s; if (sitz === "k") s = stamm(L, q, W * pr, H * pr, st, li); else if (sitz === "z" || sitz === "p") { const p = (st.sitze || []).concat(st.kueste?.sitze || []).sort((a, b) => Math.hypot(a.x - t.z.x, a.y - t.z.y) - Math.hypot(b.x - t.z.x, b.y - t.z.y))[0]; s = pfosten(L, q, (H - n.yE + 90) * q / sE, (p?.b || 5) / n.s0, st, li, sitz === "p"); }
  else s = ast(L, q, W * 1.5 * q / sE, st, li); R.dazu.sitz(s);
}
/* Aus der flachen Zeichnung wird aus der Nähe ein Körper: Licht von links oben an den Kanten, Schatten rechts unten, feine Maserung */
let korn = null;
function koerper(c, h, hell) {
  const x = c.getContext("2d"), t = lw(c.width, c.height), y = t.getContext("2d"), rand = (d, r, farbe, a) => { y.globalCompositeOperation = "copy"; y.filter = "none"; y.drawImage(c, 0, 0); y.globalCompositeOperation = "destination-out"; y.filter = `blur(${r}px)`; y.drawImage(c, d, d); y.filter = "none"; y.globalCompositeOperation = "source-in"; y.fillStyle = farbe; y.fillRect(0, 0, t.width, t.height); x.globalCompositeOperation = "source-atop"; x.globalAlpha = a; x.drawImage(t, 0, 0); };
  for (const [q, a] of [[.022, .34], [.006, .42]]) { rand(-h * q * .8, h * q * .6, "#0c1a20", a); rand(h * q * .8, h * q * .6, "#fffbe8", a * .8 * hell ** 2); }
  if (!korn) { const w = wuerfel(9), k = korn = lw(256, 256), z = k.getContext("2d"); for (let i = 0; i < 2600; i++) { z.strokeStyle = w() < .5 ? "rgba(0,0,0,.10)" : "rgba(255,255,255,.12)"; z.lineWidth = .6 + w(); const X = w() * 256, Y = w() * 256; z.beginPath(); z.moveTo(X, Y); z.lineTo(X + (w() - .5) * 5, Y + 8 + w() * 22); z.stroke(); } } x.globalAlpha = .55; x.globalCompositeOperation = "source-atop"; x.fillStyle = x.createPattern(korn, "repeat"); x.fillRect(0, 0, c.width, c.height); x.globalAlpha = 1; x.globalCompositeOperation = "source-over";
}
function* pflanze(n, P, st) {
  const max = n.sE * n.pr, male = (p, h, cm) => { const q = h / cm, b = Math.ceil(h * 1.6 + 20), hh = Math.ceil(h * 1.34 + 10), u = Math.ceil(h * .06 + 4), c = lw(b, hh + u), x = c.getContext("2d"); x.translate(b / 2, hh); SzPflanzen.gross(x, p, h); x.setTransform(1, 0, 0, 1, 0, 0); koerper(c, h, Math.max(...st.h.licht)); return { c, b, h: hh + u, ax: b / 2, ay: hh, q }; };
  n.klein = male(P, Math.min(n.L * max, 1700), n.L); yield; R.dazu.klein(n.klein); n.weht = n.ruhig ? 0 : .012;
  /* Nachbarn: dieselbe Art noch ein paarmal, dazu, was gerade in der Nähe blüht */
  const w = wuerfel(P.x * 7 | 0), L = [], N0 = (n.t.nachbarn || []).slice(0, 4); for (let i = 0; i < (GROB ? 5 : 8); i++) { const p = i < 3 || !N0.length ? P : N0[i % N0.length], g = p === P ? .72 + w() * .3 : klemm(p.t.a.h / P.t.a.h, .3, 1.5) * (.8 + w() * .25), dz = [1.1, 1.9, 2.9, 1.5, 3.8, 4.8, 6, 7.5][i], x = [-.95, 1.05, -1.6, .8, 1.9, -.5, -2.9, 3][i] * (1 + dz * .18) + (w() - .5) * .3; L.push({ ...male(p, Math.min(n.L * max * g * .5, 620), n.L * g), x, dz, sp: w() < .5 ? -1 : 1 }); yield; }
  R.dazu.mit(L);
}
async function tier(n) {
  try { const m = await modell(n.t.m.b.n, artVon(n.t)); if (N !== n) return; fertig.delete(n.t.m.b.n + "|" + artVon(n.t)); R.modell(m); n.mod = m; n.da = performance.now(); }
  catch (e) { /* kein räumliches Modell: großes Bild aus der Sammlung */ if (N !== n) return; n.ohne = true; const i = new Image(); i.src = n.t.haltung ? `bilder/tiere/${n.t.m.b.n.slice(5)}-p.webp` : `bilder/voegel/${n.t.m.b.n}-p.webp`; if (n.im) return; await i.decode().catch(() => { }); if (N === n && i.naturalWidth) { const c = lw(i.naturalWidth, i.naturalHeight); c.getContext("2d").drawImage(i, 0, 0); const q = i.naturalWidth / n.bb; R.dazu.klein(n.klein = { c, b: c.width, h: c.height, ax: c.width / 2, ay: c.height, q }); } }
}
/* Blick und Kopf: ruhig, mit kurzen Wendungen wie bei echten Vögeln */
function leben(n, T, dt) {
  const t = n.t, luft = n.luft; if (!n.ruhig && T > n.kopfAb && n.e > .8) { const r = Math.random; n.kopfAb = T + .9 + r() * 2.6; n.kopfZ = luft ? [(r() - .5) * 14, (r() - .5) * 6, 0] : [(r() - .45) * 62, (r() - .5) * 14, (r() - .5) * 16]; if (n.offen && r() < .5) n.kopfZ = [44, 0, 8]; if (n.mod.saeuger) n.kopfZ = [n.kopfZ[0] * .55, n.kopfZ[1] * .5, n.kopfZ[2] * .35]; }
  const k = 1 - Math.exp(-dt * 13); for (let i = 0; i < 3; i++) n.kopf[i] += (n.kopfZ[i] - n.kopf[i]) * k; n.gier += (n.gierZ - n.gier) * (1 - Math.exp(-dt * 7)); n.neig += (n.neigZ - n.neig) * (1 - Math.exp(-dt * 7));
  const m = n.mod, amStamm = n.im || n.sitzt === "k" ? m.stamm : 0, [g0, n0] = n.im && m.blick ? [m.blick.gier, m.blick.neig] : amStamm ? [-14, 3] : luft ? n.mod.kreist && /^k/.test(t.z.fr || "") ? [-20, -30] : [-14, -5] : n.sitzt ? [-20, 4] : t.z.nass ? [-10, 9] : [-20, 6], da = n.ziel ? 1 : weich(.03, .5, n.e);   // gedreht wird nur mit der Hand; erst beim Zurückfahren findet das Tier in die Haltung der Startseite
  const takt = 1.1 * klemm(9 / Math.sqrt(n.L) , .9, 3.4) , zyk = T % 6.5, gleit = !luft || n.ruhig ? 1 : n.mod.kreist ? weich(0, .5, zyk) * (1 - weich(5.2, 5.8, zyk)) : weich(4.2, 4.7, zyk) * (1 - weich(6, 6.5, zyk));
  const linie = t.z.nass ? m.fuss[1] + (t.z.sink || 0) / n.s0 : t.z.wat ? t.z.wat / n.s0 : undefined, hd = n.im ? .3 : 1, K = n.kopf; return { gier: g0 + n.gier * da * hd, neig: n0 + n.neig * da * hd, kipp: amStamm, kopf: amStamm ? [0, K[1] * hd, -K[0] * (n.im ? .35 : .8)] : K, atem: n.ruhig ? 0 : m.laenge * .0035 * Math.sin(T * 2.3), schlag: T * takt, gleit, linie, anker: luft ? m.mitte : null };
}
function lageBei(n, e, T) {
  const k = n.K ** e, s = n.s0 * (n.sE / n.s0) ** e, w = 1 - (1 - e) ** 1.7, ax = misch(n.x0, n.xE, w), wippt = n.ruhig ? 0 : n.luft ? Math.sin(T * 1.3) * n.H * .008 * e : n.boden && n.boden < 3 && n.t.z.nass ? Math.sin(T * 1.7) * n.H * .0022 * e : 0, ay = misch(n.y0, n.yE, w) + wippt, hy0 = n.wl - n.rollt; let hy, oy, ox = klemm(ax - n.x0 * k, n.W - n.W * k, 0);
  if (n.boden) { hy = misch(hy0, n.hyE, w); oy = hy - n.wl * k; if (oy > 0) oy = 0; } else { oy = klemm(ay - (n.y0 + n.rollt) * k, Math.min(0, n.H - n.hoch * k), 0); oy = misch(-n.rollt, oy, w); hy = n.wl * k + oy; }
  return { k, s, ax, ay, hy, ox, oy };
}
function bild(jetzt) {
  const n = N; if (!n) return; n.lauf = requestAnimationFrame(bild); const dt = Math.min(.1, (jetzt - n.letzte) / 1000), echt = jetzt - n.letzte; n.letzte = jetzt; const T = (jetzt - n.T0) / 1000;
  /* Fahrt: weich anfahren, weich ankommen. Fehlt das Modell noch, fährt die Kamera langsamer, bis es da ist */
  n.u ??= 0; const dauer = n.ruhig ? .01 : n.ziel ? 2.3 : 1.15, halt = n.ziel && !n.t.p && !n.mod && !n.ohne && n.u > .30 ? Math.max(.06, 1 - (n.u - .30) * 5) : 1; n.u = klemm(n.u + (n.ziel ? 1 : -1) * dt / dauer * halt); const u = n.u; const an = u ** 1.9; n.e = an / (an + (1 - u) ** 2.5);
  n.nahE = (n.nahE || 0) + ((n.offen ? 1 : 0) - (n.nahE || 0)) * (1 - Math.exp(-dt * 2.6)); const e = n.e, l = lageBei(n, e, T); { const z = 1 + .055 * n.nahE * e; l.s *= z; l.ay += (l.ay - n.H * .45) * (z - 1); }
  n.modell = n.mod ? klemm((jetzt - n.da) / 260) : 0; if (n.modell > 0 && !n.ziel && e < .10) n.modell = e / .10;
  if (n.neuPr) { n.pr = n.neuPr; n.neuPr = 0; R.groesse(n.W, n.H, n.pr); }   // vor dem Zeichnen: Die neue Größe leert die Leinwand
  const m = n.mod && leben(n, T, dt);
  R.zeichne({ ...l, e, T, un: e * (n.boden ? .75 : .95), ein: n.boden ? weich(.04, .34, e) : 0, wuchs: weich(.22, .8, e), luft: n.luft ? weich(.2, .8, e) : 0, modell: n.modell, dir: n.dir, tier: m, sitz: n.baum ? weich(.42, .72, e) : n.sitzt ? weich(0, .16, e) : 0, saum: n.sitzt && !n.baum ? .34 * (1 - weich(.82, .995, e)) : 0, steil: n.steil, kipp: n.luft ? (n.t.z.rot || 0) * .5 : 0, weht: n.weht });
  /* Stockt es, wird etwas gröber gezeichnet */
  if (n.ziel && u > .05) { n.zeiten.push(echt); if (n.zeiten.length > 24) { const d = n.zeiten.sort((a, b) => a - b)[12]; n.zeiten = []; if (d > 30 && n.pr > .8) { n.neuPr = Math.max(.75, n.pr * .8); } } }
  if (n.ziel && u >= (n.ruhig ? .5 : .80) && !n.frag) { n.frag = true; n.el.classList.add("frage"); }
  if (!n.ziel && u <= .5) menueDa(n); if (!n.ziel && u <= 0) ende();
}

/* ---------- Oberfläche ---------- */
const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
function oberflaeche(n) {
  const A = n.o.A, el = n.el = document.createElement("div"); el.id = "nah"; el.className = "overlay"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", n.o.frage); let i = 0;
  const worte = A.n.split(" ").map(w => `<span class="nah-w">${[...w].map(b => /[\p{L}]/u.test(b) ? `<i style="--i:${i}" data-i="${i++}"><b>${esc(b)}</b></i>` : `<em>${esc(b)}</em>`).join("")}</span>`).join(" "); n.zahl = i;
  el.innerHTML = `<button type="button" class="nah-zu" aria-label="Zurück zur Startseite">${X}</button><div class="nah-unten"><p class="nah-frage">${esc(n.o.frage)}</p><div class="nah-name" aria-hidden="true" style="--n:${i}">${worte}</div><div class="nah-info" aria-live="polite"></div><div class="nah-tun"><button type="button" class="nah-tipp">Tipp</button><button type="button" class="nah-auf">Auflösen</button></div></div>`;
  document.body.append(el); document.documentElement.classList.remove("sm-hand"); requestAnimationFrame(() => el.classList.add("da"));
  n.vorher = document.activeElement; const $ = s => el.querySelector(s); el.tabIndex = -1; el.focus({ preventScroll: true });
  $(".nah-zu").onclick = zu; $(".nah-tipp").onclick = () => tipp(n); $(".nah-auf").onclick = () => aufdecken(n);
  /* Ziehen dreht das Tier, Tippen daneben tut nichts, Wischen rollt die Seite dahinter nicht */
  const c = el; c.onpointerdown = e => { if (!n.mod || e.target !== el) return; n.zieht = { x: e.clientX, y: e.clientY, g: n.gierZ, k: n.neigZ }; c.setPointerCapture?.(e.pointerId); }; c.onpointermove = e => { if (!n.zieht) return; n.gierZ = klemm(n.zieht.g + (e.clientX - n.zieht.x) * n.dir * 220 / n.W, ...(n.sitzt === "k" ? [-35, 35] : [-160, 160])); n.neigZ = klemm(n.zieht.k + (e.clientY - n.zieht.y) * 60 / n.H, ...(n.luft ? [-10, 24] : [-4, 12])); }; c.onpointerup = c.onpointercancel = () => { n.zieht = null; };
  el.addEventListener("wheel", e => e.preventDefault(), { passive: false }); el.addEventListener("touchmove", e => e.preventDefault(), { passive: false });
  new MutationObserver(() => { if (el.hidden && N === n) { el.hidden = false; zu(); } }).observe(el, { attributes: true, attributeFilter: ["hidden"] });
}
/* Tipp: erst der Anfangsbuchstabe, dann verstreut weitere, höchstens die Hälfte */
function tipp(n) {
  const zu = [...n.el.querySelectorAll(".nah-name i:not(.an)")]; n.tipps = (n.tipps || 0) + 1; const i = n.tipps === 1 ? zu[0] : zu[Math.floor(wuerfel(n.zahl * 31 + n.tipps * 7)() * zu.length)]; if (!i) return; i.classList.add("an", "einzeln"); const da = n.zahl - zu.length + 1; n.el.querySelector(".nah-info").innerHTML = `<span class="nur-lesen">Buchstabe ${+i.dataset.i + 1}: ${esc(i.textContent)}</span>`; if (da >= Math.floor(n.zahl / 2)) n.el.querySelector(".nah-tipp").disabled = true;
}
function aufdecken(n) {
  if (n.offen) return; n.offen = true; n.kopfAb = 0; const A = n.o.A, el = n.el, neu = n.o.aufgedeckt(), gr = A.cm ? `${A.cm} cm lang` : A.h ? `bis ${A.h} cm hoch` : ""; el.classList.add("offen"); el.setAttribute("aria-label", A.n);
  el.querySelector(".nah-info").innerHTML = `<span class="nur-lesen">${esc(A.n)}</span><p>${[A.l && `<i>${esc(A.l)}</i>`, n.o.kleid && esc(n.o.kleid), gr].filter(Boolean).join(" · ")}</p>`; const tun = el.querySelector(".nah-tun"); tun.innerHTML = `<a class="nah-link${neu ? " neu" : ""}" href="${n.o.ziel}">${neu ? "Neu in deiner Sammlung" : "In der Sammlung ansehen"}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></a>`; tun.querySelector("a").focus({ preventScroll: true });
}
function zu() { const n = N; if (!n || !n.ziel) return; n.ziel = 0; n.kopfZ = [0, 0, 0]; n.zieht = null; n.el.classList.remove("frage"); n.el.classList.add("weg"); }
function ende() {
  const n = N; if (!n) return; N = null; cancelAnimationFrame(n.lauf); Szene.ruht?.(false); n.el.remove(); for (const [c] of n.mit || []) c.remove(); if (n.sofort) for (const a of n.teile || []) a.cancel(); else menueDa(n);
  /* Das letzte Bild gleicht der Startseite: kurz überblenden, dann erst wegräumen */
  const c = R.c, fort = () => { if (N) return; c.remove(); R.frei(); }; if (!c.isConnected || n.sofort) fort(); else c.animate({ opacity: [1, 0] }, { duration: 220, fill: "forwards" }).onfinish = e => { fort(); e.target.cancel(); };
  if (n.vorher?.isConnected && n.vorher !== document.body) n.vorher.focus({ preventScroll: true });
}
document.addEventListener("keydown", e => { if (!N) return; if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); zu(); } else if (e.key === "Tab") { const l = [...N.el.querySelectorAll("button:not(:disabled),a")], i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l.at(e.shiftKey ? -1 : 0).focus(); } } }, true);
addEventListener("hashchange", () => { if (N) { N.sofort = true; ende(); } });
addEventListener("resize", () => { const n = N; if (!n) return; if (innerWidth === n.W && Math.abs(innerHeight - n.H) < 120) return; n.sofort = true; ende(); });
return { auf, vor, zu, offen: () => !!N, stand: () => N && { e: N.e, u: N.u, modell: N.modell, boden: N.boden, luft: N.luft, sitz: N.sitzt, sE: N.sE, s0: N.s0, pr: N.pr, ohne: !!N.ohne, gier: N.gier } };
})();
