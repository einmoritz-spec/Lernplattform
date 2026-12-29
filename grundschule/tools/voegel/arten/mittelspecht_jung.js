/* braucht: mittelspecht buntspecht_jung */
/* Junger Mittelspecht: blasser und weniger kontrastreich als die Eltern, die rote Scheitelplatte kleiner, matt und dunkel durchsetzt, der Bauch schmutzig weiß, das Rosa am Unterschwanz nur angedeutet */
{
  const A = ARTEN.mittelspecht, matt = Vogel.jung.matt;
  art("mittelspecht-jung", Vogel.jung(A, { name: "Mittelspecht, Jungvogel",
    schnabel: { ...A.schnabel, laenge: 1.85 }, auge: { ...A.auge, farbe: "#35241c", pupille: .5 },
    farbe(p) { return Vogel.fein(this, p, p => {
      const { v, kx, ky, kz, w, s, r } = p;
      if (s > .60) {
        if (ky > .50 + Math.max(0, kx - .2) * .22 && kx < .60 && kx > -.95 && kz < .8) return { c: M("#ac4a3c", "#93463a", w), b: .32, l: 1.08, heb: .18, muster: w > .7 ? ["#3c2a24", 1, .18] : null };
        if (ky > .38 && kx < .68 && kx > -1.3) return { c: M("#6a5a4e", "#4c4038", w), b: .32 };
        if (linie([[.20, -.60], [-.45, -.76], [-1.05, -.62], [-1.45, -.05]], kx, ky, .12) > .5 || linie([[-.9, -.74], [-1.2, -1.35], [-1.0, -1.95]], kx, ky, .15) > .5) return { c: "#2c2826", b: .34 };
        if (kx > .55 && ky > 0) return { c: M("#bcaa8e", "#c5b397", w), b: .3 };
        if (kx < -1.2 && v > .15) return { c: "#242224", b: .36 };
        if (ky > -.8) return { c: M("#dcd6c8", "#cec8ba", w), b: .34 };
      }
      if (v > .24) return { c: M("#27231f", "#2e2a26", w) };
      const rosa = weich(.30, .12, s + (r - .5) * .12) * weich(.4, .15, v);
      return { c: V.mix(M("#d3cbba", "#c3b79f", w), F("#c27a70"), rosa), muster: s < .70 && s > .2 && v > -.7 && w > .35 ? ["#554a40", 1, .18] : null, b: .4, l: 1.06 };
    }); },
    schwinge(g, i, n, seite) { const o = A.schwinge.call(this, g, i, n, seite); return seite === "u" ? o : matt(o); },
  }));
}
