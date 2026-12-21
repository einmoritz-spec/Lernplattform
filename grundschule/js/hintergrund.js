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
  const STD = { hell: { bg: "abendrot", glas: "frost", blur: 1, dunkler: 0 }, dunkel: { bg: "polar", glas: "rauch", blur: 1, dunkler: 0 } };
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
  function helligkeit(zeichne) {
    const c = document.createElement("canvas"); c.width = 64; c.height = 40; const g = c.getContext("2d"); zeichne(g, 64, 40);
    const d = g.getImageData(0, 0, 64, 40).data, L = (i) => { const f = x => { x /= 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }; return .2126 * f(d[i]) + .7152 * f(d[i + 1]) + .0722 * f(d[i + 2]); };
    let o = 0, no = 0, a = 0; for (let y = 0; y < 40; y++) for (let x = 0; x < 64; x++) { const l = L((y * 64 + x) * 4); a += l; if (y < 12) { o += l; no++; } }
    return { oben: o / no, alle: a / 2560 };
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
    foto.ton = helligkeit((g, w, h) => { const s = Math.max(w / img.naturalWidth, h / img.naturalHeight), iw = img.naturalWidth * s, ih = img.naturalHeight * s; g.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih); });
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
    if (!an) { b.classList.remove(...KL); b.style.removeProperty("--hg-blur"); b.style.removeProperty("--hg-dunkler"); if (ebene) ebene.style.background = ""; return; }
    if (!ebene) { ebene = document.createElement("div"); ebene.id = "hgEbene"; ebene.setAttribute("aria-hidden", "true"); b.prepend(ebene); }
    ebene.style.background = hinter;
    ebene.classList.toggle("foto", !v);
    const dk = Math.max(0, Math.min(.7, +e.dunkler || 0));
    /* durch Abdunkeln wird es dunkler: grob nachrechnen */
    const ob = ton.oben * (1 - dk) ** 2.2, al = ton.alle * (1 - dk) ** 2.2;
    const tonHell = al > .5, obenHell = ob > .5;
    const glasHell = e.glas === "frost" || (e.glas === "klar" && tonHell);
    b.classList.remove(...KL);
    b.classList.add("hg", "hg-" + e.glas, tonHell ? "hg-ton-hell" : "hg-ton-dunkel", glasHell ? "hg-glas-hell" : "hg-glas-dunkel");
    if (obenHell) b.classList.add("hg-oben-hell");
    b.style.setProperty("--hg-blur", String(Number.isFinite(+e.blur) ? Math.max(0, Math.min(2, +e.blur)) : 1));
    b.style.setProperty("--hg-dunkler", String(dk));
    scrollPruefen();
  }
  const scrollPruefen = () => document.body?.classList.toggle("hg-scroll", scrollY > 6);
  addEventListener("scroll", scrollPruefen, { passive: true });
  /* Startseite betreten/verlassen: app.js setzt body.startseite */
  let warStart = null;
  const beobachten = () => {
    new MutationObserver(() => { const s = document.body.classList.contains("startseite"); if (s !== warStart) { warStart = s; anwenden(); if (!s) zu(); } }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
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
          ${kachel("ohne", "", "Ohne", IC.ohne)}
          ${VOR.map(v => kachel(v.id, `background:${css(v)}`, v.name, `<i class="hg-st" data-werk="${v.id}" role="button" aria-label="Als Vorlage bearbeiten">${IC.stift}</i>`)).join("")}
          ${D.eigene.map((v, i) => kachel(v.id, `background:${css(v)}`, v.name || `Eigener Verlauf ${i + 1}`, `<i class="hg-st" data-werk="${v.id}" role="button" aria-label="Bearbeiten">${IC.stift}</i>`)).join("")}
          ${foto ? kachel("foto", `background:center/cover url('${foto.url}')`, "Eigenes Foto", `<i class="hg-st" data-fotoweg role="button" aria-label="Foto entfernen">${IC.weg}</i>`) : ""}
          <button class="hg-ka hg-neu" data-neu data-tip="Eigener Verlauf">${IC.plus}<small>Verlauf</small></button>
          <button class="hg-ka hg-neu" data-fotoauf data-tip="${foto ? "Anderes Foto" : "Eigenes Foto"}">${IC.foto}<small>Foto</small></button>
        </div>
        <div class="hg-regler ${e.bg === "ohne" ? "aus" : ""}">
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
      const k = t.closest("[data-bg]"); if (k) { E().bg = k.dataset.bg; speichern(); anwenden(); zeichnen(); }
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

  /* ---------- Verlauf-Werkzeug ---------- */
  const kopie = v => ({ b: [...v.b], f: v.f.map(x => [...x]) });
  function werkAuf(id) {
    const q = id ? verlauf(id) : verlauf(E().bg) || VOR[0];
    werk = { v: kopie(q), quelle: id && D.eigene.some(x => x.id === id) ? id : null, name: id ? q.name : "", wahl: q.f.length ? 0 : "o" };
    vorschau = werk.v; anwenden(); zeichnen();
  }
  const hsv = (h, s, v) => { const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return "#" + [f(5), f(3), f(1)].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join(""); };
  const zuHsv = h => { const r = parseInt(h.slice(1, 3), 16) / 255, g = parseInt(h.slice(3, 5), 16) / 255, b = parseInt(h.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), d = max - Math.min(r, g, b); let hu = 0; if (d) hu = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(hu * 60 + 360) % 360, max ? d / max : 0, max]; };
  const farbeVon = () => { const w = werk.wahl; return w === "o" ? werk.v.b[0] : w === "u" ? werk.v.b[1] : werk.v.f[w]?.[3]; };
  const setzeFarbe = c => { const w = werk.wahl; if (w === "o") werk.v.b[0] = c; else if (w === "u") werk.v.b[1] = c; else if (werk.v.f[w]) werk.v.f[w][3] = c; };
  function werkZeichnen() {
    const v = werk.v, w = werk.wahl, fl = typeof w === "number" ? v.f[w] : null, c = farbeVon() || "#888888";
    panel.innerHTML = `<div class="hg-kopf"><button class="hg-x" data-zurueck aria-label="Zurück">${IC.zurueck}</button><b>${werk.quelle ? "Verlauf bearbeiten" : "Neuer Verlauf"}</b>
        <button class="hg-x" data-wuerfeln data-tip="Würfeln" aria-label="Würfeln">${IC.wuerfel}</button></div>
      <div class="hg-inhalt">
        <div class="hg-fl" data-flaeche style="background:${css(v)}">${v.f.map((x, i) => `<button class="hg-pkt ${w === i ? "an" : ""}" data-pkt="${i}" style="left:${x[0]}%;top:${x[1]}%;--c:${x[3]}" aria-label="Farbfleck ${i + 1}"></button>`).join("")}</div>
        <div class="hg-leiste">
          <button class="hg-grund ${w === "o" ? "an" : ""}" data-grund="o" style="--c:${v.b[0]}"><i></i>Grund oben</button>
          <button class="hg-grund ${w === "u" ? "an" : ""}" data-grund="u" style="--c:${v.b[1]}"><i></i>unten</button>
          <button class="hg-plus" data-fleck ${v.f.length >= MAXF ? "disabled" : ""}>${IC.plus}Fleck</button>
        </div>
        <div class="hg-farbe">
          <div class="gsd-flaeche" data-sv style="--h:${Math.round(zuHsv(c)[0])}"><i class="gsd-griff"></i></div>
          <div class="gsd-ton" data-h><i class="gsd-griff"></i></div>
          <div class="hg-farbe-fuss"><i class="hg-muster" style="--c:${c}"></i><input class="gsd-hex" maxlength="7" spellcheck="false" value="${c}" aria-label="Farbcode" data-hex>
            ${fl ? `<button class="hg-x hg-fl-weg" data-fleckweg data-tip="Fleck entfernen" aria-label="Fleck entfernen">${IC.loeschen}</button>` : ""}</div>
        </div>
        ${fl ? `<div class="hg-regler"><label><span>Größe</span><input type="range" min="20" max="110" step="1" value="${fl[2]}" data-fw="2"></label>
          <label><span>Deckkraft</span><input type="range" min=".2" max="1" step=".02" value="${fl[4]}" data-fw="4"></label></div>` : ""}
      </div>
      <div class="hg-fuss">${werk.quelle ? `<button class="hg-knopf leise" data-verlaufweg>${IC.loeschen}Löschen</button>` : ""}<span></span>
        <button class="hg-knopf" data-zurueck>Abbrechen</button><button class="hg-knopf haupt" data-sichern>Übernehmen</button></div>`;
    griffe(); farbziehen(); flaecheBinden();
  }
  function griffe() {
    const c = farbeVon(); if (!c) return; const [h, s, v] = zuHsv(c), sv = $("[data-sv]", panel), hh = $("[data-h]", panel);
    sv.style.setProperty("--h", Math.round(h)); const g1 = sv.firstElementChild; g1.style.left = s * 100 + "%"; g1.style.top = (1 - v) * 100 + "%"; g1.style.setProperty("--g", c);
    const g2 = hh.firstElementChild; g2.style.left = h / 3.6 + "%"; g2.style.setProperty("--g", `hsl(${h} 100% 50%)`);
    const hx = $("[data-hex]", panel); if (document.activeElement !== hx) hx.value = c;
    $(".hg-muster", panel)?.style.setProperty("--c", c);
  }
  /* nach jeder Änderung: Vorschau, Fläche und Punkte nachziehen (ohne alles neu zu bauen – Ziehen bleibt flüssig) */
  function werkNeu() {
    const v = werk.v; vorschau = v; anwenden();
    const fl = $("[data-flaeche]", panel); if (fl) fl.style.background = css(v);
    $$(".hg-pkt", panel).forEach((p, i) => { const x = v.f[i]; if (!x) return; p.style.left = x[0] + "%"; p.style.top = x[1] + "%"; p.style.setProperty("--c", x[3]); });
    $$("[data-grund]", panel).forEach(g => g.style.setProperty("--c", v.b[g.dataset.grund === "o" ? 0 : 1]));
    griffe();
  }
  function farbziehen() {
    let [h, s, v] = zuHsv(farbeVon() || "#888888");
    const ziehen = (el, setze) => el.addEventListener("pointerdown", e => {
      e.preventDefault(); el.setPointerCapture(e.pointerId); [h, s, v] = zuHsv(farbeVon());
      const bewege = ev => { const r = el.getBoundingClientRect(); setze(Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (ev.clientY - r.top) / r.height))); setzeFarbe(hsv(h, s, v)); werkNeu(); };
      bewege(e); el.onpointermove = bewege; el.onpointerup = el.onpointercancel = () => { el.onpointermove = el.onpointerup = el.onpointercancel = null; };
    });
    ziehen($("[data-sv]", panel), (x, y) => { s = x; v = 1 - y; });
    ziehen($("[data-h]", panel), x => { h = Math.min(359.9, x * 360); });
    const hx = $("[data-hex]", panel);
    hx.oninput = () => { let t = hx.value.trim(); if (!t.startsWith("#")) t = "#" + t; if (/^#[0-9a-f]{6}$/i.test(t)) { setzeFarbe(t.toLowerCase()); werkNeu(); } };
    hx.onkeydown = e => { if (e.key === "Enter") hx.blur(); e.stopPropagation(); };
  }
  /* Fläche: Punkt ziehen verschiebt den Fleck, Tippen auf freie Stelle setzt einen neuen */
  function flaecheBinden() {
    const fl = $("[data-flaeche]", panel);
    fl.addEventListener("pointerdown", e => {
      const r = fl.getBoundingClientRect(), pos = ev => [Math.round(Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100))), Math.round(Math.max(0, Math.min(100, (ev.clientY - r.top) / r.height * 100)))];
      let p = e.target.closest("[data-pkt]");
      if (!p) { if (werk.v.f.length >= MAXF) return; const [x, y] = pos(e); werk.v.f.push([x, y, 56, naechsteFarbe(), 1]); werk.wahl = werk.v.f.length - 1; werkZeichnen(); vorschau = werk.v; anwenden(); return; }
      e.preventDefault(); const i = +p.dataset.pkt;
      if (werk.wahl !== i) { werk.wahl = i; werkZeichnen(); p = $(`[data-pkt="${i}"]`, panel); }
      const f2 = $("[data-flaeche]", panel); f2.setPointerCapture(e.pointerId); p.classList.add("zieht");
      f2.onpointermove = ev => { const [x, y] = pos(ev); werk.v.f[i][0] = x; werk.v.f[i][1] = y; werkNeu(); };
      f2.onpointerup = f2.onpointercancel = () => { f2.onpointermove = f2.onpointerup = f2.onpointercancel = null; p.classList.remove("zieht"); };
    });
  }
  /* neue Farbe passend zu den vorhandenen: Farbton etwas weiter gedreht */
  const naechsteFarbe = () => { const l = werk.v.f.at(-1)?.[3] || werk.v.b[0]; const [h, s, v] = zuHsv(l); return hsv((h + 40) % 360, Math.max(.35, s), Math.max(.6, v)); };
  function wuerfeln() {
    const h0 = Math.random() * 360, hellBg = Math.random() < .35, art = [[0, 30, -30, 60], [0, 40, 180, 210], [0, 120, 240, 60]][Math.floor(Math.random() * 3)];
    const fa = d => hsv((h0 + d + 360) % 360, hellBg ? .18 + Math.random() * .17 : .45 + Math.random() * .35, hellBg ? .93 + Math.random() * .06 : .62 + Math.random() * .3);
    const ecken = [[10, 10], [90, 12], [78, 98], [6, 96]];
    werk.v = { b: [fa(art[0] / 2), fa(art[3] / 2)].map(c => { const [h, s, v] = zuHsv(c); return hsv(h, s * .9, hellBg ? v : v * .82); }),
      f: ecken.map(([x, y], i) => [x + Math.round(Math.random() * 12 - 6), y + Math.round(Math.random() * 12 - 6), 56 + Math.round(Math.random() * 10), fa(art[i]), 1]) };
    werk.wahl = 0; werkZeichnen(); werkNeu();
  }
  function werkKlick(ev) {
    const t = ev.target;
    if (t.closest("[data-zurueck]")) { werk = null; vorschau = null; anwenden(); zeichnen(); return; }
    if (t.closest("[data-wuerfeln]")) return wuerfeln();
    const g = t.closest("[data-grund]"); if (g) { werk.wahl = g.dataset.grund; werkZeichnen(); return; }
    if (t.closest("[data-fleck]")) { if (werk.v.f.length >= MAXF) return; werk.v.f.push([50, 50, 56, naechsteFarbe(), 1]); werk.wahl = werk.v.f.length - 1; werkZeichnen(); werkNeu(); return; }
    if (t.closest("[data-fleckweg]")) { werk.v.f.splice(werk.wahl, 1); werk.wahl = werk.v.f.length ? Math.max(0, werk.wahl - 1) : "o"; werkZeichnen(); werkNeu(); return; }
    if (t.closest("[data-verlaufweg]")) {
      const id = werk.quelle; D.eigene = D.eigene.filter(x => x.id !== id);
      for (const m of ["hell", "dunkel"]) if (D[m].bg === id) D[m].bg = STD[m].bg;
      speichern(); werk = null; vorschau = null; anwenden(); zeichnen(); return;
    }
    if (t.closest("[data-sichern]")) {
      let id = werk.quelle;
      if (id) Object.assign(D.eigene.find(x => x.id === id), kopie(werk.v));
      else { id = "e" + Date.now().toString(36); D.eigene.push({ id, name: "", ...kopie(werk.v) }); }
      E().bg = id; speichern(); werk = null; vorschau = null; anwenden(); zeichnen();
    }
  }
  function werkInput(ev) {
    const r = ev.target.closest("[data-fw]"); if (!r || typeof werk.wahl !== "number") return;
    werk.v.f[werk.wahl][+r.dataset.fw] = +r.value; werkNeu();
  }

  return { auf, zu, anwenden, VOR, css };
})();
