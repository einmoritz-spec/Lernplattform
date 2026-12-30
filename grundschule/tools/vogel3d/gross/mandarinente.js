const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, K = [11.6, 14.8, 3.15], r = K[2], o = { schlag: 8.5, m: .74, hoch: 1.06, linie: 1.7, lang: .93, heck: 1.2, brust: .5, kopf: K, schnabel: .8, fluegel: { flanke: .45, schulterfedern: 1.6 } };
  const teil = (dx, dy, a, b, c) => [K[0] + dx * r, K[1] + dy * r, 0, a * r, b * r, c * r, .35 * r], weich = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  if (kleid) return E.form(alt, X, { ...o, weib: true, muster: .6, plus0: [], plus: [teil(-.35, .28, .95, .62, .60), teil(-.95, -.08, .62, .52, .38)] });
  return E.form(alt, X, { ...o, weich: .3, d3: { flugschmuck: true }, plus0: [], plus: [teil(-.35, .42, 1.05, .62, .62), teil(-1.05, .06, .82, .56, .42), teil(-1.60, -.06, .55, .44, .26)],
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
    /* Segel: je Flügel eine verbreiterte Schirmfeder. Sie kommt schmal aus dem Flügel, biegt sich nach oben und endet rund */
    zusatz(v, h) { const an = h && h.anflug || 0, L = 9.4, B = 6.4 * (1 - .45 * an); /* anflug 0..1: im Flug liegen die Segel flach auf dem Rücken */ for (const z of [1, -1]) { const S = []; let p = [-2.4, 8.0], w = 2.80 + .30 * an; for (let i = 0; i <= 20; i++) { S.push([p[0], p[1], w]); p = [p[0] + Math.cos(w) * L / 20, p[1] + Math.sin(w) * L / 20]; w -= (.022 + .0052 * i) * (1 - an); }
      for (const s of [1, -1]) v.feder(L, B, 20, 8, (t, q) => { const i = Math.min(19, Math.floor(t * 20)), f = t * 20 - i, a = S[i], b = S[i + 1], x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, k = a[2] + (b[2] - a[2]) * f, br = B * .5 * (.35 + .65 * weich(0, .5, t)) * q; const f0 = 1 - an, zz = 4.7 + .7 * Math.sin(t * 2.4) - .5 * q * q * t; return { p: [x + Math.sin(k) * br * f0, y - Math.cos(k) * br * f0 + an * (.85 + s * .04 - .5 * q * q), z * (zz * f0 + (2.9 + br * .9) * an) + s * .04 * f0], n: V.norm([.12 * q * f0, .15 + an * s, s * f0 + .2 * an * z * q]) }; },
        (t, q) => { if (q > .80) return F("#f2eee4"); if (q > .66) return F("#1b2440"); if (Math.abs(q + .05) < .035) return F("#8a4418"); const c = M("#b9601f", "#dd9250", .25 + .6 * t - .2 * q); return V.mul(c, .97 + .06 * Math.sin((t * 1.3 - Math.abs(q + .05) * .35) * 75)); }, { glanz: .35 }, 2.6, 2); } } });
};
