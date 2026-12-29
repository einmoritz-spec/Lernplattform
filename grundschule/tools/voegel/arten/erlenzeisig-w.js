/* braucht: erlenzeisig */
/* Erlenzeisig, Weibchen: ohne schwarze Kappe, graugrün, überall gestrichelt */
{
  const m = ARTEN.erlenzeisig;
  art("erlenzeisig-w", { ...m, name: m.name.replace(/,.*| Männchen/, "") + ", Weibchen", 
    farbe: zonen([[strich([[.9, .30], [.2, .42], [-.7, .30]], .09), "#b8ae6a", "#c4ba78"], [p => p.s > .76 && p.ky > .1, "#73704a", "#7f7c55", { muster: ["#45432c", 1, .22] }], [p => p.v > .22 && p.x < -1.7, "#a89e44", "#b4aa52"], [p => p.v > .22, "#6e6c45", "#7a7850", { muster: ["#3d3c26", 1, .24] }], [p => p.s > .76 || p.y > 3.0, "#b7b186", "#c3bd94", p => p.w > .45 ? { muster: ["#5b583c", 1, .22] } : {}], [immer, "#d8d5c4", "#e3e0d2", p => p.w > .5 ? { muster: ["#4d4a38", 1, .26], l: 1.3 } : {}]], .58) });
}
