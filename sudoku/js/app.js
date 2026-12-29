/* Sudoku: Startseite, Spielfeld, Eingabe, Tipps, Dialoge. Regeln und Speicher: js/stand.js, Lösen: js/kern.js, Texte der Tipps: js/tipp.js */
(() => {
"use strict";
const K = window.SudokuKern, S = window.SudokuStand, T = window.SudokuTipp, Tisch = window.SudokuTisch;
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
const IC = {
  zurueckPfeil: ic("M15 5l-7 7 7 7"), weiter: ic("M9 5l7 7-7 7"), voll: ic("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"), vollAus: ic("M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"),
  teilen: ic('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'),
  regler: ic('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'), mehr: ic('<g fill="currentColor" stroke="none"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></g>'),
  pause: ic("M9 6v12M15 6v12"), los: ic('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>'), undo: ic("M8 5L4 9l4 4M4 9h10a5.5 5.5 0 0 1 0 11h-3"), redo: ic("M16 5l4 4-4 4M20 9H10a5.5 5.5 0 0 0 0 11h3"),
  weg: ic("M9 6h11v12H9l-6-6zM12.5 9.5l5 5M17.5 9.5l-5 5"), stift: ic("M4 20h4L19 9l-4-4L4 16zM13 7l4 4"), tipp: ic("M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"),
  zu: ic("M6 6l12 12M18 6L6 18"), haken: ic("M5 12.5l4.5 4.5L19 7"), stat: ic("M5 20v-7M12 20V5M19 20v-10"), kal: ic('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
};
const MONAT = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const uhr = s => { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, z = x => String(x).padStart(2, "0"); return h ? `${h}:${z(m)}:${z(s % 60)}` : `${z(m)}:${z(s % 60)}`; };
const E = () => S.einst;
const sage = t => { const a = $("#ansage"); a.textContent = ""; requestAnimationFrame(() => { a.textContent = t; }); };

/* ---------- Herkunft: Aus der Lernplattform geöffnet führt ein Pfeil zurück. Geteilte Links haben ihn nicht ---------- */
const HER = { grundschule: "../grundschule/", mathe: "../mathe/" };
const q = new URLSearchParams(location.search);
if (HER[q.get("von")]) { try { sessionStorage.setItem("sudoku.von", q.get("von")); } catch { } history.replaceState(null, "", location.pathname + location.hash); }
const von = (() => { try { return HER[sessionStorage.getItem("sudoku.von")] || ""; } catch { return ""; } })();

/* ---------- Ganzer Bildschirm (nicht auf dem iPhone, dort fehlt der Knopf) ---------- */
const wurzel = document.documentElement, vollAn = wurzel.requestFullscreen || wurzel.webkitRequestFullscreen, istVoll = () => document.fullscreenElement || document.webkitFullscreenElement;
const vollGeht = vollAn && (document.fullscreenEnabled || document.webkitFullscreenEnabled);
const vollKnopf = () => vollGeht ? `<button class="kn" data-t="voll" aria-label="Ganzer Bildschirm" title="Ganzer Bildschirm">${istVoll() ? IC.vollAus : IC.voll}</button>` : "";
const vollUm = () => Promise.resolve(istVoll() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : vollAn.call(wurzel)).catch(e => console.warn(e));
for (const e of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(e, () => $$('[data-t="voll"]').forEach(b => { b.innerHTML = istVoll() ? IC.vollAus : IC.voll; }));

/* ---------- Aussehen ---------- */
const dunkelM = matchMedia("(prefers-color-scheme: dark)");
function aussehen() { const d = E().aussehen === "dunkel" || E().aussehen === "auto" && dunkelM.matches; wurzel.classList.toggle("dunkel", d); leistenFarbe(); }
/* Statusleiste am Handy: auf der Startseite in der Farbe des Tisches */
function leistenFarbe() { $('meta[name="theme-color"]').content = getComputedStyle($(".tisch:not([hidden] *)") || wurzel).getPropertyValue($("#start").hidden ? "--grund" : "--leiste").trim(); }
dunkelM.addEventListener("change", aussehen); aussehen();

/* ---------- Teilen ---------- */
const adresse = () => /^https?:$/.test(location.protocol) ? location.origin + location.pathname.replace(/index\.html$/, "") : "https://einmoritz-spec.github.io/Lernplattform/sudoku/";
function teilen(raetsel) {
  const wahl = [{ id: "app", titel: "Sudoku", klein: "Das ganze Spiel" }]; if (raetsel) wahl.unshift({ id: "raetsel", titel: "Dieses Rätsel", klein: "Alle bekommen dasselbe" });
  const link = async id => adresse() + (id === "raetsel" ? "#r=" + raetsel.vor : "");
  if (window.LernplattformTeilen) LernplattformTeilen.werkzeug({ titel: "Teilen", titelSenden: "Sudoku", akzent: "var(--akzent)", akzentText: "var(--auf-akzent)", flaeche: "var(--flaeche)", wahl, link });
}

/* ---------- Dialoge ---------- */
let dialog = null;
function dialogAuf(html, { klasse = "", titel = "", klick, zu, fest = false } = {}) {
  dialogZu(); const vorher = document.activeElement, d = document.createElement("div"); d.className = "schleier"; d.innerHTML = `<div class="dialog ${klasse}" role="dialog" aria-modal="true" aria-label="${titel}" tabindex="-1">${html}</div>`;
  dialog = { el: d, zu, fest, vorher }; document.body.append(d);
  d.addEventListener("click", e => { if (e.target === d && !fest || e.target.closest("[data-zu]")) return dialogZu(); klick?.(e, d); });
  $(".dialog", d).focus({ preventScroll: true }); return d;
}
function dialogZu() { if (!dialog) return; const { el, zu, vorher } = dialog; dialog = null; el.remove(); if (vorher?.isConnected) vorher.focus({ preventScroll: true }); zu?.(); }
const kopfzeile = t => `<div class="d-kopf"><h2>${t}</h2><button class="kn" data-zu aria-label="Schließen">${IC.zu}</button></div>`;

/* Einstellungen: je Schalter ein kleines Beispiel, wie es im Spiel aussieht. Farben: .bsp in sudoku.css */
const bsp = d => `<svg class="bsp" viewBox="0 0 44 44" aria-hidden="true">${d}</svg>`, bspIcon = i => `<span class="bsp">${i}</span>`;
const BSP = (() => {
  const r = (k, x, y, w = 14, h = 14) => `<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}"/>`, t = (k, x, y, v, g) => `<text class="${k}" x="${x}" y="${y}" font-size="${g}">${v}</text>`, rand = '<rect class="rand" x="1" y="1" width="42" height="42" rx="7"/>', kreuz = x => `M${x} 18.5l7 7M${x + 7} 18.5l-7 7`;
  return {
    bereich: bsp(r("nah", 1, 15, 42) + r("nah", 15, 1, 14, 42) + r("wahl", 15, 15) + '<path d="M15 1v42M29 1v42M1 15h42M1 29h42"/>' + rand),
    gleiche: bsp(r("nah", 1, 1, 21, 21) + r("nah", 22, 22, 21, 21) + '<path d="M22 1v42M1 22h42"/>' + rand + t("", 11.5, 17, 5, 15) + t("", 32.5, 17, 8, 15) + t("", 11.5, 38, 3, 15) + t("", 32.5, 38, 5, 15)),
    sofort: bsp(rand.replace("rand", "rand rotgrund") + t("rot", 22, 31, 5, 26) + '<path class="rot" d="M15 36h14"/>'),
    tipps: bspIcon(IC.tipp), anzahl: bsp(rand + t("akz", 22, 25, 5, 23) + t("grau", 22, 38, "3", 12)),
    aufraeumen: bsp(rand + t("grau", 11, 17, 1, 13) + t("rot", 22, 17, 2, 13) + t("grau", 33, 17, 3, 13) + t("grau", 11, 36, 7, 13) + t("grau", 33, 36, 9, 13) + '<path class="rot" d="M16.5 12.8h11"/>'),
    zeit: bspIcon(ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>')), ergebnis: bspIcon(IC.haken), grenze: bsp(`<path class="rot dick" d="${kreuz(5)}${kreuz(18.5)}${kreuz(32)}"/>`),
  };
})();
const SCHALTER = {
  "Hilfen im Gitter": [["bereich", "Zeile, Spalte und Block", "Farbig hervorheben"], ["gleiche", "Gleiche Zahlen", "Farbig hervorheben"], ["sofort", "Falsche Zahlen", "Sofort rot zeigen"]],
  "Hilfen beim Lösen": [["tipps", "Tipps", "Nächster Schritt erklärt"], ["anzahl", "Fehlende Anzahl", "Klein unter jeder Zahl"], ["aufraeumen", "Notizen aufräumen", "Erledigtes streichen"]],
  "Spiel": [["zeit", "Uhr", "Während des Spiels"], ["ergebnis", "Ergebnis am Ende", "Zeit, Fehler und Tipps"], ["grenze", "Schluss nach 3 Fehlern"]],
};
function einstellungen() {
  const seg = (k, l) => `<div class="seg" role="group">${l.map(([w, n]) => `<button data-e="${k}" data-w="${w}" aria-pressed="${E()[k] === w}">${n}</button>`).join("")}</div>`;
  const gruppe = (t, mehr = "") => `<h3>${t}</h3><div class="block">${(SCHALTER[t] || []).map(([k, n, klein]) => `<label class="zeile">${BSP[k]}<span>${n}${klein ? `<small>${klein}</small>` : ""}</span><input type="checkbox" role="switch" data-e="${k}"${E()[k] ? " checked" : ""}><i></i></label>`).join("")}${mehr}</div>`;
  const html = kopfzeile("Einstellungen") + `<div class="einst"><section>${gruppe("Hilfen im Gitter")}${gruppe("Hilfen beim Lösen")}</section><section>${gruppe("Spiel", `<div class="auswahl"><span>Zuerst antippen</span>${seg("zuerst", [["feld", "Feld"], ["zahl", "Zahl"]])}</div>`)}${gruppe("Aussehen", `<div class="auswahl">${seg("aussehen", [["auto", "Automatisch"], ["hell", "Hell"], ["dunkel", "Dunkel"]])}</div>`)}</section></div>`;
  const d = dialogAuf(html, { klasse: "weit", titel: "Einstellungen", zu: () => { S.sichern(); if (spiel) { zeichneSpiel(); uhrAn(); } else zeichneStart(); }, klick: e => {
    const b = e.target.closest("button[data-e]"); if (!b) return; E()[b.dataset.e] = b.dataset.w; $$(`button[data-e="${b.dataset.e}"]`, d).forEach(x => x.setAttribute("aria-pressed", x === b)); if (b.dataset.e === "zuerst") festeZahl = 0; aussehen(); S.sichern();
  } });
  d.addEventListener("change", e => { const k = e.target.dataset.e; if (k) { E()[k] = e.target.checked; S.sichern(); } }); uhrAus();
}
function statistik() {
  const teil = n => S.STUFEN[n].map((name, i) => { const s = S.stat[`${n}-${i + 1}`]; return `<tr${s?.anz ? "" : ' class="leer"'}><th>${balken(i + 1, S.STUFEN[n].length)}${name}</th><td>${s?.anz || 0}</td><td>${s?.best ? uhr(s.best) : ""}</td><td>${s?.anz ? uhr(s.summe / s.anz) : ""}</td></tr>`; }).join("");
  const zeig = n => `<div class="seg">${[4, 6, 9].map(x => `<button data-n="${x}" aria-pressed="${x === n}">${x} × ${x}</button>`).join("")}</div><table class="stat"><thead><tr><th></th><td>Gelöst</td><td>Bestzeit</td><td>Im Schnitt</td></tr></thead><tbody>${teil(n)}</tbody></table>`;
  const d = dialogAuf(kopfzeile("Statistik") + `<div data-inhalt>${zeig(E().groesse)}</div><p class="klein">Bestzeiten zählen nur ohne Tipps.</p>`, { titel: "Statistik", klick: e => { const b = e.target.closest("[data-n]"); if (b) $("[data-inhalt]", d).innerHTML = zeig(+b.dataset.n); } });
}
function kalender(monat = new Date()) {
  const heute = S.tagText(new Date()), j = monat.getFullYear(), m = monat.getMonth(), vor = (new Date(j, m, 1).getDay() + 6) % 7, n = new Date(j, m + 1, 0).getDate(), kommt = new Date(j, m + 1, 1) > new Date();
  const tage = Array.from({ length: n }, (_, i) => { const t = S.tagText(new Date(j, m, i + 1)), fertig = S.tage[t], an = S.spiele["tag:" + t]?.zug.length;
    return `<button data-tag="${t}" class="${fertig ? "fertig" : an ? "an" : ""}${t === heute ? " heute" : ""}"${t > heute ? " disabled" : ""} aria-label="${i + 1}. ${MONAT[m]}, ${S.STUFEN[9][S.tagStufe(t) - 1]}${fertig ? ", gelöst" : ""}">${fertig ? IC.haken : i + 1}</button>`; }).join("");
  const serie = S.serie();
  dialogAuf(kopfzeile("Rätsel des Tages") + `<div class="k-kopf"><button class="kn" data-m="-1" aria-label="Voriger Monat">${IC.zurueckPfeil}</button><b>${MONAT[m]} ${j}</b><button class="kn" data-m="1" aria-label="Nächster Monat"${kommt ? " disabled" : ""}>${IC.weiter}</button></div>
    <div class="kal">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map(x => `<span>${x}</span>`).join("")}${"<i></i>".repeat(vor)}${tage}</div>${serie > 1 ? `<p class="klein">${serie} Tage in Folge gelöst</p>` : ""}`,
  { titel: "Rätsel des Tages", klick: e => { const a = e.target.closest("[data-m]"), t = e.target.closest("[data-tag]"); if (a) kalender(new Date(j, m + +a.dataset.m, 1)); else if (t) { dialogZu(); beginne(S.vomTag(t.dataset.tag)); } } });
}

/* =====================================================================
   Startseite
   ===================================================================== */
const start = $("#start"), feldEl = $("#spiel");
const balken = (n, von) => `<span class="balken" aria-hidden="true">${Array.from({ length: von }, (_, i) => `<i${i < n ? ' class="an"' : ""} style="height:${Math.round(35 + 65 * (i + 1) / von)}%"></i>`).join("")}</span>`;
const titelVon = g => g.id.startsWith("tag:") ? (([, m, t]) => `${+t}. ${MONAT[m - 1]}`)(g.id.slice(4).split("-")) : S.STUFEN[g.n][g.stufe - 1];
/* kleines Bild vom Stand des Spiels */
function vorschau(g) {
  const n = g.n, k = 10, w = n * k, [bh, bb] = K.BLOCK[n], vor = K.lang(g.vor); let s = "";
  g.f.forEach((v, i) => { if (v) s += `<text x="${i % n * k + k / 2}" y="${Math.floor(i / n) * k + 7.6}"${vor[i] ? "" : ' class="e"'}>${v}</text>`; });
  let d = "", f = ""; for (let i = 1; i < n; i++) { const a = `M${i * k} 0V${w}`, b = `M0 ${i * k}H${w}`; i % bb ? f += a : d += a; i % bh ? f += b : d += b; }
  return `<svg class="mini" viewBox="-1 -1 ${w + 2} ${w + 2}" aria-hidden="true"><path class="fein" d="${f}"/><path d="${d}M0 0H${w}V${w}H0Z"/>${s}</svg>`;
}
/* Auf dem Tisch liegt, was als Nächstes dran ist: das angefangene Spiel, sonst das Rätsel des Tages */
function blatt(g, heute) {
  const istTag = g.id === "tag:" + heute, zeit = S.tage[heute], fertig = istTag && zeit && !g.zug.length, d = new Date();
  const name = istTag ? "Rätsel des Tages" : titelVon(g), offen = g.f.filter(v => !v).length, stufe = S.STUFEN[g.n][g.stufe - 1];
  const unter = fertig ? `${IC.haken}${E().zeit ? `Gelöst in ${uhr(zeit)}` : "Gelöst"}` : g.zug.length || g.zeit > 5 ? `${istTag ? stufe : `${g.n} × ${g.n}`}, noch ${offen} ${offen === 1 ? "Feld" : "Felder"}${E().zeit ? ` · ${uhr(g.zeit)}` : ""}` : `${d.getDate()}. ${MONAT[d.getMonth()]}, ${stufe}`;
  const ziel = fertig ? 'data-t="kal"' : S.spiele[g.id] ? `data-id="${g.id}"` : `data-tag="${heute}"`;
  return `<div class="stapel"><div class="blatt"><div class="titel"><div><h2>${name}</h2><p${fertig ? ' class="ok"' : ""}>${unter}</p></div>${istTag && !fertig ? `<button class="kn" data-t="kal">${IC.kal}<span>Alle Tage</span></button>` : ""}</div>
    <button class="feld" ${ziel} tabindex="-1" aria-hidden="true">${vorschau(fertig ? { ...g, f: g.loes } : g)}</button>
    <button class="haupt los" ${ziel}>${fertig ? "Andere Tage" : g.zug.length || g.zeit > 5 ? "Weiterspielen" : "Spielen"}</button></div></div>`;
}
function zeichneStart() {
  const n = E().groesse, l = S.laufend()[0], heute = S.tagText(new Date()), g = l || S.tagesRaetsel(heute), d = new Date();
  const szene = Tisch.wann(); start.classList.toggle("nachts", szene.zeit === "nacht");
  start.innerHTML = `<header class="leiste">${von ? `<a class="kn" href="${von}" aria-label="Zurück zur Lernplattform">${IC.zurueckPfeil}</a>` : ""}<h1 aria-label="Sudoku">${"Sudoku".split("").map(x => `<span>${x}</span>`).join("")}</h1><span class="luft"></span>${vollKnopf()}<button class="kn" data-t="teilen" aria-label="Teilen" title="Teilen">${IC.teilen}</button><button class="kn" data-t="stat" aria-label="Statistik" title="Statistik">${IC.stat}</button><button class="kn" data-t="einst" aria-label="Einstellungen" title="Einstellungen">${IC.regler}</button></header>
    ${Tisch.zeichne(szene, blatt(g, heute))}
    <main class="auswahlseite">
      ${g.id === "tag:" + heute ? "" : `<div class="karte tag"><button data-tag="${heute}"><span class="datum"><small>${MONAT[d.getMonth()].slice(0, 3)}</small><b>${d.getDate()}</b></span><span><b>Rätsel des Tages</b><em>${S.tage[heute] ? E().zeit ? `Gelöst in ${uhr(S.tage[heute])}` : "Gelöst" : S.STUFEN[9][S.tagStufe(heute) - 1]}</em></span>${S.tage[heute] ? `<span class="ok">${IC.haken}</span>` : ""}</button><button class="kn" data-t="kal" aria-label="Alle Tage" title="Alle Tage">${IC.kal}</button></div>`}
    <section class="neu" aria-label="Neues Spiel"><div class="seg gross">${[4, 6, 9].map(x => `<button data-n="${x}" aria-pressed="${x === n}">${x} × ${x}</button>`).join("")}</div>
      <div class="stufen">${S.STUFEN[n].map((name, i) => { const k = `${n}-${i + 1}`, s = S.stat[k], g = S.spiele[k];
        return `<button data-stufe="${i + 1}">${balken(i + 1, S.STUFEN[n].length)}<span><b>${name}</b><em>${S.KANN[n][i]}</em></span>${g?.zug.length ? '<small class="offen">angefangen</small>' : s?.best && E().zeit ? `<small>${uhr(s.best)}</small>` : ""}</button>`; }).join("")}</div>
    </section></main>`;
}
/* bleibt die Startseite offen, wandert das Licht mit (und um Mitternacht kommt das neue Tagesrätsel) */
let gezeichnet = ""; const jetzt = () => { const w = Tisch.wann(); return `${S.tagText(new Date())} ${w.jahr} ${w.zeit}`; };
const nachUhr = () => { const j = jetzt(); if (j === gezeichnet) return; if (!start.hidden && !document.hidden && !dialog) { gezeichnet = j; zeichneStart(); leistenFarbe(); } };
gezeichnet = jetzt(); setInterval(nachUhr, 60000); document.addEventListener("visibilitychange", nachUhr);
start.addEventListener("click", e => {
  /* genau dorthin zurück, wo man herkam (Themenseite, Menü) */
  if (e.target.closest("a") && von && document.referrer.includes(von.slice(2)) && history.length > 1 && !(e.ctrlKey || e.metaKey || e.shiftKey)) { e.preventDefault(); history.back(); return; }
  const b = e.target.closest("button"); if (!b) return; const { t, n, stufe, id, tag } = b.dataset;
  if (n) { E().groesse = +n; S.sichern(); zeichneStart(); $(`[data-n="${n}"]`, start).focus(); }
  else if (id) beginne(S.spiele[id]); else if (tag) S.tage[tag] ? kalender() : beginne(S.vomTag(tag));
  else if (stufe) waehle(E().groesse, +stufe);
  else if (t === "voll") vollUm(); else if (t === "teilen") teilen(); else if (t === "einst") einstellungen(); else if (t === "stat") statistik(); else if (t === "kal") kalender();
});
/* In der Stufe läuft schon ein Spiel: nicht einfach wegwerfen */
function waehle(n, stufe) {
  const g = S.spiele[`${n}-${stufe}`]; if (!g?.zug.length) return beginne(S.neu(n, stufe));
  dialogAuf(kopfzeile(S.STUFEN[n][stufe - 1]) + `<div class="d-lauf">${vorschau(g)}</div><button class="haupt" data-w="weiter">Weiterspielen</button><button class="neben" data-w="neu">Neues Rätsel</button>`,
    { klasse: "schmal", titel: S.STUFEN[n][stufe - 1], klick: e => { const w = e.target.closest("[data-w]")?.dataset.w; if (w) { dialogZu(); beginne(w === "neu" ? S.neu(n, stufe) : g); } } });
}

/* =====================================================================
   Spiel
   ===================================================================== */
let spiel = null, wahl = -1, notizen = false, festeZahl = 0, tipp = null, tippAuf = false, tippZuletzt = "", pause = false, zeigFehler = false, ende = false, takt = 0, taktZeit = 0, zellen = [];

function beginne(g, ausVerlauf) {
  spiel = g; wahl = -1; notizen = false; festeZahl = 0; tipp = null; tippZuletzt = ""; pause = false; zeigFehler = false; ende = false;
  if (!g.zug.length) g.seit = Date.now(); S.sichern(); if (!ausVerlauf && history.state?.spiel !== g.id) history[history.state?.spiel ? "replaceState" : "pushState"]({ spiel: g.id }, "");
  start.hidden = true; feldEl.hidden = false; leistenFarbe(); document.title = `Sudoku ${titelVon(g)}`; aufbau(); zeichneSpiel(); uhrAn(); wach(); scrollTo(0, 0);
}
function verlasse() {
  if (!spiel) return; uhrAus(); const g = spiel; spiel = null; if (!ende && !g.zug.length && !g.id.startsWith("link")) delete S.spiele[g.id];
  S.sichern(); wachAus(); dialogZu(); feldEl.hidden = true; start.hidden = false; document.title = "Sudoku"; zeichneStart(); leistenFarbe(); scrollTo(0, 0);
}
const zumStart = () => history.state?.spiel ? history.back() : verlasse();
addEventListener("popstate", () => {
  if (dialog && !dialog.fest) { const id = spiel?.id; dialogZu(); if (id && !history.state?.spiel) history.pushState({ spiel: id }, ""); return; }
  const id = history.state?.spiel; if (id && S.spiele[id]) beginne(S.spiele[id], true); else verlasse();
});

function aufbau() {
  const g = spiel, n = g.n, G = K.gitter(n), [bh, bb] = K.BLOCK[n], z = [...Array(n).keys()].map(i => i + 1);
  feldEl.dataset.n = n; feldEl.style.setProperty("--n", n); feldEl.style.setProperty("--bb", bb); feldEl.style.setProperty("--bh", bh);
  const zelle = i => { const r = G.zeile(i), c = G.spalte(i); return `<div role="gridcell" class="z${c % bb === bb - 1 && c < n - 1 ? " re" : ""}${r % bh === bh - 1 && r < n - 1 ? " un" : ""}" data-i="${i}" tabindex="-1" style="--w:${r + c}"></div>`; };
  feldEl.innerHTML = `<header class="leiste"><button class="kn" data-t="start" aria-label="Zurück">${IC.zurueckPfeil}</button><div class="mitte"><b>${titelVon(g)}</b><span class="lage"></span></div>
      <button class="kn" data-t="pause" aria-label="Pause" title="Pause">${IC.pause}</button>${vollKnopf()}<button class="kn" data-t="teilen" aria-label="Teilen" title="Teilen">${IC.teilen}</button><button class="kn" data-t="mehr" aria-label="Mehr" title="Mehr" aria-haspopup="true">${IC.mehr}</button></header>
    <div class="brett"><div class="gitter" role="grid" aria-label="Sudoku">${z.map(r => `<div role="row">${z.map(c => zelle((r - 1) * n + c - 1)).join("")}</div>`).join("")}</div><svg class="pfeile" viewBox="0 0 ${n} ${n}" aria-hidden="true"></svg><button class="ruhe" data-t="pause" hidden>${IC.los}<span>Weiter</span></button></div>
    <div class="bedien"><div class="werk"></div><div class="zahlen">${z.map(v => `<button data-z="${v}"><b>${v}</b><small></small></button>`).join("")}</div><div class="tipp" hidden></div></div>`;
  zellen = $$(".z", feldEl);
}
function zeichneSpiel() {
  if (!spiel) return; const g = spiel, G = K.gitter(g.n), e = E(), vor = K.lang(g.vor), t = tipp && (tippAuf ? tipp.danach : tipp.vorher), v = wahl >= 0 ? g.f[wahl] : 0, zahl = t ? t.zahl || 0 : festeZahl || v;
  const u = new Set(t?.flaeche || []), ziel = new Set(t?.ziel || []), sperrt = new Set(t?.sperrt || []);
  zellen.forEach((el, i) => {
    const w = g.f[i], falsch = w && w !== g.loes[i] && (e.sofort || zeigFehler || tippAuf && tipp?.falsch?.includes(i)), kl = el.classList;
    kl.toggle("fest", vor[i] > 0); kl.toggle("falsch", !!falsch); kl.toggle("wahl", i === wahl && !t);
    kl.toggle("nah", !t && e.bereich && wahl >= 0 && i !== wahl && !!G.sieht[wahl][i]); kl.toggle("gleich", !!zahl && w === zahl && (!!t || e.gleiche) && (i !== wahl || !!t));
    kl.toggle("t-flaeche", u.has(i)); kl.toggle("t-ziel", ziel.has(i)); kl.toggle("t-sperrt", sperrt.has(i)); kl.toggle("t-mitte", t?.mitte === i);
    const zeigen = t?.zeigen?.[i], m = zeigen ?? g.notiz[i];
    let inhalt = ""; if (w) inhalt = `<b>${w}</b>`;
    else if (zeigen && K.zaehle(m) === 1 && tipp.schritt?.setzen) inhalt = `<b class="vorschlag">${K.zahlen(m)[0]}</b>`;
    else if (m) inhalt = `<span class="n">${Array.from({ length: g.n }, (_, q) => { const da = m & 1 << q, k = `${i}:${q + 1}`; return `<i class="${!da ? "" : t?.weg?.has(k) ? "weg" : t?.gut?.has(k) ? "gut" : !t && e.gleiche && zahl === q + 1 ? "an" : ""}">${da ? q + 1 : ""}</i>`; }).join("")}</span>`;
    if (el.dataset.h !== inhalt) { el.dataset.h = inhalt; el.innerHTML = inhalt; }
    el.tabIndex = i === (wahl < 0 ? 0 : wahl) ? 0 : -1;
    el.setAttribute("aria-label", `Zeile ${G.zeile(i) + 1}, Spalte ${G.spalte(i) + 1}, ${w ? w + (vor[i] ? ", vorgegeben" : falsch ? ", falsch" : "") : g.notiz[i] ? "Notizen " + K.zahlen(g.notiz[i]).join(" ") : "leer"}`); el.setAttribute("aria-selected", i === wahl);
  });
  pfeile(t?.pfad);
  $(".werk", feldEl).innerHTML = [["undo", IC.undo, "Zurück", !g.zug.length], ["redo", IC.redo, "Vor", !g.vorwaerts.length], ["weg", IC.weg, "Löschen"], ["notiz", IC.stift, "Notizen"], ...(e.tipps ? [["tipp", IC.tipp, "Tipp"]] : [])]
    .map(([k, i, n, aus]) => `<button data-t="${k}"${aus ? " disabled" : ""}${k === "notiz" ? ` aria-pressed="${notizen}"` : ""}>${i}<span>${n}</span></button>`).join("");
  const da = Array(g.n + 1).fill(0); for (const w of g.f) da[w]++;
  $$(".zahlen button", feldEl).forEach(b => { const z = +b.dataset.z, r = g.n - da[z]; b.classList.toggle("voll", e.anzahl && r <= 0); b.classList.toggle("halt", festeZahl === z); $("small", b).textContent = e.anzahl ? r > 0 ? r : "\u00a0" : ""; b.setAttribute("aria-label", `${z}${e.anzahl ? `, fehlt noch ${Math.max(0, r)} Mal` : ""}`); });
  feldEl.classList.toggle("notizen", notizen); feldEl.classList.toggle("pause", pause); $(".ruhe", feldEl).hidden = !pause; $('header [data-t="pause"]', feldEl).innerHTML = pause ? IC.los : IC.pause;
  zeichneTipp(); lage();
}
function lage() {
  if (!spiel) return; const e = E(), f = spiel.fehler;
  $(".lage", feldEl).innerHTML = [e.zeit && uhr(spiel.zeit), (e.sofort || e.grenze) && f && (e.grenze && !spiel.frei ? `${Math.min(3, f)} von 3 Fehlern` : f === 1 ? "1 Fehler" : f + " Fehler")].filter(Boolean).map(x => `<span>${x}</span>`).join("");
}
/* Kette eines Tipps: Pfeile von Möglichkeit zu Möglichkeit, durchgezogen = „dann ja“, gestrichelt = „dann nicht“ */
function pfeile(p) {
  const el = $(".pfeile", feldEl); if (!p) { el.innerHTML = ""; return; }
  const n = spiel.n, bb = K.BLOCK[n][1], sp = n === 4 ? 2 : 3, rz = n / sp, ort = ([i, z]) => [i % n + ((z - 1) % sp + .5) / sp, Math.floor(i / n) + (Math.floor((z - 1) / sp) + .5) / rz];
  el.innerHTML = '<defs><marker id="spitze" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0l8 4-8 4z"/></marker></defs>' + p.slice(1).map((b, q) => {
    const [x, y] = ort(p[q]), [u, v] = ort(b), l = Math.hypot(u - x, v - y) || 1, r = .16, k = l > 1.2 ? .12 * Math.min(l, 3) : 0, a = [(x + u) / 2 - (v - y) / l * k, (y + v) / 2 + (u - x) / l * k];
    const w1 = Math.hypot(a[0] - x, a[1] - y) || 1, w2 = Math.hypot(u - a[0], v - a[1]) || 1;
    return `<path class="${q % 2 ? "schwach" : ""}" marker-end="url(#spitze)" d="M${x + (a[0] - x) / w1 * r} ${y + (a[1] - y) / w1 * r}Q${a} ${u - (u - a[0]) / w2 * r} ${v - (v - a[1]) / w2 * r}"/>`; }).join("");
}

/* ---------- Eingabe ---------- */
const spielt = () => spiel && !pause && !ende;
function waehleFeld(i) {
  if (!spielt()) return; tipp = null; zeigFehler = false;
  if (festeZahl && !spiel.f[i]) { wahl = i; eintragen(festeZahl); return; }
  if (festeZahl && spiel.f[i]) festeZahl = spiel.f[i];
  wahl = i; zeichneSpiel();
}
function eintragen(z, alsNotiz = notizen) {
  if (!spielt()) return; if (wahl < 0) return; const g = spiel, i = wahl; tipp = null; zeigFehler = false;
  if (S.fest(g, i) || E().sofort && g.f[i] && g.f[i] === g.loes[i]) { zeichneSpiel(); return; }
  if (alsNotiz) { if (g.f[i]) S.loesche(g, i); S.notiere(g, i, z); zeichneSpiel(); S.sichern(); return; }
  const war = einheitenVoll(g), erg = S.setze(g, i, z); zeichneSpiel(); S.sichern();
  if (erg === "falsch") { if (E().sofort) { zellen[i].classList.add("zuckt"); setTimeout(() => zellen[i]?.classList.remove("zuckt"), 350); sage(`${z} ist hier falsch`); } if (E().grenze && !g.frei && g.fehler >= 3) return schluss(); }
  else if (erg === "gut") welle(g, i, war);
  if (g.f.every(Boolean)) S.falsche(g).length ? nochNicht() : gewonnen();
}
const einheitenVoll = g => new Set(K.gitter(g.n).einheiten.flatMap((u, q) => u.f.every(i => g.f[i] && g.f[i] === g.loes[i]) ? [q] : []));
/* fertige Zeile, Spalte oder Block leuchtet kurz auf (nur wenn Fehler gezeigt werden, sonst verriete es etwas) */
function welle(g, i, war) {
  if (!E().sofort) return; const G = K.gitter(g.n);
  for (const q of einheitenVoll(g)) if (!war.has(q)) for (const j of G.einheiten[q].f) { const el = zellen[j]; el.style.setProperty("--d", Math.abs(G.zeile(j) - G.zeile(i)) + Math.abs(G.spalte(j) - G.spalte(i))); el.classList.remove("fertig"); void el.offsetWidth; el.classList.add("fertig"); setTimeout(() => el.classList.remove("fertig"), 1100); }
}
function zahlTippen(z, lang) {
  if (!spielt()) return;
  if (festeZahl || lang || E().zuerst === "zahl") { festeZahl = festeZahl === z ? 0 : z; tipp = null; wahl = -1; zeichneSpiel(); return; }
  if (wahl < 0) { sage("Tippe zuerst auf ein Feld"); feldEl.classList.add("feld-fehlt"); setTimeout(() => feldEl.classList.remove("feld-fehlt"), 500); return; }
  eintragen(z);
}
function werkzeug(t) {
  if (t === "start") return zumStart(); if (t === "voll") return vollUm(); if (t === "teilen") return teilen(spiel); if (t === "mehr") return mehr();
  if (t === "pause") return pausiere(!pause); if (!spielt()) return; const g = spiel;
  if (t === "undo" || t === "redo") { const i = t === "undo" ? S.zurueck(g) : S.vorwaerts(g); if (i !== null) { tipp = null; if (!festeZahl) wahl = i; } }
  else if (t === "weg") { tipp = null; if (wahl >= 0 && !S.fest(g, wahl) && !(E().sofort && g.f[wahl] && g.f[wahl] === g.loes[wahl])) S.loesche(g, wahl); }
  else if (t === "notiz") notizen = !notizen;
  else if (t === "tipp") return tippHolen();
  zeichneSpiel(); S.sichern();
}
let lange = 0, langeWar = false;
feldEl.addEventListener("pointerdown", e => {
  const z = e.target.closest(".z"), n = e.target.closest("[data-z]"); if (z && !e.button) { e.preventDefault(); waehleFeld(+z.dataset.i); zellen[+z.dataset.i].focus({ preventScroll: true }); return; }
  langeWar = false; if (n) lange = setTimeout(() => { langeWar = true; zahlTippen(+n.dataset.z, true); navigator.vibrate?.(15); }, 480);
});
for (const e of ["pointerup", "pointercancel", "pointerleave"]) feldEl.addEventListener(e, () => clearTimeout(lange));
feldEl.addEventListener("contextmenu", e => { if (e.target.closest(".z, [data-z]")) e.preventDefault(); });
feldEl.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.z) { if (!langeWar) zahlTippen(+b.dataset.z); langeWar = false; } else if (b.dataset.tipp) tippKnopf(b.dataset.tipp); else if (b.dataset.t) werkzeug(b.dataset.t); });
addEventListener("keydown", e => {
  if (document.querySelector(".lpt-ov")) return;
  if (dialog) { if (e.key === "Escape" && !dialog.fest) { e.preventDefault(); dialogZu(); } return; }
  if (!spiel) return; const t = e.key, n = spiel.n, k = t.toLowerCase();
  if (e.ctrlKey || e.metaKey) { if (k === "z" || k === "y") { e.preventDefault(); werkzeug(k === "y" || e.shiftKey ? "redo" : "undo"); } return; } if (e.altKey) return;
  const auf = e.target.closest?.("button");
  const pfeil = { ArrowUp: -n, ArrowDown: n, ArrowLeft: -1, ArrowRight: 1 }[t], ziffer = /^(?:Digit|Numpad)([1-9])$/.exec(e.code)?.[1];
  if (pfeil && spielt()) { e.preventDefault(); const i = wahl < 0 ? 0 : wahl, r = Math.floor(i / n), c = i % n; wahl = wahl < 0 ? 0 : Math.abs(pfeil) === 1 ? r * n + (c + pfeil + n) % n : (i + pfeil + n * n) % (n * n); tipp = null; festeZahl = 0; zeichneSpiel(); zellen[wahl].focus({ preventScroll: true }); }
  else if (ziffer && +ziffer <= n) { e.preventDefault(); eintragen(+ziffer, e.shiftKey ? !notizen : notizen); }
  else if (["Backspace", "Delete", "0"].includes(t)) { e.preventDefault(); werkzeug("weg"); }
  else if (k === "n") werkzeug("notiz"); else if (k === "h" && E().tipps) werkzeug("tipp"); else if (k === "p" || t === " " && !auf) { e.preventDefault(); werkzeug("pause"); } else if (k === "f" && vollGeht) vollUm();
  else if (t === "Escape") { if (tipp) { tipp = null; zeichneSpiel(); } else if (festeZahl) { festeZahl = 0; zeichneSpiel(); } else if (!istVoll()) zumStart(); }
});

/* ---------- Mehr ---------- */
function mehr() {
  const g = spiel, war = [["alle", "Alle Notizen eintragen"], ["pruefen", "Bisherige Zahlen prüfen"], ["vorn", "Von vorn anfangen"], ["einst", "Einstellungen"]].filter(([k]) => k !== "pruefen" || !E().sofort);
  dialogAuf(kopfzeile(titelVon(g)) + `<div class="menue">${war.map(([k, n]) => `<button data-w="${k}">${n}</button>`).join("")}</div>`, { klasse: "schmal", titel: "Mehr", zu: uhrAn, klick: e => {
    const w = e.target.closest("[data-w]")?.dataset.w; if (!w) return; dialogZu(); if (ende) return;
    if (w === "alle") { pause = false; tipp = null; S.alleNotizen(g); zeichneSpiel(); S.sichern(); }
    else if (w === "pruefen") { pause = false; zeigFehler = true; tipp = null; zeichneSpiel(); const f = S.falsche(g).length; hinweis(f ? f === 1 ? "Eine Zahl stimmt nicht" : `${f} Zahlen stimmen nicht` : "Bis hierher stimmt alles"); }
    else if (w === "vorn") dialogAuf(kopfzeile("Von vorn anfangen?") + `<p>Deine Zahlen und Notizen werden gelöscht.</p><button class="haupt" data-w="ja">Von vorn anfangen</button><button class="neben" data-zu>Abbrechen</button>`, { klasse: "schmal", titel: "Von vorn anfangen", zu: uhrAn, klick: x => { if (x.target.closest('[data-w="ja"]')) { S.vonVorn(g); dialogZu(); beginne(g, true); } } });
    else einstellungen();
  } }); uhrAus();
}
let hinweisT = 0;
function hinweis(t) { $(".hinweis")?.remove(); const h = document.createElement("div"); h.className = "hinweis"; h.textContent = t; document.body.append(h); sage(t); clearTimeout(hinweisT); hinweisT = setTimeout(() => h.remove(), 2600); }

/* ---------- Tipp: erst nur, wo man hinschauen soll, dann der ganze Schluss ---------- */
function tippHolen() {
  if (tipp) { if (!tippAuf) tippKnopf("mehr"); return; }
  const g = spiel, t = T.finde(g, S.falsche(g)); if (!t) return; tipp = t; tippAuf = false; festeZahl = 0; wahl = -1;
  const k = JSON.stringify([t.schritt?.setzen || t.schritt?.weg || t.falsch]); if (k !== tippZuletzt) { tippZuletzt = k; g.tipps++; S.sichern(); }
  zeichneSpiel(); sage(t.wo);
}
function tippKnopf(k) {
  const g = spiel, t = tipp; if (!t) return;
  if (k === "mehr") { tippAuf = true; zeichneSpiel(); sage(t.text); return; }
  tipp = null; if (k === "zu") { zeichneSpiel(); return; }
  if (t.falsch) { S.ziehe(g, t.falsch.map(i => [i, 0, 0])); zeichneSpiel(); S.sichern(); }
  else if (t.schritt.setzen) { [wahl] = t.schritt.setzen; eintragen(t.schritt.setzen[1], false); }
  else { S.ziehe(g, T.notizen(g, t.schritt)); zeichneSpiel(); S.sichern(); }
}
function zeichneTipp() {
  const el = $(".tipp", feldEl); el.hidden = !tipp; feldEl.classList.toggle("mit-tipp", !!tipp); if (!tipp) { el.innerHTML = ""; return; }
  el.innerHTML = `<div class="tipp-kopf"><b>${tippAuf || tipp.falsch ? tipp.titel : "Tipp"}</b><button class="kn" data-tipp="zu" aria-label="Tipp schließen">${IC.zu}</button></div><p>${tippAuf ? tipp.text : tipp.wo}</p><button class="haupt" data-tipp="${tippAuf ? "tun" : "mehr"}">${tippAuf ? tipp.tun : "Mehr zeigen"}</button>`;
}

/* ---------- Uhr, Pause, Bildschirm wach halten ---------- */
function uhrAn() {
  uhrAus(); if (!spielt() || dialog || document.hidden) return; taktZeit = performance.now(); let n = 0;
  takt = setInterval(() => { zaehl(); lage(); if (++n % 10 === 0) S.sichern(); }, 1000);
}
function zaehl() { const t = performance.now(); if (spiel) spiel.zeit += Math.min(5, (t - taktZeit) / 1000); taktZeit = t; }
function uhrAus() { if (takt) { zaehl(); clearInterval(takt); takt = 0; lage(); } }
function pausiere(an) { if (ende) return; pause = an; tipp = null; an ? uhrAus() : uhrAn(); zeichneSpiel(); S.sichern(); if (!an && wahl >= 0) zellen[wahl].focus({ preventScroll: true }); }
document.addEventListener("visibilitychange", () => { if (document.hidden) { uhrAus(); if (spiel) S.sichern(); } else { uhrAn(); wach(); } });
addEventListener("pagehide", () => { uhrAus(); S.sichern(); });
/* zweites Fenster hat gespeichert: hier nur übernehmen, wenn gerade nicht gespielt wird */
addEventListener("storage", e => { if (e.key === "sudoku.v1" && !spiel) { S.lade(); aussehen(); zeichneStart(); } });
let sperre = null;
async function wach() { if (sperre || !spiel || !navigator.wakeLock || document.hidden) return; try { sperre = await navigator.wakeLock.request("screen"); sperre.addEventListener("release", () => { sperre = null; }); if (!spiel) wachAus(); } catch { } }
function wachAus() { sperre?.release().catch(() => { }); sperre = null; }

/* ---------- Ende ---------- */
function nochNicht() {
  const f = S.falsche(spiel).length; uhrAus();
  dialogAuf(kopfzeile("Noch nicht ganz") + `<p>${f === 1 ? "Eine Zahl stimmt" : f + " Zahlen stimmen"} noch nicht.</p><button class="haupt" data-w="zeig">Zeigen</button><button class="neben" data-zu>Selbst suchen</button>`, { klasse: "schmal", titel: "Noch nicht ganz", zu: uhrAn, klick: e => { if (e.target.closest('[data-w="zeig"]')) { dialogZu(); zeigFehler = true; wahl = -1; zeichneSpiel(); } } });
}
function schluss() {
  const g = spiel; uhrAus();
  dialogAuf(`<div class="d-kopf"><h2>Drei Fehler</h2></div><p>Das Rätsel ist noch offen.</p><button class="haupt" data-w="vorn">Von vorn anfangen</button><button class="neben" data-w="weiter">Ohne Grenze weiterspielen</button>`, { klasse: "schmal", titel: "Drei Fehler", fest: true, zu: uhrAn, klick: e => {
    const w = e.target.closest("[data-w]")?.dataset.w; if (!w) return; if (w === "vorn") S.vonVorn(g); else g.frei = true; dialogZu(); if (w === "vorn") beginne(g, true); S.sichern(); } });
}
function gewonnen() {
  const g = spiel; uhrAus(); ende = true; wahl = -1; festeZahl = 0; tipp = null; const erg = S.geloest(g), tag = g.id.startsWith("tag:"); wachAus(); zeichneSpiel(); feldEl.classList.add("gewonnen"); sage("Gelöst");
  setTimeout(() => { feldEl.classList.remove("gewonnen"); if (spiel !== g || !ende) return;
    const z = !E().ergebnis ? [] : [["Zeit", uhr(erg.zeit)], erg.best && erg.alt ? ["Neue Bestzeit", `vorher ${uhr(erg.alt)}`] : erg.alt ? ["Bestzeit", uhr(erg.alt)] : null, ["Fehler", g.fehler], ["Tipps", g.tipps], tag && S.serie() > 1 ? ["Tage in Folge", S.serie()] : null].filter(Boolean);
    dialogAuf(`<div class="sieg">${IC.haken}</div><h2>Gelöst</h2><p>${titelVon(g)}, ${g.n} × ${g.n}</p>${z.length ? `<dl>${z.map(([a, b]) => `<div${a === "Neue Bestzeit" ? ' class="neu-best"' : ""}><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>` : ""}
      ${g.id === "link" || tag ? "" : '<button class="haupt" data-w="neu">Nächstes Rätsel</button>'}<button class="${g.id === "link" || tag ? "haupt" : "neben"}" data-w="start">Zur Auswahl</button>`,
    { klasse: "schmal ende", titel: "Gelöst", fest: true, klick: e => { const w = e.target.closest("[data-w]")?.dataset.w; if (!w) return; dialogZu(); w === "neu" ? beginne(S.neu(g.n, g.stufe)) : zumStart(); } });
  }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 1500);
}

/* ---------- Los ---------- */
function vomLink() {
  const r = /^#r=([1-9a-z]{4,81})$/.exec(location.hash); if (!r) { if (/^#r=/.test(location.hash)) { history.replaceState(null, "", location.pathname); setTimeout(() => hinweis("Dieser Link ist unvollständig")); } return false; }
  history.replaceState(null, "", location.pathname); const g = S.vomLink(r[1]); if (!g) { setTimeout(() => hinweis("Dieser Link ist unvollständig")); return false; }
  beginne(g); return true;
}
addEventListener("hashchange", () => { if (/^#r=/.test(location.hash)) { if (spiel) verlasse(); vomLink(); } });
history.scrollRestoration = "manual"; history.replaceState(null, "", location.href); zeichneStart(); leistenFarbe(); vomLink();

/* Offline: Der gemeinsame Service Worker nimmt auf, was geladen wird. Die eigenen Dateien kommen gleich beim ersten Besuch dazu */
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register("../sw.js").then(() => navigator.serviceWorker.ready).then(async () => {
  const c = await caches.open("lernplattform-v1"), l = ["./", "sudoku.css", "manifest.webmanifest", "icon.svg", ...["frueh", "kern", "vorrat", "tipp", "stand", "tisch", "app"].map(x => `js/${x}.js`), "../gemeinsam/teilen.js", "../gemeinsam/teilen.css", "../grundschule/js/blatt/qrcode-lib.js", ...[600, 700, 800].map(x => `../grundschule/fonts/nunito-latin-${x}-normal.woff2`)];
  for (const u of l) if (!await caches.match(u, { ignoreSearch: true })) await c.add(u).catch(() => { });
}).catch(() => { });
window.Sudoku = { get spiel() { return spiel; }, get tipp() { return tipp; } };   // für tools/test.js
})();
