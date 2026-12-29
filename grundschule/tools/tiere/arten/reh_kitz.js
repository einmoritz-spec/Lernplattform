/* Rehkitz (Capreolus capreolus), etwa 65 cm lang: hochbeinig, kurzer Rumpf und kurze Schnauze, große Ohren und Augen, rotbraun mit weißen Fleckenreihen.
   Entsteht aus den Maßen des Rehs (reh.js, wird davor geladen) durch Maßfaktoren. */
{
  const R0 = TIERE.reh;
  /* sx Länge, sb Höhe über der Bauchlinie, sl Beinlänge, sr Dicke, hr Halsdicke, sk Kopf, mz Schnauzenlänge */
  const m = { sx: .55, sb: .54, sl: .66, sr: .54, hr: .53, sk: .66, mz: .76 };
  const BAUCH = 47, J = R0.gelenke.kopf;
  const X = x => x * m.sx, Y = y => y <= BAUCH ? y * m.sl : BAUCH * m.sl + (y - BAUCH) * m.sb, K0 = [X(J[0]) + .5, Y(J[1]) + .6];
  const SCHNAUZE = 48;   // ab hier (Maß des Rehs) wird die Schnauze gekürzt
  const kp = (x, y) => [K0[0] + ((x > SCHNAUZE ? SCHNAUZE + (x - SCHNAUZE) * m.mz : x) - J[0]) * m.sk, K0[1] + (y - J[1]) * m.sk];
  const G = p => [X(p[0]), Y(p[1])];
  const rumpf = R0.rumpf.map(([x, y, r, b]) => [X(x), Y(y), r * m.sr, b]);
  const hals = R0.hals.map(([x, y, r, b], i) => i === R0.hals.length - 1 ? [K0[0], K0[1] - 2 * m.sk, r * m.sk * .98, b] : [X(x), Y(y), r * m.hr, b]);
  const kette = l => l.map(([x, y, r, b]) => [...kp(x, y), r * m.sk, b]);
  const bein = (B, dick) => ({ ...B, p: B.p.map(([x, y, z, r, b]) => [X(x), Y(y), z * m.sr, r * m.sr * dick, b]), huf: { lang: B.huf.lang * .6, breit: B.huf.breit * .6, hoch: B.huf.hoch * .62, farbe: "#332822" } });
  const plus = R0.plus.map(([kn, x, y, z, rx, ry, rz, k]) => kn === "kopf" ? [kn, ...kp(x, y), z * m.sk, rx * m.sk, ry * m.sk, rz * m.sk, k * m.sk] : [kn, X(x), Y(y), z * m.sr, rx * m.sr, ry * m.sl, rz * m.sr, k * m.sr]);
  /* gewölbte Kinderstirn */
  plus.push(["kopf", ...kp(46.2, 101.4), .9, 4.2 * m.sk, 3.6 * m.sk, 3.4 * m.sk, 2.4 * m.sk]);

  /* ---- Farbe: die des Sommerrehs an der entsprechenden Stelle, dazu die Flecken ---- */
  const farbe = (p) => {
    const x = p.x / m.sx, y = p.y <= BAUCH * m.sl ? p.y / m.sl : BAUCH + (p.y - BAUCH * m.sl) / m.sb, z = p.z / m.sr, { teil, v, w } = p;
    const f = R0.farbe({ ...p, x, y, z }), e = f && f.c ? { ...f } : { c: f };
    if (teil === "kopf" || teil === "kiefer") return e;
    const sp = teil === "schwanz" || (x < -38 && y > 56 && z < 9);
    if (sp) { e.c = M(M("#a8714a", "#c99e74", weich(-42, -48, x)), e.c, .15); e.l = 1; e.heb = .18; return e; }   // Spiegel beim Kitz noch kaum abgesetzt
    e.c = M(e.c, "#7a4a2e", .12);
    if (teil === "hals" || teil === "vorn" || teil === "hinten" && y < 55) return e;
    /* zwei Reihen längs des Rückgrats, darunter lockere Reihen auf Flanke und Keule */
    const zufall = (a, b) => rausch(a * 3.7 + 1, b * 5.3 + 2) - .5;
    let fleck = 0;
    if (v > .6 && z > 1.5) { const q = Math.round(x / 6.2), dx = x - q * 6.2 - zufall(q, 1) * 1.5, dz = z - 4.6 - zufall(q, 2) * 1.2; if (Math.hypot(dx, dz) < 1.4) fleck = 1; }
    if (v <= .72 && y > 57 && y < 73) { const zeile = Math.round((y - 60) / 5.4), q = Math.round((x - zeile * 3.3) / 7), fx = q * 7 + zeile * 3.3 + zufall(q, zeile) * 3, fy = 60 + zeile * 5.4 + zufall(zeile, q) * 2.6; if (rausch(q * 9.1, zeile * 7.7) > .27 && Math.hypot(x - fx, y - fy) < 1.3) fleck = 1; }
    if (fleck) return { c: M("#f2e7d3", "#e2ccaa", w), l: 1 };
    return e;
  };

  const ohr = R0.ohr, H0 = R0.haltungen, s = m.sl, fuss = o => o && (o.frei ? o : { ...o, x: (o.x || 0) * s });
  const haltungen = {};
  for (const [n, h] of Object.entries(H0)) { const o = { ...h }; for (const b of ["vl", "vr", "hl", "hr"]) if (o[b]) o[b] = fuss(o[b]); if (o.y) o.y *= s; haltungen[n] = o; }
  Object.assign(haltungen.aesen, { y: -2, nick: -6, brust: -10, hals: [-91, -30], kopf: 48, vl: { x: 9 }, vr: { x: -5 } });
  Object.assign(haltungen.aesen2, { y: -2, nick: -6, brust: -10, hals: [-87, -32], kopf: 52, vl: { x: 9 }, vr: { x: -5 } });
  Object.assign(haltungen.liegen, { y: -28, hals: [2, 2] });

  tier("reh-kitz", {
    ...R0, name: "Rehkitz", laenge: 65, hoehe: 44, weich: 5 * m.sr, kopfWeich: 2.2 * m.sk, kopfMass: R0.kopfMass * m.sk,
    gelenke: { becken: G(R0.gelenke.becken), lende: G(R0.gelenke.lende), brust: G(R0.gelenke.brust), hals: R0.gelenke.hals.map(G), kopf: K0, kiefer: kp(...R0.gelenke.kiefer) },
    rumpf, hals, kopf: kette(R0.kopf), kiefer: kette(R0.kiefer), vorn: bein(R0.vorn, 1.12), hinten: bein(R0.hinten, 1.06),
    schwanz: { p: R0.schwanz.p.map(([x, y, r]) => [X(x), Y(y), r * m.sr * .8]) }, plus,
    haar: { ...R0.haar, laenge: 1.9 },
    ohr: { ...ohr, ort: [K0[0] + (ohr.ort[0] - J[0]) * m.sk - .2, K0[1] + (ohr.ort[1] - J[1]) * m.sk, ohr.ort[2] * m.sk], laenge: 9.8, breite: 5.4, winkel: 30, aus: 44, haare: 220 },
    auge: { ...R0.auge, ort: kp(48.6, 100), r: 1.35 * m.sk * 1.2, hoch: .86 },
    nase: { ...R0.nase, ort: kp(61.8, 92.2), r: R0.nase.r.map(r => r * m.sk * 1.04) },
    geweih: null, farbe, haltungen,
    gang: { schritt: { schritt: 27, hub: 6 }, trab: { schritt: 40, hub: 9 }, galopp: { schritt: 58, hub: 15, biegen: 5, wippe: 3.5 } },
  });
}
