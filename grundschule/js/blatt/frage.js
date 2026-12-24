/* Eigene Rückfrage statt confirm() und Hinweis mit „Rückgängig“ (Arbeitsblatt-Tool). */
window.ABFrage = (() => {
"use strict";
const KEY = "gsp.abOhneFrage";
const ohne = () => { try { return localStorage.getItem(KEY) === "1"; } catch { return false; } };
const setzeOhne = an => { try { an ? localStorage.setItem(KEY, "1") : localStorage.removeItem(KEY); } catch {} };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const MUELL = '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 12.5h9l1-12.5M10 10.5v5.5M14 10.5v5.5"/></svg>';

/* Liefert true bei Zustimmung. nein: eigene Beschriftung des zweiten Knopfs – dann heißt false „zweiter Knopf“ und null „geschlossen“. merkbar: mit Haken „Nicht mehr fragen“ (nur für Löschen, das sich zurückholen lässt). */
function frage({ titel, text = "", ja = "Löschen", merkbar = false, icon = ja === "Löschen", nein: neinText = "" }) {
  if (merkbar && ohne()) return Promise.resolve(true);
  if (document.querySelector(".ab-frage")) return Promise.resolve(neinText ? null : false);
  return new Promise(fertig => {
    const vorher = document.activeElement;
    const bg = el("div", "ab-frage"), box = el("div", "ab-frage-box");
    box.setAttribute("role", "alertdialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", titel);
    if (icon) { const i = el("div", "ab-frage-ic"); i.innerHTML = MUELL; box.append(i); }
    box.append(el("h3", "", titel));
    if (text) box.append(el("p", "", text));
    let haken = null;
    if (merkbar) { const l = el("label", "ab-frage-merk"); haken = el("input"); haken.type = "checkbox"; l.append(haken, el("span", "", "Nicht mehr fragen")); box.append(l); }
    const reihe = el("div", "ab-frage-knoepfe"), nein = el("button", "nein", neinText || "Abbrechen"), ok = el("button", "ja", ja);
    nein.type = ok.type = "button"; reihe.append(nein, ok); box.append(reihe); bg.append(box); document.body.append(bg);
    const zu = wert => {
      if (wert && haken?.checked) setzeOhne(true);
      removeEventListener("keydown", taste, true); removeEventListener("hashchange", weg); bg.remove();
      vorher?.focus?.({ preventScroll: true }); fertig(wert);
    };
    const zuOhne = neinText ? null : false, weg = () => zu(zuOhne);
    /* Solange das Fenster offen ist, kommen keine Tasten beim Editor an */
    const taste = e => {
      e.stopImmediatePropagation();
      if (e.key === "Escape") { e.preventDefault(); zu(zuOhne); return; }
      if (e.key === "Tab") {
        const ziele = [...box.querySelectorAll("input, button")], i = ziele.indexOf(document.activeElement);
        e.preventDefault(); ziele[(i + (e.shiftKey ? -1 : 1) + ziele.length) % ziele.length].focus();
      } else if (e.key === "ArrowLeft") nein.focus();
      else if (e.key === "ArrowRight") ok.focus();
      else if (e.key === "Enter" || e.key === " ") { if (!box.contains(document.activeElement)) e.preventDefault(); }
      else if (e.ctrlKey || e.metaKey) e.preventDefault();
    };
    addEventListener("keydown", taste, true); addEventListener("hashchange", weg);
    nein.onclick = () => zu(false); ok.onclick = () => zu(true);
    bg.onpointerdown = e => { if (e.target === bg) { e.preventDefault(); zu(zuOhne); } };
    bg.onclick = e => e.stopPropagation();
    ok.focus();
  });
}

/* Hinweis unten mit „Rückgängig“ */
let uhr = 0;
function rueckgaengig(text, zurueck) {
  document.querySelector(".ab-undo")?.remove(); clearTimeout(uhr);
  const m = el("div", "ab-meldung ab-undo"), b = el("button", "", "Rückgängig");
  m.append(el("span", "", text), b); document.body.append(m);
  b.onclick = () => { clearTimeout(uhr); m.remove(); zurueck(); };
  const warte = () => { uhr = setTimeout(() => { if (m.matches(":hover")) return warte(); m.remove(); }, 7000); };
  warte();
}
return { frage, rueckgaengig, ohne, setzeOhne };
})();
