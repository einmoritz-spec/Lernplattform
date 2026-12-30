/* Große Vögel in 3D, Verhalten: Enten, Greife, Eulen, Reiher, Watvögel, Möwen, Spechte ...
   Hier knickst niemand wie der Zaunkönig. Jeder Bautyp hat eigene Bewegungen und Gewichte, Arten weichen über art.wesen davon ab:
   wesen.gewichte { tat: Gewicht }, 0 schaltet eine Bewegung ab. Gleiche Schnittstelle wie js/vogel3d-leben.js, dort nichts ändern:
   const L = Vogel3D.leben(saat, { art }); L.weiter(sekunden) liefert die Haltung, L.tu("schlafen") löst etwas aus. */
(() => {
"use strict";
const { v, q, auf, mi, haltung } = Vogel3D, klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), { sin, cos, PI, abs, min, max, floor, hypot, atan2 } = Math, klein = Vogel3D.leben;
class Feder { constructor(w, f, d = 1) { this.w = this.z = w; this.t = 0; this.f = f; this.d = d; } los(dt) { const o = 2 * PI * this.f; this.t += (o * o * (this.z - this.w) - 2 * this.d * o * this.t) * dt; this.w += this.t * dt; return this.w; } }
const wink = a => atan2(sin(a), cos(a)), glocke = (t, an, ab, ende) => auf(0, an, t) * (1 - auf(ab, ende, t));
/* Was welcher Bautyp tut. Taten ohne passende Haltung in art.posen fallen von selbst weg */
const GEWICHTE = {
  schwimmer: { schauen: 3, schwimmen: 5, picken: 1.2, gruendeln: 2.5, tauchen: 2.5, putzen: 1.5, schlafen: .8, fluegelschlagen: .4, schwanzwackeln: .8, rufen: .5 },
  greif: { schauen: 6, putzen: 1, schuetteln: .5, strecken: .4, rufen: .5, kopfwippen: .8 },
  eule: { schauen: 4, kopfdrehen: 3, blinzeln: 3, kopfwippen: 1.4, schlafen: 1.6, putzen: .6, schuetteln: .4, rufen: .8 },
  specht: { schauen: 2.4, klettern: 3.4, klopfen: 3, trommeln: 1.2, putzen: .5, rufen: .4 },
  /* Schwimmvögel an Land */ land: { schauen: 4, schreiten: 2.6, picken: .8, putzen: 1.4, schlafen: 1, schuetteln: .4, strecken: .4, rufen: .6 },
  steher: { schauen: 4, schreiten: 3, picken: 2.4, lauern: 2, putzen: 1.1, schlafen: .6, schuetteln: .4, strecken: .4, rufen: .4 }
};
/* So weit rückt das Knie im Flug in den Rumpf. Sitzt es wie bei den Tauchern am Körperende, zusätzlich nach vorn, sonst ragt das ganze Bein hinten heraus */
Vogel3D.anzug = art => {
  const K = art.KNIE; let b = null, d = 1e9; for (const [c] of art.koerper) { const e = hypot(c[0] - K[0], c[1] - K[1]); if (e < d) { d = e; b = c; } }
  const w = art.bau === "greif" || art.bau === "eule" ? .85 : art.tarsus > 1.6 ? .45 : .75, x = (b[0] - K[0]) * w; return [art.bau === "schwimmer" ? Math.max(x, art.SCHW[0] + .7 - K[0]) : x, (b[1] - K[1]) * w, 0];
};
/* Wohin die Füße im Flug gehören, im Körpermaß ohne Drehung um die Hochachse: lange Beine gestreckt hinter den Schwanz, kurze angelegt unter das Bauchgefieder */
const flugfuss = art => {
  const n = art.posen.flug ? art.posen.flug.nick : 0, H = art.HUEFTE, dr = p => { const x = p[0] - H[0], y = p[1] - H[1]; return [H[0] + x * cos(n) - y * sin(n), H[1] + x * sin(n) + y * cos(n)]; };
  const zug = Vogel3D.anzug(art), K = dr([art.KNIE[0] + zug[0], art.KNIE[1] + zug[1]]), L = hypot(art.KNIE[0] - art.FERSE[0], art.KNIE[1] - art.FERSE[1]) + art.tarsus, z = art.KNIE[2] * .7, lang = art.tarsus > 1.6;
  const unten = x => { let y = 1e9; for (const [c, r, w] of art.koerper) { const [cx, cy] = dr(c), a = w + n, q = 1 - (z / r[2]) ** 2; if (q <= 0) continue; const A = r[0] * r[0] * q, B = r[1] * r[1] * q, sx = Math.sqrt(A * cos(a) ** 2 + B * sin(a) ** 2), u = (x - cx) / sx; if (abs(u) >= 1) continue; /* tiefster Punkt der gedrehten Ellipse an dieser Stelle */ const s = (A - B) * sin(a) * cos(a) / (sx * sx); y = min(y, cy + s * (x - cx) - Math.sqrt(A * B) / sx * Math.sqrt(1 - u * u)); } return y; };
  if (lang) { const B = art.flugbein, l = hypot(B[0], B[1]) || 1; return { x: K[0] + B[0] / l * L * .97, y: K[1] + B[1] / l * L * .5, z, ein: .22, hebt: 3.05 }; }
  /* sonst nach hinten: Schwimmfüße flach unter den Schwanz, alle anderen dort ins Gefieder. Das Bein selbst liegt im Bauch */
  const S = dr(art.SCHW), ze = art.beine.zehe; let x = min(K[0], S[0] + ze * .45); if (art.bau === "schwimmer") x = min(x, K[0] - L * 1.02); /* hinter dem Rumpf zählt die Höhe seines Endes, das Ziel selbst bleibt hinten, sonst knickt das Bein nach oben */ let xk = x, y = unten(xk); while (y > 1e8 && xk < K[0]) { xk += .05; y = unten(xk); } y = y > 1e8 ? K[1] : Vogel3D.bauch(art, xk, y, 1); if (art.bau !== "schwimmer") x = xk; return { x, y: y + (art.bau === "schwimmer" ? .05 : .14), z, ein: .2, hebt: 3.1 };
};
Vogel3D.flugfuss = flugfuss;
/* Im Flug wird der Bauch flacher, nach hinten zum Schwanz hin stärker, sonst liegt der Vogel wie ein Ei in der Luft: [x und Höhe des Flügelansatzes, Steigung bis zum Schwanz, Anteil]. Der Anteil folgt aus Höhe zu Länge des Rumpfs, je Art mit wesen.schlank */
Vogel3D.schlank = art => { if (art.schlank0) return art.schlank0; const F = art.fluegel; let g = 0, o = [0, 0], k = 0; if (F) { o = F.ort; const S = art.SCHW; k = max(-.6, min(.6, (o[1] - S[1] - .1) / max(.5, o[0] - S[0]))); g = art.wesen?.schlank; if (g === undefined) { g = 0; if (art.bau === "schwimmer" || art.bau === "steher") { let a = 1e9, b = -1e9, d = 0, u = 1e9; for (const [c, r] of art.koerper) { a = min(a, c[0] - r[1]); b = max(b, c[0] + r[1]); d = max(d, r[1] * 2); u = min(u, c[1] - r[1]); } const st = art.bau === "steher"; g = klemm((d - (st ? .30 : .33) * (b - a)) / max(.4, o[1] - u), 0, st ? .46 : .4) * klemm(1 - (abs(art.posen.flug ? art.posen.flug.nick : 0) - .35) / .25, 0, 1); } } } return art.schlank0 = [o[0], o[1], k, g]; };
Vogel3D.bauch = (art, x, y, f) => { const s = Vogel3D.schlank(art), e = min(0, x - s[0]); return y - min(0, y - s[1] - s[2] * e) * s[3] * f * (1 + .12 * min(4, -e)); };
function leben(saat = 1, wahl = {}) {
  let s = saat * 7919 + 13; const zz = () => (s = s * 16807 % 2147483647) / 2147483647, zw = (a, b) => a + (b - a) * zz();
  const art = wahl.art, W = art.wesen || {}, P = art.posen || {}, bau = art.bau, nass = bau === "schwimmer" && wahl.wasser !== false, stamm = bau === "specht", boden = nass ? () => 0 : wahl.boden || (() => 0), gr = max(1, (art.box ? art.box[1][1] - art.box[1][0] : 6) / 5), raum = wahl.raum || { x: [-3.2 * gr, 3.2 * gr], z: [-.6, .6] };
  /* Große Vögel bewegen sich ruhiger: Federn der Bewegung mit der Körperlänge langsamer */
  const lang = art.laenge_cm || 40, ruhig = klemm(Math.pow(24 / lang, .32), .5, 1.15), H = haltung(), F = {}, neu = (n, f, d, w = 0) => { F[n] = new Feder(w, f * ruhig, d); };
  neu("kd", 5.5, .95); neu("kn", 5, .95); neu("kr", 5, .95); neu("hals", 4, 1); neu("halsv", 4, 1); neu("nick", 2.6, .95); neu("roll", 3, .9); neu("duck", 3, .9); neu("schwanz", 5, .7); neu("schwanzs", 6, .5); neu("faecher", 4, .9, .08);
  neu("fl", 5, .95); neu("fr", 5, .95); neu("sl", 6, .9); neu("sr", 6, .9); neu("hang", 3, 1); neu("schnabel", 14, 1); neu("kehle", 9, 1); neu("plust", 1.6, 1, .06); neu("lid", 10, 1); neu("haube", 2.6, .8);
  const Z = {}, G = {}; for (const k in F) Object.defineProperty(Z, k, { get: () => F[k].z, set: w => { F[k].z = w; } }); for (const n in P) if (n !== "flug") G[n] = new Feder(0, 1.5 * ruhig, 1);
  const hat = n => !!G[n], pose = (n, w) => { if (G[n]) G[n].z = w; }, tempo = (n, f) => { if (G[n]) G[n].f = f * ruhig; };
  let dauerflug = false, T = 0, tat = null, haubeT = 3, t0 = 0, letzte = "", schlange = [], lidT = zw(1, 4), ort = [0, 0], dreh = 0, hoch = 0, flug = null, schritt1 = null, fahrt = 0, kletter = 0;
  /* Schwimmvogel an Land (wahl.wasser false): Körper um die Beinlänge über den Boden */ const ST = art.stand, land = bau === "schwimmer" && !nass ? -ST[1] : 0, spur = ST[2], stand = (x, z, d) => [0, 1].map(i => { const o = q.dreh(q.a(0, 1, 0, d), [ST[0] + (nass ? 0 : (i ? 1 : -1) * (stamm ? .22 : art.tarsus > 1.6 ? .15 : .12) * art.tarsus), 0, i ? -spur : spur]), X = x + o[0], Y = z + o[2]; return [X, boden(X, Y) + (nass ? ST[1] : 0), Y, d, 0]; });
  let fuss = stand(0, 0, 0);
  const blick = (w = 1) => { const a = zz(); Z.kd = a < .25 ? zw(-.15, .15) : (zz() < .5 ? -1 : 1) * zw(.25, bau === "eule" ? 1.5 : 1.0) * w; Z.kn = zw(-.10, .14); Z.kr = bau === "eule" && zz() < .3 ? zw(-.35, .35) : 0; };
  const ruheform = () => { for (const k in F) if (k !== "lid") F[k].z = k === "plust" ? .06 : k === "faecher" ? .08 : 0; for (const n in G) { G[n].z = 0; G[n].f = 1.5 * ruhig; } };
  const anP = (n, w, t, d, an = .8, ab = 1) => pose(n, w * glocke(t, an, d - ab - .3, d - .3));
  const ziel = () => { for (let i = 0; i < 20; i++) { const l = zw(1.2, 3) * gr, w = i < 12 ? dreh + zw(-.6, .6) : zw(-PI, PI), x = ort[0] + cos(w) * l, z = ort[1] - sin(w) * l; if (x > raum.x[0] && x < raum.x[1] && z > raum.z[0] && z < raum.z[1]) return [x, z]; } return [0, 0]; };
  const TATEN = {
    schauen: { dauer: () => zw(2, 5), los() { this.n = 0; }, tick(t) { if (t > this.n) { blick(); this.n = t + zw(.7, 2.4) / ruhig; } } },
    /* Schwimmen: ruhig ziehen, der Körper liegt still, der Kopf ruckt bei Rallen mit */
    schwimmen: { wenn: () => nass, dauer: () => zw(4, 8), los() { const [x, z] = ziel(); this.w = atan2(-(z - ort[1]), x - ort[0]); this.n = 1; }, tick(t) { const a = glocke(t, 1.2, this.d - 1.4, this.d - .1); fahrt = a * (W.tempo || 1.15); this.a = a; dreh += klemm(wink(this.w - dreh), -1, 1) * this.dt * .9 * a; Z.kd = klemm(wink(this.w - dreh), -.6, .6) * .6; if (ort[0] < raum.x[0] || ort[0] > raum.x[1] || ort[1] < raum.z[0] || ort[1] > raum.z[1]) { this.w = atan2(ort[1], -ort[0]); } if (W.kopfruck) Z.halsv = a * W.kopfruck * sin(t * 2 * PI * 1.7); if (t > this.n && zz() < .5) { Z.kn = zw(-.08, .1); this.n = t + 1; } } },
    /* Gründeln: vornüber kippen, der Bürzel ragt heraus, die Füße rudern nach */
    gruendeln: { wenn: () => nass && art.gruendelt, dauer: () => zw(5, 8), tick(t) { const a = glocke(t, .9, this.d - 1.4, this.d - .5); pose("gruendeln", a); Z.nick = -1.25 * a; Z.duck = .9 * a; Z.schwanzs = a * .25 * sin(t * 9); Z.roll = .05 * a * sin(t * 2.3); } },
    /* Tauchen: kleiner Satz nach vorn, weg ist der Vogel, taucht ein Stück weiter wieder auf */
    tauchen: { wenn: () => nass && art.taucht, dauer: () => zw(4, 6.5), tick(t) { /* soll er stillhalten (Rückweg zur Startseite), taucht er gleich wieder auf */ if (wahl.still && t < this.d - 1.75) this.d = t + 1.75; const d = this.d - 1, e = t / 1.7, /* e: Abtauchen in Ruhe, erst Kopf, dann kippt der Körper nach */ a = auf(0, .5, e), b = auf(.5, 1.05, e), c = auf(d - .7, d, t); pose("tauchen", a * (1 - c)); Z.nick = (.12 * auf(0, .2, e) * (1 - auf(.2, .4, e)) - 1.15 * auf(.25, .7, e)) * (1 - auf(d - .8, d - .4, t)); hoch = (.35 * sin(PI * klemm(e / .5)) - b * (art.box[1][1] + 1.5) * (1 - auf(d - .5, d, t))); fahrt = e > .3 && t < d ? 1.6 : 0; if (t > d) { hoch = .16 * sin((t - d) * 9) * (1 - auf(d, d + .8, t)); F.kr.z = .25 * sin((t - d) * 30) * (1 - auf(d + .1, d + .6, t)); } } },
    /* Flügelschlagen auf dem Wasser: aufrichten, drei bis fünf Schläge */
    fluegelschlagen: { wenn: () => nass && bau === "schwimmer", dauer: () => 3, tick(t) { const a = glocke(t, .6, 2, 2.6); Z.nick = .55 * a; Z.hals = .3 * a; Z.fl = Z.fr = .9 * a; Z.sl = Z.sr = a * (.25 + .55 * sin(t * 2 * PI * 2.6)); Z.duck = -.4 * a; } },
    schwanzwackeln: { wenn: () => nass, dauer: () => 1.4, tick(t) { const a = glocke(t, .1, .8, 1.1); Z.schwanzs = a * .5 * sin(t * 2 * PI * 5); Z.plust = .06 + .2 * a; } },
    /* Schlafen: Kopf im Rückengefieder, wer das nicht kann, plustert sich nur */
    schlafen: { dauer: () => zw(9, 14), los() { this.n = 2; }, tick(t) { const a = glocke(t, 1.8, this.d - 2, this.d - .4); if (hat("schlaf")) { tempo("schlaf", .7); pose("schlaf", a); } else { Z.hals = -.3 * a; Z.kn = -.12 * a; } Z.plust = .06 + .35 * a; if (a > .9 && t > this.n) { Z.lid = Z.lid > .5 ? .25 : 1; this.n = t + (Z.lid > .5 ? zw(2, 4) : zw(.4, 1)); } if (t > this.d - 2) Z.lid = 0; } },
    /* Schreiten: ein Fuß nach dem anderen, bei Tauben, Hühnern und Rallen nickt der Kopf (wesen.kopfruck) */
    schreiten: { wenn: () => !nass && !stamm, dauer: () => 20, los() { const [x, z] = ziel(), l = hypot(x - ort[0], z - ort[1]); this.l = art.tarsus * (W.schritt || .75) + .35; this.m = max(2, min(12, Math.round(l / this.l))); this.i = 0; this.r = atan2(-(z - ort[1]), x - ort[0]); this.end = 0; }, tick(t) { if (schritt1) return; if (this.i < this.m) { dreh = dreh + klemm(wink(this.r - dreh), -.5, .5); const x = ort[0] + cos(dreh) * this.l * .5, z = ort[1] - sin(dreh) * this.l * .5, n = stand(x + cos(dreh) * this.l * .5, z - sin(dreh) * this.l * .5, dreh), i = this.i % 2; schritt1 = { t: 0, i, von: fuss.map(f => f.slice()), nach: n[i], a: ort.slice(), b: [x, z], d: (W.schrittdauer || .30) / ruhig }; this.i++; } else if (!this.end) { this.end = t; const n = stand(ort[0], ort[1], dreh), i = this.i % 2; schritt1 = { t: 0, i, von: fuss.map(f => f.slice()), nach: n[i], a: ort.slice(), b: ort.slice(), d: .3 / ruhig }; Z.halsv = 0; this.d = t + .5; } } },
    /* Picken: hinunter, zwei bis vier Stöße, wieder hoch */
    picken: { wenn: () => hat("picken"), dauer: () => zw(2.6, 4.5), tick(t) { const a = glocke(t, .7, this.d - 1.2, this.d - .3), k = max(0, sin((t - .8) * 2 * PI * (W.picktempo || 1.6))); pose("picken", a); tempo("picken", 1.8); Z.halsv = -.25 * a * k; Z.schnabel = .15 * a * k; } },
    /* Lauern und Zustoßen der Reiher: lange still, dann blitzschnell */
    lauern: { wenn: () => hat("lauern") || hat("ruhig"), dauer: () => zw(7, 12), los() { this.stoss = hat("stoss") && zz() < .7; }, tick(t) { const e = this.d - 2.2, L = hat("lauern") ? "lauern" : "ruhig", a = glocke(t, 1.6, this.d - 1.2, this.d - .2); if (this.stoss && t > e) { const b = auf(e, e + .1, t) * (1 - auf(e + .5, e + 1.2, t)); tempo("stoss", 5); pose("stoss", b); pose(L, a * (1 - b)); Z.schnabel = t < e + .25 ? .35 * b : 0; } else pose(L, a); } },
    /* Greife und Eulen peilen mit dem Kopf */
    kopfwippen: { dauer: () => 2.2, los() { blick(.5); }, tick(t) { const a = glocke(t, .2, 1.6, 2); Z.hals = .35 * a * sin(t * 2 * PI * 1.3); Z.halsv = .2 * a * cos(t * 2 * PI * 1.3); } },
    kopfdrehen: { wenn: () => bau === "eule", dauer: () => zw(3, 6), los() { this.s = zz() < .5 ? -1 : 1; }, tick(t) { Z.kd = this.s * zw(2.3, 2.32) * glocke(t, .5, this.d - 1, this.d - .4); } },
    blinzeln: { dauer: () => zw(2.4, 4), tick(t) { Z.lid = glocke(t, .5, 1.4, 1.9); if (t > 2) Z.lid = 0; } },
    /* Putzen: mit der Haltung der Werkstatt, sonst Kopf zur Brust und zur Schulter */
    putzen: { dauer: () => 5, los() { this.s = zz() < .5 ? -1 : 1; }, tick(t) { const a = glocke(t, .8, 3.8, 4.6), k = sin(t * 2 * PI * 3.2); Z.plust = .06 + .3 * a; if (hat("putzen")) { pose("putzen", a); Z.kn = .05 * k * a; } else { const b = auf(1.8, 2.6, t); Z.kd = this.s * a * mi(.5, 1.5, b); Z.kn = a * (mi(-.95, -.55, b) + .06 * k); Z.hals = -.3 * a; Z.halsv = -.3 * a; } Z.schnabel = .08 * a * (.5 + .5 * k); } },
    schuetteln: { dauer: () => 2, tick(t) { const a = glocke(t, .6, 1.2, 1.8), b = glocke(t - .6, .1, .5, .7); Z.plust = .06 + .75 * a; F.roll.z = b * .16 * sin(t * 2 * PI * 8); F.kr.z = -b * .4 * sin(t * 2 * PI * 8 + .7); Z.schwanzs = b * .3 * sin(t * 2 * PI * 8 + 1.4); Z.lid = b > .4 ? 1 : 0; } },
    /* Strecken: ein Flügel und der Schwanz zur selben Seite */
    strecken: { wenn: () => !nass, dauer: () => 3.4, los() { this.s = zz() < .5 ? -1 : 1; }, tick(t) { const a = glocke(t, .9, 2.2, 3), r = this.s > 0; Z[r ? "fr" : "fl"] = .8 * a; Z[r ? "sr" : "sl"] = -.5 * a; Z.schwanzs = this.s * .2 * a; Z.faecher = .08 + .6 * a; } },
    /* Flügel trocknen (Kormoran) */
    trocknen: { wenn: () => hat("trocknen"), dauer: () => zw(8, 13), tick(t) { const a = glocke(t, 1.2, this.d - 1.8, this.d - .4); pose("trocknen", a); Z.fl = Z.fr = .82 * a; Z.sl = Z.sr = a * (-.05 + .07 * sin(t * 2.1)); Z.faecher = .08 + .5 * a; } },
    balz: { wenn: () => hat("balz"), dauer: () => zw(4, 6), tick(t) { const a = glocke(t, .9, this.d - 1.3, this.d - .3); pose("balz", a); Z.faecher = .08 + (W.radschlag || .4) * a; if (nass) Z.kn = .05 * a * sin(t * 4); } },
    /* Rufen: einzelne Rufe mit offenem Schnabel, kein Beben wie beim Singvogel */
    rufen: { dauer: () => (W.ruf || 3) * .8 + 1, tick(t) { const n = W.ruf || 3, p = (t - .4) / .8, i = floor(p), u = p - i, a = p >= 0 && i < n ? auf(0, .15, u) * (1 - auf(.5, .75, u)) : 0, g = glocke(t, .4, this.d - .6, this.d - .1); Z.hals = .22 * g; Z.haube = g; Z.schnabel = (W.schnabelruf ?? .4) * a; Z.kehle = .5 * a; Z.kn = .10 * g; Z.halsv = .12 * a; } },
    /* Klappern (Weißstorch): Kopf auf den Rücken gelegt, Schnabel schlägt schnell auf und zu */
    klappern: { wenn: () => hat("klappern"), dauer: () => zw(4, 5.5), tick(t) { const a = glocke(t, .8, this.d - 1.2, this.d - .3); pose("klappern", a); F.schnabel.w = F.schnabel.z = .22 * a * (.5 + .5 * sin(t * 2 * PI * 9)); } },
    /* Spechte am Stamm: ruckweise hinauf, klopfen, trommeln */
    klettern: { wenn: () => stamm, dauer: () => zw(2, 4), los() { this.n = .2; }, tick(t) { if (t > this.n && t < this.d - .4) { this.n = t + zw(.35, .6); this.h = t; this.a = kletter; } if (this.h !== undefined) { const u = klemm((t - this.h) / .16); kletter = this.a + .55 * u; Z.halsv = u < 1 ? .2 : 0; } } },
    klopfen: { wenn: () => stamm, dauer: () => zw(2.4, 4), tick(t) { const a = glocke(t, .3, this.d - .6, this.d - .2), u = (t * 3.2) % 1; Z.halsv = a * (u < .35 ? .5 : -.35); Z.kn = -.12 * a; Z.hals = -.05 * a; } },
    trommeln: { wenn: () => stamm, dauer: () => 2.4, tick(t) { const a = glocke(t - .7, .06, .65, .75); F.halsv.w = F.halsv.z = -.3 * auf(.2, .6, t) * (1 - auf(1.6, 2, t)) + a * .35 * sin(t * 2 * PI * 17); } },
    /* Hinterteil wippt (Flussuferläufer), wesen.gewichte.wippen */
    wippen: { wenn: () => !nass, dauer: () => zw(2, 4), tick(t) { const a = glocke(t, .2, this.d - .6, this.d - .2), w = a * sin(t * 2 * PI * 1.9); Z.nick = -.09 * w; Z.duck = .06 * w; } },
    /* Seihen (Löffler, Säbelschnäbler): Schnabel im Wasser, Kopf schwenkt hin und her */
    seihen: { wenn: () => hat("picken"), dauer: () => zw(5, 8), tick(t) { const a = glocke(t, .9, this.d - 1.4, this.d - .4); pose("picken", a); Z.kd = a * .55 * sin(t * 2 * PI * .7); Z.schnabel = .1 * a; } },
    /* Rütteln (Turmfalke): steht flatternd in der Luft, Kopf still nach unten, Schwanz weit gefächert */
    ruetteln: { wenn: () => !!art.fluegel && !nass, dauer: () => 7, los() { flug = { t: 0, ph: 0, o: ort.slice(), d0: dreh, steht: true }; }, tick() { } },
    fliegen: { dauer: () => 60, los() { flug = { t: 0, ph: 0, o: ort.slice(), d0: dreh, h0: hoch }; }, tick() { } }
  };
  const VOR = Object.entries({ ...GEWICHTE[bau === "schwimmer" && !nass ? "land" : bau], ...(P.trocknen ? { trocknen: 2.2 } : {}), ...(P.balz ? { balz: .8 } : {}), ...(P.klappern ? { klappern: 1 } : {}), ...W.gewichte }).filter(([n, g]) => g > 0 && TATEN[n] && (!TATEN[n].wenn || TATEN[n].wenn()));
  dauerflug = VOR.length === 1 && VOR[0][0] === "fliegen";
  function starte(n) { if (!TATEN[n] || TATEN[n].wenn && !TATEN[n].wenn()) n = "schauen"; tat = Object.create(TATEN[n]); tat.name = n; tat.d = tat.dauer(); t0 = T; ruheform(); Z.lid = 0; fahrt = 0; if (n !== "tauchen") hoch = 0; tat.los?.(); letzte = n; }
  function waehle() { if (schlange.length) return starte(schlange.shift()); const l = VOR.filter(x => VOR.length < 2 || x[0] !== letzte || x[0] === "schauen"); let g = l.reduce((a, x) => a + x[1], 0) * zz(); for (const [n, w] of l) if ((g -= w) <= 0) return starte(n); starte("schauen"); }
  /* Flug: Runde um den Platz. Schlagzahl, Ausschlag und Gleitstrecken je Art. Die Beine liegen nach hinten oder im Bauchgefieder */
  const sp = art.fluegel ? art.fluegel.spann : 5, DAUER = max(3.4, 1.9 * Math.pow(sp, .5)), FF = flugfuss(art);
  const bahn = (u, f) => { const w = u * 2 * PI, R = sp * 3.4, x = sin(w) * R * (1 + .25 * sin(w * .5)), z = (1 - cos(w)) * R * .6, h = sp * .75 * (dauerflug ? 1 + .25 * sin(w * 2) : auf(0, .2, u) * (1 - auf(.82, 1, u))); return [f.o[0] + x * cos(f.d0) - z * sin(f.d0), h, f.o[1] - x * sin(f.d0) - z * cos(f.d0)]; };
  function fluegel(ph, gl) { const A = art.schlag, fr = W.schlag || 3, x = sin(ph), auf0 = max(0, cos(ph)); /* Abschlag gestreckt, Aufschlag leicht angezogen und die Spitzen hängen nach */ return { s: mi(A.hub + A.amp * x, W.vform ?? .10, gl), f: mi(1 - .20 * A.falte * auf0, 1, gl), v: mi(.16 * cos(ph), 0, gl), b: mi(-.55 * cos(ph) * klemm(A.amp / .7, .4, 1.2), .22, gl) }; }
  function schritt(dt) {
    /* Mauersegler: fliegt immer, landet nie */ if (dauerflug && !flug) starte("fliegen");
    T += dt; if (!tat || T - t0 > tat.d && !flug && !schritt1) { if (wahl.still && !schlange.length) starte("schauen"); else waehle(); }
    tat.dt = dt; tat.tick(T - t0); if (T > lidT) { if (T > lidT + .13) { if (tat.name !== "schlafen" && tat.name !== "blinzeln") Z.lid = 0; lidT = T + zw(2.5, 7); } else Z.lid = 1; }
    /* Haube: beim Umherschauen ab und zu, beim Landen und Rufen immer */ if (art.haube && !flug && tat.name !== "rufen") { if (T > haubeT) { Z.haube = Z.haube > .5 || tat.name !== "schauen" ? 0 : 1; haubeT = T + (Z.haube ? zw(1.4, 3) : zw(4, 9)); } } else haubeT = T + 4;
    H.flug = 0; H.schwirr = 0; H.biegung = 0;
    if (schritt1) { const p = schritt1; p.t += dt; const u = min(1, p.t / p.d), w = auf(0, 1, u), f = p.von[p.i], g = p.nach, e = sin(PI * u); ort = [mi(p.a[0], p.b[0], u), mi(p.a[1], p.b[1], u)]; fuss = p.von.map((x, i) => i !== p.i ? x : [mi(f[0], g[0], w), mi(f[1], g[1], w) + art.tarsus * .22 * e + .1 * e, mi(f[2], g[2], w), mi(f[3], g[3], w), .7 * e]); if (W.kopfruck) F.halsv.z = W.kopfruck * 1.4 * cos(PI * u); if (u >= 1) { fuss = p.von.map((x, i) => i === p.i ? g : x); schritt1 = null; } }
    if (nass && !flug) { ort = [ort[0] + cos(dreh) * fahrt * dt, ort[1] - sin(dreh) * fahrt * dt]; const pad = fahrt * .35, w = T * 2 * PI * 1.5; fuss = stand(ort[0], ort[1], dreh).map((f, i) => { const a = sin(w + i * PI) * pad, k = H.nick || 0; return [f[0] + cos(dreh) * a, f[1] + hoch - (k < -.4 ? -1.2 : 0), f[2] - sin(dreh) * a, dreh, max(0, cos(w + i * PI)) * pad]; }); }
    let hy = nass ? hoch + .03 * sin(T * 1.9) : 0;
    if (flug) { const f = flug; f.t += dt; const u = klemm(f.t / (f.steht ? 6.5 : DAUER)), p = f.steht ? [f.o[0], sp * .8 * auf(0, .2, u) * (1 - auf(.8, 1, u)), f.o[1]] : bahn(u, f), a1 = bahn(min(1, u + .004), f), a0 = bahn(max(0, u - .004), f), r = f.steht ? f.d0 : atan2(-(a1[2] - a0[2]), a1[0] - a0[0]), an = dauerflug ? 1 : auf(0, .035, u) * (1 - auf(.965, 1, u)), k = f.d === undefined ? 0 : klemm(wink(r - f.d) / dt, -6, 6); f.d = r; f.k = mi(f.k || 0, k, min(1, dt * 6)); ort = [p[0], p[2]]; dreh = f.d0 + wink(r - f.d0) * an; hy = p[1];
      const G0 = f.steht ? 0 : W.gleiten || 0, y = (f.t / (4 / ruhig)) % 1, gl = G0 ? auf(.96 - G0, 1.08 - G0, y) * (1 - auf(.94, 1, y)) * (dauerflug ? 1 : auf(.14, .22, u) * (1 - auf(.74, .82, u))) : 0; f.ph += dt * (f.steht ? max(6, W.schlag || 3) : W.schlag || 3) * 2 * PI * (1 - gl); const x = fluegel(f.ph, gl), lande = dauerflug ? 0 : auf(.86, .95, u) * (1 - auf(.985, 1, u)); Z.haube = auf(.85, .9, u);
      for (const n of ["fl", "fr"]) { F[n].w = F[n].z = x.f * an; F[n].t = 0; } for (const n of ["sl", "sr"]) { F[n].w = F[n].z = x.s * an; F[n].t = 0; } H.vl = H.vr = x.v * an; H.biegung = x.b * an; H.flug = an; H.phase = f.ph; Z.roll = klemm(-f.k * .5, -.7, .7) * an; Z.kd = klemm(f.k * .15, -.3, .3); Z.kn = f.steht ? -.5 * an : 0; Z.nick = .35 * lande + (f.steht ? .35 * an : 0); Z.schwanz = (W.flugschwanz || 0) * an + .4 * lande; Z.faecher = .08 + (W.flugfaecher ?? .3) * an + .5 * lande + (f.steht ? .5 * an : 0); hy += .035 * sp * (1 - gl) * -cos(f.ph) * art.schlag.amp * an;
      const ein = an * (1 - lande), M0 = q.mal(q.a(0, 1, 0, dreh), q.a(1, 0, 0, F.roll.w)); /* Ziel der Füße: vom Knie aus in Richtung flugbein, lange Beine gestreckt hinter den Schwanz */ const zx = FF.x, zy = FF.y; const st = stand(ort[0], ort[1], dreh); fuss = [0, 1].map(i => { const o = q.dreh(M0, [zx, 0, (i ? -1 : 1) * FF.z]); return [mi(st[i][0], ort[0] + o[0], ein), mi(st[i][1] + hy * (nass ? 1 : an), zy + hy + (nass ? 0 : boden(ort[0], ort[1])), ein), mi(st[i][2], ort[1] + o[2], ein), dreh, FF.ein * ein, FF.hebt * ein]; });
      if (u >= 1 && dauerflug) { f.t = 0; f.d = undefined; if (schlange.length) schlange = []; } else if (u >= 1) { ort = f.o.slice(); dreh = f.d0; fuss = stand(ort[0], ort[1], dreh); flug = null; ruheform(); H.vl = H.vr = 0; tat.d = T - t0 + .5; } }
    for (const k in F) H[k] = F[k].los(dt); const po = {}; for (const n in G) { const w = G[n].los(dt); if (w > .001) po[n] = klemm(w, 0, 1.05); } if (!nass && bau === "schwimmer" && P.land) { const w = Object.entries(po).reduce((a, [n, x]) => n === "land" ? a : a + x, 0); po.land = max(0, 1 - H.flug - min(1, w)); } if (stamm && P.sitz) po.sitz = 1 - H.flug; H.posen = po;
    for (const k of ["schnabel", "fl", "fr", "plust"]) H[k] = max(0, H[k]); H.lid = klemm(H.lid, 0, 1); H.faecher = klemm(H.faecher, 0, 1);
    H.dreh = dreh; H.x = ort[0]; H.z = ort[1]; H.y = hy + land; H.fuss = fuss; H.wasser = nass && !(flug && hy > .4) ? 1 : 0; H.zeit = T; H.kletter = kletter; H.atem = sin(T * 2 * PI * .7 * ruhig) * .6; H.wind = [sin(T * 1.3) * .010, 0, cos(T * 1.7) * .006]; H.bodenlos = !!flug;
  }
  return { weiter(dt) { dt = min(.1, dt); const n = max(1, Math.ceil(dt * 200)); for (let i = 0; i < n; i++) schritt(dt / n); return H; }, tu(n) { if (n === "singen") n = "rufen"; if (n === "ruhen") n = "schlafen"; if (n === "huepfen" || n === "laufen") n = nass ? "schwimmen" : stamm ? "klettern" : "schreiten"; if (flug || schritt1) schlange = [n]; else starte(n); }, get tat() { return tat && tat.name; }, dauerflug, get fliegt() { return !!flug; }, get stillstand() { return wahl.still; }, set stillstand(x) { wahl.still = x; }, H, taten: Object.keys(TATEN).filter(n => !TATEN[n].wenn || TATEN[n].wenn()) };
}
Vogel3D.leben = (saat, wahl) => wahl?.art?.gross ? leben(saat, wahl) : klein(saat, wahl);
Vogel3D.GROSS = GEWICHTE;
})();
