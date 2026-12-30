/* Vögel im Schilf der Startseite: Singvögel am senkrechten Halm und der Auftritt der Rohrdommel.
   Beides sind Abläufe aus Stücken wie in szene-voegel.js (W: dessen Bausteine), also reine Funktionen der Uhr.
   Am Halm: Bilder h<Ansicht><Bild> mit dem Griffpunkt als Anker (tools/vogel3d/blatt.js). Landung und Abflug sind Bildfolgen mit Zeiten (halm.l, halm.u), davor und danach fliegt der Vogel mit seinen Flugbildern.
   Er klettert Griff für Griff, singt je nach Monat und Uhrzeit und wechselt den Halm. Umdrehen kann er sich dort nicht, dafür fliegt er einen Bogen. */
"use strict";
window.SzSchilfVoegel = (() => {
const zw = (r, a, b) => a + (b - a) * r(), klemm = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const GESANG = { teichrohrsaenger: 1, schilfrohrsaenger: 1, drosselrohrsaenger: 1, rohrschwirl: 1.1, blaukehlchen: .9, rohrammer: .8, bartmeise: .35, beutelmeise: .4 }, LANG = /rohrsaenger|schwirl/, MONAT = { 3: .5, 4: .9, 5: 1, 6: 1, 7: .7, 8: .2 }, TAG = [1, 1, .55, .75, .3];

/* Besuch einer Art an den Halmen. null: Die Art hat keine Bilder am Halm, dann gilt der gewöhnliche Sitzbesuch */
function halm(W, st, r, id, ms, dauer, k) {
  const alle = W.plaetze("h").filter(p => p.sorte !== "knick"), n0 = Math.min(W.teile(), Math.max(1, Math.floor(alle.length / 3))), P = alle.filter((_, i) => i % n0 === (k.teil || 0) % n0); if (P.length < 2) return null;
  const d = new Date(ms), mo = d.getMonth() + 1, n = Math.min(P.length - 1, st.handy ? 2 : 3, id === "bartmeise" ? 2 + (r() < .5) : r() < (id === "blaukehlchen" ? .1 : .35) ? 2 : 1), kl = W.paarung(r, id, n), von = r() < .5, start = Math.floor(r() * P.length), besetzt = new Set(), M = []; let geht = true, denkt = true;   // beim Ausdenken zählt der ruhige Halm, damit der Ablauf nach dem Neuladen derselbe ist
  kl.forEach((f, i) => {
    const q = W.wurf(id, ms, i, "halm"), m = W.vogel(id, n === 1 && f && q() < .3 ? "w" : f, d); if (!m) return; const hb = W.meta(m.b.n + "-halm") ? W.blatt(m.b.n + "-halm") : m.b, H = W.meta(hb.n)?.halm; if (!H || !hb.F.hb0) return void (geht = false);
    const hm = Object.create(m, { b: { value: hb }, takt: { value: undefined, writable: true } }); Object.assign(m, { t: zw(q, 0, dauer * .06) + i * zw(q, .5, 2), ph: q(), g: 1, nur: "h", re: von });
    let p = P[(start + i * 2) % P.length], u = p.u, v = "b"; if (besetzt.has(p)) p = P.find(x => !besetzt.has(x)), u = p.u; besetzt.add(p);
    const cm = p => p.m() * W.laenge(id) / hb.L, ort = (p, u) => denkt ? SzSchilf.punkt(p.nr, u, 0, true) : SzSchilf.punkt(p.nr, u, SzSchilf.jetzt()), neben = (p, u, [x, y], re) => () => { const o = ort(p, u); return o && { x: o.x + (re ? 1 : -1) * x * cm(p), y: o.y - y * cm(p) }; }, seite = () => v === "a" ? 0 : 1;
    /* Lage am Halm p in der Höhe u. frei: Der Halm trägt ihn (noch) nicht */
    const am = (p, u, re) => { const h = { ...p, u }; return (bild, frei) => { const o = ort(p, u); return o ? { x: o.x, y: o.y, s: p.m() * m.g, re, rot: o.neig * (re ? 1 : -1), sitzt: true, halm: true, halt: frei ? { ...h, nr: undefined } : h, hm, ...bild } : { flucht: true, x: 0, y: -99, fr: "f0", re, s: 1 }; }; };
    const folge = (z, t) => { let i = 0; while (i < z.length - 1 && z[i + 1] <= t) i++; return i; };
    const lande = () => { const a = am(p, u, m.re), w = v; W.stueck(m, H.l[6] - H.l[0] + .1, x => a({ fr: `h${w}l${folge(H.l, x + H.l[0])}` }, x + H.l[0] < -.04)); }, hebe = () => { const a = am(p, u, m.re), w = v; W.stueck(m, H.u[4] + .03, x => a({ fr: `h${w}u${folge(H.u, x)}` }, x > .14)); };
    const waehleSeite = () => v = q() < (id === "blaukehlchen" ? .55 : .14) && hb.F.ha0 ? "a" : "b";
    /* Eine Weile sitzen: umschauen, putzen, singen */
    const sitze = (dd, sing) => {
      const B = x => "h" + v + x, L = [[0, B(0)]]; let t = .3; while (t < dd - .8) {
        const z = q(); if (sing && z < .75) { const e = Math.min(dd - .6, t + (LANG.test(id) ? zw(q, 4, 11) : zw(q, 1.6, 3.2))); while (t < e) { L.push([t, B(5)]); t += zw(q, .14, .34); L.push([t, B(q() < .7 ? 4 : 3)]); t += zw(q, .1, .22); } L.push([t, B(0)]); t += zw(q, .6, 2.4); }
        else if (z < .82) { L.push([t, B(q() < .5 ? 1 : 2)]); t += zw(q, .7, 2.6); if (q() < .5) { L.push([t, B(0)]); t += zw(q, .4, 1.5); } } else if (z < .88) { L.push([t, B(7)]); t += zw(q, .6, 1.5); L.push([t, B(0)]); t += zw(q, .3, 1); } else if (z < .94 && dd > 9) { L.push([t, B(8)]); t += zw(q, 1.4, 3.4); L.push([t, B(0)]); t += .5; } else if (dd > 9) { L.push([t, B(6)]); t += zw(q, 2, 5); L.push([t, B(0)]); t += .5; } else t += .5;
      } L.push([Math.max(t, dd - .35), B(0)]); const D = Math.max(t, dd - .35) + .35, b = W.posen(hm, L.filter(l => hb.F[l[1]])), re = m.re, a = am(p, u, re); W.stueck(m, D, x => a(b(x, re)));
    };
    /* Griff für Griff hinauf (1) oder hinunter (-1) */
    const klettere = (zahl, hin) => { const du = H.k * cm(p) / p.lang; for (let j = 0; j < zahl; j++) { if (hin > 0 ? u + du > p.u + .06 || u + du > .95 : u - du < Math.max(.3, p.u - .24)) return; if (hin < 0) u -= du; const a = am(p, u, m.re), w = v, D = zw(q, .42, .62); W.stueck(m, D, x => { const y = klemm(x / D) * 5; return a({ fr: `h${w}c${Math.round(hin > 0 ? y : 5 - y)}` }); }); if (hin > 0) u += du; const c = am(p, u, m.re), e = zw(q, .05, .5); W.stueck(m, e, () => c({ fr: `h${w}0` })); } };
    const ausB = () => neben(p, u, H.bis[seite()], m.re), fuss = (g, s) => () => { const o = g(); return o && { x: o.x, y: o.y + W.mitte(m, s) }; };
    /* Zu einem anderen Halm: geradeaus, oder im Bogen zurück */
    const wechsle = () => {
      const o = ort(p, u); if (!o) return; const L = P.filter(z => z !== p && !besetzt.has(z)).map(z => [z, ort(z, z.u)]).filter(([h, c]) => c && Math.hypot(c.x - o.x, c.y - o.y) > 45 && Math.abs(c.x - o.x) < st.breit * .72 && Math.abs(Math.log(h.m() / p.m())) < .45); if (!L.length) return; L.sort((a, b) => Math.abs(a[1].x - o.x) - Math.abs(b[1].x - o.x)); const [z, c] = L[Math.floor(q() ** 1.6 * L.length)], re = m.re, dir = re ? 1 : -1, s0 = p.m(), s1 = z.m(); hebe(); const A = ausB(), a0 = A(); besetzt.delete(p); p = z; u = z.u; besetzt.add(z); waehleSeite();
      if ((c.x - o.x) * dir > 30) W.flug(m, A, neben(p, u, H.von[seite()], re), { s0, s1, an: true, ab: true, hoch: 12 });
      else { const B = neben(p, u, H.von[seite()], !re), b0 = B(), w = zw(q, 60, 120) * s0; W.bogen(m, [{ ...a0, s: s0 }, { x: a0.x + dir * w * .55, y: a0.y - 14 * s0, s: s0 * .98 }, { x: a0.x + dir * w, y: a0.y - 30 * s0, s: s0 * .9 }, { x: a0.x + dir * w * .7, y: Math.min(a0.y, b0.y) - 38 * s0, s: (s0 + s1) / 2 * .88 }, { x: b0.x + dir * 42 * s1, y: b0.y - 10 * s1, s: s1 * .96 }, { ...b0, s: s1 }], { ab: true, an: true, von: fuss(A, s0), nach: fuss(B, s1), v: 190 }); m.re = !re; }
      lande();
    };
    waehleSeite(); const o = ort(p, u); if (!o) return; if (!W.flug(m, W.rand(q, von, o.y - 90, o.y - 12), neben(p, u, H.von[seite()], von), { s0: p.m() * .95, s1: p.m(), an: true, hoch: 8 })) return; lande();
    const ende = m.t + dauer * zw(q, .78, .85), lust = (GESANG[id] || .3) * (MONAT[mo] || 0) * TAG[W.phase(ms)] * (f === "w" ? .1 : 1);
    while (m.t < ende) { sitze(zw(q, 5, 17), q() < lust); const z = q(); if (z < .42) klettere(1 + Math.floor(q() * 4), u > p.u - .05 ? -1 : q() < .7 ? 1 : -1); else if (z < .74) wechsle(); }
    const w = ort(p, u) || o, raus = m.re, s = p.m(); hebe(); W.flug(m, ausB(), W.rand(q, !raus, Math.max(30, w.y - 130), w.y - 30), { s0: s, s1: s * .85, ab: true }); m.raus = raus; M.push(m);
  });
  denkt = false; return geht ? M : null;
}

/* Die Rohrdommel: fliegt über das Schilf ein, landet am niedergetretenen Altschilf, ruht mit eingezogenem Hals, lauert, streckt sich zur Pfahlstellung und wiegt sich mit den Halmen. Nach ein paar Minuten fliegt sie wieder fort */
function rohrdommel(W, st, r, ms, dauer) {
  const d = new Date(ms), mo = d.getMonth() + 1, id = "rohrdommel", A = W.ART[id], H = st.schilfland?.horst; if (!A || !H || !W.da(id) || r() > +A.j[mo - 1] / 3) return null; const m = W.vogel(id, "", d); if (!m || !m.b.F.x5) return null;
  const y = st.wl + (st.hoch - st.wl) * H.t, x0 = H.u * st.breit, s = W.tiefe(y), je = 127 * s / SzGrund.schilf.GROSS(st), re = r() < .75, ph = r();   // meist von links übers offene Wasser, dort sieht man sie kommen
  Object.assign(m, { t: zw(r, 4, dauer * .3), ph, g: 1, re, x: x0 + zw(r, -.25, .25) * je, y, s }); const ende = m.t + Math.min(dauer * .6, zw(r, 170, 400));
  const wo = () => W.amBoden(m), wiege = t => Math.sin(t * .95 + ph * 6) * .017 + Math.sin(t * 1.63 + ph * 9) * .009, hat = f => !!m.b.F[f];
  /* Haltungen L ab jetzt über die Dauer D. schwank: Zeiten, in denen sie sich mit dem Schilf wiegt */
  const tu = (L, D, schwank) => { const p = W.posen(m, L), o = wo()(), re = m.re; W.stueck(m, D, u => ({ ...o, ...p(u, re), rot: schwank ? wiege(u) * klemm((u - schwank[0]) / 2) * klemm((schwank[1] - u) / 2) : 0 })); };
  const ruhe = (a, D) => tu([[0, a], [.2, "x0", , 2.4]], D), schreite = (weit) => {
    const dir = m.re ? 1 : -1, n = Math.max(1, Math.round(weit / .22)), X = m.x, w = .22 * je * dir, T0 = 2.6, G = [["s0", "x3"], ["x3", "s0"], ["s0", "x4"], ["x4", "s0"]].map(([a, b]) => W.gang(m.b, a, b, m.re)), re = m.re; tu([[0, "x0"], [.1, "s0", , 2]], 1.4);
    W.stueck(m, n * T0, u => { const i = Math.min(n - 1, Math.floor(u / T0)), q = klemm(u / T0 - i), h = i % 2 * 2 + (q >= .5 ? 1 : 0), e = q * 2 % 1, l = klemm(q * 1.5 - .3), g = l * l * (3 - 2 * l); return { x: X + w * (i + g), y, s, ...W.schau(G[h], u >= n * T0 ? 1 : klemm(e * 1.35)), re, boden: true }; }); m.x = X + w * n; tu([[0, "s0"], [.1, "x0", , 2.6]], 2.4); };
  const pfahl = () => { const D = zw(r, 14, 32), L = [[0, "x0"], [.2, "x5", , 3.4]]; if (r() < .5 && hat("x6")) L.push([D * .45, "x6", , 3], [D * .7, "x5", , 3]); L.push([D - 4, "x0", , 3.4]); tu(L, D, [3, D - 4]); };
  const lauere = () => { const a = zw(r, 6, 18), stoss = r() < .75, fang = stoss && r() < .6 && hat("y5"), L = [[0, "x0"], [.1, "s0", , 2], [1.2, "x1", , 3]]; let t = 3.4 + a; if (stoss) { L.push([t, "x2", , .3]); if (t > 0) W.ringe(m, m.t + t + .16, m.x + (m.re ? 1 : -1) * .55 * je, y, .5, 2); t += .5; if (fang) { L.push([t, "y5", , 1]); t += 2.2; L.push([t, "s0", , 1]); t += .9; for (let i = 0; i < 2; i++) { L.push([t, "x8"]); t += .7; L.push([t, "s0"]); t += .7; } } else { L.push([t, "x1", , 1.6]); t += 2.4; } } L.push([t, "s0", , 2]); t += 1.4; L.push([t, "x0", , 2.6]); tu(L, t + 2.2); };
  const rufe = () => { const L = [[0, "x0"], [.3, "x7", , 2]]; let t = 2; for (let i = 3 + Math.floor(r() * 3); i-- > 0;) { L.push([t, "x9", , 1.5]); t += .75; L.push([t, "x7", , 1.8]); t += 1.7; } L.push([t, "x0", , 2.4]); tu(L, t + 1.8); };
  const putze = () => { const D = zw(r, 5, 10); tu([[0, "x0"], [.2, "s0", , 2], [1.4, "s6", , 1.4], [D - 3, "s0", , 1.6], [D - 1.6, "x0", , 2.4]], D); };
  const drehe = () => { tu([[0, "x0"], [.1, "s0", , 2]], 1.3); W.wende(m, !m.re, wo()); tu([[0, "s0"], [.2, "x0", , 2.6]], 2.4); };

  if (!W.flug(m, W.rand(r, re, Math.max(40, y - (re ? 250 : 520) * s), Math.max(60, y - (re ? 130 : 400) * s)), { x: m.x, y }, { s0: s * .92, s1: s, an: true, zuMitte: true, hoch: (re ? 20 : 110) * s, v: 165 })) return null;
  W.falte(m, false, wo()); tu([[0, "s0"], [.8, "s3", , 1.4], [2.6, "s1", , 1.4], [4.2, "s0", , 1.6]], 5.4); if (re) drehe(); ruhe(re ? "x0" : "s0", zw(r, 5, 10)); pfahl();
  let vor = "pfahl"; const ruft = mo > 1 && mo < 7 && hat("x9"); while (m.t < ende) { const z = r(), was = z < .24 ? "ruhe" : z < .46 ? "lauere" : z < .66 ? "schreite" : z < .80 ? "pfahl" : z < .88 ? "putze" : ruft ? "rufe" : "ruhe"; if (was === vor && was !== "lauere") continue; vor = was;
    if (was === "ruhe") ruhe("x0", zw(r, 8, 20)); else if (was === "lauere") lauere(); else if (was === "pfahl") pfahl(); else if (was === "putze") putze(); else if (was === "rufe") rufe(); else { const dir = m.re ? 1 : -1, platz = (dir > 0 ? x0 + .75 * je - m.x : m.x - x0 + .75 * je) / je; if (platz < .3) drehe(); else schreite(Math.min(platz, zw(r, .4, 1))); } }
  if (m.re) drehe(); tu([[0, "x0"], [.2, "s0", , 2], [1.4, "s3", , 1.2]], 2.6); tu([[0, "s3"], [.1, "s0"]], .5); W.falte(m, true, wo()); const raus = m.re; W.flug(m, { x: m.x, y }, W.rand(r, !raus, Math.max(40, y - 380 * s), y - 230 * s), { s0: s, s1: s * .9, ab: true, vonMitte: true, v: 165 }); m.raus = raus; return [m];
}
/* Die Wasserralle huscht am Fuß des Altschilfs aus den Halmen, sucht am Rand und verschwindet wieder. Sie kommt nur, wenn die Rohrdommel nicht da ist */
function ralle(W, st, r, ms, dauer) {
  const id = "wasserralle", d = new Date(ms), H = st.schilfland?.horst; if (!H || !W.da(id) || r() > W.gern(id, ms, "w") / 9) return null; const m = W.vogel(id, "", d); if (!m) return null; const y0 = st.wl + (st.hoch - st.wl) * H.t, s = W.tiefe(y0), je = 127 * s / SzGrund.schilf.GROSS(st), x0 = H.u * st.breit, Dy = st.hoch - st.wl, R = st.schilfland.inseln.find(i => i.id === "rechtsM"), rein = x0 + 1.1 * je, yr = st.wl + Dy * R.t * .93;   // hinter der Schilfkante, dort sieht man sie nicht
  Object.assign(m, { t: zw(r, 3, dauer * .3), ph: r(), g: 1, re: false, x: rein, y: yr, s: W.tiefe(yr), eilig: .8 }); const ende = m.t + zw(r, 60, 200);
  while (m.t < ende) { W.gehe(m, r, x0 + zw(r, -.85, .7) * je, y0 + zw(r, -.05, .05) * je, true); W.stehe(m, r, zw(r, 3, 9), 0); if (r() < .3) { W.gehe(m, r, rein, yr, true); W.stueck(m, zw(r, 5, 25), () => null); } }
  m.eilig = .5; W.gehe(m, r, rein, yr, true); for (const s of m.S) { const z = s.z; s.z = u => { const o = z(u); return o && o.y < st.wl + Dy * R.t ? { ...o, dickicht: true } : o; }; } return [m];
}
return { halm, rohrdommel, ralle };
})();
