/* Lernvoraussetzungen-Werkstatt: Lerngruppe, Lernausgangslage, Vorwissen für die Lernziele, erwartete Vorstellungen,
   Erhebung und Rahmenbedingungen – daraus Kapitel 1 (Bedingungsanalyse) des Entwurfs, Übersicht und Erhebungsbogen.
   Grundlagen (daten/lernvoraussetzungen.json): Schomaker in Tänzer et al. (2020), Kap. 6 (Faktoren S. 85–87,
   Fragen nach Hesse & Latzko und Erhebungsformen S. 88, Vorstellungen S. 89); Leitfragen zur Lernausgangslage
   je Lernbereich aus dem Lehrplan Thüringen 2026 (direkt aus daten/lehrplaene.json); typische Fehler/Vorstellungen
   aus dem Thema. Lerngruppen gelten für alle Stunden (gsp.lerngruppen), alles andere hängt an der Stunde (p.lv). */
(() => {
  const L = () => window.PL;
  let LV = null;
  const laden = () => LV ? Promise.resolve(LV) : fetch("daten/lernvoraussetzungen.json").then(r => r.json()).then(d => (LV = d));
  const norm = s => String(s || "").replace(/\s+/g, " ").trim();
  const KEY = "gsp.lerngruppen";
  const gruppen = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const gruppenSichern = g => { try { localStorage.setItem(KEY, JSON.stringify(g)); } catch { } };
  const lv = p => {
    p.lv ||= {};
    const v = p.lv;
    v.lg ??= ""; v.ag ||= {}; v.vw ||= []; v.vst ||= {}; v.er ||= []; v.erT ??= ""; v.heute ??= ""; v.ich ??= "";
    return v;
  };
  const gruppeVon = p => gruppen().find(g => g.id === lv(p).lg) || null;
  const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };
  const punkt = s => { s = norm(s); return s && !/[.!?…:]$/.test(s) ? s + "." : s; };
  const belegt = (s, b) => b ? norm(s).replace(/\s*([.!?…])?$/, (m, z) => ` ${b}${z || "."}`) : punkt(s);
  const reihe = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " und " + a[a.length - 1];
  const zielText = s => norm(s).replace(/^(die kinder|die schülerinnen und schüler|einige kinder|alle kinder)\s+können\s+/i, "").replace(/[.!]$/, "");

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

  /* ---------- Zusammenfassung (Box in der Stunde) ---------- */
  function zaehlen(p) {
    const v = lv(p);
    const ag = Object.values(v.ag).filter(a => a.e || norm(a.t)).length;
    const st = { sicher: 0, unsicher: 0, neu: 0 }; v.vw.forEach(x => { if (norm(x.t) && st[x.s] != null) st[x.s]++; });
    const vst = Object.values(v.vst).filter(x => x.s).length;
    return { ag, st, vw: v.vw.filter(x => norm(x.t)).length, vst, er: v.er.length };
  }
  function box(p, esc, IC) {
    vorbelegen(p);
    const g = gruppeVon(p), z = zaehlen(p), v = lv(p);
    const zeile = (tab, name, wert, leer) => `<button class="pl-lv-z ${wert ? "" : "leer"}" data-lvtab="${tab}"><span>${name}</span><b>${wert || leer}</b></button>`;
    const st = z.vw ? `<span class="pl-lv-st">${[["sicher", "sicher"], ["unsicher", "unsicher"], ["neu", "neu"]].filter(([k]) => z.st[k]).map(([k, n]) => `<i class="${k}"></i>${z.st[k]} ${n}`).join("")}${z.vw - z.st.sicher - z.st.unsicher - z.st.neu > 0 ? `<i></i>${z.vw - z.st.sicher - z.st.unsicher - z.st.neu} offen` : ""}</span>` : "";
    const er = v.er.map(id => LV?.erheben.liste.find(m => m.id === id)?.name || (id.startsWith("sb:") ? "Standortbestimmung" : "")).filter(Boolean);
    return `<div class="pl-lv">
      ${zeile("gruppe", "Lerngruppe", g ? esc(`${g.name || "Lerngruppe"}${g.anzahl ? " · " + g.anzahl + " Kinder" : ""}`) : "", "wählen")}
      ${zeile("lage", "Ausgangslage", z.ag ? `${z.ag} ${z.ag === 1 ? "Leitfrage" : "Leitfragen"}` : "", "–")}
      ${zeile("vorwissen", "Vorwissen", st, "–")}
      ${zeile("vorwissen", "Vorstellungen", z.vst ? (() => { const a = Object.values(v.vst).filter(x => x.s === "erwartet").length, b = z.vst - a; return [a ? a + " erwartet" : "", b ? b + " beobachtet" : ""].filter(Boolean).join(" · "); })() : "", "–")}
      ${zeile("erheben", "Erhebung", er.length ? esc(er.join(", ")) : "", "–")}
    </div>`;
  }

  /* ---------- Struktur für Entwurf, Vorschau, Übersicht ---------- */
  function struktur(p, C) {
    const v = lv(p), g = gruppeVon(p);
    const felder = (liste, quelle) => liste.map(f => [f, norm(quelle?.[f.id])]).filter(x => x[1]);
    const ein = e => LV.einschaetzung.find(x => x[0] === e)?.[2] || "";
    const m = L().zielMeta(p);
    const tzN = ids => (ids || []).map(id => m.findIndex(x => x.id === id) + 1).filter(n => n > 0 && p.ziele[n - 1]).sort((a, b) => a - b);
    return {
      gruppe: g ? { name: norm(g.name), anzahl: g.anzahl, felder: felder(LV.lerngruppe, g.f) } : null,
      ausgangslage: Object.entries(v.ag).filter(([, a]) => a.e || norm(a.t)).map(([k, a]) => ({ ...a, key: k, eText: ein(a.e) })),
      vorwissen: v.vw.filter(x => norm(x.t)).map(x => ({ ...x, tzN: tzN(x.tz) })),
      vorstellungen: Object.values(v.vst).filter(x => x.s && norm(x.t)),
      erheben: v.er.map(id => id.startsWith("sb:") ? { sb: id.slice(3) } : LV.erheben.liste.find(x => x.id === id)).filter(Boolean),
      erT: norm(v.erT) ? v.erT : "",
      rahmen: g ? felder(LV.rahmen, g.r) : [],
      heute: v.heute, ich: v.ich, frei: p.lernvoraussetzungen || "",
    };
  }

  /* Absatzmodell für Kapitel 1 – {h}, {p: runs}, {li: runs}; Belege über Q (Quellenverwaltung des Entwurfs) */
  function modell(p, C, Q) {
    const S = struktur(p, C), M = [], r = (s, o = {}) => ({ s, ...o });
    const h = s => M.push({ h: s }), pa = (...x) => M.push({ p: x }), li = (...x) => M.push({ li: x });
    const vgl = s => s ? s.replace(/^\(/, "(vgl. ") : "";
    const absatz = s => String(s || "").split(/\n+/).map(norm).filter(Boolean).forEach(x => pa(r(x)));

    if (S.gruppe && (S.gruppe.anzahl || S.gruppe.felder.length)) {
      h("Lerngruppe");
      if (S.gruppe.anzahl) pa(r(`${S.gruppe.name ? "Die Klasse " + S.gruppe.name : "Die Lerngruppe"} besteht aus ${S.gruppe.anzahl} Kindern.`));
      S.gruppe.felder.forEach(([f, t]) => pa(r(f.name + ": ", { italics: true }), r(punkt(t))));
    }

    const lp = S.ausgangslage.filter(a => a.lp), gus = S.ausgangslage.filter(a => !a.lp);
    if (lp.length || gus.length || norm(S.frei)) {
      h("Lernausgangslage");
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
      h("Vorwissen für die Lernziele");
      const tz = x => x.tzN.length ? ` (TZ ${x.tzN.join(", ")})` : "";
      [["sicher", "Darauf kann ich aufbauen:"], ["unsicher", "Bei einem Teil der Kinder noch unsicher:"], ["neu", "Neu für die Kinder:"], ["", "Vorausgesetzt wird:"]].forEach(([s, kopf]) => {
        const l = S.vorwissen.filter(x => (x.s || "") === s); if (!l.length) return;
        pa(r(kopf)); l.forEach(x => li(r(norm(x.t) + tz(x))));
      });
    }

    if (S.vorstellungen.length) {
      h("Erwartete Vorstellungen und Schwierigkeiten");
      [["erwartet", "Ich rechne mit folgenden Vorstellungen und Schwierigkeiten:"], ["beobachtet", "In der Klasse habe ich bereits beobachtet:"]].forEach(([s, kopf]) => {
        const l = S.vorstellungen.filter(x => x.s === s); if (!l.length) return;
        pa(r(kopf)); l.forEach(x => li(r(belegt(x.t, x.b ? Q.buch(x.b.id, x.b.seite) : ""))));
      });
    }

    if (S.erheben.length || S.erT) {
      h("Erhebung der Lernvoraussetzungen");
      const formen = S.erheben.filter(x => !x.sb).map(x => x.name), sb = S.erheben.filter(x => x.sb).map(x => Q.lit(x.sb)).filter(Boolean);
      if (formen.length) { const cite = vgl(Q.buch("tlgus", LV.erheben.seite)); pa(r(`Die Lernvoraussetzungen erhebe ich durch folgende Formen: ${reihe(formen)}${cite ? " " + cite : ""}.`)); }
      sb.forEach(b => pa(r(belegt(`Außerdem setze ich die Standortbestimmung „${(b.titel || b.kurz).replace(/^Standortbestimmung:\s*/, "")}“ ein`, Q.buch(b.id, "")))));
      absatz(S.erT);
    }

    const zeit = p.datum ? `Die Stunde findet am ${new Date(p.datum + "T12:00").toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}${p.beginn ? `, von ${p.beginn} bis ${L().uhr(p.beginn, p.dauer)} Uhr,` : ""} statt.` : "";
    if (zeit || S.rahmen.length || norm(S.heute)) {
      h("Rahmenbedingungen");
      if (zeit) pa(r(zeit.replace(/,\s+statt\.$/, " statt.")));
      S.rahmen.forEach(([f, t]) => pa(r(f.name + ": ", { italics: true }), r(punkt(t))));
      absatz(S.heute);
    }
    if (norm(S.ich)) { h("Lehrvoraussetzungen"); absatz(S.ich); }
    return M;
  }

  /* Kurzfassung für Kahlert A5 („Erwartet hatte ich …“) */
  function kurz(p) {
    const v = lv(p), t = [];
    const vw = v.vw.filter(x => norm(x.t));
    if (vw.length) t.push("Vorwissen: " + vw.map(x => norm(x.t) + (x.s && x.s !== "sicher" ? ` (${x.s})` : "")).join("; ") + ".");
    const vs = Object.values(v.vst).filter(x => x.s === "erwartet" && norm(x.t));
    if (vs.length) t.push("Erwartete Vorstellungen: " + vs.map(x => norm(x.t).replace(/[.]$/, "")).join("; ") + ".");
    if (norm(p.lernvoraussetzungen)) t.push(p.lernvoraussetzungen.trim());
    return t.join("\n");
  }

  /* Übersichts-PDF */
  function uebersicht(p, esc) {
    if (!LV) return p.lernvoraussetzungen ? `<p>${esc(p.lernvoraussetzungen)}</p>` : "";
    const S = struktur(p, L().C), teile = [];
    if (S.gruppe) teile.push(`<p class="pl-u-lv-g">${esc([S.gruppe.name ? "Klasse " + S.gruppe.name : "", S.gruppe.anzahl ? S.gruppe.anzahl + " Kinder" : ""].filter(Boolean).join(" · "))}</p>`);
    if (S.vorwissen.length) teile.push(`<ul class="pl-u-lv">${S.vorwissen.map(x => `<li class="${x.s || ""}">${esc(norm(x.t))}${x.tzN.length ? ` <small>TZ ${x.tzN.join(", ")}</small>` : ""}</li>`).join("")}</ul>`);
    const vs = S.vorstellungen.filter(x => x.s === "erwartet");
    if (vs.length) teile.push(`<p class="pl-u-lv-k">Erwartete Vorstellungen</p><ul class="pl-u-lv vst">${vs.map(x => `<li>${esc(norm(x.t))}</li>`).join("")}</ul>`);
    if (norm(S.frei)) teile.push(L().absaetze(S.frei));
    return teile.join("");
  }

  /* ---------- Erhebungsbogen (A4 quer, ohne Namen) ---------- */
  function bogen(p, t) {
    const { esc, druckeHtml, datumDe } = L();
    const v = lv(p), g = gruppeVon(p);
    const sp = [...v.vw.filter(x => norm(x.t)).map(x => ({ t: norm(x.t), k: "Vorwissen" })), ...Object.values(v.vst).filter(x => x.s === "erwartet" && norm(x.t)).map(x => ({ t: norm(x.t), k: "Vorstellung" }))].slice(0, 9);
    const n = Math.min(32, Math.max(8, +g?.anzahl || 24));
    druckeHtml(`<div class="lv-bogen">
      <header><h1>Lernvoraussetzungen</h1><span>${esc([t?.titel || p.titel, g?.name ? "Klasse " + g.name : p.klasse ? "Klasse " + p.klasse : "", datumDe(p.datum)].filter(Boolean).join(" · "))}</span><em>✓ sicher · ~ teilweise · – noch nicht</em></header>
      <table><thead><tr><th class="n">Kind</th>${sp.map(s => `<th><small>${s.k}</small>${esc(s.t)}</th>`).join("")}<th class="b">Bemerkung</th></tr></thead>
      <tbody>${Array.from({ length: n }, () => `<tr style="height:${Math.min(12, 158 / n).toFixed(1)}mm"><td class="n"></td>${sp.map(() => "<td></td>").join("")}<td class="b"></td></tr>`).join("")}</tbody></table></div>`, false, "Lernvoraussetzungen");
  }

  /* ---------- Werkstatt ---------- */
  async function oeffnen(o) {
    await laden();
    const { esc, IC, $, $$, sLink, C, uid, datumDe, uhr, ic } = L();
    const STIFT = ic("M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4");
    if (!window.APA) await new Promise(ok => { const sc = document.createElement("script"); sc.src = "js/apa.js"; sc.onload = ok; sc.onerror = ok; document.head.append(sc); });
    const p = o.p, t = o.t, td = o.td, v = lv(p);
    vorbelegen(p);
    document.querySelector(".zw")?.remove();
    const fach = t?.fach || "sachunterricht";
    const AL = ausgangslage(td, C), VS = vorstellungen(td, C), SB = standorte(td, C);
    let tab = o.tab || "gruppe";
    const el = document.createElement("div"); el.className = "zw lvw"; el.style.setProperty("--f", `var(--${fach})`);
    el.innerHTML = `<div class="zw-grund"></div><aside class="zw-feld" role="dialog" aria-label="Lernvoraussetzungen"><div class="zw-kopf"><b>Lernvoraussetzungen</b><button class="zw-x" data-tip="Schließen">${IC.weg}</button></div>
      <nav class="lv-tabs"></nav><div class="zw-rumpf"></div>
      <div class="zw-fuss"><button class="pl-knopf" data-bogen>${IC.druck}Erhebungsbogen</button><span class="lv-fuss-l"></span><button class="pl-knopf haupt" data-zu>Fertig</button></div></aside>`;
    document.body.append(el);
    requestAnimationFrame(() => el.classList.add("auf"));
    const rumpf = $(".zw-rumpf", el);
    const sichern = () => o.aendern();
    const seg = (liste, wert, attr, key) => `<div class="lv-seg">${liste.map(([id, n, tip]) => `<button class="${wert === id ? "an " + id : ""}" data-${attr}="${esc(key)}|${id}" data-tip="${esc(tip)}">${esc(n)}</button>`).join("")}</div>`;
    const feld = (attr, key, wert, ph, gross) => `<div contenteditable="plaintext-only" class="zw-ein ${gross ? "gross" : ""}" data-${attr}="${esc(key)}" data-leer="${esc(ph)}">${esc(wert || "")}</div>`;
    const pdfLink = (a, tip) => `<a class="pl-s" href="#" data-pdf="th|${esc(a.fach)}|${esc(a.seite)}" data-tip="${esc(tip)}">S. ${esc(a.seite)}</a>`;

    const tabs = () => {
      const z = zaehlen(p), g = gruppeVon(p), alle = AL.reduce((n, a) => n + a.fragen.length, 0) + LV.fragen.liste.length + 1;
      const T = [["gruppe", "Lerngruppe", g ? "✓" : ""], ["lage", "Ausgangslage", z.ag ? `${z.ag}/${alle}` : ""], ["vorwissen", "Vorwissen", z.vw + z.vst ? String(z.vw + z.vst) : ""], ["erheben", "Erheben", z.er ? String(z.er) : ""], ["text", "Vorschau", ""]];
      $(".lv-tabs", el).innerHTML = T.map(([id, n, b]) => `<button data-tab="${id}" class="${tab === id ? "an" : ""}">${n}${b ? `<small>${b}</small>` : ""}</button>`).join("");
    };

    const gruppeHtml = () => {
      const G = gruppen(), g = gruppeVon(p);
      return `<section class="zw-b"><h4>Lerngruppe</h4><div class="zw-chips">${G.map(x => `<button class="zw-chip ${x.id === v.lg ? "an" : ""}" data-lg="${x.id}">${esc(x.name || "Ohne Namen")}</button>`).join("")}<button class="zw-chip lv-plus" data-lgneu data-tip="Neue Lerngruppe">${IC.plus}</button></div>
        ${g ? `<div class="lv-g-kopf"><label><span>Name</span><input data-gk="name" value="${esc(g.name || "")}" placeholder="z. B. 4b"></label>
          <label><span>Klasse</span><div class="pl-seg">${[1, 2, 3, 4].map(k => `<button data-gstufe="${k}" class="${+g.stufe === k ? "an" : ""}">${k}</button>`).join("")}</div></label>
          <label><span>Kinder</span><input type="number" min="1" max="40" data-gk="anzahl" value="${esc(g.anzahl || "")}"></label>
          <span class="lv-g-n" data-tip="Gilt für alle Stunden mit dieser Lerngruppe">${(() => { const n = L().P.filter(x => x.lv?.lg === g.id).length; return n > 1 ? `${n} Stunden` : ""; })()}</span>
          <button class="lv-g-weg" data-lgweg data-tip="Lerngruppe löschen">${IC.muell}</button></div>` : ""}</section>
        ${g ? `<div class="lv-raster">${LV.lerngruppe.map(f => `<section class="zw-b"><h4>${esc(f.name)}${sLink("tlgus", f.seite, f.tip)}</h4>${feld("gf", f.id, g.f?.[f.id], f.ph)}</section>`).join("")}</div>
        <section class="zw-b"><h4>Rahmenbedingungen</h4><div class="lv-rahmen">${LV.rahmen.map(f => `<div class="lv-r"><span>${esc(f.name)}</span>${feld("gr", f.id, g.r?.[f.id], f.ph)}</div>`).join("")}
          <div class="lv-r"><span>Diese Stunde</span><div class="lv-heute"><small>${esc([datumDe(p.datum), p.beginn ? `${p.beginn}–${uhr(p.beginn, p.dauer)} Uhr` : ""].filter(Boolean).join(" · "))}</small>${feld("lvf", "heute", v.heute, "Besonderheiten heute …")}</div></div></div></section>` : ""}
        <section class="zw-b"><h4>Ich als Lehrperson${sLink("tlgus", LV.ich.seite, "Bedingungen und Voraussetzungen in der Lehrperson (Kap. 7)")}</h4>${feld("lvf", "ich", v.ich, LV.ich.ph)}</section>`;
    };

    const frage = (key, q, skala = true) => {
      const a = v.ag[key] || {}, offen = !skala || a.auf || norm(a.t);
      return `<div class="lv-f ${a.e || norm(a.t) ? "da" : ""} ${skala ? "" : "frei"}"><div class="lv-f-z"><p>${esc(q)}</p>${skala ? `${seg(LV.einschaetzung, a.e, "ein", key)}<button class="lv-stift ${offen ? "an" : ""}" data-notiz="${esc(key)}" data-tip="Notiz">${STIFT}</button>` : ""}</div>
        ${offen ? feld("agt", key, a.t, skala ? "Beobachtung, Beispiele …" : "Meine Einschätzung …") : ""}</div>`;
    };
    const lageHtml = () => `${AL.length ? AL.map(a => `<section class="zw-b"><h4>Lehrplan Thüringen <small>${esc(a.bereich)}</small>${pdfLink(a, "Leitfragen zur Lernausgangslage im Lehrplan")}</h4>
        ${a.fragen.map((q, i) => frage(`${a.id}|${i}`, q)).join("")}</section>`).join("") : `<div class="pl-hinweis">${t ? "Für dieses Thema sind keine Leitfragen im Thüringer Lehrplan hinterlegt." : "Leitfragen aus dem Lehrplan kommen mit dem Thema."}</div>`}
      <section class="zw-b"><h4>Hesse & Latzko${sLink("tlgus", LV.fragen.seite, "Fragen zur Einschätzung der Lernvoraussetzungen, zitiert bei Schomaker")}</h4>
        ${LV.fragen.liste.map((q, i) => frage(`gus|${i}`, q, false)).join("")}${frage("gus|z", LV.fragen.zugang, false)}</section>`;

    const vorwissenHtml = () => {
      const m = L().zielMeta(p), V = vorschlaege(p, t, C);
      return `<section class="zw-b"><h4>Vorwissen für die Lernziele</h4>
        ${v.vw.length ? `<div class="lv-vw">${v.vw.map((x, i) => `<div class="lv-vw-z">${feld("vwt", i, x.t, "Die Kinder können bereits …")}
          ${p.ziele.some(Boolean) ? `<div class="pl-tz">${p.ziele.map((z, j) => z ? `<button data-vwtz="${i}|${m[j].id}" class="${(x.tz || []).includes(m[j].id) ? "an" : ""}" data-tip="Teilziel ${j + 1}: ${esc(z)}">${j + 1}</button>` : "").join("")}</div>` : ""}
          ${seg(LV.stand, x.s, "stand", String(i))}<button class="lv-weg" data-vwweg="${i}" data-tip="Entfernen">${IC.weg}</button></div>`).join("")}</div>` : ""}
        <button class="pl-klein" data-vwneu>${IC.plus}Voraussetzung</button>
        ${V.length ? `<div class="lv-vor"><span>Vorschläge</span>${V.map((x, i) => `<button class="zw-chip" data-vor="${i}" data-tip="${esc(x.tip || "")}"><small>${esc(x.von)}</small>${esc(x.t)}</button>`).join("")}</div>` : ""}</section>
        <section class="zw-b"><h4>Vorstellungen und typische Fehler${sLink("tlgus", LV.vorstellungHinweis.seite, LV.vorstellungHinweis.t)}</h4>
        ${VS.map(x => { const s = v.vst[x.key]?.s; return `<div class="lv-vs ${s || ""}"><p>${esc(x.t)}${x.b ? ` <a class="pl-s" href="#" data-buch="${esc(x.b.id)}|${esc(x.b.seite)}" data-tip="${esc((C.Z.lit || []).find(b => b.id === x.b.id)?.kurz || "Quelle")}">S. ${esc(x.b.seite)}</a>` : ""}</p>${seg(LV.vorstellung, s, "vst", x.key)}</div>`; }).join("")}
        ${Object.entries(v.vst).filter(([k]) => k.startsWith("e:")).map(([k, x]) => `<div class="lv-vs eigen ${x.s || ""}">${feld("vste", k, x.t, "Eigene Beobachtung …")}${seg(LV.vorstellung, x.s, "vst", k)}<button class="lv-weg" data-vstweg="${k}" data-tip="Entfernen">${IC.weg}</button></div>`).join("")}
        ${!VS.length && !Object.keys(v.vst).some(k => k.startsWith("e:")) ? `<div class="pl-hinweis">${t ? "Im Thema sind keine typischen Fehler hinterlegt." : "Kommt mit dem Thema."}</div>` : ""}
        <button class="pl-klein" data-vstneu>${IC.plus}Eigene</button></section>`;
    };

    const erhebenHtml = () => `<section class="zw-b"><h4>Formen${sLink("tlgus", LV.erheben.seite, "Vorstellungen erfassen: Gespräche mit Anlässe, Befragungen, Zeichnungen, Beobachtungen …")}</h4>
        <div class="zw-chips">${LV.erheben.liste.map(x => `<button class="zw-chip ${v.er.includes(x.id) ? "an" : ""}" data-er="${x.id}" ${x.tip ? `data-tip="${esc(x.tip)}"` : ""}>${esc(x.name)}</button>`).join("")}</div>
        ${SB.length ? `<div class="lv-sb"><span>Standortbestimmung</span>${SB.map(b => `<span class="lv-sb-e"><button class="zw-chip ${v.er.includes("sb:" + b.id) ? "an" : ""}" data-er="sb:${esc(b.id)}">${esc((b.titel || b.kurz).replace(/^Standortbestimmung:\s*/, ""))}</button><a class="pl-s" href="#" data-buch="${esc(b.id)}|1" data-tip="Öffnen">${IC.blatt}</a></span>`).join("")}</div>` : ""}
        ${feld("lvf", "erT", v.erT, "Wann und wie, z. B. Einstiegsgespräch am Montag …", true)}</section>`;

    const textHtml = () => {
      const Q = window.PlanungEntwurf?.quellen ? window.PlanungEntwurf.quellen(C) : { buch: () => "", lehrplan: () => "", lit: () => null };
      const M = modell(p, C, Q);
      if (!M.length) return `<div class="pl-hinweis">Noch leer.</div>`;
      let n = 0, offen = false; const h = [];
      const runs = x => x.map(y => y.italics ? `<em>${esc(y.s)}</em>` : esc(y.s)).join("");
      for (const b of M) {
        if (b.li && !offen) { h.push("<ul>"); offen = true; } if (!b.li && offen) { h.push("</ul>"); offen = false; }
        if (b.h) h.push(`<h3>1.${++n} ${esc(b.h)}</h3>`); else if (b.p) h.push(`<p>${runs(b.p)}</p>`); else h.push(`<li>${runs(b.li)}</li>`);
      }
      if (offen) h.push("</ul>");
      return `<section class="zw-b lv-text"><h4>Kapitel 1 · Bedingungsanalyse <small>im Entwurf</small></h4>${h.join("")}</section>`;
    };

    const zeichne = () => {
      tabs();
      rumpf.innerHTML = tab === "gruppe" ? gruppeHtml() : tab === "lage" ? lageHtml() : tab === "vorwissen" ? vorwissenHtml() : tab === "erheben" ? erhebenHtml() : textHtml();
      $(".lv-fuss-l", el).textContent = "";
      const nSp = v.vw.filter(x => norm(x.t)).length + Object.values(v.vst).filter(x => x.s === "erwartet" && norm(x.t)).length, nZ = Math.min(32, Math.max(8, +gruppeVon(p)?.anzahl || 24));
      $$("[data-bogen]", el).forEach(b => { b.disabled = !nSp; b.dataset.tip = nSp ? `${Math.min(9, nSp)} Spalten aus Vorwissen und erwarteten Vorstellungen · ${nZ} Zeilen ohne Namen` : "Spalten kommen aus Vorwissen und erwarteten Vorstellungen"; });
    };
    const neu = () => { const s = rumpf.scrollTop; zeichne(); rumpf.scrollTop = s; };
    zeichne();

    const zu = () => { el.classList.remove("auf"); setTimeout(() => el.remove(), 180); document.removeEventListener("keydown", taste, true); o.zu?.(); };
    const taste = e => { if (e.key === "Escape" && !document.querySelector(".pdl-pop")) { e.stopPropagation(); zu(); } };
    document.addEventListener("keydown", taste, true);
    const gAendern = fn => { const G = gruppen(), g = G.find(x => x.id === v.lg); if (!g) return; fn(g); gruppenSichern(G); sichern(); };

    el.addEventListener("input", e => {
      const z = e.target, d = z.dataset, txt = () => z.isContentEditable ? z.innerText.trim() : z.value;
      if (d.gk) { gAendern(g => { g[d.gk] = d.gk === "anzahl" ? (+z.value || "") : z.value.trim(); }); if (d.gk === "name") $$(`[data-lg="${v.lg}"]`, el).forEach(b => b.textContent = z.value.trim() || "Ohne Namen"); return; }
      if (d.gf) { gAendern(g => { (g.f ||= {})[d.gf] = txt(); }); return; }
      if (d.gr) { gAendern(g => { (g.r ||= {})[d.gr] = txt(); }); return; }
      if (d.lvf) { v[d.lvf] = txt(); sichern(); return; }
      if (d.agt) { const [k] = [d.agt]; const q = z.closest(".lv-f").querySelector("p").textContent; v.ag[k] = { ...(v.ag[k] || {}), ...quelleVon(k), q, t: txt() }; z.closest(".lv-f").classList.toggle("da", !!(v.ag[k].e || norm(v.ag[k].t))); sichern(); tabs(); return; }
      if (d.vwt != null) { v.vw[+d.vwt].t = txt(); sichern(); tabs(); return; }
      if (d.vste) { v.vst[d.vste].t = txt(); sichern(); return; }
    });
    const quelleVon = k => { const [id, i] = k.split("|"); if (id === "gus") return { lp: "" }; const a = AL.find(x => x.id === id); return { lp: id, seite: a?.seite || "" }; };

    el.addEventListener("click", async e => {
      const z = e.target.closest("button"); if (!z || z.closest(".pl-s")) return;
      const d = z.dataset;
      if (z.matches(".zw-x") || "zu" in d) { zu(); return; }
      if (e.target.closest(".zw-grund")) { zu(); return; }
      if (d.tab) { tab = d.tab; zeichne(); rumpf.scrollTop = 0; return; }
      if ("bogen" in d) { bogen(p, t); return; }
      if (d.lg) { v.lg = v.lg === d.lg ? "" : d.lg; const g = gruppeVon(p); if (g?.stufe) p.klasse = String(g.stufe); sichern(); neu(); return; }
      if ("lgneu" in d) { const G = gruppen(); const g = { id: uid(), name: "", stufe: +p.klasse || "", anzahl: "", f: {}, r: {} }; G.push(g); gruppenSichern(G); v.lg = g.id; sichern(); neu(); setTimeout(() => $('[data-gk="name"]', el)?.focus(), 50); return; }
      if ("lgweg" in d) {
        const g = gruppeVon(p); if (!g) return;
        const n = L().P.filter(x => x.lv?.lg === g.id).length;
        if (!confirm(`Lerngruppe „${g.name || "ohne Namen"}“ löschen?${n > 1 ? ` Sie ist ${n} Stunden zugeordnet.` : ""}`)) return;
        gruppenSichern(gruppen().filter(x => x.id !== g.id)); L().P.forEach(x => { if (x.lv?.lg === g.id) x.lv.lg = ""; }); sichern(); neu(); return;
      }
      if (d.gstufe) { gAendern(g => { g.stufe = +d.gstufe; }); p.klasse = d.gstufe; sichern(); neu(); return; }
      if (d.ein) { const [k, w] = splitLetzt(d.ein); const a = v.ag[k] || {}; const q = z.closest(".lv-f").querySelector("p").textContent; v.ag[k] = { ...a, ...quelleVon(k), q, e: a.e === w ? "" : w }; if (!v.ag[k].e && !norm(v.ag[k].t)) delete v.ag[k]; sichern(); neu(); return; }
      if (d.notiz) { const k = d.notiz, a = v.ag[k] || {}; const q = z.closest(".lv-f").querySelector("p").textContent; v.ag[k] = { ...a, ...quelleVon(k), q, auf: !a.auf }; neu(); setTimeout(() => $(`[data-agt="${CSS.escape(k)}"]`, el)?.focus(), 30); return; }
      if ("vwneu" in d) { v.vw.push({ id: uid(), t: "", s: "", tz: [] }); sichern(); neu(); setTimeout(() => $$("[data-vwt]", el).pop()?.focus(), 30); return; }
      if (d.vor) { const x = vorschlaege(p, t, C)[+d.vor]; if (x) { v.vw.push({ id: uid(), t: x.t, s: "", tz: x.tz || [] }); sichern(); neu(); } return; }
      if (d.vwweg) { v.vw.splice(+d.vwweg, 1); sichern(); neu(); return; }
      if (d.vwtz) { const [i, id] = d.vwtz.split("|"); const x = v.vw[+i]; x.tz ||= []; x.tz = x.tz.includes(id) ? x.tz.filter(y => y !== id) : [...x.tz, id]; sichern(); neu(); return; }
      if (d.stand) { const [i, w] = splitLetzt(d.stand); const x = v.vw[+i]; x.s = x.s === w ? "" : w; sichern(); neu(); return; }
      if (d.vst) {
        const [k, w] = splitLetzt(d.vst), x = VS.find(y => y.key === k), alt = v.vst[k];
        if (k.startsWith("e:")) { alt.s = alt.s === w ? "" : w; }
        else if (alt?.s === w) delete v.vst[k];
        else v.vst[k] = { t: x?.t || alt?.t || "", b: x?.b || alt?.b || null, s: w };
        sichern(); neu(); return;
      }
      if ("vstneu" in d) { const k = "e:" + uid(); v.vst[k] = { t: "", s: "erwartet", b: null }; sichern(); neu(); setTimeout(() => $(`[data-vste="${k}"]`, el)?.focus(), 30); return; }
      if (d.vstweg) { delete v.vst[d.vstweg]; sichern(); neu(); return; }
      if (d.er) { v.er = v.er.includes(d.er) ? v.er.filter(x => x !== d.er) : [...v.er, d.er]; sichern(); neu(); return; }
    });
    const splitLetzt = s => { const i = s.lastIndexOf("|"); return [s.slice(0, i), s.slice(i + 1)]; };
  }

  window.LernVoraussetzungen = { laden, oeffnen, box, struktur, modell, kurz, uebersicht, bogen, gruppen, get LV() { return LV; } };
})();
