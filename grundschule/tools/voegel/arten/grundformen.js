/* Werkzeuge für abgeleitete Arten: Größe ändern, Zeichnung aus Zonen, Schwingen aus einer Tabelle, dazu die Zusätze zum Motor, die sonst jede Datei einzeln mitbringt */
/* Steuerfedern bei steil hängendem Schwanz, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube, Schmuckfedern) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
/* Glanzpunkt auf dem Auge */
Vogel.glanzpunkt ??= (v, gr = .33) => { const E = v.ges.P.filter(p => p.e === 7), er = v.a.auge.r * v.kopf.r; for (const e of [E[0], E[E.length / 2]]) { const c = V.sub(e.p, V.mul(e.n, er)), g = V.norm(V.add(V.mul(e.n, .8), [-.30, .56, 0])), qx = V.norm(V.cross([0, 1, 0], g)), qy = V.cross(g, qx), i0 = v.n, p = n => v.punkt(V.add(c, V.mul(n, er * 1.03)), n, 0, 0, F("#ffffff"), {}, KN - .001, 7); p(g); for (let j = 0; j <= 14; j++) { const w = j / 7 * Math.PI; p(V.norm(V.add(g, V.add(V.mul(qx, Math.cos(w) * gr), V.mul(qy, Math.sin(w) * gr))))); if (j) v.I.push(i0, i0 + j, i0 + j + 1); } } };

/* Ganze Art im Maßstab m, auch mit lückenhaften Haltungen, Wasserlinie und eigenen Bildern */
function skaliert(a, m) {
  const z = v => Array.isArray(v) ? v.map(z) : typeof v === "number" ? v * m : v, teil = (o, N) => { if (!o) return o; const r = { ...o }; for (const k of N) if (r[k] !== undefined) r[k] = z(r[k]); return r; };
  const kette = K => K.map(p => p && p.length ? [p[0] * m, p[1] * m, ...(p[2] === undefined ? [] : [p[2] * m]), ...(p[3] === undefined ? [] : [p[3]])] : p), H = {};
  for (const [n, h] of Object.entries(a.haltungen)) H[n] = h.kette ? { ...h, kette: kette(h.kette) } : h;
  const r = { ...a, kette: kette(a.kette), plus: a.plus && a.plus.map(p => [...p.slice(0, 7).map(v => v * m), ...p.slice(7)]), schnabel: { ...a.schnabel, laenge: a.schnabel.laenge * m, form: a.schnabel.form.map(q => [q[0], ...q.slice(1).map(v => v * m)]) }, bein: teil(a.bein, ["ort", "lauf", "dicke", "zehe", "hose", "hoseFeder", "fuss"]), feder: teil(a.feder, ["kopf", "rumpf"]),
    fluegel: teil(a.fluegel, ["schulter", "spitze", "hoehe", "dicke"]), offen: teil(a.offen, ["ort", "arm", "hand", "hs", "breite", "tiefe"]), schwanz: teil(a.schwanz, ["ort", "laengen", "breite", "weite"]), haltungen: H };
  if (a.linie !== undefined) r.linie = a.linie * m; if (a.laenge) r.laenge = a.laenge * m; return r;
}
/* Abgeleitete Art: Vorlage im Maßstab m, darüber Eigenes (bis in die zweite Ebene) */
const nach = (vorlage, m, eigen) => abart(skaliert(vorlage, m), eigen);
/* Kleid aus Zonen, die erste passende gilt: [bedingung(p), farbe1, farbe2, extra]. extra darf Funktion sein */
const zonen = (Z, ab = .6, grund = { b: .34 }) => function (p) { return Vogel.fein(this, p, q => { for (const [t, a, b, x] of Z) if (t(q)) return { c: b ? M(a, b, q.w) : a, ...grund, ...(typeof x === "function" ? x(q) : x) }; return { c: "#888888" }; }, ab); };
const immer = () => true;
/* Striche und Felder am Kopf, breit in Kopfhalbmessern */
const strich = (P, b) => p => linie(P, p.kx, p.ky, b) > .5, feld = P => p => flaeche(P, p.kx, p.ky, .04) > .5, fleck = (cx, cy, rx, ry) => p => oval(cx, cy, rx, ry, p.kx, p.ky, .05) > .5;
/* Schwingen aus Tabellen: Farbe, [Farbe, Farbe, extra], fertiges Objekt oder Funktion (i, n). x gilt für alles Übrige */
const schwingen = (o, u = {}) => (g, i, n, seite) => { const T = seite === "u" ? { HS: "#8d877f", AS: "#8d877f", ST: "#8a857e", x: "#d2cec5", ...u } : o; let e = T[g] ?? T.x; if (typeof e === "function") e = e(i, n); return typeof e === "string" ? { c: e } : Array.isArray(e) ? { c: M(e[0], e[1] ?? e[0], i % 4 / 4), ...e[2] } : e; };
const saum = (c, s, b = .12) => ({ c, saum: [s, b] }), spitze = (c, s, t = .78, x) => ({ c: v => v > t ? s : c, ...x });
/* Schwanzwippen als x0 und x1 */
const wippend = (auf = -12, ab = 9) => function (l) { const h = this.haltungen.ruhe, k = { gier: -20, neig: 6 }; return [...l, { id: "x0", haltung: { ...h, schwanz: auf }, blick: k }, { id: "x1", haltung: { ...h, schwanz: ab }, blick: k }]; };
