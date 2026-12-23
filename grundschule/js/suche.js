/* Portal-Suche (Taste f): Themen, Eigenes (Arbeitsblätter, Planungen, Zettel, Notizen), Bausteine, Klassenleben, Arten, Lehrplan,
   Zeitschriften und Werkzeuge. „Alles“ zeigt je Bereich die besten Treffer, ein Chip (oder die Bereichszeile) alle eines Bereichs.
   Zustand und Helfer kommen aus app.js (Suche.binden). Bausteine: daten/bausteine-suche.json (tools/bausteine_index.py).
   Eigenes wird nur hier im Browser durchsucht; Beobachtungen zu Kindern (js/beobachtung/) tauchen hier absichtlich nie auf. */
window.Suche = (() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let Z, FAECHER, RAHMEN, themaKey, passtLand, planAn, fachAn, lpName, zsHeftName, zsKlasse, klassenleben;
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
  const IC = {
    blatt: "M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6", kal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    einheit: "M12 3l9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5", notiz: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4", rechts: "M9 6l6 6-6 6",
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>', tafel: '<rect x="3" y="3.5" width="18" height="12" rx="1.5"/><path d="M7.5 21l2.5-5.5M16.5 21L14 15.5"/>',
    kinder: "M4 20v-1a5 5 0 0 1 10 0v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M17 20v-1a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6",
    sitz: '<rect x="4.5" y="9" width="15" height="6" rx="1.6"/><circle cx="8.6" cy="5.4" r="1.45"/><circle cx="15.4" cy="5.4" r="1.45"/><circle cx="8.6" cy="18.6" r="1.45"/><circle cx="15.4" cy="18.6" r="1.45"/>',
    verlauf: "M3 17l5-5 4 3 8-9M15 6h5v5", buch: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5", bild: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>', lesez: "M6 3h12v18l-6-4-6 4z",
  };
  /* Bereiche in fester Reihenfolge; n = Treffer in „Alles“ */
  const BEREICHE = [["themen", "Themen", 6], ["auf", "Öffnen", 3], ["blaetter", "Meine Arbeitsblätter", 4], ["planung", "Meine Planungen", 4], ["zettel", "Zettel und Notizen", 4],
    ["bausteine", "Bausteine", 5], ["klassenleben", "Klassenleben", 4], ["arten", "Arten", 4], ["lehrplan", "Lehrplan", 4], ["zeitschriften", "Zeitschriften", 4]];
  const KURZ = { blaetter: "Arbeitsblätter", planung: "Planungen", zettel: "Zettel" };
  /* Werkzeuge und Seiten: [Name, Adresse, Zeichen, Stichwörter] */
  const SEITEN = [["Beispielstunden", "#/gestalten/planung/beispiele", "tafel", "beispielstunde fertige stunde unterrichtsentwurf stundenentwurf musterstunde vorlage"], ["Timer", "#/klasse/timer", "timer", "uhr stoppuhr zeit tafel"], ["Lautstärke-Ampel", "#/klasse/laut", "tafel", "laut leise mikrofon"], ["Arbeitsform", "#/klasse/arbeit", "tafel", "einzelarbeit partnerarbeit auftrag"],
    ["Tagesplan", "#/klasse/ablauf", "tafel", "tagesablauf stunden"], ["Namen ziehen", "#/klasse/ziehen", "kinder", "zufall kind auswählen"], ["Gruppen bilden", "#/klasse/gruppen", "kinder", "paare partner einteilen teams"],
    ["Sitzplan", "#/klasse/sitzplan", "sitz", "sitzordnung tische plätze"], ["Klassenliste", "#/klasse/liste", "kinder", "namen schüler regeln niveau"], ["Beobachtungen", "#/gestalten/beobachtungen", "verlauf", "lernstand elterngespräch zeugnis lernentwicklung kind"],
    ["Stundenplanung", "#/gestalten/planung", "kal", "stunde planen woche stundenplan entwurf"], ["Jahresplan", "#/gestalten/jahr", "kal", "stoffverteilung ferien"], ["Meine Arbeitsblätter", "#/arbeitsblatt/alle", "blatt", "blätter übersicht"], ["Neues Arbeitsblatt", "#/arbeitsblatt/neu/leer", "blatt", "erstellen editor"],
    ["Merkliste", "#/merkliste", "lesez", "gemerkt"], ["Zettel", "#/zettel", "notiz", "notizen post-it"], ["Galerie", "#/galerie", "bild", "bilder fotos"], ["Referendariat", "#/referendariat", "buch", "seminar unterlagen prüfung formulare"]];

  /* ---------- Vergleichen: Umlaute als ae/oe/ue (sonst fände „Uhr“ auch „geführt“), alles außer Buchstaben und Ziffern trennt ---------- */
  const UML = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };
  const glatt = s => " " + String(s ?? "").toLowerCase().replace(/[äöüß]/g, c => UML[c]).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " ";
  const ohneHtml = s => String(s ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  /* Punkte je Wort: Titel (Wortanfang > mittendrin) vor Text; kurze Wörter zählen im Text nur am Wortanfang. null = passt nicht */
  function punkte(w, ti, tx) {
    let s = 0, titel = true;
    for (const x of w) {
      if (ti.includes(" " + x)) s += ti.includes(" " + x + " ") ? 13 : 10;
      else if (ti.includes(x)) s += 6;
      else { titel = false; if (tx.includes(" " + x)) s += 2; else if (x.length > 3 && tx.includes(x)) s += .7; else return null; }
    }
    s /= w.length; if (titel && ti.startsWith(" " + w.join(" "))) s += 4;
    return { s, titel };
  }
  /* Fundstelle markieren – im Originaltext, mit und ohne Umlaut-Schreibweise */
  const reVon = x => x.replace(/ae|oe|ue|ss|[^]/g, m => ({ ae: "(?:ae|ä)", oe: "(?:oe|ö)", ue: "(?:ue|ü)", ss: "(?:ss|ß)" }[m] || m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  const markiere = (t, w) => { if (!w.length) return esc(t); let o = "", p = 0; for (const m of t.matchAll(new RegExp(`(?<![\\p{L}\\p{N}])${"(?:" + w.map(reVon).join("|") + ")"}|${w.filter(x => x.length > 3).map(reVon).join("|") || "(?!)"}`, "giu"))) { o += esc(t.slice(p, m.index)) + "<mark>" + esc(m[0]) + "</mark>"; p = m.index + m[0].length; } return o + esc(t.slice(p)); };
  function auszug(roh, w, vor = 45, nach = 95) {
    const m = new RegExp("(?<![\\p{L}\\p{N}])" + reVon(w[0]), "iu").exec(roh) || new RegExp(reVon(w[0]), "iu").exec(roh); if (!m) return "";
    let a = Math.max(0, m.index - vor), b = Math.min(roh.length, m.index + nach);
    if (a) a = roh.indexOf(" ", a) + 1 || a; if (b < roh.length) b = Math.max(m.index + m[0].length, roh.lastIndexOf(" ", b));
    return (a ? "… " : "") + markiere(roh.slice(a, b).replace(/ - /g, " · ").replace(/[\s·:–-]+$/, ""), w) + (b < roh.length ? " …" : "");
  }

  /* ---------- Quellen (einmal vorbereitet, Eigenes bei jedem Öffnen frisch) ---------- */
  let Q = {}, bs = null, volltextLaeuft = false;
  const lies = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const feld = (o, titel, text) => Object.defineProperties(o, { ti: { value: glatt(titel) }, tx: { value: glatt(text) } });
  const fachFarbe = f => FAECHER[f] ? `var(--${f})` : "var(--akzent)";
  const datumKurz = d => d ? new Date(String(d).length === 10 ? d + "T12:00" : d).toLocaleDateString("de-DE", { day: "numeric", month: "short", year: "numeric" }) : "";
  /* alle Texte eines Blatts (Aufgaben, Wörter, Überschriften), ohne Kennungen und Bilddaten */
  function blattText(d) {
    const out = [], namen = new Map((bs?.l || []).filter(e => e.k.startsWith("t:")).map(e => [e.k.slice(2), e.n]));
    let n = 0;
    const lauf = (v, k) => { if (n > 6000) return; if (typeof v === "string") { if (k !== "id" && k !== "ref" && k !== "src" && k !== "typ" && v.length > 2 && v.length < 4000 && !/^(data:|#|https?:|bilder\/)/.test(v)) { const t = ohneHtml(v); out.push(t); n += t.length; } } else if (v && typeof v === "object") for (const x of Object.keys(v)) lauf(v[x], Array.isArray(v) ? k : x); };
    for (const b of d.bs || []) { const nm = namen.get(b.typ) || window.AB?.B?.[b.typ]?.name; if (nm) out.unshift(nm); lauf(b, ""); }
    return out.join(" · ");
  }
  function eigenes() {
    Q.blaetter = (window.ABSpeicher?.liste?.() || []).filter(d => d.bs?.length).sort((a, b) => (b.geoeffnet || b.geaendert || 0) - (a.geoeffnet || a.geaendert || 0)).map(d => {
      const t = blattText(d), titel = [d.name, d.s?.titel && d.s.titel !== d.name ? d.s.titel : "", d.s?.ordner].filter(Boolean).join(" · ");
      return feld({ href: "#/arbeitsblatt/" + d.id, b: d.name || "Arbeitsblatt", roh: t, k: [d.s?.ordner, d.bs.length + (d.bs.length === 1 ? " Baustein" : " Bausteine"), datumKurz(d.geaendert)].filter(Boolean).join(" · "), ic: IC.blatt, f: "var(--akzent)" }, titel, t);
    });
    const thema = k => k && Z.index.find(t => themaKey(t) === k);
    const P = window.PL?.P || lies("gsp.planungen", []), E = window.PL?.E || lies("gsp.einheiten", []);
    const kl = p => p.klasse ? "Kl. " + p.klasse : "", fn = f => FAECHER[f]?.name || "";
    Q.planung = [
      ...[...P].sort((a, b) => String(b.datum || "").localeCompare(String(a.datum || ""))).map(p => { const t = thema(p.thema), f = t?.fach || p.fach;
        const tx = ohneHtml([p.grobziel, p.kinderziel, ...(p.ziele || []), p.notizen, p.material, ...(p.phasen || []).flatMap(x => [x.phase, x.lehrer, x.kinder, ...(x.methoden || []), ...(x.medien || []).map(m => m.name || m)]), p.sachanalyse].filter(Boolean).join(" · "));
        return feld({ href: "#/gestalten/planung/" + p.id, b: p.titel || t?.titel || "Ohne Titel", roh: tx, k: ["Stunde", datumKurz(p.datum), kl(p), p.titel && t ? t.titel : fn(f)].filter(Boolean).join(" · "), ic: IC.kal, f: fachFarbe(f) }, (p.titel || "") + " " + (t?.titel || ""), tx + " " + fn(f)); }),
      ...E.map(e => { const t = thema(e.thema), f = t?.fach || e.fach; return feld({ href: "#/gestalten/planung/" + e.id, b: e.titel || t?.titel || "Einheit", roh: "", k: ["Einheit", kl(e), (e.stunden || []).length + ((e.stunden || []).length === 1 ? " Stunde" : " Stunden")].filter(Boolean).join(" · "), ic: IC.einheit, f: fachFarbe(f) }, (e.titel || "") + " " + (t?.titel || ""), "einheit " + fn(f)); })];
    const zt = (window.Zettel?.suchListe?.() || []).map(z => { const t = ohneHtml(z.text), z1 = t.slice(0, 70); return feld({ zettel: z.id, b: z1 + (t.length > 70 ? " …" : ""), roh: t.length > 70 ? t : "", k: z.wo || "Zettel", ic: "", f: z.farbe }, z1, t + " " + z.wo); });
    const nt = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k?.startsWith("gsp.notiz.")) continue; const v = ohneHtml(lies(k, "")), t = thema(k.slice(10)); if (v && t) nt.push(feld({ href: "#/thema/" + themaKey(t), b: v.slice(0, 70) + (v.length > 70 ? " …" : ""), roh: v.length > 70 ? v : "", k: "Notiz zu " + t.titel, ic: IC.notiz, f: fachFarbe(t.fach) }, v.slice(0, 70), v + " " + t.titel)); }
    Q.zettel = [...zt, ...nt];
  }
  /* Bausteine: aus dem geladenen Editor (mit eigenen Namen), sonst aus dem Verzeichnis – eigene Namen und Ausgeblendetes von Hand anwenden */
  const BFACH = { mathe: ["Mathe", "mathe"], deutsch: ["Deutsch", "deutsch"], sache: ["Sachunterricht", "sachunterricht"], "f:schulgarten": ["Schulgarten", "schulgarten"], "f:werken": ["Werken", "werken"], text: ["Gestalten"], quiz: ["Rätsel"], bewertung: ["Bewerten"], material: ["Klasse"], eigene: ["Eigene"] };
  function bausteine() {
    let l = null; try { l = window.ABEditor?.bausteinListe?.(); } catch { }
    if (!l) {
      if (!bs) return;
      const nam = lies("gsp.abNamen", {}) || {}, z = lies("gsp.abBausteine", {}) || {}, aus = new Set([...(z.aus || []), ...(z.weg || [])]);
      l = [...bs.l.filter(e => !(e.k.startsWith("t:") && aus.has(e.k.slice(2)))).map(e => ({ ...e, ic: bs.ic[e.ic], n: nam[e.k] || e.n, s: nam[e.k] ? e.n + " " + (e.s || "") : e.s })),
        ...(window.ABSpeicher?.eigene?.("baustein") || []).map(e => ({ k: "eigen:" + e.id, n: e.name, f: "eigene", b: "Meine Bausteine", ic: "" })),
        ...(window.ABSpeicher?.eigene?.("format") || []).filter(e => !e.aus).map(e => ({ k: "r:" + ["eigen", "", JSON.stringify({ fmtId: e.id }), ""].join("|"), n: e.name || "Ohne Namen", f: e.fach || "text", b: e.bereich || "Eigene Formate", kl: e.kl || "", s: "eigenes format", ic: "" }))];
    }
    l = [...l, ...(window.ABSpeicher?.eigene?.("blatt") || []).map(e => ({ k: "", href: "#/arbeitsblatt/neu", n: e.name || "Vorlage", f: "eigene", b: "Eigene Vorlage", s: "vorlage", ic: IC.blatt }))];
    Q.bausteine = l.filter(e => !BFACH[e.f]?.[1] || fachAn(BFACH[e.f][1])).map(e => { const [fn, fach] = BFACH[e.f] || [""]; return feld({ href: e.href || "#/arbeitsblatt?baustein=" + encodeURIComponent(e.k), b: e.n, v: (e.v || []).map(x => [x, glatt(x)]), k: [fn, e.b !== fn && e.b, e.kl && "Kl. " + e.kl].filter(Boolean).join(" · "), ic: e.ic || "M5 5h14v14H5z", f: fachFarbe(fach) }, e.n, [e.s, e.b, fn, ...(e.v || [])].join(" ")); });
  }
  const themen = () => Q.themen ||= Z.index.map(t => feld({ t }, t.titel, t.text));
  const lehrplan = () => Q.lehrplan ||= Object.values(Z.knoten).map(r => feld({ r }, r.k.titel, r.text));
  const auf = () => Q.auf ||= SEITEN.map(([b, href, ic, s]) => feld({ href, b, ic: IC[ic], f: "var(--akzent)", k: /^#\/klasse/.test(href) ? "Tafeltool" : /^#\/gestalten/.test(href) ? "Unterricht gestalten" : "" }, b, s));
  const klassenl = () => Q.kl ||= !Z.kl?.eintraege ? null : Z.kl.eintraege.map(e => feld({ e }, e.titel, [e.kurz, e.unter, ...(e.kinder || []), ...(e.teile || []).map(t => t.titel)].join(" ")));
  const arten = () => Q.arten ||= !Z.arten?.length ? null : Z.arten.map(x => feld({ x }, [x.a.name, ...x.a.alias].join(" "), x.a.latein));
  const hefte = () => Q.hefte ||= !Z.hefte?.length ? null : Z.hefte.flatMap(h => h.artikel.map(a => feld({ a }, a.titel, a.text + " " + a.material + " " + h.titel)));
  /* Volltext der Hefte (groß): in kleinen Portionen vorbereiten, damit beim Tippen nichts hakt */
  async function volltext() {
    if (Z.vsuche || volltextLaeuft) return; volltextLaeuft = true;
    try {
      const d = await fetch("daten/volltext/suche.json").then(r => r.json()), ks = Object.keys(d), v = {};
      for (let i = 0; i < ks.length; i += 25) { for (const k of ks.slice(i, i + 25)) v[k] = { roh: d[k], n: glatt(d[k]) }; await new Promise(ok => setTimeout(ok)); }
      Z.vsuche = v; nachladen();
    } catch { } volltextLaeuft = false;
  }

  /* ---------- Suchen ---------- */
  const top = (liste, w, plus) => { const o = []; for (const x of liste || []) { const p = punkte(w, x.ti, x.tx); if (p) o.push({ x, s: p.s + (plus?.(x, w) || 0), titel: p.titel }); } return o.sort((a, b) => b.s - a.s); };
  function finde(w) {
    const E = {};
    E.themen = top(themen().filter(x => passtLand(x.t)), w, x => Math.min(4, x.tx.split(" " + w[0]).length - 1) * .3);
    E.auf = top(auf(), w).filter(x => x.s >= 2);
    for (const k of ["blaetter", "planung", "zettel", "bausteine"]) E[k] = top(Q[k], w);
    E.klassenleben = top(klassenl(), w);
    E.arten = top((arten() || []), w, x => x.x.a.kern ? .5 : 0);
    E.lehrplan = top(lehrplan().filter(({ r }) => (Z.land === "alle" || r.land === Z.land || RAHMEN[r.land]) && planAn(r.land, r.key) && !(r.fach && FAECHER[r.fach] && !fachAn(r.fach))), w);
    const hs = []; for (const x of hefte() || []) {
      let p = punkte(w, x.ti, x.tx), v = null;
      if (!p) { v = Z.vsuche?.[`${x.a.heft.id}|${x.a.seite}`]; p = v && punkte(w, x.ti, x.tx + v.n); if (p) p.s *= .4; }
      if (p) hs.push({ x, s: p.s + (x.a.art === "Unterrichtsidee" ? .3 : 0), titel: p.titel, v });
    }
    E.zeitschriften = hs.sort((a, b) => b.s - a.s);
    return E;
  }

  /* ---------- Zeilen ---------- */
  const kachel = (ic, f) => `<span class="su-k" style="--f:${f}">${ic ? svg(ic) : ""}</span>`;
  const zeile = (attr, bild, b, klein) => `<a ${attr}>${bild}<span class="su-t"><b>${b}</b>${klein ? `<small>${klein}</small>` : ""}</span></a>`;
  const fund = (x, w, titel) => !titel && x.roh ? auszug(x.roh, w) : "";
  const einfach = ({ x, titel }, w) => zeile(x.zettel ? `href="#" data-zettel="${esc(x.zettel)}"` : `href="${esc(x.href)}"`, x.zettel ? `<span class="su-k zettel" style="--f:${x.f}"></span>` : kachel(x.ic, x.f), markiere(x.b, w), [esc(x.k), fund(x, w, titel)].filter(Boolean).join(" · "));
  const ZEILE = {
    themen: ({ x: { t }, titel }, w) => zeile(`href="#/thema/${t.fach}/${t.id}"`, `<span class="su-k bild"><img src="${esc(t.bild)}" alt="" loading="lazy"></span>`, markiere(t.titel, w), !titel && auszug(t.text, w) || esc(t.kurz)),
    bausteine: ({ x, titel }, w) => { const v = titel ? null : x.v.find(([, g]) => w.some(y => g.includes(y))); return zeile(`href="${esc(x.href)}"`, kachel(x.ic, x.f), markiere(x.b, w), esc(x.k) + (v ? " · " + markiere(ohneHtml(v[0]), w) : "")); },
    klassenleben: ({ x: { e } }, w) => { const k = Z.kl.kategorien.find(y => y.id === e.kategorie); return zeile(`href="${e.sammlung ? `#/thema/${e.sammlung}?abschnitt=exkursion` : `#/gestalten/klassenleben/${e.kategorie}/${e.id}`}"`, `<span class="su-k bild"><img src="bilder/gestalten/${e.kategorie}.svg" alt="" loading="lazy"></span>`, markiere(e.titel, w), `${esc(k?.name || "")} · ${esc(e.unter)} · ${esc(e.kurz)}`); },
    arten: ({ x: { x: { a, thema } } }, w) => zeile(`href="#/thema/sachunterricht/${thema}?art=${encodeURIComponent(a.id)}"`, `<span class="su-k foto">${a.bilder[0] ? `<img src="${esc(a.bilder[0].src)}" alt="" loading="lazy">` : ""}</span>`, markiere(a.name, w), esc([a.latein, a.gruppe, a.untergruppe].filter(Boolean).join(" · "))),
    lehrplan: ({ x: { r } }, w) => zeile(`href="#/lehrplan/${r.key}/${r.land}/${r.k.id}"`, `<span class="su-k kurz" style="--f:${fachFarbe(r.fach)}">${lpName(r.land)[1]}</span>`, markiere(r.k.titel, w), `${r.plan.fassung ? esc(r.plan.fassung) + " · " : ""}${esc(r.stufe)} · ${auszug(r.text, w) || esc(r.bereich)}`),
    zeitschriften: ({ x: { a }, v }, w) => zeile(`href="#" data-zs="${a.heft.id}|${a.seite}"`, `<span class="su-k kurz" style="--f:var(--zs-${a.heft.reihe})">${zsHeftName(a.heft).replace(" ", "<br>")}</span>`, markiere(a.titel, w), `${esc(a.art)}${a.klassen ? " · " + zsKlasse(a) : ""} · ${v ? auszug(v.roh, w) : esc(ohneHtml(a.text).slice(0, 110)) + "…"}`),
  };

  /* ---------- Oberfläche ---------- */
  let bereich = "", auswahl = 0, letzte = "";
  const VIELE = 60;
  function zuletzt() {
    const th = Z.zuletzt.map(k => Z.index.find(t => themaKey(t) === k)).filter(Boolean).slice(0, 6), bl = (Q.blaetter || []).slice(0, 3);
    return th.length || bl.length ? `<div class="su-gr">Zuletzt</div>` + bl.map(x => einfach({ x, titel: true }, [])).join("") + th.map(t => ZEILE.themen({ x: { t }, titel: true }, [])).join("") : "";
  }
  function suchen(q, behalten) {
    const box = $("#suchTreffer"), ch = $("#suchChips"), w = [...new Set(glatt(q).trim().split(" ").filter(Boolean))].slice(0, 8);
    if (!behalten) auswahl = 0; letzte = q;
    if (!w.length) { bereich = ""; ch.hidden = true; box.innerHTML = zuletzt(); return waehle(); }
    const E = finde(w), da = BEREICHE.filter(([k]) => E[k]?.length);
    if (bereich && !E[bereich]?.length) bereich = "";
    ch.hidden = da.length < 2;
    ch.innerHTML = da.length < 2 ? "" : [["", "Alles"], ...da].map(([k, n]) => `<button data-b="${k}" class="${k === bereich ? "an" : ""}">${KURZ[k] || n}${k ? `<i>${E[k].length > 99 ? "99+" : E[k].length}</i>` : ""}</button>`).join("");
    const z = (k, l) => l.map(t => (ZEILE[k] || einfach)(t, w)).join("");
    if (bereich) box.innerHTML = z(bereich, E[bereich].slice(0, VIELE));
    else {
      /* Bereiche mit Treffer im Titel zuerst, sonst feste Reihenfolge */
      const reihe = [...da.filter(([k]) => E[k][0].titel), ...da.filter(([k]) => !E[k][0].titel)];
      box.innerHTML = reihe.map(([k, n, m]) => { const l = E[k], titelZ = l.filter(t => t.titel).length, zeig = l.slice(0, titelZ ? Math.min(m, Math.max(titelZ, 2)) : Math.min(m, 3));
        return `<button class="su-gr" data-b="${k}" ${l.length > zeig.length ? "" : "disabled"}>${n}${l.length > zeig.length ? `<span>${l.length > 99 ? "99+" : l.length}${svg(IC.rechts)}</span>` : ""}</button>` + z(k, zeig); }).join("");
    }
    if (!box.innerHTML) box.innerHTML = `<div class="nix">Nichts gefunden.</div>`;
    waehle();
  }
  const zeilen = () => $$("#suchTreffer a");
  function waehle() { const as = zeilen(); auswahl = Math.max(0, Math.min(as.length - 1, auswahl)); as.forEach((a, i) => a.classList.toggle("sel", i === auswahl)); }
  const nachladen = () => { if (!$("#suche").hidden && letzte) suchen(letzte, true); };
  function bereichSetzen(b) { bereich = b; suchen($("#suchEingabe").value); $("#suchTreffer").scrollTop = 0; $("#suchChips .an")?.scrollIntoView({ block: "nearest", inline: "center" }); }
  function auf_() {
    $("#suche").hidden = false; const i = $("#suchEingabe"); i.value = ""; bereich = ""; letzte = "";
    eigenes(); if (window.ABEditor || bs) bausteine();
    suchen(""); i.focus();
    if (!bs) fetch("daten/bausteine-suche.json").then(r => r.json()).then(d => { bs = d; bausteine(); eigenes(); nachladen(); }).catch(() => { });
    if (!Z.kl) klassenleben().then(nachladen).catch(() => { });
    if (!Z.arten && window.Artenbrowser) { Z.arten = []; Artenbrowser.suchListe().then(l => { Z.arten = l; nachladen(); }).catch(() => { }); }
    volltext();
  }
  const zu = () => { $("#suche").hidden = true; };
  function binden(C) {
    ({ Z, FAECHER, RAHMEN, themaKey, passtLand, planAn, fachAn, lpName, zsHeftName, zsKlasse, klassenleben } = C);
    const i = $("#suchEingabe"), box = $("#suchTreffer"), ch = $("#suchChips");
    let t = 0; i.oninput = () => { clearTimeout(t); t = setTimeout(() => suchen(i.value), 60); };
    i.onkeydown = e => {
      const as = zeilen();
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); auswahl += e.key === "ArrowDown" ? 1 : -1; waehle(); as[auswahl]?.scrollIntoView({ block: "nearest" }); }
      if (e.key === "Tab" && !ch.hidden) { e.preventDefault(); const bs = $$("button", ch), n = bs.findIndex(b => b.classList.contains("an")); bereichSetzen(bs[(n + (e.shiftKey ? -1 : 1) + bs.length) % bs.length].dataset.b); }
      if (e.key === "Enter") { clearTimeout(t); if (i.value !== letzte) suchen(i.value); e.preventDefault(); zeilen()[auswahl]?.click(); }
    };
    ch.onclick = e => { const b = e.target.closest("[data-b]"); if (b) bereichSetzen(b.dataset.b); };
    box.onclick = e => {
      const g = e.target.closest(".su-gr[data-b]"); if (g) return bereichSetzen(g.dataset.b);
      const a = e.target.closest("a"); if (!a) return;
      if (a.dataset.zettel) { e.preventDefault(); zu(); window.Zettel?.springe?.(a.dataset.zettel); return; }
      if (!a.dataset.zs) zu(); // Zeitschriften schließt die Suche selbst (app.js)
    };
  }
  return { auf: auf_, binden };
})();
