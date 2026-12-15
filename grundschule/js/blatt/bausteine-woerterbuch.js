/* Wörterbuch-Baustein: Aufgaben aus „So schreibe ich fehlerfrei“ (ssf) mit dem echten Duden Grundschulwörterbuch
   (Daten woerter/gwb.js, nur im Editor geladen). Die gezogenen Wörter samt Seiten werden im Baustein gespeichert –
   zum Anzeigen braucht es die Wörterbuch-Daten nicht. Aufgabenstellungen wörtlich aus dem Buch:
   abc        ssf S. 48  „Vorne? In der Mitte? Hinten?“             ungeordnet · nach dem Abc geordnet · Seitenzahl
   reihe      ssf S. 49  „Der zweite Buchstabe? Der dritte …“        Wörter an der richtigen Stelle eintragen
   grundform  ssf S. 52  „Eine veränderte Form“                      Personalform · Grundform · Seitenzahl */
(() => {
"use strict";
const { txt, txtBreite, S, FARBE, PT, mischen } = AB;
const DEF = AB.B.woerterbuch; if (!DEF) return;
const K = c => c.size * PT;
const NEU = {
  abc: "Ich schreibe die Wörter nach dem Abc geordnet auf, suche sie der Reihe nach im Wörterbuch und trage die Seitenzahl ein.",
  reihe: "Ich trage die Wörter an der richtigen Stelle ein. Anschließend kontrolliere ich die Reihenfolge im Wörterbuch.",
  grundform: "Ich bilde die Grundform und schreibe sie auf. Dann suche ich die Grundform im Wörterbuch und suche dort den Nebeneintrag. Ich schreibe die Seitenzahl auf." };
const GWB = () => AB.quelleAus?.("gwb") ? null : AB.GWB;
const einfach = w => /^[A-Za-zÄÖÜäöüß]{3,10}$/.test(w);
/* Standard: nur Stichwörter, die auch in den Wortlisten des Portals stehen (gut 1100 bekannte Wörter); „seltene“: jedes Stichwort */
let bek = null;
const bekannt = () => bek ||= new Set(Object.values(AB.WORT?.themen || {}).flatMap(t => t.paare.map(p => p.w.toLowerCase())));
const haupt = d => { const E = GWB()?.e || [], B = d.wbAlle ? null : bekannt(), out = [];
  E.forEach((e, i) => { if (e[4] === -1 && einfach(e[0]) && (!B || B.has(e[0].toLowerCase()))) out.push(i); });
  return out.length > 30 ? out : E.map((e, i) => i).filter(i => E[i][4] === -1 && einfach(E[i][0])); };
const mitArtikel = e => (e[2] ? e[2] + " " : "") + e[0];
const vergleich = (a, b) => a.localeCompare(b, "de", { sensitivity: "base" });
const ALT_ANW = ["Schau auf die Wörterbuchseite. Steht das Wort auf dieser Seite?", "Auf welcher Seite steht das Wort? Schreibe den Buchstaben."];

function gen(d) {
  if (!d.anw || [...Object.values(NEU), ...ALT_ANW].includes(d.anw)) d.anw = NEU[d.modus];
  const E = GWB()?.e; if (!E) { d.items = []; return; }
  const H = haupt(d), n = d.n || 8;
  if (d.modus === "abc") d.items = mischen(H).slice(0, n).map(i => [mitArtikel(E[i]), E[i][0], E[i][5]]);
  else if (d.modus === "reihe") {
    /* eine Folge aufeinanderfolgender Haupteinträge mit gleichem Anfang; jedes zweite Wort fehlt */
    const HE = E.map((e, i) => i).filter(i => E[i][4] === -1 && !/ /.test(E[i][0])), lang = Math.max(5, Math.min(n, 8) * 2 - 1), pos = new Map(HE.map((j, k) => [j, k]));
    const gleich = p => HE.slice(p, p + lang).every(j => E[j][0].slice(0, 2).toLowerCase() === E[HE[p]][0].slice(0, 2).toLowerCase());
    const starts = H.map(i => pos.get(i)).filter(p => p !== undefined && p + lang <= HE.length && gleich(p));
    const p = starts.length ? starts[Math.floor(Math.random() * starts.length)] : Math.floor(Math.random() * (HE.length - lang));
    d.items = HE.slice(p, p + lang).map((j, k) => [E[j][0], k % 2 === 1 ? 1 : 0, E[j][5]]);
  } else {
    const ok = [];
    E.forEach(e => { if (e[4] !== -1 || !/en$|ern$|eln$/.test(e[0]) || !/^(du|er|sie|es|ich) /.test(e[3])) return; if (!d.wbAlle && !bekannt().has(e[0].toLowerCase())) return;
      e[3].split(/,\s*/).forEach(f => { const w = f.trim().split(" "); const inf = e[0].toLowerCase(), passt = w.length === 2 ? inf[0] === w[1][0] : inf.startsWith(w[2]) && inf.includes(w[1].slice(0, 2));   // trennbare Verben: „du blockst ab“ → abblocken
        if (w.length >= 2 && w.length <= 3 && /^(du|er|sie|es|ich)$/.test(w[0]) && !w.slice(1).some(x => /^[A-ZÄÖÜ]/.test(x)) && !/^(hat|ist|haben|sind)$/.test(w[w.length - 1]) && passt) ok.push([f.trim(), e[0], e[5]]); }); });
    const seen = new Set(); d.items = mischen(ok).filter(r => !seen.has(r[1]) && seen.add(r[1])).slice(0, n);
  }
}

/* Tabelle wie im Buch, über den Tabellen-Baustein gezeichnet: [x] = Lücke mit Lösung */
const tab = (kopf, zeilen) => ({ zellen: [kopf, ...zeilen], zl: zeilen.length + 1, sp: kopf.length, kopf: true, zh: 9, align: "links", breiten: "gleich", linien: "alle", farbe: "grau" });
const ohneKl = t => String(t).replace(/[\[\]]/g, "");
function tabelle(d) {
  const it = d.items || [];
  if (d.modus === "abc") { const sort = [...it].sort((a, b) => vergleich(a[1], b[1]));
    return tab(["ungeordnet", "nach dem Abc geordnet", "Seitenzahl"], it.map((r, i) => [ohneKl(r[0]), `[${ohneKl(sort[i][0])}]`, `[${sort[i][2]}]`])); }
  return tab(["Personalform", "Grundform", "Seitenzahl"], it.map(r => [ohneKl(r[0]), `[${ohneKl(r[1])}]`, `[${r[2]}]`]));
}
function reihe(d, c) {
  const it = d.items || [], o = { fam: c.fam, size: c.size }, zh = K(c) * 1.25 + 4, fehlt = [...it.filter(r => r[1]).map(r => r[0])].sort((a, b) => a.length - b.length || vergleich(b, a));
  let svg = "", x = 0, y = 0; const hk = K(c) * 1.2 + 3;
  fehlt.forEach(w => { const bw = txtBreite(w, o) + 6; if (x + bw > c.w) { x = 0; y += hk + 2; } svg += S.rect(x, y, bw, hk, { d: .35, rx: 1.2, fill: "#f4f6f8" }) + txt(x + 3, y + hk / 2 + K(c) * .35, w, o); x += bw + 3; });
  y += hk + 5;
  const lw = Math.min(60, c.w * .6);
  it.forEach(([w, leer]) => { const base = y + zh - 2;
    svg += leer ? S.linie(0, base + .8, lw, base + .8, { d: .3 }) + (c.loes ? txt(2, base - .2, w, { ...o, farbe: FARBE.loes }) : "") : txt(0, base, w, o);
    y += zh; });
  return { h: y, svg, br: [] };
}

/* in den vorhandenen Baustein einhängen */
const ist = d => d.modus in NEU;
const modus = DEF.f.find(x => x.k === "modus"), alt = modus.o;
modus.o = [...alt, ["abc", "Nach dem Abc ordnen, Seite finden (Duden)"], ["reihe", "An der richtigen Stelle eintragen (Duden)"], ["grundform", "Grundform und Seite finden (Duden)"]];
const nPos = DEF.f.findIndex(x => x.k === "n");
DEF.f.splice(nPos + 1, 0, { t: "an", k: "wbAlle", l: "Auch seltene Wörter", gen: true, wenn: d => ist(d) });
(DEF.eigen?.felder || []).forEach(f => { f.modi ||= alt.map(o => o[0]); });
const g0 = DEF.gen, r0 = DEF.render;
DEF.gen = d => { if (ist(d)) return gen(d); if (Object.values(NEU).includes(d.anw)) d.anw = ""; return g0(d); };
DEF.render = function (d, c) {
  if (!ist(d)) return r0.call(this, d, c);
  if (!d.items || !d.items.length || !Array.isArray(d.items[0]) || d.items[0].length < 3) gen(d);
  if (d.modus === "reihe") return reihe(d, c);
  const r = AB.B.tabelle.render(tabelle(d), c); return { h: r.h, svg: r.svg, br: r.br };
};
if (DEF.word) { const w0 = DEF.word; DEF.word = function (d, c, W) {
  if (!ist(d)) return w0.call(this, d, c, W);
  if (d.modus === "reihe") return [W.p((d.items || []).filter(r => r[1]).map(r => r[0]).join("   ")), ...(d.items || []).map(r => W.p(r[1] ? (c.loes ? r[0] : "______________") : r[0]))];
  return AB.B.tabelle.word(tabelle(d), c, W); }; }
})();
