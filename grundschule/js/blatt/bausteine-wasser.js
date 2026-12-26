/* Arbeitsblatt – Wasser (Sachunterricht): Mein Modell, Wohin läuft das Wasser?
   Modellieren nach Lange u. a. 2014 und Lange-Schubert u. a. 2016 (S. 36–40), Bodenversuch nach Lange-Schubert u. a. 2016 (S. 37–38),
   Versickerung nach derselben Quelle (S. 31). Die Sprechblasen zum Wasser stehen beim Baustein „Was denkt ihr?“ (bausteine-luft.js). Zeichnungen: eigene. */
(() => {
"use strict";
const { txt, satz, S, FARBE, PT, r2, baustein } = AB;
const T = (t, o, c) => AB.satzSprache ? AB.satzSprache(t, o, c) : satz(t, o);
const L = FARBE.loes, G = "#222", fsz = c => c.size * PT;
const pf = (d, o = {}) => `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .45}" stroke-linecap="round" stroke-linejoin="round"/>`;
const kr = (x, y, r, o = {}) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .45}"/>`;
const re = (x, y, w, h, o = {}) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${o.rx ?? 1.6}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .45}"/>`;
const satzT = (c, s, x, y, w, o = {}) => T(s, { w, fam: c.fam, size: o.size || c.size, x0: x, y0: y, lh: 1.3, farbe: o.farbe, align: o.align }, c);
const tropfen = (x, y, k = 1) => pf(`M${r2(x)} ${r2(y - 2.6 * k)} q${r2(2 * k)} ${r2(2.6 * k)} ${r2(1.7 * k)} ${r2(3.6 * k)} a${r2(1.8 * k)} ${r2(1.8 * k)} 0 1 1 ${r2(-3.4 * k)} 0 q${r2(-.3 * k)} ${r2(-k)} ${r2(1.7 * k)} ${r2(-3.6 * k)}z`, { d: .5, fill: "#fff" });
/* Nummer im Kreis mit Text daneben */
function schritt(c, nr, text, y) {
  const t = satzT(c, text, 12, y + 1.2, c.w - 12), h = Math.max(9, t.h + 1.2);
  return { svg: (c.aufgabeNr ? txt(1.5, y + 6.6, AB.teilName(nr - 1), { fam: c.fam, size: c.size }) : kr(5, y + 4.4, 4, { d: .6 }) + txt(5, y + 6.6, String(nr), { fam: c.fam, size: c.size, anchor: "mitte" })) + t.svg, h };
}

/* =====================================================================
   1. Mein Modell – vorher und nachher zeichnen
   ===================================================================== */
function anker(x, y, art) {     // Bezugsgröße 36 x 24
  let s = "";
  if (art === "pfuetze") s = pf("M2 20 H34", { d: .6 }) + pf("M7 20 q2 -4.5 12 -4 q11 -.5 12 4z", { d: .6, fill: "#dfe5ea" }) + pf("M12 18.4 h6 M21 18.8 h4", { d: .35 }) + kr(28, 6, 3, { d: .6 }) + pf("M28 .8 v1.6 M28 9.6 v1.6 M22.8 6 h1.6 M31.6 6 h1.6 M24.4 2.4 l1.2 1.2 M30.4 8.4 l1.2 1.2 M31.6 2.4 l-1.2 1.2 M25.6 8.4 l-1.2 1.2");
  if (art === "tafel") s = re(2, 2, 30, 19, { rx: 1.2, d: .7 }) + pf("M6 8 q6 -3 12 0 t10 -1 q0 4 -3 5 q-6 2 -10 0 t-9 0z", { d: .4, fill: "#dfe5ea", farbe: "#777" }) + pf("M2 21 h30 M9 21 v2.5 M25 21 v2.5", { d: .6 }) + re(22, 14, 8, 4.5, { d: .6, fill: "#fff", rx: 1 });
  if (art === "dose") s = pf("M11 5 v15 q0 2.5 7 2.5 t7 -2.5 V5", { d: .7 }) + `<ellipse cx="18" cy="5" rx="7" ry="2.2" fill="#fff" stroke="${G}" stroke-width=".7"/>` + pf("M16.5 4.6 h3", { d: .6 }) + tropfen(14.5, 11, .75) + tropfen(21, 14, .9) + tropfen(16.5, 18.5, .65) + tropfen(22.5, 8.5, .55);
  if (art === "regen") s = pf("M9 11 a5 5 0 0 1 1 -9.9 a7 7 0 0 1 12.5 .6 a5.5 5.5 0 0 1 3.5 9.3z", { d: .7, fill: "#fff" }) + pf("M11 14 l-1.5 4 M17 14 l-1.5 4 M23 14 l-1.5 4 M14 18 l-1.2 3.2 M20 18 l-1.2 3.2", { d: .6 }) + pf("M3 23 H32", { d: .6 });
  return `<g transform="translate(${r2(x)} ${r2(y)})">${s}</g>`;
}
const MOD = {
  regen: ["Wie entsteht Regen, und was passiert mit dem Wasser?", "Wasser verdunstet. Weiter oben kühlt der Wasserdampf ab und wird zu Tröpfchen. Werden die Tropfen zu schwer zum Schweben, regnet es. Der Regen versickert, fließt ab oder verdunstet wieder."],
  pfuetze: ["Wo ist die Pfütze hin?", "Ein Teil ist verdunstet und jetzt als unsichtbarer Wasserdampf in der Luft. Ein Teil kann versickert sein."],
  tafel: ["Die Tafel war nass. Wo ist das Wasser jetzt?", "Das Wasser ist verdunstet. Es ist als unsichtbarer Wasserdampf in der Luft."],
  dose: ["Woher kommen die Tropfen an der kalten Dose?", "In der Luft ist unsichtbarer Wasserdampf. An der kalten Dose wird er wieder flüssig."] };
const PRUEF = ["Ich habe Pfeile gezeichnet.", "Ich habe Wörter dazugeschrieben.", "Ich zeige auch, was man nicht sehen kann.", "Es passt zu unseren Versuchen.", "Alles Wichtige ist dabei."];
const EINS = "So denke ich am Anfang. Zeichne.", ZWEI = "So denke ich jetzt. Zeichne noch einmal.", PRUEFE = "Prüfe dein Modell.", BSP = "Zum Beispiel:";
const MM_ANW = "Zeichne, wie du es dir vorstellst.";
baustein("modellblatt", {
  name: "Mein Modell", kat: "sache", versteckt: true, ohneBeispiel: true, such: "modell modellieren zeichnen vorstellung wasser wasserkreislauf regen pfütze tafel dose verdunsten kondensieren vorher nachher",
  ic: "M4 4h16v7H4zM4 13h16v7H4zM7 8l3-2 3 2 4-3",
  neu: () => ({ anw: MM_ANW, sym: ["zeichnen"], thema: "regen", frage: "Wohin geht das Wasser beim Wäschetrocknen?", pruefen: true }),
  anw: MM_ANW,
  f: [
    { t: "wahl", k: "thema", l: "Frage", o: [["regen", "Regen"], ["pfuetze", "Pfütze"], ["tafel", "Nasse Tafel"], ["dose", "Kalte Dose"], ["eigene", "Eigene"]], std: "regen" },
    { t: "text", k: "frage", l: "Eigene Frage", wenn: d => d.thema === "eigene" },
    { t: "an", k: "pruefen", l: "Prüfliste darunter", standard: true },
  ],
  render(d, c) {
    const halb = c.w < 120, eng = halb && !!AB.blattSprache(c), br = [], M = MOD[d.thema], frage = d.thema === "eigene" ? String(d.frage || "") : (M || MOD.regen)[0];
    let s = "", y = 0;
    const qo = { size: c.size * (halb ? 1.1 : 1.2) };
    if (d.thema === "eigene") {
      const q = satzT(c, frage, 5, 4, c.w - 10, { ...qo, align: "mitte" }), h = Math.max(16, q.h + 8);
      s += re(.3, .3, c.w - .6, h, { rx: 4, d: .7 }) + q.svg; y = h;
    } else if (halb && AB.blattSprache(c)) {   // mit Lesehilfe ohne Bild, sonst wird die halbe Spalte zu hoch für eine Seite
      const q = satzT(c, frage, 4, 4, c.w - 8, { ...qo, align: "mitte" }), h = q.h + 8;
      s += re(.3, .3, c.w - .6, h, { rx: 4, d: .7 }) + q.svg; y = h;
    } else if (halb) {
      const q = satzT(c, frage, 4, 23, c.w - 8, { ...qo, align: "mitte" }), h = 23 + q.h + 3;
      s += re(.3, .3, c.w - .6, h, { rx: 4, d: .7 }) + `<g transform="translate(${r2(c.w / 2 - 36 * .375)} 2) scale(.75)">${anker(0, 0, d.thema)}</g>` + q.svg; y = h;
    } else {
      const probe = satzT(c, frage, 46, 0, c.w - 52, qo), h = Math.max(31, probe.h + 10);
      s += re(.3, .3, c.w - .6, h, { rx: 4, d: .7 }) + anker(5, (h - 24) / 2, d.thema) + satzT(c, frage, 46, (h - probe.h) / 2, c.w - 52, qo).svg; y = h;
    }
    y += eng ? 4 : 6; br.push(y - 2);
    for (const [nr, text] of [[1, EINS], [2, ZWEI]]) {
      const t = schritt(c, nr, text, y); s += t.svg; y += t.h + 2;
      /* Höhen so gewählt, dass der Baustein auch in halber Breite auf eine Seite passt (mit Lesehilfe flacher) */
      let h = AB.blattSprache(c) ? (halb ? 24 : 40) : (halb ? 40 : 56), loesung = "";
      if (c.loes && nr === 2 && M) {
        const b = satzT(c, BSP, 4, y + 4, c.w - 8, { farbe: L }), m = satzT(c, M[1], 4, y + 5 + b.h, c.w - 8, { farbe: L, size: c.size * (halb ? .85 : 1) });
        loesung = b.svg + m.svg; h = Math.max(h, b.h + m.h + 8);   // Kasten wächst mit, wenn die Lösung länger ist
      }
      s += re(.3, y, c.w - .6, h, { rx: 3, d: .45, farbe: "#666" }) + loesung;
      y += h + (eng ? 3 : 6); br.push(y - 2);
    }
    if (d.pruefen !== false) {
      const t = satzT(c, PRUEFE, 0, y, c.w); s += t.svg; y += t.h + 3;
      const sp = halb ? 1 : 2, je = halb ? PRUEF.length : 3, cw = halb ? c.w : 92, spalten = [y, y];
      PRUEF.forEach((p, i) => {
        const k = sp === 1 ? 0 : Math.floor(i / je), x = k * 92, z = satzT(c, p, x + 8, spalten[k] + .4, (k ? c.w - 92 : cw) - (halb ? 8 : 10), { size: c.size * (halb ? .78 : .85) });
        s += re(x, spalten[k], 5.4, 5.4, { d: .5, rx: 1.1 }) + z.svg; spalten[k] += Math.max(halb ? 6.5 : 9, z.h + (eng ? .6 : halb ? 2 : 3));
      });
      y = Math.max(...spalten);
    }
    return { h: y, svg: s, br };
  },
});

/* =====================================================================
   2. Wohin läuft das Wasser? – Erde, Sand, Kies und Ton vergleichen
   ===================================================================== */
// [Material, Rang in der Lösung, Füllhöhe im Messbecher in der Lösung]
const BODEN = [["Erde", 3, 8], ["Sand", 2, 13], ["Kies", 1, 18], ["Ton", 4, 1.5]];
function fuellung(art) {   // im Becher, x 8..28, y 20..34
  let s = ""; const rnd = (i, m) => ((i * 73 + 31) % m) / m;
  if (art === "Erde") for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const x = 10.6 + k * 2.9 + (r % 2) * 1.3 + rnd(r * 6 + k, 7) * .6, y = 22.5 + r * 3.2 + rnd(r + k * 5, 11) * .7, a = 1 + rnd(r * 3 + k, 5) * .5; s += pf(`M${r2(x - a)} ${r2(y)} l${r2(a * .7)} ${r2(-a * .8)} l${r2(a)} ${r2(a * .25)} l${r2(a * .3)} ${r2(a * .8)} l${r2(-a * 1.1)} ${r2(a * .45)} z`, { d: .35, fill: (r + k) % 3 ? "#9aa0a6" : "#555" }); }
  if (art === "Sand") for (let r = 0; r < 9; r++) for (let k = 0; k < 13; k++) s += kr(9.4 + k * 1.4 + (r % 2) * .7, 21 + r * 1.45, .22, { fill: "#555", d: .1 });
  if (art === "Kies") [[11, 31, 2.6, 2], [16.5, 31.5, 3, 2.1], [23, 31, 2.8, 2.2], [13.5, 27, 3, 2.2], [20, 27.5, 3.2, 2], [25.5, 27, 2, 1.8], [11, 23, 2.4, 1.9], [17, 23, 3, 2.1], [23.5, 23, 2.8, 2]].forEach(([x, y, a, b]) => s += `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#fff" stroke="${G}" stroke-width=".45"/>`);
  if (art === "Ton") s += `<path d="M9.3 21 H26.7 L25.4 33.5 H10.6z" fill="#c3c9cf" stroke="none"/>` + pf("M12 24 q3 1.5 6 0 M19 29 q3 -1 5 .5 M13 31 h3", { d: .35, farbe: "#666" });
  return s;
}
function aufbau(x, y, art, k, hoch) {   // Becher mit Löchern über einem Messbecher, Bezugsgröße 36 x 66
  let s = tropfen(14, 5, 1.1) + tropfen(18, 10, 1.1) + tropfen(22, 5, 1.1);
  s += fuellung(art) + pf("M6 14 H30 L27 35 H9z", { d: .75 }) + pf("M8 20 H28", { d: .35, farbe: "#888" });
  for (const px of [13, 18, 23]) s += kr(px, 35, .55, { fill: G });
  if (hoch) s += `<rect x="10.6" y="${r2(62.6 - hoch)}" width="14.8" height="${r2(hoch)}" fill="${L}" opacity=".35"/>` + pf(`M10.4 ${r2(62.6 - hoch)} h15.2`, { farbe: L, d: .7 });
  s += pf("M10 41 V61 q0 2.5 2.5 2.5 h11 q2.5 0 2.5 -2.5 V41", { d: .75 }) + pf("M8.5 41 h19", { d: .75 });
  for (const yy of [46, 50.5, 55, 59.5]) s += pf(`M10 ${yy} h3.5`, { d: .4 });
  return `<g transform="translate(${r2(x)} ${r2(y)}) scale(${r2(k * 1000) / 1000})">${s}</g>`;
}
const V_ANW = "Gieße in jeden Becher gleich viel Wasser.";
const V1 = "Vermute: Wo tropft es zuerst? Schreibe 1, 2, 3, 4.", V2 = "Beobachte und schreibe. Tropft nichts, mach einen Strich.",
  V3 = "Wie viel Wasser ist unten? Male es oben in die Gläser.", WEIL = "Ich glaube, das liegt daran, dass", MEIST = "So ist es meistens: Zwischen großen Körnern sind große Lücken. Dort läuft das Wasser schnell hindurch.";
baustein("versickern", {
  name: "Wohin läuft das Wasser?", kat: "sache", versteckt: true, such: "wasser versickern grundwasser boden erde sand kies ton versuch forscher durchlässig regen",
  ic: "M6 3h12l-2 8H8zM9 14h.01M12 13h.01M15 14h.01M8 17v4h8v-4",
  neu: () => ({ anw: V_ANW, sym: ["forschen"] }),
  anw: V_ANW,
  f: [],
  warnung: () => "Für den Aufbau: In jeden Becher kommt zuerst ein Stück Tuch, damit nichts durch die Löcher fällt.",
  render(d, c) {
    const halb = c.w < 120, eng = halb && !!AB.blattSprache(c), cw = c.w / 4, k = Math.min(1, (cw - 3) / 36) * (eng ? .8 : 1), br = [];
    let s = "", y = 0;
    const namen = BODEN.map(([n], i) => satzT(c, n, i * cw + 1, 66 * k + 5, cw - 2, { align: "mitte", size: c.size * (halb ? .95 : 1.15) }));
    const kh = 66 * k + 5 + Math.max(...namen.map(t => t.h)) + 3;
    BODEN.forEach(([n, , hoch], i) => { s += re(i * cw + .8, 0, cw - 1.6, kh, { rx: 3, d: .4, farbe: "#888" }) + aufbau(i * cw + (cw - 36 * k) / 2, 2, n, k, c.loes ? hoch : 0) + namen[i].svg; });
    y = kh + 8; br.push(y - 4);
    const R = halb ? 5 : 6.5;
    for (const [nr, text, loes] of [[1, V1, false], [2, V2, true]]) {
      const t = schritt(c, nr, text, y); s += t.svg; y += t.h + 3;
      BODEN.forEach(([, rang], i) => {
        const x = i * cw + cw / 2; s += kr(x, y + R, R, { d: .6 });
        if (loes && c.loes) s += txt(x, y + R + fsz(c) * .36, String(rang), { fam: c.fam, size: c.size * 1.1, anchor: "mitte", farbe: L });
      });
      y += 2 * R + (eng ? 3 : 6); br.push(y - 1.5);
    }
    s += `<rect data-bsp="1" x="${r2(0)}" y="${r2(0)}" width="${r2(cw)}" height="${r2(y)}" fill="none" stroke="none"/>`; // Beispiel = erster Boden, Becher und Platz
    const t3 = schritt(c, 3, V3, y); s += t3.svg; y += t3.h + 6;
    const w = satzT(c, WEIL, 0, y, c.w), einzeile = !halb && w.h < fsz(c) * 2;
    s += w.svg; y += einzeile ? fsz(c) * 1.1 : w.h + 8;
    if (einzeile) s += S.linie(AB.txtBreite(WEIL, { fam: c.fam, size: c.size }) + 4, y + 1, c.w, y + 1, { d: .3 });
    const start = y;
    const nL = eng ? 2 : 3;   // halbe Breite mit Lesehilfe: eine Schreiblinie weniger
    y = start + 1 + (nL - 1) * 12 + 2;
    /* mit Lösung ohne Schreiblinien, damit keine Linie durch den Text läuft */
    if (c.loes) { const oben = einzeile ? start + 4 : start - 4, t = satzT(c, MEIST, 2, oben, c.w - 4, { farbe: L, size: c.size * .9 }); s += t.svg; y = Math.max(y, oben + t.h + 2); }
    else for (let i = einzeile ? 1 : 0; i < nL; i++) s += S.linie(0, start + 1 + i * 12, c.w, start + 1 + i * 12, { d: .3 });
    return { h: y, svg: s, br };
  },
});

AB.festeTexte = [...(AB.festeTexte || []), ...Object.values(MOD).flat(), ...PRUEF, EINS, ZWEI, PRUEFE, BSP, ...BODEN.map(b => b[0]), V1, V2, V3, WEIL, MEIST];

/* ---------- Im Editor: Sachunterricht → Wasser ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "wasser", themaName: "Wasser", eintraege: [
  E("Mein Modell: Regen", "modellblatt", { thema: "regen" }),
  E("Mein Modell: Pfütze", "modellblatt", { thema: "pfuetze" }),
  E("Mein Modell: Nasse Tafel", "modellblatt", { thema: "tafel" }),
  E("Mein Modell: Kalte Dose", "modellblatt", { thema: "dose" }),
  E("Wohin läuft das Wasser?", "versickern", {}),
  E("Was denkt ihr? Kalte Dose", "denkblasen", { thema: "dose" }),
  E("Was denkt ihr? Pfütze", "denkblasen", { thema: "pfuetze" }),
  E("Was denkt ihr? Regen", "denkblasen", { thema: "regen" }),
] });
})();
