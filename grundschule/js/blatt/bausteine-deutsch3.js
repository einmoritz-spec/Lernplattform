/* Arbeitsblatt – weitere Deutsch-Formate: Wortarten, Zeitformen, wörtliche Rede, Wortfeld, Reime, Lesetraining, Geschichte ordnen, Dosendiktat */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, zufall: z, mischen, wahl, baustein, lineatur, LINEATUR } = AB;
const L = FARBE.loes;
const zeilen = t => String(t || "").split("\n").map(s => s.trim()).filter(Boolean);
const linArt = (d, c) => d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
const gT = (y, inner, x = 0) => `<g transform="translate(${r2(x)} ${r2(y)})">${inner}</g>`;
const gross = s => s.charAt(0).toUpperCase() + s.slice(1);
// Wortkärtchen nebeneinander, bei Bedarf umbrechen
function kaertchen(woerter, y0, c) {
  const o = { fam: c.fam, size: c.size * .95 }, ch = c.size * PT * 1.6; let xx = 0, yy = y0, svg = "";
  woerter.forEach(wd => { const w = txtBreite(wd, o) + 5; if (xx + w > c.w) { xx = 0; yy += ch + 2.5; } svg += S.rect(xx, yy, w, ch, { d: .3, rx: 1.5, fill: "#fbfaf6", farbe: "#c9ced4" }) + txt(xx + 2.5, yy + ch * .7, wd, o); xx += w + 3; });
  return { svg, h: yy + ch - y0 };
}
function standards(d, anw, key) { if (!d.anw || Object.values(anw).includes(d.anw)) d.anw = anw[key]; }

/* =====================================================================
   Wortarten: Nomen, Verben, Adjektive markieren oder sortieren
   Texte mit Auszeichnung [N:Wort] [V:Wort] [A:Wort]
   ===================================================================== */
const WA_TEXTE = {
  igel: { name: "Der Igel", text: "Der [A:kleine] [N:Igel] [V:sucht] im [N:Garten] nach [N:Käfern]. Er [V:schnüffelt] unter dem [A:nassen] [N:Laub]. Bald [V:kommt] der [A:kalte] [N:Winter]. Dann [V:schläft] der [N:Igel] in einem [A:warmen] [N:Nest] aus [N:Blättern]." },
  schule: { name: "In der Schule", text: "[N:Lena] [V:packt] ihre [A:neue] [N:Schultasche]. Sie [V:freut] sich auf ihre [N:Freunde]. Im [N:Klassenzimmer] [V:hängen] [A:bunte] [N:Bilder]. Die [N:Lehrerin] [V:erzählt] eine [A:lustige] [N:Geschichte]." },
  wiese: { name: "Auf der Wiese", text: "Heute [V:scheint] die [A:warme] [N:Sonne]. Die [N:Kinder] [V:spielen] auf der [A:grünen] [N:Wiese]. [N:Tom] [V:wirft] einen [A:roten] [N:Ball]. Sein [N:Hund] [V:rennt] [A:schnell] hinterher." },
  zoo: { name: "Im Zoo", text: "Im [N:Zoo] [V:sehen] wir einen [A:großen] [N:Elefanten]. Er [V:trinkt] mit seinem [A:langen] [N:Rüssel]. Die [A:frechen] [N:Affen] [V:klettern] auf einen [N:Baum]. Ein [N:Löwe] [V:brüllt] [A:laut]." },
};
const WA = { N: ["Nomen", "#2d6cdf"], V: ["Verben", "#e5484d"], A: ["Adjektive", "#22a35a"] };
const WA_ANW = { markieren: "Markiere die Nomen, Verben und Adjektive in ihren Farben.", sortieren: "Sortiere die Wörter in die Tabelle." };
function waTeile(text) {
  const out = []; let rest = String(text || "");
  const re = /\[([NVA]):([^\]]+)\]/g; let m, last = 0;
  while ((m = re.exec(rest))) { if (m.index > last) out.push({ t: rest.slice(last, m.index) }); out.push({ t: m[2], art: m[1] }); last = re.lastIndex; }
  if (last < rest.length) out.push({ t: rest.slice(last) });
  return out;
}
/* Aufgabenstellung zum Markieren passt sich den gewählten Wortarten an (z. B. ★-Fassung nur Nomen) */
const waMarkAnw = arten => { const n = ["N", "V", "A"].filter(a => (arten || ["N", "V", "A"]).includes(a)).map(a => WA[a][0]);
  return n.length === 1 ? `Markiere die ${n[0]}.` : `Markiere die ${n.slice(0, -1).join(", ")} und ${n[n.length - 1]} in ihren Farben.`; };
const WA_MARK_ALLE = [["N"], ["V"], ["A"], ["N", "V"], ["N", "A"], ["V", "A"], ["N", "V", "A"]].map(waMarkAnw);
function waGen(d) {
  if ((d.modus || "markieren") === "markieren" && (!d.anw || WA_MARK_ALLE.includes(d.anw) || Object.values(WA_ANW).includes(d.anw))) d.anw = waMarkAnw(d.arten);
  else standards(d, WA_ANW, d.modus || "markieren");
  const gsg = AB.gsgIst(d.textwahl) ? AB.gsgAlle("wa", d.textwahl) : null;   // Duden Grundschulgrammatik
  AB.gsgHerkunft(d, gsg);
  if (gsg) d.text = gsg.items.map(e => e[0]).join(" ");
  else if (d.textwahl !== "eigen" && WA_TEXTE[d.textwahl]) d.text = WA_TEXTE[d.textwahl].text;
  d.reihe = mischen(waTeile(d.text).filter(t => t.art && (d.arten || ["N", "V", "A"]).includes(t.art)).map(t => t.t));
}
baustein("wortarten", {
  name: "Wortarten", kat: "deutsch", such: "wortarten nomen verben adjektive namenwort tunwort wiewort markieren sortieren grammatik",
  ic: "M4 6h6M4 12h9M4 18h5M14 6h6M16 12h4M10 18h10",
  neu: () => ({ anw: WA_ANW.markieren, modus: "markieren", textwahl: "igel", text: WA_TEXTE.igel.text, arten: ["N", "V", "A"], zeilen: 5 }),
  anw: WA_ANW.markieren,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["markieren", "Im Text markieren"], ["sortieren", "In Tabelle sortieren"]], gen: true },
    { t: "wahl", k: "textwahl", l: "Text", get o() { return [...Object.entries(WA_TEXTE).map(([k, v]) => [k, v.name]), ...AB.gsgOptionen("wa"), ["eigen", "Eigener Text"]]; }, gen: true },
    { t: "lang", k: "text", l: "Text ([N:Hund] [V:bellt] [A:laut])", zeilen: 6, gen: true, wenn: d => d.textwahl === "eigen" },
    { t: "eigen", k: "arten", l: "Wortarten", html: d => `<div class="ab-seg mehr raster" style="--sp:3" data-mehrliste="arten">${Object.entries(WA).map(([v, [n]]) => `<button data-v="${v}" class="${(d.arten || []).includes(v) ? "an" : ""}">${n}</button>`).join("")}</div>` },
    { t: "zahl", k: "zeilen", l: "Zeilen in der Tabelle", min: 2, max: 15, wenn: d => d.modus === "sortieren" }, { t: "wuerfel", l: "Neu mischen", wenn: d => d.modus === "sortieren" }],
  gen: waGen,
  render(d, c) {
    if (!d.reihe) waGen(d);
    const arten = Object.keys(WA).filter(a => (d.arten || ["N", "V", "A"]).includes(a)), o = { fam: c.fam, size: c.size };
    let svg = "", y = 0; const br = [];
    // Legende
    let x = 0;
    arten.forEach(a => { const [n, f] = WA[a]; svg += S.rect(x, y, 4, 4, { fill: f, farbe: "none", rx: .8 }) + txt(x + 5.5, y + 3.5, n, { ...o, size: c.size * .85 }); x += txtBreite(n, { ...o, size: c.size * .85 }) + 12; });
    y += 9;
    if (d.modus === "sortieren") {
      const k = kaertchen(d.reihe, y, c); svg += k.svg; y += k.h + 7; br.push(y - 2);
      const sp = arten.length, cw = c.w / sp, zh = c.size * PT * 1.9, n = Math.max(d.zeilen || 5, ...arten.map(a => waTeile(d.text).filter(t => t.art === a).length));
      arten.forEach((a, i) => { const [nn, f] = WA[a]; svg += S.rect(i * cw, y, cw, zh, { fill: f, farbe: "none", d: .35 }) + txt(i * cw + cw / 2, y + zh * .68, nn, { ...o, b: true, anchor: "mitte", farbe: "#fff" }); });
      const loes = arten.map(a => [...new Set(waTeile(d.text).filter(t => t.art === a).map(t => t.t))]);
      for (let j = 0; j < n; j++) {
        const yy = y + zh * (j + 1);
        arten.forEach((a, i) => { svg += S.rect(i * cw, yy, cw, zh, { d: .3 }); if (c.loes && loes[i][j]) svg += txt(i * cw + 2.5, yy + zh * .68, loes[i][j], { ...o, farbe: L }); });
        br.push(yy + zh);
      }
      y += zh * (n + 1);
      return { h: y, svg, br };
    }
    const runs = waTeile(d.text).map(t => t.art && arten.includes(t.art) && c.loes ? { t: t.t, farbe: WA[t.art][1], u: true, b: true } : { t: t.t });
    const s = satz(runs, { w: c.w, size: c.size * 1.05, fam: c.fam, y0: y, lh: 2 });
    svg += s.svg; y += s.h;
    return { h: y, svg, br: s.zeilen.map(zz => zz.y1) };
  },
});

/* =====================================================================
   Zeitformen: Präsens, Präteritum, Perfekt, Futur (er/sie/es-Form)
   ===================================================================== */
// Infinitiv, Präsens (er), Präteritum (er), Hilfsverb im Perfekt, Partizip II, regelmäßig?
const VERBEN = [
  ["spielen", "spielt", "spielte", "hat", "gespielt", 1], ["lachen", "lacht", "lachte", "hat", "gelacht", 1], ["malen", "malt", "malte", "hat", "gemalt", 1],
  ["kaufen", "kauft", "kaufte", "hat", "gekauft", 1], ["bauen", "baut", "baute", "hat", "gebaut", 1], ["kochen", "kocht", "kochte", "hat", "gekocht", 1],
  ["lernen", "lernt", "lernte", "hat", "gelernt", 1], ["machen", "macht", "machte", "hat", "gemacht", 1], ["hören", "hört", "hörte", "hat", "gehört", 1],
  ["tanzen", "tanzt", "tanzte", "hat", "getanzt", 1], ["suchen", "sucht", "suchte", "hat", "gesucht", 1], ["fragen", "fragt", "fragte", "hat", "gefragt", 1],
  ["wohnen", "wohnt", "wohnte", "hat", "gewohnt", 1], ["basteln", "bastelt", "bastelte", "hat", "gebastelt", 1], ["klettern", "klettert", "kletterte", "ist", "geklettert", 1],
  ["laufen", "läuft", "lief", "ist", "gelaufen", 0], ["gehen", "geht", "ging", "ist", "gegangen", 0], ["fahren", "fährt", "fuhr", "ist", "gefahren", 0],
  ["kommen", "kommt", "kam", "ist", "gekommen", 0], ["springen", "springt", "sprang", "ist", "gesprungen", 0], ["fliegen", "fliegt", "flog", "ist", "geflogen", 0],
  ["schlafen", "schläft", "schlief", "hat", "geschlafen", 0], ["essen", "isst", "aß", "hat", "gegessen", 0], ["trinken", "trinkt", "trank", "hat", "getrunken", 0],
  ["lesen", "liest", "las", "hat", "gelesen", 0], ["schreiben", "schreibt", "schrieb", "hat", "geschrieben", 0], ["singen", "singt", "sang", "hat", "gesungen", 0],
  ["sehen", "sieht", "sah", "hat", "gesehen", 0], ["finden", "findet", "fand", "hat", "gefunden", 0], ["geben", "gibt", "gab", "hat", "gegeben", 0],
  ["nehmen", "nimmt", "nahm", "hat", "genommen", 0], ["helfen", "hilft", "half", "hat", "geholfen", 0], ["werfen", "wirft", "warf", "hat", "geworfen", 0],
  ["rufen", "ruft", "rief", "hat", "gerufen", 0], ["bringen", "bringt", "brachte", "hat", "gebracht", 0], ["denken", "denkt", "dachte", "hat", "gedacht", 0],
  ["sitzen", "sitzt", "saß", "hat", "gesessen", 0], ["stehen", "steht", "stand", "hat", "gestanden", 0], ["fallen", "fällt", "fiel", "ist", "gefallen", 0],
  ["bleiben", "bleibt", "blieb", "ist", "geblieben", 0], ["rennen", "rennt", "rannte", "ist", "gerannt", 0], ["tragen", "trägt", "trug", "hat", "getragen", 0],
  ["backen", "backt", "backte", "hat", "gebacken", 0], ["waschen", "wäscht", "wusch", "hat", "gewaschen", 0],
];
const V = Object.fromEntries(VERBEN.map(v => [v[0], v]));
AB.VERBEN = VERBEN;
// Satzbausteine: Subjekt, Verb (Infinitiv), Rest
const ZF_SAETZE = [["Lena", "spielen", "im Garten"], ["Tim", "lesen", "ein spannendes Buch"], ["Oma", "backen", "einen Kuchen"], ["Der Hund", "laufen", "über die Wiese"], ["Paul", "schreiben", "einen Brief"],
  ["Mia", "trinken", "ein Glas Wasser"], ["Die Katze", "schlafen", "auf dem Sofa"], ["Ben", "fahren", "mit dem Fahrrad zur Schule"], ["Opa", "bauen", "ein Vogelhaus"], ["Emma", "singen", "ein Lied"],
  ["Der Vogel", "fliegen", "auf den Baum"], ["Jonas", "finden", "einen Stein"], ["Lisa", "malen", "ein Bild"], ["Der Frosch", "springen", "in den Teich"], ["Mama", "kaufen", "Äpfel"],
  ["Leon", "essen", "eine Banane"], ["Anna", "helfen", "ihrer Freundin"], ["Das Baby", "lachen", "laut"], ["Max", "werfen", "den Ball"], ["Sara", "gehen", "in den Park"]];
const ZF = { praesens: "Präsens", praeteritum: "Präteritum", perfekt: "Perfekt", futur: "Futur" };
/* Feld „Zeitformen benennen“: Präteritum/Perfekt (Standard) · 1./2. Vergangenheit (mmg S. 12–13, gwb S. 256) · beides (gsg S. 43–47: „Präteritum (1. Vergangenheitsform)“, „Perfekt (2. Vergangenheitsform)“) */
const ZF_NAMEN = { std: ZF, verg: { ...ZF, praeteritum: "1. Vergangenheit", perfekt: "2. Vergangenheit" }, beide: { ...ZF, praeteritum: "Präteritum (1. Vergangenheitsform)", perfekt: "Perfekt (2. Vergangenheitsform)" } };
const zfn = d => ZF_NAMEN[d?.zfname] || ZF;
const zfSatz = ([s, inf, rest], zf, ev) => { const v = ev?.[inf] || V[inf], t = v[6] ? " " + v[6] : ""; return (zf === "praesens" ? `${s} ${v[1]} ${rest}${t}.` : zf === "praeteritum" ? `${s} ${v[2]} ${rest}${t}.` : zf === "perfekt" ? `${s} ${v[3]} ${rest} ${v[4]}.` : `${s} wird ${rest} ${inf}.`).replace(/ +/g, " ").replace(" .", "."); };
/* Weitere Verben nur zum Erkennen eigener Eingaben (nicht im Zufallsvorrat): starke Verben und häufige Grundverben,
   damit auch zusammengesetzte Verben (aufstehen, einkaufen, verstehen …) richtig gebildet werden. */
const VERBEN_MEHR = [
  ["sein", "ist", "war", "ist", "gewesen", 0], ["haben", "hat", "hatte", "hat", "gehabt", 0], ["werden", "wird", "wurde", "ist", "geworden", 0], ["tun", "tut", "tat", "hat", "getan", 0],
  ["wissen", "weiß", "wusste", "hat", "gewusst", 0], ["kennen", "kennt", "kannte", "hat", "gekannt", 0], ["nennen", "nennt", "nannte", "hat", "genannt", 0], ["brennen", "brennt", "brannte", "hat", "gebrannt", 0],
  ["beginnen", "beginnt", "begann", "hat", "begonnen", 0], ["beißen", "beißt", "biss", "hat", "gebissen", 0], ["bieten", "bietet", "bot", "hat", "geboten", 0], ["binden", "bindet", "band", "hat", "gebunden", 0],
  ["bitten", "bittet", "bat", "hat", "gebeten", 0], ["blasen", "bläst", "blies", "hat", "geblasen", 0], ["braten", "brät", "briet", "hat", "gebraten", 0], ["brechen", "bricht", "brach", "hat", "gebrochen", 0],
  ["fangen", "fängt", "fing", "hat", "gefangen", 0], ["fressen", "frisst", "fraß", "hat", "gefressen", 0], ["frieren", "friert", "fror", "hat", "gefroren", 0], ["fließen", "fließt", "floss", "ist", "geflossen", 0],
  ["fliehen", "flieht", "floh", "ist", "geflohen", 0], ["gießen", "gießt", "goss", "hat", "gegossen", 0], ["gewinnen", "gewinnt", "gewann", "hat", "gewonnen", 0], ["graben", "gräbt", "grub", "hat", "gegraben", 0],
  ["greifen", "greift", "griff", "hat", "gegriffen", 0], ["halten", "hält", "hielt", "hat", "gehalten", 0], ["heben", "hebt", "hob", "hat", "gehoben", 0], ["heißen", "heißt", "hieß", "hat", "geheißen", 0],
  ["klingen", "klingt", "klang", "hat", "geklungen", 0], ["kriechen", "kriecht", "kroch", "ist", "gekrochen", 0], ["laden", "lädt", "lud", "hat", "geladen", 0], ["lassen", "lässt", "ließ", "hat", "gelassen", 0],
  ["leiden", "leidet", "litt", "hat", "gelitten", 0], ["leihen", "leiht", "lieh", "hat", "geliehen", 0], ["liegen", "liegt", "lag", "hat", "gelegen", 0], ["lügen", "lügt", "log", "hat", "gelogen", 0],
  ["messen", "misst", "maß", "hat", "gemessen", 0], ["pfeifen", "pfeift", "pfiff", "hat", "gepfiffen", 0], ["raten", "rät", "riet", "hat", "geraten", 0], ["reißen", "reißt", "riss", "hat", "gerissen", 0],
  ["reiten", "reitet", "ritt", "ist", "geritten", 0], ["riechen", "riecht", "roch", "hat", "gerochen", 0], ["scheinen", "scheint", "schien", "hat", "geschienen", 0], ["schieben", "schiebt", "schob", "hat", "geschoben", 0],
  ["schießen", "schießt", "schoss", "hat", "geschossen", 0], ["schlagen", "schlägt", "schlug", "hat", "geschlagen", 0], ["schleichen", "schleicht", "schlich", "ist", "geschlichen", 0], ["schließen", "schließt", "schloss", "hat", "geschlossen", 0],
  ["schmelzen", "schmilzt", "schmolz", "ist", "geschmolzen", 0], ["schneiden", "schneidet", "schnitt", "hat", "geschnitten", 0], ["schreien", "schreit", "schrie", "hat", "geschrien", 0], ["schweigen", "schweigt", "schwieg", "hat", "geschwiegen", 0],
  ["schwimmen", "schwimmt", "schwamm", "ist", "geschwommen", 0], ["sinken", "sinkt", "sank", "ist", "gesunken", 0], ["sprechen", "spricht", "sprach", "hat", "gesprochen", 0], ["stechen", "sticht", "stach", "hat", "gestochen", 0],
  ["stehlen", "stiehlt", "stahl", "hat", "gestohlen", 0], ["steigen", "steigt", "stieg", "ist", "gestiegen", 0], ["sterben", "stirbt", "starb", "ist", "gestorben", 0], ["stoßen", "stößt", "stieß", "hat", "gestoßen", 0],
  ["streichen", "streicht", "strich", "hat", "gestrichen", 0], ["streiten", "streitet", "stritt", "hat", "gestritten", 0], ["treffen", "trifft", "traf", "hat", "getroffen", 0], ["treiben", "treibt", "trieb", "hat", "getrieben", 0],
  ["treten", "tritt", "trat", "hat", "getreten", 0], ["vergessen", "vergisst", "vergaß", "hat", "vergessen", 0], ["verlieren", "verliert", "verlor", "hat", "verloren", 0], ["wachsen", "wächst", "wuchs", "ist", "gewachsen", 0],
  ["wiegen", "wiegt", "wog", "hat", "gewogen", 0], ["ziehen", "zieht", "zog", "hat", "gezogen", 0], ["zwingen", "zwingt", "zwang", "hat", "gezwungen", 0], ["genießen", "genießt", "genoss", "hat", "genossen", 0],
  ["gelingen", "gelingt", "gelang", "ist", "gelungen", 0], ["geschehen", "geschieht", "geschah", "ist", "geschehen", 0], ["schaffen", "schafft", "schaffte", "hat", "geschafft", 1], ["senden", "sendet", "sendete", "hat", "gesendet", 1],
  ["wenden", "wendet", "wendete", "hat", "gewendet", 1], ["hängen", "hängt", "hängte", "hat", "gehängt", 1], ["kleiden", "kleidet", "kleidete", "hat", "gekleidet", 1], ["reisen", "reist", "reiste", "ist", "gereist", 1],
  ["wandern", "wandert", "wanderte", "ist", "gewandert", 1], ["landen", "landet", "landete", "ist", "gelandet", 1], ["folgen", "folgt", "folgte", "ist", "gefolgt", 1], ["rutschen", "rutscht", "rutschte", "ist", "gerutscht", 1],
  ["stolpern", "stolpert", "stolperte", "ist", "gestolpert", 1], ["joggen", "joggt", "joggte", "ist", "gejoggt", 1], ["segeln", "segelt", "segelte", "ist", "gesegelt", 1], ["passieren", "passiert", "passierte", "ist", "passiert", 1],
  /* ergänzt aus Duden Grundschulwörterbuch S. 216–222 („Schwierige Verbformen“) */
  ["befehlen", "befiehlt", "befahl", "hat", "befohlen", 0], ["betrügen", "betrügt", "betrog", "hat", "betrogen", 0], ["biegen", "biegt", "bog", "hat", "gebogen", 0], ["dürfen", "darf", "durfte", "hat", "gedurft", 0],
  ["empfangen", "empfängt", "empfing", "hat", "empfangen", 0], ["empfehlen", "empfiehlt", "empfahl", "hat", "empfohlen", 0], ["empfinden", "empfindet", "empfand", "hat", "empfunden", 0], ["erschrecken", "erschrickt", "erschrak", "ist", "erschrocken", 0],
  ["gelten", "gilt", "galt", "hat", "gegolten", 0], ["gleiten", "gleitet", "glitt", "ist", "geglitten", 0], ["kneifen", "kneift", "kniff", "hat", "gekniffen", 0], ["können", "kann", "konnte", "hat", "gekonnt", 0],
  ["melken", "melkt", "molk", "hat", "gemolken", 0], ["mögen", "mag", "mochte", "hat", "gemocht", 0], ["müssen", "muss", "musste", "hat", "gemusst", 0], ["reiben", "reibt", "rieb", "hat", "gerieben", 0],
  ["ringen", "ringt", "rang", "hat", "gerungen", 0], ["saugen", "saugt", "saugte", "hat", "gesaugt", 1], ["schleifen", "schleift", "schliff", "hat", "geschliffen", 0], ["schlingen", "schlingt", "schlang", "hat", "geschlungen", 0],
  ["schwellen", "schwillt", "schwoll", "ist", "geschwollen", 0], ["schwören", "schwört", "schwor", "hat", "geschworen", 0], ["sollen", "soll", "sollte", "hat", "gesollt", 0], ["sprießen", "sprießt", "spross", "ist", "gesprossen", 0],
  ["stinken", "stinkt", "stank", "hat", "gestunken", 0], ["vergleichen", "vergleicht", "verglich", "hat", "verglichen", 0], ["verschwinden", "verschwindet", "verschwand", "ist", "verschwunden", 0], ["verzeihen", "verzeiht", "verzieh", "hat", "verziehen", 0],
  ["weichen", "weicht", "wich", "ist", "gewichen", 0], ["wollen", "will", "wollte", "hat", "gewollt", 0], ["fechten", "ficht", "focht", "hat", "gefochten", 0],
  /* weitere starke Verben (nur zum Erkennen eigener Eingaben) */
  ["bergen", "birgt", "barg", "hat", "geborgen", 0], ["bersten", "birst", "barst", "ist", "geborsten", 0], ["dreschen", "drischt", "drosch", "hat", "gedroschen", 0], ["erlöschen", "erlischt", "erlosch", "ist", "erloschen", 0], ["flechten", "flicht", "flocht", "hat", "geflochten", 0], ["gebären", "gebärt", "gebar", "hat", "geboren", 0], ["gedeihen", "gedeiht", "gedieh", "ist", "gediehen", 0], ["genesen", "genest", "genas", "ist", "genesen", 0], ["hauen", "haut", "haute", "hat", "gehauen", 0], ["mahlen", "mahlt", "mahlte", "hat", "gemahlen", 0], ["meiden", "meidet", "mied", "hat", "gemieden", 0], ["preisen", "preist", "pries", "hat", "gepriesen", 0], ["quellen", "quillt", "quoll", "ist", "gequollen", 0], ["salzen", "salzt", "salzte", "hat", "gesalzen", 0], ["saufen", "säuft", "soff", "hat", "gesoffen", 0], ["scheiden", "scheidet", "schied", "hat", "geschieden", 0], ["schelten", "schilt", "schalt", "hat", "gescholten", 0], ["schinden", "schindet", "schindete", "hat", "geschunden", 0], ["schmeißen", "schmeißt", "schmiss", "hat", "geschmissen", 0], ["schwinden", "schwindet", "schwand", "ist", "geschwunden", 0], ["schwingen", "schwingt", "schwang", "hat", "geschwungen", 0], ["sinnen", "sinnt", "sann", "hat", "gesonnen", 0], ["spalten", "spaltet", "spaltete", "hat", "gespalten", 0], ["speien", "speit", "spie", "hat", "gespien", 0], ["spinnen", "spinnt", "spann", "hat", "gesponnen", 0], ["dringen", "dringt", "drang", "ist", "gedrungen", 0], ["verderben", "verdirbt", "verdarb", "hat", "verdorben", 0], ["weisen", "weist", "wies", "hat", "gewiesen", 0], ["werben", "wirbt", "warb", "hat", "geworben", 0], ["winden", "windet", "wand", "hat", "gewunden", 0], ["wringen", "wringt", "wrang", "hat", "gewrungen", 0],
];
const V_ALLE = { ...Object.fromEntries(VERBEN_MEHR.map(v => [v[0], v])), ...V };
AB.VERBEN_ALLE = V_ALLE;   // auch für den Wörterbuch-Baustein („Eine veränderte Form“)
AB.zfVerb = z => zfVerb(z); AB.zfPraesens = v => zfPraesens(v);   // auch für „Verben konjugieren“
/* du-Formen, die sich nicht aus der er-Form ableiten lassen (Stamm auf -t ohne zusätzliches -t) */
const DU_SONDER = { halten: "hältst", raten: "rätst", braten: "brätst", treten: "trittst", laden: "lädst", gelten: "giltst", schelten: "schiltst", fechten: "fichtst", flechten: "flichtst", bersten: "birst" };
/* trennbare Vorsilben (Verb im Satz: „er steht auf“) – um-, durch-, über-, unter-, wieder- bewusst nicht, sie sind oft untrennbar */
const TRENN = ["zusammen", "zurück", "weiter", "heraus", "herein", "hinaus", "hinein", "vorbei", "fertig", "kennen", "spazieren", "nach", "fest", "heim", "fern", "frei", "her", "hin", "los", "mit", "weg", "auf", "aus", "bei", "ein", "vor", "ab", "an", "zu", "da"];
const UNTRENN = ["hinter", "wider", "unter", "durch", "über", "miss", "emp", "ent", "ver", "zer", "um", "be", "er", "ge"];
/* mit um-, unter-, durch-, wieder-, über- trennbar nur diese („ich ziehe um“) */
const TRENN_BEIDE = new Set(["umziehen", "umsteigen", "umfallen", "umkippen", "umrühren", "umdrehen", "umtauschen", "umkehren", "umschauen", "untergehen", "unterkommen", "durchlesen", "durchstreichen", "wiederkommen", "wiedersehen", "überkochen"]);
/* bei unbekanntem Grundverb nur eindeutige trennbare Vorsilben abtrennen; Wörter, die nur so aussehen, nie */
const TRENN_SICHER = ["zusammen", "zurück", "weiter", "heraus", "herein", "hinaus", "hinein", "vorbei", "fertig", "nach", "fest", "heim", "los", "mit", "weg", "auf", "aus", "ein", "vor", "ab", "an", "zu"];
const NIE_TRENN = new Set(["angeln", "ankern", "antworten", "mitteln", "ahnen", "abonnieren", "auftauchen"]);
/* trennbare Verben mit „sein“ im Perfekt, obwohl das Grundverb „haben“ hat */
const TRENN_SEIN = new Set(["aufstehen", "einschlafen", "aufwachen", "einziehen", "umziehen", "aufwachsen", "umsteigen", "umfallen", "umkippen", "untergehen", "unterkommen", "wiederkommen"]);
/* sieht der Rest nach einem Wortanfang aus? (erzählen → zählen ja, ernten → nten nein) */
const wortAnfang = r => r.length >= 4 && /^(?:[aeiouäöü]|sch|ch|[bcdfgkpt][lr]|[bcdfghjklmnpqrstvwzß][aeiouäöüy]|st|sp|pf|zw|kn|gn|qu)/.test(r);
const istVerbForm = w => /^[a-zäöüß]{3,}en$|^[a-zäöüß]{2,}(eln|ern)$/i.test(w || "");
/* regelmäßig gebildet (spielen → spielt, spielte, gespielt) */
function zfRegel(inf) {
  const st = inf.replace(/e?n$/, ""), et = /(?:[dt]|(?:ch|[bdfgkpt])[nm])$/.test(st), ge = /ieren$/.test(inf) || UNTRENN.some(u => inf.startsWith(u) && wortAnfang(inf.slice(u.length))) ? "" : "ge";
  return [inf, st + (et ? "et" : "t"), st + (et ? "ete" : "te"), "hat", ge + st + (et ? "et" : "t"), 1];
}
/* eigene Verben: bekannte aus den Listen, zusammengesetzte über ihr Grundverb (aufstehen ← stehen, verstehen ← stehen),
   sonst regelmäßig gebildet – oder mit angegebenen Formen („laufen, läuft, lief, ist gelaufen“). */
function zfVerb(z) {
  const q = z.split(/\s*[,;]\s*/).filter(Boolean), inf = (q[0] || "").toLowerCase();
  if (q.length === 1) {
    if (V_ALLE[inf]) return V_ALLE[inf];
    if (!istVerbForm(inf)) return null;
    if (!NIE_TRENN.has(inf)) for (const t of TRENN) {
      const rest = inf.slice(t.length); if (!inf.startsWith(t) || rest.length < 3) continue;
      const b = V_ALLE[rest] || zfUntrennbar(rest) || (TRENN_SICHER.includes(t) && wortAnfang(rest) && istVerbForm(rest) ? zfRegel(rest) : null);
      if (b) return [inf, b[1], b[2], TRENN_SEIN.has(inf) ? "ist" : b[3], t + b[4], b[5], t];
    }
    if (TRENN_BEIDE.has(inf)) {
      const t = ["wieder", "unter", "durch", "über", "um"].find(x => inf.startsWith(x)), rest = inf.slice(t.length), b = V_ALLE[rest] || zfRegel(rest);
      return [inf, b[1], b[2], TRENN_SEIN.has(inf) ? "ist" : b[3], t + b[4], b[5], t];
    }
    return zfUntrennbar(inf) || zfRegel(inf);
  }
  if (!istVerbForm(inf) && !V_ALLE[inf]) return null;
  if (q.length < 4) return null;
  const pz = q[3].split(/\s+/), ptz = pz.pop(), er = q[1].split(/\s+/), pr = q[2].split(/\s+/), teil = er.length > 1 ? er.pop() : "";
  return teil ? [inf, er.join(" "), pr.length > 1 ? pr.slice(0, -1).join(" ") : pr[0], pz[0] || "hat", ptz, 0, teil] : [inf, q[1], q[2], pz[0] || "hat", ptz, 0];
}
/* untrennbare Vorsilbe vor einem bekannten Verb: verstehen → versteht, verstand, hat verstanden (ohne ge-) */
function zfUntrennbar(inf) {
  for (const u of UNTRENN) { const rest = inf.slice(u.length), b = inf.startsWith(u) && V_ALLE[rest];
    if (b) return [inf, u + b[1], u + b[2], "hat", u + b[4].replace(/^ge/, ""), b[5]]; }
  return null;
}
/* Personen: 0 ich, 1 du, 2 er/sie/es, 3 wir, 4 ihr, 5 sie */
const PERS = ["1s", "2s", "3s", "1p", "2p", "3p"], PRON = ["ich", "du", "er", "wir", "ihr", "sie"], PRON_ZEIGE = ["ich", "du", "er/sie/es", "wir", "ihr", "sie"];
const PERS_KOPF = ["1. Pers. Sg.", "2. Pers. Sg.", "3. Pers. Sg.", "1. Pers. Pl.", "2. Pers. Pl.", "3. Pers. Pl."];
const HABEN = ["habe", "hast", "hat", "haben", "habt", "haben"], SEIN = ["bin", "bist", "ist", "sind", "seid", "sind"], WERDEN = ["werde", "wirst", "wird", "werden", "werdet", "werden"];
/* Präsens aller Personen aus Grundform und er-Form (starke Verben: du wie er mit -st, z. B. läufst, liest, isst) */
const PRAES_SONDER = { sein: ["bin", "bist", "ist", "sind", "seid", "sind"], werden: ["werde", "wirst", "wird", "werden", "werdet", "werden"], wissen: ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"], tun: ["tue", "tust", "tut", "tun", "tut", "tun"],
  dürfen: ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"], können: ["kann", "kannst", "kann", "können", "könnt", "können"], mögen: ["mag", "magst", "mag", "mögen", "mögt", "mögen"],
  müssen: ["muss", "musst", "muss", "müssen", "müsst", "müssen"], sollen: ["soll", "sollst", "soll", "sollen", "sollt", "sollen"], wollen: ["will", "willst", "will", "wollen", "wollt", "wollen"] };
function zfPraesens(v) {
  const inf = v[6] ? v[0].slice(v[6].length) : v[0], er = v[1];
  for (const [k, f] of Object.entries(PRAES_SONDER)) if (inf === k || (inf.endsWith(k) && UNTRENN.includes(inf.slice(0, -k.length)))) { const u = inf.slice(0, -k.length); return f.map(x => u + x); }
  if (/eln$/.test(inf)) { const b = inf.slice(0, -1); return [b.slice(0, -2) + "le", b + "st", er, inf, b + "t", inf]; }
  if (/ern$/.test(inf)) { const b = inf.slice(0, -1); return [b + "e", b + "st", er, inf, b + "t", inf]; }
  const st = inf.slice(0, -2), reg = er === st + "t" || er === st + "et";
  const du = DU_SONDER[inf] || (UNTRENN.some(u => inf.startsWith(u) && DU_SONDER[inf.slice(u.length)]) ? (u => u + DU_SONDER[inf.slice(u.length)])(UNTRENN.find(u => inf.startsWith(u) && DU_SONDER[inf.slice(u.length)])) : null) || (reg ? (/[sßxz]$/.test(st) ? st + "t" : /[dt]$|(?:ch|[bdfgkpt])[nm]$/.test(st) ? st + "est" : st + "st") : (/[sßxz]t$/.test(er) ? er : /[dt]et$/.test(er) ? er.slice(0, -1) + "st" : er.replace(/t$/, "") + "st"));
  const ihr = /[dt]$|(?:ch|[bdfgkpt])[nm]$/.test(st) ? st + "et" : st + "t";
  return [st + "e", du, er, inf, ihr, inf];
}
/* Präteritum aller Personen: schwach (spielte → spieltest, spielten) oder stark (lief → liefst, liefen; las → lasest) */
function zfPraeteritum(v) {
  const p = v[2]; if (!p) return Array(6).fill("");
  if (/e$/.test(p)) return [p, p + "st", p, p + "n", p + "t", p + "n"];
  const du = /[sßxz]$|[dt]$/.test(p) ? p + "est" : p + "st", ihr = /[dt]$/.test(p) ? p + "et" : p + "t";
  return [p, du, p, p + "en", ihr, p + "en"];
}
/* alle Formen einer Person mit Pronomen */
function zfFormen(v, pi) {
  const pr = PRON[pi], hilf = v[3] === "ist" ? SEIN : HABEN;
  const t = v[6] ? " " + v[6] : "";
  return { inf: v[0], praesens: `${pr} ${zfPraesens(v)[pi]}${t}`, praeteritum: `${pr} ${zfPraeteritum(v)[pi]}${t}`, perfekt: `${pr} ${hilf[pi]} ${v[4]}`, futur: `${pr} ${WERDEN[pi]} ${v[0]}` };
}
/* Person je Zeile: gewählte Personen der Reihe nach (aufbauend: ich, du, er …) oder zufällig gemischt */
function zfPersonen(d, n) {
  const wahl = PERS.map((k, i) => [k, i]).filter(([k]) => (d.personen || ["3s"]).includes(k)).map(([, i]) => i);
  const l = wahl.length ? wahl : [2];
  return Array.from({ length: n }, (_, k) => d.folge === "zufall" ? l[Math.floor(Math.random() * l.length)] : l[k % l.length]);
}
/* Zeilen den Personen zuordnen; „Ein Verb durch alle Personen“: jedes Verb bekommt eine Zeile je gewählter Person */
function zfZeilen(d, items) {
  if (d.folge === "verb") {
    const l = zfPersonen({ ...d, folge: "reihe" }, 6).slice(0, Math.max(1, (d.personen || ["3s"]).length));
    return items.flatMap((it, g) => l.map((p, j) => ({ ...it, sicht: [...it.sicht], p, grp: g, erst: j === 0 })));
  }
  const ps = zfPersonen(d, items.length); return items.map((it, k) => ({ ...it, p: ps[k] }));
}
const ZF_ANW = { tabelle: "Ergänze die Tabelle.", saetze: "Schreibe den Satz in der neuen Zeitform." };
function zfGen(d) {
  standards(d, ZF_ANW, d.modus || "tabelle");
  const pool = VERBEN.filter(v => d.verben === "regel" ? v[5] : d.verben === "unregel" ? !v[5] : true);
  const gsg = d.modus === "saetze" && AB.gsgIst(d.gsg) ? AB.gsgWahl("zf", d.gsg, d.n || 5) : null;   // Duden Grundschulgrammatik: Sätze in der Zeitform des Buchs
  AB.gsgHerkunft(d, gsg);
  if (gsg) {
    d.ev = {}; d.items = gsg.items.map(([sj, inf, rest, von]) => { d.ev[inf] = zfVerb(inf); return { s: [sj, inf, rest], von, nach: (d.nach || "praeteritum") === von ? (von === "praesens" ? "praeteritum" : "praesens") : d.nach || "praeteritum" }; });
    return;
  }
  if (d.modus === "saetze") { const sp = ZF_SAETZE.filter(s => pool.some(v => v[0] === s[1])); d.items = mischen(sp.length ? sp : ZF_SAETZE).slice(0, d.n || 5).map(s => ({ s, von: d.von || "praesens", nach: d.nach || "praeteritum" })); return; }
  const spalten = ["inf", ...(d.formen || ["praesens", "praeteritum", "perfekt"])];
  d.items = mischen(pool).slice(0, d.n || 6).map(v => ({ v: v[0], sicht: spalten.map((_, i) => i === 0 || (d.gemischt && Math.random() < .3)) }));
  d.items = zfZeilen(d, d.items);
  d.spalten = spalten;
}
baustein("zeitformen", {
  name: "Zeitformen", kat: "deutsch", such: "zeitformen präsens präteritum perfekt futur gegenwart vergangenheit zukunft verben grammatik",
  ic: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2M3 12h2M19 12h2",
  neu: () => ({ anw: ZF_ANW.tabelle, modus: "tabelle", zfname: "std", verben: "alle", formen: ["praesens", "praeteritum", "perfekt"], personen: ["3s"], folge: "reihe", gemischt: false, von: "praesens", nach: "praeteritum", n: 6 }),
  anw: ZF_ANW.tabelle,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["tabelle", "Verbtabelle"], ["saetze", "Sätze umformen"]], gen: true },
    { t: "wahl", k: "gsg", l: "Sätze", std: "", get o() { return [["", "Zufall"], ...AB.gsgOptionen("zf")]; }, gen: true, wenn: d => d.modus === "saetze" && !d.eigenAn && AB.gsgOptionen("zf").length > 0 },
    { t: "wahl", k: "verben", l: "Verben", o: [["alle", "Gemischt"], ["regel", "Regelmäßig"], ["unregel", "Unregelmäßig"]], gen: true },
    { t: "eigen", k: "formen", l: "Zeitformen", wenn: d => d.modus !== "saetze", html: d => `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="formen">${Object.entries(zfn(d)).map(([v, n]) => `<button data-v="${v}" class="${(d.formen || []).includes(v) ? "an" : ""}">${n}</button>`).join("")}</div>` },
    { t: "eigen", k: "personen", l: "Personen", wenn: d => d.modus !== "saetze", html: d => `<div class="ab-seg mehr raster" style="--sp:3" data-mehrliste="personen">${PERS.map((v, i) => `<button data-v="${v}" class="${(d.personen || ["3s"]).includes(v) ? "an" : ""}" title="${PERS_KOPF[i]}">${PRON_ZEIGE[i]}</button>`).join("")}</div>
      <div class="ab-seg" style="margin-top:6px">${[["Singular", ["1s", "2s", "3s"]], ["Plural", ["1p", "2p", "3p"]], ["Alle", PERS]].map(([n, l]) => `<button data-a="zfPers" data-l="${l.join(",")}">${n}</button>`).join("")}</div>` },
    { t: "wahl", k: "folge", l: "Reihenfolge der Personen", o: [["reihe", "Aufeinander aufbauend (ich, du, er …)"], ["verb", "Ein Verb durch alle Personen"], ["zufall", "Gemischt"]], gen: true, wenn: d => d.modus !== "saetze" && (d.personen || ["3s"]).length > 1 },
    { t: "an", k: "gemischt", l: "Auch andere Formen vorgeben", gen: true, wenn: d => d.modus !== "saetze" },
    { t: "wahl", k: "zfname", l: "Zeitformen benennen", o: [["std", "Präteritum / Perfekt"], ["verg", "1. / 2. Vergangenheit"], ["beide", "Beides (Präteritum (1. Vergangenheitsform))"]], std: "std" },
    { t: "wahl", k: "von", l: "Von", o: d => Object.entries(zfn(d)), gen: true, wenn: d => d.modus === "saetze" && !(AB.gsgIst(d.gsg) && !d.eigenAn) }, { t: "wahl", k: "nach", l: "Nach", o: d => Object.entries(zfn(d)), gen: true, wenn: d => d.modus === "saetze" },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus === "saetze" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 20, gen: true, wenn: d => d.folge !== "verb" || d.modus === "saetze" || (d.personen || ["3s"]).length < 2 },
    { t: "zahl", k: "n", l: "Anzahl Verben", min: 1, max: 10, gen: true, wenn: d => d.folge === "verb" && d.modus !== "saetze" && (d.personen || ["3s"]).length > 1 }, { t: "wuerfel" }],
  eigen: {
    ohne: ["n", "verben"],
    felder: [{ k: "eigenVB", l: "Verben (je Zeile eins)", z: 6, modi: ["tabelle"], platzhalter: "spielen", beispiel: "spielen\nlaufen\nlesen\nmalen" },
      { k: "eigenSZ", l: "Sätze: Verb in [ ] (je Zeile einer)", z: 6, modi: ["saetze"], platzhalter: "Lena [spielen] im Garten.", beispiel: "Lena [spielen] im Garten.\nTim [lesen] ein spannendes Buch.\nDer Hund [laufen] über die Wiese." }],
    hinweis: d => d.modus === "saetze" ? "Das Verb steht in [ ] als Grundform; der Satz handelt von einer Person (er/sie/es)." : "Die Grundform genügt: Auch zusammengesetzte Verben (aufstehen, einkaufen, verstehen) und viele unregelmäßige werden erkannt. Stimmt eine Form nicht, schreibe sie aus: „laufen, läuft, lief, ist gelaufen“.",
    apply(d) {
      d.ev = {}; const fehl = [], sp = d.spalten || ["inf", ...(d.formen || ["praesens", "praeteritum", "perfekt"])];
      if (d.modus === "saetze") { d.items = zeilen(d.eigenSZ).map(z => { const m = /^(.+?)\s*\[([^\]]+)\]\s*(.*?)\.?$/.exec(z), v = m && zfVerb(m[2].trim()); if (!v) { fehl.push(z); return null; } d.ev[v[0]] = v; return { s: [m[1].trim(), v[0], m[3].trim()], von: d.von || "praesens", nach: d.nach || "praeteritum" }; }).filter(Boolean); return fehl; }
      d.spalten = sp; let n = 0;
      d.items = zeilen(d.eigenVB).map(z => { const v = zfVerb(z); if (!v) { fehl.push(z); return null; } d.ev[v[0]] = v; const k = n++; return { v: v[0], sicht: sp.map((_, i) => i === 0 || (!!d.gemischt && (k + i) % 3 === 0)) }; }).filter(Boolean);
      d.items = zfZeilen(d, d.items);
      return fehl;
    },
  },
  aktion: { zfPers(d, ds) { d.personen = ds.l.split(","); AB.B.zeitformen.gen(d); } },
  gen: zfGen,
  render(d, c) {
    if (!d.items) zfGen(d);
    const o = { fam: c.fam, size: c.size * .95 };
    let svg = "", y = 0; const br = [];
    if (d.modus === "saetze") {
      const art = linArt(d, c);
      d.items.forEach((it, i) => {
        const s = satz([{ t: `${i + 1}. `, b: true }, { t: zfSatz(it.s, it.von, d.ev) }, { t: `  → ${zfn(d)[it.nach]}`, grau: true }], { w: c.w, size: c.size, fam: c.fam, y0: y });
        svg += s.svg; y += s.h + 1;
        const Lz = lineatur(art, c.w, 1); svg += gT(y, Lz.svg + (c.loes ? AB.loesAufLinien(zfSatz(it.s, it.nach, d.ev), Lz, art, c) : "")); y += Lz.h + 3; br.push(y);
      });
      return { h: y - 3, svg, br };
    }
    // Tabelle: Grundform | (Person) | gewählte Zeitformen. Haben alle Zeilen dieselbe Person, steht sie im Kopf („3. Pers. Sg. Präsens“),
    // sonst gibt es eine schmale Spalte „Person“ mit dem Pronomen.
    const sp = d.spalten || ["inf", ...(d.formen || [])], pers = d.items.map(it => it.p ?? 2), eine = pers.every(q => q === pers[0]);
    const spalten = eine ? sp.map((k, i) => ({ k, i })) : [{ k: "inf", i: 0 }, { k: "pers", i: -1 }, ...sp.slice(1).map((k, i) => ({ k, i: i + 1 }))];
    const zh = c.size * PT * 1.9;
    const kopf = { inf: "Grundform", pers: "Person", ...zfn(d) };
    const kopfText = k => k === "inf" || k === "pers" || !eine ? kopf[k] : `${PERS_KOPF[pers[0]]} ${kopf[k]}`;
    const formen = d.items.map((it, r) => { const v = d.ev?.[it.v] || V_ALLE[it.v], form = { ...zfFormen(v, pers[r]), pers: PRON_ZEIGE[pers[r]] }; if (it.grp != null && !it.erst) form.inf = ""; return form; });
    // Spaltenbreite nach Platzbedarf (längste Form, mindestens das längste Wort im Kopf); was übrig ist, gleichmäßig verteilen
    const bedarf = spalten.map(s0 => Math.max(...formen.map(f => txtBreite(f[s0.k] || "", o) + 4.5), ...kopfText(s0.k).split(" ").map(w => txtBreite(w, { ...o, size: c.size * .85, b: true }) + 3)));
    const bsum = bedarf.reduce((a, b) => a + b, 0), rest = c.w - bsum;
    const cws = rest >= 0 ? bedarf.map(b0 => b0 + rest / bedarf.length) : bedarf.map(b0 => b0 * c.w / bsum), xs = cws.map((_, i) => cws.slice(0, i).reduce((a, b) => a + b, 0));
    // Köpfe umbrechen statt ineinanderlaufen; Zellen: lange Formen etwas kleiner, notfalls zweizeilig
    const oh = { ...o, size: c.size * .85, b: true }, kt = spalten.map((s0, i) => {
      /* Kopf: umbrechen, an Silben trennen, notfalls verkleinern – nie buchstabenweise zerhacken */
      const k = AB.kopfZeilen(kopfText(s0.k), cws[i] - 2, oh, 4), lh = k.size * PT * 1.15;
      return { h: k.z.length * lh, svg: k.z.map((t, j) => txt(xs[i] + cws[i] / 2, j * lh + k.size * PT * .8, t, { ...oh, size: k.size, anchor: "mitte" })).join("") };
    });
    const kh = Math.max(zh, ...kt.map(t => t.h + 2.4));
    spalten.forEach((_, i) => { svg += S.rect(xs[i], 0, cws[i], kh, { fill: "#eef1f4", d: .35 }) + `<g transform="translate(0 ${r2((kh - kt[i].h) / 2)})">${kt[i].svg}</g>`; });
    y = kh;
    // eine Schriftgröße je Spalte: lange Formen machen die ganze Spalte etwas kleiner (nicht nur einzelne Zellen)
    const spGr = spalten.map((s0, i) => Math.min(o.size, ...formen.map(f => { const tb = txtBreite(f[s0.k] || "", o); return tb > cws[i] - 4 ? Math.max(o.size * .8, o.size * (cws[i] - 4) / tb) : o.size; }),
      /* jedes einzelne Wort (z. B. „schreibt“) muss ungetrennt passen – dafür notfalls bis zur halben Größe */
      ...formen.flatMap(f => String(f[s0.k] || "").split(/\s+/).filter(Boolean).map(w => { const tb = txtBreite(w, o); return tb > cws[i] - 4 ? Math.max(o.size * .5, o.size * (cws[i] - 4) / tb) : o.size; }))));
    d.items.forEach((it, r) => {
      const form = formen[r];
      const zellen = spalten.map((s0, i) => { const t = form[s0.k], cw = cws[i], sz = spGr[i]; return satz(t, { w: cw - 4, size: sz, fam: c.fam, lh: 1.1, x0: xs[i] + 2, y0: 0, farbe: s0.i < 0 || it.sicht[s0.i] ? undefined : L }); });
      const rh = Math.max(zh, ...zellen.map(t => t.h + 2.4));
      const leer = r ? -1 : spalten.findIndex(s0 => s0.i >= 0 && !it.sicht[s0.i]);   // Beispiel = ganze erste Form („er findet“)
      if (leer >= 0) svg += `<rect data-bsp="1" x="${r2(xs[leer])}" y="${r2(y)}" width="${r2(cws[leer])}" height="${r2(rh)}" fill="none" stroke="none"/>`;
      spalten.forEach((s0, i) => { const vis = s0.i < 0 || it.sicht[s0.i]; svg += S.rect(xs[i], y, cws[i], rh, { d: .3 }); if (vis || c.loes) svg += `<g transform="translate(0 ${r2(y + (rh - zellen[i].h) / 2)})">${zellen[i].svg}</g>`; });
      if (it.grp != null && it.erst && r > 0) svg += S.linie(0, y, c.w, y, { d: .7, farbe: FARBE.tinte });
      y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
});

/* =====================================================================
   Wörtliche Rede: Satzzeichen ergänzen oder Begleitsatz umstellen
   ===================================================================== */
const REDEN = [["Mia", "sagt", "Ich komme gleich", "."], ["Tim", "fragt", "Kommst du mit", "?"], ["Oma", "ruft", "Pass auf", "!"], ["Ben", "flüstert", "Das ist ein Geheimnis", "."],
  ["Lea", "fragt", "Wo ist mein Stift", "?"], ["Papa", "sagt", "Das Essen ist fertig", "."], ["Ali", "ruft", "Wir haben gewonnen", "!"], ["die Lehrerin", "fragt", "Wer weiß die Antwort", "?"],
  ["Emma", "antwortet", "Ich weiß es", "."], ["Jonas", "schreit", "Hilfe", "!"], ["Mama", "sagt", "Zieh deine Jacke an", "."], ["Paul", "fragt", "Darf ich mitspielen", "?"],
  ["der Hund", "bellt", "Wuff", "!"], ["Lina", "erzählt", "Gestern war ich im Zoo", "."], ["Opa", "fragt", "Wer hat meine Brille gesehen", "?"]];
const RD_ANW = { zeichen: "Setze die Satzzeichen der wörtlichen Rede ein.", umstellen: "Stelle den Begleitsatz nach hinten. Schreibe den Satz neu." };
const vorne = ([w, v, r, z]) => `${gross(w)} ${v}: „${r}${z}“`;
const hinten = ([w, v, r, z]) => `„${r}${z === "." ? "" : z}“, ${v} ${w}.`;
function redeGen(d) { standards(d, RD_ANW, d.modus || "zeichen"); d.items = mischen(REDEN).slice(0, d.n || 6).map(r => ({ r, vorn: d.stellung === "hinten" ? false : d.stellung === "vorne" ? true : Math.random() < .5 })); }
baustein("rede", {
  name: "Wörtliche Rede", kat: "deutsch", such: "wörtliche rede anführungszeichen redezeichen begleitsatz satzzeichen doppelpunkt komma",
  ic: "M5 7c0-1.5 1-2 2-2M9 7c0-1.5 1-2 2-2M4 12h16M4 17h10",
  neu: () => ({ anw: RD_ANW.zeichen, modus: "zeichen", stellung: "gemischt", n: 6 }),
  anw: RD_ANW.zeichen,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["zeichen", "Satzzeichen einsetzen"], ["umstellen", "Begleitsatz umstellen"]], gen: true },
    { t: "wahl", k: "stellung", l: "Begleitsatz", o: [["vorne", "Vorne"], ["hinten", "Hinten"], ["gemischt", "Gemischt"]], gen: true, wenn: d => d.modus === "zeichen" },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus === "umstellen" }, { t: "zahl", k: "sh", l: "Kästchengröße (mm, 0 = passend)", min: 0, max: 15, gruppe: "aussehen", wenn: d => d.modus === "zeichen" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 15, gen: true }, { t: "wuerfel" }],
  eigen: {
    ohne: ["n", "stellung"],
    felder: [{ k: "eigenRD", l: "Sätze mit wörtlicher Rede (je Zeile einer)", z: 6, platzhalter: "Mia sagt: „Ich komme gleich.“", beispiel: "Mia sagt: „Ich komme gleich.“\n„Kommst du mit?“, fragt Tim.\nOma ruft: „Pass auf!“" }],
    hinweis: "Schreibe die Sätze fertig, mit Anführungszeichen und Satzzeichen. Vorangestellter und nachgestellter Begleitsatz werden erkannt.",
    apply(d) {
      const fehl = [], art = w => /^(der|die|das|ein|eine)\s/i.test(w) ? w[0].toLowerCase() + w.slice(1) : w;
      d.items = zeilen(d.eigenRD).map(z => {
        let m = /^(.+?)\s+(\S+):\s*[„"“](.+?)([.!?]?)[“"”]\s*$/.exec(z), vorn = true;
        if (!m) { const h = /^[„"“](.+?)([.!?]?)[“"”],?\s+(\S+)\s+(.+?)\.?\s*$/.exec(z); if (h) { m = [0, h[4], h[3], h[1], h[2]]; vorn = false; } }
        if (!m) { fehl.push(z); return null; }
        return { r: [art(m[1].trim()), m[2], m[3].trim(), m[4] || "."], vorn };
      }).filter(Boolean); return fehl;
    },
  },
  gen: redeGen,
  render(d, c) {
    if (!d.items) redeGen(d);
    let svg = "", y = 0; const br = [], kb = +d.sh > 0 ? Math.max(4, +d.sh) / 1.2 : c.size * PT * 1.25;
    d.items.forEach((it, i) => {
      const [w, v, r, zz] = it.r;
      if (d.modus === "umstellen") {
        const s = satz([{ t: `${i + 1}. `, b: true }, { t: vorne(it.r) }], { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += s.svg; y += s.h + 1;
        const art = linArt(d, c), Lz = lineatur(art, c.w, 1); svg += gT(y, Lz.svg + (c.loes ? AB.loesAufLinien(hinten(it.r), Lz, art, c) : "")); y += Lz.h + 3; br.push(y);
        return;
      }
      // Kästchen für jede Zeichengruppe
      const box = l => ({ box: kb * (l.length > 1 ? 1.8 : 1.2), loes: l });
      const sp = { t: " " };
      const runs = it.vorn ? [{ t: `${i + 1}. `, b: true }, { t: `${gross(w)} ${v}` }, sp, box(":„"), sp, { t: r }, sp, box(zz + "“")]
        : [{ t: `${i + 1}. `, b: true }, box("„"), sp, { t: r }, sp, box(zz === "." ? "“," : zz + "“,"), sp, { t: `${v} ${w}` }, sp, box(".")];
      const s = satz(runs, { w: c.w, size: c.size, fam: c.fam, y0: y, lh: +d.sh > 0 ? Math.max(1.8, (+d.sh + 3) / (c.size * PT)) : 1.8, loes: c.loes, boxH: +d.sh || 0 });
      if (!i) svg += `<rect data-bsp="1" x="${r2(0)}" y="${r2(y)}" width="${r2(c.w)}" height="${r2(s.h)}" fill="none" stroke="none"/>`; // Beispiel = ganzer erster Satz
      svg += s.svg; y += s.h + 1; br.push(y);
    });
    return { h: y, svg, br };
  },
});

/* =====================================================================
   Wortfeld: Wortigel mit treffenden Wörtern
   ===================================================================== */
const WORTFELDER = {
  sagen: ["rufen", "flüstern", "fragen", "antworten", "schreien", "erzählen", "erklären", "murmeln", "brüllen", "meinen", "behaupten", "jubeln"],
  gehen: ["laufen", "rennen", "schleichen", "hüpfen", "schlendern", "spazieren", "stolpern", "wandern", "eilen", "humpeln", "trippeln", "stapfen"],
  sehen: ["schauen", "gucken", "betrachten", "beobachten", "entdecken", "starren", "blicken", "erkennen", "zuschauen", "anschauen"],
  essen: ["futtern", "naschen", "kauen", "knabbern", "schlingen", "schlecken", "probieren", "verspeisen", "mampfen"],
  lachen: ["kichern", "grinsen", "lächeln", "schmunzeln", "prusten", "glucksen", "strahlen"],
  machen: ["bauen", "basteln", "malen", "kochen", "backen", "schreiben", "reparieren", "herstellen", "erledigen"],
};
/* Wortfelder aus dem Duden Grundschulwörterbuch (wortfelder-daten.js); die eigene kleine Liste oben nur, wenn das Buch ausgeblendet ist */
const WF_GWB = () => AB.quelleAus?.("gwb") ? [] : AB.WORTFELDER_GWB || [];
const wfWoerter = (k, alle) => { const r = WF_GWB().find(x => x[0] === k); return r ? r[1].filter((w, i) => alle || r[4][i] === "1") : WORTFELDER[k] || []; };
const wfGruppen = () => { const l = WF_GWB(); if (!l.length) return [["Wortfelder", Object.keys(WORTFELDER).map(k => [k, k])]];
  return ["Verben", "Adjektive", "Nomen", "Zeit und Häufigkeit"].map(g => [g, l.filter(r => r[3] === g).map(r => [r[0], r[0]])]).filter(g => g[1].length); };
AB.wfWoerter = wfWoerter; AB.wfGruppen = wfGruppen;   // auch als Wortspeicher in „Schreibplan“ und „Sätze umschreiben“
/* eigene Auswahl der Wörter je Wortfeld (Knöpfe am Baustein); gilt nur für das Wortfeld, zu dem sie gehört */
const wfAuswahl = d => { const alle = wfWoerter(d.wort, true); if (d.wfFeld !== d.wort || d.wfAlleV !== !!d.wfAlle || !(d.wfWahl || []).some(w => alle.includes(w))) { d.wfWahl = wfWoerter(d.wort, d.wfAlle); d.wfFeld = d.wort; d.wfAlleV = !!d.wfAlle; } return d.wfWahl.filter(w => alle.includes(w)); };
/* Die Aufgabenstellung muss ohne Erklärung verständlich sein: Gesucht sind Wörter zum Wort in der Mitte (früher nur „Finde Wörter, die besser passen.“) */
const WF_ANW = { finden: "Finde Wörter, die etwas Ähnliches bedeuten wie das Wort in der Mitte.", wahl: "Welche Wörter bedeuten etwas Ähnliches wie das Wort in der Mitte? Schreibe die Wörter auf." };
const WF_ALT = "Finde Wörter, die besser passen.";
AB.festeTexte = [...(AB.festeTexte || []), ...Object.values(WF_ANW)];
function wortfeldGen(d) { if (!d.anw || d.anw === WF_ALT || Object.values(WF_ANW).includes(d.anw)) d.anw = WF_ANW[d.vorgeben ? "wahl" : "finden"]; const ws = wfAuswahl(d); d.wahl = mischen(ws).slice(0, d.strahlen || 8); }
baustein("wortfeld", {
  name: "Wortfeld", kat: "deutsch", such: "wortfeld wortigel treffende verben sagen gehen sehen wortschatz schreiben",
  ic: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8",
  neu: () => ({ anw: WF_ANW.finden, wort: "sagen", strahlen: 8, vorgeben: false }),
  anw: WF_ANW.finden,
  f: [{ t: "katwahl", k: "wort", l: "Wortfeld", get o() { return wfGruppen(); }, gen: true },
    { t: "zahl", k: "strahlen", l: "Strahlen", min: 4, max: 12, gen: true },
    { t: "an", k: "wfAlle", l: "Auch seltene Wörter", gen: true, wenn: () => WF_GWB().length > 0 },
    { t: "eigen", k: "wfWahl", l: "Wörter", wenn: () => WF_GWB().length > 0, html: d => { const an = new Set(wfAuswahl(d)); return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="wfWahl">${wfWoerter(d.wort, true).map(w => `<button data-v="${AB.x(w)}" class="${an.has(w) ? "an" : ""}">${AB.x(w)}</button>`).join("")}</div>`; } }, { t: "an", k: "vorgeben", l: "Wörter zur Auswahl zeigen" }, { t: "wuerfel" }],
  eigen: {
    ohne: ["wort", "strahlen"],
    felder: [{ k: "eigenWF", l: "Wort in der Mitte, darunter die Wörter (je Zeile eins)", z: 8, platzhalter: "sagen", beispiel: "sagen\nrufen\nflüstern\nfragen\nantworten\nschreien\nerzählen\nmurmeln" }],
    hinweis: "Die erste Zeile steht in der Mitte, die übrigen werden die Strahlen (höchstens zwölf).",
    apply(d) { const z = zeilen(d.eigenWF); d.wortE = z[0] || "Wort"; d.wahl = z.slice(1, 13); return []; },
  },
  gen: wortfeldGen,
  render(d, c) {
    if (!d.wahl) wortfeldGen(d);
    const wort = d.eigenAn && d.wortE ? d.wortE : d.wort;
    const n = d.wahl.length, rx = Math.max(20, Math.min(70, c.w / 2 - 38)), H = 78, cx = c.w / 2, cy = H / 2, o = { fam: c.fam, size: c.size };
    let svg = "";
    const ew = txtBreite(wort, { ...o, b: true }) + 10;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + i * 2 * Math.PI / n, ex = cx + Math.cos(a) * rx, ey = cy + Math.sin(a) * (H / 2 - 5);
      /* unten steht das Wort über der Linie: der Strahl endet vor dem Wort */
      const auf = Math.sin(a) > .3 && Math.abs(Math.cos(a)) < .75 ? c.size * .85 * PT + 1 : 0;
      svg += S.linie(cx + Math.cos(a) * ew / 2, cy + Math.sin(a) * 7, ex - Math.cos(a) * 2, ey - Math.sin(a) * 2 - auf, { d: .35 });
      const lx = Math.abs(Math.cos(a)) < .3 ? ex - 17 : Math.cos(a) > 0 ? ex : ex - 34;
      svg += S.linie(lx, ey + 1, lx + 34, ey + 1, { d: .3 });
      if (c.loes) svg += txt(lx + 17, ey, d.wahl[i], { ...o, size: c.size * .85, anchor: "mitte", farbe: L });
    }
    svg += `<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(ew / 2)}" ry="7" fill="#fff8de" stroke="#e0a400" stroke-width=".5"/>` + txt(cx, cy + 1.8, wort, { ...o, b: true, anchor: "mitte" });
    let h = H + 4;
    if (d.vorgeben) { const andere = mischen((WF_GWB().length ? WF_GWB().map(r => [r[0], wfWoerter(r[0])]) : Object.entries(WORTFELDER)).filter(([k]) => k !== wort).flatMap(([, w]) => w).filter(w => !d.wahl.includes(w))).slice(0, 3); const kk = kaertchen(mischen([...d.wahl, ...andere]), h + 1, c); svg += kk.svg; h += kk.h + 1; }
    return { h, svg, br: [h] };
  },
});

/* =====================================================================
   Reime
   ===================================================================== */
const REIME = [["Maus", "Haus"], ["Hund", "Mund"], ["Kind", "Wind"], ["Tasche", "Flasche"], ["Kanne", "Tanne"], ["Fisch", "Tisch"], ["Rose", "Hose"], ["Nase", "Hase"], ["Bein", "Schwein"], ["Ball", "Stall"],
  ["Baum", "Traum"], ["Sonne", "Tonne"], ["Hand", "Sand"], ["Brille", "Grille"], ["Katze", "Tatze"], ["Keller", "Teller"], ["Socke", "Glocke"], ["Biene", "Schiene"], ["Topf", "Kopf"], ["Hahn", "Zahn"],
  ["Wurm", "Turm"], ["Schnecke", "Decke"], ["Mücke", "Brücke"], ["Igel", "Spiegel"], ["Lampe", "Rampe"], ["Feder", "Leder"]];
const RM_ANW = { verbinden: "Verbinde die Reimwörter.", ergaenzen: "Ergänze das Reimwort.", finden: "Finde ein Reimwort." };
function reimGen(d) { standards(d, RM_ANW, d.modus || "verbinden"); const ps = mischen(REIME).slice(0, d.n || 6); d.paare = ps; d.rechts = mischen(ps.map(p => p[1])); }
baustein("reime", {
  name: "Reime", kat: "deutsch", such: "reime reimwörter reimen verbinden phonologische bewusstheit",
  ic: "M5 7h5M5 12h5M5 17h5M14 7h5M14 12h5M14 17h5M10 7l4 5M10 12l4 5M10 17l4-10",
  neu: () => ({ anw: RM_ANW.verbinden, modus: "verbinden", n: 6 }),
  anw: RM_ANW.verbinden,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["verbinden", "Verbinden"], ["ergaenzen", "Ergänzen"], ["finden", "Frei finden"]], gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 12, gen: true }, { t: "wuerfel" }],
  eigen: {
    mischt: true,
    felder: [{ k: "eigenRM", l: "Reimpaare (je Zeile ein Paar)", z: 7, platzhalter: "Maus - Haus", beispiel: "Maus - Haus\nHund - Mund\nKind - Wind\nTasche - Flasche" }],
    hinweis: "Je Zeile zwei Reimwörter, getrennt durch Strich oder Komma. Beim Verbinden steht die rechte Spalte durchmischt.",
    apply(d) {
      const fehl = []; d.paare = zeilen(d.eigenRM).map(z => { const q = z.split(/\s*(?:,|;|–|-|=)\s*/).filter(Boolean); if (q.length !== 2) { fehl.push(z); return null; } return q; }).filter(Boolean);
      let r; do r = mischen(d.paare.map(p => p[1])); while (d.paare.length > 2 && r.every((w, i) => w === d.paare[i][1])); d.rechts = r; return fehl;
    },
  },
  gen: reimGen,
  render(d, c) {
    if (!d.paare) reimGen(d);
    const o = { fam: c.fam, size: c.size }, zh = c.size * PT * 2.1;
    let svg = "";
    if (d.modus === "verbinden") {
      const xl = c.w * .3, xr = c.w * .7;
      d.paare.forEach((p, i) => {
        const y = i * zh + zh * .62;
        svg += txt(xl - 4, y, p[0], { ...o, anchor: "rechts" }) + S.kreis(xl, y - 1.2, .9, { fill: FARBE.linie, farbe: "none" });
        svg += S.kreis(xr, y - 1.2, .9, { fill: FARBE.linie, farbe: "none" }) + txt(xr + 4, y, d.rechts[i], o);
        if (c.loes) { const j = d.rechts.indexOf(p[1]); svg += S.linie(xl, y - 1.2, xr, j * zh + zh * .62 - 1.2, { farbe: L, d: .45 }); }
      });
    } else {
      const sp = 2, cw = c.w / sp, pro = Math.ceil(d.paare.length / sp);
      d.paare.forEach((p, i) => {
        const x = Math.floor(i / pro) * cw, y = (i % pro) * zh + zh * .62, w0 = p[0] + "  –  ", tw = txtBreite(w0, o);
        svg += txt(x, y, w0, o);
        if (d.modus === "ergaenzen") { const a = p[1][0], aw = txtBreite(a, o); svg += txt(x + tw, y, a, o); const lw = Math.max(14, txtBreite(p[1].slice(1), o) + 6); svg += S.linie(x + tw + aw + .5, y + 1, x + tw + aw + lw, y + 1, { d: .3 }); if (c.loes) svg += txt(x + tw + aw + 1, y, p[1].slice(1), { ...o, farbe: L }); }
        else { svg += S.linie(x + tw, y + 1, x + cw - 6, y + 1, { d: .3 }); if (c.loes) svg += txt(x + tw + 1, y, p[1], { ...o, farbe: L }); }
      });
      return { h: Math.ceil(d.paare.length / sp) * zh, svg, br: Array.from({ length: Math.ceil(d.paare.length / sp) }, (_, i) => (i + 1) * zh) };
    }
    return { h: d.paare.length * zh, svg, br: [d.paare.length * zh] };
  },
});

/* =====================================================================
   Lesetraining: Silbenteppich und Lesepyramide
   ===================================================================== */
const SILB_KONS = ["M", "L", "R", "S", "N", "T", "W", "F", "H", "B", "D", "K", "P", "G", "Sch", "Fl", "Kr", "Br"];
function lesenGen(d) {
  if (d.modus === "teppich") {
  const kons = (d.kons || "M L S R").split(/[\s,]+/).filter(Boolean), vok = d.zwielaut ? ["a", "e", "i", "o", "u", "au", "ei", "eu"] : ["a", "e", "i", "o", "u"];
    d.raster = Array.from({ length: d.reihen || 6 }, (_, i) => Array.from({ length: d.spalten || 6 }, () => (d.gemischt ? wahl(kons) : kons[i % kons.length]) + wahl(vok)));
  }
}
baustein("lesetraining", {
  name: "Lesetraining", kat: "deutsch", such: "silbenteppich lesepyramide blitzlesen lesen üben leseflüssigkeit silben",
  ic: "M4 5h4v4H4zM10 5h4v4h-4zM16 5h4v4h-4zM4 11h4v4H4zM10 11h4v4h-4zM9 19h6",
  neu: () => ({ anw: "Lies die Silben laut vor.", modus: "teppich", kons: "M L S R", reihen: 6, spalten: 6, zwielaut: false, gemischt: false, text: "Der Hund\nDer Hund spielt\nDer Hund spielt im Garten.\nDer kleine Hund spielt im Garten." }),
  anw: "Lies die Silben laut vor.",
  f: [{ t: "wahl", k: "modus", l: "Art", o: [["teppich", "Silbenteppich"], ["pyramide", "Lesepyramide"]], gen: true },
    { t: "text", k: "kons", l: "Anlaute (mit Leerzeichen)", gen: true, wenn: d => d.modus === "teppich" },
    { t: "an", k: "zwielaut", l: "Auch au, ei, eu", gen: true, wenn: d => d.modus === "teppich" }, { t: "an", k: "gemischt", l: "Anlaute mischen", gen: true, wenn: d => d.modus === "teppich" },
    { t: "zahl", k: "reihen", l: "Reihen", min: 2, max: 12, gen: true, wenn: d => d.modus === "teppich" }, { t: "zahl", k: "spalten", l: "Spalten", min: 3, max: 10, gen: true, wenn: d => d.modus === "teppich" },
    { t: "lang", k: "text", l: "Zeilen (je Zeile wird es länger)", zeilen: 6, wenn: d => d.modus === "pyramide" }, { t: "wuerfel", wenn: d => d.modus === "teppich" }],
  gen: lesenGen,
  render(d, c) {
    if (d.modus === "pyramide") {
      let y = 0, svg = ""; const br = [];
      zeilen(d.text).forEach(zl => { const s = satz(zl, { w: c.w, size: c.size * 1.15, fam: c.fam, y0: y, align: "mitte", lh: 1.7 }); svg += s.svg; y += s.h; br.push(y); });
      return { h: y, svg, br };
    }
    if (!d.raster) lesenGen(d);
    const sp = d.raster[0].length, cw = Math.min(26, c.w / sp), ch = 11, ox = (c.w - sp * cw) / 2;
    let svg = "";
    d.raster.forEach((reihe, i) => reihe.forEach((s, j) => { svg += S.rect(ox + j * cw, i * ch, cw, ch, { d: .3, fill: (i + j) % 2 ? "#fff" : "#f4f7fb" }) + txt(ox + j * cw + cw / 2, i * ch + ch * .7, s, { fam: c.fam, size: c.size * 1.25, anchor: "mitte" }); }));
    return { h: d.raster.length * ch, svg, br: d.raster.map((_, i) => (i + 1) * ch) };
  },
});
void SILB_KONS;

/* =====================================================================
   Geschichte ordnen: Sätze nummerieren
   ===================================================================== */
const ORDNEN = {
  zaehne: { name: "Zähne putzen", text: "Paul nimmt seine Zahnbürste.\nEr drückt Zahnpasta auf die Bürste.\nDann putzt er gründlich seine Zähne.\nDanach spült er den Mund mit Wasser aus.\nZum Schluss stellt er die Zahnbürste in den Becher." },
  kresse: { name: "Kresse säen", text: "Mia legt Watte in eine Schale.\nSie macht die Watte mit Wasser feucht.\nDann streut sie Kressesamen darauf.\nJeden Tag gießt sie die Kresse ein bisschen.\nNach einer Woche kann sie die Kresse ernten." },
  /* Heitmann (2008), Lernwerkstatt Märchen, Fabeln & Sagen (Kohl), S. 33 – Reihenfolge nach der Lösung S. 61; „hört“ → „hörte“ berichtigt */
  "loewe-maus": { name: "Der Löwe und die Maus (Fabel)", text: "Ein Löwe lag im Gras und schlief.\nNun kroch eine Maus in das Fell des Löwen und weckte den König der Tiere.\nDer Löwe wurde böse, er schnappte sich die Maus mit seinen Tatzen.\nDie Maus sprach: „Lass mich am Leben, ich werde mich dafür erkenntlich zeigen.“\n„Da muss ich lachen“, entgegnete der Löwe.\nAber er verschonte das Nagetier und ließ es laufen.\nNach einigen Tagen hörte die Maus auf einmal, wie der Löwe brüllte.\nVerzweifelt war der Löwe gefangen in einem Netz, das ein Jäger ausgelegt hatte.\nSehr geschickt nagte die Maus am Netz, sodass der Löwe bald frei war.\nDer Herrscher der Tiere bedankte sich und verschwand." },
  schneemann: { name: "Der Schneemann", text: "In der Nacht hat es viel geschneit.\nNach dem Frühstück laufen Ben und Lea in den Garten.\nSie rollen drei große Schneekugeln.\nDann setzen sie die Kugeln aufeinander.\nZum Schluss bekommt der Schneemann eine Möhre als Nase." },
};
function ordnenGen(d) { if (d.geschichte !== "eigen" && ORDNEN[d.geschichte]) d.text = ORDNEN[d.geschichte].text; const zs = zeilen(d.text); let r; do r = mischen(zs.map((_, i) => i)); while (zs.length > 2 && r.every((v, i) => v === i)); d.reihe = r; }
baustein("ordnen", {
  name: "Geschichte ordnen", kat: "deutsch", such: "geschichte ordnen reihenfolge nummerieren sätze ablauf handlungsfolge lesen",
  ic: "M4 6h2M4 12h2M4 18h2M9 6h11M9 12h11M9 18h11",
  neu: () => ({ anw: "In welcher Reihenfolge passiert es? Nummeriere.", geschichte: "zaehne", text: ORDNEN.zaehne.text }),
  anw: "In welcher Reihenfolge passiert es? Nummeriere.",
  f: [{ t: "wahl", k: "geschichte", l: "Geschichte", o: [...Object.entries(ORDNEN).map(([k, v]) => [k, v.name]), ["eigen", "Eigene Sätze"]], gen: true },
    { t: "lang", k: "text", l: "Sätze in der richtigen Reihenfolge (je Zeile einer)", zeilen: 7, gen: true, wenn: d => d.geschichte === "eigen" }, { t: "wuerfel", l: "Neu mischen" }],
  gen: ordnenGen,
  render(d, c) {
    if (!d.reihe) ordnenGen(d);
    const zs = zeilen(d.text), kb = 7;
    let svg = "", y = 0; const br = [];
    d.reihe.forEach(i => {
      const s = satz(zs[i] || "", { w: c.w - kb - 4, size: c.size, fam: c.fam, x0: kb + 4, y0: y, lh: 1.5 });
      const h = Math.max(s.h, kb + 1);
      svg += S.rect(0, y + (h - kb) / 2 - .5, kb, kb, { d: .4, rx: 1 }) + (c.loes ? txt(kb / 2, y + (h - kb) / 2 - .5 + kb * .75, String(i + 1), { fam: c.fam, size: c.size, anchor: "mitte", farbe: L }) : "") + s.svg;
      y += h + 2; br.push(y);
    });
    return { h: y - 2, svg, br };
  },
});

/* =====================================================================
   Dosendiktat: Satzstreifen zum Ausschneiden
   ===================================================================== */
baustein("dosendiktat", {
  name: "Dosendiktat", kat: "deutsch", such: "dosendiktat laufdiktat diktat satzstreifen ausschneiden abschreiben rechtschreibung",
  ic: "M4 6h16M4 12h16M4 18h16M6 4l2 4M6 8l2-4",
  neu: () => ({ anw: "", text: "Im Herbst werden die Blätter bunt.\nDer Wind weht sie von den Bäumen.\nDie Kinder sammeln Kastanien.\nSie basteln lustige Tiere daraus.", nummern: true }),
  anw: "",
  blatt: () => AB.BOGEN_BLATT(6),
  f: [{ t: "lang", k: "text", l: "Sätze (je Zeile ein Streifen)", zeilen: 8 }, { t: "an", k: "nummern", l: "Streifen nummerieren" },
    { t: "an", k: "wuerfel", l: "Würfeldiktat (Würfelaugen statt Nummern, höchstens 6 Sätze)" }],
  render(d, c) {
    const zs = zeilen(d.text);
    // Würfeldiktat: vor jedem Streifen ein Würfel mit 1 bis 6 Augen
    const AUGEN = [[[.5, .5]], [[.25, .25], [.75, .75]], [[.25, .25], [.5, .5], [.75, .75]], [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]]];
    const wue = (x, y, n, g) => S.rect(x, y, g, g, { d: .4, rx: g * .18 }) + (AUGEN[n] || []).map(([a, b]) => S.kreis(x + a * g, y + b * g, g * .09, { fill: "#222", farbe: "none" })).join("");
    /* Satzstreifen als Ausschneidebogen auf dem Papierraster: alle Streifen gleich hoch, nur quer durchschneiden */
    const g = c.size * PT * 1.5, wue6 = !!d.wuerfel, l = wue6 ? zs.slice(0, 6) : zs;
    const text = (zl, i) => (wue6 || d.nummern === false ? "" : `${i + 1}. `) + zl;
    const setze = (zl, i, w) => satz(text(zl, i), { w: w - (wue6 ? g + 6 : 0), size: c.size * 1.1, fam: c.fam, x0: wue6 ? g + 6 : 0, y0: 0, lh: 1.5 });
    const B0 = AB.bogen(c, d), bw = AB.bogenKasten(c, d, 1, 1).w;
    const hoch = Math.max(g, ...l.map((zl, i) => setze(zl, i, bw).h)) + 2;
    const reihen = Math.max(1, Math.floor((B0.ok ? B0.H : B0.Hc) / (hoch + (B0.ok ? 2 * B0.m : 6))));
    return AB.kartenBogen(c, d, 1, reihen, l.length, (i, w, h) => {
      const s2 = setze(l[i], i, w), dy = (h - Math.max(s2.h, wue6 ? g : 0)) / 2;
      return `<g transform="translate(0 ${r2(dy)})">${wue6 ? wue(2, Math.max(0, (s2.h - g) / 2), i, g) : ""}${s2.svg}</g>`;
    });
  },
});
})();
