/* Schnattererpel im Schlichtkleid: wie das Weibchen, Rücken grauer, rotbraunes und weißes Feld im Flügel bleiben, Schnabel mit orangefarbener Kante */
erpel("schnatterente", (m, w) => ({ schnabel: w.schnabel, farbe(p) { return getoent(w.farbe.call(this, p), "#6d6863", p.s > .72 ? .12 : p.v > .3 ? .32 : .14); } }));
