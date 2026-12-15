/* Arbeitsblatt – Regeln für Deutsch (Merkkästen) nach Duden „Die Grundschulgrammatik“ (gsg, 2013) und
   „So schreibe ich fehlerfrei“ (ssf, 2016). Drei Wege aufs Blatt:
   1. Schalter „Merkkasten“ an den Deutsch-Bausteinen: die Regel zum gewählten Modus steht über der Aufgabe.
   2. Baustein „Regel“ (nur über die Sammlung „Arbeitsblätter“ → Ansicht „Regeln“ eines Bereichs, nicht in der Liste).
   3. Themenseiten schlagen ein Blatt mit Merkkasten vor (vorschlaege.js).
   Titel und Text werden übersetzt (sprachen-neu-duden.js), das Beispiel bleibt deutsch. Beleg (q, s) steht nur hier. */
(() => {
"use strict";
const { satz, S, PT, r2, baustein } = AB;
const GELB = "#e0a400", HELL = "#fff8de";

/* Wortarten-Farben für alle Deutsch-Bausteine (an- und abschaltbar). Recherche 15.12.2026: Üblich in Grundschulen sind
   Nomen blau, Verben rot, Adjektive grün (z. B. Landesbildungsserver BW, ISB Bayern). Die übrigen Wortarten folgen
   den Montessori-Wortartensymbolen, wo das nicht mit Blau/Rot/Grün kollidiert: Artikel als Begleiter des Nomens hellblau
   (Montessori: kleine blaue Pyramide; Bayern unterstreicht Nomen, Artikel und Pronomen blau), Pronomen violett, Adverb orange
   (Beiwort zum Verb, nahe Rot), Konjunktion rosa. Präposition (Montessori grün) braun, weil Grün schon das Adjektiv ist;
   Zahlwort hellgrün (Zahladjektiv, nahe dem Adjektiv). */
const WF = AB.WORTART_FARBEN = {
  N: ["Nomen", "#2d6cdf"], Ar: ["Artikel", "#6aa8f2"], Pr: ["Pronomen", "#8e44ad"],
  V: ["Verb", "#e5484d"], Av: ["Adverb", "#f08c00"],
  A: ["Adjektiv", "#22a35a"], Z: ["Zahlwort", "#7cc35b"],
  P: ["Präposition", "#9a6b3f"], K: ["Konjunktion", "#d6336c"],
};
/* Fachwörter im Regeltext, die farbig werden */
const BEGRIFF = [[/^(Nomen|Namenw(ö|o)rt(er)?)$/, "N"], [/^(Artikel|Begleiter)$/, "Ar"], [/^Pronomen$/, "Pr"], [/^Verb(en|s)?$/, "V"], [/^Adverb(ien)?$/, "Av"],
  [/^Adjektiv(e|en)?$/, "A"], [/^Zahlw(ö|o)rt(er)?$/, "Z"], [/^Präposition(en)?$/, "P"], [/^Konjunktion(en)?$/, "K"], [/^Bindew(ö|o)rt(er)?$/, "K"], [/^Personalpronomen$/, "Pr"], [/^Possessivpronomen$/, "Pr"]];
/* Text → Läufe: Fachwörter farbig und fett; im Beispiel {N|Wort} farbig */
const farbLaeufe = (t, an, beispiel, fett = false) => {
  const runs = [], aus = Array.isArray(an) ? an : null, ein = k => an && !(aus && aus.includes(k));
  if (beispiel) {
    let r; const re = /\{(\w+)\|([^}]*)\}/g; let p = 0;
    while ((r = re.exec(t))) { if (r.index > p) runs.push({ t: t.slice(p, r.index), i: true, farbe: "#3d4a57" }); runs.push({ t: r[2], i: true, ziel: WF[r[1]] ? r[1] : null, ...(ein(r[1]) && WF[r[1]] ? { farbe: WF[r[1]][1], b: true } : { farbe: "#3d4a57" }) }); p = re.lastIndex; }
    if (p < t.length) runs.push({ t: t.slice(p), i: true, farbe: "#3d4a57" });
    return runs;
  }
  for (const teil of t.split(/(\s+|[,.:;?!()])/)) { if (!teil) continue; const k = BEGRIFF.find(([re]) => re.test(teil));
    runs.push(k ? { t: teil, ziel: k[1], ...(ein(k[1]) ? { b: true, farbe: WF[k[1]][1] } : fett ? { b: true } : {}) } : fett ? { t: teil, b: true } : { t: teil }); }
  return runs;
};
const ohneMarken = t => String(t || "").replace(/\{\w+\|([^}]*)\}/g, "$1");
AB.ohneWortartMarken = ohneMarken;

/* id: { titel, text, bsp, bereich, gruppe, q, s } – Text möglichst nah am Merksatz des Buchs */
const R = AB.REGELN = {
  "nomen-gross": { titel: "Nomen", text: "Nomen schreibt man mit großem Anfangsbuchstaben. Mit Nomen bezeichnet man Lebewesen, Pflanzen und Gegenstände. Es gibt auch Nomen für etwas, das man fühlt, denkt oder sich nur vorstellt.",
    bsp: "{Ar|die} {N|Spinne}, {Ar|das} {N|Buch}, {N|Berlin}, {Ar|die} {N|Freude}, {Ar|der} {N|Traum}", bereich: "Sprache untersuchen", gruppe: "Nomen", q: "gsg", s: "8–9" },
  "nomen-artikel": { titel: "Der Artikel zeigt das Geschlecht", text: "Jedes Nomen hat ein Geschlecht: männlich, weiblich oder sächlich. Man erkennt es an seinem Artikel (Begleiter).",
    bsp: "{Ar|der} {N|Kater}, {Ar|die} {N|Kiste}, {Ar|das} {N|Bild}", bereich: "Sprache untersuchen", gruppe: "Nomen", q: "gsg", s: "10" },
  "nomen-zusammen": { titel: "Zusammengesetzte Nomen", text: "Zusammengesetzte Nomen bestehen aus Bestimmungswort und Grundwort. Das Grundwort steht am Ende und bestimmt das Geschlecht.",
    bsp: "{Ar|die} {N|Hand} + {Ar|der} {N|Ball} → {Ar|der} {N|Handball}", bereich: "Sprache untersuchen", gruppe: "Nomen", q: "gsg", s: "13" },
  "nomen-mehrzahl": { titel: "Einzahl und Mehrzahl", text: "Ist etwas nur einmal da, steht das Nomen in der Einzahl (Singular). Ist es mehrmals da, steht es in der Mehrzahl (Plural). Die Mehrzahl bildet man mit den Endungen -e, -n, -en, -er, -s, mit Umlaut oder mit Endung und Umlaut.",
    bsp: "{Ar|der} {N|Brief} – {Ar|die} {N|Briefe}; {Ar|die} {N|Feder} – {Ar|die} {N|Federn}; {Ar|der} {N|Apfel} – {Ar|die} {N|Äpfel}; {Ar|das} {N|Buch} – {Ar|die} {N|Bücher}", bereich: "Sprache untersuchen", gruppe: "Nomen", q: "gsg", s: "14, 16" },
  "nomen-faelle": { titel: "Die vier Fälle", text: "Im Satz steht ein Nomen in einem Fall. Mit der Frageprobe findest du ihn heraus.",
    bsp: "1. Fall (Wer? Was?): Der Affe ist traurig. 2. Fall (Wessen?): Die Frau des Affen ist weg. 3. Fall (Wem?): Das gefällt dem Affen nicht. 4. Fall (Wen? Was?): Wir trösten den Affen.", bereich: "Sprache untersuchen", gruppe: "Nomen", q: "gsg", s: "18–19" },
  "adj-was": { titel: "Adjektive", text: "Adjektive sagen, wie etwas ist. Sie bezeichnen Eigenschaften und Merkmale von Lebewesen, Gegenständen und Gefühlen.",
    bsp: "{Ar|eine} {A|lange} {N|Hose}, {Ar|der} {A|dicke} {N|Hund}, {Ar|das} {A|spannende} {N|Buch}", bereich: "Sprache untersuchen", gruppe: "Adjektive", q: "gsg", s: "26" },
  "adj-steigern": { titel: "Adjektive steigern", text: "Adjektive kann man steigern. Es gibt die Grundstufe und zwei Vergleichsstufen: mit -er und mit -st. Einige wenige Adjektive haben ganz besondere Steigerungsformen.",
    bsp: "{A|schnell} – {A|schneller} – {A|am schnellsten}; {A|gut} – {A|besser} – {A|am besten}", bereich: "Sprache untersuchen", gruppe: "Adjektive", q: "gsg", s: "30–33" },
  "verb-was": { titel: "Verben", text: "Mit Verben kann man ausdrücken, was jemand tut, was geschieht oder in welchem Zustand sich jemand befindet.",
    bsp: "{V|graben}, {V|regnen}, {V|schlafen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "34" },
  "verb-grundform": { titel: "Die Grundform", text: "Im Wörterbuch findet man Verben in der Grundform (Infinitiv). Verben bestehen aus dem Wortstamm und einer Endung.",
    bsp: "{V|sing-en}; {V|bastel-n}; {Pr|er} {V|sagte} → {V|sagen}; {Pr|du} {V|liest} → {V|lesen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "35" },
  "verb-personal": { titel: "Personalformen", text: "Im Satz verändert das Verb seine Form, je nachdem wer etwas tut. Bei regelmäßigen Verben bildet man das Präsens aus dem Wortstamm und den Endungen -e, -st, -t, -en, -t, -en.",
    bsp: "{Pr|ich} {V|male}, {Pr|du} {V|malst}, {Pr|er} {V|malt}, {Pr|wir} {V|malen}, {Pr|ihr} {V|malt}, {Pr|sie} {V|malen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "35–36, 42" },
  "verb-zeitformen": { titel: "Zeitformen", text: "Das Verb zeigt, wann etwas geschieht. Jetzt: Präsens. Früher: Präteritum oder Perfekt. Später: Futur.",
    bsp: "{Pr|ich} {V|male}, {Pr|ich} {V|malte}, {Pr|ich} {V|habe gemalt}, {Pr|ich} {V|werde malen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "40" },
  "verb-praeteritum": { titel: "Das Präteritum", text: "Das Präteritum verwendet man, wenn etwas schon vorbei ist, vor allem in Märchen und Geschichten. Bei regelmäßigen Verben hängt man an den Wortstamm die Endungen -te, -test, -te, -ten, -tet, -ten.",
    bsp: "{Pr|ich} {V|malte}; {Pr|du} {V|maltest}; {Pr|er} {V|malte}; {V|lesen} → {Pr|sie} {V|las}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "43–44" },
  "verb-perfekt": { titel: "Das Perfekt", text: "Das Perfekt verwendet man meistens, wenn man über etwas Vergangenes spricht. Man bildet es mit haben oder sein. Verben, die eine Bewegung oder Veränderung ausdrücken, bilden es mit sein.",
    bsp: "{Pr|ich} {V|habe gemalt}, {Pr|ich} {V|bin gefallen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "45–46" },
  "verb-futur": { titel: "Das Futur", text: "Mit dem Futur drückt man aus, was noch nicht stattgefunden hat. Man bildet es mit werden.",
    bsp: "{Pr|ich} {V|werde malen}, {Pr|du} {V|wirst malen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "47" },
  "pron-personal": { titel: "Personalpronomen", text: "Personalpronomen sind ich, du, er, sie, es, wir, ihr, sie. Mit ihnen kann man Nomen ersetzen, die man schon genannt hat und nicht wiederholen will.",
    bsp: "Wo ist {Pr|mein} {N|Ball}? {Pr|Er} liegt unter {Pr|meinem} {N|Bett}.", bereich: "Sprache untersuchen", gruppe: "Pronomen", q: "gsg", s: "50, 53" },
  "pron-possessiv": { titel: "Possessivpronomen", text: "Mit mein, dein, sein, ihr, unser, euer, ihr drückt man aus, wem etwas gehört oder zu wem jemand gehört. Sie heißen Possessivpronomen.",
    bsp: "{Pr|mein} {N|Freund}, {Pr|deine} {N|Mütze}, {Pr|unser} {N|Kaninchen}", bereich: "Sprache untersuchen", gruppe: "Pronomen", q: "gsg", s: "54–55" },
  "praep": { titel: "Präpositionen", text: "Präpositionen beschreiben, in welchem Verhältnis Menschen oder Dinge zueinander stehen. Sie sagen etwas über Ort, Zeit, Grund oder Art und Weise. Präpositionen verändern ihre Form nie.",
    bsp: "{P|auf} dem Trapez, {P|ab} Montag, {P|trotz} des Gewitters, {P|mit} dem Fahrrad", bereich: "Sprache untersuchen", gruppe: "Kleine Wortarten", q: "gsg", s: "62–64" },
  "praep-wo": { titel: "Wo oder wohin?", text: "Bei der Frage „Wo“ folgt nach der Präposition der dritte Fall (Dativ). Bei der Frage „Wohin“ folgt der vierte Fall (Akkusativ).",
    bsp: "Tim klettert {P|auf} den Turm. Er steht {P|auf} dem Turm.", bereich: "Sprache untersuchen", gruppe: "Kleine Wortarten", q: "gsg", s: "65" },
  "adverb": { titel: "Adverbien", text: "Adverbien geben den Ort, die Zeit, den Grund oder die Art und Weise an. Sie stehen oft beim Verb. Adverbien verändern ihre Form nicht.",
    bsp: "{Av|draußen} {V|spielen}, {Av|oft} {V|lachen}, {Av|deshalb} {V|feiern}, {Av|gern} {V|singen}", bereich: "Sprache untersuchen", gruppe: "Kleine Wortarten", q: "gsg", s: "67–69" },
  "zahlwort": { titel: "Zahlwörter", text: "Zahlwörter geben die Zahl oder die Menge an. Bestimmte Zahlwörter geben die genaue Zahl an, unbestimmte eine ungenaue Menge.",
    bsp: "{Z|fünf} {N|Wünsche}, {Z|dreimal}, {Z|ein Viertel}; {Z|viele}, {Z|einige}, {Z|wenig}", bereich: "Sprache untersuchen", gruppe: "Kleine Wortarten", q: "gsg", s: "70–71" },
  "konjunktion": { titel: "Bindewörter", text: "Konjunktionen (Bindewörter) verbinden Wörter und Sätze. Hauptsätze verbindet man mit und oder oder. Nebensätze beginnen zum Beispiel mit weil, dass, wenn, obwohl oder damit.",
    bsp: "Luzie macht Experimente {K|und} ihre Freundin kocht Tee. Der Igel hat kaum Feinde, {K|weil} er Stacheln hat.", bereich: "Sprache untersuchen", gruppe: "Haupt- und Nebensatz", q: "gsg", s: "115–119" },
  "nebensatz": { titel: "Hauptsatz und Nebensatz", text: "Ein Hauptsatz kann allein stehen. Ein Nebensatz kann nicht allein stehen. Er beginnt mit einem Bindewort und das Verb steht am Ende.",
    bsp: "Luzie forscht in ihrem Labor, {K|weil} sie dort ungestört arbeiten {V|kann}.", bereich: "Sprache untersuchen", gruppe: "Haupt- und Nebensatz", q: "gsg", s: "115–116" },
  "satzarten": { titel: "Satzarten", text: "Es gibt vier Satzarten: Aussagesatz, Fragesatz, Aufforderungssatz und Ausrufesatz. Der Aussagesatz endet mit einem Punkt, der Fragesatz mit einem Fragezeichen. Der Aufforderungssatz endet mit einem Punkt oder einem Ausrufezeichen. Der Ausrufesatz endet immer mit einem Ausrufezeichen.",
    bsp: "Ich mache das Frühstück. Wer möchte ein Ei? Koch uns allen ein Ei. Lecker!", bereich: "Sprache untersuchen", gruppe: "Satzarten und Satzzeichen", q: "gsg", s: "106–113" },
  "wortfamilie": { titel: "Wortfamilie", text: "Eine Wortfamilie besteht aus Wörtern mit dem gleichen Wortstamm. Sie können zu verschiedenen Wortarten gehören.",
    bsp: "{N|das Spiel}, {V|spielen}, {N|der Spieler}, {A|spielerisch}, {V|verspielen}", bereich: "Sprache untersuchen", gruppe: "Wortbausteine", q: "gsg", s: "73" },
  "wortbausteine": { titel: "Vorsilben und Nachsilben", text: "Präfixe stehen vor dem Wortstamm, Suffixe dahinter. Sie können nicht allein stehen. Mit -ung, -heit oder -keit entstehen Nomen, mit -lich, -ig, -bar oder -isch entstehen Adjektive.",
    bsp: "bequem → {A|unbequem}, reißen → {V|zerreißen}, rechnen → {N|die Rechnung}, Freund → {A|freundlich}", bereich: "Sprache untersuchen", gruppe: "Wortbausteine", q: "gsg", s: "78–81" },
  "zusammensetzung": { titel: "Zusammengesetzte Wörter", text: "Bei Zusammensetzungen bestimmt das letzte Wort, das Grundwort, die Wortart. Oft kommt ein Fugenzeichen wie -e-, -n- oder -s- dazwischen.",
    bsp: "{N|der Hund} + {N|der Korb} → {N|der Hundekorb}; {V|fahren} + {N|die Bahn} → {N|die Fahrbahn}; {N|das Haus} + {A|hoch} → {A|haushoch}", bereich: "Sprache untersuchen", gruppe: "Wortbausteine", q: "gsg", s: "74–77" },
  "satz-umstellen": { titel: "Satzglieder und Umstellprobe", text: "Satzglieder sind Wörter oder Wortgruppen, die man umstellen kann, ohne dass sich der Sinn des Satzes verändert. Das Prädikat steht im Aussagesatz immer an der zweiten Stelle.",
    bsp: "Das Eichhörnchen | sammelt | im Herbst | viele Nüsse. → Im Herbst | sammelt | das Eichhörnchen | viele Nüsse.", bereich: "Sprache untersuchen", gruppe: "Satzglieder", q: "gsg", s: "85, 88" },
  "satz-fragen": { titel: "Nach Satzgliedern fragen", text: "Subjekt: Wer oder was? Prädikat: Was tut jemand? Was geschieht? Dativobjekt: Wem? Akkusativobjekt: Wen oder was? Ort: Wo? Zeit: Wann?",
    bsp: "Lisa leiht ihrem Freund eine Säge.", bereich: "Sprache untersuchen", gruppe: "Satzglieder", q: "gsg", s: "87, 90, 93, 102–103" },
  "wortarten": { titel: "Wortarten", text: "Nomen schreibt man mit großem Anfangsbuchstaben. Verben sagen, was jemand tut oder was geschieht. Adjektive sagen, wie etwas ist.",
    bsp: "{Ar|Der} {A|kleine} {N|Igel} {V|schläft} im {N|Laub}.", bereich: "Sprache untersuchen", gruppe: "Wortarten", q: "gsg", s: "8, 26, 34" },
};
for (const [id, r] of Object.entries(R)) r.id = id;

/* welche Regel passt zu Baustein und Modus? */
const ZUORD = {
  nomen: d => ({ mehrzahl: "nomen-mehrzahl", artikel: "nomen-artikel", zusammen: "nomen-zusammen" })[d.modus],
  steigern: d => d.modus === "gegensatz" ? "adj-was" : "adj-steigern",
  konjugieren: d => d.modus === "grundform" ? "verb-grundform" : "verb-personal",
  zeitformen: d => d.modus === "saetze" ? ({ praeteritum: "verb-praeteritum", perfekt: "verb-perfekt", futur: "verb-futur" })[d.nach] || "verb-zeitformen" : "verb-zeitformen",
  satzglieder: d => d.modus === "bestimmen" ? "satz-fragen" : "satz-umstellen",
  wortarten: () => "wortarten",
  satzzeichen: d => d.modus === "komma" ? null : "satzarten",
  wortbausteine: () => "wortbausteine",
  rechtschreibung: d => d.modus === "wortfamilie" ? "wortfamilie" : null,
};
const regelAus = id => !R[id] || AB.quelleAus?.(R[id].q);
AB.regelFuer = (typ, d) => { const id = ZUORD[typ]?.(d || {}); return id && !regelAus(id) ? id : null; };

/* ---------- der Kasten: Titel und Text übersetzt, Beispiel deutsch ---------- */
function regelKasten(r, c, o = {}) {
  const farbig = o.farbig === false ? false : o.aus?.length ? o.aus : true, zonen = [];
  const ziele = (dy = 0) => (s, xx, bl, d) => { if (s.ziel && WF[s.ziel]) zonen.push({ t: "umschalt", k: "waAus", v: s.ziel, x: xx - .4, y: bl - d * .9, w: s.w + .8, h: d * 1.2 }); return ""; };
  const pad = 3.2, w = c.w, tw = w - 2 * pad, fam = c.fam, sz = c.size * (o.klein ? .88 : .95);
  const sp = AB.satzSprache || ((t, x) => satz(t, x));
  let y = pad, svg = "";
  const t1 = sp(farbLaeufe(r.titel, farbig, false, true), { w: tw, size: sz * 1.05, fam, lh: 1.25, x0: pad, y0: y, farbe: "#7a5a00", nachStueck: ziele() }, c, { schluessel: r.titel }); svg += t1.svg; y += t1.h + sz * PT * .15;
  const t2 = sp(farbLaeufe(r.text, farbig), { w: tw, size: sz, fam, lh: 1.3, x0: pad, y0: y, nachStueck: ziele() }, c, { schluessel: r.text }); svg += t2.svg; y += t2.h;
  if (r.bsp) { y += sz * PT * .3; const t3 = satz(farbLaeufe(r.bsp, farbig, true), { w: tw, size: sz * .95, fam, lh: 1.3, x0: pad, y0: y, nachStueck: ziele() }); svg += t3.svg; y += t3.h; }
  y += pad;
  return { h: y, svg: S.rect(.2, .2, w - .4, y - .4, { farbe: GELB, fill: HELL, d: .5, rx: 2.5 }) + svg, zonen: farbig === false ? [] : zonen };
}
AB.regelKasten = regelKasten;

/* einen gerenderten Baustein um den Merkkasten ergänzen (darüber, 3 mm Abstand) */
function mitRegel(b, c, r) {
  const id = b.regel && AB.regelFuer(b.typ, b); if (!id || !r) return r;
  const k = regelKasten(R[id], c, { klein: true, farbig: b.wafarb !== false, aus: b.waAus }), off = k.h + 3, sh = z => ({ ...z, y: (z.y || 0) + off });
  return { ...r, h: r.h + off, svg: k.svg + `<g transform="translate(0 ${r2(off)})">${r.svg}</g>`, br: (r.br || []).map(y => y + off), zonen: [...k.zonen, ...(r.zonen || []).map(sh)] };
}
const wordKasten = (rg, W, farbig = true) => { const L = l => l.map(({ ziel, ...x }) => x).map(x => x.farbe ? x : { ...x, farbe: x.b ? "#7a5a00" : undefined });
  return W.kasten([W.p(L(farbLaeufe(rg.titel, farbig, false, true))), W.p(L(farbLaeufe(rg.text, farbig))), W.p(L(farbLaeufe(rg.bsp, farbig, true)))], { farbe: GELB, fill: HELL }); };

/* Feld „Merkkasten“ an die Bausteine hängen (vor dem Würfel) */
for (const typ of Object.keys(ZUORD)) {
  const def = AB.B[typ]; if (!def || def.regelDran) continue; def.regelDran = true;
  const w = def.f.findIndex(x => x.t === "wuerfel");
  def.f.splice(w < 0 ? def.f.length : w, 0, { t: "an", k: "regel", l: "Merkkasten", wenn: d => !!AB.regelFuer(typ, d) },
    { t: "an", k: "wafarb", l: "Wortarten farbig", wenn: d => !!(d.regel && AB.regelFuer(typ, d)) });
  if (def.neu) { const on = def.neu; def.neu = () => ({ ...on(), wafarb: true }); }
  const orig = def.render;
  def.render = function (d, c) { return mitRegel(d, c, orig.call(this, d, c)); };
  if (def.word) { const ow = def.word; def.word = function (d, c, W) { const id = d.regel && AB.regelFuer(typ, d), out = ow.call(this, d, c, W); return id ? [wordKasten(R[id], W, d.wafarb === false ? false : d.waAus?.length ? d.waAus : true), ...out] : out; }; }
}

/* ---------- Baustein „Regel“ (nur über Sammlungen erreichbar) ---------- */
const gruppen = () => { const g = {}; for (const r of Object.values(R)) if (!regelAus(r.id)) (g[r.gruppe] ||= []).push([r.id, r.titel]); return Object.entries(g); };
baustein("regel", {
  name: "Regel", kat: "deutsch", nurSammlung: true, ic: "M4 5h16v14H4zM8 9h8M8 13h6",
  neu: () => ({ regel: "nomen-gross", wafarb: true }),
  f: [{ t: "katwahl", k: "regel", l: "Regel", get o() { return gruppen(); } }, { t: "an", k: "wafarb", l: "Wortarten farbig" }],
  render(d, c) { const r = R[d.regel] || Object.values(R)[0]; return regelKasten(r, c, { farbig: d.wafarb !== false, aus: d.waAus }); },
  word: (d, c, W) => [wordKasten(R[d.regel] || Object.values(R)[0], W, d.wafarb === false ? false : d.waAus?.length ? d.waAus : true)],
});

/* Einträge für die Sammlungen („Regeln“-Ansicht je Bereich) */
AB.regelnIn = bereich => Object.values(R).filter(r => r.bereich === bereich && !regelAus(r.id));
})();
