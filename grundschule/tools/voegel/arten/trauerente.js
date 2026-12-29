/* braucht: schellente */
/* Trauerente. 48 cm, Spannweite 78 cm. Meist weit draußen in langen Reihen: Männchen ganz schwarz mit gelbem Schnabelfleck, Weibchen dunkelbraun mit hellen Wangen */
{
  art("trauerente", nach(ARTEN.schellente, 1.04, { name: "Trauerente", latein: "Melanitta nigra", laenge: 48, auge: { farbe: "#24170f", ring: "#c9a83a", pupille: .5 }, schnabel: { laenge: 4.8, farbe: (t, h) => t > .12 && t < .72 && h > .55 ? "#d8a530" : "#1a1a1c" }, schwanz: { laengen: [9.4, 8.8, 8, 7, 6, 5], spitz: true },
    farbe: zonen([[immer, "#18181b", "#242428", { glanz: .5 }]], .6), schwinge: schwingen({ HS: "#2b2b2d", x: ["#1a1a1d", "#27272b", { glanz: .4 }] }, { HS: "#77777a", x: "#2a2a2d" }) }));
  art("trauerente-w", nach(ARTEN["schellente-w"], 1.04, { name: "Trauerente, Weibchen", latein: "Melanitta nigra", laenge: 45, auge: { farbe: "#24170f", ring: "#4a3a30", pupille: .5 }, schnabel: { laenge: 4.6, farbe: () => "#26262a" }, schwanz: { laengen: [8.8, 8.2, 7.6, 6.8, 6, 5], spitz: true },
    farbe: zonen([[p => p.s > .74 && p.ky > .16 + p.kx * .10, "#33271f", "#41332a"], [p => p.s > .68, "#aa9c8b", "#b9ac9c"], [immer, "#3f3129", "#4d3e35", { saum: ["#65544a", .12] }]], .6), schwinge: schwingen({ HS: "#332822", x: ["#3f3129", "#4d3e35", { saum: ["#665549", .1] }] }, { HS: "#85807a", x: "#4b3e36" }) }));
}
