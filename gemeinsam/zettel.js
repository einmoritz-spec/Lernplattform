/* Zettel (Post-its): kleben am Ding, nicht am Bildschirm – Plan: grundschule/plan/ZETTEL_PLAN.md
   Für alle Fächer (Grundschule, Mathe, Englisch): jedes Fach hat seine eigene Zettel-Liste und Sammlung.
   Angeheftete Zettel (Reißzwecke) kleben am Bildschirm statt am Inhalt und gelten in allen Fächern.
   Anker: Seite/Bereich (Route) + Grundelement (id, Baustein-Typ, Listeneintrag, Blattseite) + Pfad + Textabdruck,
   Lage als Bruchteil der Fläche des Zielelements. Zettel an einem Baustein gelten für das Format (jedes Blatt). */
(() => {
  const FAECHER = { grundschule: "gsp.", mathe: "mathe:", englisch: "lae.", physik: "physik:", biologie: "biologie:", chemie: "chemie:" };
  const FACH = location.pathname.split("/").filter(Boolean).reverse().find(x => FAECHER[x]) || "grundschule";
  const LS = FAECHER[FACH] + "zettel", LS_AUS = FAECHER[FACH] + "zettelAus", LS_FEST = "lernplattform:zettelFest";
  const FARBEN = ["#fff3b0", "#fbc6c0", "#c6ebac", "#c6def8"];
  const FARB_NAME = ["Gelb", "Rot", "Grün", "Blau"];
  const MIN_W = 132, MIN_H = 34, EDIT_W = 170, EDIT_H = 96; // MIN_W: die ganze Leiste (4 Farben, Reißzwecke, einklappen, löschen) passt immer
  const IC_PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="zt-pin-kopf" d="M7.39 23.08C7.23 22.92 7.29 22.09 7.73 18.24C7.97 16.24 8.16 14.57 8.16 14.52C8.16 14.48 8.00 14.35 7.75 14.20C6.66 13.55 5.96 12.89 5.62 12.21L5.41 11.80L5.41 11.09C5.41 10.45 5.42 10.36 5.52 10.14C5.73 9.68 6.27 9.30 6.96 9.12C7.11 9.08 7.45 9.03 7.73 9.00C8.00 8.97 8.23 8.94 8.23 8.94C8.24 8.93 8.69 7.89 9.25 6.62L10.25 4.31L9.96 4.02C9.80 3.86 9.62 3.61 9.55 3.47C9.43 3.23 9.42 3.18 9.42 2.60C9.42 2.11 9.44 1.96 9.51 1.80C9.70 1.39 10.22 1.05 10.88 0.91C11.68 0.74 13.11 0.78 14.13 0.99C15.08 1.19 16.28 1.67 17.06 2.18C17.54 2.49 18.22 3.18 18.40 3.54C18.53 3.81 18.54 3.85 18.55 4.54C18.57 5.20 18.56 5.27 18.47 5.47C18.27 5.86 17.75 6.13 17.06 6.17L16.66 6.20L16.14 8.68L15.63 11.16L16.10 11.64C16.48 12.02 16.61 12.19 16.76 12.49L16.95 12.86L16.96 13.60C16.97 14.31 16.97 14.36 16.86 14.60C16.62 15.12 16.05 15.49 15.21 15.67C14.81 15.75 14.58 15.77 13.69 15.77L12.63 15.77L10.65 19.39C9.56 21.38 8.63 23.04 8.58 23.08C8.46 23.19 7.49 23.19 7.39 23.08Z"/><path class="zt-pin-linie" fill-rule="evenodd" d="M7.39 23.08C7.23 22.92 7.29 22.09 7.73 18.24C7.97 16.24 8.16 14.57 8.16 14.52C8.16 14.48 8.00 14.35 7.75 14.20C6.66 13.55 5.96 12.89 5.62 12.21L5.41 11.80L5.41 11.09C5.41 10.45 5.42 10.36 5.52 10.14C5.73 9.68 6.27 9.30 6.96 9.12C7.11 9.08 7.45 9.03 7.73 9.00C8.00 8.97 8.23 8.94 8.23 8.94C8.24 8.93 8.69 7.89 9.25 6.62L10.25 4.31L9.96 4.02C9.80 3.86 9.62 3.61 9.55 3.47C9.43 3.23 9.42 3.18 9.42 2.60C9.42 2.11 9.44 1.96 9.51 1.80C9.70 1.39 10.22 1.05 10.88 0.91C11.68 0.74 13.11 0.78 14.13 0.99C15.08 1.19 16.28 1.67 17.06 2.18C17.54 2.49 18.22 3.18 18.40 3.54C18.53 3.81 18.54 3.85 18.55 4.54C18.57 5.20 18.56 5.27 18.47 5.47C18.27 5.86 17.75 6.13 17.06 6.17L16.66 6.20L16.14 8.68L15.63 11.16L16.10 11.64C16.48 12.02 16.61 12.19 16.76 12.49L16.95 12.86L16.96 13.60C16.97 14.31 16.97 14.36 16.86 14.60C16.62 15.12 16.05 15.49 15.21 15.67C14.81 15.75 14.58 15.77 13.69 15.77L12.63 15.77L10.65 19.39C9.56 21.38 8.63 23.04 8.58 23.08C8.46 23.19 7.49 23.19 7.39 23.08ZM10.05 16.99C10.50 16.17 10.86 15.48 10.84 15.46C10.77 15.40 9.64 15.09 9.61 15.13C9.59 15.15 9.50 15.87 9.40 16.73C9.31 17.60 9.22 18.36 9.21 18.42C9.19 18.49 9.19 18.53 9.20 18.52C9.22 18.50 9.60 17.82 10.05 16.99ZM14.33 14.27C14.74 14.19 15.21 13.98 15.37 13.81C15.52 13.65 15.48 13.54 15.18 13.16L14.94 12.86L14.75 12.96C14.37 13.15 12.77 13.11 11.72 12.89C10.71 12.68 9.53 12.18 8.72 11.62C8.26 11.31 8.08 11.07 8.03 10.72C8.00 10.50 8.00 10.49 7.86 10.52C7.60 10.57 7.17 10.80 7.03 10.95L6.89 11.11L7.00 11.31C7.18 11.64 7.86 12.29 8.41 12.65C9.55 13.40 11.09 14.00 12.47 14.22C12.71 14.26 12.97 14.30 13.03 14.31C13.32 14.36 14.00 14.34 14.33 14.27ZM13.87 11.51C14.00 11.38 13.95 11.56 14.60 8.48C14.94 6.86 15.11 5.97 15.07 5.96C15.05 5.94 14.30 5.70 13.41 5.41L11.79 4.89L11.74 5.01C11.71 5.08 11.20 6.25 10.60 7.61C10.00 8.97 9.53 10.11 9.54 10.13C9.59 10.22 10.21 10.59 10.69 10.83C11.47 11.22 12.46 11.52 13.31 11.62C13.68 11.66 13.74 11.65 13.87 11.51ZM16.96 4.61L17.07 4.54L16.91 4.33C16.27 3.43 14.46 2.55 12.73 2.30C12.15 2.21 11.50 2.32 11.13 2.56L11.01 2.64L11.18 2.81C11.28 2.91 11.42 3.03 11.50 3.07C11.80 3.23 16.57 4.73 16.71 4.71C16.78 4.70 16.90 4.65 16.96 4.61Z"/></svg>'; // seine Vorlage, vektorisiert
  const TIP_PIN = ["Am Bildschirm anheften · bleibt beim Scrollen und Wechseln stehen", "Lösen · klebt dann wieder hier am Inhalt"];
  const IC_ZETTEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v10l-6 6H5z"/><path d="M19 14h-6v6"/></svg>';
  const BLOCK = "p,li,h1,h2,h3,h4,h5,h6,figure,img,table,tr,dt,dd,blockquote,pre,label,button,a,input,select,.versuch,.karte,.vk,.lp-ref,.ab-f,.ab-bib-el,.eintrag,.ab-abschn,.ab-seg";
  const DECKEL = ".overlay:not([hidden]), #abDatei:not([hidden]), #abPlaner, .pv-pop, .zt-ov, .pl-pop";   // Vollbild-Planer (js/blatt/plan-vollbild.js) deckt den Editor ab
  const OBEN = ".overlay, #gsMenue, .ab-pop, #abDatei, #abPlaner, .pv-pop, .pl-pop";
  const MENUES = [["#gsMenue", "#kMenue"], ["#werkzeugMenue", "#knopfMenue"], [".top-menu", ".tool-menu"]]; // [Menü, Knopf, der es öffnet]

  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* Zettel aus Speicher, Abgleich oder Datei: Kennung, Farbe und Maße so, wie sie die Anzeige erwartet; der Text bleibt */
  const zahl_ = (v, lo, hi) => Number.isFinite(+v) ? Math.max(lo, Math.min(hi, +v)) : undefined;
  const pruefe_ = n => {
    if (!n || typeof n !== "object" || Array.isArray(n)) return null;
    if (!/^[\w-]{1,80}$/.test(n.id)) n.id = uid();
    if (n.t != null) n.t = String(n.t);
    if (n.c != null) n.c = Math.round(zahl_(n.c, 0, FARBEN.length - 1) ?? 0);
    for (const [k, lo, hi] of [["rot", -45, 45], ["w", 40, 2000], ["h", 30, 2000]]) if (n[k] != null && (typeof n[k] !== "number" || n[k] < lo || n[k] > hi)) { n[k] = zahl_(n[k], lo, hi); if (n[k] === undefined) delete n[k]; }
    if (n.h_ != null && !/^#[^"<>]*$/.test(n.h_)) n.h_ = "#/";
    return n;
  };
  const liste_ = k => { const v = lsGet(k, []); return Array.isArray(v) ? v.map(pruefe_).filter(Boolean) : []; };
  let Z = [...liste_(LS).filter(n => !n.fest), ...liste_(LS_FEST)];
  let speicherT = 0;
  const speichern = (sofort) => { clearTimeout(speicherT); const f = () => { abl ? abl.sichern() : lsSet(LS, Z.filter(n => !n.fest)); lsSet(LS_FEST, Z.filter(n => n.fest)); zaehler(); window.dispatchEvent(new Event("zettel-neu")); }; sofort ? f() : (speicherT = setTimeout(f, 250)); };
  /* Grundschule: Änderungen aus anderen Fenstern mischen statt überschreiben (zusammen.js) */
  const abl = window.Zusammen?.ablage(LS, () => Z.filter(n => !n.fest), () => { zeichne(); zaehler(); seiteNeu(); window.dispatchEvent(new Event("zettel-neu")); }, l => { Z = [...(Array.isArray(l) ? l : []).map(pruefe_).filter(Boolean), ...Z.filter(n => n.fest)]; });
  window.addEventListener("papierkorb-geholt", () => festNeu());
  /* angeheftete Zettel aus anderen Tabs/Fächern übernehmen */
  const festNeu = () => { Z = [...Z.filter(n => !n.fest), ...liste_(LS_FEST)]; zeichne(); zaehler(); seiteNeu(); };
  window.addEventListener("storage", e => { if (e.key === LS_FEST) festNeu(); });
  window.addEventListener("pageshow", e => { if (e.persisted) festNeu(); });

  /* ---------- Wo bin ich? ---------- */
  const imEditor = () => document.body.classList.contains("ab-modus");
  const blatt = () => { try { return typeof ABSpeicher !== "undefined" ? ABSpeicher.aktuell() : null; } catch { return null; } };
  const rk = () => imEditor() ? "ab:" + (blatt()?.id || "") : (location.hash.split("?")[0].replace(/\/$/, "") || "#");
  const passt = r => r === "*" || (r === "ab" ? imEditor() : r === rk());
  const typName = t => { try { return (typeof AB !== "undefined" && AB.B?.[t]?.name) || t; } catch { return t; } };
  const gewaehltTyp = () => $("#abSeiten .ab-bs.gewaehlt[data-typ]")?.dataset.typ || "";

  /* ---------- Anker ---------- */
  const abdruck = el => (el.tagName === "IMG" ? (el.getAttribute("src") || "").split("/").pop() : el.textContent || "")
    .replace(/\s+/g, " ").replace(/\d+/g, "#").trim().slice(0, 48);
  const pfad = (base, el) => { const p = []; while (el && el !== base) { p.unshift([...el.parentElement.children].indexOf(el)); el = el.parentElement; } return p; };
  const folge = (base, p) => p.reduce((e, i) => e && e.children[i], base);
  const ebenen = () => $$(".zt-ebene");
  const inEbene = el => !!el?.closest?.(".zt-ebene, .zt-toast, .zt-geist");
  const elementBei = (x, y) => document.elementsFromPoint(x, y).find(e => !inEbene(e) && e !== document.documentElement) || null;
  const idVorfahr = el0 => { let el = el0; while (el && el !== document.body) { if (el.id && !inEbene(el)) return el; el = el.parentElement; } const h = $("#haupt"); return h && h.contains(el0) ? h : document.body; };
  const basisSel = b => b.id ? "#" + CSS.escape(b.id) : b === document.body ? "body" : b.tagName.toLowerCase();
  const sichtbar = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const qs = v => '"' + String(v).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';

  /* ---------- feste Anker: Kästen mit data-zk (z. B. ein Steckbrief, sein „Wusstest du?“-Kasten, eine Karte im Arten-Browser)
     Ein Zettel daran hängt an genau diesem Inhalt, egal wo, wie groß oder an welcher Stelle er gerade gezeigt wird.
     Schlüssel = data-zk aller Vorfahren, z. B. „sb:tpw-gelbe-teichrose/wusst“. */
  const zkKey = el => { const k = []; for (let e = el; e && e !== document.body; e = e.parentElement) if (e.dataset?.zk) k.unshift(e.dataset.zk); return k.join("/"); };
  const zkFinde = (key, scope = document) => { const last = key.split("/").pop(); return $$(`[data-zk=${qs(last)}]`, scope).filter(e => !inEbene(e) && zkKey(e) === key); };
  const zkName = el => { const t = []; for (let e = el; e && e !== document.body; e = e.parentElement) if (e.dataset?.zkName) t.unshift(e.dataset.zkName); return t.join(" › "); };
  /* der kleinste feste Kasten eines Bausteins (SVG) unter dem Punkt */
  function zkBei(bs, x, y) {
    const g = bs.closest(".ab-seite")?.querySelector(`svg g[data-b=${qs(bs.dataset.id)}]`); if (!g) return null;
    let best = null, ba = Infinity;
    for (const e of g.querySelectorAll("[data-zk]")) {
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height || x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
      if (flaeche(r) < ba) { ba = flaeche(r); best = e; }
    }
    return best;
  }
  /* Lage des Zettels zum Kasten; bei festen Ankern auch zu den umgebenden Kästen (falls der innere einmal fehlt, z. B. kein Platz für „Wusstest du?“) */
  function lage(a, el, x, y) {
    const r = el.getBoundingClientRect();
    a.fx = r.width ? (x - r.left) / r.width : 0; a.fy = r.height ? (y - r.top) / r.height : 0;
    if (a.k !== "zk") return;
    a.zp = [];
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) if (e.dataset?.zk) { const q = e.getBoundingClientRect(); a.zp.push([zkKey(e), q.width ? (x - q.left) / q.width : 0, q.height ? (y - q.top) / q.height : 0]); }
  }

  /* ---------- der genaue Kasten ---------- */
  let mut = 0; // zählt DOM-Änderungen, damit gemerkte Kästen neu gesucht werden
  const LAYOUT = "html, body, main, #haupt, .seite, .inhalt, .mit-leiste, .abschnitt, .text, .raster, #abMitte, #abSeiten, .ab-seiten, #abEig, .ab-eig-inhalt, #abBib, .ab-editor, #abRahmen";
  /* vom getroffenen Element hoch bis zum ersten echten Kasten (Text-Spans und Symbole zählen nicht) */
  function boxVon(el) {
    if (el instanceof SVGElement && !el.closest("#abSeiten")) el = el.closest("svg")?.parentElement || el;
    while (el && el.parentElement && el !== document.body && getComputedStyle(el).display === "inline") el = el.parentElement;
    return el;
  }
  /* alle Kästen eines Bausteins: Textzonen + Rechtecke/Formen seiner Grafik */
  function kaesten(bs) {
    const g = bs.closest(".ab-seite")?.querySelector(`svg g[data-b=${qs(bs.dataset.id)}]`);
    const els = $$(".ab-zone", bs);
    if (g) els.push(...g.querySelectorAll("rect, path, polygon, polyline, circle, ellipse, image"));
    return els;
  }
  const flaeche = r => r.width * r.height;
  function kastenBei(bs, x, y) {
    let best = null, ba = Infinity;
    for (const e of kaesten(bs)) {
      const r = e.getBoundingClientRect();
      if (r.width < 12 || r.height < 10 || flaeche(r) < 260 || x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
      if (flaeche(r) < ba) { ba = flaeche(r); best = e; }
    }
    const rb = bs.getBoundingClientRect();
    if (best && flaeche(best.getBoundingClientRect()) > flaeche(rb) * .85) best = null; // der ganze Baustein
    return best;
  }
  const relBox = (r, rb) => ({ x: (r.left - rb.left) / (rb.width || 1), y: (r.top - rb.top) / (rb.height || 1), w: r.width / (rb.width || 1), h: r.height / (rb.height || 1) });
  const kastenCache = new WeakMap();
  function kastenWieder(part, sub) {
    let c = kastenCache.get(part); if (!c || c.mut !== mut) kastenCache.set(part, c = { mut, m: new Map() });
    if (c.m.has(sub)) return c.m.get(sub);
    const rb = part.getBoundingClientRect(); let best = null, bd = .05;
    for (const e of kaesten(part)) {
      const q = relBox(e.getBoundingClientRect(), rb), d = Math.abs(q.x - sub.x) + Math.abs(q.y - sub.y) + Math.abs(q.w - sub.w) + Math.abs(q.h - sub.h);
      if (d < bd) { bd = d; best = e; }
    }
    c.m.set(sub, best);
    return best;
  }

  /* der Block (Absatz, Bild, Feld …), neben dem man geklickt hat */
  function blockNahe(cont, x, y) {
    let best = null, bd = Infinity;
    for (const e of cont.querySelectorAll(BLOCK)) {
      if (inEbene(e)) continue;
      const r = e.getBoundingClientRect(); if (!r.width || !r.height || y < r.top || y > r.bottom) continue;
      const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0, d = dx * 4 + r.width * r.height / 1e5;
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }

  function ankerBei(x, y) {
    const hit = elementBei(x, y); if (!hit) return null;
    let a, ziel, base;
    const bs = hit.closest("#abSeiten .ab-bs[data-typ]");
    const bib = !bs && hit.closest(".ab-bib-el[data-typ]");
    const seite = !bs && !bib && hit.closest("#abSeiten .ab-seite[data-seite]");
    const pdfS = !bs && !bib && !seite && hit.closest(".pl-seite[id]");   // eingebauter PDF-Leser: klebt an der PDF-Seite, egal von wo geöffnet
    const zk = bs && zkBei(bs, x, y);
    if (zk) { ziel = base = zk; a = { k: "zk", zk: zkKey(zk), typ: bs.dataset.typ, r: "ab", base: "", p: [] }; }
    else if (bs) {
      const typ = bs.dataset.typ, bid = bs.dataset.id;
      const gleiche = $$(`#abSeiten .ab-bs[data-typ=${qs(typ)}]:not(.fortsetzung)`), teile = $$(`#abSeiten .ab-bs[data-id=${qs(bid)}]`);
      base = bs; ziel = kastenBei(bs, x, y) || bs;
      a = { k: "fmt", typ, bid, i: Math.max(0, gleiche.findIndex(e => e.dataset.id === bid)), pt: Math.max(0, teile.indexOf(bs)), r: "ab", base: "", p: [] };
      if (ziel !== bs) a.sub = relBox(ziel.getBoundingClientRect(), bs.getBoundingClientRect());
    }
    else if (bib) {
      ziel = base = bib;
      const sel = ".ab-bib-el" + ["typ", "vor", "preset", "samml", "satz", "eigen"].map(k => bib.dataset[k] != null ? `[data-${k}=${qs(bib.dataset[k])}]` : "").join("");
      a = { k: "bib", r: "ab", base: sel, p: [] };
    } else if (pdfS) { ziel = base = pdfS; a = { k: "pdf", r: "*", base: "#" + CSS.escape(pdfS.id), p: [], s: +pdfS.dataset.n, pdf: { titel: pdfS.dataset.plTitel || "", url: pdfS.dataset.plUrl || "", sch: pdfS.closest(".pl-pop")?.dataset.sch || "" } }; }
    else if (seite) { ziel = base = seite; a = { k: "blatt", r: rk(), base: `#abSeiten .ab-seite[data-seite=${qs(seite.dataset.seite)}]`, p: [], s: +seite.dataset.seite }; }
    else {
      const cont = idVorfahr(hit);
      ziel = boxVon(hit);
      if (!ziel || !cont.contains(ziel) || ziel.matches(LAYOUT)) ziel = blockNahe(cont, x, y) || cont; // nur im Leerraum: der Kasten daneben
      /* liegt der Punkt außerhalb eines abschneidenden Rahmens dieses Kastens, würde der Zettel dort nie sichtbar – dann an den Seitenbereich */
      const ausserhalb = el => { let p = el.parentElement; while (p && p !== cont.parentElement && p !== document.body) { const st = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(st.overflowX + st.overflowY)) { const q = p.getBoundingClientRect(); if (x < q.left || x > q.right || y < q.top || y > q.bottom) return true; } p = p.parentElement; } return false; };
      if (ziel !== cont && ausserhalb(ziel)) ziel = cont;
      const fest = ziel.closest("[data-zk]");   // z. B. Karte im Arten-Browser: klebt an dieser Art, egal wo sie gerade steht
      base = fest || idVorfahr(ziel);
      const p = pfad(base, ziel);
      a = { k: "el", r: "", base: fest ? "" : basisSel(base), p, tx: p.length ? abdruck(ziel) : null, tag: ziel.tagName.toLowerCase() };
      if (fest) a.zk = zkKey(fest);
      if (ziel.closest("#abEig")) { a.k = "eig"; a.ctx = gewaehltTyp(); a.r = "ab"; }
      else if (ziel.closest("#abPlaner")) a.r = ziel.closest("#pvTab, #pvKarten, #pvVor") ? rk() : "ab";   // Inhalt des Plans gehört zum Blatt, Bedienung zum Editor
      else if (ziel.closest("#abRahmen")) a.r = "ab";
      else if (ziel.closest("#kopf, #topbar, #gsMenue, .top-menu, #werkzeugMenue, .overlay")) {
        a.r = ziel.closest("#zsDetail") ? rk() : "*";
        if (a.r === "*") { a.seite = rk(); const m = MENUES.findIndex(([box]) => ziel.closest(box)); if (m >= 0) a.mn = m; }
      }
      else a.r = rk();
    }
    lage(a, ziel, x, y);
    return { a, ziel, klein: !!ziel.closest("aside, nav, #leiste, .gs-menue, .ab-band, .ab-leiste, .ab-kopf, .overlay") };
  }

  function woVon(a, ziel) {
    const kurz = s => s ? "„" + (s.length > 44 ? s.slice(0, 42).trim() + " …" : s) + "“" : "";
    const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
    if (a.k === "zk") return { g: "Arbeitsblatt · Aufgabenformate", d: (zkName(ziel) || typName(a.typ)) + " · in allen Blättern" };
    if (a.k === "fmt") return { g: "Arbeitsblatt · Aufgabenformate", d: typName(a.typ) + (a.sub ? " · am Kasten" : "") + " · in allen Blättern" };
    if (a.k === "bib") return { g: "Arbeitsblatt · Bausteinliste", d: txt(ziel).slice(0, 60) };
    if (a.k === "eig") {
      const f = ziel.closest(".ab-f"), t = f ? f.firstElementChild || f : ziel.closest(".ab-abschn")?.querySelector("h4") || ziel;
      return { g: "Arbeitsblatt · Bearbeiten", d: typName(a.ctx) + " › " + (txt(t).slice(0, 40) || "Einstellungen") };
    }
    if (ziel?.closest?.("#abPlaner")) {
      const z = ziel.closest("[data-r]"), f = ziel.closest(".pv-c, label, .pv-chip");
      const was = ziel.matches("input, textarea") ? (ziel.value || ziel.placeholder) : txt(f || ziel);
      return { g: "Arbeitsblatt · Vollbild-Planer", d: [z && ziel.closest("#pvTab, #pvKarten") ? "Zeile " + (+z.dataset.r + 1) : "", kurz(String(was || "").slice(0, 60))].filter(Boolean).join(" · ") || "Planer" };
    }
    if (a.k === "pdf") return { g: "PDF · " + (a.pdf?.titel || "Dokument"), d: "S. " + (a.s || 1) };
    if (a.k === "blatt") return { g: "Arbeitsblatt · " + (blatt()?.name || "Arbeitsblatt"), d: "S. " + ((a.s || 0) + 1) };
    if (a.r === "ab") {
      const ort = ziel.closest("#abBib") ? "Bausteinliste" : ziel.closest("#abKopf") ? "Menüband" : ziel.closest("#abDatei") ? "Meine Blätter" : "";
      return { g: "Arbeitsblatt" + (ort ? " · " + ort : ""), d: txt(ziel).slice(0, 50) || ort || "Editor" };
    }
    if (a.r === "*") { const t = ziel.getAttribute?.("aria-label") || txt(ziel), kopf = ziel.closest?.("#kopf, #topbar") && !MENUES.some(([m]) => ziel.closest(m)); return { g: kopf ? "Kopfzeile" : "Menü", d: t.length > 40 ? (kopf ? "Kopfzeile" : "Menü") : t || "Menü" }; }
    const fach = txt($("#reiter a.aktiv, #tabs .active")), titel = txt($("#haupt h1") || $("#haupt .bereich-titel h2") || $("main h1"));
    /* Kästen mit Überschrift heißen wie ihre Überschrift; Bilder nach ihrem Alternativtext */
    const nameVon = el => txt(el.querySelector?.("h1, h2, h3, h4, strong")) || (el.innerText || "").replace(/\s+/g, " ").trim() || el.getAttribute?.("alt") || el.getAttribute?.("aria-label") || "";
    if (a.zk) { const nm = zkName(ziel); if (nm) return { g: [fach, titel].filter(Boolean).join(" › ") || "Startseite", d: nm }; }
    const abs = ziel.closest(".abschnitt");
    const absName = abs ? txt(abs.querySelector("h2")) : "";
    return { g: [fach, titel].filter(Boolean).join(" › ") || "Startseite", d: [absName, a.p.length && nameVon(ziel) ? "neben " + kurz(nameVon(ziel)) : ""].filter(Boolean).join(" · ") || "auf der Seite" };
  }

  const vollbild = () => ({ left: 0, top: 0, width: document.documentElement.clientWidth, height: window.innerHeight });
  function finde(n) {
    if (n.fest) return document.body.classList.contains("nur-tafel") ? [] : [{ el: document.documentElement, weg: false, fest: true, rect: vollbild }];
    const a = n.a; if (!passt(a.r)) return [];
    if (a.k === "eig" && gewaehltTyp() !== a.ctx) return [];
    if (a.k === "zk") {   // überall, wo genau dieser Inhalt auf dem Blatt steht
      const sc = $("#abSeiten") || document, da = zkFinde(a.zk, sc);
      if (da.length) return da.map(el => ({ el, weg: false }));
      for (const [i, [k, fx, fy]] of (a.zp || []).entries()) { const l = zkFinde(k, sc); if (l.length) return l.map(el => ({ el, weg: false, fx, fy, lv: i + 1 })); }
      return [];
    }
    if (a.k === "fmt") {
      let teile = a.bid ? $$(`#abSeiten .ab-bs[data-id=${qs(a.bid)}]`) : [];
      if (!teile.length) { // anderes Blatt: der n-te Baustein dieser Art
        const gl = $$(`#abSeiten .ab-bs[data-typ=${qs(a.typ)}]:not(.fortsetzung)`), b0 = gl[Math.min(a.i || 0, gl.length - 1)];
        if (!b0) return [];
        teile = $$(`#abSeiten .ab-bs[data-id=${qs(b0.dataset.id)}]`);
      }
      const part = teile[Math.min(a.pt || 0, teile.length - 1)];
      if (!a.sub) return [{ el: part, weg: false }];
      const k = kastenWieder(part, a.sub);
      if (k) return [{ el: k, weg: false }];
      const sub = a.sub; // Kasten gerade nicht da: an seiner Stelle im Baustein
      return [{ el: part, weg: false, rect: () => { const r = part.getBoundingClientRect(); return { left: r.left + sub.x * r.width, top: r.top + sub.y * r.height, width: sub.w * r.width, height: sub.h * r.height }; } }];
    }
    let bases;
    try { bases = a.zk ? zkFinde(a.zk) : [$(a.base)].filter(Boolean); } catch { return []; } // Format: am ersten Baustein dieser Art auf dem Blatt
    const out = [];
    for (const b of bases) {
      let el = folge(b, a.p || []), weg = false;
      if (el && a.tx != null && abdruck(el) !== a.tx) el = null;
      if (!el && a.tx) {
        const gl = (x, y) => { let i = 0; while (i < x.length && x[i] === y[i]) i++; return i; };
        el = $$(a.tag || "*", b).filter(e => abdruck(e) === a.tx).sort((e, f) => gl(pfad(b, f), a.p) - gl(pfad(b, e), a.p))[0] || null;
      }
      if (!el) { if (a.r === "*" || a.r === "ab") continue; el = b; weg = true; }
      out.push({ el, weg });
    }
    return out;
  }

  /* ---------- Stichpunkte, Nummerierung, Abhaken ---------- */
  const LI_RE = /^(\s*)(?:(-)|(\d+)\.) (\[[xX ]\] )?(.*)$/;
  /* Enter setzt die Liste fort (leerer Punkt beendet sie), Umschalt+Enter = neue Zeile ohne Punkt, Tab/Umschalt+Tab rückt ein/aus */
  function listenTaste(e, ta, n) {
    if (e.isComposing) return false;
    const v = ta.value, a = ta.selectionStart, b = ta.selectionEnd;
    const ls = v.lastIndexOf("\n", a - 1) + 1, le = (v.indexOf("\n", a) + 1 || v.length + 1) - 1, zeile = v.slice(ls, le), m = zeile.match(LI_RE);
    const setze = (neu, pos) => { ta.value = neu; ta.setSelectionRange(pos, pos); n.t = neu; ta.dispatchEvent(new Event("input")); };
    if (e.key === "Enter" && !e.shiftKey && m && a === b) {
      if (!m[5].trim() && a >= le) { setze(v.slice(0, ls) + m[1] + v.slice(le), ls + m[1].length); return true; } // leerer Punkt: Liste beenden
      const marke = m[2] ? "- " : (+m[3] + 1) + ". ", ein = "\n" + m[1] + marke;
      let neu = v.slice(0, a) + ein + v.slice(a);
      if (m[3]) neu = nummern(neu, ls);
      setze(neu, a + ein.length + (neu.length - (v.length + ein.length)));
      return true;
    }
    if (e.key === "Tab" && m) {
      if (e.shiftKey) { const weg = Math.min(2, m[1].length); if (weg) setze(v.slice(0, ls) + v.slice(ls + weg), Math.max(ls, a - weg)); }
      else setze(v.slice(0, ls) + "  " + v.slice(ls), a + 2);
      return true;
    }
    return false;
  }
  /* zusammenhängende nummerierte Zeilen ab der Zeile bei „von“ fortlaufend zählen */
  function nummern(v, von) {
    const z = v.split("\n"); let i = v.slice(0, von).split("\n").length - 1;
    while (i > 0 && LI_RE.exec(z[i - 1])?.[3]) i--;
    const tiefe = LI_RE.exec(z[i])?.[1] ?? ""; let k = +(LI_RE.exec(z[i])?.[3] || 1);
    for (; i < z.length; i++) { const m = LI_RE.exec(z[i]); if (!m || !m[3] || m[1] !== tiefe) break; z[i] = m[1] + k++ + ". " + (m[4] || "") + m[5]; }
    return z.join("\n");
  }
  /* Ansicht: „- “ wird zum Kästchen, „- [x] “ abgehakt, „1. “ nummeriert */
  function ansichtHtml(t, klickbar) {
    return String(t || "").split("\n").map((z, i) => {
      const m = z.match(LI_RE), ein = m ? m[1].replace(/\t/g, "  ").length * 7 : 0;
      if (m && m[2]) { const an = /x/i.test(m[4] || ""); return `<div class="zt-z zt-li${an ? " erledigt" : ""}" style="padding-left:${ein}px"><${klickbar ? "button" : "span"} class="zt-cb${an ? " an" : ""}" data-l="${i}" aria-label="${an ? "Nicht erledigt" : "Erledigt"}"></${klickbar ? "button" : "span"}><span>${esc(m[5]) || "&nbsp;"}</span></div>`; }
      if (m) return `<div class="zt-z zt-nr" style="padding-left:${ein}px"><span class="zt-zahl-li">${m[3]}.</span><span>${esc((m[4] || "") + m[5]) || "&nbsp;"}</span></div>`;
      return `<div class="zt-z">${esc(z) || "&nbsp;"}</div>`;
    }).join("");
  }
  function abhaken(n, i) {
    const z = (n.t || "").split("\n"), m = z[i]?.match(LI_RE); if (!m || !m[2]) return;
    z[i] = m[1] + "- " + (/x/i.test(m[4] || "") ? "" : "[x] ") + m[5];
    n.t = z.join("\n"); speichern(true);
    doms.forEach(o => { if (o.dataset.id === n.id) { $(".zt-text", o).value = n.t; delete o.dataset.ansicht; aussehen(n, o); $(`.zt-cb[data-l="${i}"]`, o)?.classList.add("neu"); } });
    seiteNeu();
  }

  /* ---------- Darstellung ---------- */
  const ebene = document.createElement("div"), ebeneOben = document.createElement("div");
  ebene.className = "zt-ebene"; ebeneOben.className = "zt-ebene oben";
  document.body.append(ebene, ebeneOben);
  document.body.classList.toggle("zt-aus", !!lsGet(LS_AUS, false));
  const doms = new Map(); // "id#i" → Element
  let aktiv = null, blink = null, setzenModus = false;

  function baueDom(n, key) {
    const d = document.createElement("div");
    d.className = "zt"; d.dataset.id = n.id; d.dataset.key = key;
    d.innerHTML = `<div class="zt-papier"><div class="zt-leiste">${FARBEN.map((f, i) => `<button class="zt-farbe" data-f="${i}" style="background:${f}" aria-label="${FARB_NAME[i]}"></button>`).join("")}<span class="zt-griff"></span><button class="zt-k zt-pin" data-a="pin" aria-label="Am Bildschirm anheften">${IC_PIN}</button><button class="zt-k" data-a="zu" aria-label="Einklappen" data-zt-tip="Einklappen"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button><button class="zt-k" data-a="weg" aria-label="Löschen" data-zt-tip="Löschen"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></button></div>
      <div class="zt-blatt"><div class="zt-ansicht" aria-hidden="true"></div><textarea class="zt-text" data-tastatur="de" spellcheck="false" placeholder="Notiz …" aria-label="Zettel"></textarea><div class="zt-fuss"></div></div></div>
      <button class="zt-ohr" data-a="auf" aria-label="Zettel aufklappen"></button>
      ${["n", "s", "e", "w", "ne", "nw", "se", "sw"].map(g => `<i class="zt-g ${g}" data-g="${g}"></i>`).join("")}`;
    const ta = $(".zt-text", d);
    ta.value = n.t || "";
    ta.addEventListener("input", () => { n.t = ta.value; speichern(); doms.forEach((o, k) => { if (o !== d && o.dataset.id === n.id) $(".zt-text", o).value = n.t; }); });
    ta.addEventListener("focus", () => { if (aktiv !== d) setAktiv(d); });
    ta.addEventListener("blur", () => setTimeout(() => {
      if (d.contains(document.activeElement)) return;
      if (!(n.t || "").trim() && Z.includes(n)) { Z = Z.filter(x => x !== n); speichern(true); zeichne(); return; }
      if (aktiv === d) setAktiv(null);
      delete d.dataset.handGross;
      anpassen(n, d); aussehen(n, d);
    }, 120));
    d.addEventListener("pointerdown", e => druecken(e, n, d));
    return d;
  }
  /* nach dem Schreiben: Größe ans Geschriebene anpassen (Breite nur, solange nie von Hand gezogen) */
  function anpassen(n, d) {
    const ta = $(".zt-text", d), bl = $(".zt-blatt", d); if (!ta || !bl || n.zu) return;
    const cs = getComputedStyle(bl), padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight), padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const fussH = 0; // Hinweis steht nur beim Bearbeiten unter dem Zettel
    const m = document.createElement("div");
    m.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre-wrap;overflow-wrap:anywhere";
    document.body.append(m);
    const mess = (klein, breite) => {
      m.style.font = klein ? "12px/1.32 Andika,Nunito,sans-serif" : "14px/1.38 Andika,Nunito,sans-serif";
      m.style.width = breite ? breite + "px" : "max-content"; m.style.maxWidth = breite ? "" : "260px";
      /* Größe muss für beide Ansichten passen: Rohtext beim Schreiben und Ansicht mit Kästchen/Nummern */
      m.textContent = (n.t || "") + "\u200b";
      const roh = m.getBoundingClientRect();
      m.innerHTML = ansichtHtml(n.t, false);
      const an = m.getBoundingClientRect();
      return { width: Math.max(roh.width, an.width), height: Math.max(roh.height, an.height) };
    };
    let w = n.w;
    if (!n.wFest) {
      w = Math.max(MIN_W, Math.min(280, Math.ceil(mess(n.w < 150).width + padX + 4)));
      if ((w < 150) !== (n.w < 150)) w = Math.max(MIN_W, Math.min(280, Math.ceil(mess(w < 150).width + padX + 4)));
    }
    const h = Math.max(MIN_H, Math.min(480, Math.ceil(mess(w < 150, w - padX).height + padY + fussH + 2)));
    m.remove();
    if (w === n.w && h === n.h) return;
    n.w = w; n.h = h; speichern(true); zeichne();
  }

  function setAktiv(d) {
    if (aktiv && aktiv !== d) aktiv.classList.remove("aktiv");
    const alt = aktiv; aktiv = d;
    if (alt && alt !== d) { const na = Z.find(x => x.id === alt.dataset.id); if (na) aussehen(na, alt); }
    if (!d) return;
    d.classList.add("aktiv");
    { const nn = Z.find(x => x.id === d.dataset.id); if (nn) aussehen(nn, d); }
    const p = d.parentElement;
    if (p && p.lastElementChild !== d) { const f = d.contains(document.activeElement) ? document.activeElement : null; p.append(d); f?.focus({ preventScroll: true }); }
  }

  function aussehen(n, d) {
    d.style.setProperty("--c", FARBEN[n.c] || FARBEN[0]);
    d.style.setProperty("--r", (n.rot || 0) + "deg");
    if (!d.dataset.zieht) {
      const ed = d.classList.contains("aktiv") && !d.dataset.handGross; // beim Bearbeiten mindestens etwas größer
      const w = Math.max(ed ? EDIT_W : MIN_W, n.w), h = Math.max(ed ? EDIT_H : MIN_H, n.h);
      d.style.width = w + "px"; d.style.height = h + "px"; d.classList.toggle("klein", w < 150);
    }
    d.classList.toggle("zu", !!n.zu); d.classList.toggle("fest", !!n.fest);
    const pin = $(".zt-pin", d); pin.classList.toggle("an", !!n.fest); pin.dataset.ztTip = TIP_PIN[n.fest ? 1 : 0]; pin.setAttribute("aria-label", n.fest ? "Lösen" : "Am Bildschirm anheften");
    $$(".zt-farbe", d).forEach(b => b.classList.toggle("an", +b.dataset.f === (n.c || 0)));
    const fuss = $(".zt-fuss", d); fuss.textContent = n.a.k === "fmt" || n.a.k === "zk" ? typName(n.a.typ) + " · alle Blätter" : "";
    const ta = $(".zt-text", d); if (document.activeElement !== ta && ta.value !== (n.t || "")) ta.value = n.t || "";
    if (d.dataset.ansicht !== (n.t || "")) { $(".zt-ansicht", d).innerHTML = ansichtHtml(n.t, true); d.dataset.ansicht = n.t || ""; }
  }

  const clipCache = new WeakMap();
  function clipVorfahren(el) {
    let l = clipCache.get(el); if (l) return l;
    l = []; let p = el.parentElement;
    while (p && p !== document.body && p !== document.documentElement) { const s = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(s.overflowX + s.overflowY)) l.push({ c: p, sy: /(auto|scroll)/.test(s.overflowY), sx: /(auto|scroll)/.test(s.overflowX) }); p = p.parentElement; }
    clipCache.set(el, l); return l;
  }

  /* feste Leisten oben/unten (Kopfzeile, Themenkopf …): Inhalt scrollt darunter durch – Zettel am Inhalt auch */
  let leistenL = [], leistenMut = -1, leistenT = 0;
  function deckKanten() {
    const jetzt = performance.now();
    if (leistenMut !== mut && jetzt - leistenT > 300) {
      leistenMut = mut; leistenT = jetzt;
      const W = document.documentElement.clientWidth;
      leistenL = $$("body > *, header, nav, #kopf, #topbar, [id$='Kopf'], [class*='kopf'], [class*='leiste'], [class*='bar']").filter(e => {
        if (inEbene(e) || e.closest(OBEN)) return false;
        const st = getComputedStyle(e); if (st.position !== "sticky" && st.position !== "fixed") return false;
        const r = e.getBoundingClientRect(); return r.width > W * .6 && r.height > 0 && r.height < window.innerHeight * .4;
      });
    }
    const H = window.innerHeight, rs = leistenL.filter(e => e.isConnected).map(e => [e, e.getBoundingClientRect()]).filter(([, r]) => r.height > 0);
    let o = 0, u = H; const da = [];
    for (const [e, r] of [...rs].sort((a, b) => a[1].top - b[1].top)) if (r.top <= o + 2 && r.bottom > o) { o = r.bottom; da.push(e); }
    for (const [e, r] of [...rs].sort((a, b) => b[1].bottom - a[1].bottom)) if (r.bottom >= u - 2 && r.top < u && r.top > H / 2) { u = r.top; da.push(e); }
    return { o, u, da };
  }

  function zeichne() {
    if (document.body.classList.contains("zt-aus")) { doms.forEach(d => d.hidden = true); return; }
    if (!Z.length && !doms.size) return;
    /* Arbeitsblatt: während ein Baustein gezogen wird, nicht nachziehen (das Blatt wird gerade bei jeder Bewegung neu gebaut);
       nach dem Loslassen wird das Blatt neu gezeichnet und die Zettel ziehen nach */
    if (document.body.classList.contains("ab-zieht") || document.body.classList.contains("ab-zieht-breite")) { bald(120); return; }
    const deckel = $$(DECKEL), gesehen = new Set();
    let zuBlinken = null;
    const W = document.documentElement.clientWidth, H = window.innerHeight, kanten = deckKanten();
    for (const n of Z) {
      const treffer = finde(n), p = n.fest || n.a;
      if (treffer.length && n.weg !== treffer[0].weg) { n.weg = treffer[0].weg; speichern(); }
      treffer.forEach(({ el, rect, fx, fy }, i) => {
        const key = n.id + "#" + i; gesehen.add(key);
        let d = doms.get(key); if (!d) { d = baueDom(n, key); doms.set(key, d); }
        const oben = !!n.fest || !!el.closest(OBEN), ziel = oben ? ebeneOben : ebene;
        if (d.parentElement !== ziel) { const f = d.contains(document.activeElement) ? document.activeElement : null; ziel.append(d); f?.focus({ preventScroll: true }); }
        aussehen(n, d);
        const r = rect ? rect() : el.getBoundingClientRect();
        let zeigen = r.width > 0 || r.height > 0;
        const x = r.left + (fx ?? p.fx) * r.width, y = r.top + (fy ?? p.fy) * r.height;
        if (zeigen && !n.fest && deckel.length && !deckel.some(o => o.contains(el))) zeigen = false;
        /* sichtbar, solange die Stelle am Kasten sichtbar ist, an der er klebt (nicht der Zettel selbst – der darf über kleine Kästen hinausragen) */
        const ax = Math.min(Math.max(x, r.left), r.left + r.width), ay = Math.min(Math.max(y, r.top), r.top + r.height);
        const cl = n.fest ? [] : clipVorfahren(el);
        const unter = !n.fest && !el.closest(OBEN) && !kanten.da.some(b => b.contains(el)); // liegt unter Kopfzeile & Co., wenn er dorthin scrollt
        if (zeigen && unter && (ay < kanten.o - 2 || ay > kanten.u + 2)) zeigen = false;
        if (zeigen) for (const { c } of cl) { const q = c.getBoundingClientRect(); if (ax < q.left - 2 || ax > q.right + 2 || ay < q.top - 2 || ay > q.bottom + 2) { zeigen = false; break; } }
        if (d.dataset.zieht) zeigen = true;
        d.hidden = !zeigen;
        if (zeigen && !d.dataset.zieht) {
          const w = n.zu ? 18 : d.offsetWidth || n.w, h = n.zu ? 18 : d.offsetHeight || n.h;
          const xx = Math.max(2, Math.min(x, W - w - 4)), yy = n.fest ? Math.max(n.zu ? 2 : 20, Math.min(y, H - h - 4)) : y;
          d.style.transform = `translate(${Math.round(xx)}px,${Math.round(yy)}px)`;
          /* in scrollenden Bereichen (Arten-Browser, Seitenleisten, Editor) gleitet der Zettel mit dem Inhalt unter den Rand */
          let o = unter ? kanten.o : -1e9, u = unter ? kanten.u : 1e9, li = -1e9, re = 1e9;
          if (d !== aktiv) for (const { c, sy, sx } of cl) {
            const y_ = sy && c.scrollHeight > c.clientHeight + 1, x_ = sx && c.scrollWidth > c.clientWidth + 1; if (!y_ && !x_) continue;
            const q = c.getBoundingClientRect();
            if (y_) { o = Math.max(o, q.top + c.clientTop); u = Math.min(u, q.top + c.clientTop + c.clientHeight); }
            if (x_) { li = Math.max(li, q.left + c.clientLeft); re = Math.min(re, q.left + c.clientLeft + c.clientWidth); }
          }
          const it = Math.max(0, o - yy), ib = Math.max(0, yy + h - u), il = Math.max(0, li - xx), ir = Math.max(0, xx + w - re);
          const cp = it || ib || il || ir ? `inset(${Math.round(it)}px ${Math.round(ir)}px ${Math.round(ib)}px ${Math.round(il)}px)` : "";
          if (d.style.clipPath !== cp) d.style.clipPath = cp;
        } else if (d.dataset.zieht && d.style.clipPath) d.style.clipPath = "";
        if (zeigen && blink === n.id && !zuBlinken) zuBlinken = { d, el, fest: !!n.fest };
      });
    }
    for (const [k, d] of doms) if (!gesehen.has(k)) { if (d === aktiv) aktiv = null; d.remove(); doms.delete(k); }
    if (zuBlinken) {
      blink = null;
      if (!zuBlinken.fest) zuBlinken.el.scrollIntoView({ block: "center", behavior: "smooth" });
      zuBlinken.d.classList.remove("blink"); void zuBlinken.d.offsetWidth; zuBlinken.d.classList.add("blink");
      bald(900);
    }
  }

  /* zeichnen, wenn sich etwas bewegt – kurz nachlaufen lassen, damit Animationen mitkommen */
  let rafId = 0, bisT = 0;
  function bald(ms = 350) {
    bisT = Math.max(bisT, performance.now() + ms);
    if (rafId) return;
    const lauf = () => { zeichne(); rafId = performance.now() < bisT ? requestAnimationFrame(lauf) : 0; };
    rafId = requestAnimationFrame(lauf);
  }
  new MutationObserver(ms => { if (ms.every(m => inEbene(m.target))) return; mut++; bald(); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "style", "open"] });
  document.addEventListener("scroll", () => bald(120), { capture: true, passive: true });
  window.addEventListener("resize", () => { mut++; bald(); });
  window.addEventListener("hashchange", () => bald(1200));
  document.addEventListener("transitionend", () => bald(60), true);

  /* ---------- Anfassen: verschieben, Größe, Farbe ---------- */
  function druecken(e, n, d) {
    if (e.button !== 0) return;
    const ziel = e.target, cb = ziel.closest(".zt-cb");
    if (cb) { e.preventDefault(); e.stopPropagation(); abhaken(n, +cb.dataset.l); return; }
    const btn = ziel.closest("button:not(.zt-ohr)");
    if (btn) {
      e.preventDefault(); e.stopPropagation();
      if (btn.dataset.f != null) {
        n.c = +btn.dataset.f; speichern(true); zeichne(); $(".zt-text", d).focus();
      }
      else if (btn.dataset.a === "zu") { n.zu = true; speichern(true); d.classList.add("zu"); document.activeElement?.blur(); setAktiv(null); }
      else if (btn.dataset.a === "weg") loeschen(n);
      else if (btn.dataset.a === "pin") { tipAus(); anheften(n, d); }
      return;
    }
    const ta = $(".zt-text", d), g = ziel.dataset?.g;
    if (ziel === ta && document.activeElement === ta) {
      // beim Schreiben: Ziehen markiert Text, langes Gedrückthalten verschiebt den Zettel
      const x0 = e.clientX, y0 = e.clientY, id = e.pointerId;
      let lx = x0, ly = y0;
      const mv = ev => { lx = ev.clientX; ly = ev.clientY; if (Math.abs(lx - x0) + Math.abs(ly - y0) > 5) aus(); };
      const aus = () => { clearTimeout(tm); ta.removeEventListener("pointermove", mv); ta.removeEventListener("pointerup", aus); ta.removeEventListener("pointercancel", aus); };
      const tm = setTimeout(() => { aus(); const p = ta.selectionStart; ta.setSelectionRange(p, p); ziehen(n, d, lx, ly, id, null, null, true); }, 380);
      ta.addEventListener("pointermove", mv); ta.addEventListener("pointerup", aus); ta.addEventListener("pointercancel", aus);
      return;
    }
    e.preventDefault(); e.stopPropagation();
    const ohr = !!ziel.closest(".zt-ohr");
    ziehen(n, d, e.clientX, e.clientY, e.pointerId, g, () => {
      if (ohr) { n.zu = false; speichern(true); aussehen(n, d); }
      setAktiv(d); ta.focus({ preventScroll: true }); const l = ta.value.length; ta.setSelectionRange(l, l);
    });
  }

  /* Verschieben (ohne g) oder Größe ändern (g = Kante/Ecke); klick = Aufruf, wenn nicht bewegt */
  function ziehen(n, d, x0, y0, pid, g, klick, sofort) {
    const tm = d.style.transform.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px/), r0 = d.getBoundingClientRect();
    const start = { l: tm ? +tm[1] : r0.left, t: tm ? +tm[2] : r0.top, w: d.offsetWidth || n.w, h: d.offsetHeight || n.h };
    let bewegt = !!sofort, l = start.l, t = start.t, w = start.w, h = start.h, px = x0, py = y0, raf = 0;
    d.dataset.zieht = "1"; if (sofort) d.classList.add("zieht");
    if (g) d.dataset.g = g;
    try { d.setPointerCapture(pid); } catch { }
    const anwenden = () => {
      raf = 0;
      const dx = px - x0, dy = py - y0;
      if (!g) { l = start.l + dx; t = start.t + dy; }
      else {
        if (g.includes("e")) w = Math.max(MIN_W, start.w + dx);
        if (g.includes("s")) h = Math.max(MIN_H, start.h + dy);
        if (g.includes("w")) { w = Math.max(MIN_W, start.w - dx); l = start.l + start.w - w; }
        if (g.includes("n")) { h = Math.max(MIN_H, start.h - dy); t = start.t + start.h - h; }
        d.style.width = w + "px"; d.style.height = h + "px"; d.classList.toggle("klein", w < 150);
      }
      d.style.transform = `translate(${l}px,${t}px)`;
    };
    const mv = ev => {
      px = ev.clientX; py = ev.clientY;
      if (!bewegt) { if (Math.abs(px - x0) + Math.abs(py - y0) < 4) return; bewegt = true; d.classList.add("zieht"); }
      if (!raf) raf = requestAnimationFrame(anwenden);
    };
    const up = () => {
      d.removeEventListener("pointermove", mv); d.removeEventListener("pointerup", up); d.removeEventListener("pointercancel", up);
      if (raf) { cancelAnimationFrame(raf); anwenden(); }
      delete d.dataset.zieht; delete d.dataset.g; d.classList.remove("zieht");
      if (!bewegt) { klick?.(); return; }
      if (g) { n.w = Math.round(w); n.h = Math.round(h); d.dataset.handGross = "1"; if (/[ew]/.test(g)) n.wFest = true; }
      if (!g && n.fest) { const W = document.documentElement.clientWidth || 1, H = window.innerHeight || 1; n.fest.fx = l / W; n.fest.fy = t / H; }
      else if (!g) {
        const neu = ankerBei(l + 2, t + 2);
        if (neu) { lage(neu.a, neu.ziel, l, t); n.a = neu.a; n.wo = woVon(neu.a, neu.ziel); n.h_ = sprung(neu.a); n.weg = false; }
      } else {
        const tr = finde(n)[+d.dataset.key.split("#")[1]];
        if (tr) {
          const r = tr.rect ? tr.rect() : tr.el.getBoundingClientRect(), p = n.fest || n.a, fx = (l - r.left) / (r.width || 1), fy = (t - r.top) / (r.height || 1);
          if (tr.lv) { n.a.zp[tr.lv - 1][1] = fx; n.a.zp[tr.lv - 1][2] = fy; } else if (!n.fest && n.a.k === "zk") lage(n.a, tr.el, l, t); else { p.fx = fx; p.fy = fy; }
        }
      }
      speichern(true); zeichne();
    };
    d.addEventListener("pointermove", mv); d.addEventListener("pointerup", up); d.addEventListener("pointercancel", up);
  }

  /* Reißzwecke: am Bildschirm anheften bzw. lösen (dann klebt er am Inhalt, der gerade darunter liegt) */
  function anheften(n, d) {
    const tm = d.style.transform.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px/), r0 = d.getBoundingClientRect();
    const l = tm ? +tm[1] : r0.left, t = tm ? +tm[2] : r0.top;
    const W = document.documentElement.clientWidth || 1, H = window.innerHeight || 1;
    if (!n.fest) n.fest = { fx: l / W, fy: t / H };
    else {
      delete n.fest;
      const neu = ankerBei(l + 2, t + 2);
      if (neu) { lage(neu.a, neu.ziel, l, t); n.a = neu.a; n.wo = woVon(neu.a, neu.ziel); n.h_ = sprung(neu.a); n.weg = false; }
    }
    zeichne();
    /* Sicherheitsnetz: ist der Zettel nach dem Lösen nirgends sichtbar, klebt er am Seitenbereich genau an dieser Stelle */
    if (!n.fest && ![...doms.values()].some(x => x.dataset.id === n.id && !x.hidden)) {
      const base = $("#haupt, #main, #ansicht, main[id]") || document.body, r = base.getBoundingClientRect();
      n.a = { k: "el", r: rk(), base: base.id ? "#" + CSS.escape(base.id) : "body", p: [], tx: null, tag: base.tagName.toLowerCase(), fx: (l - r.left) / (r.width || 1), fy: (t - r.top) / (r.height || 1) };
      n.wo = woVon(n.a, base); n.h_ = sprung(n.a); n.weg = false; zeichne();
    }
    speichern(true); seiteNeu();
    const dd = [...doms.values()].find(x => x.dataset.id === n.id && !x.hidden);
    if (dd) { dd.classList.remove("geheftet"); void dd.offsetWidth; if (n.fest) dd.classList.add("geheftet"); }
  }

  /* kleiner Hinweis über den Knöpfen der Leiste (die Leiste schneidet ::after ab) */
  const tip = document.createElement("div"); tip.className = "zt-tip"; tip.hidden = true; ebeneOben.append(tip);
  let tipT = 0;
  const tipAus = () => { clearTimeout(tipT); tip.hidden = true; };
  for (const eb of [ebene, ebeneOben]) {
    eb.addEventListener("pointerover", e => {
      const b = e.target.closest?.("[data-zt-tip]"); if (!b || e.pointerType !== "mouse") return;
      clearTimeout(tipT);
      tipT = setTimeout(() => {
        if (!b.isConnected || !b.matches(":hover")) return;
        tip.textContent = b.dataset.ztTip; tip.hidden = false;
        const r = b.getBoundingClientRect(), w = tip.offsetWidth, W = document.documentElement.clientWidth;
        const x = Math.max(4, Math.min(r.left + r.width / 2 - w / 2, W - w - 4)), y = r.top - tip.offsetHeight - 5;
        tip.style.transform = `translate(${Math.round(x)}px,${Math.round(y < 4 ? r.bottom + 5 : y)}px)`;
      }, 350);
    });
    eb.addEventListener("pointerout", e => { if (e.target.closest?.("[data-zt-tip]")) tipAus(); });
    eb.addEventListener("pointerdown", tipAus, true);
  }

  /* Zettel im Menü/in der Kopfzeile sind überall sichtbar – der Sprung führt zur Seite, auf der sie angeklebt wurden */
  const sprung = a => a.k === "fmt" || a.k === "zk" || a.r === "ab" ? "#/arbeitsblatt" : a.r.startsWith("ab:") ? "#/arbeitsblatt/" + a.r.slice(3) : a.r === "*" ? (a.seite && a.seite !== "*" ? sprung({ ...a, r: a.seite }) : "#/") : a.r === "#" ? "#/" : a.r;

  function neu(x, y) {
    const t = ankerBei(x, y); if (!t) return;
    if (document.body.classList.contains("zt-aus")) ausblenden(false);
    const klein = t.klein;
    const n = { id: uid(), t: "", c: 0, w: klein ? 124 : 180, h: klein ? 74 : 108, rot: +(Math.random() * 3 - 1.5).toFixed(1), a: t.a, wo: woVon(t.a, t.ziel), h_: sprung(t.a), at: Date.now() };
    const W = document.documentElement.clientWidth, H = window.innerHeight;
    const nx = Math.min(x, W - n.w - 6), ny = Math.min(y, H - n.h - 6);
    if (nx !== x || ny !== y) lage(n.a, t.ziel, nx, Math.max(24, ny));
    Z.push(n); speichern(true); zeichne();
    let best = null, bd = Infinity;
    doms.forEach(d => { if (d.dataset.id !== n.id || d.hidden) return; const r = d.getBoundingClientRect(), dd = Math.hypot(r.left - x, r.top - y); if (dd < bd) { bd = dd; best = d; } });
    if (best) { setAktiv(best); $(".zt-text", best).focus({ preventScroll: true }); }
  }

  let toastT = 0;
  function loeschen(n) {
    const i = Z.indexOf(n); if (i < 0) return;
    Z.splice(i, 1); speichern(true); zeichne();
    if (!(n.t || "").trim()) return;
    const korb = window.Papierkorb?.hinein("zettel", Papierkorb.klar(n.t).slice(0, 80), { e: n });
    $(".zt-toast")?.remove(); clearTimeout(toastT);
    const t = document.createElement("div"); t.className = "zt-toast";
    t.innerHTML = `Zettel gelöscht <button>Rückgängig</button>`;
    $("button", t).onclick = () => { Z.splice(Math.min(i, Z.length), 0, n); speichern(true); zeichne(); t.remove(); seiteNeu(); window.Papierkorb?.vergessen(korb); };
    document.body.append(t); toastT = setTimeout(() => t.remove(), 6000);
    seiteNeu();
  }

  function ausblenden(an) {
    document.body.classList.toggle("zt-aus", an); lsSet(LS_AUS, an); zeichne(); zaehler(); seiteNeu();
  }

  /* ---------- Ankleben: „n“ oder Knopf ---------- */
  let maus = null;
  window.addEventListener("pointermove", e => { if (e.pointerType === "mouse") maus = { x: e.clientX, y: e.clientY }; }, { passive: true });
  document.addEventListener("mouseleave", () => maus = null);
  const geist = document.createElement("div"); geist.className = "zt-geist"; geist.hidden = true; document.body.append(geist);

  function setzenAn() {
    setzenModus = true; document.body.classList.add("zt-setzen");
    if (maus) { geist.hidden = false; geist.style.transform = `translate(${maus.x}px,${maus.y}px)`; }
  }
  function setzenAus() { setzenModus = false; document.body.classList.remove("zt-setzen"); geist.hidden = true; }
  window.addEventListener("pointermove", e => { if (setzenModus) { geist.hidden = false; geist.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; } }, { passive: true });
  window.addEventListener("pointerdown", e => {
    if (!setzenModus || inEbene(e.target)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const x = e.clientX, y = e.clientY; setzenAus();
    const schluck = ev => { ev.preventDefault(); ev.stopImmediatePropagation(); };
    window.addEventListener("click", schluck, { capture: true, once: true });
    setTimeout(() => window.removeEventListener("click", schluck, true), 400);
    neu(x, y);
  }, true);

  const tippt = t => t && (t.matches?.("input, textarea, select") || t.isContentEditable);
  window.addEventListener("keydown", e => {
    if (inEbene(e.target)) {
      e.stopImmediatePropagation(); // Editor-Kürzel (Entf, Strg+Z …) nicht auslösen
      if (e.key === "Escape") { e.preventDefault(); e.target.blur(); setAktiv(null); }
      if ((e.key === "Enter" || e.key === "Tab") && e.target.matches?.(".zt-text")) {
        const n = Z.find(x => x.id === e.target.closest(".zt")?.dataset.id);
        if (n && listenTaste(e, e.target, n)) e.preventDefault();
      }
      return;
    }
    if (setzenModus && e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); setzenAus(); return; }
    if (document.body.classList.contains("nur-tafel")) return; // geteiltes Tafeltool: keine Zettel
    if ((e.key !== "n" && e.key !== "N") || e.ctrlKey || e.metaKey || e.altKey || tippt(e.target) || e.repeat) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.shiftKey) { ausblenden(!document.body.classList.contains("zt-aus")); return; }
    if (maus && elementBei(maus.x, maus.y)) neu(maus.x, maus.y); else setzenAn();
  }, true);
  for (const ev of ["paste", "copy", "cut"]) window.addEventListener(ev, e => { if (inEbene(e.target)) e.stopImmediatePropagation(); }, true);
  document.addEventListener("click", e => {
    const k = e.target.closest?.("[data-zettel-neu]"); if (!k) return;
    e.preventDefault(); e.stopPropagation(); setTimeout(setzenAn);
  });

  /* ---------- Zähler ---------- */
  function zaehler() {
    const n = Z.length;
    $$("[data-zettel-zahl]").forEach(z => z.textContent = n || "");
    $$("[data-zettel-neu]").forEach(k => k.classList.toggle("zt-aus-an", document.body.classList.contains("zt-aus")));
  }

  /* ---------- Sammlung ---------- */
  let seiteEl = null, filter = { q: "", c: null }, zu = new Set();
  function seite(el) {
    seiteEl = el;
    el.innerHTML = `<div class="seite zt-seite"><div class="zt-kopf"><h2>Zettel</h2>
      <label class="zt-such"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" placeholder="In allen Zetteln suchen …" value="${esc(filter.q)}"></label>
      <div class="zt-filter">${FARBEN.map((f, i) => `<button data-c="${i}" style="background:${f}" data-tip="${FARB_NAME[i]}" aria-label="Nur ${FARB_NAME[i]}"></button>`).join("")}</div>
      <div class="zt-werkz"><button data-w="sichern" data-tip="Als Datei sichern" aria-label="Als Datei sichern"><svg viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg></button><button data-w="laden" data-tip="Datei laden" aria-label="Datei laden"><svg viewBox="0 0 24 24"><path d="M12 16V5M7 9l5-5 5 5M5 20h14"/></svg></button><button data-w="aus" data-tip="" aria-label="Alle Zettel ein- oder ausblenden"></button></div></div>
      <div class="zt-gruppen"></div><input type="file" accept="application/json,.json" hidden></div>`;
    const inp = $(".zt-such input", el);
    inp.oninput = () => { filter.q = inp.value; liste(); };
    $(".zt-filter", el).onclick = e => { const b = e.target.closest("[data-c]"); if (!b) return; filter.c = filter.c === +b.dataset.c ? null : +b.dataset.c; liste(); };
    $(".zt-werkz", el).onclick = e => {
      const w = e.target.closest("[data-w]")?.dataset.w;
      if (w === "sichern") { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ zettel: Z }, null, 1)], { type: "application/json" })); a.download = "Zettel.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
      if (w === "laden") $("input[type=file]", el).click();
      if (w === "aus") ausblenden(!document.body.classList.contains("zt-aus"));
    };
    $("input[type=file]", el).onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { const j = JSON.parse(await f.text()); const neu = (j.zettel || j || []).filter(n => n && typeof n.a === "object" && n.a).map(n => pruefe_({ ...n, id: uid() })); Z.push(...neu); speichern(true); zeichne(); liste(); } catch { }
      e.target.value = "";
    };
    $(".zt-gruppen", el).onclick = e => {
      const k = e.target.closest(".zt-gk"); if (k) { const g = k.dataset.g; zu.has(g) ? zu.delete(g) : zu.add(g); liste(); return; }
      const w = e.target.closest("[data-weg]"); if (w) { const n = Z.find(x => x.id === w.dataset.weg); if (n) loeschen(n); liste(); return; }
      const c = e.target.closest(".zt-karte"); if (c) springe(Z.find(x => x.id === c.dataset.id));
    };
    liste();
  }
  function seiteNeu() { if (seiteEl?.isConnected && $(".zt-seite", seiteEl)) liste(); }
  function liste() {
    const el = seiteEl; if (!el?.isConnected) return;
    const aus = document.body.classList.contains("zt-aus");
    const ab = $('[data-w="aus"]', el);
    ab.dataset.tip = aus ? "Zettel einblenden" : "Zettel ausblenden"; ab.classList.toggle("an", aus);
    ab.innerHTML = aus ? '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6A17 17 0 0 0 2 12s4 7 10 7a9.7 9.7 0 0 0 4.4-1"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    $$(".zt-filter button", el).forEach(b => b.classList.toggle("an", filter.c === +b.dataset.c));
    const q = filter.q.trim().toLowerCase();
    const ns = Z.filter(n => (filter.c == null || (n.c || 0) === filter.c) && (!q || [n.t, n.wo?.g, n.wo?.d].join(" ").toLowerCase().includes(q)));
    const gr = new Map();
    const FEST_G = "Am Bildschirm angeheftet";
    if (ns.some(n => n.fest)) gr.set(FEST_G, []);
    [...ns].sort((a, b) => (b.at || 0) - (a.at || 0)).forEach(n => { const g = n.fest ? FEST_G : n.wo?.g || "Sonstiges"; if (!gr.has(g)) gr.set(g, []); gr.get(g).push(n); });
    $(".zt-gruppen", el).innerHTML = !Z.length ? `<div class="leer">Noch keine Zettel. ${matchMedia("(hover: none)").matches ? "Über das Menü (Notizen › Anheften-Symbol)" : "Mit <kbd>n</kbd>"} klebst du überall einen an.</div>`
      : !ns.length ? `<div class="leer">Nichts gefunden.</div>`
        : [...gr].map(([g, l]) => `<section class="zt-gruppe ${zu.has(g) ? "zu" : ""}"><button class="zt-gk" data-g="${esc(g)}"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>${esc(g)}<span>${l.length}</span></button>
          <div class="zt-raster">${l.map(n => `<div class="zt-karte" data-id="${esc(n.id)}" role="link" tabindex="0"><div class="zt-kb" style="--c:${FARBEN[n.c || 0]};--r:${+n.rot || 0}deg">${(n.t || "").trim() ? ansichtHtml(n.t, false) : "<i>leer</i>"}<button class="zt-kweg" data-weg="${esc(n.id)}" aria-label="Löschen"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></button></div>
            <div class="zt-herk">${n.fest ? "in allen Fächern sichtbar" : (n.weg ? '<b>Stelle nicht mehr gefunden · </b>' : "") + esc(n.wo?.d || "")}</div></div>`).join("")}</div></section>`).join("");
  }
  function springe(n) {
    if (!n) return;
    if (document.body.classList.contains("zt-aus")) ausblenden(false);
    blink = n.id;
    ovZu();
    if (n.fest) { bald(1500); return; }
    if (n.a?.k === "pdf" && window.PdfLeser && (n.a.pdf?.url || n.a.pdf?.sch)) { window.PdfLeser.oeffneZettel(n.a); bald(1500); return; }
    const h = n.h_ || "#/";
    if (location.hash === h || (h === "#/" && !location.hash)) bald(1500); else location.hash = h;
    /* klebt der Zettel in einem Menü, das Menü öffnen – sonst wäre er auf der Seite nicht zu sehen */
    const mn = n.a?.r === "*" ? MENUES[n.a.mn ?? MENUES.findIndex(([box]) => { try { return $(n.a.base)?.closest(box); } catch { return false; } })] : null;
    if (mn) setTimeout(() => { const box = $(mn[0]); if (!box || box.hidden) $(mn[1])?.click(); bald(1500); }, 450);
    setTimeout(() => { if (blink === n.id) blink = null; }, 6000);
  }

  /* Sammlung als Overlay (Mathe, Englisch – die Grundschule hat eine eigene Seite) */
  let ov = null;
  function ovZu() { if (!ov) return; ov.remove(); ov = null; seiteEl = null; bald(); }
  function sammlung() {
    if (ov) { ovZu(); return; }
    ov = document.createElement("div"); ov.className = "zt-ov";
    ov.innerHTML = `<div class="zt-ov-box"><button class="zt-ov-zu" aria-label="Schließen"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="zt-ov-in"></div></div>`;
    ov.addEventListener("mousedown", e => { if (e.target === ov) ovZu(); });
    $(".zt-ov-zu", ov).onclick = ovZu;
    document.body.append(ov);
    seite($(".zt-ov-in", ov));
  }
  window.addEventListener("keydown", e => { if (ov && e.key === "Escape" && !inEbene(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); ovZu(); } }, true);
  window.addEventListener("hashchange", ovZu);
  document.addEventListener("click", e => { if (e.target.closest?.("[data-zettel-liste]")) { e.preventDefault(); setTimeout(sammlung); } });

  /* für die Portal-Suche: Text, Herkunft, Farbe */
  const suchListe = () => Z.filter(n => (n.t || "").trim()).map(n => ({ id: n.id, text: ansichtHtml(n.t, false).replace(/<(br|\/div|\/li|\/p)[^>]*>/g, " "), farbe: FARBEN[n.c || 0], wo: n.fest ? "Am Bildschirm angeheftet" : [n.wo?.g, n.wo?.d].filter(Boolean).join(" · ") }));
  /* für das Startseiten-Widget (grundschule/js/start.js): Liste, Ansicht, Abhaken, Hinspringen; Änderungen melden „zettel-neu“ */
  window.Zettel = { suchListe, seite, sammlung, zaehler, neu, start: setzenAn, anzahl: () => Z.length,
    alle: () => Z.slice(), farbe: n => FARBEN[n.c || 0], ansicht: n => ansichtHtml(n.t, true),
    abhaken: (id, i) => { const n = Z.find(x => x.id === id); if (n) abhaken(n, i); }, springe: id => springe(Z.find(x => x.id === id)), ICON: IC_ZETTEL, LISTE: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>' };
  zaehler(); bald(600);
})();
