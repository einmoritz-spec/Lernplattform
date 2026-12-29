/* Spießerpel im Schlichtkleid: wie das Weibchen, grauer, mittlere Schwanzfedern nur wenig verlängert, Schnabelseiten blaugrau */
erpel("spiessente", (m, w) => ({ schwanz: { ...w.schwanz, laengen: w.schwanz.laengen.map((l, i) => i ? l : l + 2) }, farbe(p) { return getoent(w.farbe.call(this, p), "#86827c", p.s > .76 ? .1 : .34); } }));
