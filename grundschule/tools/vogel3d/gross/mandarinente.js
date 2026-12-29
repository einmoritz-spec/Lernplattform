const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, K = [11.6, 14.8, 3.15], r = K[2], o = { m: .74, hoch: 1.06, linie: 1.7, lang: .93, heck: 1.2, brust: .5, kopf: K, schnabel: .8, fluegel: { flanke: .45, schulterfedern: 1.6 } };
  const teil = (dx, dy, a, b, c) => [K[0] + dx * r, K[1] + dy * r, 0, a * r, b * r, c * r, .35 * r], weich = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  if (kleid) return E.form(alt, X, { ...o, weib: true, muster: .6, plus0: [], plus: [teil(-.35, .28, .95, .62, .60), teil(-.95, -.08, .62, .52, .38)] });
  return E.form(alt, X, { ...o, weich: .3, plus0: [], plus: [teil(-.35, .42, 1.05, .62, .62), teil(-1.05, .06, .82, .56, .42), teil(-1.60, -.06, .55, .44, .26)],
    farbe(p) { const { kx, ky, w, s, X: x, Y: y } = p, g = (a, b) => M(a, b, w);
      if (s > .60 && x > 7.5 || y > 11) { const oben = kx > -.3 ? .56 + .12 * kx : .56 + (kx + .3) * .62, unten = kx > .1 ? .30 : .30 + (kx - .1) * .42;
        /* Scheitel: vorn grün, Mitte kupfern, Haubenende grün */ if (ky > oben || kx < -1.75) return kx > .15 ? { c: g("#1f4f48", "#2b4a78"), glanz: 1 } : kx > -.95 ? { c: g("#9a3f20", "#b1502a"), glanz: .6, l: 1.5, b: .3 } : { c: g("#1c4a44", "#27605a"), glanz: 1, l: 1.7, b: .28 };
        /* breites weißes Band über dem Auge bis in den Nacken */ if (ky > unten && kx < .95 || kx < .08 && kx > -1.75 && ky > unten - .34) return { c: g("#ece8dd", "#f6f3ec"), l: kx < -.3 ? 1.3 : 1 };
        /* Gesicht hell orange, Backenbart lang */ if (kx > .05 && ky > -.55) return { c: M("#d79a5c", "#e8c79a", weich(.1, .3, ky)) };
        if (ky > -2.05 + Math.abs(kx - .1) * .28) return { c: g("#b8591f", "#cf7a35"), l: 2.7, b: .16, heb: .2, muster: ["#efc48d", 1, .1] }; }
      /* weinrote Brust, davor zwei weiße und zwei schwarze Streifen */ const q = x + (y - 4) * .16; if (q > 6.6) return { c: g("#46203f", "#5b2b55"), glanz: .8 };
      if (q > 1.8 && y < 8.8) { const t = (6.6 - q) / 4.8 * 4; return { c: t < 1 || t > 2 && t < 3 ? "#f2f0ea" : "#17161a", l: .5, b: .7 }; }
      if (y > 7.6 - Math.max(0, x) * .05) return { c: g("#3d3a2c", "#4d4838"), glanz: .3 };
      return x > -11 ? { c: g("#c09655", "#cfa86b"), muster: ["#94703a", 7, 10] } : { c: g("#e2e0da", "#ebe9e4") }; },
    /* Segel: je Flügel eine verbreiterte Schirmfeder, die aufrecht aus dem Flügel steht, oben spitz, Vorderkante weiß gesäumt */
    zusatz(v) { for (const z of [1, -1]) for (const s of [1, -1]) { const l = 8.2, b = 6.6, a = [-5.6, 7.4, z * 4.9], d = V.norm([-.20, 1, z * .10]), q0 = V.norm([1, .38, -z * .25]);
      v.feder(l, b, 16, 8, (t, q) => { const br = (1.05 + .25 * Math.sin(t * 2.4)) * (t > .5 ? 1 - .85 * ((t - .5) * 2) ** 1.6 : 1); return { p: V.add(V.add(a, V.mul(d, l * t * (1 - .16 * q))), V.add(V.mul(q0, b * .5 * q * br - 2.6 * t * t), [0, 0, z * (.9 * Math.sin(t * 2.2) - .5 * q * q) + s * .04])), n: V.norm([.05, .2, s]) }; }, (t, q) => F(q > .80 ? "#f2eee4" : q > .66 ? "#1b2440" : t > .95 ? "#3a2a2c" : M("#b9601f", "#d98a45", .3 + .5 * t - .2 * q)), { glanz: .35 }, 2.6, 2); } } });
};
