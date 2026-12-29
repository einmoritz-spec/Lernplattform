/* Zaunkönig, Verhalten: was der Vogel tut und wie.
   Vorlage sind Beschreibungen des lebenden Vogels: hüpft geduckt und schnell, knickst mehrmals rasch und wirft dabei den Schwanz hoch,
   blickt in Rucken (der Kopf steht still, während der Körper wippt), singt mit bebendem Körper, schwirrt niedrig und geradeaus.
   const L = Vogel3D.leben(saat); L.weiter(sekunden) liefert die Haltung; L.tu("singen") löst etwas aus. */
(() => {
"use strict";
const { v, q, auf, mi, klemm, haltung, schlag } = Vogel3D, { sin, cos, PI, exp, abs, min, max, floor, hypot, atan2 } = Math;
/* Feder mit Dämpfung: f Frequenz, d Dämpfung (1 = schwingt nicht nach) */
class Feder { constructor(w, f, d = 1) { this.w = this.z = w; this.t = 0; this.f = f; this.d = d; } los(dt) { const o = 2 * PI * this.f; this.t += (o * o * (this.z - this.w) - 2 * this.d * o * this.t) * dt; this.w += this.t * dt; return this.w; } }
const wink = a => atan2(sin(a), cos(a));
function leben(saat = 1, wahl = {}) {
  let s = saat * 7919 + 13; const zz = () => (s = s * 16807 % 2147483647) / 2147483647, zw = (a, b) => a + (b - a) * zz();
  const art = wahl.art || {}, W = art.wesen || {}; const boden = wahl.boden || (() => 0), raum = wahl.raum || { x: [-3.2, 3.2], z: [-.5, .5] };
  const H = haltung(), F = {}; const neu = (n, f, d, w = 0) => { F[n] = new Feder(w, f, d); };
  /* Kopf rasch und hart, Körper weicher, Schwanz federt nach */
  neu("kd", 9, .95); neu("kn", 9, .95); neu("kr", 7, .9); neu("hals", 6, .9); neu("halsv", 6, .9); neu("nick", 5.5, .8); neu("roll", 6, .8); neu("duck", 7, .72); neu("dreh", 7, 1); neu("schwanz", 7, .42); neu("schwanzs", 7, .5); neu("faecher", 6, .8, .10);
  neu("fl", 11, .9); neu("fr", 11, .9); neu("sl", 11, .9); neu("sr", 11, .9); neu("hang", 5, .8); neu("schnabel", 22, .9); neu("kehle", 12, .9); neu("plust", 2.2, .9, .10); neu("lid", 16, 1); neu("zittern", 8, 1);
  const Z = {}; for (const k in F) Object.defineProperty(Z, k, { get: () => F[k].z, set: w => { F[k].z = w; } });
  let wipp = 1, T = 0, tat = null, t0 = 0, naechste = 1.2, blick = 0, lidT = zw(1, 3), letzte = "", schlange = [], ruhe = false;
  /* Füße: Standpunkte in der Welt */
  const stand = (x, z, d) => [0, 1].map(i => { const o = q.dreh(q.a(0, 1, 0, d), [(i ? .28 : .56) - (art.haltung || 0) * .35, 0, (i ? -.56 : .56) * (art.RUMPF || [1, 1, 1])[2]]); const X = x + o[0], Zz = z + o[2]; return [X, boden(X, Zz), Zz, d, 0]; });
  let fuss = stand(0, 0, 0), ort = [0, 0], dreh = 0, sprung = null, flug = null;
  const ruck = (d, n, r = 0) => { Z.kd = d; Z.kn = n; Z.kr = r; };
  const umsehen = (w = 1) => { const a = zz(); ruck(a < .22 ? zw(-.25, .25) : (zz() < .5 ? -1 : 1) * zw(.35, 1.25) * w, zw(-.18, .30), zz() < .35 ? zw(-.38, .38) : 0); Z.hals = zw(-.05, .16); };
  const ruheform = () => { Z.nick = .02; Z.roll = 0; Z.duck = 0; Z.hals = 0; Z.halsv = 0; Z.fl = Z.fr = 0; Z.sl = Z.sr = 0; Z.hang = 0; Z.schnabel = 0; Z.kehle = 0; Z.zittern = 0; Z.plust = .10; Z.schwanz = .05; Z.schwanzs = 0; Z.faecher = .10; };
  /* Hüpfer: ducken, abstoßen mit beiden Füßen, flacher Bogen, landen, Schwanz wippt */
  function huepf(nx, nz, nd, hoch) { sprung = { t: 0, von: fuss.map(f => f.slice()), ort0: ort.slice(), dreh0: dreh, ort1: [nx, nz], dreh1: dreh + wink(nd - dreh), nach: stand(nx, nz, nd), hoch: hoch || zw(.8, 1.5), vor: .055, luft: zw(.125, .165) }; }
  function geh(nx, nz, nd, seite) { const n = stand(nx, nz, nd), nach = fuss.map((f, i) => i === seite ? [n[i][0] + .30 * cos(nd), n[i][1], n[i][2] - .30 * sin(nd), nd, 0] : f.slice()); sprung = { geh: true, t: 0, von: fuss.map(f => f.slice()), ort0: ort.slice(), dreh0: dreh, ort1: [nx, nz], dreh1: dreh + wink(nd - dreh), nach, hoch: 0, vor: 0, luft: .15 }; }
  function huepfziel() { for (let i = 0; i < 30; i++) { const w = i < 12 ? dreh + zw(-.7, .7) : zw(-PI, PI), l = zw(1.6, 3.4), x = ort[0] + cos(w) * l, z = ort[1] - sin(w) * l; if (x > raum.x[0] && x < raum.x[1] && z > raum.z[0] && z < raum.z[1]) return [x, z, w + zw(-.2, .2)]; } return [ort[0] * .3, 0, ort[0] > 0 ? PI : 0]; }
  const TATEN = {
    schauen: { dauer: () => zw(1.4, 3), los() { this.n = 0; }, tick(t) { if (t > this.n) { umsehen(); if (zz() < .3) Z.schwanz = zw(-.05, .35); if (zz() < .15) Z.roll = zw(-.05, .05); this.n = t + zw(.28, 1.0); } } },
    /* Knicksen: Körper taucht zwei- bis viermal, der Kopf bleibt fast stehen, der Schwanz schnellt hoch */
    knicksen: { dauer() { this.m = 2 + floor(zz() * 3); return .24 * this.m + .35; }, los() { umsehen(.6); }, tick(t) { const p = t / .24, i = floor(p), u = p - i; if (i < this.m) { const tief = u < .5 ? 1 : 0; Z.duck = .62 * tief; Z.nick = -.14 * tief; Z.hals = .40 * tief; Z.halsv = -.04 * tief; Z.schwanz = .10 + .55 * tief; if (this.k !== i) { this.k = i; F.schwanz.t += 5; if (zz() < .5) { Z.fl = Z.fr = .05; } } } else ruheform(); } },
    huepfen: { dauer() { this.m = 1 + floor(zz() * 4); return this.m * .34 + .3; }, los() { this.i = 0; }, tick(t) { if (this.i < this.m && t >= this.i * .33 && !sprung) { const [x, z, d] = huepfziel(); huepf(x, z, d); this.i++; Z.nick = -.08; Z.duck = .22; ruck(zw(-.2, .2), .02); Z.schwanz = .20; } if (this.i >= this.m && !sprung) { Z.duck = 0; Z.nick = 0; } } },
    /* Laufen: ein Fuß nach dem anderen, der Kopf nickt mit */
    laufen: { dauer() { return 3; }, los() { this.i = 0; this.fertig = false; const [x, z, d] = huepfziel(), l = hypot(x - ort[0], z - ort[1]); this.m = max(3, Math.round(l / .62)); this.ziel = [x, z, d]; this.ab = ort.slice(); this.w = dreh; this.r = atan2(-(z - ort[1]), x - ort[0]); }, tick() { if (this.i < this.m && !sprung) { const u = (this.i + 1) / this.m, d = this.w + wink(this.r - this.w) * auf(0, .5, u); geh(mi(this.ab[0], this.ziel[0], u), mi(this.ab[1], this.ziel[1], u), d, this.i % 2); this.i++; Z.halsv = this.i % 2 ? .16 : -.10; Z.hals = 0; Z.kd = 0; Z.kn = .02; } else if (this.i >= this.m && !sprung && !this.fertig) { Z.halsv = 0; Z.nick = .02; this.fertig = true; geh(ort[0], ort[1], dreh, this.i % 2); } } },
    /* Singen: aufrecht, Schnabel weit, Kehle bebt, Flügel hängen, eine Strophe dauert rund fünf Sekunden */
    singen: { dauer: () => W.ruf ? .75 * W.ruf + .9 : 6.6, los() { this.r = zz() < .5 ? -1 : 1; this.n = 0; ruck(this.r * zw(.05, .4), .10); }, tick(t) {
        /* Rufen statt Singen (Rabenvögel): einzelne raue Rufe, der ganze Vogel stößt sie mit dem Körper nach vorn heraus */
        if (W.ruf) { const p = (t - .3) / .75, i = floor(p), u = p - i, an = p >= 0 && i < W.ruf ? auf(0, .16, u) * (1 - auf(.46, .66, u)) : 0; Z.schnabel = .50 * an; Z.kehle = .75 * an; Z.nick = .06 - .20 * an; Z.hals = .06 + .10 * an; Z.halsv = .30 * an; Z.kn = .12 + .10 * an; Z.schwanz = .05 - .16 * an; Z.faecher = .10 + .22 * an; Z.hang = .25 * an; Z.plust = .10 + .16 * an; if (i >= W.ruf) ruheform(); return; }
        const an = auf(.35, .7, t) * (1 - auf(5.7, 6.0, t)); Z.nick = .02 + .24 * auf(0, .5, t) * (1 - auf(6, 6.4, t)); Z.hals = .30 * an; Z.hang = .55 * an; Z.schwanz = .10 + .38 * an; Z.plust = .10 + .10 * an;
        if (t > this.n) { ruck(this.r * zw(.05, .5), .20 + zw(-.05, .10), 0); if (zz() < .35) this.r *= -1; this.n = t + zw(.7, 1.6); }
        /* Einleitung mit einzelnen Tönen, Triller, Zwischenteil, schneller Schlusstriller */
        const f = t < 1.5 ? 5.5 : t < 2.9 ? 15 : t < 3.9 ? 7 : t < 5.2 ? 19 : 6, tief = t < 1.5 ? .75 : t < 2.9 ? .42 : t < 3.9 ? .7 : .36; this.ph = (this.ph || 0) + f * this.dt; const w = .5 - .5 * cos(this.ph * 2 * PI); Z.schnabel = an * (.62 - tief * .55 * (1 - w)); Z.kehle = an * (.45 + .45 * w); Z.zittern = an * (f > 10 ? 1 : .35); if (an > .3) { F.schwanz.t += sin(t * 2 * PI * f) * (f > 10 ? .55 : .3); F.duck.t += sin(t * 2 * PI * f) * .10; F.hang.t += sin(t * 2 * PI * 11) * .16; }
        if (t > 6) ruheform(); } },
    /* Stochern: vorbeugen, in Ritzen spähen, rasch zupicken */
    picken: { dauer: () => 2.7, los() { this.n = .25; this.s = zz() < .5 ? -1 : 1; this.k = 0; }, tick(t) { const an = auf(0, .18, t) * (1 - auf(2.3, 2.5, t)); Z.nick = -.62 * an; Z.duck = .48 * an; Z.schwanz = mi(.05, -.18, an); Z.halsv = .10 * an; if (t < 2.3) { if (t > this.n) { this.k++; if (this.k % 3) { this.p = t; ruck(this.s * zw(0, .22), -1.02, 0); Z.hals = -.34; Z.halsv = .30; Z.schnabel = .22; this.n = t + .11; this.auf = true; } else { ruck(this.s * zw(.3, .8), -.30, zw(-.4, .4)); Z.hals = .02; this.n = t + zw(.25, .5); if (zz() < .4) this.s *= -1; } } else if (this.auf && t > this.p + .07) { this.auf = false; Z.kn = -.72; Z.hals = -.10; Z.schnabel = 0; } } else ruheform(); } },
    /* Putzen: Brust, dann unter dem gelüfteten Flügel */
    putzen: { dauer: () => 4.6, los() { this.s = zz() < .5 ? -1 : 1; this.n = 0; }, tick(t) { const s = this.s, a = auf(.1, .35, t) * (1 - auf(1.5, 1.7, t)), b = auf(1.7, 2.0, t) * (1 - auf(4.0, 4.25, t)); Z.plust = .10 + .42 * (a + b); const k = sin(t * 2 * PI * 5.5);
        if (a > .02) { ruck(s * .55 * a, -1.15 * a + .10 * k * a, s * .25 * a); Z.hals = -.12 * a; Z.halsv = -.16 * a; Z.schnabel = .10 * a * (.5 + .5 * k); } if (b > .02) { ruck(s * (-2.02) * b + .10 * k * b, -.62 * b + .06 * k * b, s * .30 * b); Z.hals = -.10 * b; Z.halsv = -.20 * b; Z.roll = s * -.10 * b; Z[s > 0 ? "fr" : "fl"] = .30 * b; Z[s > 0 ? "sr" : "sl"] = .30 * b; Z.schnabel = .10 * b * (.5 + .5 * k); Z.faecher = .10 + .25 * b; } if (t > 4.2) ruheform(); } },
    /* Schütteln: aufplustern, dann rasch um die Längsachse */
    schuetteln: { dauer: () => 1.7, los() { }, tick(t) { const a = auf(0, .45, t) * (1 - auf(1.0, 1.5, t)), b = auf(.45, .55, t) * (1 - auf(.95, 1.1, t)); Z.plust = .10 + .85 * a; Z.duck = .16 * a; F.roll.z = b * .34 * sin(t * 2 * PI * 13); F.kr.z = -b * .55 * sin(t * 2 * PI * 13 + .7); F.schwanzs.z = b * .4 * sin(t * 2 * PI * 13 + 1.4); Z.faecher = .10 + .5 * b; Z.fl = Z.fr = .16 * b; Z.lid = b > .5 ? 1 : 0; if (t > 1.45) ruheform(); } },
    /* Strecken: Flügel und Schwanz zur selben Seite */
    strecken: { dauer: () => 2.6, los() { this.s = zz() < .5 ? -1 : 1; }, tick(t) { const a = auf(.1, .7, t) * (1 - auf(1.9, 2.3, t)), r = this.s > 0; Z[r ? "fr" : "fl"] = .95 * a; Z[r ? "sr" : "sl"] = -.42 * a; Z.roll = this.s * -.08 * a; Z.faecher = .10 + .9 * a; Z.schwanzs = this.s * .30 * a; Z.schwanz = -.35 * a; Z.duck = .1 * a; ruck(-this.s * .3 * a, .1 * a); if (t > 2.3) ruheform(); } },
    /* Drohen und Erregung: Flügel zucken, zerr-Ruf, heftige Knickse */
    warnen: { dauer: () => 2.4, los() { this.n = 0; }, tick(t) { const u = (t * 5) % 1, an = t < 2.0 ? 1 : 0; Z.schnabel = an * (.18 + .12 * sin(t * 2 * PI * 17)); Z.kehle = .3 * an; Z.duck = an * (u < .5 ? .42 : 0); Z.hals = an * (u < .5 ? .30 : .05); Z.schwanz = .35 + (u < .5 ? .45 : 0); Z.fl = Z.fr = an * (u < .4 ? .20 : 0); Z.hang = .4 * an; if (t > this.n) { umsehen(.8); this.n = t + zw(.3, .6); } if (!an) ruheform(); } },
    /* Ruhen: kugelrund, Lider schwer */
    ruhen: { dauer: () => 6, los() { this.n = 1; }, tick(t) { const a = auf(0, 1, t) * (1 - auf(5.3, 5.7, t)); Z.plust = .10 + .62 * a; Z.duck = .62 * a; Z.hals = -.26 * a; Z.halsv = -.12 * a; Z.schwanz = mi(.05, -.55, a); Z.nick = .05 * a; if (a > .9) { if (t > this.n) { Z.lid = Z.lid > .5 ? zw(0, .3) : 1; this.n = t + (Z.lid > .5 ? zw(.5, 1.5) : zw(.3, .8)); if (zz() < .3) ruck(zw(-.4, .4), .02); } } if (t > 5.4) { ruheform(); Z.lid = 0; } } },
    /* Schwirrflug: niedrig, gerade, rasend schnelle Flügel. Eine Runde und zurück auf den Sitzplatz */
    fliegen: { dauer: () => 9, los() { flug = { t: 0, ph: 0, d0: dreh, o: ort.slice() }; }, tick() { } }
  };
  const VOR = Object.entries({ schauen: 5, knicksen: .6, huepfen: W.gang === "laufen" ? .8 : 4, laufen: W.gang === "laufen" ? 3.6 : 0, picken: 2.2, singen: 1.4, putzen: 1, schuetteln: .7, strecken: .6, warnen: .3, ...W.gewichte }).filter(x => x[1] > 0);
  function starte(n, seite) { tat = Object.create(TATEN[n]); tat.name = n; tat.d = tat.dauer(); t0 = T; ruheform(); Z.lid = 0; tat.los(); if (seite) tat.s = seite; letzte = n; }
  function waehle() { if (schlange.length) return starte(schlange.shift()); let l = VOR.filter(x => x[0] !== letzte || x[0] === "schauen"), g = l.reduce((a, x) => a + x[1], 0) * zz(); for (const [n, w] of l) if ((g -= w) <= 0) return starte(n); }
  /* Flugbahn: Schleife um den Sitzplatz, Länge in cm */
  const DAUER = 3.4; function bahn(u, f) { const a = f.d0, R = 34, w = u * 2 * PI, x = sin(w) * R * (1 + .25 * sin(w * .5)), z = (1 - cos(w)) * R * .62; const h = 7.5 * auf(0, .16, u) * (1 - auf(.86, 1, u)) + 1.6 * sin(w * 2) * auf(.1, .3, u) * (1 - auf(.7, .9, u)); return [f.o[0] + x * cos(a) - z * sin(a), h, f.o[1] - x * sin(a) - z * cos(a)]; }
  function schritt(dt) {
    T += dt; const t = T - t0;
    if (!tat || (t > tat.d && !flug && !sprung)) { if (wahl.still && !schlange.length) { if (!tat || tat.name !== "schauen" || t > tat.d) starte("schauen"); } else waehle(); }
    tat.dt = dt; tat.tick(T - t0);
    if (T > lidT) { if (T > lidT + .085) { if (tat.name !== "ruhen") Z.lid = 0; lidT = T + zw(1.8, 5); } else Z.lid = 1; }
    let hoch = 0; H.schwirr = 0; H.flug = 0;
    if (sprung) { const p = sprung; p.t += dt; const a = p.vor; if (p.geh) { const u = min(1, p.t / p.luft); ort = [mi(p.ort0[0], p.ort1[0], u), mi(p.ort0[1], p.ort1[1], u)]; F.dreh.w = F.dreh.z = dreh = mi(p.dreh0, p.dreh1, u); fuss = p.von.map((f, i) => { const g = p.nach[i], w = auf(0, 1, u), e = sin(PI * u) * (hypot(g[0] - f[0], g[2] - f[2]) > .02 ? 1 : 0); return [mi(f[0], g[0], w), mi(f[1], g[1], w) + .42 * e, mi(f[2], g[2], w), mi(f[3], g[3], w), e * .5]; }); if (u >= 1) { fuss = p.nach; dreh = wink(p.dreh1); F.dreh.w = F.dreh.z = dreh; sprung = null; } } else if (p.t < a) { Z.duck = .60; Z.schwanz = -.05; } else { const u = min(1, (p.t - a) / p.luft); if (!p.ab) { p.ab = true; Z.duck = -.12; F.duck.t = -9; } hoch = 4 * p.hoch * u * (1 - u); ort = [mi(p.ort0[0], p.ort1[0], u), mi(p.ort0[1], p.ort1[1], u)]; F.dreh.w = F.dreh.z = dreh = mi(p.dreh0, p.dreh1, auf(0, 1, u));
        const e = auf(0, .3, u) * (1 - auf(.55, .95, u)); fuss = p.von.map((f, i) => { const g = p.nach[i], w = auf(.02 + i * .05, .95 + i * .05, u); return [mi(f[0], g[0], w), mi(f[1], g[1], w) + hoch * .92 + .25 * e, mi(f[2], g[2], w), dreh, e * .55]; });
        if (u >= 1) { fuss = p.nach; dreh = wink(p.dreh1); F.dreh.w = F.dreh.z = dreh; sprung = null; hoch = 0; F.duck.t += 7; F.schwanz.t += 7; Z.schwanz = .25; Z.duck = .10; } } }
    if (flug) { const f = flug; f.t += dt; const u = min(1, f.t / DAUER); if (f.t < .12) { Z.duck = .75; Z.schwanz = -.3; Z.nick = -.05; H.fuss = fuss; } else { const uu = (f.t - .12) / (DAUER - .12), w = min(1, uu); const p = bahn(w, f), p2 = bahn(min(1, w + .006), f), p0 = bahn(max(0, w - .006), f), d = [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]], v0 = hypot(d[0], d[2]); const richt = v0 > .02 ? atan2(-d[2], d[0]) : f.d0; const k = auf(0, .05, w) * (1 - auf(.95, 1, w));
        const zielD = f.dv === undefined ? richt : f.dv + wink(richt - f.dv); const kurve = klemm(wink(zielD - (f.dv ?? zielD)) / dt, -9, 9); f.dv = zielD; f.k = mi(f.k || 0, kurve, min(1, dt * 9)); dreh = f.d0 + wink(zielD - f.d0) * k; F.dreh.w = F.dreh.z = dreh; ort = [p[0], p[2]]; hoch = p[1]; f.ph += dt * (W.schlag || 15) * 2 * PI; const an = auf(0, .02, w) * (1 - auf(.975, 1, w));
        Z.duck = .1 * an; Z.nick = -.12 * an + .75 * auf(.90, .955, w) * (1 - auf(.985, 1, w)); Z.roll = klemm(-f.k * .11, -.6, .6) * an; F.nick.w = mi(F.nick.w, F.nick.z, min(1, dt * 14)); ruck(klemm(f.k * .05, -.3, .3), .02); Z.hals = -.08; Z.halsv = .1 * an; Z.schwanz = mi(.05, W.flugschwanz ?? -.52, an) + .5 * auf(.90, .96, w) * (1 - auf(.99, 1, w)); Z.faecher = mi(.10, .28, an) + .6 * auf(.88, .95, w) * (1 - auf(.99, 1, w));
        const s2 = schlag(f.ph, H);
        /* Langsame Flieger: scharfe Flügel statt Schwirren, dazwischen Gleitstrecken mit offenen, leicht gehobenen Schwingen */
        if (W.gleiten) { const g = min(1, 1.4 * auf(.5 - W.gleiten * .5, .62 - W.gleiten * .5, (f.t * .8) % 1) * (1 - auf(.88, 1, (f.t * .8) % 1))) * auf(.15, .25, w) * (1 - auf(.72, .82, w)); s2.fl = s2.fr = mi(s2.fl, .96, g); s2.sl = s2.sr = mi(s2.sl, .14, g); s2.vl = s2.vr = mi(s2.vl, 0, g); } Object.assign(H, s2); for (const n of ["fl", "fr", "sl", "sr"]) { F[n].w = F[n].z = s2[n] * an; F[n].t = 0; } H.schwirr = an > .5 && (W.schlag || 15) >= 10 ? 1 : 0; H.flug = an; H.phase = f.ph; const ein = auf(.02, .07, w) * (1 - auf(.90, .97, w)); const M0 = q.a(0, 1, 0, dreh); fuss = [0, 1].map(i => { const o = q.dreh(M0, [mi(i ? .28 : .56, W.gleiten ? -1.5 : -.55, ein), 0, (i ? -1 : 1) * mi(.56, .42, ein)]); const X = ort[0] + o[0], Zz = ort[1] + o[2]; return [X, (abs(ort[0] - f.o[0]) + abs(ort[1] - f.o[1]) < 4 ? boden(X, Zz) * (1 - ein) : 0) + hoch + ein * (W.gleiten ? 1.75 : .95), Zz, dreh, .75 * ein + .1 * an]; });
        if (w >= 1) { ort = f.o.slice(); dreh = f.d0; F.dreh.w = F.dreh.z = dreh; fuss = stand(ort[0], ort[1], dreh); flug = null; hoch = 0; H.schwirr = 0; Z.fl = Z.fr = Z.sl = Z.sr = 0; H.vl = H.vr = 0; ruheform(); F.duck.t = 9; F.schwanz.t = 9; tat.d = T - t0 + .3; } } }
    if (W.wippen && !flug) { wipp -= dt; if (wipp < 0) { F.schwanz.t += 9 * W.wippen; wipp = zz() < .75 ? .24 : zw(.6, 2.2); } }
    for (const k in F) H[k] = F[k].los(dt);
    if (!flug) { if (W.schwanz !== undefined) H.schwanz = .05 + (H.schwanz - .05) * W.schwanz; if (W.hang !== undefined) H.hang *= W.hang; }
    H.lid = klemm(H.lid, 0, 1); H.schnabel = max(0, H.schnabel); H.fl = max(0, H.fl); H.fr = max(0, H.fr); H.plust = max(0, H.plust); H.faecher = klemm(H.faecher, 0, 1);
    H.dreh = dreh; H.x = ort[0]; H.z = ort[1]; H.y = hoch + (H.flug > .5 ? .06 * min(4, 15 / (W.schlag || 15)) * sin((H.phase || 0) + 1) : 0); H.fuss = fuss; H.zeit = T; if (W.zittern && !flug) { const u = (T + 1) % 3.4; H.schwanz += W.zittern * .11 * sin(T * 2 * PI * 9) * auf(0, .1, u) * (1 - auf(.55, 1.0, u)); } H.atem = sin(T * 2 * PI * 1.7) * .9; H.wind = [sin(T * 1.3) * .012 + sin(T * 3.1) * .006, 0, cos(T * 1.7) * .008]; if (flug && H.schwirr) H.wind = [0, 0, 0];
    if (hoch && flug) H.bodenlos = true; else H.bodenlos = false;
  }
  return { weiter(dt) { dt = min(.1, dt); const n = max(1, Math.ceil(dt / (1 / 240))); for (let i = 0; i < n; i++) schritt(dt / n); return H; }, tu(n, seite) { if (flug || sprung) schlange = [n]; else starte(n, seite); }, get tat() { return tat && tat.name; }, get fliegt() { return !!flug; }, get stillstand() { return wahl.still; }, set stillstand(x) { wahl.still = x; }, H, taten: Object.keys(TATEN) };
}
Vogel3D.leben = leben;
})();
