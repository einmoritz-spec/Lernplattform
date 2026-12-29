/* Küken der Stockente, wenige Tage alt. 14 cm. Der Stummelflügel ist nur ein Wulst im Flaum. Runder Daunenball, dunkelbrauner Rücken mit gelben Flecken, gelbes Gesicht mit Augenstreif */
{
const L = [[-4.7, 2.2, .9, 1.1], [-3.6, 1.8, 2.0, 1.18], [-1.6, 1.5, 2.75, 1.18], [.6, 1.5, 2.8, 1.14], [2.4, 2.0, 2.2, 1.04], [3.3, 3.4, 1.5, .98], [3.8, 4.7, 1.28, .96], [4.3, 5.6, 1.74, .94]], H = (...k) => [...L.slice(0, 8 - k.length).map(p => p.slice(0, 3)), ...k];
art("kueken", {
  name: "Stockente, Küken", latein: "Anas platyrhynchos", laenge: 14, groesse: 26, nah: 5, wasser: true, linie: .55, kette: L, halsAb: 4, kopfAb: 6,
  plus: [[5.25, 5.45, 0, 1.1, 1.0, .95, .8], [4.35, 5.0, .45, 1.3, 1.1, .9, .7], [-.4, 2.6, 2.1, 1.7, .85, .75, .5]],
  schnabel: { ort: [.86, -.30], winkel: -14, laenge: 1.95, flach: true, bogen: .03, form: [[0, .55, -.42, .5, -.26], [.2, .48, -.42, .47, -.27], [.4, .30, -.38, .45, -.26], [.7, .10, -.32, .5, -.22], [.88, .06, -.28, .46, -.19], [.96, 0, -.24, .33, -.17], [1, -.08, -.18, .15, -.14]], farbe: (t, h, z, ob) => t > .9 && Math.abs(z) < .5 ? "#a98a78" : ob ? M("#4c4b4c", "#5d5958", t) : "#8a6a58" },
  auge: { ort: [.34, .12], r: .17, farbe: "#24170e", ring: "#1a120c", pupille: .6 },
  bein: { ort: [-1, 0, 1], lauf: 1.4, dicke: .2, zehe: 1.8, farbe: "#5b4a34", schwimm: true, fuss: [-1, -1.5] },
  feder: { kopf: .40, rumpf: .62 }, streu: .12,
  farbe(p) {
    const { x, y, z, s, v, kx, ky, kz, w, r } = p, flaus = { b: .15, heb: .26, l: 1.25 };
    if (s > .70) {
      /* Kappe bis in den Nacken, Strich durchs Auge, Punkt an der Wange */
      const kappe = Math.max(weich(.50, .66, ky + Math.max(0, -kx) * .25 - Math.max(0, kx - .2) * .1), weich(-.72, -.92, kx) * weich(-2.2, -1.6, ky)), auge = linie([[1.1, -.06], [.35, .10], [-.35, .10], [-1.0, .0]], kx, ky, .11), punkt = oval(-.45, -.38, .22, .13, kx, ky, .6) * .55;
      return { ...flaus, c: M(M(M("#bd9f58", "#ab8d4a", w), "#cfbb84", weich(-.4, -1.1, ky) * .6), M("#40301f", "#33261a", w), Math.max(kappe, auge, punkt)), l: ky > .4 ? 1.1 : .9, heb: .16 };
    }
    /* gelbe Flecken: Schulter hinter dem Flügelchen, Bürzelseite */
    const fleck = Math.max(oval(-2.3, 2.9, .7, .5, x, y, .6), linie([[.9, 1.9], [-.4, 1.85], [-1.8, 2.2]], x, y, .28, .8) * .9, oval(-4.0, 2.7, .5, .5, x, y, .5)), oben = weich(-.05, .3, v + (r - .5) * .35) * weich(3.4, 1.8, x - (y - 2) * .5 + w * .6);
    return { ...flaus, c: M(M(M("#b9a064", "#a88f55", w), "#cbbd94", weich(1.6, 0, y)), M("#45342a", "#37291f", w), oben * (1 - fleck)) };
  },
  schwinge: () => ({ c: "#4a382a", saum: ["#8f7444", .1] }),
  schwanz: { ort: [-4.7, 2.3], n: 8, laengen: [1.7, 1.6, 1.4, 1.1], breite: .5, ruhe: 14, winkel: -14, spitz: true },
  haltungen: {
    ruhe: { beine: false }, fluegelschlagen: false,
    schlaf: { kette: H([2.5, 3.0, 1.75], [2.2, 4.0, 1.45], [1.8, 4.7, 1.74]), gier: 160, nick: -18, beine: false },
    putzen: { kette: H([3.2, 3.3, 1.5], [3.4, 4.4, 1.3], [3.5, 5.2, 1.74]), gier: -118, nick: -36, beine: false },
  },
});
}
