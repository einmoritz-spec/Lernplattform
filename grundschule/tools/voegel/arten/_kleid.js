/* Hilfen für Kleider nach Jahreszeit (arten/<id>_<kleid>.js). Alles wird aus dem gewöhnlichen Modell abgeleitet, damit Form und Haltungen mitwandern, wenn sich dort etwas ändert. */
/* Farbe einer Feder zu t in Richtung einer anderen verschieben, Muster und Säume bleiben */
const getoent = (r, farbe, t) => { const o = r.c === undefined ? { c: r } : r, c = o.c; return { ...o, c: typeof c === "function" ? (a, b) => M(c(a, b), farbe, t) : M(c, farbe, t) }; };
/* Kleid einer Art: o(gewöhnliches Modell) liefert, was anders ist */
const kleid = (id, name, zusatz, o) => { const a = ARTEN[id]; art(id + "-" + name, { ...a, name: a.name.replace(/,? (Weibchen|im Prachtkleid)$/, "") + ", " + zusatz, ...o(a) }); };
/* Erpel im Schlichtkleid: Gefieder des Weibchens, aber Form, Flügel, Schnabel und Auge des Erpels. o(Erpel, Weibchen) überschreibt */
const erpel = (id, o = () => ({})) => { const m = ARTEN[id], w = ARTEN[id + "-w"]; art(id + "-schlicht", { ...w, name: m.name + ", Männchen im Schlichtkleid", laenge: m.laenge, bein: m.bein, schnabel: m.schnabel, auge: { ...m.auge, ring: w.auge.ring }, schlag: m.schlag, fluegel: { ...m.fluegel, flanke: w.fluegel.flanke },
  schwinge(g, i, n, seite) { return (g === "SF" || g === "TF" || g === "ST" ? w : m).schwinge(g, i, n, seite); }, ...o(m, w) }); };
/* Feine Farbgrenzen am Kopf, wie in den Artdateien */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
/* Zeichnung eines Modells je Stelle statt je Feder, damit sich Kopfzeichnungen genau übermalen lassen: innen(p, r) bekommt das gewöhnliche Ergebnis r */
const uebermalt = (a, innen, ab = .55) => function (p) { const roh = q => { const f = Vogel.fein; Vogel.fein = (_, p, f) => f(p); try { const r = a.farbe.call(this, q); return r.c === undefined ? { c: r } : r; } finally { Vogel.fein = f; } }; return Vogel.fein(this, p, q => innen(q, roh(q)), ab); };
/* helle Flächen ohne durchscheinende dunkle Haut */
const deckend = c => { const h = V.mul(F(c), 1.13); return (t, q) => t === .6 && !q ? h : c; };
