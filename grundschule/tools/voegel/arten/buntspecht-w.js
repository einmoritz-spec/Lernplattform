/* braucht: buntspecht */
/* Buntspecht, Weibchen: wie das Männchen, aber ohne den roten Fleck im Nacken */
{ const m = ARTEN.buntspecht; art("buntspecht-w", { ...m, name: "Buntspecht, Weibchen", farbe(p) { return Vogel.fein(m, p, q => q.s > .60 && q.kx < -.72 && q.kx > -1.55 && q.ky > .05 ? { c: "#1b1c20", b: .34, glanz: .4 } : m.farbe(q)); } }); }
