/* Arbeitsblatt – Reflexionskarten (Satzanfänge zum Ausschneiden, mit Schreiblinien) */
(() => {
"use strict";
const { satz, S, FARBE, baustein } = AB;
const SAETZE = ["Es ist mir leicht gefallen …", "Es ist mir schwer gefallen …", "Es hat mir gefallen …", "Mir hat es geholfen …", "Ich wünsche mir …", "Ich nehme mit …",
  "Gewachsen bin ich an …", "Ich merke mir …", "Ich habe gelernt …", "Beim nächsten Mal …", "Aufgefallen ist mir …", "Ich frage mich …", "Gefallen hat mir …", "Nicht gefallen hat mir …",
  "Besonders wichtig war …", "Mein Arbeitstempo war …", "Mein Highlight war …", "Daran möchte ich noch arbeiten …", "Darüber möchte ich noch mehr erfahren …", "Bedanken möchte ich mich …",
  "Mein Ziel ist …", "Mein Tipp ist …", "Gut geklappt hat …", "Ich hatte Probleme bei …", "Es hat mich überrascht, dass …", "Ich hatte Zeitprobleme, weil …", "Die Partnerarbeit fand ich …", "Die Gruppenarbeit fand ich …"];
const FARBEN = { beige: ["#f6ecd9", "#c9b48a"], blau: ["#e1eefb", "#8fb4d9"], weiss: ["none", FARBE.linie] };
const reflFarbe = f => {
  if (FARBEN[f]) return FARBEN[f];
  const kf = AB.kastenFarben?.(f);
  return kf ? [kf.fill, kf.farbe] : FARBEN.beige;
};
baustein("reflexion", {
  name: "Reflexionskarten", kat: "bewertung", ic: "M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z",
  such: "reflexion reflexionskarten satzanfänge karten lernen rückblick selbsteinschätzung feedback ich habe gelernt unterricht2go",
  neu: () => ({ farbe: "beige", sp: 2, hoehe: 32, linien: true, text: "" }),
  f: [
    { t: "farbe", k: "farbe", l: "Farbe", titel: "Kartenfarbe", standard: "beige", standardLabel: "Standard (Beige)", ohne: "weiss", ohneLabel: "Weiß (druckfreundlich)", vorschau: d => reflFarbe(d.farbe)[0] === "none" ? "#ffffff" : reflFarbe(d.farbe)[0], namen: { beige: "Beige", blau: "Blau", weiss: "Weiß" } },
    { t: "zahl", k: "sp", l: "Karten nebeneinander", min: 1, max: 4 },
    { t: "zahl", k: "hoehe", l: "Kartenhöhe (mm)", min: 14, max: 80, step: 2 },
    { t: "an", k: "linien", l: "Schreiblinien" },
    { t: "lang", k: "text", l: "Eigene Satzanfänge (je Zeile eine Karte; leer = alle 28)", zeilen: 8 },
    { t: "zahl", k: "leer", l: "Leere Karten dazu (ohne Text)", min: 0, max: 24 },
  ],
  render(d, c) {
    const liste = (d.text || "").split("\n").map(s => s.trim()).filter(Boolean), leer = Math.max(0, Math.min(24, d.leer || 0)), karten = liste.length ? [...liste, ...Array(leer).fill("")] : leer ? Array(leer).fill("") : SAETZE;
    const sp = Math.max(1, Math.min(4, d.sp || 2)), cw = c.w / sp, ch = d.hoehe || 32, [fill, rand] = reflFarbe(d.farbe);
    let svg = ""; const br = [];
    karten.forEach((t, i) => {
      const x0 = (i % sp) * cw, y0 = Math.floor(i / sp) * ch;
      svg += S.rect(x0 + .4, y0 + .4, cw - .8, ch - .8, { fill, farbe: rand, d: .35, strich: "1.6 1.2", rx: 2 });
      const s = satz(t || "X", { w: cw - 8, size: c.size * .95, fam: c.fam, align: "links", x0: x0 + 4, y0: y0 + 3 }); if (t) svg += s.svg;   // leere Karte: gleiche Linienhöhe wie eine Karte mit einer Zeile Text
      if (d.linien) for (let y = y0 + Math.max(s.h + 9, 14); y < y0 + ch - 3; y += 7) svg += S.linie(x0 + 4, y, x0 + cw - 4, y, { farbe: rand === FARBE.linie ? FARBE.hell : rand, d: .3 });
      if (i % sp === sp - 1 || i === karten.length - 1) br.push(y0 + ch);
    });
    return { h: Math.ceil(karten.length / sp) * ch, svg, br: br.slice(0, -1) };
  },
});
})();
