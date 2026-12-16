/* Arbeitsblatt – Lesespur: nummerierte Textabschnitte in gemischter Reihenfolge; jede Frage führt zur nächsten Nummer,
   falsche Antworten führen in eine Sackgasse, die zur letzten richtigen Stelle zurückschickt. Die Nummern ergeben den Lesespur-Code. */
(() => {
"use strict";
/* feste Texte auf dem Blatt – übersetzt in der Blattsprache (tools/sprachen_pruefen.py prüft sie) */
AB.festeTexte = [...(AB.festeTexte || []), "Meine Lesespur:"];
const { satz, txt, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* Eigene Geschichten: Abschnitte durch Leerzeile getrennt; „? Frage“, „+ richtige Antwort“, „- falsche Antwort“ */
const GESCHICHTEN = {
  giesskanne: { name: "Wo ist Paulas Gießkanne? (Kl. 2/3)", titel: "Wo ist Paulas Gießkanne?", text:
`Heute hat die Klasse 3b Gartenstunde. Paula will die Tomaten gießen. Doch ihre rote Gießkanne ist weg! „Wer hat meine Gießkanne gesehen?“, fragt sie. Ben zeigt zum Komposthaufen: „Dort habe ich vorhin etwas Rotes gesehen.“
? Wohin geht Paula zuerst?
+ zum Komposthaufen
- zum Gartenhaus
- zum Teich

Am Komposthaufen liegt nur ein roter Eimer mit Kartoffelschalen. „Das ist nicht meine Gießkanne“, sagt Paula. Da ruft Frau Krüger vom Beet mit den Sonnenblumen: „Paula, komm mal her!“
? Was liegt am Komposthaufen?
+ ein roter Eimer
- die rote Gießkanne
- ein Spaten

Frau Krüger zeigt auf die Erde. Dort sind kleine Fußspuren, wie von Kinderschuhen. „Die Spuren führen zum Gartenhaus“, sagt sie. Paula folgt den Spuren.
? Wohin führen die Spuren?
+ zum Gartenhaus
- zum Schultor
- zum Komposthaufen

Die Tür vom Gartenhaus steht offen. Drinnen ist es dunkel. Paula hört ein Rascheln hinter den Säcken mit Blumenerde. Vorsichtig schaut sie nach.
? Wo raschelt es?
+ hinter den Säcken mit Blumenerde
- unter dem Tisch
- auf dem Dach

Hinter den Säcken sitzt Jonas aus der 1a. Er hält die rote Gießkanne fest. „Ich wollte auch gießen“, sagt er leise, „aber ich wusste nicht, wo es Wasser gibt.“ Paula lacht: „Komm mit, ich zeige es dir!“
? Wer hat die Gießkanne?
+ Jonas aus der 1a
- Ben
- Frau Krüger

Zusammen füllen Paula und Jonas die Gießkanne an der Regentonne. Dann gießen sie die Tomaten. Ende!` },
  brief: { name: "Ein Brief für Opa Kurt (Kl. 1/2)", titel: "Ein Brief für Opa Kurt", text:
`Lena hat einen Brief für Opa Kurt geschrieben. Sie will ihn zur Post bringen. Mama sagt: „Geh am Spielplatz vorbei.“
? Wo geht Lena vorbei?
+ am Spielplatz
- am Park
- an der Brücke

Am Spielplatz trifft Lena ihren Freund Emil. Er hat seinen Hund dabei. Der Hund heißt Flocke und ist ganz weiß. „Ich komme mit“, sagt Emil.
? Wie heißt der Hund?
+ Flocke
- Bello
- Schnee

Lena und Emil gehen zuerst zum Bäcker. Dort kaufen sie zwei Brezeln. Neben dem Bäcker ist die Post. Aber oh nein: Die Post hat schon zu!
? Was kaufen die Kinder?
+ zwei Brezeln
- zwei Brötchen
- einen Kuchen

Emil hat eine Idee: „Wir werfen den Brief in den gelben Briefkasten vor der Post.“ Aber Lena braucht noch eine Briefmarke.
? Was braucht Lena noch?
+ eine Briefmarke
- einen Stift
- einen Umschlag

Zum Glück hat Emils Mama Briefmarken dabei. Lena klebt eine Marke oben rechts auf den Umschlag.
? Wohin klebt Lena die Briefmarke?
+ oben rechts
- unten links
- auf die Rückseite

Lena wirft den Brief in den Briefkasten. Bald hat Opa Kurt Post. Ende!` },
  nachtwanderung: { name: "Nachts im Wald (Kl. 3/4)", titel: "Nachts im Wald", text:
`Tim und seine Tante Marie machen eine Nachtwanderung. Sie haben eine Taschenlampe mit rotem Licht dabei. „Rotes Licht stört die Tiere weniger“, erklärt Tante Marie.
? Was haben die beiden dabei?
+ eine Taschenlampe mit rotem Licht
- eine Laterne mit Kerze
- ein Fernglas

Am Waldrand raschelt und schnauft es im Laub. Ein Igel sucht nach Käfern, Würmern und Schnecken. Tante Marie flüstert: „Igel sind nachts unterwegs. Tagsüber schlafen sie in ihrem Versteck.“
? Was sucht der Igel?
+ Käfer, Würmer und Schnecken
- Äpfel und Birnen
- Nüsse

Plötzlich flattert etwas über ihre Köpfe. „Eine Fledermaus!“, ruft Tim. Fledermäuse rufen sehr hoch. Wir Menschen hören das nicht. Am Echo merken sie, wo ein Baum oder eine Mücke ist.
? Woran merken Fledermäuse, wo etwas ist?
+ am Echo ihrer Rufe
- an ihrem guten Geruch
- am Licht vom Mond

Bei einer alten Eiche ruft es von oben: „Hu-hu-huuu!“ Tante Marie erklärt: „Das ist ein Waldkauz. Er ist eine Eule und jagt nachts Mäuse.“
? Was jagt der Waldkauz?
+ Mäuse
- Fische
- Schmetterlinge

Am Hang sehen sie mehrere Löcher in der Erde. „Hier wohnt ein Dachs“, sagt Tante Marie. „Sein Bau hat viele Gänge.“ Doch der Dachs zeigt sich heute nicht.
? Wo wohnt der Dachs?
+ in einem Bau mit vielen Gängen
- in einem Nest im Baum
- in einer Höhle im Felsen

Müde gehen Tim und Tante Marie nach Hause. Tim will bald wieder auf Nachtwanderung gehen. Ende!` },
};
const SACKGASSE = ["Halt, hier stimmt etwas nicht! Lies noch einmal genau bei Nummer {n}.", "Oh nein, eine Sackgasse! Geh zurück zu Nummer {n}.", "Das passt leider nicht. Lies Nummer {n} noch einmal.", "Hoppla, falscher Weg! Zurück zu Nummer {n}."];

function parse(text) {
  return String(text || "").split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(b => {
    const z = b.split("\n").map(s => s.trim()), tx = [], ant = []; let frage = "";
    for (const s of z) { if (/^\?/.test(s)) frage = s.slice(1).trim(); else if (/^\+/.test(s)) ant.push({ t: s.slice(1).trim(), r: true }); else if (/^[-–−]/.test(s)) ant.push({ t: s.slice(1).trim(), r: false }); else tx.push(s); }
    return { text: tx.join(" "), frage, ant };
  });
}
function gen(d) {
  const g = GESCHICHTEN[d.geschichte];
  if (g && d.geschichte !== "eigen") d.text = g.text;
  const teile = parse(d.text), nf = Math.max(0, Math.min(2, +(d.falsch ?? 1)));
  // Abschnitte: Hauptspur und Sackgassen, danach zufällige Nummern
  const ab = [];
  teile.forEach((t, i) => {
    const falsche = mischen(t.ant.filter(a => !a.r)).slice(0, nf), richtig = t.ant.find(a => a.r);
    ab.push({ art: "spur", i, text: t.text, frage: t.frage, ant: i < teile.length - 1 && richtig ? mischen([richtig, ...falsche]).map(a => ({ ...a })) : [] });
  });
  ab.filter(a => a.art === "spur").forEach(a => a.ant.forEach(x => { if (!x.r) { const sg = { art: "sack", von: a.i, ant: [] }; ab.push(sg); x.ziel = sg; } }));
  const nummern = mischen(ab.map((_, i) => i + 1));
  ab.forEach((a, i) => a.nr = nummern[i]);
  const spur = ab.filter(a => a.art === "spur");
  spur.forEach((a, i) => a.ant.forEach(x => { x.nr = x.r ? spur[i + 1].nr : x.ziel.nr; delete x.ziel; }));
  ab.filter(a => a.art === "sack").forEach((a, k) => { a.text = SACKGASSE[k % SACKGASSE.length].replace("{n}", spur[a.von].nr); });
  // Reihenfolge auf dem Blatt: Start zuerst, sonst nach Nummer
  const start = spur[0];
  d.ls = { abschnitte: [start, ...ab.filter(a => a !== start).sort((x, y) => x.nr - y.nr)], code: spur.map(a => a.nr) };
}
baustein("lesespur", {
  name: "Lesespur", kat: "deutsch", such: "lesespur lesen leseverstehen textverständnis geschichte sackgasse code escape",
  ic: "M5 4h6v6H5zM13 14h6v6h-6zM8 10v5h5M16 10V7h-5",
  neu: () => ({ anw: "Lies die Geschichte. Beginne bei Start und folge der richtigen Spur.", geschichte: "giesskanne", text: GESCHICHTEN.giesskanne.text, titel: true, falsch: "1", sp: "2" }),
  anw: "Lies die Geschichte. Beginne bei Start und folge der richtigen Spur.",
  f: [{ t: "wahl", k: "geschichte", l: "Geschichte", o: [...Object.entries(GESCHICHTEN).map(([k, v]) => [k, v.name]), ["eigen", "Eigene Geschichte"]], gen: true, flach: true },
    { t: "lang", k: "text", l: "Abschnitte (Leerzeile trennt · ? Frage · + richtig · - falsch)", zeilen: 12, gen: true, wenn: d => d.geschichte === "eigen" },
    { t: "wahl", k: "falsch", l: "Falsche Antworten je Frage", o: [["1", "1"], ["2", "2"]], gen: true },
    { t: "wahl", k: "sp", l: "Spalten", o: [["1", "1"], ["2", "2"]] },
    { t: "an", k: "titel", l: "Titel zeigen", wenn: d => d.geschichte !== "eigen" }, { t: "wuerfel", l: "Neu mischen" }],
  gen,
  render(d, c) {
    if (!d.ls) gen(d);
    const sp = c.w > 120 && d.sp !== "1" ? 2 : 1, abst = 5, bw = (c.w - (sp - 1) * abst) / sp, pad = 2.6, kr = 3.6;
    const o = { fam: c.fam, size: c.size * .92 };
    let svg = "", y = 0; const br = [];
    const g = GESCHICHTEN[d.geschichte];
    if (g && d.geschichte !== "eigen" && d.titel !== false) { const t = satz([{ t: g.titel, b: true }], { w: c.w, size: c.size * 1.15, fam: c.fam }); svg += t.svg; y += t.h + 2; }
    // Kasten zeichnen (gibt Höhe und SVG zurück)
    const kasten = (a, x0, y0, bw) => {
      const sack = a.art === "sack", iw = bw - 2 * pad - 2 * kr - 2.5, ix = x0 + pad + 2 * kr + 2.5;
      let s = "", yy = y0 + pad;
      const t = satz(a.text, { w: iw, size: o.size * (sack ? .92 : 1), fam: c.fam, x0: ix, y0: yy, lh: 1.35 });
      s += t.svg; yy += t.h;
      if (a.frage) { const f = satz([{ t: a.frage, b: true }], { w: iw, size: o.size, fam: c.fam, x0: ix, y0: yy + 1.2, lh: 1.3 }); s += f.svg; yy += f.h + 1.2; }
      a.ant.forEach(x => {
        const nr = `→ ${x.nr}`, nb = AB.txtBreite(nr, { fam: AB.bs(), size: o.size * .9 }) + 1;
        const f = satz([{ t: "○ " }, { t: x.t }], { w: iw - nb - 3, size: o.size * .95, fam: c.fam, x0: ix, y0: yy + .6, lh: 1.3 });
        s += f.svg + txt(ix + iw, f.zeilen[0].grund, nr, { fam: AB.bs(), size: o.size * .9, anchor: "rechts", farbe: FARBE.grau, b: true });
        if (c.loes && x.r) s += S.kreis(ix + o.size * PT * .33, f.zeilen[0].grund - o.size * PT * .3, o.size * PT * .38, { farbe: L, d: .5 });
        yy += f.h + .6;
      });
      if (a === d.ls.abschnitte[0]) s += txt(x0 + pad + kr, y0 + pad + 2 * kr + 3.4, "Start", { fam: AB.bs(), size: 6.5, anchor: "mitte", b: true, farbe: "#2d6cdf" });
      const h = Math.max(yy - y0 + pad, 2 * kr + 2 * pad + (a === d.ls.abschnitte[0] ? 4 : 0));
      // Sackgassen sehen aus wie alle anderen Abschnitte – erst beim Lesen merkt man, dass man falsch ist
      s = S.rect(x0, y0, bw, h, { d: .35, rx: 2, fill: "#fff" })
        + S.kreis(x0 + pad + kr, y0 + pad + kr, kr, { fill: "#2d6cdf", farbe: "none" })
        + txt(x0 + pad + kr, y0 + pad + kr + 1.35, String(a.nr), { fam: AB.bs(), size: 8.5, anchor: "mitte", b: true, farbe: "#fff" }) + s;
      return { s, h };
    };
    // erst die Geschichte (Start zuerst), dann die kleineren Sackgassen in einem engeren Raster
    const reihen = (liste, n, breite) => {
      for (let i = 0; i < liste.length; i += n) {
        const r = liste.slice(i, i + n).map((a, k) => kasten(a, k * (breite + abst), y, breite)), hh = Math.max(...r.map(q => q.h));
        svg += r.map(q => q.s).join(""); y += hh + 3.5; br.push(y - 1);
      }
    };
    const abs = d.ls.abschnitte;
    reihen(abs.filter(a => a.art === "spur"), sp, bw);
    const sn = sp === 2 ? 3 : 2;
    reihen(abs.filter(a => a.art === "sack"), sn, (c.w - (sn - 1) * abst) / sn);
    // Lesespur-Code
    y += 2;
    const ls = AB.labelSprache(0, y + 6, "Meine Lesespur:", { fam: c.fam, size: c.size, b: true }, c, c.w * .45), lab = ls.svg, lw = ls.w + 4;
    svg += lab;
    const code = d.ls.code, kb = Math.min(9, (c.w - lw) / (code.length * 1.8)), schr = kb * .8;
    code.forEach((n, i) => {
      const x = lw + i * (kb + schr);
      if (i) svg += txt(x - schr / 2, y + kb * .66, "→", { fam: AB.bs(), size: kb * 1.6, anchor: "mitte", farbe: FARBE.grau });
      svg += S.rect(x, y, kb, kb, { d: .45, fill: i ? "#fff" : "#eef1f4" });
      if (i === 0 || c.loes) svg += txt(x + kb / 2, y + kb * .72, String(n), { fam: AB.bs(), size: kb * .55 / PT, anchor: "mitte", farbe: i === 0 ? FARBE.tinte : L });
    });
    y += kb;
    return { h: y, svg, br };
  },
});
})();
