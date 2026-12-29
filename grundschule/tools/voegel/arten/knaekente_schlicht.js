/* Knäkerpel im Schlichtkleid: wie das Weibchen, Kehle und Bauch weißer, blaugrauer Vorderflügel bleibt */
erpel("knaekente", (m, w) => ({ farbe(p) { const r = w.farbe.call(this, p); return getoent(r, "#e6dfd0", p.s > .72 ? .55 * weich(-.45, -.85, p.ky) * weich(-.7, .2, p.kx) : .3 * weich(1, -1, p.y)); } }));
