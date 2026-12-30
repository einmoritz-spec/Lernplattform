/* Säugetiere außerhalb des Waldes: wer wo vorkommt, und was im Wasser, am Strand und am eigenen Bau anders läuft als auf der Lichtung.
   Ablauf und Zeichnen stehen in szene-tiere.js, das diese Datei benutzt. Neue Landschaft: Zeile in GAESTE und OFT, dazu der Streifen in hang().
   GAESTE: [Art, Gewicht, Platz]. Platz: feld (Fläche hinter dem Hang), hang (Böschung oder Düne vorn), wasser, strand, in den Bergen matte, fels, wand, geroell, latsche, schnee, am Fluss ufer, bucht, wurzel, kies, flach, schwimm, kolk, hinten */
window.SzTierOrte = (() => {
"use strict";
const { klemm, weich } = Szene, misch = (a, b, t) => a + (b - a) * t;
const GAESTE = {
  wiese: [["reh", 1.7, "feld"], ["hase", 1.5, "hang"], ["fuchs", .8, "feld"], ["wildschwein", .22, "feld"], ["hirsch", .10, "feld"], ["igel", .8, "hang"], ["hermelin", .4, "hang"], ["feldhamster", .5, "hang"], ["wolf", .05, "feld"]],
  see: [["biber", 1.6, "wasser"], ["otter", .3, "wasser"], ["biber", .5, "hang"], ["otter", .25, "hang"], ["reh", .5, "hang"], ["waschbaer", .5, "hang"], ["hirsch", .06, "hang"]],
  kueste: [["seehund", 1.5, "strand"], ["kegelrobbe", 1.1, "strand"], ["seehund", .8, "wasser"], ["schweinswal", .6, "wasser"], ["kaninchen", 1.6, "hang"], ["hase", .35, "hang"]],
  /* Schilf: beide schwimmen durch die Gassen */
  schilf: [["biber", .8, "gasse"], ["otter", .4, "gasse"]],
  /* Berge: Gämse, Murmeltier, Steinbock, Schneehase und Schneemaus gibt es nur hier. Plätze: matte, fels, wand, geroell, latsche, schnee */
  alpen: [["gaemse", 1.2, "geroell"], ["gaemse", .8, "matte"], ["gaemse", .4, "fels"], ["steinbock", 1.4, "fels"], ["steinbock", .6, "wand"], ["steinbock", .7, "matte"], ["murmeltier", 2, "matte"], ["schneehase", .8, "latsche"], ["schneehase", .5, "matte"], ["schneehase", .5, "schnee"], ["schneemaus", .8, "geroell"], ["hermelin", .5, "geroell"], ["hermelin", .3, "matte"], ["hirsch", .15, "matte"], ["fuchs", .2, "matte"], ["luchs", .03, "matte"], ["wolf", .03, "matte"]],
  /* Fluss: Plätze in szene-fluss.js. Taucht ein Tier vorn an der Scheibe (kolk, bucht), kommt es aus dem Blatt <art>-tauch: zug0… an der Oberfläche, tauchen0… darunter */
  fluss: [["wasserspitzmaus", 1.3, "ufer"], ["wasserspitzmaus", .7, "bucht"], ["schermaus", 1.3, "ufer"], ["biber", .9, "schwimm"], ["biber", .3, "kolk"], ["biber", .3, "kies"], ["otter", .35, "kolk"], ["otter", .25, "schwimm"], ["otter", .25, "kies"], ["nutria", .3, "schwimm"], ["nutria", .3, "kies"], ["waschbaer", .5, "flach"], ["reh", .9, "hinten"], ["fuchs", .4, "hinten"], ["hirsch", .1, "hinten"]],
  wald: [["waschbaer", .35, "feld"], ["luchs", .08, "feld"], ["wolf", .04, "feld"]]   // zusätzlich zu den neun Waldarten
};
/* Wie oft in einem Zeitfenster überhaupt jemand kommt: Säugetiere sollen etwas Besonderes bleiben. Im Wald gelten die Werte der Kanäle */
const OFT = { wiese: [.55, .45], see: [.45, .40], kueste: [.55, .35], schilf: [.45, .35], alpen: [.6, .5], fluss: [.5, .5] };

/* Freie Wasserfläche auf der Höhe y, von links nach rechts */
function frei(st, y) {
  const B = st.breit; if (st.schilf) return SzGrund.schilf.gasse(st, y); if (st.meer) { let b = .1; while (b < .62 && st.kueste.hochwasser(b * B) > y + 16) b += .01; return [0, b * B]; }
  let a = .5, b = .5; while (a > 0 && st.ufer(a * B) > y + 8) a -= .01; while (b < 1 && st.ufer(b * B) > y + 8) b += .01; return [a * B, b * B];
}
/* Böschung: Streifen, auf dem ein Tier vorn stehen kann. seite: links oder rechts */
function hang(st, r, id, kanal, mehrere) {
  if (st.alpen) { const D = st.hoch - st.wl, T = st.teich, tief = Math.max(T.y + T.ry * 1.25, st.wl + D * .2), y = st.held ? st.wl + D * (.10 + .20 * r()) : misch(tief, st.wl + D * .82, { klein: .62, klein2: .2, klein3: .4 }[kanal] ?? .5) + (r() - .5) * D * .1, [lo, hi] = st.held ? [.60, .94] : [[.16, .52], [.46, .84]][kanal === "klein" ? 0 : 1]; return { b: () => y, lo: lo * st.breit, hi: hi * st.breit, links: st.held ? false : lo < .3, tief: 0, mehr: D * .05 }; }
  const L = { wiese: st.handy ? [[.05, .36]] : [[.05, .36], [.64, .93]], see: st.handy ? [[.075, .13], [.87, .925]] : [[.025, .145], [.855, .975]], kueste: [st.handy ? [.89, .97] : [.745, .94]] }[st.ort], w = r(); let i = Math.floor(w * L.length);
  if (st.ort === "wiese" && id !== "hermelin" && w < .8) i = 0; if (id === "murmeltier" || id === "biber") i = 0; if (mehrere) i = kanal === "klein" ? 0 : L.length - 1; const [a, b] = L[Math.min(i, L.length - 1)], lo = a * st.breit, hi = b * st.breit;
  /* Steile Böschung: Die Tiere gehen weiter unten auf einer flacheren Linie, sonst hingen sie schräg in der Luft */
  const g = .40 * (a < .5 ? 1 : -1); let c = -1e9, steil = 0; for (let i = 0; i <= 12; i++) { const x = misch(lo, hi, i / 12); c = Math.max(c, st.boden(x) - g * x); steil = Math.max(steil, Math.abs(st.boden(x + 3) - st.boden(x - 3)) / 6); }
  const boden = steil > .45 ? x => Math.max(st.boden(x), g * x + c) : st.boden;
  return { b: boden, lo, hi, links: a < .5, tief: (st.held ? 7 : 11) * st.s, mehr: (st.held ? 5 : 12) * st.s };
}

/* ---------- Berge ---------- */
/* Hinter dem Bergsee vorbei oder davor, nie hinein */
const umSee = (st, x, y) => { const T = st.teich, X = (x - T.x) / T.rx, Y = (y - T.y) / T.ry; return Math.hypot(X, Y) > 1.15 ? y : T.y + (Y < -.2 ? -1.3 : 1.25) * T.ry; };
const randY = (st, links, i) => { const x = links ? 2 : st.breit - 2; return Math.max(st.kante(x) + (st.hoch - st.wl) * .12, st.wl + (st.hoch - st.wl) * .02) + (i * .37 + .2) % 1 * (st.hoch - st.wl) * .06; };
/* Weg der Großen über die Matte. geroell: hinten bei den Blöcken, sonst überall. Einmal führt er manchmal ans Wasser */
function almplan(st, r, id, DAUER, ecke) {
  const B = st.breit, D = st.hoch - st.wl, T = st.teich, links = r() < .5, raus = r() < .65 ? links : !links, n = Math.max(3, Math.round((5 + Math.floor(r() * 3)) * DAUER / 1200)), P = [], hinten = ecke === "geroell"; let x = links ? .26 : .74;
  for (let i = 0; i < n; i++) { const X = x * B, o = st.kante(X) + D * .09, u = st.held ? st.wl + D * .30 : st.boden(X) - D * .07; P.push({ x: X, y: umSee(st, X, misch(o, u, hinten ? r() * .35 : .12 + .72 * r())) }); x = klemm(x + (r() - .5) * .42, .24, .76); }
  const zeiten = [], ende = DAUER - 60; let t = 40 + r() * 20; for (let i = 0; i < n; i++) { zeiten.push(t); t += (ende - 50) / n * (.75 + .5 * r()); } const f = (ende - 40) / t;
  if (r() < .4 && st.jahr !== "winter") P[1 + Math.floor(r() * (n - 2))] = { x: T.x + (r() < .5 ? -1 : 1) * T.rx * 1.22, y: T.y };
  return { P, trink: -1, zeiten: zeiten.map(z => z * Math.min(1, f)), ende, links, raus };
}
/* Steinbock und Gämse am Felskopf: vom Rand an den Fuß, dann im Satz von Absatz zu Absatz hinauf, oben sichern und ruhen, am Ende denselben Weg zurück.
   st.absaetze: [{ x, y, m }] von der niedrigsten Stufe zur höchsten, m = Maß wie tiefe() */
function amFels(m, st, W, H) {
  const { r, S, I } = m, A = st.absaetze; if (A.length < 2 || !I.gang.galopp) return; const N = I.gang.galopp[0], versatz = m.i, oben = [];
  /* Weg hinauf: jeder Satz höchstens 2,6 m weit und 1,7 m hoch */
  const nah = (a, b) => Math.abs(a.x - b.x) < 2.6 * 96 * a.m && Math.abs(a.y - b.y) < 1.7 * 96 * a.m && a !== b; let p = A[0]; oben.push(p); const da = new Set([p]); for (let i = 0; i < 9; i++) { const l = A.filter(q => nah(p, q) && !da.has(q) && q.y < p.y + 20 * p.m); if (!l.length) break; l.sort((a, b) => a.y - b.y); p = l[0]; da.add(p); oben.push(p); }
  if (oben.length <= versatz) return; const ziele = oben.slice(0, oben.length - versatz), fuss = { x: A[0].x + (A[0].re ? 1 : -1) * (105 + versatz * 70) * A[0].m, y: A[0].fuss + (7 + versatz * 9) * st.s }, aus = [A[0].re ? st.breit + 90 : -90, randY(st, !A[0].re, versatz)];
  const fest = (n, P) => { for (const q of S.slice(n)) { const z = q.z; q.z = u => { const v = z(u); return v && { mass: P.m, oben: 1, ...v }; }; } };
  const satz = (von, nach, m0, m1) => { H.zu("ruhe"); H.dreh(nach.x > von.x); const n = S.length, re = nach.x > von.x, weit = Math.hypot(nach.x - von.x, nach.y - von.y), d = .46 + weit / (96 * m0) * .16, hoch = Math.max(10 * m0, (von.y - nach.y) * .35 + weit * .20); H.stueck(d, u => { const q = klemm(u / d), fl = klemm((q - .14) / .70), f = q * (N - 1.01), i = Math.floor(f); return { x: misch(von.x, nach.x, fl), y: misch(von.y, nach.y, fl), re, b: "galopp" + i, b2: "galopp" + (i + 1), m: f - i, hoch: 4 * fl * (1 - fl) * hoch, mass: misch(m0, m1, fl), oben: 1, geht: true }; }); fest(n, { m: m1 }); H.setze(nach.x, nach.y, re); };
  const weile = (P, bis) => { const n = S.length, halte = d => H.halte(Math.max(.2, Math.min(d, bis - H.t()))); while (H.t() < bis) H.wahl([3, () => { H.zu("wachsam"); halte(4 + r() * 9); H.zu("ruhe"); }], [2, () => { H.zu("gucken"); halte(2 + r() * 4); H.zu("ruhe"); }], [2, () => halte(3 + r() * 7)], [.8, () => H.dreh(r() < .5)], [I.f.liegen && P.breite > 1.3 && bis - H.t() > 60 ? 1.2 : 0, () => { H.zu("liegen"); H.halte(Math.min(bis - H.t() - 8, 40 + r() * 60)); H.zu("ruhe"); }]); H.zu("ruhe"); fest(n, P); };
  H.start(2 + versatz * 9 + r() * 4); H.setze(aus[0], aus[1], !A[0].re); H.gehe(fuss.x, fuss.y); H.halte(2 + r() * 4); const takt = klemm(620 / oben.length, 60, 170), ende = W.ende - 125 + (2 - versatz) * 24,   // Wer später kommt, bleibt eine Stufe tiefer und geht zuerst: nie zwei auf demselben Absatz
     m0 = W.mass(m, fuss.y) / (W.mass(m, fuss.y, { mass: 1 }));
  while (H.t() < 26 + versatz * takt) { H.zu("aesen"); H.halte(3 + r() * 5); H.zu("wachsam"); H.halte(2 + r() * 4); H.zu("ruhe"); }
  satz(fuss, ziele[0], m0, ziele[0].m); for (let i = 0; i < ziele.length; i++) { const letzte = i === ziele.length - 1; weile(ziele[i], letzte ? ende : 26 + (versatz + i + 1) * takt + versatz * 12); if (!letzte) satz(ziele[i], ziele[i + 1], ziele[i].m, ziele[i + 1].m); }
  for (let i = ziele.length - 1; i > 0; i--) { satz(ziele[i], ziele[i - 1], ziele[i].m, ziele[i - 1].m); weile(ziele[i - 1], H.t() + 2 + r() * 4); } satz(ziele[0], fuss, ziele[0].m, m0); H.gehe(aus[0], aus[1]);
}

/* ---------- Im Wasser ---------- */
/* m.S bekommt Abschnitte mit nass (Wasserlinie schneidet das Bild ab) und sink (so weit steckt es darin, Bildpunkte). null: gerade untergetaucht */
function imWasser(m, st, ende, W) {
  const { r, S, I, id } = m, D = st.hoch - st.wl, wal = id === "schweinswal", robbe = id === "seehund", h = st.meer ? st.held ? [.05, .11] : wal ? [.045, .08] : [.07, .13] : st.schilf ? st.held ? [.34, .52] : [.42, .62] : st.held ? [.15, .30] : [.13, .32];
  const y = st.wl + D * misch(...h, W.tiefe) + m.i * 5 * st.s, k = W.mass(m, y), [w0, w1] = frei(st, y), lang = I.w * k, haltung = wal ? "atmen" : robbe ? "schauen" : "schwimmen", hoch = q => (I.f[q] || I.f.ruhe)[5] / I.q * k, voll = hoch(haltung) + 3, linie = robbe ? voll - 52 * k : { biber: 26, otter: 21 }[id] * k;
  let t = W.ab, x, re = W.links; const stueck = (d, z) => { S.push({ a: t, d, z }); t += d; }, fort = d => stueck(d, () => null), lo = Math.max(w0, 0) + lang * .8, hi = Math.min(w1, st.breit) - lang * .8;
  if (hi - lo < lang * 1.5) return;
  if (wal) {
    /* Drei bis fünf Atemzüge dicht hintereinander, dann eine lange Pause: Rücken und Finne rollen durch die Oberfläche */
    x = W.links ? lo : hi; if (m.i) { x -= (re ? 1 : -1) * lang * .8; t += .9; }
    while (t < ende) { for (let i = 0, n = 3 + Math.floor(W.r() * 3); i < n; i++) { const X = x, R = re, d = 1.9, weg = lang * .85, v = R ? 1 : -1; stueck(d, u => { const q = klemm(u / d), b = Math.sin(q * Math.PI) ** .8, z = q < .45 ? "atmen" : "abtauchen"; return { x: X + v * weg * q, y, re: R, b: "atmen", b2: "abtauchen", m: weich(.35, .85, q), nass: 1, sink: misch(voll, hoch("ruhe") - 27 * k, b), neig: v * misch(-.20, .26, q), welle: b }; }); x += v * weg; const p = 3.2 + W.r() * 3; x += v * lang * .28 * p; fort(p); if (x < lo && !re || x > hi && re) break; } if (x < lo + (hi - lo) * .2) re = true; else if (x > hi - (hi - lo) * .2) re = false; x = klemm(x, lo, hi); fort(28 + W.r() * 45); }
    return;
  }
  const auf = (d, runter) => { const X = x, R = re, v = R ? 1 : -1; stueck(d, u => { const q = runter ? klemm(u / d) : 1 - klemm(u / d), e = weich(0, 1, q); return { x: X + v * (runter ? 1 : -1) * e * lang * (robbe ? 0 : .22), y, re: R, b: haltung, nass: 1, sink: misch(linie, voll + 2, e), neig: robbe ? 0 : v * .42 * Math.sin(q * Math.PI * .8) * (runter ? 1 : -.7), ring: u }; }); if (!robbe) x += v * (runter ? 1 : 0) * lang * .22; };
  if (robbe) {
    /* Nur der Kopf schaut heraus, dreht sich nach einer Pause woanders wieder herauf */
    fort(4 + r() * 12); while (t < ende - 30) { x = misch(lo, hi, r()); re = r() < .5; auf(1.8, false); const X = x, R = re, d = 9 + r() * 20, p = r() * 6; stueck(d, u => ({ x: X + Math.sin(u * .23) * 2, y, re: R, b: haltung, nass: 1, sink: linie + Math.sin(u * 1.5 + p) * 1.2 * k * Math.min(1, u, d - u), ruht: 1 })); auf(1.6, true); fort(14 + r() * 34); } return;
  }
  /* Biber und Otter schwimmen hinter dem Ufer hervor, tauchen, kommen woanders hoch und verschwinden wieder hinter dem Ufer */
  const schnell = (id === "otter" ? 34 : 25) * (k / .5) ** .5, draussen = l => { let q = l ? lo : hi; const v = l ? -1 : 1; while (q > -lang * 2 && q < st.breit + lang * 2 && !(st.ufer(q - v * lang * .6) < y - lang * .32)) q += v * 6; return q; };   // so weit, dass das Ufer davor alles verdeckt
  const fahre = (zx, sanft) => { const X = x, dx = zx - x, R = dx > 0, p = r() * 6, d = Math.abs(dx) / schnell + sanft * .8; re = R; stueck(d, u => { const q = klemm(u / d), a = Math.min(.45, 1.6 / d), f = q < a ? q * q / (2 * a) : q > 1 - a ? 1 - a - (1 - q) ** 2 / (2 * a) : q - a / 2, v = klemm(Math.min(u, d - u) / 1.6); return { x: X + dx * f / (1 - a), y, re: R, b: haltung, nass: 1, sink: linie + Math.sin(u * 1.9 + p) * .7 * k, fahrt: v, a: u }; }); x = zx; };
  const treibe = d => { const X = x, R = re, p = r() * 6; stueck(d, u => ({ x: X, y, re: R, b: haltung, nass: 1, sink: linie + Math.sin(u * 1.5 + p) * .9 * k * Math.min(1, u, d - u), ruht: 1 })); };
  x = draussen(W.links); while (t < ende - 40) {
    let v = x < (lo + hi) / 2 ? 1 : -1, n = 2 + Math.floor(r() * 3); fahre(misch(lo, hi, v > 0 ? .25 + r() * .25 : .5 + r() * .25), 1);
    for (let i = 0; i < n && t < ende - 40; i++) { if (r() < .4) treibe(4 + r() * 9); auf(1.5, true); fort((id === "otter" ? 7 : 11) + r() * 18); x = misch(lo, hi, .15 + .7 * r()); re = r() < .5; auf(1.5, false); if (re ? x < hi - lang : x > lo + lang) fahre(re ? misch(x, hi, .4 + .4 * r()) : misch(x, lo, .4 + .4 * r()), 1); }
    treibe(1 + r() * 4); fahre(draussen(!re), 1); fort(12 + r() * 40); }
}

/* ---------- Am Fluss ---------- */
/* Alles im echten Maß: SzFlussOrte liefert Bildpunkte je Meter für die Entfernung Y. Plätze: [Y von, bis, Streifen als Bildanteil [von, bis, kommt von links]] */
const AMFLUSS = { ufer: [2.42, 2.6, [[.01, .115, 1]]], kies: [10.5, 11.5, [[.212, .27, 1]]], flach: [4.6, 4.9, [[.18, .27, 1]]], hinten: [12.2, 13, [[.22, .36, 1]]], schwimm: [4.5, 4.7, [[.64, .81]]], kolk: [3, 3, [[.44, .82]]], bucht: [3, 3, [[.16, .32]]] };
/* In fast quadratischen Fenstern sind links und rechts Teile des Flusses abgeschnitten: Streifen auf das Sichtbare kürzen, zu kleine Reste fallen weg */
const streifen = (st, wo) => { const F = window.SzFlussOrte, a = F.u(st, 0) + .015, b = F.u(st, st.breit) - .015; return AMFLUSS[wo][2].map(([x, y, l]) => [Math.max(x, a), Math.min(y, b), l, y - x]).filter(([x, y, , w]) => y - x >= w * .45); };
const flussSicht = (st, wo) => streifen(st, wo).length > 0;
/* Im echten Maß wäre der Biber (130 cm samt Schwanz) an der Scheibe am Handy zwei Drittel so breit wie das Bild, Moritz war das zu groß. Er nimmt höchstens diesen Anteil der Breite ein, am Handy das 1,65-Fache.
   Otter, Nutria und Waschbär werden im selben Verhältnis kleiner */
const NAH = { kolk: .20, schwimm: .165, flach: .165 };
function flussplan(st, r, id, wo, DAUER, A) {
  const F = window.SzFlussOrte, [Y0, Y1] = AMFLUSS[wo], L = streifen(st, wo), Y = misch(Y0, Y1, r()), s = L[Math.floor(r() * L.length)], X = u => st.fluss.ort(u, Y).x, O = st.fluss.ort(.5, Y, 0), W = { wo, ende: DAUER - 60, trink: -1, P: [], links: r() < .5, fluss: { Y, cm: O.m / 100, wl: O.y, flach: wo === "flach" } }; let lo = X(s[0]), hi = X(s[1]);
  if (NAH[wo]) W.fluss.cm *= Math.min(1, NAH[wo] * misch(1.65, 1, klemm((st.breit - 390) / 1050, 0, 1)) * st.breit / (130 * W.fluss.cm));
  if (id === "schermaus") W.fluss.cm *= .7;   // sitzt ganz vorn und wäre sonst fast so groß wie der Biber dahinter
  if (/schwimm|kolk|bucht/.test(wo)) return Object.assign(W, { schwimmt: 1, scheibe: wo !== "schwimm", lo, hi });
  if (wo === "hinten") { W.rand = X(F.ufer(st, Y)[0]); hi = Math.min(hi, W.rand - A.cm * W.fluss.cm * .5); lo = Math.min(lo, hi - 20); }
  /* Boden an der Stelle x. Im flachen Wasser gilt die Wasserlinie, wie tief die Füße darin stehen, sagt watet(). Näher als die Scheibe (3 m) ist kein Wasser mehr, dort zählt der Kies */
  const n = Math.max(3, Math.round((4 + Math.floor(r() * 4)) * DAUER / 1200)), b = x => { const p = F.punkt(st, F.u(st, x), Y); return Y < 3 ? p.y : p.nass ?? p.y; }; W.H = { b, lo, hi, links: !!s[2], tief: 0, mehr: 0 }; W.links = W.raus = !!s[2]; for (let i = 0; i < n; i++) { const x = misch(lo, hi, r()); W.P.push({ x, y: b(x) }); }
  let t = 30 + r() * 20; W.zeiten = W.P.map(() => { const q = t; t += (W.ende - 60) / n * (.75 + .5 * r()); return q; }).map(z => z * Math.min(1, (W.ende - 50) / t)); if (wo === "hinten" && r() < .8) W.trink = 1 + Math.floor(r() * (n - 1)); return W;
}
const watet = (st, m, x) => { const F = window.SzFlussOrte, p = F.punkt(st, F.u(st, x), m.fluss.Y); return p.nass == null || m.fluss.Y < 3 ? 0 : Math.min(p.y - p.nass, m.A.cm * m.fluss.cm * .16); };
/* Schwimmen in der Mitte (taucht auf und wieder ab) und vorn an der Scheibe (kommt aus dem Trüben, taucht durch, holt oft Luft) */
const SCHNELL = { otter: 55, biber: 42, nutria: 40, schermaus: 24, wasserspitzmaus: 20 };   // cm je Sekunde
function flussWasser(m, st, W) {
  const { r, S, I, id } = m, { cm, wl, Y } = m.fluss, { ende } = W, lang = I.w * cm, mitte = (W.lo + W.hi) / 2, halb = Math.max(W.hi - W.lo, W.scheibe ? lang * 2.4 : 0) / 2, U = W.scheibe ? window.SzFlussOrte.ufer(st, 3.02).map((u, i) => st.fluss.ort(u, 3).x + (i ? -.22 : .22) * lang) : [-1e9, 1e9],   // an der Scheibe nicht über das Ufer hinaus
    eng = U[1] - U[0] < lang * .5, lo = eng ? mitte - lang * .3 : Math.max(mitte - halb, U[0]), hi = eng ? mitte + lang * .3 : Math.min(mitte + halb, U[1]), v0 = SCHNELL[id] * cm, linie = I.l * cm; let t = 5 + r() * 25; const stueck = (d, z) => { S.push({ a: t, d, z }); t += d; }, pause = d => stueck(d, () => null);
  if (!W.scheibe) {
    const voll = I.f.schwimmen[5] / I.q * cm + 3, bild = "schwimmen"; let x, re;
    const auf = (d, runter) => { const X = x, R = re, v = R ? 1 : -1; stueck(d, u => { const q = runter ? klemm(u / d) : 1 - klemm(u / d), e = weich(0, 1, q); return { x: X + v * (runter ? 1 : -1) * e * lang * .22, y: wl, re: R, b: bild, nass: 1, sink: misch(linie, voll + 2, e), neig: v * .42 * Math.sin(q * Math.PI * .8) * (runter ? 1 : -.7), ring: u }; }); if (runter) x += v * lang * .22; };
    while (t < ende - 40) { x = misch(lo, hi, .1 + .8 * r()); re = x < (lo + hi) / 2 ? r() < .85 : r() < .15; auf(1.5, false);
      for (let i = 0, n = 1 + Math.floor(r() * 3); i < n; i++) { const X = x, ziel = re ? misch(x, hi, .5 + .5 * r()) : misch(x, lo, .5 + .5 * r()), dx = ziel - X, d = Math.abs(dx) / (v0 * .7) + .8, R = re, p = r() * 6; if (Math.abs(dx) > lang * .6) { stueck(d, u => { const q = klemm(u / d), a = Math.min(.45, 1.4 / d), f = q < a ? q * q / (2 * a) : q > 1 - a ? 1 - a - (1 - q) ** 2 / (2 * a) : q - a / 2; return { x: X + dx * f / (1 - a), y: wl, re: R, b: bild, nass: 1, sink: linie + Math.sin(u * 1.9 + p) * .7 * cm * Math.min(1, u, d - u), fahrt: klemm(Math.min(u, d - u) / 1.4), a: u }; }); x = ziel; }
        const X2 = x, e = 2 + r() * 6; stueck(e, u => ({ x: X2, y: wl, re: R, b: bild, nass: 1, sink: linie + Math.sin(u * 1.5) * .9 * cm * Math.min(1, u, e - u), ruht: 1 })); }
      auf(1.5, true); pause(9 + r() * 26); }
    return;
  }
  const F = window.SzFlussOrte, [nz, , tz] = I.gang.zug, [nt, , tt] = I.gang.tauchen, hoch = I.f.tauchen0[3] / I.q * cm, oben = wl + linie, grund = x => Math.min(F.punkt(st, F.u(st, x), Y).y, st.hoch - 4) - hoch * .5, tiefe = x => Math.max(oben + 1, grund(x)), lauf = (n, um, u, w) => { const f = u / um % 1 * n, i = Math.floor(f); return { b: w + i, b2: w + (i + 1) % n, m: f - i }; };
  /* Ein Durchgang: tief herein, vielleicht herauf zum Atmen, wieder hinab und im Trüben verschwinden */
  while (t < ende - 40) {
    const re = r() < .5, v = re ? 1 : -1, x0 = re ? lo : hi, weg = hi - lo, d = weg / ((.75 + .5 * r()) * v0), atmet = d > 2.2 && r() < .6, h0 = .55 + .45 * r(), h1 = .55 + .45 * r(), p = r() * 6;
    const hoehe = q => { const e = atmet ? weich(.18, .40, q) * (1 - weich(.66, .86, q)) : 0; return [misch(misch(oben + hoch * .35, tiefe(x0 + v * weg * q), misch(h0, h1, q)) + Math.sin(q * 7 + p) * hoch * .05, oben, e), e]; };
    stueck(d, u => { const q = klemm(u / d), [y, e] = hoehe(q), [y2] = hoehe(q + .01), da = Math.min(weich(0, .16, q), weich(0, .16, 1 - q)), neig = klemm(Math.atan2(y2 - y, weg * .01) * .7, -.30, .30) * v, tief = lauf(nt, tt, u, "tauchen"), an = lauf(nz, tz, u, "zug"), B = e < .5 ? tief : an; /* hart wechseln, überblendet hätte das Tier kurz zwei Köpfe */ return { x: x0 + v * weg * q, y, re, ...B, neig, scheibe: 1, nass: 1, sink: linie, da, a: u, fahrt: e > .85 ? 1 : 0 }; });
    pause(14 + r() * 45);
  }
}
/* Luftblasen aus dem Fell, an der Oberfläche eine Bugwelle */
function blasen(c, st, m, z, lang, a) {
  const { wl, cm } = m.fluss, v = z.re ? 1 : -1, li = (st.tl || st.h.licht), hell = o => `rgba(${[232, 246, 240].map((q, i) => Math.round(q * Math.min(1, li[i] * .9 + .08)))},${o})`; c.save(); c.globalAlpha = a;
  if (!z.fahrt) for (let i = 0; i < 11; i++) { const n = z.a * .9 + i / 11, q = n % 1, w = Math.sin(Math.floor(n) * 12.9 + i * 78.2) * .5 + .5, x = z.x + v * lang * (.28 - .55 * w) - v * q * lang * .35 + Math.sin(q * 9 + i) * 1.5, y = z.y - lang * .06 - q * lang * (.12 + .22 * w), g = Math.max(.5, (.25 + .55 * w) * Math.min(1.4, lang / 150)) * (1.5 + q * .7); if (y < wl + 3) continue; c.fillStyle = hell(.22 * (1 - q)); c.strokeStyle = hell(.6 * (1 - q)); c.lineWidth = .7; c.beginPath(); c.arc(x, y, g, 0, 7); c.fill(); c.stroke(); }
  else { c.strokeStyle = hell(.6); c.lineCap = "round"; for (const [s, l, o] of [[.38, .75, 0], [.30, 1.05, 1.6]]) { c.lineWidth = Math.max(.7, cm * .22) * (o ? .7 : 1); c.beginPath(); for (let i = 0; i <= 14; i++) { const q = i / 14; c.lineTo(z.x + v * lang * (s - q * l), wl + o + Math.sin(q * 11 - z.a * 5) * cm * .35 * (.3 + q)); } c.stroke(); } }
  c.restore();
}

/* ---------- Robben am Strand ---------- */
/* Seehunde kommen aus dem Wasser, Kegelrobben mit weißem Jungen hinter der Salzwiese hervor (die Jungen schwimmen noch nicht).
   Gerechnet wird an der festen Hochwasserlinie, beim Zeichnen rückt alles mit der Tide mit (flut) */
function amStrand(m, st, W, H) {
  const { r, S, I } = m, K = st.kueste, D = st.hoch - st.wl, s = st.s, jung = m.wer === "k", vom = m.id === "kegelrobbe" && W.familie, k0 = W.mass(m, st.wl + D * .7), L = I.w * k0;
  const px = W.platz * st.breit + (jung ? L * 1.5 : m.i ? L * 1.15 : 0), land = x => Math.min(K.hochwasser(x) + (19 + 9 * W.tiefe + (jung ? 7 : m.i ? -7 : 0)) * s, st.boden(x) - 7 * s, st.hoch - 6 * s), nass = (x, y) => K.hochwasser(x) - y; H.start(m.i * 5 + r() * 4);
  const flut = n => { for (const q of S.slice(n)) { const z = q.z; q.z = u => { const p = z(u); return p && { tide: 1, ...p }; }; } };
  const kopf = ["ruhe", ...[1, 2, 3, 4, 5].map(i => "kopfhoch~" + i).filter(q => I.f[q]), "kopfhoch"], hebe = q => { const f = klemm(q) * (kopf.length - 1), i = Math.min(kopf.length - 2, Math.floor(f)); return { b: kopf[i], b2: kopf[i + 1], m: f - i }; };
  /* robben: der Rumpf staucht und streckt sich, der Weg kommt in Schüben */
  const robbe = (zx, zy, x0, y0, f0 = 1, f1 = 1) => { const re = zx > x0, lang = Math.hypot(zx - x0, zy - y0), hub = L * .24, n = Math.max(1, Math.round(lang / hub)), takt = jung ? .95 : 1.15, d = n * takt; H.stueck(d, u => { const q = klemm(u / d) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i, g = (i + weich(.25, .9, f)) / n, x = misch(x0, zx, g), y = misch(y0, zy, g), t = nass(x, y), schwimmt = weich(0, 26 * s, t); return { x, y, re, tide: misch(f0, f1, g), ...hebe(Math.sin(Math.PI * f) * .7 * (1 - schwimmt) * Math.min(1, u, d - u) + schwimmt * .5), sink: Math.min(L * .13, Math.max(0, t) * .42), nass: t > 0 ? 1 : 0, geht: true, fahrt: schwimmt, a: u, hoch: t > 0 ? 0 : Math.sin(Math.PI * f) * L * .012 }; }); H.setze(zx, zy, re); };
  const py = land(px), sx = px - 105 * s - L * .4, reihe = K.buhne.reduce((a, p) => Math.abs(p.x - sx) < Math.abs(a.x - sx) ? p : a, K.buhne[0]), sy = Math.max(st.wl + D * .16, K.hochwasser(sx) - 62 * s, reihe ? reihe.fuss + 9 * s : 0);   // diesseits der Buhne
  const tauche = (x, y, re, runter) => { const d = 1.6; H.stueck(d, u => { const q = runter ? klemm(u / d) : 1 - klemm(u / d); return { x, y, re, ...hebe(.5), sink: misch(L * .13, L * .5, weich(0, 1, q)), nass: 1, ring: u }; }); H.setze(x, y, re); };
  /* Versteck hinter der Salzwiese: dort, wo der Strand schon trocken ist */
  let vx = 0; while (vx < px - L * 1.5 && K.hochwasser(vx) + 22 * s > st.boden(vx)) vx += 4; vx = Math.max(-L, vx - m.i * L * .4); const vy = st.boden(Math.max(0, vx) + L * .5) + L * .42;
  if (vom) { H.setze(vx, vy, true); H.stueck(.1, () => null); robbe(px, py, vx, vy, 0, 1); }
  else { tauche(sx, sy, true, false); robbe(px, py, sx, sy); }
  /* ruhen, den Kopf heben, herüberschauen, die Krumme Haltung der Seehunde */
  if (r() < .5 && !jung) H.dreh(r() < .5); const ende = W.ende - (vom ? 45 : 18) - m.i * 4;
  while (H.t() < ende) H.wahl([5, () => { H.zu("schlafen"); H.halte(18 + r() * 40); H.zu("ruhe"); }], [2, () => { H.zu("kopfhoch"); H.halte(3 + r() * 6); H.zu("ruhe"); }], [1.6, () => { H.zu("gucken"); H.halte(3 + r() * 6); H.zu("ruhe"); }], [I.f.banane ? 2.4 : 0, () => { H.zu("banane"); H.halte(14 + r() * 30); H.zu("ruhe"); }], [2, () => H.halte(5 + r() * 10)]);
  H.dreh(false); if (vom) robbe(vx, vy, px, py, 1, 0); else { robbe(sx, sy, px, py); tauche(sx, sy, false, true); } flut(0);
}

/* ---------- Wasser und Bau zeichnen ---------- */
/* Spiegelbild und Linie am Wasser. bild(c) malt das Tier an seinen Platz, geschnitten an der Wasserlinie y */
function wasser(c, st, z, lang, h, ein, bild) {
  const li = (st.tl || st.h.licht), hell = a => `rgba(${[235, 243, 248].map((v, i) => Math.round(v * Math.min(1, li[i] * .85 + .12)))},${a})`, dunkel = a => `rgba(${[22, 42, 54].map((v, i) => Math.round(v * li[i]))},${a})`, t = z.a || 0, v = z.re ? 1 : -1, { x, y } = z, g = st.fluss ? Math.min(1, lang * .008) : Math.max(.6, lang * .011), da = klemm(h / (lang * .06)) * (st.fluss ? .6 : 1);
  if (!st.meer && h > 1) { c.save(); c.beginPath(); c.rect(x - lang * 1.6, y, lang * 3.2, h * .8); c.clip(); c.translate(0, 2 * y); c.scale(1, -1); c.globalAlpha = ein * .30; c.translate(0, y * .3); c.scale(1, .7); bild(c); c.restore(); }
  c.save(); c.beginPath(); c.rect(x - lang * 1.8, y - h - lang, lang * 3.6, h + lang + .3); c.clip(); c.globalAlpha = ein; bild(c); c.restore();
  c.save(); c.globalAlpha = ein * da; c.lineCap = "round"; const w = lang * (z.b === "schauen" ? .17 : .40);
  c.strokeStyle = hell(.55); c.lineWidth = g; c.beginPath(); c.moveTo(x - w, y + .4); c.quadraticCurveTo(x, y + g * 1.4, x + w * 1.05, y + .3); c.stroke(); c.strokeStyle = dunkel(.28); c.beginPath(); c.moveTo(x - w * .9, y + g * 1.3); c.lineTo(x + w * .9, y + g * 1.3); c.stroke();
  /* Kielwasser: zwei Linien, die hinter dem Tier auseinanderlaufen */
  if (z.fahrt > .02) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const L = lang * (1.5 + i * .9) * z.fahrt, G = c.createLinearGradient(x + v * w, 0, x - v * L, 0); G.addColorStop(0, hell(.5 - i * .2)); G.addColorStop(1, hell(0)); c.strokeStyle = G; c.lineWidth = g * (.9 - i * .25); c.beginPath(); c.moveTo(x + v * w * (1 - i * .5), y + .5); for (let q = 1; q <= 8; q++) { const u = q / 8; c.lineTo(x + v * w * (1 - i * .5) - v * (L + w) * u, y + s * u * lang * (s > 0 ? .17 : .10) * (1 + i * .5) + Math.sin(u * 9 - t * 2.4) * g * .5 * u); } c.stroke(); }
  c.restore(); if (z.ring != null || z.ruht || z.welle) { c.save(); c.strokeStyle = hell(1); const T = performance.now() / 1000, u = z.ring ?? T; for (let i = 0; i < 3; i++) { const q = z.ring != null ? klemm(u / 1.6 - i * .16) : (u / 3.2 + i / 3) % 1; if (q <= 0) continue; c.globalAlpha = ein * (z.ruht ? .28 : .55) * (1 - q); c.lineWidth = g * .9; c.beginPath(); c.ellipse(x, y + .5, w * (.7 + 1.1 * q), w * (.14 + .24 * q), 0, 0, 7); c.stroke(); } c.restore(); }
}
/* Eingang eines Baus: dunkles Loch mit ausgeworfener Erde. Liegt da, solange der Bewohner unterwegs ist */
function bau(c, st, b, a) {
  const li = (st.tl || st.h.licht), F = (f, o) => `rgba(${f.map((v, i) => Math.round(v * Math.min(1, li[i] * .92 + .04)))},${o})`, w = b.w, erde = st.meer ? [214, 196, 156] : st.jahr === "winter" ? [196, 200, 208] : [142, 114, 80]; c.save(); c.globalAlpha = a; c.translate(b.x, b.y); c.rotate(b.rot);
  /* Auswurf aus einzelnen Krumen, vorn mehr als hinten, dazwischen gewachsener Boden. Das Loch hat einen unruhigen Rand und oben überhängendes Gras */
  let n = Math.round(b.x * 7) | 1; const zu = () => (n = n * 16807 % 2147483647) / 2147483647, gras = st.meer ? [168, 160, 110] : st.jahr === "winter" ? null : st.jahr === "herbst" ? [150, 126, 74] : [104, 124, 68];
  const W = c.createRadialGradient(0, w * .3, 0, 0, w * .3, w); W.addColorStop(0, F(erde.map(v => v * .8), .85)); W.addColorStop(.6, F(erde.map(v => v * .85), .5)); W.addColorStop(1, F(erde, 0)); c.save(); c.scale(1, .3); c.fillStyle = W; c.beginPath(); c.arc(0, w * .3, w, 0, 7); c.fill(); c.restore();
  for (let i = 0; i < 90; i++) { const u = zu() * 6.283, q = .5 + .5 * zu() ** 1.5, g = w * (.02 + .055 * zu() ** 2), h = .62 + .55 * zu(); c.fillStyle = F(erde.map(v => v * h), .9); c.beginPath(); c.ellipse(Math.cos(u) * w * q, w * .08 + Math.sin(u) * w * q * (Math.sin(u) > 0 ? .30 : .20), g * 1.3, g, zu() * 3, 0, 7); c.fill(); }
  const G = c.createLinearGradient(0, -w * .24, 0, w * .14); G.addColorStop(0, F([18, 14, 10], 1)); G.addColorStop(.6, F([34, 26, 19], 1)); G.addColorStop(1, F([84, 65, 46], 1)); c.fillStyle = G; c.beginPath(); for (let i = 0; i < 26; i++) { const u = i / 26 * 6.283, q = .90 + .16 * zu(); c.lineTo(Math.cos(u) * w * .50 * q, Math.sin(u) * w * (Math.sin(u) < 0 ? .23 : .15) * q); } c.closePath(); c.fill();
  if (gras) { c.lineCap = "round"; for (let i = 0; i < 34; i++) { const u = Math.PI * (1.03 + .94 * zu()), x = Math.cos(u) * w * .56, y = Math.sin(u) * w * .25, h = w * (.07 + .14 * zu()); c.strokeStyle = F(gras.map(v => v * (.75 + .5 * zu())), .95); c.lineWidth = Math.max(.6, w * .018); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (zu() - .5) * h, y - h * .5, x + (zu() - .5) * h * 1.6, y + h * (zu() - .7)); c.stroke(); } } c.restore();
}
return { flussSicht, flussplan, flussWasser, watet, blasen, almplan, randY, umSee, amFels, GAESTE, OFT, hang, imWasser, amStrand, wasser, bau, frei };
})();
