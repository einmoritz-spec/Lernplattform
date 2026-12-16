/* Zeilen-Editor für die Seitenleiste (Feldtyp „zeilen“, plan/WOCHENPLAN_PLAN.md):
   ersetzt Textfelder mit „A | B | C“-Zeilen durch eine Liste – eine Zeile je Eintrag, Vorschläge für Fach und Material,
   Pflicht/Wahl per Klick, Zusatzfelder aufklappbar, ziehen zum Umsortieren.
   Tastatur: Enter = neue Zeile darunter · Rücktaste in leerer Zeile = Zeile weg · ↑/↓ = Zeile darüber/darunter · Alt+↑/↓ = Zeile verschieben.
   Gespeichert wird weiter als Text (AB.pipeText), damit alte Blätter, Word-Export und Übersetzung unverändert bleiben.
   Feld: { t: "zeilen", k, l, n: Spaltenzahl, neu: "Aufgabe", leerZeile: [...], nr: Nummern zeigen,
           sp: [{ i: Spalte, art: "text"|"lang"|"vor"|"pw"|"soz"|"zahl", l, vor: "fach"|"material", w: Breite (px), ton: Fachfarbe, haupt, mehr: aufgeklappt }] } */
(() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const IC = {
  griff: `<svg viewBox="0 0 12 20"><circle cx="3.5" cy="5" r="1.4"/><circle cx="8.5" cy="5" r="1.4"/><circle cx="3.5" cy="10" r="1.4"/><circle cx="8.5" cy="10" r="1.4"/><circle cx="3.5" cy="15" r="1.4"/><circle cx="8.5" cy="15" r="1.4"/></svg>`,
  auf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
  voll: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,
  kopie: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>`,
  muell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>`,
  weg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  pflicht: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="currentColor"/></svg>`,
  wahl: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>`,
};
const symIc = name => { const s = AB.SYM?.[name]; if (!s) return ""; const r = s[2] || 24; return `<svg viewBox="0 0 ${r} ${r}" fill="none" stroke="currentColor" stroke-width="${(1.7 * r / 24).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"><path d="${s[1]}"/></svg>`; };
const istWahl = s => /^(w|wahl|★|\*)$/i.test(String(s || "").trim());
const SOZ = [["", "ohne"], ["allein", "Einzelarbeit"], ["partner", "Partnerarbeit"], ["gruppe", "Gruppenarbeit"]];

/* zuletzt benutzte Fächer und Materialien (für die Vorschläge) */
const VOR_KEY = "gsp.abPlanVor";
const vorGet = () => { try { return JSON.parse(localStorage.getItem(VOR_KEY)) || {}; } catch { return {}; } };
function vorMerken(art, wert) {
  const w = String(wert || "").split(art === "material" ? "," : /$^/).map(s => s.trim()).filter(s => s.length > 1); if (!w.length) return;
  const v = vorGet(), l = (v[art] || []).filter(x => !w.includes(x)); v[art] = [...w, ...l].slice(0, 30);
  try { localStorage.setItem(VOR_KEY, JSON.stringify(v)); } catch {}
}
function vorschlaege(art, d, f) {
  const sp = f.sp.find(s => s.vor === art), aus = [];
  if (sp) for (const t of AB.pipeZeilen(d[f.k], f.n)) aus.push(...String(t[sp.i] || "").split(art === "material" ? "," : /$^/));
  const alle = [...aus.map(s => s.trim()), ...(vorGet()[art] || []), ...(AB.PLAN_VORSCHLAG?.[art] || [])].filter(Boolean);
  return [...new Set(alle)];
}

/* Frühere Aufgaben bzw. Stationen aus allen gespeicherten Blättern (auch frühere Wochen) – beim Tippen vorschlagen, häufige zuerst.
   Beim Wochenplan nur Aufgaben desselben Fachs, sobald das Fach eingetragen ist. Liefert { t, row, n } */
const HIST = { aufgabe: { i: 1, fach: 0, extra: [2, 4, 5] }, station: { i: 0, extra: [2, 3, 4, 5] } };
function verlauf(art, d, f, r0) {
  const h = HIST[art], m = new Map(), R = AB.pipeZeilen(d[f.k], f.n), jetzt = new Set(R.map(t => String(t[h.i] || "").trim().toLowerCase()));
  const fach = h.fach != null ? String(R[r0]?.[h.fach] || "").trim().toLowerCase() : "";
  const docs = [...(window.ABSpeicher?.liste?.() || [])];
  const quellen = [];
  for (const doc of docs) for (const x of doc.bs || []) if (x.typ === d.typ) quellen.push(x.zeilen, ...Object.values(x.plaene || {}).map(p => p.zeilen));
  quellen.push(...Object.values(d.plaene || {}).map(p => p.zeilen));
  for (const z of quellen) for (const t of AB.pipeZeilen(z, 6)) {
    const text = String(t[h.i] || "").trim(); if (!text || jetzt.has(text.toLowerCase())) continue;
    if (fach && String(t[h.fach] || "").trim().toLowerCase() !== fach) continue;
    const e = m.get(text.toLowerCase()) || { t: text, row: t, n: 0 }; e.n++; m.set(text.toLowerCase(), e);
  }
  return [...m.values()].sort((a, b) => b.n - a.n);
}

/* Aufklapp-Zustand je Baustein und Feld (nur für die Sitzung) und Fokus nach dem Neuzeichnen der Seitenleiste */
const OFFEN = new Map(); let fokus = null;
const offenVon = (d, f) => { const key = d.id + ":" + f.k; if (!OFFEN.has(key)) OFFEN.set(key, new Set()); return OFFEN.get(key); };

function zelle(s, t, r, d, f) {
  const v = t[s.i] ?? "", ph = esc(s.l || "");
  if (s.art === "pw") { const w = istWahl(v); return `<button tabindex="-1" class="ab-zl-pw${w ? " w" : ""}" data-pw="${s.i}" data-tip="${w ? "Wahlaufgabe" : "Pflichtaufgabe"} – Klick schaltet um">${w ? IC.wahl : IC.pflicht}</button>`; }
  if (s.art === "soz") return `<div class="ab-zl-soz" data-soz="${s.i}">${SOZ.map(([k, n]) => `<button data-v="${k}" class="${(v || "") === k ? "an" : ""}" data-tip="${n}">${k ? symIc(k) : "–"}</button>`).join("")}</div>`;
  if (s.art === "lang" || s.haupt) return `<textarea class="ab-zl-in${s.haupt ? " haupt" : ""}" rows="1" data-sp="${s.i}"${s.vor ? ` data-vor="${s.vor}"` : ""} placeholder="${ph}" spellcheck="true">${esc(v)}</textarea>`;
  if (s.art === "vor") {
    const ton = s.ton ? AB.fachTon?.(v) : null;
    const inp = `<input type="text" class="ab-zl-in" data-sp="${s.i}" data-vor="${s.vor}" placeholder="${ph}" value="${esc(v)}" autocomplete="off" spellcheck="false">`;
    return s.ton ? `<span class="ab-zl-fach${ton ? " ton" : ""}" style="${s.w ? `width:${s.w}px;` : ""}${ton ? `--ton:${ton}` : ""}">${inp}</span>` : inp;
  }
  const inp = `<input type="text" class="ab-zl-in${s.art === "zahl" ? " zahl" : ""}" data-sp="${s.i}" placeholder="${ph}" title="${ph}" value="${esc(v)}" ${s.art === "zahl" ? 'inputmode="decimal"' : ""} autocomplete="off">`;
  return s.e ? `<span class="ab-zl-einh">${inp}<em>${esc(s.e)}</em></span>` : inp;
}
function zeileHtml(t, r, d, f, offen) {
  const haupt = f.sp.filter(s => !s.mehr), mehr = f.sp.filter(s => s.mehr);
  // steht vor dem Haupttext noch ein Feld (z. B. Fach), bekommt der Haupttext eine eigene, volle Zeile darunter – lesbar in der schmalen Leiste
  const h = haupt.find(s => s.haupt), zwei = h && haupt.some(s => !s.haupt && (s.art === "vor" || s.art === "text"));
  const knopf = mehr.length ? `<button tabindex="-1" class="ab-zl-auf" data-auf data-tip="${offen ? "Zuklappen" : "Mehr"}">${IC.auf}</button>` : `<button tabindex="-1" class="ab-zl-auf" data-weg data-tip="Zeile löschen">${IC.weg}</button>`;
  return `<div class="ab-zl-z${offen ? " offen" : ""}${zwei ? " zwei" : ""}" data-r="${r}">
    <div class="ab-zl-haupt"><span class="ab-zl-griff" data-tip="Ziehen zum Umsortieren">${IC.griff}</span>${f.nr ? `<span class="ab-zl-nr">${r + 1}</span>` : ""}
      ${haupt.filter(s => !zwei || s !== h).map(s => zelle(s, t, r, d, f)).join("")}${zwei ? `<span class="ab-zl-luecke"></span>` : ""}
      ${knopf}</div>${zwei ? `<div class="ab-zl-text">${zelle(h, t, r, d, f)}</div>` : ""}
    ${mehr.length ? `<div class="ab-zl-mehr">${mehr.map(s => `<label class="ab-zl-feld ${s.art}"><span>${esc(s.l || "")}</span>${zelle(s, t, r, d, f)}</label>`).join("")}
      <button class="ab-zl-loesch" data-weg>${IC.weg}Zeile löschen</button></div>` : ""}
  </div>`;
}
function html(d, f) {
  const rows = AB.pipeZeilen(d[f.k], f.n), offen = offenVon(d, f);
  // einzeilige Listen mit Zahlenfeldern: kleine Spaltenköpfe, damit klar ist, was die Zahlen bedeuten
  const haupt = f.sp.filter(s => !s.mehr), einz = !haupt.some(s => !s.haupt && (s.art === "vor" || s.art === "text"));
  const kopf = einz && haupt.some(s => s.art === "zahl" && !s.e) && rows.length ? `<div class="ab-zl-kopf"><i></i>${f.nr ? "<i class=\"nr\"></i>" : ""}${haupt.map(s => `<span class="k-${s.art}">${esc(s.l || "")}</span>`).join("")}<i class="kn"></i></div>` : "";
  return `<div class="ab-zl" data-zeilen="${esc(f.k)}">${f.l ? `<div class="ab-zl-titel">${esc(f.l)}<small>${rows.length}</small>${f.vollbild ? `<button class="ab-zl-voll" data-voll data-tip="Im Vollbild bearbeiten">${IC.voll}</button>` : ""}</div>` : ""}${kopf}
    <div class="ab-zl-liste">${rows.map((t, r) => zeileHtml(t, r, d, f, offen.has(r))).join("")}</div>
    <button class="ab-zl-neu" data-neu>+ ${esc(f.neu || "Zeile")}</button></div>`;
}

/* Textfelder wachsen mit dem Inhalt */
const wachsen = ta => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 2 + "px"; };

/* el = .ab-zl; d = Baustein; o.vorher(zusammen) = Rückgängig-Punkt; o.nachher(struktur) = speichern und zeichnen (struktur: Seitenleiste neu) */
function binden(el, d, f, o) {
  const liste = el.querySelector(".ab-zl-liste"), offen = offenVon(d, f);
  const rows = () => AB.pipeZeilen(d[f.k], f.n);
  const schreib = r => { d[f.k] = AB.pipeText(r); };
  const leer = () => [...(f.leerZeile || Array(f.n).fill(""))];
  const ersteSp = f.sp.find(s => !s.mehr && s.art !== "pw" && s.art !== "soz")?.i ?? 0;
  const hauptSp = f.sp.find(s => s.haupt)?.i ?? ersteSp;
  const struktur = (fn, fk) => {
    o.vorher(false); const r = rows(); fn(r); schreib(r);
    if (fk) fokus = { id: d.id, k: f.k, ...fk };
    o.nachher(true);
  };
  /* wer in einer Zeile Sozialform, Zeit … einträgt, will die Spalte auch sehen: sie schaltet sich dann von selbst ein */
  const spalteAn = (i, v) => { const s = f.sp.find(x => x.i === i); if (!s?.spalte || !String(v || "").trim() || d[s.spalte]) return false; d[s.spalte] = true; return true; };
  const remap = fn => { const neu = new Set([...offen].map(fn).filter(x => x != null && x >= 0)); offen.clear(); neu.forEach(x => offen.add(x)); };
  const zeileVon = x => +x.closest(".ab-zl-z").dataset.r;
  const neueZeile = (nach, sp = ersteSp) => struktur(r => { r.splice(nach + 1, 0, leer()); remap(x => x > nach ? x + 1 : x); }, { r: nach + 1, sp });
  const loesche = (r0, fk) => struktur(r => { r.splice(r0, 1); remap(x => x === r0 ? null : x > r0 ? x - 1 : x); }, fk);
  const schiebe = (r0, r1, sp) => { if (r1 < 0 || r1 >= rows().length || r1 === r0) return; struktur(r => { const [z] = r.splice(r0, 1); r.splice(r1, 0, z); const a = offen.has(r0); remap(x => x === r0 ? null : x > r0 && x <= r1 ? x - 1 : x < r0 && x >= r1 ? x + 1 : x); if (a) offen.add(r1); }, { r: r1, sp }); };

  /* Tippen: sofort aufs Blatt */
  el.addEventListener("input", e => {
    const inp = e.target.closest("[data-sp]"); if (!inp) return;
    if (inp.tagName === "TEXTAREA") wachsen(inp);
    if (inp.tagName === "SELECT") return;
    o.vorher(true); const r = rows(), z = zeileVon(inp); while (r.length <= z) r.push(leer());
    r[z][+inp.dataset.sp] = inp.value; schreib(r);
    if (spalteAn(+inp.dataset.sp, inp.value)) { fokus = { id: d.id, k: f.k, r: z, sp: +inp.dataset.sp, ende: true }; o.nachher(true); return; }
    if (inp.dataset.vor) { const t = inp.closest(".ab-zl-fach"), ton = AB.fachTon?.(inp.value); if (t) { t.classList.toggle("ton", !!ton); t.style.setProperty("--ton", ton || "transparent"); } vorZeigen(inp); }
    o.nachher(false);
  });
  el.addEventListener("change", e => {
    const inp = e.target.closest("[data-vor]"); if (inp) vorMerken(inp.dataset.vor, inp.value);
    const sel = e.target.closest("select[data-sp]"); if (sel) struktur(r => { const z = zeileVon(sel); while (r.length <= z) r.push(leer()); r[z][+sel.dataset.sp] = sel.value; });
  });
  requestAnimationFrame(() => $$("textarea.ab-zl-in", el).forEach(x => x.offsetParent && wachsen(x)));

  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || !el.contains(b)) return;
    if (b.hasAttribute("data-neu")) return neueZeile(rows().length - 1);
    if (b.hasAttribute("data-voll")) return o.vollbild?.();
    const zEl = b.closest(".ab-zl-z"); if (!zEl) return; const r0 = +zEl.dataset.r;
    if (b.hasAttribute("data-weg")) return loesche(r0);
    if (b.hasAttribute("data-kopie")) return struktur(r => { const k = Array.from(r[r0], v => v ?? ""); if (AB.PLAN_ID != null && k.length > AB.PLAN_ID) k[AB.PLAN_ID] = ""; r.splice(r0 + 1, 0, k); remap(x => x > r0 ? x + 1 : x); }, { r: r0 + 1, sp: hauptSp, ende: true });
    if (b.hasAttribute("data-auf")) { offen.has(r0) ? offen.delete(r0) : offen.add(r0); zEl.classList.toggle("offen"); b.dataset.tip = offen.has(r0) ? "Zuklappen" : "Mehr"; zEl.querySelectorAll("textarea").forEach(wachsen); return; }
    if (b.dataset.pw != null) return struktur(r => { const i = +b.dataset.pw; r[r0][i] = istWahl(r[r0][i]) ? "P" : "W"; });
    const soz = b.closest("[data-soz]"); if (soz) return struktur(r => { r[r0][+soz.dataset.soz] = b.dataset.v; spalteAn(+soz.dataset.soz, b.dataset.v); });
  });

  /* Tastatur */
  el.addEventListener("keydown", e => {
    const inp = e.target.closest("[data-sp]"); if (!inp) return;
    const r0 = zeileVon(inp), sp = +inp.dataset.sp, ta = inp.tagName === "TEXTAREA";
    if (vor && vor.inp === inp && vorTaste(e)) return;
    if (e.key === "Enter" && !e.shiftKey && !(ta && !inp.classList.contains("haupt"))) { e.preventDefault(); if (inp.dataset.vor) vorMerken(inp.dataset.vor, inp.value); neueZeile(r0); return; }
    if (e.key === "Backspace" && !inp.value && rows()[r0]?.every((v, i) => !String(v).trim() || f.sp.find(s => s.i === i)?.art === "pw")) {
      e.preventDefault(); if (rows().length > 1) loesche(r0, { r: Math.max(0, r0 - 1), sp: hauptSp, ende: true }); return;
    }
    if ((e.key === "ArrowUp" || e.key === "ArrowDown") && e.altKey) { e.preventDefault(); schiebe(r0, r0 + (e.key === "ArrowUp" ? -1 : 1), sp); return; }
    if ((e.key === "ArrowUp" || e.key === "ArrowDown") && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
      if (ta && (e.key === "ArrowUp" ? inp.selectionStart > 0 && inp.value.lastIndexOf("\n", inp.selectionStart - 1) >= 0 : inp.value.indexOf("\n", inp.selectionEnd) >= 0)) return;
      const ziel = liste.querySelector(`.ab-zl-z[data-r="${r0 + (e.key === "ArrowUp" ? -1 : 1)}"] [data-sp="${sp}"]`);
      if (ziel) { e.preventDefault(); ziel.focus(); const n = ziel.value.length; ziel.setSelectionRange?.(n, n); }
    }
  });

  /* Mehrere Zeilen einfügen (aus Word, Excel oder alter „|“-Schreibweise) */
  el.addEventListener("paste", e => {
    const inp = e.target.closest("[data-sp]"); if (!inp) return;
    const t = (e.clipboardData?.getData("text/plain") || "").replace(/\r/g, ""); if (!t.trim().includes("\n")) return;
    e.preventDefault();
    const r0 = zeileVon(inp), teile = t.split("\n").map(z => z.trim()).filter(Boolean).map(z => z.split(/\t|\s*\|\s*/));
    const pw = f.sp.find(s => s.art === "pw");
    struktur(r => {
      const neu = teile.map(p => { const z = leer(); if (p.length === 1) z[+inp.dataset.sp] = p[0];
        else { const ord = [...f.sp.filter(s => !s.mehr), ...f.sp.filter(s => s.mehr)].filter(s => s.art !== "soz"); p.forEach((v, j) => { const s = ord[j]; if (!s) return; z[s.i] = s.art === "pw" ? (istWahl(v) ? "W" : "P") : v; }); }
        return z; });
      const istLeer = r[r0]?.every((v, i) => !String(v).trim() || i === pw?.i);
      r.splice(istLeer ? r0 : r0 + 1, istLeer ? 1 : 0, ...neu);
    }, { r: r0 + teile.length - 1, sp: hauptSp, ende: true });
  });

  /* Ziehen zum Umsortieren */
  liste.addEventListener("pointerdown", e => {
    const g = e.target.closest(".ab-zl-griff"); if (!g || e.button > 0) return;
    e.preventDefault();
    const zeile = g.closest(".ab-zl-z"), alle = [...liste.children], r0 = alle.indexOf(zeile), rects = alle.map(x => x.getBoundingClientRect());
    const hoch = rects[r0].height + (alle.length > 1 ? (r0 ? rects[r0].top - rects[r0 - 1].bottom : rects[1].top - rects[0].bottom) : 0);
    const sy = e.clientY; let ziel = r0;
    zeile.classList.add("zieht"); liste.classList.add("zieht"); g.setPointerCapture?.(e.pointerId);
    const mv = m => {
      const dy = m.clientY - sy, mitte = rects[r0].top + rects[r0].height / 2 + dy;
      zeile.style.transform = `translateY(${dy}px)`;
      ziel = alle.filter((x, i) => i !== r0 && rects[i].top + rects[i].height / 2 < mitte).length;
      alle.forEach((x, i) => { if (i === r0) return; const s = i > r0 && i <= ziel ? -hoch : i < r0 && i >= ziel ? hoch : 0; x.style.transform = s ? `translateY(${s}px)` : ""; });
    };
    const up = () => {
      g.removeEventListener("pointermove", mv); g.removeEventListener("pointerup", up); g.removeEventListener("pointercancel", up);
      alle.forEach(x => { x.style.transform = ""; }); zeile.classList.remove("zieht"); liste.classList.remove("zieht");
      if (ziel !== r0) schiebe(r0, ziel, hauptSp);
    };
    g.addEventListener("pointermove", mv); g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
  });

  /* Vorschläge (Fach, Material) */
  let vor = null;
  const vorZu = () => { vor?.el.remove(); vor = null; };
  function vorZeigen(inp) {
    if (HIST[inp.dataset.vor]) return verlaufZeigen(inp);
    const art = inp.dataset.vor, mehrere = art === "material", v = inp.value, pos = mehrere ? v.lastIndexOf(",") + 1 : 0, wort = v.slice(pos).trim().toLowerCase();
    const schon = mehrere ? v.split(",").map(s => s.trim().toLowerCase()) : [v.trim().toLowerCase()];
    const l = vorschlaege(art, d, f).filter(x => !schon.includes(x.toLowerCase()))
      .filter(x => !wort || x.toLowerCase().includes(wort)).sort((a, b) => (b.toLowerCase().startsWith(wort) ? 1 : 0) - (a.toLowerCase().startsWith(wort) ? 1 : 0)).slice(0, 8);
    if (!l.length) { vorZu(); return; }
    if (!vor || vor.inp !== inp) { vorZu(); const p = document.createElement("div"); p.className = "ab-zl-vor"; document.body.appendChild(p); vor = { el: p, inp, i: -1 }; }
    vor.l = l; vor.i = Math.min(vor.i, l.length - 1);
    vor.el.innerHTML = l.map((x, i) => { const ton = art === "fach" ? AB.fachTon?.(x) : null; return `<button data-i="${i}" class="${i === vor.i ? "an" : ""}">${ton ? `<i style="background:${ton}"></i>` : ""}${esc(x)}</button>`; }).join("");
    const r = inp.getBoundingClientRect(), w = Math.max(r.width, 150);
    Object.assign(vor.el.style, { left: Math.min(innerWidth - w - 8, r.left) + "px", top: (r.bottom + 4 + vor.el.offsetHeight < innerHeight ? r.bottom + 4 : r.top - vor.el.offsetHeight - 4) + "px", minWidth: w + "px" });
    vor.el.onpointerdown = ev => { ev.preventDefault(); const b = ev.target.closest("[data-i]"); if (b) vorNehmen(+b.dataset.i); };
  }
  /* frühere Aufgaben: ab zwei Buchstaben passend zum Getippten, im leeren Feld die häufigsten des Fachs */
  function verlaufZeigen(inp) {
    const art = inp.dataset.vor, h = HIST[art], r0 = zeileVon(inp), q = inp.value.trim().toLowerCase();
    if (q.length === 1 || (!q && h.fach != null && !String(rows()[r0]?.[h.fach] || "").trim())) { vorZu(); return; }
    const l = verlauf(art, d, f, r0).filter(e => !q || e.t.toLowerCase().includes(q)).sort((a, b) => (b.t.toLowerCase().startsWith(q) ? 1 : 0) - (a.t.toLowerCase().startsWith(q) ? 1 : 0)).slice(0, 6);
    if (!l.length) { vorZu(); return; }
    if (!vor || vor.inp !== inp) { vorZu(); const p = document.createElement("div"); p.className = "ab-zl-vor verlauf"; document.body.appendChild(p); vor = { el: p, inp, i: -1 }; }
    vor.l = l; vor.verlauf = true; vor.i = Math.min(vor.i, l.length - 1);
    const meta = e => h.extra.map(i => i === 4 ? "" : i === 5 ? (e.row[5] ? e.row[5] + " Min." : "") : e.row[i]).filter(Boolean).join(" · ").replace(/\n/g, " ");
    vor.el.innerHTML = `<small class="ab-zl-vor-titel">Schon einmal geplant</small>` + l.map((e, i) => `<button data-i="${i}" class="${i === vor.i ? "an" : ""}"><span>${esc(e.t)}</span>${meta(e) ? `<small>${esc(meta(e).slice(0, 60))}</small>` : ""}</button>`).join("");
    const r = inp.getBoundingClientRect(), w = Math.max(r.width, 240);
    Object.assign(vor.el.style, { left: Math.max(8, Math.min(innerWidth - w - 8, r.left)) + "px", top: (r.bottom + 4 + vor.el.offsetHeight < innerHeight ? r.bottom + 4 : r.top - vor.el.offsetHeight - 4) + "px", minWidth: w + "px", maxWidth: Math.max(w, 420) + "px" });
    vor.el.onpointerdown = ev => { ev.preventDefault(); const b = ev.target.closest("[data-i]"); if (b) vorNehmen(+b.dataset.i); };
  }
  function vorNehmen(i) {
    if (!vor || !vor.l[i]) return; const inp = vor.inp, art = inp.dataset.vor, x = vor.l[i];
    if (vor.verlauf) {   // Aufgabe mit allem übernehmen, was in der Zeile noch leer ist (Material, Sozialform, Zeit, Pflicht/Wahl)
      const h = HIST[art], r0 = zeileVon(inp); vorZu();
      return struktur(r => { while (r.length <= r0) r.push(leer()); const z = r[r0]; z[h.i] = x.t; h.extra.forEach(k => { if (!String(z[k] || "").trim() && x.row[k]) z[k] = x.row[k]; }); const pw = f.sp.find(s => s.art === "pw"); if (pw && x.row[pw.i]) z[pw.i] = x.row[pw.i]; }, { r: r0, sp: h.i, ende: true });
    }
    if (art === "material") { const v = inp.value, pos = v.lastIndexOf(",") + 1; inp.value = (pos ? v.slice(0, pos) + " " : "") + x; } else inp.value = x;
    inp.dispatchEvent(new Event("input", { bubbles: true })); vorMerken(art, inp.value); vorZu();
    const n = inp.value.length; inp.setSelectionRange?.(n, n);
  }
  function vorTaste(e) {
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !e.altKey) { e.preventDefault(); const n = vor.l.length; vor.i = e.key === "ArrowDown" ? (vor.i + 1 >= n ? -1 : vor.i + 1) : (vor.i - 1 < -1 ? n - 1 : vor.i - 1); vorZeigen(vor.inp); return true; }
    if ((e.key === "Enter" || e.key === "Tab") && vor.i >= 0) { e.preventDefault(); vorNehmen(vor.i); return true; }
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); vorZu(); return true; }
    return false;
  }
  // beim Hineinklicken nur bei leerem Feld (bzw. nach einem Komma beim Material) – sonst stören die Vorschläge beim Wechseln mit ↑/↓
  el.addEventListener("focusin", e => { const inp = e.target.closest("[data-vor]"); if (inp && /(^|,)\s*$/.test(inp.value)) vorZeigen(inp); else vorZu(); });
  el.addEventListener("focusout", e => { if (vor && e.target === vor.inp) setTimeout(() => { if (vor && document.activeElement !== vor.inp) vorZu(); }, 0); });

  /* Fokus nach dem Neuzeichnen wiederherstellen */
  // ist der Vollbild-Planer offen, gehört der Fokus dorthin – nicht in die verdeckte Seitenleiste
  if (fokus && fokus.id === d.id && fokus.k === f.k && (!document.getElementById("abPlaner") || el.closest("#abPlaner"))) {
    const fk = fokus; fokus = null;
    const ziel = liste.querySelector(`.ab-zl-z[data-r="${fk.r}"] [data-sp="${fk.sp}"]`) || liste.querySelector(`.ab-zl-z[data-r="${fk.r}"] [data-sp]`);
    if (ziel) requestAnimationFrame(() => { ziel.focus({ preventScroll: true }); ziel.scrollIntoView?.({ block: "nearest" }); if (fk.ende) { const n = ziel.value.length; ziel.setSelectionRange?.(n, n); } });
  }
}
const $$ = (s, r) => [...r.querySelectorAll(s)];
Object.assign(AB, { zeilenHtml: html, zeilenBinden: binden, zeilenIC: IC, zeilenSym: symIc, zeilenWachsen: wachsen });
})();
