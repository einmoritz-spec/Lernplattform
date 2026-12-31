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
let arbeiter = null, nr = 0; const wartet = new Map(), fertig = new Map(), MODELLE = GROB ? 2 : 4;
function modell(id, art) {
  const k = id + "|" + art; if (fertig.has(k)) return fertig.get(k); const p = new Promise((ja, nein) => { if (!arbeiter) { arbeiter = new Worker("js/nah-werkstatt.js"); arbeiter.onmessage = ({ data }) => { const w = wartet.get(data.nr); wartet.delete(data.nr); if (w) data.fehler ? w[1](new Error(data.fehler)) : w[0](data); }; arbeiter.onerror = e => { for (const w of wartet.values()) w[1](e); wartet.clear(); arbeiter = null; }; } wartet.set(++nr, [ja, nein]); arbeiter.postMessage({ nr, id, art, grob: GROB }); });
  fertig.set(k, p); p.catch(() => { }); while (fertig.size > MODELLE) fertig.delete(fertig.keys().next().value); return p;
}
/* Vögel und Säugetiere gibt es als lebendiges 3D-Modell (nah-vogel3d.js, nah-saeuger3d.js), alles andere rechnet die Werkstatt */
const raum = (t, frist) => { const w = () => modell(t.m.b.n, artVon(t)), D3 = [window.NahVogel3d, window.NahSaeuger3d].find(x => x?.passt(t)); if (!D3) return w(); const p = D3.hole(t); /* frist: Bei langsamem Netz nicht ewig warten, sondern das gerechnete Modell nehmen. Das andere lädt weiter und ist beim nächsten Mal da */ return (frist ? Promise.race([p, new Promise((_, nein) => setTimeout(nein, frist, new Error("3D-Vogel lädt zu lange")))]) : p).catch(w); };
/* In einer ruhigen Minute alles bereitlegen, was beim ersten Antippen sonst stocken würde: Zeichenprogramme der Grafikkarte und Werkstatt */
const nahOffen = () => !!document.querySelector("#nah");
function vorwaermen() { if (Szene.zustand?.()?.bunt || !document.body.classList.contains("startseite") || !kann()) return; R ||= NahBild.neu(document.createElement("canvas"), GROB); modell("", "vorab").then(d => { fertig.delete("|vorab"); if (!nahOffen()) for (const f of [d.FELL, d.FS]) if (f) R?.tierProgramm(f); window.NahVogel3d?.vorab(R.g).catch(() => { }); window.NahSaeuger3d?.vorab(R.g).catch(() => { }); setTimeout(vorrat, 600); }).catch(() => { }); }
/* Tiere, die gerade zu sehen sind, schon neben der Seite rechnen: Beim Antippen ist das Modell dann da. Alle halbe Minute nachsehen, immer nur eines zugleich */
async function vorrat() {
  setTimeout(vorrat, 30000); if (N || document.hidden || !document.body.classList.contains("startseite")) return; const w = Szene.zustand?.()?.held ? scrollY : 0, L = [window.SzVoegel, window.SzTiere].flatMap(Q => (Q?.sicht?.() || []).map(s => { const x = (s.x0 + s.x1) / 2, y = (s.y0 + s.y1) / 2 - w; return x > 0 && x < innerWidth && y > 0 && y < innerHeight ? Q.treffer(x, y, 4) : null; })).filter(t => t?.m?.b && t.z);
  for (const t of L.slice(0, MODELLE)) { if (N) return; await raum(t).catch(() => { }); }
}
addEventListener("load", () => setTimeout(() => (window.requestIdleCallback || setTimeout)(() => { try { vorwaermen(); } catch (e) { console.error(e); } }), 3000));
const artVon = t => t.z?.loch ? "loch:" + (/x\d/.exec(t.z.fr || "")?.[0] || (/jung/.test(t.m.b.n) ? "x7" : "x1")) : t.haltung ? "stand:" + t.haltung : t.z.luft ? "flug" : t.z.nass ? "wasser" : t.m.nur && !/^[skzp]$/.test(t.m.nur) ? "sitz" : "stand";   // sitz: auf dem Ast, Zehen umgreifen ihn
function vor(t) { if (t?.m?.b && t.z && kann()) { raum(t).catch(() => { }); const s = Szene.zustand?.(); if (s?.wald && s.ohneBaum && window.SzHoehle?.nah(s, t.z, 1)) SzHoehle.nahBild(s); } if (!R && kann()) setTimeout(() => R || (R = NahBild.neu(document.createElement("canvas"), GROB)), 0); }

let R = null, geht; const kann = () => geht ??= !!window.NahBild && !!window.Worker && (() => { try { const g = document.createElement("canvas").getContext("webgl2"); g?.getExtension("WEBGL_lose_context")?.loseContext(); return !!g; } catch { return false; } })();

/* ---------- Landschaft der Startseite in ein Bild ---------- */
function landschaft(st, H, pflanzen, ohneAst, ohneBaum, weiter) {
  const q = Math.min(2, devicePixelRatio || 1, 2560 / st.breit), hoch = st.held ? Math.max(st.hoch, scrollY + H) : H, c = lw(st.breit * q, hoch * q), x = c.getContext("2d"), hi = document.getElementById("szHimmel"), o = hi.getBoundingClientRect(), oben = st.held ? 0 : o.top;
  x.fillStyle = `rgb(${st.grund.map(Math.round)})`; x.fillRect(0, 0, c.width, c.height); x.scale(q, q);
  for (const e of hi.children) { if (e.tagName !== "CANVAS" || /sz-(ti|le|bo|vo)/.test(e.className) || !pflanzen && e.className === "sz-pf" || !e.width) continue; const b = e.getBoundingClientRect(), s = getComputedStyle(e); if (!b.width || s.display === "none") continue; x.globalAlpha = +s.opacity; const X = b.left - o.left, Y = b.top - o.top + oben, S = ohneBaum && e === Szene.land() && st.ohneBaum; try { if (S) { x.save(); x.beginPath(); x.rect(X, Y, S.x, b.height); x.clip(); } x.drawImage(e, X, Y, b.width, b.height); if (S) { x.restore(); x.drawImage(S.c, X + S.x, Y + S.y, S.b, S.h); } } catch { } } x.globalAlpha = 1;
  /* Am Handy endet die Landschaft über den Kacheln. Für die Fahrt geht ihr Boden mit den Farben der letzten Zeilen weiter, sonst klafft unten eine leere Fläche, sobald das Menü weg ist */
  if (st.held && weiter) { const v = st.hoch - 3, k = lw(96, 1), y = k.getContext("2d"); y.imageSmoothingQuality = "high"; y.drawImage(c, 0, (v - 7) * q, c.width, 6 * q, 0, 0, 96, 1); x.imageSmoothingQuality = "high"; x.drawImage(k, .5, 0, 95, 1, 0, v, st.breit, hoch - v); const s = lw(c.width, 14 * q), u = s.getContext("2d"), g = u.createLinearGradient(0, 0, 0, s.height); u.drawImage(k, .5, 0, 95, 1, 0, 0, s.width, s.height); u.globalCompositeOperation = "destination-in"; g.addColorStop(0, "transparent"); g.addColorStop(1, "#000"); u.fillStyle = g; u.fillRect(0, 0, s.width, s.height); x.drawImage(s, 0, v - 13.5, st.breit, 14);
    /* nach unten verlaufen die Farben ineinander */ const m = lw(7, 1), M = lw(7, 32), w = M.getContext("2d"), G = w.createLinearGradient(0, 0, 0, 32); m.getContext("2d").drawImage(k, 0, 0, 7, 1); w.drawImage(m, 0, 0, 7, 32); w.globalCompositeOperation = "destination-in"; G.addColorStop(0, "transparent"); G.addColorStop(1, "#000"); w.fillStyle = G; w.fillRect(0, 0, 7, 32); x.drawImage(M, .5, 0, 6, 32, 0, v, st.breit, Math.min(170, hoch - v)); if (hoch - v > 170) x.drawImage(m, .5, 0, 6, 1, 0, v + 169.5, st.breit, hoch - v - 169.5); }
  else ausblenden(x, st, hoch);
  window.SzVoegel?.deko?.(x, ohneAst); return { c, hoch };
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
function ast(L, q, B, st, li, A) {
  const w = wuerfel(L * 131 | 0), b = B, h = A ? Math.min(B, L * q * 7) : L * q * 1.5, c = lw(b, h), x = c.getContext("2d"), dick = klemm(L * .15, 1.4, 5) * q, ax = b * .5, y0 = h * .5, F = (f, a = 1) => `rgba(${(typeof f === "string" ? hex(f) : f).map((v, i) => Math.round(255 * klemm(v * li[i])))},${a})`, Y = t => { if (A) return y0 + (A.bei((t - .5) * b / q, "y") + .22) * q; const d = t - .5, frei = weich(.03, .16, Math.abs(d)); return y0 + dick * .5 + Math.sin(d * 3.1) * h * .05 * frei + (Math.sin(t * 17 + 1) - Math.sin(9.5)) * dick * .07 * frei; }, D = t => A ? A.bei((t - .5) * b / q, "b") * q * (1 + .04 * Math.sin(t * b / q * 1.7)) : dick * misch(1.35, .55, t) * (1 + .06 * Math.sin(t * 43)), schnee = st.jahr === "winter"; x.lineCap = "round";
  /* Zweige und Laub hinter dem Ast */
  const zweig = (t, r, l, d) => { const P = [[t * b, Y(t)]]; let a = r; for (let i = 0; i < 14; i++) { a += (w() - .5) * .16; const p = P[i]; P.push([p[0] + Math.cos(a) * l / 14, p[1] + Math.sin(a) * l / 14]); } for (let i = 1; i < P.length; i++) { x.strokeStyle = F("#55463b"); x.lineWidth = d * (1 - i / 17); x.beginPath(); x.moveTo(...P[i - 1]); x.lineTo(...P[i]); x.stroke(); x.strokeStyle = F("#947f6b", .6); x.lineWidth = d * .28 * (1 - i / 17); x.beginPath(); x.moveTo(P[i - 1][0] - d * .1, P[i - 1][1] - d * .16); x.lineTo(P[i][0] - d * .1, P[i][1] - d * .16); x.stroke(); } return P; };
  const FB = { fruehling: ["#8fb04e", "#a7c465", "#7b9c42"], sommer: ["#5d8238", "#6f9545", "#4d7030"], herbst: ["#c98a34", "#b5602f", "#d9ab4c"], winter: [] }[st.jahr] || [];
  const blatt = (X, Y1, r, l, f) => { x.save(); x.translate(X, Y1); x.rotate(r); const g = x.createLinearGradient(0, -l * .3, 0, l * .3); g.addColorStop(0, F(f.map(v => v * 1.18))); g.addColorStop(.5, F(f)); g.addColorStop(.52, F(f.map(v => v * .84))); g.addColorStop(1, F(f.map(v => v * .94))); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(l * .22, -l * .36, l * .68, -l * .30, l, 0); x.bezierCurveTo(l * .68, l * .30, l * .22, l * .36, 0, 0); x.fill(); x.clip(); x.strokeStyle = F(f.map(v => v * 1.35), .6); x.lineWidth = l * .014; x.beginPath(); x.moveTo(-l * .12, 0); x.lineTo(l * .95, 0); for (let i = 1; i < 6; i++) { const u = i / 6.5; x.moveTo(l * u, 0); x.lineTo(l * (u + .15), -l * .24 * Math.sin(u * 2.7 + .35)); x.moveTo(l * u, 0); x.lineTo(l * (u + .15), l * .24 * Math.sin(u * 2.7 + .35)); } x.stroke(); x.restore(); };
  if (A) echtesLaub(x, A, ax, y0, q, F, blatt, w, schnee); else for (const [t, r] of [[.10, -1.05], [.24, .95], [.76, .85], [.86, -.75], [.95, -.35], [.03, .6]]) { const P = zweig(t, r, L * q * (.45 + w() * .3), dick * .34); if (FB.length) for (let i = 4; i < P.length; i += 2) blatt(...P[i], r + (i % 4 ? .75 : -.75) + (w() - .5) * .4, L * q * (.15 + w() * .07) * klemm(18 / L, .45, 1.2), hex(FB[Math.floor(w() * 3)])); else if (schnee) { x.fillStyle = F("#5f4a3d"); for (let i = 5; i < P.length; i += 3) { x.beginPath(); x.ellipse(P[i][0], P[i][1], dick * .15, dick * .08, r, 0, TAU); x.fill(); } } }
  /* Ast mit Rinde: oben hell, unten dunkel, feine Risse und Flechten */
  const N = 160, um = () => { x.beginPath(); for (let i = 0; i <= N; i++) x.lineTo(i / N * b, Y(i / N) - D(i / N) / 2); for (let i = N; i >= 0; i--) x.lineTo(i / N * b, Y(i / N) + D(i / N) / 2); x.closePath(); }; um(); x.save(); x.clip();
  for (let i = 0; i < b; i += 3) { const t = i / b, y = Y(t), d = D(t), g = x.createLinearGradient(0, y - d / 2, 0, y + d / 2); g.addColorStop(0, F("#a8937e")); g.addColorStop(.3, F("#86715f")); g.addColorStop(.75, F("#54463b")); g.addColorStop(1, F("#3b312b")); x.fillStyle = g; x.fillRect(i, y - d / 2 - 1, 4, d + 2); }
  for (let i = 0; i < 620; i++) { const t = w(), v = w() - .5, l = (.004 + w() * .022), y = Y(t) + D(t) * v; x.strokeStyle = w() < .5 ? F("#2e2520", .12 + w() * .3) : F("#c9b59d", .06 + w() * .22); x.lineWidth = dick * (.008 + w() * .022); x.beginPath(); x.moveTo(t * b, y); x.quadraticCurveTo((t + l / 2) * b, y + (w() - .5) * dick * .08, (t + l) * b, Y(t + l) + D(t + l) * v); x.stroke(); }
  for (let i = 0; i < 46; i++) { const t = w(), y = Y(t) + D(t) * (w() * .7 - .45), r = dick * (.03 + w() * .07); x.fillStyle = F(w() < .6 ? "#a9b08a" : "#c7b45e", .32); for (let k = 0; k < 6; k++) { x.beginPath(); x.ellipse(t * b + (w() - .5) * r * 3, y + (w() - .5) * r * 1.6, r * (.4 + w() * .5), r * (.3 + w() * .3), w() * 3, 0, TAU); x.fill(); } } x.restore();
  if (schnee) { const S = t => dick * .34 * (.55 + .45 * Math.sin(t * 9 + 1)) * weich(0, .10, Math.abs(t - .5)) * weich(-.35, .25, Math.sin(t * 21 + 2)); x.fillStyle = F([.96, .98, 1]); x.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; x.lineTo(t * b, Y(t) - D(t) / 2 - S(t)); } for (let i = N; i >= 0; i--) { const t = i / N; x.lineTo(t * b, Y(t) - D(t) / 2 + S(t) * .35); } x.fill(); }
  /* Schatten des Vogels auf der Rinde; die Füße stehen ein wenig tiefer als die Oberkante, so greifen sie um den Ast */
  const oben = Y(.5) - D(.5) / 2; x.save(); x.globalCompositeOperation = "source-atop"; x.translate(ax, oben + dick * .1); x.scale(1, dick * .75 / (L * q * .3)); const sg = x.createRadialGradient(0, 0, 0, 0, 0, L * q * .3); sg.addColorStop(0, "rgba(20,14,10,.55)"); sg.addColorStop(1, "rgba(20,14,10,0)"); x.fillStyle = sg; x.fillRect(-L * q * .3, -L * q * .3, L * q * .6, L * q * .6); x.restore();
  return { c, b, h, ax, ay: A ? y0 : oben + dick * .1, q };
}
function pfosten(L, q, H, breit, st, li, pfahl, neig) {
  const w = wuerfel(17), b = klemm(breit, L * .27, L * 1.6) * q, h = Math.min(4000, Math.max(H, b)), c = lw(b * 1.5, h), x = c.getContext("2d"), l = b * .25, ry = b * .13, y0 = ry * 1.6 + b * .12, F = (f, a = 1) => `rgba(${hex(f).map((v, i) => Math.round(255 * klemm(v * li[i])))},${a})`; x.transform(1, 0, -neig, 1, neig * y0, 0); const g = x.createLinearGradient(l, 0, l + b, 0); for (const [t, f] of [[0, "#5d5248"], [.22, "#a08d78"], [.42, "#8d7a67"], [.8, "#54483e"], [1, "#3d342d"]]) g.addColorStop(t, F(f)); x.fillStyle = g; x.beginPath(); x.moveTo(l, y0); x.lineTo(l, h); x.lineTo(l + b, h); x.lineTo(l + b, y0); x.ellipse(l + b / 2, y0, b / 2, ry, 0, 0, Math.PI); x.fill(); x.save(); x.beginPath(); x.rect(l, y0, b, h); x.clip();
  for (let i = 0; i < 170; i++) { let X = l + w() * b, y = y0 + w() ** 1.3 * h; x.strokeStyle = w() < .6 ? F("#2c2420", .10 + w() * .35) : F("#cdbba4", .08 + w() * .2); x.lineWidth = b * (.003 + w() * .012); x.beginPath(); x.moveTo(X, y); for (let k = 0; k < 8; k++) { X += (w() - .5) * b * .015; y += h * .035; x.lineTo(X, y); } x.stroke(); }
  if (pfahl) { const m = x.createLinearGradient(0, h * .45, 0, h); m.addColorStop(0, F("#3d4a35", 0)); m.addColorStop(1, F("#2f3b2a", .85)); x.fillStyle = m; x.fillRect(l, 0, b, h); } x.restore();
  x.fillStyle = F("#b7a48d"); x.beginPath(); x.ellipse(l + b / 2, y0, b / 2, ry, 0, 0, TAU); x.fill(); x.strokeStyle = F("#7b6956", .7); for (let i = 1; i < 7; i++) { x.lineWidth = b * .006; x.beginPath(); x.ellipse(l + b * .48, y0, b * .5 * i / 7, ry * i / 7, 0, 0, TAU); x.stroke(); } x.strokeStyle = F("#5a4a3c", .7); x.lineWidth = b * .01; x.beginPath(); x.moveTo(l + b * .48, y0); x.lineTo(l + b * .9, y0 + ry * .35); x.stroke();
  if (st.jahr === "winter") { x.fillStyle = F("#f5f9ff"); x.beginPath(); x.ellipse(l + b / 2, y0 - ry * .25, b * .47, ry * .95, 0, 0, TAU); x.fill(); } return { c, b: c.width, h, ax: l + b / 2, ay: y0 - (st.jahr === "winter" ? ry * .25 : 0), q };
}
/* Fuß des Pfostens: im Wasser mit runder Kante, Spiegelbild und Ring, auf der Wiese verläuft er im Gras */
function amFuss(s, wasser, li) {
  const { c, b, h } = s, B = b / 1.5, d = B * .16; if (!wasser) { const x = c.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "destination-out"; const g = x.createLinearGradient(0, h - B * .5, 0, h); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "#000"); x.fillStyle = g; x.fillRect(0, h - B * .5, b, B * .5); return s; }
  const r = Math.min(h * .55, B * 4), n = lw(b, h + r), x = n.getContext("2d"), m = lw(b, r), y = m.getContext("2d"), F = (v, a) => `rgba(${li.map(l => Math.round(v * klemm(l)))},${a})`, fx = b / 2 - (s.neig || 0) * h;
  y.translate(0, h - d); y.scale(1, -1); y.drawImage(c, 0, 0); y.setTransform(1, 0, 0, 1, 0, 0); y.globalCompositeOperation = "destination-in"; const g = y.createLinearGradient(0, 0, 0, r); g.addColorStop(0, "rgba(0,0,0,.42)"); g.addColorStop(1, "rgba(0,0,0,0)"); y.fillStyle = g; y.fillRect(0, 0, b, r);
  for (let i = 0; i < r; i += 2) x.drawImage(m, 0, i, b, 2, Math.sin(i / B * 9) * B * .03 * (.3 + i / r), h - d + i, b, 2.4);
  x.save(); x.beginPath(); x.rect(0, 0, b, h - d); x.ellipse(fx, h - d, B / 2, d, 0, 0, Math.PI); x.clip(); x.drawImage(c, 0, 0); x.restore(); for (const [k, a] of [[.52, .5], [.62, .22]]) { x.strokeStyle = F(255, a); x.lineWidth = B * .018; x.beginPath(); x.ellipse(fx, h - d, B * k, d * k * 2.1, 0, -.15, Math.PI + .15); x.stroke(); }
  return { ...s, c: n, h: h + r };
}
/* Zweige, Blätter, Knospen und Blüten des echten Asts */
function echtesLaub(x, A, ax, y0, q, F, blatt, w, schnee) {
  const X = v => ax + v * q, Y = v => y0 + (v + .22) * q; x.lineCap = x.lineJoin = "round";
  for (const Z of A.zweige) for (const [f, a, br, o] of [["#40352d", 1, 1, 0], ["#6b5a4c", 1, .72, .10], ["#9b8772", .7, .28, .24]]) for (let i = 1; i < Z.length; i++) { const p = Z[i - 1], r = Z[i], d = r.b * q; x.strokeStyle = F(f, a); x.lineWidth = Math.max(.6, d * br); x.beginPath(); x.moveTo(X(p.x) - d * o * .4, Y(p.y) - d * o); x.lineTo(X(r.x) - d * o * .4, Y(r.y) - d * o); x.stroke(); }
  if (schnee) for (const Z of A.zweige) for (let i = 2; i < Z.length; i++) { if (Math.sin(i * 1.9 + Z[0].x) < -.3) continue; const p = Z[i - 1], r = Z[i], d = r.b * q; x.strokeStyle = F([.96, .98, 1]); x.lineWidth = d * .7; x.beginPath(); x.moveTo(X(p.x), Y(p.y) - d * .5); x.lineTo(X(r.x), Y(r.y) - d * .5); x.stroke(); }
  for (const l of A.laub) {
    const a = X(l.x), b = Y(l.y), r = l.l * q; if (a < -r * 2 || a > x.canvas.width + r * 2 || b < -r * 2 || b > x.canvas.height + r * 2) continue;
    if (l.art === "knospe") { x.save(); x.translate(a, b); x.rotate(l.w); const g = x.createLinearGradient(0, -r * .5, 0, r * .5); g.addColorStop(0, F(hex(l.f).map(v => v * 1.35))); g.addColorStop(1, F(hex(l.f).map(v => v * .7))); x.fillStyle = g; x.beginPath(); x.moveTo(-r, 0); x.quadraticCurveTo(-r * .2, -r * .75, r, 0); x.quadraticCurveTo(-r * .2, r * .75, -r, 0); x.fill(); x.strokeStyle = F(hex(l.f).map(v => v * .55), .7); x.lineWidth = r * .05; x.beginPath(); x.moveTo(-r * .8, r * .12); x.quadraticCurveTo(0, r * .1, r * .8, 0); x.stroke(); x.restore(); }
    else if (l.art === "bluete") { for (let i = 0; i < 5; i++) { const t = i * 1.257 + l.w, u = a + Math.cos(t) * r, v = b + Math.sin(t) * r, g = x.createRadialGradient(a, b, r * .2, u, v, r); g.addColorStop(0, F("#eab9c6")); g.addColorStop(.5, F("#f8e3e9")); g.addColorStop(1, F("#fffafb")); x.fillStyle = g; x.beginPath(); x.ellipse(u, v, r * .95, r * .74, t, 0, TAU); x.fill(); x.strokeStyle = F("#d99aab", .25); x.lineWidth = r * .03; x.stroke(); } for (let i = 0; i < 11; i++) { const t = i * .57 + l.w, d = r * (.5 + .25 * (i % 3) / 2); x.strokeStyle = F("#f4e6dc"); x.lineWidth = r * .045; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(t) * d, b + Math.sin(t) * d); x.stroke(); x.fillStyle = F("#d8a93c"); x.beginPath(); x.arc(a + Math.cos(t) * d, b + Math.sin(t) * d, r * .075, 0, TAU); x.fill(); } x.fillStyle = F("#b8677a"); x.beginPath(); x.arc(a, b, r * .2, 0, TAU); x.fill(); }
    else { x.strokeStyle = F("#7a6a4a"); x.lineWidth = Math.max(.5, r * .035); x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(l.w) * r * .12, b + Math.sin(l.w) * r * .12); x.stroke(); blatt(a + Math.cos(l.w) * r * .1, b + Math.sin(l.w) * r * .1, l.w, r, hex(l.f)); }
  }
}
/* Kiefer im Wald, an der Spechte klettern: echte Lage und Dicke, Borke als Kachel (tools/baeume/borke.py), um den runden Stamm gelegt */
function stamm(borke, q, H, breit, li) {
  const b = breit * q, h = Math.min(4000, H * 4.4), c = lw(b, h), x = c.getContext("2d"), K = 48 * q, R = b / 2, F = f => `rgb(${hex(f).map((v, i) => Math.round(255 * klemm(v * li[i])))})`, d = Math.max(1, b / 700), t = lw(Math.max(1, Math.min(borke.naturalWidth, K)), Math.max(1, Math.min(borke.naturalWidth, K))), B = t.width;
  t.getContext("2d").drawImage(borke, 0, 0, B, B); x.imageSmoothingQuality = "high";
  for (let X = 0; X < b; X += d) { const m = 1 - (X + d / 2) / R, u = (Math.acos(klemm(m, -1, 1)) * R / K) % 1 * B, v = Math.max(.5, Math.min(B - u, d / Math.sqrt(Math.max(.015, 1 - m * m)) / K * B)); for (let Y = -K * .3; Y < h; Y += K) x.drawImage(t, u, 0, v, B, X, Y, d + .6, K + .6); }
  /* Rundung und Tageslicht; am Rand stehen die Platten leicht uneben vor */
  x.globalCompositeOperation = "multiply"; const g = x.createLinearGradient(0, 0, b, 0); for (const [n, f] of [[0, "#8d8580"], [.10, "#e9e2da"], [.30, "#ffffff"], [.58, "#c9c1bb"], [.85, "#7d7470"], [1, "#4f4845"]]) g.addColorStop(n, F(f)); x.fillStyle = g; x.fillRect(0, 0, b, h);
  x.globalCompositeOperation = "destination-out"; const w = wuerfel(31); for (const r of [0, 1]) for (let Y = 0; Y < h;) { const n = q * (1.2 + w() * 3) + 1, e = q * (.15 + w() * .45), X = r ? b : 0, m = r ? -1 : 1; x.beginPath(); x.moveTo(X - m * 2, Y); x.quadraticCurveTo(X + m * e * 2, Y + n / 2, X - m * 2, Y + n); x.fill(); Y += n * (.9 + w() * 1.4); }
  return { c, b, h, ax: q * .1, ay: h * .5, q, fest: true };
}
/* Der Stamm kommt nach, sobald die Borke geladen ist. Bis dahin zeigt ihn die Landschaft */
async function kiefer(n, q, H, li) {
  n.steht = n.echt = n.baum = true; const i = new Image(), d = n.st.lichtung.kletterbaum.dick / n.s0; i.src = BILDORT + "bilder/wald/borke-kiefer.webp"; await i.decode().catch(() => { }); if (N !== n || !i.naturalWidth) return;
  R.dazu.fern(stamm(i, q / 5, H, d, li)); await new Promise(r => setTimeout(r, 0)); if (N === n) R.dazu.sitz(stamm(i, q, H, d, li));
}

/* Der Spechtbaum aus der Nähe (szene-hoehle.js): derselbe Baum aus den feinen Bildern (nahBild), genau an seiner Stelle, dazu feinste Rinde und die Löcher. Er wird nicht gespiegelt, auch wenn der Vogel nach links schaut */
function spechtbaum(n, q, W, H, li) {
  const { st, t: { z }, s0 } = n, T = n.specht, S = SzHoehle.lage(st), e = q / s0, b = Math.min(3600, W * 1.5), h = Math.min(3600, H * 1.6), ax = b * .5, y0 = h * .5, x0 = z.x - ax / e, seite = x => x.setTransform(e, 0, 0, e, ax - z.x * e, y0 - z.y * e), w = wuerfel(4711), bu = T.baum === "buche";
  const roh = lw(b, h), a = roh.getContext("2d"); seite(a); a.imageSmoothingQuality = "high"; SzHoehle.male(a, st);
  /* die feinen Bilder ersetzen den Baum weich vom Rand her */
  for (const { img, m } of SzHoehle.nahBild(st).L) {
    const f = S.k / m[4], X = S.x - m[2] * f, Y = S.y - m[3] * f, B = m[0] * f, h1 = m[1] * f, k = lw(b, h), y = k.getContext("2d"), rand = .05 * S.k; const maske = (c, op) => { c.save(); c.globalCompositeOperation = op; for (const [x1, y1, x2, y2] of [[X, 0, X + rand, 0], [X + B, 0, X + B - rand, 0], [0, Y, 0, Y + rand], [0, Y + h1, 0, Y + h1 - rand]]) { const G = c.createLinearGradient(x1, y1, x2, y2); G.addColorStop(0, "rgba(0,0,0,0)"); G.addColorStop(1, "#000"); c.fillStyle = G; c.fillRect(X - 1e4, Y - 1e4, 2e4, 2e4); } c.restore(); };
    seite(y); y.fillRect(X, Y, B, h1); maske(y, "destination-in"); a.save(); a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = "destination-out"; a.drawImage(k, 0, 0); a.restore();
    y.globalCompositeOperation = "copy"; y.imageSmoothingQuality = "high"; y.drawImage(img, X, Y, B, h1); maske(y, "destination-in"); a.save(); a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = "lighter"; a.drawImage(k, 0, 0); a.restore();
  }
  const c = st.imLicht(roh, x0, b / e), x = c.getContext("2d"), F = (f, a = 1) => `rgba(${hex(f).map((v, i) => Math.round(255 * klemm(v * li[i])))},${a})`, L = (y, v) => ax + T.kante((y - y0) / q, v) * q;
  /* feinste Risse, Poren und Flechtenkörnchen, die in den Bildern keinen Platz haben. Nur auf dem Stamm */
  x.save(); x.beginPath(); for (let i = 0; i <= 60; i++) x.lineTo(L(h * i / 60, 0) + q * .4, h * i / 60); for (let i = 60; i >= 0; i--) x.lineTo(L(h * i / 60, 1) - q * .4, h * i / 60); x.closePath(); x.clip(); x.globalCompositeOperation = "source-atop"; x.lineCap = "round";
  const X = y => { const l = L(y, 0); return l + (L(y, 1) - l) * (.5 - .5 * Math.cos(Math.PI * w())); }, viel = b * h / (q * q) / 900;
  if (bu) { for (let i = 0; i < 420 * viel; i++) { const y = w() * h, a = X(y), r = q * (.08 + w() * .4), d = q * (.012 + w() * .035); x.strokeStyle = F("#33362f", .10 + w() * .2); x.lineWidth = d; x.beginPath(); x.moveTo(a - r, y); x.quadraticCurveTo(a, y + r * .16, a + r, y + (w() - .5) * r * .2); x.stroke(); x.strokeStyle = F("#dcdccd", .12); x.beginPath(); x.moveTo(a - r, y + d * 1.3); x.quadraticCurveTo(a, y + r * .16 + d * 1.3, a + r, y + d * 1.3); x.stroke(); } }
  else for (let i = 0; i < 700 * viel; i++) { const y = w() * h, a = X(y), d = q * (.015 + w() * .05), m = q * (.2 + w() * 1.1), v = (w() - .5) * q * .3; for (const [f, k, o] of [["#33261d", .26, 0], ["#e2c9a6", .18, d]]) { x.strokeStyle = F(f, k); x.lineWidth = o ? d * .6 : d; x.beginPath(); x.moveTo(a + o, y); x.quadraticCurveTo(a + v + o, y + m / 2, a + o, y + m); x.stroke(); } }
  for (let i = 0; i < 2600 * viel; i++) { const y = w() * h; x.fillStyle = F(w() < .5 ? "#3a3c36" : "#dfe0d0", .08 + w() * .16); x.beginPath(); x.ellipse(X(y), y, q * (.012 + w() * .045), q * (.012 + w() * .04), 0, 0, TAU); x.fill(); }
  x.restore(); x.save(); seite(x); for (const o of T.L) if (Math.abs(o.y - z.y) * e < h * .6) SzHoehle.loch(x, o.x, o.y, o.w, o.hh, { ...o, baum: T.baum, L: li, fein: true }); x.restore();
  /* Schatten des Vogels auf der Rinde */
  if (!z.loch && !z.ast) { x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "source-atop"; const r = n.L * q * .42; x.translate(ax + n.L * q * .02, y0 + n.L * q * .16); x.scale(.42, 1); const G = x.createRadialGradient(0, 0, 0, 0, 0, r); G.addColorStop(0, "rgba(14,16,14,.42)"); G.addColorStop(.55, "rgba(14,16,14,.22)"); G.addColorStop(1, "rgba(14,16,14,0)"); x.fillStyle = G; x.fillRect(-r, -r, r * 2, r * 2); x.restore(); }
  /* ringsum weich auslaufend, dahinter steht der ganze Baum */
  x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "destination-in"; for (const [x2, y2] of [[b, 0], [0, h]]) { const G = x.createLinearGradient(0, 0, x2, y2); for (const [t, a] of [[0, 0], [.08, 1], [.92, 1], [1, 0]]) G.addColorStop(t, `rgba(0,0,0,${a})`); x.fillStyle = G; x.fillRect(0, 0, b, h); } x.restore();
  return { sitz: { c, b, h, ax: n.dir < 0 ? b - ax : ax, ay: y0, q, fest: true }, vor: z.loch && { ...davor(c, z.loch, seite), b, h, ax, ay: y0, q } };
}
/* Derselbe Stamm mit ausgesparter Öffnung */
function davor(c, l, seite) { const k = lw(c.width, c.height), x = k.getContext("2d"); x.drawImage(c, 0, 0); seite(x); x.globalCompositeOperation = "destination-out"; SzHoehle.oeffnung(x, l); x.fill(); x.globalCompositeOperation = "source-over"; SzHoehle.dunkel(x, l); return { c: k }; }
/* Der ganze Baum, wie er auf der Startseite steht, nur feiner gezeichnet: Mit ihm beginnt die Fahrt, die Landschaft dahinter ist ohne Baum */
function ganzerBaum(n) {
  const { st, t: { z }, s0 } = n, S = SzHoehle.lage(st), x0 = Math.floor(S.x - S.rahmen[0] * S.k), y0 = Math.floor(Math.max(-20, S.y - S.rahmen[2] * S.k)), b = S.x + S.rahmen[1] * S.k - x0, h = S.y + .06 * S.k - y0, u = Math.min(4, 2800 / Math.max(b, h)), roh = lw(b * u, h * u), x = roh.getContext("2d"); x.setTransform(u, 0, 0, u, -x0 * u, -y0 * u); SzHoehle.male(x, st); st.baumFuss?.(x); const c = st.imLicht(roh, x0, b), k = c.getContext("2d"); k.setTransform(u, 0, 0, u, -x0 * u, -y0 * u); if (n.y0 + n.rollt >= st.hoch) { k.globalCompositeOperation = "source-atop"; ausblenden(k, st, S.y + 9); }
  const m = { b: c.width, h: c.height, ax: (z.x - x0) * u, ay: (z.y - y0) * u, q: u * s0 }; return { fern: { c, ...m }, fernVor: z.loch && { ...davor(c, z.loch, x => x.setTransform(u, 0, 0, u, -x0 * u, -y0 * u)), ...m } };
}

/* ---------- Ablauf ---------- */
let N = null;
const BODEN = { see: 1, meer: 2, wiese: 3, sand: 4, schnee: 5 };
/* Bildausschnitt des kleinen Vogels, unter der Wasserlinie abgeschnitten */
/* hell: Tageslicht, in dem das Tier auf der Startseite steht. Vogelblätter sind schon so gefärbt (szene-voegel.js), die der Säugetiere nicht */
function kleinVogel(t, s0, st) { const li = st.tl || st.h.licht, hell = li.map(v => klemm(t.haltung || st.fluss ? v * .94 + .05 : st.dunkel ? v * .6 + .4 : v * .8 + .2)); const { bf: f, k, z } = t, tief = ((z.sink || 0) + (z.wat || 0)) / k, h = z.nass || z.wat ? klemm(f[5] - tief, 2, f[3]) : f[3], c = lw(f[2], h), x = c.getContext("2d"); x.drawImage(t.bild, f[0], f[1], f[2], h, 0, 0, f[2], h); if (t.haltung && Math.min(...hell) < .98) { x.globalCompositeOperation = "source-atop"; const v = lw(f[2], h); v.getContext("2d").drawImage(c, 0, 0); x.globalCompositeOperation = "multiply"; x.fillStyle = `rgb(${hell.map(q => Math.round(q * 255))})`; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = "destination-in"; x.drawImage(v, 0, 0); } return { c, licht: hell, b: f[2], h, ax: f[4], ay: f[5] - tief, q: s0 / k, rot: z.rot || 0 }; }
function auf(t, o) {
  const st = window.Szene?.zustand?.(); if (N || !st?.jahr || st.schlicht || !kann() || !(t.z && t.m?.b && t.bf || t.p)) return false;
  try { R ||= NahBild.neu(document.createElement("canvas"), GROB); if (!R || R.g.isContextLost()) { R = null; return false; } } catch (e) { console.error(e); return false; }
  const W = innerWidth, H = innerHeight, rollt = st.held ? scrollY : 0, pr0 = Math.min(devicePixelRatio || 1, 2), P = t.p, z = t.z, n = N = { t, o, st, W, H, pr: pr0, pr0, e: 0, ziel: 1, T0: performance.now(), letzte: performance.now(), zeiten: [], gier: 0, gierZ: 0, neig: 0, neigZ: 0, kopf: [0, 0, 0], kopfZ: [0, 0, 0], kopfAb: 0, modell: 0, dir: P ? 1 : z.re === false ? -1 : 1, ruhig: RUHE.matches || !Szene.bewegt() };
  const li0 = st.tl || st.h.licht, li = li0.map(v => klemm(v * .9 + .10)), hell = st.dunkelheit; const L = n.L = P ? Math.max(4, P.t.a.h) : t.m.b.L, s0 = n.s0 = P ? P.hoehe / L : t.k * t.m.b.q * (t.bf[6] || 1);
  if (P) { n.bb = L * Math.max(.7, SzPflanzen.lage3d(P).breit); n.bh = L; n.flach = !!P.fest && n.bb > L * 2.5; } else { const g = t.m.b.q * (t.ganz ? 1 : t.bf[6] || 1); const F = t.ganz || t.bf; n.bb = Math.max(L * .92, F[2] / g); n.bh = Math.max(F[3] / g, z.luft ? L : 0); }
  /* Spechtbaum im Wald: Der Stamm dahinter ist derselbe mit denselben Löchern. Schaut ein Vogel aus dem Loch, steht das Loch in der Mitte, der Körper bleibt hinter dem Stamm */
  n.specht = !P && st.ohneBaum && (t.m.nur === "k" || z.loch) && window.SzHoehle?.nah(st, z, s0) || null; const im = n.im = n.specht?.innen; n.hackt = n.specht && !im && !z.ast && SzHoehle.lage(st).phase === "bauen" && Math.hypot(z.x - SzHoehle.lage(st).jetzt.x, z.y - SzHoehle.lage(st).jetzt.y) < L * s0; if (im) { n.bb = L * .74; n.bh = L * .56; }
  const schmal = W < 700; n.sE = Math.max(s0 * 1.15, P ? Math.min(H * .60 / n.bh, W * (schmal ? .95 : n.flach ? .74 : .5) / n.bb) : Math.min(W * (schmal ? .84 : z.luft ? .40 : .50) / n.bb, H * (z.luft ? .46 : schmal ? .44 : .52) / n.bh));
  if (!P && !im && /specht/.test(t.m.id)) n.sE = Math.max(s0 * 1.15, n.sE * Math.min(1, (L / 46) ** .5));   // Spechte bleiben auch aus der Nähe verschieden groß: Der Schwarzspecht füllt das Bild, Buntspecht 71 %, Kleinspecht 57 % davon
  n.rollt0 = rollt; n.x0 = P ? P.x : z.x; n.y0 = (P ? P.y : z.y) - rollt;
  /* Wo ist es: Boden, Wasser, Luft oder ein Sitzplatz */
  n.steil = !P && z.ast ? z.rot * n.dir : !P && Math.abs(z.rot || 0) > 1 && !z.luft ? z.rot : 0; const nur = P ? null : t.m.nur || (z.loch ? "k" : ""), luft = !P && z.luft && !z.nass, sitz = !P && !luft && !z.nass && !z.wat && nur && nur !== "s" ? nur : n.steil ? "k" : st.fluss && !P && !luft && !z.nass && !z.wat ? "z" : null; n.luft = luft; n.sitzt = sitz; const el = sitz && /^[tk]$/.test(sitz) && (t.z.halt || t.m.halt)?.el?.(); if (el?.isConnected) platz(n, el); const winter = st.jahr === "winter";
  const wasser = P ? !!P.fest : z.nass || z.wat, art = luft || sitz ? 0 : wasser ? (st.meer ? 2 : 1) : st.meer ? (P ? /salz/.test(P.t.a.ort) : t.m.salz) ? 3 : 4 : winter ? 5 : 3; n.boden = art;
  n.xE = W * .5; n.yE = P ? H * (n.flach ? .56 : schmal ? .76 : .80) : luft ? H * .45 : Math.min(H * (sitz ? .64 : .72), H * (schmal ? .43 : .445) + n.bh * n.sE * .5); n.hyE = art ? n.yE - H * (P && !wasser ? .20 : wasser ? .30 : .27) : 0;
  if (n.platz) rahmen(n); else if (im) { n.xE -= im.dx * n.sE; n.yE = H * (schmal ? .40 : .42) - im.dy * n.sE; } else if (sitz === "k") { n.xE = W * (W < 700 ? .42 : .56); if (!n.steil) n.yE = H * (schmal ? .36 : .40); else if (t.haltung && z.re) n.yE = H * (schmal ? .33 : .38); /* Kopf oben: Platz für den Schwanz über der Frage */ }   // am Stamm hängt der Körper unter den Füßen
  n.fuss = !st.fluss && (sitz === "p" || sitz === "z" && !st.wald && !st.alpen);
  document.documentElement.classList.add("nah-an"); oberflaeche(n); menueWeg(n); Szene.ruht?.(true); window.LernplattformOffline?.vorrangFuer?.(new Promise(f => n.vorbei = f)); /* der Offline-Vorrat wartet so lange */ if (!P) raum(t).catch(() => { });
  /* Aufbau in kleinen Stücken: Zuerst entsteht das flache Bild der Landschaft, damit fährt die Kamera sofort los (vorfahrt). Das bewegt der Browser neben der Seite, es bleibt also flüssig, während hier Gras, Sitzplatz und Tier entstehen.
     Liegt alles auf der Grafikkarte, übernimmt sie mitten in der Fahrt, an derselben Stelle und mit demselben Tempo (los). Ein Stück darf ein Versprechen liefern, dann wird darauf gewartet */
  n.ab = performance.now(); const g = aufbau(n, { st, W, H, P, z, t, rollt, li0, li, hell, L, s0, art, sitz }), dran = v => requestAnimationFrame(() => setTimeout(stueck, 0, v)), stueck = v => { if (N !== n) return; if (!n.ziel) return umkehren(n); try { const ab = performance.now(); let r; do { r = g.next(v); v = undefined; if (r.done) return los(n); } while (!r.value?.then && performance.now() - ab < 7); r.value?.then ? r.value.then(dran, dran) : dran(); } catch (e) { console.error("Heranzoomen:", e); ende(); } }; dran(); return true;
}
const pause = ms => new Promise(r => setTimeout(r, Math.max(0, ms))), seit = n => performance.now() - n.ab;
/* Nachts hat die Landschaft ihre eigene Farbe (Schnee ist dann blau). Der nahe Boden übernimmt sie, sonst wechselt er beim Heranfahren sichtbar den Ton */
function bodenfarbe(S, c, st, wie) {
  const k = document.createElement("canvas"); k.width = 16; k.height = 1; const x = k.getContext("2d", { willReadFrequently: true }), q = c.height / S.hoch, y = st.wl + ((st.held ? st.hoch * .82 : st.hoch) - st.wl) * .3; x.imageSmoothingQuality = "low"; x.drawImage(c, 0, y * q, c.width, 8 * q, 0, 0, 16, 1); const d = x.getImageData(0, 0, 16, 1).data, m = [0, 1, 2].map(i => { const l = []; for (let j = 0; j < 16; j++) l.push(d[j * 4 + i]); return l.sort((a, b) => a - b)[8] / 255; });
  const F = m.map((v, i) => misch(1, klemm(v / Math.max(.02, (S.F1[i] + S.F2[i]) / 2 * S.li[i]), .45, 1.5), wie)); for (const w of ["F1", "F2", "H1", "H2", "H3"]) S[w] = S[w].map((v, i) => v * F[i]);
}
function* aufbau(n, { st, W, H, P, z, t, rollt, li0, li, hell, L, s0, art, sitz }) {
  const { c, hoch } = landschaft(st, H, !art, sitz === "a", !!n.specht, n.y0 + rollt < (st.hoch || 0)); n.ganz = hoch; n.hoch = st.held ? st.hoch * .82 : H; n.wl = st.wl; n.rollt = rollt;
  let G0 = null; if (n.specht) { yield; G0 = ganzerBaum(n); yield; }   // Der Spechtbaum wächst mit dem Vogel, deshalb fährt er als eigenes Teil vor der Landschaft
  if (!n.ruhig) { vorfahrt(n, c, hoch, P ? pflanzenbild(P, Math.min(L * n.sE * n.pr, L * s0 * 4 * n.pr), L, "jetzt") : t.bild && kleinVogel(t, s0, st), G0); yield; }
  const f = H * 1.9, S = { seite: c, breit: st.breit, hoch, wl: st.wl, weich: GROB ? [2, 4] : [3, 5], f, L, li: li0.map(v => Math.max(v, .16 + .08 * hell)), ton: li.map((v, i) => Math.max(v, [.44, .48, .60][i])), saum: st.h.schein.map(v => v / 255 * misch(.30, .22, hell)), boden: art, wind: n.ruhig ? 0 : .55, sch: st.h.schein.map(v => v / 255), G: [st.g?.x ?? st.breit * .5, 0], glanz: st.zeit === false ? .3 : klemm(.35 + st.h.tief * .8) * (st.g?.sonne === false && hell < .5 ? .3 : 1), scharf: [-.9, 2.6], schatten: z?.wat || P?.fest ? 0 : 1 };
  const G = WIESE[st.jahr].map(hex); [S.H1, S.H2, S.H3] = G; if (art === 1) { S.F1 = [.10, .22, .27]; S.F2 = [.24, .42, .47]; } else if (art === 2) { S.F1 = [.08, .24, .30]; S.F2 = [.25, .47, .50]; } else if (art === 4) { S.F1 = [.93, .85, .69]; S.F2 = [.80, .69, .52]; S.H1 = hex("#7c7d4c"); S.H2 = hex("#aeae78"); S.H3 = hex("#d9d3a0"); } else if (art === 5) { S.F1 = [.98, .99, 1]; S.F2 = [.78, .84, .93]; } else { S.F1 = G[0].map(v => v * .85); S.F2 = G[1]; }
  if (art > 2 && !st.trocken) S.uferab = st.meer ? 5 : 3.2; if (art > 2 && art !== 4) [S.halme, S.tupfer] = halme(L, n.sE, W, H, f, st, art === 4 ? "sand" : P ? "pflanze" : "wiese");
  if (art > 2 && hell > .1) bodenfarbe(S, c, st, hell * .85); n.S = S; yield;
  R.groesse(W, H, n.pr); R.szene(S); yield;
  if (P) yield* pflanze(n, P); else if (t.bild) R.dazu.klein(n.klein = kleinVogel(t, s0, st));
  if (n.platz) { yield; yield* platte(n); } else if (n.specht) {
    yield; for (const B = SzHoehle.nahBild(st); !B.fertig && seit(n) < 1100;) yield pause(12); const F = spechtbaum(n, Math.min(n.sE * n.pr, 60), W * n.pr, H * n.pr, st.imLicht ? st.ton.L.map(v => v * st.ton.k) : li); yield; R.dazu.sitz(F.sitz); yield; R.dazu.baum({ ...G0, nahVor: F.vor });
  } else if (sitz) { yield; const w = sitzplatz(n, sitz, li); if (w?.then) yield Promise.race([w, pause(1100 - seit(n))]); }
  if (!n.ohne) { yield Promise.race([tier(n), pause(n.ruhig ? 0 : 1000 - seit(n))]); while (n.lade) { lade(n); yield; } }
  if (n.ruhig) return;
  /* Probe: einmal alles zeichnen, bevor es zu sehen ist (die Grafikkarte legt dabei ihre Programme und Zwischenbilder an), dann ein Bild messen. Ist sie zu langsam, von Anfang an etwas gröber statt mitten in der Fahrt */
  const probe = () => R.zeichne(szenenbild(n, .97, 0, 0)); probe(); yield R.warte(); if (seit(n) < 1500) { probe(); const ms = yield R.warte(); if (ms > 11) { const pr = n.pr, stufe = v => Math.max(Math.min(pr, .8), pr * klemm(Math.sqrt(v / ms), .5, 1)); n.pr = stufe(8); n.prSteht = stufe(28); n.halb = ms > 14; /* am Ziel lieber gleichmäßig 30 Bilder in voller Schärfe als gröber */ R.groesse(W, H, n.pr); } }
}
/* ---------- Fahrt ---------- */
/* Sobald das Bild der Fahrt deckt, ist die Startseite dahinter unsichtbar geschaltet (nah-dicht, css/nah.css), sonst mischt der Browser sie in jedem Bild mit. Rechtzeitig vor dem Zurückblenden kommt sie wieder */
const offenlegen = () => document.documentElement.classList.remove("nah-dicht");
const FAHRT = 1.8, weg2e = u => { const a = u ** 1.6; return a / (a + (1 - u) ** 2.3); };   // weich anfahren, weich ankommen
/* Solange die Grafikkarte noch nicht bereit ist, wird die Kamera ab hier sanft langsamer, bleibt aber nie stehen. Liefert Weg und Tempo */
const U1 = .24, U2 = .42, vorUhr = t => { const x = t / FAHRT; if (x <= U1) return [x, 1]; const q = Math.exp(-(x - U1) / (U2 - U1)); return [U1 + (U2 - U1) * (1 - q), q]; };
const ANLAUF = .15, danachUhr = (u, r) => t => u + (t + (r - 1) * ANLAUF * (1 - Math.exp(-t / ANLAUF))) / FAHRT;
/* Landschaft, Tier und Sitzplatz als Seitenteile bewegen: uhr(t in s) → Weg. Nur transform und Deckkraft, das rechnet der Browser neben der Seite */
function bewege(n, uhr, dauer, schritte) {
  for (const a of n.vorA || []) a.cancel(); const T = [...Array(schritte + 1)].map((_, i) => dauer * (i / schritte) ** 1.6), LB = T.map(t => { const e = weg2e(klemm(uhr(t))); return [t / dauer, lageBei(n, e, 0), e]; }), o = { duration: dauer * 1000, fill: "forwards" }, von = document.timeline.currentTime;
  n.vorA = n.vorTeile.map(([el, f]) => { const a = el.animate(LB.map(([offset, l, e]) => ({ offset, transform: f(l, e) })), o); a.startTime = von; return a; });
}
function vorfahrt(n, c, hoch, kl, baum) {
  const v = n.vor = document.createElement("div"); v.className = "nah-vor"; v.setAttribute("aria-hidden", "true"); c.style.cssText = `width:${n.st.breit}px;height:${hoch}px`; v.append(c); n.vorTeile = [[c, l => `translate(${l.ox}px,${l.oy}px) scale(${l.k})`]];
  const dazu = o => { const k = o.c; k.style.cssText = `width:${k.width}px;height:${k.height}px`; v.append(k); n.vorTeile.push([k, l => `translate(${l.ax}px,${l.ay}px) scale(${l.s / o.q}) translate(${-o.ax}px,${-o.ay}px)`]); };
  if (baum) dazu(baum.fern);
  if (kl) { const k = kl.c, r = n.steil || kl.rot * n.dir || 0; k.style.cssText = `width:${k.width}px;height:${k.height}px`; v.append(k); n.vorTeile.push([k, (l, e) => `translate(${l.ax}px,${l.ay}px) rotate(${n.steil ? r : r * (1 - e)}rad) scale(${l.s / kl.q * n.dir},${l.s / kl.q}) translate(${-kl.ax}px,${-kl.ay}px)`]); }
  if (baum?.fernVor) dazu(baum.fernVor);   // schaut der Vogel aus dem Loch, liegt der Stamm davor
  /* Der Sitzplatz (Kachel, Suche, Karte, dazu sein Schnee) fährt mit, bis das nahe Bild ihn zeigt */
  if (n.platz) for (const el of [n.platz.el, n.platz.el.nextElementSibling]) if (el === n.platz.el || el?.matches?.(".sz-kappe")) { const b = el.getBoundingClientRect(), mx = b.x + b.width / 2, my = b.y + b.height / 2; n.vorTeile.push([el, l => { const k = l.s / n.s0; return `translate(${l.ax + (mx - n.x0) * k - mx}px,${l.ay + (my - n.y0) * k - my}px) scale(${k})`; }]); }
  document.getElementById("szHimmel").after(v); bewege(n, t => vorUhr(t)[0], 6, 90); v.animate({ opacity: [0, 1] }, { duration: 200, easing: "linear" }).onfinish = () => { if (N === n && n.ziel) document.documentElement.classList.add("nah-dicht"); };
}
function los(n) {
  const jetzt = performance.now(), [u, r] = n.vorA ? vorUhr(n.vorA[0].currentTime / 1000) : [0, 1]; n.u = u; n.v = r / FAHRT; n.T0 = n.letzte = jetzt; const c = R.c; c.className = "nah-bild"; c.setAttribute("aria-hidden", "true"); bild(jetzt); (n.vor || document.getElementById("szHimmel")).after(c); const D = n.ruhig ? 1 : 240; c.animate({ opacity: [0, 1] }, { duration: D, easing: "linear" }).onfinish = () => { if (N === n && n.ziel) document.documentElement.classList.add("nah-dicht"); };
  if (!n.vor) return; bewege(n, danachUhr(u, r), .4, 12); for (const [el] of n.vorTeile) if (!n.vor.contains(el)) (n.original ||= []).push(el.animate({ opacity: [1, 0] }, { duration: 120, delay: 200, fill: "both" }));
  setTimeout(() => { if (N === n) vorWeg(n); }, 390);
}
function vorWeg(n) { n.vor?.remove(); n.vor = null; for (const a of n.vorA || []) a.cancel(); n.vorA = null; }
/* Geschlossen, bevor das nahe Bild da war: dieselbe Fahrt zurück */
function umkehren(n) { if (!n.vorA) return ende(); if (n.kehrt) return; offenlegen(); n.kehrt = true; menueDa(n); const bis = n.vorA[0].currentTime / 1000; bewege(n, t => vorUhr(Math.max(0, bis - t * 1.6))[0], Math.max(.05, bis / 1.6), 30); setTimeout(() => N === n && ende(), bis / 1.6 * 1000 + 20); }

/* ---------- Menü, Suche, Symbole und Karten gehen und kommen ----------
   Jedes Teil für sich, vom angetippten Punkt weg und kurz nacheinander. Bewegt werden nur Deckkraft, translate und scale: Das rechnet der Browser neben der Seite, es bleibt also flüssig,
   auch wenn gerade die nahe Landschaft entsteht. Nie einen Behälter ausblenden, sonst verlieren Glasflächen darin schlagartig ihre Unschärfe */
const TEIL = ".st-app,.st-such,.stw,.st-dock,.st-akt,button,a,h1,svg,.sz-fest,.sz-fall";
function teile(e, L) {
  const S = N?.platz?.el; if (e === S || S && e.matches?.(".sz-kappe") && e.previousElementSibling === S) return L;
  if (e.id === "szHimmel" || e.id === "nah" || /^(SCRIPT|STYLE|TEMPLATE|LINK)$/.test(e.tagName) || e.classList?.contains("nah-bild")) return L; const s = getComputedStyle(e); if (s.display === "none" || s.visibility === "hidden" && !e.children.length) return L;
  const flaeche = s.backgroundImage !== "none" || !/, 0\)$|^transparent$/.test(s.backgroundColor) || s.boxShadow !== "none" || (s.backdropFilter || "none") !== "none", text = [...e.childNodes].some(k => k.nodeType === 3 && k.data.trim());
  if (e !== document.body && !(S && e.contains(S)) && (e.matches(TEIL) || !e.children.length || flaeche || text)) { const r = e.getBoundingClientRect(); if (r.width && r.height && r.bottom > -40 && r.top < innerHeight + 40 && +s.opacity) L.push([e, r]); return L; } for (const k of e.children) teile(k, L); return L;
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
  n.teile = L.map(([e, r]) => { const dx = r.x + r.width / 2 - n.x0, dy = r.y + r.height / 2 - n.y0, d = Math.hypot(dx, dy) || 1, w = 14 + 30 * (1 - d / weit), breit = r.width > n.W * .9, fern = Math.min(1, d / weit), ab = n.ruhig ? { opacity: 0 } : { opacity: 0, translate: breit ? "0px 0px" : `${(dx / d * w).toFixed(1)}px ${(dy / d * w).toFixed(1)}px`, scale: breit ? "1" : "1.06" }; return { e, ab, fern, a: e.animate(ab, { duration: n.ruhig ? 120 : 420, delay: n.ruhig ? 0 : fern * 90, easing: "cubic-bezier(.4,0,.5,1)", fill: "forwards" }) }; });
}
/* Zurück: eigene Bewegungen, die unsichtbar anfangen. Die alten rückwärts abzuspielen ließ auf dem Handy einzelne Kacheln für ein Bild voll aufblitzen und danach ganz verschwinden */
function menueDa(n) {
  if (n.zurueck) return; n.zurueck = true;
  for (const t of n.teile || []) { const mitten = t.a.playState !== "finished", s = mitten && getComputedStyle(t.e), von = mitten ? { opacity: s.opacity, translate: s.translate, scale: s.scale } : t.ab; t.e.animate([von, {}], { duration: n.ruhig ? 120 : 460, delay: n.ruhig || mitten ? 0 : (1 - t.fern) * 80, easing: "cubic-bezier(.2,.6,.3,1)", fill: "backwards" }); t.a.cancel(); }
}
/* Der Ast der Startseite in cm um den Fuß des Vogels: Lage, Dicke, Zweige und Laub sind dieselben, nur feiner gezeichnet */
function echterAst(n) {
  const A = window.SzVoegel?.ast?.(), s0 = n.s0; if (!A) return null; const w = A.w || 0, m = A.rechts ? 1 : -1, ort = p => { const dx = p.x - A.L, dy = p.y - A.h0, X = dx * Math.cos(w) - dy * Math.sin(w), Y = dx * Math.sin(w) + dy * Math.cos(w); return { x: ((A.rechts ? n.st.breit : 0) + m * X - n.t.z.x) / s0, y: (A.y + A.h0 + Y - n.t.z.y) / s0, b: (p.b || 0) / s0 }; };
  const stamm = A.stamm.map(ort).sort((a, b) => a.x - b.x), bei = (x, k) => { if (x <= stamm[0].x) return k === "b" && stamm[0].b < stamm.at(-1).b ? 0 : stamm[0][k]; if (x >= stamm.at(-1).x) return k === "b" && stamm.at(-1).b < stamm[0].b ? 0 : stamm.at(-1)[k]; let i = 1; while (stamm[i].x < x) i++; const a = stamm[i - 1], b = stamm[i], u = (x - a.x) / (b.x - a.x), p = stamm[Math.max(0, i - 2)], q = stamm[Math.min(stamm.length - 1, i + 1)]; return .5 * (2 * a[k] + (b[k] - p[k]) * u + (2 * p[k] - 5 * a[k] + 4 * b[k] - q[k]) * u * u + (3 * a[k] - p[k] - 3 * b[k] + q[k]) * u ** 3); };
  return { bei, zweige: A.zweige.map(z => z.map(ort)), laub: A.laub.map(l => { const p = ort({ x: l.X, y: l.Y }); return { ...l, ...p, w: m > 0 ? l.w + w : Math.PI - l.w - w, l: l.l / s0 }; }), lang: Math.max(Math.abs(stamm[0].x), Math.abs(stamm.at(-1).x)) + 12 };
}
/* Kachel, Suchleiste oder Karte, auf der der Vogel sitzt (oder an der er klettert): Lage auf der Startseite, damit sie im ersten Bild genau dort steht */
function platz(n, el) {
  const b = el.getBoundingClientRect(), s = getComputedStyle(el), G = [b.width, b.height], art = el.matches(".st-such") ? 1 : el.tagName === "IMG" ? 0 : 2, decke = Szene.decke?.(el), x = n.t.z.x - b.left, y = n.t.z.y - n.rollt0 - b.top, r = Math.min(parseFloat(s.borderTopLeftRadius) || 0, G[0] / 2, G[1] / 2), k = Math.min(x, G[0] - x), rand = k < r && k > 0 ? r - Math.sqrt(r * r - (r - k) ** 2) : 0, seitlich = n.sitzt === "k";
  n.platz = { el, ort: [b.left, b.top], G, ra: r, art, decke, seitlich, F0: [x, y], F1: seitlich ? [0, y] : [x, decke ? y - .3 : rand] };
}
/* Bildausschnitt: etwas weiter weg, damit man sieht, worauf der Vogel sitzt, und zur nächsten Ecke gerückt */
function rahmen(n) {
  const { G, F0, seitlich } = n.platz, W = n.W, H = n.H; n.sE = Math.max(n.s0 * 1.15, n.sE * (W < 700 ? .82 : .76)); const k = n.sE / n.s0, l = F0[0] * k, r = (G[0] - F0[0]) * k;
  if (seitlich) { n.xE = W * (W < 700 ? .42 : .40); n.yE = H * .56; return; } n.xE = l < r ? klemm(l + W * .07, W * .42, W * .60) : W - klemm(r + W * .07, W * .42, W * .60); n.yE = H * (W < 700 ? .50 : .57);
}
function* platte(n) {
  const p = n.platz, dunkel = document.body.classList.contains("hg-ton-dunkel"), nacht = n.st.dunkelheit, P = { s0: n.s0, G: p.G, ra: p.ra, mat: p.art, seitlich: p.seitlich, dick: p.art === 1 ? 11 : 9, nacht, a3: dunkel ? [.17, .04, .09] : [.42, .12, .24], ton: [1, 1, 1], tr: [0, 0, ...p.G], schnee: p.decke?.h, sf: p.decke?.ton.map(v => v / 255) };
  if (p.art === 0 && p.el.naturalWidth) { const Q = GROB ? 1280 : 2048, c = lw(Q, Q * p.G[1] / p.G[0]), x = c.getContext("2d"), s = getComputedStyle(p.el), f = s.backgroundColor, w = [...s.backgroundImage.matchAll(/rgba\(255, 255, 255, ([\d.]+)\)/g)].map(m => +m[1]);
    x.fillStyle = f; x.fillRect(0, 0, c.width, c.height);
    if (w.length === 3) { const u = 155 * Math.PI / 180, l = (Math.abs(Math.sin(u)) * c.width + Math.abs(Math.cos(u)) * c.height) / 2, g = x.createLinearGradient(c.width / 2 - Math.sin(u) * l, c.height / 2 + Math.cos(u) * l, c.width / 2 + Math.sin(u) * l, c.height / 2 - Math.cos(u) * l); w.forEach((a, i) => g.addColorStop([0, .55, 1][i], `rgba(255,255,255,${a})`)); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height); P.a3 = [1, 0, 0]; } else P.a3 = [0, 0, 0];
    x.drawImage(p.el, 0, 0, c.width, c.height); P.c = c; yield; }
  if (p.art === 2) { const f = (getComputedStyle(p.el).backgroundColor.match(/[\d.]+/g) || [255, 255, 255, .8]).map(Number); P.ton = f.slice(0, 3).map(v => v / 255); P.a3 = [f[3] ?? 1, 0, 0]; }
  if (p.art === 1) {   // die Lupe, scharf aus derselben Zeichnung
    const e = p.el.querySelector("svg"), b = e?.getBoundingClientRect(), o = p.el.getBoundingClientRect(); P.c = lw(2, 2); if (b?.width) { P.tr = [b.left - o.left, b.top - o.top, b.width, b.height]; const k = e.cloneNode(true), s = getComputedStyle(e); k.setAttribute("xmlns", "http://www.w3.org/2000/svg"); k.setAttribute("width", 1024); k.setAttribute("height", 1024 * b.height / b.width); k.removeAttribute("class"); k.style.cssText = `color:${s.color};fill:${s.fill};stroke:${s.stroke};stroke-width:${s.strokeWidth};stroke-linecap:${s.strokeLinecap};stroke-linejoin:${s.strokeLinejoin}`;
      const i = new Image(); i.onload = () => { if (N !== n) return; const c = lw(1024, 1024 * b.height / b.width); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); R.dazu.plattenbild(c); }; i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(k)); }
  }
  R.dazu.platte(P);
}
/* Baumstumpf und liegender Stamm im Wald: dieselben Modelle wie auf der Lichtung, groß gebacken (tools/baeume/nah.js). Der Hintergrund zeigt sie schon, das scharfe Bild kommt genau darüber */
async function totholz(n, li) {
  const { st, t: { z } } = n, o = st.lichtung.vorn.filter(b => b.id === "stubben" || b.id === "liegend").sort((a, b) => Math.abs(a.x - z.x) - Math.abs(b.x - z.x))[0], art = o && `${o.id}-${st.jahr === "winter" ? "winter" : "sommer"}`, a = window.SzWald?.NAH[art], klein = SzWald.anker(o?.id); if (!a || !klein) return;
  const i = new Image(); i.src = `${BILDORT}bilder/wald/nah-${art}.webp`; await i.decode().catch(() => { }); if (N !== n || !i.naturalWidth) return;
  /* Nur der Ausschnitt um den Vogel, damit das Bild auf jede Grafikkarte passt. Das Tageslicht rechnet der Shader, sonst bekommen die Kanten einen hellen Saum */
  const k = a[2] / (o.h / klein), X = a[0] + (o.um ? -1 : 1) * (z.x - o.x) * k, Y = a[1] + (z.y - o.y) * k, von = Math.max(0, Math.round(X - 1800)), bis = Math.min(i.naturalWidth, Math.round(X + 1800)), c = lw(bis - von, i.naturalHeight); c.getContext("2d").drawImage(i, -von, 0);
  R.dazu.sitz({ c, b: c.width, h: c.height, ax: X - von, ay: Y, q: k * n.s0, fest: true, ton: li.map(v => klemm(v)) });
  const f = Math.min(1, 2400 / i.naturalWidth), g = lw(i.naturalWidth * f, i.naturalHeight * f), y = g.getContext("2d"); y.imageSmoothingQuality = "high"; y.drawImage(i, 0, 0, g.width, g.height); R.dazu.fern({ c: g, b: g.width, h: g.height, ax: X * f, ay: Y * f, q: k * n.s0 * f, ton: li.map(v => klemm(v)) });   // das ganze Holz für die Fahrt
  n.steht = n.echt = n.holz = true;
}
/* Schilfhalm vom oberen bis zum unteren Bildrand. In der Mitte zeichnet ihn das Tier selbst (nah-vogel3d.js) und läuft weich in diesen hier aus. Daneben unscharf ein paar weiter hinten */
function halmbild(L, q, H, B, li, dreh) {
  const w = wuerfel(L * 57 | 0), c = lw(B, H), x = c.getContext("2d"), ax = B * .5, ay = H * .5, r = L * .0272 * q, F = (f, a = 1) => `rgba(${f.map((v, i) => Math.round(255 * klemm(v / 255 * li[i])))},${a})`, neig = .006 * dreh;
  for (let i = 0; i < 9; i++) { const X = B * (.04 + (i + w() * .7) / 9 * .92), s = (w() - .5) * .10, d = r * (1.1 + w() * 1.2), oben = -9; if (Math.abs(X - ax) < L * q * .5) continue; const f = i % 2 ? [186, 164, 112] : [112, 132, 66]; for (let k = 8; k > 0; k--) { x.strokeStyle = F(f, .075); x.lineWidth = d * (.6 + k * .42); x.beginPath(); x.moveTo(X, H + 9); x.quadraticCurveTo(X + s * H * .2, H * .5, X + s * H, oben); x.stroke(); } }
  x.transform(1, 0, -neig, 1, neig * ay, 0); const g = x.createLinearGradient(ax - r, 0, ax + r, 0); for (const [t, f] of [[0, [196, 163, 112]], [.25, [214, 180, 126]], [.7, [206, 171, 118]], [1, [150, 120, 80]]]) g.addColorStop(t, F(f)); x.fillStyle = g; x.fillRect(ax - r, -9, r * 2, H + 18);
  for (let i = 0; i < 90; i++) { const X = ax + (w() * 2 - 1) * r * .92, y = w() * H, l = L * q * (.1 + w() * .5); x.strokeStyle = w() < .5 ? F([120, 88, 50], .10 + w() * .16) : F([240, 208, 150], .10 + w() * .18); x.lineWidth = Math.max(.6, r * .07); x.beginPath(); x.moveTo(X, y); x.lineTo(X, y + l); x.stroke(); }
  for (let y = ay - L * q * 1.33; y > -9; y -= L * q * 1.2) knoten(y); for (let y = ay + L * q * 1.1; y < H + 9; y += L * q * 1.2) knoten(y);
  function knoten(y) { x.fillStyle = g; x.beginPath(); x.ellipse(ax, y, r * 1.16, r * .5, 0, 0, TAU); x.fill(); x.fillStyle = F([92, 66, 38], .55); x.fillRect(ax - r * 1.1, y - r * .10, r * 2.2, r * .26); }
  /* Unterwegs sieht man die Enden: weich auslaufen lassen */
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "destination-in"; for (const [X, Y] of [[B, 0], [0, H]]) { const m = x.createLinearGradient(0, 0, X, Y); for (const [t, d] of [[0, 0], [.1, 1], [.9, 1], [1, 0]]) m.addColorStop(t, `rgba(0,0,0,${d})`); x.fillStyle = m; x.fillRect(0, 0, B, H); }
  return { c, b: B, h: H, ax, ay, q };
}
/* Berge: Felsblock, Felswand oder Baumwipfel, von Nahem gerechnet (tools/alpen/nahsitz.py). Je Bild der Punkt unter den Füßen und die Bildpunkte je cm. Fichte und Latsche: der Wipfel der Zirbe passt zur Latsche */
const BERG = /*BERG*/{"fels-sommer-n":[750,296,30],"fels-sommer":[750.0,182.0,10],"fels-winter-n":[750,297,30],"fels-winter":[750.0,182.3,10],"fichte-sommer-n":[750,204,30],"fichte-sommer":[750.0,81.3,10],"fichte-winter-n":[750,204,30],"fichte-winter":[750.0,81.3,10],"laerche-herbst-n":[750,204,30],"laerche-herbst":[750.0,81.3,10],"laerche-sommer-n":[750,204,30],"laerche-sommer":[750.0,81.3,10],"laerche-winter-n":[750,204,30],"laerche-winter":[750.0,81.3,10],"wand-sommer-n":[829,500,30],"wand-sommer":[1021.1,750.0,8],"wand-winter-n":[829,500,30],"wand-winter":[1021.1,750.0,8],"zirbe-sommer-n":[750,204,30],"zirbe-sommer":[750.0,81.3,10],"zirbe-winter-n":[750,204,30],"zirbe-winter":[750.0,81.3,10]}/**/;
async function bergsitz(n, sitz, li) {
  const { st, t: { z } } = n, nah = L => L.reduce((a, b) => !a || Math.hypot(b.x - z.x, b.y - z.y) < Math.hypot(a.x - z.x, a.y - z.y) ? b : a, null), w = sitz === "z" ? "fels" : sitz === "k" ? "wand" : (nah([...st.wipfel, ...st.latschen])?.id || "zirbe").replace(/\d+$/, "").replace(/latsche|wetterbaum/, "zirbe"), j = st.jahr === "winter" ? "winter" : w === "laerche" && st.jahr === "herbst" ? "herbst" : "sommer";
  /* Kleine Vögel sieht man so nah, dass der Fels feiner sein muss: -n hat 30 Bildpunkte je cm und liegt dann genau auf dem größeren Bild */
  const hole = async (k, f) => { const m = `${w}-${j}${k}`, a = BERG[m], i = new Image(); i.src = BILDORT + `bilder/alpen/nah-${m}.webp`; await i.decode().catch(() => { }); if (N !== n || !a || !i.naturalWidth) return null; const c = lw(i.naturalWidth, i.naturalHeight); c.getContext("2d").drawImage(i, 0, 0); return { c, b: c.width, h: c.height, ax: a[0], ay: a[1], q: a[2], ton: li.map(v => klemm(v)), fest: f }; };
  const [fern, nahe] = await Promise.all([hole(""), n.W / n.sE < 60 ? hole("-n", true) : null]); if (N !== n || !fern) return;
  R.dazu.sitz(nahe || { ...fern, fest: true }); R.dazu.fern(fern); n.steht = n.echt = n.holz = true;
}
function sitzplatz(n, sitz, li) {
  const { st, W, H, sE, L, pr, t } = n, q = Math.min(sE * pr, 60); let s; if (st.alpen && /^[zaqk]$/.test(sitz) || st.fluss && sitz === "z") return bergsitz(n, sitz, li); if (sitz === "z" && st.wald) return totholz(n, li);
  if (st.fluss && sitz === "p") sitz = "a";   // toter Ast oder Wurzel, Pfähle gibt es am Fluss nicht
  if (t.z.halm) { const q2 = Math.min(q, 3000 / Math.max(W, H * 1.6) * sE); return R.dazu.sitz(halmbild(L, q2, H * 1.6 * q2 / sE, W * 1.3 * q2 / sE, li, n.dir > 0 ? 1 : -1)); }
  if (sitz === "k") return st.lichtung?.kletterbaum && kiefer(n, q, H * pr, li);
  if (sitz === "z" || sitz === "p") { const p = (sitz === "p" ? SzVoegel.pfaehle() : st.sitze || []).sort((a, b) => Math.hypot(a.x - t.z.x, a.y - t.z.y) - Math.hypot(b.x - t.z.x, b.y - t.z.y))[0]; const lang = (H - n.yE + 90) / sE; s = pfosten(L, q, (p?.h ? p.h / n.s0 : lang) * q, (p?.b || 5) / n.s0, st, li, sitz === "p", p?.neig || 0); s.neig = p?.neig || 0; s = amFuss(s, sitz === "p", li); n.steht = true; }
  else { const A = sitz === "a" && echterAst(n); s = ast(L, q, W * 1.5 * q / sE, st, li, A); if (A) { const l = 1.06 * A.lang, q2 = Math.min(q, 2400 / l); R.dazu.fern(ast(L, q2, l * q2 * 2, st, li, A)); n.echt = true; } } R.dazu.sitz(s);
}
/* Bild einer Pflanze der Landschaft, h ihre Höhe in Bildpunkten, cm ihre Höhe in cm. wie: „jetzt“ oder „ganz“ (fertig gewachsen, offen) */
function pflanzenbild(p, h, cm, wie) { const q = h / cm, l = SzPflanzen.lage3d(p), b = Math.ceil(h * Math.max(1.4, l.breit * 1.25) + 20), hh = Math.ceil(h * Math.max(1.2, l.hoch) + 10), u = Math.ceil(h * Math.max(.16, l.tief) + 4), c = lw(b, hh + u), x = c.getContext("2d"); x.translate(b / 2, hh); SzPflanzen.gross(x, p, h, wie); return { c, b, h: hh + u, ax: b / 2, ay: hh, q, rot: 0 }; }
function* pflanze(n, P) {
  const max = n.sE * n.pr, male = pflanzenbild; n.klein = male(P, Math.min(n.L * max, 600), n.L, "jetzt"); yield; R.dazu.klein(n.klein); n.weht = n.ruhig ? 0 : .012;
  if (n.flach) return;   // Schwimmpflanzen sind schon ein ganzer Trupp
  /* Nachbarn: dieselbe Art noch ein paarmal, dazu, was gerade in der Nähe blüht */
  const w = wuerfel(P.x * 7 | 0), L = [], N0 = (n.t.nachbarn || []).slice(0, 4); for (let i = 0; i < (GROB ? 5 : 8); i++) { const p = i < 3 || !N0.length ? P : N0[i % N0.length], g = p === P ? .72 + w() * .3 : klemm(p.t.a.h / P.t.a.h, .3, 1.5) * (.8 + w() * .25), dz = [1.1, 1.9, 2.9, 1.5, 3.8, 4.8, 6, 7.5][i], x = [-.95, 1.05, -1.6, .8, 1.9, -.5, -2.9, 3][i] * (1 + dz * .18) + (w() - .5) * .3; L.push({ ...male(p, Math.min(n.L * max * g * .5, 620), n.L * g), x, dz, sp: w() < .5 ? -1 : 1 }); yield; }
  R.dazu.mit(L);
}
function lade(n) {
  try { if (n.lade.next().done) { n.lade = null; n.mod = n.laden; n.da = performance.now(); } }
  catch (e) { if (!n.laden?.v3d) throw e; if (n.t.p) { console.warn("Heranzoomen:", e.message); n.lade = null; n.ohne = true; return; } /* Grafikkarte schafft den 3D-Vogel nicht: gerechnetes Modell nehmen */ console.warn("Heranzoomen:", e.message); n.lade = null; modell(n.t.m.b.n, artVon(n.t)).then(m => { if (N === n) { n.lade = R.modell(m); n.laden = m; } }, () => { n.ohne = true; }); }
}
async function tier(n) {
  if (n.t.p) try { const p = NahPflanze3d.hole(n.t, R.g), m = await Promise.race([p, new Promise((_, nein) => setTimeout(nein, 3500, new Error("3D-Pflanze lädt zu lange")))]); if (N === n) { n.lade = R.modell(m); n.laden = m; } return; } catch (e) { console.warn("Heranzoomen:", e.message); if (N === n) n.ohne = true; return; }
  try { const m = await raum(n.t, 3500); if (N !== n) return; fertig.delete(n.t.m.b.n + "|" + artVon(n.t)); n.lade = R.modell(m); n.laden = m; }
  catch (e) { console.warn("Heranzoomen:", e.message); /* kein räumliches Modell: großes Bild aus der Sammlung */ if (N !== n) return; n.ohne = true; if (n.im) return; const i = new Image(); i.src = n.t.haltung ? `${BILDORT}bilder/tiere/${n.t.m.b.n.slice(5)}-p.webp` : `${BILDORT}bilder/voegel/${n.t.m.b.n}-nah.webp`; await i.decode().catch(() => { }); if (N === n && i.naturalWidth) { const c = lw(i.naturalWidth, i.naturalHeight); c.getContext("2d").drawImage(i, 0, 0); const q = i.naturalWidth / n.bb; R.dazu.klein(n.klein = { c, b: c.width, h: c.height, ax: c.width / 2, ay: c.height, q, licht: [1, 1, 1] }); } }
}
/* Eigenleben aus der Nähe: blinzeln, sich aufplustern und schütteln, singen, Wind im Gefieder. Alles beginnt und endet bei null, damit das erste und das letzte Bild der Startseite gleichen */
function regung(n, T) {
  const m = n.mod, r = Math.random, nah = n.ziel ? weich(.55, .95, n.e) : weich(.2, .9, n.e), L = n.rg ||= { blinzel: T + 1.2, tut: null, ab: T + 3.5 + r() * 2 }; if (!m.lebt || n.ruhig) return {};
  if (T > L.blinzel + .24) L.blinzel = T + (r() < .18 ? .12 : 1.8 + r() * 4); const b = (T - L.blinzel) / .24, lid = b > 0 && b < 1 ? weich(0, .35, b) * (1 - weich(.5, 1, b)) : 0;
  if (!n.luft && n.ziel && n.e > .95 && !L.tut && T > L.ab) { const sing = m.singt && r() < .55; L.tut = { sing, von: T, dauer: sing ? 2.4 + r() * 1.6 : 3.4, w: r() * 9 }; }
  if (L.tut && T > L.tut.von + L.tut.dauer) { L.tut = null; L.ab = T + 5 + r() * 8; }
  let plustern = 0, schnabel = 0, roll = 0, nick = 0; if (L.tut) { const { sing, von, dauer, w } = L.tut, t = T - von, an = weich(0, .35, t) * (1 - weich(dauer - .4, dauer, t));
    if (sing) { schnabel = an * (5 + 17 * Math.max(0, Math.sin(t * 19 + 2 * Math.sin(t * 5 + w))) * (.55 + .45 * Math.sin(t * 3.1 + w))); nick = an * 7; plustern = an * .25; }
    else { plustern = weich(0, .9, t) * (1 - weich(2.5, dauer, t)); const s = weich(1.35, 1.5, t) * (1 - weich(1.95, 2.25, t)); roll = s * 17 * Math.sin(t * 52); plustern *= 1 + .16 * s * Math.sin(t * 61); } }
  const wind = n.luft ? .5 : Math.max(0, Math.sin(T * .7) * .5 + Math.sin(T * .31 + 1) * .5) * .55; return { lid: lid * nah, plustern: plustern * nah, schnabel: schnabel * nah, wind: wind * nah, uhr: T, kopfZu: [0, nick * nah, roll * nah] };
}
/* z.blick: Richtung mitten in einer Kurve. Ganz von hinten wäre nichts zu raten, darum dreht sich der Vogel beim Hinfahren so weit, dass man ihn erkennt */
/* Blick und Kopf: ruhig, mit kurzen Wendungen wie bei echten Vögeln */
function leben(n, T, dt) {
  /* Pflanzen: nur Wind, gedreht wird mit der Hand */
  if (n.t.p) { for (const w of ["gier", "neig"]) n[w] += (n[w + "Z"] - n[w]) * (1 - Math.exp(-dt * 7)); const da = n.ziel ? 1 : weich(.03, .5, n.e); return { T, gier: n.gier * da, neig: (n.flach ? 24 : 7) + n.neig * da, wind: n.ruhig ? 0 : .55 + .35 * Math.sin(T * .43) + .1 * Math.sin(T * 1.1), kopf: [0, 0, 0] }; }
  const t = n.t, luft = n.luft; if (!n.ruhig && T > n.kopfAb && n.e > .8) { const r = Math.random; n.kopfAb = T + .9 + r() * 2.6; n.kopfZ = luft ? [(r() - .5) * 14, (r() - .5) * 6, 0] : [(r() - .45) * 62, (r() - .5) * 14, (r() - .5) * 16]; if (n.offen && r() < .5) n.kopfZ = [44, 0, 8]; if (n.mod.saeuger) n.kopfZ = [n.kopfZ[0] * .55, n.kopfZ[1] * .5, n.kopfZ[2] * .35]; }
  const k = 1 - Math.exp(-dt * 13); for (let i = 0; i < 3; i++) n.kopf[i] += (n.kopfZ[i] - n.kopf[i]) * k; n.gier += (n.gierZ - n.gier) * (1 - Math.exp(-dt * 7)); n.neig += (n.neigZ - n.neig) * (1 - Math.exp(-dt * 7));
  const m = n.mod, amStamm = n.im || n.sitzt === "k" ? m.stamm : 0, [g0, n0] = n.im && m.blick ? [m.blick.gier, m.blick.neig] : amStamm ? [-14, 3] : luft ? n.mod.kreist && /^k/.test(t.z.fr || "") ? [-20, -30] : [misch(t.z.blick ?? -14, klemm(t.z.blick ?? -14, -60, 52), weich(.25, 1, n.e)), -5] : n.sitzt === "k" && !n.steil ? [-14, 3] : n.sitzt ? [-20, n.platz ? 7 : 4] : t.z.nass ? [-10, 9] : t.z.blick != null ? [misch(t.z.blick, -20, weich(.25, 1, n.e)), 6] : [-20, 6], da = n.ziel ? 1 : weich(.03, .5, n.e);   // gedreht wird nur mit der Hand; erst beim Zurückfahren findet das Tier in die Haltung der Startseite
  const takt = 1.1 * klemm(9 / Math.sqrt(n.L) , .9, 3.4) , zyk = T % 6.5, gleit = !luft || n.ruhig ? 1 : n.mod.kreist ? weich(0, .5, zyk) * (1 - weich(5.2, 5.8, zyk)) : weich(4.2, 4.7, zyk) * (1 - weich(6, 6.5, zyk));
  /* An der Höhle, die gerade entsteht, hämmert der Specht: kurze Folgen von Schlägen, dazwischen schaut er sich um */
  if (n.hackt && !n.ruhig) { const u = (T - 2.4) % 4.6, an = u > .4 && u < 2.5 ? weich(.4, .7, u) * (1 - weich(2.2, 2.5, u)) : 0; n.hieb = an * (24 + 22 * Math.max(0, Math.sin((u - .7) * 21)) ** 2); if (an) for (let i = 0; i < 3; i++) n.kopf[i] *= 1 - .3 * an; } else n.hieb = 0;
  /* In der Höhle und beim Hämmern nur blinzeln */
  const g0r = regung(n, T), g = n.hackt || n.im ? { ...g0r, plustern: 0, schnabel: 0, kopfZu: null } : g0r, linie = t.z.nass ? m.fuss[1] + (t.z.sink || 0) / n.s0 : t.z.wat ? t.z.wat / n.s0 : undefined, hd = n.im ? .3 : 1, K = g.kopfZu ? n.kopf.map((v, i) => v + g.kopfZu[i]) : n.kopf; return { T, heim: !n.ziel, ruhig: n.ruhig, gier: g0 + n.gier * da * hd, neig: n0 + n.neig * da * hd, kipp: amStamm, ...g, kopf: amStamm ? [0, K[1] * hd - n.hieb, -K[0] * (n.im ? .35 : .8)] : K, atem: n.ruhig ? 0 : m.laenge * (.0035 * Math.sin(T * 2.3) + .016 * (g.plustern || 0)), schlag: T * takt, gleit, linie, anker: luft ? m.mitte : null };
}
/* Eine einzige Bewegung: Tier, Sitzplatz und Landschaft wachsen um denselben Punkt und gleich schnell, wie bei einem echten Zoom. Erst in der zweiten Hälfte, wenn das Nahe schon ausgefahren ist,
   bleibt die Landschaft etwas zurück und der Horizont rückt an seinen Platz. ax, ay Fuß des Tiers, hy Horizont, dehn: so weit reicht der Boden der Startseite unter dem Horizont */
function lageBei(n, e, T) {
  const lr = Math.log(n.sE / n.s0), g = e <= .5 ? e : (x => .5 + .5 * (x - x * x / 2))((e - .5) * 2), s = n.s0 * Math.exp(lr * e), k = Math.exp(lr * g), w = 1 - (1 - e) ** 1.7, frei = weich(.5, 1, e), y0 = n.y0 + n.rollt;
  /* Die Kamera schwenkt nur so weit, wie die Landschaft reicht */
  const halt = (v, a, b) => misch(a > b ? (a + b) / 2 : klemm(v, a, b), v, frei); const ax = halt(misch(n.x0, n.xE, w), n.W - (n.st.breit - n.x0) * k, n.x0 * k); let ay = halt(misch(n.y0, n.yE, w), n.H - (n.ganz - y0) * k, y0 * k);
  const d0 = Math.max(3, y0 - n.wl); let hy, oy, dehn = 1; if (n.boden) { const d = (d0 * k) ** (1 - frei) * Math.max(8, n.yE - n.hyE) ** frei; hy = ay - d; dehn = d0 * k / d; oy = hy - n.wl * k; } else { oy = ay - y0 * k; hy = n.wl * k + oy; }
  ay += n.ruhig ? 0 : n.luft ? Math.sin(T * 1.3) * n.H * .008 * e : n.boden && n.boden < 3 && n.t.z?.nass ? Math.sin(T * 1.7) * n.H * .0022 * e : 0;
  return { k, s, ax, ay, hy, ox: ax - n.x0 * k, oy, dehn };
}
function szenenbild(n, e, T, dt) {
  n.start ??= n.klein?.licht; const l = lageBei(n, e, T); { const z = 1 + .055 * (n.nahE || 0) * e; l.s *= z; l.ay += (l.ay - n.H * .45) * (z - 1); } const m = n.mod && leben(n, T, dt), modell = n.mod ? Math.min(klemm((performance.now() - n.da) / (n.t.p ? 260 : 70)), n.ruhig ? 1 : n.t.p ? weich(.03, .34, e) : weich(.02, .13, e)) : 0; n.modell = modell;
  return { ...l, sZiel: n.sE * 1.06, steht: n.ziel === 1 && n.u >= 1 && !n.halb && Math.abs((n.offen ? 1 : 0) - (n.nahE || 0)) < .002, tonTier: n.start && !n.ohne ? n.S.ton.map((v, i) => misch(n.start[i] / v, 1, weich(.3, .95, e))) : null, tonKlein: n.klein?.licht && n.S.ton.map((v, i) => misch(n.start[i], v, weich(.3, .95, e)) / n.klein.licht[i]), e, T, un: 1.35 * weich(.25, 1, e), ein: n.boden ? weich(.2, .62, e) : 0, wuchs: weich(.3, .85, e), luft: n.luft ? weich(.2, .8, e) : 0, modell, dir: n.dir, tier: m, sitz: n.platz ? 0 : n.specht ? weich(.42, .72, e) : n.sitzt ? n.echt ? n.baum ? weich(.45, .62, e) : weich(.28, .5, e) : weich(0, .16, e) : 0, saum: n.steht || n.specht ? 0 : n.echt ? .22 * (1 - weich(.9, .995, e)) : n.sitzt && !n.steht ? .34 * (1 - weich(.82, .995, e)) : 0, steil: n.steil, fern: n.baum ? weich(.40, .56, e) : n.holz ? weich(.05, .26, e) : 1, ...(n.platz ? { F: n.platz.F0.map((v, i) => misch(v, n.platz.F1[i], weich(0, .3, e))), dicke: weich(0, .35, e) * (n.platz.seitlich ? 1 : Math.sin((7 + n.neig) * Math.PI / 180)) } : {}), kipp: n.luft ? (n.t.z.rot || 0) * .5 : 0, weht: n.weht, kleinAl: n.t.p ? klemm(2 - 2 * modell) : 1 };
}
function bild(jetzt) {
  const n = N; if (!n) return; n.lauf = requestAnimationFrame(bild); if (n.halb && n.ziel && n.u >= 1 && jetzt - n.letzte < 26) return; const echt = jetzt - n.letzte; n.letzte = jetzt; const T = (jetzt - n.T0) / 1000;
  /* Fällt ein einzelnes Bild aus, springt die Kamera nicht, sondern holt es über die nächsten Bilder auf */
  n.mittel = misch(n.mittel ?? 17, klemm(echt, 4, 260), .12); const dt = Math.max(0, Math.min(echt, n.mittel * 1.5)) / 1000; if (n.lade) lade(n);
  /* Tempo ändert sich nur weich. Fehlt das Modell noch, fährt die Kamera langsamer, bis es da ist */
  if (n.ruhig) n.u = n.ziel; else { const wartet = n.ziel && !n.mod && !n.ohne && n.u > .40, soll = n.ziel ? (wartet ? Math.max(.12, 1 - (n.u - .40) * 4) : 1) / FAHRT : -1 / 1.05; n.v += (soll - n.v) * (1 - Math.exp(-dt / (n.ziel ? ANLAUF : .10))); n.u += n.v * dt; if (n.u >= 1) { n.u = 1; n.v = Math.min(0, n.v); } n.u = Math.max(0, n.u); } const u = n.u, e = n.e = weg2e(u);
  n.nahE = (n.nahE || 0) + ((n.offen ? 1 : 0) - (n.nahE || 0)) * (1 - Math.exp(-dt * 2.6));
  if (n.neuPr) { n.pr = n.neuPr; n.neuPr = 0; R.groesse(n.W, n.H, n.pr); }   // vor dem Zeichnen: Die neue Größe leert die Leinwand
  R.zeichne(szenenbild(n, e, T, dt));
  /* Stockt es trotz der Probe, wird gröber gezeichnet, am liebsten erst nach der Ankunft. Der Mittelwert zählt, auch jedes dritte ausgefallene Bild sieht man. Ging es während der Fahrt gröber zu, wird das stehende Bild einmal wieder feiner */
  if (n.ziel && u > .05) { n.zeiten.push(echt); if (n.zeiten.length > 24) { const d = n.zeiten.reduce((a, b) => a + Math.min(b, 120)) / n.zeiten.length, unten = Math.max(.75, Math.min(1, n.pr0 * .5)); n.zeiten = []; if (u >= 1 && d > 24 && !n.halb) n.halb = true; else if (d > (u < 1 ? 38 : 42) && n.pr > unten) { n.neuPr = Math.max(unten, n.pr * .8); n.prSteht = 0; } else if (u >= 1 && n.prSteht > n.pr * 1.05) { n.neuPr = n.prSteht; n.prSteht = 0; } } }
  if (n.ziel && u >= (n.ruhig ? .5 : .80) && !n.frag) { n.frag = true; n.el.classList.add("frage"); }
  if (!n.ziel && u <= .5) { offenlegen(); menueDa(n); } if (!n.ziel && u <= 0) ende();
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
  const c = el; c.onpointerdown = e => { if (!n.mod || e.target !== el) return; n.zieht = { x: e.clientX, y: e.clientY, g: n.gierZ, k: n.neigZ }; c.setPointerCapture?.(e.pointerId); }; c.onpointermove = e => { if (!n.zieht) return; n.gierZ = klemm(n.zieht.g + (e.clientX - n.zieht.x) * n.dir * 220 / n.W, ...(n.sitzt === "k" ? [-35, 35] : [-160, 160])); n.neigZ = klemm(n.zieht.k + (e.clientY - n.zieht.y) * 60 / n.H, ...(n.t.p ? [-10, 45] : n.luft ? [-10, 24] : [-4, 12])); }; c.onpointerup = c.onpointercancel = () => { n.zieht = null; };
  el.addEventListener("wheel", e => e.preventDefault(), { passive: false }); el.addEventListener("touchmove", e => e.preventDefault(), { passive: false });
  new MutationObserver(() => { if (el.hidden && N === n) { el.hidden = false; zu(); } }).observe(el, { attributes: true, attributeFilter: ["hidden"] });
}
/* Tipp: erst der Anfangsbuchstabe, dann verstreut weitere, höchstens die Hälfte */
function tipp(n) {
  const zu = [...n.el.querySelectorAll(".nah-name i:not(.an)")]; n.tipps = (n.tipps || 0) + 1; const i = n.tipps === 1 ? zu[0] : zu[Math.floor(wuerfel(n.zahl * 31 + n.tipps * 7)() * zu.length)]; if (!i) return; i.classList.add("an", "einzeln"); const da = n.zahl - zu.length + 1; n.el.querySelector(".nah-info").innerHTML = `<span class="nur-lesen">Buchstabe ${+i.dataset.i + 1}: ${esc(i.textContent)}</span>`; if (da >= Math.floor(n.zahl / 2)) n.el.querySelector(".nah-tipp").disabled = true;
}
function aufdecken(n) {
  if (n.offen) return; n.offen = true; n.neu = n.o.aufgedeckt(); const unten = n.el.querySelector(".nah-unten"), geht = [".nah-frage", ".nah-tun"].map(q => n.el.querySelector(q)); unten.style.minHeight = unten.offsetHeight + "px";
  /* Frage und Knöpfe gehen erst weich weg, dann wächst der Name aus den Strichen */
  if (n.ruhig) return zeigeName(n); for (const e of geht) { e.style.pointerEvents = "none"; e.animate({ opacity: 0 }, { duration: 170, easing: "ease-in", fill: "forwards" }); } setTimeout(() => N === n && n.ziel && zeigeName(n), 170);
}
function zeigeName(n) {
  n.kopfAb = 0; const A = n.o.A, el = n.el, neu = n.neu, gr = A.cm ? `${A.cm} cm lang` : A.h ? `bis ${A.h} cm hoch` : ""; const na = el.querySelector(".nah-name"), vor = na.getBoundingClientRect(); el.classList.add("offen"); const tu = el.querySelector(".nah-tun"); tu.style.pointerEvents = ""; for (const a of tu.getAnimations()) a.cancel(); el.setAttribute("aria-label", A.n);
  el.querySelector(".nah-info").innerHTML = `<span class="nur-lesen">${esc(A.n)}</span><p>${[A.l && `<i>${esc(A.l)}</i>`, n.o.kleid && esc(n.o.kleid), gr].filter(Boolean).join(" · ")}</p>`; const tun = el.querySelector(".nah-tun"); tun.innerHTML = `<a class="nah-link${neu ? " neu" : ""}" href="${n.o.ziel}">${neu ? "Neu in deiner Sammlung" : "In der Sammlung ansehen"}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></a>`; tun.querySelector("a").focus({ preventScroll: true });
  if (!n.ruhig) { const r = na.getBoundingClientRect(), dy = vor.y + vor.height / 2 - r.y - r.height / 2; na.animate({ transform: [`translateY(${dy}px) scale(.82)`, "none"] }, { duration: 620, easing: "cubic-bezier(.2,.7,.2,1)" }); }
}
function zu() { const n = N; if (!n || !n.ziel) return; n.ziel = 0; n.kopfZ = [0, 0, 0]; n.zieht = null; n.el.classList.remove("frage"); n.el.classList.add("weg"); }
function ende() {
  const n = N; if (!n) return; N = null; n.vorbei?.(); offenlegen(); setTimeout(() => N || document.documentElement.classList.remove("nah-an"), n.sofort ? 0 : 700); cancelAnimationFrame(n.lauf); Szene.ruht?.(false); n.el.remove(); for (const [c] of n.mit || []) c.remove(); vorWeg(n); n.lade?.return(); for (const a of n.original || []) a.cancel(); if (n.sofort) for (const t of n.teile || []) t.a.cancel(); else menueDa(n);
  /* Das letzte Bild gleicht der Startseite: kurz überblenden, dann erst wegräumen */
  const c = R.c, fort = () => { if (N) return; c.remove(); R.frei(); }; if (!c.isConnected || n.sofort) fort(); else c.animate({ opacity: [1, 0] }, { duration: 220, fill: "forwards" }).onfinish = e => { fort(); e.target.cancel(); };
  if (n.vorher?.isConnected && n.vorher !== document.body) n.vorher.focus({ preventScroll: true });
}
document.addEventListener("keydown", e => { if (!N) return; if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); zu(); } else if (e.key === "Tab") { const l = [...N.el.querySelectorAll("button:not(:disabled),a")], i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l.at(e.shiftKey ? -1 : 0).focus(); } } }, true);
addEventListener("hashchange", () => { if (N) { N.sofort = true; ende(); } });
addEventListener("resize", () => { const n = N; if (!n) return; if (innerWidth === n.W && Math.abs(innerHeight - n.H) < 120) return; n.sofort = true; ende(); });
return { auf, vor, zu, offen: () => !!N, stand: () => N && { e: N.e, u: N.u, vor: N.vorA && !N.v ? weg2e(vorUhr(N.vorA[0].currentTime / 1000)[0]) : 0, modell: N.modell, boden: N.boden, luft: N.luft, sitz: N.sitzt, platz: N.platz ? ["kachel", "suche", "karte"][N.platz.art] : N.specht ? "spechtbaum" : N.steht ? N.sitzt === "k" ? "stamm" : N.st.wald ? "holz" : "pfosten" : N.echt ? "ast" : null, sE: N.sE, s0: N.s0, pr: N.pr, ohne: !!N.ohne, v3d: !!N.mod?.v3d, gier: N.gier } };
})();
