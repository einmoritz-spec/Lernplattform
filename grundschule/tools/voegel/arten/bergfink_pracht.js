/* Bergfink im Prachtkleid (ab März, auf dem Heimzug): Kopf und Rücken tiefschwarz ohne braune Säume, Schnabel schwarz */
kleid("bergfink", "pracht", "Prachtkleid", a => ({ schnabel: { ...a.schnabel, farbe: (t, h) => M("#1f1e20", "#3a393c", h * .7) },
  farbe(p) { const r = a.farbe.call(this, p), { kx, ky, v, x, w } = p; if (kx > -2.6 && ky > -1.7 && (r.saum || kx < -.6 && kx > -1.9 && v > -.75) && p.s > .6) return { c: M("#1b1a1c", "#29282a", w), b: .34, glanz: .4 }; return r.saum ? { ...r, c: M("#1e1c1d", "#2b292a", w), saum: ["#4a3d33", .06], glanz: .3 } : r; },
  schwinge(g, i, n, seite) { const r = a.schwinge(g, i, n, seite); return seite === "o" && g === "SF" && i % 3 ? { c: "#201e1f", glanz: .3 } : r; } }));
