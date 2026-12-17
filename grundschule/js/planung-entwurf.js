/* Unterrichtsentwurf als Word-Datei zum Ausformulieren (klassische Gliederung, vorläufig – er hat keine Vorgaben):
   Deckblatt (schlicht, mittig) · Inhaltsverzeichnis (Word-Feld) · 1 Bedingungsanalyse · 2 Sachanalyse · 3 Didaktische Analyse
   · 4 Lernziele · 5 Methodische Analyse · (6 Reflexion) · Literaturverzeichnis (APA 7, nicht verwendete Quellen hellrot) · Anhang: Verlaufsplan.
   Times New Roman 12 pt, Blocksatz, Zeilenabstand 1,5; keine Designelemente. Übernommene Inhalte bekommen APA-Kurzbelege. */
(() => {
  const L = () => window.PL;
  const NAME = "gsp.planung.name";
  const ROT = "E06666";

  /* Export-Fenster: Name (wird gemerkt), dann erstellen */
  function dialog(knopf, p) {
    const { esc, IC, $, pop } = L();
    let name = ""; try { name = JSON.parse(localStorage.getItem(NAME)) || ""; } catch { }
    pop(knopf, `<div class="pl-pop-titel">Entwurf als Word-Datei</div>
      <label class="pl-pop-feld"><span>Dein Name fürs Deckblatt</span><input id="peName" value="${esc(name)}" placeholder="Vorname Nachname"></label>
      <button class="pl-knopf haupt" id="peLos">${IC.word}Erstellen</button>`, pp => {
      const los = async () => {
        const n = $("#peName", pp).value.trim(); try { localStorage.setItem(NAME, JSON.stringify(n)); } catch { }
        const b = $("#peLos", pp); b.disabled = true; b.lastChild.textContent = "Wird erstellt …";
        try { await erstellen(p, n); pp.remove(); } catch (e) { console.error(e); b.disabled = false; b.lastChild.textContent = "Erstellen"; }
      };
      $("#peLos", pp).onclick = los; $("#peName", pp).onkeydown = e => { if (e.key === "Enter") los(); };
      $("#peName", pp).focus();
    });
  }

  /* ---------- Quellen und Kurzbelege ---------- */
  function quellen(C) {
    const werke = new Map(), genutzt = new Set();
    const lit = id => (C.Z.lit || []).find(b => b.id === id);
    const nachnamen = (a, b) => {
      if (a.org) return a.org;
      const ps = window.APA.personen(a.autoren || b.autoren || "").map(x => x.split(",")[0]);
      if (!ps.length) return null;
      return ps.length === 1 ? ps[0] : ps.length === 2 ? `${ps[0]} & ${ps[1]}` : `${ps[0]} et al.`;
    };
    const buch = (id, seite) => {
      const b = lit(id); if (!b) return "";
      werke.set("b:" + id, { art: "buch", b }); genutzt.add("b:" + id);
      const a = b.apa || {}, wer = nachnamen(a, b) || `„${a.titel || b.kurz || b.titel}“`, jahr = a.jahr ?? b.jahr ?? "";
      return `(${wer}, ${String(jahr).trim() || "o. J."}${seite ? ", S. " + seite : ""})`;
    };
    const lehrplan = (r, seite) => {
      const p = r.plan; if (!p?.apa_hrsg) return "";
      const key = "l:" + r.land + "/" + r.key; werke.set(key, { art: "lp", p }); genutzt.add(key);
      return `(${p.apa_hrsg.replace(/\s*\(Hrsg\.\)$/, "")}, ${p.apa_jahr || "o. J."}${seite ? ", S. " + seite : ""})`;
    };
    const vormerken = (key, w) => { if (!werke.has(key)) werke.set(key, w); };
    const verzeichnis = () => {
      const e = [];
      for (const [k, w] of werke) {
        const x = w.art === "buch" ? window.APA.buch(w.b) : w.art === "lp" ? window.APA.lehrplan(w.p) : window.APA.artikel(w.a, w.a.heft);
        e.push(Object.assign(x, { genutzt: genutzt.has(k) }));
      }
      return window.APA.verzeichnis(e);
    };
    return { lit, buch, lehrplan, vormerken, verzeichnis };
  }

  /* ---------- Word ---------- */
  async function erstellen(p, name) {
    const { C, LIT, themaVon, einheitVon, datumDe, uhr, FACHNAME, docxLaden, herunterladen, dateiname } = L();
    const D = await docxLaden();
    const t = themaVon(p), ei = einheitVon(p);
    let td = null; if (t) { try { td = await C.thema(t.fach, t.id); } catch { } }
    const Q = quellen(C);

    /* Bausteine */
    /* Datenschutz: aller Text ohne Vornamen (Anfangsbuchstabe), nur Literaturtitel bleiben wörtlich (roh) */
    const AN = s => window.LernVoraussetzungen?.anonym ? window.LernVoraussetzungen.anonym(s) : s;
    const run = (text, o = {}) => new D.TextRun({ text: o.roh ? text : AN(text), bold: o.bold, italics: o.italics, color: o.color });
    const abs = (kinder, o = {}) => new D.Paragraph({ children: typeof kinder === "string" ? [run(kinder, o)] : kinder, alignment: o.links ? D.AlignmentType.LEFT : D.AlignmentType.JUSTIFIED,
      spacing: { line: 360, after: o.after ?? 120 }, indent: o.haengend ? { left: 567, hanging: 567 } : undefined, keepNext: o.keepNext });
    const absaetze = s => String(s || "").split(/\n{2,}|\n/).map(x => x.trim()).filter(Boolean).map(x => abs(x));
    const punkt = (li, o = {}) => new D.Paragraph({ children: typeof li === "string" ? [run(li)] : li, bullet: { level: 0 }, alignment: D.AlignmentType.JUSTIFIED, spacing: { line: 360, after: 60 }, ...o });
    const h1 = s => new D.Paragraph({ text: s, heading: D.HeadingLevel.HEADING_1, pageBreakBefore: false });
    const h2 = s => new D.Paragraph({ text: s, heading: D.HeadingLevel.HEADING_2 });
    const h3 = s => new D.Paragraph({ text: s, heading: D.HeadingLevel.HEADING_3 });
    const leer = () => abs([run("[…]", { color: "808080" })]);
    const mitBeleg = (text, beleg) => beleg ? text.replace(/\s*([.!?…:])?\s*$/, (m, z) => ` ${beleg}${z || "."}`) : text;

    /* HTML aus dem Thema → Absätze mit Kurzbelegen (Zuordnung Absatz ↔ Seitenangabe über data-b/data-ziele) */
    function ausHtml(html) {
      const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html"), wurzel = doc.body.firstChild;
      const beleg = new Map();
      wurzel.querySelectorAll("[data-ziele][data-buch]").forEach(a => { const [id, ref] = a.dataset.buch.split("|"); a.dataset.ziele.split(/\s+/).forEach(z => beleg.set(z, Q.buch(id, ref))); });
      wurzel.querySelectorAll(".quelle, .seite-link, .im-buch, .ohnebeleg, button, sup, .zs-chip, [data-zettel]").forEach(x => x.remove());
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
          if (/^h[1-6]$/.test(tag)) { const s = n.textContent.replace(/\s+/g, " ").trim(); if (s) erg.push(h3(s)); }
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
    const sach = p.sachanalyse ? absaetze(p.sachanalyse)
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
    const refs = (td?.lehrplan || t?.lehrplan || []).map(id => C.Z.knoten[id]).filter(r => r && ((r.land === "th" && !String(r.key).includes("~")) || r.land === "pr" || r.land === "kmk"));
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
    if (p.notizen) { unter("Didaktische Überlegungen"); did.push(...absaetze(p.notizen)); }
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
      const et = ZW.etikett(m, t?.fach);
      const k = [...(nrTxt ? [run(nrTxt + " ", { bold: true })] : []), run(mitBeleg(txt, vgl(m))), ...(et ? [run(` [${et}]`)] : [])];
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
    if (p.grobziel) { h4("Stundenziel"); lz.push(...zielAbs(p.grobziel, p.grobMeta)); }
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
      const teile = [x.lehrer && `Lehrkraft: ${x.lehrer}`, x.kinder && `Kinder: ${x.kinder}`, soz && `Sozialform: ${soz}`, x.methoden?.length && `Methode: ${x.methoden.join(", ")}`, x.medien.length && `Medien/Material: ${x.medien.map(m => m.name).join(", ")}`, x.kommentar && `Begründung: ${x.kommentar}`].filter(Boolean);
      met.push(...(teile.length ? teile.map(s => abs(s)) : [leer()]));
    });
    if (p.material) { met.push(h3("Weiteres Material")); met.push(...absaetze(p.material)); }
    kapitel("Methodische Analyse", met);

    /* Reflexion – nur, wenn schon ausgefüllt */
    const w = p.reflexion?.werte || {};
    if (Object.values(w).some(v => v !== "" && v != null)) {
      const ref = [];
      for (const id of p.reflexion.module || []) {
        const m = id === "kurz" ? { titel: "Kurzreflexion", items: LIT.kurz.items, quelle: ["tlgus", LIT.kurz.seite] } : (x => x && { ...x, quelle: ["kahlert", x.seite] })(LIT.kahlert.module.find(y => y.id === id));
        if (!m) continue;
        const z = m.items.map((it, i) => [it, w[`${id}.${i + 1}`] ?? (it.aus === "lernvoraussetzungen" ? (window.LernVoraussetzungen?.kurz(p) || p.lernvoraussetzungen) : "")]).filter(([, v]) => v !== "" && v != null);
        if (!z.length) continue;
        ref.push(h3(m.titel)); ref.push(abs(mitBeleg(id === "kurz" ? "Grundlage: Leitfragen zur Rückbesinnung" : `Grundlage: Beobachtungs- und Reflexionshilfen, Modul ${id}`, Q.buch(...m.quelle))));
        z.forEach(([it, v]) => ref.push(abs([run((typeof it === "string" ? it : it.t) + " ", { italics: true }), run(it.art === "skala" ? `${v} (5 = trifft voll zu, 1 = trifft nicht zu)` : String(v))])));
      }
      if (ref.length) kapitel("Reflexion", ref);
    }

    /* Literaturverzeichnis: alles zum Thema, dazu Lehrplan Thüringen, Perspektivrahmen, KMK; nicht verwendete hellrot */
    if (t) {
      for (const r of td?.buch || t.buch || []) if (Q.lit(r.id)) Q.vormerken("b:" + r.id, { art: "buch", b: Q.lit(r.id) });
      for (const m of JSON.stringify(td?.abschnitte || []).matchAll(/data-buch=\\"([^|\\"]+)/g)) if (Q.lit(m[1])) Q.vormerken("b:" + m[1], { art: "buch", b: Q.lit(m[1]) });
      for (const a of C.Z.zsThema?.[t.id] || []) Q.vormerken("z:" + a.heft.id + a.titel, { art: "zs", a });
      for (const r of refs) if (r.plan?.apa_hrsg) Q.vormerken("l:" + r.land + "/" + r.key, { art: "lp", p: r.plan });
      const th = C.Z.lp?.th?.[t.fach]; if (th?.apa_hrsg) Q.vormerken("l:th/" + t.fach, { art: "lp", p: th });
      if (["sachunterricht", "schulgarten"].includes(t.fach) && C.Z.lp?.pr?.sachunterricht?.apa_hrsg) Q.vormerken("l:pr/sachunterricht", { art: "lp", p: C.Z.lp.pr.sachunterricht });
    }
    const lit = Q.verzeichnis();
    const litAbs = lit.map(e => {
      const teile = e.html.replace(/<span class="apa-url">(.*?)<\/span>/g, "$1").split(/(<i>.*?<\/i>)/);
      const ent = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
      return abs(teile.filter(Boolean).map(s => run(ent(s.replace(/<\/?i>/g, "").replace(/<[^>]+>/g, "")), { italics: s.startsWith("<i>"), color: e.genutzt ? undefined : ROT, roh: true })), { links: true, haengend: true });
    });
    kap.push(h1("Literaturverzeichnis"), ...(litAbs.length ? litAbs : [leer()]));

    /* Deckblatt: nur, was eingetragen ist, schlicht und mittig */
    const titel = p.titel || t?.titel || "Unterrichtsentwurf";
    const zentriert = (s, o = {}) => new D.Paragraph({ alignment: D.AlignmentType.CENTER, spacing: { line: 360, after: o.after ?? 120 }, children: [new D.TextRun({ text: s, bold: o.bold, size: o.size })] });
    const deck = [
      zentriert("Unterrichtsentwurf", { after: 360 }),
      zentriert(titel, { bold: true, size: 32, after: 240 }),
      ...(t ? [zentriert(`Thema: ${t.titel}${FACHNAME[t.fach] ? " (" + FACHNAME[t.fach] + ")" : ""}`, { after: 720 })] : [zentriert("", { after: 720 })]),
      ...[name, p.klasse ? "Klasse " + p.klasse : "", p.datum ? datumDe(p.datum).replace(/^\w+\.,\s*/, "") : ""].filter(Boolean).map(s => zentriert(s)),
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
          new D.Paragraph({ children: [new D.TextRun({ text: [t ? (FACHNAME[t.fach] || "") + ": " + t.titel : "", p.klasse ? "Klasse " + p.klasse : "", datumDe(p.datum), `${p.beginn}–${uhr(p.beginn, p.dauer)} (${p.dauer} Min.)`].filter(Boolean).join(" · "), size: 22 })], spacing: { after: 160 } }),
          tabelle, ...legende,
          ...rasterAnhang(),
        ] },
      ],
    });
    herunterladen(await D.Packer.toBlob(doc), `Unterrichtsentwurf ${dateiname(titel)}.docx`);
  }

  window.PlanungEntwurf = { dialog, erstellen, quellen };
})();
