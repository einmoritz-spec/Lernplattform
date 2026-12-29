/* Krickerpel im Schlichtkleid: wie das Weibchen, etwas dunkler und grauer am Rücken, Schnabel dunkelgrau, grüner Spiegel */
erpel("krickente", (m, w) => ({ farbe(p) { return getoent(w.farbe.call(this, p), p.s > .72 ? "#4a3a2e" : "#4f4a45", p.s > .72 ? .18 : .16); } }));
