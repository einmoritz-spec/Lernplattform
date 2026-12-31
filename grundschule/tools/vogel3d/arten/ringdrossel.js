/* Ringdrossel der Alpen (alpestris): mattschwarz mit breitem weißem Halbmond auf der Brust, Unterseite stark hell geschuppt, helle Säume an den Schwingen,
   gelber Schnabel mit dunkler Spitze. Weibchen brauner, Halbmond schmal und schmutzig. Schlanker und langflügeliger als die Amsel */
const S = (c, saum, br) => ({ c, saum, saumbreit: br || .16 });
/* Halbmond quer über die Brust, vorn am höchsten, seitlich schmal am Hals hinauf. tief: Unterkante vorn, w: Farbe, rein: 1 deckend.
   Die Vorlage ist an der Brust gefaltet (y wird nach unten wieder größer), darum rechnet die Unterkante die abnehmende Tiefe x mit */
const halbmond = (o, w, tief, rein) => {
  const az = Math.abs(o.z), rau = (o.zufall - .5) * .05, unten = o.y + 1.25 * Math.min(0, o.x - 2.85) + rau;
  const m = o.auf(tief - .05, tief + .05, unten) * o.auf(.05, -.05, o.y - 4.10 - .26 * o.auf(.45, 1.05, az) + rau) * o.auf(.60, .30, o.oben);
  if (m < .02) return 0;
  o.misch(w.map(v => v + 10 * (o.zufall - .5)), m * rein); if (m > .4) o.m = { ...o.m, staerke: 0 };
  return m;
};
/* Schuppen: jede Feder unten dunkel mit hellem Rand, zum Bauch und zu den Flanken kräftiger */
const schuppen = (o, farbe, st) => { if (o.unten > .12 && o.Z.kopf < .3 && o.y < 4.1) o.m = { ...o.m, art: "saum", farbe, staerke: st * o.auf(.12, .4, o.unten) }; };
module.exports = {
  id: "ringdrossel", name: "Ringdrossel", laenge_cm: 25.5,
  gestalt: { rumpf: [1.15, .73, .76], haltung: 21, kopf: .70, hals: [.71, .67], ruecken: .5, kehle: -.50, woelbung: -.34, scheitel: -.04, stirn: -.05, bein: 1.18, beindicke: .92 },
  schwanz: { l: 1.6, b: 1.02, winkel: -45, stufe: .06 },
  fluegel: { l: 1.02, spitz: .4, g: 1.35, hoch: .62, fall: -.15 },
  schnabel: { l: 1.28, h: 1.42, b: 1.3, bogen: .12, oben: [222, 164, 48], unten: [234, 180, 60], spitze: [74, 60, 44], spitzeab: .72 },
  auge: { r: .95, iris: [40, 26, 18], ring: [74, 68, 62] }, beinfarbe: [92, 72, 58],
  farben: { kopf: [36, 34, 35], ruecken: [43, 41, 42], schulter: [43, 41, 42], buerzel: [43, 41, 42], oberschwanz: [36, 34, 35], brust: [38, 36, 37], bauch: [48, 45, 45], flanke: [43, 41, 41], steiss: [52, 49, 49], hose: [58, 54, 53], kehle: [38, 36, 37], halsseite: [38, 36, 37], nacken: [38, 36, 37], scheitel: [35, 33, 34], zuegel: [24, 23, 24], ohr: [40, 38, 38], wange: [38, 36, 37] },
  muster: { ruecken: { art: "saum", farbe: [84, 80, 79], staerke: .3 }, schulter: { art: "saum", farbe: [92, 88, 86], staerke: .35 } },
  extra(o) { schuppen(o, [158, 154, 149], .58); halbmond(o, [234, 232, 226], 2.88, 1); },
  schwinge: { hand: S([50, 46, 46], [128, 122, 118], .26), arm: S([52, 48, 48], [172, 166, 160], .40), schirm: S([46, 43, 43], [150, 144, 140], .24), handdecken: S([44, 41, 41], [118, 112, 108], .2), daumen: S([42, 39, 39], [104, 99, 96], .2), grosse: S([50, 47, 47], [176, 170, 164], .42), mittlere: S([46, 43, 43], [128, 123, 119], .24), kleine: S([44, 41, 42], [80, 76, 75], .2), unter: { c: [122, 116, 110] } },
  schwanzfedern: { alle: S([36, 34, 35], [66, 63, 63], .12), innen: { c: [38, 36, 37] }, aussen: S([40, 38, 38], [84, 80, 78], .14) },
  wesen: { lied: "floete", schwanz: .45, gang: "laufen", schlag: 7, wippen: .2, gewichte: { singen: 1.8, picken: 3 } },
  kleider: { w: {
    schnabel: { oben: [150, 114, 56], unten: [198, 150, 66], spitze: [70, 56, 42], spitzeab: .72 }, auge: { ring: [104, 90, 76] }, beinfarbe: [96, 74, 58],
    farben: { kopf: [82, 70, 60], ruecken: [84, 72, 62], schulter: [84, 72, 62], buerzel: [84, 73, 63], oberschwanz: [72, 62, 54], brust: [82, 70, 61], bauch: [92, 81, 72], flanke: [84, 73, 64], steiss: [96, 85, 76], hose: [100, 88, 78], kehle: [98, 85, 73], kinn: [108, 95, 82], halsseite: [82, 70, 60], nacken: [80, 68, 59], scheitel: [76, 64, 55], zuegel: [66, 55, 47], ohr: [84, 72, 61], wange: [90, 77, 66] },
    muster: { ruecken: { art: "saum", farbe: [112, 99, 87], staerke: .4 }, schulter: { art: "saum", farbe: [118, 104, 92], staerke: .45 }, kehle: { art: "strich", farbe: [62, 51, 43], staerke: .5, abstand: .2, gross: .7 } },
    extra(o) { schuppen(o, [166, 154, 139], .55); const m = halbmond(o, [186, 172, 154], 3.32, .88); /* bräunlich gewölkt */ if (m > .4 && o.zufall > .45) o.m = { ...o.m, art: "saum", farbe: [128, 112, 97], staerke: .55 }; },
    schwinge: { hand: S([80, 68, 58], [138, 124, 110], .22), arm: S([78, 66, 57], [158, 143, 127], .26), schirm: S([78, 66, 57], [152, 137, 121], .22), handdecken: S([76, 64, 55], [130, 116, 102]), daumen: S([72, 61, 53], [118, 104, 92]), grosse: S([78, 66, 57], [160, 145, 129], .28), mittlere: S([80, 68, 58], [138, 124, 109], .22), kleine: S([82, 70, 60], [110, 97, 85]), unter: { c: [150, 134, 116] } },
    schwanzfedern: { alle: S([64, 54, 47], [92, 80, 70], .12), innen: { c: [66, 56, 48] }, aussen: S([68, 58, 50], [106, 93, 81], .14) } } },
};
