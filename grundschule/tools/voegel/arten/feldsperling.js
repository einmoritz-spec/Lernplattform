/* braucht: haussperling */
/* Feldsperling. 14 cm, Spannweite 21 cm. Brauner Scheitel, weiße Wange mit schwarzem Fleck; Männchen und Weibchen gleich */
art("feldsperling", nach(ARTEN.haussperling, .93, {
  name: "Feldsperling", latein: "Passer montanus", laenge: 14, groesse: 44, nah: 4.6,
  farbe: zonen([
    [fleck(-.42, -.24, .30, .26), "#1c1a19", "#2a2725"],
    [p => p.kx > .22 && p.ky < -.32 && p.ky > -1.25 && p.kz < .6 || p.kx > .5 && Math.abs(p.ky - .04) < .22, "#1c1a19", "#2a2725"],
    [p => p.ky > .20 && p.kx > -1.25, "#6d3d28", "#7e4a33"],
    [p => p.kx > -1.6 && p.ky > -1.02, "#d6d3cb", "#e4e1d9"],
    [p => p.v > .2 && p.x < 2, "#7c5c3e", "#8d6c4b", p => ({ muster: p.w > .4 ? ["#231b16", 1, .34] : null, b: .42, l: 1.3 })],
    [p => p.z > 1 || p.x < -1.8, "#ab9c84", "#b9ab94"], [immer, "#cbc4b6", "#d8d2c5"],
  ]),
}));
