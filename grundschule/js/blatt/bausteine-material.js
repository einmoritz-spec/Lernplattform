/* Materialblätter (Praxis Grundschule 4/2025 u. a.): fertige Kopiervorlagen als ganze Seite oder Teilbreite.
   Zusammengehörige Blätter (Karten 1–4, 5–8 …, Teil 1/2) bilden einen Satz: in der Bausteinliste ein Eintrag,
   die Blätter wählt man im Pop-up aus. Baustein-Daten: blatt = Schlüssel des Eintrags, seite = Blatt im Satz,
   rv/rf = Variante/Farbe (nur Reflexionskarten). */
(() => {
"use strict";
const { S, baustein } = AB;
/* Seitenangaben aus dem Buch („S. 6 …“, „(S. 12)“) nie im Namen zeigen */
const ohneSeite = t => String(t).replace(/^S\.\s*\d+(\s*[–-]\s*\d+)?\s+/, "").replace(/\s*[(,]\s*S\.\s*\d+(\s*[–-]\s*\d+)?\)?/g, "").trim();
AB.ohneSeite = ohneSeite;
{
  const MAT = AB.MATERIAL || [];
  const istRefGr = g => /^Reflexionskarten/.test(g);
  const REF_SAETZE = [["1", "beige"], ["2", "beige"], ["1", "blau"], ["2", "blau"]];
  const refErste = MAT.findIndex(m => istRefGr(m[1]));
  const bereichVon = g => /^Textaufgaben .*Lösungen$/.test(g) ? "Textaufgaben (Duden): Lösungen (Kl. 4)"
    : /^Textaufgaben /.test(g) ? "Textaufgaben (Duden) (Kl. 4)"
    : istRefGr(g) ? "Reflexionskarten" : g === "Lineal-Vorlage" ? "Meter-Lineal" : g;
  /* Name → [Grundname, Teil]: „Repräsentationswechsel – Karten 3–6“, „Meter-Lineal: Streifen 3–5“, „… multiplizieren 2“ */
  const teile = n => { let m = n.match(/^(.+?)(?:\s+–|:)\s+(.+)$/); if (m) return [m[1], m[2]];
    m = n.match(/^(.*\D)\s+(\d+)$/); return m ? [m[1], "Blatt " + m[2]] : [n, null]; };
  /* Kurz, was auf dem Blatt ist (aus den Blättern selbst): bei „Blatt n“ ersetzt es die Nummer, sonst steht es klein darunter */
  const INHALT = {
    m08: "Anleitung; Turm ertasten → nachbauen, malen", m09: "Ertasten → Zahl; Turm sehen → finden, malen, Zahl",
    m10: "Klopfen hören → Turm, Bild, Zahl; Punktbild → Turm", m11: "Punktbild → malen, Zahl; Ziffer → Turm, Punktbild",
    m12: "Ziffer vorlesen; Zahl hören → Turm, Bild, Zahl",
    m14: "I, U, N, M, E, Ei, Eu, D, O, A", m15: "Ä/Ö/Ü, R, S, L, T, H, C, Ch/Sch, B", m16: "K, W, F, P, Sp, G, J, Z, V, Qu, X, Y/ß",
    m18: "sprechen, zuhören, schreiben, lesen, malen …",
    m19: "verbinden, ankreuzen, unterstreichen, kleben …",
    m25: "Apfelrest, Joghurtbecher, Karton, Socke …",
    m26: "Plastiktüte, Milchtüte, Tasse, Zeitung …",
    m45: "Beispiel Kino · Einkaufstüten, Stühle", m46: "Stuhlreihen, Brötchen, Erlebnisbad",
    m48: "Beispiel Klassenfahrt · Sparschwein", m49: "Marionettentheater, Reifen, Bäume",
    m50: "Beispiel Museumsschiff · Laptops", m51: "Slacklines, Bilderrahmen, Sportwagen",
    m54: "Beispiel Slalomlauf · Seemeilen", m55: "Schwimmtraining, Zimmerplan, Skirennen", m56: "Menschenkette, Arbeitsweg",
    m57: "Beispiel Schulweg · Handpuppen-Stoff", m58: "Holzplatten, DIN-A4-Blatt, Schnitzeljagd", m59: "Strickleiter",
    m61: "Beispiel Schlittschuh · Hürdenlauf", m62: "Reiten, Fahrräder",
    m64: "Beispiel Clementinen", m65: "Konservendosen, Mantelaffe, Krokodile",
    m66: "Beispiel Elefant · Bratäpfel", m67: "Aufzug, Plätzchenrezept",
    m69: "Beispiel Kleinlaster · Flugzeugkoffer", m70: "Zug, Blumenerde",
    m73: "Beispiel Getränkedosen · Trinkflaschen, Saftschorle", m74: "Pudding, Apfelsaft",
    m76: "Beispiel Fußballspiel · Fernsehsendung", m77: "Urlaub, Hausaufgaben, Zugfahrt",
    m80: "Beispiel Einkauf · Streusalz", m81: "Benzin", m82: "Hundefutter, Taxifahrt",
    m84: "Anleitung, Aufgabe 1", m85: "Aufgaben 2–4", m86: "Aufgaben 5–7", m87: "Aufgaben 8–9, Auswertung",
    m91: "Längen multiplizieren", m92: "Längen dividieren und rechnen",
  };
  const roh = new Map(); // Bereich → Einträge
  MAT.forEach((m, i) => {
    if (istRefGr(m[1]) && i >= refErste + 8) return; // Sätze 2–4 der Reflexionskarten nur über Variante/Farbe
    const ber = bereichVon(m[1]); if (!roh.has(ber)) roh.set(ber, []);
    const liste = roh.get(ber), name = ohneSeite(m[2]);
    if (istRefGr(m[1])) { // alle 8 Blätter ein Satz; „Karten 1–4: leicht/schwer …“ → Beschriftung + Unterzeile
      const [lab, sub] = name.split(/:\s*/);
      let e = liste[0]; if (!e) liste.push(e = { key: m[0], name: "Reflexionskarten", ref: true, seiten: [] });
      e.seiten.push({ id: m[0], label: lab, sub: sub || "", r: m[3] }); return;
    }
    const [grund, teil] = teile(name), vor = liste[liste.length - 1];
    const seite = { id: m[0], label: teil || name, r: m[3] }, inh = INHALT[m[0]];
    if (inh) { if (/^Blatt \d+$/.test(seite.label)) seite.label = inh; else seite.sub = inh; }
    if (teil && vor && vor.grund === grund) vor.seiten.push(seite);
    else liste.push({ key: m[0], name, grund: teil ? grund : null, seiten: [seite] });
  });
  for (const l of roh.values()) l.forEach(e => { if (e.seiten.length > 1 && e.grund) e.name = e.grund; delete e.grund; });
  /* Bereiche mit nur einem Eintrag nicht als eigene Überschrift, sondern gesammelt unter „Weitere Vorlagen“ */
  const REIHE = ["Zauberhafter Schulstart", "Das bin ich", "Zählprinzipien", "Textaufgaben (Duden) (Kl. 4)", "Textaufgaben (Duden): Lösungen (Kl. 4)", "Schrifterwerb", "Ohne Sprache sprechen", "Nachhaltig von Anfang an"];
  const weitere = [], BEREICHE = [];
  [...roh].sort((a, b) => (REIHE.indexOf(a[0]) + 1 || 99) - (REIHE.indexOf(b[0]) + 1 || 99))
    .forEach(([b, l]) => l.length > 1 ? BEREICHE.push([b, l]) : weitere.push(...l));
  if (weitere.length) BEREICHE.push(["Weitere Vorlagen", weitere]);
  const EINTRAG = new Map(), SEITE_VON = new Map(); // Blatt-id → [Eintrag, Index, Satz]
  BEREICHE.forEach(([, l]) => l.forEach(e => { EINTRAG.set(e.key, e); e.seiten.forEach((s, i) => SEITE_VON.set(s.id, [e, i, 0])); }));
  MAT.forEach((m, i) => { if (istRefGr(m[1]) && i >= refErste + 8) { const k = i - refErste, e = EINTRAG.get(MAT[refErste][0]); SEITE_VON.set(m[0], [e, k % 8, Math.floor(k / 8)]); } });
  const blattId = (e, i, rv, rf) => { const s = e.seiten[Math.min(Math.max(0, +i || 0), e.seiten.length - 1)];
    if (!e.ref) return s.id; const satz = Math.max(0, REF_SAETZE.findIndex(([v, f]) => v === (rv || "1") && f === (rf || "beige")));
    return MAT[MAT.findIndex(m => m[0] === s.id) + satz * 8]?.[0] || s.id; };
  AB.materialBereiche = () => BEREICHE;
  AB.materialSatz = k => EINTRAG.get(k);
  AB.materialBlatt = blattId;
  AB.materialBild = id => "bilder/praxis/" + id + ".webp";
  /* ältere Blätter (blatt = einzelne Seiten-id) auf Eintrag + Seite umstellen; Seite zurücksetzen, wenn ein anderer Eintrag gewählt wurde */
  const norm = d => {
    if (!EINTRAG.has(d.blatt)) { const sv = SEITE_VON.get(d.blatt); if (sv) { const [e, i, satz] = sv; d.blatt = e.key; d.seite = i; if (e.ref) [d.rv, d.rf] = REF_SAETZE[satz]; d.seiteVon = e.key; } }
    if (d.seiteVon !== d.blatt) { d.seite = 0; d.seiteVon = d.blatt; }
    const e = EINTRAG.get(d.blatt); if (e?.ref) { d.rv ??= "1"; d.rf ??= "beige"; }
    return e;
  };
  const seitenFelder = [];
  BEREICHE.forEach(([, l]) => l.filter(e => e.seiten.length > 1).forEach(e => seitenFelder.push(
    { t: "wahl", k: "seite", l: e.ref ? "Karten" : "Blatt", o: e.seiten.map((s, i) => [String(i), s.label]), wenn: d => norm(d) === e })));
  baustein("material", {
    name: "Materialblatt", kat: "material", ic: "M5 3h14v18H5zM8 8h8M8 12h8M8 16h5",
    such: "material kopiervorlage praxis grundschule duden textaufgaben lineal meterlineal das bin ich zählprinzipien schrifterwerb müll mülltagebuch bingo memory sprechen tätigkeitskarten kennenlernspiele sitzpositionen elternbrief meisenfutter selbsteinschätzung beobachtung dokumentation kindermeilen wasser sparen reflexionskarten",
    neu: () => ({ blatt: MAT[0]?.[0] || "m01", breite: 100 }),
    f: [{ t: "katwahl", k: "blatt", l: "Materialblatt", o: () => BEREICHE.map(([b, l]) => [b, l.map(e => [e.key, e.name])]) },
      ...seitenFelder,
      { t: "wahl", k: "rv", l: "Variante", o: [["1", "Variante 1"], ["2", "Variante 2"]], wenn: d => !!norm(d)?.ref },
      { t: "wahl", k: "rf", l: "Farbe", o: [["beige", "Beige"], ["blau", "Blau"]], wenn: d => !!norm(d)?.ref },
      { t: "zahl", k: "breite", l: "Breite (%)", min: 20, max: 100, step: 5 }],
    render(d, c) {
      const e = norm(d); if (!e) return { h: 10, svg: "" };
      const id = blattId(e, d.seite, d.rv, d.rf), m = MAT.find(x => x[0] === id) || MAT[0];
      const s = c.doc?.s || {}, M = AB.masse ? AB.masse(s) : { W: 210, H: 297 }, rand = (s.rand ?? 14) + (s.loch ? 6 : 0);
      const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, c.w).h : 0;
      const frei = M.H - 2 * rand - kopfH - 4;
      let w = c.w * Math.min(100, d.breite || 100) / 100, h = w * m[3];
      if (h > frei) { h = frei; w = h / m[3]; }
      return { h, svg: S.bild(AB.materialBild(m[0]), (c.w - w) / 2, 0, w, h) };
    },
  });
}
})();
