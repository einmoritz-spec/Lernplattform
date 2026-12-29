/* Stockerpel im Schlichtkleid (Juli, August): braun wie das Weibchen, Schnabel bleibt gelbgrün, Brust satter rotbraun, Kappe dunkler */
erpel("stockente", (m, w) => ({ farbe(p) { const r = w.farbe.call(this, p); if (p.s > .72) return getoent(r, "#2e2a22", .34 * weich(.1, .7, p.ky) + .08); return getoent(r, "#5e3422", .42 * weich(5, 9, p.x + p.w * 2)); } }));
