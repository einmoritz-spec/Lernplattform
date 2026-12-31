/* Biber, Otter und Nutria auf dem Wasser der Startseite (Schilf, See, Mitte des Flusses). Sie schwimmen im Raum: vor und zurück, hinter die Schilfinseln und wieder hervor, von fern bis nah.
   Ein Besuch besteht aus Fahrten. Jede beginnt und endet an einem Tor, also dort, wo man das Tier nicht sieht: hinter Schilf oder Ufer, am Fluss unter Wasser am Bau.
   Dazwischen steuert es Wegpunkte im freien Wasser an und dreht sich dabei nur so schnell, wie es kann. Getaucht wird selten und mit Grund:
     Biber und Nutria  höchstens einmal je Fahrt, sie kommen in derselben Richtung ein gutes Stück weiter wieder hoch
     Otter             fischt an einer Stelle: zwei oder drei kurze Tauchgänge dicht beieinander
     Biber mit Ast     nie, er bringt den Ast auf geradem Weg nach Hause
   Koordinaten wie im Schilf: X quer, Z Entfernung in Metern. phi Richtung im Raum: 0 nach rechts, 90 Grad auf uns zu, -90 Grad von uns weg.
   Bilder: Blätter <art>-rund aus tools/saeuger3d/blatt.js (rund0… Richtungen, ab<k>_<i> Abtauchen, auf<k>_<i> Auftauchen). */
window.SzSchwimmer = (() => {
"use strict";
const { klemm, weich } = Szene, misch = (a, b, t) => a + (b - a) * t, PI = Math.PI, rund = a => a - 2 * PI * Math.round(a / 2 / PI), DT = .2;
const WESEN = { biber: { v: .40, dreh: .62, rast: .4, taucht: .35, lang: [9, 18] }, nutria: { v: .36, dreh: .7, rast: .5, taucht: .2, lang: [6, 12] }, otter: { v: .58, dreh: 1.1, rast: .15, fischt: .6, lang: [4, 9] } };

/* ---------- Das Wasser der Landschaft ---------- */
/* { xc, f: Lochkamera, y(Z), cm(Z) Bildpunkte je cm Tier, von, bis: Entfernungen, frei(X, Z), tore: [{ X, Z, nass: taucht dort auf und ab, mund: Stelle im freien Wasser davor }], gross: wie viel größer als echt die Tiere sind } */
let merke = { key: "", R: null }, netz = {};
function wasser(st, id, m, W) {
  const key = [st.breit, st.hoch, st.wl, st.ort, st.ort === "schilf" ? "" : id, m.fluss?.cm].join(); if (merke.key === key && merke.st === st) return merke.R; const R = (st.schilf ? schilf : st.fluss ? fluss : see)(st, m, W); merke = { key, R, st }; return R;
}
function schilf(st, m, W) {
  const S = SzGrund.schilf, P = S.P, D = st.hoch - st.wl, B = st.breit, L = st.schilfland.inseln, H = st.schilfland.horst, z = t => P.h * P.f / (D * t), tore = [], hinten = i => i.t / (1 + i.tief), X = (u, t) => (u * B - P.xc) * z(t) / P.f, tor = (u, t, um) => tore.push({ X: X(u, t), Z: z(t), mund: { X: X(um, t), Z: z(t) } });
  const R = { xc: P.xc, f: P.f, y: Z => P.wl + P.h * P.f / Z, gross: S.GROSS(st), tore, bis: z(Math.min(...L.map(hinten)) * .82), von: z(st.held ? .52 : .62) }; R.cm = Z => W.mass(m, R.y(Z));
  for (const l of [true, false]) {
    const seite = L.filter(i => (l ? i.von < .2 : i.bis > .8)), vorn = seite.find(i => /^vorn/.test(i.id)), mi = seite.find(i => /M$/.test(i.id));
    if (mi) { tor((Math.max(0, mi.von) + Math.min(1, mi.bis)) / 2, hinten(mi) * .90, l ? mi.bis + .035 : mi.von - .035); const a = mi.t * 1.06, b = vorn ? hinten(vorn) * .96 : a + .06; if (b > a) tor(l ? -.16 : 1.16, (a + b) / 2, l ? mi.bis + .035 : mi.von - .035); }
  }
  for (const i of L) if (/^mitte/.test(i.id)) { const t = hinten(i) * .88; tor((i.von + i.bis) / 2, t, i.bis + .05); tor((i.von + i.bis) / 2, t, i.von - .05); }
  /* umgestürzter Stamm (dingeBauen in szene-schilf.js) */ const [su, stt] = st.held ? [.315, .40] : [.272, .47], SX = X(su, stt), SZ = z(stt);
  R.frei = (x, Z) => { const t = P.h * P.f / Z / D, u = (P.xc + x / Z * P.f) / B; if (Math.abs(x - SX) < 2.4 && Math.abs(Z - SZ) < .8) return false; if (H && u > H.u - .07 && t > H.t * .86 && t < H.t * 1.16) return false; return !L.some(i => t > hinten(i) * .95 && t < i.t * 1.05 && u > i.von - .015 && u < i.bis + .015); };
  R.u = [.06, .94]; return R;
}
/* See: Die Tiere werden nach hinten kleiner, daraus folgt die Entfernung. Die Tore liegen hinter dem Ufer */
function see(st, m, W) {
  const D = st.hoch - st.wl, B = st.breit, f = B * (st.held ? 1.6 : .9), y0 = st.wl + D * (st.held ? .13 : .08), y1 = st.wl + D * (st.held ? .32 : .36), N = 40, T = Array.from({ length: N + 1 }, (_, i) => { const y = misch(y0, y1, i / N); return [f / (W.mass(m, y) * 100), y]; }), tore = [], R = { xc: B / 2, f, tore, gross: 1, bis: T[0][0], von: T[N][0], frei: () => true, u: [.1, .9] };
  R.y = Z => { let i = 0; while (i < N - 1 && T[i + 1][0] > Z) i++; return misch(T[i][1], T[i + 1][1], klemm((T[i][0] - Z) / (T[i][0] - T[i + 1][0] || 1))); }; R.cm = Z => W.mass(m, R.y(Z));
  for (const q of [.15, .5, .85]) { const Z = misch(R.von, R.bis, q), y = R.y(Z), lang = m.I.w * R.cm(Z), [a, b] = W.frei(st, y); for (const v of [-1, 1]) { let x = v < 0 ? a : b; while (x > -lang * 2 && x < B + lang * 2 && !(st.ufer(x - v * lang * .6) < y - lang * .32)) x += v * 6; tore.push({ X: (x - R.xc) * Z / f, Z }); } }
  return R;
}
/* Fluss: Mitte, wo es tief genug ist, von den Steinen weg. Sie kommen aus dem Bau unter dem Ufer und tauchen dort auch wieder ab */
function fluss(st, m) {
  const F = window.SzFlussOrte, K = st.fluss.K, f = K.f * st.fluss.k, xc = st.fluss.x0 + K.W * st.fluss.k / 2, Y0 = m.fluss.Y, k0 = m.fluss.cm * Y0, u = (X, Z) => F.u(st, xc + X / Z * f), tief = (X, Z) => F.boden(st, u(X, Z), Z) < -.13, R = { xc, f, gross: k0 * 100 / f, von: st.held ? 4.1 : 3.6, bis: st.held ? 8.5 : 5.8 /* am Computer liegt dahinter die Leiste mit den Schnellzugriffen */, y: Z => st.fluss.ort(.5, Z, 0).y, cm: Z => k0 / Z, tore: [], u: [.05, .95] };
  const nass = (X, Z) => (st.held || Z < 3.9 || u(X, Z) > .73) && tief(X, Z) && tief(X - .3, Z) && tief(X + .3, Z) && !(K.steine || []).some(([a, Y, g]) => Math.hypot((a - .5) * K.W * Y / K.f - X, Y - Z) < g * .6 + .35), G = netz.st === st ? netz.G : (netz = { st, G: new Map() }).G; R.frei = (X, Z) => { const i = Math.round(X * 8), j = Math.round(Z * 8), k = i * 4096 + j; let v = G.get(k); if (v === undefined) G.set(k, v = nass(i / 8, j / 8)); return v; };
  for (let Z = R.von; Z <= R.bis; Z += .7) { const L = []; for (let x = -.45; x <= .45; x += .01) { const X = x * st.breit / f * Z; if (R.frei(X, Z)) L.push(X); } if (L.length > 6) for (const X of [L[2], L.at(-3)]) R.tore.push({ X, Z, nass: 1 }); } return R;
}

/* ---------- Planen ---------- */
function plane(m, st, W) {
  const { r, S, I, id } = m, R = wasser(st, id, m, W), E = WESEN[id], ast = /-ast/.test(m.name), ende = W.ende, zw = (a, b) => a + (b - a) * r(), lang = m.A.cm / 100 * R.gross; if (R.tore.length < 2) return;
  const klar = (a, b) => { const n = Math.ceil(Math.hypot(b.X - a.X, b.Z - a.Z) / .35); for (let i = 1; i < n; i++) if (!R.frei(misch(a.X, b.X, i / n), misch(a.Z, b.Z, i / n))) return false; return true; }, weit = (a, b) => Math.hypot(b.X - a.X, b.Z - a.Z);
  const punkt = () => { for (let i = 0; i < 40; i++) { const Z = R.von * (R.bis / R.von) ** (r() ** 2.1) /* öfter nah als fern */, X = (zw(...R.u) * st.breit - R.xc) * Z / R.f; if (R.frei(X, Z)) return { X, Z }; } return null; };
  /* Weg vom Tor a zum Tor b über n Wegpunkte, jeder vom vorigen aus frei zu erreichen */
  const weg = (a, b, n) => { const span = Math.log(R.bis / R.von); for (let v = 0; v < 70; v++) { const L = a.mund ? [a, a.mund] : [a], voll = L.length + n, B = b.mund ? [b.mund, b] : [b]; for (let i = 0; i < 30 && L.length < voll; i++) { const p = punkt(), q = L.at(-1), s = L.at(-2); if (!p || weit(p, q) < lang * 3 || !klar(q, p)) continue; /* keine Kehrtwende auf der Stelle */ if (s && ((q.X - s.X) * (p.X - q.X) + (q.Z - s.Z) * (p.Z - q.Z)) / weit(s, q) / weit(q, p) < -.5) continue; L.push(p); } if (L.length !== voll || !klar(L.at(-1), B[0])) continue; /* nicht auf einer Linie quer durchs Bild: der Weg führt auch in die Tiefe und einmal nach vorn */ const q = L.slice(1).concat(B).map(p => Math.log(p.Z / R.von) / span), lo = Math.min(...q); if (v < 55 && (Math.max(...q) - lo < .4 || lo > .45)) continue; return [...L.slice(1), ...B]; } return null; };
  const tor = () => { const L = R.tore, g = L.map(p => 1 / p.Z ** 1.7), n = g.reduce((a, b) => a + b); let s = r() * n; return L.find((_, i) => (s -= g[i]) <= 0) || L[0]; };
  let t = W.ab, wo = tor();
  while (t < ende - 110) {
    /* Das nächste Tor liegt meistens woanders, der Weg führt durch verschiedene Entfernungen */
    let P = null, nach; for (let i = 0; i < 12 && !P; i++) { nach = tor(); if (nach === wo || weit(nach, wo) < lang * 3) continue; P = weg(wo, nach, ast ? 1 : i > 7 ? 1 : (R.tore[0].nass ? 3 : 2) + Math.floor(r() * 3)); } if (!P) { wo = tor(); t += 4; continue; }
    t = fahre(wo, P, t); const d = zw(22, 75); S.push({ a: t, d, z: () => null }); t += d; wo = nach;
  }

  /* Eine Fahrt: Schritt für Schritt gesteuert, danach in Abschnitte für m.S zerlegt */
  function fahre(a, P, t0) {
    const v0 = E.v * R.gross * (ast ? .85 : 1), A = [], teile = [], sicht = (X, Z) => Math.atan2(X, Z), bild = () => { const p = rund(phi - sicht(X, Z)); return [Math.cos(p) >= 0, Math.asin(Math.sin(p)) * 180 / PI]; };
    let { X, Z } = a, phi = Math.atan2(-(P[0].Z - Z), P[0].X - X), v = a.nass ? v0 * .6 : v0, w = 0, i = 0, n = 0, rast = 0, art = "schwimmt", von = 0, dauer = 0, fest = null, getaucht = 0; const [NA, TA] = I.gang.ab || [], [NU, TU] = I.gang.auf || [], RS = 180 / ((I.gang.rund[1] || 7) - 1), ab = NA * TA * 1.15, auf = NU * TU;
    const wechsel = neu => { teile.push([art, von, n]); art = neu; von = n; }, merken = () => A.push([X, Z, phi, v]);
    /* Folgen gibt es alle 15 Grad (gang.rund[1] Richtungen): So weit dreht sich das Tier vorher noch hin */
    const rasten = () => { const [re, g] = bild(), k = Math.round((g + 90) / RS), s = (k * RS - 90) * PI / 180, soll = (re ? s : PI - s) + sicht(X, Z); return phi + rund(soll - phi); };
    const steuer = (ziel, tempo, hart = 1) => { const soll = klemm(rund(ziel - phi) * 1.4, -E.dreh, E.dreh) * hart; w += (soll - w) * Math.min(1, DT * 2.6); phi += w * DT; v += (tempo - v) * Math.min(1, DT * 1.1); X += Math.cos(phi) * v * DT; Z -= Math.sin(phi) * v * DT; };
    let plan = null; /* wo auf welchem Abschnitt getaucht wird */ if (!ast && NA) { if (E.fischt && r() < E.fischt) plan = { i: Math.floor(r() * Math.max(1, P.length - 1)), mal: 2 + (r() < .4), fisch: 1 }; else if (E.taucht && r() < E.taucht) { let L = 0, q = 0, s = a; P.forEach((p, j) => { const d = weit(s, p); if (d > L && j < P.length - 1) { L = d; q = j; } s = p; }); if (L > lang * 7) plan = { i: q, mal: 1, L }; } }
    if (a.nass) { phi = rasten(); art = "auf"; dauer = auf; }
    const kurs = () => Math.atan2(-(P[i].Z - Z), P[i].X - X), los = u => u / DT;
    for (merken(); n < 2400;) {
      const p = P[i], d = Math.hypot(p.X - X, p.Z - Z), letzter = i === P.length - 1;
      if (art === "schwimmt") {
        if (rast > 0) { rast -= DT; steuer(phi + Math.sin(n * .031) * .12, v0 * .06, .4); }
        else steuer(kurs() + Math.sin(n * DT * .33 + t0) * .07, v0 * (letzter && p.nass ? klemm(d / lang / 2, .5, 1) : 1));
        const vorbei = d < lang * .8 || d < lang * 2.2 && Math.cos(rund(kurs() - phi)) < 0;
        if (vorbei && letzter) { if (!p.nass) break; plan = { i, mal: 1, heim: 1 }; } else if (vorbei) { i++; if (!ast && r() < E.rast && !(plan && plan.fisch && plan.i === i - 1)) rast = zw(4, 13); }
        if (plan && !(rast > 0) && (plan.heim || plan.i <= i - (plan.fisch ? 1 : 0) && (plan.fisch || d < plan.L * .8 && Math.abs(rund(kurs() - phi)) < .25))) { fest = rasten(); wechsel("zielt"); }
      } else if (art === "zielt") { steuer(fest, v0 * .7, 1.2); if (Math.abs(rund(fest - phi)) < .03 || (n - von) * DT > 4) { wechsel("ab"); w = 0; dauer = ab; } }
      else if (art === "ab") { steuer(fest, v0, .3); if ((n - von) * DT >= dauer - 1e-6) { if (plan.heim) break; wechsel("weg"); getaucht++; dauer = plan.fisch ? zw(...E.lang) : zw(...E.lang); } }
      else if (art === "weg") {
        /* Unter Wasser: geradeaus zum Wegpunkt, der fischende Otter kreist an der Stelle */
        if (plan.fisch) { phi += zw(-.5, .8) * DT * 2; const X0 = X, Z0 = Z; X += Math.cos(phi) * v0 * .5 * DT; Z -= Math.sin(phi) * v0 * .5 * DT; if (!R.frei(X, Z)) { X = X0; Z = Z0; phi += 1; } } else steuer(kurs(), v0 * 1.25);
        const da = (n - von) * DT, frei = R.frei(X, Z); if (frei && (da > dauer || !plan.fisch && d < lang * 2.5)) { phi = plan.fisch ? kurs() + zw(-.7, .7) : phi; w = 0; v = v0 * .6; fest = phi = rasten(); wechsel("auf"); dauer = auf; }
      } else if (art === "auf") { v += (v0 * .8 - v) * DT; X += Math.cos(phi) * v * DT; Z -= Math.sin(phi) * v * DT; if ((n - von) * DT >= dauer - 1e-6) { wechsel("schwimmt"); if (plan && !--plan.mal) plan = null; else if (plan) rast = zw(1.5, 5); } }
      n++; merken();
    }
    teile.push([art, von, n]); const k0 = r() * 6;
    /* Lage zur Zeit u seit Beginn der Fahrt */
    const lage = u => { const q = klemm(u / DT, 0, A.length - 1.001), j = Math.floor(q), e = q - j, a = A[j], b = A[j + 1] || a, X = misch(a[0], b[0], e), Z = misch(a[1], b[1], e), v = misch(a[3], b[3], e) / v0, f = a[2] + (b[2] - a[2]) * e, p = f - sicht(X, Z), g = Math.asin(Math.sin(p)) * 180 / PI, k = R.cm(Z), F = klemm(v * 1.1);
      return { x: R.xc + X / Z * R.f, y: R.y(Z), re: Math.cos(p) >= 0, gier: g, richt: [Math.cos(f), -Math.sin(f)], nass: 1, sink: (1 + Math.sin(u * misch(1.3, 1.9, F) + k0)) * .5 * k, fahrt: F < .12 ? 0 : F, ruht: F < .12 ? 1 : 0, a: u, ...(st.fluss ? { cm: k, Y: Z } : {}) }; };
    const NR = I.gang.rund[0] - 1, dreh = g => { const q = klemm((g + 90) / 180) * NR, i = Math.min(NR - 1, Math.floor(q)); return { b: "rund" + i, b2: "rund" + (i + 1), m: q - i }; }, folge = (n, N, q, g) => { const k = klemm(Math.round((g + 90) / RS), 0, I.gang.rund[1] - 1), i = Math.min(N - 1, Math.floor(q)); return { b: `${n}${k}_${i}`, b2: `${n}${k}_${Math.min(N - 1, i + 1)}`, m: i > N - 2 ? 0 : q - i }; };
    for (const [art, x, y] of teile) { const d = (y - x) * DT, a = x * DT; if (d <= 0) continue; S.push({ a: t0 + a, d, z: art === "weg" ? () => null : u => { const z = lage(a + u); if (art === "ab") return { ...z, ...folge("ab", NA, u / d * (NA - 1), z.gier), sink: 0, ring: u, fahrt: 0, ruht: 0 }; if (art === "auf") { const B = folge("auf", NU, u / d * NU, z.gier); if (u > d - .3) { const D = dreh(z.gier); B.b2 = D.m < .5 ? D.b : D.b2; B.m = (u - d + .3) / .3; } return { ...z, ...B, sink: 0, ring: u, ruht: 0, fahrt: z.fahrt * klemm(u - .5) }; } return { ...z, ...dreh(z.gier) }; } }); }
    return t0 + n * DT;
  }
}
return { plane, wasser, WESEN };
})();
