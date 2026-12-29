/* Gartenrotschwanz, Männchen im frischen Herbstkleid: weiße Stirn und schwarze Kehle unter hellen Säumen verschleiert, Rücken bräunlicher */
kleid("gartenrotschwanz", "winter", "Männchen im Herbstkleid", a => ({ farbe(p) {
  const r = a.farbe.call(this, p), { kx, ky, w, v } = p; if (kx > -.7 && ky > -1.7 && ky <= .42) return { ...getoent(r, "#6f655d", ky < -.4 ? .42 : .15), saum: ["#aea193", ky < -.4 ? .22 : .10] }; if (kx > -.3 && ky > .36 && ky < .85) return getoent(r, "#968b80", .62);
  return v > .15 ? getoent(r, "#83746a", .45) : getoent(r, "#c39a78", p.s > .55 || p.x > 0 ? .35 : .15); } }));
