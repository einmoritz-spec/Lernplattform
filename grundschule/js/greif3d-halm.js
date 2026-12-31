/* Kleine Arten mit eigenem Modell am senkrechten Halm (Schilf): seitlich landen, sich mit gespreizten Beinen festhalten, klettern, die Seite wechseln, singen, auffliegen.
   Ablauf und Aufrufe wie in js/vogel3d-halm.js, nur für js/greif3d.js: Der Halm läuft an der Flanke vorbei, der Körper steht schräg, der Kopf bleibt waagerecht.
   Das Bein auf der Halmseite greift oben, das andere ist gestreckt und greift tiefer.
     const L = Greif3dHalm.amHalm(art, saat, { r, neig, von, bis, landen, treu, still, seite, dreh, wind })   alle Längen in Bauplan-cm
     L.weiter(s) → Haltung für B.zeichne · L.tu(name, { d, n }) · L.punkt(y) → Mitte des Halms · L.greif Griffhöhe · L.seite, L.da, L.halm, L.tat wie dort
   Eigene Werte der Art unter vh.halm: { neig Schräge des Körpers, vor, seit Lage der Hüfte zum Halm, oben, unten Griffhöhen unter der Hüfte, sing zusätzliche Schräge beim Singen, blick Kopfdrehung vom Halm weg }
   Zusammen mit vogel3d-halm.js geladen, liefert Vogel3D.amHalm für Arten mit art.greif3d dieses Verhalten im Maß der App. Braucht greif3d.js, greif3d-leben.js. */
(() => {
"use strict";
const { v, q, klemm, mi, auf } = Greif3d, { sin, cos, PI, abs, min, max } = Math, E = 4.9; /* so viele Bauplan-cm hat ein Maß des Baukastens */
class Feder { constructor(w, f, d) { this.w = this.z = w; this.t = 0; this.f = f; this.d = d; } los(dt) { const o = 2 * PI * this.f; this.t += (o * o * (this.z - this.w) - 2 * this.d * o * this.t) * dt; this.w += this.t * dt; return this.w; } }
const EIGEN = { singen: .10, putzen: .12, ruhen: -.10 }, BLEIBT = /^(ruhen|schauen|singen|rufen|putzen|schuetteln|schwanz)$/;
function amHalm(art, saat = 1, wahl = {}) {
  let s = saat * 6151 + 29; const zz = () => (s = s * 16807 % 2147483647) / 2147483647, zw = (a, b) => a + (b - a) * zz();
  const C = Greif3dLeben.werte(art), SK = art.SK, HU = SK.HUEFTE, HA = { neig: .52, vor: 5.0, seit: 6.6, oben: -4.5, unten: -10.5, sing: 0, blick: .25, ...art.vh?.halm }, R = wahl.r ?? .35 / (art.g || 1), FUSS = wahl.fuss ?? 70 * E, NEIG = wahl.neig || [0, 0], VON = wahl.von ?? -5 * E, BIS = wahl.bis ?? 5 * E;
  /* ohne alles, was sonst den Standort ändert oder ein Bein hebt */
  const G0 = Object.fromEntries(Greif3dLeben.leben(art, { saat, ast: true }).taten.map(n => [n, BLEIBT.test(n) ? undefined : 0]).filter(x => x[1] === 0)), L = Greif3dLeben.leben({ ...art, wesen: { ...art.wesen, gewichte: { ...art.wesen?.gewichte, ...G0, ruhen: .5 } } }, { saat, ast: true });
  const schwer = klemm((art.laenge_cm / 13) ** 3, .5, 3), HX = new Feder(0, 1.25 / schwer ** .25, .13), HZ = new Feder(0, 1.25 / schwer ** .25, .13); let T = 0;
  const biege = y => { const k = klemm((y + FUSS) / FUSS, 0, 1.4); return k * k; }, punkt = y => { const b = biege(y); return [HX.w * b + NEIG[0] * y, y, HZ.w * b + NEIG[1] * y]; }, richt = y => v.e(v.p(punkt(y + 2), punkt(y - 2), -1));
  /* seite: wo der Halm liegt (1 rechts), dreh Blickrichtung, h Höhe der Hüfte, g Greifhöhen [rechter Fuß, linker Fuß] */
  let seite = wahl.seite || (zz() < .5 ? 1 : -1), dreh = wahl.dreh ?? 0; const { oben: OBEN, unten: UNTEN } = HA, h0 = 2 * E, griffe = (h, se) => [0, 1].map(i => h + ((i ? -1 : 1) === se ? OBEN : UNTEN));
  let g = griffe(h0, seite), schritt = null, wendung = null, flug = null, plan = [], naechste = zw(2, 4), H = null, fest = !!wahl.still;
  const FH = new Feder(h0, 4.2, .85), FT = new Feder(HA.neig, 4, .75), FY = new Feder(dreh, 3.2, .85), FS = new Feder(seite, 3.6, .95), FW = new Feder(0, 7, .8), FR = new Feder(0, 4, .7);
  const klettere = (d, n = 3) => { plan.push({ art: "klettern", d, n }); };
  function starteSchritt(p) { const rauf = p.d > 0, obenI = seite > 0 ? 0 : 1, i = (p.k || 0) % 2 === 0 === rauf ? obenI : 1 - obenI; schritt = { i, von: g[i], nach: g[i] + p.d, t: 0, d: zw(.15, .21) }; p.k = (p.k || 0) + 1; }
  function los(n, w) {
    if (n === "klettern" && w) klettere(w.d, w.n); else if (n === "klettern") klettere(zw(.9, 1.25) * E, 2 + zz() * 3 | 0); else if (n === "hinunter") klettere(-zw(.8, 1.1) * E, 2 + zz() * 2 | 0);
    else if (n === "wechseln" || n === "auffliegen") plan.push({ art: n }); else if (n === "landen") { plan = []; flug = { t: 0, ph: 0, rein: true }; } else L.tu(BLEIBT.test(n) ? n : "schauen");
  }
  /* Flugbahn: im flachen Bogen seitlich heran, das letzte Stück steil aufgerichtet und gebremst */
  const bahn = (u, a) => { const e = 1 - u, weit = 46 * E * e * (.55 + .45 * e); return [-cos(a) * weit, (-5 * sin(e * PI * .5) * e + 3.2 * sin(PI * min(1, e * 1.6)) * e) * E, sin(a) * weit]; };
  if (wahl.landen) flug = { t: 0, ph: 0, rein: true };
  function weiter(dt0) { const dt = min(.05, dt0); if (!(dt > 0)) return H || rechne(1e-4); const n = max(1, Math.ceil(dt * 240)); for (let i = 0; i < n; i++) H = rechne(dt / n); return H; }
  function rechne(dt) {
    T += dt; const wind = wahl.wind ?? 1; let da = !flug || flug.sitzt; const last = da ? .55 * schwer : 0, zug = q.dreh(q.a(0, 1, 0, FY.w), [-HA.vor * .4, 0, -HA.seit * FS.w]);
    HX.z = zug[0] * last + E * wind * (.25 * sin(T * .9) + .12 * sin(T * 2.3 + 1)); HZ.z = zug[2] * last * .6 + E * wind * .12 * sin(T * 1.1 + 2); HX.los(dt); HZ.los(dt);
    if (da && !flug) {
      if (schritt) { schritt.t += dt / schritt.d; const u = min(1, schritt.t); g[schritt.i] = mi(schritt.von, schritt.nach, auf(0, 1, u)); if (u >= 1) schritt = null; FH.z = (g[0] + g[1]) / 2 - (OBEN + UNTEN) / 2; }
      else if (wendung) { wendung.t += dt / .36; if (wendung.t >= 1) { wendung = null; g = griffe(FH.z, seite); HX.t += 2.2 * E * cos(dreh); } }
      else if (plan.length) { const p = plan[0]; if (p.art === "klettern") { const ziel = FH.z + p.d; if (p.n-- > 0 && ziel < BIS + h0 && ziel > VON + h0 || (p.k || 0) % 2) starteSchritt(p); else plan.shift(); } else if (p.art === "wechseln") { plan.shift(); wendung = { t: 0 }; seite = -seite; dreh += PI * (zz() < .5 ? 1 : -1); FS.z = seite; FY.z = dreh; } else { plan.shift(); flug = { t: 0, ph: 0, raus: true, w: -(dreh + zw(-.3, .3)) }; HX.t -= 5 * E * cos(dreh); } }
      else if (!fest && (naechste -= dt) < 0) { const x = zz(); if (/^(singen|putzen|ruhen)$/.test(L.tat)) naechste = 1; else { los(x < .52 ? (FH.z > h0 + (BIS + VON) / 2 + E ? "hinunter" : "klettern") : x < .72 && !wahl.treu ? "wechseln" : x < .86 ? "hinunter" : "klettern"); naechste = zw(3, 7); } }
    }
    const l = L.weiter(dt), tat = L.tat, h = { ...l };
    /* Anflug und Abflug. frei: hängt nicht am Halm, bremst: steil aufgerichtet, offen: Flügel schlagen */
    let weg = [0, 0, 0], frei = 0, bremst = 0, offen = 0, duck = 0;
    if (flug) { const f = flug; f.t += dt; let u = min(1, f.t / (f.rein ? 1.25 : 1.1)); if (f.w === undefined) f.w = dreh; f.ph += dt * C.schlag * 2 * PI;
      if (f.rein) { const e = auf(0, 1, u) * .35 + u * .65; weg = bahn(min(1, e), f.w); frei = 1 - auf(.93, 1, u); bremst = auf(.60, .86, u); offen = 1;
        if (u >= 1) { HX.t += cos(dreh) * 13 * E * schwer ** .5; HZ.t -= sin(dreh) * 13 * E; FT.t -= 3.2; FH.t -= 5 * E; FR.t += 2.5 * seite; FW.w = 1; FW.z = 0; flug = null; frei = 0; naechste = zw(1.2, 2.5); g = griffe(FH.z, seite); } }
      else { const v0 = auf(.12, 1, u), o = .4 + .6 * v0; duck = 2.4 * auf(0, .10, u) * (1 - auf(.10, .16, u)); weg = [cos(f.w) * 52 * E * v0 * o, (9 * v0 - 1.2 * sin(PI * min(1, v0 * 2.5))) * E, -sin(f.w) * 52 * E * v0 * o]; frei = auf(.12, .20, u); offen = auf(.09, .14, u); f.sitzt = u < .12; if (u >= 1) { f.weg = true; frei = 1; } } }
    for (const x of [FH, FT, FY, FS, FW, FR]) x.los(dt); FT.z = HA.neig + (EIGEN[tat] || 0) + (tat === "singen" ? HA.sing : 0);
    /* Körper an den Halm setzen */
    const y = FH.w, U = richt(y), hop = wendung ? sin(PI * min(1, wendung.t)) : 0, P = punkt(y), se = FS.w, k = flug ? offen : 0, A = k ? Greif3dLeben.flugform(C, { ph: flug.ph, kraft: 1, stark: .6, brems: bremst * .7, T }) : null;
    h.dreh = FY.w + .10 * se + (l.dreh || 0) * .5; h.nick = l.nick * .6 + mi(FT.w, mi(C.nick, .55, bremst), frei); h.roll = l.roll + FR.w - .14 * se * (1 - frei) + .5 * hop * se;
    const vorn = q.dreh(q.a(0, 1, 0, -h.dreh), U); h.nick -= vorn[0] * .8 * (1 - frei); h.roll += vorn[2] * .8 * (1 - frei);
    const rd = q.a(0, 1, 0, h.dreh), lage = q.dreh(rd, [-HA.vor - 1.7 * hop, 0, -HA.seit * (abs(se) < .3 ? .3 : 1) * Math.sign(se || 1) * min(1, .4 + abs(se))]), hu = [P[0] + lage[0] + weg[0], y - duck + weg[1] + 2.4 * hop, P[2] + lage[2] + weg[2]], hv = q.dreh(rd, [HU[0], 0, 0]);
    h.x = hu[0] - hv[0]; h.z = hu[2] - hv[2]; h.y = hu[1] - HU[1]; h.duck = 0; h.bodenlos = true; h.flug = h.schlank = frei; h.schwanz = l.schwanz - .10 * (1 - frei); h.schwanzs = l.schwanzs + FS.t * .02;
    h.hv = mi(l.hv, 1.6, .5); h.hh = mi(l.hh, 0, .5); h.hs = l.hs * .5; if (A) { h.hv = mi(h.hv, A.hv, k); h.hh = mi(h.hh, A.hh, k); h.kd = l.kd * (1 - k); h.kn = mi(l.kn, A.kn, k); h.schnabel = min(l.schnabel, .05); }
    /* Füße: greifen um den Halm oder sind angezogen, vor der Landung vorgestreckt */
    const rk = q.mal(q.mal(rd, q.a(0, 0, 1, h.nick)), q.a(1, 0, 0, h.roll)), griff = griffe(FH.z, seite);
    h.fuss = [0, 1].map(i => { const si = i ? -1 : 1, kn = v.p(hu, q.dreh(rk, [SK.KNIE[0] - HU[0], SK.KNIE[1] - HU[1], SK.KNIE[2] * si])), yy = g[i] + (wendung ? mi(0, griff[i] - g[i], auf(.1, .9, wendung.t)) : 0), M = punkt(yy), u = richt(yy); let n = v.p(kn, M, -1); n = v.e(v.p(n, u, -v.k(n, u)));
      const t = v.x(u, n), hebt = schritt && schritt.i === i ? sin(PI * min(1, schritt.t)) : hop; let p = v.p(M, n, R + .45 + 2 * hebt), griffweit = 1.4, kipp = 0;
      if (frei) { const [a, b] = C.flugfuss, r = [0, 1, 2].map(j => mi(a[j], b[j], bremst)), o = q.dreh(q.mal(rd, q.a(0, 0, 1, h.nick - mi(C.nick, .42, bremst))), [r[0], r[1], r[2] * si]); p = v.mi(p, v.p(hu, o), frei); griffweit = mi(.8, .2, bremst); kipp = mi(2.6, -.55, bremst); }
      const F = [p[0], p[1] - SK.FUSS[1], p[2], h.dreh, griffweit, kipp]; if (frei < .5) F.halm = { m: v.p(M, n, 2 * hebt), u, n, t, r: R, um: v.k(t, q.dreh(rd, [1, 0, 0])) > 0 ? 1 : -1, zu: 1 - .55 * max(hebt, frei) }; return F; });
    /* Flügel und Schwanz */
    if (A) { for (const n of ["fl", "fr", "al", "ar", "hl", "hr", "vl", "vr", "pl", "pr", "last", "faecher", "schwanz"]) h[n] = mi(l[n] || 0, A[n], k); h.fl = klemm(h.fl); h.fr = klemm(h.fr); h.schwanz += (C.flugschwanz || 0) * k; }
    else if (FW.w > .02) { const o = FW.w; for (const n of ["l", "r"]) { h["f" + n] = max(l["f" + n], .7 * klemm(o)); h["a" + n] = max(l["a" + n], .5 * o); h["h" + n] = max(l["h" + n], .45 * o); h["p" + n] = .5 * klemm(1 - o); } h.faecher = klemm(max(l.faecher, .5 * o)); }
    h.kd += HA.blick * FS.w * (1 - frei); /* schaut etwas vom Halm weg, so sieht man das Gesicht */ h.weg = !!(flug && flug.weg); return h;
  }
  return { weiter, tu: los, punkt, get tat() { return flug ? flug.rein ? "landen" : "auffliegen" : schritt || plan.length ? "klettern" : wendung ? "wechseln" : L.tat; }, get da() { return !flug || !!flug.sitzt; }, get fliegt() { return !!flug; }, get weg() { return !!flug?.weg; }, get greif() { return (g[0] + g[1]) / 2; }, get seite() { return seite; }, get halm() { return [HX.w, HZ.w]; }, get stillstand() { return fest; }, set stillstand(x) { fest = !!x; L.stillstand = x; }, get H() { return H; }, taten: ["klettern", "hinunter", "wechseln", "landen", "auffliegen", "singen", "schauen", "putzen", "schuetteln", "ruhen"] };
}
globalThis.Greif3dHalm = { amHalm };
/* in die App: gleiche Aufrufe und Maße wie bei den Vögeln aus dem Baukasten (m Maß der App je Bauplan-cm) */
if (globalThis.Vogel3D?.amHalm && Vogel3D.mass) {
  const bisher = Vogel3D.amHalm; Vogel3D.amHalm = (saat = 1, w = {}) => {
    const a = w.art; if (!a?.greif3d) return bisher(saat, w); const m = a.mcm * (a.g || 1), o = { ...w }; delete o.art; for (const n of ["r", "fuss", "von", "bis"]) if (o[n] !== undefined) o[n] /= m;
    const L = amHalm(a, saat, o); let zeit = 0, H = null; const um = h => h && (H = { ...Vogel3D.mass(h, m), greif3d: 1, zeit });
    return { weiter(dt) { zeit += dt; return um(L.weiter(dt)); }, tu: (n, x) => L.tu(n, x && x.d ? { ...x, d: x.d / m } : x), punkt: y => v.m(L.punkt(y / m), m), r: (w.r ?? .35 * a.mcm), get tat() { return L.tat; }, get da() { return L.da; }, get fliegt() { return L.fliegt; }, get weg() { return L.weg; }, get greif() { return L.greif * m; }, get seite() { return L.seite; }, get halm() { return L.halm.map(x => x * m); }, get stillstand() { return L.stillstand; }, set stillstand(x) { L.stillstand = x; }, get H() { return H || um(L.weiter(1e-3)); }, taten: L.taten };
  };
}
})();
