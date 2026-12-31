/* Blumen und Pflanzen der Startseite. Jede Art hat ihre Blütezeit, jede einzelne Pflanze ihren eigenen Tag:
   sie treibt aus, knospt, blüht auf, verblüht, samt aus. Der Stand hängt nur vom Datum ab und bleibt einen Tag lang gleich.
   Tagsüber gehen Blüten auf und zu (Wegwarte bis mittags, Nachtkerze erst abends). Arten und Zustände: js/szene-pflanzen-arten.js.
   Die Bilder (bilder/pflanzen/) sind aus den 3D-Pflanzen gerechnet (tools/pflanze3d/bilder.js). Geladen werden nur Arten, die gerade wachsen, erst nach dem Land und ohne dass jemand darauf wartet.
   Einhängen: szene.js ruft bauen() nach dem Land, bild() je Bild und klick(). Schalter: szene-start.js, Sammlung: treffer() und portraet().
   Die Kennungen in ART nicht umbenennen, daran hängen Funde in der Sammlung. */
window.SzPflanzen = (() => {
"use strict";
const { rgb, mix, css, klemm, weich, wuerfel, leinwand } = Szene, PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos;
const F = f => typeof f === "string" ? rgb(f) : f, hell = (f, t) => mix(F(f), [255, 252, 238], t), dkl = (f, t) => mix(F(f), [28, 38, 46], t);

const { ART } = SzArten;
/* ---------- Grashalme und Schirmchen ---------- */
/* Bogen von a nach b, seitlich um k gewölbt */
const bogen = (x0, y0, x1, y1, k = 0) => { const L = Math.hypot(x1 - x0, y1 - y0) || 1, mx = (x0 + x1) / 2 + (y1 - y0) / L * k, my = (y0 + y1) / 2 - (x1 - x0) / L * k; return u => { const v = 1 - u; return [v * v * x0 + 2 * v * u * mx + u * u * x1, v * v * y0 + 2 * v * u * my + u * u * y1]; }; };
let duenn = .8;
function band(c, P, b0, b1, f, n = 12, von = 0, bis = 1) {
  const l = [], r = []; let [px, py] = P(von);
  for (let i = 0; i <= n; i++) { const u = von + (bis - von) * i / n, [x, y] = P(u), [qx, qy] = P(Math.min(bis, u + .02)); let dx = qx - x, dy = qy - y; if (i === n) { dx = x - px; dy = y - py; } const L = Math.hypot(dx, dy) || 1, b = Math.max(duenn, b0 + (b1 - b0) * i / n) / 2; l.push([x - dy / L * b, y + dx / L * b]); r.push([x + dy / L * b, y - dx / L * b]); px = x; py = y; }
  c.beginPath(); l.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); for (let i = n; i >= 0; i--) c.lineTo(...r[i]); c.closePath(); c.fillStyle = css(F(f)); c.fill();
  c.beginPath(); r.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); for (let i = n; i >= 0; i--) { const q = P(von + (bis - von) * i / n); c.lineTo(...q); } c.closePath(); c.fillStyle = css(dkl(f, .3), .55); c.fill();
}
function schirm(c, x0, y0, x1, y1, r, o = .9) { const w = Math.atan2(y1 - y0, x1 - x0); c.lineWidth = .32; c.strokeStyle = `rgba(150,140,110,${o * .7})`; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = `rgba(255,255,255,${o})`; c.beginPath(); for (let i = -3; i < 4; i++) { const a = w + i * .38; c.moveTo(x1, y1); c.lineTo(x1 + cos(a) * r, y1 + sin(a) * r); } c.stroke(); }

const TAG = 864e5, tag = (j, md) => Date.UTC(j, Math.floor(md) - 1, Math.round(md * 100) % 100) / TAG, heute = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / TAG;
/* Plätze: [Lage quer 0..1, Tiefe 0 hinten..1 vorn, taugt für]. ufer: an den Hängen, wiese: vorderer Boden (+) und dahinter (-), duene, wald: Lichtung */
const PLATZ = {
  ufer: [[.035, .16, "hoch"], [.022, .52, "wald wiese"], [.064, .66, "wiese wald"], [.105, .34, "wiese hoch"], [.128, .70, "wiese"], [.178, .30, "nass"], [.207, .24, "schilf"],
    [.965, .16, "busch"], [.978, .52, "wald wiese"], [.936, .66, "wiese wald"], [.895, .34, "wiese hoch"], [.872, .70, "wiese"], [.822, .30, "nass"], [.795, .24, "schilf"]],
  uferHandy: [[.03, .16, "hoch wald"], [.072, .34, "wiese wald nass"], [.115, .30, "nass schilf"], [.975, .16, "hoch wald busch"], [.93, .34, "wiese wald nass"], [.885, .30, "nass schilf"]],
  wiese: [[.05, .30, "wald hoch"], [.115, .55, "wald wiese"], [.185, .25, "wiese hoch"], [.225, .72, "wiese"], [.30, .5, "wiese klein"], [.47, .62, "wiese klein"], [.55, .4, "wiese klein"], [.635, .62, "wiese klein"], [.665, .22, "wiese hoch"], [.76, .72, "wiese klein"], [.86, .76, "wiese klein"], [.975, .30, "busch"],
    [.30, -.62, "wiese hoch"], [.17, -.5, "wiese"], [.52, -.66, "wiese"], [.58, -.38, "wiese"], [-1, -.78, "nass wiese"], [1, -.70, "nass wiese"], [-1, -.5, "wiese"], [.40, -.3, "wiese"], [.78, -.45, "wiese"]],
  wieseHandy: [[.08, .3, "wald wiese hoch"], [.22, .5, "wiese"], [.36, .45, "wiese klein"], [.60, .45, "wiese klein"], [.95, .34, "wiese hoch busch"], [.26, -.6, "wiese"], [.62, -.5, "wiese"], [-1, -.75, "nass wiese"], [1, -.7, "nass wiese"]],
  wald: [[.05, .30, "wald hoch"], [.115, .55, "wald farn"], [.185, .25, "farn hoch"], [.225, .72, "klein pilz"], [.30, .5, "klein wald"], [.47, .62, "klein pilz"], [.55, .4, "klein pilz"], [.635, .62, "pilz klein"], [.665, .22, "farn hoch"], [.76, .72, "wald pilz"], [.86, .76, "klein wald"], [.975, .30, "busch"], [.915, .5, "farn wald"],
    [.30, -.62, "hoch farn"], [.17, -.5, "wald"], [.52, -.66, "hoch"], [.58, -.38, "klein wald"], [.08, -.7, "busch"], [.90, -.5, "hoch busch"], [.40, -.3, "wald pilz"], [.78, -.45, "farn wald"]],
  waldHandy: [[.08, .3, "wald farn hoch"], [.22, .5, "klein pilz"], [.36, .45, "klein wald"], [.60, .45, "pilz klein"], [.95, .34, "busch hoch farn"], [.26, -.6, "wald hoch"], [.62, -.5, "farn wald"], [.82, -.7, "hoch busch"]],
  /* Berge: nass liegt am Ufer des Bergsees (Lage = Winkel um den See, 0..1), fels am Fuß des nächsten Steins, der Rest auf der Matte */
  alpen: [[.05, .35, "hoch"], [.13, .55, "matte"], [.21, .4, "zwerg matte"], [.29, .6, "matte"], [.38, .45, "matte schnee"], [.46, .65, "matte"], [.54, .4, "schnee matte"], [.62, .6, "matte"], [.71, .5, "zwerg"], [.79, .35, "matte hoch"], [.88, .55, "matte"], [.95, .4, "hoch zwerg"],
    [.18, -.62, "matte"], [.31, -.72, "matte zwerg"], [.44, -.66, "matte schnee"], [.57, -.58, "matte"], [.66, -.70, "zwerg matte"], [.08, -.5, "zwerg"], [.92, -.62, "matte"], [.60, -.30, "schnee"], [.08, -1, "nass"], [.30, -1, "nass"], [.42, -1, "nass"], [.12, -1, "fels"], [.30, -1, "fels"], [.62, -1, "fels"], [.78, -1, "fels"], [.90, -1, "fels"]],
  alpenHandy: [[.62, -.20, "matte"], [.78, -.26, "matte zwerg"], [.90, -.16, "zwerg hoch"], [.50, -.30, "matte schnee"], [.10, -.28, "matte hoch"], [.04, -1, "nass"], [.36, -1, "nass"], [.20, -1, "fels"], [.55, -1, "fels"], [.80, -1, "fels"]],
  duene: [[.022, .30, "salz"], [.055, .62, "salz"], [.095, .38, "salz"], [.135, .62, "salz"], [.175, .5, "watt salz"], [.20, .5, "watt"], [.972, .30, "busch"], [.90, .62, "busch"], [.945, .78, "duene"], [.845, .66, "duene"], [.80, .62, "duene hoch"], [.755, .5, "duene"], [.70, .45, "fuss duene"], [.665, .5, "fuss"]],
  dueneHandy: [[.045, .3, "salz"], [.13, .4, "salz watt"], [.95, .30, "busch"], [.86, .34, "duene hoch"], [.76, .3, "duene fuss"]],
};
const WALDORTE = ["wald", "farn", "pilz", "klein", "hoch", "busch"];
const SOLO = { rohrkolben: "schilf", hundsrose: "busch", sanddorn: "busch", kartoffelrose: "busch" }, plaene = {};
function plan(lage, j) {
  const k = lage + j, alpin = lage.startsWith("alpen"); if (plaene[k]) return plaene[k]; const P = PLATZ[lage], frei = P.map(() => -1e9), alles = [], fehlt = {}; let raus = [];
  for (let y = 2025; y <= j; y++) {
    const auf = [], w = wuerfel(y * 131 + lage.length * 17); raus = [];
    for (const [id, a] of Object.entries(ART)) {
      if (a.wo === "fluss") continue;   // nur in der Landschaft Fluss
      if (a.wo === "schilf") continue; const wald = lage.startsWith("wald"); if (wald ? !(a.wo === "wald" || a.wald) : a.wo === "wald" && !lage.startsWith("alpen")) continue;
      const alp = lage.startsWith("alpen"); if (alp ? a.wo !== "alpen" && !a.alpen : a.wo === "alpen") continue;
      const kueste = a.wo === "strand"; if (alp); else if (lage.startsWith("duene") ? !kueste && !a.duene : kueste) continue; const v = tag(y, a.t[0]), b = tag(a.t[1] < a.t[0] ? y + 1 : y, a.t[1]), D = a.dauer || b - v, mal = a.dauer ? klemm(Math.round((b - v) / D * (/^(wiese|alpen)/.test(lage) || wald ? 1.1 : .75)), 1, 5) : 1;
      for (let m = 0; m < mal; m++) { const q = w(), z = w(), s = Math.floor(w() * 60), n = w(); if (!a.oft && !fehlt[id] && q > (/^(wiese|alpen)/.test(lage) || wald ? .8 : .6)) continue; const rest = Math.max(0, b - v - D), s0 = v + rest * (mal > 1 ? (m + z * .8) / mal : z * .7); auf.push({ id, a, von: s0, bis: s0 + D, sorte: s, saat: y * 1000 + auf.length * 7 + 3, w: n, vorrang: (fehlt[id] || 0) * 30 + (a.oft && !SOLO[id] ? 20 : 0) }); }
    }
    auf.sort((a, b) => a.von - a.a.vor - a.vorrang - (b.von - b.a.vor - b.vorrang)); const letzte = {};
    for (const t of auf) { const wunsch = SOLO[t.id] || t.a.ort || "wiese", ort = !lage.startsWith("wald") ? wunsch : t.a.pilz ? "pilz" : WALDORTE.includes(wunsch) ? wunsch : "wald", an = t.von - t.a.vor - 2, such = o => P.map((p, i) => i).filter(i => frei[i] < an && p2(P[i]).includes(o) && !(p2(P[i]).includes("klein") && t.a.h > 50)); let ok = such(ort); if (!ok.length && (ort === "wald" || ort === "nass")) ok = such("wiese"); if (!ok.length && alpin) ok = such("matte"); if (!ok.length && lage.startsWith("wald") && ort !== "pilz" && ort !== "busch") ok = such("wald"); if (!ok.length) continue; const i = ok[Math.floor(t.w * ok.length)]; if (letzte[t.id] > an && !t.a.oft) continue; letzte[t.id] = t.bis; frei[i] = t.bis + t.a.nach + 3; t.platz = i; raus.push(t); }
    /* Wer dieses Jahr keinen Platz fand, ist nächstes Jahr zuerst dran */
    for (const id of Object.keys(ART)) fehlt[id] = raus.some(t => t.id === id) ? 0 : (fehlt[id] || 0) + 1; alles.push(...raus);
  }
  return plaene[k] = alles.filter(t => t.bis + t.a.nach > tag(j - 1, 11.1));
}
const p2 = p => p[2].split(" ");
/* Zustand einer einzelnen Pflanze an einem (auch gebrochenen) Tag */
const SAMT = 12;
function zustand(t, p, d) {
  const g = klemm((d - (p.von - t.a.vor)) / t.a.vor), s = klemm((d - p.bis) / t.a.nach), v = klemm((d - p.bis + 6) / 6); if (g <= 0 || s >= 1) return null; let b = weich(-1, 5, d - p.von);
  if (t.a.nach < SAMT) b *= 1 - v; return { g, b, v, s, k: t.a.strauch ? 1 : .16 + .84 * weich(0, 1, .15 + .85 * g) - .16, welk: weich(.8, 1, s) };
}
/* Wie weit offen: Uhrzeiten gelten in Winterzeit, „sonne“ heißt erst bei Licht */
function offen(a, st) {
  if (!a.uhr) return 1; if (!st.zeit) return a.uhr[0] > a.uhr[1] ? .1 : 1; if (a.uhr === "sonne") return weich(3, 11, st.h.H); const h = (st.h.h - st.d.getTimezoneOffset() / -60 + 25) % 24, [x, y] = a.uhr, f = (x, y) => weich(x - .3, x + .7, h) * (1 - weich(y - .9, y + .2, h)); return x < y ? f(x, y) : 1 - f(y, x);
}

/* ---------- Pflanzen in die Landschaft setzen ---------- */
let el, cx, wuchs = [], st = null, samen = [], key = "", weht = 0, zeiger = null, neuVon = null;
const GRUND = { fruehling: "#8fae67", sommer: "#7a9c58", herbst: "#a59458", winter: "#eef3f9" }, GRAS = { fruehling: "#7f9c55", sommer: "#728f4e", herbst: "#a88f4c", winter: "#b9b3a5" };
const PX = h => 6.1 * Math.sqrt(h), FUSS = h => 5 + PX(h) * .11;
const lageVon = s => s.alpen ? (s.held ? "alpenHandy" : "alpen") : s.wald ? (s.handy ? "waldHandy" : "wald") : s.meer ? (s.held ? "dueneHandy" : "duene") : (s.wiese ? "wiese" : "ufer") + (s.handy ? "Handy" : "");
/* Fluss: feste Plätze in Metern (js/fluss-orte.js, geschrieben von tools/fluss/orte.py), Größe wie in der Natur. Vorn verdecken Gras und Steine des gerechneten Bilds den Fuß (SzFluss.tiefe) */
function flussplan(s, d) {
  const L = [], O = window.FlussOrte?.pflanzen[s.fluss.K.id] || {}; for (const id in O) { const a = ART[id]; if (!a) continue; O[id].forEach((ort, i) => { for (const y of [s.d.getFullYear() - 1, s.d.getFullYear()]) { const v = tag(y, a.t[0]), b = tag(a.t[1] < a.t[0] ? y + 1 : y, a.t[1]), D = Math.min(b - v, a.dauer || 1e9), saat = y * 100 + i * 37 + id.length * 7 + a.h, von = v + (b - v - D) * (O[id].length > 1 ? i / (O[id].length - 1) * .7 : .25); if (d >= von - a.vor && d <= von + D + a.nach) { L.push({ id, a, von, bis: von + D, sorte: i + y, saat, ort }); break; } } }); } return L;
}
function flussSetzen(s, d) {
  const aus = []; for (const t of flussplan(s, d)) { const [u, Y, z, g] = t.ort, w = wuerfel(t.saat), a = t.a, unter = a.ort === "unter", n = unter ? 1 : a.h < 26 ? (s.held ? 3 : 5) : a.h < 80 ? 3 : 2;
    for (let i = 0; i < n; i++) { const r = Array.from({ length: 40 }, w), f = w(), Yi = Y + (i ? (w() - .5) * .5 : 0), o = s.fluss.ort(u, Yi, unter ? z : Math.max(z, -.04)), m = o.m, x = o.x + (i ? (w() - .5) * (.16 + a.h / 260) * 2 * m : 0), D = t.bis - t.von;
      const p = { t, x, y: o.y, r, nei: unter ? 0 : (w() - .5) * .34, h: a.h / 84 * m * g * (.84 + w() * .3), von: t.von + f * D * .3, Y: Yi, unter, ph: w() * 6, v: 0, aus: 0, leer: 0 }; p.bis = t.von + D * (.75 + .25 * f); if (zustand(t, p, d)) aus.push(p); } }
  return aus.sort((a, b) => b.Y - a.Y);
}
function setzen(s) {
  if (s.fluss) return flussSetzen(s, heute(s.d));
  const wiese = !!s.trocken, lage = lageVon(s), B = s.breit, H = s.hoch, S = klemm(s.s, .7, 1.25), d = heute(s.d), aus = [];
  for (const t of plan(lage, s.d.getFullYear() + (s.d.getMonth() > 9 ? 0 : 0))) {
    if (d < t.von - t.a.vor || d > t.bis + t.a.nach) continue; const [u, tf] = PLATZ[lage][t.platz], w = wuerfel(t.saat), n0 = t.a.m[0] + w() * (t.a.m[1] - t.a.m[0]), n = Math.max(1, Math.round(n0 * (s.handy ? .62 : 1))), weit = tf < 0, D = t.bis - t.von;
    /* Ort: vorn auf dem Boden (Hang), hinten auf der Wiese mit Fernwirkung, am Feldweg entlang */
    const vorn = x => { const o = s.boden(x); return s.held ? Math.min(H, s.wl + (wiese ? 76 : 48)) : H; }; let y0, x0, g0;
    if (weit) { y0 = s.wl + (H - s.wl) * -tf; g0 = .2 + .72 * -tf; const b = s.weg?.(y0); x0 = Math.abs(u) === 1 && b ? b.x + u * (b.b * .5 + 14 * S * g0) : u * B;
      if (s.alpen) { const wo = p2(PLATZ[lage][t.platz])[0], T = s.teich, F = wo === "fels" && s.felsfuss.reduce((p, q) => !p || Math.abs(q.x - u * B) < Math.abs(p.x - u * B) ? q : p, null); if (wo === "nass") { const a = u * TAU; x0 = T.x + cos(a) * T.rx * 1.06; y0 = T.y + sin(a) * T.ry * 1.15 + 2 * S; } else if (F) { x0 = F.x; y0 = F.y + 3 * S; } g0 = .2 + .72 * klemm((y0 - s.wl) / (H - s.wl), -.1, 1); } } else { x0 = u * B; const o = s.boden(x0); y0 = o + (vorn(x0) - o) * tf; g0 = .82 + .3 * tf; }
    for (let i = 0; i < n; i++) {
      const breit = Math.sqrt(n) * PX(Math.min(t.a.h, 60)) * .33 * S * g0, a = w() * TAU, q = Math.sqrt(w()); let x = x0 + cos(a) * q * breit * 1.5, y = y0 + sin(a) * q * breit * (weit ? .3 : .55); const r = Array.from({ length: 40 }, w), kl = .8 + w() * .36, f = w(), nei = (w() - .5) * .42;
      if (s.alpen && weit) for (const f of s.felsen) if (x > f[0] && x < f[1] && y > f[2] && y < f[3]) y = f[3] + 2 * S;   // nie mitten auf einem Felsen
      if (s.alpen && t.a.ort !== "nass") { const T = s.teich, q = 1 - ((x - T.x) / T.rx / 1.08) ** 2, e = q > 0 ? T.ry * 1.12 * Math.sqrt(q) + 4 * S : 0; if (Math.abs(y - T.y) < e) y = T.y + e; }   // und nicht im Bergsee
      if (x < -6 || x > B + 6) continue; if (weit) { const b = s.weg?.(y); if (b && Math.abs(x - b.x) < b.b * .5 + 3 * S * g0 || y > s.boden(x) + 2) continue; } else {
        /* Der ganze Fuß steht auf dem Boden, nicht nur die Mitte: am Seeufer landeinwärts rücken, bis links und rechts Land ist */
        const fuss = FUSS(t.a.h) * S, land = x => Math.max(s.boden(x - fuss), s.boden(x), s.boden(x + fuss)) + (s.meer ? 7 : 5) * S, tief = x => vorn(x) + (s.held ? (wiese ? 0 : -14) : 2);
        if (!wiese) for (let k = 0; k < 90 && land(x) > Math.min(y, tief(x)); k++) x += x < B / 2 ? -2 : 2; if (x < 2 || x > B - 2) continue; y = klemm(y, land(x), Math.max(land(x), tief(x)));
      }
      if (!weit && wiese && s.weg) { const p = s.weg(y); if (p && Math.abs(x - p.x) < p.b * .5 + 5 * S) continue; }
      if (!weit && wiese && t.a.h > 45 && s.sitze?.some(z => Math.abs(z.x - x) < 12 * S)) continue;
      const g = weit ? .2 + .72 * klemm((y - s.wl) / (H - s.wl)) : .82 + .3 * klemm((y - s.boden(x)) / Math.max(20, H - s.boden(x))), p = { t, x, y, r, nei, h: PX(t.a.h) * S * g * kl, von: t.von + f * (t.a.staffel ?? D * .42), weit, ph: w() * 6, v: 0, aus: 0, leer: 0 }; p.bis = t.a.staffel != null ? t.bis - (1 - f) * t.a.staffel : p.von + D * .58; if (zustand(t, p, d)) aus.push(p);
    }
  }
  return aus.sort((a, b) => a.y - b.y);
}
/* Eine Pflanze zeichnen: Schatten, Pflanze, davor ein paar Halme oder ein Loch im Schnee, dann das Licht der Landschaft darüber */
/* Bilder je Art: Zeilen sind drei verschiedene Pflanzen, Spalten die Zustände */
const BILD = BILDORT + "bilder/pflanzen/", blaetter = {}, holt = {}; let index = null;
const verzeichnis = () => index ||= fetch(BILD + "index.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { index = null; throw e; });
const hole = id => holt[id] ||= verzeichnis().then(async I => { if (!I[id]) throw new Error("kein Bild: " + id); const i = new Image(); i.src = `${BILD}${id}.webp?${I[id].v}`; await i.decode(); return blaetter[id] = { ...I[id], bild: i }; }).catch(e => { console.warn("Pflanze", id, e.message); setTimeout(() => delete holt[id], 20000); return null; });
/* Bild einer Pflanze mit dem Fuß im Ursprung, h Höhe einer ausgewachsenen in px. Liefert ihre jetzige Höhe */
function zeichne(c, id, k, zeile, h, { neig = 0, seite = 1 } = {}) { const I = blaetter[id], i = Math.max(0, I.s.indexOf(k)), m = h / I.q; c.save(); c.imageSmoothingQuality = "high"; c.transform(seite, 0, -neig, 1, 0, 0); c.drawImage(I.bild, i * I.b, zeile * I.h, I.b, I.h, -I.b / 2 * m, (I.u - I.h) * m, I.b * m, I.h * m); c.restore(); return h * I.o[i]; }
/* Farne vergilben im Oktober mit dem Wald, auch wenn ihre Zeit erst später endet */
const stufeVon = (p, z, auf, leer) => { const k = SzArten.stufe(p.t.id, z, auf, leer); return k === "o" && /^(adler|wurm)farn$/.test(p.t.id) && st && st.d.getMonth() > 8 ? "f" : k; };
/* Farbspielart: seltene (Zahl über 1) stehen nur in ihrer eigenen Zeile */
const zeileVon = p => { const K = blaetter[p.t.id].k, max = Math.max(...K) + 1, i = K.indexOf(p.t.sorte % max), alle = max === K.length; return alle && max === 3 && !SORTE[p.t.id] ? Math.floor(p.r[2] * 2.999) : i >= 0 ? i : Math.floor(p.r[2] * 1.999); }, SORTE = { krokus: 1, lerchensporn: 1 };
/* Wuchs zwischen den Zuständen ausgleichen, damit sie von Tag zu Tag wächst */
const groesse = (p, z, k) => p.h * .84 * (p.t.a.strauch ? 1 : (k === "a" ? klemm(.62 + z.g * .95, .6, 1.12) : k === "t" ? klemm(.2 + z.g * 1.07, .8, 1.15) : 1)) * (1 - .35 * z.welk);
function male(p, d) {
  const z = zustand(p.t, p, d), dpr = Math.min(2, devicePixelRatio || 1), I = blaetter[p.t.id]; if (!z || !I) { p.bild = null; return; }
  p.auf = offen(p.t.a, st); const k = stufeVon(p, z, p.auf, p.leer), h = groesse(p, z, k), m = h / I.q, B = Math.ceil(Math.max(I.b * m + p.h * .1, p.h * .7) + 6), H = Math.ceil((I.h - I.u) * m + 4), u = Math.ceil(Math.max(p.h * .14 + 5, I.u * m + 2));
  const BB = Math.round(B * dpr), HH = Math.round((H + u) * dpr); tisch ||= leinwand(1, 1); p.B = B; p.H = H; p.u = u; p.hoehe = h * I.o[Math.max(0, I.s.indexOf(k))]; p.z = z; const c = tisch.getContext("2d", { willReadFrequently: true }); if (tisch.width < BB || tisch.height < HH) { tisch.width = Math.max(tisch.width, BB); tisch.height = Math.max(tisch.height, HH); } c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, tisch.width, tisch.height); duenn = p.weit ? .65 : .85; c.setTransform(dpr, 0, 0, dpr, B / 2 * dpr, H * dpr); const schnee = st.jahr === "winter", w = Math.min(p.h * .3, 9 + p.h * .06);
  if (!p.unter) { const G = c.createRadialGradient(0, 0, 0, 0, 0, w); G.addColorStop(0, schnee ? "rgba(92,104,78,.75)" : "rgba(30,44,24,.34)"); G.addColorStop(schnee ? .5 : .4, schnee ? "rgba(120,140,150,.4)" : "rgba(30,44,24,.18)"); G.addColorStop(1, "rgba(30,44,40,0)"); c.save(); c.scale(1, .3); c.fillStyle = G; c.fillRect(-w, -w, w * 2, w * 2); c.restore(); }
  c.globalAlpha = 1 - .55 * z.welk; zeichne(c, p.t.id, k, zeileVon(p), h, { neig: p.nei * .35, seite: p.r[1] > .5 ? -1 : 1 }); c.globalAlpha = 1;
  if (st.fluss); else if (schnee) { c.fillStyle = "rgba(246,249,253,.96)"; c.beginPath(); c.ellipse(0, w * .16, w * .62, w * .13, 0, 0, TAU); c.fill(); } else if (!st.meer || p.r[3] > .5) for (let i = 0; i < 5; i++) { const a = (p.r[i] - .5) * w * 1.5, l = (3 + p.r[i + 5] * 5) * p.h / 40 + 1.6; band(c, bogen(a, 1.4, a + (p.r[i + 10] - .5) * l * .9, 1.4 - l, (p.r[i + 15] - .5) * l * .3), Math.max(.6, l * .11), .25, mix(rgb(st.meer ? "#a8ab78" : GRAS[st.jahr]), p.r[i + 20] > .5 ? [236, 232, 190] : [48, 70, 44], p.r[i + 25] * .35), 4); }
  /* Licht: dieselben Farben wie das Ufer, je Bildpunkt gerechnet (Mischmodi hellen halb durchsichtige Ränder auf) */
  const L = st.ton, A = c.getImageData(0, 0, BB, HH), D = A.data, fern = p.weit ? .26 * (1 - (p.y - st.wl) / (st.hoch - st.wl)) : 0, f = [0, 1, 2].map(k => klemm(L.L[k] * L.k) * (1 - fern)), o = [0, 1, 2].map(k => L.hor[k] * fern);
  if (st.fluss) flussLicht(p, D, BB, HH, dpr); else for (let i = 0; i < D.length; i += 4) if (D[i + 3]) { D[i] = D[i] * f[0] + o[0]; D[i + 1] = D[i + 1] * f[1] + o[1]; D[i + 2] = D[i + 2] * f[2] + o[2]; }
  p.bild ||= leinwand(1, 1); p.bild.width = BB; p.bild.height = HH; p.bild.getContext("2d").putImageData(A, 0, 0);
}
let tisch;
/* Licht des Flusses. Was im gerechneten Bild näher steht, deckt die Pflanze ab. Unter Wasser macht das Wasser selbst das Licht (SzFluss.kraut) */
function flussLicht(p, D, BB, HH, dpr) {
  if (p.unter) return; const f = SzFluss.ton(st), T = SzFluss.tiefe(st), x0 = p.x - BB / dpr / 2, y0 = p.y - p.H;
  for (let j = 0, i = 0; j < HH; j++) for (let k = 0; k < BB; k++, i += 4) if (D[i + 3]) { const v = .80 - .34 * (j / dpr > p.H ? 1 : j / dpr / p.H) ** 2; D[i] *= f[0] * v * .97; D[i + 1] *= f[1] * v; D[i + 2] *= f[2] * v * .94; if (T) D[i + 3] *= klemm((T(x0 + k / dpr, y0 + j / dpr) - p.Y + .5) / .2); }
}
/* Wird nach dem Zeichnen der Landschaft aufgerufen, in kurzen Stücken */
/* false, solange die Bilder der gerade wachsenden Arten noch fehlen. Darauf wartet das Aufblenden kurz (js/szene.js) */
let fertigW = null; const geladen = () => !st || !el || fertigW === wuchs;   // fertigW: die Pflanzen, die schon alle gemalt sind. Der Aufbau läuft in Stücken, deshalb zählt erst sein Ende
/* Welche Arten wachsen, sagt schon das Datum: Beim Laden bestellt js/szene.js ihre Bilder, während die Landschaft noch entsteht */
function vorab(s) { const d = heute(s.d); if (s.fluss) { for (const t of flussplan(s, d)) hole(t.id); return; } for (const id of new Set(plan(lageVon(s), s.d.getFullYear()).filter(t => d >= t.von - t.a.vor && d <= t.bis + t.a.nach).map(t => t.id))) hole(id); }
function* bauen(s, an) {
  st = s; if (!an || !s.jahr) { weg(); return; } const himmel = document.getElementById("szHimmel"); if (!himmel) return;
  if (!el) { el = document.createElement("canvas"); el.className = "sz-pf"; cx = el.getContext("2d"); } if (!el.isConnected) himmel.insertBefore(el, himmel.querySelector(".sz-aus"));
  const dpr = Math.min(2, devicePixelRatio || 1), oben = Math.max(0, Math.floor(s.fluss ? s.fluss.horizont - s.fluss.scheibe * .75 : (s.trocken ? s.wl : Math.min(s.wl, s.ufer(0), s.ufer(s.breit))) - 118 * klemm(s.s, .7, 1.25))), hh = s.hoch - oben; if (el.width !== Math.round(s.breit * dpr) || el.height !== Math.round(hh * dpr)) { el.width = Math.round(s.breit * dpr); el.height = Math.round(hh * dpr); } el.style.cssText = `top:${oben}px;height:${hh}px`; el.oben = oben;
  const d = heute(s.d), k = [d, s.breit, s.hoch, s.wiese, s.meer, s.wald, s.fluss && s.fluss.K.id + (window.SzFluss?.da(s) ? 1 : 0), s.alpen].join(); let alt = d;
  if (k !== key) { key = k; wuchs = setzen(s); samen = []; alt = zuletzt(d); }
  yield; const lebt = Szene.bewegt() && alt < d, tag = lebt ? alt : d, fertig = () => { fertigW = wuchs; if (s.fluss) window.SzFluss?.kraut(wuchs.filter(p => p.unter && p.bild)); neuVon = lebt ? { von: alt, bis: d, t0: 0, n: 0 } : null; malen(0); }, arten = [...new Set(wuchs.map(p => p.t.id))];
  if (arten.every(id => blaetter[id])) { for (const p of wuchs) { male(p, tag); yield; } return fertig(); }
  /* Bilder fehlen noch: Die Landschaft wartet nicht darauf. Sind sie da, blenden die Pflanzen in einem Zug ein */
  neuVon = null; malen(0); const w = wuchs; Promise.all(arten.map(hole)).then(async () => { let ab = performance.now(); for (const p of w) { if (wuchs !== w || !st) return; male(p, tag); if (performance.now() - ab > 7) { await new Promise(r => setTimeout(r)); ab = performance.now(); } } if (wuchs !== w || !st) return; fertig(); if (el?.isConnected && Szene.bewegt() && document.querySelector("#szHimmel.da")) el.animate({ opacity: [0, getComputedStyle(el).opacity] }, { duration: 700, easing: "ease-out" }); });
}
/* Seit dem letzten Besuch gewachsen? Dann wächst es beim Öffnen einmal sichtbar nach, höchstens sechs Tage */
function zuletzt(d) { let v = d; try { v = +localStorage.getItem("szene.blumentag") || d; localStorage.setItem("szene.blumentag", d); } catch { } return v >= d || v < d - 400 ? d : Math.max(v, d - 6); }
function weg() { el?.remove(); wuchs = []; samen = []; key = ""; st = null; }
function malen(t) {
  if (!st || !el?.isConnected) return; const dpr = Math.min(2, devicePixelRatio || 1); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, el.width, el.height);
  for (const p of wuchs) { if (!p.bild || p.unter) continue; const m = p.weit ? .6 : 1, wi = t ? (sin(t / 2300 + p.x / 170) * .5 + sin(t / 910 + p.ph) * .28 + sin(t / 6200) * .5) * .035 * m : 0, q = -(wi + p.aus) * klemm(.55 + p.h / 90, .6, 1.15); cx.setTransform(dpr, 0, q * dpr, dpr, p.x * dpr, (p.y - el.oben) * dpr); cx.drawImage(p.bild, -p.B / 2, -p.H, p.B, p.H + p.u); }
}
/* Je Bild: Wind, Nachwachsen, ausweichende Halme, fliegende Samen. c ist die bewegte Ebene, in Seitenkoordinaten */
let gerade = 0, boe = 0;
function bild(c, dt, t, s, B) {
  if (!st || !wuchs.length) return; if (neuVon) { neuVon.t0 ||= t; const u = klemm((t - neuVon.t0 - 500) / 5200), d = neuVon.von + (neuVon.bis - neuVon.von) * weich(0, 1, u), je = u >= 1 ? wuchs.length : Math.max(1, Math.ceil(wuchs.length / 9)); for (let i = 0; i < je; i++) male(wuchs[neuVon.n++ % wuchs.length], d); if (u >= 1) neuVon = null; }
  if (!B) { if (gerade !== -1) { gerade = -1; malen(0); } return; }
  if (zeiger) { const dx = zeiger.x - zeiger.ax; if (Math.abs(dx) > .5) for (const p of wuchs) if (zeiger.y > p.y - p.hoehe - 10 && zeiger.y < p.y + 8 && Math.abs(p.x - zeiger.x) < 16) { p.v += klemm(dx, -14, 14) * .16; if (kopfNah(p, zeiger.x, zeiger.y)) pusten(p, 3, dx); } zeiger.ax = zeiger.x; }
  for (const p of wuchs) if (p.v || p.aus) { p.v += (-p.aus * 46 - p.v * 5) * dt; p.aus = klemm(p.aus + p.v * dt, -.5, .5); if (Math.abs(p.v) + Math.abs(p.aus) < .002) p.v = p.aus = 0; }
  if (t - boe > 14000) { boe = t; const l = wuchs.filter(p => p.t.id === "loewenzahn" && p.z?.s > .12 && p.leer < .6); if (l.length) pusten(l[Math.floor(Math.random() * l.length)], 2, 6); }
  if ((gerade ^= 1)) malen(t);
  for (const f of samen) { f.t += dt; f.vx += (16 + sin(t / 2100) * 9 - f.vx) * dt * .8; f.vy += (-3 + sin(f.t * 1.4 + f.p) * 7 - f.vy) * dt; f.x += f.vx * dt; f.y += f.vy * dt; const a = klemm(f.t * 4) * klemm((f.l - f.t) / 2); c.globalAlpha = a * (.4 + .6 * Math.max(...st.h.licht)); schirm(c, f.x, f.y + f.g * .9, f.x + sin(f.t + f.p) * 1.2, f.y, f.g * .6, .95); } c.globalAlpha = 1; samen = samen.filter(f => f.t < f.l && f.x < st.breit + 20);
}
const kopfNah = (p, x, y) => p.t.id === "loewenzahn" && p.z?.s > .12 && p.leer < 1 && Math.hypot(x - p.x, y - p.y + p.hoehe) < p.hoehe * .35 + 5;
function pusten(p, n, dx) { if (p.zuletzt > performance.now() - 120) return; p.zuletzt = performance.now(); p.leer = Math.min(1, p.leer + n * .08); for (let i = 0; i < n; i++) samen.push({ x: p.x + p.nei * p.hoehe * .6 + (Math.random() - .5) * p.hoehe * .4, y: p.y - p.hoehe * (.95 + Math.random() * .3), vx: klemm(dx * 2, -30, 34), vy: -12 - Math.random() * 10, g: Math.max(3.4, p.hoehe * .2), t: 0, l: 9 + Math.random() * 7, p: Math.random() * 6 }); male(p, heute(st.d)); }

/* ---------- Antippen: Finden und Namensschild macht js/sammlung.js, hier nur die nächste Pflanze ---------- */
function naechste(x, y, r) {
  let best = null, bd = r + .01; for (const p of wuchs) { if (!p.bild || !p.z || p.z.g < .3) continue; const k = p.x + p.nei * p.hoehe * .35, b = Math.max(3, p.hoehe * .2), q = Math.hypot(Math.max(0, Math.abs(x - k) - b), Math.max(0, p.y - p.hoehe - y, y - p.y - 2)); if (q < bd || (q === bd && best && p.y > best.y)) { bd = q; best = p; } } return best && { p: best, d: bd };
}
const stufe = z => z.s > .1 ? "frucht" : z.b < .3 ? "knospe" : "bluete";
function treffer(x, y, r = 8) { if (!st && window.SzSchilf?.treffer && Szene.zustand?.()?.schilf) return SzSchilf.treffer(x, y, r); if (!st || !el?.isConnected) return null; const w = st.held ? scrollY : 0, n = naechste(x, y + w, r); return n && { id: n.p.t.id, stufe: stufe(n.p.z), x: n.p.x + n.p.nei * n.p.hoehe * .4, y: n.p.y - w - n.p.hoehe * 1.08, d: n.d, p: n.p, nachbarn: [...new Map(wuchs.filter(p => p.bild && p.z?.g > .5 && p.t.id !== n.p.t.id).sort((a, b) => Math.abs(a.x - n.p.x) - Math.abs(b.x - n.p.x)).map(p => [p.t.id, p])).values()] }; }
/* Eine Pflanze der Szene in beliebiger Größe, Fuß im Ursprung, im Licht der Landschaft (Heranzoomen, js/nah.js). h Höhe der Pflanze */
const fertigeLage = p => { const z = !p.fest && zustand(p.t, p, heute(st.d)) || p.z; return { z, k: stufeVon(p, p.t.id !== "krokus" && (z.s > .1 || z.v > .1) ? z : { ...z, g: Math.max(z.g, .93), b: Math.max(z.b, .92) }, Math.max(p.auf ?? 1, .3), p.leer) }; };   // fertig gewachsen, Knospen blühen auf, damit man etwas zum Raten hat
const flach = I => I.b / I.q > 2.5;   // Schwimmpflanzen: Maß ist die Breite, ohne Blüte sind sie fast nur Fläche
function gross(c, p, h, wie = "ganz") {
  const I = blaetter[p.t.id]; if (!I) return; const k = wie === "jetzt" ? stufeVon(p, p.z, p.auf, p.leer) : fertigeLage(p).k; if (!flach(I)) h /= I.o[Math.max(0, I.s.indexOf(k))] || 1; const m = h / I.q, B = Math.ceil(I.b * m * 1.1 + 4), H = Math.ceil((I.h - I.u) * m) + 2, u = Math.ceil(I.u * m) + 2, t = leinwand(B, H + u), x = t.getContext("2d", { willReadFrequently: true }), L = (st || Szene.zustand()).ton; x.translate(B / 2, H); x.globalAlpha = 1 - .55 * p.z.welk;
  zeichne(x, p.t.id, k, zeileVon(p), h, { neig: p.nei * .35, seite: p.r[1] > .5 ? -1 : 1 }); const D = x.getImageData(0, 0, B, H + u), d = D.data, f = [0, 1, 2].map(k => klemm(L.L[k] * L.k)); for (let i = 0; i < d.length; i += 4) if (d[i + 3]) { d[i] *= f[0]; d[i + 1] *= f[1]; d[i + 2] *= f[2]; } x.putImageData(D, 0, 0); c.drawImage(t, -B / 2, -H);
}
/* Für das 3D-Modell (js/nah-pflanze3d.js): Zustand wie im Datenblatt, dazu Breite durch Höhe des Bildes */
const lage3d = p => { const { z, k } = fertigeLage(p), I = blaetter[p.t.id], q = { ...SzArten.STUFEN[k] }; if (k === "o" || k === "h") { q.b = Math.max(z.b, .92); q.auf = Math.max(p.auf ?? 1, .3); } if (z.s > .1 && k !== "o") q.s = z.s; if (p.t.id === "loewenzahn") q.leer = p.leer; return { ...q, monat: SzArten.monat(p.t.id, k), sorte: I ? I.k[zeileVon(p)] : p.t.sorte, saat: 11 + Math.floor(p.r[2] * 97), breit: I ? I.b / I.q : .7, tief: I ? I.u / I.q : 0, hoch: I ? (I.h - I.u) / I.q : 1, seite: p.r[1] > .5 ? -1 : 1 }; };
/* Für Landschaften, die ihre Pflanzen selbst zeichnen (js/szene-schilf.js): eine Pflanze p, wie treffer() und js/nah.js sie brauchen.
   zust wie in bilder/schilf/index.json: a t o z f h w, zeile 0 bis 2, x und y Fuß auf der Seite, hoehe in Bildpunkten. Vorher ihr kleines Bild mit hole(id) laden */
const FEST = { a: { g: .5 }, t: { g: .88 }, o: { b: 1 }, z: { b: 1 }, f: { v: 1, s: .3 }, h: { v: 1, s: .6 }, w: { v: 1, s: 1 } };
const einzeln = (id, zust, zeile, x, y, hoehe, seite = 1) => blaetter[id] && { fest: true, t: { id, a: ART[id], sorte: blaetter[id].k[zeile] ?? zeile }, x, y, hoehe, h: hoehe, nei: 0, ph: 0, leer: 0, auf: zust === "z" ? 0 : 1, r: Array.from({ length: 40 }, (_, i) => i === 1 ? seite < 0 ? 1 : 0 : i === 2 ? (zeile + .5) / 3 : .5), z: { g: 1, b: 0, v: 0, s: 0, welk: 0, ...FEST[zust] } };
/* Angetippt: Die Pflanze wippt, eine Pusteblume lässt ihre Schirmchen los (x, y in Szenenkoordinaten) */
function klick(x, y) { if (!st || !Szene.bewegt()) return; const n = naechste(x, y, matchMedia("(pointer:coarse)").matches ? 24 : 8); if (!n) return; n.p.v += 1.1 * (n.p.r[0] > .5 ? 1 : -1); if (n.p.t.id === "loewenzahn" && n.p.z.s > .12 && n.p.leer < 1) pusten(n.p, 9, 6); }
document.addEventListener("pointermove", e => { if (!st) return; const y = e.clientY + (st.held ? scrollY : 0); if (zeiger) { zeiger.x = e.clientX; zeiger.y = y; } else zeiger = { x: e.clientX, y, ax: e.clientX }; }, { passive: true });
for (const n of ["pointerup", "pointercancel"]) document.addEventListener(n, e => { if (e.pointerType !== "mouse") zeiger = null; });

/* Eine Art allein und scharf, für die Sammlung: stufe knospe, bluete, frucht. Als 3D-Pflanze gerechnet, sonst das kleine Bild */
async function portraet(ziel, id, stufe = "bluete") {
  const k = { knospe: "k", frucht: "f" }[stufe] || "o", B = ziel.width, H = ziel.height, c = ziel.getContext("2d"), b = await window.NahPflanze3d?.bild(id, { ...SzArten.STUFEN[k], monat: SzArten.monat(id, k), saat: 7, zeig: k === "o" }, B, H).catch(() => null); if (b) return c.drawImage(b, 0, 0);
  if (!blaetter[id] && !await hole(id)) return; const I = blaetter[id], h = Math.min(H * .8 * I.q / (I.h - I.u), B * .92 * I.q / I.b); c.save(); c.translate(B / 2, H * .93); zeichne(c, id, k, 0, h); c.restore();
}
window.Sammlung?.quelle?.("pflanze", { ART, treffer, portraet });
if (window.StartVorab?.mit?.("blumen")) verzeichnis().catch(() => { });
/* Hohe Stauden und Farne auf der Fläche, um die Tiere herumlaufen. Steht schon vor dem Malen fest */
const hohe = s => setzen(s).filter(p => p.weit && p.h > 26 * klemm(s.s, .7, 1.25) && p.t.a.h > 60).map(p => ({ x: p.x, y: p.y, h: p.h }));
return { ART, hohe, geladen, vorab, hole, einzeln, stufe, gross, lage3d, bauen, bild, klick, treffer, weg, portraet, plan, PLATZ, stand: () => key, liste: () => wuchs.filter(p => p.bild).map(p => ({ id: p.t.id, x: Math.round(p.x), y: Math.round(p.y), h: Math.round(p.hoehe), ...p.z, auf: p.auf })) };
})();
