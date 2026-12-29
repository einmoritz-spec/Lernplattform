/* Haussperling, Männchen im Schlichtkleid: Latz bis auf die Kehle unter hellen Säumen verborgen, Braun am Kopf matter, Schnabel hornfarben */
kleid("haussperling", "winter", "Männchen im Schlichtkleid", a => ({ schnabel: { ...a.schnabel, farbe: ARTEN["haussperling-w"].schnabel.farbe },
  farbe(p) { const r = a.farbe.call(this, p), { kx, ky, v, w } = p; if (ky < -1.1 && r.saum) return { ...getoent(r, "#9c9384", .62), saum: ["#b3aa9c", .3] }; if (ky < -.3 && r.saum && kx > -.2) return { ...r, saum: ["#8d857a", .16] };
    if (kx > -1.5 && ky > -1.55 && p.s > .7) return getoent(r, "#8d7b64", ky > .4 ? .35 : .42); return v < .2 ? getoent(r, "#a3947e", .25) : r; } }));
