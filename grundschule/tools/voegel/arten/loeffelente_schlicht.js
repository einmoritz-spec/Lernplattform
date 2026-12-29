/* Löffelerpel im Schlichtkleid: Kopf graubraun mit dunkler Kappe, Flanken rostfarben, Auge gelb, blauer Vorderflügel bleibt */
erpel("loeffelente", (m, w) => ({ farbe(p) { const r = w.farbe.call(this, p); if (p.s > .70) return getoent(r, "#3f4641", .42); return p.v < .5 && p.x > -13 && p.x < 5.5 ? getoent(r, "#8a4526", .52) : getoent(r, "#4a3d33", .15); } }));
