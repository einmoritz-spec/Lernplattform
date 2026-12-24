/* Lernvoraussetzungen-Werkstatt (Bedingungsanalyse) – Arbeitsfläche mit Schritten, Eingabe und Live-Text von Kapitel 1.
   Für alle Stunden (Lerngruppe, gsp.lerngruppen): allgemeine Lernvoraussetzungen, Rahmenbedingungen, Kinder mit Merkmalen,
   Stärken und Unterstützung (Namen nur auf diesem Gerät – aus der Tafeltool-Klasse oder eigene; in PDF und Entwurf nur der Anfangsbuchstabe, „M.“).
   Für die Stunde (p.lv): Lernstand (Vorwissen mit Stand, Kompetenzraster je Kind, Leitfragen des Lehrplans), Vorstellungen,
   Erhebung, Kinder im Blick mit Maßnahme, Folgen für die Planung (Konsequenzen) – daraus Kapitel 1 des Entwurfs,
   Übersicht, Erhebungsbogen und das Kompetenzraster im Anhang.
   Grundlagen (daten/lernvoraussetzungen.json): Schomaker in Tänzer et al. (2020), Kap. 6 (Faktoren S. 85–87, Fragen nach
   Hesse & Latzko und Erhebungsformen S. 88, Vorstellungen S. 89); Leitfragen zur Lernausgangslage aus dem Lehrplan Thüringen 2026;
   typische Fehler/Vorstellungen aus dem Thema; Förderschwerpunkte nach KMK. Gliederung und Konsequenzen-Abschnitt nach den
   üblichen Vorgaben der Studienseminare (allgemeine und fachliche Lernvoraussetzungen, einzelne Kinder mit abgeleiteten
   Maßnahmen, institutionelle Bedingungen, Konsequenzen für die Planung). */
(() => {
  const L = () => window.PL;
  let LV = null;
  const laden = () => LV ? Promise.resolve(LV) : fetch("daten/lernvoraussetzungen.json").then(r => r.json()).then(d => (LV = d));
  const norm = s => String(s || "").replace(/\s+/g, " ").trim();
  const KEY = "gsp.lerngruppen", TEXT = "gsp.lv.text";
  const lies = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const gruppen = () => lies(KEY, []);
  const gruppenSichern = g => { try { localStorage.setItem(KEY, JSON.stringify(g)); } catch { } };
  const lv = p => {
    p.lv ||= {};
    const v = p.lv;
    v.lg ??= ""; v.ag ||= {}; v.vw ||= []; v.vst ||= {}; v.er ||= []; v.erT ??= ""; v.heute ??= ""; v.ich ??= "";
    v.blick ||= {}; v.rast ||= {}; v.kons ||= [];
    v.vw.forEach(x => { x.id ||= L().uid(); });
    return v;
  };
  const gruppeVon = p => gruppen().find(g => g.id === lv(p).lg) || null;
  const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };
  const punkt = s => { s = norm(s); return s && !/[.!?…:]$/.test(s) ? s + "." : s; };
  const belegt = (s, b) => b ? norm(s).replace(/\s*([.!?…])?$/, (m, z) => ` ${b}${z || "."}`) : punkt(s);
  const reihe = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " und " + a[a.length - 1];
  const gross = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const ZAHL = ["kein", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
  const anz = (n, sg, pl) => `${n <= 12 ? ZAHL[n] : n} ${n === 1 ? sg : pl}`;
  const zielText = s => norm(s).replace(/^(die kinder|die schülerinnen und schüler|einige kinder|alle kinder)\s+können\s+/i, "").replace(/[.!]$/, "");

  /* ---------- Kinder der Lerngruppe: aus der Tafeltool-Klasse (gsp.klassenwerkzeuge) und eigene ---------- */
  const tafelKlassen = () => lies("gsp.klassenwerkzeuge", {})?.klassen || [];
  function kinder(g) {
    if (!g) return [];
    const k = g.kl ? tafelKlassen().find(x => x.id === g.kl) : null;
    const liste = [...(k?.kinder || []).map(c => ({ id: c.id, name: norm(c.name), tafel: true, ...(window.Schuljahr?.jahrgang(c) ? { j: window.Schuljahr.jahrgang(c) } : Number.isInteger(c.j) && c.j >= 1 && c.j <= 4 ? { j: c.j } : {}) })), ...(g.eigene || []).map(c => ({ id: c.id, name: norm(c.name), tafel: false }))];
    return liste.sort((a, b) => a.name.localeCompare(b.name, "de"));
  }
  /* Kinder nach Jahrgang (Tafeltool-Kinder mit c.j; nur wenn mindestens ein Kind einen hat): [{ j, name, liste }] – Kinder ohne Angabe zuletzt.
     Plan: plan/JAHRGANG_PLAN.md, Etappe 4. Die Reihenfolge von kinder() bleibt unverändert, damit S1, S2 … gleich bleiben. */
  function nachJahrgang(ks) {
    if (!ks.some(c => c.j)) return null;
    const js = [...new Set(ks.map(c => c.j || 0))].sort((a, b) => (a === 5 ? 10 : a || 9) - (b === 5 ? 10 : b || 9));
    return js.map(j => ({ j, name: j === 5 ? "weitere Schule" : j ? "Klasse " + j : "ohne Angabe", liste: ks.filter(c => (c.j || 0) === j) }));
  }
  const info = (g, id) => (g?.kinder || {})[id] || {};
  /* Kürzel: Anfangsbuchstabe, bei Gleichheit mehr Buchstaben; eigenes Kürzel geht vor */
  /* Datenschutz: in PDF und Entwurf nur der Anfangsbuchstabe des Vornamens („Moritz“ → „M.“) – nie der Name, ohne Ausnahme */
  const initial = name => gross((norm(name).split(/\s+/)[0].replace(/[^\p{L}]/gu, "") || "K")[0]) + ".";
  /* Studienseminar: „Die Namen der Schülerinnen und Schüler müssen … verschlüsselt (Nr.) sein“ → S1, S2 … in Raster-Reihenfolge.
     Nur während eines Exports mit dieser Wahl aktiv (mitKuerzel), sonst immer der Anfangsbuchstabe. */
  let KM = { art: "initial", g: null };
  function kuerzel(g) { const m = new Map(); kinder(g).forEach((c, n) => m.set(c.id, KM.art === "nr" ? "S" + (n + 1) : initial(c.name))); return m; }
  async function mitKuerzel(art, p, fn) { const alt = KM; KM = { art: art === "nr" ? "nr" : "initial", g: art === "nr" ? gruppeVon(p) : null }; try { return await fn(); } finally { KM = alt; } }

  /* Anonymisieren für alle Ausgaben (Entwurf, PDF, Word): Vornamen → Anfangsbuchstabe („die Fünftklässlerin Lisa“ → „die Fünftklässlerin L.“,
     „Lisas“ → „L.s“). Erkannt werden die echten Namen aller Tafeltool-Klassen und Lerngruppen (nur auf diesem Gerät), eine Liste üblicher
     Vornamen und jedes großgeschriebene Wort nach „…klässler/-in“. Feste Wendungen (Kalte Sophie, Sankt Martin, Max und Moritz …) bleiben. */
  let AN = { key: null, re: null };
  const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function anonym(text) {
    let s = String(text ?? ""); if (!s || !LV) return s;
    const echte = [...tafelKlassen().flatMap(k => (k.kinder || []).map(c => c.name)), ...gruppen().flatMap(g => (g.eigene || []).map(c => c.name))]
      .flatMap(n => norm(n).split(/\s+/)).map(w => w.replace(/[^\p{L}-]/gu, "")).filter(w => w.length > 1).map(gross);
    const key = echte.join("|");
    if (AN.key !== key) {
      const alle = [...new Set([...echte, ...LV.vornamen])].sort((a, b) => b.length - a.length);
      AN = { key, re: new RegExp(`(?<![\\p{L}\\p{N}])(${alle.map(reEsc).join("|")})(s)?(?![\\p{L}\\p{N}])`, "gu"), echt: new Set(echte) };
    }
    /* unveränderter Satz aus einer Beispielstunde: keine echten Kinder, außer der Name kommt in einer eigenen Klasse vor */
    if (window.Beispielstunden?.original(s) && !(s.match(/\p{L}+/gu) || []).some(w => AN.echt.has(w) || AN.echt.has(w.replace(/s$/, "")))) return s;
    const schutz = []; (LV.vornamenAusnahmen || []).forEach(a => { s = s.split(a).join(`\u0001${schutz.push(a) - 1}\u0002`); });
    s = s.replace(/\d{1,2}\. ?Jan(?![\p{L}-])/gu, m => `\u0001${schutz.push(m) - 1}\u0002`); // Datum „4. Jan. 2027“ ist kein Vorname
    /* Kürzel; steht direkt danach schon ein Punkt (Satzende), entfällt der eigene */
    const kurz = (n, rest, str, ende) => { const k = initial(n) + rest; return str[ende] === "." && k.endsWith(".") ? k.slice(0, -1) : k; };
    s = s.replace(/(klässler(?:in|innen)?)\s+([A-ZÄÖÜ][\p{L}]+(?:-[A-ZÄÖÜ][\p{L}]+)*)(?![\p{L}-])/gu, (m, rolle, n, off, str) => `${rolle} ${kurz(n, "", str, off + m.length)}`);
    s = s.replace(new RegExp(AN.re.source.replace("(s)?", "(s)?((?:-[A-ZÄÖÜ][\\p{L}]+)*)"), "gu"), (m, n, gen, bind, off, str) => kurz(n, gen ? "s" : "", str, off + m.length));
    return s.replace(/\u0001(\d+)\u0002/g, (m, i) => schutz[+i]);
  }
  /* Nummern-Modus: eindeutige Vornamen der Lerngruppe → S-Nummer, nur für Texte über die Kinder dieser Lerngruppe
     (Lernvoraussetzungen) – nicht für Fachtexte, deren Beispielnamen zufällig wie ein Kind heißen können */
  function anonymKind(text) {
    let s = String(text ?? ""); if (!s || KM.art !== "nr" || !KM.g) return anonym(s);
    const schutz = [], vn = c => norm(c.name).split(/\s+/)[0].replace(/[^\p{L}-]/gu, ""), ks = kinder(KM.g), kz = kuerzel(KM.g), zahl = new Map();
    ks.forEach(c => zahl.set(vn(c), (zahl.get(vn(c)) || 0) + 1));
    ks.filter(c => vn(c).length > 1 && zahl.get(vn(c)) === 1).sort((x, y) => vn(y).length - vn(x).length).forEach(c => {
      s = s.replace(new RegExp(`(?<![\\p{L}\\p{N}])${reEsc(vn(c))}s?(?![\\p{L}\\p{N}])`, "gu"), () => `\u0003${schutz.push(kz.get(c.id)) - 1}\u0004`);
    });
    return anonym(s).replace(/\u0003(\d+)\u0004/g, (m, i) => schutz[+i]);
  }
  /* Alle Textknoten eines Elements anonymisieren (für den Druck) */
  function anonymDom(el) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (n.parentElement?.closest("[data-roh]")) continue; const t = anonym(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
  }
  const nameIm = (g, id, kz = kuerzel(g)) => kz.get(id) || "";
  const merkmalVon = id => LV.merkmale.find(m => m.id === id);
  const merkmalKurz = (g, id) => { const i = info(g, id); return (i.m || []).map(k => k === "spf" && i.fs ? `Förderbedarf ${i.fs}` : merkmalVon(k)?.kurz).filter(Boolean); };
  const anzahl = g => +g?.anzahl || kinder(g).length || 0;

  /* Lerngruppe vorbelegen: aus der Einheit, sonst die einzige vorhandene */
  function vorbelegen(p) {
    const v = lv(p); if (v.lg && gruppeVon(p)) return;
    const { P, einheitVon } = L(); const ei = einheitVon(p);
    const nachbar = ei ? ei.stunden.map(id => P.find(x => x.id === id)).find(x => x && x !== p && x.lv?.lg) : null;
    const g = gruppen();
    v.lg = nachbar?.lv.lg && g.some(x => x.id === nachbar.lv.lg) ? nachbar.lv.lg : g.length === 1 ? g[0].id : "";
  }

  /* Leitfragen zur Lernausgangslage aus dem Thüringer Lehrplan (Lernbereich der TH-Bezüge des Themas) */
  function ausgangslage(td, C) {
    const out = [], gesehen = new Set();
    for (const id of td?.lehrplan || []) {
      const r = C.Z.knoten[id];
      if (!r || r.land !== "th" || String(r.key).includes("~")) continue;
      for (const g of r.plan.gruppen) for (const b of g.bereiche) {
        if (b.titel.split(" | ").pop() !== r.bereich) continue;
        const k = b.knoten.find(x => /Lernausgangslage/.test(x.titel)); if (!k || gesehen.has(k.id)) continue;
        const bl = k.bloecke.find(x => x.l?.length && (/Lernausgangslage/.test(x.t) || /(Qualität\s*…|Lernausgangsdiagnostik:|zu prüfen:)\s*$/.test(x.p?.[x.p.length - 1] || "")));
        if (!bl) continue;
        gesehen.add(k.id);
        const letzt = bl.p?.[bl.p.length - 1] || "", stamm = /Qualität\s*…$/.test(letzt) ? letzt.replace(/\s*…$/, "") : "";
        out.push({ id: k.id, bereich: r.bereich, seite: k.seite, fach: r.fach, fragen: bl.l.map(q => norm(stamm ? `${stamm} ${q}` : q)) });
      }
    }
    return out;
  }

  /* Typische Fehler und Vorstellungen aus dem Thema, mit Seitenbeleg */
  function vorstellungen(td, C) {
    const a = (td?.abschnitte || []).find(x => x.key === "fehler" && (!x.land || x.land === "th" || C.Z.land === "alle" || x.land === C.Z.land));
    if (!a) return [];
    const d = new DOMParser().parseFromString(`<div>${a.html}</div>`, "text/html").body.firstChild;
    const beleg = new Map();
    d.querySelectorAll("[data-ziele][data-buch]").forEach(q => { const [id, s] = q.dataset.buch.split("|"); q.dataset.ziele.split(/\s+/).forEach(z => beleg.set(z, { id, seite: s })); });
    return [...d.querySelectorAll("li")].map(li => {
      const c = li.cloneNode(true); c.querySelectorAll(".ohnebeleg, .quelle, button, sup").forEach(x => x.remove());
      const t = norm(c.textContent); const b = li.dataset.b && beleg.get(li.dataset.b) || null;
      return t ? { key: li.dataset.b || "x:" + hash(t), t, b } : null;
    }).filter(Boolean);
  }

  /* Vorschläge für vorausgesetztes Wissen und Können */
  function vorschlaege(p, t, C) {
    const { P, einheitVon, zielMeta } = L(), ZW = window.ZielWerkstatt, out = [];
    /* Schon erfasster Lernstand derselben Lerngruppe aus früheren Stunden: samt Raster übernehmen */
    const lg = lv(p).lg;
    if (lg) P.filter(q => q !== p && q.lv?.lg === lg && (q.lv.vw || []).length && (!p.datum || !q.datum || q.datum <= p.datum))
      .sort((x, y) => String(y.datum || "").localeCompare(String(x.datum || "")))
      .forEach(q => q.lv.vw.forEach(x => { const r = q.lv.rast?.[x.id]; if (norm(x.t) && r && Object.keys(r).length) out.push({ t: norm(x.t), von: q.datum ? `Lernstand vom ${+q.datum.slice(8, 10)}.${+q.datum.slice(5, 7)}.` : "Lernstand", tip: `${q.titel || "Frühere Stunde"} · ${Object.keys(r).length} Kinder erfasst`, rast: r, s: x.s || "" }); }));
    const ei = einheitVon(p);
    if (ei) {
      const i = ei.stunden.indexOf(p.id);
      ei.stunden.slice(0, Math.max(0, i)).forEach((id, n) => {
        const q = P.find(x => x.id === id); if (!q) return;
        [q.grobziel, ...(q.ziele || [])].map(zielText).filter(Boolean).forEach(s => out.push({ t: s, von: `Stunde ${n + 1}`, tip: q.titel || "" }));
      });
    }
    if (t && (t.fach === "mathe" || t.fach === "deutsch")) {
      const idx = C.Z.index, pos = idx.findIndex(x => x.id === t.id && x.fach === t.fach), min = Math.min(...(t.klassen || [4]));
      idx.slice(0, Math.max(0, pos)).filter(x => x.fach === t.fach && x.bereich === t.bereich && Math.min(...(x.klassen || [4])) <= min)
        .slice(-3).reverse().forEach(x => out.push({ t: x.titel, von: "Thema", tip: `Kl. ${(x.klassen || []).join("/")}` }));
    }
    const m = zielMeta(p);
    [[p.grobziel, p.grobMeta, null], ...p.ziele.map((z, i) => [z, m[i], m[i].id])].forEach(([z, mt, id]) => {
      const indem = norm(mt?.teile?.indem || (z && ZW ? ZW.zerlegen(z).indem : ""));
      if (indem) out.push({ t: indem.replace(/^(ihre|ihr|seine|sein)\s+/i, ""), von: "indem", tip: "Aus dem „indem“ des Lernziels", tz: id ? [id] : [] });
    });
    /* Aus dem Verlauf: Sozialformen, Raum (Sitzkreis) und Methoden, für die es eingeübte Regeln braucht */
    const SN = window.PlanungVerlauf?.SOZ_NAME || {};
    [...new Set(p.phasen.flatMap(x => [...(x.soz || []).map(k => SN[k]), x.ort, ...(x.methoden || [])]).filter(s => s && LV.sozialform[s]))].forEach(s => out.push({ t: LV.sozialform[s], von: s, tip: "Aus dem Verlauf" }));
    const da = new Set(lv(p).vw.map(x => norm(x.t).toLowerCase()));
    const ein = new Set();
    return out.filter(x => { const k = x.t.toLowerCase(); if (da.has(k) || ein.has(k)) return false; ein.add(k); return true; });
  }

  /* Standortbestimmungen (PIKAS) aus den Quellen des Themas */
  function standorte(td, C) {
    const ids = new Set([...(JSON.stringify(td || {}).matchAll(/data-buch=\\"([^|\\"]+)\|/g))].map(m => m[1]));
    return (C.Z.lit || []).filter(b => ids.has(b.id) && /Standortbestimmung/.test(b.kurz || "") && !/Handreichung/.test(b.kurz || ""));
  }

  /* ---------- Kompetenzraster: je Voraussetzung und Kind s (sicher) · t (teilweise) · n (noch nicht) ---------- */
  const RASTER = [["s", "✓", "sicher"], ["t", "~", "teilweise"], ["n", "–", "noch nicht"]];
  function rasterZahl(p, g, vwId) {
    const r = lv(p).rast[vwId] || {}, ids = new Set(kinder(g).map(c => c.id)), z = { s: 0, t: 0, n: 0, alle: ids.size };
    for (const [id, w] of Object.entries(r)) if (ids.has(id) && z[w] != null) z[w]++;
    z.da = z.s + z.t + z.n; return z;
  }
  /* Stand aus dem Raster, wenn keiner gewählt ist */
  const standAuto = z => !z.da ? "" : z.s / z.da >= 0.8 ? "sicher" : z.n / z.da >= 0.6 ? "neu" : "unsicher";
  const standVon = (p, g, x) => x.s || standAuto(rasterZahl(p, g, x.id));
  function raster(p) {
    const v = lv(p), g = gruppeVon(p), ks = kinder(g), kz = kuerzel(g);
    const sp = v.vw.filter(x => norm(x.t) && Object.keys(v.rast[x.id] || {}).length);
    if (!ks.length || !sp.length) return null;
    const zeichen = w => RASTER.find(x => x[0] === w)?.[1] || "";
    return {
      kopf: ["Nr.", "Kind", ...sp.map((x, i) => `${i + 1} ${anonym(norm(x.t))}`)],
      zeilen: ks.map((c, n) => [String(n + 1), nameIm(g, c.id, kz), ...sp.map(x => zeichen(v.rast[x.id]?.[c.id]))]),
      summe: ["", "", ...sp.map(x => { const z = rasterZahl(p, g, x.id); return `✓ ${z.s} · ~ ${z.t} · – ${z.n}`; })],
      legende: "✓ sicher · ~ teilweise · – noch nicht",
    };
  }

  /* Abweichungen vom allgemeinen Lernstand (Studienseminar): Mehrheit = häufigster Stand im Raster; besser → nach oben,
     schlechter → nach unten; ist die Mehrheit sicher, zählen leistungsstarke Kinder nach oben */
  const ORD = { s: 0, t: 1, n: 2 };
  function abweichung(p, g, x) {
    const r = lv(p).rast[x.id] || {}, z = rasterZahl(p, g, x.id);
    if (!z.da) return null;
    const maj = ["t", "n"].reduce((a, b) => z[b] > z[a] ? b : a, "s"), u = [], o = [];
    kinder(g).forEach(c => { const w = r[c.id]; if (!w) return; if (ORD[w] > ORD[maj]) u.push(c.id); else if (ORD[w] < ORD[maj] || (maj === "s" && (info(g, c.id).m || []).includes("stark"))) o.push(c.id); });
    return { maj, u, o, z };
  }
  const KB = () => LV.kompetenz?.liste || [["sach", "Sach", "Sachkompetenz"], ["methode", "Methode", "Methodenkompetenz"], ["selbst", "Selbst/Sozial", "Selbst- und Sozialkompetenz"]];

  /* ---------- Folgen für die Planung ---------- */
  const artName = a => LV.arten.find(x => x[0] === a)?.[1] || "";
  function folgeVorschlaege(p) {
    const v = lv(p), g = gruppeVon(p), out = [], da = new Set(v.kons.map(k => norm(k.t).toLowerCase()));
    const nimm = (t, art, von, grund) => { if (!da.has(t.toLowerCase())) { da.add(t.toLowerCase()); out.push({ t, art, von, grund }); } };
    const zaehl = {}; kinder(g).forEach(c => (info(g, c.id).m || []).forEach(m => { zaehl[m] = (zaehl[m] || 0) + 1; }));
    for (const [m, n] of Object.entries(zaehl)) (LV.folgen[m] || []).forEach(([t, art]) => nimm(t, art, "", `${anz(n, "Kind", "Kinder")}: ${merkmalVon(m)?.kurz || m}`));
    v.vw.filter(x => norm(x.t)).forEach(x => {
      const s = standVon(p, g, x);
      if (s === "unsicher" || s === "neu") (LV.folgen[s] || []).forEach(([t, art]) => nimm(t.replace("{t}", norm(x.t)), art, "vw:" + x.id, `Vorwissen ${s}`));
    });
    if (Object.values(v.vst).some(x => x.s && norm(x.t))) (LV.folgen.vst || []).forEach(([t, art]) => nimm(t, art, "", "Vorstellungen"));
    return out;
  }
  const quelleName = (p, von) => {
    if (!von) return "";
    const [typ, ref] = [von.slice(0, von.indexOf(":")), von.slice(von.indexOf(":") + 1)], v = lv(p), g = gruppeVon(p);
    if (typ === "feld") return [...LV.lerngruppe, ...LV.rahmen].find(f => f.id === ref)?.name || "";
    if (typ === "vw") return "Vorwissen: " + norm(v.vw.find(x => x.id === ref)?.t || "");
    if (typ === "vst") return "Vorstellung";
    if (typ === "ag") return "Lernausgangslage";
    if (typ === "kind") return nameIm(g, ref);
    return "";
  };

  /* ---------- Zusammenfassung (Box in der Stunde) ---------- */
  function zaehlen(p) {
    const v = lv(p), g = gruppeVon(p);
    const ag = Object.values(v.ag).filter(a => a.e || norm(a.t)).length;
    const st = { sicher: 0, unsicher: 0, neu: 0 }; v.vw.forEach(x => { const s = standVon(p, g, x); if (norm(x.t) && st[s] != null) st[s]++; });
    const vst = Object.values(v.vst).filter(x => x.s).length;
    const ids = new Set(kinder(g).map(c => c.id));
    return { ag, st, vw: v.vw.filter(x => norm(x.t)).length, vst, er: v.er.length, blick: Object.keys(v.blick).filter(id => ids.has(id)).length, kons: v.kons.filter(k => norm(k.t)).length };
  }
  function box(p, esc, IC) {
    vorbelegen(p);
    const g = gruppeVon(p), z = zaehlen(p), v = lv(p), n = anzahl(g);
    const zeile = (tab, name, wert, leer) => `<button class="pl-lv-z ${wert ? "" : "leer"}" data-lvtab="${tab}"><span>${name}</span><b>${wert || leer}</b></button>`;
    const punkte = l => { const x = l.filter(Boolean); return x.length ? `<ul class="pl-lv-l">${x.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""; };
    const st = z.vw ? `<span class="pl-lv-st">${[["sicher", "sicher"], ["unsicher", "unsicher"], ["neu", "neu"]].filter(([k]) => z.st[k]).map(([k, nn]) => `<i class="${k}"></i>${z.st[k]} ${nn}`).join("")}${z.vw - z.st.sicher - z.st.unsicher - z.st.neu > 0 ? `<i></i>${z.vw - z.st.sicher - z.st.unsicher - z.st.neu} offen` : ""}</span>` : "";
    const er = v.er.map(id => LV?.erheben.liste.find(m => m.id === id)?.name || (id.startsWith("sb:") ? "Standortbestimmung" : "")).filter(Boolean);
    const kz = kuerzel(g), blick = Object.keys(v.blick).map(id => nameIm(g, id, kz)).filter(Boolean);
    return `<div class="pl-lv">
      ${zeile("gruppe", "Lerngruppe", g ? esc(`${g.name || "Lerngruppe"}${n ? " · " + n + " Kinder" : ""}`) : "", "wählen")}
      ${zeile("kinder", "Im Blick", blick.length ? esc(blick.join(", ")) : "", "–")}
      ${zeile("lernstand", "Lernstand", st, "–")}${punkte(v.vw.map(x => x.t))}
      ${zeile("vst", "Vorstellungen", z.vst ? (() => { const a = Object.values(v.vst).filter(x => x.s === "erwartet").length, b = z.vst - a; return [a ? a + " erwartet" : "", b ? b + " beobachtet" : ""].filter(Boolean).join(" · "); })() : "", "–")}${punkte(Object.values(v.vst).map(x => x.t))}
      ${zeile("erheben", "Erhebung", er.length ? esc(er.join(", ")) : "", "–")}
      ${zeile("folgen", "Folgen", z.kons ? `${z.kons} für die Planung` : "", "–")}${punkte(v.kons.map(x => x.t))}
    </div>`;
  }

  /* ---------- Struktur für Entwurf, Vorschau, Übersicht ---------- */
  function struktur(p, C) {
    const v = lv(p), g = gruppeVon(p);
    const felder = (liste, quelle) => liste.map(f => [f, norm(quelle?.[f.id])]).filter(x => x[1]);
    const ein = e => LV.einschaetzung.find(x => x[0] === e)?.[2] || "";
    const m = L().zielMeta(p);
    const tzN = ids => (ids || []).map(id => m.findIndex(x => x.id === id) + 1).filter(n => n > 0 && p.ziele[n - 1]).sort((a, b) => a - b);
    const ks = kinder(g), kz = kuerzel(g), ids = new Set(ks.map(c => c.id));
    return {
      gruppe: g ? { name: norm(g.name), anzahl: anzahl(g), mae: +g.mae || 0, felder: felder(LV.lerngruppe, g.f) } : null,
      /* Kinder je Jahrgang (nur wenn alle Kinder der Tafeltool-Klasse einen haben und es mehrere Jahrgänge gibt) */
      jg: (() => { const l = (nachJahrgang(ks) || []).filter(x => x.j !== 5); return l.length > 1 && l.every(x => x.j) ? l.map(x => ({ j: x.j, n: x.liste.length })) : []; })(),
      merkmale: (() => { const z = {}, fs = {}; ks.forEach(c => { const i = info(g, c.id); (i.m || []).forEach(k => { if (k === "spf") { const s = norm(i.fs) || ""; fs[s] = (fs[s] || 0) + 1; } else z[k] = (z[k] || 0) + 1; }); }); return { z, fs }; })(),
      blick: Object.entries(v.blick).filter(([id]) => ids.has(id)).map(([id, heute]) => { const i = info(g, id); return { id, name: nameIm(g, id, kz), merk: merkmalKurz(g, id), st: norm(i.st), hi: norm(i.hi), heute: norm(heute) }; }),
      ausgangslage: Object.entries(v.ag).filter(([, a]) => a.e || norm(a.t)).map(([k, a]) => ({ ...a, key: k, eText: ein(a.e) })),
      vorwissen: v.vw.filter(x => norm(x.t)).map(x => ({ ...x, s: standVon(p, g, x), tzN: tzN(x.tz), r: rasterZahl(p, g, x.id) })),
      vorstellungen: Object.values(v.vst).filter(x => x.s && norm(x.t)),
      erheben: v.er.map(id => id.startsWith("sb:") ? { sb: id.slice(3) } : LV.erheben.liste.find(x => x.id === id)).filter(Boolean),
      erT: norm(v.erT) ? v.erT : "",
      rahmen: g ? felder(LV.rahmen, g.r) : [],
      heute: v.heute, ich: v.ich, frei: p.lernvoraussetzungen || "",
      kons: v.kons.filter(k => norm(k.t)),
      raster: !!raster(p),
    };
  }

  /* Absatzmodell für Kapitel 1 – {h, sek}, {p: runs}, {li: runs}; Belege über Q (Quellenverwaltung des Entwurfs) */
  function modell(p, C, Q) {
    const S = struktur(p, C), M = [], r = (s, o = {}) => ({ s, ...o });
    const h = (s, sek) => M.push({ h: s, sek }), pa = (...x) => M.push({ p: x }), li = (...x) => M.push({ li: x });
    const vgl = s => s ? s.replace(/^\(/, "(vgl. ") : "";
    const absatz = s => String(s || "").split(/\n+/).map(norm).filter(Boolean).forEach(x => pa(r(x)));

    /* Lerngruppe: Zusammensetzung, Merkmale als Anzahlen (keine Namen), allgemeine Lernvoraussetzungen */
    const mz = Object.entries(S.merkmale.z), fs = Object.entries(S.merkmale.fs);
    if (S.gruppe && (S.gruppe.anzahl || S.gruppe.felder.length || mz.length || fs.length)) {
      h("Lerngruppe", "gruppe");
      if (S.gruppe.anzahl) {
        const mae = S.gruppe.mae && S.gruppe.mae <= S.gruppe.anzahl ? ` (${anz(S.gruppe.mae, "Mädchen", "Mädchen")}, ${anz(S.gruppe.anzahl - S.gruppe.mae, "Junge", "Jungen")})` : "";
        pa(r(`${S.gruppe.name ? "Die Klasse " + S.gruppe.name : "Die Lerngruppe"} besteht aus ${anz(S.gruppe.anzahl, "Kind", "Kindern").replace(/^ein /, "einem ")}${mae}.${S.jg.length ? ` Nach Jahrgang: ${S.jg.map(x => `${anz(x.n, "Kind", "Kinder")} in Klasse ${x.j}`).join(", ")}.` : ""}`));
      }
      const saetze = [
        ...LV.merkmale.filter(mm => S.merkmale.z[mm.id]).map(mm => { const n = S.merkmale.z[mm.id]; return `${gross(anz(n, "Kind", "Kinder"))} ${mm.satz[n === 1 ? 0 : 1]}`; }),
        ...fs.map(([s, n]) => `Bei ${anz(n, "Kind", "Kindern").replace(/^ein /, "einem ")} besteht sonderpädagogischer Förderbedarf${s ? ` im Förderschwerpunkt ${s}` : ""}`),
      ].filter(Boolean);
      if (saetze.length) pa(r(saetze.map(punkt).join(" ")));
      S.gruppe.felder.forEach(([f, t]) => pa(r(f.name + ": ", { italics: true }), r(punkt(t))));
    }

    if (S.blick.length) {
      h("Kinder mit besonderen Lernvoraussetzungen", "kinder");
      S.blick.forEach(k => {
        const teil = [k.st && `Stärken: ${punkt(k.st)}`, k.hi && `Unterstützung: ${punkt(k.hi)}`, k.heute && `In dieser Stunde: ${punkt(k.heute)}`].filter(Boolean).join(" ");
        pa(r(`${k.name}${k.merk.length ? ` (${k.merk.join(", ")})` : ""}: `, { italics: true }), r(teil || "[…]"));
      });
    }

    const lp = S.ausgangslage.filter(a => a.lp), gus = S.ausgangslage.filter(a => !a.lp);
    if (lp.length || gus.length || norm(S.frei)) {
      h("Lernausgangslage", "lernstand");
      const antwort = a => " " + [a.eText, norm(a.t)].filter(Boolean).map((s, i, arr) => i === 0 && arr.length > 1 ? s.replace(/[.]$/, "") + ":" : punkt(s)).join(" ");
      const nachKnoten = new Map(); lp.forEach(a => { if (!nachKnoten.has(a.lp)) nachKnoten.set(a.lp, []); nachKnoten.get(a.lp).push(a); });
      for (const [id, liste] of nachKnoten) {
        const k = C.Z.knoten[id], cite = k ? Q.lehrplan(k, liste[0].seite) : "";
        pa(r(`Für die Einschätzung der Lernausgangslage nutze ich die Leitfragen des Thüringer Lehrplans zum ${k?.bereich || "Lernbereich"}${cite ? " " + cite : ""}.`));
        liste.forEach(a => pa(r(a.q, { italics: true }), r(antwort(a))));
      }
      if (gus.length) {
        const cite = vgl(Q.buch("tlgus", LV.fragen.seite));
        pa(r(`Ergänzend leiten mich Fragen nach Hesse und Latzko${cite ? " " + cite : ""}.`));
        gus.forEach(a => pa(r(a.q, { italics: true }), r(antwort(a))));
      }
      absatz(S.frei);
    }

    if (S.vorwissen.length) {
      h("Vorwissen für die Lernziele", "lernstand");
      const tz = x => x.tzN.length ? ` (TZ ${x.tzN.join(", ")})` : "";
      const zahl = x => x.r.da ? ` – ${x.r.s} von ${x.r.da} ${x.r.da < x.r.alle ? "erfassten " : ""}Kindern sicher${x.r.t ? `, ${x.r.t} teilweise` : ""}${x.r.n ? `, ${x.r.n} noch nicht` : ""}` : "";
      [["sicher", "Darauf kann ich aufbauen:"], ["unsicher", "Bei einem Teil der Kinder noch unsicher:"], ["neu", "Neu für die Kinder:"], ["", "Vorausgesetzt wird:"]].forEach(([s, kopf]) => {
        const l = S.vorwissen.filter(x => (x.s || "") === s); if (!l.length) return;
        pa(r(kopf)); l.forEach(x => li(r(norm(x.t) + tz(x) + zahl(x))));
      });
      if (S.raster) pa(r("Den Lernstand der einzelnen Kinder zeigt das Kompetenzraster im Anhang."));
    }

    if (S.vorstellungen.length) {
      h("Erwartete Vorstellungen und Schwierigkeiten", "vst");
      [["erwartet", "Ich rechne mit folgenden Vorstellungen und Schwierigkeiten:"], ["beobachtet", "In der Klasse habe ich bereits beobachtet:"]].forEach(([s, kopf]) => {
        const l = S.vorstellungen.filter(x => x.s === s); if (!l.length) return;
        pa(r(kopf)); l.forEach(x => li(r(belegt(x.t, x.b ? Q.buch(x.b.id, x.b.seite) : ""))));
      });
    }

    if (S.erheben.length || S.erT) {
      h("Erhebung der Lernvoraussetzungen", "erheben");
      const formen = S.erheben.filter(x => !x.sb).map(x => x.name), sb = S.erheben.filter(x => x.sb).map(x => Q.lit(x.sb)).filter(Boolean);
      if (formen.length) { const cite = vgl(Q.buch("tlgus", LV.erheben.seite)); pa(r(`Die Lernvoraussetzungen erhebe ich durch folgende Formen: ${reihe(formen)}${cite ? " " + cite : ""}.`)); }
      sb.forEach(b => pa(r(belegt(`Außerdem setze ich die Standortbestimmung „${(b.titel || b.kurz).replace(/^Standortbestimmung:\s*/, "")}“ ein`, Q.buch(b.id, "")))));
      absatz(S.erT);
    }

    const zeit = p.datum ? `Die Stunde findet am ${new Date(p.datum + "T12:00").toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}${p.beginn ? `, von ${p.beginn} bis ${L().uhr(p.beginn, p.dauer)} Uhr,` : ""} statt.` : "";
    if (zeit || S.rahmen.length || norm(S.heute)) {
      h("Rahmenbedingungen", "gruppe");
      if (zeit) pa(r(zeit.replace(/,\s+statt\.$/, " statt.")));
      S.rahmen.forEach(([f, t]) => pa(r(f.name + ": ", { italics: true }), r(punkt(t))));
      absatz(S.heute);
    }
    if (norm(S.ich)) { h("Lehrvoraussetzungen", "gruppe"); absatz(S.ich); }

    if (S.kons.length) {
      h("Konsequenzen für die Planung", "folgen");
      const arten = [...LV.arten.map(a => a[0]), ""];
      const gruppiert = arten.map(a => [a, S.kons.filter(k => (k.art || "") === a)]).filter(x => x[1].length);
      if (gruppiert.length === 1 || gruppiert.every(([a]) => !a)) S.kons.forEach(k => li(r(punkt(k.t))));
      else gruppiert.forEach(([a, l]) => { pa(r((artName(a) || "Weitere") + ":", { italics: true })); l.forEach(k => li(r(punkt(k.t)))); });
    }
    /* Datenschutz: kein Vorname im Text – auch nicht aus Themen oder Beispielen */
    M.forEach(b => (b.p || b.li || []).forEach(x => { x.s = anonym(x.s); }));
    return M;
  }

  /* Kapitel 1 nach den Vorgaben des Studienseminars Erfurt (Unterrichtsentwurf zur Lehrprobe, S. 1–2; Beispiel Fachseminar
     Mathematik): Situation der Klasse, besondere Hinweise, fachliche und methodische Voraussetzungen je Kompetenzbereich als
     „Anforderungen, die die Stunde stellt“ ↔ „Entwicklungsstand der Mehrheit“, organisatorische Voraussetzungen; dazu die Tabelle
     der Abweichungen nach oben und unten für die Anlagen. Alles Kinderbezogene nur als Kürzel (je nach Wahl Initial oder S1, S2 …). */
  function seminar(p, C) {
    const S = struktur(p, C), v = lv(p), g = gruppeVon(p), ks = kinder(g), kz = kuerzel(g), A = x => anonymKind(x);
    const mit = id => ks.filter(c => (info(g, c.id).m || []).includes(id)), codes = l => l.map(c => kz.get(c.id)).join(", ");
    const situation = [];
    if (S.gruppe?.anzahl) situation.push({ t: `Anzahl der Schüler: ${S.gruppe.anzahl}` });
    if (S.gruppe?.anzahl && S.jg.length) situation.push({ t: `Schüler nach Jahrgang: ${S.jg.map(x => `Klasse ${x.j}: ${x.n}`).join(", ")}` });
    if (S.gruppe?.mae && S.gruppe.mae <= S.gruppe.anzahl) situation.push({ t: `Verhältnis Mädchen/Jungen: ${S.gruppe.mae}/${S.gruppe.anzahl - S.gruppe.mae}` });
    const vse = mit("vse"); if (vse.length) situation.push({ t: `Schüler mit verlängerter Schuleingangsphase: ${vse.length} (${codes(vse)})` });
    const PAED = ["lrs", "rech", "daz", "konz"], paed = ks.filter(c => (info(g, c.id).m || []).some(m => PAED.includes(m)));
    if (paed.length) situation.push({ t: `Schüler mit pädagogischem Förderbedarf: ${paed.length} (${codes(paed)})`, sub: paed.map(c => `${kz.get(c.id)}: ${(info(g, c.id).m || []).filter(m => PAED.includes(m)).map(m => merkmalVon(m)?.name || m).join(", ")}`) });
    const spf = mit("spf"); situation.push({ t: `Schüler mit sonderpädagogischem Förderbedarf: ${spf.length ? `${spf.length} (${codes(spf)})` : "keine"}`, sub: spf.map(c => `${kz.get(c.id)}: ${norm(info(g, c.id).fs) ? "Förderschwerpunkt " + norm(info(g, c.id).fs) : "Förderbedarf"}`) });
    if (!S.gruppe?.anzahl && !ks.length) situation.length = 0;
    const absaetze = (S.gruppe?.felder || []).map(([fd, t]) => ({ k: fd.name, t: A(punkt(t)) }));
    const hinweise = S.blick.map(k => ({ k: `${k.name}${k.merk.length ? ` (${k.merk.join(", ")})` : ""}`, t: A([k.st && `Stärken: ${punkt(k.st)}`, k.hi && `Unterstützung: ${punkt(k.hi)}`, k.heute && `In dieser Stunde: ${punkt(k.heute)}`].filter(Boolean).join(" ")) }));
    const STAND = { s: "bereits sicher", t: "teilweise", n: "noch nicht" }, SV = { sicher: "kann das bereits sicher", unsicher: "ist dabei noch unsicher", neu: "Der Inhalt ist neu" };
    const kb = KB().map(([id, , name]) => ({ id, name, zeilen: [] })), abw = KB().map(([id, , name]) => ({ id, name, zeilen: [] }));
    S.vorwissen.forEach(x => {
      const i = kb.findIndex(k => k.id === (x.kb || "sach")), nr = String.fromCharCode(97 + kb[i].zeilen.length), a = abweichung(p, g, x);
      const tz = x.tzN.length ? `TZ ${x.tzN.join(", ")}` : "";
      const ist = norm(x.ist) ? A(punkt(x.ist)) : a ? `Die Mehrheit (${a.z[a.maj]} von ${a.z.da}) kann das ${STAND[a.maj]}.` : x.s ? punkt(SV[x.s] || "") : "[…]";
      kb[i].zeilen.push({ nr, soll: A(norm(x.t)), tz, ist });
      const folge = v.kons.filter(k => k.von === "vw:" + x.id && norm(k.t)).map(k => A(punkt(k.t))).join(" ");
      for (const [r, ids, auto] of [["u", a?.u || [], a?.maj === "t" ? "kann das noch nicht" : "kann das noch nicht sicher"], ["o", a?.o || [], a?.maj === "s" ? "leistungsstark, kann das sicher" : "kann das bereits sicher"]]) {
        const e = x.ab?.[r] || {}; if (!ids.length && !norm(e.t) && !norm(e.m)) continue;
        abw[i].zeilen.push({ nr, soll: A(norm(x.t)), tz, r, gruppe: ids.map(id => kz.get(id)).join(", ") || "[…]", art: norm(e.t) ? A(punkt(e.t)) : auto, mass: norm(e.m) ? A(punkt(e.m)) : (r === "u" ? folge : "") || "[…]" });
      }
    });
    const org = [...S.rahmen.map(([fd, t]) => ({ k: fd.name, t: A(punkt(t)) })), ...String(S.heute || "").split(/\n+/).map(norm).filter(Boolean).map(t => ({ t: A(punkt(t)) }))];
    return { situation: situation.map(z => ({ t: A(z.t), sub: (z.sub || []).map(A) })), absaetze, hinweise, kb: kb.filter(k => k.zeilen.length), abw: abw.filter(k => k.zeilen.length),
      vst: S.vorstellungen.map(x => ({ t: A(norm(x.t)), b: x.b })), erheben: S.erheben.filter(x => !x.sb).map(x => x.name), erT: A(norm(S.erT)), org,
      kons: S.kons.map(k => ({ t: A(punkt(k.t)), art: artName(k.art) })), raster: S.raster };
  }

  /* Kurzfassung für Kahlert A5 („Erwartet hatte ich …“) */
  function kurz(p) {
    const v = lv(p), g = gruppeVon(p), t = [];
    const vw = v.vw.filter(x => norm(x.t));
    if (vw.length) t.push("Vorwissen: " + vw.map(x => { const s = standVon(p, g, x); return norm(x.t) + (s && s !== "sicher" ? ` (${s})` : ""); }).join("; ") + ".");
    const vs = Object.values(v.vst).filter(x => x.s === "erwartet" && norm(x.t));
    if (vs.length) t.push("Erwartete Vorstellungen: " + vs.map(x => norm(x.t).replace(/[.]$/, "")).join("; ") + ".");
    if (norm(p.lernvoraussetzungen)) t.push(p.lernvoraussetzungen.trim());
    return anonym(t.join("\n"));
  }

  /* Übersichts-PDF */
  function uebersicht(p, esc) {
    if (!LV) return p.lernvoraussetzungen ? `<p>${esc(p.lernvoraussetzungen)}</p>` : "";
    const S = struktur(p, L().C), teile = [];
    if (S.gruppe) teile.push(`<p class="pl-u-lv-g">${esc([S.gruppe.name ? "Klasse " + S.gruppe.name : "", S.gruppe.anzahl ? S.gruppe.anzahl + " Kinder" : ""].filter(Boolean).join(" · "))}</p>`);
    if (S.vorwissen.length) teile.push(`<ul class="pl-u-lv">${S.vorwissen.map(x => `<li class="${x.s || ""}">${esc(norm(x.t))}${x.tzN.length ? ` <small>TZ ${x.tzN.join(", ")}</small>` : ""}${x.r.da ? ` <small>${x.r.s}/${x.r.da}</small>` : ""}</li>`).join("")}</ul>`);
    const vs = S.vorstellungen.filter(x => x.s === "erwartet");
    if (vs.length) teile.push(`<p class="pl-u-lv-k">Erwartete Vorstellungen</p><ul class="pl-u-lv vst">${vs.map(x => `<li>${esc(norm(x.t))}</li>`).join("")}</ul>`);
    if (S.blick.length) teile.push(`<p class="pl-u-lv-k">Im Blick</p><ul class="pl-u-lv">${S.blick.map(k => `<li><b>${esc(k.name)}</b>${k.heute ? " " + esc(k.heute) : ""}</li>`).join("")}</ul>`);
    if (S.kons.length) teile.push(`<p class="pl-u-lv-k">Folgen für die Planung</p><ul class="pl-u-lv kons">${S.kons.map(k => `<li>${esc(norm(k.t))}</li>`).join("")}</ul>`);
    if (norm(S.frei)) teile.push(L().absaetze(S.frei));
    return teile.join("");
  }

  /* ---------- Erhebungsbogen / Kompetenzraster (A4 quer) ---------- */
  function bogen(p, t) {
    const { esc, druckeHtml, datumDe } = L();
    const v = lv(p), g = gruppeVon(p), ks = kinder(g), kz = kuerzel(g);
    const sp = [...v.vw.filter(x => norm(x.t)).map(x => ({ t: norm(x.t), k: "Vorwissen", id: x.id })), ...Object.values(v.vst).filter(x => x.s === "erwartet" && norm(x.t)).map(x => ({ t: norm(x.t), k: "Vorstellung" }))].slice(0, 9);
    const gr = ks.length ? nachJahrgang(ks) : null, nrVon = new Map(ks.map((c, i) => [c.id, i + 1]));
    const zeilen = gr ? gr.flatMap(x => [{ kopf: x.name }, ...x.liste.map(c => ({ nr: nrVon.get(c.id), n: nameIm(g, c.id, kz), id: c.id }))])
      : ks.length ? ks.map((c, i) => ({ nr: i + 1, n: nameIm(g, c.id, kz), id: c.id })) : Array.from({ length: Math.min(32, Math.max(8, anzahl(g) || 24)) }, () => ({ n: "" }));
    const n = zeilen.length, zeichen = w => RASTER.find(x => x[0] === w)?.[1] || "";
    druckeHtml(`<div class="lv-bogen">
      <header><h1>${ks.length && sp.some(s => s.id && Object.keys(v.rast[s.id] || {}).length) ? "Kompetenzraster" : "Lernvoraussetzungen"}</h1><span>${esc([t?.titel || p.titel, g?.name ? "Klasse " + g.name : p.klasse ? (window.PlanKlassen?.anzeige(p, true) || "Klasse " + p.klasse) : "", datumDe(p.datum)].filter(Boolean).join(" · "))}</span><em>✓ sicher · ~ teilweise · – noch nicht</em></header>
      <table><thead><tr><th class="nr">Nr.</th><th class="n">Kind</th>${sp.map(s => `<th><small>${s.k}</small>${esc(s.t)}</th>`).join("")}<th class="b">Bemerkung</th></tr></thead>
      <tbody>${zeilen.map(z => `${z.kopf ? `<tr class="jg" style="height:${Math.min(12, 158 / n).toFixed(1)}mm"><td colspan="${sp.length + 3}">${esc(z.kopf)}</td></tr>` : `<tr style="height:${Math.min(12, 158 / n).toFixed(1)}mm"><td class="nr">${z.nr || ""}</td><td class="n">${esc(z.n)}</td>${sp.map(s => `<td class="r">${z.id && s.id ? zeichen(v.rast[s.id]?.[z.id]) : ""}</td>`).join("")}<td class="b"></td></tr>`}`).join("")}</tbody></table></div>`, false, "Lernvoraussetzungen");
  }

  /* ================= Werkstatt ================= */
  const SCHRITTE = [["gruppe", "Lerngruppe", "alle"], ["kinder", "Kinder", "alle"], ["lernstand", "Lernstand", "stunde"], ["vst", "Vorstellungen", "stunde"], ["erheben", "Erhebung", "stunde"], ["folgen", "Folgen", "stunde"]];
  const ALT = { lage: "lernstand", vorwissen: "lernstand", text: "folgen" };

  async function oeffnen(o) {
    await laden();
    const { esc, IC, $, $$, sLink, C, uid, datumDe, uhr, ic } = L();
    const kurzDatum = d => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ""); if (!m) return datumDe(d); const t = new Date(+m[1], m[2] - 1, +m[3]); return `${["So","Mo","Di","Mi","Do","Fr","Sa"][t.getDay()]}., ${m[3]}.${m[2]}.${m[1].slice(2)}`; };
    if (!window.APA) await new Promise(ok => { const sc = document.createElement("script"); sc.src = "js/apa.js"; sc.onload = ok; sc.onerror = ok; document.head.append(sc); });
    const p = o.p, t = o.t, td = o.td, v = lv(p);
    vorbelegen(p);
    document.querySelector(".lvx")?.remove();
    const fach = L().fachVon(p) || "sachunterricht";
    const AL = ausgangslage(td, C), VS = vorstellungen(td, C), SB = standorte(td, C);
    let schritt = ALT[o.tab] || o.tab || "gruppe";
    if (!SCHRITTE.some(s => s[0] === schritt)) schritt = "gruppe";
    let offenKind = null, filter = "alle";
    const mehrAuf = new Set(); // Voraussetzungen mit offenem Bereich „Mehrheit und Abweichungen“
    const breit = () => matchMedia("(min-width:1280px)").matches;
    let textAn = breit() ? lies(TEXT, true) : false;

    const I = {
      stern: ic("M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"),
      pfeil: ic("M9 6l6 6-6 6"), zurueck: ic("M15 6l-6 6 6 6"), text: ic('<path d="M5 5h14M5 10h14M5 15h9M5 20h6"/>'),
      folge: ic("M5 12h12M13 7l5 5-5 5"), schloss: ic('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
      kinder: ic('<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5"/><circle cx="17" cy="9" r="2.3"/><path d="M15.5 14.2c2.4.1 4.2 1.9 4.8 4.8"/>'),
      haken: ic("M5 12.5l4.5 4.5L19 7"), tafel: ic('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>'),
    };

    const el = document.createElement("div"); el.className = "lvx"; el.style.setProperty("--f", `var(--${fach})`);
    el.innerHTML = `<div class="lvx-grund"></div><section class="lvx-feld" role="dialog" aria-label="Lernvoraussetzungen">
      <header class="lvx-kopf"><div class="lvx-titel"><b>Lernvoraussetzungen</b><span>${esc(p.titel || t?.titel || "")}</span></div>
        <div class="lvx-k-r"><button class="lvx-k" data-bogen>${IC.druck}<span>Bogen</span></button><button class="lvx-k" data-textan aria-pressed="${textAn}">${I.text}<span>Text</span></button><button class="pl-knopf haupt" data-zu>Fertig</button></div></header>
      <div class="lvx-koerper"><nav class="lvx-nav"></nav><main class="lvx-rumpf"></main><aside class="lvx-text"></aside></div>
      <footer class="lvx-fuss"><button class="lvx-f" data-zurueck>${I.zurueck}</button><span></span><button class="lvx-f weiter" data-weiter><span>Weiter</span>${I.pfeil}</button></footer></section>`;
    document.body.append(el);
    requestAnimationFrame(() => el.classList.add("auf"));
    const rumpf = $(".lvx-rumpf", el), aside = $(".lvx-text", el);
    let textT = 0;
    const sichern = () => { o.aendern(); clearTimeout(textT); textT = setTimeout(() => { textZeichnen(); navZeichnen(); }, 250); };
    const gAendern = fn => { const G = gruppen(), g = G.find(x => x.id === v.lg); if (!g) return; fn(g); gruppenSichern(G); sichern(); };

    /* Bausteine */
    const seg = (liste, wert, attr, key, auto) => `<div class="lv-seg">${liste.map(([id, n, tip]) => `<button class="${wert === id ? "an " + id : auto === id ? "auto " + id : ""}" data-${attr}="${esc(key)}|${id}" data-tip="${esc(tip)}${auto === id && wert !== id ? " · aus dem Raster" : ""}">${esc(n)}</button>`).join("")}</div>`;
    const feld = (attr, key, wert, ph, cls = "") => `<div contenteditable="plaintext-only" class="lvx-ein ${cls}" data-${attr}="${esc(key)}" data-leer="${esc(ph)}">${esc(wert || "")}</div>`;
    const pdfLink = (a, tip) => `<a class="pl-s" href="#" data-pdf="th|${esc(a.fach)}|${esc(a.seite)}" data-tip="${esc(tip)}">S. ${esc(a.seite)}</a>`;
    /* Folge für die Planung direkt am Punkt */
    const folgen = (von, ph = "Folge für die Planung …") => {
      const l = v.kons.map((k, i) => [k, i]).filter(([k]) => k.von === von);
      return `<div class="lvx-folgen">${l.map(([k, i]) => `<div class="lvx-folge">${I.folge}${feld("kt", k.id, k.t, ph)}<button class="lvx-x" data-kweg="${k.id}" data-tip="Entfernen">${IC.weg}</button></div>`).join("")}
        <button class="lvx-folge-neu" data-kneu="${esc(von)}">${I.folge}Folge</button></div>`;
    };
    const karte = (titel, inhalt, extra = "", cls = "") => `<section class="lvx-karte ${cls}">${titel ? `<h4>${titel}${extra}</h4>` : ""}${inhalt}</section>`;

    /* ---------- Navigation ---------- */
    function status(id) {
      const g = gruppeVon(p), z = zaehlen(p), ks = kinder(g);
      if (id === "gruppe") return g ? [g.name || "Lerngruppe", !!(Object.values(g.f || {}).some(norm) || anzahl(g))] : ["wählen", false];
      if (id === "kinder") return ks.length ? [`${ks.length}${z.blick ? ` · ${z.blick} im Blick` : ""}`, ks.some(c => (info(g, c.id).m || []).length) || z.blick > 0] : ["–", false];
      if (id === "lernstand") return [z.vw ? `${z.vw}` : "–", z.vw > 0];
      if (id === "vst") return [z.vst ? `${z.vst}` : "–", z.vst > 0];
      if (id === "erheben") return [z.er ? `${z.er}` : "–", z.er > 0 || !!norm(v.erT)];
      return [z.kons ? `${z.kons}` : "–", z.kons > 0];
    }
    function navZeichnen() {
      const g = gruppeVon(p);
      const knopf = ([id, n], i) => { const [w, fertig] = status(id); return `<button data-schritt="${id}" class="${schritt === id ? "an" : ""} ${fertig ? "fertig" : ""}"><i>${fertig ? I.haken : i + 1}</i><span>${n}</span><small>${esc(w)}</small></button>`; };
      $(".lvx-nav", el).innerHTML = `<div class="lvx-nav-g"><small>Für alle Stunden</small>${g ? `<em>${esc(g.name || "Lerngruppe")}</em>` : ""}</div>${SCHRITTE.slice(0, 2).map(knopf).join("")}
        <div class="lvx-nav-g"><small>Diese Stunde</small></div>${SCHRITTE.slice(2).map((s, i) => knopf(s, i + 2)).join("")}`;
      const i = SCHRITTE.findIndex(s => s[0] === schritt);
      $(".lvx-fuss span", el).textContent = `${i + 1} / ${SCHRITTE.length} · ${SCHRITTE[i][1]}`;
      $("[data-zurueck]", el).disabled = i === 0;
      $("[data-weiter] span", el).textContent = i === SCHRITTE.length - 1 ? "Fertig" : SCHRITTE[i + 1][1];
    }

    /* ---------- 1 Lerngruppe ---------- */
    function gruppeHtml() {
      const G = gruppen(), g = gruppeVon(p), TK = tafelKlassen().filter(k => k.kinder?.length);
      const ausTafel = TK.filter(k => !G.some(x => x.kl === k.id));
      if (!G.length) return karte("", `<div class="lvx-leer">${I.kinder}<b>Lerngruppe anlegen</b><p>Sie gilt für alle Stunden mit dieser Klasse – du beschreibst sie nur einmal.</p>
        <div class="lvx-leer-k">${ausTafel.map(k => `<button class="pl-knopf" data-lgtafel="${k.id}">${I.tafel}${esc(k.name)} aus dem Tafeltool<small>${k.kinder.length} Kinder</small></button>`).join("")}<button class="pl-knopf haupt" data-lgneu>${IC.plus}Neue Lerngruppe</button></div></div>`);
      const n = g ? L().P.filter(x => x.lv?.lg === g.id).length : 0, ks = kinder(g);
      return `<div class="lvx-gwahl">${G.map(x => `<button class="lvx-chip ${x.id === v.lg ? "an" : ""}" data-lg="${x.id}">${esc(x.name || "Ohne Namen")}</button>`).join("")}<button class="lvx-chip plus" data-lgneu data-tip="Neue Lerngruppe">${IC.plus}</button>
          ${ausTafel.length ? `<span class="lvx-gwahl-t">${ausTafel.map(k => `<button class="lvx-chip tafel" data-lgtafel="${k.id}" data-tip="Neue Lerngruppe aus der Tafeltool-Klasse">${I.tafel}${esc(k.name)}</button>`).join("")}</span>` : ""}</div>
        ${!g ? `<div class="pl-hinweis">Wähle die Lerngruppe für diese Stunde.</div>` : `
        ${karte("", `<div class="lvx-gkopf">
          <label><span>Name</span><input data-gk="name" value="${esc(g.name || "")}" placeholder="z. B. 3b"></label>
          <label><span>Klasse</span><div class="pl-seg">${[1, 2, 3, 4].map(k => `<button data-gstufe="${k}" class="${+g.stufe === k ? "an" : ""}">${k}</button>`).join("")}</div></label>
          <label><span>Kinder</span><input type="number" min="1" max="40" data-gk="anzahl" value="${esc(g.anzahl || "")}" placeholder="${ks.length || ""}"></label>
          <label><span>davon Mädchen</span><input type="number" min="0" max="40" data-gk="mae" value="${esc(g.mae || "")}"></label>
          <label class="breit"><span>Kinder aus dem Tafeltool</span><select data-gkl><option value="">keine Klasse verknüpft</option>${tafelKlassen().map(k => `<option value="${k.id}" ${g.kl === k.id ? "selected" : ""}>${esc(k.name)} (${(k.kinder || []).length})</option>`).join("")}</select></label>
          <span class="lvx-gfuss">${n > 1 ? `Gilt für ${n} Stunden` : "Gilt für alle Stunden mit dieser Lerngruppe"}<button class="lvx-x" data-lgweg data-tip="Lerngruppe löschen">${IC.muell}</button></span></div>`, "", "lvx-kopfkarte")}
        <h3 class="lvx-h">Allgemeine Lernvoraussetzungen</h3>
        <div class="lvx-raster2">${LV.lerngruppe.map(f => karte(esc(f.name), feld("gf", f.id, g.f?.[f.id], f.ph) + folgen("feld:" + f.id), sLink("tlgus", f.seite, f.tip))).join("")}</div>
        <h3 class="lvx-h">Rahmenbedingungen</h3>
        ${karte("", `<div class="lvx-rahmen">${LV.rahmen.map(f => `<div class="lvx-r"><span>${esc(f.name)}</span><div>${feld("gr", f.id, g.r?.[f.id], f.ph)}${folgen("feld:" + f.id)}</div></div>`).join("")}
          <div class="lvx-r"><span>Diese Stunde<small class="lvx-kurz">${esc([kurzDatum(p.datum), p.beginn ? `${p.beginn}–${uhr(p.beginn, p.dauer)}` : ""].filter(Boolean).join(" · "))}</small></span><div>${feld("lvf", "heute", v.heute, "Besonderheiten heute, z. B. Vertretung, Ausflug am Vortag …")}</div></div></div>`)}
        ${karte("Ich als Lehrperson", feld("lvf", "ich", v.ich, LV.ich.ph) + ((LV.ich.anfaenge || []).some(([, a]) => !v.ich.includes(a.trim())) ? `<div class="lvx-anf">${LV.ich.anfaenge.map(([n, a], i) => v.ich.includes(a.trim()) ? "" : `<button class="lvx-chip klein" data-ichanf="${i}" data-tip="${esc(a.trim())} …">${IC.plus}${esc(n)}</button>`).join("")}</div>` : ""), sLink("tlgus", LV.ich.seite, "Lehrvoraussetzungen als Stellschrauben: Fachwissen, Fachdidaktik, Diagnose, Klassenführung, Haltung (Tänzer, Kap. 7)"))}`}`;
    }

    /* ---------- 2 Kinder ---------- */
    function kinderHtml() {
      const g = gruppeVon(p);
      if (!g) return karte("", `<div class="lvx-leer">${I.kinder}<b>Zuerst die Lerngruppe wählen</b><button class="pl-knopf haupt" data-schritt="gruppe">Zur Lerngruppe</button></div>`);
      const ks = kinder(g), kz = kuerzel(g), TK = tafelKlassen().filter(k => k.kinder?.length);
      const mitM = ks.filter(c => (info(g, c.id).m || []).length).length, blick = ks.filter(c => c.id in v.blick).length;
      const sicht = ks.filter(c => filter === "alle" || (filter === "blick" ? c.id in v.blick : (info(g, c.id).m || []).length));
      const zeile = c => {
        const i = info(g, c.id), offen = offenKind === c.id, bl = c.id in v.blick, mk = merkmalKurz(g, c.id);
        return `<div class="lvx-kind ${offen ? "offen" : ""} ${bl ? "blick" : ""}" data-kid="${c.id}">
          <div class="lvx-kind-z"><button class="lvx-stern" data-blick="${c.id}" data-tip="${bl ? "In dieser Stunde im Blick" : "In dieser Stunde in den Blick nehmen"}">${I.stern}</button>
            <button class="lvx-kind-auf" data-kauf="${c.id}"><span class="kz">${esc(kz.get(c.id))}</span><span class="nm">${esc(c.name)}</span><span class="tags">${mk.map(m => `<i>${esc(m)}</i>`).join("")}</span>${I.pfeil}</button></div>
          ${bl && !offen ? `<div class="lvx-kind-heute">${feld("heute", c.id, v.blick[c.id], "In dieser Stunde: Was plane ich für dieses Kind?")}</div>` : ""}
          ${offen ? `<div class="lvx-kind-k">
            <div class="lvx-merk">${LV.merkmale.map(m => `<button class="lvx-chip klein ${(i.m || []).includes(m.id) ? "an" : ""}" data-merk="${c.id}|${m.id}" data-tip="${esc(m.name)}">${esc(m.kurz)}</button>`).join("")}</div>
            ${(i.m || []).includes("spf") ? `<div class="lvx-fs"><span>Förderschwerpunkt</span>${LV.foerderschwerpunkte.map(s => `<button class="lvx-chip klein ${i.fs === s ? "an" : ""}" data-fs="${c.id}|${esc(s)}">${esc(s)}</button>`).join("")}</div>` : ""}
            <div class="lvx-kind-f"><label><span>Stärken</span>${feld("kst", c.id, i.st, "Was kann das Kind gut, was interessiert es?")}</label>
              <label><span>Was hilft</span>${feld("khi", c.id, i.hi, "Unterstützung, nächster Lernschritt …")}</label></div>
            ${bl ? `<label class="lvx-kind-hl"><span>In dieser Stunde</span>${feld("heute", c.id, v.blick[c.id], "Was plane ich heute für dieses Kind?")}</label>` : `<button class="pl-klein" data-blick="${c.id}">${I.stern}In dieser Stunde im Blick</button>`}
            <div class="lvx-kind-fuss">${c.tafel ? `<small>${I.tafel}aus dem Tafeltool</small>` : `<button class="lvx-x" data-kidweg="${c.id}" data-tip="Kind entfernen">${IC.muell}</button>`}</div></div>` : ""}</div>`;
      };
      return `<div class="lvx-kleiste">
          <div class="lvx-filter">${[["alle", `Alle ${ks.length}`], ["blick", `Im Blick ${blick}`], ["merk", `Mit Merkmal ${mitM}`]].map(([k, n]) => `<button class="${filter === k ? "an" : ""}" data-filter="${k}">${n}</button>`).join("")}</div>
          <span class="lvx-namen" data-tip="Namen bleiben auf diesem Gerät">${I.schloss}<span>In PDF und Entwurf nur der Anfangsbuchstabe, z. B. „M.“</span></span></div>
        ${!ks.length ? karte("", `<div class="lvx-leer">${I.kinder}<b>Noch keine Kinder</b><p>Verknüpfe die Tafeltool-Klasse – dann sind alle Kinder da. Die Namen bleiben auf diesem Gerät.</p>
            <div class="lvx-leer-k">${TK.map(k => `<button class="pl-knopf" data-gkl2="${k.id}">${I.tafel}${esc(k.name)}<small>${k.kinder.length} Kinder</small></button>`).join("")}</div></div>`) : ""}
        ${sicht.length ? `<div class="lvx-kinder">${(nachJahrgang(sicht) || [{ liste: sicht }]).map(gr => (gr.name ? `<div class="lvx-jg"><b>${esc(gr.name)}</b><small>${gr.liste.length}</small></div>` : "") + gr.liste.map(zeile).join("")).join("")}</div>` : ks.length ? `<div class="pl-hinweis">${filter === "blick" ? "Tippe auf den Stern, um ein Kind für diese Stunde in den Blick zu nehmen." : "Noch keine Merkmale vergeben."}</div>` : ""}
        <div class="lvx-kneu"><input id="lvxKindNeu" placeholder="Kind hinzufügen (Vorname) …"><button class="pl-knopf" data-kidneu>${IC.plus}Kind</button></div>`;
    }

    /* ---------- 3 Lernstand ---------- */
    function lernstandHtml() {
      const g = gruppeVon(p), m = L().zielMeta(p), V = vorschlaege(p, t, C), ks = kinder(g), kz = kuerzel(g);
      const offen = x => mehrAuf.has(x.id) || norm(x.ist) || norm(x.ab?.u?.t) || norm(x.ab?.u?.m) || norm(x.ab?.o?.t) || norm(x.ab?.o?.m);
      const abwN = x => { const a = abweichung(p, g, x); return a ? a.u.length + a.o.length : 0; };
      const STAND = { s: "sicher", t: "teilweise", n: "noch nicht" };
      const [rid, rs] = LV.kompetenz?.ref || [], [bid, bs] = LV.kompetenz?.beispiel || [];
      function mehrHtml(x, i, z) {
        const a = abweichung(p, g, x), name = id => `<i>${esc(kz.get(id))} ${esc(ks.find(c => c.id === id)?.name || "")}</i>`;
        const ph = a ? `Die Mehrheit (${a.z[a.maj]} von ${a.z.da}) kann das ${STAND[a.maj]} – beschreiben, was sie schon kann und wo Übungsbedarf besteht …` : "Was kann die Mehrheit schon, wo besteht Übungsbedarf? …";
        const zeile = (r, n, ids) => `<div class="lvx-abw"><div class="lvx-abw-k"><b>${n}</b>${ids.length ? ids.map(name).join("") : `<small>${a ? "niemand im Raster" : "aus dem Raster"}</small>`}</div>
          ${feld("vwabt", `${i}|${r}`, x.ab?.[r]?.t, "Art der Abweichung …")}${feld("vwabm", `${i}|${r}`, x.ab?.[r]?.m, r === "u" ? "Maßnahmen (fördern) …" : "Maßnahmen (fordern) …")}</div>`;
        return `<div class="lvx-mehr"><div class="lvx-mehr-l">Entwicklungsstand der Mehrheit${rid ? sLink(rid, rs, "Anforderungen an den Entwurf: Lernvoraussetzungen") : ""}${bid ? sLink(bid, bs, "Beispiel aus dem Fachseminar Mathematik") : ""}</div>
          ${feld("vwist", i, x.ist, ph)}${zeile("u", "Nach unten", a?.u || [])}${zeile("o", "Nach oben", a?.o || [])}</div>`;
      }
      const vw = v.vw.map((x, i) => {
        const z = rasterZahl(p, g, x.id), auto = x.s ? "" : standAuto(z);
        return `<div class="lvx-vw"><div class="lvx-vw-z">${feld("vwt", i, x.t, "Die Kinder können bereits …")}<button class="lvx-x" data-vwweg="${i}" data-tip="Entfernen">${IC.weg}</button></div>
          <div class="lvx-vw-u">${p.ziele.some(Boolean) ? `<div class="pl-tz">${p.ziele.map((zz, j) => zz ? `<button data-vwtz="${i}|${m[j].id}" class="${(x.tz || []).includes(m[j].id) ? "an" : ""}" data-tip="Teilziel ${j + 1}: ${esc(zz)}">${j + 1}</button>` : "").join("")}</div>` : ""}
            ${seg(LV.stand, x.s, "stand", String(i), auto)}${z.da ? `<span class="lvx-rz"><b>${z.s}</b>/${z.da} sicher</span>` : ""}
            <div class="lvx-kb" data-tip="Kompetenzbereich – so gliedert das Studienseminar die fachlichen und methodischen Voraussetzungen">${KB().map(([id, n]) => `<button class="${(x.kb || "sach") === id ? "an" : ""}" data-vwkb="${i}|${id}">${esc(n)}</button>`).join("")}</div>
            <button class="lvx-mehr-k ${offen(x) ? "an" : ""}" data-vwmehr="${esc(x.id)}" data-tip="Entwicklungsstand der Mehrheit und Abweichungen nach oben und unten – für den Entwurf">${I.kinder}<span>Mehrheit${abwN(x) ? ` · ${abwN(x)} abweichend` : ""}</span></button></div>
          ${offen(x) ? mehrHtml(x, i, z) : ""}${folgen("vw:" + x.id)}</div>`;
      }).join("");
      const sp = v.vw.filter(x => norm(x.t));
      const rasterHtml = !ks.length ? `<div class="pl-hinweis">Mit Kindern in der Lerngruppe hältst du hier den Lernstand je Kind fest – daraus werden „15 von 22 Kindern …“ und ein Kompetenzraster für den Anhang.</div>`
        : !sp.length ? `<div class="pl-hinweis">Erst Voraussetzungen eintragen – dann entsteht hier das Raster.</div>`
        : `<div class="lvx-rast-w"><table class="lvx-rast"><thead><tr><th class="k">Kind</th>${sp.map((x, j) => `<th><button data-rall="${x.id}" data-tip="${esc(norm(x.t))} · leere Felder auf ✓"><b>${j + 1}</b><span>${esc(norm(x.t))}</span></button></th>`).join("")}</tr></thead>
          <tbody>${(nachJahrgang(ks) || [{ liste: ks }]).map(gr => (gr.name ? `<tr class="lvx-jg-z"><td class="k" colspan="${sp.length + 1}">${esc(gr.name)}</td></tr>` : "") + gr.liste.map(c => `<tr><td class="k"><b>${esc(kz.get(c.id))}</b><span>${esc(c.name)}</span></td>${sp.map(x => { const w = v.rast[x.id]?.[c.id] || ""; return `<td><button class="lvx-rz-z ${w}" data-r="${x.id}|${c.id}" aria-label="${esc(c.name)}: ${esc(norm(x.t))}">${RASTER.find(y => y[0] === w)?.[1] || ""}</button></td>`; }).join("")}</tr>`).join("")).join("")}</tbody>
          <tfoot><tr><td class="k">Summe</td>${sp.map(x => { const z = rasterZahl(p, g, x.id); return `<td><span class="s">${z.s}</span><span class="t">${z.t}</span><span class="n">${z.n}</span></td>`; }).join("")}</tr></tfoot></table></div>
          <div class="lvx-rast-l">${RASTER.map(([k, z, n]) => `<span class="${k}"><b>${z}</b>${n}</span>`).join("")}<small>Antippen wechselt · Spaltenkopf füllt leere Felder mit ✓</small></div>`;
      const frage = (key, q, skala = true) => {
        const a = v.ag[key] || {}, offen = !skala || a.auf || norm(a.t);
        return `<div class="lv-f ${a.e || norm(a.t) ? "da" : ""} ${skala ? "" : "frei"}"><div class="lv-f-z"><p>${esc(q)}</p>${skala ? `${seg(LV.einschaetzung, a.e, "ein", key)}<button class="lv-stift ${offen ? "an" : ""}" data-notiz="${esc(key)}" data-tip="Notiz">${ic("M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4")}</button>` : ""}</div>
          ${offen ? feld("agt", key, a.t, skala ? "Beobachtung, Beispiele …" : "Meine Einschätzung …") : ""}</div>`;
      };
      const nAg = Object.values(v.ag).filter(a => a.e || norm(a.t)).length, nAlle = AL.reduce((n, a) => n + a.fragen.length, 0);
      return `<div class="lvx-ls">${karte("Vorwissen für die Lernziele", `${vw}<button class="pl-klein" data-vwneu>${IC.plus}Voraussetzung</button>
          ${V.length ? `<div class="lvx-vor"><span>Vorschläge</span>${V.map((x, i) => `<button class="lvx-chip vor" data-vor="${i}" data-tip="${esc(x.tip || "")}"><small>${esc(x.von)}</small>${esc(x.t)}</button>`).join("")}</div>` : ""}`)}
        ${karte("Lernstand je Kind", rasterHtml, ks.length && sp.length ? `<span class="lvx-h-r">${ks.length} Kinder</span>` : "", "lvx-rastkarte")}</div>
        <details class="lvx-det" ${nAg ? "open" : ""}><summary>Leitfragen zur Lernausgangslage<small>${nAg ? `${nAg} beantwortet` : AL.length ? `${nAlle} im Lehrplan` : ""}</small></summary>
          ${AL.length ? AL.map(a => karte(`Lehrplan Thüringen <small>${esc(a.bereich)}</small>`, a.fragen.map((q, i) => frage(`${a.id}|${i}`, q)).join(""), pdfLink(a, "Leitfragen zur Lernausgangslage im Lehrplan"))).join("") : `<div class="pl-hinweis">${t ? "Für dieses Thema sind keine Leitfragen im Thüringer Lehrplan hinterlegt." : "Leitfragen aus dem Lehrplan kommen mit dem Thema."}</div>`}
          ${karte("Weitere Leitfragen <small>Hesse & Latzko</small>", LV.fragen.liste.map((q, i) => frage(`gus|${i}`, q, false)).join("") + frage("gus|z", LV.fragen.zugang, false), sLink("tlgus", LV.fragen.seite, "Fragen zur Einschätzung der Lernvoraussetzungen, zitiert bei Schomaker"))}</details>`;
    }

    /* ---------- 4 Vorstellungen ---------- */
    function vstHtml() {
      const eigen = Object.entries(v.vst).filter(([k]) => k.startsWith("e:"));
      return karte("Vorstellungen und typische Fehler", `
        ${VS.map(x => { const s = v.vst[x.key]?.s; return `<div class="lv-vs ${s || ""}"><p>${esc(x.t)}${x.b ? ` <a class="pl-s" href="#" data-buch="${esc(x.b.id)}|${esc(x.b.seite)}" data-tip="${esc((C.Z.lit || []).find(b => b.id === x.b.id)?.kurz || "Quelle")}">${/^\d+:/.test(x.b.seite) && !(C.Z.lit || []).some(b => b.id === x.b.id) ? "Material" : "S. " + esc(x.b.seite)}</a>` : ""}</p>${seg(LV.vorstellung, s, "vst", x.key)}</div>${s ? folgen("vst:" + x.key) : ""}`; }).join("")}
        ${eigen.map(([k, x]) => `<div class="lv-vs eigen ${x.s || ""}">${feld("vste", k, x.t, "Eigene Beobachtung …")}${seg(LV.vorstellung, x.s, "vst", k)}<button class="lvx-x" data-vstweg="${k}" data-tip="Entfernen">${IC.weg}</button></div>${folgen("vst:" + k)}`).join("")}
        ${!VS.length && !eigen.length ? `<div class="pl-hinweis">${t ? "Im Thema sind keine typischen Fehler hinterlegt." : "Kommt mit dem Thema."}</div>` : ""}
        <button class="pl-klein" data-vstneu>${IC.plus}Eigene Beobachtung</button>`, sLink("tlgus", LV.vorstellungHinweis.seite, LV.vorstellungHinweis.t));
    }

    /* ---------- 5 Erhebung ---------- */
    function erhebenHtml() {
      const g = gruppeVon(p), ks = kinder(g);
      return `${karte("Formen", `<div class="lvx-chips">${LV.erheben.liste.map(x => `<button class="lvx-chip ${v.er.includes(x.id) ? "an" : ""}" data-er="${x.id}" ${x.tip ? `data-tip="${esc(x.tip)}"` : ""}>${esc(x.name)}</button>`).join("")}</div>
          ${SB.length ? `<div class="lvx-sb"><span>Standortbestimmung</span>${SB.map(b => `<span class="lvx-sb-e"><button class="lvx-chip ${v.er.includes("sb:" + b.id) ? "an" : ""}" data-er="sb:${esc(b.id)}">${esc((b.titel || b.kurz).replace(/^Standortbestimmung:\s*/, ""))}</button><a class="pl-s" href="#" data-buch="${esc(b.id)}|1" data-tip="Öffnen">${IC.blatt}</a></span>`).join("")}</div>` : ""}
          ${feld("lvf", "erT", v.erT, "Wann und wie, z. B. Einstiegsgespräch am Montag …", "gross")}`, sLink("tlgus", LV.erheben.seite, "Vorstellungen erfassen: Gespräche mit Anlässen, Befragungen, Zeichnungen, Beobachtungen …"))}
        ${karte("Erhebungsbogen", `<p class="lvx-p">A4 quer mit den Voraussetzungen und erwarteten Vorstellungen als Spalten${ks.length ? ` und den ${ks.length} Kindern als Zeilen (nummeriert, nur Anfangsbuchstabe)` : ""}. Bereits im Raster Eingetragenes steht schon drin.</p><button class="pl-knopf" data-bogen>${IC.druck}Bogen drucken</button>`)}`;
    }

    /* Zum Nachlesen: Zeitschriftenbeiträge zu den Merkmalen der Kinder (Ziel lv:<merkmal>, z. B. Kurzserie Basiswissen Inklusion) */
    function nachlesenHtml(g) {
      const da = new Set(); kinder(g).forEach(c => (info(g, c.id).m || []).forEach(m => da.add(m)));
      const zeilen = [];
      for (const m of da) {
        const l = (C.Z.hefte || []).flatMap(h => h.artikel.filter(a => (a.ziele || []).includes("lv:" + m)).map(a => ({ a, h }))).sort((x, y) => String(y.h.jahr).localeCompare(String(x.h.jahr)) || y.h.nr.localeCompare(x.h.nr)).slice(0, 4);
        if (l.length) zeilen.push(`<div class="lvx-nl"><small>${esc(merkmalVon(m)?.kurz || m)}</small><span>${l.map(({ a, h }) => `<button class="lvx-nl-a" data-zs="${h.id}|${a.seite}" data-tip="${esc(h.reihenname)} ${esc(h.heftnr || h.nr)} · S. ${a.seite}">${esc(a.titel)}</button>`).join("")}</span></div>`);
      }
      return zeilen.length ? `<div class="lvx-vor lvx-nachlesen"><span>Zum Nachlesen</span>${zeilen.join("")}</div>` : "";
    }
    /* ---------- 6 Folgen ---------- */
    function folgenHtml() {
      const g = gruppeVon(p), V = folgeVorschlaege(p), kz = kuerzel(g);
      const blick = Object.entries(v.blick).filter(([id]) => kinder(g).some(c => c.id === id));
      const zeile = k => `<div class="lvx-kons"><div class="lvx-kons-z">${k.von ? `<small>${esc(quelleName(p, k.von))}</small>` : ""}${feld("kt", k.id, k.t, "Folge für die Planung …")}</div>
        <div class="lvx-arten">${LV.arten.map(([a, n]) => `<button class="${k.art === a ? "an" : ""}" data-kart="${k.id}|${a}">${esc(n)}</button>`).join("")}</div><button class="lvx-x" data-kweg="${k.id}" data-tip="Entfernen">${IC.weg}</button></div>`;
      return `${karte("Konsequenzen für die Planung", `${v.kons.length ? v.kons.map(zeile).join("") : `<div class="pl-hinweis">Was folgt aus den Lernvoraussetzungen für deine Stunde? Folgen kannst du auch direkt bei jedem Punkt notieren.</div>`}
          <button class="pl-klein" data-kneu="">${IC.plus}Folge</button>
          ${V.length ? `<div class="lvx-vor"><span>Vorschläge aus deinen Angaben</span>${V.map((x, i) => `<button class="lvx-chip vor" data-kvor="${i}"><small>${esc(x.grund)}</small>${esc(x.t)}</button>`).join("")}</div>` : ""}
          ${nachlesenHtml(g)}`)}
        ${blick.length ? karte("Kinder im Blick", blick.map(([id, h]) => `<div class="lvx-blick"><b>${esc(nameIm(g, id, kz))}</b><span>${esc(norm(h)) || "<i>Noch keine Maßnahme</i>"}</span><button class="lvx-x" data-schritt="kinder" data-tip="Bei den Kindern bearbeiten">${I.pfeil}</button></div>`).join("")) : ""}`;
    }

    /* ---------- Text von Kapitel 1 (live) ---------- */
    /* Vorschau in der Gliederung, die im Entwurf-Dialog gewählt ist (Studienseminar oder allgemein) */
    const vorlage = () => { try { return JSON.parse(localStorage.getItem("gsp.planung.entwurf"))?.vorlage || "th"; } catch { return "th"; } };
    function seminarHtml() {
      const S = seminar(p, C), h = [], n = { a: 0 };
      const H = (t, sek) => h.push(`<h3 data-sek="${sek}" class="${sek === schritt ? "hier" : ""}">1.${++n.a} ${esc(t)}</h3>`);
      if (S.situation.length || S.absaetze.length) {
        H("Situation der Klasse", "gruppe");
        if (S.situation.length) h.push(`<ul>${S.situation.map(z => `<li>${esc(z.t)}${z.sub.length ? `<ul>${z.sub.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ul>`);
        S.absaetze.forEach(x => h.push(`<p><em>${esc(x.k)}:</em> ${esc(x.t)}</p>`));
      }
      if (S.hinweise.length) { H("Besondere Hinweise", "kinder"); h.push(`<ul>${S.hinweise.map(x => `<li><em>${esc(x.k)}:</em> ${esc(x.t || "[…]")}</li>`).join("")}</ul>`); }
      if (S.kb.length || S.erheben.length) {
        H("Fachliche und methodische Voraussetzungen", "lernstand");
        if (S.erheben.length) h.push(`<p>Die Lernvoraussetzungen habe ich erhoben durch: ${esc(S.erheben.join(", "))}.</p>`);
        S.kb.forEach((k, i) => {
          h.push(`<h4>1.${n.a}.${i + 1} ${esc(k.name)}</h4><table class="lvx-t-tab"><tr><th>Anforderungen, die die Stunde stellt</th><th>Die Mehrheit der Schüler …</th></tr>${k.zeilen.map(z => `<tr><td>${esc(z.nr)}) ${esc(z.soll)}${z.tz ? ` (${esc(z.tz)})` : ""}</td><td>${esc(z.ist)}</td></tr>`).join("")}</table>`);
          if (k.id === "sach" && S.vst.length) h.push(`<p>Erwartete Vorstellungen und Schwierigkeiten:</p><ul>${S.vst.map(x => `<li>${esc(x.t)}</li>`).join("")}</ul>`);
        });
        if (S.abw.length) h.push(`<p class="lvx-t-anl">Anlage: Abweichungen vom allgemeinen Lernstand · ${S.abw.reduce((a, k) => a + k.zeilen.length, 0)} Zeilen</p>`);
      }
      if (S.org.length) { H("Organisatorische Voraussetzungen", "gruppe"); S.org.forEach(x => h.push(`<p>${x.k ? `<em>${esc(x.k)}:</em> ` : ""}${esc(x.t)}</p>`)); }
      if (S.kons.length) h.push(`<h3 data-sek="folgen" class="${schritt === "folgen" ? "hier" : ""}">4 Methodische Entscheidungen</h3><ul>${S.kons.map(x => `<li>${esc(x.t)}</li>`).join("")}</ul>`);
      return h.join("");
    }
    function textZeichnen() {
      if (!aside.isConnected) return;
      if (vorlage() === "th") {
        const html = seminarHtml();
        aside.innerHTML = `<div class="lvx-text-k"><b>Kapitel 1 · Lernvoraussetzungen</b><small>so im Entwurf · Studienseminar</small></div><div class="lvx-text-i">${html || `<p class="leer">Noch leer – was du links einträgst, erscheint hier als Text.</p>`}</div>`;
        aside.querySelector(".hier")?.scrollIntoView({ block: "nearest" }); return;
      }
      const Q = window.PlanungEntwurf?.quellen ? window.PlanungEntwurf.quellen(C) : { buch: () => "", lehrplan: () => "", lit: () => null };
      const M = modell(p, C, Q);
      let n = 0, offen = false; const h = [], runs = x => x.map(y => y.italics ? `<em>${esc(y.s)}</em>` : esc(y.s)).join("");
      for (const b of M) {
        if (b.li && !offen) { h.push("<ul>"); offen = true; } if (!b.li && offen) { h.push("</ul>"); offen = false; }
        if (b.h) h.push(`<h3 data-sek="${b.sek}" class="${b.sek === schritt ? "hier" : ""}">1.${++n} ${esc(b.h)}</h3>`); else if (b.p) h.push(`<p>${runs(b.p)}</p>`); else h.push(`<li>${runs(b.li)}</li>`);
      }
      if (offen) h.push("</ul>");
      aside.innerHTML = `<div class="lvx-text-k"><b>Kapitel 1 · Bedingungsanalyse</b><small>so im Entwurf</small></div><div class="lvx-text-i">${M.length ? h.join("") : `<p class="leer">Noch leer – was du links einträgst, erscheint hier als Text.</p>`}</div>`;
      aside.querySelector(".hier")?.scrollIntoView({ block: "nearest" });
    }

    function zeichne(oben) {
      navZeichnen();
      el.classList.toggle("mit-text", textAn); $("[data-textan]", el).setAttribute("aria-pressed", textAn);
      el.dataset.schritt = schritt;
      rumpf.innerHTML = `<div class="lvx-i">${schritt === "gruppe" ? gruppeHtml() : schritt === "kinder" ? kinderHtml() : schritt === "lernstand" ? lernstandHtml() : schritt === "vst" ? vstHtml() : schritt === "erheben" ? erhebenHtml() : folgenHtml()}</div>`;
      if (oben) rumpf.scrollTop = 0;
      textZeichnen();
    }
    const neu = () => { const s = rumpf.scrollTop; zeichne(); rumpf.scrollTop = s; };
    const fokus = sel => setTimeout(() => { const z = $(sel, el); if (z) { z.focus(); const r = document.createRange(); r.selectNodeContents(z); r.collapse(false); getSelection().removeAllRanges(); getSelection().addRange(r); } }, 30);
    zeichne(true);

    const zu = () => { el.classList.remove("auf"); setTimeout(() => el.remove(), 200); document.removeEventListener("keydown", taste, true); o.zu?.(); };
    const geh = d => { const i = SCHRITTE.findIndex(s => s[0] === schritt) + d; if (i >= SCHRITTE.length) { zu(); return; } if (i < 0) return; schritt = SCHRITTE[i][0]; offenKind = null; zeichne(true); };
    const taste = e => {
      if (e.key === "Escape" && !document.querySelector(".pdl-pop")) { e.stopPropagation(); e.preventDefault(); zu(); return; }
      const ed = e.target.closest?.("input,select,textarea,[contenteditable]");
      if (!ed && (e.key === "ArrowDown" || e.key === "ArrowUp") && !e.altKey) { e.preventDefault(); e.stopPropagation(); geh(e.key === "ArrowDown" ? 1 : -1); }
    };
    document.addEventListener("keydown", taste, true);
    const splitLetzt = s => { const i = s.lastIndexOf("|"); return [s.slice(0, i), s.slice(i + 1)]; };
    const quelleVon = k => { const [id] = k.split("|"); if (id === "gus") return { lp: "" }; const a = AL.find(x => x.id === id); return { lp: id, seite: a?.seite || "" }; };
    const kindInfo = (id, fn) => gAendern(g => { g.kinder ||= {}; g.kinder[id] ||= {}; fn(g.kinder[id]); });
    const gruppeNeu = (kl) => {
      const k = kl ? tafelKlassen().find(x => x.id === kl) : null;
      const G = gruppen(), g = { id: uid(), name: k ? k.name.replace(/^klasse\s+/i, "") : window.PlanKlassen?.fuer(p.kl)?.name || "", stufe: +(k?.name.match(/[1-4]/)?.[0]) || +(String(p.klasse || "").match(/[1-4]/)?.[0]) || "", anzahl: "", mae: "", f: {}, fk: {}, r: {}, kl: k?.id || "", kinder: {}, eigene: [] };
      G.push(g); gruppenSichern(G); v.lg = g.id; if (g.stufe && !String(p.klasse || "").includes(g.stufe)) p.klasse = String(g.stufe); sichern(); zeichne(true);
      if (!k) setTimeout(() => $('[data-gk="name"]', el)?.focus(), 50);
    };

    el.addEventListener("input", e => {
      const z = e.target, d = z.dataset, txt = () => z.isContentEditable ? z.innerText.trim() : z.value;
      if (d.gk) { gAendern(g => { g[d.gk] = d.gk === "anzahl" || d.gk === "mae" ? (+z.value || "") : z.value.trim(); }); if (d.gk === "name") $$(`[data-lg="${v.lg}"]`, el).forEach(b => b.textContent = z.value.trim() || "Ohne Namen"); return; }
      if (d.gf) { gAendern(g => { (g.f ||= {})[d.gf] = txt(); }); return; }
      if (d.gr) { gAendern(g => { (g.r ||= {})[d.gr] = txt(); }); return; }
      if (d.lvf) { v[d.lvf] = txt(); sichern(); return; }
      if (d.kst) { kindInfo(d.kst, i => { i.st = txt(); }); return; }
      if (d.khi) { kindInfo(d.khi, i => { i.hi = txt(); }); return; }
      if (d.heute) { v.blick[d.heute] = txt(); sichern(); return; }
      if (d.kt) { const k = v.kons.find(x => x.id === d.kt); if (k) { k.t = txt(); sichern(); } return; }
      if (d.agt) { const k = d.agt, q = z.closest(".lv-f").querySelector("p").textContent; v.ag[k] = { ...(v.ag[k] || {}), ...quelleVon(k), q, t: txt() }; z.closest(".lv-f").classList.toggle("da", !!(v.ag[k].e || norm(v.ag[k].t))); sichern(); return; }
      if (d.vwt != null) { v.vw[+d.vwt].t = txt(); sichern(); return; }
      if (d.vwist != null) { v.vw[+d.vwist].ist = txt(); sichern(); return; }
      if (d.vwabt || d.vwabm) { const [i, r] = (d.vwabt || d.vwabm).split("|"), x = v.vw[+i]; x.ab ||= {}; x.ab[r] ||= {}; x.ab[r][d.vwabt ? "t" : "m"] = txt(); sichern(); return; }
      if (d.vste) { v.vst[d.vste].t = txt(); sichern(); return; }
    });
    el.addEventListener("change", e => {
      const d = e.target.dataset;
      if ("gkl" in d) { gAendern(g => { g.kl = e.target.value; }); neu(); }
    });
    el.addEventListener("keydown", e => { if (e.target.id === "lvxKindNeu" && e.key === "Enter") { e.preventDefault(); $("[data-kidneu]", el)?.click(); } });

    el.addEventListener("click", e => {
      if (e.target.closest(".pl-s")) return;
      if (e.target.closest(".lvx-grund")) { zu(); return; }
      const z = e.target.closest("button"); if (!z) return;
      const d = z.dataset;
      if ("zu" in d) { zu(); return; }
      if (d.schritt) { schritt = d.schritt; offenKind = null; zeichne(true); return; }
      if ("weiter" in d) { geh(1); return; }
      if ("zurueck" in d) { geh(-1); return; }
      if ("textan" in d) { textAn = !textAn; if (breit()) try { localStorage.setItem(TEXT, JSON.stringify(textAn)); } catch { } zeichne(); return; }
      if ("bogen" in d) { bogen(p, t); return; }
      /* Lerngruppe */
      if (d.lg) { v.lg = v.lg === d.lg ? "" : d.lg; const g = gruppeVon(p); if (g?.stufe) p.klasse = String(g.stufe); sichern(); neu(); return; }
      if ("lgneu" in d) { gruppeNeu(""); return; }
      if (d.lgtafel) { gruppeNeu(d.lgtafel); return; }
      if (d.gkl2) { gAendern(g => { g.kl = d.gkl2; }); neu(); return; }
      if ("lgweg" in d) {
        const g = gruppeVon(p); if (!g) return;
        const n = L().P.filter(x => x.lv?.lg === g.id).length;
        if (!confirm(`Lerngruppe „${g.name || "ohne Namen"}“ löschen?${n > 1 ? ` Sie ist ${n} Stunden zugeordnet.` : ""} Die Kinder im Tafeltool bleiben erhalten.`)) return;
        Papierkorb.hinein("lerngruppe", g.name, { e: g, stunden: L().P.filter(x => x.lv?.lg === g.id).map(x => x.id) }).then(da => { if (!da) return;
          gruppenSichern(gruppen().filter(x => x.id !== g.id)); L().P.forEach(x => { if (x.lv?.lg === g.id) x.lv.lg = ""; }); sichern(); neu(); });
        return;
      }
      if (d.gstufe) { gAendern(g => { g.stufe = +d.gstufe; }); p.klasse = d.gstufe; sichern(); neu(); return; }
      /* Kinder */
      if (d.filter) { filter = d.filter; neu(); return; }
      if (d.kauf) { offenKind = offenKind === d.kauf ? null : d.kauf; neu(); return; }
      if (d.blick) { if (d.blick in v.blick) delete v.blick[d.blick]; else { v.blick[d.blick] = ""; } sichern(); neu(); if (d.blick in v.blick) fokus(`[data-kid="${d.blick}"] [data-heute]`); return; }
      if (d.merk) { const [id, m] = d.merk.split("|"); kindInfo(id, i => { i.m ||= []; i.m = i.m.includes(m) ? i.m.filter(x => x !== m) : [...i.m, m]; if (m === "spf" && !i.m.includes("spf")) i.fs = ""; }); neu(); return; }
      if (d.fs) { const [id, s] = splitLetzt(d.fs); kindInfo(id, i => { i.fs = i.fs === s ? "" : s; }); neu(); return; }
      if ("kidneu" in d) { const inp = $("#lvxKindNeu", el), name = norm(inp?.value); if (!name) { inp?.focus(); return; } const id = uid(); gAendern(g => { (g.eigene ||= []).push({ id, name }); }); offenKind = id; neu(); setTimeout(() => $("#lvxKindNeu", el)?.focus(), 30); return; }
      if (d.kidweg) { if (!confirm("Kind aus der Lerngruppe entfernen?")) return; gAendern(g => { g.eigene = (g.eigene || []).filter(c => c.id !== d.kidweg); delete (g.kinder || {})[d.kidweg]; }); delete v.blick[d.kidweg]; offenKind = null; neu(); return; }
      /* Lernstand */
      if (d.r) { const [vw, kid] = d.r.split("|"); const r = (v.rast[vw] ||= {}); const folge = { "": "s", s: "t", t: "n", n: "" }; const w = folge[r[kid] || ""]; if (w) r[kid] = w; else delete r[kid]; sichern(); z.className = `lvx-rz-z ${w}`; z.textContent = RASTER.find(y => y[0] === w)?.[1] || ""; rasterFuss(); if ($(".lvx-mehr", el)) neu(); return; }
      if (d.rall) { const g = gruppeVon(p), r = (v.rast[d.rall] ||= {}); kinder(g).forEach(c => { r[c.id] ||= "s"; }); sichern(); neu(); return; }
      if ("vwneu" in d) { v.vw.push({ id: uid(), t: "", s: "", tz: [] }); sichern(); neu(); setTimeout(() => $$("[data-vwt]", el).pop()?.focus(), 30); return; }
      if (d.vor) { const x = vorschlaege(p, t, C)[+d.vor]; if (x) { const id = uid(); v.vw.push({ id, t: x.t, s: x.s || "", tz: x.tz || [] }); if (x.rast) v.rast[id] = { ...x.rast }; sichern(); neu(); } return; }
      if (d.vwweg) { const x = v.vw.splice(+d.vwweg, 1)[0]; if (x) { delete v.rast[x.id]; v.kons = v.kons.filter(k => k.von !== "vw:" + x.id); } sichern(); neu(); return; }
      if (d.vwkb) { const [i, k] = d.vwkb.split("|"); v.vw[+i].kb = k === "sach" ? undefined : k; sichern(); neu(); return; }
      if (d.vwmehr) { mehrAuf.has(d.vwmehr) ? mehrAuf.delete(d.vwmehr) : mehrAuf.add(d.vwmehr); neu(); if (mehrAuf.has(d.vwmehr)) fokus(`[data-vwist="${v.vw.findIndex(x => x.id === d.vwmehr)}"]`); return; }
      if (d.vwtz) { const [i, id] = d.vwtz.split("|"); const x = v.vw[+i]; x.tz ||= []; x.tz = x.tz.includes(id) ? x.tz.filter(y => y !== id) : [...x.tz, id]; sichern(); neu(); return; }
      if (d.stand) { const [i, w] = splitLetzt(d.stand); const x = v.vw[+i]; x.s = x.s === w ? "" : w; sichern(); neu(); return; }
      if (d.ein) { const [k, w] = splitLetzt(d.ein); const a = v.ag[k] || {}; const q = z.closest(".lv-f").querySelector("p").textContent; v.ag[k] = { ...a, ...quelleVon(k), q, e: a.e === w ? "" : w }; if (!v.ag[k].e && !norm(v.ag[k].t)) delete v.ag[k]; sichern(); neu(); return; }
      if (d.notiz) { const k = d.notiz, a = v.ag[k] || {}; const q = z.closest(".lv-f").querySelector("p").textContent; v.ag[k] = { ...a, ...quelleVon(k), q, auf: !a.auf }; neu(); fokus(`[data-agt="${CSS.escape(k)}"]`); return; }
      /* Vorstellungen */
      if (d.vst) {
        const [k, w] = splitLetzt(d.vst), x = VS.find(y => y.key === k), alt = v.vst[k];
        if (k.startsWith("e:")) { alt.s = alt.s === w ? "" : w; }
        else if (alt?.s === w) delete v.vst[k];
        else v.vst[k] = { t: x?.t || alt?.t || "", b: x?.b || alt?.b || null, s: w };
        sichern(); neu(); return;
      }
      if ("vstneu" in d) { const k = "e:" + uid(); v.vst[k] = { t: "", s: "erwartet", b: null }; sichern(); neu(); fokus(`[data-vste="${k}"]`); return; }
      if (d.vstweg) { delete v.vst[d.vstweg]; v.kons = v.kons.filter(k => k.von !== "vst:" + d.vstweg); sichern(); neu(); return; }
      if (d.er) { v.er = v.er.includes(d.er) ? v.er.filter(x => x !== d.er) : [...v.er, d.er]; sichern(); neu(); return; }
      /* Folgen */
      if ("kneu" in d) { const ART = { sprache: "sprache", foerder: "diff", arbeit: "diff", methode: "methode", sozial: "methode", raum: "orga", alltag: "orga", ausstattung: "material" }; const k = { id: uid(), t: "", art: ART[d.kneu.replace(/^feld:/, "")] || (d.kneu.startsWith("vw:") ? "diff" : d.kneu.startsWith("vst:") ? "methode" : ""), von: d.kneu }; v.kons.push(k); sichern(); neu(); fokus(`[data-kt="${k.id}"]`); return; }
      if (d.kweg) { v.kons = v.kons.filter(k => k.id !== d.kweg); sichern(); neu(); return; }
      if (d.kart) { const [id, a] = d.kart.split("|"); const k = v.kons.find(x => x.id === id); if (k) { k.art = k.art === a ? "" : a; sichern(); neu(); } return; }
      if (d.ichanf) { const a = LV.ich.anfaenge[+d.ichanf]?.[1]; if (a) { v.ich = (norm(v.ich) ? norm(v.ich).replace(/([^.!?…])$/, "$1.") + " " : "") + a; sichern(); neu(); fokus('[data-lvf="ich"]'); } return; }
      if (d.kvor) { const x = folgeVorschlaege(p)[+d.kvor]; if (x) { v.kons.push({ id: uid(), t: x.t, art: x.art, von: x.von }); sichern(); neu(); } return; }
    });
    /* Summenzeile des Rasters ohne Neuzeichnen */
    function rasterFuss() {
      const g = gruppeVon(p), sp = v.vw.filter(x => norm(x.t));
      $$(".lvx-rast tfoot td:not(.k)", el).forEach((td, j) => { const z = rasterZahl(p, g, sp[j].id); td.innerHTML = `<span class="s">${z.s}</span><span class="t">${z.t}</span><span class="n">${z.n}</span>`; });
      $$(".lvx-vw", el).forEach((row, i) => { const x = v.vw[i]; const z = rasterZahl(p, g, x.id), r = $(".lvx-rz", row); if (r) r.innerHTML = `<b>${z.s}</b>/${z.da} sicher`; });
    }
  }

  window.LernVoraussetzungen = { seminar, mitKuerzel, abweichung, laden, oeffnen, box, struktur, modell, kurz, uebersicht, bogen, raster, gruppen, kinder, anonym, anonymDom, get LV() { return LV; } };
})();
