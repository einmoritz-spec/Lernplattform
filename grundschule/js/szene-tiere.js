/* Säugetiere der Startseite: Sie kommen hinter Bäumen, Hang oder Bildrand hervor, äsen, wühlen, wittern, ruhen und gehen wieder.
   Wer in See, Wiese und Meer vorkommt und was dort im Wasser, am Strand und am Bau geschieht, steht in szene-tiere-orte.js.
   Die Bilder stammen aus tools/tiere (bilder/tiere/<id>.webp, index.json). Ein Auftritt dauert ein Fenster von 20 Minuten und ist aus Datum und Uhrzeit ausgelost: Neu laden ändert nichts.
   Aufbau: Arten · Auslosung · Ablauf (Drehbuch je Tier) · Zeichnen · Sammlung.
   Drehbuch: Abschnitte { a Beginn, d Dauer (s), z(u) → { x, y, b Bild, b2 zweites Bild, m Mischung, re schaut nach rechts, hoch Höhe über dem Boden, rot } } */
window.SzTiere = (() => {
"use strict";
const { klemm, weich, mix, leinwand, wuerfel } = Szene, O = SzTierOrte, PFAD = BILDORT + "bilder/tiere/", misch = (a, b, t) => a + (b - a) * t;

/* ---------- Arten: j Monate 0 bis 3, h Nacht, Morgen, Tag, Abend 0 bis 3, tun was sie in Ruhe machen. Einschätzungen nach Deutscher Wildtier Stiftung und NABU ---------- */
const ART = {
  reh: { n: "Reh", l: "Capreolus capreolus", cm: 115, j: "223333332222", h: "2323", f: [["m", "Rehbock"], ["w", "Ricke"], ["k", "Kitz"]], tun: "aesen", rang: 1, satz: "Im Sommer ist das Fell rotbraun, im Winter graubraun. Nur der Bock trägt ein Gehörn, das er im Spätherbst abwirft." },
  hirsch: { n: "Rothirsch", l: "Cervus elaphus", cm: 200, j: "222111123322", h: "2313", f: [["m", "Hirsch"], ["w", "Hirschkuh"], ["k", "Kalb"]], tun: "aesen", rang: .7, satz: "Der Hirsch wirft sein Geweih im Spätwinter ab und bildet jedes Jahr ein neues. Im Herbst ist zur Brunft sein Röhren zu hören." },
  wildschwein: { n: "Wildschwein", l: "Sus scrofa", cm: 150, j: "222333222333", h: "3213", f: [["m", "Keiler"], ["w", "Bache"], ["k", "Frischling"]], tun: "wuehlen", rang: .8, satz: "Wildschweine wühlen mit dem Rüssel nach Eicheln, Wurzeln und Larven. Die Bachen leben mit ihren Frischlingen in Rotten." },
  fuchs: { n: "Rotfuchs", l: "Vulpes vulpes", cm: 70, j: "322233222223", h: "3323", f: [["", "Fuchs"], ["k", "Welpe"]], tun: "jagen", rang: .9, satz: "Der Fuchs hört Mäuse unter Gras und Schnee und fängt sie mit einem hohen Sprung von oben." },
  dachs: { n: "Dachs", l: "Meles meles", cm: 75, j: "001333333310", h: "3102", tun: "schnueffeln", rang: .8, satz: "Der Dachs verlässt seinen Bau meist erst in der Dämmerung und sucht vor allem Regenwürmer." },
  hase: { n: "Feldhase", l: "Lepus europaeus", cm: 60, j: "223322222222", h: "2313", tun: "hase", rang: .7, klein: 1, satz: "Der Feldhase gräbt keinen Bau. Er ruht in einer flachen Mulde, der Sasse." },
  eichhoernchen: { n: "Eichhörnchen", l: "Sciurus vulgaris", cm: 22, j: "223332233332", h: "0332", tun: "hoernchen", rang: 2.4, klein: 1, satz: "Eichhörnchen halten keinen Winterschlaf, nur Winterruhe. Im Herbst vergraben sie Nüsse und Samen als Vorrat." },
  igel: { n: "Igel", l: "Erinaceus europaeus", cm: 26, j: "000233333210", h: "3102", tun: "schnueffeln", rang: 1, klein: 1, satz: "Der Igel ist nachts unterwegs und hält Winterschlaf. Bei Gefahr rollt er sich zu einer Stachelkugel ein." },
  biber: { n: "Biber", l: "Castor fiber", cm: 90, j: "222333223332", h: "3313", tun: "biber", satz: "Der Biber fällt mit seinen Schneidezähnen Bäume und staut Bäche zu Teichen auf." },
  otter: { n: "Fischotter", l: "Lutra lutra", cm: 75, j: "222222222222", h: "3212", tun: "otter", satz: "Beim Tauchen verschließt der Fischotter Nase und Ohren." },
  hermelin: { n: "Hermelin", l: "Mustela erminea", cm: 28, j: "222223322222", h: "1232", tun: "hermelin", klein: 1, satz: "Im Winter wird das Hermelin weiß, nur die Schwanzspitze bleibt schwarz." },
  murmeltier: { n: "Alpenmurmeltier", l: "Marmota marmota", cm: 50, j: "000133333000", h: "0232", tun: "murmel", klein: 1, bau: 1, satz: "Bei Gefahr stößt das Murmeltier einen schrillen Pfiff aus. Den Winter verschläft es im Bau." },
  gaemse: { n: "Gämse", l: "Rupicapra rupicapra", cm: 110, j: "332211111223", h: "0333", tun: "aesen", satz: "Bei den Gämsen tragen Männchen und Weibchen Hörner. Im Winter wird das Fell fast schwarz." },
  steinbock: { n: "Alpensteinbock", l: "Capra ibex", cm: 139, j: "222233333322", h: "0323", f: [["m", "Bock"], ["w", "Steingeiß"], ["k", "Kitz"]], tun: "steinbock", satz: "Die Hörner des Bocks werden bis zu einem Meter lang. Mit seinen Hufen klettert der Steinbock sicher über steile Felsen." },
  schneehase: { n: "Schneehase", l: "Lepus timidus", cm: 52, j: "222233222222", h: "3313", tun: "hase", klein: 1, satz: "Im Winter ist der Schneehase weiß, im Sommer graubraun. Nur die Ohrspitzen bleiben immer schwarz." },
  schneemaus: { n: "Schneemaus", l: "Chionomys nivalis", cm: 12, j: "000123333210", h: "1232", tun: "hamster", klein: 1, satz: "Die Schneemaus lebt hoch oben zwischen Steinen. Im Herbst trocknet sie Pflanzen in der Sonne als Vorrat." },
  waschbaer: { n: "Waschbär", l: "Procyon lotor", cm: 56, j: "122333333332", h: "3102", tun: "tasten", klein: 1, satz: "Der Waschbär stammt aus Nordamerika. Sein Futter ertastet er mit den Vorderpfoten." },
  kaninchen: { n: "Wildkaninchen", l: "Oryctolagus cuniculus", cm: 40, j: "223333333222", h: "2313", tun: "hase", klein: 1, bau: 1, satz: "Anders als der Feldhase gräbt das Wildkaninchen einen Bau und lebt dort in Gruppen." },
  feldhamster: { n: "Feldhamster", l: "Cricetus cricetus", cm: 25, j: "000233332000", h: "2303", tun: "hamster", klein: 1, bau: 1, satz: "In seinen Backentaschen trägt der Feldhamster Vorräte in den Bau. Er ist sehr selten geworden." },
  seehund: { n: "Seehund", l: "Phoca vitulina", cm: 150, j: "222223332222", h: "1232", satz: "Junge Seehunde können schon kurz nach der Geburt schwimmen." },
  kegelrobbe: { n: "Kegelrobbe", l: "Halichoerus grypus", cm: 180, j: "322222222233", h: "1232", f: [["m", "Bulle"], ["w", "Kuh"], ["k", "Jungtier"]], satz: "Die Jungen kommen im Winter mit weißem Fell zur Welt und bleiben zuerst an Land." },
  schweinswal: { n: "Schweinswal", l: "Phocoena phocoena", cm: 150, j: "111123332111", h: "0232", satz: "Der Schweinswal ist ein kleiner Zahnwal. Zum Atmen taucht er immer wieder kurz auf." },
  luchs: { n: "Luchs", l: "Lynx lynx", cm: 95, j: "222222222222", h: "3302", tun: "schleichen", satz: "An den Haarpinseln auf den Ohren und dem kurzen Schwanz ist der Luchs gut zu erkennen." },
  wolf: { n: "Wolf", l: "Canis lupus", cm: 120, j: "222222222222", h: "3302", tun: "wandern", satz: "Wölfe leben in Familien, den Rudeln. Mit Heulen verständigen sie sich über weite Strecken." },
  marder: { n: "Baummarder", l: "Martes martes", cm: 48, j: "111222221111", h: "3102", tun: "marder", rang: .5, klein: 1, satz: "Der Baummarder klettert sehr gut. Am gelblichen Fleck an der Kehle ist er vom Steinmarder zu unterscheiden." },
  /* nur am Fluss */
  nutria: { n: "Nutria", l: "Myocastor coypus", cm: 58, j: "222222222222", h: "2323", tun: "ufer", satz: "Die Nutria stammt aus Südamerika. Ihr Schwanz ist rund, der des Bibers breit und platt." },
  schermaus: { n: "Schermaus", l: "Arvicola amphibius", cm: 19, j: "222333333222", h: "1323", tun: "ufer", klein: 1, satz: "Die Schermaus ist eine große Wühlmaus. Sie schwimmt und taucht gut." },
  wasserspitzmaus: { n: "Wasserspitzmaus", l: "Neomys fodiens", cm: 9, j: "222222222222", h: "2222", tun: "ufer", klein: 1, satz: "Die Wasserspitzmaus jagt unter Wasser. Borsten an den Füßen helfen ihr beim Schwimmen." },
};
for (const a of Object.values(ART)) { a.m = [...a.j].map((v, i) => +v ? i + 1 : 0).filter(Boolean); if (a.h === "3102") a.zeit = "nacht"; }
/* Kleid nach Monat (0 = Januar). wer: m, w, k (Jungtier) */
function bildname(id, wer, mo) {
  const wi = mo < 3 || mo > 9;
  if (st?.fluss && /^(otter|biber|waschbaer)$/.test(id)) return id + "-fluss";   // von Nahem schärfer, aus den 3D-Modellen (tools/saeuger3d/blatt.js)
  if (id === "reh") return wer === "k" ? "reh-kitz" : "reh" + (wer === "w" ? "-w" : "") + (mo < 4 || mo > 9 ? "-winter" : "");
  if (id === "hirsch") return wer === "k" ? "hirsch-jung" : wer === "w" ? "hirsch-w" + (wi || mo === 3 || mo === 9 ? "-winter" : "") : mo > 2 && mo < 7 ? "hirsch-bast" : mo === 7 || mo === 8 ? "hirsch" : "hirsch-winter";
  if (id === "wildschwein") return wer === "k" ? "wildschwein-jung" : "wildschwein" + (wer === "w" ? "-w" : "") + (mo > 3 && mo < 9 ? "-sommer" : "");
  if (id === "fuchs") return wer === "k" ? "fuchs-jung" : "fuchs" + (wi ? "-winter" : "");
  if (id === "hermelin") return id + (mo < 3 || mo > 10 ? "-winter" : ""); if (id === "gaemse") return id + (mo < 4 || mo > 9 ? "-winter" : "");
  if (id === "steinbock") return id + ({ w: "-w", k: "-jung" }[wer] || "") + (mo < 4 || mo > 9 ? "-winter" : ""); if (id === "schneehase") return id + (mo < 3 || mo > 10 ? "-winter" : mo === 3 || mo > 8 ? "-wechsel" : "");
  if (id === "kegelrobbe") return id + ({ w: "-w", k: "-jung" }[wer] || ""); if (id === "biber") return wer === "z" ? "biber-ast" : id;
  if (id === "eichhoernchen") return wer === "d" ? "eichhoernchen-dunkel" : "eichhoernchen" + (wi ? "-winter" : "");
  return id;
}
/* Wer kommt zusammen? n: Platz für so viele. wo: Platz in der Landschaft */
function gruppe(id, r, mo, n, wo) {
  if (id === "reh" && st.wiese && n > 2 && (mo > 10 || mo < 2)) return ["w", "m", "w", "w"].slice(0, 3 + (r() < .5));   // im Winter stehen Rehe in Sprüngen auf der Wiese
  if (id === "biber") return [/wasser|gasse/.test(wo) && r() < .35 ? "z" : ""]; if (id === "gaemse") return r() < .5 && n > 1 ? ["", ""] : [""]; if (id === "murmeltier") return r() < .6 && n > 1 ? ["", ""] : [""];
  /* Steinböcke: Böcke unter sich, Geißen mit Kitzen (geboren im Juni), zusammen nur zur Brunft im Dezember und Januar */
  if (id === "steinbock") { const brunft = mo > 10 || mo < 1, x = r(); return (brunft && x < .5 ? ["m", "w", "w"] : x < .5 ? ["m", "m", "m"] : mo > 4 || mo < 3 ? ["w", "k", "w"] : ["w", "w"]).slice(0, Math.min(n, 1 + Math.floor(r() * 2.6))); }
  if (id === "kaninchen") return ["", "", ""].slice(0, Math.min(n, 1 + Math.floor(r() * 3))); if (id === "seehund") return wo === "strand" && n > 1 && r() < .6 ? ["", ""] : [""]; if (id === "schweinswal") return n > 1 && r() < .4 ? ["", ""] : [""];
  if (id === "kegelrobbe") return mo > 9 || mo < 1 ? ["w", "k"] : r() < .4 ? ["m"] : ["w"];
  if (id === "reh") return mo > 4 && mo < 9 && r() < .6 ? ["w", ...(mo > 5 ? r() < .4 && n > 2 ? ["k", "k"] : ["k"] : ["k"])] : mo === 6 || mo === 7 ? r() < .6 ? ["w", "m"] : ["m"] : mo > 9 || mo < 3 ? ["w", "m", "w"].slice(0, Math.min(n, 2 + (r() < .5))) : r() < .5 ? ["m"] : ["w", "m"];
  if (id === "hirsch") return mo === 8 || mo === 9 ? ["m", "w", "w"].slice(0, Math.min(n, 2 + (r() < .6))) : mo > 4 && mo < 8 && r() < .6 ? ["w", "k"] : r() < .5 ? ["m"] : ["w", "w"];
  if (id === "wildschwein") return mo > 1 && mo < 7 && r() < .7 ? ["w", "k", "k", "k", "k"].slice(0, n + 1) : r() < .45 ? ["m"] : ["w", "w", "m"].slice(0, Math.min(n, 2 + (r() < .4)));
  if (id === "fuchs") return mo > 3 && mo < 7 && r() < .55 ? ["", "k", "k"].slice(0, n) : [""];
  if (id === "eichhoernchen") return [r() < .22 ? "d" : ""]; return [""];
}
const TEMPO = { schritt: { reh: 1.15, hirsch: 1.45, wildschwein: .95, fuchs: .85, dachs: .72, igel: .5, biber: .85, otter: .6, murmeltier: .5, gaemse: 1.1, steinbock: 1.25, waschbaer: .75, feldhamster: .36, schneemaus: .24, luchs: 1.05, wolf: 1 }, trab: .62, sprung: { hase: .52, schneehase: .5, eichhoernchen: .36, marder: .46, hermelin: .34, kaninchen: .44 }, klettern: .34 };   // Sekunden je Umlauf

/* ---------- Zustand ---------- */
let pflanzen = { t: -1e9, l: [] }, IDX = null, holt = null, st = null, T = 0, basis = 0, stand = 0, sicht = [], schluessel = "", letzter = null, zuletzt = 0, fehlt = false; const blaetter = new Map(), auftritte = new Map();
const index = () => holt ||= fetch(PFAD + "index.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { IDX = d; Szene.rege?.(); }).catch(() => { fehlt = true; setTimeout(() => holt = null, 30000); });
function blatt(n) { let b = blaetter.get(n); if (b) return b; b = { img: new Image(), da: 0 }; blaetter.set(n, b); b.img.src = `${PFAD}${n}.webp?${IDX[n].s}`; b.img.decode().then(() => { b.da = performance.now(); Szene.rege?.(); }).catch(() => setTimeout(() => blaetter.delete(n), 30000)); return b; }
/* Im Wald laufen die Tiere in alle Richtungen: Zum Blatt der Art kommt <art>-weg (tools/saeuger3d/blatt.js, richt), seine Bilder tragen hinten eine 1. Die Zahl hinten sagt, wie viel gröber sie sind. Fehlt es, bleibt es bei der Seitenansicht */
const rundum = new Map(), wesen = n => { const a = IDX[n], b = st.wald && IDX[n + "-weg"]; if (!b) return a; let I = rundum.get(n); if (!I) rundum.set(n, I = { ...a, weg: true, f: { ...Object.fromEntries(Object.entries(b.f).filter(([k]) => k !== "ruhe").map(([k, f]) => [k, [...f, a.q / b.q]])), ...a.f }, v: { ...b.v, ...a.v } }); return I; };
/* Haltungen, die es auch schräg gibt: <tief|wach>@<Richtung>, alle anderen nur von der Seite (Richtung 10) */
const SCHRAEG = { aesen: "tief", wuehlen: "tief", schnueffeln: "tief", fressen: "tief", wachsam: "wach", sichern: "wach", gucken: "wach", lauschen: "wach", wittern: "wach" }, STELLEN = [0, 3, 6, 10, 12, 15, 18];
const wurf = (...a) => { let h = 2166136261; for (const c of a.join("|")) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 0x85EBCA6B); h ^= h >>> 13; return wuerfel((h >>> 0) % 2147483646 + 1); };
const laenge = cm => 70 * (cm / 55) ** (cm < 55 ? .8 : .62), tiefe = y => { if (st.schilf) return SzGrund.schilf.mass(st, y); const f = Math.min(1, Math.max(st.alpen ? st.held ? -.5 : -.33 : 0, (y - st.wl) / (st.hoch - st.wl))); return st.held ? (.38 + .6 * f) * (st.handy ? .74 : 1) : (.28 + .7 * f) * Math.max(1, st.s) ** .6 * (st.handy ? .8 : 1); };
/* Bildpunkte je Zentimeter dieses Bilds auf der Höhe y. Jungtiere stehen im echten Verhältnis zu den Eltern */
const proCm = (m, y, z) => m.fluss ? z?.cm ?? m.fluss.cm : z?.mass ? laenge(m.A.cm) / m.A.cm * z.mass : laenge(m.A.cm) / m.A.cm * (m.hang ? hangMass : tiefe)(y);
/* Auf der Böschung vorn am See und auf der Düne ist alles gleich nah */
const hangMass = y => st.alpen ? tiefe(y) : st.wiese ? tiefe(y) * .76 : .64 * (st.handy ? .8 : 1) * Math.max(1, st.s) ** .6;

/* ---------- Auslosung ---------- */
/* Der Regler „Wie viele Tiere?“ (Szene.viel) kürzt ab Stufe 4 die Besuche und lässt zusätzliche Kanäle zu */
let DAUER = 1200, stufe = 0;
const KANAL = [{ n: "gross", v: 0, wer: a => !a.klein, p: .95 }, { n: "klein", v: 640, wer: a => a.klein, p: .85, handy: 4 }, { n: "klein2", v: 260, wer: a => a.klein, p: .8, handy: 5, ab: 1700, abStufe: 4 }, { n: "klein3", v: 930, wer: a => a.klein, p: .8, handy: 9, stufe: 5 }];
const versatz = k => k.v * DAUER / 1200;
function einteilen() { const v = Szene.viel(); if (v.menge === stufe) return; stufe = v.menge; DAUER = v.dauer; auftritte.clear(); }
const phase = ms => { const s = Szene.sonne(new Date(ms)); return s.hoehe < -5 ? 0 : s.hoehe < 11 ? s.h < s.mittag ? 1 : 3 : 2; };
const WALD = Object.entries(ART).filter(([, a]) => a.rang).map(([i, a]) => [i, a.rang, "feld"]), gaeste = () => st.wald ? [...WALD, ...O.GAESTE.wald] : O.GAESTE[st.ort] || [];
const passt = (k, i, wo) => wo === "feld" || st.alpen || st.fluss ? k.wer(ART[i]) : (wo === "hang") === (k.n !== "gross");
function waehle(r, ms, k) { const mo = new Date(ms).getMonth(), p = phase(ms), l = gaeste().filter(([i, , wo]) => (passt(k, i, wo) || st.handy && k.n === "gross" && stufe < 4) && !(st.handy && wo === "hang" && ART[i].cm > (st.ort === "see" ? 58 : 90)) && IDX[bildname(i, "", mo)] && (!st.fluss || O.flussSicht(st, wo))).map(([i, g, wo]) => [[i, wo], (+ART[i].j[mo]) * (+ART[i].h[p]) ** 1.5 * g * (st.fluss && st.handy && !/kolk|hinten/.test(wo) ? .4 : 1)]).filter(x => x[1]); const alle = l.reduce((a, x) => a + x[1], 0); let s = (st.wald ? alle : Math.max(alle, 9)) * r(); for (const [i, g] of l) if ((s -= g) <= 0) return i; return null; }
function auftritt(k, n) {
  const key = k.n + ":" + n; let b = auftritte.get(key); if (b) return b; const ms = (n * DAUER + versatz(k)) * 1000, r = wurf(k.n, n, "tier"); b = { ms, M: [] }; auftritte.set(key, b); for (const [q] of auftritte) if (auftritte.size > 14) auftritte.delete(q); else break;
  if (r() > Math.min(1, (st.wald ? k.p : O.OFT[st.ort][k.n === "gross" ? 0 : 1]) * Szene.viel().oft)) return b; const wahl = waehle(r, ms, k); if (!wahl) return b; let [id, wo] = wahl; const ecke = wo; if (st.alpen) wo = /fels|wand/.test(wo) ? "fels" : ART[id].klein ? "hang" : "feld"; if (wo === "strand" && id === "seehund" && SzKueste.flut(new Date(ms + DAUER * 500)) > .6) wo = "wasser";   // bei Flut liegt niemand auf dem Watt
  const mo = new Date(ms).getMonth(), wer = gruppe(id, r, mo, st.handy ? wo === "feld" ? 2 : 1 + (wo === "strand") : wo === "hang" ? id === "kaninchen" ? 3 : 2 : 3, wo).filter(w => IDX[bildname(id, w, mo)]), S = st.fluss ? O.flussplan(st, r, id, wo, DAUER, ART[id]) : wo === "feld" ? st.alpen ? O.almplan(st, r, id, DAUER, ecke) : wegplan(r, id, k) : ortsplan(r, id, k, wo, wer);
  wer.forEach((w, i) => { const name = S.scheibe ? id + "-tauch" : /^(wasser|gasse|schwimm)$/.test(wo) && SzSchwimmer.WESEN[id] ? bildname(id, w, mo).replace("-fluss", "") + "-rund" : bildname(id, w, mo); if (!IDX[name]) return; const m = { id, wer: w, name, A: ART[id], I: wesen(name), i, S: [], r: wurf(k.n, n, i), wo, hang: (wo === "hang" || st.fluss) && S.H, fluss: st.fluss && S.fluss }; drehbuch(m, S, wer, mo); if (m.S.length) b.M.push(m); }); return b;
}

/* ---------- Ablauf ---------- */
/* Rastplätze der Gruppe: Zeiten und Orte. Rein und raus geht es hinter den Baumgruppen am Rand */
function wegplan(r, id, k) {
  const klein = ART[id].klein, B = st.breit, D = st.hoch - st.wl, links = r() < .5 && !klein, eng = stufe > 3, spur = { gross: .66, klein: .34, klein2: .68, klein3: .5 }[k.n], raus = klein ? false : r() < .65 ? links : !links, n = Math.max(3, Math.round((5 + Math.floor(r() * 3)) * DAUER / 1200)), P = [], hinten = r() < .35 || eng;   // eng: Sind viele da, bleiben die Großen hinten und jeder Kleine in seiner Spur vorn
 
  let x = eng && klein ? spur : links ? .26 : .74; for (let i = 0; i < n; i++) { const vorn = Math.min((st.boden(x * B) - st.wl) / D - .06, st.held ? .42 : .72), t = klein ? misch(.34, vorn, eng ? { klein: .88, klein2: .7, klein3: .52 }[k.n] + .1 * r() : .35 + .6 * r()) : misch(.13, Math.max(.2, vorn * .92), hinten ? r() * .4 : .25 + .7 * r()); P.push({ x: x * B, y: st.wl + D * Math.min(t, vorn) }); x = eng && klein ? spur + (r() - .5) * .12 : klemm(x + (r() - .5) * (st.handy ? .5 : st.wald ? .56 : .36), st.handy ? .24 : st.wald ? .2 : .25, st.handy ? .76 : st.wald ? .8 : .74); }
  /* Lichtung: Jeder nutzt sie in ihrer ganzen Tiefe, vom Waldrand bis nach vorn. Meist geht es abwechselnd nach hinten und nach vorn */
  const frei = st.wald && IDX[bildname(id, "", new Date(Szene.jetzt()).getMonth()) + "-weg"]; if (frei) { let f = r(); for (const q of P) { const a = (st.lichtung.kante(q.x) - st.wl) / D + .05, b = Math.max(a + .1, Math.min((st.boden(q.x) - st.wl) / D - .06, st.held ? .42 : .72)); q.y = st.wl + D * misch(a, b, f); f = r() < .7 ? klemm(f > .5 ? r() * .45 : .55 + r() * .45) : r(); } }
  const tor = () => frei && r() < .5 ? B * (st.handy ? .36 + .28 * r() : .34 + .32 * r()) : null, herein = tor(), hinaus = tor();   // Mitte des Waldrands: Dort kommen sie zwischen den Bäumen hervor oder verschwinden
  if (!klein && st.teich && !frei) for (const q of P) q.y = Math.min(q.y, st.teich.y - st.teich.ry * 1.7);   // hinter dem Tümpel vorbei, nicht hindurch
  const zeiten = [], ende = DAUER - 60; let t = 40 + r() * 20; for (let i = 0; i < n; i++) { zeiten.push(t); t += (ende - 50) / n * (.75 + .5 * r()); } const f = (ende - 40) / t; /* Nur manchmal führt der Weg ans Wasser, dann einmal */
  const trink = r() < (id === "eichhoernchen" ? .3 : .5) && st.tuempel ? 1 + Math.floor(r() * (n - 2)) : -1; if (trink > 0) { const T = st.teich; P[trink] = { x: T.x + (P[trink].x > T.x ? 1 : -1) * T.rx * 1.3, y: T.y - T.ry * (.35 - .5 * r()) }; }
  if (frei) for (const q of P) if (q !== P[trink] && st.tuempel) { const T = st.teich, u = Math.hypot((q.x - T.x) / T.rx / 1.25, (q.y - T.y) / T.ry / 1.7); if (u < 1) q.y = T.y - T.ry * 1.75; }
  return { P, trink, zeiten: zeiten.map(z => z * Math.min(1, f)), ende, links, raus, herein, hinaus, saat: 1 + Math.floor(r() * 1e8) };
}
/* Dasselbe für Böschung, Wasser und Strand */
function ortsplan(r, id, k, wo, wer) {
  const ende = DAUER - 60, W = { wo, ende, trink: -1, P: [], tiefe: r(), links: r() < .5, r: wuerfel(1 + Math.floor(r() * 1e9)), mass: proCm }; if (wo === "wasser" || wo === "gasse") return Object.assign(W, { ab: r() * 6 });
  if (wo === "strand") return Object.assign(W, { platz: (st.handy ? .30 : .25) + r() * (st.handy ? .10 : .14), familie: wer.includes("k") });
  if (wo === "fels") return Object.assign(W, { ecke: k.n });
  const H = W.H = O.hang(st, r, id, k.n, !st.handy && kanaele().length > 2), n = Math.max(3, Math.round((5 + Math.floor(r() * 4)) * DAUER / 1200)), grund = x => ({ x, y: Math.min(st.hoch - 4, H.b(x) + H.tief + r() * H.mehr) }); W.links = W.raus = H.links;
  for (let i = 0; i < n; i++) W.P.push(grund(misch(H.lo, H.hi, r()))); if (ART[id].bau) W.bau = grund(misch(H.lo, H.hi, .3 + .3 * r())); let t = 30 + r() * 20; W.zeiten = W.P.map(() => { const q = t; t += (ende - 60) / n * (.75 + .5 * r()); return q; }).map(z => z * Math.min(1, (ende - 50) / t)); return W;
}
/* Bilder einer Haltung samt Zwischenbildern, vom Ausgang her */
const folge = (m, z) => { const L = []; for (let i = 1; m.I.f[z + "~" + i]; i++) L.push(z + "~" + i); return [m.I.v[z] || "ruhe", ...L, z]; };
function drehbuch(m, W, alle, mo) {
  if (W.schwimmt) return O.flussWasser(m, st, W);
  if (W.wo === "wasser" || W.wo === "gasse") return O.imWasser(m, st, W.ende, W); const H = W.H, tf = m.fluss ? () => m.fluss.cm * m.A.cm / laenge(m.A.cm) : H ? hangMass : tiefe;
  const { r, S, I, A, id } = m, D = st.hoch - st.wl, kind = m.wer === "k"; let t = 0, x, y, re, hal = "ruhe";
  const stueck = (d, z) => { S.push({ a: t, d, z }); t += d; };
  /* Rundum drehen: phi ist die Richtung in Grad (0 rechts, 90 zu uns, 180 links, -90 von uns weg), null heißt gewöhnliche Seitenansicht. Alle anderen Haltungen gibt es nur von der Seite */
  let phi = null; const norm = a => a - 360 * Math.round(a / 360), sicht = (p, R) => klemm(norm(R ? p : 180 - p), -90, 90), nr = p => Math.round(p / 10), jj = () => phi === null ? 10 : Math.round((sicht(phi, re) + 90) / 10), wurzel = () => jj() === 10 ? "ruhe" : "st" + jj(), schau = () => phi === null ? {} : { blick: -sicht(phi, re) };
  const wende = (soll, nach) => {
    const von = nr(phi ?? (re ? 10 : 170)); let bis = von + nr(norm(soll - von * 10)); if (Math.abs(bis - von) === 16 && nach === undefined && r() < .35) bis += bis > von ? -36 : 36; const n = Math.abs(bis - von), v = Math.sign(bis - von), X = x, Y = y;
    const dd = n * klemm(A.cm / 150, .5, 1.05) / 8.4; if (n) stueck(dd, u => { const f = klemm(u / dd) * n * .999, i = Math.floor(f), R = Math.cos((von + v * (i + .5)) * Math.PI / 18) > 0, b = i => { const j = Math.round((sicht((von + v * i) * 10, R) + 90) / 10), rand = i === 0 || i === n; return rand ? j === 10 ? "ruhe" : "st" + j : "tr" + j; }; return { x: X, y: Y, re: R, b: b(i), b2: b(i + 1), m: f - i, blick: -sicht((von + v * f) * 10, R) }; });
    const p = norm(bis * 10), c = Math.cos(p * Math.PI / 180); if (Math.abs(c) > .01) re = c > 0; phi = sicht(p, re) === 10 ? null : p;
  };
  const querab = () => { if (phi !== null) wende(re ? 10 : 170, true); };
  /* Haltung halten, alle paar Sekunden zuckt das Ohr oder wechselt das zweite Bild */
  const halte = d => { const X = x, Y = y, R = re, h = hal === "ruhe" ? wurzel() : hal, s = schau(); stueck(d, () => ({ x: X, y: Y, re: R, b: h, ...s })); };
  const reihe = (L, d) => { const s = schau(), X = x, Y = y, R = re, n = L.length - 1; stueck(d, u => { const f = klemm(u / d) * n, e = f, i = Math.min(n - 1, Math.floor(e)); return { x: X, y: Y, re: R, b: L[i], b2: L[i + 1], m: e - i, ...s }; }); };
  const zu = z => {
    if (z === hal || !I.f[z]) return;
    /* Steht das Tier schräg, frisst und sichert es auch schräg. Für alles andere dreht es sich erst zur Seite */
    if (phi !== null && z !== "ruhe") { if (!SCHRAEG[z] || I.v[z] !== "ruhe") { if (/2$|^ohren$/.test(z)) return; zu("ruhe"); querab(); } else if (hal.includes("@")) z = SCHRAEG[z] + "@" + hal.split("@")[1]; else { const j = jj(), k = STELLEN.reduce((a, b) => Math.abs(b - j) < Math.abs(a - j) ? b : a), g = k * 10 - 90; if (k !== j) wende(re ? g : 180 - g, true); if (k !== 10) z = SCHRAEG[z] + "@" + k; } if (z === hal || !I.f[z]) return; }
    const W = wurzel(), kette = q => { if (q === "ruhe") q = W; const l = [q]; while (q !== W) l.push(q = I.v[q] || "ruhe"); return l; }, a = kette(hal), b = kette(z), g = a.find(q => b.includes(q)); for (let q = a[0]; q !== g; q = I.v[q] || "ruhe") { const L = folge(m, q); reihe(L.reverse(), dauer(q, L)); } for (const q of b.slice(0, b.indexOf(g)).reverse()) { const L = folge(m, q); reihe(L, dauer(q, L)); } hal = z; };
  const TEMPI = { gucken: .075, liegen: .2, sitzen: .1, maus1: .09, maus2: .035, maus3: .045, maus4: .04, ohren: .06, aesen2: .16, wuehlen2: .13, schnueffeln2: .13, fressen2: .09, graben2: .07 }, dauer = (q, L) => (L.length - 1) * (TEMPI[q] || .11) * (A.cm > 120 ? 1.25 : A.cm < 50 ? .8 : 1);
  const dreh = nach => { if (I.weg) { zu("ruhe"); if (phi !== null || nach !== re) wende(nach ? 10 : 170); return; } if (nach === re) return; zu("ruhe"); const X = x, Y = y, R = re, L = ["ruhe"]; while (I.f["dreh" + L.length]) L.push("dreh" + L.length); const N = L.length - 1, d = klemm(A.cm / 150, .45, 1.15) * 1.25; stueck(d, u => { const f = klemm(u / d) * (2 * N + .98), i = Math.floor(f), vor = i <= N, q = vor ? i : 2 * N + 1 - i, n = vor ? Math.min(N, q + 1) : Math.max(0, q - 1); return { x: X, y: Y, re: vor ? R : !R, b: L[Math.min(N, q)], b2: vor && q === N ? null : L[n], m: f - i }; }); re = nach; };
  const gangart = weit => I.gang.sprung ? "sprung" : weit && I.gang.trab ? "trab" : "schritt";
  /* Gehen ohne Rutschen: Die Bilder folgen dem zurückgelegten Weg */
  const gehe = (zx, zy, g = gangart(false), tempo = 1, mal = 0) => {
    if (I.weg) return laufe(zx, zy, g, tempo); if (st.wald && !mal && id !== "eichhoernchen") { for (const p of SzWald.ecken(st, [x, y], [zx, zy], L0 * tf(y)) || []) gehe(...p, g, tempo, 1); return gehe(zx, zy, g, tempo, 1); } if (st.alpen && !mal) { for (const p of st.umweg([x, y], [zx, zy], L0 * tf(y)) || []) gehe(...p, g, tempo, 1); return gehe(zx, zy, g, tempo, 1); } const u = !st.wald && !st.alpen && mal < 3 && st.umTeich?.(x, y, zx, zy); if (u) { gehe(...u, g, tempo, mal + 1); return gehe(zx, zy, g, tempo, mal + 1); }
    const dx = zx - x, dy = zy - y; if (Math.hypot(dx, dy) < 5) return; if (Math.abs(dx) > 3) dreh(dx > 0); zu("ruhe"); const [n, cm] = I.gang[g], X = x, Y = y, R = re, um = cm * (proCm(m, y) + proCm(m, zy)) / 2, lang = Math.hypot(dx, dy * 1.6), z0 = I.gang[g][2] ?? TEMPO[g][id] ?? (typeof TEMPO[g] === "number" ? TEMPO[g] : .8), sek = z0 * (kind ? .72 : 1) / tempo, ab0 = H ? y - H.b(x) : 0, ab1 = H ? zy - H.b(zx) : 0, u0 = Math.max(1, Math.round(lang / um)), d = u0 * sek;
    stueck(d, u => { const q = klemm(u / d), p = q * u0, f = p % 1 * n, i = Math.floor(f), ein = Math.min(1, u / .18, (d - u) / .18); return { x: X + dx * q, y: H ? H.b(X + dx * q) + misch(ab0, ab1, q) : Y + dy * q, re: R, b: ein < .5 ? "ruhe" : g + i % n, b2: ein < .5 ? null : g + (i + 1) % n, m: f - i, geht: true, a: u }; }); x = zx; y = zy; };
  /* Im Wald: ein eigener, geschwungener Weg um Farne, Steine und Wasser herum (SzWald.pfad). Das Tier dreht sich im Laufen, wird nach hinten kleiner und kommt dort am Bildschirm langsamer voran,
     jeder Schritt bleibt gleich lang. In engen Bögen, beim Anlaufen und vor dem Stehenbleiben geht es langsamer, auf langen Wegen hält es zwischendurch an */
  let zug = 0;
  const laufe = (zx, zy, g, tempo) => {
    const T4 = SzWald.TIEF, dist = Math.hypot(zx - x, (zy - y) * T4); if (dist < 6) return; zu("ruhe"); const GR = Math.PI / 180, l = q => L0 * tf(q), lang = dist > l(y) * 3.5, saat = lang ? W.saat + ++zug * 7919 : 1 + Math.floor(r() * 1e8);
    /* Liegt das Ziel hinter ihm, dreht es sich zuerst ein Stück auf der Stelle, den Rest läuft es im Bogen */
    let p0 = phi ?? (re ? 10 : 170), { P, h } = SzWald.pfad(st, [x, y], [zx, zy], l, saat); const w0 = Math.atan2((P[Math.min(P.length - 1, 6)].y - y) * T4, P[Math.min(P.length - 1, 6)].x - x) / GR, da = norm(w0 - p0), bleibt = dist < l(y) * 2 ? 15 : 60; if (Math.abs(da) > bleibt + 25) { wende(norm(p0 + Math.sign(da) * (Math.abs(da) - bleibt)), true); p0 = phi ?? (re ? 10 : 170); }
    ({ P, h } = SzWald.pfad(st, [x, y], [zx, zy], l, saat, p0 * GR)); if (P.length < 3) return;   /* nur ein halber Schritt: stehen bleiben */
    /* Muss es gleich am Anfang um etwas herum, dreht es sich erst dorthin */
    { const e = P[Math.min(P.length - 1, 5)], w1 = Math.atan2((e.y - y) * T4, e.x - x) / GR; if (Math.abs(norm(w1 - p0)) > 28) { wende(w1, true); p0 = phi ?? (re ? 10 : 170); for (let i = 0; i < Math.min(5, P.length); i++) P[i].phi = (p0 + norm(P[i < 5 ? Math.min(5, P.length - 1) : i].phi / GR - p0) * i / 5) * GR; } }
    const art = I.gang.sprung ? "sprung" : "schritt", N = IDX[m.name + "-weg"].gang[art][0], um = I.gang[art][1] / Math.cos(12 * GR), sek = (TEMPO[art][id] ?? 1) * (kind ? .72 : 1) / tempo / (g === "trab" ? 1.3 : 1) / (.9 + .2 * r()), halb = art === "schritt" ? N / 2 : 0;
    const spiel = (von, bis) => {
      const n = bis - von, Z = new Float32Array(n + 1), F = new Float32Array(n + 1), anlauf = l(y) * .45 / h; for (let i = 1; i <= n; i++) { const a = P[von + i - 1], b = P[von + i], ds = Math.hypot(b.x - a.x, (b.y - a.y) * T4) / (um * proCm(m, (a.y + b.y) / 2)), eng = klemm(Math.abs(b.phi - a.phi) * l(b.y) / h * .42), v = Math.min(1, .45 + .55 * i / anlauf, .45 + .55 * (n - i) / anlauf) * (1 - .3 * eng); F[i] = F[i - 1] + ds; Z[i] = Z[i - 1] + ds * sek / v; }
      /* Zu jedem Laufbild die Richtung. Gespiegelt (nach links) ist der Schritt um einen halben Umlauf versetzt, sonst wechselten beim Umdrehen die Beine */
      const d = Z[n], K = []; let j = jj(), R = re; for (let k = 0, i = 0; k <= Math.ceil(F[n] * N) + 1; k++) { while (i < n && F[i + 1] * N < k + .5) i++; const p = norm(P[von + Math.min(n, i + (k ? 1 : 0))].phi / GR), c = Math.cos(p * GR); if (Math.abs(c) > .06) R = c > 0; const s = (sicht(p, R) + 90) / 10; if (Math.abs(s - j) > .62 || K.length && K.at(-1)[1] !== R) j = klemm(Math.round(s), 0, 18); K.push([art + "@" + j + "_" + (k + (R ? 0 : halb)) % N, R, j]); }
      const steht = j => j === 10 ? "ruhe" : "st" + j, uebergang = Math.min(.24, d / 3), E = P[bis], pe = norm(E.phi / GR), Re = Math.abs(Math.cos(pe * GR)) > .06 ? Math.cos(pe * GR) > 0 : R, je = klemm(Math.round((sicht(pe, Re) + 90) / 10), 0, 18);
      stueck(d, u => { let a = 0, b = n; while (a < b - 1) { const q = a + b >> 1; Z[q] <= u ? a = q : b = q; } const q = klemm((u - Z[a]) / (Z[a + 1] - Z[a] || 1)), A = P[von + a], B = P[von + a + 1], f = (F[a] + (F[a + 1] - F[a]) * q) * N, i = Math.floor(f), k = K[i], k2 = K[i + 1] || k, o = { x: misch(A.x, B.x, q), y: misch(A.y, B.y, q), geht: true, a: u, re: k[1], blick: -sicht(misch(A.phi, B.phi, q) / GR, k[1]) };
        if (u < uebergang && K[0][1] === k[1]) return { ...o, b: steht(K[0][2]), b2: k[0], m: u / uebergang }; if (d - u < uebergang && k[1] === Re) return { ...o, b: k[0], b2: steht(je), m: 1 - (d - u) / uebergang }; return { ...o, b: k[0], b2: k2[1] === k[1] ? k2[0] : null, m: f - i }; });
      x = E.x; y = E.y; re = Re; phi = je === 10 ? null : norm(Re ? je * 10 - 90 : 270 - je * 10);
    };
    const e = P.length - 1, halt = lang && r() < .5 && e > 40 ? Math.floor(e * (.3 + .4 * r())) : 0; if (!halt) return spiel(0, e);
    spiel(0, halt); w([3, () => { zu("wachsam"); zu("sichern"); halte(1.2 + r() * 3); }], [2, () => { for (const z of ["aesen", "wuehlen", "schnueffeln", "fressen"]) if (I.f[z]) { zu(z); break; } halte(2 + r() * 4); }], [2, () => halte(.8 + r() * 2)]); zu("ruhe"); spiel(halt, e);
  };
  const nah = (dx, dy = 0) => { if (H) { const zx = x + dx < H.lo || x + dx > H.hi ? klemm(x - dx, H.lo, H.hi) : x + dx; return st.alpen ? gehe(...st.platz(zx, H.b(zx) + y - H.b(x), L0 * tf(y), H.lo, H.hi)) : gehe(zx, H.b(zx) + y - H.b(x)); } const zx = klemm(x + dx, st.breit * .2, st.breit * .8); const zy = klemm(y + dy, I.weg ? st.lichtung.kante(zx) + D * .04 : st.wl + D * .1, st.boden(zx) - 8 * st.s); const T = trocken(zx, zy); st.wald ? gehe(...SzWald.frei(st, T, zy, L0 * tf(zy))) : st.alpen ? gehe(...st.platz(T, zy, L0 * tf(zy))) : gehe(T, zy); };
  const w = (...l) => { let s = l.reduce((a, q) => a + q[0], 0) * r(); for (const [g, f] of l) if ((s -= g) <= 0) return f(); };
  /* Was ein Tier an seinem Platz macht, bis zur Zeit e */
  const guck = () => { zu("gucken"); halte(1.2 + r() * 3); zu("ruhe"); }, schritte = s => { if (I.weg) { /* beim Fressen meist ein Stück weiter in dieselbe Richtung */ const l = laenge(A.cm) * tf(y) * (s + r() * s) * 1.8, w = ((phi ?? (re ? 10 : 170)) + (r() < .8 ? (r() - .5) * 130 : (r() - .5) * 360)) * Math.PI / 180; return nah(Math.cos(w) * l, Math.sin(w) * l / SzWald.TIEF); } nah((r() < .75 ? re ? 1 : -1 : re ? -1 : 1) * laenge(A.cm) * tf(y) * (s + r() * s)); };
  /* dicht an einem Felsen legt sich keins hin */ const engHier = () => !!st.alpen && st.belegt(x, y, L0 * tf(y));
  const TUN = {
    aesen: () => w([6, () => { zu("aesen"); for (let i = 0, n = 2 + r() * 5; i < n; i++) { halte(.8 + r() * 2.4); if (I.f.aesen2) { zu("aesen2"); halte(.5 + r() * 1.4); zu("aesen"); } } }], [2, () => { zu("wachsam"); halte(1.5 + r() * 4); zu("ruhe"); }], [1.6, guck], [1.2, () => { zu("ohren"); halte(.25); zu("ruhe"); halte(1 + r() * 2); }], [2.4, () => schritte(.45)], [id === "hirsch" && m.wer === "m" && (mo === 8 || mo === 9) ? 4 : 0, () => { zu("roehren"); for (let i = 0; i < 2; i++) { halte(1.4 + r()); zu("roehren2"); halte(.7 + r() * .6); zu("roehren"); } zu("ruhe"); }]),
    /* Steinböcke liegen lange und käuen wieder, zwischendurch äsen und sichern sie */
    steinbock: () => w([4, () => { zu("aesen"); halte(4 + r() * 9); zu("ruhe"); }], [engHier() ? 0 : kind ? .6 : 2.2, () => { zu("liegen"); halte(18 + r() * 40); zu("ruhe"); }], [2.4, () => { zu("wachsam"); halte(2 + r() * 6); zu("ruhe"); }], [1.4, guck], [kind ? 3.2 : 1.8, () => schritte(kind ? .9 : .5)]),
    wuehlen: () => w([7, () => { zu("wuehlen"); for (let i = 0, n = 3 + r() * 6; i < n; i++) { halte(.25 + r() * .9); zu("wuehlen2"); halte(.15 + r() * .5); zu("wuehlen"); } }], [1.4, () => { zu("sichern"); halte(1.5 + r() * 3); zu("ruhe"); }], [1.2, guck], [1, () => { zu("ohren"); halte(.25); zu("ruhe"); halte(.6 + r()); }], [2.6, () => schritte(.4)]),
    schnueffeln: () => w([6, () => { zu("schnueffeln"); for (let i = 0, n = 2 + r() * 5; i < n; i++) { halte(.4 + r() * 1.2); if (I.f.schnueffeln2) { zu("schnueffeln2"); halte(.2 + r() * .6); zu("schnueffeln"); } } }], [I.f.sichern ? 1.6 : 0, () => { zu("sichern"); halte(1.5 + r() * 3); zu("ruhe"); }], [1.2, guck], [id === "igel" ? .25 : 0, () => { zu("kugel"); halte(9 + r() * 12); zu("ruhe"); }], [4, () => schritte(.8)]),
    marder: () => w([4, () => { zu("schnueffeln"); halte(1 + r() * 3); zu("ruhe"); }], [2.4, () => { zu("sichern"); halte(2 + r() * 5); zu("ruhe"); }], [1.4, guck], [4, () => schritte(1.4)]),
    hase: () => w([6, () => { zu("fressen"); halte(4 + r() * 10); zu("ruhe"); }], [1.8, () => { zu("maennchen"); halte(2.5 + r() * 6); zu("ruhe"); }], [2, () => { zu("ohren"); halte(.5 + r()); zu("ruhe"); halte(2 + r() * 7); }], [1, guck], [2.2, () => schritte(.9)]),
    hoernchen: () => w([3.4, () => { zu("schnueffeln"); halte(.5 + r() * 1.4); if (r() < .5) { for (let i = 0; i < 5; i++) { zu("graben"); halte(.06); zu("graben2"); halte(.06); } zu("schnueffeln"); halte(.4); } }], [3, () => { zu("fressen"); for (let i = 0, n = 6 + r() * 14; i < n; i++) { halte(.18 + r() * .5); zu("fressen2"); halte(.12 + r() * .3); zu("fressen"); } zu("sitzen"); halte(1 + r() * 2); zu("ruhe"); }], [1.4, () => { zu("sitzen"); halte(1.5 + r() * 4); zu("ruhe"); }], [1, guck], [4, () => schritte(2.2)]),
    biber: () => w([5, () => { zu("sitzen"); halte(12 + r() * 30); zu("ruhe"); }], [2, () => { zu("schnuppern"); halte(2 + r() * 4); zu("ruhe"); }], [1.4, guck], [1.6, () => schritte(.5)], [2, () => halte(3 + r() * 6)]),
    otter: () => w([3, () => { zu("wachsam"); halte(2 + r() * 5); zu("ruhe"); }], [2.4, () => { zu("aufrecht"); halte(3 + r() * 6); zu("ruhe"); }], [2, guck], [3, () => schritte(1)], [1.5, () => halte(2 + r() * 5)], [I.f.putzen ? 2 : 0, () => { zu("putzen"); halte(3 + r() * 5); zu("ruhe"); }]),
    ufer: () => w([I.f.fressen ? 5 : 0, () => { zu("fressen"); halte(4 + r() * 9); zu("ruhe"); }], [I.f.schnuppern ? 4 : 0, () => { zu("schnuppern"); halte(.6 + r() * 1.6); zu("ruhe"); }], [I.f.maennchen ? 1.4 : 0, () => { zu("maennchen"); halte(1.5 + r() * 3.5); zu("ruhe"); }], [I.f.putzen ? 2 : 0, () => { zu("putzen"); halte(3 + r() * 5); zu("ruhe"); }], [1.4, guck], [3.4, () => schritte(1.2)]),
    hermelin: () => w([3, () => { zu("aufrecht"); halte(2 + r() * 5); zu("ruhe"); }], [2, guck], [1.5, () => halte(1 + r() * 3)], [5, () => schritte(2)]),
    murmel: () => w([4, () => { zu("fressen"); halte(5 + r() * 12); zu("ruhe"); }], [3, () => { zu("maennchen"); halte(5 + r() * 14); if (r() < .35) for (let i = 0; i < 3; i++) { zu("pfeifen"); halte(.35); zu("maennchen"); halte(.5 + r()); } zu("ruhe"); }], [1.6, () => { zu("kopfhoch"); halte(2 + r() * 4); zu("ruhe"); }], [1.4, guck], [2, () => schritte(.9)]),
    hamster: () => w([4, () => { zu("schnueffeln"); halte(1.5 + r() * 4); zu("ruhe"); }], [3, () => { zu("maennchen"); halte(3 + r() * 7); zu("ruhe"); }], [1.2, guck], [3, () => schritte(1.6)]),
    tasten: () => w([5, () => { zu("tasten"); halte(3 + r() * 8); zu("ruhe"); }], [1.6, () => { zu("aufrecht"); halte(2 + r() * 5); zu("ruhe"); }], [1.6, guck], [3, () => schritte(.8)]),
    schleichen: () => w([3, () => { zu("sitzen"); halte(10 + r() * 24); zu("ruhe"); }], [2, () => { zu("schleichen"); halte(3 + r() * 6); zu("ruhe"); }], [2, guck], [2.4, () => schritte(.9)]),
    wandern: () => w([2.4, () => { zu("wittern"); halte(2 + r() * 5); zu("ruhe"); }], [2, () => { zu("schnueffeln"); halte(2 + r() * 4); zu("ruhe"); }], [2, guck], [st.nacht > .5 ? 1 : 0, () => { zu("heulen"); halte(3 + r() * 3); zu("ruhe"); }], [3, () => schritte(1.2)]),
    jagen: () => w([kind ? 0 : 1.5, maus], [3, () => { zu("schnueffeln"); halte(1.5 + r() * 4); zu("ruhe"); }], [2, () => { zu("sitzen"); halte(5 + r() * 16); zu("ruhe"); }], [1.6, guck], [1.6, () => { zu("lauschen"); halte(1.5 + r() * 3); zu("ruhe"); }], [3, () => schritte(.9)]),
  };
  /* Mäusesprung: lauschen, ducken, im hohen Bogen, Nase im Gras */
  function maus() {
    querab(); const L = laenge(A.cm) * tf(y), weit = L * 1.15, hoch = L * .62, dir = re ? 1 : -1; if (x + dir * weit < st.breit * .22 || x + dir * weit > st.breit * .78 || Math.abs(trocken(x + dir * weit, y) - x - dir * weit) > 1 || st.alpen && [.35, .7, 1].some(q => st.belegt(x + dir * weit * q, y, L)) || st.wald && SzWald.hindernisse(st).some(h => SzWald.drin(h, x + dir * weit, y, L) < 1)) return guck(); zu("lauschen"); halte(2.5 + r() * 3); zu("maus1"); halte(.7 + r() * .8);
    const X = x, Y = y, R = re, L1 = [...folge(m, "maus2"), ...folge(m, "maus3").slice(1), ...folge(m, "maus4").slice(1)], n = L1.length - 1, d = .92; stueck(d, u => { const q = klemm(u / d), f = Math.min(n - .001, q * n), i = Math.floor(f), fl = klemm((q - .16) / .74); return { x: X + dir * weit * fl, y: Y, re: R, b: L1[i], b2: L1[i + 1], m: f - i, hoch: 4 * fl * (1 - fl) * hoch }; }); x += dir * weit; hal = "maus4"; halte(1.6 + r() * 2);
    { const X2 = x, z = "schnueffeln"; stueck(.3, u => ({ x: X2, y: Y, re: R, b: "maus4", b2: z, m: klemm(u / .3) })); hal = z; halte(1 + r() * 2); zu("ruhe"); }
  }
  /* Platz in der Gruppe: neben- und hintereinander, Jungtiere nah bei der Mutter */
  const L0 = laenge(A.cm), seite = m.i % 2 ? -1 : 1, rang = Math.ceil(m.i / 2), versatz = q => ({ dx: m.i ? seite * L0 * tf(q.y) * (kind ? .62 + .5 * (rang - 1) : 1.25 * rang) * (.9 + .25 * r()) : 0, dy: m.i ? (kind ? D * .05 * (m.i % 3 ? 1 : -.6) : -seite * D * (.05 + .05 * r())) : 0 }), ziel = q => { const v = versatz(q); if (H) { const X = klemm(q.x + v.dx, H.lo, H.hi), Y = H.b(X) + klemm(q.y - H.b(q.x) + klemm(v.dy, -5, 5), H.tief * .7, H.tief + H.mehr * 1.3); return st.alpen ? st.platz(X, Y, L0 * tf(Y), H.lo, H.hi) : [X, Y]; } const X = klemm(q.x + v.dx, st.breit * .19, st.breit * .81); let Y = klemm(q.y + v.dy, st.alpen ? st.kante(X) + D * .05 : I.weg ? st.lichtung.kante(X) + D * .035 : st.wl + D * .09, st.boden(X) - 9 * st.s); if (st.alpen) return st.platz(X, Y, L0 * tf(Y), st.breit * .13, st.breit * .87); return st.wald ? SzWald.frei(st, trocken(X, Y), Y, L0 * tf(Y)) : [trocken(X, Y), Y]; };
  /* niemand bleibt im Wasser oder auf dem Weg stehen, auf der Wiese bleiben kleine Tiere auf ihrer Seite */
  const trocken = (X, Y) => { if (H || st.alpen) return X; const b = st.weg(Y); if (!b) return X; const w = b.b * .5 + L0 * tf(Y) * .62; return A.klein && !st.wald ? Math.max(X, b.x + w) : Math.abs(X - b.x) < w ? b.x + (X < b.x ? -w : w) : X; };
  const rand = links => { const lr = m.fluss ? L0 * tf(y) * 1.1 : L0, aus = links ? -lr * 1.1 - m.i * lr * .6 : st.breit + lr * 1.1 + m.i * lr * .6; if (H) return [aus, H.b(aus) + H.tief]; const tr = st.lichtung?.kletterbaum; if (id === "eichhoernchen" && tr) return null; return [links ? -L0 * 1.3 - m.i * L0 * .6 : st.breit + L0 * 1.3 + m.i * L0 * .6, st.alpen ? O.randY(st, links, m.i, L0) : st.wl + D * (.10 + .05 * ((m.i * .37 + .2) % 1))]; };
  const tor = X => { const k = X + (m.i ? seite * rang * L0 * tf(st.wl) * .8 : 0), eng = X => SzWald.hindernisse(st).some(h => !h.teich && SzWald.drin(h, X, st.lichtung.kante(X), L0 * tf(st.wl) * .3) < 1), q = [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5].map(i => klemm(k + i * L0 * tf(st.wl) * .3, st.breit * .12, st.breit * .88)).find(X => !eng(X)) ?? k; return [q, st.lichtung.kante(q)]; };
  const baum = id === "eichhoernchen" && st.lichtung?.kletterbaum;
  /* Am Stamm: das Bild steht senkrecht, die Füße zum Holz. Oben verschwindet es in der Krone */
  const klettere = auf => { const [n, cm] = I.gang.klettern, k = proCm(m, baum.y), h = baum.oben, um = cm * k * 1.6, z = h / um, d = z * .30, X = baum.x, Y = baum.y; re = auf; stueck(d, u => { const q = klemm(u / d), p = auf ? q : 1 - q, f = q * z % 1 * n, i = Math.floor(f); return { x: X, y: Y - 6 * k - p * h, re: auf, b: "klettern" + i, b2: "klettern" + (i + 1) % n, m: f - i, rot: -Math.PI / 2, stamm: Y, krone: klemm((1 - p) / .10) }; }); x = X - 8 * k; y = Y + 1; re = false; hal = "ruhe"; };
  if (W.wo === "strand") return O.amStrand(m, st, W, { start: a => t = a, t: () => t, stueck, zu, halte, dreh, wahl: w, setze: (X, Y, R) => { x = X; y = Y; re = R; hal = "ruhe"; } });
  if (W.wo === "fels") return O.amFels(m, st, W, { start: a => t = a, t: () => t, stueck, zu, halte, dreh, wahl: w, gehe, ort: () => [x, y, re], setze: (X, Y, R) => { x = X; y = Y; re = R; hal = "ruhe"; } });
  /* Bau: erst schaut es nur heraus, am Ende verschwindet es wieder darin */
  const loch = W.bau && (() => { let X = klemm(W.bau.x + (m.i % 2 ? 1 : -1) * Math.ceil(m.i / 2) * L0 * 1.5 * tf(W.bau.y), H.lo, H.hi), g = L0 * tf(W.bau.y) * .5, Y = H.b(X) + W.bau.y - H.b(W.bau.x); if (st.alpen) [X, Y] = st.platz(X, Y, L0 * tf(Y) * 1.3, H.lo, H.hi); return m.bau = { x: X, y: Y, w: g, rot: Math.atan((H.b(X + g) - H.b(X - g)) / 2 / g) * .7 }; })(), steht = I.f.maennchen ? "maennchen" : "ruhe";
  const weg = d => stueck(d, () => ({ x: loch.x, y: loch.y, re, b: steht, weg: 1 })), schlupf = raus => { const X = x, Y = y; x = loch.x; y = loch.y; const h = I.f[steht][5] / I.q * proCm(m, loch.y), R = re, mitte = h * .52, L = raus ? [[1.1, h, mitte], [2 + r() * 4, mitte, mitte], [.8, mitte, 0]] : [[.9, 0, h]]; for (const [d, a, b] of L) stueck(d, u => ({ x: misch(X, loch.x, weich(0, 1, u / d)), y: misch(Y, loch.y, weich(0, 1, u / d)), re: R, b: steht, sink: misch(a, b, weich(0, 1, u / d)) })); };
  if (loch) { x = loch.x; y = loch.y; re = r() < .5; weg(3 + m.i * 7 + r() * 8); schlupf(true); hal = steht; halte(2 + r() * 4); zu("ruhe"); } else if (baum) { t = 6 + r() * 20; klettere(false); } else if (W.herein && I.weg) { [x, y] = tor(W.herein); re = r() < .5; phi = 90; t = m.i * 2.2 + r(); } else { [x, y] = rand(W.links); re = W.links; t = m.i * 1.3 + r(); }
  const durst = W.trink;
  /* Zwischen den Bäumen am hinteren Waldrand heraus und hinein: Im Schatten des Waldes ist das Tier noch nicht oder nicht mehr zu sehen */
  const imWald = (zx, zy) => { const n = S.length, Y0 = st.lichtung.kante(n ? zx : x), h = D * .035; gehe(zx, zy); for (const s of S.slice(n)) { const z = s.z; s.z = u => { const q = z(u); return { ...q, krone: klemm((q.y - Y0) / h) }; }; } };
  /* Trinken: ans Ufer, Schnauze ans Wasser, zwischendurch sichern */
  const saufe = () => { const T = st.teich, z = { reh: "aesen", hirsch: "aesen", wildschwein: "wuehlen", hase: "fressen", waschbaer: "tasten" }[id] || "schnueffeln", f = I.f[z]; if (!f) return;
    /* Die nächste Stelle am linken oder rechten Ufer, an der es nicht in Farn oder Steinen steht */
    const wunsch = klemm(W.P[durst].y + T.ry * .4 * (m.i % 2 ? m.i : -m.i), T.y - T.ry * .62, T.y + T.ry * .5); let best = null; for (const v of [-1, 1]) for (let q = -.62; q < .52; q += .08) { const y0 = T.y + T.ry * q, b = st.tuempel(y0); if (!b) continue; const vor = (f[2] - f[4]) / I.q * proCm(m, y0), X = b.x + v * (b.b * .5 + vor * .86), eng = st.wald && SzWald.hindernisse(st).some(h => !h.teich && SzWald.drin(h, X, y0, L0 * tf(y0)) < 1), n = Math.abs(X - x) + Math.abs(y0 - wunsch) * 3 + (eng ? 1e4 : 0); if (!best || n < best.n) best = { n, v, y0, X, S0: b.x + v * (b.b * .5 - vor * .10) }; } if (!best) return; const { v, y0, X, S0 } = best;
    gehe(X, y0); dreh(v < 0); for (let i = 0, n = 2 + Math.floor(r() * 2); i < n; i++) { zu(z); const d = 5 + r() * 7, a = t; halte(d); const q = S.at(-1), alt = q.z; q.z = u => ({ ...alt(u), trinkt: { x: S0, y: y0, u } }); zu("ruhe"); if (I.f.wachsam && r() < .5) { zu("wachsam"); halte(1.5 + r() * 2.5); zu("ruhe"); } else guck(); } };
  /* Am Fluss vom anderen Ufer aus: Schnauze über den Rand des Wassers */
  const trinke = () => { const z = I.f.aesen ? "aesen" : "schnueffeln", f = I.f[z]; if (!f) return; const vor = (f[2] - f[4]) / I.q * proCm(m, y), X = W.rand - vor * .86 - m.i * vor * .5, X0 = X + vor * .95; gehe(X, H.b(X)); dreh(true); for (let i = 0, n = 2 + Math.floor(r() * 3); i < n; i++) { zu(z); const a = S.length; halte(5 + r() * 8); const q = S[a], alt = q.z, y0 = H.b(X0) + 1; q.z = u => ({ ...alt(u), trinkt: { x: X0, y: y0, u } }); zu("ruhe"); if (I.f.wachsam && r() < .6) { zu("wachsam"); halte(1.5 + r() * 3); zu("ruhe"); } else guck(); } };
  /* erst hinter der Gruppe bis ins Freie, dann zum Platz */
  if (W.herein && I.weg && !baum) imWald(x + (r() - .5) * 60, y + D * (.05 + .05 * r())); else if (!baum && !H && !I.weg) gehe(...(st.alpen ? st.platz(st.breit * (W.links ? .20 : .80), y, L0 * tf(y)) : [st.breit * (W.links ? .20 : .80), y]), gangart(!m.i && r() < .3));
  for (let i = 0; i < W.P.length; i++) {
    const [zx, zy] = ziel(W.P[i]), los = W.zeiten[i] + m.i * (.6 + r() * 1.6); if (i) while (t < los) TUN[A.tun](); zu("ruhe"); gehe(zx, zy, gangart(Math.abs(zx - x) > st.breit * .3)); if (phi !== null && r() < .5) halte(.8 + r() * 3); if (m.i && r() < .5) dreh(r() < .5);
    if (i === durst) m.fluss ? trinke() : saufe();
    /* lange Ruhe: hinlegen */
    const bis = i + 1 < W.P.length ? W.zeiten[i + 1] : W.ende; if (I.f.liegen && bis - t > 70 && !engHier() && r() < (kind ? .4 : .22)) { zu("liegen"); halte(Math.min(bis - t - 12, 45 + r() * 60)); zu("ruhe"); }
  }
  while (t < W.ende + m.i * 1.1) TUN[A.tun](); zu("ruhe");
  if (loch) { gehe(loch.x, loch.y); zu(steht); halte(1 + r() * 3); schlupf(false); weg(8); } else if (H) { const [X, Y] = rand(W.raus); gehe(X, Y); }
  else if (baum) { gehe(baum.x - 8 * proCm(m, baum.y), baum.y + 1); dreh(true); klettere(true); } else if (W.hinaus && I.weg) { imWald(...tor(W.hinaus)); } else { const Y = st.alpen ? O.randY(st, W.raus, m.i, L0) : st.wl + D * (.10 + .05 * ((m.i * .37 + .2) % 1)); if (!I.weg) gehe(...(st.alpen ? st.platz(st.breit * (W.raus ? .21 : .79), Y, L0 * tf(Y)) : [st.breit * (W.raus ? .21 : .79), Y]), gangart(r() < .4)); gehe(rand(W.raus)[0], Y, gangart(true)); }
}

/* ---------- Zeichnen ---------- */
/* Ein Bild im Licht der Landschaft, auf einer kleinen Leinwand gemischt */
function bildchen(m, z, k, d) {
  const b = m.blatt, F = m.I.f, fein = f => f && f[6] ? [f[0], f[1], f[2] * f[6], f[3] * f[6], f[4] * f[6], f[5] * f[6], 1, f[2], f[3]] : f, f = fein(F[z.b] || F.ruhe), g = fein(z.b2 && z.m > .02 && F[z.b2]), l = Math.max(f[4], g ? g[4] : 0) + 2, o = Math.max(f[5], g ? g[5] : 0) + 2, B = l + Math.max(f[2] - f[4], g ? g[2] - g[4] : 0) + 2, H = o + Math.max(f[3] - f[5], g ? g[3] - g[5] : 0) + 2, q = k * d, w = Math.ceil(B * q), h = Math.ceil(H * q);
  const key = [z.b, z.b2, g ? Math.round(z.m * 12) : 0, w, h, bauen.licht].join(); if (m.key === key) return m.klein; m.key = key; const c = m.leinwand ||= leinwand(1, 1); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const x = c.getContext("2d", st.schilf ? { willReadFrequently: true } : undefined); x.globalCompositeOperation = "copy"; x.imageSmoothingQuality = "high"; const male = (f, a) => { x.globalAlpha = a; const Z = st.schilf && window.SzSchilf ? SzSchilf.zelle(b.img, f) : null; if (Z) x.drawImage(Z, 0, 0, f[2], f[3], (l - f[4]) * q, (o - f[5]) * q, f[2] * q, f[3] * q); else if (st.schilf && window.SzSchilf) m.key = ""; else x.drawImage(f[6] ? m.blatt2.img : b.img, f[0], f[1], f[7] || f[2], f[8] || f[3], (l - f[4]) * q, (o - f[5]) * q, f[2] * q, f[3] * q); };
  if (g) { const a = Math.round(z.m * 12) / 12; male(f, a < .5 ? 1 : 2 - 2 * a); x.globalCompositeOperation = a < .5 ? "source-over" : "destination-over"; male(g, a < .5 ? 2 * a : 1); } else male(f, 1);
  x.globalAlpha = 1; x.globalCompositeOperation = "source-atop"; const li = (st.tl || st.h.licht), mi = (li[0] + li[1] + li[2]) / 3; if (mi < .98 && !st.schilf) { x.globalCompositeOperation = "multiply"; const v = m.tmp ||= leinwand(1, 1); v.width = w; v.height = h; const y = v.getContext("2d"); y.drawImage(c, 0, 0); x.globalCompositeOperation = "source-over"; for (let i = 0; i < 3; i++) x.drawImage(c, 0, 0); x.globalCompositeOperation = "multiply"; x.fillStyle = `rgb(${li.map(q => Math.round(255 * Math.min(1, q * .94 + .05)))})`; x.fillRect(0, 0, w, h); x.globalCompositeOperation = "destination-in"; x.drawImage(v, 0, 0); }
  return m.klein = { c, l: l * k, o: o * k, b: w / d, h: h / d };
}
const AUFRECHT = /^(maennchen|pfeifen|aufrecht|sitzen|sichern)/;
/* So schräg steht ein Tier auf der Böschung. Aufgerichtet bleibt es fast senkrecht */
const boeschung = (m, x, lang) => { if (!m.hang) return 0; const d = Math.max(4, lang * .4); return Math.atan((m.hang.b(x + d) - m.hang.b(x - d)) / 2 / d); };
function schraege(m, z, lang) { if (!m.hang) return z.neig || 0; const n = boeschung(m, z.x, lang), f = b => { if (!AUFRECHT.test(b || "")) return .8; const [q, i] = b.split("~"); let k = 1; if (i) { let l = 1; while (m.I.f[q + "~" + (l + 1)]) l++; k = i / (l + 1); } return .8 - .7 * k; }; return n * (z.b2 ? misch(f(z.b), f(z.b2), z.m) : f(z.b)); }
/* Im Schilf steht das Tier zwischen den Halmen: eigene kleine Leinwand, siehe setzeTiere und tierblatt in szene-schilf.js */
let raumbild = []; const kleinbild = new WeakMap();
function raumtier(m, z, p, lang, sink, neig) {
  const r = Math.hypot(Math.max(p.l, p.b - p.l), Math.max(p.o, p.h - p.o)) + 3, k = SzSchilf.tierblatt(kleinbild.get(m), Math.ceil(2 * r * Math.min(2, devicePixelRatio || 1))), n = k.width, x = k.x; kleinbild.set(m, k);
  x.setTransform(n / 2 / r, 0, 0, n / 2 / r, n / 2, n / 2); if (neig) x.rotate(neig); x.scale(z.re ? 1 : -1, 1); x.drawImage(p.c, -p.l, -p.o, p.b, p.h); const e = SzSchilf.tiefeAn(z.y);
  if (z.ring != null && z.ring > .3 && !(m.ringt > m.u - 1.2 && m.ringt <= m.u)) { m.ringt = m.u; const g = SzGrund.schilf.P; SzSchilf.ring((z.x - g.xc) * e / g.f, e, .9); }
  raumbild.push({ m, c: k, x: z.x, y: z.y, r, z: e, sink, zug: (z.re ? 1 : -1) * (z.fahrt || 0) * .8, richt: z.richt, lang: m.A.cm / 100 });
}
function male(c, m, z) {
  if (z.scheibe) return anScheibe(c, m, z);
  if (m.bau) O.bau(c, st, m.bau, klemm(m.u / 4) * klemm((m.S.at(-1).a + m.S.at(-1).d - m.u) / 4)); if (z.weg) return;
  m.blatt = blatt(m.name); if (m.I.weg) m.blatt2 = blatt(m.name + "-weg"); if (!m.blatt.da || m.blatt2 && !m.blatt2.da) return; const cm = proCm(m, z.stamm ?? z.y, z), k = cm / m.I.q, d = Math.min(2, devicePixelRatio || 1), p = bildchen(m, z, k, d), ein = klemm((performance.now() - Math.max(m.blatt.da, m.blatt2?.da || 0)) / 700), s = z.mass || (m.hang ? hangMass : tiefe)(z.y), wi = st.jahr === "winter", X = z.x, Y = z.y - (z.hoch || 0), lang = m.I.w * cm;
  const neig = schraege(m, z, lang), sink = m.fluss && m.hang ? O.watet(st, m, z.x) : z.sink || 0, bild = c => { c.save(); c.translate(X, Y); if (z.rot || neig) c.rotate(z.rot || neig); c.translate(0, sink); c.scale(z.re ? 1 : -1, 1); c.drawImage(p.c, -p.l, -p.o, p.b, p.h); c.restore(); };
  if (st.schilf && z.nass && window.SzSchilf?.raum?.()) { if (p.o - sink > .5) raumtier(m, z, p, lang, sink, neig); }
  else if (z.nass) { if (p.o - sink > .5) O.wasser(c, st, z, lang, p.o - sink, ein, bild); else if (z.ring == null) return; }
  else { c.save(); if (sink) { c.beginPath(); c.rect(X - lang * 2, Y - lang * 4, lang * 4, lang * 4 + 1); c.clip(); }
  if (!z.rot && !sink) { c.globalAlpha = ein * (z.hoch ? .16 : .30) * (1 - st.dunkelheit * .5); c.save(); c.translate(X, z.y + .5); c.rotate(boeschung(m, z.x, lang)); const sm = Math.cos((z.blick || 0) * Math.PI / 180); c.translate(lang * .06 * sm, 0); c.scale(.45 + .55 * sm, .16 + .06 * (1 - sm)); const G = c.createRadialGradient(0, 0, 0, 0, 0, lang * .62); G.addColorStop(0, wi ? "rgba(52,72,108,1)" : "rgba(16,28,18,1)"); G.addColorStop(.6, wi ? "rgba(52,72,108,.5)" : "rgba(16,28,18,.5)"); G.addColorStop(1, "rgba(16,28,18,0)"); c.fillStyle = G; c.fillRect(-lang, -lang, lang * 2, lang * 2); c.restore(); }
  c.globalAlpha = ein * (z.krone ?? 1); bild(c); c.restore(); }
  const h = z.rot ? { x0: X - p.o, x1: X + 4, y0: Y - p.b * .6, y1: Y + p.b * .6 } : { x0: X - (z.re ? p.l : p.b - p.l), y0: Y - p.o + sink, y1: sink ? Y + 1 : Y - p.o + p.h }; h.x1 ??= h.x0 + p.b;
  const nahe = st.tuempel?.(z.y), nass = nahe && !z.rot && Math.abs(z.x - nahe.x) < nahe.b * .5 + lang * .3; if (z.trinkt) kreise(c, z.trinkt.x, z.trinkt.y, z.trinkt.u, s * (.5 + m.A.cm / 160)); else if (nass && z.geht) kreise(c, klemm(z.x, nahe.x - nahe.b * .4, nahe.x + nahe.b * .4), z.y, z.a || 0, s * .8);
  if (!z.rot && !z.hoch && !nass && !sink && !z.oben && !/wasser|gasse|strand/.test(m.wo) && !m.fluss) halme(c, m, z, lang, s, ein); if (m.fluss) { const e = 4 + Math.abs(neig) * lang; if (sink > 1 && !z.nass) kreise(c, X, Y + .5, zuletzt / 2600, lang * .018); SzFlussOrte.davor(c, st, m.fluss.flach ? 3.6 : z.Y ?? m.fluss.Y /* der tote Ast bleibt hinter dem Waschbären, sonst schneidet er ihm den Kopf ab */, h.x0 - e, h.y0 - e, h.x1 + e, h.y1 + e); } else { c.save(); if (st.wald) c.globalCompositeOperation = "destination-out"; verdecken(c, h, z.stamm ?? z.y, z.stamm, m.hang, z.oben); c.restore(); }   // im Wald: wegnehmen statt übermalen, siehe SzWald.hinter
  if (h.x1 > 4 && h.x0 < st.breit - 4) sicht.push({ m, z, k, id: m.id, f: /^[dz]$/.test(m.wer) ? "" : m.wer, ...h, bild: F0(m, z) });
}
/* Am Fluss vorn an der Scheibe: unter der Wasserlinie grünlich und gedämpft, darüber wie immer */
function anScheibe(c, m, z) {
  m.blatt = blatt(m.name); if (!m.blatt.da) return; const cm = m.fluss.cm, k = cm / m.I.q, d = Math.min(2, devicePixelRatio || 1), p = bildchen(m, z, k, d), a = klemm((performance.now() - m.blatt.da) / 700) * (z.da ?? 1), wl = m.fluss.wl, lang = m.I.w * cm; if (a <= 0) return;
  if (m.trueb?.von !== m.key) { const t = m.trueb ||= leinwand(1, 1), x = t.getContext("2d"), li = (st.tl || st.h.licht); t.width = p.c.width; t.height = p.c.height; t.von = m.key; x.drawImage(p.c, 0, 0); x.globalCompositeOperation = "source-atop"; x.fillStyle = `rgba(${[74, 104, 84].map((v, i) => Math.round(v * li[i]))},.28)`; x.fillRect(0, 0, t.width, t.height); }
  const lege = (b, y0, h) => { c.save(); c.beginPath(); c.rect(z.x - lang * 2, y0, lang * 4, h); c.clip(); c.translate(z.x, z.y); if (z.neig) c.rotate(z.neig); c.scale(z.re ? 1 : -1, 1); c.drawImage(b, -p.l, -p.o, p.b, p.h); c.restore(); }; c.save(); c.globalAlpha = a; lege(m.trueb, wl, st.hoch); lege(p.c, 0, wl); c.restore(); O.blasen(c, st, m, z, lang, a);
  const h = { x0: z.x - (z.re ? p.l : p.b - p.l), y0: z.y - p.o, y1: z.y - p.o + p.h }; h.x1 = h.x0 + p.b; if (a > .4 && h.x1 > 4 && h.x0 < st.breit - 4) sicht.push({ m, z, k, id: m.id, f: m.wer, ...h, bild: F0(m, z) });
}
const F0 = (m, z) => m.I.f[z.b] || m.I.f.ruhe;
/* Kreise auf dem Wasser */
function kreise(c, x, y, u, g) { c.save(); c.strokeStyle = `rgb(${(st.tl || st.h.licht).map(v => Math.round(235 * Math.min(1, v * .9 + .12)))})`; for (let i = 0; i < 3; i++) { const q = (u / 1.5 + i / 3) % 1; c.globalAlpha = .5 * (1 - q) * klemm(u * 2); c.lineWidth = 1.1 * (1 - q * .5); c.beginPath(); c.ellipse(x, y, (2 + 13 * q) * g, (.7 + 4.2 * q) * g, 0, 0, 7); c.stroke(); } c.restore(); }
/* Halme vor den Füßen, damit das Tier im Gras steht. Beim Gehen fest am Boden */
function halme(c, m, z, lang, s, ein) {
  /* Auf der verschneiten Matte ragt kein Halm heraus: nur eine flache Mulde mit weichem Rand um die Füße. Helle Halme sähen vor dem dunklen Bauch aus wie Zacken */
  if (st.alpen && st.jahr === "winter") { const L = (st.tl || st.h.licht).map(v => Math.round(Math.min(255, 236 * (v * .88 + .1)))), b = lang * .5, G = c.createLinearGradient(0, z.y - 1.4 * s, 0, z.y + 3 * s); G.addColorStop(0, `rgba(${L},0)`); G.addColorStop(.5, `rgba(${L},.9)`); G.addColorStop(1, `rgba(${L},0)`); c.save(); c.globalAlpha = ein; c.fillStyle = G; c.beginPath(); c.ellipse(z.x, z.y + .8 * s, b, 2.2 * s, Math.atan(Math.tan(boeschung(m, z.x, lang))), 0, 7); c.fill(); c.restore(); return; }
  const wi = st.jahr === "winter", li = (st.tl || st.h.licht), F = (wi ? [232, 239, 248] : st.alpen ? { fruehling: [146, 142, 88], sommer: [132, 146, 82], herbst: [172, 142, 82] }[st.jahr] : st.meer ? [168, 166, 116] : st.jahr === "herbst" ? [150, 140, 82] : [116, 144, 82]).map((v, i) => v * (li[i] * .88 + .08)), n = 5.5 * s, a = Math.floor((z.x - lang * .55) / n), e = Math.ceil((z.x + lang * .55) / n), nei = Math.tan(boeschung(m, z.x, lang)); c.save(); c.lineCap = "round"; for (let i = a; i <= e; i++) { const r = wurf(i, Math.round(z.y / 9)), x = (i + r()) * n, u = Math.abs(x - z.x) / (lang * .55), h = (2 + r() ** 2 * 7) * s * (wi ? .45 : 1), g = .8 + r() * .4, y = z.y + (x - z.x) * nei; if (r() < .25) continue; c.globalAlpha = ein * klemm(3 - 3 * u) * .95; c.strokeStyle = `rgb(${F.map(v => Math.round(v * g))})`; c.lineWidth = .7 + s * .6; c.beginPath(); c.moveTo(x, y + 2.2 * s); c.quadraticCurveTo(x, y - h * .4, x + (r() - .5) * h * .8, y - h); c.stroke(); } c.restore();
}
/* Baumgruppen, Hang und Pflanzen, die näher sind, liegen über dem Tier */
function verdecken(c, h, y, stamm, hang, oben) {
  const x = Math.max(0, Math.floor(h.x0 - 3)), w = Math.min(st.breit, Math.ceil(h.x1 + 3)) - x, o = Math.max(0, Math.floor(h.y0 - 3)), u = Math.min(st.hoch, Math.ceil(h.y1 + 8)); if (w <= 0 || u <= o) return;
  const lege = (e, H) => { const q = e.c.width / st.breit, a = Math.max(o, e.y), b = Math.min(u, e.y + H); if (b > a) c.drawImage(e.c, x * q, (a - e.y) * q, w * q, (b - a) * q, x, a, w, b - a); };
  if (stamm) { /* am Stamm: nur unten hinter Busch und Gras, oben verschwindet es in der Krone */ const t = Math.max(o, y - 46 * st.s), q = st.schichten?.[0]; if (q && u > t) { const k = q.c.width / st.breit; c.drawImage(q.c, x * k, (t - q.y) * k, w * k, (u - t) * k, x, t, w, u - t); } return; }
  if (!oben && st.alpen) st.davor(c, x, o, w, u, y); else if (!oben) for (const e of st.schichten || []) if (e.fuss > y && !(st.wald && window.SzWald?.vorTier(c, st, e, x, o, w, u, y))) lege(e, e.h); if (st.vorn && !hang && !st.alpen) lege(st.vorn, st.hoch - st.vorn.y); const p = document.querySelector("#szHimmel .sz-pf"); if (!p?.width) return;
  /* nur Pflanzen, deren Fuß näher ist als der des Tiers */
  if (performance.now() - pflanzen.t > 4000) pflanzen = { t: performance.now(), l: window.SzPflanzen?.liste?.() || [] }; const q = p.width / st.breit;
  for (const b of pflanzen.l) { const r = Math.max(12, b.h * .8), a = Math.max(x, b.x - r), e = Math.min(x + w, b.x + r), v = Math.max(o, b.y - b.h * 1.3), z = Math.min(u, b.y + 5); if ((b.y > y || !hang && !st.alpen && st.vorn && b.y > st.boden(b.x) - 1) && e > a && z > v) c.drawImage(p, a * q, v * q, (e - a) * q, (z - v) * q, a, v, e - a, z - v); }
}

/* ---------- Einhängen ---------- */
const an = () => !!(st?.jahr && (st.wald ? st.lichtung : O.GAESTE[st.ort]) && Szene.E.tiere !== false);
function bauen(s) { st = s; if (!an()) return; index(); const k = [s.breit, s.hoch, s.wl, s.ort, s.jahr].join(); if (k !== schluessel) { schluessel = k; auftritte.clear(); } bauen.licht = (s.tl || s.h.licht).map(v => v.toFixed(2)).join(); }
function uhr(t, B) { const j = Szene.jetzt().getTime(); if (j !== basis) { basis = j; stand = t; } const z = j + (t - stand); return B ? z : Math.floor(z / 60000) * 60000 + 30000; }
const abschnitt = (m, u) => { const S = m.S; if (!S.length || u < S[0].a) return null; let a = 0, b = S.length - 1; while (a < b) { const q = a + b + 1 >> 1; S[q].a <= u ? a = q : b = q - 1; } const s = S[a]; return u > s.a + s.d + .05 ? null : s.z(u - s.a); };
const lage = (m, u) => { const z = abschnitt(m, u); return z?.tide ? { ...z, y: Math.max(z.y + (st.kueste.strand(z.x) - st.kueste.hochwasser(z.x)) * z.tide, st.wl + (st.hoch - st.wl) * .1) } : z; };
const kanaele = () => { einteilen(); return KANAL.filter(k => !(st.handy && k.handy > stufe) && !(k.stufe > stufe) && !(k.ab && !st.handy && st.breit < k.ab && !(stufe >= k.abStufe)) && (st.wald || k.n !== "klein3" && !(st.meer && k.n === "klein2"))); };
function jetztDa() { const l = []; for (const k of kanaele()) { const n = Math.floor((T / 1000 - versatz(k)) / DAUER); for (const x of [n - 1, n]) { if (x < n && !auftritte.has(k.n + ":" + x)) continue; const b = auftritt(k, x), u = (T - b.ms) / 1000; for (const m of b.M) { const z = lage(m, u); if (z) { m.u = u; l.push([m, z]); } } } } return l; }
function bild(c, dt, t, s, B) {
  sicht = []; st = s; if (!an() || !IDX) return; T = uhr(t, B); zuletzt = performance.now(); const l = jetztDa().sort((a, b) => (a[1].stamm ?? a[1].y) - (b[1].stamm ?? b[1].y)); raumbild = []; for (const [m, z] of l) st.wald ? SzWald.hinter(c, x => { male(x, m, z); const s = sicht.at(-1); return s?.m === m && !m.bau ? s : null; }) : male(c, m, z); if (st.schilf) window.SzSchilf?.setzeTiere?.(raumbild, "tiere");
  for (const [n] of blaetter) if (blaetter.size > 10 && !l.some(([m]) => m.name === n || m.I.weg && m.name + "-weg" === n)) { blaetter.delete(n); break; }
}
/* So viele Tiere sind im Fenster um ms da, damit es mit den Vögeln nicht zu voll wird */
const anzahl = ms => { if (!an() || !IDX) return 0; const z = ms => { let s = 0; for (const k of kanaele()) s += Math.min(2, auftritt(k, Math.floor((ms / 1000 - versatz(k)) / DAUER)).M.length); return s; }; return Math.max(z(ms), z(ms + DAUER * 1000 - 10000)); };
/* erst wenn das feststeht, dürfen die Vögel geplant werden (oder die Säugetiere fehlen ganz) */
const bereit = () => !an() || !!IDX || fehlt;
/* Alle Bilder da, die gerade gebraucht werden? (szene.js blendet erst dann ein) */
const geladen = () => !an() || fehlt || !!IDX && zuletzt > 0 && [...blaetter.values()].every(b => b.da);

/* ---------- Sammlung ---------- */
function treffer(x, y, r = 8) {
  if (!an() || performance.now() - zuletzt > 1500 && Szene.bewegt()) return null; const w = st.held ? scrollY : 0; let best = null;
  for (let i = sicht.length - 1; i >= 0; i--) { const s = sicht[i], ein = Math.min(5, (s.x1 - s.x0) * .1), d = Math.hypot(Math.max(s.x0 + ein - x, 0, x - s.x1 + ein), Math.max(s.y0 + ein - (y + w), 0, y + w - s.y1)); if (d <= r && (!best || d < best.d)) best = { id: s.id, f: s.f || undefined, x: (s.x0 + s.x1) / 2, y: s.y0 - w, u: s.y1 - w, d, vorn: false, bf: s.bild[6] ? [...s.bild.slice(0, 6), 1 / s.bild[6]] : s.bild, k: s.k * (s.bild[6] || 1), bild: (s.bild[6] ? s.m.blatt2 : s.m.blatt).img, haltung: s.z.gier != null ? "schwimmen" : /^(sitzen|liegen|gucken|lauschen|maennchen|aufrecht|schwimmen|schauen|atmen)$/.test(s.z.b) ? s.z.b : "ruhe", ganz: s.m.I.f[s.z.gier != null ? "rund" + (s.m.I.gang.rund[0] - 1) / 2 : /^(sitzen|liegen|maennchen|aufrecht|schwimmen|schauen)$/.test(s.z.b) ? s.z.b : "ruhe"], z: { x: s.z.x, y: s.z.y, re: s.z.re, rot: s.z.rot || 0, nass: s.z.nass, sink: s.z.nass ? s.z.sink : 0, ...(s.z.gier != null ? { blick: -s.z.gier } : s.z.blick != null ? { blick: s.z.blick } : {}) }, tiefe: klemm((s.z.y - st.wl) / (st.hoch - st.wl)), untergrund: s.z.rot ? "stamm" : "wiese", m: { b: { n: "tier/" + s.m.name.replace(/-rund$/, ""), q: s.m.I.q, L: s.m.I.w }, nur: s.z.rot ? "k" : "", salz: s.m.hang } }; }
  return letzter = best;
}
const portraet = (ziel, id, f) => Sammlung.bild(ziel, PFAD, (st?.fluss && /^(otter|biber|waschbaer)$/.test(id) ? () => id : bildname)(id, f || (id === "reh" || id === "hirsch" || id === "wildschwein" ? "m" : ""), Szene.jetzt().getMonth()));
window.Sammlung?.quelle?.("tier", { ART, treffer, portraet });
/* Vor wem die Vögel am Boden auffliegen: Fuchs, Marder und die Großen im Gehen. Von und bis in ms, siehe SzVoegel.stoerer */
function stoert(von, bis) {
  if (!an() || !IDX) return []; const L = []; for (const k of kanaele()) { const n = Math.floor((von / 1000 - versatz(k)) / DAUER); for (const x of [n - 1, n]) { const b = auftritt(k, x), m = b.M[0]; if (!m || !/feld|fels/.test(m.wo) || m.A.cm < 45 || m.id === "hase") continue; for (let t = von; t < bis; t += 1500) { const z = lage(m, (t - b.ms) / 1000); if (z?.geht && z.x > 0 && z.x < st.breit) { L.push({ t, x: z.x, y: z.y, r: 190 * tiefe(z.y) }); break; } } } }
  return L;
}
/* Fluss: Plätze, an denen zwischen von und bis (ms) ein Säugetier ist */
function plaetze(von, bis) { const L = new Set(); if (an() && IDX) for (const k of kanaele()) for (let n = Math.floor((von / 1000 - versatz(k)) / DAUER); (n * DAUER + versatz(k)) * 1000 < bis; n++) for (const m of auftritt(k, n).M) L.add(m.wo); return L; }
/* Wo Schwimmer und Robben zwischen von und bis (ms) sind, alle TAKT ms: Map von t auf Bereiche { x0, x1, y0, y1 }. y meint den Fuß: Wer davor oder dahinter
   steht, stört nicht. Danach planen die Vögel ihre Plätze, deshalb rechnet es nur aus der Uhr, auch die Tide (von der Hochwasserlinie bis dahin, wo das Tier dann liegt) */
const TAKT = 5000, tideWeg = (t, x) => { const P = SzGrund.kueste.P; return st.kueste.linie(x, 0, P.c0 - (1 - SzKueste.flut(new Date(t))) * (st.held ? 3 : 3.9) * P.w) - st.kueste.hochwasser(x); };
function belegt(von, bis) {
  const L = new Map(); if (!an() || !IDX || st.trocken) return L;
  for (const k of kanaele()) for (let n = Math.floor((von / 1000 - versatz(k)) / DAUER) - 1; (n * DAUER + versatz(k)) * 1000 < bis; n++) { const b = auftritt(k, n); for (const m of b.M) if (m.wo === "wasser" || m.wo === "gasse" || m.wo === "strand") for (let t = Math.ceil(Math.max(von, b.ms) / TAKT) * TAKT; t < Math.min(bis, b.ms + 13e5); t += TAKT) { const z = abschnitt(m, (t - b.ms) / 1000); if (!z) continue; const w = m.I.w * proCm(m, z.y) * .5, h = (m.wo === "strand" ? 13 : 8) * st.s, v = z.tide ? tideWeg(t, z.x) * z.tide : 0, q = { x0: z.x - w, x1: z.x + w, y0: z.y + Math.min(0, v) - h, y1: z.y + Math.max(0, v) + h }; if (L.has(t)) L.get(t).push(q); else L.set(t, [q]); } }
  return L;
}
if (window.StartVorab?.mit("tiere")) index();   // beim Laden: Verzeichnis holen, während die Landschaft noch entsteht
return { ART, bauen, bild, stoert, belegt, weg: () => { st = null; sicht = []; }, anzahl, bereit, geladen, treffer, portraet, bildname, plaetze, auftritt: (k, n) => auftritt(KANAL.find(q => q.n === k), n), KANAL, kanaele, get DAUER() { return DAUER; }, lage, sicht: () => sicht, index: () => IDX, stand: () => jetztDa().map(([m, z]) => ({ id: m.id, name: m.name, ...z })) };
})();
