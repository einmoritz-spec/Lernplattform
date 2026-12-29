/* Buchfink, Männchen im Schlichtkleid: Haube und Nacken bräunlich überhaucht, Brust matter, Schnabel hornfarben */
kleid("buchfink", "winter", "Männchen im Schlichtkleid", a => ({ schnabel: { ...a.schnabel, farbe: ARTEN["buchfink-w"].schnabel.farbe },
  farbe(p) { const r = a.farbe.call(this, p), haube = p.kx > -2.6 && p.kx < 1.1 && p.ky > -.9 && (p.ky > .28 || p.kx < -.4); if (p.kx > .72 && p.ky > .06) return { ...getoent(r, "#7a6750", .75) }; return haube ? { ...getoent(r, "#85705a", .62), saum: ["#a08c72", .10] } : getoent(r, "#ab927d", p.v > .22 ? .12 : .42); } }));
