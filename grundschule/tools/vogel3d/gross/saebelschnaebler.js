/* sichelt mit dem Schnabel; schwarze Bänder des angelegten Flügels geschlossen statt einzelner Zackenfedern */
module.exports = alt => { const r = require('./_watvoegel')(alt, 'steher'), f = r.schwinge;
  r.schwinge = (g, i, n, seite) => { if (seite === "u" || g !== "GD" && g !== "MD" && g !== "KD") return f(g, i, n, seite); /* Höhe am Flügel, 0 bis 8: ein Längsband */
    const h = g === "KD" ? i % 8 : i; return { c: h >= 3 && h <= 4 ? "#1f1e20" : "#e6e4e0" }; };
  r.d3.wesen = { ...r.d3.wesen, picktempo: 2.2, gewichte: { schreiten: 3.5, picken: 4, lauern: 0 } }; return r; };
