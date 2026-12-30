/* Echter Pfifferling, Cantharellus cibarius: dottergelb, trichterförmig mit wellig verbogenem, eingerolltem Rand. Statt Lamellen gegabelte Leisten, die weit am Stiel herablaufen */
Pflanze3D.art("pfifferling", { h: 8, nah: 7, blick: [0, 5.6, 0], blatt: [2.4, 3.6, 1.6], blattnah: 4, bau(P, { g, b, v, klein }) {
  const Z = Pflanze3D, { v: V, ort, mi, hell, misch, weich, TAU } = Z;
  const einer = (x, zz, H, R, auf, zu, nei, dre) => {
    const a = P.zz(0, TAU), a2 = P.zz(0, TAU), T = V.e([Math.cos(zu) * nei, 1, Math.sin(zu) * nei]), o = ort([x, -.15, zz], T, [0, 0, 1]), S = Z.S(o), rs = H * mi(.13, .105, auf), tr = mi(.02, .30, auf) * H;
    /* Umriss in einem Zug: Stiel, Unterseite bis zum Rand, eingerollter Saum, Oberseite bis in die Mitte */
    const U = 1 - mi(.36, .22, auf), n1 = klein ? 9 : 30, n2 = klein ? 5 : 16, ns = klein ? 26 : 168, A = n1 + n2 + 1, lei = klein ? 0 : Math.round(mi(20, 26, auf));
    const lappen = w => 1 + mi(.03, .15, auf) * Math.sin(w * 3 + a) + mi(.02, .09, auf) * Math.sin(w * 5 + a2) + .035 * auf * Math.sin(w * 9 + a), hoch = w => H * auf * (.075 * Math.sin(w * 2 + a2) + .055 * Math.sin(w * 3 + a * 2) + .028 * Math.sin(w * 7 + a2));
    const punkt = (i, w) => { let r, y, leiste = 0; if (i <= n1) { const u = i / n1, f = Math.pow(Math.max(0, (u - .30) / .70), mi(3.0, 2.1, auf)); r = mi(rs * mi(.72, 1, weich(0, .25, u)), R * .985, f); y = H * mi(0, U + .02, u < .30 ? u * 1.55 : mi(.465, 1, 1 - Math.pow(1 - (u - .3) / .7, 1.45))); const st = weich(.34, .56, u) * weich(1.0, .90, u); leiste = st; }
      else { const u = (i - n1) / n2; r = R * (u < .2 ? 1 + .03 * Math.sin(u / .2 * Math.PI) - .02 * u / .2 : .98 * Math.pow(1 - (u - .2) / .8, .8)); y = H * U + (u < .2 ? H * .055 * Math.sin(u / .2 * Math.PI / 2) : H * .055 + (H * mi(.20, .03, auf)) * Math.pow(Math.sin(Math.min(1, (u - .2) / .8) * Math.PI * .5), .8) - tr * Math.pow((u - .2) / .8, 2.2)); }
      return [r, y, leiste]; };
    /* Leisten gabeln sich zum Rand hin */
    const lst = (i, w) => { const u = i / n1, k = w * lei + .5 * Math.sin(w * 4 + a) + .35 * Math.sin(u * 9 + w * 3), c1 = Math.pow(.5 + .5 * Math.cos(k), 2.2), c2 = Math.pow(.5 + .5 * Math.cos(k * 2 + .6), 1.8), g2 = weich(.66, .84, u + .06 * Math.sin(w * 7 + a)); return mi(c1, Math.max(c2 * .95, c1 * .3), g2); };
    const F1 = misch("#e9a01e", "#d18a1a", v * .5), F2 = misch("#f0ac26", "#dd9620", v * .5), ton = P.zz(.4, .6);
    P.netz(A, ns + 1, (i, j) => { const w = j / ns * TAU, [r, y, st] = punkt(i, w), q = Math.min(1, r / R), z2 = i <= n1 ? lst(i, w) * st : 0, k = mi(1, lappen(w), q * q), ro = r * k, tief = z2 * H * .034 * mi(.8, 1.15, q), yy = y + hoch(w) * q * q * q - (i <= n1 ? tief * q : 0), rr = ro + (i <= n1 ? tief * (1 - q * .8) : 0), bieg = Math.pow(1 - y / H, 2) * dre; return V.p(V.p(V.p(V.p(o.p, o.T, yy), o.N, Math.cos(w) * rr), S, Math.sin(w) * rr), [1, 0, .3], bieg - dre); },
      (i, j) => { const w = j / ns * TAU, [r, , st] = punkt(i, w), q = r / R; let c; if (i <= n1) { const u = i / n1; c = misch(misch("#e8cf98", F1, weich(.02, .42, u)), "#c9831c", (1 - lst(i, w)) * st * .55); c = misch(c, "#fbd87a", lst(i, w) * st * .55); } else c = misch(misch("#f6c050", F2, weich(1, .82, q)), "#d98f18", weich(.5, .0, q) * auf * .75 + .10 * (.5 + .5 * Math.sin(w * 3 + q * 6 + a))); return { u: q * Math.cos(w), v: q * Math.sin(w), q: 0, c: Z.F(c) }; }, [0, 1, .3], { zu: true, glanz: .20, durch: .28, flaum: .18, ton, flatter: 0 });
  };
  const u = weich(.15, 1, g) * .4 + .6 * b; einer(0, 0, 7.4, 3.5, u, .8, .10, .25); if (klein) return einer(3.4, .8, 4.6, 1.9, u * .7, .2, .22, .2);
  einer(4.7, .9, 5.4, 2.1, u * .62, .1, .20, .3); einer(-4.3, 1.5, 4.6, 1.75, u * .42, 2.8, .16, -.3); einer(-2.2, 3.2, 2.5, .85, .06, 2.0, .1, .1);
} });
