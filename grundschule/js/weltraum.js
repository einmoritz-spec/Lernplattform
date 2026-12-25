/* Weltraumbilder: Bilddatenbank der NASA (images.nasa.gov) beim Thema „Sonne, Mond und Planeten“.
   Zwei Teile in derselben Oberfläche:
   - Auswahl: 92 Bilder mit deutschen Titeln und Texten, liegen in der App (daten/weltraum.json, erzeugt von tools/weltraum.py). Geht ohne Netz und ohne Code.
   - Suche in der ganzen Datenbank (images-api.nasa.gov, ohne Schlüssel). Sie versteht nur Englisch, deshalb übersetzt WOERTER die Suchworte.
     Titel und Beschreibungen kommen dort auf Englisch. Bilder mit fremden Rechten werden aussortiert (FREMD).
   Einstiege: eigener Abschnitt unter „Bilder“ (einbau) und beim Einfügen eines Bilds im Arbeitsblatt und in der Tafelkarte „Bild“ (waehlen).
   Aufs Arbeitsblatt und an die Tafel über js/fremdbild.js. Bilder aus der Suche reicht dafür der Worker durch (/grundschule/nasa/bild), weil
   images-assets.nasa.gov anderen Seiten das Auslesen nicht erlaubt; ohne Freischaltung gehen sie nur als Adresse an die Tafel.
   Aussehen: css/pflanzenfotos.css, dazu css/weltraum.css. Regeln und Rechte: plan/WELTRAUMBILDER.md */
window.Weltraum = (() => {
"use strict";
const THEMA = "sachunterricht/sonnensystem", SEITE = "https://images.nasa.gov/", API = "https://images-api.nasa.gov/search?", JE = 24;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const svg = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
const IC = {
  planet: svg('<circle cx="12" cy="12" r="5.5"/><path d="M7.2 14.7c-3 2-4.9 3.6-4.3 4.5.9 1.3 6.3-1 11.5-4.8S22.5 6.3 21.6 5c-.6-.8-2.9-.1-5.9 1.400"/>'),
  suche: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'), zu: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  links: svg('<path d="m15 5-7 7 7 7"/>'), rechts: svg('<path d="m9 5 7 7-7 7"/>'), haken: svg('<path d="m5 12 5 5 9-10"/>'),
  kopie: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/>'),
  blatt: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>'),
  raus: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
};

/* ---------- Deutsch → Englisch ---------- */
/* Suchwort je Gruppe der Auswahl, für „Mehr bei der NASA suchen“ */
const MEHR = {
  planeten: "solar system planets", sonne: "sun solar flare", merkur: "planet mercury messenger", venus: "planet venus", erde: "earth from space", tagnacht: "earth at night", mond: "moon surface", phasen: "moon phase",
  finsternis: "eclipse", mars: "planet mars", jupiter: "jupiter", saturn: "saturn rings", uranus: "uranus", neptun: "neptune", klein: "asteroid comet", sterne: "galaxy nebula",
  mondlandung: "apollo moon landing", iss: "astronaut space station", raketen: "rocket launch",
};
const WOERTER = Object.fromEntries(`sonne=sun|sonnensystem=solar system|sonnenfleck=sunspot|sonneneruption=solar flare|sonnenfinsternis=solar eclipse|sonnenaufgang=sunrise|sonnenuntergang=sunset|sonnenwind=solar wind
mond=moon|vollmond=full moon|halbmond=half moon|neumond=new moon|mondphase=moon phase|mondfinsternis=lunar eclipse|mondlandung=moon landing|mondauto=lunar rover|mondfähre=lunar module|mondkrater=lunar crater|mondgestein=lunar rock|mondrakete=moon rocket|supermond=supermoon|blutmond=lunar eclipse
finsternis=eclipse|planet=planet|zwergplanet=dwarf planet|merkur=mercury planet|venus=venus|erde=earth|erdkugel=earth globe|weltkugel=earth globe|mars=mars|jupiter=jupiter|saturn=saturn|uranus=uranus|neptun=neptune|pluto=pluto|ceres=ceres
ring=rings|krater=crater|vulkan=volcano|gebirge=mountains|berg=mountain|wüste=desert|wolke=clouds|sturm=storm|stürme=storms|wirbelsturm=hurricane|gewitter=thunderstorm|blitz=lightning|polarlicht=aurora|nordlicht=aurora|atmosphäre=atmosphere|regenbogen=rainbow
komet=comet|asteroid=asteroid|meteorit=meteorite|meteor=meteor|sternschnuppe=meteor shower|stern=stars|sternbild=constellation|sternenhimmel=night sky stars|nachthimmel=night sky|milchstraße=milky way|galaxie=galaxy|nebel=nebula|schwarzes loch=black hole|loch=hole|weltraum=space|weltall=space|all=space|universum=universe
rakete=rocket|raketenstart=rocket launch|start=launch|landung=landing|raumschiff=spacecraft|raumfahrt=spaceflight|raumfähre=space shuttle|raumkapsel=space capsule|raumsonde=space probe|sonde=probe|satellit=satellite|raumstation=space station|iss=international space station|teleskop=telescope|weltraumteleskop=space telescope|fernrohr=telescope|rover=rover|roboter=robot|hubschrauber=helicopter|fallschirm=parachute|startrampe=launch pad
astronaut=astronaut|astronautin=woman astronaut|kosmonaut=cosmonaut|raumfahrer=astronaut|raumanzug=spacesuit|helm=helmet|weltraumspaziergang=spacewalk|außeneinsatz=spacewalk|schwerelosigkeit=microgravity|schwerelos=weightless|fußabdruck=footprint|fußabdrücke=footprints|flagge=flag|essen=food|schlafen=sleeping|pflanze=plants|sport=exercise|hund=dog|affe=chimpanzee
nacht=night|tag=day|oberfläche=surface|rückseite=far side|innere=interior|europa=europe|deutschland=germany|afrika=africa|asien=asia|amerika=america|australien=australia|antarktis=antarctica|arktis=arctic|alpen=alps|italien=italy|meer=ocean|ozean=ocean|insel=island|fluss=river|see=lake|gletscher=glacier|eis=ice|stadt=city|städte=cities|wald=forest|waldbrand=wildfire|jahreszeit=seasons|frühling=spring|sommer=summer|herbst=autumn|winter=winter|schnee=snow
rot=red|blau=blue|groß=large|klein=small|kalt=cold|heiß=hot|wasser=water|sand=sand|stein=rock|licht=light|schatten=shadow|mensch=people|kind=children|frau=women|erster=first|erste=first`
  .split(/[|\n]/).map(x => x.split("=")));
const WEG = new Set("der die das den dem des ein eine einer eines einem einen und oder von vom zu zum zur im in ins am an auf aus mit bei über unter vor nach für bild bilder foto fotos".split(" "));
const stamm = w => [w, ...["nen", "se", "en", "er", "es", "n", "e", "s"].filter(x => w.length - x.length > 2 && w.endsWith(x)).map(x => w.slice(0, -x.length))];
const inWorte = q => q.toLowerCase().split(/[\s,.;:!?„“"()/]+/).filter(w => w && !WEG.has(w));
const kennt = w => stamm(w).find(x => Object.hasOwn(WOERTER, x));
/* „Saturnringe“ → ["saturn", "ring"], wenn beide Teile bekannt sind */
function teile(w) {
  for (let i = w.length - 3; i >= 3; i--) { const a = kennt(w.slice(0, i)), b = kennt(w.slice(i)); if (a && b) return [a, b]; }
  return null;
}
/* Unbekanntes bleibt stehen: Namen wie Apollo oder Hubble heißen auf Englisch genauso */
function aufEnglisch(q) {
  let t = " " + inWorte(q).join(" ") + " ";
  t = t.replace(/ schwarze[sn]? l(och|öcher) /g, " black hole ");
  return t.trim().split(/\s+/).map(w => { const s = kennt(w); return s ? WOERTER[s] : teile(w)?.map(x => WOERTER[x]).join(" ") || w; }).join(" ").trim();
}

/* ---------- Bilder ---------- */
/* Ein Bild: { id, t, x, w, a, klein, gross, hoch, link, en } – en = aus der Suche, Titel und Text auf Englisch */
const detail = id => "https://images.nasa.gov/details/" + encodeURIComponent(id);
let datenP = null;
const daten = () => datenP ||= fetch("daten/weltraum.json").then(r => { if (!r.ok) throw new Error("fehler"); return r.json(); }).then(d => ({
  gruppen: d.gruppen,
  bilder: d.bilder.map(b => ({ id: b.id, t: b.t, x: b.x, w: b.w, a: b.a || "", g: b.g, gross: d.ordner + b.n + ".webp", klein: window.kleinBild(d.ordner + b.n + ".webp"), hoch: b.b / b.h < 1.25, link: detail(b.id) })),
})).catch(e => { datenP = null; throw e; });

/* fremde Rechte: solche Bilder stehen auch in der Datenbank, sind aber nicht frei */
const FREMD = /copyright|©|\(c\)|creative commons|\bCC[- ]?BY|all rights reserved|courtesy (of )?(?!.{0,40}(NASA|JPL))|photo credit:? (?!.{0,40}NASA)|getty|\bAFP\b|reuters|eumetsat|palomar/i;
const ANDERE = /\b(ESA|JAXA|CSA|Roscosmos|DLR|CNES|ASI|SpaceX|Boeing)\b/i;
const text = s => { const t = new DOMParser().parseFromString(String(s || ""), "text/html").body.textContent; return t.replace(/\s+/g, " ").trim(); };
const adresse = h => { try { const u = new URL(String(h).replace(/^http:/, "https:")); return u.origin === "https://images-assets.nasa.gov" && /^\/image\/.+\.(jpe?g|png)$/i.test(u.pathname) && !u.search ? u.href : ""; } catch { return ""; } };
function ausSuche(it) {
  const d = it?.data?.[0]; if (!d?.nasa_id || !d.title) return null;
  const wer = text(d.secondary_creator || d.photographer), titel = text(d.title), lang = text(d.description);
  if (FREMD.test([wer, titel, lang].join(" \n ")) || ANDERE.test(wer) && !/NASA/i.test(wer)) return null;
  const l = (it.links || []).map(x => ({ u: adresse(x.href), b: +x.width || 0, h: +x.height || 0 })).filter(x => x.u).sort((a, b) => Math.max(a.b, a.h) - Math.max(b.b, b.h));
  if (!l.length) return null;
  const ab = n => (l.find(x => Math.max(x.b, x.h) >= n) || l.at(-1)), k = ab(400), g = ab(1400);
  return { id: String(d.nasa_id), t: titel, x: lang.length > 600 ? lang.slice(0, 600).replace(/\s+\S*$/, "") + " …" : lang, w: !wer ? "NASA" : /NASA/i.test(wer) ? wer : "NASA/" + wer, a: "", klein: k.u, gross: g.u, hoch: g.h > 0 && g.b / g.h < 1.25, link: detail(d.nasa_id), en: true };
}
const merk = new Map();
async function hole(q, seite) {
  const k = q + "|" + seite; if (merk.has(k)) return merk.get(k);
  const r = await fetch(API + new URLSearchParams({ q, media_type: "image", page_size: JE, page: seite }), { referrerPolicy: "no-referrer", signal: AbortSignal.timeout?.(25000) });
  if (!r.ok) throw new Error("fehler");
  const c = (await r.json())?.collection; if (!Array.isArray(c?.items)) throw new Error("fehler");
  const d = { l: c.items.map(ausSuche).filter(Boolean), mehr: seite * JE < Math.min(+c.metadata?.total_hits || 0, 2400) };
  merk.set(k, d); return d;
}

/* ---------- Für Arbeitsblatt und Tafel (js/fremdbild.js) ---------- */
const frei = () => !!window.Hefte?.frei?.() && !!window.Hefte.holen;
const alsFremd = b => ({
  id: b.link, titel: b.t, bq: { a: "netz", w: b.w, l: "", u: b.link },
  hole: async () => { const r = b.en ? await window.Hefte.holen("grundschule/nasa/bild?" + new URLSearchParams({ u: b.gross })) : await fetch(b.gross); if (!r.ok) throw new Error("fehler"); return r.blob(); },
});
const aufsBlattGeht = b => !b.en || frei();
/* ohne Freischaltung lässt sich ein Bild aus der Suche nicht einbetten, anzeigen kann es die Tafel trotzdem */
const fuerTafel = async b => b.en && !frei() ? { src: b.gross, titel: b.t, bq: alsFremd(b).bq, ton: null } : Fremdbild.fuerTafel(alsFremd(b));

/* ---------- Oberfläche ---------- */
const css = () => ["css/pflanzenfotos.css", "css/weltraum.css"].forEach(h => { if (document.querySelector(`link[href="${h}"]`)) return; const l = document.createElement("link"); l.rel = "stylesheet"; l.href = h; document.head.appendChild(l); });

/* el: Fenster (.overlay) oder Platz auf der Themenseite (ein = true) */
function flaeche(el, ein) {
let lauf = 0, Zs = null, nimmt = null;
const $ = s => el.querySelector(s);
css();
el.innerHTML = `<div class="pfo wr${ein ? " ein" : ""}" ${ein ? "" : 'role="dialog" aria-modal="true" aria-label="Weltraumbilder"'}>
    <header class="pfo-kopf">
      ${ein ? "" : `<h2 class="pfo-titel">${IC.planet}<span>Weltraumbilder</span></h2>`}
      <form class="pfo-suche" role="search">${IC.suche}<input type="search" maxlength="60" enterkeyhint="search" autocomplete="off" placeholder="Bild suchen" aria-label="Weltraumbilder suchen, auf Deutsch"><button class="pfo-los">Suchen</button></form>
      ${ein ? "" : `<button class="pfo-zu" type="button" data-tip="Schließen (Esc)" aria-label="Schließen">${IC.zu}</button>`}
    </header>
    <div class="pfo-chips" role="group" aria-label="Themen"></div>
    <div class="pfo-inhalt" tabindex="-1"></div>
    <div class="pfo-gross" hidden></div>
    <footer class="pfo-fuss"><span>Bilder: NASA, <a href="${SEITE}" target="_blank" rel="noopener noreferrer">images.nasa.gov</a></span><span>Für den Unterricht frei, mit Quellenangabe</span></footer>
  </div>`;
el.addEventListener("click", klick);
$(".pfo-suche").addEventListener("submit", e => { e.preventDefault(); const q = $("input").value.trim(); if (q.length < 2) return $("input").focus(); if (matchMedia("(hover:none)").matches) $("input").blur(); suche(q); });
el.addEventListener("error", e => { if (e.target.matches?.("img")) e.target.closest(".pfo-bild, .pfo-buehne")?.classList.add("fehlt"); }, true);
let x0 = null;   // Wischen in der Großansicht
el.addEventListener("touchstart", e => { x0 = e.touches.length === 1 && e.target.closest(".pfo-buehne") ? e.touches[0].clientX : null; }, { passive: true });
el.addEventListener("touchend", e => { if (x0 == null || !Zs || Zs.akt < 0) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) blaettern(d < 0 ? 1 : -1); }, { passive: true });

/* o.nimmt(f): Bild auswählen statt aufs Blatt legen. Zs.l = alle gezeigten Bilder, erst die Auswahl, dann die aus der Suche */
async function start(o = {}) {
  nimmt = o.nimmt || null; const nr = ++lauf;
  Zs = { d: null, l: [], akt: -1, q: "", seite: 0 };
  $(".pfo-gross").hidden = true; $(".pfo").classList.remove("mit-gross"); $("input").value = "";
  $(".pfo-inhalt").innerHTML = `<div class="pfo-raster lade" role="status" aria-label="Bilder werden geladen">${leer(ein ? 4 : 8)}</div>`;
  try { const d = await daten(); if (nr !== lauf) return; Zs.d = d; }
  catch { if (nr === lauf) $(".pfo-inhalt").innerHTML = hinweis("Die Bilder lassen sich gerade nicht laden", navigator.onLine === false ? "Du bist offline." : "", `<button type="button" class="knopf" data-neu>Noch einmal versuchen</button>`); return; }
  $(".pfo-chips").innerHTML = Zs.d.gruppen.map(([k, n]) => `<button type="button" data-g="${k}">${esc(n)}</button>`).join(""); $(".pfo-chips").scrollLeft = 0;
  gruppe(Zs.d.gruppen[0][0]);
}
const ende = () => { lauf++; Zs = null; };

const leer = n => '<span class="pfo-k"><span class="pfo-bild"></span><b></b></span>'.repeat(n);
const hinweis = (titel, text, knoepfe) => `<div class="pfo-leer">${IC.planet}<b>${titel}</b>${text ? `<p>${text}</p>` : ""}<div>${knoepfe}</div></div>`;
const extern = q => `<a class="knopf" href="${esc(SEITE + "search?" + new URLSearchParams({ q, media: "image" }))}" target="_blank" rel="noopener noreferrer">Bei der NASA suchen${IC.raus}</a>`;
const nehmText = () => nimmt ? "Einfügen" : "Aufs Arbeitsblatt";
const plus = (b, i) => { if (!aufsBlattGeht(b)) return ""; const an = !nimmt && Fremdbild.istDrauf(alsFremd(b)), t = an ? "Auf dem Arbeitsblatt" : nehmText(); return `<button type="button" class="pfo-plus${an ? " an" : ""}" data-nimm="${i}" data-tip="${t}" aria-label="${esc(b.t)}: ${t}">${an ? IC.haken : IC.blatt}</button>`; };
const karte = (b, i) => `<div class="pfo-karte"><button type="button" class="pfo-k" data-i="${i}"><span class="pfo-bild${b.hoch ? " ganz" : ""}"><img src="${esc(b.klein)}" alt="" loading="lazy" referrerpolicy="no-referrer">${b.a ? `<small>${esc(b.a)}</small>` : ""}</span><b${b.en ? ' lang="en"' : ""}>${esc(b.t)}</b></button>
    <span class="wr-tun">${nimmt ? "" : `<button type="button" class="pfo-plus" data-tafel="${i}" data-tip="An die Tafel" aria-label="${esc(b.t)}: An die Tafel">${window.TafelBild.IC}</button>`}${plus(b, i)}</span></div>`;

function markiere(g) {
  let chip = null;
  el.querySelectorAll(".pfo-chips button").forEach(b => { const an = b.dataset.g === g; b.classList.toggle("an", an); b.setAttribute("aria-pressed", an); if (an) chip = b; });
  if (chip) { const c = $(".pfo-chips"); c.scrollTo({ left: chip.offsetLeft - c.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" }); }
}
/* beim Aussuchen ohne Freischaltung lassen sich Bilder aus der Suche nicht einfügen, dann bleibt es bei der Auswahl */
const sucheGeht = () => !nimmt || frei();
function gruppe(g) {
  lauf++; zurueck(true); markiere(g); $("input").value = "";
  Zs.l = Zs.d.bilder.filter(b => b.g.includes(g)); Zs.q = MEHR[g]; Zs.seite = 0;
  const box = $(".pfo-inhalt"); box.scrollTop = 0;
  box.innerHTML = `<div class="pfo-raster">${Zs.l.map(karte).join("")}</div>${sucheGeht() ? `<div class="wr-live"><button type="button" class="knopf pfo-mehr" data-live>Mehr bei der NASA suchen</button></div>` : ""}`;
}
/* erst die Auswahl mit deutschen Texten, darunter die ganze Datenbank */
function suche(q) {
  if (!Zs?.d) return;
  lauf++; zurueck(true); markiere(""); $("input").value = q;
  const name = Object.fromEntries(Zs.d.gruppen), kurz = x => kennt(x) || stamm(x).at(-1), ganz = inWorte(q).map(kurz);
  const rang = (b, w) => { const t = b.t.toLowerCase(), alle = [t, b.x, ...b.g.map(g => name[g])].join(" ").toLowerCase(); return !w.length || !w.every(x => alle.includes(x)) ? 0 : w.every(x => t.includes(x)) ? 2 : 1; };
  const finde = w => Zs.d.bilder.map(b => [rang(b, w), b]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  Zs.l = finde(ganz); if (!Zs.l.length) Zs.l = finde(inWorte(q).flatMap(x => (!kennt(x) && teile(x)) || [kurz(x)]));
  Zs.q = aufEnglisch(q); Zs.seite = 0;
  const box = $(".pfo-inhalt"); box.scrollTop = 0;
  box.innerHTML = (Zs.l.length ? `<div class="pfo-raster">${Zs.l.map(karte).join("")}</div>` : "") + '<div class="wr-live"></div>';
  if (sucheGeht() && Zs.q) live();
  else if (!Zs.l.length) $(".wr-live").innerHTML = hinweis(`Keine Bilder zu „${esc(q)}“`, "Oben stehen alle Themen der Auswahl.", "");
}
async function live() {
  const nr = lauf, box = $(".wr-live"), seite = Zs.seite + 1, erste = seite === 1, k = box.querySelector(".pfo-mehr");
  if (erste) box.innerHTML = `<div class="wr-kopf"><h3>Aus der ganzen Bilddatenbank</h3><p>Gesucht mit „<span lang="en">${esc(Zs.q)}</span>“. Titel und Texte sind auf Englisch.</p></div><div class="pfo-raster lade" role="status" aria-label="Bilder werden gesucht">${leer(4)}</div>`;
  else if (k) { k.disabled = true; k.textContent = "Wird geladen …"; }
  try {
    const d = await hole(Zs.q, seite); if (nr !== lauf) return;
    const da = new Set(Zs.l.map(b => b.id)), neu = d.l.filter(b => !da.has(b.id)), ab = Zs.l.length;
    Zs.seite = seite; Zs.l.push(...neu); k?.remove();
    if (erste && !neu.length && !d.mehr) { box.innerHTML = hinweis(Zs.l.length ? "Keine weiteren Bilder gefunden" : "Keine Bilder gefunden", "Versuch es mit einem anderen oder einem englischen Wort.", extern(Zs.q)); return; }
    if (erste) { box.querySelector(".pfo-raster").outerHTML = '<div class="pfo-raster"></div>'; }
    box.querySelector(".pfo-raster").insertAdjacentHTML("beforeend", neu.map((b, i) => karte(b, ab + i)).join(""));
    if (d.mehr) box.insertAdjacentHTML("beforeend", '<button type="button" class="knopf pfo-mehr" data-live>Weitere Bilder zeigen</button>');
    if (!erste) $(`.pfo-k[data-i="${ab}"]`)?.focus({ preventScroll: true });
  } catch (e) {
    if (nr !== lauf) return; console.error(e);
    if (erste) box.innerHTML = hinweis("Die Bilddatenbank antwortet gerade nicht", navigator.onLine === false ? "Du bist offline." : "", `<button type="button" class="knopf" data-live>Noch einmal versuchen</button>${extern(Zs.q)}`);
    else if (k) { k.disabled = false; k.textContent = "Noch einmal versuchen"; }
  }
}

/* ---------- Großansicht ---------- */
function gross(i) {
  Zs.akt = i; const b = Zs.l[i], g = $(".pfo-gross"), en = b.en ? ' lang="en"' : "";
  g.innerHTML = `<div class="pfo-buehne"><img alt="${esc(b.t)}" src="${esc(b.klein)}" referrerpolicy="no-referrer"><span class="pfo-fehlt">Dieses Bild lässt sich nicht laden</span>
      ${Zs.l.length > 1 ? `<button type="button" class="pfo-pf l" data-s="-1" aria-label="Voriges Bild">${IC.links}</button><button type="button" class="pfo-pf r" data-s="1" aria-label="Nächstes Bild">${IC.rechts}</button><span class="pfo-nr">${i + 1} / ${Zs.l.length}</span>` : ""}</div>
    <aside class="pfo-seite"><button type="button" class="pfo-zurueck">${IC.links}Alle Bilder</button>
      <h3${en}>${esc(b.t)}</h3>${b.x ? `<p class="wr-text"${en}>${esc(b.x)}</p>` : ""}<p>${b.a ? esc(b.a) + ". " : ""}Bild: ${esc(b.w)}</p>
      <div class="pfo-tun"><span class="pfo-ab"></span><button type="button" class="knopf" data-kopie>${IC.kopie}<span>Quelle kopieren</span></button><a class="knopf" href="${esc(b.link)}" target="_blank" rel="noopener noreferrer">${IC.raus}Bei der NASA öffnen</a></div></aside>`;
  g.hidden = false; $(".pfo").classList.add("mit-gross"); zeigeAb();
  /* das kleine Bild steht sofort da, das große ersetzt es, sobald es geladen ist */
  const img = $(".pfo-buehne img"), v = new Image(); v.referrerPolicy = "no-referrer"; v.onload = () => { if (img.isConnected) { img.src = b.gross; $(".pfo-buehne").classList.remove("fehlt"); } }; v.src = b.gross;
}
function zeigeAb() {
  const b = Zs.l[Zs.akt], an = !nimmt && Fremdbild.istDrauf(alsFremd(b));
  $(".pfo-ab").innerHTML = (an ? `<span class="pfo-drauf" role="status">${IC.haken}Auf dem Arbeitsblatt</span><a class="knopf" href="#/arbeitsblatt">Öffnen</a>`
    : aufsBlattGeht(b) ? `<button type="button" class="knopf pfo-haupt" data-nimm="${Zs.akt}">${IC.blatt}<span>${nehmText()}</span></button>` : "")
    + (nimmt ? "" : `<button type="button" class="knopf pfo-tafel" data-tafel="${Zs.akt}">${window.TafelBild.IC}<span>An die Tafel</span></button>`)
    + (aufsBlattGeht(b) ? "" : '<p class="wr-hin">Aufs Arbeitsblatt geht dieses Bild auf freigeschalteten Geräten.</p>');
}
/* Der Knopf zeigt, was gerade passiert; der Zustand am Ende kommt aus dem Blatt selbst */
async function nimm(k, i, tafel) {
  const b = Zs.l[i], f = alsFremd(b), klein = k.classList.contains("pfo-plus");
  if (nimmt) { nimmt(f); return; }
  if (!tafel && Fremdbild.istDrauf(f)) { if (klein) oeffne(i); return; }
  const nr = lauf, akt = Zs.akt; k.disabled = true; k.classList.add("laeuft"); if (!klein) k.querySelector("span").textContent = "Wird geholt …";
  const fertig = () => { k.disabled = false; k.classList.remove("laeuft"); };
  try {
    if (tafel) {
      const t = await fuerTafel(b); if (nr !== lauf || Zs.akt !== akt || !el.isConnected) return;
      const quelle = location.hash; fertig(); if (!klein) k.querySelector("span").textContent = "An die Tafel"; if (!ein) el.hidden = true;
      window.TafelBild.senden({ ...t, quelle }); return;
    }
    await Fremdbild.aufsBlatt(f);
    if (nr !== lauf) return;
    const kn = $(`.pfo-plus[data-nimm="${i}"]`); if (kn) kn.outerHTML = plus(b, i);
    if (Zs.akt === i) zeigeAb();
  } catch (e) {
    console.error(e); if (!k.isConnected) return;
    fertig(); if (klein) k.dataset.tip = "Hat nicht geklappt, noch einmal versuchen"; else k.querySelector("span").textContent = "Noch einmal versuchen";
  }
}
function oeffne(i) { gross(i); $(".pfo-zurueck").focus({ preventScroll: true }); if (ein) { const o = $(".pfo").getBoundingClientRect().top; if (o < 0) $(".pfo").scrollIntoView({ block: "start" }); } }
function blaettern(s) { const l = Zs.l.length, f = document.activeElement?.dataset?.s; if (l < 2) return; gross((Zs.akt + s + l) % l); (f && $(`[data-s="${f}"]`))?.focus({ preventScroll: true }); }
function zurueck(still) {
  const g = $(".pfo-gross"); if (g.hidden) return;
  const i = Zs.akt; g.hidden = true; g.innerHTML = ""; $(".pfo").classList.remove("mit-gross"); Zs.akt = -1;
  if (!still) { const k = $(`.pfo-k[data-i="${i}"]`); k?.focus({ preventScroll: true }); k?.scrollIntoView({ block: "nearest" }); }
}
async function kopieren(k) {
  const b = Zs.l[Zs.akt], h = new Date(), z = x => String(x).padStart(2, "0"); let ok = false;
  const text = `Bild: ${b.t}. ${b.w}. ${b.link} (abgerufen am ${z(h.getDate())}.${z(h.getMonth() + 1)}.${h.getFullYear()})`;
  try { await navigator.clipboard.writeText(text); ok = true; } catch { const f = document.createElement("textarea"); f.value = text; k.after(f); f.select(); try { ok = document.execCommand("copy"); } catch { } f.remove(); }
  k.innerHTML = (ok ? IC.haken : IC.kopie) + `<span>${ok ? "Kopiert" : "Nicht möglich"}</span>`;
  setTimeout(() => { if (k.isConnected) k.innerHTML = IC.kopie + "<span>Quelle kopieren</span>"; }, 1800);
}

function klick(e) {
  const t = e.target, b = s => t.closest(s);
  if (!ein && (t === el || b(".pfo-zu, .pfo-ab a"))) { el.hidden = true; return; }
  let k;
  if (k = b(".pfo-chips button")) gruppe(k.dataset.g);
  else if (k = b(".pfo-k[data-i]")) oeffne(+k.dataset.i);
  else if (k = b("[data-nimm]")) nimm(k, +k.dataset.nimm);
  else if (k = b("[data-tafel]")) nimm(k, +k.dataset.tafel, true);
  else if (b("[data-live]")) live();
  else if (b("[data-neu]")) start({ nimmt });
  else if (ein && b(".pfo-buehne img")) { const f = Zs.l[Zs.akt]; window.Portal.lupe(f.gross, f.t); }
  else if (b(".pfo-zurueck")) zurueck();
  else if (k = b("[data-s]")) blaettern(+k.dataset.s);
  else if (k = b("[data-kopie]")) kopieren(k);
}
/* true = Taste verbraucht */
function taste(e) {
  const offen = !$(".pfo-gross").hidden, pfeil = e.key === "ArrowLeft" || e.key === "ArrowRight";
  if (offen && pfeil && !e.target.matches?.("input") && (!ein || $(".pfo-gross").matches(":hover, :focus-within"))) { blaettern(e.key === "ArrowRight" ? 1 : -1); return true; }
  if (e.key === "Escape" && offen && (!ein || $(".pfo-gross").matches(":hover, :focus-within"))) { zurueck(); return true; }
  return false;
}
/* ein Bild der Auswahl gleich groß zeigen */
async function zeige(id) { await start(); if (!Zs?.d) return; Zs.l = Zs.d.bilder; const i = Zs.l.findIndex(b => b.id === id); markiere(""); if (i >= 0) oeffne(i); }
return { el, start, zeige, ende, taste, laeuft: () => !!Zs };
}

/* ---------- Als Fenster ---------- */
let fenster = null, vorher = null, beiZu = null;
function auf(o = {}) {
  if (!fenster) {
    const el = document.createElement("div"); el.className = "overlay"; el.id = "weltraumbilder"; el.hidden = true; document.body.appendChild(el);
    fenster = flaeche(el, false);
    new MutationObserver(() => { if (!el.hidden || !fenster.laeuft()) return; fenster.ende(); beiZu?.(); beiZu = null; vorher?.isConnected && vorher.focus({ preventScroll: true }); }).observe(el, { attributes: true, attributeFilter: ["hidden"] });
  }
  vorher = document.activeElement; const el = fenster.el;
  el.hidden = false; fenster.start(o);
  el.querySelector(matchMedia("(hover:none)").matches ? ".pfo-inhalt" : "input").focus({ preventScroll: true });
}
/* Bild aussuchen, für Arbeitsblatt und Tafel → Bild wie in js/fremdbild.js oder null */
const waehlen = () => new Promise(ok => { auf({ nimmt: b => { beiZu = null; fenster.el.hidden = true; ok(b); } }); beiZu = () => ok(null); });

/* ---------- Auf der Themenseite, eigener Abschnitt unter „Bilder“ ---------- */
let platz = null;
function einbau(el) {
  platz = flaeche(el, true);
  const p = platz, b = new IntersectionObserver(es => { if (!es.some(x => x.isIntersecting)) return; b.disconnect(); if (el.isConnected) p.start(); }, { rootMargin: "500px" });
  b.observe(el);
}

/* Vor den Tasten der Seite: Esc (auch die Zurück-Taste) schließt erst die Großansicht, ←/→ blättert */
document.addEventListener("keydown", e => {
  if (fenster && !fenster.el.hidden) {
    const el = fenster.el;
    if (fenster.taste(e)) e.preventDefault();
    else if (e.key === "Escape") { e.preventDefault(); el.hidden = true; }
    else if (e.key === "Tab") {   // im Fenster bleiben
      const l = [...el.querySelectorAll("a[href], button, input")].filter(x => !x.disabled && x.getClientRects().length && getComputedStyle(x).visibility !== "hidden"), i = l.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); l.at(-1)?.focus(); } else if (!e.shiftKey && i === l.length - 1) { e.preventDefault(); l[0]?.focus(); }
    }
    e.stopImmediatePropagation();   // sonst löscht z. B. die Rücktaste den gewählten Baustein im Blatt dahinter
  } else if (platz?.el.isConnected && platz.laeuft() && !document.querySelector(".overlay:not([hidden])") && platz.taste(e)) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);

window.Fremdbild.anmelden({ id: "weltraum", name: "Weltraumbilder", ic: IC.planet, da: () => true, waehlen });
window.Mediathek.anmelden({ id: "weltraum", mehr: { id: "weltraum", text: "Bei der NASA suchen" },
  fotos: async () => { const { gruppen, bilder } = await daten(); return { gruppen, bilder: bilder.map(b => ({ titel: b.t, kopf: b.t, kurz: "", g: b.g, auch: "Weltall " + gruppen.filter(g => b.g.includes(g[0])).map(g => g[1]).join(" "), klein: b.klein, gross: b.gross, app: b.gross, fremd: () => alsFremd(b) })) }; },
   name: "Weltraum", titel: "Weltraumbilder", ic: IC.planet, da: thema => thema === THEMA, einbau, zeige: (el, o) => platz.zeige(o.id),
  karten: async (thema, q) => { const { bilder } = await daten(), w = q.toLowerCase(); return bilder.filter(b => !q || b.t.toLowerCase().includes(w)).map(b => ({ titel: b.t, bild: b.klein, art: b.a || "Foto", dunkel: true, o: { id: b.id }, fremd: () => alsFremd(b) })); } });
return { THEMA, waehlen, einbau, aufEnglisch, ausSuche };
})();
