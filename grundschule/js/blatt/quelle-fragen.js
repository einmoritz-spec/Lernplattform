/* Fenster „Woher ist das Bild?“ (plan/BILDQUELLEN.md): beim Hochladen und Einfügen, später zum Ändern der Quelle.
   ABQuelle.frage({ src, q, u, aendern }) → Quelle (siehe bildquellen.js), null = weiß ich nicht, undefined = geschlossen ohne Angabe */
window.ABQuelle = (() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const LETZTE = "gsp.abBildquelle", LESER = "gsp.leserZuletzt";
const lesen = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const merken = q => { try { if (q && q.a !== "eigen") localStorage.setItem(LETZTE, JSON.stringify(q)); } catch { } };
const norm = s => String(s || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");

/* ---------- Bücher und Hefte der App als Vorschläge ---------- */
let werkeP = null;
const werke = () => werkeP ||= Promise.all(["daten/literatur.json", "daten/zeitschriften.json"].map(u => fetch(u).then(r => r.json()).catch(() => []))).then(([lit, hefte]) => {
  const kurz = b => { try { const k = window.APA.kurzBuch(b); return [k.wer.replace(" et al.", " u. a."), k.jahr].filter(Boolean).join(" "); } catch { return b.kurz || b.titel; } };
  return [...lit.map(b => ({ t: kurz(b), titel: b.titel, such: norm([b.kurz, b.titel, b.autoren, b.verlag, b.jahr].join(" ")), web: !!b.web })),
    ...hefte.map(h => ({ t: [h.reihenname, h.heftnr || h.nr, h.jahr].filter(Boolean).join(" "), titel: h.titel, such: norm([h.reihenname, h.nr, h.titel, h.jahr].join(" ")) }))];
}).catch(() => { werkeP = null; return []; });
async function suche(q) {
  const w = norm(q).split(/\s+/).filter(Boolean); if (!w.length) return [];
  const l = (await werke()).filter(b => w.every(x => b.such.includes(x)));
  return l.sort((a, b) => !!a.web - !!b.web).slice(0, 6);
}

const ARTEN = [["buch", "Buch oder Heft", "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"], ["netz", "Internet", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3.500 6 3.500 9s-.5 6-3.500 9c-3-3-3.500-6-3.500-9s.5-6 3.500-9"], ["eigen", "Selbst gemacht", "M4 20l1-4L16 5l3 3L8 19zM13.500 7.500l3 3"]];
const LIZENZEN = ["CC0", "CC BY 4.0", "CC BY-SA 4.0", "gemeinfrei", "Pixabay-Lizenz"];
let offen = false;
function frage({ src = "", q = null, u = "", aendern = false } = {}) {
  if (offen) return Promise.resolve(undefined);
  offen = true;
  return new Promise(fertig => {
    const vorher = document.activeElement, letzte = lesen(LETZTE), leser = lesen(LESER);
    const st = { a: q?.a || (u ? "netz" : "buch"), t: q?.t || "", s: q?.s || "", w: q?.w || "", l: q?.l || "", u: q?.u || u };
    const vorschlaege = []; const dazu = (x, l) => { const t = AB.bq.text(x); if (t && !vorschlaege.some(v => v.t === t) && t !== AB.bq.text(q)) vorschlaege.push({ x, t, l }); };
    if (leser?.t && Date.now() - (leser.z || 0) < 36e5 * 12) dazu({ a: "buch", t: leser.t, s: String(leser.s || "") }, "Zuletzt gelesen");
    if (letzte?.a) dazu(letzte, "Wie beim letzten Bild");
    const bg = document.createElement("div"); bg.className = "ab-qf";
    bg.innerHTML = `<div class="ab-qf-box" role="dialog" aria-modal="true" aria-labelledby="abQfT">
      <div class="ab-qf-kopf">${src ? `<img src="${esc(src)}" alt="">` : ""}<div><h3 id="abQfT">Woher ist das Bild?</h3><p>Die Quelle steht klein unten auf dem Blatt.</p></div><button type="button" class="ab-qf-zu" data-q="zu" aria-label="Schließen"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
      ${vorschlaege.length ? `<div class="ab-qf-vor">${vorschlaege.map((v, i) => `<button type="button" data-vor="${i}"><small>${v.l}</small><span>${esc(v.t)}</span></button>`).join("")}</div>` : ""}
      <div class="ab-qf-arten" role="group" aria-label="Herkunft">${ARTEN.map(([v, n, p]) => `<button type="button" data-art="${v}"><svg viewBox="0 0 24 24"><path d="${p}"/></svg>${n}</button>`).join("")}</div>
      <div class="ab-qf-felder"></div>
      <p class="ab-qf-so" aria-live="polite"></p>
      <div class="ab-qf-fuss"><button type="button" data-q="weiss">Weiß ich gerade nicht</button><button type="button" class="ja" data-q="ja">Übernehmen</button></div></div>`;
    document.body.append(bg);
    const box = $(".ab-qf-box", bg), felder = $(".ab-qf-felder", bg), ja = $("[data-q=ja]", bg);
    const wert = () => st.a === "eigen" ? { a: "eigen" } : st.a === "netz" ? { a: "netz", w: st.w.trim(), l: st.l.trim(), u: st.u.trim() } : { a: "buch", t: st.t.trim(), s: st.s.trim().replace(/^S\.\s*/, "") };
    const stand = () => {
      const x = wert(), t = AB.bq.text(x); ja.disabled = x.a !== "eigen" && !(x.a === "buch" ? x.t : x.w || x.u);
      $(".ab-qf-so", bg).innerHTML = x.a === "eigen" ? "Auf dem Blatt erscheint keine Quelle." : ja.disabled ? "" : `So steht es auf dem Blatt: <b>Bild: ${esc(t)}</b>`;
    };
    const feld = (k, l, p, extra = "") => `<label class="ab-qf-f f-${k}"><span>${l}</span><input data-f="${k}" value="${esc(st[k])}" placeholder="${esc(p)}" autocomplete="off" spellcheck="false" ${extra}></label>`;
    const bauen = fokus => {
      $$("[data-art]", bg).forEach(b => { const an = b.dataset.art === st.a; b.classList.toggle("an", an); b.setAttribute("aria-pressed", an); });
      felder.innerHTML = st.a === "buch" ? feld("t", "Buch oder Heft", "Titel oder Autor suchen, oder frei eintragen") + feld("s", "Seite", "29") + `<div class="ab-qf-liste" hidden></div>`
        : st.a === "netz" ? feld("u", "Adresse", "https://…", 'inputmode="url"') + feld("w", "Urheber", "Name") + feld("l", "Lizenz", "CC BY 4.0", 'list="abQfLiz"') + `<datalist id="abQfLiz">${LIZENZEN.map(x => `<option value="${x}">`).join("")}</datalist>` : "";
      stand(); if (fokus) (matchMedia("(pointer: coarse)").matches ? $(`[data-art="${st.a}"]`, bg) : $("input", felder) || ja).focus();
    };
    const zu = r => {
      offen = false; removeEventListener("keydown", taste, true); removeEventListener("hashchange", weg); bg.remove();
      if (r) merken(r); vorher?.isConnected && vorher.focus?.({ preventScroll: true }); fertig(r);
    };
    const weg = () => zu(undefined);
    let nr = 0;
    const vorschlagen = async () => {
      const l = $(".ab-qf-liste", bg); if (!l) return; const n = ++nr, treffer = await suche(st.t);
      if (n !== nr || !l.isConnected) return;
      l.hidden = !treffer.length || treffer.some(b => b.t === st.t); l.innerHTML = treffer.map(b => `<button type="button" data-werk="${esc(b.t)}"><b>${esc(b.t)}</b><span>${esc(b.titel)}</span></button>`).join("");
    };
    const taste = e => {   // solange das Fenster offen ist, kommen keine Tasten beim Editor an
      e.stopImmediatePropagation();
      if (e.key === "Escape") { e.preventDefault(); const l = $(".ab-qf-liste:not([hidden])", bg); if (l) l.hidden = true; else zu(undefined); }
      else if (e.key === "Enter" && e.target.matches?.(".ab-qf input")) { e.preventDefault(); const l = $(".ab-qf-liste:not([hidden]) button", bg); if (e.target.dataset.f === "t" && l) l.click(); else if (!ja.disabled) zu(wert()); }
      else if (e.key === "Tab") { const z = $$("button:not([disabled]), input", box).filter(x => x.offsetParent), i = z.indexOf(document.activeElement); e.preventDefault(); z[(i + (e.shiftKey ? -1 : 1) + z.length) % z.length].focus(); }
    };
    addEventListener("keydown", taste, true); addEventListener("hashchange", weg);
    bg.addEventListener("paste", e => e.stopPropagation());
    bg.addEventListener("input", e => { const k = e.target.dataset?.f; if (!k) return; st[k] = e.target.value; stand(); if (k === "t") vorschlagen(); });
    bg.onpointerdown = e => { if (e.target === bg) { e.preventDefault(); zu(undefined); } };
    bg.onclick = e => {
      e.stopPropagation();
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.vor) return zu(vorschlaege[+b.dataset.vor].x);
      if (b.dataset.art) { st.a = b.dataset.art; bauen(true); return; }
      if (b.dataset.werk) { st.t = b.dataset.werk; bauen(); $('[data-f="s"]', bg).focus(); return; }
      if (b.dataset.q === "ja") zu(wert()); else if (b.dataset.q === "weiss") zu(null); else if (b.dataset.q === "zu") zu(undefined);
    };
    bauen(true); werke();
  });
}
return { frage };
})();
