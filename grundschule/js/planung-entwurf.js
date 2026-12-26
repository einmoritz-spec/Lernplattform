/* Unterrichtsentwurf als Word-Datei zum Ausformulieren – zwei Gliederungen:
   „Studienseminar“ (Vorgaben des Staatlichen Studienseminars Erfurt, Lehramt Grundschule: referendariat/entwurf-anforderungen.pdf,
   Beispielentwurf Fachseminar Deutsch, Lernvoraussetzungen-Beispiel Fachseminar Mathematik; Plan: plan/REFERENDARIAT_PLAN.md):
   Deckblatt · Gliederung · 1 Analyse relevanter Lernvoraussetzungen · 2 Sachanalyse · 3 Didaktische Reduktion · 4 Methodische
   Entscheidungen · 5 Zielformulierungen · 6 Unterrichtsverlauf · 7 Literaturverzeichnis · 8 Eigenständigkeitserklärung · 9 Anlagen;
   Arial 12 pt, Blocksatz, 1,5-zeilig. Kinder wahlweise als Anfangsbuchstabe oder verschlüsselt (S1, S2 …).
   „Allgemein“ (bisherige klassische Gliederung):
   Deckblatt (schlicht, mittig) · Inhaltsverzeichnis (Word-Feld) · 1 Bedingungsanalyse · 2 Sachanalyse · 3 Didaktische Analyse
   · 4 Lernziele · 5 Methodische Analyse · (6 Reflexion) · Literaturverzeichnis (nicht verwendete Quellen hellrot) · Anhang: Verlaufsplan.
   Times New Roman 12 pt, Blocksatz, Zeilenabstand 1,5; keine Designelemente. Übernommene Inhalte bekommen Kurzbelege – Zitierweise wählbar: DIN 1505 (js/din.js, Vorgabe Studienseminar,
   Standard bei „Studienseminar“) oder APA 7 (js/apa.js, Standard bei „Allgemein“). */
(() => {
  const L = () => window.PL;
  const NAME = "gsp.planung.name";
  const ROT = "E06666";

  /* Export-Fenster: Name (wird gemerkt), dann erstellen */
  const WAHL = "gsp.planung.entwurf";
  function dialog(knopf, p) {
    const { esc, IC, $, $$, pop, sLink } = L();
    let name = ""; try { name = JSON.parse(localStorage.getItem(NAME)) || ""; } catch { }
    let w = { vorlage: "th", kuerzel: "initial" }; try { w = { ...w, ...JSON.parse(localStorage.getItem(WAHL)) }; } catch { }
    w.zitat = zitierStil(w);
    const seg = (key, l) => `<div class="pe-seg" data-key="${key}">${l.map(([id, n, tip]) => `<button class="${w[key] === id ? "an" : ""}" data-w="${id}" data-tip="${esc(tip)}">${esc(n)}</button>`).join("")}</div>`;
    pop(knopf, `<div class="pl-pop-titel">Entwurf als Word-Datei</div>
      <label class="pl-pop-feld"><span>Dein Name fürs Deckblatt</span><input id="peName" value="${esc(name)}" placeholder="Vorname Nachname"></label>
      <div class="pl-pop-feld"><span>Gliederung ${sLink("ref-entwurf-anforderungen", "1", "Studienseminar Erfurt: Anforderungen an den Unterrichtsentwurf")}</span>${seg("vorlage", [["th", "Studienseminar", "Vorgaben des Studienseminars Erfurt (Lehrprobe, Prüfung, Unterrichtsbesuch)"], ["allg", "Allgemein", "Bedingungs-, Sach-, didaktische und methodische Analyse (Studium, Praktikum)"]])}</div>
      <div class="pl-pop-feld"><span>Kinder im Entwurf ${sLink("ref-entwurf-anforderungen", "2", "Studienseminar: Namen verschlüsselt (Nr.)")}</span>${seg("kuerzel", [["initial", "Anfangsbuchstabe", "Moritz → M."], ["nr", "Nummer", "S1, S2 … wie im Raster"]])}</div>
      <div class="pl-pop-feld"><span>Zitierweise ${sLink("ref-entwurf-anforderungen", "4", "Studienseminar: Zitiertechnik und Quellenangabe entsprechend DIN 1505")}</span>${seg("zitat", [["din", "DIN 1505", "Klafki, W.: Titel. Ort : Verlag, 1980 · im Text (Klafki 1980, S. 3)"], ["apa", "APA 7", "Klafki, W. (1980). Titel. Verlag. · im Text (Klafki, 1980, S. 3)"]])}</div>
      <button class="pl-knopf haupt" id="peLos">${IC.word}Erstellen</button>`, pp => {
      $$(".pe-seg", pp).forEach(sg => sg.addEventListener("click", e => { const k = e.target.closest("[data-w]"); if (!k) return; w[sg.dataset.key] = k.dataset.w; $$("button", sg).forEach(x => x.classList.toggle("an", x === k)); try { localStorage.setItem(WAHL, JSON.stringify(w)); } catch { } }));
      const los = async () => {
        const n = $("#peName", pp).value.trim(); try { localStorage.setItem(NAME, JSON.stringify(n)); } catch { }
        const b = $("#peLos", pp); b.disabled = true; b.lastChild.textContent = "Wird erstellt …";
        try {
          const LVW = window.LernVoraussetzungen; if (LVW) await LVW.laden();
          const los2 = () => erstellen(p, n, w);
          await (LVW?.mitKuerzel ? LVW.mitKuerzel(w.kuerzel, p, los2) : los2()); pp.remove();
        } catch (e) { console.error(e); b.disabled = false; b.lastChild.textContent = "Erstellen"; }
      };
      $("#peLos", pp).onclick = los; $("#peName", pp).onkeydown = e => { if (e.key === "Enter") los(); };
      $("#peName", pp).focus();
    });
  }

  /* ---------- Quellen und Kurzbelege ---------- */
  /* Zitierweise: DIN 1505 (Vorgabe Studienseminar) oder APA 7; ohne eigene Wahl folgt sie der Gliederung */
  function zitierStil(w) {
    if (!w) { w = {}; try { w = JSON.parse(localStorage.getItem(WAHL)) || {}; } catch { } }
    return w.zitat || ((w.vorlage || "th") === "th" ? "din" : "apa");
  }
  function quellen(C, stil = zitierStil(), zusatz = {}) {
    const din = stil === "din" && window.DIN, S = din ? window.DIN : window.APA;
    const werke = new Map(), genutzt = new Set(), buchstaben = {};
    /* gleicher Name und gleiches Jahr: Buchstabe wie im Literaturverzeichnis („2016a“, „o. J.-b“); steht erst fest, wenn alle Werke bekannt sind (erstellen läuft dann ein zweites Mal) */
    const jahrMit = (j, key) => { const b = zusatz[key], t = String(j ?? "").trim() || "o. J."; return !b ? t : /^o\./.test(t) ? `${t}-${b}` : t + b; };
    const mitJahr = (k, key) => ({ ...k, jahr: jahrMit(k.jahr, key) });
    const lit = id => (C.Z.lit || []).find(b => b.id === id);
    const nachnamen = (a, b) => {
      if (a.org) return a.org;
      const ps = window.APA.personen(a.autoren || b.autoren || "").map(x => x.split(",")[0]);
      if (!ps.length) return null;
      return ps.length === 1 ? ps[0] : ps.length === 2 ? `${ps[0]} & ${ps[1]}` : `${ps[0]} et al.`;
    };
    /* Heft-Beleg aus dem Thema (data-buch="gsm-2024-1|9"): Beitrag, auf dessen Seiten die Stelle steht */
    const heftBeleg = (id, seite) => {
      const h = (C.Z.hefte || []).find(x => x.id === id), s = parseInt(seite, 10); if (!h || !s) return "";
      const a = h.artikel.filter(x => x.seite <= s).sort((x, y) => y.seite - x.seite)[0]; if (!a) return "";
      const key = "z:" + h.id + "/" + a.seite; werke.set(key, { art: "zs", a: Object.assign(a, { heft: a.heft || h }) }); genutzt.add(key);
      const k = S.kurzArtikel(a, h), nr = h.nur ? "" : String(s);   // Begleitmaterial hat keine Heftseite
      if (din) return S.beleg(mitJahr(k, key), nr);
      return `(${k.wer}, ${jahrMit(k.jahr, key)}${nr ? ", S. " + nr : ""})`;
    };
    const buch = (id, stelle) => {
      const b = lit(id); if (!b) return heftBeleg(id, stelle);
      /* „mot:4“ ist nur ein Verweis auf ein Blatt in der App, keine Seite; „3.2“ ist bei Materialbänden die Nummer des Blatts */
      let seite = /:\d+$/.test(stelle || "") ? "" : stelle;
      if (b.material && /^\d+\.\d/.test(seite || "")) { const nr = seite; seite = ""; return buch(id, "").replace(/\)$/, `, Mat. ${nr})`); }
      werke.set("b:" + id, { art: "buch", b }); genutzt.add("b:" + id);
      if (din) return S.beleg(mitJahr(S.kurzBuch(b), "b:" + id), seite);
      const a = b.apa || {}, wer = nachnamen(a, b) || `„${a.titel || b.kurz || b.titel}“`, jahr = a.jahr ?? b.jahr ?? "";
      return `(${wer}, ${jahrMit(jahr, "b:" + id)}${seite ? ", S. " + seite : ""})`;
    };
    const lehrplan = (r, seite) => {
      const p = r.plan; if (!p?.apa_hrsg) return "";
      const key = "l:" + r.land + "/" + r.key; werke.set(key, { art: "lp", p }); genutzt.add(key);
      if (din) return S.beleg(mitJahr(S.kurzLehrplan(p), key), seite);
      return `(${p.apa_hrsg.replace(/\s*\(Hrsg\.\)$/, "")}, ${jahrMit(p.apa_jahr, key)}${seite ? ", S. " + seite : ""})`;
    };
    const vormerken = (key, w) => { if (!werke.has(key)) werke.set(key, w); };
    const verzeichnis = () => {
      const e = [];
      for (const [k, w] of werke) {
        const x = w.art === "buch" ? S.buch(w.b) : w.art === "lp" ? S.lehrplan(w.p) : S.artikel(w.a, w.a.heft);
        e.push(Object.assign(x, { genutzt: genutzt.has(k), key: k }));
      }
      const l = S.verzeichnis(e); l.forEach(x => { if (x.buchstabe) buchstaben[x.key] = x.buchstabe; }); return l;
    };
    return { buchstaben, lit, buch, lehrplan, vormerken, verzeichnis, stil: din ? "din" : "apa" };
  }

  /* ---------- Word ---------- */
  async function erstellen(p, name, wahl = {}) {
    const { C, LIT, themaVon, einheitVon, datumDe, uhr, FACHNAME, docxLaden, herunterladen, dateiname } = L();
    const D = await docxLaden(); if (p.bsp) await window.Beispielstunden?.merken(p.bsp);
    const t = themaVon(p), ei = einheitVon(p);
    let td = null; if (t) { try { td = await C.thema(t.fach, t.id); } catch { } }
    const Q = quellen(C, zitierStil(wahl), wahl.zusatz);

    /* Bausteine */
    /* Datenschutz: aller Text ohne Vornamen (Anfangsbuchstabe), nur Literaturtitel bleiben wörtlich (roh) */
    const anonym = s => window.LernVoraussetzungen?.anonym ? window.LernVoraussetzungen.anonym(s) : s;
    /* Kurzbelege aus Beispielstunden (p.belege): in der gewählten Zitierweise, zählen als verwendet; Autorennamen werden nicht gekürzt */
    const belegRe = (p.belege || []).length ? new RegExp("(" + [...p.belege].sort((a, b) => b.t.length - a.t.length).map(b => b.t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+")).join("|") + ")") : null;
    const flach = s => String(s).replace(/\s+/g, " ");
    const AN = s => { if (!belegRe) return anonym(s);
      return String(s ?? "").split(belegRe).map((x, i) => i % 2 ? window.Beispielstunden.belegText(Q, p.belege.find(b => flach(b.t) === flach(x)).q) : x && anonym(x)).join(""); };
    const run = (text, o = {}) => new D.TextRun({ text: o.roh ? text : AN(text), bold: o.bold, italics: o.italics, smallCaps: o.kap || undefined, color: o.color });
    const abs = (kinder, o = {}) => new D.Paragraph({ children: typeof kinder === "string" ? [run(kinder, o)] : kinder, alignment: o.links ? D.AlignmentType.LEFT : D.AlignmentType.JUSTIFIED,
      spacing: { line: 360, after: o.after ?? 120 }, indent: o.haengend ? { left: 567, hanging: 567 } : undefined, keepNext: o.keepNext });
    /* „– …“ wird ein Listenpunkt, eine kurze Zeile direkt davor dessen Zwischenüberschrift */
    const absaetze = s => String(s || "").split(/\n+/).map(x => x.trim()).filter(Boolean).map((x, i, l) => /^[–•]\s+/.test(x) ? punkt(x.replace(/^[–•]\s+/, "")) : x.length <= 90 && /^[–•]\s+/.test(l[i + 1] || "") ? abs(x, { bold: true, keepNext: true, after: 60, links: true }) : abs(x));
    const punkt = (li, o = {}) => new D.Paragraph({ children: typeof li === "string" ? [run(li)] : li, bullet: { level: 0 }, alignment: D.AlignmentType.JUSTIFIED, spacing: { line: 360, after: 60 }, ...o });
    const h1 = s => new D.Paragraph({ text: s, heading: D.HeadingLevel.HEADING_1, pageBreakBefore: false });
    const h2 = s => new D.Paragraph({ text: s, heading: D.HeadingLevel.HEADING_2 });
    const h3 = s => new D.Paragraph({ text: s, heading: D.HeadingLevel.HEADING_3 });
    const leer = () => abs([run("[…]", { color: "808080" })]);
    const mitBeleg = (text, beleg) => beleg ? text.replace(/\s*([.!?…:])?\s*$/, (m, z) => ` ${beleg}${z || "."}`) : text;

    /* HTML aus dem Thema → Absätze mit Kurzbelegen (Zuordnung Absatz ↔ Seitenangabe über data-b/data-ziele) */
    function ausHtml(html, ueber = h3) {
      const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html"), wurzel = doc.body.firstChild;
      const beleg = new Map();
      wurzel.querySelectorAll("[data-ziele][data-buch]").forEach(a => { const [id, ref] = a.dataset.buch.split("|"); a.dataset.ziele.split(/\s+/).forEach(z => beleg.set(z, Q.buch(id, ref))); });
      wurzel.querySelectorAll(".quelle, .seite-link, .im-buch, .ohnebeleg, button, sup, .zs-chip, [data-zettel]").forEach(x => x.remove());
      /* Verweise auf andere Themen („Mehr dazu: Kompass.“) gehören nicht in den Entwurf */
      wurzel.querySelectorAll("a.thema-link").forEach(a => { const v = a.previousSibling, n = a.nextSibling; if (v?.nodeType !== 3 || !/Mehr dazu:\s*$/.test(v.data)) return; v.data = v.data.replace(/\s*Mehr dazu:\s*$/, ""); if (n?.nodeType === 3) n.data = n.data.replace(/^\s*\./, ""); a.remove(); });
      const laeufe = el => {
        const out = [];
        const geh = (n, o) => {
          if (n.nodeType === 3) { const s = n.textContent.replace(/\s+/g, " "); if (s) out.push({ s, ...o }); return; }
          if (n.nodeType !== 1) return;
          const tag = n.tagName.toLowerCase();
          if (tag === "br") { out.push({ s: " " }); return; }
          const o2 = { ...o, bold: o.bold || tag === "strong" || tag === "b", italics: o.italics || tag === "em" || tag === "i" };
          n.childNodes.forEach(c => geh(c, o2));
        };
        geh(el, {});
        if (out.length) { out[0].s = out[0].s.replace(/^\s+/, ""); out[out.length - 1].s = out[out.length - 1].s.replace(/\s+$/, ""); }
        return out.filter(x => x.s);
      };
      const mitLaeufen = (el, b) => {
        const l = laeufe(el); if (!l.length) return null;
        if (b) { const letzt = l[l.length - 1]; const m = letzt.s.match(/^(.*?)\s*([.!?…:])?$/s); letzt.s = m[1]; l.push({ s: ` ${b}${m[2] || "."}` }); }
        return l.map(x => run(x.s, x));
      };
      const erg = [];
      const geh = el => {
        for (const n of el.children) {
          const tag = n.tagName.toLowerCase();
          if (/^h[1-6]$/.test(tag)) { const s = n.textContent.replace(/\s+/g, " ").trim(); if (s) erg.push(ueber(s)); }
          else if (tag === "p") { const k = mitLaeufen(n, beleg.get(n.dataset.b)); if (k) erg.push(abs(k)); }
          else if (tag === "ul" || tag === "ol") n.querySelectorAll(":scope > li").forEach(li => { const k = mitLaeufen(li, beleg.get(li.dataset.b)); if (k) erg.push(punkt(k)); });
          else if (tag === "table") {
            const zeilen = [...n.querySelectorAll("tr")].map(tr => [...tr.children].map(c => c.textContent.replace(/\s+/g, " ").trim()));
            const sp = Math.max(...zeilen.map(z => z.length));
            if (sp > 0) erg.push(new D.Table({ width: { size: 100, type: D.WidthType.PERCENTAGE }, rows: zeilen.map((z, i) => new D.TableRow({ children: Array.from({ length: sp }, (_, j) => new D.TableCell({ children: [new D.Paragraph({ children: [run(z[j] || "", { bold: i === 0 })] })], margins: { top: 40, bottom: 40, left: 80, right: 80 } })) })) }), abs("", { after: 60 }));
          }
          else if (tag === "img" || tag === "figure" || tag === "svg") continue;
          else geh(n);
        }
      };
      geh(wurzel);
      return erg;
    }

    const kap = [];
    let nr = 0;
    const kapitel = (titel, inhalt) => { nr++; kap.push(h1(`${nr} ${titel}`), ...(inhalt.length ? inhalt : [leer()])); return nr; };

    /* 1 Bedingungsanalyse */
    const LVW = window.LernVoraussetzungen; if (LVW) await LVW.laden();
    const lvM = LVW ? LVW.modell(p, C, Q) : [];
    if (lvM.length) {
      let u = 0; const b1 = [], runs = x => x.map(y => run(y.s, y));
      lvM.forEach(b => b1.push(b.h ? h2(`${nr + 1}.${++u} ${b.h}`) : b.p ? abs(runs(b.p)) : punkt(runs(b.li))));
      kapitel("Bedingungsanalyse", b1);
    } else kapitel("Bedingungsanalyse", [h2(`${nr + 1}.1 Lernvoraussetzungen`), ...(p.lernvoraussetzungen ? absaetze(p.lernvoraussetzungen) : [leer()])]);

    /* 2 Sachanalyse: eigene > Sachklärung der Einheit > Sachinformation des Themas (mit Belegen) */
    const sachThema = td ? (td.abschnitte.find(a => a.key === "sachinfo" && (!a.land || C.Z.land === "alle" || a.land === "th"))?.html || "") : "";
    const sachWahl = L().sachGewaehlt(p, sachThema); // gewählte Abschnitte aus dem Thema, danach der eigene Text
    const sach = sachWahl ? [...ausHtml(sachWahl), ...absaetze(p.sachanalyse)] : p.sachanalyse ? absaetze(p.sachanalyse)
      : ei?.felder?.sachklaerung ? absaetze(ei.felder.sachklaerung)
        : sachThema ? ausHtml(sachThema) : [];
    kapitel("Sachanalyse", sach);

    /* 3 Didaktische Analyse */
    const did = [];
    let u = 0; const unter = s => did.push(h2(`${nr + 1}.${++u} ${s}`));
    if (ei) {
      const stunden = (ei.stunden || []).map(L().fuer).filter(Boolean);
      unter("Einordnung in die Unterrichtseinheit");
      did.push(abs(`Die Stunde ist die ${stunden.indexOf(p) + 1}. von ${stunden.length} Stunden der Unterrichtseinheit „${ei.titel || themaVon(ei)?.titel || ""}“.`));
      stunden.forEach((s, i) => did.push(punkt([run(`${i + 1}. ${s.titel || themaVon(s)?.titel || "Stunde " + (i + 1)}`, { bold: s === p }), ...(s === p ? [run(" (diese Stunde)")] : [])])));
      if (ei.felder?.artikulation) did.push(...absaetze(ei.felder.artikulation));
    }
    /* Lehrplanbezug: Thüringen (aktuelle Fassung), Perspektivrahmen, KMK – nicht Sachsen-Anhalt/Hessen */
    const refs = [...new Set([...(td?.lehrplan || t?.lehrplan || []), p.grobMeta?.quelle?.id, p.grobMeta2?.quelle?.id])].filter(Boolean).filter(id => L().bezugGilt(p, id)).map(id => C.Z.knoten[id]).filter(r => r && (!C.planAn || C.planAn(r.land, r.key)) && ((r.land === "th" && !String(r.key).includes("~")) || r.land === "pr" || r.land === "kmk"));
    const kompetenzen = (ei?.kompetenzen || []).map(id => C.Z.knoten[id]).filter(Boolean);
    if (refs.length || kompetenzen.length) {
      unter("Lehrplanbezug");
      const gruppen = [["th", "Thüringer Lehrplan"], ["kmk", "Bildungsstandards der KMK"], ["pr", "Perspektivrahmen Sachunterricht"]];
      for (const [land, n] of gruppen) {
        const l = [...refs.filter(r => r.land === land), ...(land === "pr" ? kompetenzen.filter(k => !refs.includes(k)) : [])];
        if (!l.length) continue;
        did.push(abs(n + ":", { keepNext: true, after: 60 }));
        l.forEach(r => did.push(punkt(mitBeleg(`${[r.stufe, r.bereich].filter(Boolean).join(", ")}: ${r.k.titel}`, Q.lehrplan(r, r.k.seite)))));
      }
    }
    if (ei) {
      const anlass = [...(ei.anlass || [])], tx = ei.felder?.anlass;
      const kl = LIT.gus.klafki.fragen.filter(q => ei.klafki?.[q.id]?.text);
      if (anlass.length || tx || kl.length || ei.felder?.bildungsinhalte) {
        unter("Didaktische Begründung");
        if (anlass.length) did.push(abs(mitBeleg(`Anlass der Auswahl: ${anlass.join(", ")}.`, Q.buch("tlgus", "54"))));
        if (tx) did.push(...absaetze(tx));
        if (ei.felder?.bildungsinhalte) did.push(...absaetze(ei.felder.bildungsinhalte));
        if (kl.length) {
          did.push(abs(mitBeleg("Die Auswahl lässt sich im Sinne von Klafkis Grundfragen der Didaktischen Analyse begründen.", Q.buch("tlgus", LIT.gus.klafki.seite))));
          kl.forEach(q => did.push(abs([run(q.name + ": ", { bold: true }), run(ei.klafki[q.id].text)])));
        }
      }
    }
    const DI = window.PlanDida, dida = (g, q) => DI.liste(p, L().fachVon(p), g).map(([n, x]) => abs([run(n + ": ", { bold: true }), run(x)]));
    { const l = dida("bedeutung"); if (l.length) { unter("Bedeutung des Lerngegenstandes"); did.push(...l); } }
    { const l = dida("entscheidung"); if (l.length) { unter("Didaktische und methodische Entscheidungen"); did.push(...l); } }
    if (p.notizen) { unter("Weitere Überlegungen"); did.push(...absaetze(p.notizen)); }
    kapitel("Didaktische Analyse", did);

    /* 4 Lernziele: Stundenziel, Teilziele mit Einordnung, Differenzierung und Lehrplanbezug */
    await window.ZielWerkstatt.laden();
    const ZW = window.ZielWerkstatt, zm = L().zielMeta(p);
    const vgl = m => {
      if (!m?.quelle) return "";
      const r = C.Z.knoten[m.quelle.id]; if (r) return Q.lehrplan(r, r.k.seite).replace(/^\(/, "(vgl. ");
      const lk = String(m.quelle.id).startsWith("lk-") && ZW.LZ.lernkompetenzen[m.quelle.id.slice(3)]; if (!lk) return "";
      const [land, key] = lk.lp.split("/"), plan = C.Z.lp?.[land]?.[key];
      return plan ? Q.lehrplan({ land, key, plan }, lk.seite).replace(/^\(/, "(vgl. ") : "";
    };
    const lz = [];
    const zielAbs = (txt, m, nrTxt) => {
      const et = ZW.etikett(m, L().fachVon(p));
      const k = [...(nrTxt ? [run(nrTxt + " ", { bold: true })] : []), run(mitBeleg(AN(txt), vgl(m)), { roh: true }), ...(et ? [run(` [${et}]`)] : [])];
      const out = [abs(k)];
      if (m?.diff?.an) { if (m.diff.basis) out.push(punkt([run("Basis: ", { italics: true }), run(m.diff.basis)])); if (m.diff.erw) out.push(punkt([run("Erweitert: ", { italics: true }), run(m.diff.erw)])); }
      return out;
    };
    /* Zielebenen der Einheit (Blumberg in Tänzer et al., 2020, S. 172–174): Bildungs-, Unterrichts-, Lehrziel */
    let u4 = 0; const h4 = s => lz.push(h2(`${nr + 1}.${++u4} ${s}`));
    const zeb = (ZW.LZ.zielebenen?.liste || []).filter(z => ei?.zielebenen?.[z.id]);
    if (zeb.length) {
      h4("Ziele der Unterrichtseinheit");
      lz.push(abs(`Die Stunde ist in die Ziele der Unterrichtseinheit eingebettet, die nach Bildungs-, Unterrichts- und Lehrziel unterschieden werden ${Q.buch("tlgus", "172–174").replace(/^\(/, "(vgl. ")}.`));
      zeb.forEach(z => lz.push(abs([run(z.name + ": ", { bold: true }), run(ei.zielebenen[z.id])])));
    }
    const zweiHzU = L().fachVon(p) === "deutsch" && !!p.grobziel2;
    if (p.grobziel) { h4(zweiHzU ? "Hauptziel 1" : "Stundenziel"); lz.push(...zielAbs(p.grobziel, p.grobMeta)); }
    if (zweiHzU) { h4("Hauptziel 2"); lz.push(...zielAbs(p.grobziel2, p.grobMeta2)); }
    const tz = p.ziele.map((z, i) => [z, zm[i], i]).filter(([z]) => z);
    if (tz.length) { if (p.grobziel || zeb.length) h4("Teilziele"); tz.forEach(([z, m, i]) => lz.push(...zielAbs(z, m, `TZ ${i + 1}:`))); }
    if (p.kinderziel) { h4("Zieltransparenz für die Kinder"); lz.push(abs(`Um das Ziel für die Kinder transparent zu machen ${Q.buch("tlgus", ZW.LZ.transparenz.tlgus).replace(/^\(/, "(vgl. ")}, wird es ihnen so vorgestellt: „${p.kinderziel.replace(/[„“"]/g, "")}“`)); }
    kapitel("Lernziele", lz);

    /* 5 Methodische Analyse: Entscheidungen der Einheit, dann die Phasen der Stunde */
    const met = [];
    if (ei) for (const [id, n] of [["methoden", "Unterrichtsmethoden"], ["medien", "Medien"], ["situationen", "Unterrichtssituationen"]]) if (ei.felder?.[id]) { met.push(h3(n)); met.push(...absaetze(ei.felder[id])); }
    let zeit = 0;
    p.phasen.forEach(x => {
      const von = zeit; zeit += +x.min || 0;
      const tzx = L().tzText(p, x);
      met.push(h3(`${x.phase || "Phase"} (${uhr(p.beginn, von)} Uhr, ${x.min} Min.${tzx ? "; " + tzx : ""})`));
      const soz = window.PlanungVerlauf.sozialText(x);
      const teile = [x.lehrer && `Lehrkraft: ${x.lehrer}`, window.PlanungVerlauf.kinderText(x) && `Kinder: ${window.PlanungVerlauf.kinderText(x)}`, ...window.PlanungVerlauf.auftragListe(x).slice(0, 1).map(([, t]) => `Arbeitsauftrag: ${t}`), soz && `Sozialform: ${soz}`, x.methoden?.length && `Methode: ${x.methoden.join(", ")}`, x.medien.length && `Medien/Material: ${x.medien.map(m => m.name).join(", ")}`, x.kommentar && `Begründung: ${x.kommentar}`].filter(Boolean);
      met.push(...(teile.length ? teile.map(s => abs(s)) : [leer()]));
    });
    if (p.material) { met.push(h3("Weiteres Material")); met.push(...absaetze(p.material)); }
    kapitel("Methodische Analyse", met);

    /* Reflexion – nur, wenn schon ausgefüllt */
    const w = p.reflexion?.werte || {};
    if (Object.values(w).some(v => v !== "" && v != null)) {
      const ref = [];
      for (const id of p.reflexion.module || []) {
        const m = id === "kurz" ? { titel: "Kurzreflexion", items: LIT.kurz.items, quelle: ["tlgus", LIT.kurz.seite] } : id === "seminar" ? (LIT.seminar && { titel: LIT.seminar.titel, items: LIT.seminar.items, quelle: [LIT.seminar.quelle, LIT.seminar.seite] }) : (window.PlanungReflexion?.KATALOGE || []).includes(id) ? (LIT[id] && { titel: LIT[id].titel, items: LIT[id].items, quelle: [LIT[id].quelle, LIT[id].seite], grundlage: LIT[id].grundlage }) : (x => x && { ...x, quelle: ["kahlert", x.seite] })(LIT.kahlert.module.find(y => y.id === id));
        if (!m) continue;
        const z = m.items.map((it, i) => [it, w[`${id}.${i + 1}`] ?? (it.aus === "lernvoraussetzungen" ? (window.LernVoraussetzungen?.kurz(p) || p.lernvoraussetzungen) : "")]).filter(([, v]) => v !== "" && v != null);
        if (!z.length) continue;
        ref.push(h3(m.titel)); ref.push(abs(mitBeleg(id === "kurz" ? "Grundlage: Leitfragen zur Rückbesinnung" : id === "seminar" ? "Grundlage: Empfehlung zur Auswertung von Unterrichtsstunden" : m.grundlage ? "Grundlage: " + m.grundlage : `Grundlage: Beobachtungs- und Reflexionshilfen, Modul ${id}`, Q.buch(...m.quelle))));
        z.forEach(([it, v]) => ref.push(abs([run((typeof it === "string" ? it : it.t) + " ", { italics: true }), run(it.art === "skala" ? `${v} (5 = trifft voll zu, 1 = trifft nicht zu)` : it.art === "stufe" ? window.PlanungReflexion.stufeText(it, v) : String(v))])));
      }
      if (ref.length) kapitel("Reflexion", ref);
    }

    /* Literaturverzeichnis: alles zum Thema, dazu Lehrplan Thüringen, Perspektivrahmen, KMK; nicht verwendete hellrot */
    if (t) {
      for (const r of td?.buch || t.buch || []) if (Q.lit(r.id)) Q.vormerken("b:" + r.id, { art: "buch", b: Q.lit(r.id) });
      for (const m of JSON.stringify(td?.abschnitte || []).matchAll(/data-buch=\\"([^|\\"]+)/g)) if (Q.lit(m[1])) Q.vormerken("b:" + m[1], { art: "buch", b: Q.lit(m[1]) });
      for (const a of C.Z.zsThema?.[t.id] || []) if (!a.heft.nur) Q.vormerken("z:" + a.heft.id + a.titel, { art: "zs", a });
      for (const r of refs) if (r.plan?.apa_hrsg) Q.vormerken("l:" + r.land + "/" + r.key, { art: "lp", p: r.plan });
      const th = C.Z.lp?.th?.[t.fach]; if (th?.apa_hrsg) Q.vormerken("l:th/" + t.fach, { art: "lp", p: th });
      if (["sachunterricht", "schulgarten"].includes(t.fach) && C.Z.lp?.pr?.sachunterricht?.apa_hrsg) Q.vormerken("l:pr/sachunterricht", { art: "lp", p: C.Z.lp.pr.sachunterricht });
    }
    const lit = Q.verzeichnis();
    const litAbs = lit.map(e => {
      const teile = e.html.replace(/<span class="apa-url">(.*?)<\/span>/g, "$1").split(/(<i>.*?<\/i>|<span class="kap">.*?<\/span>)/);
      const ent = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
      return abs(teile.filter(Boolean).map(s => run(ent(s.replace(/<[^>]+>/g, "")), { italics: s.startsWith("<i>"), kap: s.startsWith('<span class="kap">'), color: e.genutzt ? undefined : ROT, roh: true })), { links: true, haengend: true });
    });
    kap.push(h1("Literaturverzeichnis"), ...(litAbs.length ? litAbs : [leer()]));

    /* Deckblatt: nur, was eingetragen ist, schlicht und mittig */
    const titel = p.titel || t?.titel || "Unterrichtsentwurf";
    const zentriert = (s, o = {}) => new D.Paragraph({ alignment: D.AlignmentType.CENTER, spacing: { line: 360, after: o.after ?? 120 }, children: [new D.TextRun({ text: s, bold: o.bold, size: o.size })] });
    const deck = [
      zentriert("Unterrichtsentwurf", { after: 360 }),
      zentriert(titel, { bold: true, size: 32, after: 240 }),
      ...(t ? [zentriert(`Thema: ${t.titel}${FACHNAME[t.fach] ? " (" + FACHNAME[t.fach] + ")" : ""}`, { after: 720 })] : [zentriert("", { after: 720 })]),
      ...[name, (window.PlanKlassen?.text(p) || (p.klasse ? "Klasse " + p.klasse : "")), p.datum ? datumDe(p.datum).replace(/^\w+\.,\s*/, "") : ""].filter(Boolean).map(s => zentriert(s)),
    ];

    /* Verlaufsplan im Anhang, A4 quer */
    const A = window.PlanungVerlauf.artikulation(p), breiten = L().twips(A.gewichte, 14850);
    const zelle = (s, o = {}) => new D.TableCell({ children: String(s || "").split("\n").map(z => new D.Paragraph({ children: [new D.TextRun({ text: AN(z), bold: o.kopf, size: 21 })] })),
      shading: o.kopf ? { fill: "EDEDED", type: D.ShadingType.CLEAR, color: "auto" } : undefined, width: { size: o.w, type: D.WidthType.DXA }, margins: { top: 60, bottom: 60, left: 90, right: 90 } });
    const tabelle = new D.Table({ columnWidths: breiten, width: { size: 14850, type: D.WidthType.DXA }, layout: D.TableLayoutType.FIXED, rows: [
      new D.TableRow({ tableHeader: true, children: A.kopf.map((s, i) => zelle(s, { kopf: true, w: breiten[i] })) }),
      ...A.zeilen.map(r => new D.TableRow({ cantSplit: true, children: r.map((s, i) => zelle(s, { w: breiten[i] })) }))] });
    const legende = A.legende ? [new D.Paragraph({ children: [new D.TextRun({ text: A.legende, size: 18, color: "666666" })], spacing: { before: 120 } })] : [];

    /* Kompetenzraster der Lernvoraussetzungen im Anhang (Kürzel bzw. Vornamen je nach Einstellung) */
    function rasterAnhang() {
      const R = window.LernVoraussetzungen?.raster(p); if (!R) return [];
      const n = R.kopf.length, vorn = [700, 1100], rest = Math.floor((14570 - 1800) / (n - 2)), br = [...vorn, ...Array(n - 2).fill(rest)];
      const z = (s, o = {}) => new D.TableCell({ children: [new D.Paragraph({ alignment: o.mitte ? D.AlignmentType.CENTER : D.AlignmentType.LEFT, children: [new D.TextRun({ text: s || "", bold: o.kopf, size: o.klein ? 18 : 21 })] })],
        shading: o.kopf ? { fill: "EDEDED", type: D.ShadingType.CLEAR, color: "auto" } : undefined, width: { size: o.w, type: D.WidthType.DXA }, margins: { top: 50, bottom: 50, left: 80, right: 80 } });
      return [
        new D.Paragraph({ text: "Anhang: Kompetenzraster", heading: D.HeadingLevel.HEADING_1, pageBreakBefore: true }),
        new D.Table({ columnWidths: br, width: { size: 14570, type: D.WidthType.DXA }, layout: D.TableLayoutType.FIXED, rows: [
          new D.TableRow({ tableHeader: true, children: R.kopf.map((s, i) => z(s, { kopf: true, w: br[i], klein: i > 1 })) }),
          ...R.zeilen.map(r => new D.TableRow({ cantSplit: true, children: r.map((s, i) => z(s, { w: br[i], mitte: i !== 1 })) })),
          new D.TableRow({ children: R.summe.map((s, i) => z(i === 0 ? "Summe" : s, { w: br[i], mitte: i > 1, klein: true, kopf: i === 0 })) })] }),
        new D.Paragraph({ children: [new D.TextRun({ text: R.legende, size: 18, color: "666666" })], spacing: { before: 120 } }),
      ];
    }

    const fuss = new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ children: [D.PageNumber.CURRENT] })] })] });
    const rand = { top: 1418, bottom: 1134, left: 1418, right: 1418 };
    const doc = new D.Document({
      features: { updateFields: true },
      styles: {
        default: {
          document: { run: { font: "Times New Roman", size: 24 }, paragraph: { spacing: { line: 360 } } },
          heading1: { run: { font: "Times New Roman", size: 28, bold: true, color: "000000" }, paragraph: { spacing: { before: 360, after: 120, line: 360 }, keepNext: true } },
          heading2: { run: { font: "Times New Roman", size: 24, bold: true, color: "000000" }, paragraph: { spacing: { before: 240, after: 120, line: 360 }, keepNext: true } },
          heading3: { run: { font: "Times New Roman", size: 24, bold: true, italics: false, color: "000000" }, paragraph: { spacing: { before: 200, after: 80, line: 360 }, keepNext: true } },
        },
      },
      sections: [
        { properties: { page: { margin: rand }, verticalAlign: (D.VerticalAlignSection || D.VerticalAlign).CENTER }, children: deck },
        { properties: { page: { margin: rand, pageNumbers: { start: 1 } } }, footers: { default: fuss }, children: [
          new D.Paragraph({ children: [new D.TextRun({ text: "Inhaltsverzeichnis", bold: true, size: 28 })], spacing: { after: 240 } }),
          new D.TableOfContents("Inhaltsverzeichnis", { hyperlink: true, headingStyleRange: "1-2" }),
          new D.Paragraph({ children: [new D.PageBreak()] }),
          ...kap,
        ] },
        { properties: { page: { size: { orientation: D.PageOrientation.LANDSCAPE, width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, footers: { default: fuss }, children: [
          new D.Paragraph({ text: "Anhang: Verlaufsplan", heading: D.HeadingLevel.HEADING_1 }),
          new D.Paragraph({ children: [new D.TextRun({ text: [t ? (FACHNAME[t.fach] || "") + ": " + t.titel : "", (window.PlanKlassen?.text(p) || (p.klasse ? "Klasse " + p.klasse : "")), datumDe(p.datum), `${p.beginn}–${uhr(p.beginn, p.dauer)} (${p.dauer} Min.)`].filter(Boolean).join(" · "), size: 22 })], spacing: { after: 160 } }),
          tabelle, ...legende,
          ...rasterAnhang(),
        ] },
      ],
    });
    if (wahl.vorlage === "th") { await seminarEntwurf(); return; }
      if (!wahl.zusatz && Object.keys(Q.buchstaben).length) return erstellen(p, name, { ...wahl, zusatz: Q.buchstaben });
    herunterladen(await D.Packer.toBlob(doc), `Unterrichtsentwurf ${dateiname(titel)}.docx`);

    /* ---------- Gliederung des Studienseminars Erfurt ---------- */
    async function seminarEntwurf() {
      const SEM = window.LernVoraussetzungen?.seminar ? window.LernVoraussetzungen.seminar(p, C) : null;
      const k = []; let n1 = 0, n2 = 0, n3 = 0;
      const H1 = s => { n1++; n2 = 0; k.push(h1(`${n1} ${s}`)); };
      const H2 = s => { n2++; n3 = 0; k.push(h2(`${n1}.${n2} ${s}`)); };
      const H3 = s => { n3++; k.push(h3(`${n1}.${n2}.${n3} ${s}`)); };
      const GRAU = { fill: "EDEDED", type: D.ShadingType.CLEAR, color: "auto" };
      const zz = (s, o = {}) => new D.TableCell({ children: String(s ?? "").split("\n").map(x => new D.Paragraph({ children: [run(x, { bold: o.kopf || o.bold })], spacing: { line: 276, after: 0 } })),
        shading: o.kopf ? GRAU : o.hell ? { fill: "F6F6F6", type: D.ShadingType.CLEAR, color: "auto" } : undefined, width: { size: o.w, type: D.WidthType.DXA }, margins: { top: 60, bottom: 60, left: 90, right: 90 } });
      const tab = (kopf, zeilen, br, o = {}) => new D.Table({ columnWidths: br, width: { size: br.reduce((a, b) => a + b, 0), type: D.WidthType.DXA }, layout: D.TableLayoutType.FIXED, rows: [
        new D.TableRow({ tableHeader: true, children: kopf.map((x, i) => zz(x, { kopf: true, w: br[i] })) }),
        ...zeilen.map(r => new D.TableRow({ cantSplit: true, children: r.map((x, i) => { const o = typeof x === "object" && x ? x : { s: x }; return zz(o.s, { w: br[i], bold: o.bold, hell: o.hell }); }) }))] }); // nicht x?.bold: bei Text ist das die Methode String.prototype.bold, also immer wahr
      const luft = () => abs("", { after: 60 });
      const BREIT = 9070; // A4 hoch, Ränder 2,5 cm

      /* 1 Analyse relevanter Lernvoraussetzungen */
      H1("Analyse relevanter Lernvoraussetzungen");
      if (SEM && (SEM.situation.length || SEM.absaetze.length || SEM.kb.length)) {
        H2("Situation der Klasse");
        SEM.situation.forEach(z => { k.push(punkt(z.t)); z.sub.forEach(x => k.push(new D.Paragraph({ children: [run(x)], bullet: { level: 1 }, spacing: { line: 360, after: 40 } }))); });
        SEM.absaetze.forEach(x => k.push(abs([run(x.k + ": ", { italics: true }), run(x.t)])));
        if (!SEM.situation.length && !SEM.absaetze.length) k.push(leer());
        if (SEM.hinweise.length) { H2("Besondere Hinweise"); SEM.hinweise.forEach(x => k.push(punkt([run(x.k + ": ", { italics: true }), run(x.t || "[…]")]))); }
        H2("Fachliche und methodische Voraussetzungen");
        if (SEM.erheben.length) k.push(abs(mitBeleg(`Die Lernvoraussetzungen habe ich erhoben durch: ${SEM.erheben.join(", ")}.`, "")));
        if (SEM.erT) k.push(...absaetze(SEM.erT));
        SEM.kb.forEach(kb => {
          H3(kb.name);
          k.push(tab(["Anforderungen, die die Stunde stellt (Sollstand)", "Entwicklungsstand der Schüler (vor Stundenbeginn)\nDie Mehrheit der Schüler …"],
            kb.zeilen.map(z => [`${z.nr}) ${z.soll}${z.tz ? ` (${z.tz})` : ""}`, z.ist]), [3600, BREIT - 3600]), luft());
          if (kb.id === "sach" && SEM.vst.length) { k.push(abs("Erwartete Vorstellungen und Schwierigkeiten:", { keepNext: true, after: 60 })); SEM.vst.forEach(x => k.push(punkt(mitBeleg(x.t, x.b ? Q.buch(x.b.id, x.b.seite) : "")))); }
        });
        if (!SEM.kb.length) k.push(leer());
        if (SEM.abw.length) k.push(abs("Die Abweichungen vom allgemeinen Lernstand nach oben und unten mit den Maßnahmen stehen in der Anlage."));
        H2("Organisatorische Voraussetzungen");
        if (SEM.org.length) SEM.org.forEach(x => k.push(abs(x.k ? [run(x.k + ": ", { italics: true }), run(x.t)] : x.t))); else k.push(leer());
      } else k.push(...(p.lernvoraussetzungen ? absaetze(p.lernvoraussetzungen) : [leer()]));

      /* 2 Sachanalyse */
      /* Zwischenüberschriften aus dem Thema fett statt als Überschrift – die Gliederung bleibt die des Seminars */
      const fett = x => abs([run(x, { bold: true })], { keepNext: true, after: 60 });
      const sachSem = sachWahl ? [...ausHtml(sachWahl, fett), ...absaetze(p.sachanalyse)] : p.sachanalyse || ei?.felder?.sachklaerung ? sach : sachThema ? ausHtml(sachThema, fett) : [];
      H1("Sachanalyse"); k.push(...(sachSem.length ? sachSem : [leer()]));

      /* 3 Didaktische Reduktion: Bezüge, Bedeutung (Klafki), Einordnung der Stunde in die Unterrichtseinheit */
      H1("Didaktische Reduktion"); const vorDid = k.length;
      if (refs.length || kompetenzen.length) {
        H2("Bezug zu Lehrplan, Perspektivrahmen und Bildungsstandards");
        for (const [land, nn] of [["th", "Thüringer Lehrplan"], ["pr", "Perspektivrahmen Sachunterricht"], ["kmk", "Bildungsstandards der KMK"]]) {
          const l = [...refs.filter(r => r.land === land), ...(land === "pr" ? kompetenzen.filter(x => !refs.includes(x)) : [])]; if (!l.length) continue;
          k.push(abs(nn + ":", { keepNext: true, after: 60 })); l.forEach(r => k.push(punkt(mitBeleg(`${[r.stufe, r.bereich].filter(Boolean).join(", ")}: ${r.k.titel}`, Q.lehrplan(r, r.k.seite)))));
        }
      }
      const kl = ei ? LIT.gus.klafki.fragen.filter(q => ei.klafki?.[q.id]?.text) : [];
      { const l = dida("bedeutung"); if (l.length) { const SK = ZW.sem() && ZW.LZ.seminar.einheit.klafki; H2("Bedeutung des Themas der Stunde"); k.push(abs(SK ? mitBeleg("Orientierend werden die „Fünf Fragen an das Stundenthema“ nach W. Klafki genutzt.", Q.buch(SK.buch, SK.seite)) : mitBeleg("Orientierung geben die Grundfragen der Didaktischen Analyse nach Klafki.", Q.buch("tlgus", LIT.gus.klafki.seite))), ...l); }
        const r = dida("reduktion"); if (r.length) { H2("Auswahl und Reduktion"); k.push(...r); } }
      if (ei && (kl.length || ei.felder?.anlass || ei.felder?.bildungsinhalte || (ei.anlass || []).length)) {
        H2("Bedeutung des Lerngegenstandes");
        if ((ei.anlass || []).length) k.push(abs(mitBeleg(`Anlass der Auswahl: ${ei.anlass.join(", ")}.`, Q.buch("tlgus", "54"))));
        if (ei.felder?.anlass) k.push(...absaetze(ei.felder.anlass));
        if (ei.felder?.bildungsinhalte) k.push(...absaetze(ei.felder.bildungsinhalte));
        if (kl.length) {
          /* Studienseminar: „Fünf Fragen an das Stundenthema“ nach Klafki (Hinweise zur Unterrichtsplanung, S. 3), sonst Grundfragen nach Tänzer u. a. */
          const SK = ZW.sem() && ZW.LZ.seminar.einheit.klafki, nm = id => SK ? SK.fragen.find(f => f[0] === id)?.[1] : null;
          k.push(abs(SK ? mitBeleg("Orientierend werden die „Fünf Fragen an das Stundenthema“ nach W. Klafki genutzt.", Q.buch(SK.buch, SK.seite)) : mitBeleg("Orientierung geben die Grundfragen der Didaktischen Analyse nach Klafki.", Q.buch("tlgus", LIT.gus.klafki.seite))));
          (SK ? SK.fragen.map(f => kl.find(q => q.id === f[0])).filter(Boolean) : kl).forEach(q => k.push(abs([run((nm(q.id) || q.name) + ": ", { bold: true }), run(ei.klafki[q.id].text)])));
        }
      }
      if (ei) {
        const st = (ei.stunden || []).map(L().fuer).filter(Boolean);
        H2("Einordnung der Stunde in die Unterrichtseinheit");
        k.push(abs(`Thema der Unterrichtseinheit: ${ei.titel || themaVon(ei)?.titel || "[…]"}`, { keepNext: true }));
        k.push(tab(["Stunde", "Thema und Funktion"], st.map((x, i) => { const hier = x === p; const c = s => ({ s, bold: hier, hell: hier }); return [c(`${i + 1}. Stunde${x.datum ? "\n" + datumDe(x.datum).replace(/^\w+\.,\s*/, "") : ""}`), c(`${[x.titel || themaVon(x)?.titel || "[…]", x.funktion].filter(Boolean).join(" – ")}${hier ? " (diese Stunde)" : ""}`)]; }), [2200, BREIT - 2200]), luft());
        if (ei.felder?.artikulation) k.push(...absaetze(ei.felder.artikulation));
      }
      if (p.notizen) k.push(...absaetze(p.notizen));
      if (k.length === vorDid) k.push(leer());

      /* 4 Methodische Entscheidungen: Konsequenzen aus den Lernvoraussetzungen, Entscheidungen der Einheit */
      H1("Methodische Entscheidungen");
      let me = 0;
      if (SEM?.kons.length) {
        k.push(abs("Aus den Lernvoraussetzungen ergeben sich für die Planung:", { keepNext: true, after: 60 }));
        const arten = [...new Set(SEM.kons.map(x => x.art))];
        arten.forEach(a => { if (arten.length > 1) k.push(abs((a || "Weitere") + ":", { italics: true, keepNext: true, after: 40 })); SEM.kons.filter(x => x.art === a).forEach(x => k.push(punkt(x.t))); });
        me++;
      }
      { const l = dida("methodik"); if (l.length) { k.push(...l); me++; } }
      if (ei) for (const [id, nn] of [["methoden", "Unterrichtsmethoden"], ["medien", "Medien"], ["situationen", "Unterrichtssituationen"]]) if (ei.felder?.[id]) { k.push(h3(nn)); k.push(...absaetze(ei.felder[id])); me++; }
      if (!me) k.push(leer());

      /* 5 Zielformulierungen */
      H1("Zielformulierungen");
      const lb = [...new Map(refs.filter(r => r.land === "th").map(r => [r.bereich || r.k.titel, r])).values()];
      if (lb.length) { H2(lb.length > 1 ? "Lernbereiche" : "Lernbereich"); k.push(abs(lb.map(r => mitBeleg(String(r.bereich || r.k.titel), Q.lehrplan(r, r.k.seite).replace(/^\(/, "(vgl. ")).replace(/[.]$/, "")).join(" und ") + ".")); }
      const fachE = L().fachVon(p), zweiHz = fachE === "deutsch" && !!p.grobziel2;
      const metas = [p.grobMeta, ...zm].filter(Boolean);
      const pk = fachE === "mathe" ? [...new Set([...(p.amk || []), ...metas.flatMap(m => m.pk || (m.kb ? [m.kb] : []))])] : [];
      if (pk.length) { H2("Allgemeine mathematische Kompetenzen"); k.push(abs(pk.join(", ") + ".")); }
      const KUERZEL = { sach: "SaKo", methode: "MeKo", selbst: "SeSoKo", sozial: "SeSoKo" };
      const kurzK = m => [...new Set((m?.th || []).map(x => KUERZEL[x]).filter(Boolean))].join(", ");
      const mitK = (txt, m) => { const kk = kurzK(m); return mitBeleg(txt, vgl(m)).replace(/[.]$/, "") + (kk ? ` (${kk})` : "") + "."; };
      /* Deutsch (integrativer Deutschunterricht): je Lernbereich ein Hauptziel */
      const hzText = (z, m) => { const b = ZW.bereich(m, z, fachE); return (b.name ? b.name + ": " : "") + mitK(z, m); };
      if (zweiHz) { H2("Hauptziel 1"); k.push(p.grobziel ? abs(hzText(p.grobziel, p.grobMeta)) : leer()); H2("Hauptziel 2"); k.push(abs(hzText(p.grobziel2, p.grobMeta2))); }
      else { H2("Hauptziel"); k.push(p.grobziel ? abs(mitK(p.grobziel, p.grobMeta)) : leer()); }
      const tzl = p.ziele.map((z, i) => [z, zm[i], i]).filter(([z]) => z);
      H2("Teilziele");
      if (tzl.length) tzl.forEach(([z, m, i]) => { k.push(abs([run(`TZ ${i + 1}: `, { bold: true }), run(mitK(AN(z), m), { roh: true })])); if (m?.diff?.an) { if (m.diff.basis) k.push(punkt([run("Basis: ", { italics: true }), run(m.diff.basis)])); if (m.diff.erw) k.push(punkt([run("Erweitert: ", { italics: true }), run(m.diff.erw)])); } });
      else k.push(leer());

      /* 6 Unterrichtsverlauf (Studienseminar: Zeit | Artikulation | Lehrerverhalten / Schülertätigkeit | organisatorisches, Bemerkungen, Medien) */
      const QUER = 14570, brV = [1250, 2100, 6420, QUER - 9770];
      let zeit = 0;
      const verlauf = [...p.phasen, ...(p.reserve ? [p.reserve] : [])].map(x => {
        const von = zeit, res = x === p.reserve; if (!res) zeit += +x.min || 0;
        const tzx = L().tzText(p, x), soz = window.PlanungVerlauf.sozialText(x);
        const ls = [...String(x.lehrer || "").split("\n").filter(Boolean).map(s => "• LAA: " + s), ...window.PlanungVerlauf.kinderText(x).split("\n").filter(Boolean).map(s => "• SuS: " + s)].join("\n");
        const bem = [x.kommentar && x.kommentarAp ? "Fachdidaktisch: " + x.kommentar : x.kommentar, x.kommentarAp ? "Allgemeinpädagogisch: " + x.kommentarAp : "", soz, (x.methoden || []).join(", "), (x.medien || []).length ? "Material: " + x.medien.map(m => m.name).join(", ") : ""].filter(Boolean).join("\n");
        return [res ? `Reserve\n(+${x.min}′)` : `${uhr(p.beginn, von)} Uhr\n(${x.min}′)`, [x.phase, tzx && `(${tzx})`].filter(Boolean).join("\n"), ls, bem];
      });

      /* 9 Anlagen: Abweichungen vom allgemeinen Lernstand je Kompetenzbereich */
      const anl = [];
      if (SEM?.abw.length) {
        anl.push(h2("9.1 Abweichungen vom allgemeinen Lernstand"));
        const brA = [3300, 1700, 4400, QUER - 9400];
        SEM.abw.forEach((a, i) => {
          anl.push(abs(`${String.fromCharCode(65 + i)}) ${a.name}`, { keepNext: true, after: 60 }));
          anl.push(tab(["Sollstand", "Schülergruppe", "Art der Abweichung", "Maßnahmen"], a.zeilen.map(z => [`${z.nr}) ${z.soll}${z.tz ? ` (${z.tz})` : ""}`, `${z.r === "u" ? "↓ " : "↑ "}${z.gruppe}`, z.art, z.mass]), brA), luft());
        });
        anl.push(new D.Paragraph({ children: [new D.TextRun({ text: "↓ Abweichung nach unten (fördern) · ↑ Abweichung nach oben (fordern)", size: 18, color: "666666" })] }));
      }
      const R = rasterAnhang(); if (R.length) { R[0] = h2(`9.${SEM?.abw.length ? 2 : 1} Kompetenzraster`); anl.push(new D.Paragraph({ children: [new D.PageBreak()] }), ...R); }

      /* Deckblatt nach dem Muster des Studienseminars */
      const fz = (lab, wert) => new D.TableRow({ children: [
        new D.TableCell({ children: [new D.Paragraph({ children: [new D.TextRun({ text: lab, bold: true })] })], width: { size: 3400, type: D.WidthType.DXA }, borders: OHNE, margins: { top: 80, bottom: 80 } }),
        new D.TableCell({ children: [new D.Paragraph({ children: [new D.TextRun({ text: wert || "" })] })], width: { size: BREIT - 3400, type: D.WidthType.DXA }, borders: { ...OHNE, bottom: { style: D.BorderStyle.SINGLE, size: 4, color: "999999" } }, margins: { top: 80, bottom: 80 } })] });
      const OHNE = { top: { style: D.BorderStyle.NONE, size: 0, color: "FFFFFF" }, bottom: { style: D.BorderStyle.NONE, size: 0, color: "FFFFFF" }, left: { style: D.BorderStyle.NONE, size: 0, color: "FFFFFF" }, right: { style: D.BorderStyle.NONE, size: 0, color: "FFFFFF" } };
      const deckTh = [
        new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ text: "Unterrichtsentwurf", bold: true, size: 32 })], spacing: { after: 480 } }),
        new D.Table({ columnWidths: [3400, BREIT - 3400], width: { size: BREIT, type: D.WidthType.DXA }, layout: D.TableLayoutType.FIXED, borders: { ...OHNE, insideHorizontal: OHNE.top, insideVertical: OHNE.top }, rows: [
          fz("Seminarteilnehmer:", name), fz("Ausbildungsschule:", ""), fz("Fach:", t ? FACHNAME[t.fach] || "" : ""), fz("Klasse/Kurs:", window.PlanKlassen?.text(p).replace(/^Klasse /, "") || p.klasse || ""),
          fz("Datum:", p.datum ? datumDe(p.datum).replace(/^\w+\.,\s*/, "") : ""), fz("Raum:", ""), fz("Beginn/Ende:", p.beginn ? `${p.beginn}–${uhr(p.beginn, p.dauer)} Uhr` : ""),
          fz("Zuständiger Fachleiter:", ""), fz("Fachbegleitender Lehrer:", ""), fz("Thema der Unterrichtsstunde:", p.titel || t?.titel || "")] }),
      ];

      const fussA = new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.RIGHT, children: [new D.TextRun({ children: [D.PageNumber.CURRENT], font: "Arial", size: 20 })] })] });
      const randA = { top: 1418, bottom: 1134, left: 1418, right: 1418 }, quer = { size: { orientation: D.PageOrientation.LANDSCAPE, width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } };
      const docTh = new D.Document({
        features: { updateFields: true },
        styles: { default: {
          document: { run: { font: "Arial", size: 24 }, paragraph: { spacing: { line: 360 } } },
          heading1: { run: { font: "Arial", size: 26, bold: true, color: "000000" }, paragraph: { spacing: { before: 360, after: 120, line: 360 }, keepNext: true } },
          heading2: { run: { font: "Arial", size: 24, bold: true, color: "000000" }, paragraph: { spacing: { before: 240, after: 120, line: 360 }, keepNext: true } },
          heading3: { run: { font: "Arial", size: 24, bold: true, italics: false, color: "000000" }, paragraph: { spacing: { before: 200, after: 80, line: 360 }, keepNext: true } } } },
        sections: [
          { properties: { page: { margin: randA } }, children: deckTh },
          { properties: { page: { margin: randA, pageNumbers: { start: 1 } } }, footers: { default: fussA }, children: [
            new D.Paragraph({ children: [new D.TextRun({ text: "Inhaltsverzeichnis", bold: true, size: 26 })], spacing: { after: 240 } }),
            new D.TableOfContents("Inhaltsverzeichnis", { hyperlink: true, headingStyleRange: "1-3" }),
            new D.Paragraph({ children: [new D.PageBreak()] }), ...k] },
          { properties: { page: quer }, footers: { default: fussA }, children: [
            h1("6 Unterrichtsverlauf"),
            new D.Paragraph({ children: [run([t ? (FACHNAME[t.fach] || "") + ": " + (p.titel || t.titel) : p.titel, (window.PlanKlassen?.text(p) || (p.klasse ? "Klasse " + p.klasse : "")), datumDe(p.datum)].filter(Boolean).join(" · "), {})], spacing: { after: 120 } }),
            tab(["Zeit", "Artikulation", "Lehrerverhalten / Schülertätigkeit", "Organisatorisches, Bemerkungen, Medien"], verlauf, brV)] },
          { properties: { page: { margin: randA } }, footers: { default: fussA }, children: [
            h1("7 Literaturverzeichnis"), ...(litAbs.length ? litAbs : [leer()]),
            new D.Paragraph({ text: "8 Eigenständigkeitserklärung", heading: D.HeadingLevel.HEADING_1, pageBreakBefore: true }),
            abs("Ich versichere, dass ich den Unterrichtsentwurf ohne fremde Hilfe verfasst und mich anderer als der von mir angegebenen Hilfsmittel nicht bedient habe. Diese Versicherung gilt auch für Zeichnungen, Skizzen und bildliche Darstellungen.", { after: 1200 }),
            abs("______________________________", { links: true, after: 0 }), abs("Datum, Ort, Unterschrift", { links: true })] },
          ...(anl.length ? [{ properties: { page: quer }, footers: { default: fussA }, children: [h1("9 Anlagen"), ...anl] }] : []),
        ],
      });
      if (!wahl.zusatz && Object.keys(Q.buchstaben).length) return erstellen(p, name, { ...wahl, zusatz: Q.buchstaben });
      herunterladen(await D.Packer.toBlob(docTh), `Unterrichtsentwurf ${dateiname(titel)}.docx`);
    }
  }

  window.PlanungEntwurf = { dialog, erstellen, quellen, zitierStil };
})();
