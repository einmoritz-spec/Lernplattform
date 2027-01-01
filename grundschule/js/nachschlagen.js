/* „Nachschlagen“ (#/nachschlagen/<Ansicht>/<Eintrag>): Wörter, Wortfelder, Verbformen, Grammatik, Rechtschreiben und Wortbilder aus
   den drei Duden-Büchern (gwb, gsg, ssf), nur auf freigeschalteten Geräten (gemeinsam/hefte.js). Plan: plan/NACHSCHLAGEN.md
   – Wörter AB.GWB, Wortfelder AB.WORTFELDER_GWB, Verbformen AB.VERBFORMEN_GWB, Regeln AB.REGELN: dieselben Daten wie im Arbeitsblatt-Editor
   – Wortbilder und Zuordnungen: daten/nachschlagen.json (geschützt; Quelle quellen/grundschule/nachschlagen.json im privaten Repo) */
window.Nachschlagen = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = { suche: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'), blatt: svg('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>'), haken: svg('<path d="m5 12 5 5 9-10"/>'), zurueck: svg('<path d="M15 5l-7 7 7 7"/>') };
const TEILE = [["woerter", "Wörter"], ["wortfelder", "Wortfelder"], ["verbformen", "Verbformen"], ["grammatik", "Grammatik"], ["rechtschreiben", "Rechtschreiben"], ["bilder", "Bilder"]];
const BUCH = { gwb: "Duden – Das Grundschulwörterbuch", gsg: "Duden – Die Grundschulgrammatik", ssf: "Duden – So schreibe ich fehlerfrei" };
const coll = new Intl.Collator("de", { sensitivity: "base" });
const glatt = s => String(s || "").toLowerCase().replace(/[äöüß]/g, c => ({ ä: "a", ö: "o", ü: "u", ß: "ss" }[c])).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const quelle = (q, s) => `<a class="quelle" href="#" data-buch="${q}|${esc(s)}" data-tip="${esc(BUCH[q])} · S. ${esc(s)}\nöffnet das PDF">S. ${esc(s)}</a>`;
const adresse = (t, e) => `#/nachschlagen/${t}${e ? "/" + encodeURIComponent(e) : ""}`;

/* ---------- Daten ---------- */
let D = null, ladenP = null, E, erste, familien, formen;
function laden() {
  return ladenP ||= (async () => {
    await window.Hefte.bereit;
    const r = await fetch("daten/nachschlagen.json"); if (!r.ok) throw new Error(r.status);
    const d = await r.json(); await window.Portal.blattKern(); if (!AB.GWB) await window.Portal.ladeSkript("js/blatt/woerter/gwb.js");
    E = AB.GWB.e.map(([w, t, a, f, h, s], i) => ({ i, w, t, a, f, h, s, g: glatt(w) })); erste = new Map(); familien = new Map(); formen = new Map();
    for (const e of E) { if (!erste.has(e.w)) erste.set(e.w, e.i); if (e.h >= 0) (familien.get(e.h) || familien.set(e.h, []).get(e.h)).push(e.i); }
    /* gebeugte Formen führen zur Grundform: „flog“ → fliegen, „Äpfel“ → Apfel */
    const merke = (txt, i) => { for (const x of String(txt).split(/[,\n]|oder:/)) { const w = x.replace(/^\s*(du|er|sie|es|die|der|das|ich)\s+/i, "").replace(/^(ist|hat|sind)\s+/, "").replace(/\b(sich|dich)\b/g, "").trim(), g = glatt(w); if (g.length > 2 && !/\s/.test(g) && !formen.has(g)) formen.set(g, [w, i]); } };
    for (const e of E) if (e.f && !e.f.startsWith("→")) merke(e.f, e.i);
    for (const v of AB.VERBFORMEN_GWB) if (erste.has(v[0])) v.slice(1).forEach(x => merke(x, erste.get(v[0])));
    d.zu = new Map(); d.bilder = d.bilder.map(([n, wort, titel, s, b, h]) => ({ n, wort, titel, s, b, h, src: `bilder/deutsch/duden/gwb/${n}.webp` })); for (const b of d.bilder) (d.zu.get(b.wort) || d.zu.set(b.wort, []).get(b.wort)).push(b);
    return D = d;
  })().catch(e => { ladenP = null; throw e; });
}

/* ---------- aufs Arbeitsblatt, an die Tafel ---------- */
function einfuegen(typ, d, dazu) {
  const doc = ABSpeicher.aktuell(), letzter = doc.bs.at(-1);
  if (!(dazu && letzter?.typ === typ && dazu(letzter))) {
    const b = AB.vorschlagBaustein({ typ, d }), bl = AB.B[typ].blatt?.(b);
    if (bl && !doc.bs.some(x => x.typ !== "umbruch")) Object.assign(doc.s, bl);
    doc.bs.push(b);
  }
  ABSpeicher.speichere(doc); window.Portal.zaehler();
}
const bildAufsBlatt = (src, ratio) => einfuegen("bild", { src, ratio, breite: ratio > 1 ? 40 : ratio < .5 ? 90 : 60 });
const liegt = src => ABSpeicher.aktuell()?.bs.some(b => b.typ === "bild" && b.src === src);
function wortkarte(e) {
  const art = /^(der|die|das)$/.test(e.a) ? e.a + " " : "", bild = D.zu.get(e.w)?.[0]?.src || "", zusatz = [e.t.includes("|") ? e.t.replace(/\|/g, "-") : "", e.f.startsWith("→") ? "" : e.f].filter(Boolean).join(" · ");
  const z = [art + e.w, zusatz, bild, `Das Grundschulwörterbuch, S. ${e.s}`].join(" | ");
  einfuegen("begriffskarten", { karten: z, inhalt: "alles", proSeite: "8" }, b => { b.karten = [...String(b.karten).split("\n").filter(x => x.trim() && x !== z), z].join("\n"); return true; });
}
const knopf = (was, text) => `<button type="button" class="knopf na-rein" data-rein="${esc(was)}">${I.blatt}<span>${text}</span></button>`;
const TUN = {
  wort: i => wortkarte(E[+i]),
  feld: k => { const r = AB.WORTFELDER_GWB.find(x => x[0] === k); einfuegen("wortfeld", { wort: k, strahlen: Math.min(12, Math.max(4, r[1].length)), wfAlle: true }); },
  regel: k => einfuegen("regel", { regel: k, wafarb: true }),
  merk: id => einfuegen("begriffskarten", { karten: AB.WORT.themen[id].paare.map(p => p.w).join("\n"), inhalt: "wort", proSeite: "20" }),
  verben: () => tabelle([...wahl]),
};
function tabelle(l) {
  const r = AB.VERBFORMEN_GWB.filter(v => l.includes(v[0]));
  const z = [["Grundform", "Gegenwart", "1. Vergangenheit", "2. Vergangenheit"], ...r.map(v => v.map(x => x.replace(/\n/g, " ")))];
  einfuegen("tabelle", { zellen: z, zl: z.length, sp: 4, kopf: true, kopfSp: true, farbe: "gelb", breiten: "gleich" });
}

/* ---------- Bausteine der Seite ---------- */
const bildHtml = (b, klein) => `<figure class="na-bild${klein ? " klein" : ""}" data-src="${esc(b.src)}"><span class="na-bf"><img src="${esc(b.src)}" alt="${esc(b.titel)}" width="${b.b || ""}" height="${b.h || ""}" loading="lazy"><span class="bild-kn">${Fremdbild.knoepfe(b.titel, { tafel: "data-natafel", blatt: "data-nablatt", an: liegt(b.src) })}</span></span><figcaption>${b.wort ? `<a href="${adresse("woerter", b.wort)}">${esc(b.titel)}</a>` : esc(b.titel)} ${quelle(b.q || "gwb", b.s)}</figcaption></figure>`;
const wortName = e => `${/^(der|die|das)$/.test(e.a) ? `<i class="na-art ${e.a}">${e.a}</i> ` : ""}${esc(e.w)}${e.a === "sich" ? " <small>(sich)</small>" : ""}`;
const farbig = t => esc(t).replace(/\{(\w+)\|([^}]*)\}/g, (_, k, w) => `<b style="--w:${AB.WORTART_FARBEN[k]?.[1] || "inherit"}" class="na-wa">${w}</b>`);

/* ---------- Ansichten: je { liste(q) → HTML, eintrag(id) → HTML } ---------- */
let Q = "", buchstabe = "A";
const suche = q => {
  const g = glatt(q.trim().replace(/^(der|die|das)\s+/i, "")); if (!g) return [];
  const genau = [], vorn = [], mitte = []; for (const e of E) { if (e.g === g) genau.push(e); else if (e.g.startsWith(g)) vorn.push(e); else if (g.length > 2 && e.g.includes(g)) mitte.push(e); }
  const f = formen.get(g), aus = f && !genau.some(e => e.i === f[1]) ? [{ ...E[f[1]], von: f[0] }] : [];
  return [...genau, ...aus, ...vorn.sort((a, b) => coll.compare(a.w, b.w)), ...mitte].filter((e, i, l) => l.findIndex(x => x.w === e.w && x.a === e.a) === i).slice(0, 80);
};
const zeile = (t, id, html, an) => `<a class="na-z${an ? " an" : ""}" href="${adresse(t, id)}">${html}</a>`;
const ANSICHT = {
  woerter: {
    start: () => "behaglich",
    liste(id) {
      const abc = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"], l = Q ? suche(Q) : E.filter(e => e.h < 0 && glatt(e.w[0]) === buchstabe.toLowerCase()).filter((e, i, x) => i === 0 || x[i - 1].w !== e.w);
      return (Q ? "" : `<div class="na-abc">${abc.map(b => `<button type="button" data-abc="${b}" class="${b === buchstabe ? "an" : ""}">${b}</button>`).join("")}</div>`)
        + `<div class="na-zeilen">${l.map(e => zeile("woerter", e.w, `${wortName(e)}${e.von ? `<small>zu „${esc(e.von)}“</small>` : ""}${D.zu.has(e.w) ? '<em class="na-punkt" title="mit Bild"></em>' : ""}`, e.w === id)).join("") || '<p class="na-nichts">Dieses Wort steht nicht im Grundschulwörterbuch.</p>'}</div>`;
    },
    eintrag(id) {
      const i = erste.get(id); if (i == null) return `<p class="na-nichts">„${esc(id)}“ steht nicht im Grundschulwörterbuch.</p>`;
      const e = E[i], kopf = e.h >= 0 ? E[e.h] : e, fam = [kopf, ...(familien.get(kopf.i) || []).map(x => E[x])].filter((x, n, l) => x.w !== e.w && l.findIndex(y => y.w === x.w) === n);
      const vbf = AB.VERBFORMEN_GWB.find(v => v[0] === e.w), felder = AB.WORTFELDER_GWB.filter(r => r[0] === e.w || r[1].includes(e.w)), bilder = D.zu.get(e.w) || D.zu.get(kopf.w) || [], ziel = /^→ (.+)/.exec(e.f)?.[1];
      const zl = (n, h) => h ? `<div class="na-r"><dt>${n}</dt><dd>${h}</dd></div>` : "", wf = k => `<a class="na-chip" href="${adresse("wortfelder", k)}">${esc(k)}</a>`;
      const silben = e.t && e.t.includes("|") ? esc(e.t).replace(/\|/g, "<i>|</i>") : "", nomen = /^(der|die|das)$/.test(e.a);
      return `<header><h2 class="na-wort">${wortName(e)}</h2>${quelle("gwb", e.s)}</header>
        <div class="na-mit${bilder.length ? " bild" : ""}"><dl>
          ${zl("Trennung", silben ? `<span class="na-silben">${silben}</span>` : "")}
          ${zl(ziel ? "Formen wie" : !nomen ? "Formen" : /^die /.test(e.f) ? /in$/.test(e.f) && e.a === "der" ? "Weibliche Form" : "Mehrzahl" : "Formen", ziel ? erste.has(ziel) ? `<a class="na-chip" href="${adresse("woerter", ziel)}">${esc(ziel)}</a>` : esc(ziel) : vbf ? "" : esc(e.f))}
          ${vbf ? zl("Gegenwart", esc(vbf[1])) + zl("1. Vergangenheit", esc(vbf[2]).replace(/\n/g, "<br>")) + zl("2. Vergangenheit", esc(vbf[3]).replace(/\n/g, "<br>")) : ""}
          ${zl(e.h >= 0 ? `Steht bei „${esc(kopf.w)}“` : "Dazu gehören", fam.map(x => `<a class="na-chip" href="${adresse("woerter", x.w)}">${wortName(x)}</a>`).join(""))}
          ${zl("Wortfeld", felder.map(r => wf(r[0])).join(""))}</dl>
          ${bilder.length ? `<div class="na-bilder">${bilder.map(b => bildHtml(b, bilder.length > 1)).join("")}</div>` : ""}</div>
        <footer>${knopf("wort:" + e.i, "Wortkarte aufs Arbeitsblatt")}</footer>`;
    } },
  wortfelder: {
    start: () => "sagen",
    liste(id) { const g = glatt(Q), l = AB.WORTFELDER_GWB.filter(r => !g || glatt(r[0]).includes(g) || r[1].some(w => glatt(w).includes(g)));
      return ["Verben", "Adjektive", "Nomen", "Zeit und Häufigkeit"].map(a => { const x = l.filter(r => r[3] === a); return x.length ? `<h3>${a}</h3><div class="na-zeilen">${x.map(r => { const t = g && !glatt(r[0]).includes(g) ? r[1].find(w => glatt(w).includes(g)) : ""; return zeile("wortfelder", r[0], esc(r[0]) + (t ? `<small>${esc(t)}</small>` : ""), r[0] === id); }).join("")}</div>` : ""; }).join("") || '<p class="na-nichts">Kein Wortfeld gefunden.</p>'; },
    eintrag(id) { const r = AB.WORTFELDER_GWB.find(x => x[0] === id); if (!r) return "";
      return `<header><h2 class="na-wort">${esc(r[0])}</h2>${quelle("gwb", r[2])}</header><p class="na-unter">${r[1].length} Wörter, die etwas Ähnliches bedeuten</p>
        <div class="na-wolke">${r[1].map((w, i) => erste.has(w) ? `<a href="${adresse("woerter", w)}">${esc(w)}</a>` : `<span>${esc(w)}</span>`).join("")}</div><footer>${knopf("feld:" + r[0], "Als Wortfeld aufs Arbeitsblatt")}</footer>`; } },
  verbformen: { breit: true,
    eintrag() { const g = glatt(Q), l = AB.VERBFORMEN_GWB.filter(v => !g || v.some(x => glatt(x).includes(g)));
      return `<header><h2>Schwierige Verbformen</h2>${quelle("gwb", "216–222")}</header>
        <div class="na-tab"><table><thead><tr><th><span class="na-nur">Auswahl</span></th><th>Grundform</th><th>Gegenwart</th><th>1. Vergangenheit</th><th>2. Vergangenheit</th></tr></thead><tbody>${l.map(v => `<tr data-verb="${esc(v[0])}" class="${wahl.has(v[0]) ? "an" : ""}"><td><input type="checkbox" aria-label="${esc(v[0])} auswählen"${wahl.has(v[0]) ? " checked" : ""}></td>${v.map((x, i) => `<td data-k="${["", "Gegenwart", "1. Verg.", "2. Verg."][i]}">${i ? esc(x).replace(/\n/g, "<br>") : `<b>${esc(x)}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table>${l.length ? "" : '<p class="na-nichts">Kein Verb gefunden.</p>'}</div>
        <footer class="na-fest"${wahl.size ? "" : " hidden"}><span><b>${wahl.size}</b> ${wahl.size === 1 ? "Verb" : "Verben"}</span>${knopf("verben:", "Als Tabelle aufs Arbeitsblatt")}<button type="button" class="knopf leise" data-leer>Auswahl leeren</button></footer>`; } },
  grammatik: regeln(r => r.q === "gsg", "nomen-gross", false),
  rechtschreiben: regeln(r => r.q !== "gsg", "strat-nachdenken", true),
  bilder: { breit: true,
    eintrag() { const g = glatt(Q), l = D.bilder.filter(b => !g || glatt(b.titel + " " + b.wort).includes(g)); return `<header><h2>Wortbilder</h2><span class="na-unter">Zeichnungen von Kerstin Meyer aus dem Grundschulwörterbuch</span></header><div class="na-galerie">${l.map(b => bildHtml(b)).join("") || '<p class="na-nichts">Kein Bild gefunden.</p>'}</div>`; } },
};
function regeln(filter, start, mitMerk) {
  const alle = () => Object.entries(AB.REGELN).filter(([, r]) => filter(r));
  const merk = () => mitMerk ? Object.values(AB.WORT.themen).filter(t => /^merk-/.test(t.id) && t.q === "gwb") : [];
  return { start: () => start,
    liste(id) { const g = glatt(Q), l = alle().filter(([, r]) => !g || glatt([r.titel, r.text, r.gruppe, r.bsp].join(" ").replace(/\{\w+\|/g, "")).includes(g)), m = merk().filter(t => !g || glatt(t.name).includes(g) || t.paare.some(p => glatt(p.w).includes(g)));
      return [...new Set(l.map(([, r]) => r.gruppe))].map(a => `<h3>${esc(a)}</h3><div class="na-zeilen">${l.filter(([, r]) => r.gruppe === a).map(([k, r]) => zeile(ort(), k, esc(r.titel), k === id)).join("")}</div>`).join("")
        + (m.length ? `<h3>Merkwörter</h3><div class="na-zeilen">${m.map(t => zeile(ort(), t.id, esc(t.name), t.id === id)).join("")}</div>` : "") || '<p class="na-nichts">Nichts gefunden.</p>'; },
    eintrag(id) {
      const t = merk().find(x => x.id === id);
      if (t) return `<header><h2>${esc(t.name)}</h2>${quelle("gwb", id === "merk-haeufig" ? "206" : "207")}</header><div class="na-wolke">${t.paare.map(p => erste.has(p.w) ? `<a href="${adresse("woerter", p.w)}">${esc(p.w)}</a>` : `<span>${esc(p.w)}</span>`).join("")}</div><footer>${knopf("merk:" + id, "Als Wortkarten aufs Arbeitsblatt")}</footer>`;
      const r = AB.REGELN[id]; if (!r) return "";
      const th = D.thema[r.gruppe], n = th && window.Portal.themaTitel("deutsch/" + th), bilder = (D.regelbild[id] || []).map(src => ({ src, titel: r.titel, s: r.s, q: r.q }));
      return `<header><h2>${esc(r.titel)}</h2>${quelle(r.q, r.s)}</header><p class="na-text">${esc(r.text)}</p>${r.bsp ? `<p class="na-bsp">${farbig(r.bsp).replace(/ (?=[2-4]\. Fall)/g, "<br>")}</p>` : ""}
        ${bilder.length ? `<div class="na-bilder breit">${bilder.map(b => bildHtml(b)).join("")}</div>` : ""}
        <footer>${knopf("regel:" + id, "Merkkasten aufs Arbeitsblatt")}${n ? `<a class="knopf" href="#/thema/deutsch/${th}">Thema „${esc(n)}“</a>` : ""}</footer>`; } };
}

/* ---------- Seite ---------- */
const wahl = new Set(); let teil = "woerter", wurzel = null;
const ort = () => teil;
const LEER = { woerter: "Wort suchen, auch „flog“ oder „Äpfel“", wortfelder: "Wortfeld oder Wort suchen", verbformen: "Verb oder Form suchen", grammatik: "In der Grammatik suchen", rechtschreiben: "Strategie oder Merkwort suchen", bilder: "Bild suchen" };
function malen(id, nurListe) {
  const a = ANSICHT[teil], l = wurzel.querySelector(".na-liste"), e = wurzel.querySelector(".na-eintrag");
  const zeigt = id || (a.start ? a.start() : ""); wurzel.classList.toggle("breit", !!a.breit); wurzel.classList.toggle("offen", !!id);
  if (!a.breit) { const y = l.scrollTop; l.innerHTML = a.liste(zeigt); l.scrollTop = y; const an = l.querySelector(".na-z.an"); if (an && !Q && !nurListe) { const d = an.offsetTop - l.clientHeight / 2; if (Math.abs(d - l.scrollTop) > l.clientHeight / 2.2) l.scrollTop = d; } }
  if (!nurListe || a.breit) { e.innerHTML = (a.breit ? "" : `<a class="na-zurueck" href="${adresse(teil)}">${I.zurueck}<span>Zur Liste</span></a>`) + a.eintrag(zeigt); }
}
async function zeige(ziel, [t, id] = [], da = () => true) {
  const neu = TEILE.some(x => x[0] === t) ? t : "woerter"; id = id ? decodeURIComponent(id) : "";
  if (!window.Hefte?.frei()) { ziel.innerHTML = '<div class="seite leer">Diese Seite gibt es nur mit Zugangscode. Eingeben kannst du ihn bei den <a href="#/zeitschriften">Zeitschriften</a>.</div>'; return; }
  if (!D) { ziel.innerHTML = '<div class="seite leer">Wörterbuch wird geladen …</div>'; try { await laden(); } catch (e) { console.error(e); if (da()) ziel.innerHTML = '<div class="seite leer">Das Wörterbuch konnte nicht geladen werden.</div>'; return; } if (!da()) return; }
  if (neu !== teil || id && Q && neu === "woerter" && !suche(Q).some(e => e.w === id)) Q = ""; teil = neu;
  if (teil === "woerter" && id && !Q) buchstabe = (glatt(id)[0] || "a").toUpperCase(); else if (teil === "woerter" && !id && !Q && !wurzel) buchstabe = "B";
  if (!wurzel?.isConnected || !ziel.contains(wurzel)) {
    ziel.innerHTML = `<div class="seite na"><div class="na-kopf"><h1>Nachschlagen</h1><label class="na-such">${I.suche}<input type="search" autocomplete="off" spellcheck="false" aria-label="Suchen"></label></div><nav class="na-teile">${TEILE.map(([k, n]) => `<a href="${adresse(k)}" data-t="${k}">${n}</a>`).join("")}</nav><div class="na-flaeche"><div class="na-liste"></div><article class="na-eintrag"></article></div></div>`;
    wurzel = ziel.querySelector(".na"); binden(wurzel);
  }
  const inp = wurzel.querySelector(".na-such input"); inp.placeholder = LEER[teil]; if (inp.value !== Q) inp.value = Q;
  wurzel.querySelectorAll(".na-teile a").forEach(a => { const an = a.dataset.t === teil; a.classList.toggle("an", an); if (an) { a.setAttribute("aria-current", "page"); const n = a.parentElement; n.scrollLeft = a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; } else a.removeAttribute("aria-current"); });
  malen(id);
}
function binden(w) {
  const inp = w.querySelector("input");
  inp.oninput = () => { Q = inp.value; const id = decodeURIComponent(location.hash.split("/")[3] || ""); if (ANSICHT[teil].breit) malen(""); else { malen(id, true); w.classList.remove("offen"); w.querySelector(".na-liste").scrollTop = 0; } };
  inp.onkeydown = e => { if (e.key === "Enter") { const z = w.querySelector(".na-liste .na-z"); if (z && !ANSICHT[teil].breit) location.hash = z.getAttribute("href"); } };
  w.addEventListener("click", async e => {
    const b = e.target.closest("[data-abc],[data-rein],[data-natafel],[data-nablatt],[data-leer],tr[data-verb]"); if (!b) return;
    if (b.dataset.abc) { buchstabe = b.dataset.abc; malen(decodeURIComponent(location.hash.split("/")[3] || ""), true); w.classList.remove("offen"); w.querySelector(".na-liste").scrollTop = 0; return; }
    if (b.dataset.verb) { const v = b.dataset.verb; wahl.has(v) ? wahl.delete(v) : wahl.add(v); b.classList.toggle("an", wahl.has(v)); b.querySelector("input").checked = wahl.has(v); fuss(w); return; }
    if ("leer" in b.dataset) { wahl.clear(); malen(""); return; }
    if (b.dataset.rein) { const i = b.dataset.rein.indexOf(":"); TUN[b.dataset.rein.slice(0, i)](b.dataset.rein.slice(i + 1)); b.classList.add("an"); b.innerHTML = I.haken + "<span>Auf dem Arbeitsblatt</span>"; if (!b.nextElementSibling?.matches(".na-auf")) b.insertAdjacentHTML("afterend", '<a class="knopf na-auf" href="#/arbeitsblatt">Öffnen</a>'); return; }
    const f = b.closest("figure"), img = f.querySelector("img"); e.preventDefault();
    if ("natafel" in b.dataset) { window.TafelBild.senden({ src: f.dataset.src, titel: img.alt, quelle: location.hash }); return; }
    if (liegt(f.dataset.src)) { location.hash = "#/arbeitsblatt"; return; }
    await img.decode(); bildAufsBlatt(f.dataset.src, img.naturalHeight / img.naturalWidth); f.querySelector(".bild-kn").innerHTML = Fremdbild.knoepfe(img.alt, { tafel: "data-natafel", blatt: "data-nablatt", an: true });
  });
}
function fuss(w) { const f = w.querySelector(".na-fest"); f.hidden = !wahl.size; f.querySelector("span").innerHTML = `<b>${wahl.size}</b> ${wahl.size === 1 ? "Verb" : "Verben"}`; f.querySelector(".na-auf")?.remove(); const k = f.querySelector(".na-rein"); k.outerHTML = knopf("verben:", "Als Tabelle aufs Arbeitsblatt"); }
return { zeige };
})();
