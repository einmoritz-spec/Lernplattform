/* Arbeitsblatt – Clean Studio Farb-Picker, Verlaufs-Generator & Kasten-Farbmathematik */
(() => {
"use strict";

const LS_PAL = "gsp.ab.farbpalette";
const LS_ZUL = "gsp.ab.farbenZuletzt";

const STD_DESIGN = [
  "#FFFFFF", "#16202B", "#D9D6CE", "#244775", "#3B7DDD",
  "#C94A4A", "#78A95A", "#7D62A8", "#3598B3", "#EE8C3A",
];
const STD_FARBEN = [
  "#B91C1C", "#EF4444", "#F59E0B", "#FACC15", "#84CC16",
  "#10B981", "#06B6D4", "#2563EB", "#1E3A8A", "#7C3AED",
];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function farbeNorm(hex) {
  let h = String(hex || "").trim().replace(/^#/, "");
  if (h.length === 3 && /^[0-9a-fA-F]{3}$/.test(h)) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  return /^[0-9a-fA-F]{6}$/.test(h) ? "#" + h.toUpperCase() : "";
}
function hexToRgb(hex) {
  const norm = farbeNorm(hex); if (!norm) return null;
  const n = parseInt(norm.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map(x => clamp(Math.round(x), 0, 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0, s = 0, l = (max + min) / 2;
  if (d) {
    s = l > .5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) h = ((b - r) / d + 2) * 60;
    else h = ((r - g) / d + 4) * 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}
function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
}
function rgbToHsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) h = ((b - r) / d + 2) * 60;
    else h = ((r - g) / d + 4) * 60;
  }
  return { h, s: max ? d / max : 0, v: max };
}
function hsvToRgb(h, s, v) {
  h = ((h % 360) + 360) % 360;
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
}
function mixHex(a, b, t) {
  const c1 = hexToRgb(a) || { r: 255, g: 255, b: 255 }, c2 = hexToRgb(b) || { r: 0, g: 0, b: 0 };
  return rgbToHex(c1.r + (c2.r - c1.r) * t, c1.g + (c2.g - c1.g) * t, c1.b + (c2.b - c1.b) * t);
}

/* 5-stufiger vertikaler Farbverlauf (hell → dunkel) aus beliebiger Basisfarbe */
function farbVerlauf(baseHex) {
  const norm = farbeNorm(baseHex) || "#3B7DDD";
  const rgb = hexToRgb(norm);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  if (hsl.s < 8 && hsl.l > 92) return ["#F3F4F6", "#E2E6EB", "#C5CCD6", "#9AA4B2", "#687385"];
  if (hsl.s < 8 && hsl.l < 14) return ["#7F8794", "#5C6470", "#3F4652", "#282D36", "#111419"];
  if (hsl.l > 78 || hsl.l < 22) {
    const s = clamp(Math.max(hsl.s, 38), 30, 82);
    return [94, 82, 66, 46, 28].map(l => { const c = hslToRgb(hsl.h, s, l); return rgbToHex(c.r, c.g, c.b); });
  }
  return [...[0.84, 0.62, 0.36].map(t => mixHex(norm, "#FFFFFF", t)), ...[0.28, 0.54].map(t => mixHex(norm, "#0B101A", t))];
}

/* Harmonische Füllung, Rahmen-, Titel- und Zebra-Farbe für Merkkästen, Plakate, Tabellen & Karten */
function kastenFarben(hex) {
  const norm = farbeNorm(hex); if (!norm) return null;
  const rgb = hexToRgb(norm), hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  if (hsl.l > 78) {
    const farbe = mixHex(norm, "#1A2230", 0.42);
    const titel = mixHex(norm, "#0F172A", 0.58);
    const hell = mixHex(norm, "#FFFFFF", 0.55);
    const band = mixHex(norm, "#1A2230", 0.14);
    return { fill: norm, farbe, titel, hell, band };
  }
  const fill = mixHex(norm, "#FFFFFF", 0.86);
  const hell = mixHex(norm, "#FFFFFF", 0.93);
  const band = mixHex(norm, "#FFFFFF", 0.72);
  const titel = hsl.l > 55 ? mixHex(norm, "#0B101A", 0.32) : norm;
  return { fill, farbe: norm, titel, hell, band };
}

function leuchtdichte(hex) {
  const { r, g, b } = hexToRgb(hex) || { r: 255, g: 255, b: 255 };
  const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function farbKontrast(h1, h2) {
  const l1 = leuchtdichte(h1), l2 = leuchtdichte(h2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/* Persistente Designfarben & Zuletzt genutzt */
function ladeDesign() {
  try {
    const a = JSON.parse(localStorage.getItem(LS_PAL));
    if (Array.isArray(a) && a.length === 10 && a.every(c => farbeNorm(c))) return a.map(farbeNorm);
  } catch {}
  return [...STD_DESIGN];
}
function speichereDesign(a) { try { localStorage.setItem(LS_PAL, JSON.stringify(a)); } catch {} }
function istAngepasst(a) { return a.some((c, i) => farbeNorm(c) !== STD_DESIGN[i]); }

function ladeZuletzt() {
  try {
    const a = JSON.parse(localStorage.getItem(LS_ZUL));
    if (Array.isArray(a)) return a.map(farbeNorm).filter(Boolean).slice(0, 6);
  } catch {}
  return ["#EEF5FF", "#FFF8DE", "#1E3A8A"];
}
function merkeZuletzt(hex) {
  const norm = farbeNorm(hex); if (!norm) return;
  const neu = [norm, ...ladeZuletzt().filter(c => c !== norm)].slice(0, 6);
  try { localStorage.setItem(LS_ZUL, JSON.stringify(neu)); } catch {}
}

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const PIPETTE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 9-8 8v3h3l8-8"/><path d="m11 6 7 7"/><path d="m14 9 3.3-4.8a2 2 0 0 1 2.8 2.8L15.3 10"/></svg>`;

/* ---------- Clean Studio Farb-Picker (Variante A) ----------
   Mountet die komplette Palette + aufklappbaren 2D-Mischer in ein Container-Element.
   opts:
     titel         – Überschrift (z. B. "Blatt-Hintergrund", "Textfarbe", "Merkkasten-Farbe")
     wert          – aktuell aktive Farbe (#HEX oder "")
     standard      – Wert beim Klick auf Standard/Zurücksetzen (z. B. "" oder "gelb")
     standardLabel – Beschriftung des Standard-Knopfs (z. B. "Ohne Farbe (Weiß)" / "Standard")
     ohne          – optionaler zweiter Reset-Wert (z. B. "aus" oder "weiss")
     ohneLabel     – Beschriftung dafür
     kontrastGegen – optionaler #HEX-Vergleichswert für Live-Kontrastanzeige im 2D-Picker
     wahlBehalten  – true bei Textfarbe (mousedown verhindert Fokusverlust außer in Inputs)
     extra         – optionaler Zusatzknopf unten: { label, ic, klick }
     wahl(val)     – Callback bei Farbauswahl (val = "#HEX" oder standard/ohne)
     geaendert()   – optionaler Callback nach Auf-/Zuklappen des 2D-Pickers (z. B. Position nachjustieren)
     hinweis(msg)  – optionaler Toast-Callback
*/
function farbPicker(container, opts = {}) {
  let design = ladeDesign();
  let zuletzt = ladeZuletzt();
  let aktiv = farbeNorm(opts.wert) || "";
  let mischerAuf = false;
  let modus = "single"; // "single" | "replaceCol"
  let spalteIdx = null;
  let codeTab = "HEX"; // "HEX" | "RGB" | "HSL"
  let hsv = { h: 215, s: 0.72, v: 0.88 };

  const curHex = () => { const c = hsvToRgb(hsv.h, hsv.s, hsv.v); return rgbToHex(c.r, c.g, c.b); };
  const waehle = (val, alsZuletzt = true, meta = {}) => {
    const norm = farbeNorm(val);
    if (norm && alsZuletzt) { merkeZuletzt(norm); zuletzt = ladeZuletzt(); }
    aktiv = norm || "";
    opts.wahl?.(val, meta);
  };
  const oeffneMischer = (hex, m = "single", idx = null) => {
    const rgb = hexToRgb(hex) || { r: 59, g: 125, b: 221 };
    hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    modus = m; spalteIdx = idx; mischerAuf = true;
    zeichne();
    opts.geaendert?.();
  };

  if (opts.wahlBehalten) {
    container.onmousedown = e => {
      if (e.target.closest("input, textarea, select")) return;
      e.preventDefault();
    };
  }

  function mischerHtml() {
    const hex = curHex(), rgb = hexToRgb(hex), hsl = rgbToHsl(rgb.r, rgb.g, rgb.b), ramp = farbVerlauf(hex);
    const ers = modus === "replaceCol" && spalteIdx !== null;
    const kg = farbeNorm(opts.kontrastGegen);
    const cr = kg ? farbKontrast(hex, kg) : null;
    return `<div class="ab-fp-mischer" data-fp-mischer>
      <div class="ab-fp-mkopf">
        <div class="ab-fp-mtitel">${ers ? `Spalte ${spalteIdx + 1} anpassen` : "Eigene Farbe"}</div>
        <button type="button" class="ab-fp-zu" data-fp-zu title="Zurück zur Palette" aria-label="Zurück zur Palette">✕</button>
      </div>
      <div class="ab-fp-svwrap">
        <canvas class="ab-fp-sv" width="252" height="146"></canvas>
        <div class="ab-fp-thumb"></div>
      </div>
      <div class="ab-fp-huezeile">
        <div class="ab-fp-livedot" style="background:${hex}"></div>
        <div class="ab-fp-huesp">
          <input type="range" class="ab-fp-hue" min="0" max="359" value="${Math.round(hsv.h)}" aria-label="Farbton">
          ${cr !== null ? `<div class="ab-fp-cr"${cr >= 4.5 ? " hidden" : ""}>Schwer lesbar</div>` : ""}
        </div>
      </div>
      <div class="ab-fp-code">
        <div class="ab-fp-tabs">
          ${["HEX", "RGB", "HSL"].map(t => `<button type="button" data-fp-tab="${t}" class="${codeTab === t ? "an" : ""}">${t}</button>`).join("")}
        </div>
        ${codeTab === "HEX" ? `<input type="text" class="ab-fp-inp" data-fp-hex value="${hex}" spellcheck="false" aria-label="HEX-Farbcode">`
        : codeTab === "RGB" ? `<div class="ab-fp-drei">
            <label>R<input type="number" class="ab-fp-inp" data-fp-rgb="r" min="0" max="255" value="${rgb.r}"></label>
            <label>G<input type="number" class="ab-fp-inp" data-fp-rgb="g" min="0" max="255" value="${rgb.g}"></label>
            <label>B<input type="number" class="ab-fp-inp" data-fp-rgb="b" min="0" max="255" value="${rgb.b}"></label>
          </div>`
        : `<div class="ab-fp-drei">
            <label>H°<input type="number" class="ab-fp-inp" data-fp-hsl="h" min="0" max="360" value="${hsl.h}"></label>
            <label>S%<input type="number" class="ab-fp-inp" data-fp-hsl="s" min="0" max="100" value="${hsl.s}"></label>
            <label>L%<input type="number" class="ab-fp-inp" data-fp-hsl="l" min="0" max="100" value="${hsl.l}"></label>
          </div>`}
      </div>
      <div class="ab-fp-vorschau">
        <div class="ab-fp-vleiste" data-fp-vleiste>
          <span style="background:${hex}" title="Basis ${hex}"></span>
          ${ramp.map(c => `<span style="background:${c}" title="${c}"></span>`).join("")}
        </div>
      </div>
      <div class="ab-fp-akt">
        ${ers
          ? `<button type="button" class="ab-fp-primaer" data-fp-savecol>Spalte ${spalteIdx + 1} ersetzen</button><button type="button" class="ab-fp-reset1" data-fp-reset1 title="Diese Spalte auf Standard zurücksetzen">↺</button>`
          : `<button type="button" class="ab-fp-primaer" data-fp-apply>Farbe anwenden</button>`}
      </div>
    </div>`;
  }

  function zeichne() {
    const angepasst = istAngepasst(design);
    container.innerHTML = `<div class="ab-fp-wrap${mischerAuf ? " mit-mischer" : ""}">
      <div class="ab-fp-karte">
        <div class="ab-fp-kopf">
          <span class="ab-fp-titel">${esc(opts.titel || "Farbe")}</span>
          <div class="ab-fp-kopfr">
            ${angepasst ? `<button type="button" class="ab-fp-palreset" data-fp-palreset title="Alle Designfarben zurücksetzen">↺</button>` : ""}
            <button type="button" class="ab-fp-std" data-fp-std>${esc(opts.standardLabel || "Standard")}</button>
          </div>
        </div>
        ${opts.ohne != null ? `<div class="ab-fp-ohnezeile"><button type="button" class="ab-fp-ohne${opts.wert === opts.ohne ? " an" : ""}" data-fp-ohne><span class="ab-fp-ohne-ic"></span>${esc(opts.ohneLabel || "Ohne Farbe")}</button></div>` : ""}
        <div class="ab-fp-abschn">
          <div class="ab-fp-alab"><span>Designfarben</span></div>
          <div class="ab-fp-design">
            ${design.map((base, idx) => {
              const ramp = farbVerlauf(base);
              const istEdit = mischerAuf && modus === "replaceCol" && spalteIdx === idx;
              return `<div class="ab-fp-spalte">
                <div class="ab-fp-obenwrap">
                  <button type="button" class="ab-fp-oben${aktiv === base ? " an" : ""}${istEdit ? " edit" : ""}" data-fp-pick="${base}" data-fp-col="${idx}" style="background:${base}" title="${base}"></button>
                  <span class="ab-fp-editpunkt" aria-hidden="true">✎</span>
                </div>
                <div class="ab-fp-verlauf">
                  ${ramp.map(c => `<button type="button" class="${aktiv === c ? " an" : ""}" data-fp-pick="${c}" style="background:${c}" title="${c}"></button>`).join("")}
                </div>
              </div>`;
            }).join("")}
          </div>
        </div>
        <div class="ab-fp-abschn ab-fp-trenn">
          <div class="ab-fp-alab"><span>Standardfarben</span></div>
          <div class="ab-fp-standard">
            ${STD_FARBEN.map(c => `<button type="button" class="ab-fp-sf${aktiv === c ? " an" : ""}" data-fp-pick="${c}" style="background:${c}" title="${c}"></button>`).join("")}
          </div>
        </div>
        <div class="ab-fp-fuss">
          <div class="ab-fp-zuletzt" title="Zuletzt genutzt">
            ${zuletzt.slice(0, 5).map(c => `<button type="button" class="ab-fp-zul${aktiv === c ? " an" : ""}" data-fp-pick="${c}" style="background:${c}" title="Zuletzt: ${c}"></button>`).join("")}
          </div>
          <div class="ab-fp-knoepfe">
            ${window.EyeDropper ? `<button type="button" class="ab-fp-pipette" data-fp-pipette title="Pipette" aria-label="Farbe vom Bildschirm aufnehmen">${PIPETTE}</button>` : ""}
            <button type="button" class="ab-fp-weitere${mischerAuf && modus === "single" ? " an" : ""}" data-fp-weitere>
              <span class="ab-fp-regenbogen"></span>Mehr
            </button>
          </div>
        </div>
        ${opts.extra ? `<button type="button" class="ab-fp-extra" data-fp-extra>${opts.extra.ic || ""}<span>${esc(opts.extra.label)}</span></button>` : ""}
      </div>
      ${mischerAuf ? mischerHtml() : ""}
    </div>`;
    binde();
  }

  function binde() {
    // Farbfeld klicken
    container.querySelectorAll("[data-fp-pick]").forEach(btn => {
      btn.onclick = () => waehle(btn.dataset.fpPick, true);
    });
    // Oberste Basisfarbe: Rechtsklick ODER Touch-Long-Press öffnet 2D-Picker für diese Spalte
    container.querySelectorAll("[data-fp-col]").forEach(btn => {
      const idx = +btn.dataset.fpCol;
      btn.addEventListener("contextmenu", e => {
        e.preventDefault(); e.stopPropagation();
        oeffneMischer(design[idx], "replaceCol", idx);
      });
      let lp = null, gedrueckt = false;
      btn.addEventListener("pointerdown", e => {
        if (e.pointerType !== "touch") return;
        gedrueckt = false;
        lp = setTimeout(() => { gedrueckt = true; oeffneMischer(design[idx], "replaceCol", idx); }, 460);
      });
      const abbruch = () => { if (lp) { clearTimeout(lp); lp = null; } };
      btn.addEventListener("pointerup", abbruch);
      btn.addEventListener("pointercancel", abbruch);
      btn.addEventListener("pointermove", abbruch);
      btn.addEventListener("click", e => { if (gedrueckt) { e.preventDefault(); e.stopImmediatePropagation(); gedrueckt = false; } }, true);
    });

    const stdBtn = container.querySelector("[data-fp-std]");
    if (stdBtn) stdBtn.onclick = () => waehle(opts.standard ?? "", false);

    const ohneBtn = container.querySelector("[data-fp-ohne]");
    if (ohneBtn) ohneBtn.onclick = () => waehle(opts.ohne, false);

    const palReset = container.querySelector("[data-fp-palreset]");
    if (palReset) palReset.onclick = () => {
      design = [...STD_DESIGN]; speichereDesign(design);
      mischerAuf = false; zeichne(); opts.geaendert?.();
      opts.hinweis?.("Designfarben zurückgesetzt");
    };

    const weitereBtn = container.querySelector("[data-fp-weitere]");
    if (weitereBtn) weitereBtn.onclick = () => {
      if (mischerAuf && modus === "single") { mischerAuf = false; zeichne(); opts.geaendert?.(); return; }
      oeffneMischer(aktiv || "#3B7DDD", "single", null);
    };

    const pipette = container.querySelector("[data-fp-pipette]");
    if (pipette) pipette.onclick = async () => {
      try {
        const { sRGBHex } = await new window.EyeDropper().open();
        waehle(sRGBHex, true);
      } catch {} // mit Esc abgebrochen
    };

    const extraBtn = container.querySelector("[data-fp-extra]");
    if (extraBtn && opts.extra?.klick) extraBtn.onclick = () => opts.extra.klick();

    if (mischerAuf) bindeMischer();
  }

  function bindeMischer() {
    const cv = container.querySelector(".ab-fp-sv");
    const thumb = container.querySelector(".ab-fp-thumb");
    const hue = container.querySelector(".ab-fp-hue");
    if (!cv || !thumb) return;
    const ctx = cv.getContext("2d");

    function zeichneSV() {
      const w = cv.width, h = cv.height;
      const { r, g, b } = hsvToRgb(hsv.h, 1, 1);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(0, 0, w, h);
      const gw = ctx.createLinearGradient(0, 0, w, 0);
      gw.addColorStop(0, "rgba(255,255,255,1)"); gw.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gw; ctx.fillRect(0, 0, w, h);
      const gb = ctx.createLinearGradient(0, 0, 0, h);
      gb.addColorStop(0, "rgba(0,0,0,0)"); gb.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = gb; ctx.fillRect(0, 0, w, h);
      thumb.style.left = (hsv.s * 100) + "%";
      thumb.style.top = ((1 - hsv.v) * 100) + "%";
      thumb.style.background = curHex();
    }

    function syncAnzeige() {
      const hex = curHex(), rgb = hexToRgb(hex), hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      const dot = container.querySelector(".ab-fp-livedot"); if (dot) dot.style.background = hex;
      const ih = container.querySelector("[data-fp-hex]"); if (ih && document.activeElement !== ih) ih.value = hex;
      for (const k of ["r", "g", "b"]) { const el = container.querySelector(`[data-fp-rgb="${k}"]`); if (el && document.activeElement !== el) el.value = rgb[k]; }
      for (const k of ["h", "s", "l"]) { const el = container.querySelector(`[data-fp-hsl="${k}"]`); if (el && document.activeElement !== el) el.value = hsl[k]; }
      const crEl = container.querySelector(".ab-fp-cr"), kg = farbeNorm(opts.kontrastGegen);
      if (crEl && kg) crEl.hidden = farbKontrast(hex, kg) >= 4.5;
      const vl = container.querySelector("[data-fp-vleiste]");
      if (vl) vl.innerHTML = `<span style="background:${hex}" title="Basis ${hex}"></span>` + farbVerlauf(hex).map(c => `<span style="background:${c}" title="${c}"></span>`).join("");
    }

    const pickXY = e => {
      const rect = cv.getBoundingClientRect();
      hsv.s = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      hsv.v = clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1);
      zeichneSV(); syncAnzeige();
    };
    let drag = false;
    cv.addEventListener("pointerdown", e => { drag = true; cv.setPointerCapture(e.pointerId); pickXY(e); });
    cv.addEventListener("pointermove", e => { if (drag) pickXY(e); });
    cv.addEventListener("pointerup", () => { drag = false; });

    if (hue) hue.oninput = () => { hsv.h = Number(hue.value); zeichneSV(); syncAnzeige(); };

    container.querySelectorAll("[data-fp-tab]").forEach(bt => {
      bt.onclick = () => { codeTab = bt.dataset.fpTab; zeichne(); };
    });

    const bestaetigen = () => {
      const hex = curHex();
      if (modus === "replaceCol" && spalteIdx !== null) {
        design[spalteIdx] = hex; speichereDesign(design);
        mischerAuf = false;
        opts.hinweis?.(`Spalte ${spalteIdx + 1} mit ${hex} gespeichert`);
        waehle(hex, true, { spalteErsetzt: true });
        if (container.isConnected) { zeichne(); opts.geaendert?.(); }
      } else {
        mischerAuf = false;
        waehle(hex, true);
      }
    };

    const hexInp = container.querySelector("[data-fp-hex]");
    if (hexInp) {
      hexInp.oninput = () => {
        const rgb = hexToRgb(hexInp.value);
        if (rgb) { hsv = rgbToHsv(rgb.r, rgb.g, rgb.b); if (hue) hue.value = Math.round(hsv.h); zeichneSV(); syncAnzeige(); }
      };
      hexInp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); bestaetigen(); } };
    }
    container.querySelectorAll("[data-fp-rgb]").forEach(el => {
      el.oninput = () => {
        const r = clamp(+container.querySelector('[data-fp-rgb="r"]').value || 0, 0, 255);
        const g = clamp(+container.querySelector('[data-fp-rgb="g"]').value || 0, 0, 255);
        const b = clamp(+container.querySelector('[data-fp-rgb="b"]').value || 0, 0, 255);
        hsv = rgbToHsv(r, g, b); if (hue) hue.value = Math.round(hsv.h); zeichneSV(); syncAnzeige();
      };
      el.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); bestaetigen(); } };
    });
    container.querySelectorAll("[data-fp-hsl]").forEach(el => {
      el.oninput = () => {
        const h = clamp(+container.querySelector('[data-fp-hsl="h"]').value || 0, 0, 360);
        const s = clamp(+container.querySelector('[data-fp-hsl="s"]').value || 0, 0, 100);
        const l = clamp(+container.querySelector('[data-fp-hsl="l"]').value || 0, 0, 100);
        const rgb = hslToRgb(h, s, l);
        hsv = rgbToHsv(rgb.r, rgb.g, rgb.b); if (hue) hue.value = Math.round(hsv.h); zeichneSV(); syncAnzeige();
      };
      el.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); bestaetigen(); } };
    });

    const zuBtn = container.querySelector("[data-fp-zu]");
    if (zuBtn) zuBtn.onclick = () => { mischerAuf = false; zeichne(); opts.geaendert?.(); };

    const saveCol = container.querySelector("[data-fp-savecol]");
    if (saveCol) saveCol.onclick = bestaetigen;

    const reset1 = container.querySelector("[data-fp-reset1]");
    if (reset1) reset1.onclick = () => {
      design[spalteIdx] = STD_DESIGN[spalteIdx]; speichereDesign(design);
      mischerAuf = false; zeichne(); opts.geaendert?.();
      opts.hinweis?.(`Spalte ${spalteIdx + 1} zurückgesetzt`);
    };

    const applyBtn = container.querySelector("[data-fp-apply]");
    if (applyBtn) applyBtn.onclick = bestaetigen;

    zeichneSV();
  }

  zeichne();
  return { neu: zeichne, oeffneMischer };
}

Object.assign(AB, {
  farbeNorm,
  farbVerlauf,
  kastenFarben,
  farbKontrast,
  farbPicker,
  STANDARD_FARBEN: STD_FARBEN,
});
})();
