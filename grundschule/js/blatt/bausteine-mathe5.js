/* Arbeitsblatt – Bruchteile: Halbe, Viertel, Dreiviertel an Flächen
   (Lehrpläne Klasse 3/4: einfache Brüche ½, ¼, ¾ im Zusammenhang mit Größen; Teile müssen gleich groß sein) */
(() => {
"use strict";
const { txt, S, FARBE, PT, r2, zufall: z, mischen, baustein, raster } = AB;
const L = FARBE.loes, FUELL = "#9ec5f0", FUELL_L = "#f7c6c2";

const BRUCH = { "1/2": [1, 2], "1/4": [1, 4], "3/4": [3, 4] };
const ANW = { anmalen: "Male den Bruchteil an.", erkennen: "Welcher Teil ist gefärbt? Schreibe den Bruch.", pruefen: "Ist der Bruchteil richtig gefärbt? Kreuze an." };
const FORMEN = [["kreis", "Kreis"], ["rechteck", "Rechteck"], ["streifen", "Streifen"]];

/* gestapelter Bruch, Mitte bei cx, Bruchstrich auf Höhe y */
function bruchSvg(cx, y, zaehler, nenner, o) {
  const fs = o.size * PT, w = fs * .75;
  return txt(cx, y - fs * .18, String(zaehler), { ...o, anchor: "mitte" }) + S.linie(cx - w / 2, y, cx + w / 2, y, { farbe: o.farbe || FARBE.tinte, d: .35 }) + txt(cx, y + fs * .82, String(nenner), { ...o, anchor: "mitte" });
}
/* Teilung in n Teile; ungleich = absichtlich verschieden große Teile */
function anteile(n, gleich) {
  if (gleich) return Array(n).fill(1 / n);
  const roh = n === 2 ? [.66, .34] : mischen([.4, .3, .18, .12]).slice(0, n);
  const s = roh.reduce((a, b) => a + b, 0); return roh.map(v => v / s);
}
function form(it, x0, y0, g, loes, mitLoes) {
  const fill = i => it.gefuellt.includes(i) ? FUELL : mitLoes && it.anmalen && i < it.zaehler ? FUELL_L : "none";
  let svg = "";
  if (it.form === "kreis") {
    const r = g / 2, cx = x0 + r, cy = y0 + r; let a = -Math.PI / 2;
    it.teile.forEach((t, i) => {
      const b = a + t * 2 * Math.PI, gr = t > .5 ? 1 : 0;
      const p = `M${r2(cx)} ${r2(cy)}L${r2(cx + r * Math.cos(a))} ${r2(cy + r * Math.sin(a))}A${r2(r)} ${r2(r)} 0 ${gr} 1 ${r2(cx + r * Math.cos(b))} ${r2(cy + r * Math.sin(b))}Z`;
      svg += `<path d="${p}" fill="${fill(i)}" stroke="${FARBE.linie}" stroke-width=".4" stroke-linejoin="round"/>`; a = b;
    });
    return { svg, w: g, h: g };
  }
  const quer = it.form === "streifen", w = quer ? g * 1.9 : g * 1.3, h = quer ? g * .42 : g * .9;
  // Viertel im Rechteck abwechselnd als 2 × 2 oder in Streifen
  if (it.form === "rechteck" && it.nenner === 4 && it.gitter && it.gleich) {
    [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j], k) => { svg += S.rect(x0 + i * w / 2, y0 + j * h / 2, w / 2, h / 2, { fill: fill(k), d: .4 }); });
    return { svg, w, h };
  }
  let xx = x0;
  it.teile.forEach((t, i) => { svg += S.rect(xx, y0, w * t, h, { fill: fill(i), d: .4 }); xx += w * t; });
  return { svg, w, h };
}
function bruchGen(d) {
  if (!d.anw || Object.values(ANW).includes(d.anw)) d.anw = ANW[d.modus || "anmalen"];
  const br = (d.brueche || ["1/2", "1/4"]).filter(b => BRUCH[b]), fo = (d.formen || ["kreis", "rechteck"]).filter(f => FORMEN.some(x => x[0] === f));
  if (!br.length) br.push("1/2"); if (!fo.length) fo.push("kreis");
  // alle Kombinationen aus Bruch und Form gemischt, dann der Reihe nach verwenden
  const n0 = d.n || 6, gl = mischen(Array.from({ length: n0 }, (_, i) => i % 2 === 0));
  const kombi = mischen(br.flatMap(b => fo.map(f => [b, f])));
  d.items = Array.from({ length: d.n || 6 }, (_, i) => {
    const [b, f] = kombi[i % kombi.length], [zaehler, nenner] = BRUCH[b];
    // beim Prüfen: etwa die Hälfte ungleich geteilt (Teile nicht gleich groß)
    const gleich = d.modus !== "pruefen" || gl[i];
    const teile = anteile(nenner, gleich);
    const gefuellt = d.modus === "anmalen" ? [] : mischen([...Array(nenner).keys()]).slice(0, zaehler);
    return { b, zaehler, nenner, form: f, teile, gefuellt, gleich, gitter: z(0, 1) === 1, anmalen: d.modus === "anmalen" };
  });
  d.items = mischen(d.items);
}
baustein("bruchteile", {
  name: "Bruchteile", kat: "mathe", such: "bruch brüche bruchteile halbe viertel dreiviertel hälfte anteil teile färben anmalen",
  ic: "M12 3a9 9 0 1 0 .01 0M12 3v18M3 12h9",
  neu: () => ({ anw: ANW.anmalen, modus: "anmalen", brueche: ["1/2", "1/4"], formen: ["kreis", "rechteck"], n: 6, sp: 3 }),
  anw: ANW.anmalen,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["anmalen", "Bruchteil anmalen"], ["erkennen", "Bruch aufschreiben"], ["pruefen", "Gleich große Teile? Prüfen"]], gen: true },
    { t: "eigen", k: "brueche", l: "Brüche", html: d => `<div class="ab-seg mehr" data-mehrliste="brueche">${[["1/2", "Halbe"], ["1/4", "Viertel"], ["3/4", "Dreiviertel"]].map(([v, n]) => `<button data-v="${v}" class="${(d.brueche || []).includes(v) ? "an" : ""}">${n}</button>`).join("")}</div>` },
    { t: "eigen", k: "formen", l: "Formen", html: d => `<div class="ab-seg mehr" data-mehrliste="formen">${FORMEN.map(([v, n]) => `<button data-v="${v}" class="${(d.formen || []).includes(v) ? "an" : ""}">${n}</button>`).join("")}</div>` },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 12, gen: true }, { t: "zahl", k: "sp", l: "Spalten", min: 1, max: 4 }, ...AB.FRAGE_FELDER("Warum müssen die Teile gleich groß sein?"), { t: "wuerfel" }],
  stufen: { leicht: { modus: "anmalen", brueche: ["1/2"], formen: ["kreis", "rechteck"] }, mittel: { modus: "erkennen", brueche: ["1/2", "1/4"], formen: ["kreis", "rechteck", "streifen"] }, knifflig: { modus: "pruefen", brueche: ["1/2", "1/4", "3/4"], formen: ["kreis", "rechteck", "streifen"] } },
  gen: bruchGen,
  render(d, c) {
    if (!d.items) bruchGen(d);
    const its = d.items, sp = Math.max(1, Math.min(d.sp || 3, its.length)), gap = 6, cw = (c.w - gap * (sp - 1)) / sp;
    const o = { fam: c.fam, size: c.size }, fs = c.size * PT, g = Math.min(cw * .5, 26), unten = d.modus === "pruefen" ? fs * 2.2 : fs * 2.6;
    const zh = g + 3 + unten, R = Math.ceil(its.length / sp);
    let svg = ""; const br = [];
    its.forEach((it, i) => {
      const s = i % sp, r = Math.floor(i / sp), x0 = s * (cw + gap), y0 = r * (zh + 4);
      if (!i) svg += `<rect data-bsp="1" x="${r2(x0)}" y="${r2(y0)}" width="${r2(cw)}" height="${r2(zh)}" fill="none" stroke="none"/>`; // Beispiel = ganzer erster Bruch
      const f0 = form(it, 0, 0, g, c.loes, c.loes);
      svg += `<g transform="translate(${r2(x0 + (cw - f0.w) / 2)} ${r2(y0 + (g - f0.h) / 2)})">${f0.svg}</g>`;
      const yb = y0 + g + 3 + fs * .9, mx = x0 + cw / 2;
      if (d.modus === "anmalen") {
        const w1 = AB.txtBreite("Male", o), w3 = AB.txtBreite("an.", o), gp = fs * .35, wF = fs * .8, xs = mx - (w1 + wF + w3 + 2 * gp) / 2;
        svg += txt(xs, yb + fs * .3, "Male", o) + bruchSvg(xs + w1 + gp + wF / 2, yb - fs * .05, it.zaehler, it.nenner, o) + txt(xs + w1 + 2 * gp + wF, yb + fs * .3, "an.", o);
      } else if (d.modus === "erkennen") {
        const bw = fs * 1.5;
        svg += S.rect(mx - bw / 2, yb - fs * 1.05, bw, fs * 1.05, { d: .3, rx: .8 }) + S.linie(mx - bw * .35, yb + .1, mx + bw * .35, yb + .1, { d: .35 }) + S.rect(mx - bw / 2, yb + .9, bw, fs * 1.05, { d: .3, rx: .8 });
        if (c.loes) svg += bruchSvg(mx, yb + .1, it.zaehler, it.nenner, { ...o, farbe: L });
      } else {
        const fsk = c.size * .85, ok = { fam: c.fam, size: fsk }, kb = fsk * PT * .85, y1 = yb + fs * .1;
        const tIst = "Ist", wIst = AB.txtBreite(tIst + " ", ok), wFr = fsk * PT * .9, tGef = " gefärbt?", wG = AB.txtBreite(tGef, ok), ges = wIst + wFr + wG, xs = mx - ges / 2;
        svg += txt(xs, y1 - fs * .35, tIst, ok) + bruchSvg(xs + wIst + wFr / 2, y1 - fs * .7, it.zaehler, it.nenner, ok) + txt(xs + wIst + wFr, y1 - fs * .35, tGef, ok);
        const yj = y1 + fs * 1.05;
        [["ja", true], ["nein", false]].forEach(([t, v], j) => {
          const xx = mx - 16 + j * 17;
          svg += S.rect(xx, yj - kb, kb, kb, { d: .3, rx: .4 }) + txt(xx + kb + 1.2, yj - .2, t, ok);
          if (c.loes && it.gleich === v) svg += S.pfad(`M${r2(xx + .5)} ${r2(yj - kb + .5)}l${r2(kb - 1)} ${r2(kb - 1)}M${r2(xx + kb - .5)} ${r2(yj - kb + .5)}l${r2(1 - kb)} ${r2(kb - 1)}`, { farbe: L, d: .5 });
        });
      }
      if (s === sp - 1 || i === its.length - 1) br.push(y0 + zh);
    });
    void raster;
    return { h: R * (zh + 4) - 4, svg, br };
  },
});
// Forscherfrage unter dem Baustein
{ const def = AB.B.bruchteile, orig = def.render; def.render = function (d, c) { const r = orig.call(this, d, c), f = AB.forscher(d, c, r.h); return f.h ? { h: r.h + f.h, svg: r.svg + f.svg, br: [...(r.br || []), r.h, ...f.br] } : r; }; }
})();
