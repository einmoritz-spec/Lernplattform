/* Literaturangaben nach APA 7 (deutsche Fassung): „&“ ohne Komma davor, „(Hrsg.)“, „o. J.“, kein Verlagsort.
   Liefert je Quelle { sort, html, text } – html mit <i> für Kursives, text als reiner Text. */
(function (wurzel) {
  "use strict";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const kursiv = s => ({ html: `<i>${esc(s)}</i>`, text: s });
  const normal = s => ({ html: esc(s), text: s });

  // Nachnamen aus mehreren Wörtern (ohne Bindestrich), die sonst als Vorname + Nachname gelesen würden
  const DOPPELNAMEN = ["Zingg Stamm", "Hurschler Lichtsteiner", "Sanz Janssen", "Castillo Mispireta", "Hernández Nest", "Madany Mamlouk", "El Tegani"];
  const VORNE = /^(van der|van den|van|de|da|del|ten|ter)$/i;   // bleiben vor dem Nachnamen
  const HINTEN = /^(von|zu|von und zu|vom)$/i;                   // werden nach den Initialen angehängt

  /* „Hans-Bernhard Petermann“ → „Petermann, H.-B.“; „H. Frisch“ → „Frisch, H.“; schon „Nachname, V.“ bleibt */
  function person(name) {
    name = name.replace(/\s+/g, " ").replace(/^(Prof\.|Dr\.|Dipl\.-\w+\.?)\s+/g, "").trim();
    if (/^[^,]+, [A-ZÄÖÜ]/.test(name)) return name;
    let nach = DOPPELNAMEN.find(d => name.endsWith(" " + d));
    let vor;
    if (nach) vor = name.slice(0, -nach.length - 1);
    else {
      const w = name.split(" ");
      nach = w.pop(); vor = w.join(" ");
    }
    let teil = "";
    const pv = vor.match(/\s(van der|van den|van|de|da|del|ten|ter|von und zu|von|zu|vom)$/i);
    if (pv) { vor = vor.slice(0, pv.index); if (VORNE.test(pv[1])) nach = pv[1] + " " + nach; else teil = " " + pv[1]; }
    const init = vor.split(" ").filter(Boolean).map(v => v.split("-").map(t => t.endsWith(".") ? t : t[0] + ".").join("-")).join(" ");
    return init ? `${nach}, ${init}${teil}` : nach;
  }
  /* Namensfolge aus den Heften („A | B“, „A, B & C“, „A und B“, „A I B“, „A / B“) → Liste */
  function personen(s) {
    if (Array.isArray(s)) return s;
    if (!s || s.trim() === "-") return [];
    return s.replace(/ /g, " ").split(/\s*(?:\||\/|,\s*und\s|,|&|\sund\s|\sI\s)\s*/).map(x => x.trim()).filter(Boolean).map(person);
  }
  /* APA: 1 Name; 2 „A & B“; bis 20 „A, B & C“; ab 21: 19 Namen, „…“, letzter Name */
  function liste(ps) {
    if (ps.length > 20) ps = [...ps.slice(0, 19), "…", ps[ps.length - 1]];
    if (ps.length < 2) return ps.join("");
    if (ps.includes("…")) return ps.slice(0, -2).join(", ") + " … " + ps[ps.length - 1];
    return ps.slice(0, -1).join(", ") + " & " + ps[ps.length - 1];
  }
  /* „Titel – Untertitel“ → „Titel: Untertitel“ (nach ? oder ! nur Leerzeichen) */
  const gross = s => s.replace(/^([„"“]?)(\p{Ll})/u, (m, q, c) => q + c.toUpperCase());   // nach Doppelpunkt groß
  function titel(t, ut) {
    t = String(t).replace(/\s+/g, " ").trim();
    const m = t.match(/^(.+?)\s+[–-]\s+(.+)$/);
    if (m && !ut && !m[1].includes(":")) t = /[?!…]["“”]?$/.test(m[1]) ? `${m[1]} ${gross(m[2])}` : `${m[1]}: ${gross(m[2])}`;
    if (ut) { ut = String(ut).replace(/\s+/g, " ").trim(); t = /[?!…]["“”]?$/.test(t) ? `${t} ${gross(ut)}` : `${t}: ${gross(ut)}`; }
    return t;
  }
  const punkt = s => /[.?!…]["“”«»]?$/.test(s) ? s : s + ".";
  const jahr = j => `(${j && String(j).trim() ? String(j).trim() : "o. J."}).`;
  const seiten = s => String(s).replace(/\s*[-–]\s*/, "–");

  function zusammen(teile) {
    const html = teile.map(t => typeof t === "string" ? esc(t) : t.html).join("");
    const text = teile.map(t => typeof t === "string" ? t : t.text).join("");
    return { html, text };
  }
  function eintrag(autor, rest, url) {
    const r = zusammen([autor, " ", ...rest]);
    if (url) { r.html += ` <span class="apa-url">${esc(url)}</span>`; r.text += " " + url; }
    r.sort = r.text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    return r;
  }

  /* Buch, Broschüre, Heft aus literatur.json (Feld apa) */
  function buch(b) {
    const a = b.apa || {};
    let wer;
    if (a.org) wer = a.hrsg ? a.org + " (Hrsg.)." : a.org.endsWith(")") ? a.org + "." : punkt(a.org);
    else {
      const ps = personen(a.autoren || b.autoren || "");
      wer = a.hrsg ? liste(ps) + " (Hrsg.)." : punkt(liste(ps));
    }
    const t = titel(a.titel || b.titel);
    const klammer = [a.auflage, a.zusatz, a.mithrsg ? `${a.mithrsg}, Hrsg.` : ""].filter(Boolean).join("; ");
    const verlag = a.verlag && a.verlag !== a.org ? a.verlag : "";
    /* ohne Urheber (z. B. Seminar-Handouts): Titel rückt an die Stelle des Autors */
    if (a.ohneAutor) {
      const kopf = zusammen([kursiv(t), klammer ? ` [${klammer}].` : "."]), r = [jahr(a.jahr ?? b.jahr)];
      if (verlag) r.push(" " + punkt(verlag));
      return eintrag(kopf, r, a.url || "");
    }
    /* Zeitschriftenbeitrag: Autor (Jahr). Beitrag. *Zeitschrift*, *Jg.*(Heft), x–y. URL */
    if (a.zs) {
      const z = a.zs, jg = z.jg ? kursiv(String(z.jg)) : "", heft = z.heft ? `(${z.heft})` : "";
      const r = [jahr(a.jahr ?? b.jahr), " ", normal(punkt(t)), " ", kursiv(z.name)];
      if (jg || heft) r.push(", ", jg || "", heft);
      if (z.seiten) r.push(", " + seiten(z.seiten));
      r.push(".");
      return eintrag(wer, r, a.url || "");
    }
    /* Beitrag in einem Sammelband: Autor (Jahr). Beitrag. In Hrsg. (Hrsg.), *Buch* (S. x–y). Verlag. */
    if (a.in) {
      const hg = (a.in.hrsg || []).map(n => { const [nn, vn] = n.split(/,\s*/); return vn ? vn + " " + nn : nn; }).join(", ");
      const r = [jahr(a.jahr ?? b.jahr), " ", punkt(t), " In ", hg ? hg + " (Hrsg.), " : "", kursiv(titel(a.in.titel)), a.in.seiten ? ` (S. ${a.in.seiten})` : "", "."];
      if (verlag) r.push(" " + punkt(verlag));
      return eintrag(wer, r, a.url || "");
    }
    const rest = [jahr(a.jahr ?? b.jahr), " ", kursiv(t)];
    if (klammer) rest.push(` (${klammer})`);
    rest.push(".");
    if (verlag) rest.push(" " + punkt(verlag));
    return eintrag(wer, rest, a.url || "");
  }

  /* Zeitschriftenbeitrag (Heft aus zeitschriften.json) */
  function artikel(a, h) {
    const ps = personen(a.autor);
    const t = punkt(titel(a.titel, a.ut) + (h.nur ? " [Begleitmaterial]" : ""));
    const nr = h.heftnr ? String(h.heftnr).split("/")[0] : h.nr;   // „4/21“ → 4
    const s = a.druck ? seiten(a.druck) : (a.bis && a.bis > a.seite ? `${a.seite}–${a.bis}` : String(a.seite));
    const quelle = [kursiv(h.reihenname), { html: `, <span class="apa-nw">(${esc(nr)}), ${esc(s)}.</span>`, text: `, (${nr}), ${s}.` }];
    if (!ps.length) return eintrag(t, [jahr(h.jahr), " ", ...quelle], "");   // ohne Autor: Titel rückt nach vorn
    return eintrag(punkt(liste(ps)), [jahr(h.jahr), " ", normal(t), " ", ...quelle], "");
  }

  /* Lehrplan, Bildungsstandards, Perspektivrahmen (Kopfangaben apa_* aus lehrplaene/*.md) */
  function lehrplan(p) {
    const hrsg = p.apa_hrsg || "";
    const wer = /\(Hrsg\.\)$/.test(hrsg) ? hrsg + "." : punkt(hrsg);
    const rest = [jahr(p.apa_jahr), " ", kursiv(titel(p.apa_titel || p.titel))];
    if (p.apa_zusatz) rest.push(` (${p.apa_zusatz})`);
    rest.push(".");
    if (p.apa_verlag) rest.push(" " + punkt(p.apa_verlag));
    return eintrag(wer, rest, p.apa_url || "");
  }

  /* sortieren (alphabetisch, dann Jahr), doppelte entfernen, gleiche Autor-Jahr-Paare mit a, b … */
  function verzeichnis(eintraege) {
    const ges = new Set(), out = [];
    for (const e of eintraege) if (!ges.has(e.text)) { ges.add(e.text); out.push(e); }
    out.sort((x, y) => x.sort.localeCompare(y.sort, "de"));
    const gruppen = {};
    for (const e of out) {
      const m = e.text.match(/^(.*?) \((\d{4}|o\. J\.)\)\./);
      if (m) (gruppen[m[1] + "|" + m[2]] ||= []).push(e);
    }
    for (const g of Object.values(gruppen)) if (g.length > 1) g.forEach((e, i) => {
      const b = String.fromCharCode(97 + i);
      const ers = s => s.replace(/\((\d{4}|o\. J\.)\)\./, (m, j) => j === "o. J." ? `(o. J.-${b}).` : `(${j}${b}).`);
      e.text = ers(e.text); e.html = ers(e.html); e.buchstabe = b;
    });
    return out;
  }

  /* ---------- Kurzbeleg im Text: (Autor, Jahr, S. x) ---------- */
  const nachname = n => String(n).split(",")[0].trim();
  /* 1 Name; 2 „A & B“; ab 3 „A et al.“ */
  function kurzNamen(ps) {
    const n = ps.map(nachname).filter(Boolean);
    return n.length > 2 ? n[0] + " et al." : n.join(" & ");
  }
  const jahrKurz = j => (j && String(j).trim()) ? String(j).trim() : "o. J.";
  function kurzBuch(b) {
    const a = b.apa || {};
    let wer = a.org || (a.ohneAutor ? titel(a.titel || b.titel) : kurzNamen(personen(a.autoren || b.autoren || "")));
    if (a.ohneAutor) wer = "„" + wer.split(":")[0] + "“";
    return { wer, jahr: a.ohneJahr ? "o. J." : jahrKurz(a.jahr ?? b.jahr) };
  }
  function kurzArtikel(art, h) {
    const ps = personen(art.autor);
    return { wer: ps.length ? kurzNamen(ps) : "„" + titel(art.titel).split(":")[0] + "“", jahr: jahrKurz(h.jahr) };
  }
  function kurzLehrplan(p) { return { wer: String(p.apa_hrsg || "").replace(/\s*\(Hrsg\.\)\s*$/, ""), jahr: jahrKurz(p.apa_jahr) }; }

  /* wörtliches Zitat: „Text“ (Autor, Jahr, S. x). – Silbentrennung aufgehoben, innere Anführungszeichen halb */
  function zitat(text, k, seiten) {
    let t = String(text).replace(/\u00ad/g, "")
      .replace(/(\p{L})-\s*\n\s*(und|oder|bis|sowie|als|wie)\b/gu, "$1- $2")   // Ergänzungsstrich: „Wärme- oder Kältekeimer“
      .replace(/(\p{L})-\s*\n\s*(\p{Lu})/gu, "$1-$2")                        // Bindestrich vor Großbuchstabe bleibt
      .replace(/(\p{L})-\s*\n\s*(\p{Ll})/gu, "$1$2")                          // Silbentrennung
      .replace(/\s+/g, " ").trim()
      .replace(/[„"“”](.*?)[“”"]/g, "‚$1‘");
    let ende = "";
    if (/[.]$/.test(t)) { t = t.slice(0, -1); ende = "."; }
    else if (/[?!]$/.test(t)) ende = ".";
    const s = seiten && seiten.length ? (seiten.length > 1 && seiten[seiten.length - 1] !== seiten[0] ? `S. ${seiten[0]}–${seiten[seiten.length - 1]}` : `S. ${seiten[0]}`) : "";
    return `„${t}“ (${[k.wer, k.jahr, s].filter(Boolean).join(", ")})${ende}`;
  }

  const API = { person, personen, liste, titel, buch, artikel, lehrplan, verzeichnis, kurzBuch, kurzArtikel, kurzLehrplan, zitat };
  if (typeof module !== "undefined") module.exports = API; else wurzel.APA = API;
})(typeof window !== "undefined" ? window : globalThis);
