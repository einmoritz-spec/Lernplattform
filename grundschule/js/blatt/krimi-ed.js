/* Arbeitsblatt – Krimi-Rätsel selbst bauen: fünf Schritte in einem Vollbild-Fenster.
   1 Räume malen, 2 Gegenstände, 3 Figuren aufstellen, 4 Hinweise schreiben, 5 Fall und Aussehen (mit Vorschau des Blatts).
   Jede Änderung landet sofort auf dem Blatt und wird geprüft (krimi-pruefen.js, befund). Feld antippen öffnet die Auswahl direkt am Feld; Ziehen verschiebt. */
(() => {
"use strict";
const P = KrimiPruefen, V = KrimiVorlagen, Z = AB.krimi, esc = AB.x, M = Krimi.M, kopie = o => JSON.parse(JSON.stringify(o));
const SCHRITTE = ["Räume", "Gegenstände", "Figuren", "Hinweise", "Fall und Blatt"], STUFE = ["", "Sehr leicht", "Leicht", "Mittel", "Schwer", "Knifflig"];
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const IC = { zu: ic("M6 6l12 12M18 6L6 18"), zurueck: ic("M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6"), vor: ic("M15 7l5 5-5 5M20 12H10a6 6 0 0 0-6 6"), weg: ic("M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"), plus: ic("M12 5v14M5 12h14"), wuerfel: ic("M4 4h16v16H4zM8.500 8.500h.01M15.500 15.500h.01M12 12h.01M15.500 8.500h.01M8.500 15.500h.01"), gut: ic("M5 12.500l4.500 4.500L19 7.500"), nicht: ic("M7 7l10 10M17 7L7 17"), frage: ic("M9 9.500a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.100-1.500 2.400M12 18h.01"), stift: ic("M4 20l1-4L16 5l3 3L8 19z"), pfeil: ic("M9 6l6 6-6 6"), buch: ic("M5 4h14v16H5zM9 8h6M9 12h6"), auge: ic("M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9.500a2.500 2.500 0 1 0 .01 0") };
/* kleine Bilder als eigene Bilddateien, damit sich Kennungen in den Zeichnungen nicht in die Quere kommen */
const img = (schl, svg, schrift, alt = "") => `<img src="${Z.bildUri("ed|" + schl, svg, schrift).src}" alt="${esc(alt)}" draggable="false">`;
const dingBild = (k, o) => img("d" + Krimi.bilder.stil + k + JSON.stringify(o || 0), () => Krimi.ding(k, o || {})), figBild = (f, id) => img("f" + (id === "?" ? "?" : JSON.stringify(f.wer[id])) + f.welt, () => Z.portrait(f, id, { h: 132 }), id === "?");
const sacheBild = k => img("s" + k, () => `<svg viewBox="-4 -4 108 108" xmlns="http://www.w3.org/2000/svg">${Krimi.sache(k)}</svg>`), bodenBild = k => img("b" + k, () => Krimi.plan({ karte: ["A"], raeume: { A: { name: "", boden: k, ton: "#c9a06a", aussen: 1 } }, tueren: [], fenster: [], dinge: [] }, { schilder: false, schatten: false }));

const TIERE = { hund: "Hund", fisch: "Fisch", baer: "Bär", katze: "Katze", papagei: "Papagei", igel: "Igel", frosch: "Frosch", pinguin: "Pinguin", hase: "Hase", affe: "Affe", faultier: "Faultier", eule: "Eule", roboter: "Roboter", alien: "Außerirdischer", krake: "Krake", elch: "Elch", hamster: "Hamster", ferkel: "Ferkel", kuh: "Kuh", ente: "Ente", fuchs: "Fuchs", drache: "Drache", robbe: "Robbe", delfin: "Delfin" };
/* ---------- Was passt wohin? Ergibt sich aus den Räumen der Orte und dem Feld „ort“ am Gegenstand, neue Vorräte kommen von selbst dazu ---------- */
const einmal = l => [...new Set(l)].filter(k => M[k]), ortDinge = {}, dinge = o => ortDinge[o] ||= einmal([...(V.ORTE[o]?.raeume || []).flatMap(q => q.dinge), ...Object.keys(M).filter(k => M[k].ort === o)]);
const glatt = t => String(t || "").toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
/* Der Raum aus dem Vorrat, der diesem am nächsten kommt: erst der Name, sonst Boden und Farbe, damit auch umbenannte Räume ihre Sachen behalten */
function vorbild(r, ort) {
  const n = glatt(r?.name).replace(/ \d+$/, ""); let top = null; if (!r) return null;
  for (const [o, O] of Object.entries(V.ORTE)) for (const q of O.raeume) { const m = glatt(q.name), w = (n === m ? 10 : m.length > 3 && n.length > 3 && (n.endsWith(m) || m.endsWith(n)) ? 6 : 0) + (q.ton === r.ton && q.boden === r.boden ? 7 : 0); if (w > 5 && (!top || w + (o === ort ? 2 : 0) > top.w)) top = { w: w + (o === ort ? 2 : 0), o, q }; }
  return top;
}
function ortVon(f) {
  const w = {}; for (const k of P.raeumeDa(f)) { const n = glatt(f.raeume[k].name).replace(/ \d+$/, ""); for (const [o, O] of Object.entries(V.ORTE)) if (O.raeume.some(q => glatt(q.name) === n || q.ton === f.raeume[k].ton && q.boden === f.raeume[k].boden)) w[o] = (w[o] || 0) + 1; }
  for (const o in V.ORTE) { const l = dinge(o); w[o] = (w[o] || 0) + f.dinge.filter(q => l.includes(q[0])).length * .2 + (V.ORTE[o].welt === f.welt ? .5 : 0); } return Object.keys(w).sort((a, b) => w[b] - w[a])[0];
}
/* Was in Räume dieser Art auch sonst passt. Geräte aus unserer Zeit nur, wo es sie am Ort schon gibt */
const ART = [[/küche|kombüse|mensa|café|bäckerei|backstube/, "herd spuele kuehlschrank tisch stuhl hocker regal kiste fass"], [/bad$|bade|dusche|toilette|wasch|umkleide/, "wanne klo waschbecken pfuetze hocker spind bank1 matte"], [/schlaf|kinder|turmzimmer|kajüte|zelt|traum/, "bett schrank kommode teppich kissen stehlampe spielkiste matratze schlafsack hocker"], [/wohn|saal|stube|salon|lounge|lehrer|theaterraum/, "sofa sessel tisch stuhl teppich regal kommode stehlampe pflanze klavier fernseher"], [/klasse|schul|büro|bücherei|bibliothek|labor|werk/, "tisch stuhl regal schreibtisch schrank pflanze globus hocker"],  [/turn|sport/, "matte bank kiste bank1 hocker spind"], [/flur|eingang|^halle|foyer|gang$|diele/, "bank1 garderobe kommode teppich pflanze bank spind"], [/keller|dachboden|garage|lager|laderaum|kammer|stall|scheune|speicher|schuppen/, "kiste fass regal strohballen schrank hocker matratze"], [/see$|ufer|strand|teich|fluss|bach/, "boot schilf stein stamm pfuetze baum decke"]].map(([r, l]) => [r, l.split(" ")]);
const DRAUSSEN = "baum busch beet bank stein tanne stamm pfuetze bank1 decke".split(" "), DRINNEN = "stuhl tisch hocker regal schrank teppich pflanze kiste".split(" "), NEUZEIT = new Set(["kuehlschrank", "fernseher", "klo", "herd", "spuele", "waschbecken", "spind"]);
function raumDinge(r, v, ort) {
  const da = new Set(dinge(ort)), n = String(r.name).toLowerCase(), art = ART.filter(([re]) => re.test(n) || v && re.test(v.q.name.toLowerCase())).flatMap(q => q[1]), eigen = v ? v.q.dinge : [];
  return einmal([...eigen, ...[...art, ...(r.aussen ? DRAUSSEN : art.length ? [] : v ? DRINNEN : [])].filter(k => !NEUZEIT.has(k) || da.has(k))]).slice(0, 14);
}
/* [Kennung, Überschrift, Gegenstände, von sich aus offen]: erst der Raum, dann der Ort, dann alles andere. Nichts steht doppelt */
function dingGruppen(r, ort) {
  const da = new Set(), neu = l => einmal(l).filter(k => !da.has(k) && da.add(k)), v = vorbild(r, ort), l = [];
  const raum = neu(r ? raumDinge(r, v, ort) : []); if (raum.length) l.push(["raum", `Passt zu: ${r.name}`, raum, true]); l.push(["ort", `${raum.length ? "Mehr für" : "Passt zu"}: ${V.ORTE[ort].n}`, neu(dinge(ort)), !raum.length]);
  for (const [t, q] of V.DINGE) l.push(["g" + t, t, neu(q), false]); for (const [o, O] of Object.entries(V.ORTE)) l.push(["o" + o, O.n, neu(dinge(o)), false]); return l.filter(q => q[2].length);
}

function oeffnen(d, { fertig } = {}) {
  let f = V.sauber(kopie(Z.fallVon(d))), schritt = 0, start = !d.begonnen, zurueck = [], vor = [], letzte = null, vorrat = {}, B = null, andere = null, zeigeWeg = false, listeAuf = false, uhr = 0;
  let pinsel = f.karte[0][0] === "." ? P.raeumeDa(f)[0] : f.karte[0][0], modusR = "malen", dingP = null, dingW = -1, figW = f.personen[0], look = null, bearbeite = null, entwurf = "", stufe = 1, fein = 1, reifS = 1, ortW = "haus", grW = 6, loesung = false, markiert = [], raumD = null, feldW = null, klapp = {}, such = {}, wortW = f.woerter || null, wortAuf = false, wortSelbst = false; const wortEigen = new Set();
  const ort = () => Object.prototype.hasOwnProperty.call(V.ORTE, d.ort || "") ? d.ort : ortVon(f);
  Krimi.bilder.stil = Z.bilderstil(d);   // Auswahl und Plan zeigen dieselben Bilder wie das Blatt
  const alt = document.activeElement, bg = document.createElement("div"); bg.className = "kr-bg";
  bg.innerHTML = `<div class="kr-ed" role="dialog" aria-modal="true" aria-label="Krimi-Rätsel bauen" tabindex="-1"><header><b>Krimi-Rätsel bauen</b><nav></nav><span class="kr-hist"><button class="wg-ik" data-x="rueck" title="Rückgängig (Strg+Z)" aria-label="Rückgängig">${IC.zurueck}</button><button class="wg-ik" data-x="vor" title="Wiederholen" aria-label="Wiederholen">${IC.vor}</button></span><button class="wg-k haupt" data-x="fertig">Fertig</button></header>
    <div class="kr-haupt"><section class="kr-buehne"><div class="kr-plan"><div class="kr-bild"></div><svg class="kr-griff" aria-hidden="true"></svg><div class="kr-pop" hidden></div></div><div class="kr-pruef" aria-live="polite"></div></section><aside class="kr-panel"></aside></div></div>`;
  document.body.appendChild(bg); AB.blattMerken?.();
  const $ = s => bg.querySelector(s), buehne = $(".kr-bild"), griff = $(".kr-griff"), pop = $(".kr-pop"), panel = $(".kr-panel"), F = () => Z.farben(f), nm = id => id === "?" ? P.gross(f.der) : f.wer[id].n;

  /* ---------- Ändern, Rückgängig, Speichern ---------- */
  const speichern = () => { d.fall = kopie(f); d.begonnen = true; clearTimeout(uhr); uhr = setTimeout(pruefen, 140); };
  function tue(fn, o = {}) {
    const vorher = JSON.stringify(f); if (fn(f) === false) return; Object.assign(f.raeume, Object.fromEntries(Object.entries(vorrat).filter(([k]) => !f.raeume[k]))); const alle = { ...f.raeume };
    f = V.sauber(f); for (const k in alle) if (!f.raeume[k]) vorrat[k] = alle[k]; else delete vorrat[k]; if (JSON.stringify(f) === vorher && !o.immer) { male(o); return; }
    merke(vorher, o.feld); andere = null; speichern(); male(o);
  }
  function merke(vorher, feld) { const jetzt = Date.now(); if (!(feld && letzte?.feld === feld && jetzt - letzte.t < 2500)) { zurueck.push(vorher); if (zurueck.length > 120) zurueck.shift(); } letzte = feld ? { feld, t: jetzt } : null; vor = []; }
  function springe(von, nach) { if (!von.length) return; feldW = null; nach.push(JSON.stringify(f)); f = V.sauber(JSON.parse(von.pop())); vorrat = {}; letzte = null; andere = null; dingW = -1; bearbeite = null; if (!f.personen.includes(figW) && figW !== "") figW = f.personen[0]; if (!f.raeume[pinsel] && pinsel !== ".") pinsel = P.raeumeDa(f)[0]; popZu(); speichern(); male(); }
  function pruefen() { B = P.befund(f); maleSchritte(); malePruef(); maleGriff(); if (schritt === 3) maleHinweise(); if (schritt === 4) maleBlatt(); }
  const aufsBlatt = () => AB.blattGeaendert?.();

  /* ---------- Zeichnen ---------- */
  function male(o = {}) { if (start) return maleStart(); bg.classList.remove("start"); maleSchritte(); schritt === 4 ? maleBlatt() : malePlan(); if (o.panel !== false) malePanel(); $('[data-x="rueck"]').disabled = !zurueck.length; $('[data-x="vor"]').disabled = !vor.length; if (!B) malePruef(); }
  function maleSchritte() {
    const l = B?.liste || [], zahl = i => l.filter(b => b.wo === i && b.art !== "tipp").length;
    $("nav").innerHTML = SCHRITTE.map((t, i) => { const n = zahl(i), da = B && !n && [true, true, B.steht, B.eindeutig, B.fertig][i]; return `<button data-schritt="${i}" class="${i === schritt && !start ? "an" : ""}" ${i === schritt ? 'aria-current="step"' : ""}><i class="${n ? "nicht" : da ? "gut" : ""}">${n || (da ? IC.gut : i + 1)}</i><span>${t}</span></button>`; }).join("");
  }
  let bildDran = 0; const malePlan = () => { if (!bildDran) bildDran = requestAnimationFrame(() => { bildDran = 0; if (start || schritt === 4 || !bg.isConnected) return; const C = F(), wer = andere || f.loesung, g = andere ? { ...f, loesung: andere } : f;
    const fig = schritt >= 2 ? [...f.personen, "?"].filter(id => wer[id] && f.karte[wer[id][1]][wer[id][0]] !== ".").map(id => Z.stein(g, id, C, "")) : [];
    buehne.className = "kr-bild"; griff.style.display = ""; buehne.innerHTML = Krimi.plan(Z.zumZeichnen(f), { figuren: fig, schatten: false }); griff.setAttribute("viewBox", buehne.firstElementChild.getAttribute("viewBox")); maleGriff(); }); };
  const R = (x, y, w, h, k, x2 = "") => `<rect x="${x * 100}" y="${y * 100}" width="${w * 100}" height="${h * 100}" class="${k}" ${x2}/>`;
  function maleGriff() {
    if (start || schritt === 4) return; const n = f.karte.length; let s = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (f.karte[y][x] === ".") s += R(x, y, 1, 1, "aussen");
    for (const k of new Set((B?.liste || []).filter(b => b.art === "fehler" && b.wo <= 2 && b.wo === schritt && !b.mehrdeutig).flatMap(b => b.felder || []))) { const [x, y] = P.xy(k); s += R(x, y, 1, 1, "falsch"); }
    for (const k of markiert) { const [x, y] = P.xy(k); s += R(x, y, 1, 1, "mark"); }
    if (schritt === 0 && modusR === "tueren") for (const [x, y, r] of waende()) { const da = f.tueren.some(t => t[0] === x && t[1] === y && t[2] === r); s += r === "u" ? `<rect x="${x * 100 + 20}" y="${y * 100 + 84}" width="60" height="32" rx="9" class="tuer${da ? " da" : ""}"/>` : `<rect x="${x * 100 + 84}" y="${y * 100 + 20}" width="32" height="60" rx="9" class="tuer${da ? " da" : ""}"/>`; }
    if (schritt === 1 && f.dinge[dingW]) { const g = f.dinge[dingW]; s += R(g[1], g[2], P.breite(g), P.hoehe(g), "wahl"); }
    if (schritt >= 2 && !andere) { const p = f.loesung[figW]; if (p) s += `<circle cx="${p[0] * 100 + 50}" cy="${p[1] * 100 + 46}" r="48" class="wahl"/>`; }
    const an = popFeld || (schritt === 1 ? feldW : null); if (an) s += R(an[0], an[1], 1, 1, "wahl"); if (zieh?.geist) s += zieh.geist; griff.innerHTML = s;
  }
  function waende() { const n = f.karte.length, l = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = f.karte[y][x]; if (y + 1 < n && f.karte[y + 1][x] !== k) l.push([x, y, "u"]); if (x + 1 < n && f.karte[y][x + 1] !== k) l.push([x, y, "r"]); } return l; }
  function maleBlatt() {
    griff.style.display = "none"; popZu(); buehne.className = "kr-bild blatt"; const doc = ABSpeicher.aktuell(), b = { ...d, fall: f, nr: undefined }, c = { ...AB.ctxBaustein(AB.ctxBasis(doc), b, 182), loes: loesung };
    try { const r = AB.B.krimi.render(b, c); buehne.innerHTML = `<svg viewBox="-9 -9 200 ${r.h + 18}" fill="#16202b" xmlns="http://www.w3.org/2000/svg">${r.svg}</svg>`; } catch (e) { console.error(e); }
  }

  /* ---------- Prüfung unter dem Plan ---------- */
  function malePruef() {
    const el = $(".kr-pruef"); if (!B) { el.innerHTML = ""; return; }
    const ernst = B.liste.filter(b => b.art !== "tipp"), zeile = (b, i) => `<li class="${b.art}"><i>${b.art === "tipp" ? IC.frage : IC.nicht}</i><button data-befund="${i}">${esc(b.text)}</button>${b.tun ? `<button class="kr-klein" data-tun="${b.tun[1]}">${b.tun[0]}</button>` : ""}</li>`;
    const erst = B.liste[0], alle = B.liste.map(zeile); let kopf = "";
    if (B.fertig) kopf = `<div class="kr-stand gut"><i>${IC.gut}</i><span><b>Alles stimmt.</b> Genau eine Lösung, ${esc(nm(B.taeter))} war es.${B.weg?.fertig ? ` Schwierigkeit: ${stufenText(B.weg)}.` : ""}</span>${B.liste.length ? `<button class="kr-klein" data-x="liste">${listeAuf ? "Weniger" : B.liste.length === 1 ? "1 Tipp" : B.liste.length + " Tipps"}</button>` : ""}</div>`;
    else kopf = `<ul class="kr-liste erst">${zeile(erst, 0)}</ul>${alle.length > 1 ? `<button class="kr-klein mehr" data-x="liste">${listeAuf ? "Weniger" : `Noch ${alle.length - 1}`}</button>` : ""}`;
    const rest = B.fertig ? alle : alle.slice(1); el.className = "kr-pruef " + (B.fertig ? "gut" : ernst.some(b => b.art === "fehler") ? "fehler" : "achtung");
    el.innerHTML = kopf + (listeAuf && rest.length ? `<ul class="kr-liste">${rest.join("")}</ul>` : "") + (B.mehrdeutig && schritt === 3 && B.mehrdeutig.l.length ? `<button class="kr-klein mehr" data-x="andere">${andere ? "Meine Lösung zeigen" : "Andere Lösung zeigen"}</button>` : "");
  }

  /* ---------- Anfang: leer, gewürfelt oder ein fertiger Fall ---------- */
  function maleStart() {
    bg.classList.add("start"); maleSchritte(); popZu(); $(".kr-pruef").innerHTML = ""; griff.innerHTML = "";
    panel.innerHTML = `<div class="kr-start"><h2>Womit fängst du an?</h2>
      <section class="kr-los"><h3>Ort aussuchen</h3><p>„Fertiges Rätsel“ würfelt alles, vom Plan bis zu den Hinweisen. Danach änderst du, was du willst.</p><div class="kr-orte">${Object.entries(V.ORTE).map(([k, o]) => `<button data-ort="${k}" class="${k === ortW ? "an" : ""}" aria-pressed="${k === ortW}">${dingBild(ortDing(k, o))}<span>${o.n}</span></button>`).join("")}</div>
        <div class="kr-reihe"><label>Größe</label>${groessen(grW, "grw")}</div>${stufenWahl(grW)}${woerterFeld()}<div class="kr-reihe kr-los-k"><button class="wg-k haupt" data-x="raetsel">${IC.wuerfel}Fertiges Rätsel</button><button class="wg-k" data-x="wuerfelOrt">Nur den Plan würfeln</button><button class="wg-k" data-x="leer">Leerer Plan</button></div></section>
      <section><h3>Fertigen Fall umbauen</h3><div class="wg-seg" role="group" aria-label="Schwierigkeit der Fälle">${[1, 2, 3, 4, 5, 6].map(i => `<button data-reif="${i}" class="${reifS === i ? "an" : ""}" aria-pressed="${reifS === i}">${STUFE[i] || "Lagebeziehungen"}</button>`).join("")}</div><div class="kr-faelle">${V.fertige().filter(q => reifS === 6 ? q.lage : !q.lage && q.stufe === reifS).sort((a, b) => reifS === 6 ? 0 : (a.fein || 0) - (b.fein || 0)).map(q => `<button data-fertig="${q.id}">${img("v" + q.id, () => Krimi.plan(q, { schilder: false, schatten: false }))}<b>${esc(q.titel)}</b><small>${q.karte.length} × ${q.karte.length}, ${q.fein ? P.FEIN[q.fein] : STUFE[q.stufe]}</small></button>`).join("")}</div></section>
      ${d.begonnen ? `<button class="wg-k" data-x="startZu">Zurück zu meinem Rätsel</button>` : ""}</div>`; panel.scrollTop = 0;
  }
  const ortDing = (k, o) => { const l = o.raeume.flatMap(r => r.dinge); return l.find(q => Krimi.M[q].ort === k) || l[0]; };   // zeigt den Ort: möglichst etwas, das es nur dort gibt
  /* Stufe, bei „Sehr leicht“ und „Leicht“ dazu die feine Stufe, soweit es sie bei dieser Plangröße gibt */
  const feinJetzt = n => { const l = P.feinFuer(stufe, n); return l.includes(fein) ? fein : l[l[0] > fein ? 0 : l.length - 1]; };
  const stufenWahl = n => `<div class="wg-seg" role="group" aria-label="Schwierigkeit">${[1, 2, 3, 4, 5].map(i => `<button data-stufe="${i}" class="${stufe === i ? "an" : ""}" aria-pressed="${stufe === i}">${STUFE[i]}</button>`).join("")}</div>${stufe < 3 ? `<div class="wg-seg" role="group" aria-label="Feine Stufe">${[1, 2, 3].map(i => `<button data-fein="${i}" class="${feinJetzt(n) === i ? "an" : ""}" aria-pressed="${feinJetzt(n) === i}"${P.feinFuer(stufe, n).includes(i) ? "" : " disabled"}>${gross(P.FEIN[i])}</button>`).join("")}</div>` : ""}`;
  const gross = t => t[0].toUpperCase() + t.slice(1), stufenText = w => STUFE[w.stufe] + (w.fein ? `, ${P.FEIN[w.fein]}` : "");
  const groessen = (n, k) => `<div class="wg-seg" role="group" aria-label="Größe">${[4, 5, 6, 7, 8, 9].map(i => `<button data-${k}="${i}" class="${i === n ? "an" : ""}" aria-pressed="${i === n}">${i} × ${i}</button>`).join("")}</div>`;
  function neuerFall(g, s = 0) { feldW = null; wortAuf = wortSelbst = false; vorrat = {}; start = false; schritt = s; pinsel = P.raeumeDa(g)[0]; figW = g.personen[0]; dingW = -1; dingP = null; look = null; bearbeite = null; tue(q => { Object.assign(q, g); }, { immer: true }); }

  /* ---------- Wörter für die Hinweise: am Anfang für das nächste Rätsel (wortW), danach für dieses ---------- */
  const wortJetzt = () => (start ? wortW : f.woerter) || null, KE = P.KERN, bildchen = (k, w) => { const z = KE.zeichen(k, { seite: w?.neben === "seite" }); return z ? `<svg viewBox="0 0 60 60" aria-hidden="true">${z}</svg>` : ""; };
  const wortArt = w => !w ? "normal" : w.neben === "seite" && w.an.length === KE.LAGEWOERTER.an.length && KE.LAGEWOERTER.an.every(k => w.an.includes(k)) ? "lage" : "eigen";
  function woerterFeld() {
    const w = wortJetzt(), g = { woerter: w }, an = new Set(KE.an(g)), art = wortSelbst ? "eigen" : wortArt(w), gruppen = [...new Set(KE.WOERTER.map(q => q.g))], waehl = KE.WOERTER.filter(q => q.t && an.has(q.k));
    return `<div class="kr-woerter"><div class="kr-ein"><span>Wörter für die Hinweise</span><div class="wg-seg" role="group" aria-label="Wörter für die Hinweise">${[["normal", "Alle üblichen"], ["lage", "Lagebeziehungen"], ["eigen", "Selbst wählen"]].map(([k, t]) => `<button data-wvor="${k}" class="${art === k ? "an" : ""}" aria-pressed="${art === k}">${t}</button>`).join("")}</div></div>
      <button class="kr-klein kr-wauf" data-wauf="1" aria-expanded="${wortAuf}">${wortAuf ? "Wörter ausblenden" : "Wörter ansehen und anpassen"}</button>
      ${wortAuf ? `<div class="kr-wfeld"><p class="kr-tipp">Nur die farbigen Wörter kommen in gewürfelten Hinweisen und Vorschlägen vor. Tippe, um eins an- oder auszuschalten.</p><h4>Das heißt „${esc(KE.wort(g, "neben"))}“</h4><div class="wg-seg" role="group" aria-label="Bedeutung von neben">${[["seite", "Nur links oder rechts"], ["rund", "Auch darüber und darunter"]].map(([k, t]) => `<button data-wneben="${k}" class="${(w?.neben === "seite") === (k === "seite") ? "an" : ""}" aria-pressed="${(w?.neben === "seite") === (k === "seite")}">${t}</button>`).join("")}</div>${gruppen.map(t => `<h4>${t}</h4><div class="kr-chips">${KE.WOERTER.filter(q => q.g === t).map(q => `<button data-wan="${q.k}" class="${an.has(q.k) ? "an" : ""}" aria-pressed="${an.has(q.k)}">${bildchen(q.k, w)}<span>${esc(q.t || q.k === "nichtneben" ? KE.wort(g, q.k) : q.n)}</span></button>`).join("")}</div>`).join("")}
        ${waehl.length ? `<h4>So steht es im Satz</h4><div class="kr-wtexte">${waehl.map(q => { const t = KE.wort(g, q.k), frei = wortEigen.has(q.k) || !q.t.includes(t), fig = q.g === "Zu anderen Figuren", nach = q.k === "aussen" || q.k === "innen" ? "" : fig ? " Ben" : " einem Stuhl"; return `<div class="kr-wtext">${bildchen(q.k, w)}<select data-wtext="${q.k}" aria-label="Wortlaut für ${q.n}">${q.t.map(x => `<option${!frei && x === t ? " selected" : ""}>${esc(x)}</option>`).join("")}<option value="*"${frei ? " selected" : ""}>Eigenes Wort …</option></select>${frei ? `<label class="kr-wfrei"><input data-wfrei="${q.k}" value="${esc(q.t.includes(t) ? "" : t)}" maxlength="24" placeholder="${esc(q.t[0])}" aria-label="Eigenes Wort für ${q.n}" autocomplete="off">${nach ? `<small>${nach} …</small>` : ""}</label>` : ""}</div>`; }).join("")}</div>` : ""}</div>` : ""}</div>`;
  }
  /* fn bekommt die Wörter zum Ändern oder liefert ganz neue */
  function woerterNeu(fn, o = {}) {
    const alt = wortJetzt(), k = { neben: alt?.neben, an: [...KE.an({ woerter: alt })], text: { ...alt?.text } }, neu = V.woerterSauber(fn(k) || k), o1 = panel.scrollTop; wortW = neu;
    if (start) { if (o.panel !== false) { maleStart(); panel.scrollTop = o1; } return; }
    tue(g => { if (neu) g.woerter = neu; else delete g.woerter; }, o); if (o.panel !== false) { malePanel(); if (schritt === 3) maleHinweise(); }
  }
  const ausgeschaltet = () => { const an = new Set(KE.an(f)); return f.personen.flatMap(id => f.hinweise[id].filter(e => e.h && !an.has(e.h[0]))); };

  /* ---------- Bedienfelder ---------- */
  function malePanel() { const s = panel.scrollTop, gleich = panel.dataset.s === String(schritt); panel.dataset.s = schritt; panel.innerHTML = [feldRaeume, feldDinge, feldFiguren, feldHinweise, feldFall][schritt]() + `<div class="kr-weiter">${schritt ? `<button class="wg-k" data-schritt="${schritt - 1}">Zurück</button>` : `<button class="wg-k" data-x="neu">Neu anfangen</button>`}${schritt < 4 ? `<button class="wg-k haupt" data-schritt="${schritt + 1}">Weiter: ${SCHRITTE[schritt + 1]}</button>` : `<button class="wg-k haupt" data-x="fertig">Fertig</button>`}</div>`; panel.scrollTop = gleich ? s : 0; }
  const tupfer = (l, an, k) => `<div class="kr-tupfer">${l.map(c => `<button data-${k}="${c}" style="background:${c}" class="${c === an ? "an" : ""}" aria-label="Farbe ${c}" aria-pressed="${c === an}"></button>`).join("")}</div>`;
  const eingabe = (l, k, v, max, p = "") => `<label class="kr-ein"><span>${l}</span><input data-f="${k}" value="${esc(v)}" maxlength="${max}" placeholder="${esc(p)}" autocomplete="off"></label>`;
  const wahlFeld = (l, k, o, v) => `<label class="kr-ein"><span>${l}</span><select data-f="${k}">${Object.entries(o).map(([a, b]) => `<option value="${a}"${a === v ? " selected" : ""}>${b}</option>`).join("")}</select></label>`;
  const haken = (l, k, v) => `<label class="kr-haken"><input type="checkbox" data-f="${k}"${v ? " checked" : ""}><span>${l}</span></label>`;
  const alleRaeume = () => ({ ...f.raeume, ...vorrat });

  function feldRaeume() {
    const A = alleRaeume(), r = A[pinsel], zahl = k => f.karte.join("").split(k).length - 1;
    return `<h2>Räume</h2><div class="kr-reihe"><label>Größe</label>${groessen(f.karte.length, "gr")}</div>${ortFeld()}<div class="wg-seg kr-zwei"><button data-modusr="malen" class="${modusR === "malen" ? "an" : ""}">Räume malen</button><button data-modusr="tueren" class="${modusR === "tueren" ? "an" : ""}">Türen setzen</button></div>
      ${modusR === "tueren" ? `<p class="kr-tipp">Tippe im Plan auf eine Wand. Noch einmal tippen nimmt die Tür weg.</p><div class="kr-reihe"><button class="wg-k" data-x="tuerAuto">Türen automatisch</button><button class="wg-k" data-x="tuerWeg">Alle Türen weg</button></div>`
      : `<p class="kr-tipp">Wähle einen Raum und male ihn mit gedrückter Maus oder dem Finger in den Plan.</p><div class="kr-raeume">${Object.keys(A).map(k => `<button data-pinsel="${k}" class="${k === pinsel ? "an" : ""}" aria-pressed="${k === pinsel}"><i style="background:${Krimi.mix(Krimi.BODEN[A[k].boden][0], A[k].ton, .35)}"></i><span>${esc(A[k].name || "Ohne Namen")}</span><small>${zahl(k)}</small></button>`).join("")}<button data-pinsel="." class="${pinsel === "." ? "an" : ""}"><i class="kr-aus"></i><span>Außerhalb</span><small>${zahl(".")}</small></button><button class="plus" data-x="raumNeu">${IC.plus}<span>Neuer Raum</span></button></div>
      ${r ? `<div class="kr-kasten"><div class="kr-kopfz"><h3>${esc(r.name || "Raum")}</h3><button class="kr-klein" data-x="raumArt">Anderen Raum wählen</button><button class="wg-ik" data-x="raumWeg" title="Raum löschen" aria-label="Raum löschen">${IC.weg}</button></div>${eingabe("Name", "raum.name", r.name, 24)}${eingabe(`So steht es im Hinweis: „${esc(f.personen[0] ? f.wer[f.personen[0]].n : "Ada")} war …“`, "raum.in", r.in, 40)}
        <div class="kr-ein"><span>Boden</span><div class="kr-boden">${Object.entries(V.BODEN).map(([k, t]) => `<button data-boden="${k}" class="${r.boden === k ? "an" : ""}" title="${t}" aria-label="${t}" aria-pressed="${r.boden === k}">${bodenBild(k)}</button>`).join("")}</div></div><div class="kr-ein"><span>Farbe</span>${tupfer(V.TOENE, r.ton, "ton")}</div>${haken("Draußen (ohne Wandtapete)", "raum.aussen", r.aussen)}${r.aussen ? "" : `<div class="kr-ein"><span>Tapete</span>${tupfer(V.TAPETEN, r.tapete, "tapete")}</div>`}</div>` : ""}`}`;
  }
  /* ---------- Auswahl mit Suche und Gruppen zum Aufklappen. Der Inhalt einer Gruppe entsteht erst beim Öffnen ---------- */
  const dn = k => k === "bank1" ? "Kleine Bank" : M[k].n, palette = (l, k) => `<div class="kr-dinge">${l.map(q => `<button data-${k}="${q}" class="${q === dingP && k === "dingp" ? "an" : ""}" title="${dn(q)}">${dingBild(q)}<span>${dn(q)}</span></button>`).join("")}</div>`;
  const raumChips = l => `<div class="kr-chips">${l.map(([o, i]) => { const q = V.ORTE[o].raeume[i]; return `<button data-raumart="${o}|${i}"><i style="background:${Krimi.mix(Krimi.BODEN[q.boden][0], q.ton, .35)}"></i>${esc(q.name)}</button>`; }).join("")}</div>`;
  const opferOrt = o => o.ort || Krimi.OPFER?.find(q => q.ding === o.ding)?.ort || "", opferKnopf = l => `<div class="kr-opfer">${l.map(o => `<button data-opfer="${o.ding}" class="${f.ding === o.ding ? "an" : ""}" aria-pressed="${f.ding === o.ding}" title="${o.n}">${sacheBild(o.ding)}<span>${o.n}</span></button>`).join("")}</div>`;
  const orteSortiert = () => { const o = ort(); return [o, ...Object.keys(V.ORTE).filter(k => k !== o)]; }, raumVon = k => f.raeume[k] || null;
  /* je Art: die Gruppen, wie eine Gruppe aussieht, wonach gesucht wird */
  const WAHL = {
    dingp: { platz: "Gegenstand suchen", gruppen: () => dingGruppen(raumVon(raumD), ort()), zeig: l => palette(l, "dingp"), mini: k => dingBild(k), such: dingSuche },
    dingpop: { platz: "Gegenstand suchen", gruppen: () => dingGruppen(raumVon(raumD), ort()), zeig: l => palette(l, "dingpop"), mini: k => dingBild(k), such: dingSuche },
    raum: { platz: "Raum suchen", gruppen: () => orteSortiert().map((o, i) => ["r" + o, V.ORTE[o].n, V.ORTE[o].raeume.map((q, j) => [o, j]), !i]), zeig: raumChips, such: t => Object.entries(V.ORTE).flatMap(([o, O]) => O.raeume.map((q, i) => [[o, i], glatt(q.name), glatt(O.n)])).filter(q => q[1].includes(t) || q[2].includes(t)).sort((a, b) => b[1].startsWith(t) - a[1].startsWith(t)).map(q => q[0]) },
    opfer: { platz: "Gesuchtes finden", gruppen: () => { const g = {}; for (const o of V.OPFER) (g[opferOrt(o)] ||= []).push(o); const da = ort(); return [["sda", `Passt zu: ${V.ORTE[da].n}`, g[da] || [], true], ["s", g[da] ? "Passt überall" : "Zur Auswahl", g[""] || [], true], ...Object.keys(V.ORTE).filter(o => o !== da && g[o]).map(o => ["s" + o, V.ORTE[o].n, g[o], false])].filter(q => q[2].length); }, zeig: opferKnopf, mini: o => sacheBild(o.ding), such: t => V.OPFER.filter(o => glatt(o.n).includes(t) || glatt(V.ORTE[opferOrt(o)]?.n).includes(t)) },
  };
  const figurKnopf = l => `<div class="kr-besetzung">${l.map(b => `<button data-besetz="${b}" class="${!f.wer[look].wie && f.wer[look].b === b ? "an" : ""}" title="${Leute.L[b].n}">${figurBild(b)}</button>`).join("")}</div>`, figurBild = b => img("b" + b + f.welt, () => Z.portrait({ ...f, wer: { q: { b } } }, "q", { h: 132 }));
  WAHL.figur = { platz: "Figur suchen", gruppen: () => { const c = P.buchstabe(f, look), da = new Set(), neu = l => l.filter(b => !da.has(b) && da.add(b)), L = Leute.L, B_ = V.BESETZUNG; return [["fb", `Mit ${c}`, neu(V.nachBuchstabe(c, ort())), true], ["fo", "Passt an diesen Ort", neu(V.passend(ort())), false], ["fk", "Kinder", neu(B_.filter(b => L[b].k && !L[b].tier)), false], ["ft", "Tiere", neu(B_.filter(b => L[b].tier)), false], ["fe", "Erwachsene", neu(B_), false]].filter(q => q[2].length); }, zeig: figurKnopf, mini: figurBild, such: t => V.BESETZUNG.filter(b => glatt(Leute.L[b].n).includes(t) || glatt(Leute.L[b].r).includes(t)) };
  function dingSuche(t) {
    const da = new Set(dinge(ort())), note = k => { const n = glatt(dn(k)); return n.startsWith(t) ? 4 : n.includes(t) ? 3 : 0; }, alle = einmal([...V.DINGE.flatMap(q => q[1]), ...Object.keys(V.ORTE).flatMap(dinge)]), treffer = {};
    for (const k of alle) treffer[k] = note(k); for (const [o, O] of Object.entries(V.ORTE)) { const g = glatt(O.n).includes(t); for (const k of g ? dinge(o) : O.raeume.filter(q => glatt(q.name).includes(t)).flatMap(q => q.dinge)) if (k in treffer) treffer[k] ||= 1; }
    return alle.filter(k => treffer[k]).sort((a, b) => treffer[b] - treffer[a] || da.has(b) - da.has(a));
  }
  function gruppenBild(art) {
    const W = WAHL[art], t = glatt(such[art]); if (t) { const l = W.such(t); return l.length ? W.zeig(l) : `<p class="kr-tipp">Dazu gibt es nichts. Suche zum Beispiel nach „${art === "raum" ? "Küche" : art === "opfer" ? "Kuchen" : "Tisch"}“ oder nach einem Ort.</p>`; }
    return W.gruppen().map(([id, titel, l, offen]) => { const auf = klapp[art + id] ?? offen; return `<details class="kr-klapp" data-klapp="${art}|${esc(id)}"${auf ? " open" : ""}><summary><b>${esc(titel)}</b>${W.mini ? `<span class="kr-mini">${l.slice(0, 3).map(W.mini).join("")}</span>` : ""}<small>${l.length}</small>${IC.pfeil}</summary><div class="kr-innen">${auf ? W.zeig(l) : ""}</div></details>`; }).join("");
  }
  const auswahl = art => `<input class="kr-suche" type="search" data-suche="${art}" value="${esc(such[art] || "")}" placeholder="${WAHL[art].platz}" aria-label="${WAHL[art].platz}" autocomplete="off" enterkeyhint="search"><div class="kr-gruppen" data-art="${art}">${gruppenBild(art)}</div>`;
  const ortFeld = () => `<label class="kr-ein kr-ortw"><span>Ort</span><select data-ortw aria-label="Ort">${Object.entries(V.ORTE).map(([k, o]) => `<option value="${k}"${k === ort() ? " selected" : ""}>${esc(o.n)}</option>`).join("")}</select></label>`;
  function feldDinge() {
    const g = f.dinge[dingW], k = g?.[0]; if (!f.raeume[raumD]) raumD = P.raeumeDa(f)[0];
    if (feldW) return `<div class="kr-kopfz"><h2>Was steht hier?</h2><button class="wg-ik" data-x="feldZu" title="Auswahl schließen (Esc)" aria-label="Auswahl schließen">${IC.zu}</button></div><p class="kr-tipp">${wo(feldW)}</p>${auswahl("dingp")}`;
    return `<h2>Gegenstände</h2><p class="kr-tipp">Tippe im Plan auf ein Feld und such aus, was dort steht. Ziehen verschiebt. Oder wähle hier etwas und setze es mehrmals.</p>
      ${g ? `<div class="kr-kasten"><div class="kr-kopfz"><h3>${M[k].n}</h3><button class="wg-ik" data-x="dingWeg" title="Löschen (Entf)" aria-label="Löschen">${IC.weg}</button></div><p class="kr-tipp">${M[k].s ? "Hier kann eine Figur sein." : "Hier ist kein Platz für eine Figur."}</p>${V.DEHNBAR.has(k) ? `<div class="kr-reihe"><label>Breite</label><div class="wg-seg">${[1, 2, 3, 4].map(i => `<button data-dw="${i}" class="${P.breite(g) === i ? "an" : ""}">${i}</button>`).join("")}</div><label>Höhe</label><div class="wg-seg">${[1, 2, 3, 4].map(i => `<button data-dh="${i}" class="${P.hoehe(g) === i ? "an" : ""}">${i}</button>`).join("")}</div></div>${k === "teppich" ? `<div class="kr-dinge farben">${V.TEPPICH.map((c, i) => `<button data-teppich="${i}" aria-label="Farbe ${i + 1}">${dingBild("teppich", { c })}</button>`).join("")}</div>` : ""}` : ""}</div>` : ""}
      ${dingP ? `<div class="kr-pinsel">${dingBild(dingP)}<span><b>${M[dingP].n}</b> setzen: Tippe auf freie Felder.</span><button class="kr-klein" data-dingp="">Fertig</button></div>` : ""}${ortFeld()}<div class="kr-fuer" role="group" aria-label="Raum">${P.raeumeDa(f).map(q => `<button data-raumd="${q}" class="${q === raumD ? "an" : ""}" aria-pressed="${q === raumD}"><i style="background:${Krimi.mix(Krimi.BODEN[f.raeume[q].boden][0], f.raeume[q].ton, .35)}"></i>${esc(f.raeume[q].name || "Ohne Namen")}</button>`).join("")}</div>${auswahl("dingp")}${f.dinge.length ? `<button class="wg-k" data-x="dingeWeg">Alle Gegenstände entfernen</button>` : ""}`;
  }
  const badge = (id, C = F()) => `<b class="kr-bu" style="background:${C[id]}">${esc(P.buchstabe(f, id))}</b>`;
  function feldFiguren() {
    const C = F(), w = look && f.wer[look], T = P.taeter(f), alleDa = [...f.personen, "?"].every(id => f.loesung[id]);
    return `<h2>Figuren</h2><p class="kr-tipp">Tippe im Plan auf ein Feld und such aus, wer dort war. Ziehen verschiebt. In jeder Zeile und jeder Spalte ist genau eine Figur oder ${esc(P.klein(f.der))}.</p><div class="kr-reihe"><button class="wg-k" data-x="aufstellen">${IC.wuerfel}Zufällig aufstellen</button>${Object.keys(f.loesung).length ? `<button class="wg-k" data-x="abraeumen">Alle wegnehmen</button>` : ""}</div>
      ${alleDa && T.length === 1 ? `<div class="kr-taeter">${figBild(f, T[0])}<span><b>${esc(nm(T[0]))}</b> war allein mit ${esc(f.dem)} im Raum und war es.</span></div>` : ""}
      <div class="kr-leute">${[...f.personen, "?"].map(id => { const da = f.loesung[id]; return `<div class="kr-person ${figW === id ? "an" : ""}"><button class="bild" data-fig="${id}" aria-label="${esc(nm(id))} auswählen">${figBild(f, id)}${badge(id, C)}</button>${id === "?" ? `<span class="fest"><b>${esc(P.gross(f.der))}</b><small>Das Gesuchte, siehe Schritt 5</small></span>` : `<span><input data-f="wer.${id}.n" value="${esc(f.wer[id].n)}" maxlength="16" aria-label="Name"><input class="rolle" data-f="wer.${id}.r" value="${esc(f.wer[id].r)}" maxlength="24" aria-label="Rolle" placeholder="Rolle"></span><button class="kr-klein" data-look="${id}">${look === id ? "Schließen" : "Aussehen"}</button>`}<small class="ort ${da ? "" : "nicht"}">${da ? esc(f.raeume[f.karte[da[1]][da[0]]]?.name || "Außerhalb") : "Fehlt noch"}</small></div>${look === id && w ? aussehen(id, w) : ""}`; }).join("")}</div>`;
  }
  function aussehen(id, w) {
    const a = V.aussehen(w); return `<div class="kr-kasten">${auswahl("figur")}${haken("Zählt als Kind", `wer.${id}.k`, w.k)}
      ${Leute.TIER ? wahlFeld("Mensch oder Tier", "wie.tier", { "": "Mensch", ...Object.fromEntries(Object.keys(Leute.TIER).map(k => [k, TIERE[k] || P.gross(k)])) }, a.tier || "") : ""}${a.tier ? "" : `<h4>Selbst gestalten</h4><div class="kr-ein"><span>Haut</span>${tupfer(V.HAUT, a.h, "haut")}</div><div class="kr-ein"><span>Haare</span>${tupfer(V.HAARE, a.s, "haare")}</div><div class="kr-ein"><span>Kleidung</span>${tupfer(V.KLEIDUNG, a.o, "kleid")}</div><div class="kr-paar">${wahlFeld("Frisur", "wie.haar", V.FRISUR, a.haar)}${wahlFeld("Oberteil", "wie.kl", V.OBERTEIL, a.kl)}${wahlFeld("Bart", "wie.bart", V.BART, a.bart || "")}</div><div class="kr-reihe">${haken("Brille", "wie.brille", a.brille)}${haken("Sommersprossen", "wie.spross", a.spross)}${haken("Ohrringe", "wie.kette", a.kette)}${haken("Kindergesicht", "wie.k", a.k)}${Leute.TIER ? haken("Hörgerät", "wie.hoer", a.hoer) + haken("Augenklappe", "wie.klappe", a.klappe) : ""}</div>`}</div>`;
  }

  /* ---------- Hinweise ---------- */
  const liste = id => id ? f.hinweise[id] : f.spuren, html = (id, e) => P.text(f, id, e, esc), roh = (id, e) => P.text(f, id, e).replace(/<\/?b>/g, ""), wahrB = id => id ? P.wahre(f, id) : P.wahreSpuren(f), schl = h => JSON.stringify(h);
  const ZEICHEN = { gut: ["gut", IC.gut, "Stimmt"], falsch: ["nicht", IC.nicht, "Stimmt nicht"], unklar: ["frage", IC.frage, "Nicht verstanden"], offen: ["frage", IC.frage, "Erst die Figuren aufstellen"], nur: ["nur", IC.buch, "Nur Geschichte"] };
  function feldHinweise() {
    if (figW === "?") figW = f.personen[0]; const C = F(), alle = B?.stand || {}, n = id => liste(id).length, bereit = f.personen.every(id => f.loesung[id]) && f.loesung["?"];
    const aus = ausgeschaltet().length; return `<h2>Hinweise</h2>${woerterFeld()}${aus && bereit ? `<div class="kr-warn">${aus === 1 ? "Ein Hinweis benutzt" : aus + " Hinweise benutzen"} noch ein ausgeschaltetes Wort. <button class="kr-klein" data-tun="tauschen">Austauschen</button></div>` : ""}<div class="kr-tabs" role="tablist">${f.personen.map(id => { const s = Object.values(alle).filter(q => q.id === id); return `<button role="tab" data-hfig="${id}" aria-selected="${figW === id}" class="${figW === id ? "an" : ""}" title="${esc(nm(id))}">${figBild(f, id)}${badge(id, C)}<i class="${s.some(q => q.art === "falsch" || q.art === "unklar") ? "nicht" : n(id) ? "gut" : ""}">${n(id) || ""}</i></button>`; }).join("")}<button role="tab" data-hfig="" aria-selected="${figW === ""}" class="allg ${figW === "" ? "an" : ""}"><span>Für<br>alle</span><i class="${n("") ? "gut" : ""}">${n("") || ""}</i></button></div>
      <div class="kr-hin"></div>${bereit ? "" : `<p class="kr-warn">Stell zuerst alle Figuren auf, dann kann jeder Hinweis geprüft werden.</p>`}<div class="kr-kasten auto"><h3>Rest automatisch</h3><p class="kr-tipp">Deine Hinweise bleiben stehen. Dazu kommen so viele, bis es genau eine Lösung gibt.</p>${stufenWahl(f.karte.length)}<div class="kr-reihe"><button class="wg-k haupt" data-tun="ergaenzen"${bereit ? "" : " disabled"}>Hinweise ergänzen</button><button class="wg-k" data-tun="alleNeu"${bereit ? "" : " disabled"}>Alle neu</button></div></div><div class="kr-weg"></div>`;
  }
  function maleHinweise() {
    const el = $(".kr-hin"); if (!el || document.activeElement?.closest?.(".kr-hin") && document.activeElement.tagName === "INPUT" && !el.dataset.frei) { maleHilfen(); return; } delete el.dataset.frei;
    const id = figW, l = liste(id), st = B?.stand || {};
    el.innerHTML = `<h3>${id ? `${esc(nm(id))} <small>${f.loesung[id] ? esc(f.raeume[f.karte[f.loesung[id][1]][f.loesung[id][0]]]?.name || "") + `, Zeile ${f.loesung[id][1] + 1}, Spalte ${f.loesung[id][0] + 1}` : ""}</small>` : "Hinweise für alle <small>stehen über dem Plan</small>"}</h3>
      <ul class="kr-saetze">${l.map((e, i) => { const s = st[id + ":" + i] || { art: "offen" }, z = ZEICHEN[s.art]; return bearbeite === i ? `<li class="offen"><input data-satz="${i}" value="${esc(roh(id, e))}" maxlength="200" aria-label="Hinweis ändern"><button class="kr-klein" data-x="satzOk">Übernehmen</button>${bedeutung(id, e, i)}</li>` : `<li class="${z[0]}"><i title="${z[2]}">${z[1]}</i><button class="satz" data-bearb="${i}" title="Ändern">${html(id, e)}${s.art === "falsch" ? "<small>Stimmt nicht mit dem Plan überein.</small>" : s.art === "unklar" ? "<small>Das kann ich nicht prüfen. Tippe hier und wähle, was gemeint ist.</small>" : e.t && e.h ? `<small>Geprüft wird: ${html(id, { h: e.h })}</small>` : s.art === "nur" ? "<small>Nur Geschichte, wird nicht geprüft.</small>" : s.ueber ? "<small>Nicht nötig, das Rätsel geht auch ohne auf.</small>" : ""}</button><button class="wg-ik" data-satzweg="${i}" title="Löschen" aria-label="Hinweis löschen">${IC.weg}</button></li>`; }).join("")}</ul>
      <div class="kr-neu"><input class="kr-satz" value="${esc(entwurf)}" maxlength="200" placeholder="${id ? esc(`${nm(id)} war …`) : "Im Garten waren …"}" aria-label="Eigenen Hinweis schreiben"><button class="wg-k haupt" data-x="satzNeu">Dazu</button><p class="kr-live"></p></div><div class="kr-hilfen"></div>`;
    live(); maleHilfen(); if (bearbeite !== null) { const q = el.querySelector("[data-satz]"); q?.focus(); q?.setSelectionRange(q.value.length, q.value.length); }
  }
  /* Bedeutung eines eigenen Satzes auswählen: nur, was im Plan stimmt */
  const bedeutung = (id, e, i) => { const l = id ? P.wahre(f, id, true) : wahrB(id), g = {}; for (const h of l) (g[P.GRUPPE[h[0]] ?? 0] ||= []).push(h); return `<label class="kr-ein"><span>Das ist gemeint (danach wird geprüft)</span><select data-meint="${i}"><option value="">Noch nicht gewählt</option><option value="nur"${e.nur ? " selected" : ""}>Nur Geschichte, kein Hinweis</option>${e.h && !l.some(h => schl(h) === schl(e.h)) ? `<option value="${esc(schl(e.h))}" selected>${esc(roh(id, { h: e.h }))}</option>` : ""}${Object.entries(g).map(([k, q]) => `<optgroup label="${id ? P.GRUPPEN[k] : "Räume"}">${q.map(h => `<option value="${esc(schl(h))}"${e.h && schl(h) === schl(e.h) ? " selected" : ""}>${esc(roh(id, { h }))}</option>`).join("")}</optgroup>`).join("")}</select></label>`; };
  function live() {
    const el = $(".kr-live"); if (!el) return; const t = entwurf.trim(); if (!t) { el.className = "kr-live"; el.textContent = "Schreib einen eigenen Satz oder tippe unten auf einen Vorschlag."; return; }
    const h = P.verstehe(f, figW || null, t), w = h && P.wahr(f, figW || null, h); el.className = "kr-live " + (w === true ? "gut" : w === false ? "nicht" : ""); el.textContent = h ? w === true ? "Verstanden, das stimmt." : w === false ? "Verstanden, aber das stimmt nicht." : "Verstanden. Geprüft wird, sobald alle Figuren stehen." : "Diesen Satz verstehe ich noch nicht. Du kannst ihn trotzdem nehmen und dann auswählen, was er bedeutet.";
  }
  function maleHilfen() {
    const el = $(".kr-hilfen"); if (el) { const id = figW, da = new Set(liste(id).map(e => schl(e.h))), l = (id && !f.loesung[id] ? [] : wahrB(id)).filter(h => !da.has(schl(h))), g = {}; for (const h of l) (g[P.GRUPPE[h[0]] ?? 0] ||= []).push(h); const auf = el.dataset.auf ? new Set(JSON.parse(el.dataset.auf)) : null;
      const hilf = B?.mehrdeutig ? P.hilft(f, B.mehrdeutig.l.slice(0, 60)) : [];
      el.innerHTML = (hilf.length ? `<div class="kr-hilft"><h4>Das macht die Lösung eindeutiger</h4>${hilf.map(q => `<button data-dazu="${esc(schl(q.h))}" data-id="${q.id}">${badge(q.id)}<span>${html(q.id, q)}</span></button>`).join("")}</div>` : "") + (l.length ? `<h4>Stimmt im Plan, tippe zum Übernehmen</h4>` : "") + Object.entries(g).map(([k, q], i) => `<details data-g="${k}"${(auf ? auf.has(k) : i === 0) ? " open" : ""}><summary>${id ? P.GRUPPEN[k] : "Räume"}<small>${q.length}</small></summary>${q.map(h => `<button class="kr-vor" data-dazu="${esc(schl(h))}" data-id="${id}">${html(id, { h })}</button>`).join("")}</details>`).join(""); }
    const w = $(".kr-weg"); if (w) { const W = B?.eindeutig && B.weg; w.innerHTML = W?.fertig ? `<button class="wg-k" data-x="weg">${IC.auge}${zeigeWeg ? "Lösungsweg schließen" : "Lösungsweg ansehen"}</button>${zeigeWeg ? `<ol>${W.schritte.map(s => `<li class="${s.feld ? "fest" : ""}"><button data-wegfeld="${s.feld || s.raus.join(" ")}">${badge(s.wer)}<span>${esc(s.text)}</span></button></li>`).join("")}</ol>` : ""}` : ""; }
  }
  function satzAn(id, t, alt) {   // Text → Eintrag; ein geänderter Satz behält seine Bedeutung, wenn der neue nicht eindeutig etwas anderes sagt
    t = t.trim(); if (!t) return null; const h = P.verstehe(f, id || null, t) || alt?.h || null, e = { h }; if (!h || roh(id, { h }) !== t) e.t = t; if (alt?.nur && !P.verstehe(f, id || null, t)) e.nur = true; return e;
  }

  /* ---------- Fall und Blatt ---------- */
  const seg = (l, k, o, v) => `<div class="kr-ein"><span>${l}</span><div class="wg-seg">${o.map(([a, b]) => `<button data-blatt="${k}" data-v="${a}" class="${a === v ? "an" : ""}" aria-pressed="${a === v}">${b}</button>`).join("")}</div></div>`;
  function feldFall() {
    return `<h2>Fall und Blatt</h2><h3>Was wird gesucht?</h3>${V.OPFER.some(opferOrt) ? auswahl("opfer") : opferKnopf(V.OPFER)}
      <div class="kr-kasten"><h3>Texte</h3>${eingabe("Titel", "titel", f.titel, 90)}<label class="kr-ein"><span>Geschichte</span><textarea data-f="ein" maxlength="240" rows="2">${esc(f.ein)}</textarea></label><div class="kr-paar">${eingabe("Das Gesuchte", "der", f.der, 40, "Der Kuchen")}${eingabe("… allein mit", "dem", f.dem, 40, "dem Kuchen")}</div>${eingabe(`Wer allein mit ${esc(f.dem)} in einem Raum war, …`, "tat", f.tat, 60, "hat genascht")}${eingabe("Ausrede am Ende (nur auf der Lösung)", "spruch", f.spruch, 120)}</div>
      <h3>Muster hinter den Figuren</h3><div class="kr-welt">${Object.entries(V.WELT).sort((a, b) => (b[0] === V.ORTE[ort()].welt) - (a[0] === V.ORTE[ort()].welt)).map(([k, w]) => `<button data-welt="${k}" class="${f.welt === k ? "an" : ""}" title="${w[0]}" aria-label="${w[0]}" aria-pressed="${f.welt === k}">${img("w" + k + JSON.stringify(f.wer[f.personen[0]] || 0), () => Z.portrait({ ...f, welt: k }, f.personen[0] || "?", { h: 132 }), true)}</button>`).join("")}</div>
      <h3>Blatt</h3>${seg("Farben", "farbig", [["farbe", "Farbig"], ["sw", "Schwarz-Weiß"]], d.farbig || "farbe")}${seg("Gegenstände", "dinge", [["neu", "Detailreich"], ["alt", "Schlicht"]], Z.bilderstil(d))}${seg("Eintragen", "feld", [["neben", "Im kleinen Plan"], ["plan", "Im großen Plan"]], d.feld || "neben")}${seg("Größe des Plans", "plan", [["k", "Klein"], ["m", "Mittel"], ["g", "Groß"]], d.plan || "m")}
      <div class="kr-haeken">${[["titelAn", "Titel"], ["einAn", "Geschichte"], ["regelAn", "Regeln"], ["bilderAn", "Bilder der Figuren"], ["legendeAn", "So trägst du ein"], ["warAn", "Zeile „Es war“"]].map(([k, l]) => haken(l, "blatt." + k, d[k] !== false)).join("")}${haken("Zahl der Figuren an den Raumschildern", "schilder", f.schilder)}${haken("Tippkarten zum Ausschneiden auf eigener Seite", "blatt.tippsAn", !!d.tippsAn)}</div>${haken("Lösung in der Vorschau zeigen", "vorschau", loesung)}`;
  }

  /* ---------- Auswahl direkt am Feld ---------- */
  let popFeld = null, zieh = null; const popZu = () => { if (pop.hidden && !popFeld) return; pop.hidden = true; pop.innerHTML = ""; popFeld = null; maleGriff(); };
  function popAuf(feld, inhalt, titel, gross) {
    popFeld = feld; pop.classList.toggle("gross", !!gross); pop.innerHTML = `<div class="kr-popk"><b>${titel}</b><button class="wg-ik" data-x="popZu" aria-label="Schließen">${IC.zu}</button></div>${inhalt}`; pop.hidden = false; maleGriff();
    const w = $(".kr-plan").getBoundingClientRect(), m = griff.getScreenCTM(), a = feld ? m.a * 100 : 0, x = feld ? m.e + feld[0] * a - w.left : w.width / 2, y = feld ? m.f + feld[1] * a - w.top : 40, b = pop.offsetWidth, h = pop.offsetHeight;
    const rechts = x + a + 10 + b <= w.width, links = x - 10 - b >= 0; pop.style.left = Math.max(6, Math.min(w.width - b - 6, rechts ? x + a + 10 : links ? x - b - 10 : x + a / 2 - b / 2)) + "px"; pop.style.top = Math.max(6, Math.min(w.height - h - 6, rechts || links ? y + a / 2 - h / 2 : y + a + 10 + h <= w.height ? y + a + 10 : y - h - 10)) + "px";
  }
  const wo = ([x, y]) => `${esc(f.raeume[f.karte[y][x]]?.name || "")}, Zeile ${y + 1}, Spalte ${x + 1}`;
  /* Am Computer wählt man in der Spalte, damit der Plan frei bleibt. Auf schmalen Bildschirmen kommt die Auswahl von unten */
  function dingPop(z) { if (innerWidth > 860) { feldW = z; such.dingp = ""; delete klapp.dingpraum; malePanel(); panel.scrollTop = 0; maleGriff(); return; } such.dingpop = ""; popAuf(z, `<div class="kr-popi">${auswahl("dingpop")}</div>`, wo(z), true); }
  /* wächst die Auswahl beim Aufklappen, bleibt sie im Bild */
  const popRuecken = () => { if (pop.hidden || pop.classList.contains("gross") && innerWidth <= 860) return; const h = $(".kr-plan").clientHeight; pop.style.top = Math.max(6, Math.min(h - pop.offsetHeight - 6, parseFloat(pop.style.top) || 6)) + "px"; };
  const vv = window.visualViewport, tastatur = () => pop.style.setProperty("--unten", Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop)) + "px"); vv?.addEventListener("resize", tastatur);
  function figPop(z) { const k = key(z), hier = [...f.personen, "?"].find(id => f.loesung[id] && key(f.loesung[id]) === k), C = F(), belegt = id => [...f.personen, "?"].find(q => q !== id && q !== hier && f.loesung[q] && (f.loesung[q][0] === z[0]) !== (f.loesung[q][1] === z[1]));
    const sperre = belegt(null); popAuf(z, `<div class="kr-popf">${[...f.personen, "?"].map(id => `<button data-figpop="${id}" class="${hier === id ? "an" : f.loesung[id] ? "da" : ""}">${figBild(f, id)}${badge(id, C)}<span>${esc(id === "?" ? P.gross(f.der) : f.wer[id].n)}</span></button>`).join("")}</div>${hier ? `<button class="wg-k" data-figpop="">${esc(nm(hier))} wegnehmen</button>` : sperre ? `<p class="kr-tipp">In dieser ${f.loesung[sperre][1] === z[1] ? "Zeile" : "Spalte"} ist schon ${esc(sperre === "?" ? P.klein(f.der) : nm(sperre))}.</p>` : ""}`, wo(z)); }
  const key = p => p[0] + "," + p[1];

  /* ---------- Zeigen und Ziehen im Plan ---------- */
  function feldAn(e) { const m = griff.getScreenCTM(); if (!m) return null; const x = (e.clientX - m.e) / m.a / 100, y = (e.clientY - m.f) / m.d / 100, n = f.karte.length; return { x: Math.floor(x), y: Math.floor(y), fx: x, fy: y, drin: x >= 0 && y >= 0 && x < n && y < n }; }
  const dingAuf = z => { for (let i = f.dinge.length - 1; i >= 0; i--) if (P.zellen(f.dinge[i]).includes(key(z))) return i; return -1; }, figAuf = z => [...f.personen, "?"].find(id => f.loesung[id] && key(f.loesung[id]) === key(z));
  const malen = (x, y) => { const z = f.karte[y]; if (z[x] === pinsel) return; f.karte[y] = z.slice(0, x) + pinsel + z.slice(x + 1); if (pinsel !== ".") f.raeume[pinsel] ||= vorrat[pinsel]; malePlan(); };
  griff.addEventListener("pointerdown", e => {
    if (e.button) return; const q = feldAn(e); if (!q) return; markiert = []; const z = [q.x, q.y];
    if (schritt === 0 && modusR === "tueren") { let best = null; for (const [x, y, r] of waende()) { const a = Math.hypot(q.fx - (r === "u" ? x + .5 : x + 1), q.fy - (r === "u" ? y + 1 : y + .5)); if (a < .5 && (!best || a < best.a)) best = { a, t: [x, y, r] }; } if (best) tue(g => { const i = g.tueren.findIndex(t => t.join() === best.t.join()); i < 0 ? g.tueren.push(best.t) : g.tueren.splice(i, 1); }); return; }
    if (!q.drin) { popZu(); return; } griff.setPointerCapture(e.pointerId);
    if (schritt === 0) { zieh = { art: "malen", vorher: JSON.stringify(f), l: z }; malen(...z); }
    else if (schritt === 1) { const i = dingAuf(z); zieh = { art: "ding", i, von: z, z }; }
    else { andere = null; zieh = { art: "fig", id: figAuf(z), von: z, z }; }
  });
  griff.addEventListener("pointermove", e => {
    if (!zieh) return; const q = feldAn(e); if (!q) return; const n = f.karte.length, x = Math.max(0, Math.min(n - 1, q.x)), y = Math.max(0, Math.min(n - 1, q.y));
    if (zieh.art === "malen") { let [a, b] = zieh.l; const st = Math.max(Math.abs(x - a), Math.abs(y - b)); for (let i = 1; i <= st; i++) malen(Math.round(a + (x - a) * i / st), Math.round(b + (y - b) * i / st)); zieh.l = [x, y]; return; }
    if (x === zieh.z[0] && y === zieh.z[1]) return; zieh.z = [x, y]; zieh.weit = true; popZu();
    if (zieh.art === "ding" && zieh.i >= 0) { const g = f.dinge[zieh.i]; zieh.geist = R(g[1] + x - zieh.von[0], g[2] + y - zieh.von[1], P.breite(g), P.hoehe(g), "geist"); } else if (zieh.art === "fig" && zieh.id) zieh.geist = `<circle cx="${x * 100 + 50}" cy="${y * 100 + 46}" r="44" class="geist"/>`; maleGriff();
  });
  const los = ab => () => {
    const q = zieh; zieh = null; if (!q) return;
    if (q.art === "malen") { const neu = JSON.stringify(f); f = JSON.parse(q.vorher); if (ab || neu === q.vorher) { male(); return; } const g = JSON.parse(neu); tue(h => { h.karte = g.karte; h.raeume = g.raeume; }); return; }
    if (ab) { maleGriff(); return; }
    if (q.art === "ding") {
      if (q.weit && q.i >= 0) { const dx = q.z[0] - q.von[0], dy = q.z[1] - q.von[1]; dingW = q.i; tue(h => { const g = h.dinge[q.i], n = h.karte.length; g[1] = Math.max(0, Math.min(n - P.breite(g), g[1] + dx)); g[2] = Math.max(0, Math.min(n - P.hoehe(g), g[2] + dy)); }); }
      else if (q.i >= 0) { feldW = null; dingW = dingW === q.i ? -1 : q.i; popZu(); maleGriff(); malePanel(); if (dingW >= 0) panel.scrollTop = 0; }
      else if (dingP) setzeDing(dingP, q.z); else if (feldW && key(feldW) === key(q.z)) X.feldZu(); else if (f.karte[q.z[1]][q.z[0]] !== ".") { dingW = -1; raumD = f.karte[q.z[1]][q.z[0]]; malePanel(); dingPop(q.z); }
      return;
    }
    if (q.weit && q.id) { figW = q.id; tue(h => { const da = figAuf(q.z); if (da && da !== q.id) h.loesung[da] = h.loesung[q.id]; h.loesung[q.id] = q.z; }); }
    else if (schritt === 3) { if (q.id && q.id !== "?") { figW = q.id; bearbeite = null; entwurf = ""; malePanel(); maleHinweise(); maleGriff(); } } else if (f.karte[q.z[1]][q.z[0]] !== ".") { if (q.id) { figW = q.id; malePanel(); } figPop(q.z); }
  };
  griff.addEventListener("pointerup", los(false)); griff.addEventListener("pointercancel", los(true));
  /* passt ein breiter Gegenstand hier nicht hin, rutscht er so, dass er das Feld noch bedeckt */
  function setzeDing(k, z) {
    const w = M[k].w || 1, h = M[k].h || 1, voll = new Set(f.dinge.flatMap(P.zellen)), r = f.karte[z[1]][z[0]]; let pl = null;
    for (let b = 0; b < h && !pl; b++) for (let a = 0; a < w && !pl; a++) { const x = z[0] - a, y = z[1] - b, l = P.zellen([k, x, y]); if (l.every(q => { const [i, j] = P.xy(q); return f.karte[j]?.[i] === r && !voll.has(q); })) pl = [x, y]; }
    if (!pl) { melde(`Für ${M[k].n} sind hier ${w * h} freie Felder in einem Raum nötig.`); return; } popZu(); feldW = null; tue(g => { g.dinge.push(k === "teppich" ? [k, ...pl, { c: V.TEPPICH[g.dinge.length % V.TEPPICH.length] }] : [k, ...pl]); }); dingW = dingP ? -1 : f.dinge.length - 1; maleGriff(); malePanel();
  }
  let meldeUhr = 0; function melde(t) { let el = $(".kr-melde"); if (!el) { el = document.createElement("div"); el.className = "kr-melde"; el.setAttribute("role", "status"); $(".kr-ed").appendChild(el); } el.textContent = t; clearTimeout(meldeUhr); meldeUhr = setTimeout(() => el.remove(), 3600); }

  /* ---------- Größe ändern: Plan wächst oder schrumpft rechts und unten, die Zahl der Figuren geht mit ---------- */
  function groesse(n) { tue(g => { const m = g.karte.length; if (n === m) return false; g.karte = g.karte.slice(0, n).map(z => z.slice(0, n).padEnd(n, z[m - 1])); while (g.karte.length < n) g.karte.push(g.karte[g.karte.length - 1]); g.dinge = g.dinge.filter(q => q[1] + P.breite(q) <= n && q[2] + P.hoehe(q) <= n); passeLeute(g, n - 1); }); if (!f.personen.includes(figW)) figW = f.personen[0]; }
  function passeLeute(g, n) { while (g.personen.length > n) { const id = g.personen.pop(); delete g.wer[id]; delete g.loesung[id]; delete g.hinweise[id]; for (const l of Object.values(g.hinweise)) for (let i = l.length - 1; i >= 0; i--) if (l[i].h?.includes(id)) l.splice(i, 1); } while (g.personen.length < n) { const da = new Set(g.personen.map(id => P.buchstabe(g, id))), b = [...V.BUCHSTABEN].find(q => !da.has(q)) || "A", id = V.nachBuchstabe(b, ort()).find(q => !g.wer[q]) || V.BESETZUNG.find(q => !g.wer[q]); g.personen.push(id); g.wer[id] = { ...V.figur(id), ...(Leute.L[id].n[0] === b ? {} : { n: V.NAMEN[b] }) }; g.hinweise[id] = []; } }
  const umbenennen = (g, id, neu) => { const altN = g.wer[id].n; g.wer[id].n = neu; if (altN.trim().length > 1 && neu.trim()) for (const l of [...Object.values(g.hinweise), g.spuren]) for (const e of l) if (e.t) e.t = e.t.split(new RegExp(`(?<!\\p{L})${altN.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!\\p{L})`, "u")).join(neu); };

  /* ---------- Aktionen ---------- */
  const X = {
    fertig: () => zu(), popZu, feldZu() { feldW = null; malePanel(); maleGriff(); }, rueck: () => springe(zurueck, vor), vor: () => springe(vor, zurueck), liste() { listeAuf = !listeAuf; malePruef(); },
    neu() { start = true; male(); }, startZu() { start = false; male(); }, leer() { const g = V.leer(grW), O = V.ORTE[ortW]; g.raeume = { A: O.raeume[0], B: O.raeume[1] }; g.welt = O.welt; g.titel = V.mitOrt(ortW, V.ohneOrt(g.titel)); g.tueren = V.tuerenSetzen(g.karte); d.ort = ortW; if (wortW) g.woerter = wortW; neuerFall(V.sauber(g)); }, raetsel() {
      const b = panel.querySelector('[data-x="raetsel"]'); b.disabled = true; b.textContent = "Wird gebaut …"; d.ort = ortW;
      setTimeout(() => { let r = null; try { r = V.raetsel(ortW, grW, stufe, feinJetzt(grW), { woerter: wortW }); } catch (e) { console.error(e); } if (!r) { male(); melde(wortW ? "Das hat nicht geklappt. Schalte mehr Wörter dazu oder probiere eine andere Stufe." : "Das hat nicht geklappt. Probiere eine andere Größe oder Stufe."); return; } neuerFall(r.fall, 4); if (!r.genau) melde(`Hier ist es „${stufenText(r)}“ geworden.`); }, 40);
    }, wuerfelOrt() { d.ort = ortW; const g = V.wuerfeln(ortW, grW), { hier, sonst } = V.sachenFuer(ortW), l = hier.length ? hier : sonst, { n, ...o } = l[Math.floor(Math.random() * l.length)] || V.OPFER[0]; void n; neuerFall(V.sauber({ ...g, ...o, titel: V.mitOrt(ortW, o.titel), woerter: wortW })); },
    tuerAuto() { tue(g => { g.tueren = V.tuerenSetzen(g.karte); }); }, tuerWeg() { tue(g => { g.tueren = []; }); },
    raumNeu() { raumPop("neu", "Welcher Raum kommt dazu?"); }, raumArt() { raumPop(pinsel, "Was für ein Raum ist das?"); },
    raumWeg() { const k = pinsel, n = nachbarVon(k); delete vorrat[k]; if (!f.raeume[k]) { pinsel = P.raeumeDa(f)[0]; malePanel(); return; } if (!n) { melde("Der letzte Raum bleibt stehen."); return; } pinsel = n; tue(g => { g.karte = g.karte.map(z => z.split(k).join(n)); delete g.raeume[k]; }); delete vorrat[k]; malePanel(); },
    dingWeg() { const i = dingW; dingW = -1; tue(g => { g.dinge.splice(i, 1); }); }, dingeWeg() { dingW = -1; tue(g => { g.dinge = []; }); },
    aufstellen() { const l = P.aufstellen(f); l ? tue(g => { g.loesung = l; }) : melde("So geht es nicht auf: Prüfe, ob in jeder Zeile und Spalte freie Felder sind und ob es genug Räume gibt."); }, abraeumen() { tue(g => { g.loesung = {}; }); },
    satzNeu() { const id = figW, e = satzAn(id, entwurf); if (!e) { $(".kr-satz")?.focus(); return; } entwurf = ""; frei(); const i = liste(id).length; if (i > 7) { melde("Mehr als acht Hinweise passen nicht auf eine Karte."); return; } if (!e.h) bearbeite = i; tue(g => { (id ? g.hinweise[id] : g.spuren).push(e); }); B = P.befund(f); frei(); maleHinweise(); if (e.h) $(".kr-satz")?.focus(); },
    satzOk() { const el = $("[data-satz]"), i = bearbeite, id = figW; if (!el) return; const alt = liste(id)[i], e = satzAn(id, el.value, alt); bearbeite = null; frei(); tue(g => { const l = id ? g.hinweise[id] : g.spuren; e ? l[i] = e : l.splice(i, 1); }); maleHinweise(); },
    weg() { zeigeWeg = !zeigeWeg; maleHilfen(); }, andere() { andere = andere ? null : Object.fromEntries(Object.entries(B.mehrdeutig.l[0]).map(([k, v]) => [k, P.xy(v)])); malePlan(); malePruef(); },
  };
  let popRaum = null; const raumPop = (k, titel) => { popRaum = k; such.raum = ""; popAuf(null, `<div class="kr-popi">${auswahl("raum")}<div class="kr-chips"><button data-raumart="">${IC.plus}Eigener Raum</button></div></div>`, titel, true); }, frei = () => { const h = $(".kr-hin"); if (h) h.dataset.frei = 1; };
  function nachbarVon(k) { const z = {}, n = f.karte.length; f.karte.forEach((r, y) => [...r].forEach((c, x) => { if (c === k) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = f.karte[y + b]?.[x + a]; if (q && q !== k && q !== ".") z[q] = (z[q] || 0) + 1; } })); return n && Object.keys(z).sort((a, b) => z[b] - z[a])[0]; }
  function raumArt(wahl) {
    const [o, nr] = wahl.split("|"), q = wahl ? V.ORTE[o].raeume[+nr] : null, A = alleRaeume(), frei = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].find(k => !A[k]), k = popRaum === "neu" ? frei : popRaum, i = Object.keys(A).length; popZu(); if (!k) return; let n = q ? q.name : "Neuer Raum"; for (let j = 2; Object.entries(A).some(([a, r]) => a !== k && r.name === n); j++) n = (q ? q.name : "Neuer Raum") + " " + j;
    const r = { name: n, in: q && n === q.name ? q.in : V.wortlaut(n), boden: q?.boden || "holz", ton: q?.ton || V.TOENE[i % 12], ...(q?.aussen ? { aussen: 1 } : { tapete: q?.tapete || V.TAPETEN[i % 8] }) }; modusR = "malen"; pinsel = k; if (f.raeume[k]) tue(g => { g.raeume[k] = r; }); else { vorrat[k] = r; malePanel(); melde(`Male „${n}“ jetzt in den Plan.`); }
  }
  const TUN = {
    ergaenzen: () => rechne(true), alleNeu: () => rechne(false),
    tauschen() { const an = new Set(KE.an(f)); rechne(true, { ...f, hinweise: Object.fromEntries(f.personen.map(id => [id, f.hinweise[id].filter(e => !e.h || an.has(e.h[0]))])) }); },
    namenAbA() { tue(g => { const l = [...g.personen].sort((a, b) => g.wer[a].n.localeCompare(g.wer[b].n, "de")); l.forEach((id, i) => { const b = V.BUCHSTABEN[i]; if (b && P.buchstabe(g, id) !== b) umbenennen(g, id, V.NAMEN[b]); }); g.personen = l; }); },
  };
  function rechne(behalten, von = f) {
    if (!B?.steht) { gehe(2); melde("Stell zuerst alle Figuren richtig auf."); return; } const el = $(".kr-ed"); el.classList.add("rechnet"); bearbeite = null; schritt = 3;
    setTimeout(() => { let r = null; try { r = P.ergaenze(von, stufe, { behalten, zeit: 1300, fein: feinJetzt(f.karte.length) }); } catch (e) { console.error(e); } el.classList.remove("rechnet"); if (!r) { melde(f.woerter ? "Mit diesen Wörtern geht es nicht auf. Schalte mehr Wörter dazu oder stell die Figuren um." : "Dafür habe ich keine passenden Hinweise gefunden. Probiere eine andere Stufe oder stell die Figuren um."); malePanel(); return; } frei(); tue(g => { g.hinweise = r.hinweise; if (!behalten) g.spuren = []; }); if (r.stufe && !r.genau) melde(`Mit diesen Vorgaben ist es „${stufenText(r)}“ geworden.`); }, 40);
  }
  function gehe(s) { schritt = Math.max(0, Math.min(4, s)); start = false; andere = null; markiert = []; bearbeite = null; dingP = null; feldW = null; popZu(); if (schritt === 3 && figW === "?") figW = f.personen[0]; male(); if (schritt === 3) maleHinweise(); }

  /* Eingaben: Text sofort übernehmen, das Bedienfeld dabei nicht neu bauen */
  function feld(k, v, ende) {
    const [a, b, c] = k.split("."), o = { panel: ende && !/^(titel|ein|spruch|tat)$/.test(k), feld: k + (b === "name" || b === "in" ? pinsel : "") };
    if (a === "raum") { const w = g => { const r = g; if (b === "name") { if (r.in === V.wortlaut(r.name)) { r.in = V.wortlaut(v); const q = panel.querySelector('[data-f="raum.in"]'); if (q) q.value = r.in; } r.name = v; } else if (b === "in") r.in = v; else if (v) { r.aussen = 1; delete r.tapete; } else { delete r.aussen; r.tapete = V.TAPETEN[0]; } }; if (f.raeume[pinsel]) tue(g => { w(g.raeume[pinsel]); }, { ...o, panel: b === "aussen" || ende }); else w(vorrat[pinsel]); return; }
    if (a === "wer") return tue(g => { if (c === "n") umbenennen(g, b, v); else if (c === "k") { if (v) g.wer[b].k = 1; else delete g.wer[b].k; } else g.wer[b][c] = v; }, o);
    if (a === "wie") return wie(b, b === "brille" ? v ? "#2b2030" : null : v === true ? 1 : v || null);
    if (a === "blatt") { d[b] = v; aufsBlatt(); maleBlatt(); return; } if (a === "vorschau") { loesung = v; maleBlatt(); return; } if (a === "schilder") return tue(g => { g.schilder = v; }, o);
    tue(g => { g[a] = v; }, o);
  }
  const wie = (k, v) => tue(g => { const w = g.wer[look], a = { ...V.aussehen(w) }; delete a.n; delete a.r; if (v === null) delete a[k]; else a[k] = v; w.wie = a; });

  let klick = null; bg.addEventListener("click", e => {
    klick = e.target.closest("summary")?.parentNode || null;
    const t = e.target.closest("button"); if (!t) { if (!e.target.closest(".kr-pop") && e.target !== griff && !griff.contains(e.target)) popZu(); return; } const s = t.dataset;
    if (s.x) return X[s.x]?.(); if (s.schritt) return gehe(+s.schritt); if (s.tun) return TUN[s.tun]?.();
    if (s.befund) { const b = B.liste[+s.befund]; if (!b) return; if (b.wer && b.wer !== "?") figW = b.wer; if (schritt !== b.wo) gehe(b.wo); else if (b.wo === 3 && b.wer) { malePanel(); maleHinweise(); } markiert = b.felder || []; maleGriff(); return; }
    if (s.ort) { ortW = s.ort; return maleStart(); } if (s.grw) { grW = +s.grw; return maleStart(); } if (s.raumd) { raumD = s.raumd; delete klapp.dingpraum; malePanel(); return; } if (s.fertig) { delete d.ort; return neuerFall(V.ausFertig(V.fertige().find(q => q.id === s.fertig))); }
    if (s.gr) return groesse(+s.gr); if (s.modusr) { modusR = s.modusr; malePanel(); return maleGriff(); } if (s.pinsel) { pinsel = s.pinsel; return malePanel(); } if (s.raumart !== undefined) return raumArt(s.raumart);
    if (s.boden || s.ton || s.tapete) { const k = s.boden ? "boden" : s.ton ? "ton" : "tapete"; if (f.raeume[pinsel]) tue(g => { g.raeume[pinsel][k] = s[k]; }); else { vorrat[pinsel][k] = s[k]; malePanel(); } return; }
    if (s.dingp && feldW) return setzeDing(s.dingp, feldW); if (s.dingp !== undefined) { dingP = s.dingp && s.dingp !== dingP ? s.dingp : null; dingW = -1; popZu(); malePanel(); return maleGriff(); } if (s.dingpop) return setzeDing(s.dingpop, popFeld);
    if (s.dw || s.dh) return tue(g => { const q = g.dinge[dingW]; q[3] = { ...(q[3] || {}), w: +(s.dw || P.breite(q)), h: +(s.dh || P.hoehe(q)) }; }); if (s.teppich) return tue(g => { const q = g.dinge[dingW]; q[3] = { ...(q[3] || {}), c: V.TEPPICH[+s.teppich] }; });
    if (s.fig) { figW = s.fig; malePanel(); return maleGriff(); } if (s.look) { look = look === s.look ? null : s.look; figW = s.look; malePanel(); return maleGriff(); }
    if (s.besetz) return tue(g => { const w = g.wer[look], b = s.besetz, vorherN = Leute.L[w.b]?.n; const n = w.n, r = w.r; delete w.wie; if (r === Leute.L[w.b]?.r) { w.r = Leute.L[b].r; if (Leute.L[b].k) w.k = 1; else delete w.k; } if (n === vorherN && Leute.L[b].n[0] === n[0]) umbenennen(g, look, Leute.L[b].n); w.b = b; });
    if (s.haut) return wie("h", s.haut); if (s.haare) return wie("s", s.haare); if (s.kleid) return wie("o", s.kleid);
    if (s.figpop !== undefined) { const z = popFeld, da = figAuf(z); popZu(); return tue(g => { if (!s.figpop) { delete g.loesung[da]; return; } if (da && da !== s.figpop) { if (g.loesung[s.figpop]) g.loesung[da] = g.loesung[s.figpop]; else delete g.loesung[da]; } g.loesung[s.figpop] = z; figW = s.figpop; }); }
    if (s.hfig !== undefined) { figW = s.hfig; bearbeite = null; entwurf = ""; malePanel(); maleHinweise(); return maleGriff(); } if (s.bearb) { bearbeite = +s.bearb; frei(); return maleHinweise(); }
    if (s.satzweg) { bearbeite = null; frei(); return tue(g => { (figW ? g.hinweise[figW] : g.spuren).splice(+s.satzweg, 1); }); }
    if (s.dazu) { const id = s.id, h = JSON.parse(s.dazu); if (liste(id).length > 7) return melde("Mehr als acht Hinweise passen nicht auf eine Karte."); figW = id; frei(); return tue(g => { (id ? g.hinweise[id] : g.spuren).push({ h }); }); }
    if (s.wauf) { wortAuf = !wortAuf; const o = panel.scrollTop; if (start) maleStart(); else { malePanel(); if (schritt === 3) maleHinweise(); } panel.scrollTop = o; return; }
    if (s.wvor) { if (s.wvor === "eigen") { wortAuf = wortSelbst = true; return woerterNeu(() => null); } wortSelbst = false; wortEigen.clear(); d.wortAn = s.wvor === "lage"; return woerterNeu(k => s.wvor === "lage" ? { ...KE.LAGEWOERTER, text: k.text } : {}); }
    if (s.wan) return woerterNeu(k => { const da = k.an.includes(s.wan); if (da && k.an.length < 2) { melde("Ein Wort muss übrig bleiben."); return; } k.an = da ? k.an.filter(q => q !== s.wan) : [...k.an, s.wan]; }); if (s.wneben) return woerterNeu(k => { k.neben = s.wneben; });
    if (s.reif) { reifS = +s.reif; const o = panel.scrollTop; maleStart(); panel.scrollTop = o; return; }
    if (s.stufe || s.fein) { if (s.stufe) stufe = +s.stufe; else fein = +s.fein; if (start) { const o = panel.scrollTop; maleStart(); panel.scrollTop = o; return; } malePanel(); return maleHinweise(); } if (s.wegfeld !== undefined) { markiert = s.wegfeld.split(" ").filter(Boolean); return maleGriff(); }
    if (s.opfer) { const o = V.OPFER.find(q => q.ding === s.opfer); return tue(g => { const { n, ...r } = o; void n; Object.assign(g, r, { titel: V.mitOrt(ort(), o.titel) }); }); } if (s.welt) return tue(g => { g.welt = s.welt; }); if (s.blatt) { d[s.blatt] = s.v; Krimi.bilder.stil = Z.bilderstil(d); aufsBlatt(); malePanel(); return maleBlatt(); }
  });
  bg.addEventListener("toggle", e => {
    const q = e.target; if (!q.matches?.("details[data-klapp]") || !q.isConnected) return; const i = q.dataset.klapp.indexOf("|"), art = q.dataset.klapp.slice(0, i), id = q.dataset.klapp.slice(i + 1), innen = q.querySelector(".kr-innen"); klapp[art + id] = q.open;
    if (q.open && !innen.firstChild) { const g = WAHL[art].gruppen().find(x => x[0] === id); if (g) innen.innerHTML = WAHL[art].zeig(g[2]); } popRuecken();
    if (q.open && klick === q) { const rolle = q.closest(".kr-popi") || panel, oben = q.closest(".kr-popi") ? 54 : 8, y = q.getBoundingClientRect().top - rolle.getBoundingClientRect().top - oben; if (y > 0 && q.getBoundingClientRect().bottom > rolle.getBoundingClientRect().bottom - 60) rolle.scrollBy({ top: Math.min(y, q.getBoundingClientRect().bottom - rolle.getBoundingClientRect().bottom + 80), behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }
  }, true);
  bg.addEventListener("toggle", e => { const h = $(".kr-hilfen"); if (h && e.target.matches?.("details[data-g]")) h.dataset.auf = JSON.stringify([...h.querySelectorAll("details[open]")].map(q => q.dataset.g)); }, true);
  bg.addEventListener("input", e => { const t = e.target; if (t.dataset.wfrei) { woerterNeu(k => { k.text[t.dataset.wfrei] = t.value; }, { panel: false, feld: "wort" + t.dataset.wfrei }); return; } if (t.dataset.suche) { such[t.dataset.suche] = t.value; t.parentNode.querySelector(".kr-gruppen").innerHTML = gruppenBild(t.dataset.suche); return popRuecken(); } if (t.classList.contains("kr-satz")) { entwurf = t.value; return live(); } if (t.dataset.f && t.type !== "checkbox" && t.tagName !== "SELECT") feld(t.dataset.f, t.value, false); });
  bg.addEventListener("change", e => { const t = e.target; if (t.dataset.wtext) { const w = t.dataset.wtext, eigen = t.value === "*"; if (eigen) wortEigen.add(w); else wortEigen.delete(w); woerterNeu(k => { if (eigen) delete k.text[w]; else k.text[w] = t.value; }); if (eigen) panel.querySelector(`[data-wfrei="${w}"]`)?.focus(); return; } if (t.dataset.ortw !== undefined) { d.ort = t.value; klapp = {}; const neu = V.ohneOrt(f.titel); if (neu !== f.titel) tue(g => { g.titel = V.mitOrt(d.ort, neu); }); speichern(); return malePanel(); } if (t.dataset.f) { if (t.type === "checkbox") feld(t.dataset.f, t.checked, true); else if (t.tagName === "SELECT") feld(t.dataset.f, t.value, true); else if (/^(raum|wer|dem|der)/.test(t.dataset.f)) setTimeout(() => { if (!panel.contains(document.activeElement) || !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) malePanel(); }, 160); }
    if (t.dataset.meint !== undefined) { const i = +t.dataset.meint, id = figW, v = t.value; if (!v) return; const satz = $("[data-satz]")?.value.trim(); bearbeite = null; frei(); tue(g => { const l = id ? g.hinweise[id] : g.spuren, tx = satz || l[i].t; if (v === "nur") l[i] = { h: null, t: tx || roh(id, l[i]), nur: true }; else { const h = JSON.parse(v); l[i] = { h, ...(tx && tx !== roh(id, { h }) && tx !== roh(id, { h: l[i].h || h }) ? { t: tx } : {}) }; } }); } });
  const taste = e => {
    if (!bg.isConnected) return; const ein = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target.type !== "checkbox", s = e.key.toLowerCase(); e.stopPropagation();
    if ((e.ctrlKey || e.metaKey) && (s === "z" || s === "y")) { e.preventDefault(); if (ein) e.target.blur(); return s === "y" || e.shiftKey ? X.vor() : X.rueck(); }
    if (e.key === "Enter" && e.target.classList.contains("kr-satz")) { e.preventDefault(); return X.satzNeu(); } if (e.key === "Enter" && e.target.dataset.satz !== undefined) { e.preventDefault(); return X.satzOk(); }
    if (e.key === "Escape") { e.preventDefault(); if (!pop.hidden) return popZu(); if (feldW) return X.feldZu(); if (bearbeite !== null) { bearbeite = null; frei(); return maleHinweise(); } if (dingP) { dingP = null; return malePanel(); } if (start && d.begonnen) return X.startZu(); return zu(); }
    if ((e.key === "Delete" || e.key === "Backspace") && !ein) { if (schritt === 1 && dingW >= 0) X.dingWeg(); else if (schritt === 2 && f.loesung[figW]) tue(g => { delete g.loesung[figW]; }); }
    if (e.key === "Tab") { const l = [...bg.querySelectorAll("button:not(:disabled),input,select,textarea,summary")].filter(q => q.offsetParent); if (e.shiftKey && document.activeElement === l[0]) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === l[l.length - 1]) { e.preventDefault(); l[0].focus(); } }
  };
  window.addEventListener("keydown", taste, true);
  function zu() { clearTimeout(uhr); cancelAnimationFrame(bildDran); window.removeEventListener("keydown", taste, true); vv?.removeEventListener("resize", tastatur); bg.remove(); if (d.begonnen) aufsBlatt(); fertig?.(); alt?.focus?.(); }
  B = P.befund(f); male(); malePruef(); $(".kr-ed").focus({ preventScroll: true });
  return { zu };
}
AB.krimiEd = { oeffnen };
})();
