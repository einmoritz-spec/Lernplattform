const G = require("./_gaense-taucher.js");
/* geschwungener Hals, Schnabel nach unten; die Schwingen wölben sich über dem Rücken */
module.exports = (alt, kleid, X) => { const S = G.schwan(alt, X, { warm: "#e6dcc6" }), f = alt.schnabel.farbe;
  /* Der Höcker gehört zum Schnabelnetz, so bleibt er eine glatte runde Beule */
  S.d3.schlag = 2.8; return { ...S, schnabel: { ...alt.schnabel, ort: [1.02, -.16], laenge: 11.4, form: [[0, 2.6, -2.0, 1.9, -.9], [.09, 3.2, -1.95, 1.85, -.9], [.18, 3.45, -1.85, 1.75, -.9], [.26, 2.9, -1.75, 1.65, -.9], [.34, 1.9, -1.65, 1.55, -.85], [.48, 1.25, -1.4, 1.55, -.75], [.76, .9, -1.05, 1.65, -.4], [.92, .75, -.8, 1.45, -.3], [1, .1, -.5, .6, -.2]],
    farbe: (t, h, z, ob) => ob && t < .37 && h > (t < .2 ? 0 : (t - .2) * 2.8) ? "#1c1a19" : f(t, h, z, ob) } }; };
