/* Baustein „Kurzaufgaben“: kurze Aufgaben aus Duden „Mach mit! Grammatik 3./4. Klasse“ (Daten: kartei/grammatik.js)
   Steht nicht in der Bausteinliste – man erreicht ihn über die Sammlungen „Arbeitsblätter“ von Sprache untersuchen
   und Rechtschreiben (Ansicht „Kurzaufgaben“). Mehrere gewählte Aufgaben kommen als EIN Baustein untereinander (a, b, c …).
   Wortlaut wie im Buch: Frage normal, Material kursiv, Lösung blau (in der Lösungsansicht), im Buch farbig Hervorgehobenes
   wird in der Lösung farbig. Lücken (___) bekommen in der Lösung ihr Wort. */
(() => {
"use strict";
const { baustein, satz, lineatur, LINEATUR, FARBE, PT, txt, S } = AB;
const HERKUNFT = "Quelle: Duden – Mach mit! Grammatik 3./4. Klasse";
const ORANGE = "#d9822b";
const alle = () => AB.quelleAus?.("mmg") ? [] : AB.MMG || [];
const finde = id => alle().find(x => x.id === id);
/* Wörter für die Lücken (aus der Lösung im Buch) */
const LUECKEN = { "4-3": ["kälter"], "16-1": ["diesem"], "18-6": ["seinem"], "25-1": ["größer"], "25-2": ["fressen"], "11-1": ["den", "das", "den", "das"] };

/* Text eines Blocks → Läufe: [Wort] = hervorgehoben (in der Lösung farbig), ___ = Lücke */
function laeufe(t, o) {
  const runs = [];
  String(t).split("\n").forEach((zeile, zi) => {
    if (zi) runs.push({ nl: true });
    zeile.split(/(\[[^\]]+\]|___)/).forEach(teil => {
      if (!teil) return;
      if (teil === "___") { runs.push({ luecke: o.lw, loes: o.lz?.shift() || "" }); return; }
      const m = teil.match(/^\[([^\]]+)\]$/);
      if (m) runs.push({ t: m[1], i: o.i, ...(o.loes ? { farbe: ORANGE } : {}) });
      else runs.push({ t: teil, i: o.i });
    });
  });
  return runs;
}
const loesText = a => a.b.filter(b => b[0] === "l" || b[0] === "h").map(b => b[1].replace(/\[|\]/g, "")).join("\n");
const hatLuecke = a => a.b.some(b => b[0] !== "l" && b[0] !== "h" && b[1].includes("___"));
/* Schreibzeilen: automatisch nach Länge der Lösung im Buch; Lückenaufgaben brauchen keine */
function zeilenAuto(a, c) {
  if (hatLuecke(a) && LUECKEN[a.id]) return 0;
  const t = loesText(a), proZeile = Math.max(20, c.w / (c.size * PT * .5));
  return Math.max(1, Math.min(5, t.split("\n").reduce((n, z) => n + Math.ceil(z.length / proZeile), 0)));
}

baustein("kurzaufgaben", {
  name: "Kurzaufgaben", kat: "deutsch", nurSammlung: true, nummer: true, klasse: "3/4",
  such: "kurzaufgaben mach mit grammatik duden wortarten satzlehre wortfamilien wortfelder vokale konsonanten doppellaute",
  ic: "M5 5h3M10 5h9M5 11h3M10 11h9M5 17h3M10 17h9",
  neu: () => ({ ids: ["1-2"], sterne: true, z: "auto", herkunft: HERKUNFT }),
  f: [
    { t: "an", k: "sterne", l: "Sterne (Schwierigkeit)" },
    { t: "wahl", k: "z", l: "Schreibzeilen", o: [["auto", "Passend zur Lösung"], ["0", "Keine"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]] },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.z !== "0" },
  ],
  render(d, c) {
    const as = (d.ids || []).map(finde).filter(Boolean);
    if (!as.length) return { h: c.size * PT * 1.4, svg: txt(0, c.size * PT, "Keine Aufgabe gewählt.", { fam: c.fam, size: c.size, farbe: FARBE.grau }) };
    const nn = c.nr ? AB.nummer(c.nr, c) : null, x0 = nn ? nn.w : 0, mehr = as.length > 1;
    const art = d.lin && LINEATUR[d.lin] ? d.lin : c.lin, sz = c.size * .62, sternR = sz * PT * .42;
    let y = 0, svg = nn ? nn.svg : "";
    as.forEach((a, i) => {
      if (i) y += c.size * PT * .9;
      const lab = mehr ? String.fromCharCode(97 + i) + ")" : "", lw = lab ? AB.txtBreite(lab + " ", { fam: c.fam, size: c.size, b: true }) : 0;
      const xs = x0 + lw, st = d.sterne !== false ? 3 * sternR * 2.4 + 1.5 : 0, w = c.w - xs - st;
      if (lab) svg += txt(x0, y + c.size * PT * .8, lab, { fam: c.fam, size: c.size, b: true });
      if (st) for (let k = 0; k < 3; k++) { const cx = c.w - st + 1.5 + sternR * 1.2 + k * sternR * 2.4; svg += AB.stern(cx, y + c.size * PT * .5, sternR, k < a.st ? ORANGE : "none", ORANGE); }
      const lz = [...(LUECKEN[a.id] || [])];
      a.b.forEach((b, j) => {
        if (b[0] === "l" || b[0] === "h") return;
        const s = satz(laeufe(b[1], { i: b[0] === "m", loes: c.loes, lw: c.size * PT * 4.2, lz }), { w: j ? c.w - xs : w, size: c.size, fam: c.fam, lh: 1.32, x0: xs, y0: y, loes: c.loes });
        svg += s.svg; y += s.h + c.size * PT * .25;
      });
      const z = d.z === "auto" || d.z == null ? zeilenAuto(a, { ...c, w: c.w - xs }) : +d.z;
      if (z > 0) {
        const L = lineatur(art, c.w - xs, z);
        svg += `<g transform="translate(${xs.toFixed(2)} ${y.toFixed(2)})">${L.svg}${c.loes ? AB.loesAufLinien(loesText(a), L, art, { ...c, w: c.w - xs }) : ""}</g>`;
        y += L.h;
      } else if (c.loes && !LUECKEN[a.id]) {
        const s = satz([{ t: loesText(a), farbe: FARBE.loes }], { w: c.w - xs, size: c.size, fam: c.fam, x0: xs, y0: y }); svg += s.svg; y += s.h;
      }
    });
    return { h: y, svg };
  },
});

/* Kartenname: die eigentliche Frage (erster Satz mit „?“, sonst der letzte Satz) */
const kurzName = f => { const ss = f.replace(/\[|\]/g, "").split("\n").filter(z => !/^Beispiele?:/.test(z)).join(" ").split(/(?<=[.?!:])\s+/).filter(Boolean); return (ss.find(x => x.endsWith("?")) || ss[ss.length - 1] || "").replace(/^\((.*)\)$/, "$1"); };
/* Einträge für die Sammlungen (Ansicht „Kurzaufgaben“): je Thema eine Gruppe */
AB.kurzaufgabenGruppen = bereich => {
  const th = AB.MMG_THEMEN || [], l = alle().filter(a => (a.r === "v" ? "Rechtschreiben" : "Sprache untersuchen") === bereich);
  return th.map((name, ti) => ({ name, items: l.filter(a => a.th === ti).map(a => {
    const frage = (a.b.find(b => b[0] === "f") || a.b[0])[1];
    return { id: "k:" + a.id, q: "mmg", name: kurzName(frage), sub: "Runde " + a.id.split("-")[0] + " · S. " + a.s,
      tag: "★".repeat(a.st), sterne: a.st, typ: "kurzaufgaben", d: { ids: [a.id], sterne: true, z: "auto", herkunft: HERKUNFT },
      such: ("kurzaufgabe " + name + " " + AB.MMG_RUBRIK[a.r] + " " + a.b.map(b => b[1]).join(" ")).replace(/\[|\]/g, "").toLowerCase() };
  }) })).filter(g => g.items.length);
};
})();
