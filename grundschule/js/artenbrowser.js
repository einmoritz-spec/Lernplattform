/* Arten-Browser: Steckbriefe eines Werks (z. B. tpw = Gretler, Tiere und Pflanzen am Wasser) als kleiner Browser
   direkt auf der Themenseite. Platzhalter aus tools/build.py:
     <div class="artenbrowser" data-werk="tpw" data-thema="gewaesser" data-filter='{"lebensraum":"M"}'>
   Daten: daten/arten/<werk>.json  { arten: [...], fibel: { thema: [Steckbriefe aus Broschüren] } }
   Mehrere Bücher: data-werk="wfd+tpf"; das erste führt, gleiche Arten werden zu einem Steckbrief (ergaenze).
   Links auf eine Art: #/thema/<fach>/<id>?art=<art-id>  (öffnet den Steckbrief im Browser). */
window.Artenbrowser = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss");
const LR = { T: ["Teich", "teich"], S: ["See", "see"], B: ["Bach", "bach"], F: ["Fluss", "fluss"],
  W: ["Wald", "wald"], G: ["Garten und Park", "garten"], D: ["Dorf und Stadt", "dorf"], H: ["Haus und Wohnung", "haus"], O: ["Feld und Wiese", "feld"], A: ["See und Fluss", "see"], M: ["Meer", "meer"] };
/* data-filter: gruppe, lebensraum (Kürzel mit Komma) oder arten (ids ohne Buchkürzel, mit Komma) */
const LR_REIHE = "TSBFWGDHOAM";
const BLUETE = [["grün", "grün-unscheinbar", "#7f9f62"], ["weiß", "weiß", "#f4f1e8"], ["gelb", "gelb", "#f2c230"], ["rot", "rot-rosa", "#d9577a"], ["blau", "blau-violett", "#6a6fd0"]];
const IC = {
  teich: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="16" rx="10" ry="4.5"/><path d="M9 16V6"/><rect x="7.7" y="3" width="2.6" height="5" rx="1.3"/><path d="M14 15c0-3 1-5 3-7"/></svg>',
  see: '<svg viewBox="0 0 24 24"><path d="M2 12.5 7 6l3.5 4 2.5-3 9 5.5"/><path d="M2 16.5c2.5 0 3.5-1.2 5-1.2s2.5 1.2 5 1.2 3.5-1.2 5-1.2 2.5 1.2 5 1.2"/><path d="M5 20.5c2 0 2.8-1 4-1s2 1 4 1 2.8-1 4-1 2 1 3 1"/></svg>',
  bach: '<svg viewBox="0 0 24 24"><path d="M2 10c2.5 0 3-3 5.5-3S10 12 13 12s3-3.5 5.5-3.5H22"/><ellipse cx="6.5" cy="17.5" rx="2.4" ry="1.5"/><ellipse cx="13.5" cy="18.5" rx="2.8" ry="1.7"/><ellipse cx="19.8" cy="16.8" rx="1.7" ry="1.2"/></svg>',
  fluss: '<svg viewBox="0 0 24 24"><path d="M2 7.5c3 0 3-3 6-3s3 6 6 6 2-3 4-3"/><path d="M2 14.5c3 0 3-3 6-3s3 6 6 6 2-3 4-3"/><path d="M19 11h3.5m-2-2 2 2-2 2"/></svg>',
  meer: '<svg viewBox="0 0 24 24"><path d="M2 18c2.5 0 3.5-1.5 5-1.5S9.5 18 12 18s3.5-1.5 5-1.5 2.5 1.5 5 1.5"/><path d="M3 14c1-5 5-9 10-9 4 0 6 3 4.5 5.5-1 1.6-3.5 1.6-4-.5"/></svg>',
  wald: '<svg viewBox="0 0 24 24"><path d="M12 3 6.5 10h2.6L4.5 16h15l-4.6-6h2.6z"/><path d="M12 16v5"/></svg>',
  garten: '<svg viewBox="0 0 24 24"><path d="M12 21v-9"/><path d="M12 12c0-4.5 3-7 8-7 0 4.5-3 7-8 7zM12 15c0-3.5-2.5-5.5-7-5.5 0 3.5 2.5 5.5 7 5.5z"/></svg>',
  dorf: '<svg viewBox="0 0 24 24"><path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5M10 20v-5.5h4V20"/></svg>',
  haus: '<svg viewBox="0 0 24 24"><rect x="5" y="3.5" width="14" height="14.5" rx="1.5"/><path d="M12 3.5V18M5 10.5h14M3 21h18"/></svg>',
  feld: '<svg viewBox="0 0 24 24"><path d="M12 21V6M12 9c-2.6 0-4-1.6-4-4 2.6 0 4 1.6 4 4zM12 9c2.6 0 4-1.6 4-4-2.6 0-4 1.6-4 4zM12 15c-2.6 0-4-1.6-4-4 2.6 0 4 1.6 4 4zM12 15c2.6 0 4-1.6 4-4-2.6 0-4 1.6-4 4z"/></svg>',
  jetzt: '<svg viewBox="0 0 24 24"><rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.6"/></svg>',
  suche: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  links: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
  rechts: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  ton: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/></svg>',
  foto: '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.3" cy="9.7" r="1.6"/><path d="m4 17.5 5-4.7 3.3 3 3.2-3.3 5 5"/></svg>',
  blatt: '<svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/></svg>',
  haken: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>',
  stern: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  idee: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/></svg>',
  ein: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
};
/* Broschüren-Steckbriefe ohne Gegenstück im Buch: Gruppe, Untergruppe, Lebensraum */
const FIBEL_EIGEN = { Blaufelchen: ["Fische", "Lachse und Forellen", ["S"]], Seelachs: ["Fische", "Meeresfische", ["M"]], Dornhai: ["Fische", "Meeresfische", ["M"]],
  Weidenmeise: ["Vögel", "Wie ein Spatz", []], Uhu: ["Vögel", "Wie eine Graugans", []], Schleiereule: ["Vögel", "Wie eine Elster", ["D"]] };
const WUSST = "Wusstest du";
const FIBEL_ZU = { Forelle: "tpw-bachforelle" };

/* Flügelfarben der Schmetterlinge, in der Reihenfolge des Buchs */
const FLUEGEL = [["weiß", "#f6f3ea"], ["orange", "#ee8a2b"], ["gelb", "#f2cb35"], ["grün", "#5f9f58"], ["blau", "#5b7fd6"], ["grau", "#9a9a94"], ["braun", "#8a5a36"], ["rot", "#cf3f3a"], ["bunt", "conic-gradient(#e2574c,#f2b632,#5f9f58,#4f86d6,#a45bbf,#e2574c)"]];
/* ---------- Daten ---------- */
const REIHE = ["Säugetiere", "Vögel", "Reptilien und Amphibien", "Fische", "Insekten", "Spinnen, Asseln, Tausendfüßer", "Schnecken und Würmer", "Wirbellose", "Blumen und Kräuter", "Essbare Wildpflanzen", "Bäume und Sträucher", "Farne und Moose", "Pflanzen", "Pilze", "Mineralien", "Edelsteine", "Gesteine", "Fossilien", "Sternbilder", "Sonnensystem", "Sterne und Galaxien", "Raumfahrt"];
const rang = g => (REIHE.indexOf(g) + 1) || 99;
const latKurz = s => norm(s).replace(/[×.,]/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).join(" ");
const cache = {};
const roh = {};
const rohLaden = werk => roh[werk] ||= fetch(`daten/arten/${werk}.json`).then(r => r.json());
/* Verzeichnis einer Artenliste: findet dieselbe Art über den lateinischen Namen, sonst über den deutschen */
function verzeichnis(arten) {
  const nachLatein = new Map(), nachName = new Map();
  const rein = a => { if (latKurz(a.latein)) nachLatein.set(latKurz(a.latein), a); for (const n of [a.name, ...a.alias, ...a.stichwort || []]) if (!nachName.has(norm(n))) nachName.set(norm(n), a); };
  arten.forEach(rein);
  return { rein, latein: l => l && nachLatein.get(latKurz(l)), name: n => nachName.get(norm(n)) };
}
/* Ein weiteres Buch zu derselben Art: Text, Größe und Monate bleiben vom ersten Buch, fehlende Felder, Bilder, Lebensräume
   kommen dazu; sein Merkkasten steht mit eigener Seitenangabe unter `weitere`. */
function ergaenze(z, a, d) {
  z.bilder.push(...a.bilder.filter(b => !z.bilder.some(x => x.src === b.src || b.wie && x.wie === b.wie)));
  const da = new Set(z.felder.map(f => f[0]));
  z.felder.splice((z.felder.findIndex(f => f[0] === WUSST) + 1 || z.felder.length + 1) - 1, 0, ...a.felder.filter(f => f[0] !== WUSST && !da.has(f[0]) && !(a.kasten2 && f[0] === "Vorsicht") && !(f[0] === "Zu sehen" && z.monate)));
  for (const l of a.lr) if (!z.lr.includes(l)) z.lr.push(l);
  if (z.lr.some(x => "TSBF".includes(x))) z.lr = z.lr.filter(x => x !== "A");   // „See und Fluss“ nicht neben Teich, See, Bach, Fluss
  if (a.stichwort) z.stichwort = [...z.stichwort || [], ...a.stichwort];
  for (const n of [a.name, ...a.alias]) if (norm(n) !== norm(z.name) && !z.alias.some(x => norm(x) === norm(n))) z.alias.push(n);
  for (const k of ["monate", "cm", "giftig", "familie", "bluete", "fluegel", "untergruppe", "latein"]) if (!z[k] && a[k]) z[k] = a[k];
  z.kern ||= a.kern; z.ids.push(a.id);
  const warn = a.kasten2 && (a.felder.find(f => f[0] === "Vorsicht") || [])[1];   // zweiter Kasten (Warnung) zuerst
  if (warn) z.weitere.push({ werk: d.werk, kurz: d.kurz, seiten: a.seiten, kasten: a.kasten2, text: warn });
  z.weitere.push({ werk: d.werk, kurz: d.kurz, seiten: a.seiten, kasten: a.kasten, text: (a.felder.find(f => f[0] === WUSST) || [])[1] || "" });
}
/* Steckbrief einer Themenseite über den deutschen Namen zuordnen, außer die lateinischen Namen nennen zwei verschiedene Arten (Garten-Thymian, Feld-Thymian) */
function nameVon(V, f, werk) {
  const z = V.name(f.name), [a, b] = [f.latein, z?.latein].map(l => latKurz(l).split(" "));
  return z && werk !== "tpw" && !/×/.test(f.latein) && a[0] === b[0] && a[1] && b[1] && ![a[1], b[1]].some(x => /^(spec|sect|x)$/.test(x)) && a[1] !== b[1] ? null : z;
}
/* Gruppe einer Art, die im führenden Buch fehlt: bei Blumen und Bäumen unter „Weitere Arten“, sonst wie auf der Seite angegeben */
const eigeneGruppe = (q, f, erstes) => ["wbl", "wba"].includes(q.werk) ? [q.arten[0]?.gruppe || f.gruppe, "Weitere Arten"] : [erstes.arten.some(x => x.gruppe === GRUPPE_ZU[f.gruppe]) ? GRUPPE_ZU[f.gruppe] : f.gruppe, ""];
const GRUPPE_TPW = { Insekten: "Wirbellose", "Schnecken und Würmer": "Wirbellose", "Blumen und Kräuter": "Pflanzen", "Bäume und Sträucher": "Pflanzen" };   // im Teichführer heißen die Gruppen gröber
/* Gruppen der freien Steckbriefe → Gruppe im Buch, damit zwischen Säugetieren und Pilzen nicht noch „Tiere des Waldes“ steht */
const GRUPPE_ZU = { ...Object.fromEntries(["Blumen des Waldes", "Wiesenblumen", "Mit Zwiebel", "Mit Knolle oder Wurzelstock"].map(g => [g, "Blumen und Kräuter"])), ...Object.fromEntries(["Beeren des Waldes", "Laubbäume", "Nadelbäume", "Sträucher"].map(g => [g, "Bäume und Sträucher"])),
  "Tiere des Waldes": "Säugetiere", Winterschlaf: "Säugetiere", Winterstarre: "Schnecken und Würmer", "Pilze des Waldes": "Pilze", "Ureinwohner des Waldes": "Farne und Moose", ...Object.fromEntries(["Bienen, Wespen und Ameisen", "Käfer und Wanzen", "Schmetterlinge", "Heuschrecken und Grillen", "Weitere Insekten"].map(g => [g, "Insekten"])) };
/* werke: „wfd“ oder mehrere Bücher „wfd+tpf“, das erste führt. Geschützte Bücher sind ohne Code leer. */
function laden(werke, thema = "") {
  return cache[werke + "|" + thema] ||= Promise.all(werke.split("+").map((w, i) => i ? rohLaden(w).catch(() => null) : rohLaden(w))).then(alle => {
    const d = { ...alle[0], werk: werke, arten: [] }, V = verzeichnis([]);
    for (const q of alle) for (const a of q?.arten || []) {
      const z = q !== alle[0] && (V.latein(a.latein) || V.name(a.name));
      if (z) { ergaenze(z, a, q); continue; }
      const n = { ...a, werk: q.werk, kurz: q.kurz, ids: [a.id], alias: [...a.alias], lr: [...a.lr], bilder: [...a.bilder], felder: [...a.felder], weitere: [] };
      const g = q !== alle[0] && alle[0].werk === "tpw" && GRUPPE_TPW[n.gruppe]; if (g) { n.untergruppe = n.gruppe; n.gruppe = g; }
      if (q.werk === "wsm" && q !== alle[0]) n.untergruppe = "Schmetterlinge";   // neben Käfern und Libellen eine gemeinsame Gruppe
      d.arten.push(n); V.rein(n);
    }
    for (const q of alle) for (const [th, l] of Object.entries(q?.fibel || {})) for (const f of l) {
      const z = FIBEL_ZU[f.name] && d.arten.find(a => a.id === FIBEL_ZU[f.name]) || (/['‘’]/.test(f.latein) ? null : V.latein(f.latein)) || nameVon(V, f, q.werk);   // Gartensorten ('Tristis') sind eigene Steckbriefe
      const fib = { ...f, thema: th, werkKurz: (f.beleg || "").replace(/ S\. .*/, "") };
      const foto = f.foto && f.bilder?.[0] ? [{ src: "bilder/" + f.bilder[0], titel: "", foto: f.foto, url: f.url || "", b: f.masse?.[0], h: f.masse?.[1] }] : [];
      if (z) { (z.fibel ||= []).push(fib); z.bilder.push(...foto.filter(f => !z.bilder.some(x => f.url && x.foto?.endsWith(`(${f.url.split("/").pop()})`))));   // dieselbe Aufnahme der NASA nur einmal
        if (th === thema && q.werk !== "tpw") {   // steht auf dieser Seite: auch zeigen, wenn der Filter die Art nicht nennt; aus einem weiteren Buch in die Gruppen dieser Seite
          z.hier = true;
          if (z.werk !== q.werk) { z.buchGruppe ||= z.gruppe; [z.gruppe, z.untergruppe] = eigeneGruppe(q, f, alle[0]); }
        }
        continue; }
      /* ohne Gegenstück im Buch: eigener Eintrag, bei Büchern außer tpw nur auf der Seite, auf der er steht */
      const e = FIBEL_EIGEN[f.name] || (q.werk !== "tpw" && th === thema ? [...eigeneGruppe(q, f, alle[0]), []] : null); if (!e) continue;
      d.arten.push({ id: f.id, ids: [f.id], werk: q.werk, kurz: q.kurz, weitere: [], name: f.name, art: f.art, alias: [], latein: f.latein, gruppe: e[0], untergruppe: e[1], lr: [...e[2]], kern: true,
        seiten: "", bilder: foto, felder: f.felder, erkennen: [], mehr: "", fibel: [fib], nurFibel: true, hier: th === thema, fertig: true });
    }
    d.arten.sort((x, y) => rang(x.gruppe) - rang(y.gruppe));
    d.arten.forEach((a, i) => { a.i = i; a.lr.sort((x, y) => LR_REIHE.indexOf(x) - LR_REIHE.indexOf(y)); a.such = norm([a.name, ...a.alias, ...a.stichwort || [], a.latein, a.untergruppe].join(" ")); });
    d.gruppen = [...new Set(d.arten.map(a => a.gruppe))];
    return d;
  });
}

/* Freie Steckbriefe einer Themenseite (Fibeln, Broschüren): Daten stehen als JSON im Platzhalter (tools/build.py, flush_steck).
   Felder und Text sind schon fertiges HTML (Links, Hervorhebungen). */
const QUELLEN_KEY = "gsp.steckbriefQuellen";
const quellenAus = () => { try { return localStorage.getItem(QUELLEN_KEY) === "aus"; } catch { return false; } };
function freiDaten(el) {
  let roh = [];
  try { roh = JSON.parse(el.querySelector('script[type="application/json"]')?.textContent || "[]"); } catch { }
  const ohneTags = s => String(s || "").replace(/<[^>]*>/g, " ");
  const arten = roh.map((s, i) => ({ id: s.id, name: s.name, art: s.art || "", alias: [], latein: s.latein || "", gruppe: s.gruppe || "", untergruppe: "",
    lr: [], kern: false, seiten: "", bilder: s.bilder || [], felder: s.felder || [], erkennen: [], mehr: "", text: s.text || "", beleg: s.beleg || "",
    frei: true, i, such: norm([s.name, s.art, s.latein, s.gruppe, ...(s.felder || []).map(f => ohneTags(f[1]))].join(" ")) }));
  return { arten, gruppen: [...new Set(arten.map(a => a.gruppe).filter(Boolean))], kurz: "" };
}

/* ---------- Bild ohne unschönes Beschneiden ----------
   Rahmen 16:9. Passt das Foto bis auf wenige Prozent, füllt es den Rahmen; sonst wird es ganz gezeigt
   (ruhiger, unscharfer Hintergrund aus demselben Foto). Zwei Hochformat-Fotos (a/b) stehen als Paar nebeneinander. */
const RAHMEN = 16 / 9;
function bildHtml(a, gross) {
  const bl = a.bilder || [];
  if (a.frei && bl[0]?.foto) return `<span class="arb-bild foto">${einBild(bl[0], 4 / 3)}</span>`;
  if (a.frei) return bl.length ? `<span class="arb-bild zeichnung">${bl.slice(0, 1).map(b => `<img src="${esc(kleinBild(b.src))}" alt="" loading="lazy">`).join("")}</span>` : `<span class="arb-bild leer"></span>`;
  if (!bl.length) { const f = a.fibel?.[0]?.bilder?.[0]; return f ? `<span class="arb-bild zeichnung"><img src="${esc(kleinBild("bilder/" + f))}" alt="" loading="lazy"></span>` : `<span class="arb-bild leer"></span>`; }
  const spur = a.werk === "wtp" && bl.find(b => /^(Trittsiegel|Gewölle|Laich)/.test(b.titel) && Steckbriefschau.freigestellt(b));   // Tierspuren: der Abdruck klein daneben
  if (Steckbriefschau.freigestellt(bl[0])) return `<span class="arb-bild frei${spur ? " mit-spur" : ""}" data-lr="${esc(Steckbriefschau.grund(a))}"><img src="${esc(kleinBild(bl[0].src))}" alt="" loading="lazy">${spur ? `<img class="arb-spur" src="${esc(kleinBild(spur.src))}" alt="" loading="lazy">` : ""}</span>`;   // freigestellt auf ruhigem Grund
  if (Steckbriefschau.himmel(a)) return `<span class="arb-bild"><img src="${esc(kleinBild(bl[0].src))}" alt="" loading="lazy"></span>`;   // Himmelsfotos dürfen den Rahmen füllen
  const q = b => b.b && b.h ? b.b / b.h : RAHMEN;
  if (bl.length >= 2 && q(bl[0]) < 1.25 && q(bl[1]) < 1.25)
    return `<span class="arb-bild paar">${bl.slice(0, 2).map(b => einBild(b, RAHMEN / 2)).join("")}</span>`;
  return `<span class="arb-bild">${einBild(bl[0], RAHMEN)}</span>`;
}
function einBild(b, rahmen) {
  const q = b.b && b.h ? b.b / b.h : rahmen, passt = Math.abs(q - rahmen) / rahmen < .06;
  return passt ? `<img src="${esc(kleinBild(b.src))}" alt="" loading="lazy">`
    : `<span class="ganz"><img class="hg" src="${esc(kleinBild(b.src))}" alt="" loading="lazy"><img class="vg" src="${esc(kleinBild(b.src))}" alt="" loading="lazy"></span>`;
}

/* Pflanzen: Knopf zur Foto-Datenbank (js/pflanzenfotos.js) */
const fotoKnopf = a => { const q = window.Pflanzenfotos?.suchwort(a); return q ? `<button class="arb-fotos-knopf" data-fotos="${esc(q)}" data-tip="Fotos bei botanikus.de">${IC.foto}Fotos</button>` : stimmenKnopf(a); };
/* Tiere: Knopf zu Fotos und Stimmen (js/artenstimmen.js) */
const stimmenKnopf = a => { const q = window.Artenstimmen?.suchwort(a); return !q ? "" : `<button class="arb-fotos-knopf" data-stimmen="${esc(q.latein)}" data-sammlung="${q.sammlung}" data-tip="${q.sammlung === "voegel" ? "Fotos und Vogelstimmen" : "Tierfotos"}">${q.sammlung === "voegel" ? IC.ton + "Stimmen" : IC.foto + "Fotos"}</button>`; };

/* Name hinter dem Artikel: „der“ + „Großer Abendsegler“ → „Große Abendsegler“, „das Kleines …“ → „Kleine …“ */
const mitArtikel = a => /^der$/i.test(a.art) ? a.name.replace(/^([A-ZÄÖÜ][a-zäöüß]+e)r (?=[A-ZÄÖÜ])/, "$1 ") : /^das$/i.test(a.art) ? a.name.replace(/^([A-ZÄÖÜ][a-zäöüß]+e)s (?=[A-ZÄÖÜ])/, "$1 ") : a.name;

/* Bildnachweis: „Zeichnung: …“ steht schon ausgeschrieben da, Fotos nennen nur den Namen */
const nachweisText = b => !b.foto ? "" : /^Zeichnung/.test(b.foto) ? b.foto : "Foto: " + b.foto;

/* ---------- Browser ---------- */
const offen = new Set();
function init(el) {
  if (el.dataset.an) return; el.dataset.an = "1";
  const werk = el.dataset.werk, basis = JSON.parse(el.dataset.filter || "{}"), thema = el.dataset.thema;
  const Zs = { gruppe: "", unter: "", q: "", lr: new Set(), kern: false, jetzt: false, farbe: new Set(), akt: null, wahl: new Set(), modus: "voll", ps: 2, bild: 0 };
  const schau = werk !== "frei" && werk.split("+")[0] !== "tpw" && window.Steckbriefschau;   // Bücher mit großer Ansicht statt Seitenspalte
  const frei = werk === "frei", freiD = frei ? freiDaten(el) : null;
  el.innerHTML = `<div class="arb-rahmen lade${frei ? " schlank" : ""}"></div>`;
  Promise.all([frei ? freiD : laden(werk, thema), window.Artenstimmen?.bereit()]).then(([d]) => {
    /* Filter der Seite: gruppe=Vögel (mehrere mit |), lebensraum=W,O, arten=Igel,Eichhörnchen (Name oder id ohne Buchkürzel); dazu=O zeigt außer der Gruppe auch alles aus diesem Lebensraum */
    const nur = basis.arten && new Set(basis.arten.split(",").map(norm));
    const basisListe = d.arten.filter(a => a.hier || basis.dazu && basis.dazu.split(",").some(x => a.lr.includes(x)) || (!basis.gruppe || basis.gruppe.split("|").includes(a.gruppe)) && (!basis.untergruppe || basis.untergruppe.split("|").includes(a.untergruppe)) && (!basis.lebensraum || basis.lebensraum.split(",").some(x => a.lr.includes(x))) && (!nur || [a.name, ...a.alias].some(n => nur.has(norm(n))) || a.ids?.some(i => nur.has(i.slice(i.indexOf("-") + 1)))));
    const gruppen = d.gruppen.filter(g => basisListe.some(a => a.gruppe === g));
    const eineGruppe = gruppen.length === 1;
    const unterVon = g => [...new Set(basisListe.filter(a => !g || a.gruppe === g).map(a => a.untergruppe).filter(Boolean))];
    const sichtbar = () => {
      const w = norm(Zs.q).split(/\s+/).filter(Boolean);
      return basisListe.filter(a => (!Zs.gruppe || a.gruppe === Zs.gruppe) && (!Zs.unter || a.untergruppe === Zs.unter)
        && (!Zs.lr.size || [...Zs.lr].some(x => a.lr.includes(x))) && (!Zs.kern || a.kern) && (!Zs.jetzt || a.monate && Steckbriefschau.inMonat(new Date().getMonth() + 1, a.monate))
        && (!Zs.farbe.size || Zs.farbe.has(a.bluete || a.fluegel)) && w.every(x => a.such.includes(x)))
        .sort((x, y) => (y.kern - x.kern) || x.i - y.i);
    };
    const zeit = window.Steckbriefschau?.zeitVon(basisListe[0]) || {};   // Worte der Monatsleiste je Buch
    const stein = !frei && window.Steckbriefschau?.stein(basisListe[0]), himmel = stein && Steckbriefschau.himmel(basisListe[0]);   // Steine und Sterne sind keine Arten
    const wort = n => frei || stein ? (n === 1 ? "1 Steckbrief" : n + " Steckbriefe") : (n === 1 ? "1 Art" : n + " Arten");
    el.innerHTML = `<div class="arb-rahmen${frei ? " schlank" : schau ? " gross" : ""}">
      ${frei ? "" : `<nav class="arb-nav"></nav>`}
      <div class="arb-mitte">
        <div class="arb-leiste"><label class="arb-suche"${frei ? ` data-tip="Suchen"` : ""}>${IC.suche}<input type="search" placeholder="${frei ? "Suchen" : himmel ? "Suchen" : stein ? "Stein suchen" : "Art suchen"}" aria-label="Suchen"></label><div class="arb-chips"></div><span class="arb-zahl"></span></div>
        <div class="arb-raster" tabindex="-1"></div>
        <div class="arb-wahl" hidden></div>
      </div>
      <aside class="arb-detail" hidden></aside>
    </div>`;
    const $ = s => el.querySelector(s);
    const nav = $(".arb-nav"), raster = $(".arb-raster"), detail = $(".arb-detail"), chips = $(".arb-chips"), wahl = $(".arb-wahl");

    function zeichneNav() {
      if (frei) return;
      const eintrag = (key, name, n, an, klein) => `<button class="${klein ? "arb-u" : "arb-g"} ${an ? "an" : ""}" data-${klein ? "u" : "g"}="${esc(key)}"><span>${esc(name)}</span><small>${n}</small></button>`;
      let h = eintrag("", "Alle", basisListe.length, !Zs.gruppe && !Zs.unter);
      if (eineGruppe) h += unterVon("").map(u => eintrag(u, u, basisListe.filter(a => a.untergruppe === u).length, Zs.unter === u)).join("").replace(/arb-u/g, "arb-g").replace(/data-u=/g, "data-uu=");
      else for (const g of gruppen) {
        h += eintrag(g, g === "Reptilien und Amphibien" ? "Amphibien und Reptilien" : g, basisListe.filter(a => a.gruppe === g).length, Zs.gruppe === g && !Zs.unter);
        if (Zs.gruppe === g) h += `<div class="arb-unter">${unterVon(g).map(u => eintrag(u, u, basisListe.filter(a => a.untergruppe === u && a.gruppe === g).length, Zs.unter === u, true)).join("")}</div>`;
      }
      nav.innerHTML = h;
    }
    function zeichneChips() {
      let h = "";
      if (frei) {   // schlank: Gruppen als Chips statt Seitenleiste
        if (gruppen.length > 1) h = [["", "Alle", basisListe.length], ...gruppen.map(g => [g, g, basisListe.filter(a => a.gruppe === g).length])]
          .map(([g, n, z]) => `<button class="arb-chip arb-gr ${Zs.gruppe === g ? "an" : ""}" data-g="${esc(g)}" data-tip="${z === 1 ? "1 Steckbrief" : z + " Steckbriefe"}">${esc(n)}</button>`).join("");
        chips.innerHTML = h; return;
      }
      /* Lebensraum-Filter: nur Lebensräume, die in dieser Liste vorkommen (bei vorgegebenem Lebensraum nur dessen Unterteilung) */
      const lrDa = Object.entries(LR).filter(([k]) => (!basis.lebensraum || basis.lebensraum.split(",").includes(k)) && basisListe.some(a => a.lr.includes(k)));
      if (lrDa.length > 1) h += lrDa
        .map(([k, [n, ic]]) => `<button class="arb-chip lr-${k} ${Zs.lr.has(k) ? "an" : ""}" data-lr="${k}">${IC[ic]}${n}</button>`).join("");
      if (basisListe.some(a => a.kern)) h += `<button class="arb-chip ${Zs.kern ? "an" : ""}" data-kern="1" data-tip="${himmel ? "Gut für den Anfang: leicht zu finden oder schon bekannt" : stein ? "Steine und Fossilien, die viele Kinder schon kennen" : "Arten, die Kinder bei uns gut beobachten können"}">${IC.stern}${stein ? "Bekannt" : "Häufig"}</button>`;
      if (basisListe.some(a => a.monate && !(a.monate[0] === 1 && a.monate[1] === 12))) h += `<button class="arb-chip ${Zs.jetzt ? "an" : ""}" data-jetzt="1" data-tip="${zeit.tip}">${IC.jetzt}${zeit.jetzt}</button>`;
      const l = basisListe.filter(a => (!Zs.gruppe || a.gruppe === Zs.gruppe));
      if ((Zs.gruppe === "Pflanzen" || l.every(a => a.gruppe === "Pflanzen")) && l.some(a => a.bluete)) h += `<span class="arb-trenn"></span>` + BLUETE.map(([k, n, f]) => `<button class="arb-chip farbe ${Zs.farbe.has(k) ? "an" : ""}" data-farbe="${k}" data-tip="Blütenfarbe ${n}"><i style="background:${f}"></i></button>`).join("");
      else if (l.length && l.every(a => a.fluegel)) h += `<span class="arb-trenn"></span>` + FLUEGEL.map(([n, f]) => `<button class="arb-chip farbe ${Zs.farbe.has(n) ? "an" : ""}" data-farbe="${n}" data-tip="Flügelfarbe ${n}" aria-label="Flügelfarbe ${n}"><i style="background:${f}"></i></button>`).join("");
      chips.innerHTML = h;
    }
    let liste = [];
    /* Handy: Das Raster scrollt nicht für sich, deshalb erst einen Teil zeigen, sonst ist die Seite Dutzende Bildschirme lang */
    const TEIL = 24, handy = matchMedia("(max-width:700px)");
    let grenze = TEIL;
    handy.addEventListener("change", () => { if (el.isConnected) zeichneRaster(); });
    function zeichneRaster(mehr) {
      liste = sichtbar();
      if (!mehr) grenze = TEIL;
      const bis = handy.matches && liste.length > grenze + 6 ? grenze : liste.length;
      $(".arb-zahl").textContent = wort(liste.length);
      raster.innerHTML = liste.length ? liste.slice(0, bis).map(a => `<div class="arb-k ${Zs.akt === a ? "akt" : ""} ${Zs.wahl.has(a.id) ? "gew" : ""}" data-id="${esc(a.id)}" data-zk="art:${esc(a.id)}" data-zk-name="${esc(a.name)}" role="button" tabindex="0">
          ${bildHtml(a)}<button class="arb-haken" data-tip="Auswählen" aria-label="Auswählen">${IC.haken}</button>
          ${a.lr.length || a.giftig ? `<span class="arb-lr">${a.giftig ? `<i class="giftig" data-tip="${esc(a.giftig)}">${Steckbriefschau.GIFT}</i>` : ""}${a.lr.map(x => `<i class="lr-${x}" data-tip="${LR[x][0]}">${IC[LR[x][1]]}</i>`).join("")}</span>` : ""}
          <b>${frei && a.art && !/^(der|die|das)$/i.test(a.art) ? `<small>${esc(a.art)}</small> ` : ""}${esc(a.name)}</b></div>`).join("") + (bis < liste.length ? `<button class="arb-mehr">Weitere zeigen<small>${bis} von ${liste.length}</small></button>` : "") : `<div class="arb-nix">${frei || himmel ? "Nichts gefunden." : stein ? "Kein Stein gefunden." : "Keine Art gefunden."}</div>`;
    }
    function zeichneWahl() {
      wahl.hidden = !Zs.wahl.size;
      if (!Zs.wahl.size) return;
      wahl.innerHTML = `<span>${wort(Zs.wahl.size).replace(/Arten?$/, m => m === "Art" ? "Steckbrief" : "Steckbriefe")}</span>
        <span class="arb-seg"><button data-modus="voll" class="${Zs.modus === "voll" ? "an" : ""}">ausgefüllt</button><button data-modus="ausfuellen" class="${Zs.modus === "ausfuellen" ? "an" : ""}">zum Ausfüllen</button></span>
        <span class="arb-seg" data-tip="Karten pro Seite">${[1, 2, 4].map(n => `<button data-ps="${n}" class="${Zs.ps === n ? "an" : ""}">${n}</button>`).join("")}</span><span class="arb-pro">pro Seite</span>
        <button class="arb-los">${IC.blatt}Aufs Arbeitsblatt</button><button class="arb-weg" data-tip="Auswahl aufheben">${IC.zu}</button>`;
    }
    function feld(k, v, roh) { return `<div class="arb-f"><dt>${esc(k)}</dt><dd>${roh ? v : esc(v)}</dd></div>`; }
    /* Quellen eines freien Steckbriefs als kleine Zeile unter dem Text, ausblendbar (die Wahl gilt für alle Steckbriefe) */
    function quellenHtml(a, nachweis) {
      const t = document.createElement("template"); t.innerHTML = a.beleg;
      const l = [...t.content.querySelectorAll("a.quelle")].map(q => {
        const name = (q.dataset.tip || "").split("\n")[0], seite = q.classList.contains("web") ? "" : q.textContent.trim();
        return `<a href="#" data-buch="${esc(q.dataset.buch)}" data-tip="${esc(q.dataset.tip || "")}">${esc(name.includes(seite) ? name : name + ", " + seite)}</a>`; });
      if (nachweis) l.push(nachweis);
      if (!l.length) return "";
      const aus = quellenAus();
      return `<div class="arb-quellen"><button type="button" data-quellen aria-expanded="${!aus}">${aus ? "Quellen anzeigen" : "Quellen ausblenden"}</button>${aus ? "" : `<ul>${l.map(x => `<li>${x}</li>`).join("")}</ul>`}</div>`;
    }
    /* freier Steckbrief: Zeichnung(en) ganz auf Weiß, Text und Felder als fertiges HTML */
    function freiDetail(a) {
      const bl = a.bilder || [];
      const nachweis = b => `Foto: ${b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.foto)}</a>` : esc(b.foto)}`;
      const fotos = bl[0]?.foto ? `<div class="arb-fotos"><figure data-lupe="0">${bl[0].b / bl[0].h < 1.25   // hohe Fotos ganz zeigen, ohne die Felder weit nach unten zu schieben
        ? `<span class="arb-hoch"><img class="hg" src="${esc(kleinBild(bl[0].src))}" alt=""><img class="vg" src="${esc(bl[0].src)}" alt="${esc(bl[0].titel || a.name)}"></span>`
        : `<img src="${esc(bl[0].src)}" alt="${esc(bl[0].titel || a.name)}">`}</figure></div>`
        : bl.length ? `<div class="arb-zeich${bl.length > 1 ? " paar" : ""}">${bl.slice(0, 2).map((x, i) => `<figure data-lupe="${i}" style="--r:${x.b && x.h ? (x.b / x.h).toFixed(3) : 1}"><img src="${esc(x.src)}" alt="${esc(x.titel || a.name)}"></figure>`).join("")}</div>` : "";
      return `<div class="arb-dkopf">
          <div class="arb-dname">${a.art ? `<span class="arb-art">${esc(a.art)}</span>` : ""}<h3>${esc(mitArtikel(a))}</h3>${a.latein ? `<i>${esc(a.latein)}</i>` : ""}</div>
          <div class="arb-dknopf">${fotoKnopf(a)}<button class="arb-zu" data-tip="Schließen (Esc)">${IC.zu}</button></div></div>
        <div class="arb-dinhalt">${fotos}
          ${a.felder.length ? `<dl class="arb-felder">${a.felder.map(([k, v]) => feld(k, v, true)).join("")}</dl>` : ""}
          ${a.text ? `<p class="arb-text">${a.text}</p>` : ""}
          ${quellenHtml(a, bl[0]?.foto ? nachweis(bl[0]) : "")}
        </div>`;
    }
    function zeichneDetail() {
      const a = Zs.akt;
      if (schau) {
        if (a) schau.auf(a, { liste, d, werk, knopf: fotoKnopf, wahl: Zs.wahl, wechsel: n => zeige(n), zu: () => zeige(null), blatt: (ids, leiste) => aufsBlatt(ids, "voll", d, leiste, 1),
          waehlen: x => { Zs.wahl.has(x.id) ? Zs.wahl.delete(x.id) : Zs.wahl.add(x.id); zeichneRaster(true); zeichneWahl(); } });
        else schau.weg(true);
        return;
      }
      detail.hidden = !a; el.querySelector(".arb-rahmen").classList.toggle("mit-detail", !!a);
      if (!a) return;
      detail.dataset.zk = "artd:" + a.id; detail.dataset.zkName = "Steckbrief " + a.name;   // Zettel hängen an dieser Art (gemeinsam/zettel.js)
      if (a.frei) {
        detail.innerHTML = freiDetail(a) + `<div class="arb-dfuss"><button class="arb-blatt ${Zs.wahl.has(a.id) ? "an" : ""}">${Zs.wahl.has(a.id) ? IC.haken + "Ausgewählt" : IC.blatt + "Auswählen"}</button>
          <span class="arb-pos">${liste.indexOf(a) + 1} / ${liste.length}</span>
          <button class="arb-vor" data-tip="Vorige (←)">${IC.links}</button><button class="arb-nach" data-tip="Nächste (→)">${IC.rechts}</button></div>`;
        detail.querySelector(".arb-dinhalt").scrollTop = 0; return;
      }
      const bl = a.bilder, paar = bl.length >= 2 && bl.every(b => b.b / b.h < 1.25);
      const b = bl[Math.min(Zs.bild, bl.length - 1)];
      const unter = x => [x.titel, nachweisText(x)].filter(Boolean).join(" · ");
      const fotos = !bl.length ? "" : paar
        ? `<div class="arb-fotos paar">${bl.map((x, i) => `<figure data-lupe="${i}"><img src="${esc(x.src)}" alt="${esc(a.name)}"><figcaption>${esc(unter(x))}</figcaption></figure>`).join("")}</div>`
        : `<div class="arb-fotos"><figure data-lupe="${Zs.bild}" class="${b.b / b.h < 1.25 ? "hoch" : ""}">${b.b / b.h < 1.25 ? `<span class="arb-hoch"><img class="hg" src="${esc(kleinBild(b.src))}" alt=""><img class="vg" src="${esc(b.src)}" alt="${esc(a.name)}"></span>` : `<img src="${esc(b.src)}" alt="${esc(a.name)}">`}<figcaption>${esc(unter(b))}</figcaption></figure>
          ${bl.length > 1 ? `<div class="arb-daumen">${bl.map((x, i) => `<button data-bild="${i}" class="${i === Zs.bild ? "an" : ""}"><img src="${esc(kleinBild(x.src))}" alt=""></button>`).join("")}</div>` : ""}</div>`;
      const fd = a.felder.filter(([k]) => k !== "Wusstest du"), wus = (a.felder.find(([k]) => k === "Wusstest du") || [])[1];
      const fib = (a.fibel || []).map(f => `<details class="arb-fibel" ${a.nurFibel ? "open" : ""}><summary>${f.bilder?.[0] ? `<img src="${esc(kleinBild("bilder/" + f.bilder[0]))}" alt="">` : ""}<span>${esc(f.werkKurz)}</span><small>${esc((f.beleg || "").replace(/^.* S\. /, "S. "))}</small></summary>
          <dl>${f.felder.map(([k, v]) => feld(k, v)).join("")}</dl>${f.text ? `<p>${esc(f.text)}</p>` : ""}</details>`).join("");
      const seite = a.seiten ? `<a class="quelle" href="#" data-buch="${esc(a.werk)}|${esc(a.seiten.split(/[–-]/)[0])}" data-tip="${esc(a.kurz)}">S. ${esc(a.seiten)}</a>` : "";
      const weitere = (a.weitere || []).map(w => `<div class="arb-wuss">${IC.idee}${w.text ? `<b>Wusstest du?</b> ${esc(w.text)} ` : ""}<a class="quelle" href="#" data-buch="${esc(w.werk)}|${esc(w.seiten.split(/[–-]/)[0])}" data-tip="${esc(w.kurz)}">${esc(w.kurz)}, S. ${esc(w.seiten)}</a></div>`).join("");
      detail.innerHTML = `<div class="arb-dkopf">
          <div class="arb-dname">${a.art ? `<span class="arb-art">${esc(a.art)}</span>` : ""}<h3>${esc(mitArtikel(a))}</h3>${a.latein ? `<i>${esc(a.latein)}</i>` : ""}${a.alias.length ? `<small>auch: ${esc(a.alias.join(", "))}</small>` : ""}</div>
          <div class="arb-dknopf">${fotoKnopf(a)}${seite}<button class="arb-zu" data-tip="Schließen (Esc)">${IC.zu}</button></div></div>
        <div class="arb-dinhalt">${fotos}
          <div class="arb-marken">${a.lr.map(k => `<span class="lr-${k} an">${IC[LR[k][1]]}${LR[k][0]}</span>`).join("")}${a.familie ? `<span class="fam">${esc(a.familie)}</span>` : ""}</div>
          ${fd.length ? `<dl class="arb-felder">${fd.map(([k, v]) => feld(k, v)).join("")}</dl>` : ""}
          ${wus ? `<div class="arb-wuss">${IC.idee}<b>Wusstest du?</b> ${esc(wus)}</div>` : ""}
          ${weitere}
          ${a.erkennen.length ? `<div class="arb-erk"><b>Kennzeichen</b><ul>${a.erkennen.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
          ${a.mehr ? `<div class="arb-mehr"><b>Für die Lehrkraft</b><p>${esc(a.mehr)}</p></div>` : ""}
          ${fib}
        </div>
        <div class="arb-dfuss"><button class="arb-blatt ${Zs.wahl.has(a.id) ? "an" : ""}">${Zs.wahl.has(a.id) ? IC.haken + "Ausgewählt" : IC.blatt + "Auswählen"}</button>
          <span class="arb-pos">${liste.indexOf(a) + 1} / ${liste.length}</span>
          <button class="arb-vor" data-tip="Vorige (←)">${IC.links}</button><button class="arb-nach" data-tip="Nächste (→)">${IC.rechts}</button></div>`;
      detail.querySelector(".arb-dinhalt").scrollTop = 0;
    }
    function zeige(a, scroll) {
      Zs.akt = a; Zs.bild = 0;
      if (a) offen.add(el); else offen.delete(el);
      zeichneDetail();
      raster.querySelectorAll(".arb-k.akt").forEach(k => k.classList.remove("akt"));
      if (a) {
        const i = liste.indexOf(a);
        if (handy.matches && i >= grenze) { grenze = Math.ceil((i + 1) / TEIL) * TEIL; zeichneRaster(true); }
        const k = raster.querySelector(`.arb-k[data-id="${CSS.escape(a.id)}"]`); k?.classList.add("akt");
        if (scroll !== false) k?.scrollIntoView({ block: "nearest" });
        try { const u = new URL(location.href); const [p] = u.hash.split("?"); u.hash = p + "?art=" + encodeURIComponent(a.id); history.replaceState(history.state, "", u); } catch { }
      } else try { const u = new URL(location.href); u.hash = u.hash.split("?")[0]; history.replaceState(history.state, "", u); } catch { }
    }
    function blaettern(s) {
      if (!Zs.akt || !liste.length) return;
      const i = liste.indexOf(Zs.akt), n = liste[(i + s + liste.length) % liste.length]; zeige(n);
    }
    el._blaettern = blaettern; el._zu = () => zeige(null);
    el._oeffne = id => { const a = basisListe.find(x => x.ids?.includes(id) || x.id === id); if (!a) return false;
      Zs.gruppe = eineGruppe ? "" : a.gruppe; Zs.unter = ""; Zs.q = ""; Zs.lr.clear(); Zs.kern = Zs.jetzt = false; Zs.farbe.clear(); such.value = ""; such.parentElement.classList.remove("voll");
      alles(); if (schau) el.scrollIntoView({ block: "start" }); zeige(a); if (!schau) el.scrollIntoView({ block: "start", behavior: "smooth" }); return true; };
    function alles() { zeichneNav(); zeichneChips(); zeichneRaster(); zeichneWahl(); if (Zs.akt && !liste.includes(Zs.akt)) zeige(null); else zeichneDetail(); }
    alles();

    el.addEventListener("click", async e => {
      const t = e.target;
      const g = t.closest("[data-g]"), u = t.closest("[data-u]"), uu = t.closest("[data-uu]");
      if (g) { Zs.gruppe = g.dataset.g; Zs.unter = ""; if (Zs.gruppe !== "Pflanzen") Zs.farbe.clear(); alles(); raster.scrollTop = 0; return; }
      if (u) { Zs.unter = Zs.unter === u.dataset.u ? "" : u.dataset.u; alles(); raster.scrollTop = 0; return; }
      if (uu) { Zs.unter = uu.dataset.uu; alles(); raster.scrollTop = 0; return; }
      const ch = t.closest(".arb-chip");
      if (ch) {
        if (ch.dataset.lr) Zs.lr.has(ch.dataset.lr) ? Zs.lr.delete(ch.dataset.lr) : Zs.lr.add(ch.dataset.lr);
        if (ch.dataset.kern) Zs.kern = !Zs.kern;
        if (ch.dataset.jetzt) Zs.jetzt = !Zs.jetzt;
        if (ch.dataset.farbe) Zs.farbe.has(ch.dataset.farbe) ? Zs.farbe.delete(ch.dataset.farbe) : Zs.farbe.add(ch.dataset.farbe);
        alles(); return;
      }
      if (t.closest(".arb-mehr")) { const ab = grenze; grenze += TEIL * 2; zeichneRaster(true); raster.children[ab]?.focus({ preventScroll: true }); return; }
      const k = t.closest(".arb-k");
      if (k) {
        const a = d.arten.find(x => x.id === k.dataset.id);
        if (t.closest(".arb-haken") || e.ctrlKey || e.metaKey || e.shiftKey) {
          Zs.wahl.has(a.id) ? Zs.wahl.delete(a.id) : Zs.wahl.add(a.id);
          k.classList.toggle("gew", Zs.wahl.has(a.id)); zeichneWahl(); if (Zs.akt === a) zeichneDetail(); return;
        }
        zeige(Zs.akt === a ? null : a, false); return;
      }
      if (t.closest("[data-quellen]")) {
        try { localStorage.setItem(QUELLEN_KEY, quellenAus() ? "" : "aus"); } catch { }
        const oben = detail.querySelector(".arb-dinhalt").scrollTop; zeichneDetail(); detail.querySelector(".arb-dinhalt").scrollTop = oben;
        detail.querySelector("[data-quellen]")?.focus({ preventScroll: true }); return;
      }
      const fo = t.closest("[data-fotos]"); if (fo) { Pflanzenfotos.auf({ thema: (/^#\/thema\/([^/?]+\/[^/?]+)/.exec(location.hash) || [])[1], q: fo.dataset.fotos, name: Zs.akt?.name }); return; }
      const st = t.closest("[data-stimmen]"); if (st) { Artenstimmen.auf({ sammlung: st.dataset.sammlung, latein: st.dataset.stimmen, name: Zs.akt?.name }); return; }
      if (t.closest(".arb-zu")) { zeige(null); return; }
      if (t.closest(".arb-vor")) { blaettern(-1); return; }
      if (t.closest(".arb-nach")) { blaettern(1); return; }
      const bb = t.closest("[data-bild]"); if (bb) { Zs.bild = +bb.dataset.bild; zeichneDetail(); return; }
      const lu = t.closest("[data-lupe]");
      if (lu && !t.closest("a") && Zs.akt && window.Portal) { const x = Zs.akt.bilder[+lu.dataset.lupe]; Portal.lupe(x.src, (Zs.akt.frei ? [x.titel || Zs.akt.name, x.foto && "Foto: " + x.foto] : [Zs.akt.name, x.titel, nachweisText(x)]).filter(Boolean).join(" · ")); return; }
      if (t.closest(".arb-blatt")) { const a = Zs.akt; Zs.wahl.has(a.id) ? Zs.wahl.delete(a.id) : Zs.wahl.add(a.id); zeichneRaster(true); zeichneWahl(); zeichneDetail(); return; }
      const mo = t.closest("[data-modus]"); if (mo) { Zs.modus = mo.dataset.modus; zeichneWahl(); return; }
      const pe = t.closest("[data-ps]"); if (pe) { Zs.ps = +pe.dataset.ps; zeichneWahl(); return; }
      if (t.closest(".arb-weg")) { Zs.wahl.clear(); zeichneRaster(true); zeichneWahl(); if (Zs.akt) zeichneDetail(); return; }
      if (t.closest(".arb-los")) { await aufsBlatt([...Zs.wahl], Zs.modus, d, wahl, Zs.ps); return; }
    });
    el.addEventListener("keydown", e => {
      const k = e.target.closest?.(".arb-k");
      if (k && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); k.click(); }
    });
    const such = $(".arb-suche input");
    such.addEventListener("input", () => { Zs.q = such.value; such.parentElement.classList.toggle("voll", !!such.value); zeichneRaster(); if (Zs.akt && !liste.includes(Zs.akt)) zeige(null); });
    such.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); such.value = ""; Zs.q = ""; such.parentElement.classList.remove("voll"); zeichneRaster(); such.blur(); } });

    /* ?art=… in der Adresse: Steckbrief öffnen */
    const art = new URLSearchParams(location.hash.split("?")[1] || "").get("art");
    const a = art && basisListe.find(x => x.ids?.includes(art) || x.id === art);
    if (a) { Zs.gruppe = eineGruppe ? "" : a.gruppe; alles(); zeige(a); setTimeout(() => el.scrollIntoView({ block: "start", behavior: schau ? "auto" : "smooth" }), 300); }
  }).catch(err => { console.error(err); el.innerHTML = ""; });
}

/* Ausgewählte Steckbriefe als einen Baustein aufs gerade bearbeitete Arbeitsblatt legen */
async function aufsBlatt(ids, modus, d, leiste, ps = 2) {
  if (!ids.length) return;
  const knopf = leiste.querySelector(".arb-los"); knopf.disabled = true;
  try {
    await Portal.blattKern();
    const doc = ABSpeicher.aktuell();
    const erste = d.arten.find(a => a.id === ids[0]);
    const gruppe = (erste.buchGruppe || erste.gruppe) + (erste.werk && erste.werk !== "tpw" ? "@" + erste.werk : "");   // Gruppe genau dieses Buchs
    const b = AB.vorschlagBaustein({ typ: "steckbrief", d: { art: "fibel:" + gruppe, items: ids, modus, darst: "karte", proSeite: String(ps), _g: gruppe } });
    const bl = AB.B.steckbrief?.blatt?.(b);
    if (bl && !doc.bs.some(x => x.typ !== "umbruch")) Object.assign(doc.s, bl);
    doc.bs.push(b); ABSpeicher.speichere(doc); Portal.zaehler();
    knopf.innerHTML = IC.haken + "Auf dem Arbeitsblatt";
    knopf.insertAdjacentHTML("afterend", `<a class="arb-oeffnen" href="#/arbeitsblatt">Öffnen</a>`);
  } catch (e) { console.error(e); knopf.disabled = false; }
}

/* Tastatur: ←/→ blättert im offenen Steckbrief, Esc schließt – vor den Tasten der Seite */
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.altKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  if (window.Steckbriefschau?.offen()) return;
  const el = [...offen].find(x => x.isConnected && x.getBoundingClientRect().bottom > 0 && x.getBoundingClientRect().top < innerHeight);
  if (!el || [...document.querySelectorAll(".overlay")].some(o => !o.hidden)) return;
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); e.stopImmediatePropagation(); el._blaettern(e.key === "ArrowRight" ? 1 : -1); }
  else if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); el._zu(); }
}, true);

/* [[art …]]-Links im Text: Steckbrief im Browser derselben Seite öffnen, sonst zur Übersicht */
document.addEventListener("click", e => {
  const l = e.target.closest?.("a.art-link"); if (!l || e.ctrlKey || e.metaKey) return;
  const el = [...document.querySelectorAll(".artenbrowser")].find(x => x._oeffne);
  if (el && el._oeffne(l.dataset.art)) e.preventDefault();
});

new MutationObserver(m => {
  for (const x of m) for (const n of x.addedNodes) if (n.nodeType === 1) {
    if (n.matches?.(".artenbrowser")) init(n);
    n.querySelectorAll?.(".artenbrowser").forEach(init);
  }
  for (const el of [...offen]) if (!el.isConnected) offen.delete(el);
}).observe(document.body, { childList: true, subtree: true });

/* Für die Suche: alle Arten eines Werks mit Ziel-Thema */
const SUCH_BUECHER = { wpi: "wald", wst: "steine", wsr: "sternenhimmel", wsm: "schmetterlinge", wtp: "tierspuren", wfd: "voegel", wgv: "voegel", kda: "insekten-bienen", wbl: "wiese", wba: "baeume", wes: "schulgarten/kraeuter-wildpflanzen" };   // Buch: Thema mit seinem Arten-Browser (ohne Fach: Sachunterricht)
/* tpf reicht über viele Themen: nach Gruppe, sonst nach Lebensraum. Arten, die schon ein anderes Buch hat, stehen dort. */
const SUCH_GRUPPE = { "Vögel": "voegel", "Insekten": "insekten-bienen", "Bäume und Sträucher": "baeume", "Reptilien und Amphibien": "amphibien" };
const themaVon = a => SUCH_GRUPPE[a.gruppe] || (a.lr[0] === "A" ? "teich-see" : a.lr.includes("W") && a.lr[0] !== "O" ? "wald" : a.lr.includes("O") ? "wiese" : "teich-see");
async function suchListe() {
  const leer = () => ({ arten: [] });
  const [w, t, ...b] = await Promise.all([laden("tpw"), laden("tpf").catch(leer), ...Object.keys(SUCH_BUECHER).map(k => laden(k).catch(leer))]);
  const eintrag = (a, thema) => ({ a, thema, text: a.felder.map(f => f[1]).join(" ") });
  let buecher = Object.values(SUCH_BUECHER).flatMap((thema, i) => b[i].arten.filter(a => !a.nurFibel && a.felder.some(f => f[0] !== WUSST)).map(a => eintrag(a, thema)));
  /* dieselbe Art nur einmal: Falter beim Schmetterlingsbuch, Tiere aus dem Spurenbuch nur, wenn sie sonst nirgends stehen */
  const falter = verzeichnis(buecher.filter(x => x.thema === "schmetterlinge").map(x => x.a)), rest = verzeichnis([...w.arten, ...t.arten, ...buecher.filter(x => x.thema !== "tierspuren").map(x => x.a)]);
  buecher = buecher.filter(({ a, thema }) => thema === "insekten-bienen" ? !falter.latein(a.latein) : thema !== "tierspuren" || !rest.latein(a.latein) && !rest.name(a.name));
  const V = verzeichnis([...w.arten, ...buecher.map(x => x.a)]);
  return [...wasserListe(w), ...buecher, ...t.arten.filter(a => !a.nurFibel && !V.latein(a.latein) && !V.name(a.name)).map(a => eintrag(a, themaVon(a)))];
}
function wasserListe(d) {
  return d.arten.filter(a => !a.nurFibel).map(a => ({ a, thema: a.lr.length === 1 && a.lr[0] === "M" ? "meer-kueste" : "gewaesser" }));
}
return { init, laden, suchListe, bildHtml, mitArtikel, lrName: k => LR[k]?.[0] || "", lrSym: k => IC[LR[k]?.[1]] || "" };
})();
