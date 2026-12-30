/* braucht: singdrossel */
/* Ringdrossel der Alpen (alpestris). 24 bis 27 cm, Spannweite 40 cm. Mattschwarz mit weißem Halbmond auf der Brust, unten hell geschuppt, helle Säume im Flügel;
   Weibchen (ringdrossel-w) brauner, Halbmond schmal und schmutzig */
{
  /* Halbmond in cm am Körper: vorn hoch, seitlich spitz am Hals hinauf. t zieht ihn schmaler */
  const mond = (p, t = 0) => flaeche([[7.2, 9.9 - t], [5.3, 10.1 - t], [4.0, 10.35 - t], [2.7, 11.0], [2.3, 10.7], [3.0, 9.6 + t * .3], [4.0, 8.6 + t], [5.2, 8.0 + t], [7.2, 7.8 + t]], p.x, p.y, .12) > .5;
  const kleid1 = (o1, o2, u1, u2, ring, r2, t) => zonen([
    [p => mond(p, t), ring, r2, { l: 1.1, b: .4 }],
    [p => p.s > .70 && p.y > 9.6 || p.v > .30 + .1 * p.r, o1, o2],
    [immer, u1, u2, {}]], .45, { b: .3, l: 1.25 });
  const flug = (d, e, hell, h2, st) => (g, i, n, seite) => seite === "u" ? { c: g === "HS" || g === "AS" ? "#6d6864" : g === "ST" ? st : "#8a837d" }
    : g === "HS" ? { c: d, saum: [h2, .13] } : g === "AS" || g === "GD" || g === "TF" ? { c: M(d, e, i % 4 / 4), saum: [hell, .17] } : g === "ST" ? { c: st } : { c: M(d, e, i % 4 / 4), saum: [h2, .1] };
  /* helle Schuppenränder: schmale, zum Schwanz gewölbte Bögen in versetzten Reihen über Brust, Flanken und Bauch */
  const reihen = v => { const w = wuerfel(47), R = v.R, L = []; for (let k = 0; k < 16; k++) for (let s = 5 + k % 2 * .8; s < 48; s += 1.6) {
    const S = klemm(s + (w() - .5) * .5, 0, KN - 1), th = (-88 + k * 7.6 + (w() - .5) * 3) * G, a = R[Math.round(S)], d = [a.u[0] * Math.sin(th), a.u[1] * Math.sin(th), Math.cos(th)]; let r = a.r * 1.7; const p = () => V.add(a.c, V.mul(d, r)); while (r > 0 && v.probe(...p()) > 0) r -= .03;
    const o = p(), n = v.normal(...o); L.push({ x: o[0], y: o[1], z: o[2], n, s: v.nah(...o), v: V.dot(n, a.u), w: w(), t: a.t }); } return L; };
  const schuppen = (c1, c2, t) => function (v, h) { v.tupfer ??= reihen(v); Vogel.tupfen(v, h, q => q.v > .15 || q.x < -5 || mond(q, t - .2) || q.y > 9.2 ? null : { l: .13, b: misch(.34, .44, q.w), c: M(c1, c2, q.w), pfeil: -2.1, hoch: .2 }); };
  art("ringdrossel", singvogel(gestellt(DROSSEL, 4), {
    name: "Ringdrossel", latein: "Turdus torquatus", laenge: 25.5, groesse: 61, nah: 5, singt: true,
    schnabel: { laenge: 1.95, farbe: (t, h, z, ob) => t > .8 ? M("#c9962f", "#4a3c2a", (t - .8) / .2) : ob ? "#cf9a30" : "#d9a83e" },
    auge: { ring: "#2c2927", r: .17 },
    farbe: kleid1("#1c1b1d", "#29282a", "#232224", "#2e2c2e", "#eceae5", "#f8f7f3", 0),
    zusatz: schuppen("#85817c", "#a5a19b", 0),
    schwinge: flug("#262426", "#302e30", "#8f8a86", "#5f5b59", "#1b1a1c"),
    fluegel: { spitze: [-8.0, 4.7] }, offen: { arm: 5.3, hand: 3.5, hs: [6.6, 8.5, 9.1, 9.2, 8.9, 8.4, 7.9, 7.5, 7.2, 7.0] },
    bein: { farbe: "#5d4a3d", hoseFarbe: "#2b292a" }, schwanz: { winkel: 13 },
  }));
  const a = ARTEN.ringdrossel;
  art("ringdrossel-w", { ...a, name: "Ringdrossel, Weibchen",
    schnabel: { ...a.schnabel, farbe: (t, h, z, ob) => t > .7 ? M("#a07b38", "#44382a", (t - .7) / .3) : ob ? "#9a7638" : "#bd9140" }, auge: { ...a.auge, ring: "#5a4c40" }, bein: { ...a.bein, hoseFarbe: "#51463d" },
    farbe: kleid1("#463c34", "#554a40", "#453b34", "#53483f", "#ab9e8d", "#c0b4a2", .32),
    zusatz: schuppen("#837564", "#9d8f7d", .32),
    schwinge: flug("#453b34", "#52473e", "#998b7b", "#6f6356", "#3a322c") });
}
