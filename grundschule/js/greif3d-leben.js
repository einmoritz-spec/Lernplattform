/* Greifvögel mit eigenem Modell: wie sie sich bewegen. Braucht js/greif3d.js, zeichnet selbst nichts.
     const L = Greif3dLeben.leben(art, optionen)   art: Kopf der Modelldatei
     L.weiter(sekunden) → Haltung für B.zeichne(h, …)      L.tu("rufen") löst etwas aus, L.taten nennt alle Namen
     Greif3dLeben.flug(T, { art })                 Flug auf der Stelle, reine Funktion der Zeit
     Greif3dLeben.phasen(art).ruder(T) …           einzelne Flugphasen, reine Funktionen
   Optionen: saat, boden(x, z), ort [x, z], dreh, ast (Zehen greifen), gewichte { putzen: 0, … }, fliegen (true: fliegt von selbst),
     still (nur ruhig sitzen), raum { x: [von, bis], z: [von, bis] } und klettern (1: Stamm, +x ist oben, -1: +x ist unten) nur für Singvögel, runden (Kreise je Flug), ruetteln (Anteil der Flüge, 0 bis 1).
   Aufbau: Im Sitzen setzt jede Tätigkeit nur Ziele, weiche Federn ziehen die Werte dorthin. Im Flug folgt der Vogel einer glatten Bahn,
   Neigung und Kurvenlage ergeben sich aus der Beschleunigung. Dazwischen wird überblendet.
   Zahlen, die sich je Art unterscheiden, stehen in VH (unten) und werden von art.vh überschrieben, immer nur die Werte, die dort stehen. */
globalThis.Greif3dLeben = (() => {
"use strict";
const { sin, cos, PI, min, max, abs, hypot, atan, atan2, asin, sqrt, exp, floor, tanh } = Math, ZP = 2 * PI;
const klemm = (x, a = 0, b = 1) => min(b, max(a, x)), mi = (a, b, t) => a + (b - a) * t;
/* Übergang ohne Ruck: Geschwindigkeit und Beschleunigung an beiden Enden null */
const auf = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
const puls = (x, a, b, c, d) => auf(a, b, x) * (1 - auf(c, d, x));

/* Feder dritter Ordnung: Das Ziel darf springen, Ort und Geschwindigkeit bleiben glatt. f in Hertz, d Dämpfung */
class Feder {
  constructor(f, d = 1, w = 0) { this.f = f; this.d = d; this.w = this.z = this.g = w; this.t = 0; }
  los(dt) { const o = ZP * this.f; this.g += (this.z - this.g) * (1 - exp(-dt * o * 1.6)); this.t += (o * o * (this.g - this.w) - 2 * this.d * o * this.t) * dt; return this.w += this.t * dt; }
  setz(w, t = 0) { this.w = this.g = this.z = w; this.t = t; }
}
/* ---------- Drehungen ---------- */
/* Rumpf mit Gier g, Steigung n und echter Kurvenlage b um die Flugrichtung, umgerechnet in dreh, nick, roll des Modells */
function lage(g, n, b) {
  const sn = sin(n), cn = cos(n), sb = sin(b), cb = cos(b), nick = asin(klemm(cb * sn, -1, 1)), a = atan2(-sb * sn, cn), roll = atan2(sb, cb * cn);
  return [g + a, nick, roll, a];
}
const um = { x: (p, w) => [p[0], p[1] * cos(w) - p[2] * sin(w), p[1] * sin(w) + p[2] * cos(w)], y: (p, w) => [p[0] * cos(w) + p[2] * sin(w), p[1], p[2] * cos(w) - p[0] * sin(w)], z: (p, w) => [p[0] * cos(w) - p[1] * sin(w), p[0] * sin(w) + p[1] * cos(w), p[2]] };
const hin = (p, d, n, r) => um.y(um.z(um.x(p, r), n), d), her = (p, d, n, r) => um.x(um.z(um.y(p, -d), -n), -r);

/* ---------- Flugform: Flügel, Schwanz und Rumpf aus wenigen Reglern ----------
   ph     Lage im Schlag (0 oben, PI unten)      kraft  0 gleiten bis 1 rudern
   stark  tiefe Schläge beim Abflug              brems  Bremsen vor der Landung
   ruettel auf der Stelle stehen                 T      Zeit für kleine Steuerbewegungen
   kurve  Kurvenlage, damit der innere Flügel und der Schwanz mitsteuern */
function flugform(C, { ph = 0, kraft: k = 0, stark = 0, brems = 0, ruettel = 0, T = 0, kurve = 0, falten = 0 } = {}) {
  const Q = C.flug, W = C.haken.flugform;
  const st1 = .5 * sin(T * 1.13) + .3 * sin(T * 1.93 + 1) + .2 * sin(T * 3.1 + 2.2), st2 = .5 * sin(T * .83 + 2) + .35 * sin(T * 1.61) + .15 * sin(T * 3.7), g = 1 - .7 * k;
  /* Abschlag etwas kürzer als der Aufschlag */
  const p = ph + .22 * (cos(ph) - 1) * .5, c = cos(p), s = sin(p), ch = cos(p - .55), ab = max(0, s) * s, hoch = max(0, -s) * -s, ruh = max(brems, ruettel);
  const hub = mi(mi(Q.hub[0], Q.hub[1], k), Q.hub[2], ruh), amp = mi(mi(Q.amp[0], Q.amp[1], stark), Q.amp[2], ruh) * k, falte = hoch * k * (1 - .55 * brems);
  const arm = hub + amp * c, hand = mi(Q.hand, hub * .9, k) + amp * 1.22 * ch - .10 * falte, tw = mi(Q.dreh[0], Q.dreh[1], ruettel) + .46 * brems + k * (.24 * hoch - .13 * ab * (1 - brems));
  const seite = z => ({ f: 1 - .15 * falte, a: arm + z * g * (.022 * st1 + .05 * kurve), h: hand + z * g * (.035 * st1), v: tw + z * g * (.045 * st2 - .06 * kurve), p: mi(Q.pfeil[0], Q.pfeil[1], k) + .50 * falte + .12 * ruettel - .06 * brems + z * g * .05 * st1 });
  const L = seite(1), R = seite(-1);
  const A = {
    fl: L.f, fr: R.f, al: L.a, ar: R.a, hl: L.h, hr: R.h, vl: L.v, vr: R.v, pl: L.p, pr: R.p,
    last: mi(Q.last[0], Q.last[1], k) + k * (.21 * ab - .10 * hoch) + .05 * brems + .012 * st2 * g,
    faecher: klemm(mi(Q.faecher[0], Q.faecher[1], k) + .10 * st2 * g + Q.faecher[2] * ruh + .15 * abs(kurve), 0, 1), schwanz: -.02 - .34 * ruettel - .50 * brems + .03 * st1 * g + .03 * k * s, schwanzs: g * (.05 * st2 - .16 * kurve),
    steig: C.nick + .05 * k + .10 * stark + .98 * brems + .42 * ruettel + .025 * k * s, bob: -Q.bob * k * s * (1 - .4 * ruh), hv: Q.kopf[0] * (1 - .7 * brems) * (1 - .5 * ruettel), hh: Q.kopf[1] * (1 - brems) * (1 - .5 * ruettel), kn: Q.kopf[2] * (1 - ruettel) - .20 * brems - .45 * ruettel
  };
  if (W) W(A, { ph, kraft: k, stark, brems, ruettel, T, kurve, falten }, C);
  return A;
}
/* ---------- Landung ----------
   Nach Einzelbildern landender Bussarde: tief heran, im letzten Stück nach oben ziehen, Rumpf fast senkrecht, Flügel weit und schräg nach vorn gegen den Wind,
   Schwanz gefächert und angedrückt, Fänge voraus. Die Füße fassen zuerst, der Rumpf kommt nach, die Beine federn, die Flügel bleiben noch hoch und falten sich dann.
   Zeit r in Sekunden, 0 ist der Griff. Spalten: Zeit, dann ein Wert je Name */
/* NICK steht für den waagerechten Rumpf der Art (vh.nick) */
const LAND = {
  steig: [[-1.35, "NICK"], [-1.05, -.62], [-.75, .02], [-.45, .48], [-.18, .60], [0, .46], [.14, .02], [.30, -.36], [.52, -.26], [.85, -.04], [1.15, 0]],
  hub: [[-1.35, .14], [-1.0, .30], [-.6, .16], [-.2, .14], [0, .26], [.14, .52], [.34, .60], [.55, .42], [.9, .10], [1.2, 0]], amp: [[-1.35, 0], [-1.02, .10], [-.78, .58], [-.2, .66], [.05, .50], [.28, .20], [.5, .05], [.7, 0]],
  pf: [[-1.35, .22], [-1.0, .10], [-.75, -.16], [0, -.16], [.3, .05], [.6, .40], [1.2, .5]], v: [[-1.35, .02], [-.8, .16], [0, .16], [.3, .02], [1, 0]],
  faecher: [[-1.35, .3], [-.95, .75], [-.7, 1], [.12, 1], [.42, .55], [1.0, .05], [1.3, 0]], schwanz: [[-1.35, -.02], [-1.0, -.20], [-.7, -.62], [-.05, -.70], [.12, -.20], [.28, .16], [.55, .08], [1, 0]],
  vor: [[-1.35, 0], [-.95, .10], [-.62, .55], [-.34, 1], [2, 1]], kn: [[-1.35, -.06], [-.8, -.22], [-.1, -.42], [.2, -.24], [.7, 0]],
  /* Ort des Rumpfes nach dem Griff */ x: [[0, -6.6, 72], [.12, -.9], [.26, 2.3], [.45, 1.2], [.75, .1], [1.0, 0]], y: [[0, -5.3, -26], [.11, -7.0], [.24, -5.2], [.42, -1.9], [.65, -.3], [.95, 0]]
};
/* Kurve durch Stützwerte ohne Überschwingen, am Anfang auf Wunsch mit Steigung */
function kurve(K, t) {
  const n = K.length; if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t > K[i + 1][0]) i++;
  const st = k => k > 0 && k < n ? (K[k][1] - K[k - 1][1]) / (K[k][0] - K[k - 1][0]) : 0, m = k => { if (K[k][2] !== undefined) return K[k][2]; if (!k || k === n - 1) return 0; const a = st(k), b = st(k + 1); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
  const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * K[i][1] + (u3 - 2 * u2 + u) * h * m(i) + (3 * u2 - 2 * u3) * K[i + 1][1] + (u3 - u2) * h * m(i + 1);
}
function landeform(C, r, T = 0) { /* r im Zeitmaß der Tafel, vh.landtempo mal so schnell wie die Uhr */
  const k = n => kurve(C.land[n], r), ph = (r / C.landtempo - .10) * C.bremsschlag * ZP, p = ph + .22 * (cos(ph) - 1) * .5, c = cos(p), s = sin(p), ch = cos(p - .6), ab = max(0, s) * s, hoch = max(0, -s) * -s, amp = k("amp"), kr = klemm(amp / .6), hub = k("hub");
  const seite = z => ({ a: hub + amp * c, h: hub * .8 + amp * 1.15 * ch - .12 * hoch * kr, v: k("v") + kr * (.16 * hoch - .10 * ab), p: k("pf") + kr * .42 * hoch + z * .02 * sin(T * 5), f: 1 - .13 * hoch * kr }), L = seite(1), R = seite(-1);
  return { fl: L.f, fr: R.f, al: L.a, ar: R.a, hl: L.h, hr: R.h, vl: L.v, vr: R.v, pl: L.p, pr: R.p, last: .13 + kr * (.24 * ab - .08 * hoch), faecher: k("faecher"), schwanz: k("schwanz"), schwanzs: 0, steig: k("steig") + .035 * kr * s, bob: -.9 * kr * s * auf(.1, -.15, r), hv: mi(C.flug.kopf[0], .6, auf(-1.3, -.6, r)), hh: mi(C.flug.kopf[1], 0, auf(-1.3, -.6, r)), kn: k("kn") };
}
/* Fuß im Flug: angezogen unter dem Schwanz, bei vor = 1 nach vorn gestreckt. Vom Hüftpunkt aus im Rumpfmaß */
function flugfuss(C, s, vor, nick) { const e = vor, w = mi(C.nick, .42, e), [a, b] = C.flugfuss, r = um.z([mi(a[0], b[0], e), mi(a[1], b[1], e) - 4.5 * sin(PI * e), s * mi(a[2], b[2], e)], -w); return { r, griff: mi(C.flugzehen[0], .12, e), kipp: mi(C.flugzehen[1], -.55, e) - (nick - w) }; }

/* Eine Haltung im Flug zusammensetzen. P Ort, g Gier, bank Kurvenlage, vor Fänge vor */
function stelle(C, h, F, { P = [0, 0, 0], g = 0, bank = 0, vor = 0, gier = 0 } = {}, SK = C.SK) {
  const [d, n, r, a] = lage(g, F.steig, bank), HX = SK.HUEFTE[0], H0 = um.y([HX, 0, 0], g), H1 = um.y([HX, 0, 0], d);
  Object.assign(h, { fl: F.fl, fr: F.fr, al: F.al, ar: F.ar, hl: F.hl, hr: F.hr, vl: F.vl, vr: F.vr, pl: F.pl, pr: F.pr, last: F.last, faecher: F.faecher, schwanz: F.schwanz + (C.flugschwanz || 0) /* gestelzter Schwanz legt sich im Flug (Zaunkönig) */, schwanzs: F.schwanzs });
  h.dreh = d; h.nick = n; h.roll = r; h.x = P[0] + H0[0] - H1[0]; h.y = P[1] + F.bob; h.z = P[2] + H0[2] - H1[2]; h.kd = gier - a; h.kn = F.kn; h.kr = -.12 * bank; h.flug = 1 - vor; h.schlank = 1; h.bodenlos = true;
  const halt = her([0, -F.bob, 0], 0, n, r); h.hv = F.hv + halt[0]; h.hh = F.hh + halt[1]; h.hs = halt[2];
  const hueft = [h.x + H1[0], h.y + SK.HUEFTE[1], h.z + H1[2]];
  h.fuss = [1, -1].map(s => { const f = flugfuss(C, s, vor, F.steig), o = hin(f.r, d, n, r); return [hueft[0] + o[0], hueft[1] + o[1], hueft[2] + o[2], d, f.griff, f.kipp]; });
  return h;
}
const leer = () => { const B = globalThis.Greif3d; if (!B) throw Error("js/greif3d.js fehlt"); return B.haltung(); };
const luftig = (h, T) => { h.wind = [.012 * sin(T * 7.1) + .006 * sin(T * 13), 0, .010 * sin(T * 9.3)]; h.atem = .5 * sin(T * ZP * .8); return h; };
/* Flugphasen einzeln, auf der Stelle. T in Sekunden, u von 0 bis 1 */
function phasen(art) {
  const C = werte(art), ab = o => flugform(C, o), st = (F, o) => stelle(C, leer(), F, o);
  return {
    ruder: (T, stark = 0) => luftig(st(ab({ ph: T * C.schlag * ZP, kraft: 1, stark, T })), T),
    segeln: T => luftig(st(ab({ T }), { bank: .05 * sin(T * .7), gier: .22 * sin(T * .45) }), T),
    kreisen: (T, bank = .42) => luftig(st(ab({ T, kurve: bank }), { bank: bank + .03 * sin(T * .9), gier: -.25 * bank / .42 + .10 * sin(T * .5) }), T),
    ruetteln: T => luftig(st(ab({ ph: T * C.schlagRuettel * ZP, kraft: 1, ruettel: 1, T })), T),
    landen: u => { const r = mi(-1.35, 0, u); return luftig(st(landeform(C, r, u), { vor: kurve(C.land.vor, r) }), u * 2); }
  };
}
/* Wellenflug (vh.wellen { takt, zu [a, b, c, d], hoch, nick }): eine Schlagserie trägt den Vogel hoch, dann schießt er mit angelegten Flügeln im Bogen weiter.
   takt Sekunden je Welle (28 muss ein Vielfaches sein, damit der Dauerflug schließt), zu: Anteile der Welle, in denen sich die Flügel anlegen und wieder öffnen */
function wellenflug(C, T) {
  const W = C.wellen, u = ((T / W.takt) % 1 + 1) % 1, [a, b, c, d] = W.zu, zu = puls(u, a, b, c, d), tief = (d - 1 + a) / 2, w = ZP * (u - tief), F = flugform(C, { ph: u * W.takt * C.schlag * ZP, kraft: 1, T });
  for (const n of ["fl", "fr", "al", "ar", "hl", "hr", "vl", "vr", "pl", "pr", "last"]) F[n] *= 1 - zu; F.faecher = mi(F.faecher, .06, zu); F.schwanz = mi(F.schwanz, 0, zu); F.bob = mi(F.bob, 0, zu); F.steig += W.nick * sin(w);
  return luftig(stelle(C, leer(), F, { P: [0, -W.hoch * cos(w), 0], bank: .05 * sin(T * ZP / 7), gier: .12 * sin(T * ZP / 9.333) }), T);
}
/* Dauerflug auf der Stelle: rudern, segeln, rudern, kreisen, bei Rüttlern (vh.dauerRuettel) auch stehen. Wiederholt sich alle 28 Sekunden ohne Sprung */
function flug(T, { art, nurSegeln = false } = {}) {
  const C = werte(art); if (C.wellen && !nurSegeln) return wellenflug(C, T); if (C.haken.dauerflug) return C.haken.dauerflug(C, T, nurSegeln); const u = ((T % 28) + 28) % 28, rt = C.dauerRuettel ? puls(u, ...C.dauerRuettel) : 0, k = nurSegeln ? 0 : max(1 - C.segeln, 1 - auf(3.4, 4.6, u), puls(u, 11.5, 12.6, 14.4, 15.6), auf(26.6, 27.8, u), rt), kr = puls(u, 15.5, 18, 24, 26.5), rechts = floor(T / 28) % 2 ? -1 : 1, bank = (.40 * kr + .04 * sin(T * ZP / 7) * (1 - k)) * rechts;
  return luftig(stelle(C, leer(), flugform(C, { ph: T * C.schlag * ZP, kraft: k, ruettel: rt, T, kurve: bank }), { bank, P: [0, .8 * sin(T * ZP / 5.6) * (1 - k), 0], gier: -.5 * bank + .18 * sin(T * ZP / 9.3) * (1 - k) }), T);
}

/* Bogenflug kleiner Vögel: rasch schlagen und steigen, Flügel anlegen und im Wurfbogen durchsacken. vh.bogenflug 0 bis 1, vh.gleitflug: in der Pause offene Flügel (Star, Drossel) */
function bogen(C, T) {
  const b = C.bogenflug || 0, g = C.gleitflug || 0, m = max(b, g); if (!m) return null;
  const u = ((T / C.bogentakt) % 1 + 1) % 1, p = (u + .17) % 1, w = mi(.34, .54, m), z = auf(0, .11, p) * (1 - auf(w - .11, w, p)), h = C.bogenhub * max(b, .4 * g), o = ZP / C.bogentakt;
  return { falten: b >= g ? z : 0, kraft: b >= g ? 1 : 1 - z, y: h * cos(u * ZP), vy: -h * o * sin(u * ZP) };
}

/* ---------- Bahnstücke ---------- */
/* Bahn fünften Grades: Ort, Geschwindigkeit und Beschleunigung an beiden Enden vorgegeben */
function bahn(A, p1, v1, a1, T) {
  const K = [0, 1, 2].map(i => { const p = A.p[i], w = A.v[i], a = A.a[i], d = p1[i] - p - w * T - a * T * T / 2, e = (v1[i] - w - a * T) * T, f = (a1[i] - a) * T * T; return [p, w, a / 2, (10 * d - 4 * e + f / 2) / T ** 3, (-15 * d + 7 * e - f) / T ** 4, (6 * d - 3 * e + f / 2) / T ** 5]; });
  return { T, bei: t => ({ p: K.map(k => k[0] + t * (k[1] + t * (k[2] + t * (k[3] + t * (k[4] + t * k[5]))))), v: K.map(k => k[1] + t * (2 * k[2] + t * (3 * k[3] + t * (4 * k[4] + t * 5 * k[5])))), a: K.map(k => 2 * k[2] + t * (6 * k[3] + t * (12 * k[4] + t * 20 * k[5]))) }) };
}
/* Linkskurve: Kreis ab Richtung w (0 = +x, steigend nach links), davor und danach ein Übergang um W, in dem die Schräglage wächst oder abnimmt */
const W = .32, vorn = w => [cos(w), -sin(w)], links = w => [-sin(w), -cos(w)], richt = A => atan2(-A.v[2], A.v[0]);
function kreis(A, R, V, vy, T) { const p = A.p, w0 = richt(A), o = V / R, m = [p[0] - R * sin(w0), p[2] - R * cos(w0)]; return { T, o, bei: t => { const w = w0 + o * t, c = cos(w), s = sin(w); return { p: [m[0] + R * s, p[1] + vy * t, m[1] + R * c], v: [V * c, vy, -V * s], a: [-V * o * s, 0, -V * o * c] }; } }; }
function rampe(A, R, V, vy, rein) { const w = richt(A), T = 2 * W * R / V, w1 = w + W, f = vorn(rein ? w : w1), l = links(rein ? w : w1), a = V * T * (1 - W * W / 10), b = V * T * W / 3 * (rein ? 1 : -1), f1 = vorn(w1), l1 = links(w1), z = rein ? V * V / R : 0; return bahn(A, [A.p[0] + f[0] * a + l[0] * b, A.p[1] + (A.v[1] + vy) / 2 * T, A.p[2] + f[1] * a + l[1] * b], [V * f1[0], vy, V * f1[1]], [z * l1[0], 0, z * l1[1]], T); }

/* ---------- Werte je Art ---------- */
const PUTZ = { brust: { kd: .25, kn: -1.86, kr: .10, hv: 2.5, hh: -3.1, hs: .5, plust: .30, nick: .05 }, schulter: { kd: 1.75, kn: -.85, kr: .10, hv: -1.6, hh: -1.9, hs: 2.4, plust: .15, nick: .03 }, ruecken: { kd: 2.65, kn: -.55, kr: 0, hv: -2.8, hh: -1.4, hs: 1.5, plust: .2, nick: 0 }, fluegel: { kd: 1.68, kn: -1.0, kr: .28, hv: -1.5, hh: -2.8, hs: 3.4, plust: .15, nick: 0, roll: .03, fl: .38 } };
/* Die Grundwerte stammen vom Mäusebussard. Längen in Bauplan-cm, Winkel im Bogenmaß */
const VH = {
  schlag: 2.7, schlagAbflug: 3.0, schlagRuettel: 3.2, bremsschlag: 3.9,  // Flügelschläge je Sekunde
  nick: -.80,                                  // Rumpfneigung, bei der er waagerecht liegt
  V: 780, V2: 720, R: 1350, anstieg: 45, duck: .78,   // Reisetempo, Tempo beim Heimflug, Kreisradius, Steigen beim Kreisen, Sekunden Anlauf
  segeln: 1,                                   // 0: rudert immer (Enten), 1: gleitet beim Kreisen und Sinken
  ruettel: { anteil: .2, dauer: [3, 5] }, dauerRuettel: null,   // Anteil der Flüge mit Rütteln, Sekunden je Halt; dauerRuettel [a, b, c, d]: Fenster im Dauerflug
  /* Flug: hub, amp, hand (Armhaltung gleiten, rudern, bremsen/rütteln), dreh Verwindung, pfeil, last, faecher [gleiten, rudern, Zugabe beim Bremsen], bob Wippen, kopf [vor, hoch, Neigung] */
  flug: { hub: [.13, .10, .27], amp: [.50, .74, .36], hand: .19, dreh: [.02, .24], pfeil: [.04, .10], last: [.19, .10], faecher: [.72, .22, .9], bob: 1.25, kopf: [3.0, -1.7, -.08] },
  flugfuss: [[-11.6, -.4, 1.8], [8.6, -9.3, 3.5]],   // Fuß vom Hüftpunkt aus: angezogen unter dem Schwanz, gestreckt nach vorn
  flugzehen: [.8, 2.6],                        // Zehen im Flug: gekrümmt 0 bis 1, Kippung (3.1 gerade nach hinten, lange Beine)
  beinMax: 14.1,                               // längste Strecke Knie bis Fuß beim Aufsetzen
  bein: { rast: [1.6, 8.6, 1.1, .95, .55], streck: [-9.5, 3.4, -1.2, .55, 1.15] },   // Fuß angehoben: [x, y, z, Griff, Fänge vor], z für das linke Bein
  rufen: { offen: .54, takt: 1.75, n: 3, kehle: .1, kn: .06 },   // Schnabel offen, Sekunden je Ruf, höchstens so viele
  flink: 1,                                    // Faktor auf das Tempo von Kopf und Hals (kleine Vögel 1.4)
  kopfweit: 5,                                 // so weit darf der Kopf ausgleichen, wenn sich der Rumpf bewegt (lange Hälse 40)
  gang: null,                                  // laufen: { schritt, dauer, hub, ruck, max }, siehe schreiten
  putz: PUTZ, land: LAND, wellen: null,          // wellen: Wellenflug der Spechte, siehe wellenflug
  klettern: { takt: .52, schritt: 2.8, zurueck: 2.4, schlagwinkel: -.32 },   // nur Satz „specht“: Sekunden und Weg je Ruck hinauf und zurück, Neigung des Kopfes beim Treffer
  landtempo: 1, abtempo: 1,                    // Zeitmaß von Landung und Abheben: größer ist rascher
  zittertakt: 5.2, atemtakt: .42,              // Schütteln und Atmen je Sekunde
  haken: {}                                    // Funktionen der Art: flugform(A, regler), taten(werkzeug)
};
const misch = (a, b) => { if (!b || typeof b !== "object" || Array.isArray(b)) return b === undefined ? a : b; const r = { ...a }; for (const n in b) r[n] = misch(a?.[n], b[n]); return r; };
/* Eigene Funktionen von Artengruppen (vh.satz). Sie stehen hier als Code, weil die Seite kein eval erlaubt (CSP) */
const SAETZE = { /* Segler: Folge schneller flacher Schläge, dann lange Gleitstrecke auf leicht hängenden Sichelflügeln, in Kurven Hand weiter zurück. Takt 2,8 Sekunden (28 ist ein Vielfaches) */ segler: {
  flugform: function (A, r) { if (r.stark || r.brems || r.ruettel) return; const u = (((r.T || 0) % 2.8) + 2.8) % 2.8, t = (a, b) => { const x = Math.min(1, Math.max(0, (u - a) / (b - a))); return x * x * (3 - 2 * x); }, k = r.kraft || 0, g = t(.95, 1.2) * (1 - t(2.55, 2.8)) * k, m = (a, b) => a + (b - a) * g, kv = Math.min(1, Math.abs(r.kurve || 0) * 2.5);
    A.al = m(A.al, .12); A.ar = m(A.ar, .12); A.hl = m(A.hl, -.16); A.hr = m(A.hr, -.16); A.vl = m(A.vl, .02); A.vr = m(A.vr, .02); A.pl = m(A.pl, .14) + .10 * kv; A.pr = m(A.pr, .14) + .10 * kv; A.fl = m(A.fl, 1); A.fr = m(A.fr, 1); A.last = m(A.last, .14); A.bob *= 1 - g; A.faecher = Math.min(1, A.faecher + .35 * kv); }
}, /* Eisvogel: nickt ruckartig mit Kopf und Rumpf, lauert mit gesenktem Kopf aufs Wasser hinunter */ eisvogel: {
  taten: function (w) { return {
    nicken: { g: 3.5, d: function () { return .7 + this.n * .42 + .6; }, los: function () { this.n = 2 + Math.floor(w.zz() * 4); w.blick.kd = w.zw(-.9, .9); w.blick.kn = w.zw(-.2, .05); w.blick.kr = 0; }, tu: function (t) { const x = (t - .4) / .42, f = x - Math.floor(x), s = x > 0 && x < this.n ? w.puls(f, 0, .28, .4, .8) : 0; w.naechst = w.T + .8; w.Z.ky = 1.5 * s; w.Z.kx = -.3 * s; w.Z.nick = .07 * s; w.Z.duck = -.25 * s; w.Z.schwanz = .22 * s; } },
    lauern: { g: 3, d: function () { return 5 + w.zz() * 3; }, los: function () { this.kd = w.zw(-.7, .7); w.blick.kd = this.kd; w.blick.kn = -.6; w.blick.kr = 0; }, tu: function (t, d) { const e = w.puls(t, 0, .7, d - .8, d - .1), s = w.puls(t % 1.9, .2, .45, 1.1, 1.4); w.naechst = w.T + .8; w.Z.kn = -.62 * e - .12 * s * e; w.Z.kd = this.kd * e * (1 - .35 * s); w.Z.nick = -.20 * e; w.Z.kx = 1.3 * e; w.Z.ky = -.7 * e; w.Z.plust = .05; } }
  }; }
}, /* Kuckuck: ruft zweisilbig, Kopf gesenkt, Flügel hängen, Schwanz angehoben und gefächert */ kuckuck: {
  taten: function (w) { const R = w.C.rufen; return {
    rufen: { g: 2.6, d: function () { return 1.0 + this.n * R.takt + .8; }, los: function () { this.n = 3 + Math.floor(w.zz() * R.n); w.blick.kd = w.zw(-.5, .5); w.blick.kn = R.kn; w.blick.kr = 0; }, tu: function (t) { const x = (t - .8) / R.takt, i = Math.floor(x), f = x - i, an = w.puls(t, .05, .7, .8 + this.n * R.takt, 1.5 + this.n * R.takt), drin = t > .8 && i < this.n, ku = drin ? w.puls(f, 0, .06, .16, .26) : 0, kuk = drin ? w.puls(f, .32, .39, .52, .66) : 0, s = Math.max(ku, .85 * kuk); w.naechst = w.T + .8; w.Z.schnabel = R.offen * s; w.Z.kehle = R.kehle * Math.max(ku, kuk); w.Z.kn = w.blick.kn * an + .05 * ku - .04 * kuk; w.Z.kx = 1.2 * an; w.Z.ky = -.7 * an; w.Z.nick = -.20 * an - .03 * s; w.Z.h0 = w.Z.h1 = .85 * an; w.Z.schwanz = .30 * an + .04 * s; w.Z.faecher = .28 * an; w.Z.plust = .08 * an; } }
  }; }
}, /* Wiedehopf: stochert am Boden mit dem langen Schnabel, auf dem Ast nicht */ wiedehopf: {
  taten: function (w) { return {
    /* Haube wie einen Fächer aufstellen, kurz zeigen, wieder anlegen; beim Rufen halb */
    haube: { g: 2.2, d: function () { return w.zw(3, 5.5); }, los: function () { w.blick.kd = w.zw(-.6, .6); w.blick.kn = .05; w.blick.kr = 0; }, tu: function (t, d) { const e = w.puls(t, .1, .5, d - 1, d - .3); w.naechst = w.T + .8; w.Z.haube = e; w.Z.hh = .5 * e; w.Z.nick = .05 * e; } },
    ...(w.ast ? {} : { picken: { g: 4.5, d: function () { return 1.6 + this.n * .62; }, los: function () { this.n = 3 + Math.floor(w.zz() * 5); this.kd = w.zw(-.3, .3); w.blick.kd = 0; w.blick.kn = 0; w.blick.kr = 0; }, tu: function (t, d) { const e = w.puls(t, 0, .55, d - .7, d - .1), x = (t - .6) / .62, f = x - Math.floor(x), s = t > .6 && x < this.n ? w.puls(f, .05, .3, .5, .9) : 0, stoch = s * Math.sin(t * 2 * Math.PI * 7); w.naechst = w.T + .8; w.Z.halt = 1 - e; w.Z.kd = this.kd * e; w.Z.nick = -.40 * e - .12 * s; w.Z.kn = -.78 * e - .2 * s; w.Z.hv = 1.4 * e + .9 * s + .25 * stoch; w.Z.hh = -1.6 * e - 1.4 * s + .2 * stoch; w.Z.schnabel = .05 * s * Math.max(0, stoch); w.Z.duck = .25 * e; } } })
  }; }
}, falke: {
  taten: function (w) { return {
    wippen: { g: 2.5, d: function () { return 3.2; }, los: function () { w.blick.kd = w.zw(-.5, .5); w.blick.kn = -.12; w.blick.kr = 0; }, tu: function (t) { const e = w.puls(t, .2, .5, 2.2, 2.8), s = Math.sin(t * 2 * Math.PI * 1.9); w.naechst = w.T + .8; w.Z.ky = 1.2 * e * s; w.Z.kx = .5 * e * Math.max(0, s); w.Z.kn = w.blick.kn - .1 * e * s; w.Z.nick = -.05 * e * Math.max(0, -s); } },
    rufen: { g: 1.1, d: function () { return .5 + this.n * .2 + .5; }, los: function () { this.n = 4 + Math.floor(w.zz() * 7); w.blick.kd = w.zw(-.6, .6); w.blick.kn = .06; w.blick.kr = 0; }, tu: function (t) { const x = (t - .35) / .2, i = Math.floor(x), f = x - i, an = w.puls(t, .1, .35, .35 + this.n * .2, .6 + this.n * .2), e = t > .35 && i < this.n ? w.puls(f, 0, .3, .5, .95) : 0; w.naechst = w.T + .8; w.Z.schnabel = an * (.13 + .2 * e); w.Z.kehle = .12 * e; w.Z.kx = .7 * an; w.Z.kn = w.blick.kn + .05 * an; w.Z.nick = -.06 * an; w.Z.plust = .1 * an; w.Z.schwanz = -.06 * e; } }
  }; }
}, /* Krähenvögel: rufen mit Verbeugung und gespreiztem Schwanz, picken am Boden, wetzen den Schnabel am Ast */ kraehe: {
  taten: function (w) { const R = w.C.rufen; return {
    rufen: { g: 1.4, d: function () { return .6 + this.n * R.takt + .5; }, los: function () { this.n = Math.min(R.n, 2 + Math.floor(w.zz() * R.n)); w.blick.kd = w.zw(-.5, .5); w.blick.kn = R.kn; w.blick.kr = 0; }, tu: function (t) { const x = (t - .4) / R.takt, i = Math.floor(x), f = x - i, an = w.puls(t, .05, .4, .4 + this.n * R.takt, .8 + this.n * R.takt), e = t > .4 && i < this.n ? w.puls(f, 0, .22, .5, .92) : 0; w.naechst = w.T + .8; w.Z.schnabel = R.offen * e; w.Z.kehle = R.kehle * (.3 * an + .7 * e); w.Z.kx = 1.4 * an + 1.3 * e; w.Z.ky = -.6 * an - .9 * e; w.Z.kn = w.blick.kn - .10 * e; w.Z.nick = -.10 * an - .07 * e; w.Z.plust = .12 * an; w.Z.faecher = .10 * an + .16 * e; w.Z.schwanz = -.07 * e; } },
    ...(w.ast ? {} : { picken: { g: 3.2, d: function () { return 1.5 + this.n * .75; }, los: function () { this.n = 2 + Math.floor(w.zz() * 3); this.kd = w.zw(-.35, .35); w.blick.kd = 0; w.blick.kn = 0; w.blick.kr = 0; }, tu: function (t, d) { const e = w.puls(t, 0, .6, d - .75, d - .1), x = (t - .6) / .75, f = x - Math.floor(x), s = t > .6 && x < this.n ? w.puls(f, .05, .28, .36, .75) : 0; w.naechst = w.T + .8; w.Z.halt = 1 - e; w.Z.kd = this.kd * e; w.Z.nick = -.62 * e - .20 * s; w.Z.kn = -1.02 * e - .22 * s; w.Z.hv = 1.6 * e + 1.2 * s; w.Z.hh = -2.0 * e - 1.2 * s; w.Z.schnabel = .10 * s * (1 - s) * 4; w.Z.schwanz = .10 * e; } } }),
    ...(w.ast ? { wetzen: { g: 1.3, d: function () { return 3.2; }, los: function () { this.r = w.wurf(); w.blick.kd = 0; w.blick.kn = 0; w.blick.kr = 0; }, tu: function (t, d) { const e = w.puls(t, 0, .6, d - .8, d - .1), s = Math.sin(t * 2 * Math.PI * 1.5); w.naechst = w.T + .8; w.Z.halt = 1 - .8 * e; w.Z.kd = this.r * e * (.55 + .35 * s); w.Z.kr = this.r * e * .35 * s; w.Z.kn = -1.0 * e; w.Z.nick = -.70 * e; w.Z.hv = 2.0 * e; w.Z.hh = (-2.4 + .5 * s) * e; w.Z.schwanz = .10 * e; w.Z.hs = -this.r * .9 * s * e; } } } : {}),
    /* nur mit vh.schwanzwippen (Elster, Häher): zwei bis vier schnelle Schläge des Schwanzes nach oben */
    ...(w.C.schwanzwippen ? { schwanzwippen: { g: w.C.schwanzwippen, d: function () { return .4 + this.n * .42 + .5; }, los: function () { this.n = 2 + Math.floor(w.zz() * 3); }, tu: function (t) { const x = (t - .2) / .42, f = x - Math.floor(x), s = x > 0 && x < this.n ? w.puls(f, 0, .3, .4, 1) : 0; w.Z.schwanz = .34 * s; w.Z.nick = -.07 * s; w.Z.faecher = .08 * s; } } } : {})
  }; }
}, /* Eulen: der Kopf dreht weit und langsam, dazu träges Blinzeln, Peilen im Kreis, Dösen, Rufen mit geblähter Kehle. Rufreihe der Art in vh.rufen.reihe: [[Beginn, Dauer], …] in Sekunden, ohne Angabe der Waldkauz; vh.kopfdreh: größte Drehung */ eule: {
  taten: function (w) { const Z = w.Z, R = w.C.rufen, WEIT = Math.min(2.35, w.C.kopfdreh || 2.3), REIHE = R.reihe || [[0, 1.1], [3.0, .28], [3.5, .16], [3.75, .16], [4.0, .16], [4.25, 1.3]], ENDE = REIHE.reduce(function (a, x) { return Math.max(a, x[0] + x[1]); }, 0);
    /* von einem Blick zum nächsten: je weiter, desto länger, beim Drehen fallen die Augen oft kurz zu */
    const wende = function (x, t, zu) { const d = .55 + .62 * Math.abs(x.nach - x.von); w.naechst = w.T + 1; Z.kd = w.mi(x.von, x.nach, w.auf(0, d, t - x.t)); if (zu) Z.lid = Math.max(Z.lid, w.puls(t - x.t, 0, .16, .30, .62)); return d; }, ziel = function (x, t, nach) { x.von = Z.kd == null ? w.blick.kd : Z.kd; x.nach = nach; x.t = t; };
    return {
    schauen: { g: 6, d: function () { return w.zw(9, 17); }, los: function () { this.von = w.blick.kd; this.nach = w.zw(-1.3, 1.3); this.t = 0; this.zu = 1; this.n = w.zw(2.6, 5); this.kn = w.zw(-.14, .05); this.kr = 0; }, tu: function (t, d) { if (t > this.n && t < d - 2.5) { Z.kd = this.nach; let k; do k = w.zw(-1.6, 1.6); while (Math.abs(k - this.nach) < .4); ziel(this, t, k); this.zu = w.zz() < .5; this.kn = w.zw(-.2, .07); this.kr = w.zz() < .3 ? w.zw(-.22, .22) : 0; this.n = t + w.zw(2.8, 6); } wende(this, t, this.zu); Z.kn = this.kn; Z.kr = this.kr; w.blick.kd = this.nach; w.blick.kn = this.kn; w.blick.kr = this.kr; } },
    /* erst weit zur einen, dann über die Mitte weit zur anderen Seite, am Ende wieder nach vorn */
    kopfdrehen: { g: 1.6, d: function () { return 10.5; }, los: function (r) { this.r = r === 1 || r === -1 ? r : w.wurf(); this.w = [this.r * w.zw(.9, 1) * WEIT, -this.r * w.zw(.75, 1) * WEIT, w.zw(-.2, .2)]; this.i = -1; this.von = w.blick.kd; this.nach = this.von; this.t = 0; }, tu: function (t) { const i = t < 3.4 ? 0 : t < 8 ? 1 : 2; if (i !== this.i) { this.i = i; Z.kd = this.nach; if (i === 0) Z.kd = this.von; ziel(this, t, this.w[i]); } wende(this, t, true); Z.kn = .03; w.blick.kd = this.nach; w.blick.kn = 0; w.blick.kr = 0; } },
    peilen: { g: 1.8, d: function () { return 1.4 + this.n * 1.25; }, los: function () { this.n = 2 + Math.floor(w.zz() * 2); this.r = w.wurf(); this.auf = w.zz() < .4; w.blick.kd = w.zw(-.7, .7); w.blick.kn = w.zw(-.25, 0); w.blick.kr = 0; }, tu: function (t, d) { const e = w.puls(t, .1, .8, d - .8, d - .1), a = this.r * (t - .4) / 1.25 * 2 * Math.PI; w.naechst = w.T + 1; Z.kz = this.auf ? 0 : 1.9 * e * Math.sin(a); Z.ky = (this.auf ? 1.5 : 1.0) * e * Math.cos(a); Z.kx = .7 * e; Z.kr = this.auf ? 0 : .10 * e * Math.sin(a); } },
    blinzeln: { g: 2.4, d: function () { return 3.6; }, los: function () { this.zwei = w.zz() < .4; }, tu: function (t) { w.naechst = w.T + 1; Z.lid = Math.max(w.puls(t, .3, .8, 1.1, 1.8), this.zwei ? w.puls(t, 2.0, 2.3, 2.45, 2.9) : 0); Z.plust = .12; Z.kn = w.blick.kn - .04 * w.puls(t, .3, .9, 1.2, 2); } },
    rufen: { g: 1.1, d: function () { return ENDE + 1.6; }, los: function () { w.blick.kd = w.zw(-.5, .5); w.blick.kn = R.kn; w.blick.kr = 0; }, tu: function (t) { const x = t - .7, an = w.puls(t, .05, .7, ENDE + .7, ENDE + 1.4); let e = 0; for (const [a, l] of REIHE) e = Math.max(e, w.puls(x, a, a + Math.min(.16, l * .4), a + l * .75, a + l + .10)); w.naechst = w.T + .8; Z.schnabel = R.offen * e; Z.kehle = R.kehle * (.35 * an + .65 * e); Z.nick = -.10 * an - .03 * e; Z.kx = .8 * an + .3 * e; Z.kn = w.blick.kn - .05 * e; Z.plust = .18 * an; Z.schwanz = -.06 * an; Z.lid = .30 * an; } },
    /* aufgeplustert, Kopf eingezogen, Augen zu, zwischendurch ein müder Blick */
    schlafen: { g: 1.2, d: function () { return w.zw(14, 24); }, los: function () { w.blick.kd = w.zw(-.35, .35); w.blick.kn = -.10; w.blick.kr = w.zw(-.06, .06); this.b = w.zw(6, 10); }, tu: function (t, d) { const e = w.puls(t, .3, 3, d - 2.2, d - .4), wach = w.puls(t, this.b, this.b + .7, this.b + 1.4, this.b + 2.4); w.naechst = w.T + 1.5; Z.lid = e * (1 - .55 * wach); Z.plust = .34 * e; Z.duck = .8 * e; Z.kn = w.blick.kn * e; Z.ky = -.6 * e; } },
    /* nur mit vh.schwanzschlag (Sperlingskauz): der Schwanz ruckt hoch und zur Seite, fällt langsamer zurück, dazwischen kleine Pausen; die Zahl ist das Gewicht, 1 = oft */
    ...(w.C.schwanzschlag ? { schwanzwippen: { g: 3 * w.C.schwanzschlag, d: function () { return .3 + this.n * .62 + .5; }, los: function () { this.n = 2 + Math.floor(w.zz() * 4); this.r = w.wurf(); }, tu: function (t) { const x = (t - .2) / .62, i = Math.floor(x), f = x - i, drin = x > 0 && i < this.n, s = drin ? w.puls(f, 0, .20, .32, .95) : 0, q = this.r * (i % 2 ? -1 : 1); Z.schwanz = (i % 3 === 2 ? .30 : .52) * s; Z.schwanzs = .24 * q * s; Z.faecher = .16 * s; Z.nick = -.05 * s; } } } : {})
  }; }
}, /* Tauben: gurren mit geblähtem Hals und geschlossenem Schnabel, je Strophe fünf Silben mit kleinem Nicken; picken nur am Boden */ taube: {
  taten: function (w) { const R = w.C.rufen; return {
    rufen: { g: 1.5, d: function () { return .7 + this.n * R.takt + .7; }, los: function () { this.n = 3 + Math.floor(w.zz() * Math.max(1, R.n - 2)); w.blick.kd = w.zw(-.5, .5); w.blick.kn = R.kn; w.blick.kr = 0; }, tu: function (t) { const x = (t - .5) / R.takt, i = Math.floor(x), f = x - i, an = w.puls(t, .05, .6, .5 + this.n * R.takt, 1.1 + this.n * R.takt), drin = t > .5 && i < this.n, lang = i % 5 === 1, e = drin ? w.puls(f, 0, .2, lang ? .7 : .42, lang ? .98 : .7) : 0; w.naechst = w.T + .8; w.Z.schnabel = 0; w.Z.kehle = R.kehle * (.45 * an + .55 * e); w.Z.kn = w.blick.kn - .14 * an - .12 * e; w.Z.kx = .5 * an + .3 * e; w.Z.ky = -.7 * an - .5 * e; w.Z.hv = .5 * an + .4 * e; w.Z.hh = -.9 * an - .8 * e; w.Z.nick = -.07 * an - .06 * e; w.Z.plust = .22 * an + .14 * e; w.Z.schwanz = -.04 * e; } },
    ...(w.ast ? {} : { picken: { g: 4, d: function () { return 1.2 + this.n * .55; }, los: function () { this.n = 3 + Math.floor(w.zz() * 5); this.kd = w.zw(-.35, .35); w.blick.kd = 0; w.blick.kn = 0; w.blick.kr = 0; }, tu: function (t, d) { const e = w.puls(t, 0, .45, d - .6, d - .1), x = (t - .45) / .55, f = x - Math.floor(x), s = t > .45 && x < this.n ? w.puls(f, .05, .3, .38, .75) : 0; w.naechst = w.T + .8; w.Z.halt = 1 - e; w.Z.kd = this.kd * e; w.Z.nick = -.50 * e - .18 * s; w.Z.kn = -.85 * e - .35 * s; w.Z.hv = 1.4 * e + 1.3 * s; w.Z.hh = -1.6 * e - 1.8 * s; w.Z.schnabel = .08 * s * (1 - s) * 4; w.Z.schwanz = .12 * e; } } })
  }; }
}, /* Hühnervögel: picken am Boden, den Kopf hoch und sichern, rufen aufrecht mit kurzem Flügelschwirren, Balz (nur mit vh.balz); im Flug Schlagfolgen und Gleiten auf gewölbten Flügeln */ huhn: {
  flugform: function (A, r) { const u = (((r.T || 0) % 2.2) + 2.2) % 2.2, t = (a, b) => { const x = Math.min(1, Math.max(0, (u - a) / (b - a))); return x * x * (3 - 2 * x); }, g = t(1.15, 1.4) * (1 - t(1.9, 2.18)) * (r.kraft || 0) * (1 - (r.stark || 0)) * (1 - (r.brems || 0)) * (1 - (r.ruettel || 0)), m = (a, b) => a + (b - a) * g;
    A.al = m(A.al, -.02); A.ar = m(A.ar, -.02); A.hl = m(A.hl, -.30); A.hr = m(A.hr, -.30); A.vl = m(A.vl, .04); A.vr = m(A.vr, .04); A.pl = m(A.pl, .02); A.pr = m(A.pr, .02); A.fl = m(A.fl, 1); A.fr = m(A.fr, 1); A.last = m(A.last, .16); A.bob *= 1 - g; },
  taten: function (w) { const R = w.C.rufen, B = w.C.balz && { schwanz: 1.35, faecher: 1, hals: 3, nick: .2, fluegel: .45, takt: 1.1, ...w.C.balz }; return {
    ...(w.ast ? {} : { picken: { g: 5, d: function () { return 1.3 + this.n * .5; }, los: function () { this.n = 2 + Math.floor(w.zz() * 6); this.kd = w.zw(-.4, .4); w.blick.kd = 0; w.blick.kn = 0; w.blick.kr = 0; }, tu: function (t, d) { const e = w.puls(t, 0, .45, d - .55, d - .05), x = (t - .45) / .5, f = x - Math.floor(x), s = t > .45 && x < this.n ? w.puls(f, .05, .28, .36, .72) : 0; w.naechst = w.T + .8; w.Z.halt = 1 - e; w.Z.kd = this.kd * e; w.Z.nick = -.64 * e - .14 * s; w.Z.kn = -.75 * e - .35 * s; w.Z.hv = 3.0 * e + .8 * s; w.Z.hh = -6.6 * e - 3.0 * s; w.Z.duck = 1.9 * e; w.Z.schnabel = .09 * s * (1 - s) * 4; w.Z.schwanz = .02 * e; } } }),
    sichern: { g: 2, d: function () { return w.zw(4, 7); }, los: function () { w.blick.kd = w.zw(-.8, .8); w.blick.kr = 0; w.blick.kn = 0; }, tu: function (t, d) { const e = w.puls(t, 0, .35, d - .8, d - .1); w.schau(1.6, -.04, .10, 1.7, .5); w.Z.hh = 3.2 * e; w.Z.hv = -.6 * e; w.Z.nick = .16 * e; w.Z.duck = -.5 * e; w.Z.schwanz = -.06 * e; } },
    rufen: { g: 1.2, d: function () { return .7 + this.n * R.takt + (w.C.schwirr ? 1.4 : .5); }, los: function () { this.n = 1 + Math.floor(w.zz() * R.n); w.blick.kd = w.zw(-.5, .5); w.blick.kn = R.kn; w.blick.kr = 0; }, tu: function (t) { const ende = .4 + this.n * R.takt, x = (t - .4) / R.takt, i = Math.floor(x), f = x - i, an = w.puls(t, .05, .45, ende, ende + .35), e = t > .4 && i < this.n ? w.puls(f, 0, .18, .55, .9) : 0, s = w.C.schwirr ? w.puls(t, ende + .2, ende + .4, ende + .9, ende + 1.15) : 0; w.naechst = w.T + .8; w.Z.schnabel = R.offen * e; w.Z.kehle = R.kehle * (.3 * an + .7 * e); w.Z.hh = 2.4 * an + .5 * e; w.Z.kn = w.blick.kn + .12 * e + .1 * an; w.Z.nick = .24 * an + .30 * s; w.Z.plust = .1 * an; w.Z.schwanz = -.12 * an; if (s > .01) { w.flg(true, .75 * s, .35 * s, .1 * s); w.flg(false, .75 * s, .35 * s, .1 * s); } w.Z.schwirr = s * (w.C.schwirr || 0); } },
    ...(B ? { balz: { g: 1.6, d: function () { return w.zw(9, 14); }, los: function () { w.blick.kd = w.zw(-.4, .4); w.blick.kn = 0; w.blick.kr = 0; }, tu: function (t, d) { const e = w.puls(t, .1, 1.2, d - 1.4, d - .2), x = (t - 1.4) / B.takt, f = x - Math.floor(x), s = t > 1.4 && t < d - 1.6 ? w.puls(f, 0, .2, .5, .85) : 0; w.naechst = w.T + .8; w.Z.schwanz = B.schwanz * e; w.Z.faecher = B.faecher * e; w.Z.hh = B.hals * e + .6 * s; w.Z.hv = .6 * s; w.Z.kn = .45 * e + .15 * s; w.Z.nick = B.nick * e; w.Z.schnabel = R.offen * .8 * s; w.Z.kehle = R.kehle * (.6 * e + .4 * s); w.Z.plust = .35 * e; w.Z.kd = w.blick.kd + .2 * e * Math.sin(t * .9); if (e > .01) { w.flg(true, B.fluegel * e, -.42 * e, -.5 * e); w.flg(false, B.fluegel * e, -.42 * e, -.5 * e); } } } } : {})
  }; }
}, /* Spechte: sitzen „liegend“ am Stamm (y = 0 Stammoberfläche, +x oben). Sie rucken hoch und wieder zurück, klopfen, trommeln, rufen. Z.stk Rumpf und Z.stf Füße entlang des Stamms, Z.sth Füße und Schwanz lösen,
   Z.hieb Kopf: 1 Schnabel am Stamm, -1 weit ausgeholt. Alle vier wirken ohne Verzögerung */ specht: {
  taten: function (w) { const R = w.C.rufen, K = w.C.klettern, still = function () { w.blick.kd = 0; w.blick.kn = 0; w.blick.kr = 0; w.naechst = w.T + .8; }; return {
    schauen: { g: 4.5, d: function () { return w.zw(6, 12); }, tu: function () { w.schau(1.35, -.12, .42, 4.2); } },
    klettern: { g: 3.4, d: function () { return .5 + (this.n + this.m) * K.takt + this.p + .5; }, los: function () { this.n = 2 + Math.floor(w.zz() * 2); this.m = Math.round(this.n * K.schritt / K.zurueck); this.p = w.zw(1.2, 2.6); this.q = w.zw(-.8, .8); still(); w.blick.kn = .18; }, tu: function (t) {
      const h = (t - .3) / K.takt, r = (t - .3 - this.n * K.takt - this.p) / K.takt, hoch = h < this.n || r < 0, x = hoch ? Math.min(Math.max(h, 0), this.n) : Math.min(r, this.m), i = Math.floor(x), f = x - i, s = hoch ? K.schritt : -K.zurueck * this.n * K.schritt / (this.m * K.zurueck), a = hoch ? 0 : this.n * K.schritt;
      const auf1 = function (a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
      w.Z.stk = a + s * (i + (hoch ? auf1(.10, .58, f) : auf1(.16, .62, f))); w.Z.stf = a + s * (i + auf1(.34, .60, f)); w.Z.sth = f > .28 && f < .66 ? Math.sin(Math.PI * (f - .28) / .38) : 0;
      const e = x > 0 && f > 0 ? Math.sin(Math.PI * Math.min(1, f / .7)) : 0; w.Z.duck = -.5 * e; w.Z.ky = .5 * e; if (h > this.n + .3 && r < 0) { w.blick.kd = this.q; w.blick.kn = .22; } else if (r >= 0) { w.blick.kd = this.q * .7; w.blick.kn = -.05; } } },
    klopfen: { g: 3, d: function () { return .5 + this.n * this.p + .5; }, los: function () { this.n = 3 + Math.floor(w.zz() * 5); this.p = w.zw(.42, .72); still(); }, tu: function (t) {
      const x = (t - .4) / this.p, f = (x - Math.floor(x)) * this.p; w.naechst = w.T + .8; w.blick.kd = w.blick.kn = 0; const an = w.puls(t, .05, .4, .4 + this.n * this.p - .05, .75 + this.n * this.p);
      /* ausholen, zuschlagen in vier Hundertsteln, zurückfedern */ const hol = w.puls(f, 0, .20, .20, .245), hin = w.puls(f, .205, .25, .262, .40); w.Z.hieb = x < 0 || x >= this.n ? .18 * an : -.75 * hol + hin + .18 * an * (1 - hol) * (1 - hin); w.Z.nick = -.02 * an; w.Z.plust = 0; } },
    trommeln: { g: 1.2, d: function () { return .7 + this.n * (this.l + this.p); }, los: function () { this.n = 1 + Math.floor(w.zz() * 2.4); this.l = R.wirbel || .7; this.p = w.zw(1.6, 2.6); still(); }, tu: function (t) {
      const g = t - .5, x = Math.max(0, Math.floor(g / (this.l + this.p))), f = g - x * (this.l + this.p), an = x < this.n ? w.puls(f, -.25, 0, this.l - .02, this.l + .25) : 0, vor = w.puls(t, .1, .5, this.n * (this.l + this.p) - this.p + .5, this.n * (this.l + this.p) - this.p + .9); w.naechst = w.T + .8; w.blick.kd = w.blick.kn = 0;
      const wirbel = t > .5 && f < this.l && x < this.n; w.Z.hieb = Math.max(.42 * vor, .42 * vor + an * (wirbel ? .40 + .18 * Math.cos(f * 2 * Math.PI * (R.schlaege || 13)) : .30)); } },
    rufen: { g: 1.2, d: function () { return .5 + this.n * R.takt + .5; }, los: function () { this.n = Math.max(1, Math.round(R.n * w.zw(.5, 1))); still(); w.blick.kd = w.zw(-.7, .7); w.blick.kn = R.kn; }, tu: function (t) {
      const x = (t - .4) / R.takt, i = Math.floor(x), f = (x - i) * R.takt / R.laut, an = w.puls(t, .1, .4, .4 + this.n * R.takt, .7 + this.n * R.takt), e = t > .4 && i < this.n ? w.puls(f, 0, .3, .5, 1) : 0; w.naechst = w.T + .8; w.Z.schnabel = R.offen * e; w.Z.kehle = R.kehle * e; w.Z.ky = .7 * an + .5 * e; w.Z.kx = .5 * an + .4 * e; w.Z.kn = w.blick.kn + .05 * e; w.Z.schwanz = .02 * e; } },
    /* am Stamm ohne Bein: ein Flügel öffnet sich zur Seite */
    strecken: { g: .6, d: function () { return 4.6; }, los: function (r) { this.r = r === 1 || r === "rechts" ? 1 : r === -1 || r === "links" ? -1 : w.wurf(); }, tu: function (t, d) { const e = w.puls(t, .4, 1.3, d - 1.7, d - .6); w.flg(this.r > 0, .92 * e, -.05 * e, -.12 * e, .35 * e, 0); w.Z.faecher = .6 * e; w.Z.ky = .6 * e; w.schau(.7, -.05, .2, 5, 2); } }
  }; }
}, /* Ufervögel (Watvögel, Möwen, Reiher, Störche): picken, stochern, säbeln, lauern und zustoßen, klappern, Pfahlstellung, wippen, schlafen. Auf dem Wasser wie die Schwimmvögel */ ufer: {
  taten: function (w) { const Z = w.Z, C = w.C, SK = C.SK, HU = SK.HUEFTE, HH = SK.HALS_H, HA = SK.HALS_A, N = C.halslang || 12, ROH = w.ROH, P = C.pick; if (w.nass) return { ...SAETZE.schwimmer.taten(w), strecken: null };
    const T = {}, still = function () { w.blick.kd = w.blick.kn = w.blick.kr = 0; w.naechst = w.T + .8; }, dr = function (x, y, a) { return [x * cos(a) - y * sin(a), x * sin(a) + y * cos(a)]; }, V = [SK.SPITZE[0] - HH[0], SK.SPITZE[1] - HH[1]], sw = atan2(SK.SPITZE[1] - SK.KIEFER[1], SK.SPITZE[0] - SK.KIEFER[0]);
    /* Haltung, in der die Schnabelspitze in Höhe y im Abstand t vor der Hüfte steht, Schnabel im Winkel a: Der Rumpf neigt sich und geht in die Knie, bis der Hals reicht */
    /* t = 0: Abstand selbst wählen, so dass der Hals schräg nach vorn unten reicht (steil 0 bis 1) */ const hin = function (y, t, a, kd, steil) { const kn = a - sw, r = dr(V[0], V[1], kn), h = y - r[1], st = steil || P.steil || .72; let D = t - r[0], nick = 0, duck = 0; for (let i = 0; i < 90 && !t; i++) { const b = dr(HA[0] - HU[0], HA[1] - HU[1], nick), f = HU[1] + b[1] - duck - h; if (f < N * .93 * st || i === 89) { D = b[0] + sqrt(max(.1, N * N * .86 - f * f)); T.t = D + r[0]; return { nick, duck, kn, kd, kx: HU[0] + D * cos(kd) - HH[0], ky: h - HH[1], kz: -D * sin(kd) }; } if (nick > -(P.nick ?? .85)) nick -= .03; else duck += .15; } for (let i = 0; i < 60; i++) { const b = dr(HA[0] - HU[0], HA[1] - HU[1], nick); if (hypot(D - b[0], h - HU[1] - b[1] + duck) < N * .93) break; if (nick > -(P.nick ?? .85)) nick -= .03; else duck += .15; if (duck > (SK.KNIE[1] - SK.FERSE[1]) * .8) break; } return { nick, duck, kn, kd, kx: HU[0] + D * cos(kd) - HH[0], ky: h - HH[1], kz: -D * sin(kd) }; };
    const setz = function (A, e) { for (const n in A) Z[n] = A[n] * e; }, dazu = function (A, B, e) { for (const n in A) ROH[n] = (ROH[n] || 0) + (B[n] - A[n]) * e; };
    /* Hals kurz oder lang: Kopf a * Halslänge vor und b * Halslänge über dem Halsansatz, Schnabel im Winkel s */
    const kopf = function (a, b, s) { const kn = s - sw; return { kx: HA[0] + a * N - HH[0], ky: HA[1] + b * N - HH[1], kn }; };
    Object.assign(T, { haengen: null, lockern: null, peilen: null,
      schlafen: { g: .5, d: function () { return w.zw(11, 18); }, los: function () { this.r = w.wurf(); this.i = w.zz() < .5 ? 0 : 1; }, tu: function (t, d) { const e = w.puls(t, .2, 1.9, d - 2.1, d - .4), S = C.schlaf; still(); Z.kd = this.r * (S.kd || 0) * -e; Z.kn = S.kn * e; Z.hv = S.hv * e; Z.hh = S.hh * e; Z.hs = this.r * (S.hs || 0) * e; Z.halt = 1 - e; Z.plust = (S.plust || .3) * e; Z.lid = w.puls(t, 1.8, 2.6, d - 2.6, d - 2) * (.55 + .45 * Math.sign(sin(t * .9 + 1))); const b = w.puls(t, 2, 3, d - 2.4, d - 1.4), v = this.i ? 1 : -1; w.hebe(this.i, "rast", b); Z.sz = v * SK.FUSS[2] * .85 * w.puls(t, 1, 2.2, d - 1.6, d - .5); Z.roll = v * .03 * b; } } });
    if (w.ast) return T;
    if (P.g !== 0) T.picken = { g: P.g || 3.4, d: function () { return 1.1 + this.n * P.takt; }, los: function () { this.n = 2 + floor(w.zz() * P.n); this.kd = w.zw(-.45, .45); const a = P.winkel; this.b = hin(-(P.tief || 0), 0, a, this.kd); const q = T.t; delete T.t; this.a = hin(P.hoch, q, a, this.kd); if (P.saebeln) { this.a = hin(.1, q, a, 0); this.l = hin(.1, q, a, P.saebeln); this.m = hin(.1, q, a, -P.saebeln); } },
      tu: function (t, d) { const e = w.puls(t, 0, .55, d - .6, d - .1); still(); setz(this.a, e); if (P.saebeln) { const s = sin((t - .5) / P.takt * PI) * w.puls(t, .4, .8, d - .9, d - .5); dazu(this.a, s > 0 ? this.l : this.m, abs(s)); ROH.schnabel = .05 * e; return; }
        const x = (t - .5) / P.takt, i = floor(x), f = x - i; if (x > 0 && i < this.n) { const k = P.stiche || 1, g = f * k % 1, s = k > 1 ? w.puls(f, 0, .12, .82, 1) * (.72 + .28 * cos(g * ZP)) : w.puls(f, .05, .32, .42, .8); dazu(this.a, this.b, s); ROH.schnabel = (P.schnabel ?? .10) * w.puls(f, .1, .28, .36, .5); } } };
    if (C.lauern) { const L = C.lauern; T.lauern = { g: L.g || 2.4, d: function () { return this.s + 2.6; }, los: function () { this.s = w.zw(3.5, 7); this.kd = w.zw(-.35, .35); this.a = { ...kopf(L.vor ?? .34, L.hoch ?? .30, L.winkel ?? -.45), nick: L.nick ?? -.10, duck: L.duck || 0, kd: this.kd }; this.b = hin(-1.5, 0, L.stoss ?? -.95, this.kd, L.steil || .6); delete T.t; }, tu: function (t, d) { const u = t - this.s, e = w.puls(t, 0, 1.6, d - 1.0, d - .1), s = w.auf(0, .13, u) * (1 - w.auf(.38, 1.0, u)); still(); setz(this.a, e); Z.nick -= .06 * w.auf(-1.2, 0, u) * e; dazu({ ...this.a, kz: 0 }, this.b, s); ROH.schnabel = .28 * w.puls(u, .02, .09, .12, .2) + .10 * w.puls(u, .9, 1.1, 1.3, 1.5); Z.kehle = .5 * w.puls(u, .9, 1.2, 1.5, 2); if (u > .9) { const h = w.puls(u, .9, 1.2, 1.7, 2.2); ROH.kn = (ROH.kn || 0) + .55 * h; } w.H.posen = s > 0 ? { stoss: s } : null; } }; }
    if (C.klappern) T.klappern = { g: C.klappern.g || 1.2, d: function () { return 5.2; }, los: function () { this.a = kopf(.42, .55, -.9); this.b = kopf(-.55, .50, 2.5); }, tu: function (t, d) { const a = w.puls(t, 0, .7, 1.1, 2.0), b = w.puls(t, 1.1, 2.1, 3.7, 4.8), k = w.puls(t, .5, .8, 3.9, 4.4); still(); for (const n of ["kx", "ky", "kn"]) Z[n] = this.a[n] * a + this.b[n] * b; ROH.schnabel = .13 * k * (.5 - .5 * cos(t * ZP * 7.5)); Z.kehle = .25 * k; Z.h0 = Z.h1 = .3 * b; Z.nick = .05 * b; Z.schwanz = .10 * b; } };
    if (C.pfahl) T.pfahl = { g: C.pfahl.g || 1.6, d: function () { return w.zw(6, 10); }, los: function () { const Q = C.pfahl; this.a = kopf(Q.vor ?? .10, Q.hoch ?? .97, Q.winkel ?? 1.42); }, tu: function (t, d) { const e = w.puls(t, .1, 1.8, d - 2, d - .3), s = .5 * sin(t * 1.1) * e; still(); setz(this.a, e); Z.nick = (C.pfahl.nick ?? .42) * e; Z.kz = s; Z.sz = s * .5; Z.schlank = e; } };
    if (C.dommeln) T.dommeln = { g: C.dommeln.g || 1.0, d: function () { return 1.2 + this.n * 1.9; }, los: function () { this.n = 2 + floor(w.zz() * 2); this.a = kopf(.45, .42, -.25); }, tu: function (t, d) { const e = w.puls(t, 0, .8, d - .8, d - .1), x = (t - .8) / 1.9, f = x - floor(x), an = x > 0 && x < this.n ? 1 : 0, l = an * w.puls(f, .05, .4, .5, .6), s = an * w.puls(f, .5, .58, .7, .9); still(); setz(this.a, e); Z.kehle = 1.6 * l + .5 * s; Z.plust = .25 * l; ROH.nick = -.06 * s; ROH.kx = 1.2 * s; ROH.schnabel = .05 * s; } };
    /* Hinterkörper wippt (Flussuferläufer) oder der ganze Vogel knickst (Rotschenkel, Regenpfeifer) */
    if (C.wippen) { const W = C.wippen; T[W.knicks ? "knicksen" : "wippen"] = { g: W.g || 2, d: function () { return w.zw(2.4, 4.5); }, los: function () { this.v = w.zw(-.5, .5); }, tu: function (t, d) { const e = w.puls(t, .1, .4, d - .5, d - .1); w.schau(.7, -.1, .05, 3, 1); if (W.knicks) { const f = t / (W.takt || 1.1) % 1, s = w.puls(f, .1, .22, .26, .42); ROH.nick = .11 * s * e; ROH.ky = 1.5 * s * e; ROH.kn = .10 * s * e; } else { const s = sin(t * ZP * (W.takt || 1.9)); ROH.nick = (W.weit || .10) * s * e; ROH.schwanz = .10 * s * e; } } }; }
    if (C.rufen.jauchzen) T.rufen = { g: 1.3, d: function () { return 1.5 + this.n * .55 + .6; }, los: function () { this.n = 4 + floor(w.zz() * 4); this.a = kopf(.62, .34, -1.0); this.b = kopf(.62, .74, .55); }, tu: function (t, d) { const a = w.puls(t, 0, .5, .7, 1.4), b = w.puls(t, .8, 1.5, d - .8, d - .1), x = (t - 1.4) / .55, f = x - floor(x), s = x > 0 && x < this.n ? w.puls(f, 0, .2, .45, .85) : 0; still(); for (const n of ["kx", "ky", "kn"]) Z[n] = this.a[n] * a + this.b[n] * b; Z.nick = -.10 * a + .06 * b; ROH.schnabel = C.rufen.offen * (.25 * b + .75 * s); Z.kehle = .35 * s; ROH.ky = .5 * s; } };
    return T; }
}, /* Schwimmvögel (Enten, Gänse, Taucher, Rallen): schwimmen, gründeln, tauchen, weiden, schlafen mit dem Schnabel im Rücken, sich aufrichten und mit den Flügeln schlagen */ schwimmer: {
  taten: function (w) { const Z = w.Z, C = w.C, S = C.schwimmer || {}, FK = C.flug.kopf, still = function () { w.blick.kd = w.blick.kn = w.blick.kr = 0; w.naechst = w.T + .8; };
    /* Kopf nach unten zum Futter: we [vor, hoch, Rumpfneigung, Kopfneigung] aus der Art, k mal schnappen */
    const futter = function (we, e, s) { still(); Z.halt = 1 - e; Z.hals = .85 * e; Z.nick = we[2] * e; Z.hv = we[0] * e; Z.hh = (we[1] - .7 * s) * e; Z.kn = (we[3] - .10 * s) * e; };
    const T = { suchen: null, haengen: null, peilen: null, lockern: null, ...(w.nass ? { bein: null, strecken: null } : {}),
    schlafen: { g: .8, d: function () { return w.zw(11, 18); }, los: function () { this.r = w.wurf(); }, tu: function (t, d) { const e = w.puls(t, .2, 1.8, d - 2, d - .4), P = S.schlaf || C.putz.ruecken; still(); Z.kd = this.r * (P.kd ?? 2.8) * e; Z.kn = (P.kn ?? -.3) * e; Z.hv = P.hv * e; Z.hh = P.hh * e; Z.hs = -this.r * P.hs * e; Z.halt = 1 - e; Z.plust = .28 * e; Z.lid = w.puls(t, 1.8, 2.6, d - 2.6, d - 2) * (.5 + .5 * Math.sign(Math.sin(t * .9 + 1))); Z.nick = .02 * e; } },
    fluegelschlagen: { g: .5, d: function () { return 4.2; }, tu: function (t, d) { const e = w.puls(t, .1, .9, d - 1.5, d - .5); still(); Z.nick = (S.richt || .62) * e; Z.fl = Z.fr = e; Z.al = Z.ar = .30 * e; Z.hl = Z.hr = .2 * e; Z.vl = Z.vr = .25 * e; Z.flattern = w.puls(t, .7, 1.1, d - 1.7, d - 1.1); Z.faecher = .8 * e; Z.schwanz = -.2 * e; Z.py = w.nass ? 1.6 * e : 0; Z.halt = 1 - .8 * e; Z.kn = .05 * e; } },
    ...(w.nass ? {
      schwimmen: { g: 5, d: function () { return w.zw(4, 8); }, los: function () { this.w = w.kurs(); this.n = 1; w.blick.kn = 0; w.blick.kr = 0; }, tu: function (t, d) { const e = w.puls(t, 0, 1.2, d - 1.4, d - .1); if (w.draussen()) this.w = w.heim(); const a = w.fahre((S.tempo || 13) * e, this.w, .9 * e); w.blick.kd = w.klemm(a, -.6, .6) * .6; w.naechst = w.T + .5; if (S.kopfruck) Z.kx = e * S.kopfruck * Math.sin(t * 2 * Math.PI * 1.7); } },
      picken: { g: 1.6, d: function () { return w.zw(3.5, 6); }, los: function () { this.kd = w.zw(-.3, .3); }, tu: function (t, d) { const e = w.puls(t, 0, .9, d - 1, d - .1); futter(C.seihe, e, .5 + .5 * Math.sin(t * 9)); Z.kd = this.kd * e + .12 * e * Math.sin(t * 1.9); Z.schnabel = .05 * e * (1 + Math.sin(t * 26)); w.fahre(3 * e, null, 0); } },
      ...(w.art.gruendelt ? { gruendeln: { g: 2.4, d: function () { return w.zw(5, 8); }, tu: function (t, d) { const e = w.puls(t, 0, 1.0, d - 1.5, d - .4), k = w.puls(t, .1, .8, d - 1.2, d - .2); still(); Z.halt = 1 - k; Z.hals = k; Z.nick = -(S.kopfueber || 1.22) * e; Z.kn = Z.nick - .15 * k; Z.hv = FK[0] * k; Z.hh = FK[1] * k; Z.py = -(S.kopfuebertief || 1.5) * e; Z.schwanzs = .22 * e * Math.sin(t * 9); Z.roll = .05 * e * Math.sin(t * 2.3); Z.strampel = e; } } } : {}),
      ...(w.art.taucht ? { tauchen: { g: 2.4, d: function () { return w.zw(4.4, 6.8); }, tu: function (t, d) { if (w.still && t < d - 1.8) this.dauer = t + 1.8; const a = w.auf(0, .5, t), n = w.auf(.35, 1.1, t), b = w.auf(.75, 1.7, t), c = w.auf(d - 1.7, d - .9, t), hop = w.puls(t, 0, .3, .35, .8); still(); Z.halt = 1 - a * (1 - c); Z.hals = a * (1 - c); Z.nick = .10 * hop - 1.05 * n * (1 - w.auf(d - 1.9, d - 1.5, t)); Z.kn = -.75 * a * (1 - c) + Z.nick * .4; Z.hv = FK[0] * .8 * a * (1 - c); Z.hh = FK[1] * .8 * a * (1 - c); Z.py = 1.2 * hop - C.tauchtief * b * (1 - c); Z.strampel = n * (1 - c); w.fahre(16 * n * (1 - c), null, 0); if (t > d - .7) Z.beben = .5 * w.puls(t, d - .7, d - .5, d - .35, d - .1); } } } : {})
    } : w.ast ? {} : {
      picken: { g: 3.2, d: function () { return w.zw(4, 7); }, los: function () { this.kd = w.zw(-.3, .3); }, tu: function (t, d) { const e = w.puls(t, 0, 1.0, d - 1.1, d - .1), f = t * 1.5 % 1; futter(C.weide, e, w.puls(f, 0, .3, .45, .8)); Z.kd = this.kd * e + .15 * e * Math.sin(t * .8); Z.schnabel = .12 * e * w.puls(f, .1, .25, .3, .5); } }
    }),
    ...(C.trocknen ? { trocknen: { g: C.trocknen, d: function () { return w.zw(9, 14); }, tu: function (t, d) { const e = w.puls(t, .1, 1.7, d - 2, d - .4), z = .04 * Math.sin(t * 1.4); w.schau(.9, -.05, .15, 4); w.flg(1, .92 * e, (.40 + z) * e, -.12 * e, .10 * e, .12 * e); w.flg(0, .92 * e, (.40 - z) * e, -.12 * e, .10 * e, .12 * e); Z.faecher = .5 * e; Z.schwanz = -.1 * e; Z.nick = .05 * e; const u = w.puls(t % 4, 2.6, 2.8, 3.2, 3.5) * e; Z.flattern = .25 * u; } } } : {}),
    ...(C.balz ? { balz: { g: C.balz, d: function () { return 5; }, los: function () { w.blick.kd = 0; w.blick.kn = 0; }, tu: function (t, d) { const e = w.puls(t, .1, .8, d - 1, d - .2), s = Math.sin(t * 2 * Math.PI * 1.3); w.naechst = w.T + .8; Z.ky = 1.6 * e; Z.kd = .55 * e * s; Z.kn = .10 * e * Math.sin(t * 5); Z.kehle = .8 * e; Z.plust = .15 * e; } } } : {}) };
    return T; }
}, singvogel: null };
/* ---------- Singvögel (vh.satz "singvogel") ----------
   Kleine Vögel: Der Kopf springt, statt zu wandern, sie hüpfen oder laufen, singen Strophen, picken, schwirren mit raschen Schlägen und fliegen in Bögen.
   grund: was alle teilen, art.vh nennt nur Abweichungen. Schalter der Arten stehen in tools/greif3d/NEUES_MODELL.md, ohne Angabe sind sie aus. */
/* Strophen: Abschnitte [bis Sekunde, Töne je Sekunde, wie weit der Schnabel zwischen den Tönen offen bleibt], 0 Töne: Pause. Dieselben wie in js/vogel3d-leben.js */
const LIEDER = { triller: [[1.2, 5.5, .10], [2.6, 14, .24], [3.6, 7, .10], [4.9, 16, .26], [5.4, 6, .10]], strophe: [[1.6, 5, .12], [2.4, 0, 0], [4.2, 7, .12]], floete: [[1.3, 2.6, .16], [2.3, 0, 0], [3.7, 3.4, .14], [4.7, 0, 0], [5.7, 5, .1]], meise: [[2.6, 4.4, .06], [3.6, 0, 0], [5.8, 4.4, .06]], zilpzalp: [[4.8, 2.7, .04]], fink: [[.9, 6, .1], [1.7, 9, .12], [2.3, 13, .16], [2.7, 5, .1]], ammer: [[1.6, 7, .1], [2.6, 2, .2]], schwatz: [[1.4, 8, .1], [2.6, 13, .16], [3.8, 6, .08], [5.4, 11, .14]], rohrsaenger: [[1.2, 6, .1], [2.2, 9, .12], [3.0, 5, .1], [4.4, 10, .14], [5.2, 6, .1]], knarren: [[.9, 4, .22], [1.8, 4.6, .24], [2.1, 0, 0], [3.0, 3.4, .30], [3.9, 5, .22], [4.2, 0, 0], [5.4, 3.4, .30]], schwirren: [[.8, 5, .1], [7.5, 21, .30]], fein: [[1, 9, .03], [2.2, 14, .05], [2.8, 6, .03]] };
SAETZE.singvogel = {
  grund: {
    wandert: 1, flink: 2.4, zittertakt: 11, atemtakt: 1.5,
    schlag: 11, schlagAbflug: 12, schlagRuettel: 12, bremsschlag: 12, nick: -.55,
    V: 660, V2: 620, R: 235, kurvenlage: 1.8, hoehe: 105, duck: .20, abtempo: 3, landtempo: 2.3, ruettel: { anteil: 0 }, ruettelzeit: 0,
    bogenflug: 0, gleitflug: 0, bogentakt: .62, bogenhub: 26, faltauf: .34,
    flug: { hub: [.10, .12, .20], amp: [.80, .98, .62], hand: .10, dreh: [.02, .22], pfeil: [.10, .06], last: [.12, .08], faecher: [.36, .20, .8], bob: .45, kopf: [1.2, -1.4, -.04] },
    flugfuss: [[-10.5, 1.6, 1.4], [6.0, -9.6, 2.4]], beinMax: 13.0, bein: { rast: [1.0, 6.6, .7, .95, .55], streck: [-7.6, 2.8, -.8, .55, 1.15] },
    huepf: { weit: [11, 24], hoch: [5, 9.5], luft: [.13, .17], pause: .34, vor: .05, duck: 2.8, schwanz: 2.4 },   // Hüpfer: Weite, Höhe, Sekunden in der Luft, Abstand, Ducken davor, Ruck des Schwanzes danach
    schritt: { weit: 5.6, takt: .13, hoch: 1.6, nick: 2.4, neig: .05 },   // Laufen: Schrittlänge, Sekunden, Fuß gehoben, Kopfnicken, Rumpf vor
    kletter: { nick: -.25, duck: 3, kn: .1, weit: [7, 13], hoch: 1.8, luft: .10, pause: .26, frei: .5 },   // am Stamm: Haltung, Rucke aufwärts, Abstand der Schwanzspitze vom Holz
    rufen: { offen: .30, takt: .34, n: 3, kehle: .25, kn: .05 }, lied: "strophe", singen: { offen: .34, auf: .18, kn: .26, schwanz: 0, plust: .16 },   // Singen: Schnabel, Aufrichten, Kopf hoch, Schwanz gestelzt, Kehle und Gefieder
    pick: { kn: -1.2, duck: 3.4, tief: 0 },   // Picken: Neigung des Kopfs, Ducken, Höhe der Schnabelspitze über dem Boden
    wippweit: .30, wipptakt: 2.1,
    putz: { brust: { kd: .3, kn: -1.45, kr: .10, hv: 1.7, hh: -1.9, hs: .4, plust: .25, nick: .05 }, schulter: { kd: 1.7, kn: -.75, kr: .15, hv: -1.0, hh: -1.2, hs: 1.8, plust: .15, nick: .03 }, ruecken: { kd: 2.6, kn: -.45, kr: 0, hv: -1.8, hh: -.8, hs: 1.1, plust: .18, nick: .02 }, fluegel: { kd: 1.65, kn: -.9, kr: .26, hv: -1.0, hh: -1.7, hs: 2.4, plust: .15, nick: 0, roll: .03, fl: .34 } },
    /* rascher und flacher als beim Bussard: von oben heran, kurz aufrichten, schwirren, fassen, einmal federn. Zeit im Maß der Tafel (vh.landtempo) */
    land: {
      steig: [[-1.35, "NICK"], [-1.05, -.45], [-.75, -.05], [-.45, .22], [-.18, .30], [0, .22], [.14, 0], [.30, -.22], [.52, -.12], [.85, -.02], [1.15, 0]],
      hub: [[-1.35, .12], [-.6, .18], [0, .26], [.14, .40], [.34, .42], [.55, .26], [.9, .06], [1.2, 0]], amp: [[-1.35, .80], [-.9, .72], [-.2, .70], [.05, .50], [.28, .18], [.5, .03], [.7, 0]],
      faecher: [[-1.35, .2], [-.95, .55], [-.7, .85], [.12, .85], [.42, .45], [1.0, .05], [1.3, 0]], schwanz: [[-1.35, -.02], [-1.0, -.12], [-.7, -.38], [-.05, -.42], [.12, -.10], [.28, .22], [.55, .10], [1, 0]],
      kn: [[-1.35, -.04], [-.8, -.12], [-.1, -.20], [.2, -.10], [.7, 0]],
      x: [[0, -4.0, 40], [.12, -.4], [.26, 1.4], [.45, .7], [.75, .05], [1.0, 0]], y: [[0, -2.6, -20], [.11, -4.2], [.24, -3.4], [.42, -1.2], [.65, -.2], [.95, 0]]
    }
  },
  /* Federn je nach vh.flink (1 bis 3): Name, Hertz, Dämpfung */
  federn: f => [["kd kn kr", 3 * f, .95], ["kx ky kz hv hh hs", 2.5 * f], ["nick", 2.0 * f, .9], ["duck", 3.2 * f, .75], ["roll sx sz gier", 1.2 * f], ["schnabel", 14, .9], ["kehle", 10, .9], ["beben", 8], ["lid", 2.4 * f], ["halt", 2.6 * f], ["plust", 2.2], ["schwanz", 2.7 * f, .48], ["schwanzs", 2.7 * f, .5], ["faecher", 5, .8], ["fl fr al ar hl hr vl vr pl pr last h0 h1", 2.6 * f, .95], ["b0 b1", 1.3 * f], ["kraft stark ruettel", 3], ["px py pz", 1.8 * f, .75]],
  flugform(A, { ph, kraft, falten }, C) {
    const h = max(0, -sin(ph)) ** 2 * kraft * C.faltauf; A.fl -= h; A.fr -= h; if (!falten) return; const o = 1 - falten;   /* im Aufschlag halb gefaltet */
    for (const n of ["fl", "fr", "al", "ar", "hl", "hr", "vl", "vr", "pl", "pr", "last", "bob"]) A[n] *= o; A.faecher = mi(A.faecher, 0, falten); A.steig = mi(A.steig, C.nick, falten);
  },
  /* auf der Stelle: rudern oder in Bögen, dazwischen eine Kurve */
  dauerflug(C, T, segeln) { const u = ((T % 14) + 14) % 14, bo = bogen(C, T), rechts = floor(T / 14) % 2 ? -1 : 1, bank = (.45 * puls(u, 5, 6.4, 9.6, 11) + .04 * sin(T * ZP / 7)) * rechts, F = flugform(C, { ph: T * C.schlag * ZP, kraft: segeln ? 0 : bo ? bo.kraft : 1, T, kurve: bank, falten: segeln || !bo ? 0 : bo.falten }); if (bo && !segeln) F.steig += .5 * atan2(bo.vy, C.V); return luftig(stelle(C, leer(), F, { bank, P: [0, bo && !segeln ? .3 * bo.y : 0, 0], gier: -.5 * bank + .10 * sin(T * ZP / 5) }), T); },
  /* Flug: niedrige Schleife um den Platz, links oder rechts herum. Er kommt von schräg oben zurück, damit es am Boden ebenso stimmt wie auf dem Ast. b0, b1: Bögen am Anfang und Ende des Stücks */
  plan(C, o, zw, wurf) { const r = o.ruetteln && C.ruettelzeit; return { r1: C.R * zw(.85, 1.25), hoch: C.hoehe * zw(.85, 1.3), n: o.runden ?? 0, links: wurf() > 0, plan: ["absprung", "steigen", "ein", ...(r ? ["bremsen", "stehen", "weiter"] : ["kreisen"]), "aus", "gerade", "ein2", "kreis2", "aus2", "gleiten", "landung"].filter(n => !r || n !== "ein" && n !== "aus") }; },
  bahn(C, LA, F) { const { V, V2 } = C, AN = [-215, 46]; return {
    absprung: () => ({ k: 1, s: 1, ...bahn({ p: [0, 0, 0], v: [0, 0, 0], a: [1500, 2300, 0] }, [.20 * V, F().hoch * .52, 0], [V * .92, 1.4 * F().hoch, 0], [0, 0, 0], .42) }),
    steigen: A => ({ k: 1, b0: 0, b1: 1, ...bahn(A, [A.p[0] + .40 * V, F().hoch, 0], [V, 0, 0], [0, 0, 0], .42) }),
    ein: A => ({ k: 1, b0: 1, b1: 1, ...rampe(A, F().r1, V, 0, true) }),
    kreisen: (A, n) => ({ kreis: 1, k: 1, b0: 1, b1: 1, ...kreis(A, F().r1, V, 0, ((n + .5) * ZP - 2 * W) * F().r1 / V) }),
    aus: A => ({ k: 1, b0: 1, b1: 1, ...rampe(A, F().r1, V, 0, false) }),
    /* Rüttler unter den Kleinen (vh.ruettelzeit in Sekunden): stehen, dann auf der Stelle wenden und zurück */
    bremsen: A => ({ k: 1, r: .5, ...bahn(A, [A.p[0] + .45 * V, A.p[1], A.p[2]], [0, 0, 0], [0, 0, 0], .9) }), stehen: A => ({ k: 1, r: 1, ...bahn(A, A.p, [0, 0, 0], [0, 0, 0], C.ruettelzeit) }), weiter: A => ({ k: 1, ...bahn(A, [A.p[0] - .45 * V, A.p[1], A.p[2] - 2 * F().r1], [-V, 0, 0], [0, 0, 0], 1.3) }),
    gerade: A => { const l = max(200, A.p[0] - AN[0] + 70), t = 2 * l / (V + V2); return { k: 1, b0: 1, b1: 1, ...bahn(A, [A.p[0] - l, A.p[1], A.p[2]], [-V2, 0, 0], [0, 0, 0], t) }; },
    ein2: A => { const f = F(), r = f.r2 = -A.p[2] / (4 * W * W / 3 + 2 * cos(W)); f.vy = (AN[1] + 16 - A.p[1]) / ((PI + 2 * W) * r / V2); return { k: 1, b0: 1, b1: 1, ...rampe(A, r, V2, f.vy, true) }; },
    kreis2: A => ({ k: 1, b0: 1, b1: .6, ...kreis(A, F().r2, V2, F().vy, (PI - 2 * W) * F().r2 / V2) }),
    aus2: A => ({ k: 1, b0: .6, b1: 0, ...rampe(A, F().r2, V2, F().vy, false) }),
    gleiten: A => { const l = max(30, AN[0] - A.p[0]); return { k: 1, ...bahn(A, [AN[0], AN[1], 0], [V2 * .80, -60, 0], [-500, 0, 0], l / (V2 * .9)) }; },
    landung: A => ({ k: 0, land: 1, ...bahn(A, [LA.x[0][1], LA.y[0][1], 0], [LA.x[0][2] * C.landtempo, LA.y[0][2] * C.landtempo, 0], [-500, 300, 0], 1.75 / C.landtempo) })
  }; },
  taten(w) {
    const { C, Z, F, WO, blick, zw, zz, wurf, raum, ast, klettern: STAMM, SK, art, TATEN: ALT } = w, HU = SK.HUEFTE, aus = null, OBEN = STAMM < 0 ? PI : 0;
    /* Neigung des Rumpfs, bei der die Schnabelspitze die Höhe y erreicht. SK.SCHNABEL liegt oft vor der Spitze, die Kiste (box) endet kurz davor */
    const SP = [min(SK.SCHNABEL[0], art.box ? art.box[0][1] / art.mcm / (art.g || 1) - .5 : 1e9), SK.SCHNABEL[1]], neige = (y, kn, duck, hv, hh) => { const a = [SK.HALS_H[0] + hv - HU[0], SK.HALS_H[1] + hh - HU[1]], b = (SP[0] - SK.HALS_H[0]) * sin(kn) + (SP[1] - SK.HALS_H[1]) * cos(kn); let u = -1.15, o = .1; for (let i = 0; i < 24; i++) { const m = (u + o) / 2; if (HU[1] - duck + a[0] * sin(m) + a[1] * cos(m) + b > y) o = m; else u = m; } return o; };
    const HV = 1.4, HH = -1.4, P0 = neige(C.pick.tief, C.pick.kn, C.pick.duck, HV, HH), P1 = neige(C.pick.tief + 3.2, C.pick.kn + .2, C.pick.duck, HV - .8, HH + .4);
    /* Kopf: springt, steht, springt */
    const ruck = (d, n, r = 0) => { blick.kd = d; blick.kn = n; blick.kr = r; }, umsehen = (k = 1) => ruck(zz() < .22 ? zw(-.25, .25) : wurf() * zw(.35, 1.25) * k, zw(-.18, .24), zz() < .35 ? zw(-.34, .34) : 0);
    const spaehe = (o, t, k = 1, lang = 1) => { if (t < .001 || o.n === undefined) o.n = 0; if (t >= o.n) { umsehen(k); o.ky = zw(-.3, 1.1); o.n = t + zw(.25, .95) * lang * 2.4 / C.flink; } Z.ky = o.ky; };
    /* wohin der nächste Hüpfer oder Lauf geht: am liebsten geradeaus, nie aus dem Raum */
    const ziel = (a, b, frei = .7) => { for (let i = 0; i < 36; i++) { const d = i < 14 ? WO.d + zw(-frei, frei) : zw(-PI, PI), l = zw(a, b) * (i < 24 ? 1 : .6), x = WO.x + cos(d) * l, z = WO.z - sin(d) * l; if (x > raum.x[0] && x < raum.x[1] && z > raum.z[0] && z < raum.z[1]) return [x, z, d]; } const m = [(raum.x[0] + raum.x[1]) / 2, (raum.z[0] + raum.z[1]) / 2]; return [mi(WO.x, m[0], .5), mi(WO.z, m[1], .5), atan2(WO.z - m[1], m[0] - WO.x)]; };
    const lauf = raum && !ast && !STAMM ? C.laufen || 0 : 0, H = C.huepf, K = C.kletter, LIED = LIEDER[C.lied] || LIEDER.strophe, ENDE = LIED[LIED.length - 1][0];
    /* Vorhandenes, nur rascher */ const rasch = (x, k, g) => ({ ...x, g, d() { return (this.alt = x.d.call(this)) / k; }, tu(t) { x.tu.call(this, t * k, this.alt); } });
    const picken = g => ({ g, d: () => 2.5, los() { this.n = .16; this.r = wurf(); this.k = 0; this.zu = false; ruck(0, 0); }, tu(t) {
      const e = puls(t, 0, .18, 2.1, 2.36); if (t < 2.1 && t > this.n) { this.k++; this.zu = this.k % 3 > 0; this.p = t; if (this.zu) { this.a = zw(0, .22); this.n = t + .23; } else { this.a = zw(.3, .8); this.q = zw(-.3, .3); this.n = t + zw(.25, .5); if (zz() < .4) this.r *= -1; } }
      /* zustoßen und wieder hoch, jedes dritte Mal ein Blick zur Seite */ const s = this.zu ? 1 - auf(.10, .17, t - this.p) : 0, hoch = this.k && !this.zu ? 1 : 0, seit = ast ? .45 : 0; Z.halt = 1 - e; Z.nick = e * mi(mi(P1, P0, s), P1 * .82, hoch); Z.duck = e * C.pick.duck; Z.kn = e * mi(C.pick.kn + .2 * (1 - s), -.35, hoch); Z.kd = e * this.r * ((this.a || 0) + seit * (1 - hoch)); Z.kr = e * hoch * (this.q || 0); Z.hv = e * (HV - .8 * (1 - s)); Z.hh = e * (HH + .4 * (1 - s)); Z.schnabel = .16 * e * (this.zu && t - this.p < .07 ? 1 : 0); Z.schwanz = -.06 * e; } });
    return {
      suchen: aus, peilen: aus, haengen: aus, schwanz: aus,
      schauen: { g: 5, d: () => zw(1.6, 3.6), tu(t) { spaehe(this, t); } },
      /* Ruhen: kugelrund, Kopf eingezogen, Lider schwer */
      ruhen: { g: .7, d: () => zw(5, 9), los() { ruck(zw(-.35, .35), 0); this.n = 1.2; this.zu = 0; }, tu(t, d) { const e = puls(t, 0, 1, d - .9, d - .2); if (t > this.n) { this.zu = this.zu ? 0 : 1; this.n = t + (this.zu ? zw(.6, 1.8) : zw(.3, .9)); if (zz() < .3) ruck(zw(-.4, .4), .02); } Z.plust = .6 * e; Z.duck = 3.4 * e; Z.halt = 1 - .7 * e; Z.hh = -1.9 * e; Z.hv = -1.1 * e; Z.schwanz = -.10 * e; Z.lid = e > .9 && t < d - 1.2 ? this.zu : 0; } },
      singen: { g: 1.4, d: () => ENDE + .9, los() { this.r = wurf(); this.n = 0; this.ph = 0; this.t = 0; ruck(this.r * zw(.05, .4), C.singen.kn); }, tu(t) {
        const S = LIED.find(x => t - .3 < x[0]) || LIED[LIED.length - 1], da = auf(0, .3, t) * (1 - auf(ENDE + .35, ENDE + .75, t)), an = auf(.12, .34, t) * (1 - auf(ENDE + .3, ENDE + .42, t)) * (S[1] ? 1 : 0), f = min(15, S[1] || 1), Q = C.singen; this.ph += f * (t - this.t); this.t = t; const v = .5 - .5 * cos(this.ph * ZP), tr = auf(8, 14, f);
        Z.nick = Q.auf * da; Z.halt = 1 - .75 * da; Z.hh = .5 * da + .25 * an * v; Z.hv = .3 * da; Z.schnabel = an * mi(S[2] * Q.offen / .44, Q.offen, v); Z.kehle = an * (.22 + .34 * v); Z.plust = Q.plust * da; Z.beben = .16 * an * tr; Z.schwanz = Q.schwanz * da - .06 * da * (1 - Q.schwanz) + an * .05 * sin(this.ph * ZP) * (1 - .5 * tr); Z.fl = Z.fr = .04 * an;
        if (t > this.n) { ruck(this.r * zw(.05, .5), Q.kn + zw(-.05, .10)); if (zz() < .3) this.r *= -1; this.n = t + zw(.9, 2); } if (t > ENDE + .5) blick.kn = .02; } },
      rufen: { g: .8, d() { return .3 + this.m * C.rufen.takt + .3; }, los() { const R = C.rufen; this.m = 1 + floor(zz() * R.n); umsehen(.6); blick.kn = R.kn; }, tu(t) { const R = C.rufen, x = (t - .2) / R.takt, i = floor(x), e = x > 0 && i < this.m ? puls(x - i, 0, .22, .4, .75) : 0; Z.schnabel = R.offen * e; Z.kehle = R.kehle * e; Z.ky = .8 * puls(t, 0, .2, this.m * R.takt + .2, this.m * R.takt + .5); Z.kx = .5 * e; Z.nick = -.03 * e; Z.schwanz = .10 * e; } },
      huepfen: STAMM || lauf ? aus : { g: raum ? ast ? 2.4 : 4 : .7, d() { return this.m * H.pause + .25; }, los(wo) { this.m = raum ? 1 + floor(zz() * (ast ? 3 : 4)) : 1; this.i = 0; this.heim = wo === "heim"; ruck(zw(-.2, .2), .02); }, tu(t) {
        Z.nick = -.05; if (WO.halt || this.i >= this.m || t < this.i * H.pause || WO.sprung) return; this.i++; ruck(zw(-.25, .25), zw(-.05, .1));
        /* ohne Raum bleibt er auf der Stelle und dreht sich nur ein wenig */ if (!raum) { const d = this.heim ? 0 : klemm(WO.d + wurf() * zw(.18, .4), -.45, .45); return w.huepf(0, 0, d, zw(2.6, 4), H.luft[0]); }
        const [x, z, d] = ast ? ziel(6, 13) : ziel(...H.weit), um = abs(sin((d - WO.d) / 2)); w.huepf(x, z, d + (ast ? 0 : zw(-.2, .2)), zw(...H.hoch) * (ast ? .7 : 1) + 3 * um, zw(...H.luft) + .06 * um); } },
      laufen: lauf ? { g: 5 * lauf, d: () => .2, los() { const l = zw(30, 75); w.geh(...ziel(l * .7, l, 1.1)); ruck(0, .02); }, tu() { } } : aus,
      picken: ast || STAMM ? C.picken_ast ? picken(2.2 * C.picken_ast) : aus : picken(2.4),
      /* Schnabel am Zweig abstreifen, abwechselnd links und rechts */
      wetzen: ast && !STAMM ? { g: .7, d: () => 1.9, los() { this.r = wurf(); ruck(0, 0); }, tu(t) { const e = puls(t, 0, .22, 1.5, 1.75), s = sin(t * ZP * 2.6), q = this.r * (s > 0 ? 1 : -1), b = abs(s) ** .5; Z.halt = 1 - e; Z.nick = P1 * .95 * e; Z.duck = C.pick.duck * e; Z.kd = e * q * .75 * b; Z.kr = -e * q * .45 * b; Z.kn = (C.pick.kn + .25) * e; Z.hv = 1.2 * e; Z.hh = (-1.2 + .5 * s) * e; Z.hs = -q * .9 * b * e; Z.schwanz = .05 * e; } } : aus,
      /* Knicksen: der Rumpf taucht zwei- bis viermal, der Kopf bleibt stehen, der Schwanz schnellt hoch */
      knicksen: C.knicksen ? { g: C.knicksen, d() { return .24 * this.m + .3; }, los() { this.m = 2 + floor(zz() * 3); umsehen(.6); }, tu(t) { const x = t / .24, i = floor(x), tief = i < this.m && x - i < .5 ? 1 : 0; Z.duck = 4.2 * tief; Z.nick = -.12 * tief; Z.schwanz = .34 * tief; if (tief && zz() < .004) F.fl.t += 1; } } : aus,
      schwanzwippen: C.schwanzwippen ? { g: C.schwanzwippen, d() { return .2 + this.m * .30 + .25; }, los() { this.m = 2 + floor(zz() * 4); }, tu(t) { spaehe(this, t, .7, 1.4); const x = (t - .1) / .30, f = x - floor(x), s = x > 0 && x < this.m ? puls(f, 0, .28, .4, 1) : 0; Z.schwanz = C.wippweit * s; Z.nick = -.05 * s; } } : aus,
      putzen: { g: 1, d() { return this.m * 1.5 + .3; }, los(wo) { const l = Object.keys(C.putz), a = floor(zz() * l.length), b = (a + 1 + floor(zz() * (l.length - 1))) % l.length; this.r = wo === 1 || wo === -1 ? wo : wurf(); this.um = zz() < .4 ? -1 : 1; this.m = 2 + floor(zz() * 2); this.l = [a, b, a].map(i => C.putz[wo] || C.putz[l[i]]); this.q = [0, 1, 2].map(() => [zw(-1, 1), zw(-1, 1)]); ruck(0, 0); }, tu(t) {
        const i = min(this.m - 1, floor(t / 1.5)), u = t - i * 1.5, e = puls(u, .02, .26, 1.24, 1.48), P = this.l[i], r = this.r * (i ? this.um : 1), [a, b] = this.q[i], k = sin(T1() * ZP * 6.5) * e; Z.halt = 1 - .5 * e; Z.kd = -r * e * (P.kd + .22 * a + .05 * k); Z.kn = e * (P.kn + .12 * b) + .06 * k; Z.kr = -r * e * P.kr; Z.hv = e * (P.hv + .3 * b); Z.hh = e * (P.hh + .5 * a) + .28 * k; Z.hs = r * e * P.hs; Z.schnabel = .09 * max(0, k); Z.plust = .08 + P.plust * e; Z.nick = P.nick * e; Z.roll = -r * e * (P.roll || .02); Z.lid = .1 * e; if (P.fl) w.flg(r > 0, P.fl * e, .5 * e, .3 * e); if (P === C.putz.ruecken) Z.schwanzs = r * .14 * e; } },
      schuetteln: { g: .7, d: () => 1.8, tu(t) { const p = puls(t, 0, .45, 1.0, 1.5), k = puls(t, .42, .55, 1.0, 1.2); Z.plust = .9 * p; Z.halt = 1 - .6 * k; Z.beben = 1.3 * k; Z.fl = Z.fr = .10 * k; Z.al = Z.ar = .08 * k; Z.lid = .9 * k; Z.nick = -.05 * p; Z.duck = 1.2 * p; Z.faecher = .4 * k; } },
      strecken: rasch(ALT.strecken, 1.9, .5), bein: rasch(ALT.bein, 2, .3), lockern: rasch(ALT.lockern, 4, .5),
      /* am Stamm: ruckweise aufwärts, Kopf voran. Oben rutscht der Baumläufer ein Stück rückwärts, der Kleiber (vh.kopfunter) dreht um und läuft auch kopfunter und schräg */
      klettern: STAMM && raum ? { g: 5, d() { return this.m * K.pause + .2; }, los() { const lang = raum.x[1] - raum.x[0], oben = OBEN ? WO.x - raum.x[0] : raum.x[1] - WO.x; this.m = 2 + floor(zz() * 4); this.i = 0; this.ab = !C.kopfunter && oben < lang * .15; this.w = C.kopfunter && zz() < (oben < lang * .2 || oben > lang * .8 ? .95 : .3) ? (oben < lang * .5 ? OBEN + PI : OBEN) + zw(-.7, .7) : null; ruck(zw(-.3, .3), .04); }, tu(t) {
        if (WO.halt || this.i >= this.m || t < this.i * K.pause || WO.sprung) return; const l = zw(...K.weit) * (this.ab ? -.8 : 1), d = this.w !== null ? this.i ? WO.d : this.w : C.kopfunter ? WO.d + zw(-.3, .3) : OBEN + zw(-.14, .14); this.i++; if (zz() < .4) ruck(zw(-.7, .7), zw(0, .12));
        const x = klemm(WO.x + cos(d) * l, ...raum.x), z = klemm(WO.z - sin(d) * l, ...raum.z), dreh = this.ab ? 0 : abs(sin((d - WO.d) / 2)); if (hypot(x - WO.x, z - WO.z) < 2 && dreh < .2) { this.m = 0; return; } w.huepf(x, z, d, K.hoch + 2 * dreh, K.luft + .1 * dreh); } } : aus
    };
    function T1() { return w.T; }
  },
  /* Nebenbei, während er etwas anderes tut: Schwanz, Flügel, Haltung am Stamm */
  nebenbei(w) {
    const { C, Z, F, zz, zw, WO, klettern, SK, art } = w, K = C.kletter, B = K.nick, L = art.sw?.federn ? max(...art.sw.federn.map(f => f.L)) : 18, SR = atan2(art.sw?.richtung?.[1] ?? -.4, art.sw?.richtung?.[0] ?? -.9), HU = SK.HUEFTE;
    let zuck = zw(1, 4), schw = zw(1, 5), wipp = 0; const jede = C.schwanzzucken ? 10 / C.schwanzzucken : 0; if (klettern < 0) WO.d = C.kopfunter ? 0 : PI;
    return dt => {
      /* kurzer Ruck des Schwanzes nach oben, vh.schwanzzucken mal in zehn Sekunden */ if (jede && (schw -= dt) < 0) { schw = zz() < .3 ? .22 : zw(.4, 1.6) * jede; F.schwanz.t += 7 * C.wippweit / .3; }
      /* Flügelzucken: 1 ein Flügel, 2 beide */ if (C.fluegelzucken && !WO.sprung && (zuck -= dt) < 0) { const s = zz() < .5; if (C.fluegelzucken > 1 || s) F.fl.t += 6; if (C.fluegelzucken > 1 || !s) F.fr.t += 6; zuck = zz() < .5 ? .24 : zw(1.4, 4); }
      /* Stelzen wippen fast ohne Pause, der Rumpf geht ein wenig mit */ if (C.wippdauernd) { wipp += dt * C.wipptakt * (1 + .12 * sin(w.T * .9)); const s = sin(wipp * ZP), e = C.wippdauernd * (.55 + .45 * auf(-.6, .4, sin(w.T * .8) + .5 * sin(w.T * 1.9))); Z.schwanz += .62 * C.wippweit * e * s; Z.nick -= .025 * e * s; }
      /* Rotschwänze: feines rasches Zittern in Schüben */ if (C.schwanzzittern) { const u = (w.T + 1) % 3.4; Z.schwanz += C.schwanzzittern * .16 * sin(w.T * ZP * 9) * puls(u, 0, .1, .55, 1); }
      if (klettern) { /* flach am Holz, nur der Kopf hebt sich. Der Schwanz stützt: seine Spitze liegt knapp über der Rinde */ Z.halt *= .2; Z.duck = K.duck + .5 * Z.duck; Z.kn += K.kn + .4 * max(0, Z.nick); Z.nick = Z.nick < 0 ? min(Z.nick, B) : B; Z.faecher = min(Z.faecher, .1); const n = F.nick.w, S = [SK.SCHWANZ[0] - HU[0], SK.SCHWANZ[1] - HU[1]], y = HU[1] - F.duck.w + S[0] * sin(n) + S[1] * cos(n) - K.frei, q = asin(klemm(y / L)); /* Winkel unter der Waagerechten, bei dem die Spitze aufliegt */ const frei = -atan2(sin(SR), -cos(SR)) + n; Z.schwanz = klemm(frei - q, -.5, .9) + max(0, Z.schwanz) * .3; }
    };
  }
};
const MERKER = new WeakMap();
function werte(art) {
  if (art && MERKER.has(art)) return MERKER.get(art);
  const satz = SAETZE[art?.vh?.satz], C = misch(satz?.grund ? misch(VH, satz.grund) : VH, art?.vh || {}); C.SK = art.SK;
  C.land = Object.fromEntries(Object.entries(C.land).map(([n, K]) => [n, K.map(e => e.map(x => x === "NICK" ? C.nick : x))]));
  C.haken = { ...C.haken, ...satz };
  MERKER.set(art, C); return C;
}

/* Schlag gegen den Stamm: bei a = 1 steht der Schnabel fast senkrecht und seine Spitze genau auf der Oberfläche, b holt aus */
function hieb(C, h, w, boden = () => 0, platz = [0, 0]) {
  const SK = C.SK, HU = SK.HUEFTE, a = klemm(w), b = klemm(-w), S = SK.HALS_H, N = SK.SCHNABEL, kn = C.klettern.schlagwinkel, c = cos(kn), s = sin(kn), v = [N[0] - S[0], N[1] - S[1]], X = N[0] - 1.2, W0 = globalThis.Greif3d.q, q = W0.mal(W0.a(0, 1, 0, h.dreh), W0.a(0, 0, 1, h.nick));
  /* Ort des Kopfgelenks jetzt, im Raum des Stamms, und wo es beim Treffer und beim Ausholen sein muss */
  const ho = um.y([HU[0], 0, 0], h.dreh), o = [h.x + ho[0], HU[1] + h.y - h.duck, h.z + ho[2]], e = hin([S[0] + h.hv - HU[0], S[1] + h.hh - HU[1], h.hs], h.dreh, h.nick, h.roll), j = [o[0] + e[0], o[1] + e[1], o[2] + e[2]], Y = boden(platz[0] + X, platz[1]) + .10;
  const z = [j[0] + a * (X - (v[0] * c - v[1] * s) - j[0]) - 1.2 * b, j[1] + a * (Y - (v[0] * s + v[1] * c) - j[1]) + 2.6 * b, j[2] * (1 - a)], d = her([z[0] - o[0], z[1] - o[1], z[2] - o[2]], h.dreh, h.nick, h.roll);
  h.hv = d[0] + HU[0] - S[0]; h.hh = d[1] + HU[1] - S[1]; h.hs = d[2]; h.kn += a * kn + .20 * b;
}
/* ---------- Verhalten ---------- */
function leben(art, wahl = {}) {
  if (typeof art === "number") { wahl = { saat: art, ...wahl }; art = wahl.art; }
  const C = werte(art), LA = C.land, SK = C.SK, HU = SK.HUEFTE, /* im Wasser (wahl.wasser) liegt der Spiegel bei 0, der gedachte Boden unter den Füßen um art.wl tiefer */ nass = !!wahl.wasser, WL = nass ? (art.wl || 0) / ((art.mcm || 1) * (art.g || 1)) : 0, boden = nass ? () => -WL : wahl.boden || (() => 0), platz = [...(wahl.ort || [0, 0])], RAUM = wahl.raum || (nass ? { x: [-60, 60], z: [-12, 12] } : { x: [-24, 24], z: [-2.5, 2.5] }), KW = C.kopfweit, QL = C.landtempo, QA = 1 / C.abtempo; let dreh0 = wahl.dreh || 0, GA = null /* laufender Gang */, padel = 0, fahrt = 0; const ROH = {} /* Zugaben ohne Feder, nur für diesen Schritt */;
  /* Standort, der sich ändern darf (vh.wandert): x, z, d vom Ursprung aus, h Höhe im Hüpfer. Alles Übrige rechnet im Maß des Standorts, erst ausgeben() setzt es an seinen Platz */
  const WO = C.wandert ? { x: 0, z: 0, d: 0, h: 0, zehen: 0, sprung: null, gang: null, halt: false } : null;
  let s = ((wahl.saat || 1 + Math.random() * 1e6 | 0) * 7919 + 13) % 2147483647 || 1; const zz = () => (s = s * 16807 % 2147483647) / 2147483647, zw = (a, b) => a + (b - a) * zz(), wurf = () => zz() < .5 ? 1 : -1;
  for (let i = 0; i < 5; i++) zz();
  const H = leer(), F = {}, neu = (f, d, ...n) => n.forEach(x => F[x] = new Feder(f, d));
  neu(3.0, 1, "kd", "kn", "kr"); neu(2.6, 1, "kx", "ky", "kz", "hv", "hh", "hs"); neu(1.5, .9, "nick", "duck"); /* kleine, schnelle Vögel */ if (C.flink !== 1 && !C.haken.federn) for (const n of ["kd", "kn", "kr", "kx", "ky", "kz", "hv", "hh", "hs", "nick", "duck"]) F[n].f *= C.flink; neu(1.1, 1, "roll", "sx", "sz", "gier"); neu(5, 1, "schnabel", "kehle", "beben", "wedeln", "flattern", "schwirr"); neu(2.2, 1, "hals", "strampel"); neu(1.8, 1, "plust", "lid", "halt", "haube");
  neu(2.2, .8, "schwanz", "faecher"); neu(5, .8, "schwanzs"); neu(1.25, 1, "fl", "fr", "al", "ar", "hl", "hr", "vl", "vr", "pl", "pr", "last", "h0", "h1"); neu(1.0, 1, "b0", "b1");
  neu(1.0, 1, "kraft", "stark", "ruettel"); neu(1.7, .72, "px", "py", "pz"); F.halt.setz(1); const LIEGT = SK.LIEGT; if (LIEGT) { neu(3.0, 1, "kw"); neu(5, 1, "stk", "stf", "sth", "hieb"); }
  if (C.haken.federn) for (const [l, f, d] of C.haken.federn(C.flink)) for (const n of l.split(" ")) { F[n].f = f; if (d) F[n].d = d; }
  const Z = {}, blick = { kd: 0, kn: 0, kr: 0 }, bein = [[2, 8.4, -.7, 1, .5], [2, 8.4, -.7, 1, .5]];
  let T = 0, tat = null, t0 = 0, letzte = "", schlange = [], lidAb = zw(1, 4), lidT = 9, naechst = 0, F1 = null, still = !!wahl.still;

  /* Blick: der Kopf dreht rasch, dann steht er lange still. weit: größter Ausschlag, tief: Neigung */
  const schau = (weit, unten, oben, lang, kurz = .8) => { if (T < naechst) return; let kd; do kd = zw(-weit, weit); while (abs(kd - blick.kd) < .28); blick.kd = kd; blick.kn = zw(unten, oben); blick.kr = zz() < .25 ? zw(-.16, .16) : 0; naechst = T + (zz() < .3 ? zw(kurz, kurz * 1.6) : zw(kurz * 1.8, lang)); if (abs(kd) > .5 && zz() < .45 && lidT > .4) lidAb = min(lidAb, .04); };
  const flg = (r, f, a, h, p = 0, v = 0) => { const n = r ? "r" : "l"; Z["f" + n] = f; Z["a" + n] = a; Z["h" + n] = h; Z["p" + n] = p; Z["v" + n] = v; };
  const BEINE = Object.fromEntries(Object.entries(C.bein).map(([n, [x, y, z, g, v]]) => [n, i => [x, y, i ? z : -z, g, v]]));
  const hebe = (i, wie, z) => { if (F["b" + i].w < .02 && F["b" + i].g < .02) bein[i] = BEINE[wie](i); Z["b" + i] = z; };

  /* Tätigkeiten: d Dauer, los() würfelt, tu(t, d) setzt Ziele. g Gewicht beim Auswählen */
  const TATEN = {
    ruhen: { g: 3, d: () => zw(5, 11), los() { blick.kd = zw(-.35, .35); blick.kn = zw(-.08, .03); blick.kr = 0; naechst = T + zw(3, 6); }, tu() { schau(.6, -.12, .04, 7, 2); Z.plust = .12; } },
    schauen: { g: 6, d: () => zw(8, 17), tu() { schau(1.65, -.22, .10, 4.6); } },
    suchen: { g: 3, d: () => zw(6, 11), tu(t, d) { const e = puls(t, 0, .8, d - .8, d); schau(.95, -.95, -.50, 2.8, .6); Z.nick = -.17 * e; Z.kx = 1.8 * e; Z.ky = -1.1 * e; } },
    peilen: { g: 2, d: () => zw(3.2, 4.4), los() { blick.kd = zw(-.8, .8); blick.kn = zw(-.45, -.1); blick.kr = 0; this.n = zz() < .5 ? 2 : 3; this.q = zw(-1, 1); }, tu(t, d) { const w = klemm((t - .55) / (d - 1.3)), a = auf(0, .12, w) * (1 - auf(.88, 1, w)), c = sin(w * this.n * ZP); naechst = T + 1; Z.ky = 1.9 * a * c; Z.kz = 1.0 * a * this.q * sin(w * this.n * PI); Z.kx = .5 * a; } },
    putzen: { g: 2.4, d: () => zw(6.5, 10), los(wo) { this.o = C.putz[wo] ? wo : ["brust", "schulter", "fluegel", "ruecken"][floor(zz() * 4)]; this.r = wurf(); this.q = [zw(-1, 1), zw(-1, 1)]; this.n = T + zw(1.4, 2.4); }, tu(t, d) {
      if (T > this.n) { this.q = [zw(-1, 1), zw(-1, 1)]; this.n = T + zw(1.1, 2.3); }
      const e = puls(t, 0, .35, d - .7, d - .35), P = C.putz[this.o], r = this.r, [a, b] = this.q, x = (T * 1.0) % 1.75 / 1.75, kn = e * puls(x, .05, .2, .72, .85) * auf(.7, 1.1, t), z = sin(T * ZP * 4.3); naechst = T + .8;
      Z.kd = mi(blick.kd * .3, -r * (P.kd + .26 * a), e); Z.kn = e * (P.kn + .15 * b + .045 * z * kn); Z.kr = -r * e * (P.kr + .08 * a); Z.hv = e * (P.hv + .3 * b); Z.hh = e * (P.hh + .8 * a + .30 * z * kn); Z.hs = r * e * (P.hs + .35 * b); Z.halt = 1 - .5 * e; Z.schnabel = .10 * kn * (1 - z) * .8; Z.lid = .10 * e; Z.plust = P.plust * e; Z.nick = e * P.nick; Z.roll = -r * e * (P.roll || 0); if (P.fl) flg(r > 0, P.fl * e, .62 * e, .36 * e); } },
    schuetteln: { g: 1, d: () => 4.6, tu(t) { const p = puls(t, 0, .8, 1.9, 3.6), k = puls(t, .95, 1.25, 1.75, 2.35); Z.plust = p; Z.halt = 1 - .6 * k; Z.beben = k;  Z.fl = Z.fr = .10 * k; Z.al = Z.ar = .1 * k; Z.kn = .05 * p; Z.lid = .8 * k; Z.nick = -.05 * p; Z.faecher = .35 * k; naechst = T + 1; blick.kd *= .98; } },
    strecken: { g: .8, d: () => 5.2, los(r) { this.r = r === 1 || r === "rechts" ? 1 : r === -1 || r === "links" ? -1 : wurf(); }, tu(t, d) { const r = this.r > 0, i = r ? 0 : 1, e = puls(t, .45, 1.3, d - 1.9, d - .8), b = puls(t, .25, .9, d - 1.9, d - .9); flg(r, .93 * e, -.42 * e, -.62 * e, .62 * e, -.05 * e); hebe(i, "streck", b); Z.sz = (r ? -1 : 1) * 2.6 * puls(t, 0, .6, d - 1.3, d); Z.roll = (r ? -1 : 1) * .06 * e; Z.nick = -.24 * e; Z.faecher = .5 * e; Z.schwanzs = (r ? 1 : -1) * .16 * e; Z.last = -.05 * e; Z.kx = 1.2 * e; Z.ky = -.8 * e; schau(.7, -.1, .05, 5, 2); } },
    bein: { g: 1.4, d: () => zw(12, 22), los() { this.i = zz() < .5 ? 0 : 1; }, tu(t, d) { const v = this.i ? 1 : -1; Z.sz = v * 2.7 * puls(t, 0, .8, d - .9, d); Z.roll = v * .035 * puls(t, 0, .8, d - .9, d); hebe(this.i, "rast", puls(t, .55, 1.6, d - 2, d - 1)); Z.plust = .22 * puls(t, 1, 3, d - 3, d); schau(1.2, -.15, .05, 7, 1.6); } },
    haengen: { g: .7, d: () => zw(7, 9), tu(t, d) { const e = puls(t, .1, 1.8, d - 2.3, d - .5), z = .03 * sin(T * 1.7); flg(1, .94 * e, (.05 + z) * e, -.62 * e, .22 * e, .05 * e); flg(0, .94 * e, (.05 - z) * e, -.62 * e, .22 * e, .05 * e); Z.last = -.04 * e; Z.nick = -.20 * e; Z.faecher = .42 * e; Z.schwanz = -.12 * e; Z.duck = .7 * e; schau(1.0, -.18, .02, 4); } },
    lockern: { g: 1.2, d: () => zw(5, 8), tu(t, d) { const e = puls(t, 0, 1, d - 1.1, d - .3); Z.h0 = .75 * e; Z.h1 = .62 * e; schau(1.0, -.15, .05, 4.5); Z.plust = .15 * e; const u = puls(t, d - 1.0, d - .75, d - .7, d - .4); Z.fl = Z.fr = .13 * u; Z.al = Z.ar = .12 * u; } },
    rufen: { g: 1.1, d() { return .5 + this.n * C.rufen.takt; }, los() { this.n = 1 + floor(zz() * C.rufen.n); blick.kd = zw(-.6, .6); blick.kn = C.rufen.kn; blick.kr = 0; }, tu(t) { const R = C.rufen, x = (t - .35) % R.takt, i = floor((t - .35) / R.takt), e = t > .35 && i < this.n ? puls(x, 0, .16, .48, 1.05) : 0, v = t > .35 && i < this.n ? puls(x, -.05, .2, .55, 1.15) : 0; naechst = T + .8; Z.schnabel = R.offen * e; Z.kehle = R.kehle * v; Z.kx = 1.2 * v; Z.ky = .2 * v; Z.kn = blick.kn + .06 * v; Z.nick = -.07 * v; Z.plust = .1 * v; Z.schwanz = -.05 * v; } },
    schwanz: { g: 1.1, d: () => 2.4, tu(t) { const k = puls(t, .1, .35, .8, 1.5); Z.wedeln = k; Z.faecher = .45 * k; Z.plust = .15 * k; } }
  };
  /* Schritt für Schritt über den Boden, nur mit vh.gang (auch vh.rennen, vh.schleichen, gleiche Angaben):
     { schritt Länge in Bauplan-cm, dauer Sekunden je Schritt, hub wie hoch der Fuß geht, ruck Kopf ruckt vor (0 bis 1), max Schritte je Gang, g Gewicht, nick Rumpf, kn Kopf }
     Der Rumpf gleitet auf einer Bahn, die Füße stehen fest im Raum, einer nach dem anderen schwingt nach vorn */
  const grundfuss = (i, [x, z, d]) => { const s = i ? -1 : 1, o = um.y([SK.FUSS[0] - .5 * s, 0, SK.FUSS[2] * s], d); return [x + o[0], z + o[2], d]; };
  const strecke = (von, n, weit, dreh, tempo) => { const N = Math.ceil(n * 12), B = [von]; let [x, z, d] = von; for (let i = 0; i < N; i++) { const t = (i + .5) / N * n, v = tempo(t, n), q = (i + 1) / N; d = von[2] + dreh * q * q * (3 - 2 * q); x += cos(d) * weit * v * n / N; z -= sin(d) * weit * v * n / N; B.push([x, z, d]); } return B; };
  const anlauf = (t, n) => min(auf(-.2, 1.1, t), 1 - auf(n - 1.2, n, t)), imRaum = p => p[0] > RAUM.x[0] && p[0] < RAUM.x[1] && p[1] > RAUM.z[0] && p[1] < RAUM.z[1];
  const lagebei = t => { const u = klemm((t - GA.ab) / (GA.n - GA.ab)) * (GA.B.length - 1), i = min(GA.B.length - 2, floor(u)), f = u - i; return [0, 1, 2].map(k => mi(GA.B[i][k], GA.B[i + 1][k], f)); };
  const gehe = (g, wo) => { const von = [platz[0], platz[1], dreh0]; let B = null, n = 0;
    for (let i = 0; i < 24 && !B; i++) { n = max(2, floor(mi(.5, 1, zz()) * g.max * (i > 12 ? .6 : 1) + .5)); const w = zw(-1, 1) * min(n * .35, 1.1); const b = strecke(von, n, g.schritt, w, anlauf); if (imRaum(b[b.length - 1])) B = b; }
    if (!B) { /* am Rand: auf der Stelle zur Mitte umdrehen, dem Betrachter zu */ let w = atan2(platz[1], -platz[0] || 1e-6) - dreh0; w = atan2(sin(w), cos(w)); n = max(2, Math.ceil(abs(w) / .55)); B = strecke(von, n, 0, w, anlauf); }
    GA = { g, n, ab: 0, t: 0, k: -1, B, erst: wurf() > 0 ? 0 : 1, fuss: [0, 1].map(i => grundfuss(i, von)), hub: [0, 0], griff: [0, 0], ende: false }; };
  /* früher aufhören: noch zwei Schritte in den Stand */
  const anhalten = () => { if (!GA || GA.ende) return; const G = GA, n = max(G.k, 0) + 3; if (n >= G.n) { G.ende = true; return; } const a = lagebei(G.t), b = lagebei(G.t + .1), v = hypot(b[0] - a[0], b[1] - a[1]) / .1, w = (b[2] - a[2]) / .1; G.B = strecke(a, n - G.t, v, w * (n - G.t) * .4, (t, m) => 1 - auf(0, m, t)); G.ab = G.t; G.n = n; G.ende = true; };
  const schreite = dt => { const G = GA, { g } = G; G.t = min(G.n, G.t + dt / g.dauer); const k = min(G.n - 1, floor(G.t)), i = (k + G.erst) % 2;
    if (k !== G.k) { if (G.nach) { G.fuss[1 - i] = G.nach; } G.k = k; G.von = G.fuss[i]; G.nach = grundfuss(i, lagebei(k >= G.n - 2 ? G.n : min(G.n, k + 1.5))); G.hub = [0, 0]; G.griff = [0, 0]; }
    const f = klemm((G.t - k) / .84), u = f * f * (3 - 2 * f), h = sin(PI * f ** .8); G.fuss[i] = [0, 1, 2].map(j => mi(G.von[j], G.nach[j], u)); G.hub[i] = g.hub * h * h ** .3; G.griff[i] = .62 * h;
    const [x, z, d] = lagebei(G.t); platz[0] = x; platz[1] = z; dreh0 = d; const vor = [cos(d), -sin(d)]; let tief = 0; G.fuss.forEach((p, j) => { const q = grundfuss(j, [x, z, d]), l = (p[0] - q[0]) * vor[0] + (p[1] - q[1]) * vor[1]; tief = max(tief, l * l / (2 * SK.KNIE[1]) * (j === i ? 1 - h : 1)); });
    /* Kopf bleibt im Raum stehen und ruckt dann vor */ const e = lagebei(G.t + .05), v = hypot(e[0] - x, e[1] - z) / .05, q = G.t % 1; ROH.duck = tief; ROH.kx = (g.ruck || 0) * v * (auf(.45, .95, q) - q); Z.sz += (i ? 1 : -1) * -.35 * sin(PI * f) * (g.wiegen ?? 1); if (G.t >= G.n) { GA = null; return true; } return false; };
  for (const n of ["gang", "rennen", "schleichen"]) if (C[n] && !wahl.ast && !nass) TATEN[n === "gang" ? "schreiten" : n] = { g: C[n].g ?? (n === "gang" ? 3 : 1), d: () => 1e9, los() { gehe({ hub: 1.6, dauer: .5, schritt: 6, max: 6, ...C[n] }); this.v = T; }, tu() { const g = GA?.g || C[n]; schau(.55, -.12, .04, 4, 1.2); Z.nick = g.nick || 0; Z.kn = blick.kn + (g.kn || 0); if (g.kx) Z.kx = g.kx; if (g.ky) Z.ky = g.ky; if (!GA || schreite(T - this.v)) this.dauer = 0; this.v = T; } };
  /* eigene Tätigkeiten der Art: haken.taten bekommt das Werkzeug und gibt { name: { g, d, los, tu } } zurück */
  /* Schwimmen: fahre(Tempo in cm je s, Kurs oder null, Drehtempo) bewegt den Platz, gibt den Winkel zum Kurs zurück */
  const wink = a => atan2(sin(a), cos(a)), fahre = (v, k, o) => { fahrt = v; const a = k === null ? 0 : wink(k - dreh0); dreh0 += klemm(a, -1, 1) * dtJetzt * o; platz[0] += cos(dreh0) * v * dtJetzt; platz[1] -= sin(dreh0) * v * dtJetzt; return a; };
  const draussen = () => !imRaum(platz), heim = () => atan2(platz[1] - (RAUM.z[0] + RAUM.z[1]) / 2, (RAUM.x[0] + RAUM.x[1]) / 2 - platz[0]), kurs = () => (zz() < .5 ? dreh0 : heim()) + zw(-.45, .45);
  if (C.haken.taten) Object.assign(TATEN, C.haken.taten({ C, art, H, nass, fahre, kurs, draussen, heim, get still() { return still; }, ast: !!wahl.ast, Z, blick, puls, auf, klemm, mi, zw, zz, wurf, schau, flg, hebe, ROH, get T() { return T; }, set naechst(x) { naechst = x; }, TATEN, F, WO, huepf, geh, raum: wahl.raum || null, klettern: wahl.klettern || 0, SK, art }));
  for (const n in TATEN) if (!TATEN[n]) delete TATEN[n];
  const nebenbei = C.haken.nebenbei?.({ C, Z, F, zz, zw, WO, klettern: wahl.klettern || 0, SK, art, get T() { return T; }, get tat() { return tat?.name; } });
  const GEW = { ...Object.fromEntries(Object.entries(TATEN).map(([n, x]) => [n, x.g])), fliegen: wahl.fliegen ? .5 : 0 }; for (const [n, g] of Object.entries({ ...art?.wesen?.gewichte, ...wahl.gewichte })) if (n in GEW) GEW[n] = g;

  /* ---------- Flug: Bahn vom Ansitz im Bogen zurück zum Ansitz, im Maß des Ansitzes (er sitzt bei 0, Blick +x) ---------- */
  const { V, R, V2, duck: DUCK } = C, BREIT = 4 * W * W / 3 + 2 * cos(W);
  const fort = { /* Bahnstücke: aus dem Endzustand des vorigen wird das nächste gebaut. k Kraft, s stark, r Rütteln */
    absprung: () => ({ k: 1, s: 1, ...bahn({ p: [0, 0, 0], v: [0, 0, 0], a: [260, 420, 0] }, [430, 46, 0], [600, 80, 0], [160, 40, 0], 1.45) }),
    steigen: A => ({ k: 1, ...bahn(A, [A.p[0] + 1080, 190, 0], [V, C.anstieg, 0], [0, 0, 0], 1.6) }),
    ein: A => ({ k: .4, ...rampe(A, R, V, C.anstieg, true) }),
    kreisen: (A, n) => ({ kreis: 1, k: 0, ...kreis(A, R, V, C.anstieg / max(1, n), ((n + .5) * ZP - 2 * W) * R / V) }),
    aus: A => ({ k: 0, ...rampe(A, R, V, 0, false) }),
    bremsen: A => ({ k: .8, r: .5, ...bahn(A, [A.p[0] - 1010, A.p[1] - 30, A.p[2]], [0, 0, 0], [0, 0, 0], 2.7) }),
    stehen: A => ({ k: 1, r: 1, ...bahn(A, A.p, [0, 0, 0], [0, 0, 0], zw(...C.ruettel.dauer)) }),
    weiter: A => ({ k: 1, ...bahn(A, [A.p[0] - 1010, A.p[1] - 40, A.p[2]], [-V, 0, 0], [0, 0, 0], 2.7) }),
    gerade: A => { const l = max(700, A.p[0] + 1300), t = l / (V + V2) * 2; return { k: .9, kurz: 1, ...bahn(A, [A.p[0] - l, A.p[1] - 45 * t, A.p[2]], [-V2, -80, 0], [0, 0, 0], t) }; },
    ein2: A => { const f = F1, r = f.r2 = -A.p[2] / BREIT, t = 2 * W * r / V2; f.vy = ((wahl.ast ? -30 : 190) - A.p[1] - (A.v[1] - 40) / 2 * t) / (PI * r / V2); /* sinkt gerade so, dass er unter dem Ansitz ankommt */ return { k: 0, ...rampe(A, r, V2, f.vy, true) }; },
    kreis2: A => ({ k: 0, ...kreis(A, F1.r2, V2, F1.vy, (PI - 2 * W) * F1.r2 / V2) }),
    aus2: A => ({ k: 0, ...rampe(A, F1.r2, V2, -40, false) }),
    gleiten: A => { const x = -690, l = max(60, x - A.p[0]), t = l / 660; return { k: .35, ...(wahl.ast ? bahn(A, [x, -88, 0], [610, 4, 0], [0, 40, 0], t) : /* auf Boden und Wasser kommt er von oben */ bahn(A, [x, 150, 0], [610, -120, 0], [0, 0, 0], t)) }; },
    landung: A => ({ k: 0, land: 1, ...bahn(A, [LA.x[0][1], LA.y[0][1], 0], [LA.x[0][2], LA.y[0][2], 0], [-560, wahl.ast ? -170 : 130, 0], 1.86) })
  };
  if (C.haken.bahn) Object.assign(fort, C.haken.bahn(C, LA, () => F1));
  function starten(o = {}) { if (C.haken.plan) { F1 = { t: -DUCK, i: 0, g: 0, ph: 0, n: 0, S: null, land: -1, ...C.haken.plan(C, o || {}, zw, wurf) }; tat = null; letzte = "fliegen"; return; } const r = o.ruetteln ?? zz() < (wahl.ruetteln ?? C.ruettel.anteil), n = o.runden ?? wahl.runden ?? 1; F1 = { t: -DUCK, i: 0, g: 0, ph: 0, n, plan: ["absprung", "steigen", "ein", "kreisen", "aus", ...(r ? ["bremsen", "stehen", "weiter"] : []), "gerade", "ein2", "kreis2", "aus2", "gleiten", "landung"], S: null, land: -1 }; tat = null; letzte = "fliegen"; }
  function stueck(A) { const f = F1, n = f.plan[f.i++]; f.S = fort[n](A, f.n); f.S.name = n; f.t = max(0, f.t); }
  const ende = S => S.bei(S.T);
  /* mitten in den Flug setzen, für Film und Vorschau: "flug" im Steigen, "anflug" kurz vor der Landung */
  function versetze(wo) { GA = null; starten({ ruetteln: false }); const f = F1; for (let i = 0, A = null; i < (wo === "anflug" ? f.plan.length - 1 : 3); i++) { stueck(A); A = ende(f.S); } f.t = 0; stueck(ende(f.S)); for (const n in F) if (!/^(p[xyz]|halt)$/.test(n)) F[n].setz(0); F.kraft.setz(f.S.k); f.g = atan2(-f.S.bei(0).v[2], f.S.bei(0).v[0]); }

  /* ---------- Hüpfen und Laufen: der Standort wandert ---------- */
  const tritt = ([x, z, d], i) => { const s = i ? -1 : 1, p = um.y([SK.FUSS[0] - .5 * s, 0, SK.FUSS[2] * s], d); return [x + p[0], z + p[2], d]; };
  /* Hüpfer mit beiden Beinen: ducken, abstoßen, flacher Bogen, federn. In der Luft wandert alles zusammen, so rutscht kein Fuß */
  function huepf(x, z, d, hoch, luft) { WO.sprung = { t: 0, von: [WO.x, WO.z, WO.d], nach: [x, z, WO.d + wink(d - WO.d)], hoch, luft, vor: C.huepf.vor }; }
  /* Laufen bis x, z: Der Standfuß bleibt in der Welt, wo er ist, der andere schwingt eine halbe Schrittlänge voraus. Erster und letzter Schritt dauern doppelt so lang, damit er weich an- und ausläuft */
  function geh(x, z) { const a = [WO.x, WO.z, WO.d], l = hypot(x - a[0], z - a[1]), w = wink(atan2(-(z - a[1]), x - a[0]) - a[2]), m = max(3, Math.round(l / C.schritt.weit)), P = Array.from({ length: m + 1 }, (_, k) => { const u = k / m; return [mi(a[0], x, u), mi(a[1], z, u), a[2] + w * auf(0, min(1, .25 + abs(w) * .3), u)]; }); WO.gang = { k: 0, t: 0, m, P, r: zz() < .5 ? 0 : 1, f: [tritt(a, 0), tritt(a, 1)], von: null, schwung: -1, hoch: 0 }; }
  function wandern(dt) {
    const S = WO.sprung, G = WO.gang; WO.h = WO.zehen = 0;
    if (S) { S.t += dt; if (S.t < S.vor) { Z.duck = max(Z.duck, C.huepf.duck); Z.schwanz -= .06; } else {
      const u = min(1, (S.t - S.vor) / S.luft); Z.duck = -.4 * C.huepf.duck; WO.h = 4 * S.hoch * u * (1 - u); WO.zehen = auf(0, .3, u) * (1 - auf(.55, .95, u)); WO.x = mi(S.von[0], S.nach[0], u); WO.z = mi(S.von[1], S.nach[1], u); WO.d = mi(S.von[2], S.nach[2], auf(0, 1, u));
      if (u >= 1) { WO.sprung = null; WO.d = wink(WO.d); F.duck.t += 14 * C.huepf.duck; F.schwanz.t += C.huepf.schwanz; } } }
    if (G) { const { P, m } = G, k = G.k, i = (k + G.r) % 2, lang = C.schritt.takt * (k === 0 || k === m - 1 ? 2 : 1), Q = j => P[min(m, j)]; G.t += dt; if (!G.von) G.von = G.f[i].slice();
      const u = min(1, G.t / lang), v = k === 0 ? u * u : k === m - 1 ? 1 - (1 - u) * (1 - u) : u, a = Q(k), b = Q(k + 1), c = Q(k + 2), z = tritt(b.map((x, j) => mi(x, c[j], .5)), i), w = auf(.04, .96, u), weg = hypot(z[0] - G.von[0], z[1] - G.von[1]);
      WO.x = mi(a[0], b[0], v); WO.z = mi(a[1], b[1], v); WO.d = mi(a[2], b[2], v); G.f[i] = G.von.map((x, j) => mi(x, z[j], w)); G.schwung = i; G.hoch = sin(PI * u) ** 2 * min(C.schritt.hoch, weg * .4);
      /* der Kopf bleibt im Raum stehen und holt dann rasch auf */ if (k < m) Z.kx += C.schritt.nick * (.5 - (u < .7 ? u / .7 : 1 - (u - .7) / .3)); Z.nick -= C.schritt.neig;
      if (u >= 1) { G.f[i] = z; G.von = null; G.t = 0; G.k++; if (WO.halt && G.k < m - 2) { G.P = P.slice(0, G.k + 2); G.m = G.k + 1; } if (G.k > G.m) { WO.gang = null; WO.d = wink(WO.d); } } }
  }
  const unterwegs = () => !!WO && !!(WO.sprung || WO.gang);

  function starte(n, wo) { const x = TATEN[n]; tat = x; tat.name = n; x.los?.(wo); x.dauer = x.d(); t0 = T; letzte = n; }
  function waehle() {
    if (WO) { WO.halt = false; if (still && !schlange.length) { /* ruhig sitzen: zurück zum Anfang, dann nur schauen */ if (!wahl.raum && abs(WO.d) > .04 && TATEN.huepfen) return starte("huepfen", "heim"); return starte("schauen"); } }
    if (schlange.length) { const [n, wo] = schlange.shift(); return n === "fliegen" ? starten(wo) : starte(n, wo); }
    if (still) return starte("ruhen"); const l = Object.entries(GEW).filter(([n, g]) => g > 0 && (n !== letzte || n === "schauen")); let g = l.reduce((a, x) => a + x[1], 0) * zz();
    for (const [n, w] of l) if ((g -= w) <= 0) return n === "fliegen" ? starten() : starte(n); starte("schauen");
  }

  const NULL = ["kx", "ky", "kz", "hv", "hh", "hs", "nick", "duck", "roll", "sx", "sz", "schnabel", "kehle", "plust", "lid", "schwanz", "schwanzs", "faecher", "fl", "fr", "al", "ar", "hl", "hr", "vl", "vr", "pl", "pr", "last", "h0", "h1", "b0", "b1", "px", "py", "pz", "gier", "kraft", "stark", "ruettel", "beben", "wedeln", "flattern", "schwirr", "hals", "strampel", "haube"], sitz = {};
  function schritt(dt) {
    T += dt; fahrt = 0; Z.stoss = 0; for (const n of NULL) Z[n] = 0; Z.halt = 1; if (LIEGT) Z.stk = Z.stf = Z.sth = Z.hieb = undefined;
    if (F1) fliege(dt); else { if (!tat || !unterwegs() && (T - t0 > tat.dauer || WO?.halt)) waehle(); if (F1) fliege(0); }
    if (H.posen) H.posen = null; /* Zustoßen meldet nur die laufende Tätigkeit */ const x = tat && !F1 ? tat : null; if (x) { Z.kd = Z.kn = Z.kr = null; x.tu(T - t0, x.dauer); }
    if (Z.kd == null) Z.kd = blick.kd; if (Z.kn == null) Z.kn = blick.kn; if (Z.kr == null) Z.kr = blick.kr;
    /* am Stamm: zur Seite blicken heißt um die Längsachse wenden, schräg legen um den Schnabel */ if (LIEGT) { Z.kw = Z.kd; Z.kd = Z.kr; Z.kr = 0; }
    /* der Rumpf folgt dem Blick ein wenig und ganz langsam, die Füße bleiben stehen */
    if (!F1) { Z.gier += klemm(Z.kd, -1, 1) * .07; Z.nick += .010 * sin(T * .61) + .006 * sin(T * 1.13); Z.sz += .10 * sin(T * .47); }
    if (WO && !F1) { nebenbei?.(dt); wandern(dt); }
    for (const n in F) { F[n].z = Z[n] ?? 0; sitz[n] = F[n].los(dt); } if (LIEGT) for (const n of ["stk", "stf", "sth", "hieb"]) if (Z[n] !== undefined) { F[n].setz(Z[n]); sitz[n] = Z[n]; }
    /* Zittern beim Schütteln: Die Stärke läuft über Federn, der Takt läuft durch */
    for (const n in ROH) { sitz[n] += ROH[n]; ROH[n] = 0; }
    const be = sitz.beben, w = T * ZP * C.zittertakt; sitz.roll += .085 * be * sin(w); sitz[LIEGT ? "kw" : "kr"] -= .20 * be * sin(w - .7); sitz.schwanzs += .16 * be * sin(w - 1.2) + .20 * sitz.wedeln * sin(T * ZP * 4.6);
    /* Flügelschwirren im Stand (Hühnervögel): schneller als die Federn folgen */ const sw = sitz.schwirr; if (sw > .001) { const a = sin(T * ZP * 9); sitz.al += .42 * sw * a; sitz.ar += .42 * sw * a; sitz.hl += .55 * sw * sin(T * ZP * 9 - .8); sitz.hr += .55 * sw * sin(T * ZP * 9 - .8); }
    /* Flügelschlagen am Platz */ if (sitz.flattern > .001) { const u = T * ZP * C.schlagAbflug * .62, a = sitz.flattern; for (const n of ["l", "r"]) { sitz["a" + n] += .58 * a * cos(u); sitz["h" + n] += .70 * a * cos(u - .6); sitz["p" + n] += .32 * a * max(0, -sin(u)); sitz["v" + n] += .14 * a * -sin(u); } }
    padel += dt * ZP * (F1 ? 0 : .22 + .055 * min(18, abs(fahrt)) + .9 * sitz.strampel);
    if (nass && !F1) { sitz.py += .22 * sin(T * 1.3) + .12 * sin(T * 2.1 + 1); sitz.roll += .012 * sin(T * .9); }
    if ((lidAb -= dt) < 0) { lidAb = zz() < .15 ? .35 : zw(2.5, 8); lidT = 0; } lidT += dt;
    ausgeben();
  }
  function fliege(dt) {
    const f = F1; f.t += dt; blick.kd = 0; blick.kn = 0; blick.kr = 0; naechst = T + 1.2;
    if (f.t < 0 && !f.S) { const e = auf(-DUCK, -.34 * QA, f.t); Z.duck = 4.2 * e; Z.nick = -.46 * e; Z.sx = 1.6 * e; Z.halt = 1 - e; Z.kn = .04; Z.kd = 0; Z.schwanz = .06 * e; return; }
    if (f.land >= 0) { f.land += dt; if (f.land * QL > 2.3) { F1 = null; letzte = "fliegen"; blick.kd = 0; starte(zz() < .5 && TATEN.lockern ? "lockern" : "schauen"); t0 = T; } return; }
    if (!f.S) stueck(null);
    while (f.t >= f.S.T) { const A = ende(f.S), l = f.S.land; f.t -= f.S.T; if (l) { f.land = 0; f.g = 0; F.px.setz(A.p[0], A.v[0]); F.py.setz(A.p[1], A.v[1]); F.pz.setz(A.p[2], A.v[2]); for (const n of ["px", "py", "pz"]) F[n].setz(0); F.kraft.setz(0); return; } stueck(A); }
    const S = f.S; let k = S.k; if (S.kreis && S.T > 9) k = .9 * puls(f.t, S.T * .52, S.T * .52 + .3, S.T * .52 + 1.6, S.T * .52 + 2.2); if (S.kurz) k = puls(f.t, .1, .5, S.T - 1.2, S.T - .6); if (S.land) k = 0; else k = max(k, .92 * (1 - C.segeln)); Z.kraft = k; Z.stark = S.s ? 1 : 0; Z.ruettel = S.r === 1 ? 1 : 0;
    Z.duck = 0; Z.halt = 1;
  }
  const FL = ["fl", "fr", "al", "ar", "hl", "hr", "vl", "vr", "pl", "pr", "last"];
  function ausgeben() {
    const f = F1, x = sitz, h = H; let w = 0, wf = 0, fest = 1, P = [x.px + x.sx, x.py, x.pz + x.sz], bank = 0, st = 0, brems = 0, vor = 0, lr = null, kr = x.kraft, g = 0, fa = 0;
    if (f) {
      if (f.S && f.land < 0) {
        const A = f.S.bei(min(f.t, f.S.T)); if (f.links) for (const q of [A.p, A.v, A.a]) q[2] = -q[2]; /* gespiegelte Runde */
        const bo = C.haken.bahn && bogen(C, T); if (bo) { const e = mi(f.S.b0 || 0, f.S.b1 || 0, auf(0, 1, f.t / f.S.T)); A.p[1] += e * bo.y; A.v[1] += e * bo.vy; fa = bo.falten * auf(.3, .6, e); kr *= mi(1, bo.kraft, auf(.3, .6, e)); }
        const v = hypot(A.v[0], A.v[2]); P = [A.p[0] + x.sx + x.px, A.p[1] + x.py, A.p[2] + x.sz + x.pz];
        if (v > 25) { const z = atan2(-A.v[2], A.v[0]); f.g += atan2(sin(z - f.g), cos(z - f.g)) * auf(20, 90, v); } g = f.g; bank = atan((A.a[0] * sin(g) + A.a[2] * cos(g)) / (981 / (art.g || 1))) * auf(80, 400, v); if (C.kurvenlage) bank = klemm(bank * C.kurvenlage, -.9, .9); st = atan2(A.v[1], max(v, 250)) * auf(0, 300, v);
        w = wf = 1; fest = 0; if (f.S.name === "absprung") { fest = 1 - auf(.14 * QA, .62 * QA, f.t); }
        if (f.S.land) { f.g -= ZP * Math.round(f.g / ZP); g = f.g; const r = (f.t - f.S.T) * QL; lr = r; vor = kurve(LA.vor, r); fest = auf(-.07, 0, r); st *= 1 - auf(-1.3, -.8, r); }
      } else if (f.land >= 0) { lr = f.land * QL; vor = 1; w = 1 - auf(.50, 1.15, lr); wf = 1 - auf(.40, 1.22, lr); kr = 0; g = 0; P[0] += kurve(LA.x, lr); P[1] += kurve(LA.y, lr); }
      wf = f.land >= 0 ? wf : f.S && f.S.name !== "absprung" ? 1 : auf(-.40 * QA, .06 * QA, f.t);
      if (!f.S || f.S.name === "absprung") w = auf(0, .42 * QA, f.t);
      f.ph += dtJetzt * ZP * mi(mi(C.schlag, C.schlagAbflug, x.stark), C.schlagRuettel, max(x.ruettel, brems)) * (f.S ? 1 : 0) * auf(-.05, .1, f.S?.name === "absprung" ? f.t : 1);
      g = f.S && f.land < 0 ? f.g : 0;
    }
    if (f) { /* fliegen, abheben oder aufsetzen */
      const starr = !f.S || f.S.name === "absprung" ? 1 - auf(.3 * QA, 1.2 * QA, f.t) : 0, A = flugform(C, { ph: f.ph, kraft: max(kr, starr), stark: max(x.stark, starr), brems, ruettel: x.ruettel, T, kurve: bank, falten: fa });
      if (lr !== null) { const b = auf(-1.35, -.92, lr), N = landeform(C, lr, T); for (const n in A) A[n] = mi(A[n], N[n], b); }
      A.steig = mi(x.nick, A.steig + .55 * st, w); A.bob *= w; A.kn = mi(x.kn, A.kn + .35 * st, w); A.faecher = mi(x.faecher, A.faecher, w); A.schwanz = mi(x.schwanz, A.schwanz, w); A.schwanzs = mi(x.schwanzs, A.schwanzs, w);
      for (const n of FL) A[n] = mi(x[n], A[n], n[0] === "f" ? wf : auf(0, .45, wf)); if (f.land >= 0 && wf < 1) { const u = puls(lr, 1.55, 1.75, 1.8, 2.05); A.fl = max(A.fl, 0) + .10 * u; A.fr = max(A.fr, 0) + .10 * puls(lr, 1.7, 1.9, 1.95, 2.2); }
      stelle(C, h, A, { P: [P[0], P[1] - x.duck, P[2]], g: g + x.gier, bank: bank * w + x.roll * (1 - w), vor, gier: x.kd - x.gier + klemm(-bank * .5, -.3, .3) * w }, SK); h.flug = w * (1 - vor); h.schlank = w; h.hals = 0; h.duck = 0; h.kr = mi(x.kr, h.kr, w); { const e = kopfort(h); h.hv = mi(e[0], h.hv, w); h.hh = mi(e[1], h.hh, w); h.hs = mi(e[2], h.hs, w); }
      if (fest > 0 || f.land >= 0) { const ho = um.y([HU[0], 0, 0], h.dreh), hu = [h.x + ho[0], h.y + HU[1], h.z + ho[2]]; h.fuss = h.fuss.map((a, i) => { const s = i ? -1 : 1, b = stand(i), c = [0, 1, 2].map(j => mi(a[j], b[j], fest)), o = hin([SK.KNIE[0] - HU[0], SK.KNIE[1] - HU[1], SK.KNIE[2] * s], h.dreh, h.nick, h.roll), kn = [0, 1, 2].map(j => hu[j] + o[j]), e = [c[0] - kn[0], c[1] + SK.FUSS[1] - kn[1], c[2] - kn[2]], l = hypot(...e), M = C.beinMax, q = l > M ? M / l : 1; return [kn[0] + e[0] * q, kn[1] + e[1] * q - SK.FUSS[1], kn[2] + e[2] * q, mi(h.dreh, 0, fest), mi(a[4], b[4], fest), a[5] * (1 - fest)]; }); }
    } else { /* sitzen: Kopf bleibt an seinem Ort, auch wenn der Rumpf sich neigt */
      for (const n of FL) h[n] = x[n]; h.nick = x.nick; h.roll = x.roll; h.dreh = x.gier; h.duck = x.duck; h.y = P[1]; h.x = P[0]; h.z = P[2]; h.kd = x.kd - x.gier; h.kn = x.kn; h.kr = x.kr; h.faecher = x.faecher; h.schwanz = x.schwanz; h.schwanzs = x.schwanzs; h.flug = 0; h.schlank = 0; h.hals = klemm(x.hals); h.bodenlos = nass;
      if (LIEGT) { h.kw = x.kw; h.x += x.stk; h.schwanz += .07 * x.sth; if (abs(x.hieb) > .001) { const a = klemm(x.hieb), b = klemm(-x.hieb), r = 1 - max(a, b); h.kn *= r; h.kw *= r; h.kd *= r; h.nick += .05 * b - .03 * a; } }
      [h.hv, h.hh, h.hs] = kopfort(h); h.fuss = [0, 1].map(stand); if (LIEGT && abs(x.hieb) > .001) hieb(C, h, x.hieb, boden, platz);
    }
    h.fl = klemm(h.fl); h.fr = klemm(h.fr); h.faecher = klemm(h.faecher); h.plust = max(0, x.plust); h.kehle = max(0, x.kehle); h.haube = klemm(x.haube); h.schnabel = max(0, x.schnabel); h.haengt = [klemm(x.h0), klemm(x.h1)];
    const hl = LIEGT && !f ? .55 * auf(.8, 1, klemm(x.hieb)) : 0; h.lid = klemm(max(x.lid, hl, lidT < .24 ? sin(PI * lidT / .24) ** 2 : 0)); h.zeit = T; h.stoss = Z.stoss || h.posen?.stoss || 0 /* „jetzt zugestoßen“, 0 bis 1: eine Tätigkeit setzt Z.stoss, js/vogel3d-fang.js liest es */; const at = sin(T * ZP * C.atemtakt); h.atem = 1.5 * (at + .25 * at * at) * (1 - w) + w * .5 * sin(T * ZP * .8); h.nick += .005 * at * (1 - w);
    const lu = .35 + .65 * w; h.wind = [lu * (.010 * sin(T * 1.3) + .005 * sin(T * 3.1)) + w * .008 * sin(T * 11), 0, lu * .008 * cos(T * 1.7)];
    if (nass) h.linie = 0;
    if (WO?.h) { h.y += WO.h; for (const a of h.fuss) { a[1] += WO.h * .94 + .9 * WO.zehen; a[4] = max(a[4], .6 * WO.zehen); } }
    if (h.bodenlos) { const b = WO ? boden(...hier(0, 0)) : boden(platz[0], platz[1]); h.y += b; for (const a of h.fuss) a[1] += b * (1 - fest); }
    if (WO && (WO.x || WO.z || WO.d)) versetzt(h, WO.d, WO.x, WO.z); if (dreh0 || platz[0] || platz[1]) versetzt(h, dreh0, platz[0], platz[1]);
  }
  function versetzt(h, d, x, z) { const p = um.y([h.x, 0, h.z], d); h.x = p[0] + x; h.z = p[2] + z; h.dreh += d; for (const a of h.fuss) { const o = um.y([a[0], 0, a[2]], d); a[0] = o[0] + x; a[2] = o[2] + z; a[3] += d; } }
  /* Punkt neben dem Standort in der Welt, nur mit WO */
  function hier(x, z) { const p = um.y([x, 0, z], WO.d), o = um.y([p[0] + WO.x, 0, p[2] + WO.z], dreh0); return [o[0] + platz[0], o[2] + platz[1]]; }
  /* Kopf im Sitzen: wo er im Rumpfmaß hin muss, damit er im Raum an seinem Ort bleibt */
  function kopfort(h) {
    const x = sitz, S = SK.HALS_H, ho = um.y([HU[0], 0, 0], h.dreh), /* beim Verlagern des Gewichts geht er mit */ z = [S[0] + x.kx + .9 * x.sx + (LIEGT ? x.stk : 0) - h.x - ho[0], S[1] + x.ky - HU[1] - h.y + h.duck, x.kz + .9 * x.sz - h.z - ho[2]], d = her(z, h.dreh, h.nick, h.roll);
    return [d[0] + HU[0] - S[0], d[1] + HU[1] - S[1], d[2]].map((q, i) => mi([x.kx, x.ky, x.kz][i], KW > 8 ? q * (1 + (q / KW) ** 8) ** -.125 : KW * tanh(q / KW), klemm(x.halt)) + [x.hv, x.hh, x.hs][i]);
  }
  /* im Wasser: Fuß i rudert unter dem Rumpf und kippt mit ihm */
  function ruderfuss(i) { const s = i ? -1 : 1, a = padel + (i ? PI : 0), P = [SK.FUSS[0] - 3 + 3.6 * cos(a), SK.FUSS[1] + 1.4 + 1.3 * max(0, sin(a)), SK.FUSS[2] * .9 * s], o = hin([P[0] - HU[0], P[1] - HU[1], P[2]], sitz.gier, sitz.nick, sitz.roll), h0 = um.y([HU[0], 0, 0], sitz.gier); return [sitz.px + sitz.sx + h0[0] + o[0], -WL + sitz.py - sitz.duck + HU[1] + o[1], sitz.pz + sitz.sz + h0[2] + o[2], sitz.gier, .15, .75 - .5 * sin(a) - sitz.nick]; }
  /* Standfuß i (0 rechts, 1 links), gehoben um b */
  function stand(i) { if (nass) return ruderfuss(i); if (GA) { const [x, z, d] = GA.fuss[i], o = um.y([x - platz[0], 0, z - platz[1]], -dreh0); return [o[0], boden(x, z) + GA.hub[i], o[2], d - dreh0, GA.griff[i], 0]; }
    if (WO?.gang) { const G = WO.gang, f = G.f[i], p = um.y([f[0] - WO.x, 0, f[1] - WO.z], -WO.d), l = G.schwung === i ? G.hoch : 0; return [p[0], boden(...hier(p[0], p[2])) + l, p[2], f[2] - WO.d, .25 * min(1, l), 0]; }
    const s = i ? -1 : 1, e = klemm(sitz["b" + i] || 0, 0, 1.05), b = bein[i], X = SK.FUSS[0] - .5 * s + (LIEGT ? sitz.stf || 0 : 0), Zz = SK.FUSS[2] * s, w = WO ? null : um.y([X, 0, Zz], dreh0), q = e < .003 ? 0 : e; return [X + b[0] * q * q, (WO ? boden(...hier(X, Zz)) : boden(w[0] + platz[0], w[2] + platz[1])) + b[1] * q + (LIEGT ? 1.1 * (sitz.sth || 0) : 0), Zz + b[2] * q * q, 0, mi(wahl.ast && !LIEGT && !wahl.klettern ? .45 : 0, b[3], q), b[4] * q]; }

  let dtJetzt = 0; for (const n in F) sitz[n] = F[n].w; starte("ruhen");
  const ALIAS = { abflug: "fliegen", ruderflug: "fliegen", segeln: "fliegen", kreisen: "fliegen", ruetteln: "fliegen", fluegelstrecken: "strecken", einbein: "bein" };
  return {
    H, get h() { return H; }, taten: LIEGT ? Object.keys(TATEN).filter(n => GEW[n] > 0) : [...Object.keys(TATEN), "fliegen", "ruetteln", "kreisen", "landung"],
    weiter(dt) { dt = klemm(dt || 0, 0, .1); const n = max(1, Math.ceil(dt * 240)); if (dt > 0) for (let i = 0; i < n; i++) { dtJetzt = dt / n; schritt(dt / n); } else { dtJetzt = 0; ausgeben(); } return H; },
    /* wo: putzen "brust" | "schulter" | "ruecken" | "fluegel", strecken 1 | -1, fliegen { runden, ruetteln } */
    tu(n, wo) {
      if (n === "landung" || n === "landen") { if (F1?.S?.kreis) { const S = F1.S, U = ZP / S.o; while (S.T - U > F1.t) S.T -= U; } else if (F1 && F1.i < 4) F1.n = 0; return; }
      let m = ALIAS[n] || (TATEN[n] || n === "fliegen" ? n : "schauen"); /* Abflug vom Stamm gibt es nicht, fliegende Spechte zeigt flug() */ if (LIEGT && m === "fliegen") m = "klettern"; const o = m === "fliegen" ? { ...(n === "ruetteln" ? { ruetteln: true } : n === "kreisen" ? { runden: 2 } : {}), ...(wo || {}) } : wo;
      if (F1) schlange = [[m, o]]; else if (GA) { schlange = [[m, o]]; anhalten(); } else if (unterwegs()) { schlange = [[m, o]]; WO.halt = true; } else if (m === "fliegen") { starten(o); } else starte(m, o);
    },
    versetze, get tat() { return F1 ? (F1.land >= 0 ? "landen" : F1.S?.name || "ducken") : tat?.name; }, get fliegt() { return !!F1; }, get stillstand() { return still; }, set stillstand(x) { if (WO) { if (x && !still && !F1) { if (unterwegs()) WO.halt = true; else if (tat?.name !== "schauen") starte("schauen"); } } else if (x && !still && !F1 && !/^(ruhen|schauen)$/.test(tat?.name)) { if (GA) { schlange = [["ruhen"]]; anhalten(); } else starte("ruhen"); } still = !!x; }
  };
}
return { leben, flug, phasen, werte, flugform, stelle, lage, hieb };
})();
