/* Säugetiere in 3D, Teil 3: Verhalten. Vorlage ist der Waschbär: watschelnder Sohlengang mit rundem Rücken und hohem Hinterteil,
   Hände, die blind im Wasser tasten, während der Kopf woanders hinschaut, Männchen machen, Waschen auf den Hinterkeulen.
   const L = Saeuger3D.leben(saat, { art, geruest }); L.weiter(sekunden) liefert die Haltung; L.tu("tasten") löst etwas aus. */
(() => {
"use strict";
const { v, q, auf, mi, klemm, haltung } = Saeuger3D, { sin, cos, PI, exp, abs, min, max, floor, hypot, atan2, asin, sign } = Math;
/* Feder mit Dämpfung: f Frequenz, d Dämpfung (1 = schwingt nicht nach) */
class Feder { constructor(w, f, d = 1) { this.w = this.z = w; this.t = 0; this.f = f; this.d = d; } los(dt) { const o = 2 * PI * this.f; this.t += (o * o * (this.z - this.w) - 2 * this.d * o * this.t) * dt; this.w += this.t * dt; return this.w; } fest(w) { this.w = this.z = w; this.t = 0; } }
const wink = a => atan2(sin(a), cos(a)), W2 = 2 * PI;
/* Drehung zurück in gier, nick, roll */
const winkel = r => { const X = q.dreh(r, [1, 0, 0]), Y = q.dreh(r, [0, 1, 0]), Z = q.dreh(r, [0, 0, 1]); return [atan2(-X[2], X[0]), asin(klemm(X[1], -1, 1)), atan2(-Z[1], Y[1])]; };
/* Körperformen. vor: Becken gegenüber dem Stand verschoben, fuss: Hinterballen verschoben [vor, nach außen], schw: Steigung der fünf Schwanzglieder in der Welt */
const FORM = {
  vier: { y: -.3, vor: 1.3, nick: .15, lende: -.26, brust: .15, hals: .16, kn: -.08, fuss: [0, 0], schw: [-.62, -.62, -.50, -.30, -.06] },
  gang: { y: -1.0, vor: 1.1, nick: .18, lende: -.33, brust: .12, hals: -.02, kn: -.20, fuss: [0, 0], schw: [-.55, -.52, -.40, -.20, .02] },
  sitz: { y: -10.6, vor: -3.6, nick: 1.12, lende: -.20, brust: -.26, hals: .22, kn: -.10, fuss: [3, 1.8], schw: [-.12, -.04, 0, 0, .02], hand: [3.4, 10.2, 2.4, 0, -2.1, .45, .30] },
  stuetz: { y: -11.2, vor: -3, nick: .62, lende: -.26, brust: -.22, hals: .05, kn: -.10, fuss: [2.5, 1.4], schw: [-.12, -.04, 0, 0, .02], vorn: -4 },
  hoch: { y: 1.4, vor: -.6, nick: 1.14, lende: .06, brust: .02, hals: .20, kn: .02, fuss: [3.4, .5], schw: [-1.0, -.85, -.55, -.25, -.05], hand: [1.6, 10.4, 2.6, 0, -2.75, .25, .30] },
  hocke: { y: -3.0, vor: 1.4, nick: .02, lende: -.29, brust: .02, hals: .20, kn: .02, fuss: [1, .8], schw: [-.45, -.45, -.35, -.2, -.02] },
  liegen: { y: -12.6, vor: 0, nick: .10, lende: -.20, brust: .02, hals: -.36, kn: -.10, fuss: [3.5, 1.8], schw: [-.2, -.08, 0, 0, 0], vorn: -1.5 }
};
function leben(saat = 1, wahl = {}) {
  let s = saat * 7919 + 13; const zz = () => (s = s * 16807 % 2147483647) / 2147483647, zw = (a, b) => a + (b - a) * zz(), seite = () => zz() < .5 ? -1 : 1;
  const art = wahl.art || {}, G = wahl.geruest || Saeuger3D.geruest(art.gelenke), boden = wahl.boden || (() => 0), raum = wahl.raum || { x: [-60, 60], z: [-18, 18] }, wasser = wahl.wasser;
  const H = haltung(), F = {}, neu = (n, f, d, w = 0) => { F[n] = new Feder(w, f, d); };
  /* schwer und weich: Becken langsam, nach vorn und hinten immer später und lockerer */
  neu("y", 1.5, .82); neu("vor", 1.35, .9); neu("seit", 1.2, .9); neu("nick", 1.35, .85); neu("roll", 1.7, .75); neu("gier", 1.7, .8);
  for (const [n, f, d] of [["lende", 1.7, .78], ["brust", 2.0, .74], ["hals", 2.5, .78]]) for (const a of "ndr") neu(n + a, f, d);
  neu("kd", 2.3, .84); neu("kn", 2.2, .82); neu("kr", 2.3, .75); neu("kv", 2.5, .85); neu("maul", 7, .9); neu("nase", 11, .7); neu("lid", 13, 1); neu("bx", 9, .9); neu("by", 9, .9); neu("straub", 4, .9); neu("gang", 1.6, 1);
  for (const i of [0, 1]) { neu("ol" + i, 6.5, .55, .05); neu("od" + i, 5.5, .6); }
  const Z = {}; for (const k in F) Object.defineProperty(Z, k, { get: () => F[k].z, set: w => { F[k].z = w; } });
  /* Schwanz als Kette: jedes Glied folgt dem davor, mit Verzug. e Steigung, r Richtung in der Welt */
  const SG = [0, 1, 2, 3, 4].map(i => { const a = art.gelenke.schwanz[i], b = art.gelenke.schwanz[i + 1] || [a[0] * 2 - art.gelenke.schwanz[i - 1][0], a[1], 0], l = hypot(b[0] - a[0], b[1] - a[1]); return { l, a: atan2(b[1] - a[1], a[0] - b[0]), e: new Feder(FORM.vier.schw[i], 2.6 - i * .28, .62), r: new Feder(0, 2.5 - i * .26, .52), w: 0 }; });
  let T = 0, tat = null, t0 = 0, form = "vier", schlange = [], gang = null, spaet = [], letzte = "", ort = [0, 0], dreh = 0, lidT = zw(1, 3), ohrT = zw(.5, 2), atemP = 0, puste = 0, wedel = 0; const welle = { k: 0, b: 0, l: 0, r: 0, s: 0, o: 0 }, wz = { k: 0, b: 0, l: 0, r: 0, s: 0, o: 0 };
  const vorw = (d = dreh) => [cos(d), -sin(d)];
  /* ---------- Pfoten: Standpunkt in der Welt, dazu zwei Griffe (an Brust oder Kopf), weich eingeblendet ---------- */
  const PF = [0, 1, 2, 3].map(i => { const griff = () => ({ w: new Feder(0, 1.9, 1), s: [0, 0, 0, 0, 0, 0, 0].map(() => new Feder(0, 4.5, .85)) }); const p = G.stand(i); p[1] = boden(p[0], p[2]); return { p, g: 0, n: 0, k: 0, tritt: null, brust: griff(), kopf: griff(), zus: [0, 0, 0, 0, 0, 0, 0].map(() => new Feder(0, 5, .85)), dz: [0, 0, 0, 0, 0, 0, 0], rest: [0, 0, 0, 0, 0, 0, 0] }; });
  /* schnelle Handarbeit klingt aus, statt abzubrechen */ const still = i => { const P = PF[i]; if (max(P.brust.w.w, P.kopf.w.w) < .0015 && !P.tritt) { const [c, d] = vorw(), x = P.zus[0].w + P.dz[0], y = P.zus[2].w + P.dz[2]; P.p = [P.p[0] + c * x - d * y, P.p[1], P.p[2] + d * x + c * y]; P.dz[0] = P.dz[2] = 0; P.zus[0].fest(0); P.zus[2].fest(0); } P.dz.forEach((x, j) => { P.rest[j] += x; P.dz[j] = 0; }); };
  const frei = i => max(PF[i].brust.w.w, PF[i].kopf.w.w);
  function platz(i, pos = [ort[0], ort[1], dreh], f = FORM[form]) { const S = i % 2 ? -1 : 1, o = i > 1 ? f.fuss : [f.vorn || 0, 0], p = G.stand(i, pos[0], pos[1], pos[2]), [c, d] = vorw(pos[2]); p[0] += c * o[0] - d * o[1] * S; p[2] += d * o[0] + c * o[1] * S; p[1] = boden(p[0], p[2]); return p; }
  function tritt(i, nach, g, dauer = .32, hoch = 2) { const P = PF[i]; if (frei(i) > .97) { P.p = nach; P.g = g; P.n = P.k = 0; P.tritt = null; return; } P.tritt = { t: 0, von: P.p.slice(), g0: P.g, n0: P.n, k0: P.k, nach, g1: P.g + wink(g - P.g), dauer, hoch }; }
  function fass(i, an, z, f = 1.9) { const g = PF[i][an], S = i % 2 ? -1 : 1; z = z.map((x, j) => j === 2 || j === 3 || j === 5 ? x * S : x); g.w.f = f; g.w.z = 1; g.s.forEach((x, j) => { if (g.w.w < .02) x.fest(z[j]); else x.z = z[j]; }); }
  function lass(i, an, f = 1.9) { const g = PF[i][an]; g.w.f = f; g.w.z = 0; }
  const haende = (an, z, f) => { fass(0, an, z, f); fass(1, an, z, f); };
  const nachher = (t, tu) => spaet.push([T + t, tu]);
  /* Füße einer Form an ihren Platz setzen, einer nach dem anderen */
  function fuesse(warten = .06, dauer = .30) { let n = 0; for (const i of [2, 3, 0, 1]) { const z = platz(i), P = PF[i]; if (i < 2 && FORM[form].hand) continue; if (hypot(z[0] - P.p[0], z[2] - P.p[2]) + abs(z[1] - P.p[1]) < .4 && abs(wink(dreh - P.g)) < .05 && !P.tritt) continue; if (frei(i) > .97) { tritt(i, z, dreh); continue; } nachher(warten + n++ * dauer * .8, () => tritt(i, platz(i), dreh, dauer, i > 1 ? 1.5 : 1.9)); } return n; }
  function nimm(n, tempo = 1) {
    const f = FORM[n], lag = form === "liegen" && n !== form; form = n; Z.y = f.y; Z.vor = f.vor; Z.nick = f.nick; Z.lenden = f.lende; Z.brustn = f.brust; Z.halsn = f.hals; Z.kn = f.kn; Z.kv = 0; Z.seit = Z.roll = Z.gier = 0; for (const k of ["lende", "brust", "hals"]) Z[k + "d"] = Z[k + "r"] = 0;
    F.y.f = 1.5 * tempo; F.vor.f = 1.35 * tempo; F.nick.f = 1.35 * tempo; F.lenden.f = 1.7 * tempo; F.brustn.f = 2 * tempo;
    for (const i of [0, 1, 2, 3]) { lass(i, "kopf"); if (i > 1 || !f.hand) lass(i, "brust"); PF[i].zus.forEach(x => { x.z = 0; }); still(i); } /* aus dem Liegen hebt sich erst der Körper, dann lösen sich die Hände */ if (f.hand) { if (lag) nachher(.2, () => { if (PF[0].kopf.w.z + PF[0].brust.w.z === 0) haende("brust", f.hand); }); else haende("brust", f.hand); }
    Z.maul = Z.nase = Z.kr = Z.straub = Z.by = 0; 
  }
  /* ---------- Blick: der Kopf springt zum Ziel und hält, die Augen eilen voraus, der Rumpf zieht träge nach ---------- */
  const schau = (d, n, r = 0) => { Z.kd = d; Z.kn = n; Z.kr = r; };
  const umsehen = (w = 1, n = FORM[form].kn) => { const a = zz(); schau(a < .25 ? zw(-.2, .2) : seite() * zw(.3, 1.05) * w, n + zw(-.12, .20), zz() < .3 ? zw(-.28, .28) : 0); if (zz() < .5) { const o = floor(zz() * 2); Z["od" + o] = zw(-.35, .45); } };
  const ohren = (l, d = 0) => { Z.ol0 = Z.ol1 = l; Z.od0 = Z.od1 = d; };
  const schnueffel = (t, st) => { Z.nase = st * (sin(t * W2 * 5.2) * .8 + sin(t * W2 * 1.1) * .2); };
  /* ---------- Gehen: Weg vorab, Tritte unterwegs. Jeder Fuß landet dort, wo der Körper zur Mitte des nächsten Standes sein wird ---------- */
  const TAKT = .76, SCHWUNG = .36, VERSATZ = [.19, .69, 0, .5], TEMPO = 25;
  function plane(zx, zzz, zd) {
    let x = ort[0], z = ort[1], d = dreh, V = 0, om = 0, ende = 0; const dt = 1 / 60, w = [[x, z, d]];
    for (let i = 0; i < 900; i++) { const l = hypot(zx - x, zzz - z), r = wink(atan2(-(zzz - z), zx - x) - d); if (!ende && (l < .8 || l < 6 && abs(r) > 1.1)) ende = 1; const ziel = ende ? (zd === undefined ? 0 : wink(zd - d)) : r, oz = klemm(ziel * 2.6, -1.5, 1.5); om += klemm(oz - om, -5 * dt, 5 * dt); const vz = ende ? 0 : TEMPO * max(.12, cos(r)) * min(1, .12 + l / 11); V += klemm(vz - V, -60 * dt, 38 * dt); d += om * dt; x += cos(d) * V * dt; z -= sin(d) * V * dt; w.push([x, z, d]); if (ende && V < .3 && abs(om) < .03 && abs(ziel) < .03) break; }
    const n = w.length - 1, k = [zx - x, zzz - z, zd === undefined ? 0 : wink(zd - d)]; return w.map((p, i) => { const e = auf(0, n, i); return p.map((a, j) => a + k[j] * e); });
  }
  const wegort = t => { const g = gang; if (g.halt !== undefined && t > g.halt) { const x = min(1, (t - g.halt) / .6); t = g.halt + .6 * (x - x * x / 2); } const u = klemm(t * 60, 0, g.weg.length - 1), i = min(g.weg.length - 2, floor(u)); return g.weg[i].map((a, j) => mi(a, g.weg[i + 1][j], u - i)); };
  function laufe(dt) {
    const g = gang; g.t += dt; if (g.t < 0) return; const p = wegort(g.t), p2 = wegort(g.t + .02); g.v = hypot(p2[0] - p[0], p2[1] - p[1]) / .02; g.om = (p2[2] - p[2]) / .02; ort = [p[0], p[1]]; dreh = p[2]; g.ph += dt / TAKT; let ruht = true;
    for (let i = 0; i < 4; i++) { const u = ((g.ph - VERSATZ[i]) % 1 + 1) % 1, an = u < SCHWUNG && g.ph >= VERSATZ[i], P = PF[i]; if (an && !g.an[i]) { const z = wegort(g.t + TAKT * (SCHWUNG + (1 - SCHWUNG) / 2)), e = wegort(1e3), nah = hypot(z[0] - e[0], z[1] - e[1]) < .5, n = platz(i, z); if (!nah) { const S = i % 2 ? -1 : 1, [c, d] = vorw(z[2]); n[0] += d * .8 * S; n[2] -= c * .8 * S; n[1] = boden(n[0], n[2]); } const w = hypot(n[0] - P.p[0], n[2] - P.p[2]); if (w > .35 || abs(wink(z[2] - P.g)) > .05) tritt(i, n, z[2], TAKT * SCHWUNG, (i > 1 ? 1.5 : 1.9) + min(1, w * .08)); } g.an[i] = an; if (P.tritt) ruht = false; else { const e = platz(i, wegort(1e3)); if (hypot(e[0] - P.p[0], e[2] - P.p[2]) > .5) ruht = false; } }
    const e = wegort(1e3); if (ruht && hypot(e[0] - p[0], e[1] - p[1]) < .1 && abs(e[2] - p[2]) < .02) gang = null;
  }
  function wegziel() { const l0 = []; for (let i = 0; i < 24; i++) { const w = dreh + (i < 12 ? zw(-1.0, 1.0) : zw(-PI, PI)), l = zw(26, 58), x = ort[0] + cos(w) * l, z = ort[1] - sin(w) * l; if (x < raum.x[0] || x > raum.x[1] || z < raum.z[0] || z > raum.z[1]) continue; /* lieber quer zum Betrachter ankommen als von hinten */ const g = abs(cos(w)) + (sin(w) < 0 ? .5 : -.6) + zw(0, .8) - .25 * abs(wink(w - dreh)); l0.push([x, z, undefined, g]); }
    /* der Bogen dorthin soll im Raum bleiben */ l0.sort((a, b) => b[3] - a[3]); const aus = b => plane(b[0], b[1]).reduce((m, p) => max(m, raum.x[0] - p[0], p[0] - raum.x[1], raum.z[0] - p[1], p[1] - raum.z[1]), -1); return l0.find(b => aus(b) < 1) || [mi(raum.x[0], raum.x[1], .5), mi(raum.z[0], raum.z[1], .5)]; }
  const amWasser = () => { if (!wasser) return null; const [c, d] = vorw(wasser.richt || 0), x = wasser.x - c * 19.4, z = wasser.z - d * 19.4; return hypot(x - ort[0], z - ort[1]) < 2 && abs(wink((wasser.richt || 0) - dreh)) < .12 ? null : [x, z, wasser.richt || 0]; };
  /* ---------- Was er tut ---------- */
  const TATEN = {
    schauen: { form: "vier", dauer: () => zw(3, 6), los() { this.n = .25; this.g = zw(.6, 1.6); }, tick(t) { if (t > this.n) { umsehen(); this.n = t + (zz() < .3 ? zw(.35, .6) : zw(.9, 2.3)); }
        /* Gewicht verlagern */ if (t > this.g) { const r = seite(); Z.seit = r * zw(.4, 1.1); Z.roll = r * zw(.01, .045); Z.vor = zw(-.8, .6); Z.gier = zw(-.06, .06); Z.y = FORM.vier.y - zw(0, .4); this.g = t + zw(1.4, 3); } } },
    /* Nase am Boden, der Kopf pendelt; oder Witterung aufnehmen mit erhobenem Kopf */
    schnuppern: { form: "vier", dauer() { this.luft = zz() < .35; return this.luft ? zw(3, 4.2) : zw(4, 6); }, los() { this.n = 0; this.r = seite(); }, tick(t) { const e = this.d - .6, an = t < e; if (!an) { if (!this.aus) { this.aus = true; nimm("vier"); } return; } const st = .5 + .5 * auf(-.2, .5, sin(t * W2 * .55)); schnueffel(t, st);
        if (this.luft) { Z.halsn = .26; Z.kn = .30 + .06 * sin(t * W2 * .9); Z.nick = .20; Z.brustn = .16; Z.kv = .8; ohren(.05, .15); if (t > this.n) { Z.kd = this.r * zw(.05, .7); this.r *= -1; this.n = t + zw(.8, 1.5); } }
        else { Z.y = -2.2; Z.vor = 1.6; Z.nick = .07; Z.lenden = -.36; Z.brustn = -.08; Z.halsn = -.36; Z.kv = .6; Z.kn = -.52 + .05 * sin(t * W2 * 1.3); ohren(.12, .1); if (t > this.n) { Z.kd = this.r * zw(.15, .62); Z.halsd = Z.kd * .3; Z.brustd = Z.kd * .2; Z.kr = -Z.kd * .15; this.r *= -1; this.n = t + zw(.45, .95); } } } },
    gehen: { form: "gang", dauer: () => 99, los() { const z = this.ziel || wegziel(); this.warte = this.vorher !== "vier" && this.vorher !== "gang" ? .75 : .16; gang = { t: -this.warte, ph: 0, weg: plane(z[0], z[1], z[2]), an: [], v: 0, om: 0 }; const w0 = gang.weg[min(40, gang.weg.length - 1)][2]; schau(klemm(wink(w0 - dreh) * 1.2, -.8, .8), -.12); this.n = this.warte + .5; }, tick(t) { if (gang) { if (t > this.n) { schau(klemm(gang.om * .42, -.7, .7) + zw(-.16, .16), -.22 + zw(-.05, .10)); this.n = t + zw(.4, 1); } schnueffel(t, .3); } else if (!this.fertig) { this.fertig = true; nimm("vier"); Z.kd = 0; F.vor.t += 3; this.d = t + .45; } } },
    /* Tasten: das Kennzeichen. Beide Hände arbeiten blind und flink, der Kopf schaut fort */
    tasten: { form: "hocke", wasser: true, dauer: () => zw(7, 10), los() { this.n = .6; this.m = 1.0; this.k = seite(); this.ph = 0; this.eng = 0; const [c, d] = vorw(); for (const i of [0, 1]) nachher(.18 + i * .22, () => { const S = i ? -1 : 1, x = ort[0] + c * 19.4 - d * 3 * S, z = ort[1] + d * 19.4 + c * 3 * S; tritt(i, [x, wasser ? wasser.y || 0 : boden(x, z), z], dreh + S * .12, .34, 2.6); }); schau(0, -.45); },
      tick(t) { const e = this.d - .9, an = auf(.75, 1.2, t) * (1 - auf(e - .25, e, t)); if (t > e) { if (!this.aus) { this.aus = true; nimm("vier"); for (const i of [0, 1]) tritt(i, platz(i), dreh, .34 + i * .14, 2.4); fuesse(.35, .28); } } this.st = mi(this.st ?? 1, this.stz ?? 1, min(1, this.dt * 5)); this.ph += this.dt * W2 * (2.1 + .9 * this.st); const nass = wasser ? 0 : 1;
        for (const i of [0, 1]) { const S = i ? -1 : 1, a = this.ph + i * PI, k = .42 + .36 * sin(a + 1.1), D = PF[i].dz, A = an * (.35 + .65 * this.st); D[0] = A * 1.7 * sin(a); D[2] = A * S * 1.05 * cos(a); D[1] = A * (.55 + .75 * max(0, cos(a)) + nass * k * 2.1); D[3] = A * S * .18 * sin(a * .5); D[4] = A * (.10 + .22 * sin(a - .6)); D[5] = A * S * (.15 + .42 * sin(a + .4)); D[6] = A * k; }
        if (t > this.m && t < e - .5) { this.eng = zz() < .4 ? 1 : 0; const x = zw(-1.6, 1.8), z = zw(-1.4, 1.4); for (const i of [0, 1]) { const S = i ? -1 : 1; PF[i].zus[0].z = x + zw(-.6, .6); PF[i].zus[2].z = z - S * (this.eng ? 1.9 : zw(-.8, .4)); } this.stz = zz() < .22 ? .15 : zw(.7, 1.15); this.m = t + zw(.6, 1.4); }
        if (t > this.n && t < e) { if (zz() < .75) this.k *= -1; schau(this.k * zw(.45, 1.1), zw(-.02, .24), this.k * zw(-.05, .22)); Z.halsd = this.k * .08; ohren(.04, zw(-.1, .3)); this.n = t + zw(1.3, 2.8); }
        Z.roll = an * .022 * sin(this.ph * .5); Z.brustr = an * .03 * sin(this.ph); Z.seit = an * .5 * sin(t * 1.1); } },
    /* Waschen: auf den Keulen sitzend, die Hände drehen etwas vor der Brust, dann ein Bissen */
    waschen: { form: "sitz", wasser: true, dauer: () => zw(8, 11), los() { this.ph = 0; this.n = 1; this.b = zw(3.4, 4.6); this.e = this.b + zw(1.8, 2.4); this.st = 1; schau(0, -.42); }, tick(t) { const an = auf(.7, 1.1, t) * (1 - auf(this.d - .8, this.d - .4, t)), iss = t > this.b && t < this.e; this.ph += this.dt * W2 * (iss ? 1.2 : 2.7); if (!this.auf && t > .15) { this.auf = true; haende("brust", [10.4, 4.8, 1.55, .15, -1.15, 1.05, .32]); }
        if (iss && !this.iss) { this.iss = true; haende("kopf", [32.6, 19.2, 1.5, .15, .55, .95, .45], 2.2); } if (!iss && this.iss) { this.iss = false; for (const i of [0, 1]) lass(i, "kopf", 1.9); this.b = t + zw(2.6, 3.6); this.e = this.b + zw(1.6, 2.2); this.kau = t + 1.5; }
        const A = an * (iss ? .22 : 1); for (const i of [0, 1]) { const S = i ? -1 : 1, a = this.ph + i * PI, D = PF[i].dz; D[0] = A * .85 * sin(a); D[1] = A * .8 * cos(a); D[2] = A * S * .12 * sin(a * 2); D[4] = A * .22 * cos(a); D[5] = A * S * .28 * sin(a); D[6] = A * .16 * sin(a + .8); }
        const kauen = iss && t > this.b + .55 || t < (this.kau || 0); Z.maul = kauen ? .14 + .15 * sin(t * W2 * 2.6) : 0; if (t < this.d - .5) { if (iss) { Z.kn = -.30 + .05 * sin(t * W2 * 1.3); Z.halsn = -.16; Z.kd = 0; } else if (t > this.n) { if (kauen) schau(seite() * zw(.1, .5), -.12); else schau(zw(-.14, .14), zw(-.62, -.48), zw(-.16, .16)); this.n = t + zw(.8, 2); } Z.brustn = -.26 + an * .018 * sin(this.ph); Z.brustr = an * .03 * sin(this.ph); } if (t > this.d - .45 && !this.aus) { this.aus = true; nimm("sitz"); } } },
    /* Aufrichten: ducken, hochdrücken, die Hände hängen, umschauen, weich herunterkommen */
    aufrichten: { form: "vier", dauer: () => zw(5.5, 8), los() { Z.y = -3.6; Z.vor = -2.4; Z.nick = .10; Z.halsn = -.1; schau(0, .02); this.n = 1.5; }, tick(t) { if (t > .30 && !this.auf) { this.auf = true; nimm("hoch", .92); F.nick.t += .6; fuesse(.10, .34); schau(0, .12); } const e = this.d - 1.5; if (this.auf && t < e) { if (t > this.n) { umsehen(1.05, .05); Z.seit = zw(-.7, .7); Z.roll = Z.seit * .03; Z.brustd = zw(-.08, .08); this.n = t + zw(.7, 1.6); } schnueffel(t, .35); Z.vor = FORM.hoch.vor + .25 * sin(t * 2.1); }
        if (t > e && !this.ab) { this.ab = true; schau(0, -.28); Z.nick = .86; Z.brustn = -.1; } if (t > e + .16 && !this.runter) { this.runter = true; nimm("vier", .95); Z.kn = -.2; for (const i of [0, 1]) { tritt(i, platz(i), dreh); lass(i, "brust", 1.65 + i * .12); } fuesse(.45, .28); } if (t > e + .62 && !this.setz) { this.setz = true; F.y.t -= 9; F.brustn.t -= .9; F.halsn.t -= 1.3; } } },
    sitzen: { form: "sitz", dauer: () => zw(5, 9), los() { this.n = .8; this.g = 2; }, tick(t) { if (t > this.n) { umsehen(.9, -.06); this.n = t + zw(1, 2.8); } if (t > this.g) { const r = zw(-1, 1); Z.seit = r * .6; Z.roll = r * .04; Z.brustr = -r * .04; Z.nick = FORM.sitz.nick + zw(-.05, .04); for (const i of [0, 1]) { PF[i].brust.s[1].z = 9.6 + zw(-.8, .8); PF[i].brust.s[0].z = 3.6 + zw(-.8, 1.2); } this.g = t + zw(1.6, 3.2); } } },
    /* Kratzen: ein Hinterfuß trommelt hinter dem Ohr, der Kopf neigt sich ihm entgegen */
    kratzen: { form: "stuetz", dauer: () => zw(4.2, 5.4), los() { this.s = this.s || seite(); }, tick(t) { const S = this.s, i = S > 0 ? 2 : 3, e = this.d - 1.0, an = auf(1.0, 1.25, t) * (1 - auf(e - .2, e, t)), pause = auf(.2, .3, abs(((t - 1) % 1.7) - 1.7) ) ; if (t > .45 && t < e) { Z.roll = -S * .20; Z.seit = -S * 2.2; Z.nick = .74; Z.gier = -S * .10; Z.lenden = -.42; Z.lended = -S * .30; Z.brustn = -.36; Z.brustd = -S * .38; Z.brustr = S * .1; Z.halsn = -.36; Z.halsd = -S * .30; schau(-S * .95, -.42, S * .55); ohren(.35); Z["ol" + (S > 0 ? 0 : 1)] = .8; Z.lid = .62; }
        if (t > .62 && !this.auf) { this.auf = true; fass(i, "kopf", [18.6, 23.6, 6.4, .55, .85, .2, .25], 2.3); } const a = t * W2 * 8, D = PF[i].dz, A = an * pause; D[0] = A * 1.3 * sin(a); D[1] = A * 1.7 * cos(a); D[4] = A * .22 * sin(a); D[6] = A * .25 * sin(a + 1); if (A > .3) { F.kr.t += S * sin(a) * .22; F.roll.t += sin(a) * .05; F.kn.t += cos(a) * .12; Z.straub = .12; } if (t > e && !this.aus) { this.aus = true; nimm("stuetz"); tritt(i, platz(i), dreh); lass(i, "kopf", 1.7); ohren(.05); Z.lid = 0; Z.kd = 0; } } },
    /* Schütteln: läuft als Welle vom Kopf bis in die Schwanzspitze */
    schuetteln: { form: "vier", dauer: () => 2.5, los() { Z.y = -2.2; schau(0, -.24); }, tick(t) { const f = 5.6, w = (ab, st) => st * auf(ab + .25, ab + .5, t) * (1 - auf(ab + 1.0, ab + 1.5, t)) * sin((t - ab * .55) * W2 * f); wz.k = w(0, .52); wz.b = w(.12, .15); wz.l = w(.22, .11); wz.r = w(.32, .10); wz.s = w(.42, .30); wz.o = w(.05, .55); Z.straub = .85 * auf(.1, .5, t) * (1 - auf(1.3, 1.9, t)); Z.lid = t > .22 && t < 1.55 ? .95 : 0; ohren(t > .2 && t < 1.5 ? .55 : .05); if (t > 1.7 && !this.aus) { this.aus = true; nimm("vier"); } }, ende() { for (const k in wz) wz[k] = 0; } },
    gaehnen: { form: "", dauer: () => 3.8, los() { this.r = zw(-.25, .25); }, tick(t) { const f = FORM[form], a = auf(.25, 1.15, t) * (1 - auf(2.35, 2.95, t)), b = auf(.05, .4, t) * (1 - auf(.4, .8, t)); Z.maul = a * (1 + .04 * sin(t * W2 * 6)); Z.kn = f.kn + .52 * a - .14 * b; Z.halsn = f.hals + .16 * a - .10 * b; Z.brustn = f.brust + .05 * a; Z.kd = this.r; Z.kr = this.r * .6 * a; Z.lid = auf(.3, .75, t) * (1 - auf(2.7, 3.1, t)); ohren(.05 + .85 * a); Z.nase = .5 * a; if (t > 3.0 && t < 3.6) Z.maul = .14 + .14 * sin((t - 3) * W2 * 3.4); else if (t >= 3.6) Z.maul = 0; } },
    /* Gesicht putzen: beide Hände streichen von den Backen zur Nase, mal gemeinsam, mal im Wechsel */
    putzen: { form: "sitz", dauer: () => zw(5.5, 7.5), los() { this.wx = zz() < .5 ? 0 : PI * .5; }, tick(t) { const e = this.d - .9; if (t > .3 && !this.auf) { this.auf = true; haende("kopf", [29.0, 22.6, 3.3, .35, 1.15, 1.25, .25], 2.0); } if (t < e) { const an = auf(.8, 1.15, t); for (const i of [0, 1]) { const S = i ? -1 : 1, a = t * W2 * 1.75 + i * this.wx * 2, D = PF[i].dz; D[0] = an * 2.3 * sin(a); D[1] = an * (-.2 + 1.5 * cos(a)); D[2] = an * S * (-.55 - .75 * sin(a)); D[4] = an * -.30 * sin(a); D[6] = an * .15 * (1 + sin(a)); } Z.kn = -.42 + .09 * an * sin(t * W2 * 1.75 + 2); Z.halsn = -.22; Z.kd = .16 * sin(t * 1.9); Z.kr = .16 * sin(t * 2.3 + 1); Z.lid = .5 + .4 * auf(-.3, .3, sin(t * 1.4)); ohren(.25); } else if (!this.aus) { this.aus = true; nimm("sitz"); Z.lid = 0; ohren(.05); } } },
    /* Ruhen: hinlegen, Kinn auf die Hände, die Augen fallen zu */
    ruhen: { form: "liegen", dauer: () => zw(10, 15), los() { F.y.f = 1.0; F.nick.f = 1.1; if (FORM[this.vorher].hand) { /* aus dem Sitzen: erst die Hände abstellen, dann darüber absinken */ Z.y = -4.5; nachher(.8, () => { Z.y = FORM.liegen.y; }); } this.r = seite() * zw(.12, .35); this.n = 1.6; schau(0, -.12); }, tick(t) { const m = auf(1.8, 6, t) * (1 - auf(this.d - 1.6, this.d - .8, t)); if (t > 1.2) { Z.halsn = -.36 - .14 * m; Z.kn = -.10 + .06 * m; } if (t < this.d - 1) { if (t > this.n) { if (m < .55 && zz() < .7) Z.kd = this.r + zw(-.3, .3); else Z.kd = this.r; this.lz = klemm(m * 1.15 + zw(-.3, .1), 0, 1); if (m > .9) this.lz = zz() < .15 ? .7 : 1; this.n = t + zw(.9, 2); } Z.lid = max(m * .5, this.lz || 0); F.lid.f = 2.2; Z.kr = this.r * .5 * m; ohren(.05 + .2 * m); } else { F.lid.f = 5; Z.lid = 0; if (!this.auf) { this.auf = true; schau(0, .05); } } }, ende() { F.lid.f = 13; } }
  };
  const GEW = Object.entries({ schauen: 3.4, schnuppern: 2.6, gehen: 4.2, tasten: 2.8, waschen: 1.8, aufrichten: 1.5, sitzen: 1.4, kratzen: .8, schuetteln: .5, gaehnen: .45, putzen: 1.1, ruhen: .4, ...(art.wesen || {}).gewichte });
  function starte(n, ziel) {
    if (tat && tat.ende) tat.ende(); spaet = []; const wo = TATEN[n].wasser && amWasser(); if (wo) { schlange.unshift(n); n = "gehen"; ziel = wo; }
    const vorher = form; tat = Object.create(TATEN[n]); tat.name = n; tat.vorher = vorher; tat.ziel = ziel; tat.d = tat.dauer(); t0 = T; letzte = n; tat.dt = 0; Z.lid = 0; ohren(.05);
    nimm(tat.form || (FORM[form] && form !== "gang" && form !== "hoch" ? form : "vier")); fuesse(vorher === "liegen" ? .4 : vorher === form ? .02 : .10); tat.los();
  }
  /* Lieber in derselben Körperform bleiben, statt dauernd aufzustehen */
  function waehle() { if (schlange.length) return starte(schlange.shift()); if (letzte === "tasten" && zz() < .55) return starte("waschen"); const l = GEW.filter(x => x[1] > 0 && TATEN[x[0]] && (x[0] !== letzte)).map(([n, w]) => [n, w * (TATEN[n].form === form ? form === "vier" ? 1.3 : 3.2 : 1)]); let g = l.reduce((a, x) => a + x[1], 0) * zz(); for (const [n, w] of l) if ((g -= w) <= 0) return starte(n); starte("schauen"); }
  function schritt(dt) {
    T += dt; if (!tat || (T - t0 > tat.d && !gang)) { if (wahl.still && !schlange.length) starte("schauen"); else waehle(); }
    const t = T - t0; tat.dt = dt; if (spaet.length) { const l = spaet.filter(x => x[0] <= T); if (l.length) { spaet = spaet.filter(x => x[0] > T); l.forEach(x => x[1]()); } } if (gang) laufe(dt); tat.tick(t);
    /* Blinzeln */ if (T > lidT) { F.lid.z = max(F.lid.z, 1); if (T > lidT + .11) { lidT = T + (zz() < .15 ? .22 : zw(2, 6)); if (!["ruhen", "putzen", "kratzen", "gaehnen", "schuetteln"].includes(tat.name)) Z.lid = 0; } }
    /* Ohren zucken einzeln */ if (T > ohrT) { const o = floor(zz() * 2); F["od" + o].t += seite() * zw(8, 17); F["ol" + o].t += zw(3, 9); ohrT = T + (zz() < .3 ? .12 : zw(1, 4.5)); }
    for (const k in F) F[k].los(dt); for (const k in wz) welle[k] += (wz[k] - welle[k]) * min(1, dt * 45);
    for (const P of PF) { for (const g of [P.brust, P.kopf]) { g.w.los(dt); if (abs(g.w.w - g.w.z) < .0015 && abs(g.w.t) < .02) g.w.fest(g.w.z); for (const x of g.s) x.los(dt); } for (const x of P.zus) x.los(dt); for (let j = 0; j < 7; j++) P.rest[j] *= 1 - 9 * dt;
      const S = P.tritt; if (S) { S.t += dt; const u = min(1, S.t / S.dauer), e = auf(0, 1, u), b = sin(PI * u) ** 1.25; P.p = [mi(S.von[0], S.nach[0], e), mi(S.von[1], S.nach[1], e) + S.hoch * b, mi(S.von[2], S.nach[2], e)]; P.g = mi(S.g0, S.g1, e); P.n = S.n0 * (1 - auf(.15, .75, u)) - .10 * b + .30 * auf(.45, .8, u) * (1 - auf(.8, 1, u)); P.k = S.k0 * (1 - auf(0, .35, u)) + .34 * auf(.1, .45, u) * (1 - auf(.5, .85, u)); if (u >= 1) { P.p = S.nach; P.g = S.g1; P.n = P.k = 0; P.tritt = null; } } }
    /* Atmen: nach dem Gehen schneller */ puste += ((gang ? 1 : 0) - puste) * dt * (gang ? .5 : .16); atemP += dt * W2 * mi(tat.name === "ruhen" ? .36 : .5, 1.15, puste);
  }
  /* ---------- Aus Federn und Tritten die fertige Haltung ---------- */
  function setze(dt) {
    const w = F, g = max(0, w.gang.w), ph = gang ? gang.ph : letztPh, [c, d] = vorw(); if (gang) letztPh = gang.ph; w.gang.z = gang && gang.t > 0 ? klemm(gang.v / TEMPO + abs(gang.om) * .3, 0, 1) : 0;
    /* Gangwelle je Bein: C = 1 in der Mitte des Schwungs, S Vor und Zurück */
    const m = SCHWUNG / 2, C = i => cos((ph - VERSATZ[i] - m) * W2), S = i => sin((ph - VERSATZ[i] - m) * W2), om = gang && gang.t > 0 ? gang.om : 0; kurve += (om - kurve) * min(1, dt * 5);
    const hb = [0, 1, 2, 3].map(i => { const p = G.stand(i, ort[0], ort[1], dreh); return boden(p[0], p[2]); }), hv = (hb[0] + hb[1]) / 2, hh = (hb[2] + hb[3]) / 2, neig = atan2(hv - hh, 22), sei = w.seit.w - g * (.55 * C(2) + .35 * C(0)), vor = w.vor.w;
    H.x = ort[0] + c * vor - d * sei; H.z = ort[1] + d * vor + c * sei; H.dreh = dreh; const atem = sin(atemP);
    H.y = w.y.w + (hv + hh) / 2 + g * (.32 * cos((ph - m) * 2 * W2)) + atem * .10; H.nick = w.nick.w + neig + g * .022 * sin((ph - .1) * 2 * W2); H.roll = w.roll.w + g * .075 * C(2) + welle.r; H.gier = w.gier.w + g * .11 * S(2);
    H.lende = [w.lenden.w + g * .03 * sin((ph + .05) * 2 * W2) - atem * .010, w.lended.w + klemm(kurve * .13, -.2, .2) + w.kd.w * .05 - g * .08 * S(2), w.lender.w - g * .06 * C(2) + welle.l - welle.r];
    H.brust = [w.brustn.w + atem * .016, w.brustd.w + klemm(kurve * .13, -.2, .2) + w.kd.w * .11 + g * (.075 * S(0) - .03 * S(2)), w.brustr.w + g * .095 * C(0) - g * .015 * C(2) + welle.b - welle.l];
    H.hals = [w.halsn.w - atem * .012, w.halsd.w - g * .05 * S(0), w.halsr.w]; H.kd = w.kd.w + g * .035 * S(0); H.kn = w.kn.w + g * .03 * sin((ph + .2) * 2 * W2) + atem * .008; H.kr = w.kr.w - g * .025 * C(0) + welle.k; H.kv = w.kv.w;
    H.maul = klemm(w.maul.w, 0, 1); H.nase = klemm(w.nase.w, -1, 1); H.lid = klemm(w.lid.w, 0, 1); H.straub = klemm(w.straub.w, 0, 1); H.atem = atem; H.zeit = T; H.wind = [sin(T * 1.3) * .012 + sin(T * 3.1) * .006, 0, cos(T * 1.7) * .008];
    /* Augen eilen dem Kopf voraus und wandern ein wenig */ H.blick = [klemm((w.kd.z - w.kd.w) * 1.6 + .10 * sin(T * .9) * sin(T * .37), -1, 1), klemm((w.kn.z - w.kn.w) * 1.6 + w.by.w, -1, 1)];
    H.ohr = [0, 1].map(i => [klemm(w["ol" + i].w + abs(welle.o) * .4, -.1, 1.1), w["od" + i].w + welle.o * (i ? -1 : 1)]);
    schweif(dt); pfoten(g);
  }
  let letztPh = 0, kurve = 0;
  function schweif(dt) {
    const f = FORM[form], n = max(1, Math.ceil(dt * 240)), h = dt / n, R = [2.9, 2.8, 2.7, 2.5, 2.2]; const liegt = f.y < -8 ? 1 : 0;
    for (let k = 0; k < n; k++) { wedel += h * W2 * (.23 + .1 * sin(T * .31)); SG.forEach((g, i) => { const vv = i ? SG[i - 1] : null; g.e.z = f.schw[i] - (i ? 0 : .10 * (H.nick - f.nick)) + (vv ? .35 * (vv.e.w - f.schw[i - 1]) : 0) + (liegt ? 0 : .035 * i * sin(wedel * .7 - i * .5)) + F.gang.w * .05 * sin(letztPh * 2 * W2 - i * .8); const grund = dreh + (i ? 0 : H.gier * .8); g.r.z = (vv ? vv.r.w : grund) + (i < 1 ? .05 : .035 + .028 * i) * sin(wedel - i * .55) * (1 - .7 * F.gang.w) * (tat && tat.name === "ruhen" ? .3 : 1) + F.gang.w * .07 * sin(letztPh * W2 - i * .75) + (liegt ? .16 * i * lage : 0); g.e.los(h); g.r.los(h); }); }
    /* nie durch den Boden: Höhe der Glieder mitrechnen, dann die Richtung jedes Glieds in das Gerüst des vorigen umrechnen */
    let R0 = q.mal(q.a(0, 1, 0, dreh), q.gnr(H.gier, H.nick, H.roll)); const bl = art.gelenke.becken, wz = q.dreh(R0, v.p(art.gelenke.schwanz[0], bl, -1)); let y = bl[1] + H.y + wz[1] - boden(H.x - cos(dreh) * 26, H.z + sin(dreh) * 26);
    SG.forEach((g, i) => { const e = klemm(g.e.w, max(-1.45, asin(klemm((R[i] - y) / g.l, -1, 1))), 1.45), a = g.r.w - welle.s * (.5 + .25 * i) * cos(i * .9); y += g.l * sin(e); const l = q.dreh(q.inv(R0), [-cos(e) * cos(a), sin(e), cos(e) * sin(a)]), o = H.schwanz[i]; o[0] = asin(klemm(l[1], -1, 1)) - g.a; o[1] = atan2(-l[2], -l[0]); R0 = q.mal(R0, q.gnr(-o[1], -o[0], 0)); });
  }
  let lage = seite();
  function pfoten(g) {
    let B = null; const [c, d] = vorw(); PF.forEach((P, i) => { const o = H.pfoten[i], wb = P.brust.w.w, wk = P.kopf.w.w, D = P.dz, z = j => P.zus[j].w + D[j] + P.rest[j];
      /* hinter dem Körper zurückbleibende Pfote rollt über den Ballen ab: Ferse hoch, Zehen bleiben flach */
      let n = P.n, k = P.k; if (!P.tritt) { const s = G.stand(i, ort[0], ort[1], dreh), zur = (s[0] - P.p[0]) * c + (s[2] - P.p[2]) * d; n = P.n = -auf(.5, 9, zur) * (i > 1 ? .62 : .5) * min(1, g * 1.6); k = P.k = n / 1.25; }
      if (wb > .9985 && wk < .0015 || wk > .9985) { const gr = wk > .5 ? P.kopf : P.brust, s = gr.s; o.an = wk > .5 ? "kopf" : "brust"; o.x = s[0].w + z(0); o.y = s[1].w + z(1); o.z = s[2].w + z(2); o.gier = s[3].w + z(3); o.nick = s[4].w + z(4); o.roll = s[5].w + z(5); o.krumm = s[6].w + z(6); return; }
      let p = [P.p[0], P.p[1], P.p[2]], ang = [P.g, n, 0], kr = k; if (wb < .0015 && wk < .0015) { o.an = ""; const x = z(0), y = z(2); o.x = p[0] + c * x - d * y; o.y = p[1] + z(1); o.z = p[2] + d * x + c * y; o.gier = ang[0] + z(3); o.nick = ang[1] + z(4); o.roll = z(5); o.krumm = kr + z(6); return; }
      /* zwischen Boden, Brust und Kopf mischen */ B = B || G.rechne(H); const ry = G.BEIN[i].p[3][1]; p[1] += ry; let r = q.gnr(...ang); for (const [w, gr, kn] of [[wb, P.brust, "brust"], [wk, P.kopf, "kopf"]]) if (w > 0) { const s = gr.s, zp = G.punkt(B, kn, [s[0].w + z(0), s[1].w + z(1), s[2].w + z(2)]), zr = q.mal(B.R[Saeuger3D.NR[kn]], q.gnr(s[3].w + z(3), s[4].w + z(4), s[5].w + z(5))); const e = min(1, w); p = v.mi(p, zp, e); if (kn === "brust" || wb < .5) p[1] += 4 * e * (1 - e) * 1.3; r = q.misch(r, zr, e); kr = mi(kr, s[6].w + z(6), e); }
      const a = winkel(r); o.an = ""; o.x = p[0]; o.y = max(p[1] - ry, min(P.p[1], boden(p[0], p[2])) + max(0, 3.7 * sin(klemm(kr * 1.25 - a[1], 0, 1.57)) - .5) * auf(0, .1, wb + wk)); o.z = p[2]; o.gier = a[0]; o.nick = a[1]; o.roll = a[2]; o.krumm = kr; });
  }
  setze(0);
  return { weiter(dt) { dt = min(.1, max(0, dt)); const n = max(1, Math.ceil(dt * 240)); for (let i = 0; i < n; i++) schritt(dt / n); setze(dt); return H; }, tu(n, ziel) { if (!TATEN[n]) return; if (gang && gang.t > 0) { schlange = [n]; if (gang.halt === undefined) gang.halt = gang.t; } else { gang = null; schlange = []; starte(n, ziel); } }, get tat() { return tat && tat.name; }, get laeuft() { return !!gang; }, get stillstand() { return wahl.still; }, set stillstand(x) { wahl.still = x; }, H, taten: Object.keys(TATEN) };
}
Saeuger3D.leben = leben;
})();
