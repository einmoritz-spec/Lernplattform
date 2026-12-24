/* Arbeitsblatt – Tagbogen der Sonne: Weg der Sonne über den Himmel zu Beginn der vier Jahreszeiten.
   Die Bögen sind für die Mitte Deutschlands (51° nördliche Breite) berechnet: Im Sommer geht die Sonne im Nordosten auf und im Nordwesten unter,
   im Winter im Südosten und Südwesten; genau im Osten und Westen nur um den 21. März und den 23. September (Beleg: Thema Himmelsrichtungen, wissob 1). */
(() => {
"use strict";
const { LINEATUR, txt, txtBreite, S, FARBE, PT, r2, lineatur, baustein } = AB;
const ANW = "Zu welcher Jahreszeit gehört der Tagbogen der Sonne? Schreibe auf.";
const BREITE = 51, rad = Math.PI / 180;
const BOEGEN = [
  { dekl: 23.44, datum: "21. Juni", kurz: "21. 6.", jz: "Sommer", farbe: "#d9822b" },
  { dekl: 0, datum: "21. März und 23. September", kurz: "21. 3. und 23. 9.", jz: "Frühling und Herbst", farbe: "#5b8f3e" },
  { dekl: -23.44, datum: "21. Dezember", kurz: "21. 12.", jz: "Winter", farbe: "#3f78b5" },
];
const FRAGEN = ["Wann steht die Sonne mittags am höchsten?", "Wann ist der Tag am kürzesten? Woran erkennst du das im Bild?"];
const LOES = ["Am 21. Juni, zum Sommeranfang.", "Am 21. Dezember. Der Tagbogen ist am kürzesten und am flachsten."];
/* Punkte [Azimut, Höhe] vom Aufgang bis zum Untergang */
function bogen(dekl) {
  const p = BREITE * rad, d = dekl * rad, H0 = Math.acos(-Math.tan(p) * Math.tan(d)), out = [];
  for (let i = 0; i <= 48; i++) {
    const H = -H0 + 2 * H0 * i / 48, h = Math.asin(Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(H));
    out.push([180 + Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(p) - Math.tan(d) * Math.cos(p)) / rad, Math.max(0, h / rad)]);
  }
  return out;
}
baustein("tagbogen", {
  name: "Tagbogen der Sonne", kat: "sache", versteckt: true, such: "tagbogen sonne jahreszeiten sonnenstand himmelsrichtungen osten süden westen sommer winter sonnenlauf",
  ic: "M3 19h18M5 19a7 7 0 0 1 14 0M12 8.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6",
  neu: () => ({ anw: ANW, sym: ["schreiben"], himmel: true, fragen: true }),
  anw: ANW,
  f: [{ t: "an", k: "himmel", l: "Himmelsrichtungen vorgeben", standard: true }, { t: "an", k: "fragen", l: "Fragen zum Bild", standard: true }, { t: "lin", k: "lin", l: "Lineatur" }],
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, W = c.w, fz = c.size * PT, klein = W < 120, rs = klein ? 2 : 3;
    /* Datum und Schreibfeld stehen über dem höchsten Punkt; der Maßstab lässt zwischen zwei Bögen genug Platz dafür */
    const tag = b => klein ? b.kurz : b.datum, kl = Math.min(c.size * .8, (W * (klein ? .26 : .42)) / txtBreite(tag(BOEGEN[1]), { fam: c.fam, size: 1 })), bw = W * (klein ? .3 : .34), bh = klein ? fz * 1.4 + 1.5 : fz * 1.4 + 3,
      auf = rs + 1.2 + bh + 1.2 + kl * PT + 1.5, grad = Math.max(W * .45 / 70, (auf + rs) / BOEGEN[0].dekl), boden = (62.5 * grad) + auf + 2, X = az => (az - 40) / 280 * W, Y = h => boden - h * grad, yh = boden + 6;
    let svg = S.rect(0, 0, W, boden, { fill: "#f3f8fd", farbe: "none" }) + S.rect(0, boden, W, 12, { fill: "#eaf2e2", farbe: "none" }) + S.linie(0, boden, W, boden, { d: .5 });
    for (const b of BOEGEN) {
      const p = bogen(b.dekl), y0 = Y(p[24][1]), by = y0 - rs - 1.2 - bh;
      svg += S.pfad("M" + p.map(([a, h]) => `${r2(X(a))} ${r2(Y(h))}`).join("L"), { d: .7, farbe: b.farbe }) + S.kreis(X(180), y0, rs, { fill: "#ffd84d", farbe: "#e0a400", d: .4 });
      const tw = txtBreite(tag(b), { fam: c.fam, size: kl }); svg += S.rect(W / 2 - tw / 2 - 1, by - 1.6 - kl * PT * .85, tw + 2, kl * PT * 1.15, { fill: "#f3f8fd", farbe: "none" });   // Bogenlinie nicht durch das Datum
      svg += txt(W / 2, by - 1.6, tag(b), { fam: c.fam, size: kl, anchor: "mitte" }) + S.rect((W - bw) / 2, by, bw, bh, { d: .4, fill: "#fff", rx: 1 }) + (c.loes ? txt(W / 2, by + bh / 2 + fz * .35, b.jz, { ...o, size: Math.min(c.size, (bw - 3) / txtBreite(b.jz, { fam: c.fam, size: 1 })), anchor: "mitte", farbe: FARBE.loes }) : "");
    }
    let y = yh + 6;
    for (const [az, t] of [[90, "Osten"], [180, "Süden"], [270, "Westen"]]) {
      svg += S.linie(X(az), yh - 7.5, X(az), yh - 4.5, { d: .5 });
      if (d.himmel !== false) svg += txt(X(az), yh + fz * .5, t, { ...o, size: c.size * .85, b: true, anchor: "mitte" });
      else svg += S.linie(X(az) - 11, yh + 4, X(az) + 11, yh + 4, { d: .3 }) + (c.loes ? txt(X(az), yh + 3, t, { ...o, size: c.size * .85, anchor: "mitte", farbe: FARBE.loes }) : "");
    }
    const br = [y];
    if (d.fragen !== false) {
      /* Thema ab Klasse 3: nicht die Vierlinien-Lineatur aus Klasse 1 und 2 */
      const art = d.lin && LINEATUR[d.lin] ? d.lin : c.lin === "1" || c.lin === "2" ? "3" : c.lin;
      y += 4;
      FRAGEN.forEach((f, i) => {
        const s = AB.satzSprache(f, { ...o, w: W, x0: 0, y0: y }, c); svg += s.svg; y += s.h + 1;
        const Lz = lineatur(art, W, 2); svg += S.g(0, y, Lz.svg + (c.loes ? AB.loesAufLinien(LOES[i], Lz, art, { ...c, w: W }) : "")); y += Lz.h + 3; br.push(y - 1);
      });
      br.pop(); y -= 3;
    }
    return { h: y, svg, br };
  },
});
/* ---------- Im Editor: Sachunterricht → Zeit erleben und messen ---------- */
AB.themenBausteine?.find(t => t.fach === "sachunterricht" && t.thema === "zeit-kalender")?.eintraege.push({ name: "Tagbogen der Sonne", typ: "tagbogen", ic: AB.B.tagbogen.ic, d: {} });
AB.festeTexte = [...(AB.festeTexte || []), ...FRAGEN];
})();
