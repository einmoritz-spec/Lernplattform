/* braucht: kueken */
/* Küken im Schilf, wenige Tage alt. Blässhuhn: schwarzer Flaum mit hellen Spitzen, kahler roter Kopf, gelborange Halskrause, roter Schnabel mit heller Spitze.
   Haubentaucher: Kopf und Hals weiß mit schwarzen Längsstreifen, Rücken graubraun gestreift, roter Fleck auf dem Scheitel; reitet oft auf dem Rücken der Eltern */
{
const A = ARTEN.kueken, flaum = { b: .13, heb: .30, l: 1.35 };
art("kueken-blaesshuhn", { ...A, name: "Blässhuhn, Küken", latein: "Fulica atra", laenge: 13,
  kette: [[-4.0, 2.3, 1.0, 1.1], [-3.1, 2.0, 2.0, 1.18], [-1.4, 1.7, 2.7, 1.18], [.6, 1.6, 2.7, 1.14], [2.2, 2.1, 2.1, 1.04], [3.0, 3.2, 1.45, .98], [3.4, 4.2, 1.25, .96], [3.9, 5.0, 1.62, .92]],
  plus: [[4.75, 4.85, 0, .95, .9, .8, .8], [-.4, 2.6, 2.1, 1.7, .85, .75, .5]],
  schnabel: { ort: [.84, -.12], winkel: -14, laenge: 1.7, form: [[0, .66, -.46, .50, -.12], [.25, .60, -.44, .42, -.12], [.6, .40, -.36, .30, -.1], [.88, .08, -.18, .12, -.08], [1, -.08, -.12, .03, -.1]], farbe: t => t > .80 ? "#efe7d8" : M("#cc3b2c", "#e59a80", t * 1.2) },
  auge: { ort: [.34, .10], r: .15, farbe: "#2a1a12", ring: "#5a1f1c", pupille: .6 },
  bein: { ...A.bein, farbe: "#4a4f4a", schwimm: false, zehe: 2.3 },
  farbe(p) {
    const { s, v, kx, ky, w, r } = p;
    if (s > .80) {
      /* kahle Haut: rot, auf dem Scheitel bläulich; dahinter schütterer Flaum */
      const oben = weich(.55, .95, ky + (r - .5) * .2), hinten = weich(-.25, -.75, kx + (w - .5) * .4), unten = weich(-.35, -.75, ky + (w - .5) * .3);
      if (hinten > .5 || unten > .5) return w > .56 ? { b: .045, heb: .75, l: 1.5, c: M("#d9762a", "#e6a53c", (w - .56) * 2.2) } : { b: .13, heb: .2, l: .9, c: "#241d1b" };
      return { b: .2, heb: .02, l: .42, c: M(M("#b5362c", "#cf5238", w), w > .5 ? "#3a2a30" : "#8a4a58", oben * .85) };
    }
    if (s > .58) return w > .70 ? { b: .045, heb: .75, l: 1.7, c: (t => M("#6b3a20", M("#e58a30", "#efc05a", w), Math.min(1, t * 1.6))) } : { ...flaum, c: "#26221f" };
    return { ...flaum, c: w > .72 ? (t => M("#26262a", "#8b8a88", Math.max(0, t * 2 - 1))) : M("#232327", "#313136", w) };
  },
  haltungen: { ...A.haltungen, schlaf: { kette: [[-4.0, 2.3], [-3.1, 2.0], [-1.4, 1.7], [.6, 1.6], [2.2, 2.1], [2.3, 3.0, 1.6], [2.0, 3.8, 1.4], [1.6, 4.4]], gier: 160, nick: -18, beine: false }, putzen: { kette: [[-4.0, 2.3], [-3.1, 2.0], [-1.4, 1.7], [.6, 1.6], [2.2, 2.1], [2.9, 3.1, 1.45], [3.1, 4.0, 1.25], [3.2, 4.7]], gier: -118, nick: -36, beine: false } },
  schwinge: () => ({ c: "#2b2b2f", saum: ["#4a4a4d", .1] }),
});
/* längerer Hals, schmaler Kopf, spitzer Schnabel */
const L = [[-4.6, 2.0, .8, 1.1], [-3.5, 1.7, 1.8, 1.2], [-1.5, 1.4, 2.45, 1.2], [.6, 1.4, 2.5, 1.14], [2.4, 2.0, 1.95, 1.02], [3.3, 3.7, 1.15, .98], [3.6, 5.5, .92, .96], [4.0, 6.9, 1.28, .88]], H = (...k) => [...L.slice(0, 8 - k.length).map(p => p.slice(0, 3)), ...k];
art("kueken-haubentaucher", { ...A, name: "Haubentaucher, Küken", latein: "Podiceps cristatus", laenge: 14, kette: L,
  plus: [[4.75, 6.75, 0, .9, .72, .66, .7], [-.4, 2.3, 1.95, 1.6, .75, .6, .5]],
  schnabel: { ort: [1.0, -.14], winkel: -6, laenge: 2.0, form: [[0, .42, -.34, .32, -.06], [.3, .34, -.30, .24, -.06], [.7, .16, -.20, .14, -.05], [1, -.02, -.07, .03, -.05]], farbe: t => t > .86 ? "#e6dccb" : M("#4b4446", "#8f7b78", t) },
  auge: { ort: [.42, .10], r: .19, farbe: "#33201a", ring: "#b9ae9e", pupille: .5 },
  bein: { ...A.bein, farbe: "#5b625c" },
  farbe(p) {
    const { x, y, z, s, v, kx, ky, kz, w, r } = p;
    if (s > .80) {
      if (kx > .15 && kx < .95 && ky > .62 && kz < .28) return { b: .2, l: .4, heb: 0, c: "#c2564a" };
      const str = Math.max(linie([[1.3, .02], [.5, .12], [-.4, .22], [-1.1, -.15], [-1.5, -1.0]], kx, ky, .15), linie([[1.0, -.42], [.2, -.55], [-.5, -.72], [-.9, -1.6]], kx, ky, .13), linie([[1.0, .62], [.3, .82], [-.6, .72], [-1.3, .1], [-1.8, -.9]], kx, ky, .17), kz < .16 && kx < .2 ? .9 : 0);
      return { b: .15, l: .8, heb: .10, c: str > .5 ? M("#37312e", "#453d38", w) : M("#ddd5c7", "#cdc3b3", w) };
    }
    if (s > .50) { const a = Math.atan2(v, Math.abs(z) + .001), st = Math.sin(Math.acos(klemm(v, -1, 1)) * 6.4 + 1.2); return { b: .14, l: 1, heb: .12, c: st > .1 ? M("#3b3430", "#4a423c", w) : M("#d8d0c2", "#c8bdac", w) }; }
    const oben = weich(-.25, .25, v + (r - .5) * .4), st = Math.sin(Math.acos(klemm(v, -1, 1)) * 7.5 + r * .8);
    return { b: .15, l: 1.25, heb: .24, c: M(M("#d8cfc0", "#c6bcac", w), st > .2 ? M("#5a4f46", "#6b5f54", w) : M("#988b7c", "#85786a", w), oben) };
  },
  schwinge: () => ({ c: "#6a5e53", saum: ["#a09384", .1] }),
  haltungen: { ...A.haltungen,
    schlaf: { kette: H([2.3, 3.0, 1.4], [2.0, 4.2, 1.1], [1.6, 5.0, 1.28]), gier: 160, nick: -18, beine: false },
    putzen: { kette: H([3.0, 3.6, 1.15], [3.2, 5.0, 1.0], [3.3, 6.0, 1.28]), gier: -118, nick: -36, beine: false } },
});
}
