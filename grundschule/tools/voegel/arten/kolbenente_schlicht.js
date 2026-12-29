/* Kolbenerpel im Schlichtkleid: braun mit heller Wange wie das Weibchen, aber roter Schnabel und rotes Auge */
erpel("kolbenente", (m, w) => ({ plus: m.plus, feder: m.feder, haltungen: m.haltungen, farbe(p) { return getoent(w.farbe.call(this, p), "#5b4232", p.s > .66 ? .06 : p.x > 7 ? .3 : .1); } }));
