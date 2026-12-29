/* Pfeiferpel im Schlichtkleid: satt rostbraun an Kopf, Brust und Flanken, weißes Flügelfeld bleibt */
erpel("pfeifente", (m, w) => ({ farbe(p) { const r = w.farbe.call(this, p); return p.s > .69 ? getoent(r, "#6a3522", .42) : p.v > .55 || p.x < -15 || p.y < .3 ? r : getoent(r, "#8f4a2c", .55); } }));
