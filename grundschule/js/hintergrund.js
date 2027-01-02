/* Hintergrund der Startseite: Verlauf, eigenes Foto oder ohne – darauf Widgets, Suche und Fächerleiste im Glas-Look.
   Hell und Dunkel haben je eigene Einstellungen: Hintergrund, Glas (Frost, Klar, Rauch), Unschärfe, Abdunkeln.
   Gespeichert in localStorage „gsp.hg“ (wird mit den anderen Geräten abgeglichen); ein eigenes Foto liegt nur auf
   dem Gerät (IndexedDB „gsp-hg“, verkleinert als WebP).
   Verläufe sind reine CSS-Verläufe (Grund oben/unten + bis zu 6 weiche Farbflecken) – scharf auf jedem Bildschirm.
   Die Voreinstellungen (VOR) sind im Verlauf-Werkzeug Ausgangspunkt für eigene Verläufe.
   Schriftfarbe auf dem Hintergrund (Datum, Kopfzeile) und bei „Klar“ auch im Glas richtet sich nach der Helligkeit
   des Hintergrunds (body.hg-ton-hell/-dunkel). Stile: css/hintergrund.css */
window.GSHg = (() => {
  "use strict";
  const LS = "gsp.hg", MAXF = 6;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
  const IC = {
    weg: ic("M6 6l12 12M18 6L6 18"), zurueck: ic("M15 6l-6 6 6 6"), stift: ic("M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"),
    plus: ic("M12 5v14M5 12h14"), wuerfel: ic('<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/>'),
    foto: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 8"/>'),
    sonne: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
    mond: ic("M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"), loeschen: ic("M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13"),
    ohne: ic("M5 19L19 5"),
  };

  /* ---------- Voreinstellungen: Grund [oben, unten], Flecken [x %, y %, Größe %, Farbe, Deckkraft] ---------- */
  const VOR = [
    { id: "abendrot", name: "Abendrot", b: ["#c77fb8", "#c77fb8"], f: [[8, 12, 62, "#ffb08a", 1], [92, 8, 58, "#b78cf0", 1], [75, 96, 66, "#e0609c", 1], [8, 96, 62, "#6b5bd6", 1]] },
    { id: "lagune", name: "Lagune", b: ["#2f86b8", "#2f86b8"], f: [[10, 10, 62, "#7fe0d4", 1], [90, 15, 58, "#4aa8e8", 1], [70, 100, 66, "#1f4fa8", 1], [0, 100, 62, "#168a8a", 1]] },
    { id: "wald", name: "Wald", b: ["#4e9468", "#4e9468"], f: [[12, 8, 62, "#c6e08a", 1], [92, 12, 58, "#5fb38a", 1], [80, 100, 66, "#1d5c4a", 1], [5, 100, 62, "#3f7d3a", 1]] },
    { id: "polar", name: "Polarlicht", b: ["#151a3d", "#0c0f26"], f: [[20, 18, 56, "#46dcaa", .75], [80, 25, 60, "#965af0", .75], [60, 95, 64, "#2846be", .8]] },
    { id: "pfirsich", name: "Pfirsich", b: ["#fbe3d4", "#f6d6e2"], f: [[10, 8, 60, "#ffd2b0", 1], [90, 12, 56, "#f7c6dc", 1], [80, 98, 62, "#e9c8f3", 1], [6, 96, 58, "#ffe7bf", 1]] },
    { id: "nebel", name: "Nebel", b: ["#dfe6ee", "#e8e6f0"], f: [[12, 10, 60, "#c9d8ea", 1], [88, 18, 56, "#e4dcf2", 1], [70, 100, 62, "#cfe3e6", 1], [4, 92, 56, "#eef0f5", 1]] },
    { id: "salbei", name: "Salbei", b: ["#e4ecd9", "#eae7d6"], f: [[10, 10, 60, "#cfe3c0", 1], [90, 10, 56, "#f2ecc9", 1], [78, 100, 62, "#bcd8c6", 1], [4, 96, 58, "#e6efd3", 1]] },
    { id: "nacht", name: "Nacht", b: ["#1d1730", "#121222"], f: [[14, 14, 56, "#4a2f6e", .9], [88, 20, 54, "#24366e", .9], [70, 100, 62, "#5a2650", .85], [6, 96, 54, "#1d3a55", .8]] },
  ];
  /* Standard: der schlichte helle bzw. dunkle Hintergrund (Moritz, 2.1.2027). Landschaft, Verläufe und Foto schaltet man selbst ein. bg: "nichts" = schlicht, "ohne" = Landschaft.
     SZ_HG: andere Voreinstellung für Tests und Werkzeuge. Dieselbe Voreinstellung steht in js/start-vorab.js */
  const BG = window.SZ_HG || "nichts";
  const STD = { hell: { bg: BG, glas: "frost", blur: 1, dunkler: 0 }, dunkel: { bg: BG, glas: "frost", blur: 1, dunkler: 0 } };
  const GLAESER = [["frost", "Frost"], ["klar", "Klar"], ["rauch", "Rauch"]];

  /* ---------- Speicher ---------- */
  let D;
  const laden = () => { let x = {}; try { x = JSON.parse(localStorage.getItem(LS)) || {}; } catch { }
    D = { hell: { ...STD.hell, ...x.hell }, dunkel: { ...STD.dunkel, ...x.dunkel }, eigene: Array.isArray(x.eigene) ? x.eigene : [] }; };
  const speichern = () => { try { localStorage.setItem(LS, JSON.stringify(D)); } catch { } };
  laden();
  const modus = () => (window.GSD?.istDunkel() ? "dunkel" : "hell");
  const E = () => D[modus()];
  const verlauf = id => VOR.find(v => v.id === id) || D.eigene.find(v => v.id === id) || null;

  /* ---------- Foto (nur auf diesem Gerät) ---------- */
  const DB = () => new Promise((ok, nein) => { const r = indexedDB.open("gsp-hg", 1); r.onupgradeneeded = () => r.result.createObjectStore("b"); r.onsuccess = () => ok(r.result); r.onerror = () => nein(r.error); });
  const dbTun = async (art, ...a) => { const db = await DB(); return new Promise((ok, nein) => { const t = db.transaction("b", art === "get" ? "readonly" : "readwrite"), q = t.objectStore("b")[art](...a); q.onsuccess = () => ok(q.result); q.onerror = () => nein(q.error); }); };
  let foto = null; /* { url, ton } */
  const fotoLaden = async () => { try { const b = await dbTun("get", "foto"); if (foto?.url) URL.revokeObjectURL(foto.url); foto = b ? { url: URL.createObjectURL(b), ton: null } : null; } catch { foto = null; } };
  async function fotoSetzen(datei) {
    const bild = await createImageBitmap(datei).catch(() => null); if (!bild) return false;
    const m = Math.min(1, 2560 / Math.max(bild.width, bild.height)), c = document.createElement("canvas");
    c.width = Math.round(bild.width * m); c.height = Math.round(bild.height * m);
    c.getContext("2d").drawImage(bild, 0, 0, c.width, c.height);
    const blob = await new Promise(ok => c.toBlob(ok, "image/webp", .86)) || await new Promise(ok => c.toBlob(ok, "image/jpeg", .88));
    await dbTun("put", blob, "foto"); await fotoLaden(); return true;
  }
  async function fotoWeg() { try { await dbTun("delete", "foto"); } catch { } if (foto?.url) URL.revokeObjectURL(foto.url); foto = null;
    for (const m of ["hell", "dunkel"]) if (D[m].bg === "foto") D[m].bg = STD[m].bg; speichern(); }

  /* ---------- Verlauf → CSS ---------- */
  const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const css = v => [...v.f.map(([x, y, r, c, a]) => `radial-gradient(${r}% ${Math.round(r * 1.12)}% at ${x}% ${y}%,${rgba(c, a)} 0%,${rgba(c, 0)} 62%)`), `linear-gradient(180deg,${v.b[0]},${v.b[1]})`].join(",");
  /* Helligkeit (0–1) oben (Datum, Kopfzeile) und insgesamt – Verlauf im Kleinen nachgezeichnet bzw. Foto verkleinert */
  function helligkeit(zeichne, bild) {
    const c = document.createElement("canvas"); c.width = 64; c.height = 40; const g = c.getContext("2d"); zeichne(g, 64, 40);
    const d = g.getImageData(0, 0, 64, 40).data, L = (i) => { const f = x => { x /= 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }; return .2126 * f(d[i]) + .7152 * f(d[i + 1]) + .0722 * f(d[i + 2]); };
    let o = 0, no = 0, a = 0; const rgb = [0, 0, 0];
    for (let y = 0; y < 40; y++) for (let x = 0; x < 64; x++) { const i = (y * 64 + x) * 4, l = L(i); a += l; if (y < 12) { o += l; no++; } if (y < 2) for (let c = 0; c < 3; c++) rgb[c] += d[i + c]; }
    return { klein: bild ? c.toDataURL("image/jpeg", .7) : "", oben: o / no, alle: a / 2560, rand: rgb.map(v => v / 128) }; /* rand: Farbe ganz oben (für die Statusleiste am Handy) */
  }
  const tonCache = new Map();
  function tonVerlauf(v) {
    const k = JSON.stringify([v.b, v.f]); if (tonCache.has(k)) return tonCache.get(k);
    const t = helligkeit((g, w, h) => {
      const lg = g.createLinearGradient(0, 0, 0, h); lg.addColorStop(0, v.b[0]); lg.addColorStop(1, v.b[1]); g.fillStyle = lg; g.fillRect(0, 0, w, h);
      for (const [x, y, r, c, a] of v.f) { g.save(); g.translate(x / 100 * w, y / 100 * h); g.scale(r / 100 * w, r * 1.12 / 100 * h);
        const rg = g.createRadialGradient(0, 0, 0, 0, 0, 1); rg.addColorStop(0, rgba(c, a)); rg.addColorStop(.62, rgba(c, 0)); g.fillStyle = rg; g.fillRect(-3, -3, 6, 6); g.restore(); }
    });
    tonCache.set(k, t); return t;
  }
  async function tonFoto() {
    if (!foto) return null; if (foto.ton) return foto.ton;
    const img = new Image(); img.src = foto.url; await img.decode().catch(() => { });
    foto.ton = helligkeit((g, w, h) => { const s = Math.max(w / img.naturalWidth, h / img.naturalHeight), iw = img.naturalWidth * s, ih = img.naturalHeight * s; g.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih); }, true);
    return foto.ton;
  }

  /* ---------- Anwenden (nur auf der Startseite) ---------- */
  let ebene = null, vorschau = null; /* vorschau: Verlauf, der gerade im Werkzeug bearbeitet wird */
  const KL = ["hg", "hg-frost", "hg-klar", "hg-rauch", "hg-ton-hell", "hg-ton-dunkel", "hg-glas-hell", "hg-glas-dunkel", "hg-oben-hell"];
  let lauf = 0;
  async function anwenden() {
    const b = document.body; if (!b) return;
    const nr = ++lauf, e = E(), start = b.classList.contains("startseite");
    let v = vorschau || (e.bg !== "ohne" && e.bg !== "foto" ? verlauf(e.bg) : null), ton = null, hinter = "";
    if (!vorschau && e.bg === "foto") { if (!foto) await fotoLaden(); if (nr !== lauf) return;
      if (foto) { ton = await tonFoto(); if (nr !== lauf) return; hinter = `center/cover no-repeat url("${foto.url}")`; }
      else v = verlauf(STD[modus()].bg); /* Foto liegt nur auf dem Gerät, auf dem es gewählt wurde */ }
    if (v) { ton = tonVerlauf(v); hinter = css(v); }
    const an = start && !!hinter;
    /* ohne Verlauf und Foto: die lebendige Landschaft (js/szene-start.js), außer sie ist ausgeschaltet oder „Ohne“ gewählt */
    if (start && !an && e.bg !== "nichts" && window.SzeneStart?.zeige()) { b.classList.remove("hg-klar", "hg-rauch"); b.style.removeProperty("--hg-blur"); b.style.removeProperty("--hg-dunkler"); if (ebene) ebene.style.background = ""; scrollPruefen(); return; }
    window.SzeneStart?.weg();
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!an) { b.classList.remove(...KL); b.style.removeProperty("--hg-blur"); b.style.removeProperty("--hg-dunkler"); if (ebene) ebene.style.background = "";
      if (meta) meta.content = window.GSD?.istDunkel() ? "#1b1d20" : "#faf8f4"; return; }
    ebene ||= document.getElementById("hgEbene"); if (!ebene) { ebene = document.createElement("div"); ebene.id = "hgEbene"; ebene.setAttribute("aria-hidden", "true"); b.prepend(ebene); }
    ebene.style.background = hinter;
    ebene.classList.toggle("foto", !v);
    ebene.style.setProperty("--hg-korn", v ? String((v.k ?? .35) * .2) : "0");
    const dk = Math.max(0, Math.min(.7, +e.dunkler || 0));
    /* durch Abdunkeln wird es dunkler: grob nachrechnen */
    const ob = ton.oben * (1 - dk) ** 2.2, al = ton.alle * (1 - dk) ** 2.2;
    const tonHell = al > .5, obenHell = ob > .5;
    /* Statusleiste (Handy, installierte App) in der Farbe des oberen Randes statt eines dunklen Streifens */
    if (meta && ton.rand) meta.content = "#" + ton.rand.map(c => Math.round(c * (1 - dk)).toString(16).padStart(2, "0")).join("");
    const glasHell = e.glas === "frost" || (e.glas === "klar" && tonHell);
    b.classList.remove(...KL);
    b.classList.add("hg", "hg-" + e.glas, tonHell ? "hg-ton-hell" : "hg-ton-dunkel", glasHell ? "hg-glas-hell" : "hg-glas-dunkel");
    if (obenHell) b.classList.add("hg-oben-hell");
    b.style.setProperty("--hg-blur", String(Number.isFinite(+e.blur) ? Math.max(0, Math.min(2, +e.blur)) : 1));
    b.style.setProperty("--hg-dunkler", String(dk));
    /* für das Laden beim nächsten Mal (js/start-vorab.js); vom Foto eine winzige, unscharfe Fassung */
    if (!vorschau) vorabMerken({ bg: e.bg, foto: !v, hinter: v ? hinter : ton.klein ? `center/cover no-repeat url("${ton.klein}")` : "", korn: v ? String((v.k ?? .35) * .2) : "0", klassen: KL.filter(k => b.classList.contains(k)), blur: b.style.getPropertyValue("--hg-blur"), dunkler: String(dk), rand: meta?.content });
    scrollPruefen();
  }
  let gemerkt = "";
  function vorabMerken(h) { const t = modus() + JSON.stringify(h); if (t === gemerkt) return; gemerkt = t; const alt = (() => { try { return JSON.parse(localStorage.getItem("lernplattform:vorab"))?.hg; } catch { return null; } })(); window.StartVorab?.merken({ hg: { ...alt, [modus()]: h } }); }
  const scrollPruefen = () => document.body?.classList.toggle("hg-scroll", scrollY > 6);
  addEventListener("scroll", scrollPruefen, { passive: true });
  /* Startseite betreten/verlassen: app.js setzt body.startseite */
  let warStart = null;
  const beobachten = () => {
    new MutationObserver(() => { if (window.StartVorab?.laeuft()) return; const s = document.body.classList.contains("startseite"); if (s !== warStart) { warStart = s; anwenden(); if (!s) zu(); } }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    if (window.StartVorab?.laeuft()) return;   // beim Laden steht der Hintergrund schon (js/start-vorab.js)
    warStart = document.body.classList.contains("startseite"); anwenden();
  };
  if (document.body) beobachten(); else document.addEventListener("DOMContentLoaded", beobachten);
  document.addEventListener("gs-darstellung", () => { anwenden(); if (panel) zeichnen(); });
  addEventListener("storage", e => { if (e.key === LS) { laden(); anwenden(); if (panel && !werk) zeichnen(); } });

  /* ---------- Einstellungsleiste ---------- */
  let panel = null, werk = null; /* werk: { v, quelle, wahl } beim Bearbeiten eines Verlaufs */
  function auf() {
    if (panel) return;
    if (location.hash && location.hash !== "#/" && location.hash !== "#") location.hash = "#/";
    panel = document.createElement("aside"); panel.className = "hg-panel"; panel.setAttribute("aria-label", "Hintergrund");
    document.body.append(panel); document.body.classList.add("hg-offen");
    zeichnen(); binden();
    if (!foto) fotoLaden().then(() => { if (foto && panel && !werk) zeichnen(); });
  }
  function zu() {
    if (!panel) return;
    panel.remove(); panel = null; werk = null; vorschau = null; document.body.classList.remove("hg-offen"); anwenden();
  }
  const landschaft = () => E().bg === "ohne" && !!window.SzeneStart?.landschaft();
  const kachel = (id, stil, name, extra = "") => `<button class="hg-ka ${E().bg === id ? "an" : ""}" data-bg="${id}" style="${stil}" aria-label="${esc(name)}" data-tip="${esc(name)}">${extra}</button>`;
  function zeichnen() {
    if (!panel) return;
    if (werk) return werkZeichnen();
    const e = E(), m = modus(), akt = e.bg === "foto" ? (foto ? `center/cover url('${foto.url}')` : "var(--flaeche)") : verlauf(e.bg) ? css(verlauf(e.bg)) : "var(--papier)";
    panel.innerHTML = `<div class="hg-kopf"><b>Hintergrund</b>
        <div class="hg-seg" role="group" aria-label="Modus"><button data-modus="hell" class="${m === "hell" ? "an" : ""}">${IC.sonne}Hell</button><button data-modus="dunkel" class="${m === "dunkel" ? "an" : ""}">${IC.mond}Dunkel</button></div>
        <button class="hg-x" data-zu aria-label="Schließen">${IC.weg}</button></div>
      <div class="hg-inhalt">
        <div class="hg-ab">Glas</div>
        <div class="hg-glaeser">${GLAESER.map(([g, n]) => `<button class="hg-gl ${e.glas === g ? "an" : ""}" data-glas="${g}"><span class="hg-gl-bild" style="background:${akt}"><i class="hg-muster-${g}"><b></b><b></b></i></span>${n}</button>`).join("")}</div>
        <div class="hg-ab">Hintergrund</div>
        <div class="hg-gitter">
          ${window.SzeneStart ? `<button class="hg-ka hg-land ${landschaft() ? "an" : ""}" data-bg="ohne" aria-label="Landschaft" data-tip="Landschaft"></button>` : ""}
          <button class="hg-ka ${!landschaft() && ["ohne", "nichts"].includes(e.bg) ? "an" : ""}" data-bg="nichts" aria-label="Ohne" data-tip="Ohne">${IC.ohne}</button>
          ${VOR.map(v => kachel(v.id, `background:${css(v)}`, v.name, `<i class="hg-st" data-werk="${v.id}" role="button" aria-label="Als Vorlage bearbeiten">${IC.stift}</i>`)).join("")}
          ${D.eigene.map((v, i) => kachel(v.id, `background:${css(v)}`, v.name || `Eigener Verlauf ${i + 1}`, `<i class="hg-st" data-werk="${v.id}" role="button" aria-label="Bearbeiten">${IC.stift}</i>`)).join("")}
          ${foto ? kachel("foto", `background:center/cover url('${foto.url}')`, "Eigenes Foto", `<i class="hg-st" data-fotoweg role="button" aria-label="Foto entfernen">${IC.weg}</i>`) : ""}
          <button class="hg-ka hg-neu" data-neu data-tip="Eigener Verlauf">${IC.plus}<small>Verlauf</small></button>
          <button class="hg-ka hg-neu" data-fotoauf data-tip="${foto ? "Anderes Foto" : "Eigenes Foto"}">${IC.foto}<small>Foto</small></button>
        </div>
        <div class="hg-regler ${e.bg === "ohne" || e.bg === "nichts" ? "aus" : ""}">
          <label><span>Unschärfe</span><input type="range" min="0" max="2" step=".05" value="${e.blur}" data-wert="blur"></label>
          <label><span>Abdunkeln</span><input type="range" min="0" max=".6" step=".02" value="${e.dunkler}" data-wert="dunkler"></label>
        </div>
      </div>
      <input type="file" accept="image/*" hidden data-datei>`;
  }
  function binden() {
    panel.addEventListener("click", async ev => {
      const t = ev.target;
      if (t.closest("[data-zu]")) return zu();
      if (werk) return werkKlick(ev);
      const mo = t.closest("[data-modus]"); if (mo) { if (mo.dataset.modus !== modus()) window.GSD?.setzeDunkel(mo.dataset.modus === "dunkel"); return; }
      const gl = t.closest("[data-glas]"); if (gl) { E().glas = gl.dataset.glas; speichern(); anwenden(); zeichnen(); return; }
      const st = t.closest("[data-werk]"); if (st) { ev.stopPropagation(); return werkAuf(st.dataset.werk); }
      if (t.closest("[data-fotoweg]")) { ev.stopPropagation(); await fotoWeg(); anwenden(); zeichnen(); return; }
      if (t.closest("[data-fotoauf]")) return $("[data-datei]", panel).click();
      if (t.closest("[data-neu]")) return werkAuf(null);
      const k = t.closest("[data-bg]"); if (k) { E().bg = k.dataset.bg; if (k.dataset.bg === "ohne") window.SzeneStart?.landschaftAn(); speichern(); anwenden(); zeichnen(); }
    });
    panel.addEventListener("input", ev => {
      const r = ev.target.closest("[data-wert]"); if (r) { E()[r.dataset.wert] = +r.value; speichern(); anwenden(); return; }
      if (werk) werkInput(ev);
    });
    panel.addEventListener("change", async ev => {
      const f = ev.target.closest("[data-datei]"); if (!f?.files?.[0]) return;
      const ok = await fotoSetzen(f.files[0]); f.value = "";
      if (ok) { E().bg = "foto"; speichern(); await anwenden(); zeichnen(); }
    });
  }
  /* Esc / Zurück schließt erst das Werkzeug, dann die Leiste */
  addEventListener("keydown", e => {
    if (e.key !== "Escape" || !panel) return;
    if (document.querySelector(".overlay:not([hidden])")) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (werk) { werk = null; vorschau = null; anwenden(); zeichnen(); } else zu();
  }, true);

  /* ---------- Verlauf-Werkzeug (wie der Theme-Picker im Zen Browser) ----------
     Farbkreis mit 1–3 Punkten: Winkel = Farbton, Abstand zur Mitte = Sättigung. Der Hauptpunkt (groß) führt, die anderen
     folgen einer Harmonie (Komplementär, Benachbart, Dreiklang, Geteilt) oder liegen frei. Helligkeit für alle Farben,
     Körnung als Drehknopf. Die Anordnung auf der Seite ergibt sich aus den Farben (vier Flecken in den Ecken + Grund).
     Gespeichert wird der fertige Verlauf (b, f, k) und dazu der Kreis (rad), damit er sich wieder bearbeiten lässt.
     Voreinstellungen öffnen unverändert; erst die erste Änderung rechnet den Verlauf aus dem Kreis neu. */
  const kopie = v => ({ b: [...v.b], f: v.f.map(x => [...x]), k: v.k ?? .35, ...(v.rad ? { rad: JSON.parse(JSON.stringify(v.rad)) } : {}) });
  const HARM = { 1: [["eins", "Einfarbig", []]], 2: [["komplementaer", "Komplementär", [180]], ["benachbart", "Benachbart", [310]], ["frei", "Frei", null]],
    3: [["benachbart", "Benachbart", [50, 310]], ["dreiklang", "Dreiklang", [120, 240]], ["geteilt", "Geteilt", [150, 210]], ["frei", "Frei", null]] };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const hsl = (h, s, l) => { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return "#" + [f(0), f(8), f(4)].map(x => Math.round(clamp(x, 0, 1) * 255).toString(16).padStart(2, "0")).join(""); };
  const zuHsl = c => { const r = parseInt(c.slice(1, 3), 16) / 255, g = parseInt(c.slice(3, 5), 16) / 255, b = parseInt(c.slice(5, 7), 16) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0; if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(h * 60 + 360) % 360, d ? d / (1 - Math.abs(2 * l - 1)) * 100 : 0, l * 100]; };
  const mische = (c1, c2, t = .5) => "#" + [1, 3, 5].map(i => Math.round(parseInt(c1.slice(i, i + 2), 16) * (1 - t) + parseInt(c2.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
  const dunkler = (c, x) => { const [h, s, l] = zuHsl(c); return hsl(h, s, clamp(l - x, 2, 98)); };
  /* Farbe eines Punktes: Sättigung aus dem Abstand, Helligkeit aus dem Regler */
  const farbe = (p, hell) => hsl(p.h, 18 + p.d * 64, clamp(14 + hell * 76 - p.d * 10, 4, 96));
  /* Kreis → Verlauf */
  function ausRad(rad) {
    const c = rad.p.map(p => farbe(p, rad.hell)), n = c.length, E4 = [[8, 10, 62], [92, 8, 58], [76, 98, 66], [8, 96, 62]];
    const h0 = rad.p[0], dreh = d => farbe({ h: (h0.h + d + 360) % 360, d: h0.d }, rad.hell);
    const ecken = n === 1 ? [dreh(-18), dreh(18), c[0], dunkler(dreh(32), 8)] : n === 2 ? [c[0], c[1], dunkler(c[0], 6), dunkler(c[1], 8)] : [c[1], c[2], c[0], dunkler(mische(c[0], c[2]), 6)];
    const mittel = c.reduce((m, x, i) => i ? mische(m, x, 1 / (i + 1)) : x, c[0]);
    return { b: [mittel, dunkler(mittel, 6)], f: E4.map(([x, y, r], i) => [x, y, r, ecken[i], 1]), k: rad.k ?? .35, rad: JSON.parse(JSON.stringify(rad)) };
  }
  /* Verlauf ohne Kreis (Voreinstellung, ältere eigene) → Kreis aus seinen Farben */
  function radVon(v) {
    if (v.rad) return JSON.parse(JSON.stringify(v.rad));
    const fl = [...v.f].sort((a, b) => zuHsl(b[3])[1] - zuHsl(a[3])[1]).slice(0, 3);
    const p = fl.map(x => { const [h, s] = zuHsl(x[3]); return { h: Math.round(h), d: clamp((s - 18) / 64, .08, 1) }; });
    const l = fl.reduce((m, x) => m + zuHsl(x[3])[2], 0) / fl.length, dm = p.reduce((m, x) => m + x.d, 0) / p.length;
    return { p, harm: p.length === 1 ? "eins" : "frei", hell: clamp((l - 14 + dm * 10) / 76, 0, 1), k: v.k ?? .35 };
  }
  /* Harmonie anwenden: Nebenpunkte folgen dem Hauptpunkt im selben Abstand */
  function harmonie(rad) {
    const e = (HARM[rad.p.length] || []).find(x => x[0] === rad.harm); if (!e || !e[2]) return;
    e[2].forEach((w, i) => { if (rad.p[i + 1]) { rad.p[i + 1].h = (rad.p[0].h + w) % 360; rad.p[i + 1].d = rad.p[0].d; } });
  }
  function werkAuf(id) {
    const q = id ? verlauf(id) : verlauf(E().bg) || VOR[0];
    werk = { v: kopie(q), quelle: id && D.eigene.some(x => x.id === id) ? id : null, vor: VOR.some(x => x.id === q.id) ? q.id : null, rad: radVon(q), seite: 0 };
    werk.seite = Math.max(0, Math.floor(VOR.findIndex(x => x.id === werk.vor) / 6));
    vorschau = werk.v; anwenden(); zeichnen();
  }
  const neuRechnen = () => { werk.v = ausRad(werk.rad); werk.vor = null; vorschau = werk.v; anwenden(); malen(); };
  const RK = 118; /* Radius des Farbkreises in px */
  const lage = p => [RK + Math.cos(p.h * Math.PI / 180) * p.d * RK, RK + Math.sin(p.h * Math.PI / 180) * p.d * RK];
  const harmName = () => (HARM[werk.rad.p.length] || []).find(x => x[0] === werk.rad.harm)?.[1] || "Frei";
  const welle = (w, x) => { let d = "M0 14"; for (let i = 0; i < 40; i++) d += ` Q ${i * 10 + 5} ${i % 2 ? 20 : 8} ${i * 10 + 10} 14`; return `<svg viewBox="0 0 400 28" preserveAspectRatio="none"><path d="M${x * 4} 14 H400" stroke="var(--linie)" stroke-width="3" stroke-linecap="round" fill="none"/><path d="${d}" stroke="var(--akzent)" stroke-width="3" stroke-linecap="round" fill="none" pathLength="1" stroke-dasharray="${x / 100} 1"/></svg>`; };
  function werkZeichnen() {
    const L = [...VOR, ...D.eigene.filter(x => x.id !== werk.quelle)], s = werk.seite, seiten = Math.ceil(L.length / 6);
    panel.innerHTML = `<div class="hg-kopf"><button class="hg-x" data-zurueck aria-label="Zurück">${IC.zurueck}</button><b>${werk.quelle ? "Verlauf bearbeiten" : "Eigener Verlauf"}</b>
        <button class="hg-x" data-wuerfeln data-tip="Würfeln" aria-label="Würfeln">${IC.wuerfel}</button></div>
      <div class="hg-inhalt">
        <div class="hg-rad-feld"><div class="hg-rad" data-rad><svg class="hg-rad-l" viewBox="0 0 ${2 * RK} ${2 * RK}"></svg></div></div>
        <div class="hg-rad-reihe">
          <button class="hg-rund" data-weniger aria-label="Farbe weniger">${ic("M5 12h14")}</button>
          <button class="hg-rund" data-mehr aria-label="Farbe mehr">${IC.plus}</button>
          <button class="hg-harm" data-harm>${ic('<circle cx="12" cy="6" r="2.5"/><circle cx="6" cy="17" r="2.5"/><circle cx="18" cy="17" r="2.5"/>')}<span></span></button>
          <div class="hg-knopf-dreh"><div class="hg-dreh" data-korn role="slider" aria-label="Körnung" tabindex="0">${Array.from({ length: 16 }, (_, i) => { const a = (-135 + i * 18) * Math.PI / 180; return `<i style="transform:translate(${(Math.sin(a) * 21 - 1.5).toFixed(1)}px,${(-Math.cos(a) * 21 - 1.5).toFixed(1)}px)"></i>`; }).join("")}<b></b></div><small>Körnung</small></div>
        </div>
        <div class="hg-welle" data-wellebox><div data-welle></div><i class="hg-welle-g"></i><input type="range" min="0" max="1" step=".01" data-hell aria-label="Helligkeit"></div>
        <small class="hg-welle-t">Helligkeit</small>
        <div class="hg-vor">
          <button class="hg-x" data-seite="-1" ${s ? "" : "disabled"} aria-label="Vorige">${IC.zurueck}</button>
          <div class="hg-vor-reihe">${L.slice(s * 6, s * 6 + 6).map(v => { const c = [...v.f].sort((a, b) => zuHsl(b[3])[1] - zuHsl(a[3])[1]).map(x => x[3]);
            return `<button class="hg-vor-p ${werk.vor === v.id ? "an" : ""}" data-vor="${v.id}" style="background:conic-gradient(from 200deg,${c[0]},${c[1]},${c[2] || c[0]},${c[0]})" data-tip="${esc(v.name || "Eigener Verlauf")}" aria-label="${esc(v.name || "Eigener Verlauf")}"></button>`; }).join("")}</div>
          <button class="hg-x hg-vor-r" data-seite="1" ${s < seiten - 1 ? "" : "disabled"} aria-label="Weitere">${IC.zurueck}</button>
        </div>
        <div class="hg-vor-punkte">${Array.from({ length: seiten }, (_, i) => `<i class="${i === s ? "an" : ""}"></i>`).join("")}</div>
      </div>
      <div class="hg-fuss">${werk.quelle ? `<button class="hg-knopf leise" data-verlaufweg>${IC.loeschen}Löschen</button>` : ""}<span></span>
        <button class="hg-knopf" data-zurueck>Abbrechen</button><button class="hg-knopf haupt" data-sichern>Übernehmen</button></div>`;
    malen(); radBinden(); drehBinden();
  }
  /* nur nachziehen, was sich ändert (Ziehen bleibt flüssig) */
  function malen() {
    if (!panel || !werk) return;
    const r = werk.rad, rad = $("[data-rad]", panel); if (!rad) return;
    const ps = r.p.map(lage);
    $(".hg-rad-l", rad).innerHTML = ps.slice(1).map(q => `<line x1="${ps[0][0]}" y1="${ps[0][1]}" x2="${q[0]}" y2="${q[1]}"/>`).join("");
    $$(".hg-rp", rad).forEach(x => x.remove());
    rad.insertAdjacentHTML("beforeend", r.p.map((p, i) => `<i class="hg-rp ${i ? "" : "h"}" data-rp="${i}" style="left:${ps[i][0]}px;top:${ps[i][1]}px;background:${farbe(p, r.hell)}"></i>`).join(""));
    $("[data-harm] span", panel).textContent = harmName();
    $("[data-weniger]", panel).disabled = r.p.length <= 1; $("[data-mehr]", panel).disabled = r.p.length >= 3;
    const hx = $("[data-hell]", panel); if (document.activeElement !== hx) hx.value = r.hell;
    $("[data-welle]", panel).innerHTML = welle(0, r.hell * 100); $(".hg-welle-g", panel).style.left = r.hell * 100 + "%";
    const k = r.k ?? .35; $$("[data-korn] i", panel).forEach((x, i) => x.classList.toggle("an", i / 15 <= k + .001 && k > 0));
    $("[data-korn] b", panel).style.transform = `rotate(${-135 + k * 270}deg)`;
    $$("[data-vor]", panel).forEach(x => x.classList.toggle("an", x.dataset.vor === werk.vor));
  }
  function radBinden() {
    const rad = $("[data-rad]", panel);
    rad.addEventListener("pointerdown", e => {
      e.preventDefault(); const b = rad.getBoundingClientRect();
      const pos = ev => { const x = ev.clientX - b.left - RK, y = ev.clientY - b.top - RK; return { h: Math.round((Math.atan2(y, x) * 180 / Math.PI + 360) % 360), d: clamp(Math.hypot(x, y) / RK, 0, 1) }; };
      const t = e.target.closest("[data-rp]"); let i = t ? +t.dataset.rp : 0;
      if (i > 0 && werk.rad.harm !== "frei") { if (HARM[werk.rad.p.length].some(x => x[0] === "frei")) werk.rad.harm = "frei"; }
      const setze = ev => { const q = pos(ev); werk.rad.p[i].h = q.h; werk.rad.p[i].d = Math.max(.04, q.d); if (i === 0) harmonie(werk.rad); neuRechnen(); };
      rad.setPointerCapture(e.pointerId); setze(e);
      $(`[data-rp="${i}"]`, rad)?.classList.add("zieht");
      rad.onpointermove = setze;
      rad.onpointerup = rad.onpointercancel = () => { rad.onpointermove = rad.onpointerup = rad.onpointercancel = null; $$(".hg-rp", rad).forEach(x => x.classList.remove("zieht")); };
    });
  }
  /* Körnung: Drehknopf ziehen (hoch/rechts = mehr), Mausrad oder Pfeiltasten */
  function drehBinden() {
    const k = $("[data-korn]", panel), setze = x => { werk.rad.k = Math.round(clamp(x, 0, 1) * 15) / 15; if (werk.vor) werk.v.k = werk.rad.k; else werk.v = ausRad(werk.rad); vorschau = werk.v; anwenden(); malen(); };
    k.addEventListener("pointerdown", e => { e.preventDefault(); k.setPointerCapture(e.pointerId); const x0 = e.clientX, y0 = e.clientY, k0 = werk.rad.k ?? .35;
      k.onpointermove = ev => setze(k0 + ((ev.clientX - x0) - (ev.clientY - y0)) / 120);
      k.onpointerup = k.onpointercancel = () => { k.onpointermove = k.onpointerup = k.onpointercancel = null; }; });
    k.addEventListener("wheel", e => { e.preventDefault(); setze((werk.rad.k ?? .35) + (e.deltaY < 0 || e.deltaX > 0 ? 1 : -1) / 15); }, { passive: false });
    k.addEventListener("keydown", e => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); setze((werk.rad.k ?? .35) + d / 15); } });
  }
  function wuerfeln() {
    const n = 2 + Math.floor(Math.random() * 2), arten = HARM[n].filter(x => x[2]), h = arten[Math.floor(Math.random() * arten.length)];
    const dk = modus() === "dunkel", hell = dk ? .16 + Math.random() * .22 : Math.random() < .3 ? .8 + Math.random() * .1 : .5 + Math.random() * .16;
    werk.rad = { p: Array.from({ length: n }, () => ({ h: 0, d: 0 })), harm: h[0], hell, k: werk.rad.k ?? .35 };
    werk.rad.p[0] = { h: Math.round(Math.random() * 360), d: .45 + Math.random() * .4 }; harmonie(werk.rad); neuRechnen();
  }
  function werkKlick(ev) {
    const t = ev.target;
    if (t.closest("[data-zurueck]")) { werk = null; vorschau = null; anwenden(); zeichnen(); return; }
    if (t.closest("[data-wuerfeln]")) return wuerfeln();
    const r = werk.rad;
    if (t.closest("[data-mehr]")) { if (r.p.length >= 3) return; r.p.push({ h: (r.p[0].h + 40) % 360, d: r.p[0].d }); r.harm = HARM[r.p.length][0][0]; harmonie(r); return neuRechnen(); }
    if (t.closest("[data-weniger]")) { if (r.p.length <= 1) return; r.p.pop(); r.harm = HARM[r.p.length][0][0]; harmonie(r); return neuRechnen(); }
    if (t.closest("[data-harm]")) { const l = HARM[r.p.length]; if (l.length < 2) return; r.harm = l[(l.findIndex(x => x[0] === r.harm) + 1) % l.length][0]; harmonie(r); return neuRechnen(); }
    const sw = t.closest("[data-seite]"); if (sw) { werk.seite = clamp(werk.seite + +sw.dataset.seite, 0, Math.ceil((VOR.length + D.eigene.length) / 6) - 1); return werkZeichnen(); }
    const vo = t.closest("[data-vor]"); if (vo) { const v = verlauf(vo.dataset.vor); werk.v = kopie(v); werk.rad = radVon(v); werk.vor = v.id; vorschau = werk.v; anwenden(); return malen(); }
    if (t.closest("[data-verlaufweg]")) {
      const id = werk.quelle; D.eigene = D.eigene.filter(x => x.id !== id);
      for (const m of ["hell", "dunkel"]) if (D[m].bg === id) D[m].bg = STD[m].bg;
      speichern(); werk = null; vorschau = null; anwenden(); zeichnen(); return;
    }
    if (t.closest("[data-sichern]")) {
      /* unveränderte Voreinstellung: einfach diese wählen */
      if (werk.vor && !werk.quelle && (werk.v.k ?? .35) === (verlauf(werk.vor).k ?? .35)) { E().bg = werk.vor; speichern(); werk = null; vorschau = null; anwenden(); zeichnen(); return; }
      const v = { ...kopie(werk.v), rad: JSON.parse(JSON.stringify(werk.rad)) };
      let id = werk.quelle;
      if (id) Object.assign(D.eigene.find(x => x.id === id), v);
      else { id = "e" + Date.now().toString(36); D.eigene.push({ id, name: "", ...v }); }
      E().bg = id; speichern(); werk = null; vorschau = null; anwenden(); zeichnen();
    }
  }
  function werkInput(ev) {
    const r = ev.target.closest("[data-hell]"); if (!r) return;
    werk.rad.hell = +r.value; neuRechnen();
  }

  /* eigener Verlauf, Foto oder „Ohne“ gewählt: dann ist die Landschaft verdeckt */
  const eigen = () => E().bg !== "ohne";
  return { auf, zu, anwenden, eigen, schlicht: () => E().bg === "nichts", setze: bg => { E().bg = bg; speichern(); anwenden(); }, VOR, css };
})();
