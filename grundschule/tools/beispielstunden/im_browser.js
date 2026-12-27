/* Läuft in der geöffneten App (werkzeug.js): liest Themen, Bausteine und Lehrplan so, wie die App sie kennt, und prüft Beispielstunden */
window.BSP = (() => {
  const WEG = ["geheimschrift", "buchstabensalat", "umrisse", "suchsel", "scheinwirklich", "eigen"];
  const SCHWACH = { gemuese: ["beet", "tabelle"], saatgut: ["okulieren", "art", "begriffe"], kraeuter: ["lebensdauer", "spiralebild", "begriffe"], obst: ["vergleich", "form", "vitamin"], blumen: ["besonder"], klettern: ["strategie"], faerben: ["richtig"], nuetzlinge: ["geraet", "ernaehrung", "begriffe"] };
  const WERKZ = ["timer", "laut", "arbeit", "ablauf", "ziehen", "gruppen"], ORTE = ["Sitzkreis", "Halbkreis", "Kinositz", "am Platz", "Tischgruppen", "an Stationen", "im Schulhaus", "draußen"];
  const SUBJ = { mathe: "Der Schüler", sachunterricht: "Der Schüler" }, TH = { mathe: 1, deutsch: 1 };
  const T = new Map(), thema = async k => { if (!T.has(k)) T.set(k, await (await fetch(`daten/themen/${k}.json`)).json()); return T.get(k); };
  const lit = id => PL.C.Z.lit.find(b => b.id === id);
  /* Beleg-Link → [Kennung, Seiten]; Webseiten haben keine echte Seite */
  const quelle = a => { const [id, s] = a.dataset.buch.split("|"); return [id, a.classList.contains("web") ? "" : (/ · S\. ([\d–\-, f.]+)/.exec(a.dataset.tip || "")?.[1] || s || "").trim()]; };
  const marke = ([id, s]) => `[[${id}${s ? " " + s : ""}]]`;
  function dom(html) {
    const d = document.createElement("div"); d.innerHTML = String(html).replace(/<img /g, "<img data-x ").replace(/ src=/g, " data-src=");
    d.querySelectorAll("[data-ziele][data-buch]").forEach(a => { const q = quelle(a); a.dataset.ziele.split(/\s+/).forEach(z => { const el = d.querySelector(`[data-b="${z}"]`); if (!el || !lit(q[0])) return;
      /* trägt ein Teil des Absatzes einen eigenen Beleg, gilt dieser nur für den Text davor */
      const innen = el.querySelector("[data-b]"); innen ? innen.before(` ${marke(q)} `) : el.append(` ${marke(q)}`); }); a.remove(); });
    d.querySelectorAll("a[data-buch]").forEach(a => { const q = quelle(a); a.replaceWith(lit(q[0]) ? marke(q) : ""); });
    d.querySelectorAll("figure,svg,button,.h-q,.quellen-am").forEach(x => { if (!/\[\[/.test(x.textContent)) x.remove(); });
    return d;
  }
  function text(html) {
    const d = dom(html); d.querySelectorAll("h3,h4,h5").forEach(h => h.prepend("\n## ")); d.querySelectorAll("li").forEach(l => l.prepend("\n- ")); d.querySelectorAll("tr").forEach(l => l.prepend("\n| ")); d.querySelectorAll("td,th").forEach(l => l.append(" | ")); d.querySelectorAll("p,h3,h4,h5,ul,ol,table").forEach(p => p.append("\n"));
    return d.textContent.replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
  }
  const marken = s => new Set([...String(s).matchAll(/\[\[([^\]]+)\]\]/g)].map(m => m[1].trim()));

  /* „12–14, 20“ → [12, 13, 14, 20] */
  const seiten = s => [...String(s).matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)].flatMap(([, a, b]) => Array.from({ length: Math.max(1, Math.min(500, (b || a) - a + 1)) }, (_, i) => +a + i));
  /* Darf eine Stunde diese Marke zitieren? Ja, wenn sie so auf der Themenseite steht oder wenn dort jede ihrer Seiten belegt ist. Webquellen verlieren auf der Themenseite ihre Seite, dort genügt die Kennung. */
  function belegt(m, erlaubt) {
    if (erlaubt.has(m)) return true; const [, id, s] = /^(\S+)\s*(.*)$/.exec(m) || []; if (!s || /:/.test(m)) return false; if (lit(id)?.web && erlaubt.has(id)) return true;
    const da = new Set([...erlaubt].filter(x => x.startsWith(id + " ") && !/:/.test(x)).flatMap(x => seiten(x.slice(id.length)))), will = seiten(s); return will.length > 0 && will.every(x => da.has(x));
  }

  /* ---------- Mappe ---------- */
  function knoten(t) {
    return (t.lehrplan || []).map(id => [id, PL.C.Z.knoten[id]]).filter(([, r]) => r && ["th", "kmk", "pr"].includes(r.land)).sort((a, b) => (b[1].land === "th") - (a[1].land === "th"))
      .map(([id, r]) => `### ${id} (${r.land}) ${r.bereich || ""} / ${r.k.titel}\n` + (r.k.bloecke || []).map(b => `*${b.t}*\n` + (b.l || []).map(x => "- " + String(x).replace(/^\t+/, "  ")).join("\n")).join("\n")).join("\n\n");
  }
  async function mappe(k) {
    const t = await thema(k), A = key => t.abschnitte.filter(a => a.key === key && !a.land).map(a => text(a.html)).join("\n");
    const v = (AB.vorschlaege(t) || []).filter(x => !WEG.includes(x.typ)).map(x => { let b = null; try { b = AB.vorschlagBaustein(x); } catch { } return "- " + (x.name || x.typ) + ": `" + JSON.stringify(b?.bs ? b.bs.map(kurz) : b ? kurz(b) : { typ: x.typ, ...x.d }) + "`"; });
    const abschn = t.abschnitte.map(a => a.key);
    return [`# ${t.titel} (${k})`, `Bereich: ${t.bereich} · Klassen: ${t.klassen.join(", ")}\n${t.kurz || ""}`,
      `Als Material aus dem Thema verlinkbar: ${["versuche", "ideen", "spiele", "rezepte"].filter(x => abschn.includes(x)).map(x => `${k}?abschnitt=${x}`).join(" · ") || "nichts"}`,
      `# Sachinfo (nur hieraus zitieren, Marken genau übernehmen)\n${A("sachinfo")}`,
      ...[["fehler", "Typische Fehler und Vorstellungen"], ["ziele", "Ziele"], ["versuche", "Versuche"], ["ideen", "Unterrichtsideen"], ["spiele", "Spiele und Methoden"], ["rezepte", "Rezepte"], ["differenzierung", "Differenzierung"], ["steckbriefe", "Steckbriefe"]].filter(([a]) => abschn.includes(a)).map(([a, n]) => `# ${n}\n${A(a).slice(0, 7000)}`),
      `# Wortschatz\n${(t.wortschatz || []).slice(0, 45).map(w => `${w.art ? w.art + " " : ""}${w.wort}`).join(", ")}`,
      `# Lehrplan (Kennung für quelle.id)\n${knoten(t)}`,
      `# Fertige Vorschläge der App für Arbeitsblatt-Bausteine\n${v.join("\n") || "keine"}`].join("\n\n") + "\n";
  }
  const kurz = b => { const { id, br, kw, zugSig, ...r } = b; const n = neu(b.typ), o = { typ: b.typ }; for (const [k, v] of Object.entries(r)) if (JSON.stringify(v) !== JSON.stringify(n[k])) o[k] = v; return o; };
  /* Felder, die nur im Programmtext der Bausteine vorkommen (feste Zahlen, eigene Daten) */
  let CODE = ""; const codeLaden = async () => { CODE ||= (await Promise.all([...document.scripts].map(x => x.src).filter(x => /\/js\/blatt\//.test(x)).map(async x => (await fetch(x)).text()))).join("\n"); };
  const neu = typ => { const n = AB.B[typ]?.neu; return structuredClone((typeof n === "function" ? n.call(AB.B[typ]) : n) || {}); };

  /* ---------- Bausteinverzeichnis ---------- */
  const optionen = (f, d) => { let o = f.o; try { if (typeof o === "function") o = o(d); } catch { o = null; } return Array.isArray(o) ? o.map(x => Array.isArray(x) ? `${x[0]}=${String(x[1]).replace(/<[^>]+>/g, "").slice(0, 40)}` : String(x?.id ?? x)).slice(0, 60).join(" ; ") : ""; };
  function felder(B, d) { let f = B.f; try { if (typeof f === "function") f = f(d); } catch { f = []; } return (Array.isArray(f) ? f : []).filter(x => x && x.k); }
  function bausteine() {
    const kat = {}; for (const [typ, B] of Object.entries(AB.B)) if (!WEG.includes(typ)) (kat[B.kat] ||= []).push([typ, B]);
    return "# Bausteine im Arbeitsblatt-Editor\nJe Baustein: Kennung, Name, Voreinstellung, Felder (Optionen: wert=Anzeige)\n\n" + Object.entries(kat).map(([k, l]) => `## ${k}\n\n` + l.map(([typ, B]) => {
      const d = neu(typ), fs = felder(B, d).map(f => { const o = optionen(f, d); return `  - ${f.k} (${f.t}${f.min != null ? ` ${f.min}–${f.max}` : ""}) ${typeof f.l === "string" ? f.l : ""}${o ? ": " + o : ""}`; });
      return `### ${typ} – ${B.name}\n${SCHWACH[typ] ? "nicht verwenden: modus " + SCHWACH[typ].join(", ") + "\n" : ""}Voreinstellung: \`${JSON.stringify(d).slice(0, 1500)}\`\n${fs.join("\n")}`;
    }).join("\n\n")).join("\n\n") + "\n";
  }

  /* ---------- Prüfung ---------- */
  const blattDoc = x => { const d = ABSpeicher.leer(x.name); Object.assign(d.s, structuredClone(x.s || {})); d.bs = structuredClone(x.bs).map((y, i) => ({ ...y, id: "b" + i })); return d; };
  /* ---------- Arbeitsblätter: gilt für Beispielstunden und für die Blätter der Themenseiten (daten/arbeitsblaetter/) ---------- */
  async function blaetterPruefen(b, { f, w, svg, fest }) {
    const F = (ok, t) => { if (!ok) f.push(t); }, W = (ok, t) => { if (!ok) w.push(t); }, voll = s => typeof s === "string" && s.trim().length > 0;
    /* Lineatur wie in den Heften der Klassenstufe; Häuser am Zeilenanfang nur in Klasse 1 */
    const LIN = { 1: ["1"], 2: ["2"], 3: ["3", "4"], 4: ["4", "5"] }[b.klasse] || [], linOk = l => LIN.includes(String(l)) || ["k5", "k7", "0"].includes(String(l));
    for (const x of b.blaetter || []) { F(String(x.s?.klasse) === String(b.klasse), `Blatt ${x.id}: s.klasse muss „${b.klasse}“ sein`); F(linOk(x.s?.lin), `Blatt ${x.id}: s.lin „${x.s?.lin ?? "fehlt"}“ passt nicht zu Klasse ${b.klasse} (${LIN.join(" oder ")}; Karo oder „0“ gehen immer)`); if (+b.klasse > 1) F(x.s?.haus !== true && x.s?.haus !== "an" && !(x.bs || []).some(y => y.haus === "an"), `Blatt ${x.id}: Schreibhäuser nur in Klasse 1`);
      (x.bs || []).forEach((y, i) => { if (y.lin) F(linOk(y.lin), `Blatt ${x.id}, Baustein ${i + 1} (${y.typ}): lin „${y.lin}“ passt nicht zu Klasse ${b.klasse}`); }); }
    /* Passt das Blatt zur Klasse? Schriftgröße, Satzlänge, Lese- und Schreibmenge (Richtwerte, eigene Setzung) */
    const MASS = { 1: { gr: 16, satz: 8, wort: 45, zeil: 4 }, 2: { gr: 15, satz: 12, wort: 110, zeil: 9 }, 3: { gr: 14, satz: 16, wort: 190, zeil: 16 }, 4: { gr: 13, satz: 20, wort: 280, zeil: 22 } }[b.klasse];
    if (MASS) for (const x of b.blaetter || []) {
      const n = `Blatt ${x.id}`, S = [], rein = q => String(q || "").replace(/data:[^\s"]+/g, "").replace(/[*_\[\]]/g, " "); let zeilen = 0;
      F(+(x.s?.groesse ?? 15) >= MASS.gr, `${n}: Schriftgröße ${x.s?.groesse ?? 15} ist für Klasse ${b.klasse} zu klein (mindestens ${MASS.gr})`);
      for (const y of x.bs || []) { S.push(rein(y.anw), ...(["text", "kasten", "lesetext", "lueckentext"].includes(y.typ) ? [rein(y.titel), rein(y.text)] : [])); if (y.typ === "tabelle") for (const r of y.zellen || []) for (const q of r) S.push(rein(String(q || "").replace(/\[[^\]]*\]/g, ""))); if (["aufgabe", "linien"].includes(y.typ) && !/^(k5|k7|0)$/.test(y.lin || x.s?.lin)) zeilen += +y.z || 0; }
      const woerter = q => q.split(/\s+/).filter(z => /\p{L}/u.test(z)).length, lang = S.flatMap(q => q.split(/[.!?:;•]+(?=\s|$)|\n/)).filter(q => woerter(q) > MASS.satz), summe = S.reduce((q, z) => q + woerter(z), 0);
      W(!lang.length, `${n}: Satz mit mehr als ${MASS.satz} Wörtern für Klasse ${b.klasse}: ${lang.map(q => q.trim().slice(0, 60)).slice(0, 3).join(" | ")}`); W(summe <= MASS.wort, `${n}: ${summe} Wörter zu lesen, Richtwert für Klasse ${b.klasse} sind ${MASS.wort}`); W(zeilen <= MASS.zeil, `${n}: ${zeilen} Schreibzeilen, Richtwert für Klasse ${b.klasse} sind ${MASS.zeil}`);
    }
    for (const x of b.blaetter || []) {
      const n = `Blatt ${x.id}`; F(voll(x.name), n + ": name fehlt"); F(voll(x.s?.titel), n + ": s.titel fehlt"); const d0 = ABSpeicher.leer().s; for (const y of Object.keys(x.s || {})) F(y in d0 || ["klasse", "haus", "band"].includes(y), `${n}: Einstellung s.${y} gibt es nicht`);
      let ok = true; (x.bs || []).forEach((y, i) => { const B = AB.B[y.typ], m = `${n}, Baustein ${i + 1} (${y.typ})`; if (!B) { ok = false; f.push(m + ": gibt es nicht"); return; } F(!WEG.includes(y.typ) && !SCHWACH[y.typ]?.includes(y.modus), m + ": wird nicht mehr angeboten");
        F(!(y.typ === "gruppen" && y.vorlage === "eigen" && !y.items?.length), m + ": eigene Vorlage braucht items, sonst bleibt die Tabelle leer");
        const da = { ...neu(y.typ), ...y }, fl = felder(B, da), erl = new Set([...Object.keys(neu(y.typ)), ...fl.map(q => q.k), "typ", "breite", "auf", "titel", "stil", "schrift", "groesse", "seed", "niveau", "bf", "items", "reihe", "mix", "sym", "bq"]); for (const q of Object.keys(y)) W(q[0] === "_" || erl.has(q) || new RegExp(`\\b${q}\\b`).test(CODE), `${m}: Feld „${q}“ ist unbekannt`);
        for (const q of fl) if (q.t === "wahl" && y[q.k] != null && Array.isArray(q.o)) F(q.o.some(o => String(Array.isArray(o) ? o[0] : o?.id ?? o) === String(y[q.k])), `${m}: ${q.k}=${y[q.k]} ist keine gültige Option`); });
      if (!ok) continue; const d = blattDoc(x); d.bs.forEach((y, i) => { d.bs[i] = { ...neu(y.typ), ...y }; });
      try { await AB.sprachenBereit?.(d); for (const loes of [false, true]) { const L = AB.layout(d, { loes }); if (loes) W(L.seiten.length === x._seiten, `${n}: Lösung hat ${L.seiten.length} statt ${x._seiten} Seiten, Lösungstexte kürzen`); else { F(L.seiten.length <= 2, `${n}: ${L.seiten.length} Seiten, höchstens 2`); x._seiten = L.seiten.length; const u = L.seiten.at(-1), voll = Math.max(0, ...u.stuecke.map(q => q.y + q.h)) / u.unten;
          if (L.seiten.length > 1) F(voll > .45, `${n}: die letzte Seite ist fast leer, bitte kürzen oder mehr Aufgaben (Zeilen verringern, Bausteine kürzen)`); else W(voll > .5, `${n}: das Blatt ist nur zu ${Math.round(voll * 100)} % gefüllt`);
          for (const p of L.seiten) for (const q of p.stuecke) W(!(q.off > 0), `${n}: Baustein ${q.b.typ} wird über den Seitenrand geteilt`); } L.seiten.forEach((s, i) => { const o = AB.seiteSvg(L, s, d, { id: "p" + x.id + loes + i }); W(!/NaN|undefined/.test(o.replace(/data:[^"')\s]+/g, "")), `${n}: NaN oder undefined im Bild`); svg.push({ name: x.id + (loes ? "-loesung" : "") + (L.seiten.length > 1 ? "-" + (i + 1) : ""), svg: o }); }); } fest[x.id] = JSON.parse(JSON.stringify(d.bs)).map(({ id, ...r }) => r); } catch (e) { f.push(`${n}: lässt sich nicht zeichnen (${e.message})`); }
    }
    for (const x of b.blaetter || []) F(!/data:image\/svg\+xml(?!;base64)[^"\\]*#/.test(JSON.stringify(x)), `Blatt ${x.id}: „#“ in einer SVG-Adresse macht das Bild kaputt, „%23“ schreiben`);
    for (const x of b.blaetter || []) for (const y of x.bs || []) for (const q of ["anw", "text"]) W((String(y[q] || "").replace(/_{3,}/g, "").match(/__/g) || []).length < 2, `Blatt ${x.id}: „__“ in ${q} wird als Formatierung gelesen, Baustein lueckentext nehmen`);
  }
  /* Blätter einer Themenseite: { thema, blaetter: [{ id, klasse, name, kurz, stufe?, s, bs }] } */
  async function pruefeBlaetter(id, T0) {
    const f = [], w = [], svg = [], fest = {}, F = (ok, t) => { if (!ok) f.push(t); }, voll = s => typeof s === "string" && s.trim().length > 0;
    await codeLaden(); F(T0.thema === id, "thema passt nicht zum Dateinamen"); F(T0.blaetter?.length, "blaetter fehlt"); const da = new Set(), t = await thema(id);
    for (const x of T0.blaetter || []) {
      const n = `Blatt ${x.id}`; F(/^[a-z0-9-]+$/.test(x.id || "") && !da.has(x.id), `${n}: id fehlt oder doppelt`); da.add(x.id);
      F(["1", "2", "3", "4"].includes(String(x.klasse)) && t.klassen.map(String).includes(String(x.klasse)), `${n}: klasse ${x.klasse} gehört nicht zum Thema`);
      F(voll(x.name) && x.name.length <= 60, `${n}: name fehlt oder ist länger als 60 Zeichen`); F(voll(x.kurz) && x.kurz.length <= 140, `${n}: kurz fehlt oder ist länger als 140 Zeichen`); F(!x.stufe || ["basis", "erw"].includes(x.stufe), `${n}: stufe ungültig`);
      /* Differenzierung: Sterne im Blatt oder ein Paar Basis und Erweitert */
      const st = new Set((x.bs || []).map(y => +y.niveau || 0).filter(Boolean));
      if (x.stufe) F(T0.blaetter.some(y => y.stufe && y.stufe !== x.stufe && String(y.klasse) === String(x.klasse) && y.paar === x.paar), `${n}: zu stufe „${x.stufe}“ fehlt das Gegenstück (gleiche klasse, gleiches paar)`);
      else F(st.has(1) && st.has(3), `${n}: Aufgaben mit niveau 1 und 3 nötig (Sterne), hat ${[...st].sort().join(", ") || "keine"}`);
      const reihe = (x.bs || []).map(y => +y.niveau || 0).filter(Boolean); F(reihe.every((q, i) => !i || q >= reihe[i - 1]), `${n}: Sterne müssen aufsteigen (${reihe.join(", ")})`);
      await blaetterPruefen({ klasse: x.klasse, blaetter: [x] }, { f, w, svg, fest });
    }
    return { karten: [], f: f.filter(Boolean), w: w.filter(Boolean), svg, fest };
  }

  async function pruefe(id, b, andere) {
    const k = b.thema, weitere = id.startsWith(k + "-") && /^[2-9]$/.test(id.slice(k.length + 1));
    const f = [], w = [], svg = [], fest = {}, F = (ok, t) => { if (!ok) f.push(t); }, W = (ok, t) => { if (!ok) w.push(t); };
    await codeLaden(); const t = await thema(k), fach = k.split("/")[0], pl = b.plan || {}, ZW = window.ZielWerkstatt, voll = s => typeof s === "string" && s.trim().length > 0;
    F(id === k || weitere, "thema passt nicht zum Dateinamen"); for (const x of ["titel", "kurz", "klasse", "funktion"]) F(voll(String(b[x] ?? "")), x + " fehlt");
    W((b.kurz || "").length <= 170, "kurz ist länger als 170 Zeichen"); W((b.titel || "").length <= 70, "titel ist länger als 70 Zeichen");
    F(["1", "2", "3", "4"].includes(String(b.klasse)), `klasse ${b.klasse} muss 1 bis 4 sein`); const fremd = !t.klassen.map(String).includes(String(b.klasse)); /* Klasse außerhalb des Themas: Vorstufe oder Vertiefung */ F([45, 90].includes(b.dauer), "dauer muss 45 oder 90 sein");
    F(["Einführung", "Erarbeitung", "Übung", "Wiederholung"].includes(b.funktion), "funktion ungültig");
    /* Ziele */
    const neuTh = i => { const q = PL.C.Z.knoten[i]; return q?.land === "th" && !String(q.key).includes("~"); };
    const knot = m => { const q = m?.quelle?.id && PL.C.Z.knoten[m.quelle.id]; return q && ((t.lehrplan || []).includes(m.quelle.id) || q.fach === fach && (fremd || neuTh(m.quelle.id))) && q; };
    const lpText = id => JSON.stringify(PL.C.Z.knoten[id]?.k || "").replace(/\\t|\\n/g, " ").replace(/\s+/g, " ");
    for (const [z, m, n] of [[pl.grobziel, pl.grobMeta, "Hauptziel"], ...(fach === "deutsch" ? [[pl.grobziel2, pl.grobMeta2, "Hauptziel 2"]] : [])]) {
      F(voll(z), n + " fehlt"); if (!voll(z)) continue;
      const c = ZW.pruefen(z, fach, { art: "haupt", meta: m }); F(ZW.kernOk(c), `${n}: ${c.filter(x => !x.ok && !x.opt).map(x => x.name + " (" + x.tip + ")").join("; ")}`);
      F(knot(m), `${n}: grobMeta.quelle.id muss ein Lehrplanknoten des Themas sein`);
      if (knot(m)) { F(voll(m.quelle.t), `${n}: quelle.t (Wortlaut im Lehrplan) fehlt`); if (m.quelle.t) F(lpText(m.quelle.id).includes(String(m.quelle.t).replace(/\s+/g, " ").replace(/"/g, '\\"').slice(0, 60)), `${n}: quelle.t steht so nicht im Knoten ${m.quelle.id}`); W(PL.C.Z.knoten[m.quelle.id].land === "th" || !(t.lehrplan || []).some(i => PL.C.Z.knoten[i]?.land === "th"), `${n}: besser einen Thüringer Knoten nehmen`); }
    }
    if (fach === "deutsch") { const kb = [pl.grobMeta?.kb, pl.grobMeta2?.kb]; F(kb[0] && kb[1] && kb[0] !== kb[1], "Deutsch: beide Hauptziele brauchen kb aus verschiedenen Lernbereichen"); for (const x of kb) F((pl.zieleMeta || []).some(m => m.kb === x), `Deutsch: kein Teilziel zum Lernbereich „${x}“`); }
    if (fach === "mathe") F(pl.amk?.length === 2 && pl.amk.every(x => ZW.LZ.mathe.pk.liste.some(y => y.name === x)), "Mathe: amk braucht zwei gültige allgemeine mathematische Kompetenzen");
    F(voll(pl.kinderziel), "kinderziel fehlt"); const Z = pl.ziele || [], M = pl.zieleMeta || []; F(Z.length === M.length, "ziele und zieleMeta sind nicht gleich lang"); F(Z.length >= (b.dauer === 90 ? 4 : 3) && Z.length <= 6, "3 bis 6 Teilziele (bei 90 Min. mindestens 4)");
    Z.forEach((z, i) => {
      const m = M[i] || {}, n = `Teilziel ${i + 1}`, soll = m.teile ? ZW.satz({ form: "k", ...m.teile }) : "";
      F(soll === z, `${n}: Text muss genau aus den teilen entstehen: „${soll}“`); F(m.teile?.subj === (SUBJ[fach] || "Die Schülerinnen und Schüler"), `${n}: subj muss „${SUBJ[fach] || "Die Schülerinnen und Schüler"}“ sein`);
      for (const x of ZW.pruefen(z, fach, { meta: m })) F(x.ok, `${n}: ${x.name} fehlt (${x.tip})`);
      F(["I", "II", "III"].includes(m.ab), `${n}: ab (I, II, III) fehlt`); if (m.quelle) F(knot(m), `${n}: quelle.id ist kein Lehrplanknoten des Themas`);
      F(m.diff?.an && voll(m.diff.basis) && voll(m.diff.erw), `${n}: diff braucht an, basis und erw`); F((m.th || []).every(x => ["sach", "methode", "selbst", "sozial"].includes(x)), `${n}: th ungültig`);
      if (fach === "mathe") F(m.pk?.length && m.pk.every(x => ZW.LZ.mathe.pk.liste.some(y => y.name === x)), `${n}: pk fehlt oder ungültig`); if (fach === "deutsch") F(ZW.LZ.deutsch.kb.gruppen.some(g => g.liste.includes(m.kb)), `${n}: kb fehlt oder ungültig`);
      if (fach === "werken") F(ZW.LZ.werken.daw.gruppen.some(g => g.liste.some(x => x[0] === m.daw)), `${n}: daw fehlt oder ungültig`);
    });
    F(M.some(m => m.th?.includes("sach")), "Ein Teilziel muss Sachkompetenz sein"); W(M.some(m => m.th?.some(x => x !== "sach")), "Kein Teilziel zu Methoden-, Selbst- oder Sozialkompetenz"); W(new Set(M.map(m => m.ab)).size > 1, "Alle Teilziele im selben Anforderungsbereich");
    /* Verlauf */
    const P = pl.phasen || [], sum = P.reduce((a, x) => a + (+x.min || 0), 0), blaetter = new Map((b.blaetter || []).map(x => [x.id, x])), art = x => PlanungVerlauf.art(x.phase); F(sum === b.dauer, `Phasen ergeben ${sum} statt ${b.dauer} Min.`); F(P.length >= 4, "mindestens 4 Phasen");
    const letzte = P[P.length - 1]; F(letzte && /reflexion|sicherung/.test(art(letzte)), "letzte Phase muss Reflexion oder Sicherung sein"); F(letzte && letzte.min >= 5 && letzte.min <= 10, "letzte Phase: 5 bis 10 Min.");
    const namen = PlanungVerlauf.METHODE, gibt = m => namen instanceof Map ? namen.has(m) : Array.isArray(namen) ? namen.includes(m) : m in namen; const nutzt = new Set();
    P.forEach((x, i) => {
      const n = `Phase ${i + 1} (${x.phase})`; for (const y of ["phase", "lehrer", "kinder", "kommentar", "ort"]) F(voll(x[y]), `${n}: ${y} fehlt`); if (TH[fach] && fach === "deutsch") F(voll(x.kommentarAp), `${n}: kommentarAp fehlt`);
      F(x.soz?.length && x.soz.every(y => ["kl", "ea", "pa", "ga"].includes(y)), `${n}: soz ungültig`); F(!x.ort || ORTE.includes(x.ort), `${n}: ort „${x.ort}“ unbekannt`); F(x.methoden?.length, `${n}: methoden fehlen`); for (const m of x.methoden || []) F(gibt(m), `${n}: Methode „${m}“ gibt es in der App nicht`);
      F(x.medien?.length || /bewegung/i.test(x.phase), `${n}: medien fehlen`); F((x.tz || []).every(y => y >= 1 && y <= Z.length), `${n}: tz zeigt auf kein Teilziel`); (x.tz || []).forEach(y => nutzt.add(y));
      for (const m of x.medien || []) {
        if (m.typ === "karten") { F((pl.karten || []).some(y => y.id === m.ref), `${n}: Karten ${m.ref} fehlen`); continue; }
        if (m.typ === "blatt") { F(blaetter.has(m.ref), `${n}: Blatt ${m.ref} fehlt`); continue; } F(voll(m.name), `${n}: Material ohne Namen`);
        if (m.typ === "werkz") F(WERKZ.includes(m.ref), `${n}: Werkzeug ${m.ref} unbekannt`);
        else if (m.typ === "thema") { const [tk, ab] = String(m.ref).split("?abschnitt="); let ok = false; try { const tt = await0(tk); ok = !ab || tt.abschnitte.some(a => a.key === ab); } catch { } F(ok, `${n}: Themenmaterial ${m.ref} gibt es nicht`); }
        else if (m.typ === "kl") F(PL.C.Z.kl?.eintraege?.some(e => `${e.kategorie}/${e.id}` === m.ref || e.id === m.ref), `${n}: Klassenleben ${m.ref} gibt es nicht`);
        else F(m.typ === "frei", `${n}: Material-Art ${m.typ} ungültig`);
      }
      for (const y of x.teile || []) F(voll(y.n) && y.n.length <= 30 && voll(y.t), `${n}: teile braucht n (höchstens 30 Zeichen) und t`); F(!x.teile || x.teile.length >= 2 && x.teile.length <= 6, `${n}: 2 bis 6 teile`);
      if (x.auftrag?.some(Boolean)) F(x.auftrag.length === 7 && x.auftrag.every(voll), `${n}: auftrag braucht alle 7 Angaben`);
    });
    F(P.some(x => x.auftrag?.some(Boolean)), "Keine Phase mit ausgefülltem Arbeitsauftrag (auftrag)"); Z.forEach((_, i) => F(nutzt.has(i + 1), `Teilziel ${i + 1} ist keiner Phase zugeordnet`));
    for (const id of blaetter.keys()) F([...P, ...(pl.reserve ? [pl.reserve] : [])].some(x => x.medien?.some(m => m.typ === "blatt" && m.ref === id)), `Blatt ${id} kommt im Verlauf nicht vor`);
    /* Vorbereitung und Karten */
    for (const x of pl.vorher || []) F(voll(x.t) && Number.isInteger(x.tage) && x.tage >= 0 && x.tage <= 120, `vorher: t und tage (0 bis 120, ganze Zahl) nötig: ${String(x.t).slice(0, 40)}`);
    for (const x of pl.karten || []) {
      const n = `Karten ${x.id} (${x.name})`; F(voll(x.id) && voll(x.name) && x.name.length <= 45, `${n}: id oder name fehlt oder ist länger als 45 Zeichen`); F([...P, ...(pl.reserve ? [pl.reserve] : [])].some(y => y.medien?.some(m => m.typ === "karten" && m.ref === x.id)), `${n}: kommt im Verlauf nicht vor`);
      F(!x.stufe || ["basis", "erw"].includes(x.stufe), `${n}: stufe ungültig`);
      if (x.art === "text") { F(voll(x.text), `${n}: text fehlt`); continue; } F(x.art === "karten", `${n}: art muss karten oder text sein`); const max = { streifen: 60, klein: 60, mittel: 220, gross: 320 }[x.gr];
      F(max, `${n}: gr ungültig`); F(x.saetze == null || x.saetze >= 1 && x.saetze <= 30, `${n}: saetze 1 bis 30`); F(x.liste?.length >= 1 && x.liste.length <= 60, `${n}: 1 bis 60 Karten`);
      for (const [q, m] of [["v", "Vorderseite"], ["r", "Rückseite"]]) F(PlanKarten.schrift(x, q).passt, `${n}: ${m}: Text passt nicht auf die Karte, kürzen oder größere Karte`);
      for (const y of x.liste || []) { F(voll(y.v) || voll(y.bild), `${n}: leere Karte`); for (const q of [y.v, y.r]) F(String(q || "").length <= max, `${n}: Text länger als ${max} Zeichen: ${String(q).slice(0, 40)}`);
        F(y.n == null || Number.isInteger(y.n) && y.n >= 1 && y.n <= 30, `${n}: n (Anzahl je Karte) 1 bis 30`);
        if (y.bild && !/^(malen|uhr:([01]?\d|2[0-4])(:[0-5]\d)?|punkte:([1-9]\d?|100)|data:image\/svg\+xml[;,].{20,6000})$/.test(y.bild)) F(PlanKarten.zeichen(y.bild) || /^bilder\//.test(y.bild) && (await fetch(y.bild, { method: "HEAD" })).ok, `${n}: Bild ${y.bild} gibt es nicht`); }
    }
    /* Sachanalyse: Stichpunkte, jeder mit Beleg aus der Sachinfo des Themas */
    const nach = []; for (const x of b.quellenThemen || []) try { nach.push(...(await thema(x)).abschnitte); } catch { F(false, `quellenThemen: ${x} gibt es nicht`); }
    const erlaubt = marken([...t.abschnitte, ...nach].map(a => text(a.html)).join("\n")), z = String(pl.sachanalyse || "").split("\n").map(x => x.trim()).filter(Boolean), pkt = z.filter(x => /^–\s/.test(x)), kopf = z.filter(x => !/^–\s/.test(x));
    (b.wenigBelege ? W : F)(pkt.length >= 6, `Sachanalyse: ${pkt.length} Stichpunkte, mindestens 6`); W(pkt.length <= 22, "Sachanalyse: mehr als 22 Stichpunkte"); F(kopf.length >= 2, "Sachanalyse: mindestens 2 Überschriften"); kopf.forEach(x => F(x.length <= 90 && !/\[\[/.test(x), `Sachanalyse: Überschrift zu lang oder mit Marke: ${x.slice(0, 50)}`));
    pkt.forEach(x => { F(/\]\]\.?$/.test(x), `Sachanalyse: Beleg fehlt am Ende: ${x.slice(0, 60)}`); W(x.replace(/\[\[[^\]]+\]\]/g, "").length <= 230, `Sachanalyse: Stichpunkt zu lang: ${x.slice(0, 50)}`); });
    const alles = JSON.stringify(pl); for (const m of marken(alles)) F(belegt(m, erlaubt), `Quelle [[${m}]] steht nicht auf der Themenseite (auch nicht in quellenThemen)`);
    /* Voraussetzungen, Differenzierung, Material */
    const lv = pl.lv || {}; F(lv.vw?.length >= 2 && lv.vw.every(x => voll(x.t) && x.tz?.length), "lv.vw: mindestens 2 Voraussetzungen, je mit tz"); F(lv.vst?.length >= 1, "lv.vst: mindestens eine erwartete Vorstellung oder Schwierigkeit");
    for (const x of lv.vst || []) if (x.b) F(belegt([x.b[0], x.b[1]].filter(Boolean).join(" "), erlaubt), `lv.vst: Quelle ${x.b} steht nicht auf der Themenseite`);
    F(lv.kons?.filter(x => x.art === "diff").length >= 2, "lv.kons: mindestens 2 Folgen mit art „diff“"); for (const x of lv.kons || []) F(["diff", "sprache", "material", "methode", "orga"].includes(x.art), `lv.kons: art „${x.art}“ ungültig`);
    for (const x of pl.lv?.vw || []) F(!x.kb || ["sach", "methode", "selbst"].includes(x.kb), `lv.vw: kb „${x.kb}“ gibt es nicht (sach, methode, selbst)`);
    W(!/^Differenzierung/m.test(pl.notizen || ""), "notizen: Differenzierung gehört nach dida.diff"); W((pl.notizen || "").length <= 1200, "notizen: länger als 1200 Zeichen, Wortlaut gehört auf Karten und Texte, Begründungen nach dida"); F(voll(pl.material), "material fehlt"); F(voll(pl.lernvoraussetzungen), "lernvoraussetzungen fehlen");
    /* Didaktische Reserve: eigene Zeile unter dem Verlauf, zählt nicht zur Dauer */
    const R = pl.reserve; F(R, "reserve (didaktische Reserve) fehlt"); if (R) { for (const x of ["lehrer", "kinder", "kommentar"]) F(voll(R[x]), `reserve: ${x} fehlt`); F(R.min >= 3 && R.min <= 15, "reserve: min 3 bis 15"); F(R.soz?.length && R.soz.every(y => ["kl", "ea", "pa", "ga"].includes(y)), "reserve: soz ungültig"); F(!R.ort || ORTE.includes(R.ort), "reserve: ort unbekannt"); F(R.methoden?.length && R.methoden.every(gibt), "reserve: methoden fehlen oder gibt es nicht"); F(R.tz?.length && R.tz.every(y => y >= 1 && y <= Z.length), "reserve: tz fehlt oder zeigt auf kein Teilziel");
      for (const m of R.medien || []) F(m.typ === "karten" ? (pl.karten || []).some(y => y.id === m.ref) : m.typ === "blatt" ? blaetter.has(m.ref) : voll(m.name), `reserve: Material ${m.ref || m.name} fehlt`); }
    /* Didaktische Überlegungen: jedes Feld begründet diese Stunde */
    const D = pl.dida || {}, soll = PlanDida.felder(fach); for (const [q, n] of soll) { const x = String(D[q] || ""); F(x.trim().length >= 120, `dida.${q} (${n}): fehlt oder ist kürzer als 120 Zeichen`); W(x.length <= 900, `dida.${q}: länger als 900 Zeichen`); } for (const q of Object.keys(D)) F(soll.some(x => x[0] === q), `dida.${q} gibt es für dieses Fach nicht`);
    for (const [aid, a] of Object.entries(andere || {})) for (const [q, x] of Object.entries(a.plan?.dida || {})) F(!D[q] || D[q].trim() !== String(x).trim(), `dida.${q} ist wörtlich wie in ${aid}`);
    /* Aktueller Thüringer Lehrplan: Wer nur ihn eingeschaltet hat, muss einen Bezug sehen */
F(neuTh(pl.grobMeta?.quelle?.id) || fach === "deutsch" && neuTh(pl.grobMeta2?.quelle?.id), "grobMeta.quelle: ein Knoten aus dem aktuellen Thüringer Lehrplan des Faches ist Pflicht (steht keiner am Thema, den passendsten des Faches nehmen)"); F((t.lehrplan || []).filter(neuTh).every(i => !(pl.bezugAus || []).includes(i)) || (t.lehrplan || []).filter(neuTh).some(i => !(pl.bezugAus || []).includes(i)), "bezugAus blendet alle aktuellen Thüringer Bezüge aus");
    for (const z of pl.ziele || []) F(!/\b(er|sie|dass|indem|mit) \1\b/.test(z), `Teilziel: doppeltes Wort: ${z}`);
    /* Arbeitsblätter */
    F(Array.isArray(b.blaetter), "blaetter fehlt (leere Liste, wenn die Stunde kein Blatt braucht)");
    await blaetterPruefen(b, { f, w, svg, fest });
    F(weitere || (b.blaetter || []).length >= 1, "kein Arbeitsblatt");
    /* Weitere Stunden: anderer Kern, anderer Weg als jede andere Stunde des Themas */
    if (weitere) for (const [aid, a] of Object.entries(andere || {})) {
      if (!a.plan?.ziele || !a.plan.phasen?.length) continue;   // wird gerade erst geschrieben
      const roh = s => String(s || "").replace(/\[\[[^\]]*\]\]/g, "").replace(/[^\p{L}\d ]/gu, "").toLowerCase().trim(), saetze = s => String(s || "").split("\n").filter(x => /^–/.test(x.trim())).map(roh);
      const A = new Set(saetze(a.plan.sachanalyse)), gl = saetze(pl.sachanalyse).filter(x => A.has(x)).length; F(gl <= 2, `Sachanalyse: ${gl} Stichpunkte stehen wörtlich schon in ${aid}, höchstens 2`);
      const ph = new Set(a.plan.phasen.flatMap(x => [roh(x.lehrer), roh(x.kinder)])); F(!P.some(x => ph.has(roh(x.lehrer)) || ph.has(roh(x.kinder))), `Verlauf: eine Phase ist wörtlich wie in ${aid}`);
      F(roh(b.titel) !== roh(a.titel), `gleicher Titel wie ${aid}`); const zA = new Set(a.plan.ziele.map(roh)); F(!Z.some(x => zA.has(roh(x))), `ein Teilziel ist wörtlich wie in ${aid}`);
      const ME = l => [...new Set(l.flatMap(x => x.methoden || []))], m1 = ME(a.plan.phasen), m2 = ME(P); if (aid === k) W(m2.filter(x => !m1.includes(x)).length >= 2, `Methoden: weniger als zwei neue gegenüber ${aid}`);
      W((P[0]?.methoden || []).join() !== (a.plan.phasen[0].methoden || []).join(), `Einstieg mit denselben Methoden wie in ${aid}`);
    }
    /* Laden in die Planung */
    try { const p = Object.assign(PL.neu(), await Beispielstunden.inhalt(b)); F(!/\[\[|undefined|NaN/.test(JSON.stringify([p.sachanalyse, p.notizen, p.phasen, p.lernvoraussetzungen])), "nach dem Laden bleiben Marken oder Lücken stehen"); F(p.sachanalyse.split("\n").length === pl.sachanalyse.trim().split("\n").length, "Zeilen der Sachanalyse gehen beim Laden verloren"); F(PL.verlaufTabelle(p).length > 200, "Verlaufstabelle leer"); } catch (e) { f.push("Laden in die Planung: " + e.message); }
    W(JSON.stringify(b).length < 40000, `Datei hat ${Math.round(JSON.stringify(b).length / 1000)} KB, Ziel sind 24`);
    return { karten: (pl.karten || []).map(k => ({ name: k.id, html: PlanKarten.seitenHtml({ ...k, saetze: 1 }) })), f: f.filter(Boolean), w: w.filter(Boolean), svg, fest };
  }
  const await0 = k => { if (T.has(k)) return T.get(k); if (!PL.C.Z.index.some(t => t.fach + "/" + t.id === k)) throw 0; const r = new XMLHttpRequest(); r.open("GET", `daten/themen/${k}.json`, false); r.send(); const t = JSON.parse(r.responseText); T.set(k, t); return t; };
  return { mappe, bausteine, pruefe, pruefeBlaetter };
})();
