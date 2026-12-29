/* Hilfen für Kleider nach Jahreszeit (arten/<id>_<kleid>.js). Alles wird aus dem gewöhnlichen Modell abgeleitet, damit Form und Haltungen mitwandern, wenn sich dort etwas ändert. */
/* Farbe einer Feder zu t in Richtung einer anderen verschieben, Muster und Säume bleiben */
const getoent = (r, farbe, t) => { const o = r.c === undefined ? { c: r } : r, c = o.c; return { ...o, c: typeof c === "function" ? (a, b) => M(c(a, b), farbe, t) : M(c, farbe, t) }; };
/* Kleid einer Art: o(gewöhnliches Modell) liefert, was anders ist */
const kleid = (id, name, zusatz, o) => { const a = ARTEN[id]; art(id + "-" + name, { ...a, name: a.name.replace(/,? (Weibchen|im Prachtkleid)$/, "") + ", " + zusatz, ...o(a) }); };
/* Erpel im Schlichtkleid: Gefieder des Weibchens, aber Form, Flügel, Schnabel und Auge des Erpels. o(Erpel, Weibchen) überschreibt */
const erpel = (id, o = () => ({})) => { const m = ARTEN[id], w = ARTEN[id + "-w"]; art(id + "-schlicht", { ...w, name: m.name + ", Männchen im Schlichtkleid", laenge: m.laenge, bein: m.bein, schnabel: m.schnabel, auge: { ...m.auge, ring: w.auge.ring }, schlag: m.schlag, fluegel: { ...m.fluegel, flanke: w.fluegel.flanke },
  schwinge(g, i, n, seite) { return (g === "SF" || g === "TF" || g === "ST" ? w : m).schwinge(g, i, n, seite); }, ...o(m, w) }); };
