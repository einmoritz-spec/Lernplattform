/* Steckbrief-Schau: ein Steckbrief bildschirmfüllend, auch für die Tafel. Links das große Bild auf ruhigem Grund, rechts der Text
   mit Größenvergleich, Monatsleiste und farbigem Kasten, unten der Streifen der übrigen Arten.
   Hier kommt alles zu einer Art zusammen (js/artenverbund.js): links die Bilder (Buch, Fotos, Spuren), rechts der Steckbrief, die Stimmen,
   der Klexikon-Artikel, die Entwicklungsreihe und die Themen, Stunden und Blätter dazu. Nichts davon öffnet ein zweites Fenster.
   Aufruf aus dem Arten-Browser (js/artenbrowser.js) und aus Mediathek und Klexikon (Artenverbund.auf):
     Steckbriefschau.auf(art, { liste, d, wechsel(a), blatt([ids], leiste), zu(), wahl: Set und waehlen(a) (nur im Arten-Browser), satz, reiter, foto })
   Zusätzliche Angaben einer Art (tools/build.py, ARTEN_META): monate [von, bis], cm [von, bis], kasten,
   weit [von, bis, Einheit, Stern] (so lange ist das Licht unterwegs: s, min, h, J) und dm (Durchmesser in km) bei Himmelskörpern,
   kasten2 (zweiter Kasten darüber, Text im Feld „Vorsicht“), haerte [von, bis] (Mohs), giftig („Giftig“, „Sehr giftig“ …: Marke mit Totenkopf). */
window.Steckbriefschau = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const KASTEN = {
  erstaunlich: ["Erstaunlich", '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'],
  wichtig: ["Gut zu wissen", '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>'],
  genau: ["Schau genau", '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'],
  fingerweg: ["Finger weg", '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.2v.1"/>'],
  verwechseln: ["Nicht verwechseln", '<circle cx="8.5" cy="12" r="5.5"/><circle cx="15.5" cy="12" r="5.5"/>'],
  mitmachen: ["Mach mit", '<path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-3 0-4.5-1.5-6-4.5L3.5 13.5a1.5 1.5 0 0 1 2.6-1.5L8 14.5"/>'],
};
KASTEN.finger = KASTEN.fingerweg;
/* Worte der Monatsleiste je Buch (Kürzel = Anfang der id); feld: Steckbrieffeld, das dieselbe Zeit nennt */
const ZEIT = { titel: "Bei uns zu sehen", jetzt: "Jetzt zu sehen", nicht: "Jetzt nicht hier", feld: "Zu sehen", tip: "Arten, die in diesem Monat bei uns sind" };
const BLUEHT = { titel: "Blütezeit", jetzt: "Blüht jetzt", nicht: "Blüht gerade nicht", feld: "Blüht", tip: "Pflanzen, die in diesem Monat blühen" };
const ZEITEN = {
  wbl: BLUEHT, wba: BLUEHT,
  wes: { titel: "Sammelzeit", jetzt: "Jetzt sammeln", nicht: "Gerade keine Sammelzeit", feld: "Sammelzeit", tip: "Pflanzen, die man in diesem Monat sammeln kann" },
  wpi: { titel: "Zu finden", jetzt: "Jetzt zu finden", nicht: "Jetzt nicht zu finden", feld: "Zu finden", tip: "Pilze, die in diesem Monat wachsen" },
  wsr: { titel: "Gut zu sehen", jetzt: "Jetzt am Abendhimmel", nicht: "Gerade nicht zu sehen", feld: "Zu sehen", tip: "Sternbilder, die in diesem Monat abends zu sehen sind" },
  kda: { titel: "Unterwegs", jetzt: "Jetzt unterwegs", nicht: "Jetzt nicht unterwegs", feld: "Unterwegs", tip: "Tiere, die in diesem Monat unterwegs sind" },
};
/* tpf enthält Tiere, Pflanzen und Pilze: dort entscheidet die Gruppe */
const ZEIT_GRUPPE = { "Blumen und Kräuter": BLUEHT, "Bäume und Sträucher": BLUEHT, "Pilze": ZEITEN.wpi, "Insekten": ZEITEN.kda, "Schnecken und Würmer": ZEITEN.kda };
ZEITEN.wsm = ZEITEN.wtp = ZEITEN.kda;
const zeitVon = x => { const w = String(x?.id || "").split("-")[0]; return (w === "tpf" ? ZEIT_GRUPPE[x.gruppe] : ZEITEN[w]) || ZEIT; };
/* Größenvergleich: bekannte Arten als Maß, Länge in cm aus deren eigenem Steckbrief */
const MASS = { "Vögel": [["Haussperling", "Spatz", "ein Spatz"], ["Amsel", "Amsel", "eine Amsel"], ["Elster", "Elster", "eine Elster"], ["Graugans", "Graugans", "eine Graugans"]],
  "Insekten": [["Siebenpunkt-Marienkäfer", "Marienkäfer", "ein Marienkäfer"], ["Honigbiene", "Biene", "eine Biene"], ["Tagpfauenauge", "Tagpfauenauge", "ein Tagpfauenauge"]],
  "Spinnen, Asseln, Tausendfüßer": [["Siebenpunkt-Marienkäfer", "Marienkäfer", "ein Marienkäfer"], ["Kellerassel", "Kellerassel", "eine Kellerassel"], ["Tagpfauenauge", "Tagpfauenauge", "ein Tagpfauenauge"]],
  "Blumen und Kräuter": [["Gänseblümchen", "Gänseblümchen", "ein Gänseblümchen"], ["Margerite", "Margerite", "eine Margerite"], ["Brennnessel", "Brennnessel", "eine Brennnessel"], ["Sonnenblume", "Sonnenblume", "eine Sonnenblume"]],
  "Bäume und Sträucher": [["Haselnuss", "Haselnuss", "ein Haselstrauch"], ["Apfel", "Apfelbaum", "ein Apfelbaum"], ["Hänge-Birke", "Birke", "eine Birke"], ["Fichte", "Fichte", "eine Fichte"]],
  "Pilze": [["Echter Pfifferling", "Pfifferling", "ein Pfifferling"], ["Fliegenpilz", "Fliegenpilz", "ein Fliegenpilz"], ["Riesen-Bovist", "Riesen-Bovist", "ein Riesen-Bovist"]],
  "Säugetiere": [["Feldmaus", "Feldmaus", "eine Feldmaus"], ["Eichhörnchen", "Eichhörnchen", "ein Eichhörnchen"], ["Feldhase", "Feldhase", "ein Feldhase"], ["Reh", "Reh", "ein Reh"], ["Rothirsch", "Hirsch", "ein Rothirsch"]],
  "Essbare Wildpflanzen": [["Gänseblümchen", "Gänseblümchen", "ein Gänseblümchen"], ["Rot-Klee", "Rotklee", "ein Rotklee"], ["Brennnessel", "Brennnessel", "eine Brennnessel"], ["Haselnuss", "Haselnuss", "ein Haselstrauch"], ["Birke", "Birke", "eine Birke"]] };
/* Pflanzen wachsen in die Höhe; ihre Leiste endet beim nächstgrößeren Maß, sonst wäre das Gänseblümchen neben der Sonnenblume nur ein Strich */
const HOCH = new Set(["Blumen und Kräuter", "Bäume und Sträucher", "Essbare Wildpflanzen"]);
const sym = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const PFEIL_L = sym('<path d="m15 5-7 7 7 7"/>'), PFEIL_R = sym('<path d="m9 5 7 7-7 7"/>');
const GIFT = sym('<path d="M12 3a7.5 7.5 0 0 0-4.5 13.5V20h9v-3.5A7.5 7.5 0 0 0 12 3z"/><path d="M9.2 11v.1M14.8 11v.1" stroke-width="3.2"/><path d="M10.5 20v-2.4M13.5 20v-2.4"/>');
const freigestellt = b => b.frei || /^(Zeichnung|Freigestelltes Foto)/.test(b.foto || "");
/* Steine haben keinen Lebensraum: der Grund hinter dem Bild richtet sich nach der Gruppe */
const STEIN = { Mineralien: "mi", Edelsteine: "ed", Gesteine: "ge", Fossilien: "fo", Sternbilder: "no", Sonnensystem: "no", "Sterne und Galaxien": "no", Raumfahrt: "ra" };   // no = Nachthimmel
const grund = x => x.lr[0] || STEIN[x.gruppe] || "";
/* Strich auf der Strichtafel: Farbe je Angabe im Feld „Strichfarbe“ */
const STRICH = { blau: "#3f74b5", rot: "#a63d2b", "gelb bis braun": "#b98a35", "grün": "#5d9a4b", "schwarz bis grau": "#45474d", "weiß": "#fdfdfb" };

let el = null, a = null, o = null, bild = 0, vorher = null;
let X = null, satz = "buch", reiter = "steckbrief", artikel = null;   // X = alles aus Artenverbund.sammle, satz = Bilder links, reiter = Seite rechts
const SPIEL = '<svg viewBox="0 0 24 24" class="voll" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" class="voll" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
const SAETZE = [["buch", "Buch"], ["fotos", "Fotos"], ["spuren", "Spuren"], ["meine", "Meine"]], REITER = [["steckbrief", "Steckbrief"], ["stimmen", "Stimmen"], ["klexikon", "Klexikon"], ["folge", "Entwicklung"], ["wo", "Im Unterricht"]];
const zeit = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
const bilderVon = s => s === "buch" ? a.bilder : X?.[s] || [];

const inMonat = (m, s) => s[0] <= s[1] ? m >= s[0] && m <= s[1] : m >= s[0] || m <= s[1];
const mittel = c => (c[0] + c[1]) / 2;
const zahl = x => String(Math.round(x * 10) / 10).replace(".", ",");
/* Größe in Worten: wie im Feld „Größe“ (auch „bis zu 40 m“), sonst aus den Zahlen */
const GROESSE = /^(bis zu |etwa )?[\d,]+( (mm|cm|m))?( bis [\d,]+)? (mm|cm|m)$/;
const spanne = (c, f) => GROESSE.test(f) ? f : (c[0] === c[1] ? zahl(c[0]) : zahl(c[0]) + " bis " + zahl(c[1])) + " cm";

function monatsleiste() {
  const s = a.monate; if (!s) return "";
  const jetzt = new Date().getMonth() + 1, da = inMonat(jetzt, s), w = zeitVon(a);
  const text = s[0] === 1 && s[1] === 12 ? "das ganze Jahr" : s[0] === s[1] ? MONATE[s[0] - 1] : `${MONATE[s[0] - 1]} bis ${MONATE[s[1] - 1]}`;
  return `<section class="artv-info"><h4>${w.titel}</h4>
    <div class="artv-monate" role="img" aria-label="${esc(text)}">${MONATE.map((m, i) => `<i class="${inMonat(i + 1, s) ? "an" : ""} ${i + 1 === jetzt ? "jetzt" : ""}" data-tip="${m}">${m[0]}</i>`).join("")}</div>
    <p>${esc(text[0].toUpperCase() + text.slice(1))}<span>${da ? w.jetzt : w.nicht}</span></p></section>`;
}
function groesse() {
  const c = a.cm, gr = a.buchGruppe || a.gruppe, hoch = HOCH.has(gr); let M = (MASS[gr] || []).map(([n, t, w]) => [o.d.arten.find(x => x.name === n), t, w]).filter(x => x[0]?.cm && x[0].bilder[0]);
  if (!c || M.length < 2) return "";
  if (hoch || gr === "Säugetiere") { const i = M.findIndex(x => mittel(x[0].cm) >= mittel(c)); if (i >= 0) M = M.slice(0, Math.max(2, i + 1)); }
  const max = Math.max(c[1], ...M.map(([x]) => mittel(x.cm))) * 1.08, pro = v => (v / max * 100).toFixed(1);
  const nah = M.reduce((p, q) => Math.abs(mittel(q[0].cm) - mittel(c)) < Math.abs(mittel(p[0].cm) - mittel(c)) ? q : p), gleich = nah[0] === a || nah[0].name === a.name, v = mittel(c) / mittel(nah[0].cm);
  const mehr = hoch ? "höher" : "größer", weniger = hoch ? "niedriger" : "kleiner";
  const satz = gleich ? (a.gruppe === "Vögel" ? "Unser Maß für andere Vögel" : "Unser Maß für andere Arten") : v > 1.5 ? `Viel ${mehr} als ${nah[2]}` : v < .67 ? `Viel ${weniger} als ${nah[2]}` : v > 1.12 ? `Etwas ${mehr} als ${nah[2]}` : v < .88 ? `Etwas ${weniger} als ${nah[2]}` : `Etwa so ${hoch ? "hoch" : "groß"} wie ${nah[2]}`;
  const text = spanne(c, a.felder.find(f => f[0] === "Größe")?.[1] || "");
  /* bei sehr großen Arten rücken die kleinen Maße zusammen: dann das engere weglassen */
  const zeigen = [], weit = (m, n) => Math.abs(mittel(m[0].cm) - mittel(n[0].cm)) > max * Math.max(.105, (m[1].length + n[1].length) * .011);   // so breit sind die Namen
  for (const m of [...M.filter(m => m[0] === a), nah, ...M.filter(m => !hoch || mittel(m[0].cm) > max * .05)]) if (!zeigen.includes(m) && zeigen.every(n => weit(m, n))) zeigen.push(m);
  return `<section class="artv-info"><h4>${hoch ? "So hoch" : "So groß"}</h4>
    <div class="artv-mass" role="img" aria-label="${esc(text)}">${zeigen.map(([x, t]) => `<span class="${x === a ? "selbst" : ""} ${pro(mittel(x.cm)) > 86 ? "rand" : ""}" style="left:${pro(mittel(x.cm))}%"><img src="${esc(kleinBild(x.bilder[0].src))}" alt=""><em>${esc(t)}</em></span>`).join("")}<b><i style="width:${pro(mittel(c))}%"></i></b></div>
    <p>${esc(text[0].toUpperCase() + text.slice(1))}<span>${esc(satz)}</span></p></section>`;
}
function haerte() {
  const c = a.haerte; if (!c) return "";
  const text = c[0] === c[1] ? zahl(c[0]) : zahl(c[0]) + " bis " + zahl(c[1]);
  const satz = c[1] <= 2 ? "Der Fingernagel ritzt ihn" : c[0] < 3 ? "Kaum härter als ein Fingernagel" : c[0] < 5.8 ? "Ein Messer ritzt ihn" : c[0] < 10 ? "Ritzt Glas" : "Härter als alles andere";
  return `<section class="artv-info"><h4>Härte</h4>
    <div class="artv-monate artv-haerte" role="img" aria-label="Härte ${esc(text)} von 10">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<i class="${n <= Math.round(mittel(c)) ? "an" : ""}">${n}</i>`).join("")}</div>
    <p>${esc(text)}<span>${satz}</span></p></section>`;
}
function strich() {
  const f = a.haerte && a.felder.find(x => x[0] === "Strichfarbe")?.[1]; if (!STRICH[f]) return "";
  return `<section class="artv-info"><h4>Strichfarbe</h4>
    <svg class="artv-strich ${f === "weiß" ? "dunkel" : ""}" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M14 25c22-9 40 4 62-3s38-8 58-1 34 1 52-5" stroke="${STRICH[f]}"/></svg>
    <p>${esc(f[0].toUpperCase() + f.slice(1))}<span>Spur auf rauem Porzellan</span></p></section>`;
}
/* So weit weg: Strecke als Laufzeit des Lichts, mit bekannten Zielen als Maß. Jeder Schritt nach rechts ist viel weiter als der vorige. */
const SEK = { s: 1, min: 60, h: 3600, J: 31557600 };
const ZIELE = [["Mond", 1.28], ["Sonne", 499], ["Neptun", 14500], ["Nächster Stern", 4.24 * SEK.J], ["Mitte der Milchstraße", 26000 * SEK.J], ["Andromedagalaxie", 2.5e6 * SEK.J]];
const gross = n => n >= 1e6 ? zahl(n / 1e6) + (n === 1e6 ? " Million" : " Millionen") : n >= 100 ? String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "\u202f") : zahl(n);
function losgeflogen(j) {
  const jahr = new Date().getFullYear() - j;
  if (j > 3e5) return "Damals gab es noch keine Menschen wie uns";
  if (j > 1e4) return "Damals lebten die Menschen in der Steinzeit";
  if (jahr < -500) return "Damals gab es noch keine Ritter und keine Römer";
  if (jahr < 500) return "Losgeflogen zur Zeit der Römer";
  if (jahr < 1500) return "Losgeflogen im Mittelalter, zur Zeit der Ritter";
  return `Losgeflogen etwa im Jahr ${j < 60 ? Math.round(jahr) : Math.round(jahr / 10) * 10}`;
}
function weit() {
  const w = a.weit; if (!w) return "";
  const [von, bis, e, wer] = w, m = Math.sqrt(von * bis) * SEK[e], ende = Math.log(6e6 * SEK.J), pro = s => Math.max(2, Math.min(98, Math.log(Math.max(s, 1)) / ende * 92 + 3));
  const n = von === bis ? gross(von) : von >= 1e6 ? zahl(von / 1e6) + " bis " + gross(bis) : gross(von) + " bis " + gross(bis), eins = von === bis && von === 1;
  const text = n + " " + ({ s: "Lichtsekunde", min: "Lichtminute", h: "Lichtstunde", J: "Lichtjahr" })[e] + (eins ? "" : e === "J" ? "e" : "n");
  const satz = e === "J" ? losgeflogen(Math.sqrt(von * bis)) : "So lange ist das Licht zu uns unterwegs";
  const hier = pro(m), nah = ZIELE.map(([t, s]) => [t, pro(s)]), vor = nah.filter(x => x[1] < hier - 4).at(-1), nach = nah.find(x => x[1] > hier + 4);
  return `<section class="artv-info"><h4>${wer ? "So weit weg: " + esc(wer) : "So weit weg"}</h4>
    <div class="artv-weit" role="img" aria-label="${esc(text)}"><b>${nah.map(x => `<i class="${x[1] <= hier ? "an" : ""}" style="left:${x[1].toFixed(1)}%" data-tip="${x[0]}"></i>`).join("")}<u style="width:${hier.toFixed(1)}%"></u><s style="left:${hier.toFixed(1)}%"></s></b>
      <span>${vor ? `<em>${vor[0]}</em>` : "<em>Erde</em>"}${nach ? `<em>${nach[0]}</em>` : ""}</span></div>
    <p>${esc(text)}<span>${satz}</span></p></section>`;
}
/* So groß: Himmelskörper neben der Erde, beide im gleichen Maßstab */
function neben() {
  if (!a.dm) return "";
  const q = a.dm / 12756, mal = x => (x < 3 ? zahl(x) : Math.round(x)) + "-mal", H = 46, erde = a.name === "Erde";
  const satz = erde ? "Unser Maß für andere Himmelskörper" : q > 1.1 ? `${mal(q)} so breit wie die Erde` : q > .9 ? "Fast so groß wie die Erde" : q > .02 ? `Die Erde ist ${mal(1 / q)} so breit` : "Winzig neben der Erde";
  const max = Math.max(q, 1), R = q > 20 ? .6 * q : 21, rS = R * q / max, rE = R / max;
  /* die Sonne passt nicht ins Bild: nur ihr Rand */
  const xS = q > 20 ? 62 - rS : Math.max(rS, .7) + 2, xE = erde ? 23 : q > 20 ? 82 : xS + Math.max(rS, .7) + 10 + rE, bildVon = x => { const b = x?.bilder[0]; return b?.frei && b.b && Math.abs(b.b / b.h - 1) < .08 && kleinBild(b.src); }, erdBild = bildVon(o.d.arten.find(x => x.name === "Erde")), meins = bildVon(a),
    kreis = (x, r, k, b) => b && r > 1 && r < 30 ? `<image href="${esc(b)}" x="${(x - r).toFixed(1)}" y="${(H / 2 - r).toFixed(1)}" width="${(2 * r).toFixed(1)}" height="${(2 * r).toFixed(1)}"/>` : `<circle class="${k}" cx="${x.toFixed(1)}" cy="${H / 2}" r="${Math.max(r, .7).toFixed(1)}"/>`;
  return `<section class="artv-info"><h4>So groß</h4>
    <svg class="artv-neben" viewBox="0 0 200 ${H}" aria-hidden="true">${erde ? "" : kreis(xS, rS, "selbst", meins)}${kreis(xE, rE, "erde", erdBild)}<text x="${(xE + Math.max(rE, 1) + 6).toFixed(1)}" y="${H / 2 + 4}">Erde</text></svg>
    <p>${gross(a.dm)} km<span>${satz}</span></p></section>`;
}
function kasten(t, art = a.kasten, dazu = "") {
  if (!t) return dazu;
  const k = KASTEN[art] ? art : "wichtig";
  return `<section class="artv-kasten k-${k}">${sym(KASTEN[k][1])}<h4>${KASTEN[k][0]}</h4><p>${esc(t)}${dazu}</p></section>`;
}
const feld = (k, v) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`;

function buehne() {
  const da = SAETZE.filter(([s]) => bilderVon(s).length); if (!da.some(([s]) => s === satz)) { satz = da[0]?.[0] || "buch"; bild = 0; }
  const bl = bilderVon(satz), b = bl[bild = Math.min(bild, Math.max(0, bl.length - 1))], frei = b && !b.fremd && freigestellt(b), f = b?.fremd?.();
  const nachweis = b && (b.nach != null ? esc(b.nach) : b.foto ? (/^Zeichnung/.test(b.foto) ? esc(b.foto) : "Foto: " + (b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.foto)}</a>` : esc(b.foto))) : "");
  el.querySelector(".artv-buehne").innerHTML = `${da.length > 1 ? `<div class="artv-saetze" role="group" aria-label="Bilder">${da.map(([s, n]) => `<button data-satz="${s}" class="${s === satz ? "an" : ""}" aria-pressed="${s === satz}">${s === "buch" && a.frei ? "Bilder" : s === "fotos" && bilderVon(s).some(x => x.app) ? "Mehr Bilder" : n}<small>${bilderVon(s).length}</small></button>`).join("")}</div>` : ""}` + (b ? `<figure class="${frei ? "frei" : "foto"}"><img src="${esc(b.src)}" alt="${esc(b.titel || a.name)}" referrerpolicy="no-referrer" style="--b:${b.b || 1200};--h:${b.h || 900}"${b.fremd ? ' data-netz' : ""}>${f ? `<span class="bild-kn">${Fremdbild.knoepfe(b.titel || a.name, { tafel: "data-tafel", blatt: "data-nimm", an: drauf(f) })}</span>` : ""}</figure>
    <div class="artv-unter">${b.titel ? `<b>${esc(b.titel)}</b>` : ""}${nachweis ? `<small>${nachweis}</small>` : ""}</div>
    ${bl.length > 1 ? `<div class="artv-daumen${bl.length > 7 ? " viele" : ""}">${bl.map((x, i) => `<button data-bild="${i}" class="${i === bild ? "an" : ""} ${!x.fremd && freigestellt(x) ? "frei" : ""}" aria-label="Bild ${i + 1}${x.titel ? ": " + esc(x.titel) : ""}"><img src="${esc(x.klein || kleinBild(x.src))}" alt="" referrerpolicy="no-referrer"></button>`).join("")}</div>` : ""}` : X ? `<p class="artv-leer">Dazu gibt es noch kein Bild</p>` : "");
  const i = el.querySelector("figure img"); if (i && b.fremd) {   // Fotos aus dem Netz: Seitenverhältnis erst nach dem Laden bekannt
    const mass = () => { b.b = i.naturalWidth; b.h = i.naturalHeight; i.style.setProperty("--b", b.b); i.style.setProperty("--h", b.h); i.removeAttribute("data-netz"); };
    i.complete && i.naturalWidth ? mass() : i.onload = mass; i.onerror = () => { i.parentNode.classList.add("fehlt"); i.onerror = null; };
    if (!b.app) Fremdbild.anBild(i, i.parentNode.querySelector(".bild-kn"));
  }
  const k = el.querySelector(".artv-daumen .an"); if (k) k.parentNode.scrollLeft = k.offsetLeft - k.parentNode.clientWidth / 2 + k.offsetWidth / 2;
}

/* ---------- Stimmen: je Lautart ein Knopf beim Namen, alle Aufnahmen auf der Seite „Stimmen“ ---------- */
const rufe = () => { const da = new Map(); (X?.toene || []).forEach((t, i) => { if (!da.has(t.art)) da.set(t.art, i); }); return [...da]; };
const hoerKnoepfe = () => rufe().map(([n, i]) => `<button class="artv-ruf" data-ton="${i}" data-was="${esc(n)}"><i>${SPIEL}</i><span>${esc(n)}</span></button>`).join("");
const stimmenSeite = () => rufe().map(([n]) => `<section class="artv-toene"><h4>${esc(n)}</h4>${X.toene.map((t, i) => t.art !== n ? "" : `<div class="artv-ton"><button data-ton="${i}" data-was="${esc(n)}, ${esc(t.w)}"><i>${SPIEL}</i></button>
    <input type="range" min="0" max="1000" value="0" data-lauf="${i}" aria-label="Stelle in der Aufnahme"><span class="artv-zeit">${t.s ? zeit(t.s) : ""}</span>
    <small>Aufnahme: <a href="${esc(/^https:/.test(t.o) ? t.o : "")}" target="_blank" rel="noopener">${esc(t.w)}</a>, ${esc(t.l)}</small></div>`).join("")}</section>`).join("");
function toeneMalen() {
  if (!el || !X?.toene.length) return;
  el.querySelectorAll("[data-ton]").forEach(k => {
    const t = X.toene[k.dataset.ton], s = Artenstimmen.stelle(t), an = !!s?.an, i = k.querySelector("i");
    if (k.classList.contains("an") !== an || !k.hasAttribute("aria-label")) { k.classList.toggle("an", an); i.innerHTML = an ? PAUSE : SPIEL; k.setAttribute("aria-label", (an ? "Anhalten: " : "Abspielen: ") + k.dataset.was); }
    k.classList.toggle("wartet", !!s?.wartet); k.classList.toggle("fehlt", !!t.fehlt); k.style.setProperty("--p", (s?.dauer ? s.zeit / s.dauer * 100 : 0) + "%");
    const z = k.closest(".artv-ton"); if (!z) return;
    const r = z.querySelector("input"); if (!r.matches(":active")) r.value = s?.dauer ? s.zeit / s.dauer * 1000 : 0; r.style.setProperty("--p", r.value / 10 + "%"); r.disabled = !s;
    z.classList.toggle("an", !!s); z.querySelector(".artv-zeit").textContent = t.fehlt ? "lädt nicht" : s?.zeit ? zeit(s.zeit) + " / " + zeit(s.dauer) : t.s ? zeit(t.s) : "";
  });
}
Nachher.holen().then(() => window.Artenstimmen?.beiTon(toeneMalen));

/* ---------- Seiten rechts ---------- */
const hatBuch = () => a.text || a.felder.length || a.fibel?.length || a.erkennen?.length;
const hat = r => r === "steckbrief" ? hatBuch() || X?.text : !X ? false : r === "stimmen" ? X.toene.length : r === "klexikon" ? X.kx : r === "folge" ? X.folge : X.wo.t?.length || X.wo.s?.length || X.wo.b?.length;
const folgeBilder = () => X.folge.l.filter(x => x[0] != null).map(([j, n]) => ({ ...X.fotos[j].fremd(), titel: `${a.name}: ${n}`, wort: n }));
function folgeSeite() {
  return `<ol class="artv-folge">${X.folge.l.map(([j, n]) => `<li>${j == null ? "<span>kein freies Foto</span>" : `<button data-foto="${j}" aria-label="${esc(n)} groß zeigen"><img src="${esc(X.fotos[j].klein.replace("/small.", "/medium."))}" alt="" referrerpolicy="no-referrer"></button>`}<b>${esc(n)}</b></li>`).join("")}</ol>
    <div class="artv-knoepfe">${Fremdbild.reiheIstDrauf(folgeBilder()) ? `<a class="knopf" href="#/arbeitsblatt">Liegt auf dem Arbeitsblatt, öffnen</a>` : `<button class="knopf" data-reihe="blatt"><span>Reihe zum Ordnen aufs Blatt</span></button>`}<button class="knopf" data-reihe="tafel"><span>Reihe an die Tafel</span></button></div>`;
}
function woSeite() {
  const w = X.wo, hier = (/^#\/thema\/([^?]+)/.exec(location.hash) || [])[1], zeile = (h, b, k) => `<a href="${h}"><b>${esc(b)}</b>${k ? `<small>${esc(k)}</small>` : ""}${PFEIL_R}</a>`;
  const teil = (n, l) => l.length ? `<section class="artv-wo"><h4>${n}</h4>${l.join("")}</section>` : "";
  return teil("Themen", (w.t || []).map(([k, n]) => zeile("#/thema/" + k, n, k === hier ? "Hier bist du gerade" : ""))) + teil("Beispielstunden", (w.s || []).map(([id, n, kl]) => zeile("#/gestalten/planung/beispiele/" + id, n, "Klasse " + kl)))
    + teil("Arbeitsblätter", (w.b || []).map(([von, id, n, kl]) => zeile(`#/blaetter/${von}/${id}`, n, "Klasse " + kl)));
}
function seiteZeigen(hin) {
  const da = REITER.filter(([r]) => hat(r)), f = el.querySelector(".artv-seiteninhalt"), zeigt = da.some(([r]) => r === reiter) ? reiter : da[0]?.[0] || "";
  const l = el.querySelector(".artv-reiter"); l.hidden = da.length < 2;
  l.innerHTML = da.map(([r, n]) => `<button role="tab" data-reiter="${r}" aria-selected="${r === zeigt}" class="${r === zeigt ? "an" : ""}">${n}</button>`).join("");
  const an = l.querySelector(".an"); if (an) l.scrollLeft = an.offsetLeft - l.clientWidth / 2 + an.offsetWidth / 2;
  el.querySelector(".artv-rufe").innerHTML = zeigt === "stimmen" ? "" : hoerKnoepfe();
  artikel = null; f.dataset.seite = zeigt;
  if (zeigt === "klexikon") { f.innerHTML = ""; const k = document.createElement("div"); f.append(k); artikel = Klexikon.einbau(k, "", X.kx); }
  else f.innerHTML = zeigt === "steckbrief" ? steckbriefSeite() : zeigt === "stimmen" ? stimmenSeite() : zeigt === "folge" ? folgeSeite() : zeigt === "wo" ? woSeite() : X ? `<p class="artv-hinweis">Mehr gibt es dazu noch nicht.</p>` : "";
  if (a.gruppe === "Pilze") f.insertAdjacentHTML("beforeend", `<p class="artv-hinweis">Nicht zum Bestimmen von Speisepilzen geeignet.</p>`);   // auf jeder Seite
  toeneMalen();
  if (hin) { const t = el.querySelector(".artv-text"), b = el.querySelector(".artv-blatt"), oben = l.offsetTop - t.offsetTop; if (t.scrollHeight > t.clientHeight && getComputedStyle(t).overflowY !== "visible") t.scrollTop = Math.min(t.scrollTop, l.offsetTop); else if (b.scrollTop > t.offsetTop + oben) b.scrollTop = t.offsetTop + oben; }
}
const daumen = x => { const f = x.fibel?.[0]?.bilder?.[0], s = x.klein && x.ohneBuch ? x.klein : x.bilder[0] ? kleinBild(x.bilder[0].src) : f ? kleinBild("bilder/" + f) : x.klein; return s ? `<img src="${esc(s)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : "<i></i>"; };
function knoepfe() {
  const gew = o.wahl?.has(a.id), i = o.liste.indexOf(a);
  el.querySelector(".artv-fuss").innerHTML = `<button class="artv-vor" data-geh="-1" aria-label="Vorige Art" data-tip="Vorige (←)">${PFEIL_L}</button>
    <div class="artv-streifen">${o.liste.map(x => `<button data-id="${esc(x.id)}" class="${x === a ? "an" : ""}" aria-label="${esc(x.name)}">${daumen(x)}<span>${esc(x.name)}</span></button>`).join("")}</div>
    <span class="artv-pos">${i + 1} / ${o.liste.length}</span>
    <button class="artv-nach" data-geh="1" aria-label="Nächste Art" data-tip="Nächste (→)">${PFEIL_R}</button>
    <div class="artv-tun">${!o.wahl ? "" : `<button class="artv-waehl ${gew ? "an" : ""}" data-waehlen data-tip="Mehrere auswählen und zusammen aufs Arbeitsblatt legen">${gew ? sym('<path d="m5 12 5 5 9-10"/>') + "Ausgewählt" : sym('<path d="M12 5v14M5 12h14"/>') + "Auswählen"}</button>`}${a.ohneBuch ? "" : `
      <button class="arb-los">${sym('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>')}Aufs Arbeitsblatt</button>`}</div>`;
  el.querySelector(".artv-fuss").classList.toggle("eins", o.liste.length < 2); el.querySelector(".artv-fuss").hidden = a.ohneBuch && o.liste.length < 2;
  const s = el.querySelector(".artv-streifen"), k = s.querySelector(".an"); if (k) s.scrollLeft = k.offsetLeft - s.clientWidth / 2 + k.offsetWidth / 2;
}
/* Steckbrief aus den freien Quellen einer Themenseite: Felder und Text sind fertiges HTML (tools/build.py), die Bücher folgen darunter */
function freiSeite() {
  const b = a.buch, beleg = (x) => x.seiten ? `<a class="artv-seite" href="#" data-buch="${esc(x.werk)}|${esc(x.seiten.split(/[–-]/)[0])}" data-tip="Im Buch aufschlagen">${esc(x.kurz)}, S. ${esc(x.seiten)}</a>` : "";
  return `${a.felder.length ? `<dl class="artv-felder frei">${a.felder.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}${a.text ? `<p class="artv-satz">${a.text}</p>` : ""}${Artenbrowser.quellenHtml(a)}
    ${b ? `<section class="artv-buch"><h4>Aus den Büchern</h4><dl class="artv-felder">${b.felder.map(([k, v]) => feld(k, v)).join("")}</dl>${beleg(b)}
      ${(b.weitere || []).map(w => kasten(w.text, w.kasten, " " + beleg(w))).join("")}</section>` : ""}`;
}
function steckbriefSeite() {
  const vorsicht = a.kasten2 && a.felder.find(([k]) => k === "Vorsicht")?.[1];   // zweiter Kasten
  if (a.frei) return freiSeite();
  const fd = a.felder.filter(([k]) => k !== "Wusstest du" && !(vorsicht && k === "Vorsicht")), wus = (a.felder.find(([k]) => k === "Wusstest du") || [])[1];
  /* Größe und Zeit stehen schon in den Bildleisten */
  const gr = groesse(), zf = zeitVon(a).feld;
  if (a.haerte) for (const k of ["Härte", "Strichfarbe"]) { const i = fd.findIndex(f => f[0] === k); if (i >= 0) fd.splice(i, 1); }
  const ohne = new Set([gr && "Größe", a.monate && zf].filter(Boolean).filter(k => { const v = fd.find(f => f[0] === k)?.[1] || ""; return k === "Größe" ? GROESSE.test(v) : /^(das ganze Jahr|(von |im )?[A-ZÄ]\S+( bis [A-ZÄ]\S+)?)$/.test(v); }));
  if (a.dm) { const i = fd.findIndex(f => f[0] === "Größe" && (f[1].length < 45 || /^[\d\s,]+(Millionen )?km/.test(f[1]))); if (i >= 0) fd.splice(i, 1); }
  const seite = a.seiten ? `<a class="artv-seite" href="#" data-buch="${esc(a.werk)}|${esc(a.seiten.split(/[–-]/)[0])}" data-tip="Im Buch aufschlagen">${esc(a.kurz)}, S. ${esc(a.seiten)}</a>` : "";
  return `<div class="artv-infos">${gr}${neben()}${weit()}${monatsleiste()}${haerte()}${strich()}</div>
    <dl class="artv-felder">${fd.filter(([k]) => !ohne.has(k)).map(([k, v]) => feld(k, v)).join("")}</dl>
    ${a.erkennen?.length ? `<section class="artv-erk"><h4>Kennzeichen</h4><ul>${a.erkennen.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
    ${kasten(vorsicht, a.kasten2)}${kasten(wus)}
    ${(a.fibel || []).map(f => `<details class="artv-mehr" ${a.nurFibel ? "open" : ""}><summary>${a.nurFibel ? "" : "Mehr Wissen: "}${esc(f.beleg || f.werkKurz)}</summary>${a.nurFibel ? "" : `<dl class="artv-felder">${f.felder.map(([k, v]) => feld(k, v)).join("")}</dl>`}${f.text ? `<p>${esc(f.text)}</p>` : ""}</details>`).join("")}
    ${a.mehr ? `<details class="artv-mehr"><summary>Für die Lehrkraft</summary><p>${esc(a.mehr)}</p></details>` : ""}
    ${seite}
    ${(a.weitere || []).map(w => kasten(w.text, w.kasten, ` <a class="artv-seite klein" href="#" data-buch="${esc(w.werk)}|${esc(w.seiten.split(/[–-]/)[0])}" data-tip="Im Buch aufschlagen">${esc(w.kurz)}, S. ${esc(w.seiten)}</a>`)).join("")}${X?.text ? `<p class="artv-satz">${esc(X.text)}</p>` : ""}`;
}
/* nach = nur Neues dazugekommen: Stelle im Text behalten */
function zeichne(nach) {
  const lr = grund(a);
  el.dataset.lr = lr; el.dataset.zk = "artd:" + a.id; el.dataset.zkName = "Steckbrief " + a.name; el.setAttribute("aria-label", "Steckbrief " + a.name);
  el.querySelector(".artv-text").innerHTML = `<header>
      <div class="artv-marken">${(a.giftig || X?.gift) ? `<span class="giftig">${GIFT}${esc(a.giftig || X.gift)}</span>` : ""}${a.lr.map(k => `<span class="lr-${k}">${Artenbrowser.lrSym(k)}${esc(Artenbrowser.lrName(k))}</span>`).join("")}${STEIN[a.gruppe] ? `<span class="nur">${esc(a.gruppe)}</span>` : ""}</div>
      <h2>${a.art ? `<small>${esc(String(a.art).toLowerCase())}</small> ` : ""}${esc(Artenbrowser.mitArtikel(a))}</h2>
      <p class="artv-latein">${a.latein ? `<i>${esc(a.latein)}</i>` : ""}${a.alias.length ? `<span>auch: ${esc(a.alias.join(", "))}</span>` : ""}</p><div class="artv-rufe"></div></header>
    <nav class="artv-reiter" role="tablist" aria-label="Zu dieser Art" hidden></nav><div class="artv-seiteninhalt"></div>`;
  el.querySelector(".artv-kopfknopf").innerHTML = Artenbrowser.fotoKnopf(a);
  seiteZeigen();
  if (!nach) { el.querySelector(".artv-text").scrollTop = 0; el.querySelector(".artv-blatt").scrollTop = 0; }
  buehne(); knoepfe();
  /* Nachbarn vorab laden, damit das Blättern nicht blitzt */
  const i = o.liste.indexOf(a), n = o.liste.length; for (const s of [1, -1]) { const b = o.liste[(i + s + n) % n]?.bilder[0]; if (b) new Image().src = b.src; }
}
function taste(e) {
  if (!el || e.ctrlKey || e.altKey || e.metaKey || document.documentElement.classList.contains("pdl-auf") || [...document.querySelectorAll(".overlay")].some(x => !x.hidden)) return;
  const halt = () => { e.preventDefault(); e.stopImmediatePropagation(); };
  if (e.key === "Escape") { halt(); if (artikel && el.querySelector(".artv-seiteninhalt").contains(document.activeElement) && artikel.zurueck()) return; weg(); }
  else if (e.target.matches?.("input")) return;
  else if (e.key === "ArrowLeft" || e.key === "ArrowRight") { halt(); geh(e.key === "ArrowRight" ? 1 : -1); }
  else if (e.key === "Tab") {   // der Fokus bleibt in der Schau
    const f = [...el.querySelectorAll("button, a[href], summary")].filter(x => x.offsetParent && !x.closest(".artv-streifen")), i = f.indexOf(document.activeElement);
    if (i < 0 || (e.shiftKey ? i === 0 : i === f.length - 1)) { halt(); f[e.shiftKey ? f.length - 1 : 0]?.focus(); }
  }
}
function geh(s) { const l = o.liste, i = l.indexOf(a); if (l.length > 1) o.wechsel(l[(i + s + l.length) % l.length]); }
function bauen() {
  if (!document.querySelector('link[href="css/pflanzenfotos.css"]')) document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: "css/pflanzenfotos.css" }));
  el = document.createElement("div"); el.className = "artv"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.tabIndex = -1;
  el.innerHTML = `<div class="artv-oben"><span class="artv-kopfknopf"></span><button class="artv-zu" aria-label="Schließen" data-tip="Schließen (Esc)">${sym('<path d="M6 6l12 12M18 6 6 18"/>')}</button></div>
    <div class="artv-blatt"><div class="artv-buehne"></div><article class="artv-text"></article></div><footer class="artv-fuss"></footer>`;
  el.addEventListener("click", e => {
    const t = e.target;
    if (t.closest(".artv-zu")) return weg();
    const g = t.closest("[data-geh]"); if (g) return geh(+g.dataset.geh);
    const b = t.closest("[data-bild]"); if (b) { bild = +b.dataset.bild; buehne(); el.querySelector(`[data-bild="${bild}"]`)?.focus({ preventScroll: true }); return; }
    const k = t.closest("[data-id]"); if (k) return o.wechsel(o.liste.find(x => x.id === k.dataset.id));
    if (t.closest("[data-waehlen]")) { o.waehlen(a); knoepfe(); return; }
    if (t.closest(".arb-los")) return o.blatt([a.id], el.querySelector(".artv-tun"));
const s = t.closest("[data-satz]"); if (s) { satz = s.dataset.satz; bild = 0; buehne(); el.querySelector(`[data-satz="${satz}"]`)?.focus({ preventScroll: true }); return; }
    const r = t.closest("[data-reiter]"); if (r) { reiter = r.dataset.reiter; seiteZeigen(true); el.querySelector(`[data-reiter="${reiter}"]`)?.focus({ preventScroll: true }); return; }
    const to = t.closest("[data-ton]"); if (to) return Artenstimmen.spiele(X.toene[to.dataset.ton]);
    const fo = t.closest("[data-foto]"); if (fo) { satz = "fotos"; bild = +fo.dataset.foto; buehne(); el.querySelector(".artv-blatt").scrollTop = 0; return; }
    const pf = t.closest("[data-fotos]"); if (pf) return Pflanzenfotos.auf({ q: pf.dataset.fotos, name: a.name });
    const ni = t.closest("[data-nimm], [data-tafel]"); if (ni && ni.closest("figure")) return nimm(ni);
    if (t.closest("[data-quellen]")) { Artenbrowser.quellenUm(); seiteZeigen(); el.querySelector("[data-quellen]")?.focus({ preventScroll: true }); return; }
    const re = t.closest("[data-reihe]"); if (re) return nimmReihe(re);
    if (t.closest("figure img")) { const x = bilderVon(satz)[bild]; if (x.fremd) Portal.lupe(x.src, [a.name, x.titel].filter(Boolean).join(" · ")); return; }
    if (t.closest(".arb-oeffnen")) return weg(true);
  });
  el.addEventListener("input", e => { const n = e.target.dataset.lauf; if (n != null) Artenstimmen.springe(X.toene[n], e.target.value / 1000); });
  el.addEventListener("error", e => { if (e.target.matches?.(".artv-daumen img, .artv-folge img")) e.target.parentNode.classList.add("fehlt"); }, true);
  /* Wischen auf der Bildseite blättert */
  let x0 = null, y0 = 0; const bu = el.querySelector(".artv-buehne");
  bu.addEventListener("touchstart", e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  bu.addEventListener("touchend", e => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > 1.6 * Math.abs(t.clientY - y0)) geh(dx < 0 ? 1 : -1); }, { passive: true });
  document.body.append(el); document.documentElement.classList.add("artv-auf"); window.addEventListener("keydown", taste, true);
}
/* Bilder der App bleiben mit ihrem Pfad auf dem Blatt (Quelle kommt von dort), fremde und eigene Fotos werden eingebettet */
const drauf = f => f.eigen ? window.Mediathek.istDrauf(f) : Fremdbild.istDrauf(f);
/* Foto aufs Arbeitsblatt oder an die Tafel, mit Quelle */
function nimm(k) {
  const f = bilderVon(satz)[bild].fremd();
  if (k.matches("[data-nimm]")) { if (drauf(f)) { location.hash = "#/arbeitsblatt"; return; } return Fremdbild.knopfTut(k, async () => { await (f.eigen ? window.Mediathek.aufsBlatt(f) : Fremdbild.aufsBlatt(f)); if (k.isConnected) Fremdbild.knopfDrauf(k); }); }
  if (f.eigen) { const quelle = location.hash; weg(); return window.TafelBild.senden({ src: f.eigen, titel: f.titel, quelle }); }
  Fremdbild.knopfTut(k, async () => { const b = await Fremdbild.fuerTafel(f); if (!k.isConnected) return; const quelle = location.hash; weg(); window.TafelBild.senden({ ...b, quelle }); });
}
async function nimmReihe(k) {
  const l = folgeBilder(), s = k.querySelector("span"), wer = a; k.disabled = true; s.textContent = "Wird geholt …";
  try {
    if (k.dataset.reihe === "tafel") { const b = await Fremdbild.reiheFuerTafel(l); if (a === wer) { const quelle = location.hash; weg(); Fremdbild.reiheSenden(b, quelle); } return; }
    await Fremdbild.reiheAufsBlatt(l, X?.folge?.anw); if (a === wer && reiter === "folge") seiteZeigen();
  } catch (e) { console.error(e); if (k.isConnected) { k.disabled = false; s.textContent = "Noch einmal versuchen"; } }
}
function auf(art, opt) {
  const neu = !el; if (neu) { vorher = document.activeElement; bauen(); }
  const andere = art !== a; if (neu) { satz = opt.satz || "buch"; reiter = opt.reiter || "steckbrief"; }
  if (andere) { bild = 0; X = null; if (el.dataset.an) Artenstimmen.still(); } el.dataset.an = "1";
  a = art; o = opt; const s0 = satz, erst = neu && opt.foto || 0; zeichne();
  if (andere) Promise.all([Artenbrowser.vervollstaendige(art).catch(() => false), Artenverbund.sammle(art)]).then(([, x]) => {
    if (!el || a !== art) return; X = x; if (satz !== s0 && bild === 0 && bilderVon(s0).length) satz = s0;   // gewünschte Bilder sind erst jetzt da
    if (erst && satz === s0 && !bild) bild = erst; zeichne(true);
  }).catch(e => console.error(e));
  if (neu) el.focus({ preventScroll: true });
}
function weg(still) {
  if (!el) return; const x = el, r = o; el = a = o = X = artikel = null; window.Artenstimmen?.still();
  window.removeEventListener("keydown", taste, true); document.documentElement.classList.remove("artv-auf"); x.remove();
  if (!still) { r.zu(); if (vorher?.isConnected) vorher.focus({ preventScroll: true }); }
}
addEventListener("hashchange", () => weg(true));
return { auf, weg, offen: () => !!el, inMonat, zeitVon, GIFT, freigestellt, grund, stein: x => !!STEIN[x?.gruppe], himmel: x => ["no", "ra"].includes(STEIN[x?.gruppe]) };
})();
