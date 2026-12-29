/* Baukasten Vögel in 3D, Schritt 1: aus einem Datenblatt den Körper formen und die Federn setzen.
   node form.js <id> [kleid]   schreibt daten/<id>[-kleid].bin      node form.js alle   backt alle Arten samt Kleidern
   Vorlage ist der Zaunkönig: Alle Maße hier sind seine, in cm, Blick +x, oben +y, rechte Seite +z, Boden y = 0.
   Ein Datenblatt verformt diese Vorlage. Farben werden immer am Ort in der Vorlage bestimmt, deshalb passen die Zonen bei jeder Art. */
"use strict";
const fs = require("fs"), path = require("path"); require("../../js/vogel3d.js"); const { horn, stil } = globalThis.Vogel3D;
let saat = 1; const zz = () => { saat = (saat + 0x6D2B79F5) | 0; let t = Math.imul(saat ^ saat >>> 15, 1 | saat); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const auf = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mi = (a, b, t) => a + (b - a) * t, mi3 = (a, b, t) => [mi(a[0], b[0], t), mi(a[1], b[1], t), mi(a[2], b[2], t)];
const plus = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], pkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], laenge = a => Math.hypot(a[0], a[1], a[2]), eins = a => { const l = laenge(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const glocke = (x, b) => Math.exp(-x * x / (b * b));
const rauschen = (() => { const h = (x, y, z) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }; return (p, f) => { const x = p[0] * f, y = p[1] * f, z = p[2] * f, i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), a = auf(0, 1, x - i), b = auf(0, 1, y - j), c = auf(0, 1, z - k); return mi(mi(mi(h(i, j, k), h(i + 1, j, k), a), mi(h(i, j + 1, k), h(i + 1, j + 1, k), a), b), mi(mi(h(i, j, k + 1), h(i + 1, j, k + 1), a), mi(h(i, j + 1, k + 1), h(i + 1, j + 1, k + 1), a), b), c); }; })();
const misch = (a, b) => { if (b === undefined) return a; if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(b)) return b; const o = { ...a }; for (const k in b) o[k] = misch(a[k], b[k]); return o; };

/* ---------- Vorlage: weich verschmolzene Ellipsoide [Mitte, Halbachsen, Neigung in Grad, Weichheit, Teil] ---------- */
const RUMPF = [
  [[-.05, 3.08, 0], [2.30, 1.56, 1.58], 7, .30],     // Rumpf
  [[1.02, 3.55, 0], [1.50, 1.46, 1.50], 20, .5],     // Brust
  [[.62, 4.22, 0], [1.50, 1.12, 1.22], 34, .5],      // Nacken und Schultern
  [[-1.45, 3.42, 0], [.95, .86, .86], -20, .5],      // Bürzel
]; const SCHWANZTEILE = [
  [[-2.12, 3.90, 0], [1.12, .50, .46], -37, .24],    // Schwanzwurzel mit Decken
  [[-1.80, 3.10, 0], [1.0, .62, .60], -38, .4],      // Unterschwanzdecken
]; const KOPF = [
  [[1.46, 5.06, 0], [1.16, .96, .98], 6, .42],       // Kopf
  [[1.50, 5.40, 0], [.82, .54, .84], 0, .25],        // Schädeldach, breit über den Augen
  [[1.72, 4.78, 0], [.80, .72, .84], 0, .3],         // Wangen und Kehle
  [[2.30, 5.48, 0], [.52, .33, .35], -6, .28],       // Stirn zum Schnabel
  [[2.34, 5.20, 0], [.50, .30, .32], 16, .25],       // Kinn
];
const AUGE0 = [1.92, 5.43, .86], HALS0 = [.95, 4.42, 0], SCHW0 = [-1.70, 3.65, 0], MITTE = [0, 3.3, 0];
function backe(id, kleid) {
  const roh = require(path.join(__dirname, "arten", id + ".js")), A = misch(misch(require("./grund.js"), roh), kleid ? (roh.kleider || {})[kleid] : {}); if (kleid && !(roh.kleider || {})[kleid]) throw Error(id + ": Kleid " + kleid + " fehlt");
  saat = 20261229; { /* Das Licht hellt Mitteltöne auf und sättigt. Damit im Bild die Farbe aus dem Datenblatt ankommt, hier gegenrechnen */ const t = A.farbtreue, ton = c => { const l = c[0] * .3 + c[1] * .59 + c[2] * .11; const h = Math.pow(Math.max(4, l) / 255, .24 * t); return c.map(x => mi(x, l, .16 * t) * h); }, geh = o => { for (const k in o) if (Array.isArray(o[k])) { if (o[k].length === 3) o[k] = ton(o[k]); } else if (o[k] && typeof o[k] === "object") geh(o[k]); else if (k === "nach" && o[k]) { const f = o[k]; o[k] = (...a) => { const r = kopie(f(...a) || {}); geh(r); return r; }; } }; const kopie = o => Array.isArray(o) ? o.slice() : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, kopie(v)])) : o; for (const k of ["farben", "muster", "schwinge", "schwanzfedern"]) { A[k] = kopie(A[k]); geh(A[k]); } A.ton = ton; }
  const g = A.gestalt, S = A.schwanz, wg = -S.winkel, w0 = (wg + 5 * auf(36, 46, wg) * auf(68, 54, wg)) * Math.PI / 180;
  /* Der Zaunkönig stelzt den Schwanz, dafür wölbt sich sein Bürzel nach oben. Hängt der Schwanz, sitzt der Ansatz tiefer und der Rücken läuft in einem Zug von der Schulter bis in den Schwanz: glatt = 1, senk = wie steil */
  const glatt = auf(4, 26, wg), senk = auf(.3, .7, w0);
  /* Der Kopf sitzt abgesetzt über den Schultern, dahinter eine flache Kerbe im Nacken. nacken im Datenblatt füllt sie auf, 0 lässt sie frei */ const hoch = glatt * auf(15, 28, g.haltung); /* sonst steht der Rücken fast senkrecht */ g.haltung = mi(g.haltung, Math.min(g.haltung, 12 + (g.haltung - 12) * .45), glatt); g.hals = [g.hals[0] - .06 * hoch + 0.06 * glatt, g.hals[1] + .12 * hoch + 0.16 * glatt]; g.kehle += .75 * hoch;
  /* ---------- Abbildungen: Rumpf gestreckt um seine Mitte, Kopf als Ganzes vergrößert und verschoben ---------- */
  const rum = p => [MITTE[0] + (p[0] - MITTE[0]) * g.rumpf[0], MITTE[1] + (p[1] - MITTE[1]) * g.rumpf[1], p[2] * g.rumpf[2]], rumI = p => [(p[0] - MITTE[0]) / g.rumpf[0] + MITTE[0], (p[1] - MITTE[1]) / g.rumpf[1] + MITTE[1], p[2] / g.rumpf[2]];
  const HALS = rum(HALS0), SCHW = rum(plus(SCHW0, [0, -.45 * senk, 0])), TIEF = .45 * senk * g.rumpf[1], kp = p => [HALS[0] + (p[0] - HALS0[0]) * g.kopf + g.hals[0], HALS[1] + (p[1] - HALS0[1]) * g.kopf + g.hals[1], p[2] * g.kopf], kpI = p => [(p[0] - HALS[0] - g.hals[0]) / g.kopf + HALS0[0], (p[1] - HALS[1] - g.hals[1]) / g.kopf + HALS0[1], p[2] / g.kopf];
  const dreh2 = (p, m, w) => { const c = Math.cos(w), s = Math.sin(w), x = p[0] - m[0], y = p[1] - m[1]; return [m[0] + x * c - y * s, m[1] + x * s + y * c, p[2]]; };
  const TEILE = [...RUMPF.map(([m, r, n, k]) => [rum(m), r.map((x, i) => x * g.rumpf[i]), n, k]), ...SCHWANZTEILE.map(([m, r, n, k], i) => { const f = i ? 1.12 : 1, z = i ? .55 : 1; return [dreh2(plus(rum(m), [0, -TIEF, 0]), SCHW, w0 * z), [r[0] * g.rumpf[0], r[1] * mi(g.rumpf[1], 1, .3) * f ** (Math.abs(w0) > .3 ? 1 : 0), r[2] * g.rumpf[2]], n + w0 * z * 180 / Math.PI, k]; }),
    ...KOPF.map(([m, r, n, k], i) => { m = m.slice(); r = r.slice(); if (i === 1) { m[1] += g.scheitel * .6; r[1] += g.scheitel * .4; } if (i === 3) { m[1] += g.stirn * .5; r[1] += g.stirn * .5; } return [kp(m), r.map(x => x * g.kopf), n, k]; })];
  /* Rücken: füllt die Senke zwischen Schultern und Bürzel */ const RUE = g.ruecken; if (RUE > 0 || glatt) { const R = Math.max(.01, RUE), v = Math.min(1, Math.max(0, R - .4) / .6), a = [[-.62, 3.80 + .10 * R, 0], [2.0, .86 * R, 1.02], 27], b = [[mi(-.62, -.55, senk), mi(3.78, 3.62, senk) + .06 * v - 0.3, 0], [2.35, mi(.98, .92, senk) + .10 * v - .10, 1.06], mi(22, 33, senk) + 3], [m, r] = [0, 1].map(i => mi3(a[i], b[i], glatt)); TEILE.push([rum(m), r.map((x, i) => x * g.rumpf[i]), mi(a[2], b[2], glatt), mi(.55, .85, glatt)]);
    const z = TEILE[3]; z[0][1] -= .22 * RUE * g.rumpf[1] * (1 - glatt); if (glatt) { const q = rum([mi(-1.45, -1.25, senk), mi(3.38, 3.02, senk), 0]); q[1] -= .10; z[0] = mi3(z[0], q, glatt); z[1] = mi3(z[1], [1.25 * g.rumpf[0], mi(.80, .72, senk) * g.rumpf[1], z[1][2]], glatt); z[2] = mi(z[2], mi(6, 34, senk), glatt); z[3] = mi(z[3], .7, glatt); }
    /* Bauch läuft unter dem Schwanz schlank aus */ const u = TEILE[0], us = TEILE[5]; u[0][0] += .10 * senk; u[1][0] *= 1 - .07 * senk; u[2] += 7 * senk; us[0][0] += .12 * senk; us[0][1] += .30 * senk; us[1][0] *= 1 + .12 * senk; us[1][1] *= 1 - .22 * senk; us[2] = mi(us[2], w0 * 180 / Math.PI - 30, senk);
    /* Schultern tief (etwa auf Höhe der Kehle) und kaum mit dem Kopf verschmolzen, sonst sitzt der Vogel bucklig */ const s = TEILE[2]; s[0][0] += 0.1 * glatt; s[0][1] -= 0.5 * glatt * g.rumpf[1]; s[1][1] -= 0.16 * glatt * g.rumpf[1]; s[3] = mi(s[3], 0.3, glatt); for (const i of [6, 7]) TEILE[i][3] = mi(TEILE[i][3], 0.3 * .8, glatt); }
  if (w0 > .3) TEILE.push([dreh2(plus(rum([-1.95, 3.42 + .16 * senk, 0]), [0, -TIEF, 0]), SCHW, w0 * .8), [mi(1.0, 1.15, senk) * g.rumpf[0], mi(.60, .46, senk), .56 * g.rumpf[2]], -34 + w0 * .8 * 180 / Math.PI, .45]);
  if (g.kehle) TEILE.push([mi3(rum([1.85, 4.05, 0]), kp([1.85, 4.55, 0]), .5), [.62 * g.rumpf[0], .80, .78 * g.rumpf[2]].map(x => x * (.6 + .4 * g.kehle)), 0, .5]);
  if (g.nacken) TEILE.push([mi3(rum([.55, 4.6, 0]), kp([.75, 4.9, 0]), .5), [1.05 * g.rumpf[0], .95, .95 * g.rumpf[2]].map(x => x * g.nacken), 50, .5]);
  const SWI = Math.atan2(.62, -1) + w0;
  const VOR = TEILE.map(([m, r, n]) => ({ m, r, c: Math.cos(n * Math.PI / 180), s: Math.sin(n * Math.PI / 180) }));
  const ell = (p, { m, r, c, s }) => { const x = p[0] - m[0], y = p[1] - m[1], z = p[2] - m[2], a = x * c + y * s, b = -x * s + y * c, k0 = Math.hypot(a / r[0], b / r[1], z / r[2]), k1 = Math.hypot(a / (r[0] * r[0]), b / (r[1] * r[1]), z / (r[2] * r[2])); return k1 < 1e-6 ? -Math.min(...r) : k0 * (k0 - 1) / k1; };
  const weich = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
  const kn0 = rum([.52, 2.35, .74]), fe0 = [kn0[0] - .50, kn0[1] - .99 * g.bein, kn0[2] + .06], BEINE = [1, -1].map(s => ({ knie: [kn0[0], kn0[1], kn0[2] * s], ferse: [fe0[0], fe0[1], fe0[2] * s] }));
  const hose = (p, i) => { const { knie: a, ferse: b } = BEINE[i], ab = plus(b, a, -1), t = Math.min(1, Math.max(0, pkt(plus(p, a, -1), ab) / pkt(ab, ab))); return laenge(plus(p, plus(a, ab, t), -1)) - mi(.62 * g.rumpf[1], .115 * g.beindicke, Math.pow(t, .8)); };
  /* Rückenlinie: eine Gerade vom Hinterkopf (Tangente an den Kopf) bis zum Schwanzansatz. Bis zu ihr wird aufgefüllt, darüber abgeschnitten. So gibt es weder Buckel noch Kerbe, egal was das Datenblatt sonst verformt */
  /* Unterseite: vom Bauch läuft es in einer flachen Linie in den Schwanz, sonst hängt darunter ein Wulst */
  const UL = glatt && (() => { const o = [Math.cos(SWI), Math.sin(SWI)], T = [SCHW[0] + o[0] * .95 - o[1] * .30, SCHW[1] + o[1] * .95 + o[0] * .30], { m, r, c, s } = VOR[0], t = -1.75, a = Math.cos(t) * r[0], b = Math.sin(t) * r[1], Q = [m[0] + a * c - b * s, m[1] + a * s + b * c], l = Math.hypot(Q[0] - T[0], Q[1] - T[1]), e = [(Q[0] - T[0]) / l, (Q[1] - T[1]) / l]; return { T, l, e, n: [e[1], -e[0]] }; })();
  const RL = glatt && (() => { const o = [Math.cos(SWI), Math.sin(SWI)], T = [SCHW[0] + o[0] * .75 + o[1] * .30, SCHW[1] + o[1] * .75 - o[0] * .30]; let w = -9, Q; for (const i of [6, 7]) { const { m, r, c, s } = VOR[i]; for (let t = 0; t < 6.283; t += .02) { const a = Math.cos(t) * r[0], b = Math.sin(t) * r[1], q = [m[0] + a * c - b * s, m[1] + a * s + b * c], v = Math.atan2(q[1] - T[1], q[0] - T[0]); if (v > w) { w = v; Q = q; } } }
    const l = Math.hypot(Q[0] - T[0], Q[1] - T[1]), e = [(Q[0] - T[0]) / l, (Q[1] - T[1]) / l], n = [-e[1], e[0]]; return { T, l, e, n, r0: .52 * g.rumpf[2], r1: .80 * g.kopf }; })();
  const rumpf = p => { let d = 9; for (let i = 0; i < VOR.length; i++) d = weich(d, ell(p, VOR[i]), TEILE[i][3] * 1.6); if (!RL) return d; { const x = p[0] - UL.T[0], y = p[1] - UL.T[1], a = (x * UL.e[0] + y * UL.e[1]) / UL.l, h = x * UL.n[0] + y * UL.n[1], t = Math.min(1, Math.max(0, a)), u = h - .26 * 4 * t * (1 - t) - (1 - glatt) * 1.5 + p[2] * p[2] * .22; if (a < 1.02) d = mi(-weich(-d, -u, .35), d, auf(.8, 1.02, a)); }
    const x = p[0] - RL.T[0], y = p[1] - RL.T[1], a = (x * RL.e[0] + y * RL.e[1]) / RL.l, h = x * RL.n[0] + y * RL.n[1], t = Math.min(.94, Math.max(.06, a)), r = mi(RL.r0, RL.r1, t) + .30 * Math.sin(Math.PI * t), b = g.woelbung * 4 * t * (1 - t);
    const rohr = Math.hypot((a - t) * RL.l, h + r - b, p[2]) - r, deckel = h - b - .02 + p[2] * p[2] / (2.6 * r) - (1 - glatt) * 1.5; d = weich(d, rohr + (1 - glatt) * 1.5, .5); return a > -.05 ? -weich(-d, -deckel, .22) : mi(d, -weich(-d, -deckel, .22), auf(-.25, -.05, a)); };
  const AUGE = kp([AUGE0[0] + A.auge.x, AUGE0[1] + A.auge.y, AUGE0[2]]), AR = A.auge.r * g.kopf;
  const koerper = p => { let d = rumpf(p); const e = Math.hypot(p[0] - AUGE[0], p[1] - AUGE[1], Math.abs(p[2]) - AUGE[2]) / AR; d += .05 * AR * Math.exp(-e * e * 14); return Math.min(weich(d, hose(p, 0), .35), weich(d, hose(p, 1), .35)); };
  const steil = (p, f = koerper) => { const e = .004; return eins([f([p[0] + e, p[1], p[2]]) - f([p[0] - e, p[1], p[2]]), f([p[0], p[1] + e, p[2]]) - f([p[0], p[1] - e, p[2]]), f([p[0], p[1], p[2] + e]) - f([p[0], p[1], p[2] - e])]); };
  /* ---------- Knochen: 0 nur Rumpf, 1 Kopf, 2 Schwanz, 3 rechtes Bein, 4 linkes Bein ---------- */
  const SW = SWI, SCHWANZR = [Math.cos(SW), Math.sin(SW), 0], SCHWANZ0 = plus(SCHW, [-.05, -.03, 0]);
  const vorlage = p => { const b = rumI(p), k = kpI(p); b[1] += .45 * senk * auf(-.3, -1.6, b[0]); /* der Bürzel sitzt tiefer als in der Vorlage */ const t = auf(-.30, 1.36, (b[0] - .62) * .55 + (b[1] - 4.12) * .835), q = mi3(b, k, auf(.25, .9, t)); /* Schwanzwurzel zurückdrehen */ const s = auf(-.25, .75, pkt(plus(p, SCHWANZ0, -1), SCHWANZR)); return { q: s > 0 ? mi3(q, dreh2(q, SCHW0, -w0), s) : q, k: t, s }; };
  const knochen = (p, V) => { const d = rumpf(p); for (let i = 0; i < 2; i++) { const h = hose(p, i); if (h < .06 && d > .02) { const { knie: a, ferse: b } = BEINE[i], ab = plus(b, a, -1), t = pkt(plus(p, a, -1), ab) / pkt(ab, ab); return [3 + i, auf(.25, .8, t)]; } } return V.s > .002 ? [2, V.s] : V.k > .002 ? [1, V.k] : [0, 0]; };
  /* ---------- Farbzonen, alles am Ort in der Vorlage (q). Gibt Farbe und Muster einer Feder ---------- */
  const F0 = A.farben, fa = (...n) => { for (const x of n) if (F0[x]) return F0[x]; return [120, 100, 80]; };
  function zonen(q, n, bein) {
    const [x, y] = q, z = Math.abs(q[2]), dx = x - AUGE0[0] , dy = y - AUGE0[1], Z = {}; const kopf = auf(4.35, 4.95, y + (x - 1.2) * .25);
    const unten = Math.max(auf(.28, -.30, n[1] + (x - 1.1) * -.16 - (kopf > .5 ? .1 : 0)) * auf(-1.6, .4, x), auf(3.75, 3.2, y - .10 * x) * auf(-2.6, -1.9, x), auf(.10, .60, n[0]) * auf(.2, .9, x), bein ? 1 : 0), oben = 1 - unten;
    Z.ruecken = 1; Z.schulter = auf(.05, .7, z) * auf(-1.2, -.2, x) * auf(1.6, .8, x) * oben * auf(5.0, 4.6, y); Z.buerzel = auf(-.75, -1.25, x) * oben; Z.oberschwanz = auf(-1.75, -2.15, x) * oben;
    Z.bauch = unten; Z.flanke = unten * auf(.75, 1.15, z) * auf(2.0, 1.2, x) * auf(4.1, 3.6, y); Z.brust = unten * auf(.75, 1.45, x + (y - 3.2) * .35) * auf(1.75, 2.45, y); Z.steiss = auf(-1.0, -1.75, x) * auf(3.45, 3.0, y + (x + 1.7) * .62);
    Z.nacken = auf(4.15, 4.75, y) * auf(-.5, .2, x) * auf(-.85, -1.25, dx + .25 * dy) * auf(1.15, .75, z); Z.halsseite = auf(4.05, 4.45, y) * auf(5.05, 4.75, y) * auf(.5, .9, z) * auf(.2, .7, x) * auf(2.1, 1.7, x);
    Z.kehle = auf(4.25, 4.65, y) * auf(5.12, 4.98, y - (x - 1.9) * .22) * auf(1.35, 1.85, x) * auf(1.02, .72, z);
    /* Kopf: dx, dy vom Auge aus */
    Z.kopf = kopf; Z.scheitel = auf(.24, .42, dy - .10 * Math.max(0, -dx)) * auf(-1.75, -1.1, dx); Z.stirn = auf(.42, .62, dx) * auf(.12, .24, dy);
    const linie = dy - (.27 + .02 * dx - .17 * auf(-.2, -1.35, dx) * .9 - .03 * auf(.2, .7, dx)); Z.ueberauge = Math.exp(-Math.pow(linie / .105, 4)) * auf(-1.45, -1.0, dx) * auf(.85, .6, dx) * auf(.2, .4, z);
    Z.ohr = Math.exp(-Math.pow(Math.hypot((dx + .52) / .56, (dy + .27) / .33), 4)); Z.wange = Math.exp(-Math.pow(Math.hypot((dx - .08) / .55, (dy + .42) / .30), 4));
    Z.augenstrich = Math.exp(-Math.pow((dy + .02 + .06 * auf(0, -1.2, dx)) / .10, 2)) * auf(-1.05, -.55, dx) * auf(.05, -.10, dx); Z.zuegel = Math.exp(-Math.pow((dy + .03 - .02 * dx) / .14, 4)) * auf(.05, .15, dx) * auf(1.1, .95, dx);
    { const t = (dx - .62) / -.75, b = dy - mi(-.24, -.80, t); Z.bart = Math.exp(-Math.pow(b / .085, 4)) * auf(-.15, .05, t) * auf(1.15, .9, t); }
    Z.kinn = auf(4.55, 4.85, y) * auf(-.20, -.32, dy) * auf(.45, .65, dx) * auf(.42, .3, z); Z.ring = auf(.31, .23, Math.hypot(dx, dy, z - AUGE0[2] - .06));
    if (bein) Z.hose = 1; return { Z, x, y, z, dx, dy, unten, oben };
  }
  const FOLGE = ["ruecken", "schulter", "buerzel", "oberschwanz", "bauch", "brust", "flanke", "steiss", "hose", "halsseite", "kopf", "kehle", "wange", "ohr", "nacken", "scheitel", "stirn", "zuegel", "augenstrich", "ueberauge", "bart", "kinn", "ring"];
  function gefieder(p, n, V, bein) {
    const q = V.q, o = zonen(q, n, bein), { Z } = o; let f = fa("ruecken"), m = { art: 0, farbe: [30, 22, 18], staerke: 0, saum: 0 }, sch = A.schiller && (A.schiller.ueberall ?? A.schiller.staerke) || 0, fleck = 0, freq = 2.4;
    for (const k of FOLGE) { const w = Z[k]; if (!(w > .01)) continue; if (F0[k]) f = mi3(f, F0[k], w); const mu = A.muster[k]; if (mu !== undefined && w > .5 && (k !== "brust" || q[1] < 4.55)) { m = mu ? { ...m, ...mu, staerke: (mu.staerke ?? .8) } : { ...m, staerke: 0 }; if (mu && mu.freq) freq = mu.freq; if (mu && mu.fleck !== undefined) fleck = mu.fleck; } if (A.schiller && A.schiller[k] !== undefined) sch = mi(sch, A.schiller[k], w); }
    const h = { ...o, q, n, f, m, schiller: sch, fleck, freq, misch(c, w) { this.f = mi3(this.f, A.ton(c), Math.min(1, Math.max(0, w))); }, auf, glocke, zufall: zz(), rauschen: (fr, v = 0) => rauschen(plus(q, [v, 0, 0]), fr) }; if (A.extra) A.extra(h);
    const r1 = rauschen(q, 2.3) - .5, r2 = zz() - .5, s = (1 + r1 * .16 * A.unruhe + r2 * .10 * A.unruhe); f = h.f.map((c, i) => Math.max(16, Math.min(255, c * s * (1 + (i - 1) * r2 * .05)))); return { f, m: h.m, fleck: h.fleck, freq: h.freq, schiller: h.schiller };
  }
  const haube = q => { const dx = q[0] - AUGE0[0], dy = q[1] - AUGE0[1]; return g.haube ? auf(.40, .56, dy) * auf(-1.25, -.7, dx) * auf(.45, .05, dx) * auf(.50, .25, Math.abs(q[2])) : 0; };
  const groesse = (p, V) => { const q = V.q, b = Math.hypot(q[0] - 2.85, q[1] - 5.46, q[2]), e = Math.hypot(q[0] - AUGE0[0] - A.auge.x, q[1] - AUGE0[1] - A.auge.y, Math.abs(q[2]) - AUGE0[2] - .06); let l = mi(.12, .36, auf(.05, 1.6, b)); l = mi(l, .92, auf(1.5, 3.1, b)); l *= mi(.42, 1, auf(.17, .55, e)); const h = Math.min(hose(p, 0), hose(p, 1)); if (h < .05) l = Math.min(l, .42); return l * A.feder * mi(1, 1.15, V.s) * mi(1, g.kopf, V.k); };
  const strichR = (p, n, V) => { const q = V.q, sn = plus(q, [2.95, 5.46, 0], -1), b = laenge(sn); let d = mi3(eins(sn), eins([-1, -.30, 0]), auf(.9, 3.3, b) * .92); if (q[1] < 3.2) d = plus(d, [0, -.28, 0]); d = mi3(d, SCHWANZR, auf(0, 1, V.s)); for (let i = 0; i < 2; i++) if (hose(p, i) < .06 && rumpf(p) > .02) d = plus(eins(plus(BEINE[i].ferse, BEINE[i].knie, -1)), [-.15, 0, 0]);
    const k9 = kpI(p); if (g.borsten && k9[0] > 2.15 && k9[1] > 5.36) d = mi3(d, [1, -.12, d[2] * .4], g.borsten * auf(2.15, 2.4, k9[0])); const e = plus(p, [AUGE[0], AUGE[1], Math.sign(p[2]) * AUGE[2]], -1), el = laenge(e) / AR; d = plus(eins(d), eins(e), .8 * auf(.5, .2, el)); d = eins(d); const k = pkt(d, n); d = eins(plus(d, n, -k)); d.stumpf = k; return d; };
  const schatten = (p, n) => { let s = 0, gg = 0; for (let i = 0; i < 22; i++) { const c = 1 - 2 * (i + .5) / 22, a = i * 2.39996, r = Math.sqrt(1 - c * c), d = [r * Math.cos(a), c, r * Math.sin(a)], w = pkt(d, n); if (w < .05) continue; gg += w; let t = .12, frei = 1; for (let k = 0; k < 10 && t < 3; k++) { const e = koerper(plus(p, d, t)); frei = Math.min(frei, 5 * e / t); if (e < .005) { frei = 0; break; } t += Math.max(.08, e); } s += w * Math.max(0, frei); } return s / gg; };
  /* ---------- Haut als Netz (Surface Nets) ---------- */
  const kiste = [[9, -9], [9, -9], [9, -9]]; for (const [m, r] of TEILE) { const R = Math.max(r[0], r[1]) + .1; [[m[0], R], [m[1], R], [0, r[2] + .1]].forEach(([c, k], i) => { kiste[i][0] = Math.min(kiste[i][0], c - k); kiste[i][1] = Math.max(kiste[i][1], c + k); }); } kiste[1][0] = Math.min(kiste[1][0], fe0[1] - .2);
  function netz(f, h) {
    const O = kiste.map(k => k[0] - h), N = kiste.map(k => Math.ceil((k[1] - k[0]) / h) + 2), I = (i, j, k) => (k * (N[1] + 1) + j) * (N[0] + 1) + i, W = new Float32Array((N[0] + 1) * (N[1] + 1) * (N[2] + 1));
    for (let k = 0; k <= N[2]; k++) for (let j = 0; j <= N[1]; j++) for (let i = 0; i <= N[0]; i++) W[I(i, j, k)] = f([O[0] + i * h, O[1] + j * h, O[2] + k * h]);
    const V = [], Z = new Map(), D = [];
    for (let k = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) for (let i = 0; i < N[0]; i++) { let s = [0, 0, 0], c = 0; const w = (a, b, d) => W[I(i + a, j + b, k + d)]; for (let a = 0; a < 8; a++) for (const x of [1, 2, 4]) if (!(a & x)) { const b = a | x, p = [a & 1, a >> 1 & 1, a >> 2], q = [b & 1, b >> 1 & 1, b >> 2], u = w(...p), v = w(...q); if (u < 0 !== v < 0) { const t = u / (u - v); s = s.map((y, m) => y + p[m] + (q[m] - p[m]) * t); c++; } } if (c) { Z.set(I(i, j, k), V.length); V.push([0, 1, 2].map(m => O[m] + ([i, j, k][m] + s[m] / c) * h)); } }
    for (let k = 1; k < N[2]; k++) for (let j = 1; j < N[1]; j++) for (let i = 1; i < N[0]; i++) { const a = W[I(i, j, k)] < 0; const q = (A, B, C, E, um) => { const l = [A, B, C, E].map(x => Z.get(x)); if (l.some(x => x === undefined)) return; um ? D.push(l[0], l[1], l[2], l[0], l[2], l[3]) : D.push(l[0], l[2], l[1], l[0], l[3], l[2]); };
      if (a !== W[I(i + 1, j, k)] < 0) q(I(i, j - 1, k - 1), I(i, j, k - 1), I(i, j, k), I(i, j - 1, k), a); if (a !== W[I(i, j + 1, k)] < 0) q(I(i - 1, j, k - 1), I(i - 1, j, k), I(i, j, k), I(i, j, k - 1), a); if (a !== W[I(i, j, k + 1)] < 0) q(I(i - 1, j - 1, k), I(i, j - 1, k), I(i, j, k), I(i - 1, j, k), a); }
    return { V, D };
  }
  /* ---------- Auge an die Haut legen ---------- */
  { let z = 2 * g.kopf; while (z > 0 && rumpf([AUGE[0], AUGE[1], z]) > 0) z -= .001; AUGE[2] = z; }
  const an = steil(AUGE, rumpf), blick = eins([an[0] * .9, an[1] * .92, an[2]]), KR = .27 * AR, mitte = plus(AUGE, blick, .080 * AR - KR);
  const haut = netz(p => koerper(p) + .075, .155), { V, D } = netz(koerper, .10);
  /* ---------- Federn mit Mindestabstand auf die Haut setzen ---------- */
  const fl = []; let sum = 0; for (let i = 0; i < D.length; i += 3) { const [a, b, c] = [V[D[i]], V[D[i + 1]], V[D[i + 2]]]; sum += laenge(kreuz(plus(b, a, -1), plus(c, a, -1))) / 2; fl.push(sum); }
  const G = new Map(), zell = .24, F = [], key = (x, y, z) => x * 73856093 ^ y * 19349663 ^ z * 83492791, H = A.schnabel;
  for (let v = 0; v < 230000; v++) {
    const r = zz() * sum; let lo = 0, hi = fl.length - 1; while (lo < hi) { const m = lo + hi >> 1; fl[m] < r ? lo = m + 1 : hi = m; }
    let s = zz(), t = zz(); if (s + t > 1) { s = 1 - s; t = 1 - t; } const [a, b, c] = [0, 1, 2].map(i => V[D[lo * 3 + i]]); let p = [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * s + (c[i] - a[i]) * t); p = plus(p, steil(p), -koerper(p));
    if (Math.hypot(p[0] - AUGE[0], p[1] - AUGE[1], Math.abs(p[2]) - AUGE[2]) < .170 * AR) continue; const Vo = vorlage(p), k0 = kpI(p); const kahl = A.kahl && Math.hypot(k0[0] - 2.72, k0[1] - 5.44, k0[2]) < A.kahl.r; if (kahl) continue; if (k0[0] > 2.64 + g.borsten * .42) { const s = horn(k0[0], H); const k = Math.pow(Math.max(0, 1 - (k0[2] / s.b) ** 2), s.q / 2) * .9; if (Math.abs(k0[2]) < s.b && k0[1] < s.y + s.o * k + .012 && k0[1] > s.y - s.u * k * .75) continue; }
    const st = Vo.s > .5 ? strichR(p, steil(p), Vo).stumpf : 0; if (st > (w0 > .3 ? .62 : .52)) continue; const L = groesse(p, Vo) * mi(1, .5, auf(.30, .55, st)), ab = (.028 + L * .066) * mi(1.12, A.sparen, auf(.16, .5, L)), c0 = p.map(x => Math.floor(x / zell)); let ok = true;
    for (let x = -1; ok && x <= 1; x++) for (let y = -1; ok && y <= 1; y++) for (let z = -1; ok && z <= 1; z++) { const l = G.get(key(c0[0] + x, c0[1] + y, c0[2] + z)); if (l) for (const q of l) if ((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2 < ab * ab) { ok = false; break; } }
    if (!ok) continue; const k = key(...c0); (G.get(k) || G.set(k, []).get(k)).push(p); F.push([p, L, Vo]);
  }
  for (let i = F.length - 1; i > 0; i--) { const j = Math.floor(zz() * (i + 1));[F[i], F[j]] = [F[j], F[i]]; }
  /* ---------- Schreiben: Länge des Kopfs, JSON-Kopf, Federn (36 Byte), Haut (16 Byte), Dreiecke ---------- */
  const orte = [...F.map(x => x[0]), ...haut.V], MASS = Math.max(...orte.flat().map(Math.abs)) * 1.01;
  const federn = stil(A), ko = { id, kleid: kleid || "", name: A.name, laenge_cm: A.laenge_cm, nF: F.length, nV: haut.V.length, nD: haut.D.length, mass: MASS, auge: { m: mitte, n: blick, r: KR, iris: A.auge.iris, ring: A.auge.ring, lid: A.auge.lid || null, um: F0.ring || F0.wange || F0.kopf || F0.ruecken }, schillern: A.schiller && A.schiller.farben ? { ...A.schiller, a: A.schiller.farben[0], b: A.schiller.farben[1] } : A.schiller, HALS, SCHW, KNIE: BEINE[0].knie, FERSE: BEINE[0].ferse, HUEFTE: rum([-.15, 2.60, 0]), RUMPF: g.rumpf, senk, bein: g.bein, beindicke: g.beindicke, beine: { kralle: g.kralle, zehe: g.zehe, befiedert: A.beinfedern || null }, haltung: g.haltung * Math.PI / 180, kopf: g.kopf, hals: g.hals, schwanz: { ...S, w: w0 }, fluegel: A.fluegel, schnabel: H, beinfarbe: A.beinfarbe, krallen: A.krallen, wesen: A.wesen, koerper: [...TEILE.slice(0, 5), RUE > 0 || glatt ? TEILE[SCHWANZTEILE.length + RUMPF.length + KOPF.length] : TEILE[0]].map(([m, r, n, k]) => [m, r, n * Math.PI / 180, k * 1.6]), federn };
  let kt = Buffer.from(JSON.stringify(ko, (k, v) => typeof v === "number" ? Math.round(v * 1e4) / 1e4 : v)); while (kt.length % 4) kt = Buffer.concat([kt, Buffer.from(" ")]);
  const B = 36, buf = Buffer.alloc(4 + kt.length + F.length * B + haut.V.length * 16 + haut.D.length * 2); buf.writeUInt32LE(kt.length, 0); kt.copy(buf, 4); let o0 = 4 + kt.length;
  const s8 = x => Math.max(-127, Math.min(127, Math.round(x * 127))), u8 = x => Math.max(0, Math.min(255, Math.round(x))), s16 = x => Math.max(-32767, Math.min(32767, Math.round(x / MASS * 32767)));
  const ART = { baender: 0, strich: 1, tropfen: 2, saum: 3 };
  const GT = []; F.forEach(([p, L, Vo], i) => { const o = o0 + i * B, n = steil(p), hb = haube(Vo.q); let d = strichR(p, n, Vo); const q = kreuz(n, d), w = (zz() - .5) * .34; d = eins(plus(d, q, w)); const [kn, ge] = knochen(p, Vo), bein = kn > 2, sicht = plus(p, d, Math.min(.35, L * .5)), Vs = vorlage(sicht), gf = gefieder(sicht, steil(sicht), bein ? Vo : Vs, bein), ao = schatten(p, n); let l = L; if (gf.m.art === "tropfen" || gf.m.art === "strich") { const a = gf.m.abstand ?? (gf.m.art === "strich" ? .20 : .34); if (gf.m.staerke > .02 && !GT.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < a)) { GT.push(p); p = plus(p, n, .035); l = L * 1.12 * (gf.m.gross || 1); } else gf.m.staerke = 0; }
    const ende = plus(p, d, L * .8); let faellt = Math.min(.9, Math.max(-.3, koerper(ende) / L)); if (hb > 0) { const sp = g.haubespitz, hin = auf(.35, -.95, Vo.q[0] - AUGE0[0]); l = mi(L, L + g.haube * (.6 + .4 * zz()) * mi(1, .12 + 1.25 * hin, sp), hb); d = eins(plus(d, [-.35, .9 * mi(1, .35 + .75 * hin, sp), -Vo.q[2] * 1.6 * sp], hb * g.haubeauf)); faellt = -.12 * hb * (1 - sp) - .02 * sp; }
    const Q = Vo.q, wb = laenge(plus(Q, [2.75, 5.42, 0], -1)) * 3.9 + rauschen(Q, 1.7) * 1.3 + rauschen(Q, 4.5) * 1.1 + zz() * .36, phase = wb * gf.freq / 2.4 % 1, kehle = auf(4.95, 4.3, Q[1]) * auf(1.3, 2.1, Q[0]) * auf(3.3, 4.1, Q[1]), kinn = auf(2.0, 2.5, Q[0]) * auf(5.22, 5.02, Q[1]);
    buf.writeInt16LE(s16(p[0]), o); buf.writeInt16LE(s16(p[1]), o + 2); buf.writeInt16LE(s16(p[2]), o + 4); buf.writeInt16LE(s16(l), o + 6); [...n.map(s8), s8(faellt)].forEach((x, k) => buf.writeInt8(x, o + 8 + k)); [...d.map(s8), s8(zz() * 2 - 1)].forEach((x, k) => buf.writeInt8(x, o + 12 + k));
    [...gf.f, gf.m.staerke * 255, kn, ge * 255, ao * 255, zz() * 255, phase * 255, gf.fleck * 255, kehle * 255, kinn * 255, ...gf.m.farbe, (ART[gf.m.art] ?? 0) * 60, gf.schiller * 255, l / Math.max(.05, L) * 40, 0, 0].map(u8).forEach((x, k) => buf.writeUInt8(x, o + 16 + k)); });
  let o = o0 + F.length * B; for (const p of haut.V) { const n = steil(p), Vo = vorlage(p), [kn, ge] = knochen(p, Vo), gf = gefieder(p, n, Vo, kn > 2), kq = kpI(p); if (A.kahl && Math.hypot(kq[0] - 2.72, kq[1] - 5.44, kq[2]) < A.kahl.r + .08) gf.f = A.kahl.c;[...p].forEach((x, k) => buf.writeInt16LE(s16(x), o + k * 2)); buf.writeUInt8(kn, o + 6); buf.writeUInt8(u8(ge * 255), o + 7); n.map(s8).forEach((x, k) => buf.writeInt8(x, o + 8 + k)); gf.f.map(u8).forEach((x, k) => buf.writeUInt8(x, o + 12 + k)); buf.writeUInt8(u8(schatten(p, n) * 255), o + 15); o += 16; }
  for (const x of haut.D) { buf.writeUInt16LE(x, o); o += 2; }
  const ziel = path.join(__dirname, "daten", id + (kleid ? "-" + kleid : "") + ".bin"); fs.mkdirSync(path.dirname(ziel), { recursive: true }); schreibe(ziel, buf); liste(); console.log(id, kleid || "", "Federn", F.length, "Haut", haut.V.length, "KB", Math.round(buf.length / 1024));
}
/* Auswahl für die Vorschau: alles, was gebacken ist */
function liste() { const o = path.join(__dirname, "daten"), l = fs.readdirSync(o).filter(x => x.endsWith(".bin")).map(x => { const b = fs.readFileSync(path.join(o, x)), k = JSON.parse(b.subarray(4, 4 + b.readUInt32LE(0))); return [x.slice(0, -4), k.name + (k.kleid ? " (" + ({ w: "Weibchen", winter: "Winter", schlicht: "Schlichtkleid", pracht: "Prachtkleid" }[k.kleid] || k.kleid) + ")" : "")]; }).sort((a, b) => a[1].localeCompare(b[1], "de")); schreibe(path.join(o, "arten.json"), JSON.stringify(l)); }
/* erst daneben, dann umbenennen: mehrere Arten backen zugleich, keine darf halbe Dateien lesen */
function schreibe(z, b) { const t = z + "." + process.pid + ".neu"; fs.writeFileSync(t, b); fs.renameSync(t, z); }
module.exports = { backe };
if (require.main === module) { const [, , id, kleid] = process.argv; if (id === "alle") for (const f of fs.readdirSync(path.join(__dirname, "arten")).filter(f => f.endsWith(".js"))) { const n = f.slice(0, -3), a = require("./arten/" + f); backe(n); for (const k in a.kleider || {}) backe(n, k); } else backe(id, kleid); }
