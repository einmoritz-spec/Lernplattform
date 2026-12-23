/* Literaturangaben nach DIN 1505-2 (Titelangaben von Dokumenten; Zitierregeln) mit Namen-Jahr-Kurzbeleg im Text.
   Vorgabe des Studienseminars Erfurt („Zitiertechnik und Quellenangabe entsprechend DIN 1505“).
   Form (wie der verbreitete Zitierstil „DIN 1505-2, author-date“):
     Buch:        NACHNAME, V. ; NACHNAME, V.: Titel : Untertitel. 2. Aufl. Ort : Verlag, Jahr
     Herausgeber: NACHNAME, V. (Hrsg.): …   Körperschaft: Ministerium (Hrsg.): …
     Sammelband:  NACHNAME, V.: Beitrag. In: NACHNAME, V. (Hrsg.): Titel. Ort : Verlag, Jahr, S. x–y
     Zeitschrift: NACHNAME, V.: Titel. In: Zeitschrift (Jahr), Nr. 4, S. x–y
     Kurzbeleg:   (Nachname Jahr, S. x) · zwei: (A & B Jahr) · ab drei: (A u. a. Jahr)
   Nachnamen von Personen in Kapitälchen (<span class="kap">), Titel kursiv (<i>). Liefert je Quelle { sort, html, text }.
   Namen zerlegt js/apa.js (APA.personen). Verlagsorte stehen nicht in den Daten – bekannte Verlage über ORT. */
(function (wurzel) {
  "use strict";
  const APA = wurzel.APA || (typeof require !== "undefined" ? require("./apa.js") : null);
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const kursiv = s => ({ html: `<i>${esc(s)}</i>`, text: s });
  const kap = s => ({ html: `<span class="kap">${esc(s)}</span>`, text: s });

  /* Sitz der Verlage und herausgebenden Stellen (für „Ort : Verlag“) */
  const ORT = {
    "Ernst Klett Verlag": "Stuttgart", "Klett": "Stuttgart", "Dudenverlag": "Berlin", "Cornelsen": "Berlin", "Ulmer": "Stuttgart",
    "Klinkhardt": "Bad Heilbrunn", "Kallmeyer": "Seelze", "Friedrich": "Seelze", "Franckh-Kosmos": "Stuttgart", "Springer Spektrum": "Berlin",
    "Kohl-Verlag": "Kerpen", "Schneider Verlag Hohengehren": "Baltmannsweiler", "Verlag an der Ruhr": "Mülheim an der Ruhr",
    "Beltz": "Weinheim", "Westermann": "Braunschweig", "Auer": "Augsburg", "Oldenbourg": "München", "Reinhardt": "München", "Waxmann": "Münster",
    "Universität Erfurt": "Erfurt", "Universität Potsdam": "Potsdam", "Bundesanstalt für Landwirtschaft und Ernährung": "Bonn",
    "Bundeszentrale für politische Bildung": "Bonn", "Sächsisches Staatsministerium für Kultus": "Dresden",
    "Ministerium für Schule und Bildung des Landes Nordrhein-Westfalen": "Düsseldorf", "Botanischer Garten und Botanisches Museum Berlin": "Berlin",
    "Landesinstitut für Lehrerbildung und Schulentwicklung": "Hamburg",
    "Thüringer Ministerium für Bildung, Wissenschaft und Kultur": "Erfurt", "Thüringer Ministerium für Bildung, Jugend und Sport": "Erfurt",
    "Hessisches Kultusministerium": "Wiesbaden", "Ministerium für Bildung des Landes Sachsen-Anhalt": "Magdeburg", "Kultusministerkonferenz": "Berlin",
  };
  const ortVon = (...namen) => { for (const n of namen) if (n && ORT[String(n).replace(/\s*\(Hrsg\.\)$/, "")]) return ORT[String(n).replace(/\s*\(Hrsg\.\)$/, "")]; return ""; };

  /* „Titel – Untertitel“ / „Titel: Untertitel“ → „Titel : Untertitel“ */
  function titel(t, ut) {
    t = String(t || "").replace(/\s+/g, " ").trim();
    const m = t.match(/^(.+?)(?:\s+[–-]\s+|:\s+)(.+)$/);
    if (m) t = `${m[1]} : ${m[2]}`;
    if (ut) t = `${t} : ${String(ut).replace(/\s+/g, " ").trim()}`;
    return t;
  }
  const NB = "\u00a0";   // geschützte Leerzeichen: „o. J.“, „S. 12“, „Nr. 4“ brechen nicht um
  const jahrVon = j => (j && String(j).trim()) ? String(j).trim() : `o.${NB}J.`;
  const seiten = s => String(s).replace(/\s*[-–]\s*/, "–");
  const punkt = s => /[.?!…]["“”«»]?$/.test(s) ? "" : ".";

  /* Personen: NACHNAME, V. ; NACHNAME, V. (ab vier Namen: die ersten drei und „u. a.“) */
  function personen(ps) {
    if (ps.length > 3) ps = [...ps.slice(0, 3), "u. a."];
    const out = [];
    ps.forEach((p, i) => {
      if (i) out.push(" ; ");
      if (p === "u. a.") { out.push("u. a."); return; }
      const [nach, ...vor] = String(p).split(",");
      out.push(kap(nach.trim()));
      if (vor.length) out.push(", " + vor.join(",").trim());
    });
    return out;
  }
  function zusammen(teile) {
    return { html: teile.map(t => typeof t === "string" ? esc(t) : t.html).join(""), text: teile.map(t => typeof t === "string" ? t : t.text).join("") };
  }
  function eintrag(teile, url, kurz) {
    const r = zusammen(teile);
    if (url) { r.html += ` – URL <span class="apa-url">${esc(url)}</span>`; r.text += " – URL " + url; }
    r.sort = r.text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    r.kurz = kurz;
    return r;
  }
  /* „Ort : Verlag, Jahr“ – fehlt der Verlag, nur „Ort, Jahr“; ohne bekannten Ort nur „Verlag, Jahr“ */
  function erschienen(verlag, ort, jahr) {
    const vo = [ort, verlag].filter(Boolean).join(" : ");
    return (vo ? vo + ", " : "") + jahrVon(jahr);
  }

  /* Buch, Broschüre, Heft aus literatur.json (Feld apa) */
  function buch(b) {
    const a = b.apa || {};
    const t = titel(a.titel || b.titel), jahr = a.ohneJahr ? "" : (a.jahr ?? b.jahr);
    const verlag = a.verlag && a.verlag !== a.org ? a.verlag : "";
    const ort = verlag ? ortVon(verlag) : ortVon(a.org);   // Ort gehört zum Verlag, sonst zur herausgebenden Stelle
    const zus = [a.auflage, a.zusatz && a.zusatz !== "Webseite" ? a.zusatz : ""].filter(Boolean).map(s => s + punkt(s) + " ").join("");
    let wer;
    if (a.ohneAutor) wer = [];
    else if (a.org) wer = [a.org + (a.hrsg ? " (Hrsg.)" : "")];
    else { const ps = APA.personen(a.autoren || b.autoren || ""); wer = ps.length ? [...personen(ps), a.hrsg ? " (Hrsg.)" : ""] : []; }
    const k = kurzBuch(b);
    if (a.zs) {
      const z = a.zs, nr = [z.jg ? z.jg + " " : "", jahrVon(jahr) ? `(${jahrVon(jahr)})` : "", z.heft ? `, Nr.${NB}${z.heft}` : ""].join("");
      return eintrag([...wer, ": ", t, punkt(t), " In: ", kursiv(z.name), " ", nr, z.seiten ? `, S.${NB}${seiten(z.seiten)}` : ""], a.url || "", k);
    }
    if (a.in) {
      const hg = personen((a.in.hrsg || []).map(String));
      return eintrag([...wer, ": ", t, punkt(t), " In: ", ...hg, hg.length ? " (Hrsg.): " : "", kursiv(titel(a.in.titel)), ". ", erschienen(verlag, ort, jahr), a.in.seiten ? `, S.${NB}${seiten(a.in.seiten)}` : ""], a.url || "", k);
    }
    const kopf = wer.length ? [...wer, ": "] : [];
    return eintrag([...kopf, kursiv(t), punkt(t), " ", zus, erschienen(verlag, ort, jahr)], a.url || "", k);
  }

  /* Zeitschriftenbeitrag (Heft aus zeitschriften.json) */
  function artikel(a, h) {
    const ps = APA.personen(a.autor), t = titel(a.titel, a.ut);
    const nr = h.heftnr ? String(h.heftnr).split("/")[0] : h.nr;
    const s = a.druck ? seiten(a.druck) : (a.bis && a.bis > a.seite ? `${a.seite}–${a.bis}` : String(a.seite));
    const quelle = ["In: ", kursiv(h.reihenname), ` (${jahrVon(h.jahr)})`, nr ? `, Nr.${NB}${nr}` : "", `, S.${NB}${s}`];
    const kopf = ps.length ? [...personen(ps), ": "] : [];
    return eintrag([...kopf, t, punkt(t), " ", ...quelle], "", kurzArtikel(a, h));
  }

  /* Lehrplan, Bildungsstandards, Perspektivrahmen (Kopfangaben apa_* aus lehrplaene/*.md) */
  function lehrplan(p) {
    const hrsg = String(p.apa_hrsg || "").replace(/\s*\(Hrsg\.\)$/, "");
    const t = titel(p.apa_titel || p.titel);
    const zus = p.apa_zusatz ? p.apa_zusatz + punkt(p.apa_zusatz) + " " : "";
    return eintrag([hrsg + " (Hrsg.): ", kursiv(t), punkt(t), " ", zus, erschienen(p.apa_verlag || "", p.apa_verlag ? ortVon(p.apa_verlag) : ortVon(hrsg), p.apa_jahr)], p.apa_url || "", kurzLehrplan(p));
  }

  /* alphabetisch, doppelte entfernen; gleicher Kurzbeleg (Name + Jahr) → Jahr mit a, b … */
  function verzeichnis(eintraege) {
    const ges = new Set(), out = [];
    for (const e of eintraege) if (!ges.has(e.text)) { ges.add(e.text); out.push(e); }
    out.sort((x, y) => x.sort.localeCompare(y.sort, "de"));
    const gruppen = {};
    for (const e of out) if (e.kurz) (gruppen[e.kurz.wer + "|" + e.kurz.jahr] ||= []).push(e);
    for (const g of Object.values(gruppen)) if (g.length > 1) g.forEach((e, i) => {
      const b = String.fromCharCode(97 + i), j = e.kurz.jahr, neu = j === jahrVon("") ? `${j}-${b}` : j + b;
      const ers = s => { const u = s.indexOf(" – URL"), k = s.slice(0, u < 0 ? s.length : u).lastIndexOf(j); return k < 0 ? s : s.slice(0, k) + neu + s.slice(k + j.length); };
      e.text = ers(e.text); e.html = ers(e.html); e.buchstabe = b;
    });
    return out;
  }

  /* ---------- Kurzbeleg im Text: (Nachname Jahr, S. x) ---------- */
  const nachname = n => String(n).split(",")[0].trim();
  function kurzNamen(ps) {
    const n = ps.map(nachname).filter(Boolean);
    return n.length > 2 ? n[0] + " u. a." : n.join(" & ");
  }
  function kurzBuch(b) {
    const a = b.apa || {};
    let wer = a.org || (a.ohneAutor ? "" : kurzNamen(APA.personen(a.autoren || b.autoren || "")));
    if (!wer) wer = "„" + titel(a.titel || b.kurz || b.titel).split(" : ")[0] + "“";
    return { wer, jahr: a.ohneJahr ? jahrVon("") : jahrVon(a.jahr ?? b.jahr) };
  }
  function kurzArtikel(art, h) {
    const ps = APA.personen(art.autor);
    return { wer: ps.length ? kurzNamen(ps) : "„" + titel(art.titel).split(" : ")[0] + "“", jahr: jahrVon(h.jahr) };
  }
  function kurzLehrplan(p) { return { wer: String(p.apa_hrsg || "").replace(/\s*\(Hrsg\.\)\s*$/, ""), jahr: jahrVon(p.apa_jahr) }; }
  /* (Klafki 1980, S. 3) */
  const beleg = (k, seite) => `(${k.wer} ${k.jahr}${seite ? ", S." + NB + seite : ""})`;

  const API = { titel, buch, artikel, lehrplan, verzeichnis, kurzBuch, kurzArtikel, kurzLehrplan, beleg, ORT };
  if (typeof module !== "undefined") module.exports = API; else wurzel.DIN = API;
})(typeof window !== "undefined" ? window : globalThis);
