/* Begegnungen der Vögel auf der Startseite: Ab und zu passiert etwas zwischen ihnen. Ein Greifvogel zieht durch und alles fliegt auf, der Schwan vertreibt eine Ente,
   eine Möwe hat es auf den Fisch des Tauchers abgesehen, Krähen setzen einem Bussard zu.
   So geht es: Die Zeit ist in Abschnitte von zwei Minuten geteilt (SLOT). Je Abschnitt höchstens eine Begegnung, aus Datum und Nummer gewürfelt, nach dem Neuladen also dieselbe.
   Wer mitspielt, verlässt seinen Ablauf (js/szene-voegel.js) für kurze Zeit: Der Vogel bekommt in m.E einen eigenen Abschnitt { a, b, m } und ist am Ende genau dort,
   wo sein Ablauf ihn erwartet. Alles endet im selben Abschnitt, deshalb kommen sich zwei Begegnungen nie in die Quere.
   Gäste (kreuzender Greifvogel, Krähen) gibt es nur, wenn noch Platz für sie ist.
   Aufbau: Wer ist da · Herauslösen und Zurückbringen · Begegnungen · Auslosung */
window.SzBegegnung = W => {
"use strict";
const { ART, TAU, klemm, weich, misch, zw, aus, wurf, hat } = W, SLOT = 120, faelle = new Map();
const cm = o => ART[o.id].cm;

/* ---------- Wer ist da ---------- */
/* Alle Vögel der Kanäle zur Zeit t (s), außer denen an der Spechthöhle (h), dort bleibt die Folge ungestört: { m, id, v Beginn seines Besuchs, k Kanal, b Besuch } */
function anwesend(t) {
  const L = []; L.b = []; for (const k of W.KANAL) { if (k.block || !W.dabei(k)) continue; const nr = Math.floor((t - (k.v || 0)) / k.d), b = W.besuch(k, nr); L.b.push([k, nr, b]); for (const m of b.M) if (!m.schwarm && !m.flucht && k.n !== "h" && !m.familie) L.push({ m, id: m.id, v: b.ms / 1000, k: k.n, b }); } return L;
}
const familien = (L, t) => L.b.reduce((a, [, , b]) => a + b.M.reduce((n, m) => n + (m.familie && t - b.ms / 1000 <= m.t ? m.kueken ? .12 : 1 : 0), 0), 0);   // Watvögel mit Küken bleiben ungestört, zählen aber mit
const lage = (o, t) => W.lage(o.m, t - o.v);
/* Sitzt, steht oder schwimmt ruhig an Ort und Stelle */
function ruhig(o, t) {
  const z = lage(o, t); if (!z || z.luft || z.flucht || z.sink > .5 || z.unter || z.x < 24 || z.x > W.st.breit - 24) return null;
  for (const d of [-.5, .5]) { const w = lage(o, t + d); if (!w || w.luft || w.sink > .5 || !!w.nass !== !!z.nass || w.re !== z.re || Math.abs(w.x - z.x) > 2.5 || Math.abs(w.y - z.y) > 2.5) return null; } return z;
}
const platzVon = (o, t) => o.m.S.findLast(s => s.a <= t - o.v)?.P;
/* Nächster ruhiger Augenblick zwischen von und bis */
function ruheAb(o, von, bis) { for (let t = von; t < bis; t += .5) if (ruhig(o, t)) return t; return null; }

/* ---------- Herauslösen und Zurückbringen ---------- */
const ort = m => { const { x, y, s } = m; return m.P ? W.amPlatz(m, m.P) : m.nass ? () => ({ x, y, s, nass: true }) : W.amBoden(m, m.wat); };
const pose = (m, von, nach, r0, r1 = r0) => { if (von === nach && r0 === r1) return; const G = W.gang(m.b, von, nach, r0, r1); W.zeige(m, G, Math.max(.12, Math.min(.7, (G.length - 1) * W.SCHRITT(m))), ort(m)); };
/* Ab t führt ein eigener Ablauf Regie. m.t zählt die Sekunden seit Beginn des Besuchs */
function raus(o, t) {
  const z = ruhig(o, t); if (!z) return null; const P = z.sitzt ? platzVon(o, t) : null; if (z.sitzt && !P) return null;
  const m = { ...o.m, S: [], fx: [], E: null, lande: null, t: t - o.v, x: z.x, y: z.y, s: z.s, re: z.re, nass: !!z.nass, wat: !!z.wat, P, hier: true }; m.o = o; pose(m, z.fr, m.nass ? "w0" : "s0", z.re); return m;
}
/* Auf und davon: liefert den Punkt, an dem der Flug beginnt */
function auf(m, re) {
  if (m.nass) { const p = W.hebeAb(m, re); m.re = re; return { p, s: m.s }; }
  const w = ort(m), z = w(); W.wende(m, re, w); W.falte(m, true, w); const P = m.P, q = { x: z.x, y: z.y + (m.wat ? W.TIEF(m.id) * m.s : 0) }, s = z.s; m.P = null; return { p: P ? P.p : q, s, vonMitte: true, fest: q };
}
/* Hinaus aus dem Bild */
function hinaus(m, re, r, hoch = 1) { const a = auf(m, re), y = a.fest?.y ?? a.p.y, s = a.s; W.flug(m, a.p, W.rand(r, !re, Math.max(30, y - 220 * hoch), Math.max(40, y - 90 * hoch)), { s0: s, s1: s * .82, ab: true, vonMitte: a.vonMitte }); m.weg = { re }; }
/* Landen, wo der Ablauf den Vogel erwartet (Lage z, Sitzplatz P). von: { p, s, vonMitte } oder null = vom Rand her */
function hin(m, r, z, P, von) {
  const B = W.st.breit; if (!von) { const re = m.weg ? !m.weg.re : z.x > B / 2 === false; von = { p: W.rand(r, re, Math.max(30, z.y - 200), Math.max(40, z.y - 60)), s: z.s * .85 }; } const a = typeof von.p === "function" ? von.p() : von.p; if (!a) return false; const o = { s0: von.s, s1: z.s, vonMitte: von.vonMitte, ab: von.vonMitte || von.ab };
  if (z.nass) { m.nass = true; let re = z.x > a.x; const d = re ? 1 : -1, X = z.x - d * 44 * z.s; if (Math.abs(X - a.x) < 60) return false; if (!W.flug(m, a, { x: X, y: z.y }, { ...o, wasser: true, zuMitte: true, an: true })) return false; W.gleiteAus(m, X, z.y, re, z.s); m.x = z.x; m.y = z.y; m.s = z.s; W.drehe(m, z.re); m.x = z.x; }
  else { m.nass = false; const fuss = z.y + (z.wat ? W.TIEF(m.id) * z.s : 0); if (!W.flug(m, von.p, P ? P.p : { x: z.x, y: fuss }, { ...o, an: true, zuMitte: true, hoch: 16 })) return false; m.P = P; Object.assign(m, { x: z.x, y: z.y, s: z.s, wat: !!z.wat, re: m.S.at(-1).z(.1).re }); const w = ort(m); W.falte(m, false, w); W.wende(m, z.re, w); if (z.wat) W.ringe(m, m.t - .3, z.x, z.y, .5, 2); }
  pose(m, z.nass ? "w0" : "s0", z.fr, z.re); return true;
}
/* Zurück in den Ablauf, frühestens nach frueh Sekunden. zurueck(m, z, P): der letzte Teil, seine Dauer wird vorher ausprobiert. warte(m, d): was der Vogel bis dahin tut */
function heim(m, frueh, bis, zurueck, warte = (m, d) => W.stueck(m, d, () => null)) {
  const o = m.o; let t = o.v + m.t + frueh; for (let i = 0; t < bis && i < 400; t += .5, i++) {
    const z = ruhig(o, t); if (!z || !ruhig(o, t + .7)) continue; const P = z.sitzt ? platzVon(o, t) : null; if (z.sitzt && !P) continue;
    const q = { ...m, S: [], fx: [], t: 0 }; if (zurueck(q, z, P) === false) continue; const w = t - o.v - q.t - m.t; if (w < frueh) { t += Math.max(0, frueh - w - .5); continue; }
    warte(m, w); zurueck(m, z, P); return true;
  } return false;
}
/* Fertig: Abschnitt eintragen, sobald die ganze Begegnung geklappt hat */
const eintrag = (F, m) => F.E.push({ o: m.o, e: { a: m.S[0].a, b: m.t, m } });
const gast = (F, id, f, t) => { const b = W.blatt(W.kleid(id, f, new Date(F.t0 * 1000))); return b && { id, f, b, S: [], fx: [], t, ph: F.r(), g: f === "w" ? .95 : 1, gast: true }; };
const zugelassen = (F, n) => F.last + n <= W.HOECHSTENS() + (W.st.handy ? 0 : 1);
/* Schwimmt nach (x, y) */
const nach = (m, r, x, y, v) => W.schwimme(m, r, x, y, v);
/* Schwimmend zurück in den Ablauf */
const schwimmHeim = r => (m, z) => { const [a, b] = [Math.abs(z.x - m.x), Math.abs(z.y - m.y)]; if (a < 5 * m.s && b > 3) return false; if (a >= 5 * m.s) nach(m, r(), z.x, z.y, 26); m.x = z.x; m.y = z.y; m.s = z.s; W.drehe(m, z.re); m.x = z.x; pose(m, "w0", z.fr, z.re); };
const neuerWurf = F => () => wurf(F.n, "heim");

/* ---------- Begegnungen ----------
   Jede bekommt F { r Würfel, t0 Beginn, bis Ende des Abschnitts, da Anwesende, last Vögel im Bild, E Einträge, G Gäste } und sagt true, wenn sie zustande kommt */
const ART_F = {};
const LUFTJAEGER = ["sperber", "habicht", "wanderfalke", "baumfalke", "rohrweihe", "seeadler", "kornweihe"], SEGLER = ["maeusebussard", "rotmilan", "schwarzmilan", "seeadler"], KRAEHEN = ["rabenkraehe", "nebelkraehe", "kolkrabe", "saatkraehe"], MOEWEN = ["lachmoewe", "silbermoewe", "sturmmoewe", "heringsmoewe", "mantelmoewe"];
/* Für 20 Minuten dieselbe Art, damit auch die Gäste nicht ständig wechseln */
function ausgelost(F, liste, ort) { const ms = Math.floor(F.t0 / W.BLEIBT) * W.BLEIBT * 1000, r = wurf("gast", ms, liste[0]), l = liste.filter(i => ART[i] && W.IDX[i]).map(i => [i, W.gern(i, ms, ort) * (+ART[i].h[W.phase(F.t0 * 1000)] || 0)]).filter(x => x[1] > 0); let s = l.reduce((a, x) => a + x[1], 0) * r(); for (const [i, g] of l) if ((s -= g) <= 0) return i; return null; }

/* Ein Greifvogel schießt durchs Bild. Kleine fliegen auf, Taucher tauchen, nach und nach kommen alle wieder */
ART_F.greif = F => {
  const { r } = F, id = ausgelost(F, LUFTJAEGER, "l"); if (!id || !zugelassen(F, 1)) return false; const B = W.st.breit, gross = id === "seeadler", schreckt = o => gross ? cm(o) > 25 : cm(o) < ART[id].cm * (/weihe/.test(id) ? .9 : 1.15), t1 = F.t0 + zw(r, 8, 20), opfer = F.da.map(o => ({ o, z: ruhig(o, t1) })).filter(x => x.z && schreckt(x.o)); if (!opfer.length) return false;
  const ziel = aus(r, opfer), re = ziel.z.x > B / 2 ? r() < .3 : r() < .7, dir = re ? 1 : -1, m = gast(F, id, ART[id].f ? r() < .5 ? "w" : "m" : "", 0); if (!m) return false;
  const s = klemm(ziel.z.s * .95, .3, .8) * (gross ? .85 : 1), y = Math.max(W.oben()[0] + 20, ziel.z.y - (gross ? 150 : 70) * Math.max(.6, s)), x0 = re ? -110 : B + 110, x1 = re ? B + 110 : -110; W.bogen(m, [{ x: x0, y: y - 110, s: s * .8 }, { x: misch(x0, ziel.z.x, .55), y: y - 46, s: s * .92 }, { x: ziel.z.x, y, s }, { x: misch(ziel.z.x, x1, .45), y: y - 26, s: s * .96 }, { x: x1, y: y - 130, s: s * .84 }], { v: gross ? 125 : /weihe/.test(id) ? 130 : 290 });
  const da = x => { const S = m.S[0]; for (let u = 0; u < S.d; u += .1) if (dir * (S.z(u).x - x) > 0) return u; return S.d; }, start = t1 - da(ziel.z.x) + .9; m.v = start; let n = 0;
  for (const { o, z } of opfer) {
    const q = wurf(F.n, o.k, o.m.ph), t = Math.max(F.t0 + 1, start + da(z.x) - zw(q, .5, 1.3)), v = raus(o, t); if (!v) continue; const flieht = !z.nass || gross && !hat(o.m, "t0") || !gross && /habicht|wanderfalke/.test(id) && !hat(o.m, "t0") && q() < .7; let ok;
    if (o.m.kueken) continue; if (z.nass && !flieht) {
      if (hat(v, "t0")) { W.tauche(v, q, zw(q, -50, 50) * v.s); W.ruhe(v, q, zw(q, 2, 4)); ok = heim(v, 0, F.bis, schwimmHeim(() => wurf(F.n, o.m.ph)), (m, d) => W.ruhe(m, wurf(F.n, o.m.ph, 2), d)); }
      else { const L = W.posen(v, [[0, "w0"], [.05, "w3"], [1.4, "w1"], [2.6, "w3"], [4.2, "w0"]]), w = ort(v), ri = v.re; W.stueck(v, 5.2, u => ({ ...w(), ...L(u, ri) })); ok = heim(v, 0, F.bis, (m, z) => { if (Math.abs(z.x - m.x) + Math.abs(z.y - m.y) > 4) return schwimmHeim(() => wurf(F.n, o.m.ph))(m, z); W.drehe(m, z.re); m.x = z.x; pose(m, "w0", z.fr, z.re); }, (m, d) => W.ruhe(m, wurf(F.n, o.m.ph, 2), d)); }
    } else { hinaus(v, q() < .8 ? re : !re, q, z.nass ? .7 : 1); ok = heim(v, zw(q, 12, 32), F.bis, (m, z, P) => hin(m, wurf(F.n, o.m.ph), z, P)); if (ok) n++; }
    if (ok) eintrag(F, v); }
  if (!F.E.length) return false; F.G.push(m); return true;
};

/* Platz da: Ein Größerer landet auf dem Sitzplatz eines Kleineren, der weicht im letzten Moment aus. Kohlmeise vor Blaumeise, Amsel vor Star, Krähe vor allen */
const STARK = { kohlmeise: 1.35, gruenfink: 1.25, kleiber: 1.6, kernbeisser: 1.3, blaumeise: 1.1, haussperling: 1.1, amsel: 1.15, elster: .9, tuerkentaube: .8, ringeltaube: .8 }, kraft = id => ART[id].cm * (STARK[id] || 1);
ART_F.platz = F => {
  const { r } = F, t1 = F.t0 + zw(r, 8, 24), sitzt = F.da.map(o => ({ o, z: ruhig(o, t1), P: platzVon(o, t1) })).filter(x => x.z?.sitzt && x.P && !/^k$/.test(x.P.art)); if (!sitzt.length) return false; const v = aus(r, sitzt), ort1 = v.P.art, o0 = v.P.p(); if (!o0) return false;
  /* Wer will dorthin? Am liebsten jemand, der schon da ist: ein Schwimmer, der Pfähle mag, oder ein anderer Sitzender. Sonst ein Gast, der heute ohnehin hier unterwegs ist */
  const wer = F.da.filter(o => o !== v.o && !o.m.kueken && kraft(o.id) > kraft(v.o.id) * 1.02 && ART[o.id].o.includes(ort1) && cm(o) < (ort1 === "p" ? 95 : 50)).map(o => ({ o, t: ruheAb(o, F.t0 + 3, F.t0 + 30) })).filter(x => x.t && Math.hypot(lage(x.o, x.t).x - o0.x, lage(x.o, x.t).y - o0.y) > 70); let A, s1 = v.P.m(), da;
  const landen = m => { m.nass = false; m.wat = false; m.P = v.P; m.s = s1 * m.g; W.falte(m, false, ort(m)); };
  if (wer.length) { const w = aus(r, wer); A = raus(w.o, w.t); if (!A) return false; const z = lage(w.o, w.t), a = auf(A, o0.x > z.x); A.nass = false; if (!W.flug(A, a.p, v.P.p, { s0: a.s, s1: s1 * A.g, ab: true, an: true, vonMitte: a.vonMitte, zuMitte: true, hoch: 18 })) return false; da = w.o.v + A.t; A.re = o0.x > z.x; landen(A); }
  else {
    if (!zugelassen(F, 1)) return false; const ms = Math.floor(F.t0 / W.BLEIBT) * W.BLEIBT * 1000, l = W.besetzung(ms, ort1, 9).filter(i => kraft(i) > kraft(v.o.id) * 1.05 && ART[i].cm < (ort1 === "p" ? 95 : 50) && !F.da.some(o => o.id === i) && +ART[i].h[W.phase(F.t0 * 1000)] > 0 && !/kauz|eule|uhu|sperber|habicht/.test(i)); if (!l.length) return false; const id = l[Math.floor(wurf("platz", ms, ort1)() * Math.min(2, l.length))];
    A = gast(F, id, ART[id].f ? r() < .5 ? "w" : "m" : "", 0); if (!A) return false; A.v = t1; A.gast = true; const re = r() < .5; A.re = re; if (!W.flug(A, W.rand(r, re, Math.max(40, o0.y - 160), o0.y - 10), v.P.p, { s0: s1 * .85, s1: s1 * A.g, an: true, zuMitte: true, hoch: 20 })) return false; da = t1 + A.t; landen(A);
  }
  /* Der Kleinere: schaut auf, streicht kurz vor der Landung ab, zur anderen Seite, auf einen freien Platz oder hinaus */
  const m = raus(v.o, da - 1.5); if (!m || ruhig(v.o, da)?.x === undefined || Math.hypot(ruhig(v.o, da).x - o0.x) > 3) return false; const wo = ort(m), L = W.posen(m, [[0, "s0"], [.05, "s3"], [.55, m.re === A.re ? "s2" : "s1"]]), ri = m.re, rest = da - .5 - W.SCHRITT(m) * 3.4 - v.o.v - m.t; if (rest < .2) return false; W.stueck(m, rest, u => ({ ...wo(), ...L(u, ri) }));
  const q = wurf(F.n, "opfer"), belegt = F.da.map(o => lage(o, da + 3)).filter(Boolean), frei = W.plaetze(ort1).filter(p => { const a = p.p(); return a && Math.hypot(a.x - o0.x, a.y - o0.y) > 60 && !belegt.some(z => Math.hypot(z.x - a.x, z.y - a.y) < 55); }), weg = A.re, bleibe = zw(r, 16, 34);
  if (frei.length && q() < .7) { const p = aus(q, frei), c = p.p(), z = wo(), a = auf(m, c.x > z.x); if (!W.flug(m, a.p, p.p, { s0: a.s, s1: p.m() * m.g, ab: true, an: true, vonMitte: true, zuMitte: true, hoch: 8, v: 215 })) return false; m.re = c.x > z.x; m.P = p; m.s = p.m() * m.g; W.falte(m, false, ort(m)); m.anders = true; } else hinaus(m, weg, q);
  const ab = da + bleibe;
  /* Der Größere bleibt eine Weile und geht zuerst */
  const sitzen = (mm, d) => { const rr = wurf(F.n, "sitzt"), e = mm.t + d; if (mm.id === "kormoran" && d > 14) return W.kormoranTrocknet(mm, rr, d, mm.P); while (mm.t < e - .05) W.sitz(mm, rr, Math.min(14, e - mm.t), mm.P, F.t0 * 1000); };
  if (A.o) { if (!heim(A, bleibe, F.bis - 24, (mm, z, P) => { const w = ort(mm)(), a = auf(mm, z.x > w.x); return hin(mm, wurf(F.n, "A"), z, P, a); }, sitzen)) return false; }
  else { sitzen(A, bleibe); hinaus(A, r() < .6 ? A.re : !A.re, wurf(F.n, "A")); }
  const zurueck = v.o.v + m.t, frueh = Math.max(4, ab + 7 + (A.o ? A.o.v + A.t - ab : 0) - zurueck);
  if (!heim(m, frueh, F.bis, m.anders ? (mm, z, P) => { const w = ort(mm)(); return hin(mm, wurf(F.n, "V"), z, P, auf(mm, z.x > w.x)); } : (mm, z, P) => hin(mm, wurf(F.n, "V"), z, P), m.anders ? sitzen : undefined)) return false;
  eintrag(F, m); if (A.o) eintrag(F, A); else F.G.push(A); return true;
};

/* Revier auf dem Wasser: Schwan, Gans oder Blässhuhn schwimmt drohend heran, der andere rennt flügelschlagend davon */
const HERRISCH = { hoeckerschwan: 3, singschwan: 2, blaesshuhn: 3, nilgans: 3, kanadagans: 2, graugans: 1.5, brandgans: 1.5, stockente: 1, haubentaucher: 1.2, silbermoewe: 1 };
function renne(m, r, re, lang) {   // übers Wasser davon, ohne abzuheben
  W.drehe(m, re); const { x, y, s } = m, dir = re ? 1 : -1, M = W.mitte(m, s), D = lang / (150 * s), n = Math.round(D * 7); for (let i = 0; i < n; i++) W.spritz(m, m.t + i * D / n, x + dir * lang * i / n, y, .55); W.stueck(m, D, u => ({ x: x + dir * lang * u / D, y: y - M * misch(.62, 1, weich(0, .2, u)) - Math.sin(klemm(u / D) * Math.PI) * 5 * s, fr: W.fluegel(m, u, true)[0], re, rot: -.12, s, luft: true })); W.gleiteAus(m, x + dir * lang, y, re, s);
}
ART_F.revier = F => {
  const { r } = F, nass = F.da.map(o => ({ o, t: ruheAb(o, F.t0 + 2, F.t0 + 22) })).filter(x => x.t && lage(x.o, x.t).nass && !x.o.m.kueken); const paare = []; for (const a of nass) for (const v of nass) { if (a === v || !HERRISCH[a.o.id] || a.o.b === v.o.b && !(a.o.id === "blaesshuhn" || a.o.m.f === "m" && v.o.m.f === "m") || cm(v.o) > cm(a.o) * 1.02 && a.o.id !== "blaesshuhn") continue; const p = lage(a.o, a.t), q = lage(v.o, a.t); if (!q) continue; const d = Math.abs(p.x - q.x); if (d < 50 || d > 640 || Math.abs(p.y - q.y) > 90) continue; paare.push([a, v, HERRISCH[a.o.id]]); }
  paare.sort((a, b) => b[2] - a[2]); const w = paare[0]; if (!w) return false; const [a, v] = w, A = raus(a.o, a.t), z = lage(a.o, a.t); let t = null, zv; for (let x = a.t + 2; x < a.t + 16; x += .5) { zv = ruhig(v.o, x); if (zv) { const nah = Math.abs(zv.x - z.x) - 70 * z.s; if (nah / 62 + a.t + 1.6 <= x) { t = x; break; } } } if (!t || !A) return false;
  const re = zv.x > z.x, dir = re ? 1 : -1, warte = t - a.t - (Math.abs(zv.x - z.x) - 70 * z.s) / 62 - 1.7; if (warte > .3) W.ruhe(A, wurf(F.n, "w"), warte); W.drehe(A, re); { const x0 = A.x, y0 = A.y, s0 = A.s, X = zv.x - dir * 58 * (z.s + zv.s) * .5, y1 = misch(y0, zv.y, .7), s1 = W.tiefe(y1) * A.g, D = Math.max(1.4, Math.abs(X - x0) / 62 + .6), L = W.posen(A, [[0, "w0"], [.2, "w3"]]); W.stueck(A, D, u => { const q = weich(0, 1, u / D) * .5 + klemm(u / D) * .5; return { x: misch(x0, X, q), y: misch(y0, y1, q), ...L(u, re), s: misch(s0, s1, q), nass: true, zug: weich(0, .6, u) * weich(0, .5, D - u) * 1.5 }; }); A.x = X; A.y = y1; A.s = s1; }
  const tv = a.o.v + A.t - .9, V = raus(v.o, ruhig(v.o, tv) ? tv : t); if (!V) return false; const B = W.st.breit, [w0, w1] = W.freiesWasser(V.y); let lang = zw(r, 110, 190) * V.s; const raum = re ? Math.min(w1, B) - V.x - 90 * V.s : V.x - Math.max(w0, 0) - 90 * V.s; if (raum < 50 * V.s) return false; lang = Math.min(lang, raum); renne(V, r, re, lang); W.ruhe(V, wurf(F.n, "v"), 3);
  if (hat(A, "w10")) { const L = [[0, "w3"], [.3, "w10"]]; let u = .3 + W.SCHRITT(A) * 8; for (let i = 0; i < 4; i++) { L.push([u, i % 2 ? "w10" : "w10~2", , .8]); u += W.SCHRITT(A) * 4.5; } L.push([u, "w3"]); u += 1.4; L.push([u, "w0"]); u += .7; const p = W.posen(A, L), o = ort(A); W.stueck(A, u, x => ({ ...o(), ...p(x, re) })); }
  for (const m of [A, V]) { const g = () => wurf(F.n, m.ph); if (!heim(m, 1, F.bis, schwimmHeim(g), (m, d) => W.ruhe(m, wurf(F.n, m.ph, 1), d))) return false; eintrag(F, m); } return true;
};

/* Fischraub: Eine Möwe stößt auf einen Taucher herab. Der taucht sofort weg */
ART_F.raub = F => {
  const { r } = F, t1 = F.t0 + zw(r, 8, 22), l = F.da.filter(o => hat(o.m, "t0") && cm(o) > 22).map(o => ({ o, t: ruheAb(o, t1, t1 + 14) })).filter(x => x.t && lage(x.o, x.t).nass); if (!l.length || !zugelassen(F, 1)) return false; const { o, t } = aus(r, l), z = lage(o, t), id = ausgelost(F, MOEWEN, "l"); if (!id) return false; const g = gast(F, id, "", 0); if (!g) return false;
  const B = W.st.breit, re = r() < .5, dir = re ? 1 : -1, s = Math.min(z.s * 1.02, .85), y = z.y - 26 * s, x0 = re ? -90 : B + 90; W.bogen(g, [{ x: x0, y: y - 150, s: s * .8 }, { x: misch(x0, z.x, .6), y: y - 96, s: s * .92 }, { x: z.x - dir * 8, y, s }, { x: z.x + dir * 80 * s, y: y - 62 * s, s: s * .9 }, { x: z.x + dir * 96 * s, y: y - 96 * s, s: s * .74 }, { x: z.x - dir * 10 * s, y: y - 84 * s, s: s * .72 }, { x: z.x - dir * 70 * s, y: y - 70 * s, s: s * .84 }, { x: z.x - dir * 20 * s, y: y - 60 * s, s: s * .94 }, { x: misch(z.x, B / 2 + dir * (B / 2 + 90), .5), y: y - 120, s: s * .9 }, { x: B / 2 + dir * (B / 2 + 100), y: y - 190, s: s * .82 }], { v: 165 });
  let nah = 0, best = 1e9; const S = g.S[0]; for (let u = 0; u < S.d * .7; u += .05) { const p = S.z(u), d = Math.hypot(p.x - z.x, p.y - y); if (d < best) { best = d; nah = u; } } g.v = t + 1.05 - nah; if (g.v < F.t0) return false;
  const m = raus(o, t); if (!m) return false; W.tauche(m, r, zw(r, 60, 120) * m.s * (r() < .5 ? -1 : 1)); W.ruhe(m, r, zw(r, 2, 4)); const w = () => wurf(F.n, "T"); if (!heim(m, 0, F.bis, schwimmHeim(w), (m, d) => W.ruhe(m, wurf(F.n, "T2"), d))) return false; eintrag(F, m); F.G.push(g); return true;
};

/* Hassen: Krähen, Möwen oder Kiebitze begleiten einen großen Greifvogel und stoßen immer wieder auf ihn herab */
ART_F.hassen = F => {
  const { r } = F, id = ausgelost(F, SEGLER, "l"), st = W.st; if (!id) return false; const p = W.phase(F.t0 * 1000), kr = st.meer ? ausgelost(F, MOEWEN, "l") : ausgelost(F, st.trocken && r() < .4 ? ["kiebitz"] : KRAEHEN, st.trocken ? "b" : "l") || ausgelost(F, KRAEHEN, "b"); if (!kr || p === 4) return false; const n = st.handy ? 1 : 1 + (r() < .55); if (!zugelassen(F, 1 + n)) return false;
  const B = st.breit, [ya, yb] = W.oben(), re = r() < .5, dir = re ? 1 : -1, s = (id === "seeadler" ? .4 : .5) * (st.handy ? .8 : 1), v = 62 * (st.handy ? .75 : 1), y0 = st.held ? misch(ya, yb, zw(r, .45, .9)) : W.rundenhoehe(zw(r, .55, 1)), D = (B + 260) / v, m = gast(F, id, "", 0), stoss = 2.7 + r() * .6; if (!m || D > SLOT - 8) return false; m.v = F.t0 + 2;
  const L = W.laenge(id) * s, wo = u => { const st1 = Array.from({ length: n }, (_, i) => Math.max(0, Math.cos((u / stoss + i * .5) * TAU)) ** 8).reduce((a, b) => a + b, 0); return { x: (re ? -130 : B + 130) + dir * v * u, y: y0 + Math.sin(u * .5) * 12 + st1 * 7, st1 }; }; W.stueck(m, D, u => { const p = wo(u), schlag = p.st1 > .35 || u % 9 < 1.6; return { x: p.x, y: p.y, fr: schlag ? W.schlagbild(m, u * W.takt(id)) : "f8", re, rot: -.06 - p.st1 * .22, s, luft: true }; }); F.G.push(m);
  for (let i = 0; i < n; i++) { const k = gast(F, kr, "", 0); if (!k) return false; k.v = m.v; const ks = s * 1.04, j = r() * 6; const pfad = u => { const a = (u / stoss + i * .5) * TAU, c = Math.cos(a), h = Math.max(0, c) ** 5, q = wo(u); return { x: q.x - dir * L * (.62 + .55 * (1 - h) + .3 * Math.sin(a)) + Math.sin(u * 1.7 + j) * 3, y: q.y - L * (.98 - .78 * h) - i * 5 }; }; W.stueck(k, D, u => { const a = pfad(u), b = pfad(u + .05), dy = (b.y - a.y) / .05; return { ...a, fr: dy > 26 ? "f8" : W.schlagbild(k, u * W.takt(kr) * 1.15 + j), re, rot: klemm(dy / 170, -.45, .5), s: ks, luft: true }; }); F.G.push(k); }
  return true;
};

/* Die ganze Gruppe am Boden fliegt auf, dreht gemeinsam eine Runde und fällt fast an derselben Stelle wieder ein */
ART_F.schar = F => {
  const { r } = F, B = W.st.breit, gr = new Map(); for (const o of F.da) if (/^[bvu]$/.test(o.k) && cm(o) < 125) gr.set(o.b, [...(gr.get(o.b) || []), o]); const l = [...gr.values()].filter(g => g.length > 1 || cm(g[0]) < 60); if (!l.length) return false; const g = aus(r, l), t1 = F.t0 + zw(r, 6, 40), re = r() < .5, dir = re ? 1 : -1, weit = zw(r, .2, .34), hoch = W.rundenhoehe(r()), erst = lage(g[0], t1); if (!erst || erst.luft) return false;
  const runde = (m, z, i) => { const a = auf(m, re), p = a.fest, s = a.s, H = W.st.wl, off = (i % 2 ? 1 : -1) * Math.ceil(i / 2), L = W.laenge(m.id) * s, xw = klemm(erst.x + dir * weit * B, -120, B + 120) - dir * i * L * .5, yo = Math.max(W.oben()[0] + 20, hoch) + off * L * .4, M = W.mitte(m, s), fuss = z.y + (z.wat ? W.TIEF(m.id) * z.s : 0), M1 = W.mitte(m, z.s), P = [{ x: p.x, y: p.y - M, s }, { x: misch(p.x, xw, .5), y: misch(p.y, yo, .7), s: s * .84 }, { x: xw, y: yo, s: s * .62 }, { x: misch(xw, z.x, .35), y: yo - 8, s: s * .52 }, { x: misch(xw, z.x, 1.35), y: yo + 10, s: s * .56 }, { x: misch(xw, z.x, 1.6), y: misch(yo, fuss, .3), s: s * .68 }, { x: misch(xw, z.x, 1.2), y: misch(yo, fuss, .72), s: misch(s, z.s, .5) * .88 }, { x: z.x, y: fuss - M1, s: z.s }]; W.bogen(m, P, { ab: true, an: true }); Object.assign(m, { x: z.x, y: z.y, s: z.s, wat: !!z.wat, P: null, re: m.S.at(-1).z(m.S.at(-1).d - .3).re }); const w = ort(m); W.falte(m, false, w); W.wende(m, z.re, w); pose(m, "s0", z.fr, z.re); };
  let n = 0; g.forEach((o, i) => { let best = null; for (let t = t1 + i * .16; t < t1 + 26 && !best; t += .25) { const z = ruhig(o, t); if (!z || z.sitzt || z.nass) { if (i === 0) continue; if (t > t1 + 4) break; continue; } const a = raus(o, t); if (!a) continue; for (const da of [0, .4, .8, 1.3, 2, 3]) { let D = 9; for (let k = 0; k < 4; k++) { const y = ruhig(o, t + D + da); if (!y || y.sitzt || y.nass) { D = -1; break; } const p = raus(o, t); runde(p, y, i); const E = p.t + o.v - t; if (Math.abs(E - D - da) < .06 && ruhig(o, t + E)) { best = p; break; } D = E - da; if (k > 2) { D = -1; } } if (best || D < 0 && da > 2) break; } } if (best && best.t + o.v < F.bis) { eintrag(F, best); n++; } });
  return n > 0 && n >= Math.min(2, g.length);
};

/* Balz und Tanz: Haubentaucher schütteln voreinander die Köpfe, Kraniche springen mit offenen Flügeln */
ART_F.tanz = F => {
  const mo = new Date(F.t0 * 1000).getMonth() + 1, { r } = F, wer = F.da.filter(o => o.id === "haubentaucher" && mo > 1 && mo < 7 || o.id === "kranich" && (mo > 1 && mo < 6 || mo > 8 && mo < 12)); if (wer.length < 2 || wer[0].b !== wer[1].b) return false; const [a, b] = wer; let t = F.t0 + zw(r, 4, 14), za, zb; for (; t < F.t0 + 50; t += .5) if ((za = ruhig(a, t)) && (zb = ruhig(b, t)) && ruhig(a, t + 1) && ruhig(b, t + 1)) break; if (!za || !zb) return false;
  const kran = a.id === "kranich", mitteX = (za.x + zb.x) / 2, ab = (kran ? 60 : 44) * za.s; for (const [o, z, andere] of [[a, za, zb], [b, zb, za]]) {
    const m = raus(o, t); if (!m) return false; const links = z.x < andere.x, dir = links ? 1 : -1, q = wurf(F.n, links);
    if (!kran) {
      const X = mitteX - dir * ab, y = misch(z.y, andere.y, .35), s0 = m.s; if (Math.abs(X - m.x) > 6 * s0) nach(m, q, X, y, 24); W.drehe(m, links); const t1 = t + 6.5, rest = t1 - o.v - m.t; if (rest > .1) W.ruhe(m, wurf(F.n, "r", links), rest); const L = [[0, "w0"], [.1, "w3"]]; let u = 1.1; const g = wurf(F.n, "takt"); for (let i = 0; i < 9; i++) { L.push([u, i % 2 === (links ? 0 : 1) ? "w1" : "w2", , .8]); u += .5 + g() * .25; if (i % 3 === 2) { L.push([u, "w3"]); u += .7; } } L.push([u, "w5"]); u += 1.6; L.push([u, "w3"]); u += 1; L.push([u, "w0"]); u += .8; const p = W.posen(m, L, .8), w = ort(m); W.stueck(m, u, x => { const o = w(); return { ...o, y: o.y + W.SCHWIMM(m, x), ...p(x, links) }; });
      if (!heim(m, 1, F.bis, schwimmHeim(() => wurf(F.n, links, "h")), (m, d) => W.ruhe(m, wurf(F.n, links, "i"), d))) return false;
    } else {
      const w = ort(m), z0 = w(), g = wurf(F.n, "sprung"); W.wende(m, links, w); for (let i = 0; i < 4; i++) { const wart = zw(g, .3, .9) + (links === (i % 2 === 0) ? 0 : .55), H = zw(g, 20, 38) * z0.s, D = .62; W.stueck(m, wart, () => ({ ...w(), fr: "s3", re: links })); W.falte(m, true, w); const M = W.mitte(m, z0.s); W.stueck(m, D, u => { const q = u / D; return { x: z0.x, y: z0.y - M - H * 4 * q * (1 - q), fr: W.schlagbild(m, .125 + q * 1.75), re: links, rot: -.12, s: z0.s, luft: true }; }); W.falte(m, false, w); }
      const L = W.posen(m, [[0, "s0"], [.1, "x2"], [1.5, "s0"], [2.4, "s3"], [3.6, "s0"]]); W.stueck(m, 4.6, u => ({ ...w(), ...L(u, links) })); if (!heim(m, .2, F.bis, (m, z) => { if (Math.hypot(z.x - m.x, z.y - m.y) > 3) return false; W.wende(m, z.re, ort(m)); pose(m, "s0", z.fr, z.re); }, (m, d) => W.stehe(m, wurf(F.n, links, "j"), d, F.t0 * 1000))) return false;
    } eintrag(F, m); } return true;
};

/* Reihflug: Zwei Erpel jagen im Spätwinter einer Ente nach, tief über den See und wieder davon */
ART_F.reihflug = F => {
  const mo = new Date(F.t0 * 1000).getMonth() + 1, { r } = F, B = W.st.breit, st = W.st; if (st.trocken || st.meer || mo > 4 && mo < 12 || !zugelassen(F, 3)) return false; const re = r() < .5, dir = re ? 1 : -1, s = .5, y = W.rundenhoehe(zw(r, .5, 1)), G = zw(r, .5, .75); for (const [i, f] of ["w", "m", "m"].entries()) { const m = gast(F, "stockente", f, i * .42); if (!m) return false; m.v = F.t0 + 6; const e = i * 9, x0 = re ? -90 : B + 90, x1 = re ? B * G : B * (1 - G); W.bogen(m, [{ x: x0, y: y - 60 + e, s: s * 1.05 }, { x: misch(x0, x1, .55), y: y + 16 - e, s }, { x: x1, y: y - 14 + e, s: s * .8 }, { x: x1 - dir * 30, y: y - 40, s: s * .66 }, { x: misch(x1, x0, .5), y: y - 34 - e, s: s * .6 }, { x: x0, y: y - 80 + e, s: s * .62 }], { v: 290 }); F.G.push(m); } return true;
};

/* Singflug der Feldlerche und Schauflug des Kiebitz über der Wiese */
ART_F.balzflug = F => {
  const mo = new Date(F.t0 * 1000).getMonth() + 1, { r } = F, l = F.da.filter(o => o.id === "feldlerche" && mo > 1 && mo < 8 || o.id === "kiebitz" && mo > 1 && mo < 6); if (!l.length) return false; const o = aus(r, l), t = ruheAb(o, F.t0 + 5, F.t0 + 34); if (!t) return false; const m = raus(o, t); if (!m || m.nass) return false; const lerche = o.id === "feldlerche", B = W.st.breit, re = m.x < B / 2, dir = re ? 1 : -1, a = auf(m, re), p = a.fest, s = a.s, M = W.mitte(m, s), hoch = Math.max(W.oben()[0] + 26, misch(W.oben()[0], p.y, .25));
  if (lerche) { W.bogen(m, [{ x: p.x, y: p.y - M, s }, { x: p.x + dir * 26, y: p.y - 50, s: s * .95 }, { x: p.x + dir * 54, y: misch(p.y, hoch, .55), s: s * .86 }, { x: p.x + dir * 70, y: hoch, s: s * .78 }], { ab: true, v: 95 }); const x = p.x + dir * 70, h = m.S.at(-1).z(m.S.at(-1).d), D = zw(r, 14, 24); W.stueck(m, D, u => { const e = weich(0, 2, u) * weich(0, 2, D - u); return { x: x + Math.sin(u * .5) * 16 * e, y: h.y + (Math.sin(u * 1.3) * 4 - Math.sin(u * .4) * 7) * e, fr: W.schlagbild(m, u * W.takt(o.id) * 1.3), re, rot: -.12, s: s * .78, luft: true }; }); }
  else W.bogen(m, [{ x: p.x, y: p.y - M, s }, { x: p.x + dir * 90, y: misch(p.y, hoch, .5), s: s * .92 }, { x: p.x + dir * 190, y: hoch, s: s * .84 }, { x: p.x + dir * 250, y: misch(p.y, hoch, .35), s: s * .88 }, { x: p.x + dir * 300, y: misch(p.y, hoch, .8), s: s * .8 }, { x: p.x + dir * 250, y: hoch + 10, s: s * .7 }, { x: p.x + dir * 130, y: misch(p.y, hoch, .4), s: s * .74 }, { x: p.x + dir * 40, y: misch(p.y, hoch, .75), s: s * .8 }], { ab: true, v: 210 });
  const e = m.S.at(-1).z(m.S.at(-1).d), hold = (mm, d) => { const h = W.takt(mm.id); W.stueck(mm, d, u => ({ x: e.x + Math.sin(u * .9) * 5 * weich(0, 1, u) * weich(0, 1, d - u), y: e.y, fr: W.schlagbild(mm, u * h * 1.2), re: e.re, rot: -.15, s: e.s, luft: true })); };
  if (!heim(m, 0, F.bis, (mm, z, P) => z.sitzt || z.nass ? false : hin(mm, wurf(F.n, "L"), z, P, { p: { x: e.x, y: e.y }, s: e.s }), hold)) return false; eintrag(F, m); return true;
};

/* Etwas scheucht die Vögel auf (js/szene-tiere.js oder andere tragen sich in SzVoegel.stoerer ein): fn(vonMs, bisMs) → [{ t ms, x, y, r Umkreis }] */
function schreck(F, S) {
  const re0 = S.x < W.st.breit / 2; for (const o of F.da) { const t = S.t / 1000 + F.r() * .7, z = ruhig(o, t); if (!z || o.m.kueken || Math.hypot(z.x - S.x, (z.y - S.y) * 1.6) > S.r || cm(o) > 120) continue; const m = raus(o, t), q = wurf(F.n, o.m.ph); if (!m) continue; hinaus(m, Math.abs(z.x - S.x) > 8 ? z.x > S.x : re0, q); if (heim(m, zw(q, 14, 34), F.bis, (mm, z, P) => hin(mm, wurf(F.n, o.m.ph), z, P))) eintrag(F, m); } return F.E.length > 0;
}

/* ---------- Auslosung ---------- */
/* Wie oft eine Begegnung in 20 Minuten höchstens drankommt: So bleibt jede etwas Besonderes */
const OFT = { greif: 2, platz: 3, revier: 4, raub: 2, hassen: 2, schar: 3, tanz: 3, reihflug: 1, balzflug: 3 }, dran = (k, n) => { const g = Math.floor(n * SLOT / W.BLEIBT), l = Array.from({ length: W.BLEIBT / SLOT }, (_, i) => [i, wurf(k, g, i)()]).sort((a, b) => a[1] - b[1]).slice(0, Math.round(OFT[k] * Szene.viel().neues + .3)); return l.some(x => x[0] === n - g * W.BLEIBT / SLOT); };
const GEWICHT = { greif: 1, platz: 1.7, revier: 2.4, raub: 1.4, hassen: .6, schar: 1.1, tanz: 1.6, reihflug: .7, balzflug: 1.3 };
function fall(n) {
  let F = faelle.get(n); if (F && F.da.b.every(([k, nr, b]) => W.besuch(k, nr) === b)) return F; if (F) loesen(F);
  const t0 = n * SLOT, r = wurf("begegnung", n), ph = W.phase(t0 * 1000); F = { n, r, t0, bis: t0 + SLOT - 1, E: [], G: [], art: "" }; faelle.set(n, F); if (faelle.size > 30) for (const k of [...faelle.keys()].slice(0, 12)) { loesen(faelle.get(k)); faelle.delete(k); }
  F.da = anwesend(t0 + 1); F.last = F.da.reduce((a, o) => { const z = lage(o, t0 + 30); return a + (z ? o.m.kueken ? .12 : 1 : 0); }, 0) + familien(F.da, t0 + 30);
  const stoer = W.stoerer.flatMap(f => { try { return f(t0 * 1000 + 2000, (t0 + 60) * 1000) || []; } catch { return []; } }), lose = Object.entries(GEWICHT).filter(([k]) => dran(k, n)).map(([k, g]) => [k, wurf(n, k)() ** (1 / g)]).sort((a, b) => b[1] - a[1]);
  const versuch = (k, f) => { F.E = []; F.G = []; F.r = wurf("begegnung", n, k); try { if (f()) { F.art = k; return true; } } catch (e) { console.warn("Vögel, Begegnung", k, e); } F.E = []; F.G = []; return false; };
  if (!stoer.some(s => versuch("schreck", () => schreck(F, s))) && ph !== 4 && r() < (W.st.handy ? .75 : .95) * Math.min(1.25, Szene.viel().neues + .2)) for (const [k] of lose) if (versuch(k, () => ART_F[k](F))) break;
  for (const { o, e } of F.E) (o.m.E ||= []).push(e); for (const g of F.G) g.v ??= t0; return F;
}
function loesen(F) { for (const { o, e } of F.E) if (o.m.E) o.m.E = o.m.E.filter(x => x !== e); }
let zuTun = 0;
/* Gäste, die gerade im Bild sind: [[m, Sekunde seines Ablaufs], …]. Rechnet die nächste Begegnung rechtzeitig vor, höchstens eine je Bild */
function gaeste(T, seit) {
  const t = T / 1000, n = Math.floor(t / SLOT), L = []; if (!faelle.has(n)) { if (performance.now() - seit > 9 && zuTun++ < 40) return L; zuTun = 0; } const F = fall(n); if (t / SLOT - n > .85 && !faelle.has(n + 1) && performance.now() - seit < 6) fall(n + 1);
  for (const f of [F, faelle.get(n - 1)]) if (f) for (const m of f.G) { const u = t - m.v; if (m.S.length && u >= m.S[0].a && u <= m.t) L.push([m, u]); } return L;
}
return { gaeste, fall, SLOT, ART_F, GEWICHT, anwesend, leeren() { faelle.clear(); } };
};
