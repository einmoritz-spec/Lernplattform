/* Baustein „Kurzaufgaben“: kurze Aufgaben aus Duden „Mach mit! Grammatik 3./4. Klasse“ (Daten: kartei/grammatik.js)
   Steht nicht in der Bausteinliste – man erreicht ihn über die Sammlungen „Arbeitsblätter“ von Sprache untersuchen
   und Rechtschreiben (Ansicht „Kurzaufgaben“). Mehrere gewählte Aufgaben kommen als EIN Baustein untereinander (a, b, c …).
   „Mischen“ im Pop-up legt eine Zufallsauswahl an (d.mix: Bereich, Thema, Sterne, Anzahl) – auf dem Blatt neu würfeln.
   Fassungen leicht/mittel/knifflig: jede Aufgabe wird durch eine Aufgabe desselben Themas mit ★/★★/★★★ ersetzt.
   Einzelne Aufgaben lassen sich tauschen; eine eigene Aufgabe (Frage + Lösung) kann dazukommen. Form: Liste oder Karten zum Ausschneiden.
   Wortlaut wie im Buch: Frage normal, Material kursiv, Lösung blau (in der Lösungsansicht), im Buch farbig Hervorgehobenes
   wird in der Lösung farbig. Lücken (___) bekommen in der Lösung ihr Wort. */
(() => {
"use strict";
const { baustein, satz, lineatur, LINEATUR, FARBE, PT, txt, S } = AB;
const HERKUNFT = "Quelle: Duden – Mach mit! Grammatik 3./4. Klasse";
const ORANGE = "#d9822b";
const alle = () => AB.quelleAus?.("mmg") ? [] : AB.MMG || [];
const finde = id => alle().find(x => x.id === id);
const bereichVon = a => a.r === "v" ? "Rechtschreiben" : "Sprache untersuchen";
const zufall = l => l[Math.floor(Math.random() * l.length)];
const mischen = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
/* Wörter für die Lücken (aus der Lösung im Buch) */
const LUECKEN = { "4-3": ["kälter"], "16-1": ["diesem"], "18-6": ["seinem"], "25-1": ["größer"], "25-2": ["fressen"], "11-1": ["den", "das", "den", "das"], "7-1": ["?"], "18-3": ["!"] };
/* Lücken, bei denen zusätzlich der Lösungssatz des Buchs unter der Aufgabe steht */
const LOES_ZUSATZ = new Set(["7-1", "18-3"]);

/* Auswahl erneuern: Mischen, Fassung (Sterne), Tauschen */
function gen(d) {
  const st = d.stufeSt || 0;
  if (d.mix) {
    const m = d.mix, pool = alle().filter(a => (!m.be || bereichVon(a) === m.be) && (m.th == null || m.th === "" || a.th === +m.th) && (!(st || m.st) || a.st === +(st || m.st)));
    d.ids = mischen(pool).slice(0, Math.max(1, +d.anzahl || 6)).map(a => a.id);
  } else if (st) {
    // Fassung: jede Aufgabe durch eine desselben Themas mit der gewünschten Sternzahl ersetzen (wenn es eine gibt)
    const benutzt = new Set(d.ids);
    d.ids = (d.ids || []).map(id => { const a = finde(id); if (!a || a.st === st) return id;
      const k = alle().filter(x => x.th === a.th && bereichVon(x) === bereichVon(a) && x.st === st && !benutzt.has(x.id)); if (!k.length) return id;
      const n = zufall(k); benutzt.add(n.id); return n.id; });
  }
  if (d.tausch?.length) {
    const benutzt = new Set(d.ids);
    d.ids = d.ids.map(id => { if (!d.tausch.includes(id)) return id; const a = finde(id); if (!a) return id;
      const k = alle().filter(x => x.th === a.th && bereichVon(x) === bereichVon(a) && (!st || x.st === st) && !benutzt.has(x.id)); if (!k.length) return id;
      const n = zufall(k); benutzt.add(n.id); return n.id; });
    d.tausch = [];
  }
}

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
function zeilenAuto(a, w, c) {
  if (hatLuecke(a) && LUECKEN[a.id]) return 0;
  const t = a.b.filter(b => b[0] === "l" || b[0] === "h").map(b => b[1].replace(/\[|\]/g, "")).join("\n"), proZeile = Math.max(20, w / (c.size * PT * .5));
  return Math.max(1, Math.min(7, t.split("\n").reduce((n, z) => n + Math.ceil(Math.max(1, z.length) / proZeile), 0)));
}
/* eine Aufgabe zeichnen: ab x0, Breite w, ab y0 */
function aufgabe(a, d, c, x0, w, y0, lab) {
  let y = y0, svg = "";
  const sz = c.size, sternR = sz * .62 * PT * .42, lw = lab ? AB.txtBreite(lab + " ", { fam: c.fam, size: sz, b: true }) : 0;
  const xs = x0 + lw, st = d.sterne !== false && a.st ? 3 * sternR * 2.4 + 1.5 : 0, wt = x0 + w - xs;
  if (lab) svg += txt(x0, y + sz * PT * .8, lab, { fam: c.fam, size: sz, b: true });
  if (st) for (let k = 0; k < 3; k++) { const cx = x0 + w - st + 1.5 + sternR * 1.2 + k * sternR * 2.4; svg += AB.stern(cx, y + sz * PT * .5, sternR, k < a.st ? ORANGE : "none", ORANGE); }
  const lz = [...(LUECKEN[a.id] || [])];
  let erst = true;
  a.b.forEach(b => {
    if (b[0] === "l" || b[0] === "h") return;
    const s = satz(laeufe(b[1], { i: b[0] === "m", loes: c.loes, lw: sz * PT * 4.2, lz }), { w: erst ? wt - st : wt, size: sz, fam: c.fam, lh: 1.32, x0: xs, y0: y, loes: c.loes });
    svg += s.svg; y += s.h + sz * PT * .25; erst = false;
  });
  const art = d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
  const z = d.z === "auto" || d.z == null ? zeilenAuto(a, wt, c) : +d.z;
  if (z > 0) {
    const L = lineatur(art, wt, z);
    svg += `<g transform="translate(${xs.toFixed(2)} ${y.toFixed(2)})">${L.svg}${c.loes && loesText(a) ? AB.loesAufLinien(loesText(a), L, art, { ...c, w: wt }) : ""}</g>`;
    y += L.h;
  } else if (c.loes && (!LUECKEN[a.id] || LOES_ZUSATZ.has(a.id)) && loesText(a)) {
    const s = satz([{ t: loesText(a), farbe: FARBE.loes }], { w: wt, size: sz, fam: c.fam, x0: xs, y0: y }); svg += s.svg; y += s.h;
  }
  return { svg, h: y - y0 };
}
const liste = d => {
  const as = (d.ids || []).map(finde).filter(Boolean);
  if (String(d.eigenF || "").trim()) as.push({ id: "eigen", st: 0, b: [["f", d.eigenF], ...(String(d.eigenL || "").trim() ? [["l", d.eigenL]] : [])] });
  return as;
};
const kurzName = f => { const ss = f.replace(/\[|\]/g, "").split("\n").filter(z => !/^Beispiele?:/.test(z)).join(" ").split(/(?<=[.?!:])\s+/).filter(Boolean); return (ss.find(x => x.endsWith("?")) || ss.find(x => /^(Nenne|Suche|Finde|Bilde|Ergänze|Setze|Zähle|Bestimme|Verbinde|Ordne|Ersetze|Übertrage|Ändere|Beschreibe|Erweitere|Stelle|Tausche|Formuliere|Vergleiche|Sortiere|Höre?|Drehe|Antworte|Gib)\b/.test(x)) || ss[0] || "").replace(/^\((.*)\)$/, "$1"); };

baustein("kurzaufgaben", {
  name: "Kurzaufgaben", kat: "deutsch", nurSammlung: true, nummer: true, klasse: "3/4",
  such: "kurzaufgaben mach mit grammatik duden wortarten satzlehre wortfamilien wortfelder vokale konsonanten doppellaute",
  ic: "M5 5h3M10 5h9M5 11h3M10 11h9M5 17h3M10 17h9",
  neu: () => ({ ids: ["1-2"], sterne: true, z: "auto", form: "liste", anzahl: 6, herkunft: HERKUNFT }),
  blatt: b => b.form === "karten" ? AB.BOGEN_BLATT() : null,
  gen,
  stufen: { leicht: { stufeSt: 1 }, mittel: { stufeSt: 2 }, knifflig: { stufeSt: 3 } },
  f: [
    { t: "zahl", k: "anzahl", l: "Anzahl", min: 1, max: 16, gen: true, wenn: d => !!d.mix },
    { t: "eigen", k: "tausch", l: "Aufgabe tauschen", wenn: d => (d.ids || []).length > 0,
      html: d => `<div class="ab-seg mehr raster" style="--sp:1" data-mehrliste="tausch">${(d.ids || []).map((id, i) => { const a = finde(id); return a ? `<button data-v="${AB.x(id)}" data-tip="Gegen eine andere Aufgabe zum selben Thema tauschen">${(d.ids.length > 1 ? String.fromCharCode(97 + i) + ") " : "") + AB.x(kurzName((a.b.find(b => b[0] === "f") || a.b[0])[1]))}</button>` : ""; }).join("")}</div>` },
    { t: "wahl", k: "form", l: "Form", o: [["liste", "Liste"], ["karten", "Karten zum Ausschneiden"]] },
    { t: "an", k: "sterne", l: "Sterne (Schwierigkeit)" },
    { t: "wahl", k: "z", l: "Schreibzeilen", o: [["auto", "Passend zur Lösung"], ["0", "Keine"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]] },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.z !== "0" },
    { t: "lang", k: "eigenF", l: "Eigene Aufgabe", zeilen: 2, platzhalter: "Frage (kommt als letzte Aufgabe dazu)" },
    { t: "text", k: "eigenL", l: "Lösung der eigenen Aufgabe", wenn: d => !!String(d.eigenF || "").trim() },
    { t: "wuerfel", l: "Neu mischen", wenn: d => !!d.mix },
  ],
  render(d, c) {
    const as = liste(d);
    if (!as.length) return { h: c.size * PT * 1.4, svg: txt(0, c.size * PT, "Keine Aufgabe gewählt.", { fam: c.fam, size: c.size, farbe: FARBE.grau }) };
    const nn = c.nr && d.form !== "karten" ? AB.nummer(c.nr, c) : null, x0 = nn ? nn.w : 0, mehr = as.length > 1;
    let y = 0, svg = nn ? nn.svg : "";
    const br = [];
    if (d.form === "karten") {
      /* Aufgabenkarten als Ausschneidebogen auf dem Papierraster (nur innen schneiden): zwei Spalten, alle Karten gleich groß */
      const pad = 3, bw = AB.bogenKasten(c, d, 2, 1).w, B0 = AB.bogen(c, d);
      const hoch = Math.max(...as.map((a, i) => aufgabe(a, d, c, 0, bw - 2 * pad, 0, mehr ? String(i + 1) : "").h)) + 2 * pad + (d.herkunft && !d.herkunftAus ? 3.4 : 0);
      const zeilen = Math.max(1, Math.floor((B0.ok ? B0.H : B0.Hc) / (hoch + (B0.ok ? 2 * B0.m : 6))));
      return AB.kartenBogen(c, d, 2, zeilen, as.length, (i, w, h) => { const r = aufgabe(as[i], d, c, pad, w - 2 * pad, pad, mehr ? String(i + 1) : ""); return r.svg; });
    }
    as.forEach((a, i) => {
      if (i) y += c.size * PT * .9;
      const r = aufgabe(a, d, c, x0, c.w - x0, y, mehr ? String.fromCharCode(97 + i) + ")" : "");
      svg += r.svg; y += r.h; br.push(y);
    });
    return { h: y, svg, br };
  },
});

/* Einträge für die Sammlungen (Ansicht „Kurzaufgaben“): je Thema eine Gruppe */
AB.kurzaufgabenGruppen = bereich => {
  const th = AB.MMG_THEMEN || [], l = alle().filter(a => bereichVon(a) === bereich);
  return th.map((name, ti) => ({ name, items: l.filter(a => a.th === ti).map(a => {
    const frage = (a.b.find(b => b[0] === "f") || a.b[0])[1];
    return { id: "k:" + a.id, q: "mmg", name: kurzName(frage), sub: "Runde " + a.id.split("-")[0] + " · S. " + a.s,
      tag: "★".repeat(a.st), sterne: a.st, typ: "kurzaufgaben", d: { ids: [a.id], sterne: true, z: "auto", herkunft: HERKUNFT },
      such: ("kurzaufgabe " + name + " " + AB.MMG_RUBRIK[a.r] + " " + a.b.map(b => b[1]).join(" ")).replace(/\[|\]/g, "").toLowerCase() };
  }) })).filter(g => g.items.length);
};
/* „Mischen“ im Pop-up: Zufallsauswahl mit den aktuellen Filtern */
AB.kurzaufgabenMischen = (bereich, themaName, sterne, anzahl = 6) => {
  const th = themaName ? (AB.MMG_THEMEN || []).indexOf(themaName) : -1;
  const d = { ids: [], sterne: true, z: "auto", form: "liste", anzahl, herkunft: HERKUNFT, mix: { be: bereich, th: th < 0 ? "" : th, st: sterne || "" } };
  gen(d); return d;
};
})();
