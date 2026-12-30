/* Watvögel mit ihren Küken auf der Startseite (Bilder: tools/voegel/arten/watvoegel_jung.js, Blatt <id>-jung).
   Küken können nicht fliegen. Deshalb kommt die ganze Familie zu Fuß vom Rand herein, bleibt mindestens eine Viertelstunde und läuft wieder hinaus. Reine Gäste (Knutt, Sanderling …) haben hier keine Jungen.
   Der Altvogel führt, die Küken flitzen in kurzen Sprints hinterher. Dazwischen gibt es Szenen (SZENEN): unter dem Altvogel wärmen, bei Gefahr ducken, Wettlauf, Kabbelei, füttern, nachmachen, Flügelchen üben.
   Alles ist eine Funktion der Uhr wie in szene-voegel.js: Jeder Vogel m bekommt eine Kette von Stücken, m.t ist das Ende der Kette. Vor jeder gemeinsamen Szene füllt bis(m, t) die Zeit, damit alle zugleich beginnen.
   Aufbau: Wann und wo · Gelände · Bewegungen · Szenen · Besuch */
window.SzKueken = (() => {
"use strict";
/* von, bis: Tag [Monat, Tag], an dem Altvögel mit kleinen Küken unterwegs sind. n Küken, eltern wie viele führen, fuettert: die Eltern bringen Nahrung (die übrigen Küken picken selbst).
   Kiebitz, Brachvogel, Bekassine, Flussregenpfeifer nach dem Artenschutz-Portal NRW, Sandregenpfeifer nach NABU, die übrigen geschätzt aus Legezeit und Brutdauer */
const FAMILIE = {
  kiebitz: { von: [4, 25], bis: [6, 25], n: [3, 4], eltern: 2 }, brachvogel: { von: [5, 1], bis: [6, 25], n: [3, 4], eltern: 2 }, bekassine: { von: [5, 10], bis: [6, 30], n: [2, 4], eltern: 1 },
  flussregenpfeifer: { von: [5, 15], bis: [7, 15], n: [3, 4], eltern: 2 }, austernfischer: { von: [5, 22], bis: [7, 20], n: [2, 3], eltern: 2, fuettert: true }, rotschenkel: { von: [5, 15], bis: [7, 5], n: [3, 4], eltern: 1 },
  saebelschnaebler: { von: [5, 20], bis: [7, 15], n: [3, 4], eltern: 2 }, sandregenpfeifer: { von: [5, 10], bis: [7, 31], n: [3, 4], eltern: 2 }, seeregenpfeifer: { von: [5, 15], bis: [7, 31], n: [2, 3], eltern: 1 },
  waldschnepfe: { von: [4, 25], bis: [6, 30], n: [3, 4], eltern: 1 }, flussuferlaeufer: { von: [5, 25], bis: [7, 15], n: [3, 4], eltern: 1 }
};
/* Wer wo führt, mit Gewicht im Los */
const ORT = {
  wiese: { kiebitz: 3, brachvogel: 1.3, rotschenkel: .8, austernfischer: .9, bekassine: .8 }, kueste: { austernfischer: 2.2, sandregenpfeifer: 2, saebelschnaebler: 1.8, seeregenpfeifer: 1, rotschenkel: .8 },
  see: { flussregenpfeifer: 2, flussuferlaeufer: 1.6, bekassine: .6 }, wald: { waldschnepfe: 2, flussuferlaeufer: 1 }
};
const OFT = .42;   // so oft gehört ein Fenster des Kanals in der Kükenzeit einer Familie
const jahrtag = (m, t) => m * 31 + t, klemm = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, misch = (a, b, t) => a + (b - a) * t, weich = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); }, zw = (r, a, b) => a + (b - a) * r(), PI = Math.PI;
/* Wie weit die Kükenzeit ist: 0 frisch geschlüpft bis 1 fast flügge, null = gerade keine Küken */
function alter(id, d) { const F = FAMILIE[id]; if (!F) return null; const t = jahrtag(d.getMonth() + 1, d.getDate()), a = jahrtag(...F.von), b = jahrtag(...F.bis); return t < a || t > b ? null : (t - a) / (b - a); }
const landschaft = st => st.meer ? "kueste" : st.wald ? "wald" : st.wiese ? "wiese" : !st.trocken && st.ufer ? "see" : "";

/* ---------- Gelände ---------- */
/* { x0, x1 Raum der Familie, y(x, t) Höhe am Boden, t 0 hinten bis 1 vorn, ein Punkt außerhalb des Bilds, unten: kommt vom unteren Rand } */
function gelaende(st, r) {
  const B = st.breit, H = st.hoch, S = st.s, h = st.handy;
  if (st.meer) {
    const K = st.kueste; if (!K) return null; const v0 = zw(r, 16, 30) * S, strand = (x, t) => Math.min(K.hochwasser(Math.max(x, B * .2)) + v0 + (t - .5) * 34 * S, H - 9 * S), gras = (x, t) => Math.min(H - 7 * S, st.boden(Math.max(0, x)) + (12 + 14 * t) * S);
    return { x0: B * (h ? .26 : .27), x1: B * (h ? .56 : .5), y: (x, t) => misch(gras(x, t), strand(x, t), weich(.10, .27, x / B)), ein: -1, sand: true };
  }
  if (st.wald) { const D = H - st.wl, T = st.teich, l = Math.max(B * (h ? .56 : .47), T ? T.x + T.rx * 1.35 : 0); return { x0: l, x1: Math.max(l + 60, B * (h ? .75 : .69)), y: (x, t) => st.wl + D * misch(h ? .20 : .42, h ? .42 : .72, t), unten: true }; }
  if (st.wiese) { const f = zw(r, .42, .62); return { x0: B * (h ? .12 : .16), x1: B * (h ? .56 : .58), y: (x, t) => misch(st.wl, st.boden(klemm(x, 0, B)), f + (t - .5) * .3), ein: -1 }; }
  if (h) return null; const links = r() < .5, u = x => st.ufer(klemm(x, 0, B)); return { x0: links ? B * .012 : B * .885, x1: links ? B * .115 : B * .985, y: (x, t) => Math.min(H - 6 * S, u(x) + (12 + 26 * t) * S), ein: links ? -1 : 1, vorne: true };   // See: vorn auf der Böschung am Rand
}

/* ---------- Bewegungen ---------- */
/* W: Werkzeug aus szene-voegel.js. L Körperlänge des Kükens in Bildpunkten */
function werkstatt(W, st, G) {
  const L = m => W.laenge(m.id) * m.s, hier = m => { const { x, y, s } = m; return () => ({ x, y, s, boden: true }); };
  const halte = (m, d, P, tempo, wo = hier(m)) => { const p = W.posen(m, P, tempo), re = m.re; W.stueck(m, d, u => ({ ...wo(u), ...p(u, re) })); };
  const dreh = (m, re) => W.wende(m, re, hier(m));
  /* Küken läuft nach (x, t), y geht vor t. bl Körperlängen je Sekunde, flatter: mit schlagenden Flügelchen */
  function lauf(m, x, t, { bl = 6, flatter = 0, y, weich: we = .16 } = {}) {
    const x0 = m.x, y0 = m.y, y1 = y ?? G.y(x, t), W0 = x - x0, weg = Math.hypot(W0, (y1 - y0) * 1.5); if (weg < 2) return; if (Math.abs(W0) > 2) dreh(m, W0 > 0);
    const b = m.b, re = m.re, s0 = m.s, s1 = W.tiefe(y1) * m.g, l = L(m), d = Math.max(.22, weg / Math.min(bl * l, 175 * Math.max(.8, st.s))) + we * .5, n = Math.max(1, Math.round(weg / (l * 1.15))), R = [...W.gang(b, "s0", "x0", re), ...W.gang(b, "x0", "s0", re).slice(1), ...W.gang(b, "s0", "x1", re).slice(1), ...W.gang(b, "x1", "s0", re).slice(1)], e = Math.min(.4, we / d);
    const zug = q => { const f = 1 / (1 - e); return q < e ? f * q * q / (2 * e) : q > 1 - e ? 1 - f * (1 - q) ** 2 / (2 * e) : f * (q - e / 2); };
    W.stueck(m, d, u => { const q = zug(klemm(u / d)), c = q * n, auf = flatter && u > .12 && u < d - .14, f = auf ? { fr: Math.sin(u * 34) > 0 ? "j3" : "j4", re, vor: null, mi: 1 } : W.schau(R, u >= d ? 1 : c % 1); return { x: x0 + W0 * q, y: misch(y0, y1, q) - Math.abs(Math.sin(c * 2 * PI)) * l * (auf ? .13 : .035), ...f, rot: auf ? -.1 : 0, s: misch(s0, s1, q), boden: true }; });
    m.x = x; m.y = y1; m.s = s1;
  }
  /* Hüpfer auf der Stelle mit flatternden Flügelchen */
  function huepf(m, n = 2, hoch = .5) { const l = L(m), D = .34, { x, y, s, re } = m; W.stueck(m, n * D, u => { const q = u / D % 1; return { x, y: y - (u >= n * D ? 0 : 4 * q * (1 - q)) * l * hoch, fr: u > n * D - .05 || u < .03 ? "s0" : Math.sin(u * 38) > 0 ? "j3" : "j4", re, s, boden: true }; }); }
  /* Sich schütteln */
  const schuettel = (m, r, P, t) => { P.push([t, "p1", , 2]); t += .45; for (let i = 0; i < 4; i++) P.push([t, i % 2 ? "p3" : "p2", , .7]), t += .1; P.push([t, "p1", , .8]); t += .25; P.push([t, "s0", , 2]); return t + .5; };
  /* Ruhig beschäftigt: picken, gucken, putzen. d Sekunden auf der Stelle */
  function kram(m, r, d) {
    if (d < .02) return; if (d < .9) return halte(m, d, [[0, "s0"]]); const P = [[0, "s0"]]; let t = zw(r, .05, .5);
    while (t < d - .9) { const z = r(), rest = d - t; if (z < .5) for (let i = 1 + Math.floor(r() * 3); i-- > 0 && t < d - .8;) { P.push([t, "x2", , .8]); t += zw(r, .22, .4); P.push([t, "s0", , .8]); t += zw(r, .22, .45); } else if (z < .84 || rest < 2.6) { P.push([t, ["s1", "s2", "s3", "s4"][Math.floor(r() * 4)]]); t += zw(r, .4, 1.3); } else if (z < .92) t = schuettel(m, r, P, t); else { P.push([t, "s6"]); t += zw(r, 1.1, 1.7); P.push([t, "s0"]); t += .4; } }
    P.push([Math.max(t, d - .35), "s0", , .8]); halte(m, d, P);
  }
  /* Küken: bis zur Sekunde t um den Punkt c herumstöbern */
  function stoebere(m, r, t, c, weit) {
    while (m.t < t - .03) { const rest = t - m.t; if (rest < 3 || r() < .35) { kram(m, r, Math.min(rest, zw(r, 1.2, 4))); continue; } const x = klemm(c.x + zw(r, -weit, weit), G.x0 - 10, G.x1 + 10), l = Math.abs(x - m.x) / L(m) / 4.6; if (l > rest - 1.2) { kram(m, r, Math.min(rest, 2)); continue; } lauf(m, x, klemm(m.spur + zw(r, -.12, .12)), { bl: zw(r, 3.6, 6.5) }); kram(m, r, Math.min(t - m.t, zw(r, .7, 2.6))); }
  }
  /* Altvogel: bis zur Sekunde t stehen, picken, schauen */
  function wache(m, r, t) { while (m.t < t - .03) { const rest = t - m.t; if (rest < 1.6) halte(m, rest, [[0, "s0"]]); else W.stehe(m, r, rest < 9 ? rest : zw(r, 4, 7), 0); } }
  return { L, halte, dreh, lauf, huepf, schuettel, kram, stoebere, wache, hier };
}

/* ---------- Szenen ----------
   F { r, A Altvogel, Z zweiter Altvogel, K Küken, X Werkstatt, W, G, st, ende }. Jede beginnt, wenn alle bei derselben Sekunde stehen (gleich), und muss nicht gleichzeitig enden */
const alle = F => [F.A, ...(F.Z ? [F.Z] : []), ...F.K];
function gleich(F, t = Math.max(...alle(F).map(m => m.t))) { const { X, r } = F; for (const k of F.K) X.stoebere(k, k.r, t, F.A, F.weit); X.wache(F.A, F.A.r, t); if (F.Z) X.wache(F.Z, F.Z.r, t); return t; }
const platz = (F, m, x) => klemm(x, F.G.x0 - 14, F.G.x1 + 14), misc = (r, l) => l.map(k => [r(), k]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
/* Der Altvogel geht nach (x, t), die Küken in Sprints hinterher, eines trödelt */
function ziehe(F, x, t, { y, hinaus } = {}) {
  const { A, Z, K, X, W, G, r } = F, t0 = A.t, x0 = A.x, y0 = A.y, zy = y ?? G.y(x, t), dir = x > x0 ? 1 : -1, La = W.laenge(A.id) * A.s; W.gehe(A, A.r, x, zy, true); if (A.t === t0) return; const D = A.t - t0, troedler = K.length > 2 && !hinaus ? Math.floor(r() * K.length) : -1;
  K.forEach((k, i) => {
    const q = k.r, off = -dir * (La * .55 + (i + .4) * X.L(k) * 1.15), bei = f => ({ x: misch(x0, x, f) + off, y: y !== undefined || F.rein ? misch(y0, zy, f) + (k.spur - .5) * 9 * k.s + (F.G.unten ? i * 5 * k.s : 0) : undefined }); X.kram(k, q, zw(q, .2, 1.4) + (i === troedler ? zw(q, 1.8, 3.2) : 0)); let f = 0;
    while (f < 1) { const nun = klemm((k.t - t0) / D), z = f > .84 || nun > .95 ? 1 : Math.max(nun, f + .08); const p = bei(z), eilig = i === troedler && f === 0; X.lauf(k, p.x, k.spur, { bl: eilig ? 9.5 : zw(q, 5.5, 8), flatter: eilig || q() < .12 ? 1 : 0, y: p.y }); f = z; if (f < 1) { const warte = t0 + D * Math.min(1, f + zw(q, .10, .2)) - k.t; if (warte > .15) X.kram(k, q, Math.min(warte, 3)); } }
  });
  if (Z) { X.wache(Z, Z.r, t0 + zw(r, 1.5, 3.5)); const zx = hinaus ? x - dir * La * 2.6 : platz(F, Z, x - dir * La * zw(r, 1.7, 2.3)); W.gehe(Z, Z.r, zx, y !== undefined ? zy : G.y(zx, Z.spur), true); }
}
const SZENEN = {
  /* Unter den Bauch: Der Altvogel setzt sich, die Küken schlüpfen unter, ab und zu guckt eines heraus. Die ersten zehn Tage brauchen sie das, bei jungen Küken kommt es öfter vor */
  hudern: { g: F => W2(F, "j2") ? 3 - 1.6 * F.alt : 0, spiel(F, t0) {
    const { A, K, X, r } = F, dir = A.re ? 1 : -1, La = F.W.laenge(A.id) * A.s, D = zw(r, 26, 44), setz = 2.4, auf = t0 + D; const P = [[0, "s3"], [.8, "s0"], [setz, "j2", , 1.7]]; for (let t = setz + 6; t < D - 4; t += zw(r, 5, 9)) P.push([t, "j2~3", , 1.6], [t + .7, "j2", , 1.6]); P.push([D, "s0", , 1.8]); X.halte(A, D + 2.2, P);
    const O = misc(r, [-.24, .02, .20, -.08]), spaet = K.length > 2 && r() < .6 ? K.length - 1 : -1;
    K.forEach((k, i) => {
      const q = k.r, o = O[i % 4], x = A.x + dir * o * La; if (i === spaet) X.stoebere(k, q, t0 + zw(q, 7, 12), A, F.weit * .7); else X.kram(k, q, setz + .9 + i * .7 + zw(q, 0, .8));
      X.lauf(k, x, k.spur, { bl: i === spaet ? 9 : 6, flatter: i === spaet ? 1 : 0, y: A.y - 1.2 - i * .25 }); const re = o > 0 === A.re || o === .02 ? A.re : !A.re; X.dreh(k, re); const d = auf + .4 + i * .15 - k.t; if (d < 2) return X.kram(k, q, Math.max(0, d));
      /* herausgucken: ein Stück vor, umsehen, zurück ins Warme */
      const w = []; for (let t = zw(q, 2, 7); t < d - 5; t += zw(q, 8, 15)) w.push([t, zw(q, 1.6, 3.6)]); const raus = re ? 1 : -1, weit = La * (.40 - Math.abs(o)) + X.L(k) * .12, wo = u => { let g = 0; for (const [a, l] of w) g = Math.max(g, weich(a, a + .5, u) * weich(a + l + .5, a + l, u)); return g; }, { y, s } = k; X.halte(k, d, [[0, "s0"], [.05, "j2", , 1.2], [d - .6, "s0", , 1.2]], 1, u => ({ x: x + raus * weit * wo(u), y, s, boden: true }));
    });
    /* alle heraus, schütteln */
    K.forEach((k, i) => { const q = k.r; X.kram(k, q, .5 + i * .35); X.lauf(k, platz(F, k, A.x + dir * La * zw(q, -.9, 1.2)), k.spur, { bl: 6 }); const P = [[0, "s0"]]; X.halte(k, X.schuettel(k, q, P, .1) + .1, P); });
  } },
  /* Gefahr: Der Altvogel reckt sich und ruft, alle Küken drücken sich flach auf den Boden, bis Entwarnung kommt */
  ducken: { g: () => 1.3, spiel(F, t0) {
    const { A, Z, K, X, r } = F, D = zw(r, 5, 8); X.halte(A, D + 1.4, [[0, "s3", , .5], [.9, "s1"], [2.1, "s3"], [3, "s2"], [4.3, "s3"], [D, "s0"]]); if (Z) X.halte(Z, D + .8, [[0, "s0"], [.25, "s3", , .5], [1.6, "s2"], [3.4, "s1"], [D - .3, "s0"]]);
    K.forEach((k, i) => { const q = k.r, a = .3 + q() * .35, e = D + .3 + i * .35 + q() * .5, P = [[0, "s0"], [a, "j1", , .55], [e, "s0", , 1.4]]; const t = X.schuettel(k, q, P, e + .8); X.halte(k, t + .1, P); });
  } },
  /* Wettlauf zu zweit: nebeneinander los, der Sieger hüpft, dann zurück zum Altvogel */
  wettlauf: { g: F => F.K.length > 1 ? 2.2 : 0, spiel(F, t0) {
    const { A, K, X, G, r } = F, [a, b] = misc(r, K), l = X.L(a), re = A.x < (G.x0 + G.x1) / 2, dir = re ? 1 : -1, sx = platz(F, a, A.x - dir * l * 1.5), ziel = klemm(sx + dir * l * zw(r, 9, 14), G.x0 - 14, G.x1 + 14), ta = klemm(a.spur + .1), tb = klemm(ta - .22);
    X.lauf(a, sx, ta, { bl: 6 }); X.lauf(b, sx - dir * l * .15, tb, { bl: 6 }); X.dreh(a, re); X.dreh(b, re); const los = Math.max(a.t, b.t) + .7; for (const k of [a, b]) X.halte(k, los - k.t, los - k.t > .6 ? [[0, "s0"], [.1, k === a ? "s1" : "s2"], [los - k.t - .3, "s0"]] : [[0, "s0"]]);
    X.lauf(a, ziel, ta, { bl: 9.5 }); X.lauf(b, ziel - dir * l * 1.1, tb, { bl: 8.2, flatter: 1 }); X.dreh(a, !re); X.huepf(a, 3, .55); X.kram(b, b.r, .9); X.huepf(b, 1, .35);
    X.kram(a, a.r, zw(r, .5, 1.5)); X.kram(b, b.r, zw(r, .3, 1)); for (const k of [b, a]) X.lauf(k, platz(F, k, A.x + dir * l * zw(r, 1, 3)), k.spur, { bl: zw(r, 6, 8) });
  } },
  /* Kabbelei: Zwei stehen sich gegenüber, hüpfen flatternd hoch, dann nimmt eines Reißaus und das andere jagt hinterher */
  kabbeln: { g: F => F.K.length > 1 ? 1.5 : 0, spiel(F, t0) {
    const { A, K, X, G, r } = F, [a, b] = misc(r, K), l = X.L(a), dir = A.x < (G.x0 + G.x1) / 2 ? 1 : -1, m = platz(F, a, A.x + dir * l * zw(r, 3, 4.5)), t = klemm((a.spur + b.spur) / 2 + .05); X.lauf(a, m - l * .62, t, { bl: 6 }); X.lauf(b, m + l * .62, t, { bl: 6 }); X.dreh(a, true); X.dreh(b, false);
    let e = Math.max(a.t, b.t) + .3; for (const k of [a, b]) X.kram(k, k.r, e - k.t); X.halte(a, .7, [[0, "s0"], [.05, "s3"], [.45, "s0"]]); X.halte(b, .7, [[0, "s0"], [.2, "s3"], [.55, "s0"]]); X.huepf(a, 2, .6); X.halte(b, .17, [[0, "s0"]]); X.huepf(b, 2, .6); X.halte(a, .4, [[0, "s0"], [.05, "s4", , .6], [.3, "s0", , .6]]); X.huepf(a, 1, .7);
    const flucht = platz(F, b, m + dir * l * zw(r, 7, 10)); X.lauf(b, flucht, klemm(t + .15), { bl: 9.5, flatter: 1 }); X.halte(a, .25, [[0, "s0"]]); X.lauf(a, flucht - dir * l * 1.2, t, { bl: 8.6 }); X.kram(b, b.r, .8); X.lauf(b, platz(F, b, A.x), b.spur, { bl: 7 }); X.kram(a, a.r, 1.6); X.lauf(a, platz(F, a, A.x + dir * l * 2), a.spur, { bl: 6.5 });
  } },
  /* Austernfischer: Der Altvogel findet etwas, alle rennen hin und betteln, der Reihe nach bekommt eines einen Bissen */
  fuettern: { g: F => F.fuettert ? 3.5 : 0, spiel(F, t0) {
    const { A, K, X, W, r } = F, dir = A.re ? 1 : -1, La = W.laenge(A.id) * A.s, l = X.L(K[0]), P = [[0, "s0"], [.1, "x2"], [1.1, "x2~3", , .7], [1.4, "x2", , .7], [2.1, "s0"]], reihe = misc(r, K), da = 4.2, takt = 3.1; let t = da; reihe.forEach((_, i) => { const a = da + i * takt; P.push([a, "x2", , .9], [a + 1.3, "s0", , .9]); }); t = da + K.length * takt; X.halte(A, t + .6, P);
    const vorn = A.x + dir * (La * .47 + l * .42); reihe.forEach((k, i) => { const q = k.r, x = i ? vorn + dir * l * (.5 + .55 * i) : vorn; X.kram(k, q, zw(q, .8, 1.8)); X.lauf(k, x, k.spur, { bl: 9, flatter: q() < .5 ? 1 : 0, y: A.y + (i % 2 ? -1 : 1) * (1 + i * 2.2) * k.s }); X.dreh(k, dir < 0); const dran = t0 + da + i * takt;
      /* betteln, bis es an der Reihe ist, dann vorrücken */
      const bettel = e => { const d = e - k.t; if (d < .15) return; const B = [[0, "s0"]]; for (let u = .1; u < d - .35; u += .5) B.push([u, "j5", , .7], [u + .27, "s3", , .7]); B.push([d - .2, "s0", , .7]); X.halte(k, d, B); }; if (i) { bettel(dran - .9); X.lauf(k, vorn, k.spur, { bl: 5, y: A.y + (i % 2 ? -1 : 1) * 1.4 * k.s }); X.dreh(k, dir < 0); } bettel(dran + .55); X.halte(k, 1.5, [[0, "s0"], [.05, "s3", , .6], [.5, "x2", , .7], [.95, "s3", , .7], [1.25, "s0"]]); X.lauf(k, platz(F, k, vorn + dir * l * zw(q, 2, 4)), klemm(k.spur + (i % 2 ? .1 : -.1)), { bl: 5.5 }); });
  } },
  /* Nachmachen: Der Altvogel putzt sich, ein Küken nach dem anderen macht es ihm nach */
  nachmachen: { g: () => 1.1, spiel(F) { const { A, K, X, r } = F; X.halte(A, 8, [[0, "s0"], [.3, "s6"], [3.4, "s0"], [4.2, "p1", , 3], [5.2, "p2", , .7], [5.45, "p3", , .7], [5.7, "p2", , .7], [6, "p1", , .8], [6.6, "s0", , 3]]); K.forEach((k, i) => { const a = 1.1 + i * .55 + k.r() * .3, P = [[0, "s0"], [.4, "s1"], [a, "s6"], [a + 2, "s0"]]; X.halte(k, X.schuettel(k, k.r, P, Math.max(a + 2.6, 6 + i * .3)) + .1, P); }); } },
  /* Flügelchen üben: Eines hüpft, die anderen lassen sich anstecken */
  ueben: { g: F => .6 + 1.2 * F.alt, spiel(F) { const { A, K, X, r } = F; X.halte(A, 5, [[0, "s0"], [.8, "s1"], [2.4, "s2"], [4.2, "s0"]]); misc(r, K).forEach((k, i) => { X.kram(k, k.r, .1 + i * 1.1); X.huepf(k, 2 + Math.floor(k.r() * 2), zw(k.r, .35, .6)); if (i && k.r() < .5) X.lauf(k, platz(F, k, k.x + (k.re ? 1 : -1) * X.L(k) * 2.5), k.spur, { bl: 7, flatter: 1 }); }); } }
};
const W2 = (F, bild) => !!F.A.b.F[bild];

/* ---------- Besuch ---------- */
/* Wer in diesem Fenster Küken führt, oder null */
function wer(W, st, ms) {
  const o = ORT[landschaft(st)], d = new Date(ms), p = W.phase(ms); if (!o || p === 4) return null; const r = W.wurf("kueken", ms), l = Object.entries(o).filter(([id]) => W.da(id + "-jung") && W.ART[id] && alter(id, d) !== null).map(([id, g]) => [id, g * (id === "waldschnepfe" ? [2, .4, .15, .6][p] : +W.ART[id].h[p] > 0 ? 1 : 0)]).filter(x => x[1]); if (!l.length || r() > OFT) return null;
  let s = l.reduce((a, x) => a + x[1], 0) * r(); for (const [id, g] of l) if ((s -= g) <= 0) return id; return null;
}
function besuch(W, st, r, id, ms, dauer) {
  const E = FAMILIE[id], d = new Date(ms), a = alter(id, d) ?? .3, G = gelaende(st, r), jb = W.blatt(id + "-jung"); if (!G || !jb) return null; const X = werkstatt(W, st, G), mitte = (G.x0 + G.x1) / 2, eng = st.handy, n = Math.min(eng ? 3 : 4, E.n[0] + Math.floor(r() * (E.n[1] - E.n[0] + 1))), zwei = E.eltern > 1 && !eng && G.ein !== undefined && st.breit > 900 && G.x1 - G.x0 > 260 && r() < .7;
  const alt = (f, i) => { const b = W.blatt(W.kleid(id, f, d, i)); return b && { id, f, b, S: [], fx: [], t: 0, ph: r(), g: f === "w" ? .96 : 1, familie: true, eilig: 1.7, spur: i ? .15 : .5, r: W.wurf("kueken", ms, id, "alt", i) }; }, f = W.ART[id].f, A = alt(f ? "w" : "", 0), Z = zwei ? alt(f ? "m" : "", 1) : null; if (!A) return null;
  /* Größe im echten Verhältnis. Bis zum Flüggewerden wachsen sie */
  const g = jb.L / A.b.L * .85 * (1 + .25 * a), K = Array.from({ length: n }, (_, i) => ({ id, f: "", kueken: true, familie: true, b: jb, S: [], fx: [], t: 0, ph: r(), g: g * zw(r, .95, 1.06), takt: .024, spur: n > 1 ? misch(.3, 1, i / (n - 1)) : .7, r: W.wurf("kueken", ms, id, i) }));
  const F = { r, A, Z, K, X, W, G, st, alt: a, fuettert: E.fuettert, ende: dauer * .85, weit: 0 }; for (const m of alle(F)) { if (G.sand) m.nur = "s"; m.vorne = G.vorne; }
  const t0 = zw(r, 0, 12), ziel = () => ({ x: zw(r, G.x0 + 20, G.x1 - 20), t: zw(r, .3, .6) }), z0 = ziel(), re = G.unten ? r() < .5 : G.ein < 0, dir = re ? 1 : -1;
  /* Aufstellung außerhalb des Bilds, der Altvogel vorn */
  const La = W.laenge(id), rand = G.unten ? { x: klemm(z0.x - dir * 70, G.x0, G.x1), y: st.hoch + 40 } : { x: G.ein < 0 ? -70 : st.breit + 70 }; const setz = (m, i) => { m.x = rand.x - (G.unten ? dir * i * 7 : dir * (i ? La * .7 + i * 11 : 0)); m.y = G.unten ? rand.y + (i ? 16 + i * 8 : 0) : G.y(m.x, m.spur); m.s = W.tiefe(m.y) * m.g; m.re = re; m.t = t0; }; setz(A, 0); K.forEach((k, i) => setz(k, i + 1)); if (Z) { setz(Z, 0); Z.x -= dir * La * 2.6; Z.t = t0; }
  F.weit = La * A.s * 1.35; F.rein = G.unten; ziehe(F, z0.x, z0.t); F.rein = false; let zuletzt = "", seit = 0;
  while (true) {
    let t = gleich(F); if (t > F.ende - 25) break; t = gleich(F, t + zw(r, 10, 26)); F.weit = La * A.s * 1.35;
    if (seit > 1 || r() < .42) { seit = 0; const z = ziel(); if (Math.abs(z.x - A.x) < 40) z.x = klemm(A.x + (A.x < mitte ? 1 : -1) * zw(r, 60, 130), G.x0, G.x1); ziehe(F, z.x, z.t); continue; }
    const l = Object.entries(SZENEN).filter(([k]) => k !== zuletzt).map(([k, s]) => [k, s.g(F)]).filter(x => x[1] > 0); let s = l.reduce((a, x) => a + x[1], 0) * r(), k = l[0][0]; for (const [n, g] of l) if ((s -= g) <= 0) { k = n; break; } seit++; zuletzt = k; (F.folge ||= []).push([k, Math.round(t)]); SZENEN[k].spiel(F, t);
  }
  /* und wieder hinaus, wie sie gekommen sind */
  if (G.unten) { const x = klemm(A.x + (A.x < mitte ? 1 : -1) * 60, G.x0 - 20, G.x1 + 20); ziehe(F, x, .5, { y: st.hoch + 70, hinaus: true }); } else ziehe(F, G.ein < 0 ? -90 - La * 3 : st.breit + 90 + La * 3, .5, { hinaus: true }); if (G.unten) for (const k of K) if (k.y < st.hoch + 30) X.lauf(k, k.x + 12, k.spur, { y: st.hoch + 45 });
  A.folge = F.folge; return alle(F);
}
return { FAMILIE, ORT, SZENEN, alter, wer, besuch };
})();
