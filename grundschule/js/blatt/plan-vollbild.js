/* Vollbild-Planer für Wochenplan und Laufzettel/Stationskarten (plan/WOCHENPLAN_VOLLBILD_PLAN.md)
   Liste: alle Spalten nebeneinander, das echte Blatt live daneben, Wochenschalter, eigene Spalten, alte Wochen und Aufgabenspeicher.
   Karten (Stationen): Stationsliste links, große Karte wie gedruckt zum Hineinschreiben, Daumen aller Karten unten.
   Zeilen, Tastatur, Vorschläge und Ziehen kommen aus dem Zeilen-Editor (AB.zeilenBinden) – dieselbe Bedienung wie in der Seitenleiste.
   Aufruf aus dem Editor: AB.planVollbild(bausteinId, ctx, ansicht) mit ctx = { doc(), merken, geaendert, rueck, vor, meldung, stationenDazu, zu }. */
(() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const P = {
  person: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.9-3.6 4-5.5 7.5-5.5s6.6 1.9 7.5 5.5",
  zurueck: "M15 6l-6 6 6 6", links: "M14 7l-5 5 5 5", rechts: "M10 7l5 5-5 5",
  undo: "M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11", redo: "M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13",
  verlauf: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2", speicher: "M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM8 9h8M8 13h8M8 17h5",
  liste: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01", karten: "M5 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM20 8v11a2 2 0 0 1-2 2H8",
  sortieren: "M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4", plus: "M12 5v14M5 12h14", suche: "M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM16 16l4.5 4.5",
  blatt: "M6 3h9l4 4v14H6zM14 3v5h5", pfeil: "M6 9l6 6 6-6", x: "M6 6l12 12M18 6L6 18",
  wplan: "M4 4h16v16H4zM4 9h16M9 9v11M13 13h4M13 16.5h3",
  drucker: "M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z",
  pdf: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h4", word: "M6 3h9l4 4v14H6zM14 3v5h5M8.5 12l1.5 6 2-4.5 2 4.5 1.5-6",
};
const ic = (n, s = 18) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n]}"/></svg>`;
const IC = () => AB.zeilenIC || {};
const istWahl = s => /^(w|wahl|★|\*)$/i.test(String(s || "").trim());
const SOZ = [["allein", "Einzelarbeit"], ["partner", "Partnerarbeit"], ["gruppe", "Gruppenarbeit"]];
const MONATE = ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sep.", "Okt.", "Nov.", "Dez."];
const FAECHER = () => AB.PLAN_VORSCHLAG?.fach || [];

let W = null;   // { id, ctx, ansicht, wurzel, aktiv, speicher, vorschauAn, such, fach }
const doc = () => W.ctx.doc();
const B = () => doc()?.bs.find(x => x.id === W.id);
const nVon = b => Math.max(6, ...(b.spalten || []).map(s => +s.i + 1), b.tag ? 7 : 0);
const rows = b => AB.pipeZeilen(b.zeilen, nVon(b));
const wp = b => b.typ === "wochenplan";
const pwI = b => wp(b) ? 3 : 1;
const leerZeile = b => { const z = Array(nVon(b)).fill(""); z[pwI(b)] = "P"; return z; };

/* ---------- Spalten der Liste (gleiche Beschreibung wie im Zeilen-Editor, alle auf einer Zeile) ---------- */
function spalten(b) {
  const out = [];
  if (wp(b)) {
    out.push({ i: 0, art: "vor", l: "Fach", vor: "fach", ton: true, w: "132px" });
    out.push({ i: 1, art: "text", l: "Aufgabe", haupt: true, vor: "aufgabe", w: "minmax(180px,1fr)" });
    if (b.material !== false) out.push({ i: 2, art: "vor", l: "Material", vor: "material", w: "minmax(100px,.45fr)", aus: "material" });
    if (b.sozial) out.push({ i: 4, art: "soz", l: "Sozialform", w: "96px", aus: "sozial" });
    if (b.zeit) out.push({ i: 5, art: "zahl", l: "Min.", w: "56px", aus: "zeit" });
    if (b.tag) out.push({ i: 6, art: "wahl", l: "Tag", o: "Mo, Di, Mi, Do, Fr", w: "70px", aus: "tag" });
  } else {
    out.push({ i: 0, art: "text", l: "Station", haupt: true, vor: "station", w: "minmax(170px,.9fr)" });
    out.push({ i: 2, art: "lang", l: "Auftrag", w: "minmax(220px,1.4fr)" });
    out.push({ i: 3, art: "vor", l: "Material", vor: "material", w: "150px" });
    out.push({ i: 4, art: "soz", l: "Sozialform", w: "104px" });
    out.push({ i: 5, art: "zahl", l: "Min.", w: "62px" });
  }
  for (const s of b.spalten || []) out.push({ i: +s.i, art: s.art === "wahl" ? "wahl" : s.art === "box" ? "box" : "eigen", l: s.name || "Neue Spalte", o: s.o, w: s.art === "wahl" ? "84px" : s.art === "box" ? "minmax(64px,auto)" : "minmax(90px,.4fr)", eigen: s.id });
  out.unshift({ i: pwI(b), art: "pw", l: "", w: "30px" });   // Pflicht/Wahl vorne – wie ein Aufzählungszeichen, nie abgeschnitten
  return out;
}
const feld = (b, sp) => ({ k: "zeilen", n: nVon(b), sp, leerZeile: leerZeile(b) });

const rid = (t, r) => t?.[AB.PLAN_ID] || r;   // Zeilen-Kennung (Zettel bleiben an der Aufgabe)
function zelle(s, t, r) {
  const v = t[s.i] ?? "", ph = esc(s.l), I = IC(), id = r == null ? "" : ` id="pvc-${rid(t, r)}-${s.i}"`;
  if (s.art === "pw") { const w = istWahl(v); return `<div class="pv-c mitte"${id}><button tabindex="-1" class="ab-zl-pw${w ? " w" : ""}" data-pw="${s.i}" data-tip="${w ? "Wahlaufgabe" : "Pflichtaufgabe"}">${w ? I.wahl : I.pflicht}</button></div>`; }
  if (s.art === "box") return `<div class="pv-c mitte"${id}><span class="pv-box" data-tip="Kästchen zum Ankreuzen"></span></div>`;
  if (s.art === "soz") return `<div class="pv-c"${id}><div class="ab-zl-soz" data-soz="${s.i}">${SOZ.map(([k, n]) => `<button tabindex="-1" data-v="${(v || "") === k ? "" : k}" class="${(v || "") === k ? "an" : ""}" data-tip="${n}">${AB.zeilenSym(k)}</button>`).join("")}</div></div>`;
  if (s.art === "wahl") { const o = ["", ...String(s.o || "").split(",").map(x => x.trim()).filter(Boolean)]; if (v && !o.includes(v)) o.push(v); return `<div class="pv-c"${id}><select class="ab-zl-in pv-wahl" data-sp="${s.i}">${o.map(x => `<option value="${esc(x)}"${x === v ? " selected" : ""}>${x ? esc(x) : "–"}</option>`).join("")}</select></div>`; }
  if (s.haupt || s.art === "lang") return `<div class="pv-c"${id}><textarea class="ab-zl-in${s.haupt ? " haupt" : ""}" rows="1" data-sp="${s.i}"${s.vor ? ` data-vor="${s.vor}"` : ""} placeholder="${ph}" spellcheck="true">${esc(v)}</textarea></div>`;
  if (s.art === "vor") {
    const ton = s.ton ? AB.fachTon?.(v) : null, inp = `<input type="text" class="ab-zl-in" data-sp="${s.i}" data-vor="${s.vor}" placeholder="${ph}" value="${esc(v)}" autocomplete="off" spellcheck="false">`;
    return `<div class="pv-c"${id}>${s.ton ? `<span class="ab-zl-fach${ton ? " ton" : ""}" style="${ton ? `--ton:${ton}` : ""}">${inp}</span>` : inp}</div>`;
  }
  return `<div class="pv-c${s.art === "zahl" ? " mitte" : ""}"${id}><input type="text" class="ab-zl-in${s.art === "zahl" ? " zahl" : ""}" data-sp="${s.i}" placeholder="${ph}" value="${esc(v)}" ${s.art === "zahl" ? 'inputmode="numeric"' : ""} autocomplete="off"></div>`;
}
const zeileHtml = (sp, t, r, mitNr = true) => `<div class="ab-zl-z pv-z" data-r="${r}" id="pvz-${rid(t, r)}"><span class="ab-zl-griff" data-tip="Ziehen zum Umsortieren">${IC().griff}</span>${mitNr ? `<span class="pv-nr">${r + 1}</span>` : ""}${sp.map(s => zelle(s, t, r)).join("")}
  <div class="pv-akt"><button tabindex="-1" data-kopie data-tip="Duplizieren">${IC().kopie}</button><button tabindex="-1" data-weg data-tip="Löschen">${IC().muell}</button></div></div>`;

/* ---------- Gerüst ---------- */
function wocheHtml(b) {
  const mo = AB.planWoche.montag(b), fr = new Date(mo); fr.setDate(fr.getDate() + 4);
  const dat = mo.getMonth() === fr.getMonth() ? `${mo.getDate()}.–${fr.getDate()}. ${MONATE[fr.getMonth()]}` : `${mo.getDate()}. ${MONATE[mo.getMonth()]} – ${fr.getDate()}. ${MONATE[fr.getMonth()]}`;
  return `<div class="pv-woche"><button data-pv="wl" data-tip="Woche davor">${ic("links")}</button><span>KW ${AB.planWoche.kw(mo)}<small>${dat}</small></span><button data-pv="wr" data-tip="Nächste Woche">${ic("rechts")}</button></div>`;
}
function kopfHtml(b) {
  const name = wp(b) ? "Wochenplan" : "Stationen", unter = wp(b) ? "" : `<small>Laufzettel + ${rows(b).length} Karten</small>`;
  return `<div class="pv-kopf" id="pvKopf"><button class="pv-zurueck" data-pv="zu">${ic("zurueck")}Blatt</button>
    <span class="pv-titel"><span class="pv-ic">${ic(wp(b) ? "wplan" : "karten", 17)}</span>${name}${unter}</span>
    ${wp(b) ? (g => `<button class="pv-fuer${g.text ? "" : " leer"}" data-pv="fuer" id="pvFuer" data-tip="Für wen ist der Plan?">${ic("person", 14)}${fuerText(g)}</button>`)(AB.planGruppeDoc(doc()) || AB.planGruppe({})) : ""}
    <div class="pv-sp"></div>${wp(b) ? wocheHtml(b) : ""}<div class="pv-sp"></div>
    ${wp(b) ? "" : `<div class="pv-seg" data-pv-ansicht><button data-v="liste" class="${W.ansicht !== "karten" ? "an" : ""}">${ic("liste", 15)}Laufzettel</button><button data-v="karten" class="${W.ansicht === "karten" ? "an" : ""}">${ic("karten", 15)}Karten</button></div>`}
    <button class="pv-vtog" data-pv="vorschau" data-tip="Vorschau">${ic("blatt")}</button>
    <span class="pv-ikn"><button data-pv="drucken" data-tip="Drucken oder speichern">${ic("drucker")}</button><button data-pv="undo" data-tip="Rückgängig (Strg+Z)">${ic("undo")}</button><button data-pv="redo" data-tip="Wiederholen (Strg+Y)">${ic("redo")}</button></span>
    <button class="pv-fertig" data-pv="zu">Fertig</button></div>`;
}
/* Spalten der Liste (an/aus im Tabellenkopf) und Einstellungen nur fürs Blatt (unter der Vorschau) */
const SPALTEN_AN = { wochenplan: [["material", "Material", b => b.material !== false], ["sozial", "Sozialform"], ["zeit", "Zeit (Minuten)"], ["tag", "Tag (Mo–Fr)"]], laufzettel: [] };
const CHIPS = {
  wochenplan: [["kopf", "Name und Woche", b => b.kopf !== false], ["abhaken", "Abhaken Mo–Fr", b => b.abhaken === "tage"], ["kontrolle", "geprüft", b => b.kontrolle !== false], ["gefuehl", "Smileys"],
    ["fachFarbe", "Fächer farbig"], ["legende", "Legende", b => b.legende !== false], ["eltern", "Unterschrift Eltern"]],
  laufzettel: [["kopf", "Name", b => b.kopf !== false], ["sozial", "Spalte Sozialform"], ["kontrolle", "geprüft", b => b.kontrolle !== false], ["gefuehl", "Smileys", b => b.gefuehl !== false], ["legende", "Legende", b => b.legende !== false]],
};
const chipAn = (b, c) => c[2] ? c[2](b) : !!b[c[0]];
function chipSetze(b, c) {
  const an = !chipAn(b, c);
  if (c[0] === "abhaken") b.abhaken = an ? "tage" : "erledigt";
  else b[c[0]] = an;
}
const ART_N = { text: "Text", box: "Ankreuzen", wahl: "Auswahl" };
function listeHtml(b) {
  const sp = spalten(b), R = rows(b), grid = `14px 22px ${sp.map(s => s.w).join(" ")} 58px`;
  const kopf = s => s.eigen ? `<button class="pv-kz eigen" data-spalte="${s.eigen}" data-tip="Spalte bearbeiten">${esc(s.l)}${ic("pfeil", 12)}</button>`
    : s.aus ? `<span class="pv-kz">${esc(s.l)}<button class="pv-kz-x" data-spaus="${s.aus}" data-tip="Spalte ausblenden">${ic("x", 12)}</button></span>` : esc(s.l);
  return `<div class="pv-platz" id="pvPlatz" hidden></div><div class="pv-tab" id="pvTab" style="--pv-grid:${grid}">
    <div class="pv-z pv-kopfz"><span></span><span></span>${sp.map(s => `<div class="pv-c${s.art === "pw" || s.art === "zahl" || s.art === "box" ? " mitte" : ""}">${kopf(s)}</div>`).join("")}<div class="pv-c mitte"><button class="pv-kz-plus" data-pv="spaltenPop" data-tip="Spalte hinzufügen">${ic("plus", 15)}</button></div></div>
    <div class="ab-zl pv-zl" data-zeilen="zeilen"><div class="ab-zl-liste">${R.map((t, r) => zeileHtml(sp, t, r)).join("")}</div>
      <button class="ab-zl-neu pv-neu" data-neu>${ic("plus", 15)}${wp(b) ? "Aufgabe" : "Station"}</button></div></div>`;
}
function summe(b) {
  const R = rows(b), p = pwI(b), w = R.filter(t => istWahl(t[p])).length, min = R.reduce((a, t) => a + (parseFloat(String(t[5]).replace(",", ".")) || 0), 0);
  return `${R.length} ${wp(b) ? (R.length === 1 ? "Aufgabe" : "Aufgaben") : (R.length === 1 ? "Station" : "Stationen")} · ${R.length - w} Pflicht · ${w} Wahl${min ? ` · ca. ${Math.round(min)} Min.` : ""}`;
}
function fussHtml(b) {
  return `<div class="pv-fuss" id="pvFuss">${wp(b) ? `<button class="pv-knopf" data-pv="wochen">${ic("verlauf", 16)}Aus anderer Woche übernehmen</button>` : ""}
    <button class="pv-knopf pv-nur-schmal" data-pv="spaltenPop">${ic("plus", 16)}Spalten</button><button class="pv-knopf${W.speicher ? " an" : ""}" data-pv="speicher">${ic("speicher", 16)}Aufgabenspeicher</button>${wp(b) ? `<button class="pv-knopf" data-pv="sortFach">${ic("sortieren", 16)}Nach Fach sortieren</button>` : ""}<div class="pv-sp"></div><span class="pv-summe">${summe(b)}</span></div>`;
}
function vorschauHtml(b) {
  return `<aside class="pv-vor" id="pvVor"><div class="pv-vkopf"><span class="pv-lbl">Auf dem Blatt</span><div class="pv-sp"></div>${wp(b) ? `<span class="pv-hell">Leere Zeilen</span><span class="pv-stepper"><button data-pv="leer-">−</button><b>${+b.leer || 0}</b><button data-pv="leer+">+</button></span>` : ""}</div>
    <div class="pv-blattopt" id="pvBlattopt">${CHIPS[b.typ].map((c, i) => `<button class="pv-chip${chipAn(b, c) ? " an" : ""}" data-chip="${i}" id="pvchip-${c[0]}"><i></i>${c[1]}</button>`).join("")}</div>
    <div class="pv-blatt"></div></aside>`;
}

/* ---------- Aufgabenspeicher: Aufgaben aus allen gespeicherten Blättern (auch frühere Wochen), häufige zuerst ---------- */
function speicherDaten(b) {
  const m = new Map(), jetzt = new Set(rows(b).map(t => (t[0] + "|" + t[1]).toLowerCase()));
  const alle = [...(window.ABSpeicher?.liste?.() || [])]; if (!alle.some(d => d.id === doc().id)) alle.push(doc());
  for (const d of alle) for (const x of d.bs || []) if (x.typ === b.typ) {
    for (const z of [x.zeilen, ...Object.values(x.plaene || {}).map(p => p.zeilen)]) for (const t of AB.pipeZeilen(z, 6)) {
      if (!String(t[wp(b) ? 1 : 0] || "").trim()) continue;
      const key = (t[0] + "|" + t[1]).toLowerCase(); if (jetzt.has(key)) continue;
      const e = m.get(key) || { t: t.slice(0, 6), n: 0 }; e.n++; m.set(key, e);
    }
  }
  return [...m.values()].sort((a, c) => c.n - a.n || String(a.t[0]).localeCompare(c.t[0], "de"));
}
function speicherHtml(b) {
  const alle = speicherDaten(b), q = (W.such || "").toLowerCase(), faecher = wp(b) ? [...new Set(alle.map(e => e.t[0]).filter(Boolean))] : [];
  const l = alle.filter(e => (!W.fach || e.t[0] === W.fach) && (!q || e.t.join(" ").toLowerCase().includes(q))).slice(0, 80);
  return `<aside class="pv-speicher" id="pvSpeicher"><div class="pv-sp-kopf"><span class="pv-lbl">Aufgabenspeicher</span><button data-pv="speicher" data-tip="Schließen">${ic("x", 16)}</button></div>
    <label class="pv-such">${ic("suche", 16)}<input type="search" data-pv-such placeholder="Suchen" value="${esc(W.such || "")}"></label>
    ${faecher.length > 1 ? `<div class="pv-fchips"><button data-fach="" class="${!W.fach ? "an" : ""}">Alle</button>${faecher.map(f => `<button data-fach="${esc(f)}" class="${W.fach === f ? "an" : ""}"><i style="background:${AB.fachTon?.(f) || "#ddd"}"></i>${esc(f)}</button>`).join("")}</div>` : ""}
    <div class="pv-sp-liste">${l.map((e, i) => wp(b)
      ? `<button class="pv-sp-it" data-sp-it="${alle.indexOf(e)}"><i style="background:${AB.fachTon?.(e.t[0]) || "#eee"}"></i><span><b>${esc(e.t[1])}</b><small>${esc([e.t[0], e.t[2]].filter(Boolean).join(" · "))}${e.n > 1 ? ` · ${e.n}×` : ""}</small></span>${ic("plus", 15)}</button>`
      : `<button class="pv-sp-it" data-sp-it="${alle.indexOf(e)}"><span><b>${esc(e.t[0])}</b><small>${esc(String(e.t[2] || "").replace(/\n/g, " ").slice(0, 70))}</small></span>${ic("plus", 15)}</button>`).join("")
      || `<p class="pv-leer">${q || W.fach ? "Nichts gefunden" : "Hier erscheinen Aufgaben aus deinen anderen Plänen"}</p>`}</div></aside>`;
}

/* ---------- Stationen: große Karte ---------- */
const stationskarten = b => doc().bs.filter(x => x.typ === "stationskarte" && x.quelle === "laufzettel" && (x.lz === b.id || !x.lz));
function kartenHtml(b) {
  const R = rows(b), a = Math.max(0, Math.min(W.aktiv || 0, R.length - 1)), t = R[a] || leerZeile(b), sk = stationskarten(b)[0], halb = (sk?.hoehe || "halb") !== "ganz";
  const sp = [{ i: 0, art: "text", l: "Station", haupt: true, vor: "station", w: "1fr" }, { i: 1, art: "pw", l: "", w: "34px" }];
  return `<div class="pv-haupt karten" id="pvKarten">
    <aside class="pv-stliste"><span class="pv-lbl">Stationen</span>
      <div class="ab-zl pv-zl" data-zeilen="zeilen"><div class="ab-zl-liste">${R.map((z, r) => `<div class="ab-zl-z pv-st${r === a ? " aktiv" : ""}" data-r="${r}" id="pvst-${rid(z, r)}"><span class="ab-zl-griff">${IC().griff}</span><span class="pv-stnr">${r + 1}</span>${sp.map(s => zelle(s, z, r)).join("")}</div>`).join("")}</div>
        <button class="ab-zl-neu pv-neu" data-neu>${ic("plus", 15)}Station</button></div>
      <span class="pv-lbl" style="margin-top:14px">Karten auf dem Blatt</span>
      ${sk ? `<div class="pv-seg klein" data-pv-groesse><button data-v="halb" class="${halb ? "an" : ""}">½ Seite</button><button data-v="ganz" class="${halb ? "" : "an"}">Ganze Seite</button></div>`
        : `<button class="pv-knopf" data-pv="kartenDazu">${ic("plus", 15)}Stationskarten aufs Blatt</button>`}
    </aside>
    <section class="pv-kmitte">
      ${R.length ? `<div class="pv-karte${halb ? "" : " ganz"}" data-karte="${a}" id="pvKarte-${rid(t, a)}">
        <div class="pv-k-kopf"><span class="pv-k-nr">${a + 1}${istWahl(t[1]) ? `<i>${IC().wahl}</i>` : ""}</span>
          <input class="pv-k-titel" data-kf="0" value="${esc(t[0])}" placeholder="Name der Station" spellcheck="true">
          <div class="pv-k-soz">${SOZ.map(([k, n]) => `<button data-ksoz="${(t[4] || "") === k ? "" : k}" class="${(t[4] || "") === k ? "an" : ""}" data-tip="${n}">${AB.zeilenSym(k)}</button>`).join("")}</div></div>
        <div class="pv-k-trenn"></div>
        <textarea class="pv-k-auftrag" data-kf="2" placeholder="Auftrag für die Kinder" spellcheck="true">${esc(t[2])}</textarea>
        <div class="pv-k-fuss"><label>${AB.zeilenSym("material")}<input data-kf="3" value="${esc(t[3])}" placeholder="Material"></label>
          <label class="zeit">${AB.zeilenSym("zeit")}<input data-kf="5" value="${esc(t[5])}" placeholder="–" inputmode="numeric"><span>Min.</span></label></div>
      </div>` : `<p class="pv-leer">Noch keine Station – links eine anlegen</p>`}
      <div class="pv-daumen">${R.map((z, r) => `<button class="pv-dm${r === a ? " an" : ""}" data-dm="${r}" id="pvdm-${rid(z, r)}"><span>${r + 1}</span><b>${esc(z[0] || "…")}</b><i></i></button>`).join("")}
        <button class="pv-dm lz" data-pv-ansicht-zu="liste"><span>${ic("liste", 13)}</span><b>Laufzettel</b><i></i></button></div>
    </section></div>`;
}

/* ---------- Zeichnen ---------- */
function bauen() {
  const b = B(); if (!b) { zu(); return; }
  if (AB.planIds?.(b)) W.ctx.geaendert(false);   // neue Zeilen bekommen ihre Kennung (ohne Rückgängig-Schritt)
  const karten = !wp(b) && W.ansicht === "karten";
  W.wurzel.className = `pv${W.speicher ? " mit-speicher" : ""}${W.vorschauAn ? " vorschau-an" : ""}${karten ? " ist-karten" : ""}${innerWidth < 1000 ? " schmal" : ""}`;
  W.wurzel.innerHTML = kopfHtml(b) + (karten ? kartenHtml(b)
    : `<div class="pv-haupt">${W.speicher ? speicherHtml(b) : ""}<div class="pv-links">${listeHtml(b)}${fussHtml(b)}</div>${vorschauHtml(b)}</div>`);
  binden(b);
  if (!karten) vorschau();
}
let vT = 0;
function vorschau() {
  clearTimeout(vT); vT = setTimeout(() => {
    const box = W && $(".pv-blatt", W.wurzel); if (!box) return;
    const d = doc(); let L;
    try { L = AB.layout(d, { loes: false }); } catch (e) { console.error(e); return; }
    const seiten = L.seiten.filter(p => p.stuecke.some(st => st.b.id === W.id));
    box.innerHTML = (seiten.length ? seiten : L.seiten.slice(0, 1)).slice(0, 3).map(p => `<div class="pv-seite" style="aspect-ratio:${p.W || L.W}/${p.H || L.H}">${AB.seiteSvg(L, p, d, { id: "pv" + p.nr })}</div>`).join("");
    platzPruefen(L);
  }, 120);
}
/* ---------- Passt der Plan? Über eine Seite hinaus oder Aufgabenspalte zu schmal → Querformat oder kleinere Schrift vorschlagen ---------- */
function messen(d, L) {
  L = L || AB.layout(d, { loes: false });
  const seiten = L.seiten.filter(p => p.stuecke.some(st => st.b.id === W.id)), st = seiten[0]?.stuecke.find(x => x.b.id === W.id);
  const r = st?.r || {};
  return { seiten: seiten.length, eng: !!(r.platzEng || r.eng || (r.autoSk && r.autoSk < .97)), quer: seiten[0]?.fmt === "quer" };
}
/* Querformat für den Abschnitt des Bausteins (wie der Format-Knopf an der Seite: der nächste Abschnitt behält sein Format) */
function formatSetzen(d, fmt) {
  const i = d.bs.findIndex(x => x.id === W.id); let start = -1;
  for (let j = i - 1; j >= 0; j--) if (AB.B[d.bs[j].typ]?.umbruch) { start = j; break; }
  const alt = start < 0 ? (d.s.format === "quer" ? "quer" : "hoch") : (d.bs[start].fmt || (d.s.format === "quer" ? "quer" : "hoch"));
  const naechst = d.bs.findIndex((x, j) => j > i && AB.B[x.typ]?.umbruch); if (naechst >= 0 && !d.bs[naechst].fmt) d.bs[naechst].fmt = alt;
  if (start < 0) d.s.format = fmt; else d.bs[start].fmt = fmt;
}
let pT = 0;
function platzPruefen(L) {
  clearTimeout(pT); pT = setTimeout(() => {
    const box = W && $(".pv-platz", W.wurzel); if (!box) return;
    const d = doc(), jetzt = messen(d, L);
    if (jetzt.seiten <= 1 && !jetzt.eng) { box.hidden = true; return; }
    const klon = fn => { const c = JSON.parse(JSON.stringify(d)); fn(c); return c; }, gut = m => m.seiten <= 1 && !m.eng;
    const vor = [];
    if (!jetzt.quer) { const q = messen(klon(c => formatSetzen(c, "quer"))); if (gut(q) || (jetzt.eng && !q.eng && q.seiten <= jetzt.seiten)) vor.push({ a: "quer", t: "Querformat", gut: gut(q) }); }
    // weniger leere Zeilen: so wenige wie nötig weglassen
    const l0 = +B().leer || 0;
    if (jetzt.seiten > 1 && l0 > 0) for (let l = l0 - 1; l >= 0; l--) { if (gut(messen(klon(c => { c.bs.find(y => y.id === W.id).leer = l; })))) { vor.push({ a: "leer", g: l, t: l ? `Nur ${l} leere ${l === 1 ? "Zeile" : "Zeilen"}` : "Ohne leere Zeilen", gut: true }); break; } }
    // kleinere Schrift: zuerst nur im Plan (Faktor fs am Baustein), sonst fürs ganze Blatt
    const g0 = +d.s.groesse || 15, fs0 = +B().fs || 1, gJetzt = Math.round(g0 * fs0);
    const imPlan = (c, g) => { const x = c.bs.find(y => y.id === W.id); x.fs = Math.round(g / g0 * 1000) / 1000; };
    for (let g = gJetzt - 1; g >= Math.max(10, gJetzt - 5); g--) { if (gut(messen(klon(c => imPlan(c, g))))) { vor.push({ a: "plan", g, t: `Schrift ${g} im Plan`, gut: true }); break; } }
    if (!vor.some(v => v.a === "plan")) for (let g = g0 - 1; g >= Math.max(10, g0 - 5); g--) { if (gut(messen(klon(c => { c.s.groesse = g; })))) { vor.push({ a: "schrift", g, t: `Schrift ${g} fürs ganze Blatt`, gut: true }); break; } }
    const was = jetzt.seiten > 1 ? `Der Plan läuft über ${jetzt.seiten} Seiten` : "Die Aufgaben-Spalte wird sehr schmal";
    box.innerHTML = `<span>${ic("blatt", 16)}${was}</span><div class="pv-sp"></div>${vor.map(v => `<button data-platz="${v.a}" data-g="${v.g || ""}">${v.t}</button>`).join("") || `<small>${jetzt.seiten > 1 ? "Passt auch mit kleinerer Schrift nicht – weniger Zeilen oder eine zweite Seite" : "Weniger Spalten helfen"}</small>`}`;
    box.hidden = false;
  }, 250);
}
function teilNeu() {   // nach Tippen: Vorschau, Summe, in der Kartenansicht Titel auf Karte und Daumen
  const b = B(); if (!b) return;
  const s = $(".pv-summe", W.wurzel); if (s) s.textContent = summe(b);
  if (W.ansicht === "karten") { const R = rows(b), a = W.aktiv || 0, t = $(".pv-k-titel", W.wurzel); if (t && document.activeElement !== t) t.value = R[a]?.[0] || ""; $$(".pv-dm[data-dm] b", W.wurzel).forEach((x, i) => { x.textContent = R[i]?.[0] || "…"; }); }
  vorschau();
}
const geaendert = (struktur) => { W.ctx.geaendert(!!struktur); if (struktur) bauen(); else teilNeu(); };

function binden(b) {
  const w = W.wurzel;
  // Zeilen (Liste oder Stationsliste): Bedienung aus dem Zeilen-Editor
  $$("[data-zeilen]", w).forEach(el => {
    const sp = W.ansicht === "karten" && !wp(b) ? [{ i: 0, art: "text", l: "Station", haupt: true, vor: "station" }, { i: 1, art: "pw" }] : spalten(b);
    AB.zeilenBinden(el, b, feld(b, sp), { vorher: z => W.ctx.merken(z), nachher: st => geaendert(st) });
  });
  // Stationsliste: Klick oder Fokus wählt die Karte
  $$(".pv-st", w).forEach(z => z.addEventListener("focusin", () => karteWaehlen(+z.dataset.r, true)));
  $$(".pv-st", w).forEach(z => z.addEventListener("click", e => { if (!e.target.closest("button, textarea, input")) karteWaehlen(+z.dataset.r); }));
}
function karteWaehlen(r, leise) {
  if (W.aktiv === r) return; W.aktiv = r;
  if (leise) {   // Fokus bleibt in der Liste: nur Karte und Markierung tauschen
    const b = B(), neu = document.createElement("div"); neu.innerHTML = kartenHtml(b);
    $(".pv-kmitte", W.wurzel).replaceWith($(".pv-kmitte", neu));
    $$(".pv-st", W.wurzel).forEach(z => z.classList.toggle("aktiv", +z.dataset.r === r));
  } else bauen();
}

/* ---------- Klicks und Eingaben im Planer ---------- */
function klick(e) {
  const b = B(); if (!b) return;
  // nur Elemente im Planer zählen (body trägt z. B. data-fach)
  const t = e.target, nah = sel => { const el = t.closest(sel); return el && W.wurzel.contains(el) ? el : null; }, a = nah("[data-pv]")?.dataset.pv;
  if (a === "zu") return zu();
  if (a === "undo") { W.ctx.rueck(); return bauen(); }
  if (a === "redo") { W.ctx.vor(); return bauen(); }
  if (a === "wl" || a === "wr") {
    const n = a === "wl" ? -1 : 1;
    if (AB.planWoche.hat(b, n) || !rows(b).length) { W.ctx.merken(); AB.planWoche.wechsel(b, n); return geaendert(true); }
    return neueWochePop(nah("[data-pv]"), n);   // Woche ist noch leer: übernehmen, nur Fächer oder leer?
  }
  if (a === "spaltenPop") return spaltenPop(nah("[data-pv]"));
  if (a === "drucken") return druckPop(nah("[data-pv]"));
  if (a === "fuer") return fuerPop(nah("[data-pv]"));
  if (a === "vorschau") { W.vorschauAn = !W.vorschauAn; return bauen(); }
  if (a === "speicher") { W.speicher = !W.speicher; return bauen(); }
  if (a === "leer-" || a === "leer+") { W.ctx.merken(); b.leer = Math.max(0, Math.min(10, (+b.leer || 0) + (a === "leer+" ? 1 : -1))); return geaendert(true); }
  if (a === "sortFach") {
    W.ctx.merken(); const ord = f => { const i = FAECHER().findIndex(x => x.toLowerCase() === String(f).trim().toLowerCase()); return i < 0 ? 99 : i; };
    const R = rows(b).map((z, i) => [z, i]).sort((x, y) => ord(x[0][0]) - ord(y[0][0]) || String(x[0][0]).localeCompare(y[0][0], "de") || x[1] - y[1]).map(x => x[0]);
    b.zeilen = AB.pipeText(R); return geaendert(true);
  }
  if (a === "spalte") { W.ctx.merken(); const s = AB.planNeueSpalte(b, wp(b) ? 7 : 6); b.spalten = [...(b.spalten || []), s]; geaendert(true); return spaltePop(s.id, true); }
  if (a === "wochen") return wochenPop(nah("[data-pv]"));
  if (a === "kartenDazu") { W.ctx.stationenDazu(b.id); W.ctx.geaendert(true); return bauen(); }
  const chip = nah("[data-chip]"); if (chip) { W.ctx.merken(); chipSetze(b, CHIPS[b.typ][+chip.dataset.chip]); return geaendert(true); }
  const spc = nah("[data-spalte]"); if (spc) return spaltePop(spc.dataset.spalte);
  const spa = nah("[data-spaus]"); if (spa) { W.ctx.merken(); b[spa.dataset.spaus] = false; return geaendert(true); }
  const ans = nah("[data-pv-ansicht] [data-v]") || nah("[data-pv-ansicht-zu]"); if (ans) { W.ansicht = ans.dataset.v || ans.dataset.pvAnsichtZu; return bauen(); }
  const gr = nah("[data-pv-groesse] [data-v]"); if (gr) { W.ctx.merken(); stationskarten(b).forEach(x => { x.hoehe = gr.dataset.v; }); return geaendert(true); }
  const dm = nah("[data-dm]"); if (dm) return karteWaehlen(+dm.dataset.dm);
  const pl = nah("[data-platz]"); if (pl) {
    W.ctx.merken(); const d = doc(), w = pl.dataset.platz, g = +pl.dataset.g;
    if (w === "quer") formatSetzen(d, "quer"); else if (w === "leer") b.leer = g; else if (w === "plan") b.fs = Math.round(g / (+d.s.groesse || 15) * 1000) / 1000; else d.s.groesse = g;
    W.ctx.meldung?.((w === "quer" ? "Querformat" : w === "leer" ? (g ? `Nur ${g} leere Zeilen` : "Ohne leere Zeilen") : w === "plan" ? `Schrift ${g} im Plan` : `Schrift ${g} für das ganze Blatt`) + " – Strg+Z macht es rückgängig");
    return geaendert(true);
  }
  const ks = nah("[data-ksoz]"); if (ks) { kartenFeld(b, 4, ks.dataset.ksoz, true); return; }
  const fb = nah("[data-fach]"); if (fb) { W.fach = fb.dataset.fach; return bauen(); }
  const it = nah("[data-sp-it]"); if (it && W.gezogen) { W.gezogen = false; return; }
  if (it) {
    const e0 = speicherDaten(b)[+it.dataset.spIt]; if (!e0) return;
    W.ctx.merken(); const R = rows(b), z = leerZeile(b); e0.t.forEach((v, i) => { if (i < 6) z[i] = v; }); if (!z[pwI(b)]) z[pwI(b)] = "P"; R.push(z); b.zeilen = AB.pipeText(R);
    geaendert(true); const neu = $(`.ab-zl-z[data-r="${R.length - 1}"]`, W.wurzel); neu?.classList.add("pv-blink"); neu?.scrollIntoView({ block: "nearest" }); return;
  }
}
/* Karte: Tippen schreibt sofort in den Laufzettel */
function kartenFeld(b, i, v, struktur) {
  W.ctx.merken(!struktur); const R = rows(b), a = W.aktiv || 0; if (!R[a]) return;
  R[a][i] = v; b.zeilen = AB.pipeText(R);
  if (struktur) return geaendert(true);
  W.ctx.geaendert(false);
  if (i === 0) { const l = $(`.pv-st[data-r="${a}"] textarea`, W.wurzel); if (l) { l.value = v; AB.zeilenWachsen?.(l); } const d = $(`.pv-dm[data-dm="${a}"] b`, W.wurzel); if (d) d.textContent = v || "…"; }
}
function eingabe(e) {
  const b = B(); if (!b) return;
  const kf = e.target.closest("[data-kf]"); if (kf) return kartenFeld(b, +kf.dataset.kf, kf.value, false);
  if (e.target.matches("[data-pv-such]")) { W.such = e.target.value; const pos = e.target.selectionStart; bauen(); const s = $("[data-pv-such]", W.wurzel); s?.focus(); s?.setSelectionRange(pos, pos); }
}

/* ---------- Eigene Spalte bearbeiten ---------- */
function spaltePop(id, neu, anker) {
  $(".pv-pop")?.remove();
  const b = B(), s = (b.spalten || []).find(x => x.id === id); if (!s) return;
  const sichtbar = el => el && el.offsetParent !== null;
  let chip = $(`[data-spalte="${id}"]`, W.wurzel); if (!sichtbar(chip)) chip = sichtbar(anker) ? anker : $('[data-pv="spaltenPop"].pv-nur-schmal', W.wurzel) || $(".pv-fuss", W.wurzel); if (!chip) return;
  const pop = document.createElement("div"); pop.className = "pv-pop";
  const inhalt = () => `<label class="pv-pf"><span>Überschrift</span><input data-sp-name value="${esc(s.name)}" placeholder="z. B. Partner, Datum, Seite"></label>
    <div class="pv-seg voll" data-sp-art>${Object.entries(ART_N).map(([k, n]) => `<button data-v="${k}" class="${s.art === k ? "an" : ""}">${n}</button>`).join("")}</div>
    <p class="pv-ph">${{ text: "In jeder Zeile eintragbar – leer gelassen schreiben die Kinder hinein.", box: "Ein leeres Kästchen in jeder Zeile.", wahl: "Feste Werte zum Auswählen, auf dem Blatt per Klick weiterschalten." }[s.art]}</p>
    ${s.art === "wahl" ? `<label class="pv-pf"><span>Werte</span><input data-sp-o value="${esc(s.o)}" placeholder="z. B. Mo, Di, Mi, Do, Fr"></label>` : ""}
    <button class="pv-weg" data-sp-weg>${IC().muell}Spalte löschen</button>`;
  pop.innerHTML = inhalt(); document.body.appendChild(pop);
  const lage = () => {
    const neuChip = $(`[data-spalte="${id}"]`, W.wurzel), r = (sichtbar(neuChip) ? neuChip : chip.isConnected ? chip : $('[data-pv="spaltenPop"].pv-nur-schmal', W.wurzel) || chip).getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.left)) + "px";
    pop.style.top = (r.bottom + 6 + pop.offsetHeight < innerHeight ? r.bottom + 6 : Math.max(8, r.top - pop.offsetHeight - 6)) + "px";
  };
  lage();
  const nachChip = () => { const c = $(`[data-spalte="${id}"]`, W.wurzel); if (c) c.firstChild.textContent = s.name || "Neue Spalte"; };
  pop.addEventListener("input", e => {
    if (e.target.matches("[data-sp-name]")) { W.ctx.merken(true); s.name = e.target.value; W.ctx.geaendert(false); nachChip(); $$(".pv-kopfz .pv-c", W.wurzel).forEach(() => {}); teilNeu(); kopfNeu(); }
    if (e.target.matches("[data-sp-o]")) { W.ctx.merken(true); s.o = e.target.value; W.ctx.geaendert(false); teilNeu(); }
  });
  pop.addEventListener("change", e => { if (e.target.matches("[data-sp-o]")) { bauen(); lage(); } });
  pop.addEventListener("click", e => {
    const art = e.target.closest("[data-sp-art] [data-v]");
    if (art) { W.ctx.merken(); s.art = art.dataset.v; geaendert(true); pop.innerHTML = inhalt(); lage(); return; }
    if (e.target.closest("[data-sp-weg]")) {
      W.ctx.merken(); b.spalten = (b.spalten || []).filter(x => x.id !== id);
      b.zeilen = AB.pipeText(rows(b).map(z => { z[+s.i] = ""; return z; }));
      zuPop(); geaendert(true);
    }
  });
  const aussen = e => { if (!pop.contains(e.target) && !e.target.closest(`[data-spalte="${id}"]`)) zuPop(); };
  const taste = e => { if (e.key === "Escape" || (e.key === "Enter" && e.target.matches("input"))) { e.preventDefault(); e.stopPropagation(); zuPop(); } };
  function zuPop() { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); bauen(); }
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  if (neu) $("[data-sp-name]", pop).focus();
}
/* Spaltenköpfe der Liste nach Umbenennen nachziehen, ohne die Liste neu zu bauen */
function kopfNeu() { const b = B(), k = $(".pv-kopfz", W.wurzel); if (!k) return; const sp = spalten(b); $$(".pv-c", k).forEach((c, i) => { if (sp[i]) c.textContent = sp[i].l; }); }

/* ---------- kleine Auswahl-Pop-ups am Knopf ---------- */
function auswahlPop(knopf, html, waehle, oben) {
  $(".pv-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "pv-pop pv-wpop"; pop.innerHTML = html; document.body.appendChild(pop);
  const r = knopf.getBoundingClientRect();
  pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.left + r.width / 2 - pop.offsetWidth / 2)) + "px";
  const unten = !oben && r.bottom + 6 + pop.offsetHeight < innerHeight - 8;
  pop.style.top = (unten ? r.bottom + 6 : Math.max(8, r.top - pop.offsetHeight - 6)) + "px";
  const zuP = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) zuP(); };
  const taste = e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); zuP(); } };
  pop.onclick = e => { const b = e.target.closest("[data-w]"); if (!b) return; zuP(); waehle(b.dataset.w); };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.querySelector("[data-w]")?.focus({ preventScroll: true });
}
function neueWochePop(knopf, n) {
  const b = B();
  auswahlPop(knopf, `<span class="pv-lbl">${esc(AB.planWoche.zielText(b, n))} ist noch leer</span>
    <button data-w="faecher"><b>Nur die Fächer</b><small>Aufgaben neu eintragen</small></button>
    <button data-w="leer"><b>Leer beginnen</b></button>
    <button data-w="alles"><b>Alles übernehmen</b><small>wie diese Woche</small></button>`, w => {
    W.ctx.merken(); AB.planWoche.wechsel(b, n);
    if (w === "faecher") b.zeilen = AB.pipeText(rows(b).map(t => t.map((v, i) => i === 0 ? v : i === pwI(b) ? "P" : "")));
    if (w === "leer") b.zeilen = "";
    geaendert(true);
  });
}
function spaltenPop(knopf) {
  const b = B(), l = SPALTEN_AN[b.typ] || [];
  auswahlPop(knopf, `<span class="pv-lbl">Spalten</span>${l.map(c => `<button data-w="${c[0]}" class="pv-pw-chk${chipAn(b, c) ? " an" : ""}"><i></i><b>${c[1]}</b></button>`).join("")}
    ${(b.spalten || []).map(x => `<button data-w="~${x.id}"><b>${esc(x.name || "Neue Spalte")}</b><small>${ART_N[x.art] || ""} ›</small></button>`).join("")}
    <button data-w="+eigen"><b>${ic("plus", 14)} Eigene Spalte</b><small>Text, Ankreuzen oder Auswahl</small></button>`, w => {
    if (w[0] === "~") return spaltePop(w.slice(1), false, knopf);
    if (w === "+eigen") { W.ctx.merken(); const s0 = AB.planNeueSpalte(b, wp(b) ? 7 : 6); b.spalten = [...(b.spalten || []), s0]; geaendert(true); return spaltePop(s0.id, true, knopf); }
    const c = l.find(x => x[0] === w); if (!c) return; W.ctx.merken(); chipSetze(b, c); geaendert(true);
  });
}
function druckPop(knopf) {
  const mehr = wp(B()) && wochenQuellen().anzahl > 1;
  auswahlPop(knopf, `<button data-w="drucken"><b>${ic("drucker", 15)} Drucken</b><small>Strg+P</small></button><button data-w="pdf"><b>${ic("pdf", 15)} Als PDF</b></button><button data-w="word"><b>${ic("word", 15)} Als Word-Datei</b></button>
    ${mehr ? `<button data-w="wochen"><b>${ic("verlauf", 15)} Wochenpläne drucken …</b><small>mehrere Wochen und Klassen</small></button>` : ""}`, w => {
    if (w === "wochen") return wochenDruckPop(knopf);
    if (w === "drucken") W.ctx.drucken?.("blatt"); else W.ctx.exportieren?.(w, "blatt");
  });
}

/* Knopf-Text: Klasse fett, Variante daneben (auf dem Handy nur die Klasse) */
const fuerText = g => !g.text ? "<span>Für wen?</span>" : `<span><b>${esc(g.kl || g.text)}</b>${g.kl && g.text !== g.kl ? `<i> ${esc(g.text.slice(g.kl.length).trim())}</i>` : ""}</span>`;
/* ---------- Für wen? Klasse und Variante; Kopie für eine andere Gruppe ---------- */
function fuerPop(knopf, kopie) {
  $(".pv-pop")?.remove();
  const S = doc().s, g0 = AB.planGruppeDoc(doc()) || AB.planGruppe({}), st = { kl: g0.kl, art: g0.art, zus: g0.zus, auf: true };
  if (kopie) { st.art = g0.art === "" ? "diff" : g0.art; st.zus = ""; }
  const pop = document.createElement("div"); pop.className = "pv-pop pv-wpop pv-fuerpop" + (kopie ? " kopie" : "");
  document.body.appendChild(pop);
  const zeige = (fokus) => {
    const kls = [...new Set([...AB.planKlassen(), ...(st.kl ? [st.kl] : [])])].sort((x, y) => x.localeCompare(y, "de", { numeric: true }));
    const gleich = st.kl === g0.kl;
    pop.innerHTML = `<span class="pv-lbl">${kopie ? "Kopie für …" : "Für wen ist der Plan?"}</span>
      <div class="pv-fu-reihe"><span>Klasse</span><div class="pv-fu-kl">${kls.map(k => `<button data-kl="${esc(k)}" class="${k === st.kl ? "an" : ""}">${esc(k)}</button>`).join("")}<input data-fu="kl" placeholder="${kls.length ? "andere" : "z. B. 3a"}" value="${kls.includes(st.kl) ? "" : esc(st.kl)}" size="5"></div></div>
      <div class="pv-fu-reihe"><span>Für</span><div class="pv-seg pv-fu-art">${[["", "Ganze Klasse"], ["diff", "Differenziert"], ["kind", "Ein Kind"]].map(([v, n]) => `<button data-art="${v}" class="${st.art === v ? "an" : ""}">${n}</button>`).join("")}</div></div>
      ${st.art ? `<div class="pv-fu-reihe"><span>${st.art === "kind" ? "Name" : "Stufe"}</span><input data-fu="zus" placeholder="${st.art === "kind" ? "Vorname" : "z. B. leicht – oder frei lassen"}" value="${esc(st.zus)}"></div>` : ""}
      ${kopie ? `<label class="pv-wk"><input type="checkbox" data-fu="auf" ${(st.auf ?? gleich) ? "checked" : ""}><span><b>Aufgaben übernehmen</b><small>sonst nur die Fächer</small></span></label>
        <div class="pv-wk-knoepfe"><button class="pv-knopf" data-fu-w="zurueck">Abbrechen</button><button class="pv-fertig" data-fu-w="kopie" ${st.kl || st.art ? "" : "disabled"}>Kopie anlegen</button></div>`
      : `<button class="pv-fu-kopie" data-fu-w="neu">${ic("plus", 14)} Kopie für andere Gruppe …</button>`}`;
    const r = knopf.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.left)) + "px";
    pop.style.top = Math.max(8, Math.min(r.bottom + 6, innerHeight - pop.offsetHeight - 8)) + "px";
    if (fokus) { const el = $(`[data-fu="${fokus}"]`, pop); el?.focus(); el?.setSelectionRange?.(el.value.length, el.value.length); }
  };
  const speichern = () => {
    if (kopie) return;
    W.ctx.merken(true); S.fuerKl = st.kl; S.fuerArt = st.art; S.fuerZus = st.art ? st.zus : "";
    if (!S.fuerKl) delete S.fuerKl; if (!S.fuerArt) delete S.fuerArt; if (!S.fuerZus) delete S.fuerZus;
    W.ctx.geaendert(false);
    const k = $("#pvFuer", W.wurzel); if (k) { const g = AB.planGruppe(S); k.classList.toggle("leer", !g.text); k.innerHTML = ic("person", 14) + fuerText(g); }
  };
  zeige();
  const zuP = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) zuP(); };
  const taste = e => { if (e.key === "Escape" || (e.key === "Enter" && !kopie)) { e.preventDefault(); e.stopPropagation(); zuP(); } };
  pop.oninput = e => { const f = e.target.dataset.fu; if (f === "kl") { st.kl = e.target.value.trim(); $$("[data-kl]", pop).forEach(x => x.classList.remove("an")); } if (f === "zus") st.zus = e.target.value; if (f === "auf") st.auf = e.target.checked; speichern(); if (kopie && f !== "auf") { const k = $('[data-fu-w="kopie"]', pop); if (k) k.disabled = !(st.kl || st.art); } };
  pop.onclick = e => {
    const kl = e.target.closest("[data-kl]"); if (kl) { st.kl = kl.dataset.kl === st.kl && !kopie ? "" : kl.dataset.kl; speichern(); return zeige(); }
    const art = e.target.closest("[data-art]"); if (art) { st.art = art.dataset.art; if (!st.art) st.zus = ""; speichern(); return zeige(st.art ? "zus" : null); }
    const w = e.target.closest("[data-fu-w]")?.dataset.fuW; if (!w) return;
    if (w === "neu") { zuP(); return fuerPop(knopf, true); }
    if (w === "zurueck") { zuP(); return fuerPop(knopf); }
    if (w === "kopie") { zuP(); const ctx = W.ctx, id = W.id; zu(); ctx.kopieFuer?.(id, { fuerKl: st.kl, fuerArt: st.art, fuerZus: st.art ? st.zus.trim() : "" }, st.auf !== false); }
  };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
}

/* ---------- Wochenpläne drucken: laufende und kommende Wochen, aus allen Blättern mit Wochenplan ---------- */
const hatInhalt = z => AB.pipeZeilen(z, 6).some(t => t.slice(0, AB.PLAN_ID).some(v => String(v || "").trim()));
const wocheHeute = () => { const h = new Date(); h.setHours(12); const t = h.getDay(); h.setDate(h.getDate() + (t === 6 ? 2 : t === 0 ? 1 : 1 - t)); return AB.planWoche.iso(h); };
/* je Blatt: welche Wochen (ab der laufenden) eine Liste haben */
function wochenQuellen() {
  const ab = wocheHeute(), d0 = doc(), docs = [d0, ...(window.ABSpeicher?.liste?.() || []).filter(x => x.id !== d0.id)];
  const quellen = [];
  for (const d of docs) {
    const wochen = new Set();
    for (const x of (d.bs || []).filter(y => y.typ === "wochenplan")) {
      const k = AB.planWoche.iso(AB.planWoche.montag(x));
      if (k >= ab && hatInhalt(x.zeilen)) wochen.add(k);
      for (const [k2, p] of Object.entries(x.plaene || {})) if (k2 >= ab && hatInhalt(p.zeilen)) wochen.add(k2);
    }
    if (wochen.size) quellen.push({ d, wochen, dieses: d === d0, g: AB.planGruppeDoc(d) });
  }
  const nameVon = q => String(q.d.name || q.d.s?.titel || "");
  quellen.sort((a, b) => !!b.g?.text - !!a.g?.text || (a.g?.sort || "").localeCompare(b.g?.sort || "", "de", { numeric: true }) || (+a.d.s?.klasse || 9) - (+b.d.s?.klasse || 9) || nameVon(a).localeCompare(nameVon(b), "de"));
  const alle = [...new Set(quellen.flatMap(q => [...q.wochen]))].sort();
  return { ab, quellen, wochen: alle, anzahl: quellen.reduce((n, q) => n + q.wochen.size, 0) };
}
function wochenDruckPop(knopf) {
  $(".pv-pop")?.remove();
  const Q = wochenQuellen(), gezeigt = AB.planWoche.iso(AB.planWoche.montag(B()));
  const wahlW = new Set([Q.wochen.includes(gezeigt) ? gezeigt : Q.wochen[0]]), aus = new Set();
  const kwVon = k => { const [j, m, t] = k.split("-").map(Number); return new Date(j, m - 1, t); };
  const wText = k => k === Q.ab ? "Diese Woche" : "KW " + AB.planWoche.kw(kwVon(k));
  const daten = k => AB.planWoche.text(kwVon(k)).replace(/^\s*KW\s*\d+\s*·\s*/, "");
  const pop = document.createElement("div"); pop.className = "pv-pop pv-wpop pv-wdruck";
  document.body.appendChild(pop);
  const zeige = () => {
    const sel = Q.quellen.map(q => ({ q, n: [...wahlW].filter(k => q.wochen.has(k)).length }));
    const an = sel.filter(x => x.n && !aus.has(x.q.d.id)), zahl = an.reduce((s, x) => s + x.n, 0);
    pop.innerHTML = `<span class="pv-lbl">Wochenpläne drucken</span>
      <div class="pv-wd-wochen">${Q.wochen.map(k => `<button data-wk="${k}" class="${wahlW.has(k) ? "an" : ""}"><b>${wText(k)}</b><small>${esc(daten(k))}</small></button>`).join("")}</div>
      <span class="pv-lbl">Pläne${sel.filter(x => x.n).length > 1 ? `<button class="pv-wd-alle" data-alle>${an.length === sel.filter(x => x.n).length ? "keine" : "alle"}</button>` : ""}</span>
      <div class="pv-wd-plaene">${sel.map(({ q, n }) => `<label class="pv-wk${n ? "" : " aus"}"><input type="checkbox" data-q="${q.d.id}" ${n && !aus.has(q.d.id) ? "checked" : ""} ${n ? "" : "disabled"}>
        <span><b>${esc(q.g?.text || q.d.name || q.d.s?.titel || "Arbeitsblatt")}</b><small>${[q.g?.text && !String(q.d.name || "").includes(q.g.text) ? q.d.name || q.d.s?.titel || "" : "", q.dieses ? "dieses Blatt" : "", !q.g?.kl && q.d.s?.klasse ? "Klasse " + q.d.s.klasse : "", n ? (wahlW.size > 1 ? `${n} ${n === 1 ? "Woche" : "Wochen"}` : "") : "keine Liste für diese Woche"].filter(Boolean).map(esc).join(" · ")}</small></span></label>`).join("")}</div>
      <div class="pv-wk-knoepfe"><button class="pv-knopf" data-w="pdf" ${zahl ? "" : "disabled"}>${ic("pdf", 15)}PDF</button><button class="pv-fertig" data-w="drucken" ${zahl ? "" : "disabled"}>${ic("drucker", 15)} Drucken${zahl > 1 ? ` (${zahl})` : ""}</button></div>`;
    const r = knopf.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.right - pop.offsetWidth)) + "px";
    pop.style.top = Math.max(8, Math.min(r.bottom + 6, innerHeight - pop.offsetHeight - 8)) + "px";
  };
  zeige();
  const zuP = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); };
  const aussen = e => { if (!pop.contains(e.target)) zuP(); };
  pop.onchange = e => { const q = e.target.dataset.q; if (q) { if (e.target.checked) aus.delete(q); else aus.add(q); zeige(); } };
  pop.onclick = e => {
    const wk = e.target.closest("[data-wk]")?.dataset.wk;
    if (wk) { if (wahlW.has(wk) && wahlW.size > 1) wahlW.delete(wk); else wahlW.add(wk); return zeige(); }
    if (e.target.closest("[data-alle]")) { const moegl = Q.quellen.filter(q => [...wahlW].some(k => q.wochen.has(k))); if (moegl.some(q => aus.has(q.d.id))) aus.clear(); else moegl.forEach(q => aus.add(q.d.id)); return zeige(); }
    const w = e.target.closest("[data-w]")?.dataset.w; if (!w) return;
    const auftraege = [...wahlW].sort().flatMap(k => Q.quellen.filter(q => q.wochen.has(k) && !aus.has(q.d.id)).map(q => ({ d: q.d, k })));
    if (!auftraege.length) return;
    zuP();
    const seiten = wochenSeiten(auftraege);
    seiten.name = sammelName(auftraege);
    if (w === "drucken") W.ctx.drucken?.("blatt", seiten); else W.ctx.exportieren?.("pdf", "blatt", seiten);
  };
  setTimeout(() => document.addEventListener("pointerdown", aussen, true));
}
/* Sammel-Datei: „Kl3a Wochenpläne 2026-KW51 bis KW52“ oder „Wochenpläne 2026-KW51 – Kl2, Kl3a, Kl4a“ */
function sammelName(auftraege) {
  if (auftraege.length === 1) { const { d, k } = auftraege[0], c = JSON.parse(JSON.stringify(d)); c.bs.filter(x => x.typ === "wochenplan").forEach(x => { x.mo = k; }); return AB.dateiname(c, "blatt"); }
  const kws = [...new Set(auftraege.map(a => a.k))].sort().map(k => { const [j, m, t] = k.split("-").map(Number); return AB.kwDatei(new Date(j, m - 1, t)); });
  const zeit = kws.length === 1 ? kws[0] : `${kws[0]} bis ${kws[kws.length - 1].slice(0, 4) === kws[0].slice(0, 4) ? kws[kws.length - 1].slice(5) : kws[kws.length - 1]}`;
  const kl = [...new Set(auftraege.map(a => AB.klasseCode(AB.planGruppeDoc(a.d)?.kl || a.d.s?.klasse || "")))];
  const gruppen = [...new Set(auftraege.map(a => a.d.id))].length;
  if (kl.length === 1 && kl[0]) return `${kl[0]} Wochenpläne ${zeit}${gruppen > 1 ? ` (${gruppen} Fassungen)` : ""}`;
  const bekannt = kl.filter(Boolean).sort((a, b) => a.localeCompare(b, "de", { numeric: true }));
  return `Wochenpläne ${zeit}${bekannt.length ? " – " + bekannt.join(", ") : ""}`;
}
/* je Auftrag (Blatt + Woche): das Blatt mit der Liste dieser Woche, alle hintereinander */
function wochenSeiten(auftraege) {
  const out = { svgs: [], dims: [], felder: [] };
  auftraege.forEach(({ d, k }, n) => {
    const c = JSON.parse(JSON.stringify(d));
    for (const x of c.bs.filter(y => y.typ === "wochenplan")) {
      if (AB.planWoche.iso(AB.planWoche.montag(x)) === k) continue;
      const p = x.plaene?.[k];
      x.zeilen = p ? p.zeilen : ""; if (p?.leer !== undefined) x.leer = p.leer;
      const [j, m, t] = k.split("-").map(Number); x.mo = k; x.woche = AB.planWoche.text(new Date(j, m - 1, t));
    }
    const L = AB.layout(c, { loes: false });
    L.seiten.forEach(p => { out.svgs.push(AB.seiteSvg(L, p, c, { id: "w" + n + "s" + p.nr })); const g = AB.ausgabeBogen(c.s, [p.W || L.W, p.H || L.H]); out.dims.push(g.mass); out.felder.push(g.felder); });
    out.W ||= L.W; out.H ||= L.H;
  });
  return out;
}

/* ---------- Aufgabenspeicher: an eine Stelle der Liste ziehen ---------- */
function speicherZiehen(e) {
  const it = e.target.closest("[data-sp-it]"); if (!it || e.button > 0 || !W.wurzel.contains(it)) return;
  const x0 = e.clientX, y0 = e.clientY; let geist = null, ziel = -1, linie = null;
  const tab = $(".pv-tab", W.wurzel);
  const mv = m => {
    if (!geist && Math.hypot(m.clientX - x0, m.clientY - y0) < 6) return;
    if (!geist) { geist = it.cloneNode(true); geist.className = "pv-sp-it pv-geist"; document.body.appendChild(geist); linie = document.createElement("div"); linie.className = "pv-drop"; tab?.appendChild(linie); W.gezogen = true; }
    geist.style.transform = `translate(${m.clientX + 10}px,${m.clientY + 6}px)`;
    const tr = tab?.getBoundingClientRect(), drin = tr && m.clientX > tr.left && m.clientX < tr.right && m.clientY > tr.top && m.clientY < tr.bottom;
    const zeilen = $$(".pv-z[data-r]", W.wurzel);
    ziel = -1; if (drin) { ziel = zeilen.length; for (const [k, z] of zeilen.entries()) { const r = z.getBoundingClientRect(); if (m.clientY < r.top + r.height / 2) { ziel = k; break; } } }
    if (linie) { linie.hidden = ziel < 0; if (ziel >= 0) { const ref = zeilen[ziel] || zeilen[zeilen.length - 1], rr = ref?.getBoundingClientRect(), y = ref ? (zeilen[ziel] ? rr.top : rr.bottom) : tr.top + 40; linie.style.top = y - tr.top + tab.scrollTop - 1 + "px"; } }
  };
  const up = () => {
    document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up);
    geist?.remove(); linie?.remove();
    if (geist) setTimeout(() => { if (W) W.gezogen = false; }, 60);   // der Klick nach dem Ziehen fügt nichts zusätzlich ein
    if (!geist) return;   // nur geklickt: der normale Klick fügt am Ende ein
    if (ziel < 0) return;
    const b = B(), e0 = speicherDaten(b)[+it.dataset.spIt]; if (!e0) return;
    W.ctx.merken(); const R = rows(b), z = leerZeile(b); e0.t.forEach((v, i) => { if (i < 6) z[i] = v; }); if (!z[pwI(b)]) z[pwI(b)] = "P";
    R.splice(ziel, 0, z); b.zeilen = AB.pipeText(R); geaendert(true);
    $(`.ab-zl-z[data-r="${ziel}"]`, W.wurzel)?.classList.add("pv-blink");
  };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
}

/* ---------- Frühere Wochen ---------- */
function wochenPop(knopf) {
  $(".pv-pop")?.remove();
  const b = B(), l = AB.planWoche.liste(b), pop = document.createElement("div"); pop.className = "pv-pop pv-wpop";
  pop.innerHTML = l.length ? `<span class="pv-lbl">Aufgaben übernehmen aus</span>${l.map(x => `<button data-wk="${x.k}"><b>${esc(x.text)}</b><small>${x.n} ${x.n === 1 ? "Aufgabe" : "Aufgaben"}</small></button>`).join("")}` : `<p class="pv-ph">Noch keine anderen Wochen. Mit › oben geht es zur nächsten Woche – die jetzige bleibt hier gespeichert.</p>`;
  document.body.appendChild(pop);
  const r = knopf.getBoundingClientRect(); pop.style.left = r.left + "px"; pop.style.top = Math.max(8, r.top - pop.offsetHeight - 6) + "px";
  const zuP = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); };
  const aussen = e => { if (!pop.contains(e.target)) zuP(); };
  pop.onclick = e => { const k = e.target.closest("[data-wk]")?.dataset.wk; if (!k) return; W.ctx.merken(); AB.planWoche.uebernehmen(b, k); zuP(); geaendert(true); W.ctx.meldung?.("Aufgaben übernommen – Strg+Z macht es rückgängig"); };
  setTimeout(() => document.addEventListener("pointerdown", aussen, true));
}

/* ---------- Tasten ---------- */
function taste(e) {
  if (!W) return;
  if (e.key === "Escape") {
    if ($(".pv-pop") || e.defaultPrevented) return; e.preventDefault();
    if (e.target.closest?.(".pv") && e.target.matches("input, textarea, select")) { e.target.blur(); return; }   // erst aus dem Feld, dann zu
    return zu();
  }
  const strg = e.ctrlKey || e.metaKey;
  if (strg && !e.altKey && e.key.toLowerCase() === "p") { e.preventDefault(); W.ctx.drucken?.("blatt"); return; }
  if (strg && !e.altKey && (e.key === "z" || e.key === "Z" || e.key === "y")) {
    e.preventDefault(); if (e.key === "y" || e.shiftKey) W.ctx.vor(); else W.ctx.rueck(); bauen();
  }
}
const groesse = () => { if (!W) return; const s = innerWidth < 1000; if (s !== W.wurzel.classList.contains("schmal")) bauen(); };

function zu() {
  if (!W) return;
  $(".pv-pop")?.remove(); $(".ab-zl-vor")?.remove();
  document.removeEventListener("keydown", taste); removeEventListener("resize", groesse);
  W.wurzel.remove(); const ctx = W.ctx; W = null; ctx.zu?.();
}
AB.planVollbild = (id, ctx, ansicht) => {
  if (W) zu();
  W = { id, ctx, ansicht: ansicht || "liste", aktiv: 0, speicher: false, vorschauAn: false, such: "", fach: "" };
  W.wurzel = document.createElement("div"); W.wurzel.id = "abPlaner"; document.body.appendChild(W.wurzel);
  W.wurzel.addEventListener("click", klick); W.wurzel.addEventListener("input", eingabe); W.wurzel.addEventListener("pointerdown", speicherZiehen);
  document.addEventListener("keydown", taste); addEventListener("resize", groesse);
  bauen();
  setTimeout(() => $(".pv .ab-zl-in.haupt")?.focus({ preventScroll: true }), 50);
};
})();
