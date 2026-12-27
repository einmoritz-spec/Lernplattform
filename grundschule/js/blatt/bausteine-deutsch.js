/* Arbeitsblatt – Deutsch-Bausteine und Rätsel */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, zufall: z, mischen, baustein, parse, mess, raster } = AB;
const L = FARBE.loes;
const liste = t => String(t || "").split(/[\n,;]+/).map(s => s.trim()).filter(Boolean);

/* ---------- Wortschätze nach Themen (Dateien in js/blatt/woerter/) ---------- */
AB.WORT = { gruppen: [], themen: {} };
AB.wortThemen = (gruppe, themen) => {
  const g = { name: gruppe, themen: [] };
  for (const t of themen) {
    t.gruppe = gruppe;
    t.paare = t.w.trim().split("\n").map(l => { const i = l.indexOf(" = "); return i < 0 ? { w: l.trim(), h: "" } : { w: l.slice(0, i).trim(), h: l.slice(i + 3).trim() }; }).filter(p => p.w);
    AB.WORT.themen[t.id] = t; g.themen.push(t);
  }
  AB.WORT.gruppen.push(g);
};
const WLAENGE = { alle: [2, 99], kurz: [3, 5], mittel: [4, 7], lang: [6, 99] };
const wNorm = w => w.toUpperCase().replace(/ß/g, "SS").replace(/[^A-ZÄÖÜ]/g, "");
/* alle passenden Wörter der gewählten Themen (ohne Doppelte) */
/* hinweis: nur Wörter mit Hinweis (Kreuzworträtsel) */
function wortPool(d, maxLen = 99, hinweis) {
  const [a, b] = WLAENGE[d.laenge] || WLAENGE.alle, gesehen = new Set(), out = [];
  for (const id of d.themen || []) for (const p of (AB.quelleAus?.(AB.WORT.themen[id]?.q) ? [] : AB.WORT.themen[id]?.paare || [])) {
    const n = wNorm(p.w); if ((hinweis && !p.h) || n.length < a || n.length > Math.min(b, maxLen) || gesehen.has(n)) continue;
    gesehen.add(n); out.push(p);
  }
  return out;
}
/* zufällige Auswahl; „ohne“: Wörter, die nicht mehr gezogen werden sollen */
const wortZiehen = (d, maxLen, n, ohne = new Set(), hinweis) => mischen(wortPool(d, maxLen, hinweis).filter(p => !ohne.has(wNorm(p.w)))).slice(0, n);
const ausThemen = d => d.quelle === "themen" && (d.themen || []).length;
const wortSig = (d, maxLen) => JSON.stringify([d.themen, d.anzahl, d.laenge, maxLen]);
/* gemeinsame Felder für Suchsel und Kreuzworträtsel */
const THEMEN_FELDER = [
  { t: "wahl", k: "quelle", l: "Wörter", o: [["themen", "Aus Themen"], ["eigen", "Eigene"]], std: "eigen", gen: true },
  { t: "eigen", k: "themen", l: "Themen", wenn: d => d.quelle === "themen", html: d => {
    const ts = (d.themen || []).map(id => AB.WORT.themen[id]).filter(Boolean);
    return `<button class="ab-katwahl" data-themen><span>${ts.length ? AB.x(ts.slice(0, 2).map(t => t.name).join(", ")) + (ts.length > 2 ? ` <small>+${ts.length - 2}</small>` : "") : "Themen wählen …"}</span>${'<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>'}</button>`;
  } },
  { t: "zahl", k: "anzahl", l: "Anzahl Wörter", min: 3, max: 25, std: 8, gen: true, wenn: d => d.quelle === "themen" },
  { t: "wahl", k: "laenge", l: "Wortlänge", o: [["alle", "Alle"], ["kurz", "Kurz"], ["mittel", "Mittel"], ["lang", "Lang"]], std: "alle", gen: true, wenn: d => d.quelle === "themen" },
];

/* ---------- Lückentext ---------- */
/* {~Text~}: immer durchgestrichen (z. B. vorgegebene Fehlerwörter). {-Text-}: steht normal da, in der Lösung rot durchgestrichen (z. B. „Streiche die dazuerfundenen Stellen durch.“) */
function lueckenRuns(text) {
  const runs = []; let last = 0; const re = /\[([^\]]+)\]|\{-([\s\S]+?)-\}|\{~([\s\S]+?)~\}/g; let m;
  const roh = t => parse(t);
  while ((m = re.exec(text))) {
    if (m.index > last) runs.push(...roh(text.slice(last, m.index)));
    if (m[1] != null) runs.push({ lw: m[1] }); else runs.push(...roh(m[2] ?? m[3]).map(r => typeof r === "object" ? { ...r, strich: m[3] != null ? "immer" : true } : r));
    last = re.lastIndex;
  }
  if (last < text.length) runs.push(...roh(text.slice(last)));
  return runs;
}
const lueckenWoerter = t => [...String(t || "").matchAll(/\[([^\]]+)\]/g)].map(m => m[1]);
/* Themen, zu denen gegebene Wörter passen (Wortstamm oder Themenname), beste zuerst */
const stamm = w => wNorm(w).replace(/Ä/g, "A").replace(/Ö/g, "O").replace(/Ü/g, "U").slice(0, 4);
function themenZu(woerter, min = 1) {
  const st = new Set(woerter.map(stamm).filter(x => x.length >= 3));
  return Object.values(AB.WORT.themen).map(t => ({ t, n: t.paare.filter(p => st.has(stamm(p.w))).length + (st.has(stamm(t.name)) ? 3 : 0) }))
    .filter(x => x.n >= min).sort((a, b) => b.n - a.n).map(x => x.t);
}
AB.themenZu = themenZu; AB.wNorm = wNorm;
/* Wortspeicher: Lückenwörter plus zusätzliche Wörter (Ablenker) */
/* „Jede Lösung nur einmal“ (z. B. Buchstaben ä/e, s/ss/ß): der Speicher zeigt die Auswahl ohne Wiederholungen */
const speicherWoerter = d => { const l = [...lueckenWoerter(d.text), ...(d.speicher && d.extra ? liste(d.extraText) : [])]; return d.einmal ? [...new Set(l)] : l; };
const istNomen = w => /^[A-ZÄÖÜ]/.test(w);
function ablenker(d) {
  const luecken = lueckenWoerter(d.text), ln = new Set(luecken.map(wNorm)), anz = d.extraAnz || 3;
  const nomenAnteil = luecken.length ? luecken.filter(istNomen).length / luecken.length : 1;
  // Themen, in denen Lückenwörter vorkommen – daraus thematisch passende Wörter ziehen
  const treffer = themenZu(luecken).slice(0, 3), lst = new Set(luecken.map(stamm));
  let pool = mischen(treffer.flatMap(t => t.paare.map(p => p.w))).filter(w => !lst.has(stamm(w)));
  // ergänzend: Nomen aus dem Text selbst, die keine Lücke sind, und Themen derselben Gruppe
  const ausText = String(d.text || "").replace(/\[[^\]]*\]/g, " ").match(/[A-ZÄÖÜ][a-zäöüß]{2,}/g) || [];
  const satzAnfang = new Set((String(d.text || "").match(/(?:^|[.!?]\s+)([A-ZÄÖÜ][a-zäöüß]+)/g) || []).map(x => x.replace(/^[.!?\s]+/, "")));
  pool.push(...ausText.filter(w => !satzAnfang.has(w)));
  if (treffer.length && pool.length < anz * 2) { const gr = treffer[0].gruppe; pool.push(...Object.values(AB.WORT.themen).filter(t => t.gruppe === gr).flatMap(t => t.paare.map(p => p.w))); }
  const gesehen = new Set(ln), kand = [];
  for (const w of pool) { const n = wNorm(w); if (!n || gesehen.has(n) || w.includes(" ")) continue; gesehen.add(n); kand.push(w); }
  // ähnliche Wortart und Länge bevorzugen, damit es nicht zu leicht wird
  const laengen = luecken.map(w => w.length), lmin = Math.min(...laengen, 3) - 2, lmax = Math.max(...laengen, 6) + 3;
  const gut = mischen(kand.filter(w => w.length >= lmin && w.length <= lmax)), rest = mischen(kand.filter(w => !gut.includes(w)));
  const wahl = [], nomenSoll = Math.round(anz * nomenAnteil);
  for (const w of [...gut, ...rest]) { if (wahl.length >= anz) break; const nomen = istNomen(w), nomenIst = wahl.filter(istNomen).length; if (nomen && nomenIst >= nomenSoll && wahl.length - nomenIst < anz - nomenSoll) continue; wahl.push(w); }
  for (const w of [...gut, ...rest]) { if (wahl.length >= anz) break; if (!wahl.includes(w)) wahl.push(w); }
  return wahl;
}
baustein("lueckentext", {
  name: "Lückentext", kat: "deutsch", such: "lücken einsetzen wortspeicher", ic: "M3 8h5M11 8h4M3 14h3M9 14h6M18 14h3M3 20h8M10 8h0M16 8h5",
  neu: () => ({ anw: "Setze die passenden Wörter ein.", text: "Im [Herbst] fallen die bunten [Blätter] von den Bäumen. Der [Igel] sucht sich ein warmes [Versteck] für den Winter.", speicher: true, laenge: "gleich", reihe: [], extra: false, extraAnz: 3, extraText: "" }),
  anw: "Setze die passenden Wörter ein.",
  f: [{ t: "lang", k: "text", l: "Text ([Wort] wird zur Lücke)", rich: true, zeilen: 7, gen: true }, { t: "an", k: "speicher", l: "Wortspeicher" },
    { t: "an", k: "einmal", l: "Jede Lösung nur einmal im Speicher", gen: true, wenn: d => d.speicher },
    { t: "an", k: "extra", l: "Zusätzliche Wörter im Wortspeicher", gen: true, wenn: d => d.speicher },
    { t: "zahl", k: "extraAnz", l: "Anzahl zusätzlicher Wörter", min: 1, max: 12, gen: true, wenn: d => d.speicher && d.extra },
    { t: "lang", k: "extraText", l: "Zusätzliche Wörter (anpassbar, mit Komma getrennt)", zeilen: 2, gen: true, wenn: d => d.speicher && d.extra },
    { t: "knopf", a: "extraNeu", l: "Neue Vorschläge", wenn: d => d.speicher && d.extra },
    { t: "wahl", k: "laenge", l: "Lückenlänge", o: [["gleich", "Gleich lang"], ["passend", "Passend"]] }, { t: "wuerfel", l: "Wortspeicher mischen", wenn: d => d.speicher }],
  gen(d) {
    if (d.extra && (!d.extraText || d.extraText === d._extraAuto || (d._extraAnz && d._extraAnz !== d.extraAnz && d.extraText === d._extraAuto))) { d.extraText = d._extraAuto = ablenker(d).join(", "); d._extraAnz = d.extraAnz; }
    d.reihe = mischen(speicherWoerter(d).map((_, i) => i));
  },
  aktion: { extraNeu(d) { d.extraText = d._extraAuto = ablenker(d).join(", "); d._extraAnz = d.extraAnz; d.reihe = mischen(speicherWoerter(d).map((_, i) => i)); } },
  render(d, c) {
    const ws = lueckenWoerter(d.text), o = { fam: c.fam, size: c.size }, alleW = speicherWoerter(d);
    if (!d.reihe || d.reihe.length !== alleW.length) d.reihe = mischen(alleW.map((_, i) => i));
    const maxW = Math.max(18, ...ws.map(w => txtBreite(w, o) + 6));
    const runs = lueckenRuns(d.text || "").map(r => r.lw != null ? { luecke: d.laenge === "passend" ? Math.max(12, txtBreite(r.lw, o) + 6) : maxW, loes: r.lw } : r);
    let y = 0, svg = "";
    const br = [];
    if (d.speicher && ws.length) {
      const pad = 3, items = d.reihe.map(i => alleW[i]).filter(Boolean), lh = c.size * PT * 1.6;
      let xx = pad, zy = pad, inner = "";
      for (const w of items) { const bw = txtBreite(w, o); if (xx + bw > c.w - pad && xx > pad) { xx = pad; zy += lh; } inner += txt(xx, zy + lh * .7, w, o); xx += bw + 7; }
      const h = zy + lh + pad;
      svg += S.rect(.2, .2, c.w - .4, h, { d: .35, rx: 2, strich: "1.6 1.1" }) + inner;
      y = h + 4;   // kein Umbruch direkt nach dem Wortspeicher: er bleibt beim Text
    }
    const s = satz(runs, { w: c.w, size: c.size, fam: c.fam, lh: 1.75, loes: c.loes, y0: y });
    svg += s.svg; s.zeilen.forEach(zz => br.push(zz.y1));
    return { h: y + s.h, svg, br };
  },
  word: (d, c, W) => {
    const ws = lueckenWoerter(d.text), out = [];
    const alleW = speicherWoerter(d);
    if (d.speicher && ws.length) out.push(W.kasten([W.p((d.reihe && d.reihe.length === alleW.length ? d.reihe : alleW.map((_, i) => i)).map(i => alleW[i]).join("     "), {})], { strich: true }));
    const runs = lueckenRuns(d.text || "").map(r => r.lw != null ? { luecke: Math.max(18, ...ws.map(w => txtBreite(w, { fam: c.fam, size: c.size }) + 6)), loes: r.lw } : r);
    out.push(...W.text(runs, { zeilenabstand: 1.75, loes: c.loes }));
    return out;
  },
});

/* ---------- Silben ---------- */
/* Trennung wie in der Lesehilfe (silben.js, wird später geladen); eigene Trennung mit „|“ geht vor */
/* silben.js trennt wie am Zeilenende; für Silbenbögen braucht es an wenigen Stellen die Sprechsilbe (Le-o, A-cker, da-raus) */
const SPRECH = Object.fromEntries("Le|o The|o The|a|ter Ra|di|o Ko|a|la Vi|ta|min Vi|ta|mi|ne Pul|lo|ver".split(" ").map(x => [x.replace(/\|/g, "").toLowerCase(), x.split("|")]));
function silben(w) {
  if (w.includes("|")) return w.split("|").filter(Boolean);
  const x = SPRECH[w.toLowerCase()]; if (x) { let i = 0; return x.map(t => w.slice(i, i += t.length)); }
  const s = [...AB.silben(w)];
  if (s[0].length > 2 && /^[aeouäöü](ck|sch|ch|pr|kr|dr|tr|gr)[aeiouäöüy]/i.test(s[0])) s.splice(0, 1, s[0][0], s[0].slice(1));
  if (s.length > 1 && /^(dar|her|hin|wor)$/i.test(s[0]) && /^[aeiouäöü]/i.test(s[1])) s.splice(0, 2, s[0].slice(0, -1), s[0].slice(-1) + s[1]);
  return s;
}
AB.sprechsilben = silben;
/* Mitsprechen: „Lange Wörter gliedern“ (ssf S. 12) – Silbenbögen unter das Wort malen, das Wort in Silben getrennt daneben schreiben */
const GLIEDERN_TEXT = "Wol|ken|krat|zer Kar|tof|fel|puf|fer Re|gen|bo|gen|far|ben Ap|fel|ku|chen|duft Ben|zin|ka|nis|ter Som|mer|spros|sen Sand|kas|ten|kin|der Klas|sen|kas|se Feu|er|sa|la|man|der Wasch|ma|schi|nen|ge|räu|sche E|le|fan|ten|kin|der Kin|der|wa|gen|rä|der";
const SIL_ANW = "Ich male unter jedes Wort Silbenbögen und schreibe dann die Wörter in Silben getrennt daneben.", SIL_STD = "Lies die Wörter in Silben.";
function silbenGliedern(d, c) {
  const size = c.size * ({ normal: 1, gross: 1.15, riesig: 1.3 }[d.gr] || 1.15), o = { fam: c.fam, size }, ws = String(d.text || "").split(/\s+/).filter(Boolean);
  const wW = Math.min(c.w * .55, Math.max(...ws.map(w => txtBreite(w.replace(/\|/g, ""), o)))) + 6, rh = size * PT * 2.75;
  const bg = (x0, x1, y) => `<path d="M${r2(x0 + .3)} ${r2(y)} Q${r2((x0 + x1) / 2)} ${r2(y + 2.2)} ${r2(x1 - .3)} ${r2(y)}" fill="none" stroke="${c.loes ? L : "none"}" stroke-width=".35" stroke-linecap="round"/>`;
  let svg = "";
  ws.forEach((w, i) => {
    const bl = i * rh + size * PT * 1.45, sb = silben(w), glatt = w.replace(/\|/g, "");
    svg += txt(0, bl, glatt, o) + S.linie(wW, bl + 1, c.w, bl + 1, { d: .3 });
    if (c.loes) {
      let xp = 0; for (const t of sb) { const tb = txtBreite(t, o); svg += bg(xp + .5, xp + tb - .5, bl + 1.4); xp += tb; }
      svg += txt(wW + 2, bl, sb.join("-"), { ...o, farbe: L });
    }
  });
  return { h: ws.length * rh, svg, br: ws.map((_, i) => (i + 1) * rh) };
}
baustein("silben", {
  name: "Silben", kat: "deutsch", such: "silbenbögen silbentrennung lesen silben schwingen", ic: "M3 14c2 4 5 4 7 0M12 14c2 4 5 4 7 0M4 10h5M13 10h5",
  neu: () => ({ anw: "Lies die Wörter in Silben.", text: "Banane Tomate Schokolade\nSonne Wolke Regenbogen", art: "boegen", gr: "gross" }),
  anw: "Lies die Wörter in Silben.",
  f: [{ t: "lang", k: "text", l: "Text (Trennung selbst festlegen: Ba|na|ne)", zeilen: 5 },
    { t: "wahl", k: "art", l: "Darstellung", o: [["boegen", "Bögen"], ["farbig", "Farbig"], ["aufgabe", "Bögen selbst zeichnen"], ["gliedern", "Lange Wörter gliedern"]], gen: true },
    { t: "wahl", k: "gr", l: "Schriftgröße", o: [["normal", "Normal"], ["gross", "Groß"], ["riesig", "Sehr groß"]] }],
  gen(d) {
    if (d.art === "gliedern") {
      if (!d.anw || d.anw === SIL_STD) d.anw = SIL_ANW;
      if (!d.text || d.text === this.neu().text) d.text = GLIEDERN_TEXT;
    } else {
      if (d.anw === SIL_ANW) d.anw = SIL_STD;
      if (d.text === GLIEDERN_TEXT) d.text = this.neu().text;
    }
  },
  render(d, c) {
    if (d.art === "gliedern") return silbenGliedern(d, c);
    const size = c.size * ({ normal: 1, gross: 1.3, riesig: 1.6 }[d.gr] || 1.3);
    const runs = [];
    String(d.text || "").split("\n").forEach((zeile, zi) => {
      if (zi) runs.push({ nl: true });
      zeile.split(/(\s+)/).forEach(tok => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { runs.push({ t: " " }); return; }
        const m = /^([^\p{L}|]*)([\p{L}|]+)([^\p{L}|]*)$/u.exec(tok);
        if (!m) { runs.push({ t: tok }); return; }
        if (m[1]) runs.push({ t: m[1] });
        silben(m[2]).forEach((sb, k) => {
          const bogen = d.art === "boegen" || (d.art === "aufgabe" && c.loes);
          runs.push({ t: sb, bogen, farbe: d.art === "farbig" ? (k % 2 ? "#d22f27" : "#1f5fd1") : undefined, bogenFarbe: d.art === "aufgabe" ? L : undefined });
        });
        if (m[3]) runs.push({ t: m[3] });
      });
    });
    const s = satz(runs, { w: c.w, size, fam: c.fam, lh: 2.1 });
    return { h: s.h, svg: s.svg, br: s.zeilen.map(zz => zz.y1) };
  },
});

/* ---------- Buchstabensalat (Purzelwörter) ----------
   Eigene Wörter (Lernwörter, Wörter zum Thema …): Buchstaben oder Silben als Kärtchen durcheinander, darunter die Schreiblinie.
   Silben trennt das Tool selbst; eigene Trennung mit „|“ (Scho|ko|la|de). Lösung in Lineaturgröße auf der Linie. */
const SALAT_ANW = { buchstaben: "Ordne die Buchstaben. Schreibe das Wort.", silben: "Ordne die Silben. Schreibe das Wort." };
const salatTeile = (w, d) => d.purzel === "silben" ? silben(w) : [...w.replace(/\|/g, "")];
const salatWort = w => w.replace(/\|/g, "");
/* Anfang: „vorn“ = erster Buchstabe/erste Silbe steht vorn, „markiert“ = ist gelb hinterlegt (beides einzeln schaltbar).
   Frühere Blätter: „Anfangsbuchstabe steht vorn“ war immer auch markiert. */
const salatMark = d => d.markiert ?? !!d.anfang;
const salatSig = d => JSON.stringify([d.woerter, d.purzel, !!d.anfang]);
/* kurz verwendeter Schlüssel „teile“ kollidierte mit den Teilaufgaben des Editors → „purzel“ */
const salatAlt = d => { if (typeof d.teile === "string") { d.purzel ||= d.teile; delete d.teile; } };
function salatGen(d) {
  salatAlt(d);
  if (!d.anw || Object.values(SALAT_ANW).includes(d.anw)) d.anw = SALAT_ANW[d.purzel] || SALAT_ANW.buchstaben;
  d.salat = liste(d.woerter).map(w => {
    const t = salatTeile(w, d), fest = d.anfang && t.length > 1 ? 1 : 0, rest = t.slice(fest).map((x, i) => i);
    let m = rest;
    for (let i = 0; i < 30 && (m.every((x, k) => x === k) || (fest === 0 && m[0] === 0 && rest.length > 2)) && rest.length > 1; i++) m = mischen(rest);
    return [...(fest ? [0] : []), ...m.map(i => i + fest)];
  });
  d._salatSig = salatSig(d);
}
const istSilben = d => d.purzel === "silben";
baustein("buchstabensalat", {
  name: "Buchstabensalat", kat: "deutsch", such: "buchstabensalat purzelwörter buchstaben silben ordnen wörter lernwörter eigene wörter rechtschreiben",
  ic: "M3 5h5v5H3zM10 5h5v5h-5zM17 5h4v5h-4zM3 18h18M6 14l2 2 2-2",
  neu: () => ({ anw: SALAT_ANW.buchstaben, woerter: "Schule, Tafel, Pause, Freund, Hefte, Stifte", purzel: "buchstaben", klein: true, markiert: false, anfang: false, kaertchen: true, lin: "4", sp: "0" }),
  anw: SALAT_ANW.buchstaben,
  f: [{ t: "lang", k: "woerter", l: "Wörter (mit Komma oder je Zeile; Silben selbst trennen mit |)", zeilen: 4, gen: true, platzhalter: "z. B. eure Lernwörter" },
    { t: "wahl", k: "purzel", l: "Durcheinander", o: [["buchstaben", "Buchstaben"], ["silben", "Silben"]], gen: true },
    { t: "an", k: "markiert", l: "Anfangsbuchstabe markieren", wenn: d => !istSilben(d) },
    { t: "an", k: "anfang", l: "Anfangsbuchstabe steht vorn", gen: true, wenn: d => !istSilben(d) },
    { t: "an", k: "markiert", l: "Erste Silbe markieren", wenn: istSilben },
    { t: "an", k: "anfang", l: "Erste Silbe steht vorn", gen: true, wenn: istSilben },
    { t: "an", k: "klein", l: "Alles klein (Groß-/Kleinschreibung selbst finden)" },
    { t: "an", k: "kaertchen", l: "Buchstaben in Kärtchen", standard: true },
    { t: "lin", k: "lin", l: "Lineatur" },
    { t: "wahl", k: "sp", l: "Pro Zeile", o: [["0", "Auto"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]] },
    { t: "wuerfel", l: "Neu mischen" }],
  gen: salatGen,
  render(d, c) {
    const ws = liste(d.woerter);
    if (!ws.length) return { h: 8, svg: txt(0, 5, "Schreibe Wörter in das Feld „Wörter“.", { fam: c.fam, size: c.size * .85, farbe: FARBE.grau }), br: [] };
    salatAlt(d); if (d.markiert === undefined) d.markiert = !!d.anfang;
    if (!d.salat || d.salat.length !== ws.length || d._salatSig !== salatSig(d)) salatGen(d);
    /* kurzes Antwortfeld: standardmäßig eine einfache Schreiblinie, Blatt-Lineatur nur auf Wunsch („Blatt“ = "") */
    const art = d.lin === undefined ? "4" : d.lin && AB.LINEATUR[d.lin] ? d.lin : c.lin, kart = d.kaertchen !== false, mark = salatMark(d);
    const fz = c.size * PT, kh = fz * 1.75, abst = sz => (kart ? 1.5 : 2.2) * sz / c.size, MIN = .7;
    const klein = t => d.klein ? t.toLowerCase() : t;
    /* Kärtchen eines Worts: [Text, Breite, markiert, Größe] in gemischter Reihenfolge */
    const reihe = (w, i, sz) => { const t = salatTeile(w, d), o = { fam: c.fam, size: sz };
      return (d.salat[i] || t.map((_, k) => k)).filter(k => k < t.length).map(k => { const x = klein(t[k]); return [x, kart ? Math.max(txtBreite(x, o) + 3.6 * sz / c.size, kh * .8 * sz / c.size) : txtBreite(x, o), k === 0 && mark, sz]; }); };
    const rb = r => r.reduce((a, x) => a + x[1], 0) + abst(r[0]?.[3] || c.size) * (r.length - 1);
    const gs = AB.lineaturGroesse(art, c.fam, c.size), lmin = ws.map(w => txtBreite(salatWort(w), { fam: c.fam, size: gs }) + 8);
    /* Raster: gleich breite Spalten, und alle Wörter haben gleich große Kärtchen. Ein langes Wort belegt zwei (oder mehr) Spalten,
       freie Plätze in einer Reihe füllt das nächste Wort, das hineinpasst. */
    const gap = 6, voll1 = ws.map((w, i) => rb(reihe(w, i, c.size)) / c.size);   // Breite wächst mit der Schriftgröße
    const plan = (k, sz) => {
      const cw = (c.w - gap * (k - 1)) / k, breite = s => s * cw + (s - 1) * gap, reihen = [], offen = ws.map((_, i) => i);
      const span = ws.map((_, i) => { let s = 1; while (s < k && Math.max(voll1[i] * sz, lmin[i]) > breite(s) + .01) s++; return s; });
      while (offen.length) { const r = [], frei = () => k - r.reduce((a, i) => a + span[i], 0);
        r.push(offen.shift()); for (let j = 0; j < offen.length && frei() > 0;) { if (span[offen[j]] <= frei()) r.push(...offen.splice(j, 1)); else j++; } reihen.push(r); }
      return { cw, breite, span, reihen, sz, passt: ws.every((_, i) => voll1[i] * sz <= breite(span[i]) + .01) };
    };
    /* Auto: die Spaltenzahl mit den wenigsten Reihen; verkleinerte Kärtchen und Wörter über mehrere Spalten zählen dagegen */
    const wahl = +d.sp ? [Math.min(+d.sp, ws.length)] : [1, 2, 3, 4].filter(k => k <= ws.length), stufen = [1, .94, .88, .82, .76, MIN];
    const kosten = P => P.reihen.length + 3 * (1 - P.sz / c.size) + .6 * P.span.filter(s => s > 1).length / ws.length;
    const suche = st => wahl.flatMap(k => st.map(f => plan(k, c.size * f))).filter(P => P.passt);
    let plaene = suche(stufen.slice(0, 3)); if (!plaene.length) plaene = suche(stufen);   // deutlich kleiner nur, wenn es anders nicht passt
    /* ein sehr langes Wort in einem schmalen Baustein: so klein wie nötig, für alle Wörter gleich */
    const { cw, breite, span, reihen, sz } = plaene.sort((a, b) => kosten(a) - kosten(b))[0] || plan(wahl[0], Math.max(c.size * .4, c.w / Math.max(...voll1)));
    const Lt = AB.lineatur(art, cw, 1), zh = kh + 2.5 + Lt.h, za = 7;
    let svg = ""; const br = [], zonen = [];
    reihen.forEach((r, z) => {
      let x = 0; const y = z * (zh + za);
      for (const i of r) {
        const w = ws[i], bw0 = breite(span[i]);
        const rr = reihe(w, i, sz);
        let xx = x; const khs = kh * sz / c.size, ky = y + (kh - khs) / 2;
        svg += `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(bw0)}" height="${r2(zh)}" fill="#fff" fill-opacity="0"/>`;
        for (const [t, bw, erst] of rr) {
          if (kart) svg += S.rect(xx, ky, bw, khs, { d: erst ? .55 : .3, rx: 1.2, fill: erst ? "#fdf1c7" : "none" });
          else if (erst) svg += S.rect(xx - .6, ky + .4, bw + 1.2, khs - .8, { fill: "#fdf1c7", farbe: "none", rx: 1 });
          svg += txt(xx + bw / 2, ky + khs / 2 + sz * PT * .36, t, { fam: c.fam, size: sz, anchor: "mitte", b: !kart });
          xx += bw + abst(sz);
        }
        const ly = y + kh + 2.5, L1 = AB.lineatur(art, bw0, 1);
        svg += `<g transform="translate(${r2(x)} ${r2(ly)})">${L1.svg}${c.loes ? AB.loesAufLinien(salatWort(w), L1, art, { ...c, w: bw0 }) : ""}</g>`;
        zonen.push({ t: "lin", k: "lin", x, y: ly, w: bw0, h: L1.h });
        x += bw0 + gap;
      }
      br.push(y + zh);
    });
    return { h: reihen.length * (zh + za) - za, svg, br, zonen };
  },
});

/* ---------- Sätze ordnen ---------- */
/* Satz mit „|“: Satzglieder als Blöcke (die schüler der 3b | besuchen | heute | den zoo) – Lösung mit großem Anfang und Punkt */
const satzTeile = s => s.includes("|") ? s.replace(/[.!?]\s*$/, "").split("|").map(t => t.trim()).filter(Boolean) : s.split(/\s+/);
const satzLoes = s => { if (!s.includes("|")) return s; const z = (s.match(/[.!?]\s*$/) || ["."])[0].trim(), t = satzTeile(s).join(" "); return t.charAt(0).toUpperCase() + t.slice(1) + z; };
/* Duden Grundschulgrammatik: Sätze des gewählten Kapitels als Text (je Zeile einer) – mit Herkunftszeile */
function satzBuch(d) { const gsg = AB.gsgIst(d.gsg) ? AB.gsgWahl("sb", d.gsg, d.n || 4) : null; AB.gsgHerkunft(d, gsg); if (gsg) d.saetze = gsg.items.map(e => e[0]).join("\n"); }
function satzGen(d) { d.mix = String(d.saetze || "").split("\n").map(s => s.trim()).filter(Boolean).map(s => { const w = satzTeile(s); let m = w; for (let i = 0; i < 20 && m.join(" ") === w.join(" ") && w.length > 1; i++) m = mischen(w); return m; }); }
baustein("satzbau", {
  name: "Sätze ordnen", kat: "deutsch", such: "satzbau wörter ordnen satz", ic: "M3 6h5v4H3zM10 6h4v4h-4zM16 6h5v4h-5zM3 16h18",
  neu: () => ({ anw: "Ordne die Wörter zu einem Satz.", saetze: "Der Hund spielt im Garten.\nIm Herbst fallen die Blätter.\nWir lesen ein spannendes Buch.", lin: "", plus: 0 }),
  anw: "Ordne die Wörter zu einem Satz.",
  f: [{ t: "wahl", k: "gsg", l: "Sätze", std: "", get o() { return [["", "Eigene Sätze"], ...AB.gsgOptionen("sb")]; }, gen: true, wenn: () => AB.gsgOptionen("sb").length > 0 },
    { t: "lang", k: "saetze", l: "Sätze (je Zeile einer; Satzglieder als Blöcke mit | trennen)", zeilen: 5, gen: true, wenn: d => !AB.gsgIst(d.gsg) }, { t: "zahl", k: "n", l: "Anzahl Sätze", min: 1, max: 8, gen: true, wenn: d => AB.gsgIst(d.gsg) },
    { t: "lin", k: "lin", l: "Lineatur" }, { t: "zahl", k: "plus", l: "Zusätzliche Zeilen je Satz", min: 0, max: 6 }, { t: "wuerfel" }],
  gen: d => { satzBuch(d); satzGen(d); },
  render(d, c) {
    const ss = String(d.saetze || "").split("\n").map(s => s.trim()).filter(Boolean);
    if (!d.mix || d.mix.length !== ss.length) satzGen(d);
    const art = d.lin && AB.LINEATUR[d.lin] ? d.lin : c.lin, o = { fam: c.fam, size: c.size };
    let y = 0, svg = ""; const br = [], zonen = [];
    ss.forEach((s, i) => {
      let xx = 0, zy = y; const bh = c.size * PT * 1.5;
      for (const w of d.mix[i]) { const bw = txtBreite(w, o) + 4; if (xx + bw > c.w) { xx = 0; zy += bh + 2; } svg += S.rect(xx, zy, bw, bh, { d: .3, rx: 1 }) + txt(xx + 2, zy + bh * .72, w, o); xx += bw + 2.5; }
      y = zy + bh + 2;
      const sl = satzLoes(s), Lt = AB.lineatur(art, c.w, Math.max(1, Math.ceil(txtBreite(sl, { fam: c.fam, size: AB.lineaturGroesse(art, c.fam, c.size) }) / c.w)) + (+d.plus || 0));
      svg += `<g transform="translate(0 ${r2(y)})">${Lt.svg}${c.loes ? AB.loesAufLinien(sl, Lt, art, c) : ""}</g>`;
      zonen.push({ t: "lin", k: "lin", x: 0, y, w: c.w, h: Lt.h });
      y += Lt.h + 5; br.push(y - 5);
    });
    return { h: y - 5, svg, br, zonen, zieh: { k: "plus", min: 0, max: 6, schritt: AB.LINEATUR[art].raster, name: "Zusätzliche Zeilen" } };
  },
});

/* ---------- Nach dem Abc ordnen ---------- */
function abcGen(d) { d.mix = mischen(liste(d.woerter)); }
baustein("abc", {
  name: "Nach dem Abc ordnen", kat: "deutsch", such: "alphabet abc ordnen wörterbuch", ic: "M4 17l3-10 3 10M5 14h4M13 7v10h3a2.5 2.5 0 0 0 0-5h-3 2.5a2.5 2.5 0 0 0 0-5z",
  neu: () => ({ anw: "Ordne die Wörter nach dem Abc.", woerter: "Zebra, Affe, Igel, Maus, Elefant, Tiger" }),
  anw: "Ordne die Wörter nach dem Abc.",
  f: [{ t: "lang", k: "woerter", l: "Wörter", zeilen: 3, gen: true }, { t: "wuerfel", l: "Neu mischen" }],
  gen: abcGen,
  render(d, c) {
    const ws = liste(d.woerter); if (!d.mix || d.mix.length !== ws.length) abcGen(d);
    const o = { fam: c.fam, size: c.size }, sortiert = [...ws].sort((a, b) => a.localeCompare(b, "de"));
    let xx = 3, zy = 3, inner = ""; const lh = c.size * PT * 1.6;
    for (const w of d.mix) { const bw = txtBreite(w, o); if (xx + bw > c.w - 3 && xx > 3) { xx = 3; zy += lh; } inner += txt(xx, zy + lh * .7, w, o); xx += bw + 8; }
    const kh = zy + lh + 3;
    let svg = S.rect(.2, .2, c.w - .4, kh, { d: .35, rx: 2, strich: "1.6 1.1" }) + inner, y = kh + 5;
    const sp = 2, zl = Math.ceil(ws.length / sp), cw = (c.w - 8) / sp, rz = c.size * PT * 2.4;
    for (let i = 0; i < ws.length; i++) {
      const xx2 = Math.floor(i / zl) * (cw + 8), yy = y + (i % zl) * rz + rz - 3;
      svg += txt(xx2, yy - .8, `${i + 1}.`, { fam: c.fam, size: c.size }) + S.linie(xx2 + 8, yy, xx2 + cw, yy, { d: .3 });
      if (c.loes) svg += txt(xx2 + 9, yy - 1.2, sortiert[i], { fam: c.fam, size: c.size, farbe: L });
    }
    return { h: y + zl * rz, svg };
  },
});

/* ---------- Anlautbilder (Grundschrift-Bilderschrift) ---------- */
const MEHR = [["sch", "S"], ["au", "A"], ["eu", "E"], ["äu", "E"], ["ei", "I"], ["ai", "I"], ["ie", "i"], ["pf", "F"], ["ng", "G"], ["qu", "Q"], ["ck", "k"], ["tz", "z"], ["ch", "#"]];
function lautbilder(wort) {
  const w = wort.toLowerCase().replace(/[^a-zäöüß]/g, ""), out = [];
  let i = 0;
  while (i < w.length) {
    const r = w.slice(i);
    if (i === 0 && (r.startsWith("sp") || r.startsWith("st"))) { out.push(r.startsWith("sp") ? "P" : "T"); i += 2; continue; }
    const m = MEHR.find(([g]) => r.startsWith(g));
    if (m) {
      let ch = m[1];
      if (ch === "#") { const vor = w.slice(Math.max(0, i - 2), i); ch = /(a|o|u|au)$/.test(vor) && !/(eu|äu|ei|ai)$/.test(vor) ? "C" : "H"; }
      if (out[out.length - 1] !== ch) out.push(ch);
      i += m[0].length; continue;
    }
    const ch = w[i];
    if (!(ch === "h" && i > 0 && "aeiouäöü".includes(w[i - 1]) && (i === w.length - 1 || !"aeiouäöü".includes(w[i + 1])))) if (out[out.length - 1] !== ch) out.push(ch);
    i++;
  }
  return out;
}
AB.lautbilder = lautbilder;
const GSB_W = .6, GSB_H = .45;
const ANLAUT_ANW = ["Lies die Bilder. Schreibe das Wort.", "Welchen Laut hörst du am Anfang?"];
baustein("anlaut", {
  name: "Anlautbilder", kat: "deutsch", such: "anlaut lautbilder anlauttabelle bilderschrift lesen schreiben", ic: "M3 6h8v6H3zM13 6h8v6h-8zM4 17h16",
  neu: () => ({ anw: "Lies die Bilder. Schreibe das Wort.", woerter: "Mama, Oma, Sofa, Nase, Limo", modus: "woerter", gr: 26 }),
  anw: "Lies die Bilder. Schreibe das Wort.",
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["woerter", "Wörter lesen"], ["anlaut", "Anlaut finden"]], gen: true },
    { t: "lang", k: "woerter", l: "Wörter", zeilen: 3, wenn: d => d.modus !== "anlaut" }, { t: "lang", k: "laute", l: "Laute (z. B. m, a, sch, au)", zeilen: 2, wenn: d => d.modus === "anlaut" },
    { t: "zahl", k: "gr", l: "Bildgröße (mm)", min: 10, max: 40 }],
  gen(d) { if (!d.anw || ANLAUT_ANW.includes(d.anw)) d.anw = ANLAUT_ANW[d.modus === "anlaut" ? 1 : 0]; },
  render(d, c) {
    const g = d.gr || 18, bw = g * GSB_W, bh = g * GSB_H, fs = g / PT;
    let svg = ""; const br = [];
    if (d.modus === "anlaut") {
      const ls = liste(d.laute || "m, a, s, o, l, i, sch, au");
      const ww = bw + 4 + 14, R = raster(ls.length, c.w, ww, 8), hh = bh + 2;
      ls.forEach((l, i) => {
        const p = R.pos(i), xx = p.x + (R.zw - ww) / 2, y = p.z * (hh + 6);
        const ch = lautbilder(l)[0] || l[0];
        svg += `<text x="${r2(xx)}" y="${r2(y + bh)}" font-family="GSB" font-size="${r2(g)}">${AB.x(ch)}</text>`;
        svg += S.rect(xx + bw + 4, y + bh / 2 - 6, 14, 12, { d: .35, rx: 1 });
        if (c.loes) svg += txt(xx + bw + 11, y + bh / 2 + 3, l.length > 2 ? l : l, { fam: c.fam, size: Math.min(c.size * 1.2, 7 / PT), anchor: "mitte", farbe: L });
      });
      return { h: R.zeilen * (hh + 6) - 6, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + 6) - 6) };
    }
    let y = 0;
    for (const w of liste(d.woerter)) {
      const bs = lautbilder(w);
      let xx = 0, zy = y;
      for (const ch of bs) { if (xx + bw > c.w) { xx = 0; zy += bh + 2; } svg += `<text x="${r2(xx)}" y="${r2(zy + bh)}" font-family="GSB" font-size="${r2(g)}">${AB.x(ch)}</text>`; xx += bw + .8; }
      const ly = zy + bh + 10;
      svg += S.linie(0, ly, Math.min(c.w, Math.max(60, xx)), ly, { d: .3 });
      if (c.loes) svg += txt(1, ly - 1.4, w, { fam: c.fam, size: c.size * 1.1, farbe: L });
      y = ly + 6; br.push(y - 6);
    }
    return { h: y - 6, svg, br };
  },
});

/* ---------- Wörtersuchsel ---------- */
const RI = { "→": [1, 0], "↓": [0, 1], "↘": [1, 1], "↗": [1, -1], "←": [-1, 0], "↑": [0, -1], "↖": [-1, -1], "↙": [-1, 1] };
const RI_ALT = { einfach: ["→", "↓"], mittel: ["→", "↓", "↘"], schwer: Object.keys(RI) };
const KOMPASS = ["↖", "↑", "↗", "←", "", "→", "↙", "↓", "↘"];
const ABC = "ABCDEFGHIJKLMNOPRSTUVWZEEEAAINRST";
const ssNorm = w => w.toUpperCase().replace(/ß/g, "SS").replace(/[^A-ZÄÖÜ]/g, "");
const ssRi = d => (d.ri && d.ri.length ? d.ri : RI_ALT[d.richtung || "einfach"]).filter(r => RI[r]);
const ssListe = d => d.lm || (d.liste === false ? "aus" : "woerter");
const pfeilVon = l => { const dx = l.dx ?? Math.sign(l.xe - l.x0), dy = l.dy ?? Math.sign(l.ye - l.y0); return Object.keys(RI).find(k => RI[k][0] === dx && RI[k][1] === dy) || "→"; };
/* Pfeil als Linie mit Spitze, Mittelpunkt cx/cy */
function pfeilSvg(cx, cy, r, len, farbe = "#2f3a46", dk = .45) {
  const [dx, dy] = RI[r], m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, h = len / 2, s = len * .3;
  const x1 = cx - ux * h, y1 = cy - uy * h, x2 = cx + ux * h, y2 = cy + uy * h, w = .5;
  const a1x = x2 - s * (ux * Math.cos(w) - uy * Math.sin(w)), a1y = y2 - s * (uy * Math.cos(w) + ux * Math.sin(w));
  const a2x = x2 - s * (ux * Math.cos(-w) - uy * Math.sin(-w)), a2y = y2 - s * (uy * Math.cos(-w) + ux * Math.sin(-w));
  return `<path d="M${r2(x1)} ${r2(y1)}L${r2(x2)} ${r2(y2)}M${r2(a1x)} ${r2(a1y)}L${r2(x2)} ${r2(y2)}L${r2(a2x)} ${r2(a2y)}" fill="none" stroke="${farbe}" stroke-width="${dk}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
/* Wörter, die nicht im Gitter stehen, mit Grund */
function suchselFehlt(d) {
  const n = d.groesse || 10, drin = new Map();
  for (const l of d.lage || []) drin.set(l.w, (drin.get(l.w) || 0) + 1);
  return liste(d.woerter).map(o => {
    const w = ssNorm(o);
    if (!w) return { o, grund: "keine Buchstaben" };
    if (w.length > n) return { o, grund: `zu lang (${w.length} Buchstaben, Gitter ${n})` };
    if (drin.get(w)) { drin.set(w, drin.get(w) - 1); return null; }
    return { o, grund: "passt nicht mehr ins Gitter" };
  }).filter(Boolean);
}
AB.suchselFehlt = suchselFehlt;
function suchselGen(d) {
  if (ausThemen(d)) {
    const n = d.groesse || 10, sig = wortSig(d, n);
    if (d.zugSig !== sig) { d.woerter = wortZiehen(d, n, d.anzahl || 8).map(p => p.w).join(", "); d.zugSig = sig; }
    suchselLegen(d);
    // nicht platzierte Wörter durch andere aus dem Themen-Wortschatz ersetzen
    for (let runde = 0; runde < 4; runde++) {
      const fehlt = suchselFehlt(d); if (!fehlt.length) break;
      const raus = new Set(fehlt.map(f => f.o)), bleibt = liste(d.woerter).filter(w => !raus.has(w));
      const neu = wortZiehen(d, n, fehlt.length, new Set([...liste(d.woerter)].map(wNorm)));
      if (!neu.length) break;
      d.woerter = [...bleibt, ...neu.map(p => p.w)].join(", "); suchselLegen(d);
    }
    return;
  }
  suchselLegen(d);
}
function suchselLegen(d) {
  const n = d.groesse || 10, ws = liste(d.woerter).map(ssNorm).filter(w => w && w.length <= n), ri = ssRi(d), kreuzen = d.kreuzen !== false;
  let best = null;
  for (let versuch = 0; versuch < 40; versuch++) {
    const g = Array.from({ length: n }, () => Array(n).fill("")), lage = [];
    for (const w of [...ws].sort((a, b) => b.length - a.length)) {
      let ok = false;
      for (let t = 0; t < 400 && !ok; t++) {
        const [dx, dy] = RI[ri[z(0, ri.length - 1)]];
        const x0 = z(0, n - 1), y0 = z(0, n - 1), xe = x0 + dx * (w.length - 1), ye = y0 + dy * (w.length - 1);
        if (xe < 0 || xe >= n || ye < 0 || ye >= n) continue;
        let passt = true; for (let i = 0; i < w.length; i++) { const v = g[y0 + dy * i][x0 + dx * i]; if (v && (!kreuzen || v !== w[i])) { passt = false; break; } }
        if (!passt) continue;
        for (let i = 0; i < w.length; i++) g[y0 + dy * i][x0 + dx * i] = w[i];
        lage.push({ w, x0, y0, xe, ye, dx, dy }); ok = true;
      }
    }
    if (!best || lage.length > best.lage.length) best = { g, lage };
    if (lage.length === ws.length) break;
  }
  const pool = d.fuell === "woerter" && ws.length ? ws.join("") : ABC;
  best.g = best.g.map(r => r.map(v => v || pool[z(0, pool.length - 1)]));
  d.gitter = best.g.map(r => r.join("")); d.lage = best.lage;
}
baustein("suchsel", {
  name: "Wörtersuchsel", kat: "quiz", such: "suchsel buchstabengitter wörter suchen rätsel", ic: "M4 4h16v16H4zM8 8h.01M12 8h.01M16 8h.01M8 12h8M8 16h.01M12 16h.01",
  neu: () => ({ anw: "Finde die Wörter und kreise sie ein.", quelle: "themen", themen: ["wald"], anzahl: 8, laenge: "alle", woerter: "", groesse: 10, ri: ["→", "↓"], kreuzen: true, fuell: "zufall", schrift: "gross", lm: "woerter", lp: "rechts", zeigeRi: true, pfeil: false, start: false }),
  anw: "Finde die Wörter und kreise sie ein.",
  f: [...THEMEN_FELDER, { t: "lang", k: "woerter", l: "Wörter im Rätsel", zeilen: 3, gen: true }, { t: "info", live: true, html: d => {
      const f = suchselFehlt(d); if (!f.length) return "";
      const lang = Math.max(0, ...liste(d.woerter).map(o => ssNorm(o).length));
      const vorschlag = Math.min(20, Math.max((d.groesse || 10) + 1, lang + (f.some(x => x.grund.startsWith("passt")) ? 2 : 0)));
      return `<div class="ab-warn"><b>${f.length === 1 ? "Ein Wort fehlt" : f.length + " Wörter fehlen"} im Gitter</b>${f.map(x => `<span><i>${AB.x(x.o)}</i> – ${x.grund}</span>`).join("")}${lang > 20 ? `<small>Höchstens 20 Buchstaben pro Wort.</small>` : `<button class="knopf" data-a="suchselGroesse" data-v="${vorschlag}">Gitter auf ${vorschlag} × ${vorschlag}</button>`}</div>`;
    } }, { t: "zahl", k: "groesse", l: "Größe", min: 5, max: 20, gen: true },
    { t: "eigen", k: "ri", l: "Richtungen", html: d => { if (!d.ri) d.ri = ssRi(d); return `<div class="ab-kompass-reihe"><div class="ab-kompass" data-mehrliste="ri">${KOMPASS.map(r => r ? `<button data-v="${r}" class="${d.ri.includes(r) ? "an" : ""}" data-tip="${{ "→": "vorwärts", "↓": "nach unten", "↘": "schräg nach unten", "↗": "schräg nach oben", "←": "rückwärts", "↑": "nach oben", "↖": "schräg rückwärts nach oben", "↙": "schräg rückwärts nach unten" }[r]}">${r}</button>` : `<span>A</span>`).join("")}</div><div class="ab-kompass-schnell">${[["→ ↓", ["→", "↓"]], ["+ schräg", ["→", "↓", "↘"]], ["+ rückwärts", ["→", "↓", "←", "↑"]], ["Alle", Object.keys(RI)]].map(([n, v]) => `<button data-a="suchselRi" data-v="${v.join("")}" class="${v.length === d.ri.length && v.every(x => d.ri.includes(x)) ? "an" : ""}">${n}</button>`).join("")}</div></div>`; } },
    { t: "an", k: "kreuzen", l: "Wörter dürfen sich kreuzen", standard: true, gen: true },
    { t: "wahl", k: "fuell", l: "Füllbuchstaben", o: [["zufall", "Zufällig"], ["woerter", "Aus Wörtern"]], gen: true },
    { t: "wahl", k: "schrift", l: "Buchstaben", o: [["gross", "GROSS"], ["klein", "klein"]] },
    { t: "wahl", k: "lm", l: "Wortliste", o: [["woerter", "Wörter"], ["luecke", "I _ _ _"], ["anzahl", "Aufschreiben"], ["aus", "Keine"]] },
    { t: "wahl", k: "lp", l: "Liste", o: [["rechts", "Rechts"], ["unten", "Unten"]], wenn: d => ssListe(d) !== "aus" },
    { t: "an", k: "zeigeRi", l: "Richtungen auf dem Blatt zeigen" },
    { t: "an", k: "pfeil", l: "Richtung hinter jedem Wort", wenn: d => ["woerter", "luecke"].includes(ssListe(d)) },
    { t: "an", k: "start", l: "Anfangsbuchstaben markieren" },
    { t: "wuerfel" }],
  gen: suchselGen,
  warnung: d => { const n = suchselFehlt(d).length; return n ? (n === 1 ? "1 Wort fehlt im Gitter" : n + " Wörter fehlen im Gitter") : ""; },
  render(d, c) {
    if (!d.gitter || d.gitter.length !== d.groesse) suchselGen(d);
    const n = d.gitter.length, lm = ssListe(d), klein = d.schrift === "klein", fsL = c.size * .9, o = { fam: c.fam, size: fsL };
    const fehlt = new Set(suchselFehlt(d).map(f => f.o)), gezeigt = liste(d.woerter).filter(w => !fehlt.has(w) || !fehlt.delete(w));
    // Lage je gezeigtem Wort (für Pfeile)
    const frei = [...(d.lage || [])], lageVon = w => { const i = frei.findIndex(l => l.w === ssNorm(w)); return i < 0 ? null : frei.splice(i, 1)[0]; };
    const eintraege = gezeigt.map(w => ({ w, l: lageVon(w) }));
    const pf = d.pfeil && (lm === "woerter" || lm === "luecke");
    const breiteEintrag = e => lm === "anzahl" ? 40 : (lm === "luecke" ? txtBreite(e.w[0], o) + 1.5 + (ssNorm(e.w).length - 1) * 3.6 : txtBreite(e.w, o)) + 6 + (pf ? 7 : 0);
    const zeilenL = lm === "anzahl" ? gezeigt.map(w => ({ w })) : eintraege;
    const listeW = lm === "aus" || !zeilenL.length ? 0 : Math.max(24, ...zeilenL.map(breiteEintrag)) + 2;
    const rechts = lm !== "aus" && d.lp !== "unten";
    const k = Math.min(9, (c.w - (rechts ? listeW + 8 : 0)) / n), fs = k * .62 / PT;
    let svg = "";
    const starts = new Set(d.start ? (d.lage || []).map(l => l.x0 + "," + l.y0) : []);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      svg += S.rect(x * k, y * k, k, k, { d: .22, farbe: "#9aa6b2", fill: starts.has(x + "," + y) ? "#fff1b8" : "none" });
      const ch = d.gitter[y][x];
      svg += txt(x * k + k / 2, y * k + k * .72, klein ? ch.toLowerCase() : ch, { fam: AB.bs(), size: fs, anchor: "mitte" });
    }
    svg += S.rect(0, 0, n * k, n * k, { d: .45 });
    if (c.loes) for (const l of d.lage) {
      const x1 = l.x0 * k + k / 2, y1 = l.y0 * k + k / 2, x2 = l.xe * k + k / 2, y2 = l.ye * k + k / 2, ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, len = Math.hypot(x2 - x1, y2 - y1);
      svg += `<rect x="${r2(x1 - k * .45)}" y="${r2(y1 - k * .4)}" width="${r2(len + k * .9)}" height="${r2(k * .8)}" rx="${r2(k * .4)}" fill="none" stroke="${L}" stroke-width=".45" transform="rotate(${r2(ang)} ${r2(x1)} ${r2(y1)})"/>`;
    }
    let unten = n * k;
    // Richtungen offenlegen
    if (d.zeigeRi) {
      const y0 = unten + 3, lab = "So stehen die Wörter:", lo = { fam: c.fam, size: c.size * .8 }, bw = 6.5;
      svg += txt(0, y0 + bw * .68, lab, { ...lo, farbe: "#3b4652" });
      let xx = txtBreite(lab, lo) + 2.5;
      for (const r of Object.keys(RI).filter(r => ssRi(d).includes(r))) { svg += S.rect(xx, y0, bw, bw, { d: .3, rx: 1.2, farbe: "#9aa6b2" }) + pfeilSvg(xx + bw / 2, y0 + bw / 2, r, bw * .62); xx += bw + 1.6; }
      unten = y0 + bw;
    }
    // Wortliste
    let hListe = 0;
    if (lm !== "aus" && zeilenL.length) {
      const zh = 7.5, cols = rechts ? 1 : Math.max(1, Math.floor((c.w + 6) / (listeW + 6))), x0 = rechts ? n * k + 8 : 0, y0 = rechts ? 0 : unten + 5;
      zeilenL.forEach((e, i) => {
        const xx = x0 + (i % cols) * (listeW + 6), yy = y0 + Math.floor(i / cols) * zh;
        svg += S.rect(xx, yy + 1.2, 3.6, 3.6, { d: .3, rx: .4 });
        let tx = xx + 6;
        if (lm === "anzahl") svg += S.linie(tx, yy + 5.2, tx + 34, yy + 5.2, { d: .3, farbe: "#6f7b87" });
        else if (lm === "luecke") {
          svg += txt(tx, yy + 4.6, e.w[0], o); tx += txtBreite(e.w[0], o) + 1.5;
          for (let j = 1; j < ssNorm(e.w).length; j++) { svg += S.linie(tx, yy + 4.9, tx + 2.6, yy + 4.9, { d: .3 }); tx += 3.6; }
        } else { svg += txt(tx, yy + 4.6, e.w, o); tx += txtBreite(e.w, o); }
        if (pf && e.l) svg += pfeilSvg(tx + 4.2, yy + 3, pfeilVon(e.l), 4.2, "#2d6cdf", .4);
      });
      hListe = (rechts ? 0 : y0) + Math.ceil(zeilenL.length / cols) * zh;
    }
    return { h: Math.max(unten, hListe), svg };
  },
});

/* ---------- Kreuzworträtsel ---------- */
/* Nummern in den Kästchen: 7,5 pt, in sehr kleinen Kästchen höchstens 40 % der Kante */
const kwKlein = k => Math.min(7.5, k * .4 / PT);
function kwGen(d) {
  if (d.fest) { d.kw = JSON.parse(JSON.stringify(d.fest)); return; }   // festes Gitter aus einem Buch (Treppenrätsel, Rätselkamm …)
  if (ausThemen(d)) {
    const sig = wortSig(d, 14);
    if (d.zugSig !== sig) { d.text = wortZiehen(d, 14, d.anzahl || 8, undefined, true).map(p => `${p.w} = ${p.h}`).join("\n"); d.zugSig = sig; }
    kwLegen(d);
    for (let runde = 0; runde < 5; runde++) {
      const drin = new Set(d.kw.woerter.map(q => q.w)), zeilen = String(d.text).split("\n").filter(Boolean);
      const raus = zeilen.filter(z => !drin.has(wNorm(z.split("=")[0])));
      if (!raus.length) break;
      const neu = wortZiehen(d, 14, raus.length, new Set(zeilen.map(z => wNorm(z.split("=")[0]))), true);
      if (!neu.length) break;
      d.text = [...zeilen.filter(z => !raus.includes(z)), ...neu.map(p => `${p.w} = ${p.h}`)].join("\n"); kwLegen(d);
    }
    return;
  }
  kwLegen(d);
}
/* Wörter, die im Kreuzworträtsel keinen Platz gefunden haben */
const kwFehlt = d => { if (!d.kw || d.fest) return []; const drin = d.kw.woerter.map(q => q.w); return String(d.text || "").split("\n").map(z => z.trim()).filter(Boolean).map(z => z.split("=")[0].trim()).filter(w => { const n = wNorm(w), i = drin.indexOf(n); if (i < 0) return n.length > 1; drin.splice(i, 1); return false; }); };
function kwLegen(d) {
  const paare = String(d.text || "").split("\n").map(s => s.trim()).filter(Boolean).map(s => { const [w, ...h] = s.split("="); return { w: w.trim().toUpperCase().replace(/ß/g, "SS").replace(/[^A-ZÄÖÜ]/g, ""), h: h.join("=").trim() }; }).filter(p => p.w.length > 1);
  if (!paare.length) { d.kw = { w: 1, h: 0, woerter: [] }; return; }
  let best = null;
  for (let versuch = 0; versuch < 40; versuch++) {
    const reihe = versuch ? mischen(paare) : [...paare].sort((a, b) => b.w.length - a.w.length);
    const zellen = new Map(), gesetzt = [];
    const key = (x, y) => x + "," + y;
    const kannSetzen = (w, x, y, dx, dy) => {
      let kreuz = 0;
      if (gesetzt.some(g => g.x === x && g.y === y)) return -1; // jedes Wort bekommt ein eigenes Startfeld und damit eine eigene Nummer
      if (zellen.has(key(x - dx, y - dy)) || zellen.has(key(x + dx * w.length, y + dy * w.length))) return -1;
      for (let i = 0; i < w.length; i++) {
        const cx = x + dx * i, cy = y + dy * i, v = zellen.get(key(cx, cy));
        if (v) { if (v.ch !== w[i] || v[dx ? "h" : "v"]) return -1; kreuz++; continue; }
        if (zellen.has(key(cx + dy, cy + dx)) || zellen.has(key(cx - dy, cy - dx))) return -1;
      }
      return kreuz;
    };
    const setze = (p, x, y, dx, dy) => { for (let i = 0; i < p.w.length; i++) { const k = key(x + dx * i, y + dy * i); const v = zellen.get(k) || { ch: p.w[i] }; v[dx ? "h" : "v"] = true; zellen.set(k, v); } gesetzt.push({ ...p, x, y, dx, dy }); };
    const offen = [...reihe];
    setze(offen.shift(), 0, 0, 1, 0);
    let fortschritt = true;
    while (offen.length && fortschritt) {
      fortschritt = false;
      for (let oi = 0; oi < offen.length; oi++) {
        const p = offen[oi]; let bestP = null;
        for (const [k, v] of zellen) {
          const [cx, cy] = k.split(",").map(Number);
          for (let i = 0; i < p.w.length; i++) if (p.w[i] === v.ch) for (const [dx, dy] of [[1, 0], [0, 1]]) {
            const x = cx - dx * i, y = cy - dy * i, s = kannSetzen(p.w, x, y, dx, dy);
            if (s > 0 && (!bestP || s > bestP.s || (s === bestP.s && Math.random() < .3))) bestP = { x, y, dx, dy, s };
          }
        }
        if (bestP) { setze(p, bestP.x, bestP.y, bestP.dx, bestP.dy); offen.splice(oi, 1); oi--; fortschritt = true; }
      }
    }
    const xs = [...zellen.keys()].map(k => +k.split(",")[0]), ys = [...zellen.keys()].map(k => +k.split(",")[1]);
    const bw = Math.max(...xs) - Math.min(...xs) + 1, bh = Math.max(...ys) - Math.min(...ys) + 1;
    const wert = gesetzt.length * 100 - (bw * bh) / 10 - Math.abs(bw - bh * 1.3);
    if (!best || wert > best.wert) best = { wert, gesetzt: gesetzt.map(g => ({ ...g, x: g.x - Math.min(...xs), y: g.y - Math.min(...ys) })), bw, bh };
  }
  // Nummern nach Lesereihenfolge
  const starts = [...new Set(best.gesetzt.map(g => g.y * 1000 + g.x))].sort((a, b) => a - b);
  best.gesetzt.forEach(g => g.nr = starts.indexOf(g.y * 1000 + g.x) + 1);
  d.kw = { w: best.bw, h: best.bh, woerter: best.gesetzt.map(({ w, h, x, y, dx, nr }) => ({ w, h, x, y, q: dx === 1, nr })) };
}
/* Lösungswort: nummerierte, grau markierte Felder ergeben der Reihe nach ein Wort */
const LW_VORSCHLAG = ["SONNENSCHEIN", "REGENBOGEN", "SCHATZKISTE", "ABENTEUER", "FREUNDSCHAFT", "GEBURTSTAG", "SCHMETTERLING", "WINTERSCHLAF", "ENTDECKER", "FORSCHER", "SCHULHOF", "SPIELPLATZ", "LESERATTE", "STERNSCHNUPPE", "WUNDERBAR", "FANTASTISCH", "SOMMERFERIEN", "BLUMENWIESE", "GARTENZWERG", "SCHNEEMANN", "KLASSENFEST", "ZAUBERSPRUCH", "SONNE", "BLUME", "SCHULE", "FREUND", "SOMMER", "WINTER", "FERIEN", "TIERE", "SPIEL", "STERN", "REGEN", "NATUR", "GARTEN", "APFEL", "LESEN", "RATEN"];
const kwNummern = d => { const ws = d.kw.woerter; ws.map((_, i) => i).sort((a, b) => (ws[a].y - ws[b].y) || (ws[a].x - ws[b].x)).forEach((wi, k) => ws[wi].nr = k + 1); };
const kwZelle = (q, i) => (q.x + (q.q ? i : 0)) + "," + (q.y + (q.q ? 0 : i));
function kwFelder(d) {
  // alle Felder mit Buchstabe und Anzahl der Wörter, zu denen sie gehören
  const felder = new Map();
  d.kw.woerter.forEach((q, wi) => { for (let i = 0; i < q.w.length; i++) { const z = kwZelle(q, i), f = felder.get(z) || { ch: q.w[i], ws: [] }; f.ws.push(wi); felder.set(z, f); } });
  return felder;
}
const kwLeer = d => ausThemen(d) && d.kw && !d.kw.woerter.length, KW_LEER = "Diese Themen haben keine Hinweise";
const kwMaxLw = d => Math.min(14, [...kwFelder(d).values()].filter(f => f.ws.length === 1).length);
function kwLoesung(d) {
  if (!d.kw) return;
  kwNummern(d);
  if (d.lw === false) { d.kw.loes = null; return; }
  const felder = kwFelder(d), ws = d.kw.woerter;
  // Buchstaben aus beliebigen Feldern (keine Kreuzungsfelder), gut über die Wörter verteilt
  const zuordnen = wort => {
    const frei = [...felder].filter(([, f]) => f.ws.length === 1);
    for (const ch of new Set(wort)) if (frei.filter(([, f]) => f.ch === ch).length < [...wort].filter(x => x === ch).length) return null;
    for (let t = 0; t < 20; t++) {
      const zellen = [], belegt = new Set(), proWort = ws.map(() => 0);
      const geht = k => {
        if (k === wort.length) return true;
        const kand = mischen(frei.filter(([z, f]) => f.ch === wort[k] && !belegt.has(z))).sort((a, b) => proWort[a[1].ws[0]] - proWort[b[1].ws[0]] || (zellen.length && a[1].ws[0] === felder.get(zellen[k - 1]).ws[0] ? 1 : 0) - (zellen.length && b[1].ws[0] === felder.get(zellen[k - 1]).ws[0] ? 1 : 0));
        for (const [z, f] of kand.slice(0, 4)) {
          zellen.push(z); belegt.add(z); proWort[f.ws[0]]++;
          if (geht(k + 1)) return true;
          zellen.pop(); belegt.delete(z); proWort[f.ws[0]]--;
        }
        return false;
      };
      if (geht(0)) return zellen;
    }
    return null;
  };
  const eigen = wNorm(d.lwort || "");
  let zellen = null, wort = eigen;
  if (eigen) zellen = zuordnen(eigen);
  else {
    // möglichst lange Wörter: erst Themenname und Themenwörter, dann der übrige Wortschatz und eine Grundliste
    const imRaetsel = new Set(ws.map(q => q.w)), max = kwMaxLw(d);
    const themenNamen = (d.themen || []).flatMap(t => { const n = AB.WORT.themen[t]?.name || String(t).split(/[-_]/)[0]; return [wNorm(n), ...n.split(/[\s,/-]+/).map(wNorm)]; });
    const themenWoerter = (d.quelle === "themen" ? (d.themen || []).map(t => AB.WORT.themen[t]).filter(Boolean) : themenZu(ws.map(q => q.w)).slice(0, 3)).flatMap(t => [wNorm(t.name.split(" ")[0]), ...t.paare.map(p => wNorm(p.w))]);
    const alle = Object.values(AB.WORT.themen).flatMap(t => t.paare.map(p => wNorm(p.w)));
    const passt = w => w.length >= 4 && w.length <= max && !imRaetsel.has(w);
    const liste = l => mischen([...new Set(l.filter(passt))]).sort((a, b) => b.length - a.length);
    const thema = liste([...themenNamen, ...themenWoerter]), grund = liste(LW_VORSCHLAG), rest = liste(alle);
    // Vorrang: passendes Themenwort, dann kindgerechte Grundliste, dann übriger Wortschatz – jeweils möglichst lang
    const stufen = [[thema, 6], [grund, 7], [thema, 5], [grund, 5], [rest, 6], [thema, 4], [grund, 4]];
    suche: for (const [l, grenze] of stufen) {
      let n = 0;
      for (const w of l) { if (w.length < grenze) break; if (++n > 300) break; const z = zuordnen(w); if (z) { zellen = z; wort = w; break suche; } }
    }
  }
  d.kw.loes = wort ? { wort, zellen } : null;
}
const kwLwWarnung = d => d.lw !== false && d.kw?.loes && !d.kw.loes.zellen ? `Das Lösungswort „${d.kw.loes.wort}“ passt nicht: Nicht alle Buchstaben kommen oft genug im Rätsel vor (Kreuzungsfelder zählen nicht).${d.kw.loes.wort.length > kwMaxLw(d) ? ` Höchstens ${kwMaxLw(d)} Buchstaben.` : ""}` : "";
/* Lösungswort an/aus oder eigenes Wort: Rätsel bleibt gleich, bekannte Lösungswörter werden wiederverwendet */
function kwLwPruefen(d) {
  if (d.fest) return;
  if (!d.kw.woerter.length) { d.kw.loes = null; return; }
  const sig = (d.lw !== false) + "|" + wNorm(d.lwort || "");
  if (d.kw.loes !== undefined && d.kw.lwSig === sig) return;
  const cache = d.kw.lwCache ||= {};
  if (d.lw === false) { kwNummern(d); d.kw.loes = null; }
  else if (cache[sig] !== undefined) { kwNummern(d); d.kw.loes = cache[sig]; }
  else { kwLoesung(d); cache[sig] = d.kw.loes; }
  d.kw.lwSig = sig;
}
baustein("kreuzwort", {
  name: "Kreuzworträtsel", kat: "quiz", such: "kreuzwort rätsel", ic: "M4 9h5v5H4zM9 9h5v5H9zM14 9h5v5h-5zM9 4h5v5H9zM9 14h5v5H9z",
  neu: () => ({ anw: "Löse das Kreuzworträtsel.", lw: true, lwort: "", quelle: "themen", themen: ["wald"], anzahl: 8, laenge: "alle", text: "Igel = hat Stacheln\nFuchs = hat einen buschigen Schwanz\nEule = fliegt nachts\nHase = hat lange Ohren\nSpecht = klopft an Bäume\nDachs = lebt in einem Bau" }),
  anw: "Löse das Kreuzworträtsel.",
  f: [...THEMEN_FELDER, { t: "lang", k: "text", l: "Wort = Hinweis (je Zeile)", zeilen: 7, gen: true },
    { t: "an", k: "lw", l: "Lösungswort", standard: true }, { t: "text", k: "lwort", l: "Eigenes Lösungswort (leer = automatisch)", wenn: d => d.lw !== false },
    { t: "info", live: true, html: d => { const lw = kwLwWarnung(d); if (lw) return `<div class="ab-warn"><b>${AB.x(lw)}</b><small>Anderes Wort wählen oder neu würfeln.</small></div>`; if (kwLeer(d)) return `<div class="ab-warn"><b>${KW_LEER}</b><small>Andere Themen wählen.</small></div>`; const f = kwFehlt(d); return f.length ? `<div class="ab-warn"><b>${f.length === 1 ? "Ein Wort passt" : f.length + " Wörter passen"} nicht ins Rätsel</b><span>${f.map(AB.x).join(", ")}</span><small>Neu würfeln oder andere Wörter wählen.</small></div>` : ""; } }, { t: "wuerfel", l: "Neu würfeln" }],
  warnung: d => { if (kwLeer(d)) return KW_LEER; if (kwLwWarnung(d)) return "Lösungswort passt nicht"; const n = kwFehlt(d).length; if (n) return n === 1 ? "1 Wort passt nicht ins Rätsel" : n + " Wörter passen nicht ins Rätsel"; return !d.fest && d.kw?.woerter.some(q => !q.h) ? "Wörter ohne Hinweis: neu würfeln oder Hinweis ergänzen" : ""; },
  themaPasst: t => t.paare.some(p => p.h),   // Themen ohne Hinweise (Merkwörter) gehen im Kreuzworträtsel nicht
  gen(d) { kwGen(d); kwLwPruefen(d); },
  render(d, c) {
    if (!d.kw || (d.fest && d.kw.w !== d.fest.w)) { kwGen(d); }
    kwLwPruefen(d);
    const { w, h, woerter } = d.kw, fz = c.size * PT, k = Math.min(Math.max(8, fz * 1.6), c.w / w), ox = (c.w - w * k) / 2;
    let svg = ""; const zellen = new Map(); const nrBei = new Map();
    for (const q of woerter) { for (let i = 0; i < q.w.length; i++) zellen.set((q.x + (q.q ? i : 0)) + "," + (q.y + (q.q ? 0 : i)), q.w[i]); nrBei.set(q.x + "," + q.y, q.nr); }
    const lz = d.lw !== false && d.kw.loes?.zellen ? d.kw.loes.zellen : [];
    const vor = new Map((d.kw.vor || []).map(v => [v.x + "," + v.y, v.ch]));
    for (const [key, ch] of vor) if (!zellen.has(key)) zellen.set(key, ch);
    for (const key of d.kw.schwarz || []) { const [x, y] = key.split(",").map(Number); svg += S.rect(ox + x * k, y * k, k, k, { d: .4, fill: "#2f3a46" }); }
    for (const [key, ch] of zellen) {
      const [x, y] = key.split(",").map(Number), li = lz.indexOf(key);
      svg += S.rect(ox + x * k, y * k, k, k, { d: .4, fill: li >= 0 && !d.kw.kreise ? "#e3e8ee" : "#fff" });
      if (li >= 0 && d.kw.kreise) svg += S.kreis(ox + x * k + k / 2, y * k + k / 2, k * .42, { d: .45, farbe: "#6f8fb3" });   // Lösungsfelder als Kreise (wie im Buch)
      if (li >= 0) svg += txt(ox + x * k + k - k * .17, y * k + k - k * .12, String(li + 1), { fam: AB.bs(), size: kwKlein(k), anchor: "mitte", farbe: FARBE.tinte });
      if (c.loes || vor.has(key)) svg += txt(ox + x * k + k / 2, y * k + k * .74, ch, { fam: AB.bs(), size: k * .55 / PT, anchor: "mitte", farbe: vor.has(key) ? FARBE.tinte : L });
    }
    for (const [key, nr] of nrBei) { const [x, y] = key.split(",").map(Number); svg += txt(ox + x * k + k * .08, y * k + k * .34, String(nr), { fam: AB.bs(), size: kwKlein(k), farbe: FARBE.tinte }); }
    const q1 = [...woerter].sort((a, b) => a.nr - b.nr || !!b.q - !!a.q)[0];   // Beispiel = ganzes erstes Wort
    if (q1) svg += `<rect data-bsp="1" x="${r2(ox + q1.x * k)}" y="${r2(q1.y * k)}" width="${r2((q1.q ? q1.w.length : 1) * k)}" height="${r2((q1.q ? 1 : q1.w.length) * k)}" fill="none" stroke="none"/>`;
    let y = h * k + Math.max(6, fz * 1.2);
    const o = { fam: c.fam, size: c.size * .9 };
    if (lz.length) {
      const wort = d.kw.loes.wort, n = wort.length, lw = txtBreite("Lösungswort:", { ...o, b: true }) + 3;
      // passt das Wort nicht neben die Beschriftung, kommen die Kästchen in eine eigene Zeile darunter
      const kz = Math.min(k, Math.max(8, fz * 1.6)), daneben = (c.w - lw) / n >= kz * .75, kb = Math.min(kz, daneben ? (c.w - lw) / n : c.w / n), x0 = daneben ? lw : 0;
      const zh = o.size * PT, ly = daneben ? y + kb / 2 + zh * .35 : y + zh;
      svg += txt(0, ly, "Lösungswort:", { ...o, b: true });
      if (!daneben) y += zh * 1.6;
      for (let i = 0; i < n; i++) {
        svg += S.rect(x0 + i * kb, y, kb, kb, { d: .45, fill: "#e3e8ee" }) + txt(x0 + i * kb + kb - kb * .17, y + kb - kb * .12, String(i + 1), { fam: AB.bs(), size: kwKlein(kb), anchor: "mitte", farbe: FARBE.tinte });
        if (c.loes) svg += txt(x0 + i * kb + kb / 2, y + kb * .74, wort[i], { fam: AB.bs(), size: kb * .55 / PT, anchor: "mitte", farbe: L });
      }
      y += kb + Math.max(7, fz * 1.5);
    }
    const spalte = (titel, ws, xx, breite) => {
      let yy = y, s = txt(xx, yy + 4, titel, { ...o, b: true }); yy += 7;
      for (const q of ws.sort((a, b) => a.nr - b.nr)) { const t = satz(`${q.nr}. ${q.h}`, { w: breite, size: o.size, fam: c.fam, x0: xx, y0: yy, lh: 1.3 }); s += t.svg; yy += t.h; }
      return { s, h: yy - y };
    };
    const wq = woerter.filter(q => q.q), ws = woerter.filter(q => !q.q);
    if (d.fest && (!wq.length || !ws.length)) {   // nur eine Richtung (wie im Buch): Hinweise ohne Überschrift über die volle Breite
      let yy = y; for (const q of [...wq, ...ws].sort((a, b) => a.nr - b.nr)) { const t = satz(`${q.nr}. ${q.h}`, { w: c.w, size: o.size, fam: c.fam, x0: 0, y0: yy, lh: 1.3 }); svg += t.svg; yy += t.h; }
      return { h: yy, svg };
    }
    const a = spalte("Waagerecht", wq, 0, c.w / 2 - 4), b = spalte("Senkrecht", ws, c.w / 2 + 4, c.w / 2 - 4);
    svg += a.s + b.s;
    return { h: y + Math.max(a.h, b.h), svg };
  },
});
})();

/* ---------- Rechtschreib-Forscher: Verlängern, Ableiten, Wortfamilien ---------- */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, mischen, baustein, raster } = AB;
const L = FARBE.loes;
const zeilen = t => String(t || "").split("\n").map(s => s.trim()).filter(Boolean);
const LISTEN = {
  verlaengern: "Hund = Hunde\nWald = Wälder\nKind = Kinder\nPferd = Pferde\nBrot = Brote\nZelt = Zelte\nHut = Hüte\nWort = Wörter\nBerg = Berge\nZug = Züge\nTag = Tage\nSchrank = Schränke\nBank = Bänke\nKorb = Körbe\nDieb = Diebe\nKalb = Kälber",
  ableiten: "B[äu]me = Baum\nH[äu]ser = Haus\nM[äu]se = Maus\nTr[äu]me = Traum\nH[ä]nde = Hand\nGl[ä]ser = Glas\nW[ä]lder = Wald\nN[ä]chte = Nacht\nK[ä]lte = kalt\nF[eu]er\nL[eu]te\nh[eu]te\nB[e]tt\nF[e]nster\nH[e]rz",
  v_nomen: "Hund = Hunde\nSieb = Siebe\nRad = Räder\nBurg = Burgen\nBerg = Berge\nKorb = Körbe\nSieg = Siege\nHemd = Hemden\nBrand = Brände\nFlug = Flüge\nDieb = Diebe",
  v_verb: "Er flo[g] davon. = fliegen\nHilli ü[b]t. = üben\nIch blie[b]. = bleiben\nDu schie[b]st. = schieben\nHanna schrie[b]. = schreiben\nPaul ma[g] mich. = mögen\nDas Kitz sau[g]t. = saugen\nZoe zei[g]t es uns. = zeigen",
  v_adjektiv: "klug = klüger\nwild = wilder\nblond = blonder\nfremd = fremder\ntrüb = trüber\nmild = milder\nmutig = mutiger\ngesund = gesünder\nlästig = lästiger",
  a_beweis: "R[äu]ber = rauben\n[ä]rmlich = arm\nt[ä]glich = Tag\n[Ä]ste = Ast\nK[ä]lte = kalt\ntr[ä]gt = tragen\nschl[ä]ft = schlafen\nL[äu]se = Laus\nN[ä]chte = Nacht\nZ[äu]ne = Zaun\nH[äu]ser = Haus\nW[ä]rme = warm",
  wortfamilie: "fahren: Fahrer, Fahrrad, Fahrt, abfahren, Fähre\nspielen: Spiel, Spieler, Spielplatz, mitspielen\nlesen: Leser, Lesebuch, vorlesen, Lesezeichen\nbacken: Bäcker, Bäckerei, Backofen, gebacken\nschreiben: Schrift, Schreibtisch, abschreiben, Schreiber",
};
const AUSLAUT = { d: "d/t", t: "d/t", g: "g/k", k: "g/k", b: "b/p", p: "b/p", s: "s/ß", ß: "s/ß" };
const ANW = { verlaengern: "Verlängere das Wort. Setze den richtigen Buchstaben ein.", ableiten: "Leite ab: ä oder e? äu oder eu? Schreibe das verwandte Wort dazu.", wortfamilie: "Finde Wörter aus der Wortfamilie.",
  v_nomen: "Ich überprüfe die Schreibweise der Nomen, indem ich die Mehrzahl bilde.", v_verb: "Personalformen eines Verbs verlängere ich, indem ich die Grundform bilde. Ich trage ein.", v_adjektiv: "Adjektive verlängere ich, indem ich die 1. Vergleichsstufe bilde. Ich trage sie ein.",
  a_beweis: "Ich suche zu jedem markierten Wort ein verwandtes Wort mit a oder au und schreibe es auf." };
/* Schlüssel für Wortliste und Aufgabenstellung: „Mit Beweis“ (Pfeil, Silbenbögen, Kästchen – ssf S. 24, 28/29) hat eigene Listen */
const schl = d => d.modus === "wortfamilie" ? "wortfamilie" : d.beweis ? (d.modus === "ableiten" ? "a_beweis" : "v_" + (d.form || "nomen")) : d.modus;
const BEW_PFEIL = { v_nomen: "Mehrzahl bilden", v_verb: "kommt von", v_adjektiv: "Vergleichsstufe bilden", a_beweis: "kommt von" }, BEW_ALSO = "also";
/* feste Zeichentexte (nicht als „anw“) für die Übersetzungsprüfung: tools/sprachen_pruefen.py liest AB.festeTexte */
AB.festeTexte = [...(AB.festeTexte || []), ...new Set([...Object.values(BEW_PFEIL), BEW_ALSO])];
/* „Mit Beweis“ (ssf S. 24, 28/29): Wort – Pfeil – verlängerte bzw. verwandte Form mit Silbenbögen – „also“ – Kästchen für den Buchstaben */
function beweisZeilen(d, c, items) {
  const fs = c.size, o = { fam: c.fam, size: fs }, kl = { fam: c.fam, size: fs * .6 }, lab = BEW_PFEIL[schl(d)] || "kommt von";
  /* Fremdsprache des Blatts: Pfeilbeschriftung und „also“ übersetzt – „zusatz“: Deutsch bleibt, Übersetzung klein darunter; „nur“: nur die Übersetzung */
  const SPR = AB.blattSprache?.(c), uebs = t => SPR ? AB.uebersetze(t, SPR.code) : null, uL = uebs(lab), uA = uebs(BEW_ALSO), nur = !!SPR?.nur;
  const uBr = (u, sz) => AB.mess(u.t, u.fam, sz), zsz = fs * .42;
  const zl = items.map(z0 => {
    const [a, b] = z0.split("=").map(x => (x || "").trim()), m = /\[(.+?)\]/.exec(a);
    const letter = (m ? m[1] : a.slice(-1)).toLowerCase();
    return { w: a.replace(/\[(.+?)\]/, "$1"), letter, form: b, wahl: /äu|eu/.test(letter) ? "äu/eu" : /ä|e/.test(letter) ? "ä/e" : AUSLAUT[letter] || "" };
  });
  const wW = Math.max(...zl.map(z => txtBreite(z.w, o))), labW = uL && nur ? Math.min(46, uBr(uL, kl.size)) + 8 : Math.max(txtBreite(lab, kl) + 8, uL ? Math.min(30, uBr(uL, zsz)) + 4 : 0), fW = Math.max(30, ...zl.map(z => txtBreite(z.form, o) + 7 + AB.silben(z.form).length * 1.2));
  const alsoW = uA && nur ? uBr(uA, kl.size) + 1.5 : Math.max(txtBreite(BEW_ALSO, kl) + 1.5, uA ? Math.min(16, uBr(uA, zsz)) + 1.5 : 0), bW = Math.max(9, ...zl.map(z => txtBreite(z.letter, o) + 5)), bH = fs * PT * 2;
  const frei = Math.max(0, c.w - (wW + labW + fW + alsoW + bW)), g = Math.min(8, frei / 4);
  const xL = wW + g, xF = xL + labW + g, xA = xF + fW + g, xB = xA + alsoW + g * .6;
  const rh = fs * PT * 3.4; let svg = "";
  const boegen = (x0, x1, y) => `<path d="M${r2(x0)} ${r2(y)} Q${r2((x0 + x1) / 2)} ${r2(y + 2.4)} ${r2(x1)} ${r2(y)}" fill="none" stroke="#2d6cdf" stroke-width=".35" stroke-linecap="round"/>`;
  zl.forEach((z, i) => {
    const y = i * rh, bl = y + fs * PT * 1.9, sb = AB.silben(z.form), n = Math.max(1, sb.length);
    if (d.modus === "ableiten") svg += S.rect(-1, bl - fs * PT * .95, txtBreite(z.w, o) + 2, fs * PT * 1.45, { fill: "#fff4b8", farbe: "none", rx: 1 });   // „markiertes“ Wort
    svg += txt(0, bl, z.w, o);
    const ah = fs * PT * 1.5, ay = bl - fs * PT * .38 - ah / 2;
    svg += S.pfad(`M${r2(xL)} ${r2(ay)}H${r2(xL + labW - 3.5)}L${r2(xL + labW)} ${r2(ay + ah / 2)}L${r2(xL + labW - 3.5)} ${r2(ay + ah)}H${r2(xL)}Z`, { fill: "#eef4fd", farbe: "#2d6cdf", d: .35 }) + (uL && nur ? AB.uebersetzungSvg(uL, { x0: xL + 2, y0: ay + ah * .68 - kl.size * PT * .9, w: labW - 5, size: kl.size, farbe: "#2d6cdf", code: SPR.code, mitte: true }).svg : txt(xL + 2, ay + ah * .68, lab, { ...kl, farbe: "#2d6cdf" }))
      + (uL && !nur ? AB.uebersetzungSvg(uL, { x0: xL, y0: ay + ah + .3, w: labW, size: zsz, farbe: "#6b7785", code: SPR.code, mitte: true }).svg : "");
    svg += S.linie(xF, bl + 1, xF + fW, bl + 1, { d: .3 });
    if (c.loes) {
      const bw = sb.map(t => txtBreite(t, o)), gesamt = bw.reduce((a, b) => a + b, 0) + (n - 1) * 1.6; let xp = xF + (fW - gesamt) / 2;
      sb.forEach((t, k) => { svg += txt(xp, bl, t, { ...o, farbe: L }) + boegen(xp, xp + bw[k], bl + 1.7); xp += bw[k] + 1.6; });
    } else { const sw = fW / n; for (let k = 0; k < n; k++) svg += boegen(xF + k * sw + .6, xF + (k + 1) * sw - .6, bl + 1.7); }
    svg += uA && nur ? AB.uebersetzungSvg(uA, { x0: xA, y0: bl - kl.size * PT * .9, w: alsoW, size: kl.size, farbe: FARBE.grau, code: SPR.code, mitte: true }).svg : txt(xA, bl, BEW_ALSO, { ...kl, farbe: FARBE.grau });
    if (uA && !nur) svg += AB.uebersetzungSvg(uA, { x0: xA, y0: bl + .6, w: alsoW, size: zsz, farbe: "#6b7785", code: SPR.code, mitte: true }).svg;
    const by = bl - fs * PT * .38 - bH / 2;
    svg += S.rect(xB, by, bW, bH, { d: .45, rx: 1.8, farbe: "#2d6cdf" });
    if (d.hinweis && z.wahl) svg += txt(xB + bW / 2, by - .8, z.wahl, { ...kl, size: fs * .5, farbe: FARBE.grau, anchor: "mitte" });
    if (c.loes) svg += txt(xB + bW / 2, by + bH * .7, z.letter, { ...o, farbe: L, anchor: "mitte" });
  });
  return { h: zl.length * rh, svg, br: zl.map((_, i) => (i + 1) * rh) };
}
baustein("rechtschreibung", {
  name: "Rechtschreib-Forscher", kat: "deutsch", such: "verlängern ableiten wortfamilie auslaut umlaut rechtschreibstrategie d t g k b p ä e äu eu", ic: "M4 18l6-12 6 12M6.5 13h7M17 6v8M17 17v.5",
  neu: () => ({ anw: ANW.verlaengern, modus: "verlaengern", text: LISTEN.verlaengern, n: 8, sp: 2, zeilen: 3 }),
  anw: ANW.verlaengern,
  f: [{ t: "wahl", k: "modus", l: "Strategie", o: [["verlaengern", "Verlängern"], ["ableiten", "Ableiten"], ["wortfamilie", "Wortfamilie"]], gen: true },
    { t: "lang", k: "text", l: "Wörter", zeilen: 8, gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 30, gen: true, wenn: d => d.modus !== "wortfamilie" },
    { t: "an", k: "beweis", l: "Mit Beweis (Pfeil, Silbenbögen, Kästchen)", gen: true, wenn: d => d.modus !== "wortfamilie" },
    { t: "wahl", k: "form", l: "Verlängern bei", o: [["nomen", "Nomen (Mehrzahl)"], ["verb", "Verb (Grundform)"], ["adjektiv", "Adjektiv (Vergleichsstufe)"]], std: "nomen", gen: true, wenn: d => d.modus === "verlaengern" && d.beweis },
    { t: "zahl", k: "sp", l: "Spalten", min: 1, max: 3, wenn: d => d.modus !== "wortfamilie" && !d.beweis },
    { t: "an", k: "hinweis", l: "Auswahl klein anzeigen (d/t, ä/e …)", wenn: d => d.modus !== "wortfamilie" },
    { t: "zahl", k: "zeilen", l: "Schreibzeilen je Wort", min: 1, max: 8, wenn: d => d.modus === "wortfamilie" }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus === "wortfamilie" }, { t: "wuerfel", l: "Neu mischen" }],
  gen(d) {
    if (d.beweis && d.modus === "verlaengern" && !d.form) d.form = "nomen";
    if (!d.text || Object.values(LISTEN).includes(d.text)) d.text = LISTEN[schl(d)];
    if (!d.anw || Object.values(ANW).includes(d.anw)) d.anw = ANW[schl(d)];
    d.reihe = mischen(zeilen(d.text).map((_, i) => i).filter(i => !d.beweis || zeilen(d.text)[i].includes("="))).slice(0, d.modus === "wortfamilie" ? 99 : d.n || 8);
  },
  render(d, c) {
    const zs = zeilen(d.text); if (!d.reihe || d.reihe.some(i => i >= zs.length)) this.gen(d);
    const fs = c.size, o = { fam: c.fam, size: fs };
    let svg = "", h = 0; const br = [];
    if (d.modus === "wortfamilie") {
      const art = d.lin && AB.LINEATUR[d.lin] ? d.lin : c.lin, y0 = 0; let y = y0; const zonen = [];
      zs.forEach(z0 => {
        const [stamm, rest] = z0.split(":"), fam = (rest || "").split(",").map(x => x.trim()).filter(Boolean);
        const bw = txtBreite(stamm.trim(), { ...o, b: true }) + 8;
        svg += S.rect(0, y, bw, 9, { d: .4, rx: 1.5, fill: "#eef4fd", farbe: "#2d6cdf" }) + txt(4, y + 6.4, stamm.trim(), { ...o, b: true });
        const Lt = AB.lineatur(art, c.w, d.zeilen || 3);
        svg += `<g transform="translate(0 ${r2(y + 11)})">${Lt.svg}${c.loes ? AB.loesAufLinien(fam.join(", "), Lt, art, c) : ""}</g>`;
        zonen.push({ t: "lin", k: "lin", x: 0, y: y + 11, w: c.w, h: Lt.h });
        y += 11 + Lt.h + 5; br.push(y - 5);
      });
      return { h: y - 5, svg, br, zonen, zieh: { k: "zeilen", wert: b => +b.zeilen || 3, min: 1, max: 8, schritt: AB.LINEATUR[art].raster, name: "Schreibzeilen je Wort" } };
    }
    if (d.beweis) return beweisZeilen(d, c, d.reihe.map(i => zs[i]).filter(Boolean));
    const items = d.reihe.map(i => zs[i]).filter(Boolean), sp = Math.max(1, d.sp || 2), gap = 8, cw = (c.w - gap * (sp - 1)) / sp, lh = fs * PT * 2.6, pro = Math.ceil(items.length / sp);
    items.forEach((z0, i) => {
      const xx = Math.floor(i / pro) * (cw + gap), y = (i % pro) * lh, bl = y + lh * .62;
      let [wort, verwandt] = z0.split("=").map(x => (x || "").trim());
      let vorne, luecke, hinten, wahl;
      if (d.modus === "verlaengern") { const m = /^(.*)\[(.+?)\](.*)$/.exec(wort) || [0, wort.slice(0, -1), wort.slice(-1), ""]; [, vorne, luecke, hinten] = m; wahl = AUSLAUT[luecke.toLowerCase()] || ""; }
      else { const m = /^(.*)\[(.+?)\](.*)$/.exec(wort) || [0, wort, "", ""]; vorne = m[1]; luecke = m[2]; hinten = m[3]; wahl = /äu|eu/.test(luecke) ? "äu/eu" : "ä/e"; wort = vorne + luecke + hinten; }
      const lw = Math.max(5, txtBreite(luecke, o) + 2.5);
      let xp = xx;
      svg += txt(xp, bl, vorne, o); xp += txtBreite(vorne, o);
      svg += S.linie(xp + .3, bl + 1, xp + lw - .3, bl + 1, { d: .3 });
      if (c.loes) svg += txt(xp + lw / 2, bl, luecke, { ...o, farbe: L, anchor: "mitte" });
      xp += lw; svg += txt(xp, bl, hinten, o); xp += txtBreite(hinten, o);
      if (d.hinweis) svg += txt(xp + 2, bl - fs * PT * .55, wahl, { fam: c.fam, size: fs * .6, farbe: FARBE.grau });
      const ax = Math.max(xp + 14, xx + cw * .45);
      if (d.modus === "verlaengern" || verwandt || d.modus === "ableiten") {
        const ay = bl - fs * PT * .3, rechts = d.modus === "verlaengern";
        svg += S.pfad(`M${r2(ax)} ${r2(ay)}H${r2(ax + 4.5)}` + (rechts ? `M${r2(ax + 3)} ${r2(ay - 1.3)}L${r2(ax + 4.5)} ${r2(ay)}L${r2(ax + 3)} ${r2(ay + 1.3)}` : `M${r2(ax + 1.5)} ${r2(ay - 1.3)}L${r2(ax)} ${r2(ay)}L${r2(ax + 1.5)} ${r2(ay + 1.3)}`), { farbe: FARBE.grau, d: .35 });
        svg += S.linie(ax + 6, bl + 1, xx + cw, bl + 1, { d: .3 });
        if (c.loes) svg += txt(ax + 7, bl, verwandt || (d.modus === "ableiten" ? "–" : ""), { ...o, farbe: L });
      }
    });
    h = pro * lh;
    for (let i = 1; i <= pro; i++) br.push(i * lh);
    return { h, svg, br };
  },
});

/* ---------- Sortieren: nach Silbenzahl oder Rechtschreibmuster ---------- */
const MUSTER_WOERTER = {
  ie: ["Biene", "Wiese", "Spiegel", "Brief", "Riese", "Ziege", "tief", "Liebe"],
  ck: ["Zucker", "Decke", "Rücken", "Glück", "backen", "Schnecke", "Socke", "Brücke"],
  tz: ["Katze", "Platz", "Mütze", "sitzen", "Hitze", "Blitz", "Spatz", "Pfütze"],
  ß: ["Fuß", "groß", "süß", "Straße", "heißen", "Gruß", "Soße", "draußen"],
  Doppelkonsonant: ["Sonne", "Tasse", "Mutter", "Ball", "Puppe", "Teller", "Himmel", "Wasser"],
  "sch": ["Schule", "Fisch", "Tasche", "waschen", "Schaf", "Dusche", "Schere", "Tisch"],
  "Sp/sp": ["Spiel", "Spinne", "springen", "Sport", "spitz", "Spaß"],
  "St/st": ["Stein", "Stuhl", "Stern", "stark", "Strand", "Stift"],
};
/* Nomen-Beweise (ssf S. 20, Lösung S. 71): ein Wort kann mehrere Beweise haben */
const NB = ["Kann ich anfassen", "Kann ich sehen oder zählen", "Kann ich fühlen oder empfinden", "Kann ich mir vorstellen"];
const NOMEN_BEWEISE = [["die Wut", 2], ["die Katze", 0, 1], ["der Schmerz", 2], ["die Wolke", 1], ["der Spaß", 2, 3], ["die Kälte", 2], ["die Liebe", 2], ["die Ferien", 3], ["Weihnachten", 3], ["der Stern", 1], ["die Tulpe", 0, 1],
  ["die Überraschung", 2], ["der Hunger", 2], ["der Unfall", 1], ["die Freude", 2], ["der Sieg", 1, 3]];
/* Lernplakate (ssf S. 38 „Zahl“, S. 39 Dehnungs-h): Wörter nach Merkstelle in Spalten */
const PLAKATE = {
  dehnung: { name: "Dehnungs-h (S. 39)", anw: "Ich schreibe die Merkwörter mit Dehnungs-h geordnet auf das Lernplakat.", sp: [
    ["ah/äh", "Hahn Jahr ähnlich kahl Gefahr wählen"], ["eh", "Lehrerin zehn mehr nehmen Verkehr ehrlich"], ["oh/öh", "Bohne Höhle wohnen ohne Söhne froh Floh"], ["uh/üh", "Stuhl Uhr Bühne berühmt fühlen früh"]] },
  zahl: { name: "Wortfamilie „Zahl“ (S. 38)", anw: "Ich schreibe die Lernwörter geordnet auf und hänge das Plakat gut sichtbar auf.", sp: [
    ["Nomen", "Zahlwort Zahlung Zahlungsmittel Zahlenfolge Einzahl Nachbarzahl Zahlenkombination"], ["Verb", "auszählen auszahlen bezahlen verzählen abzählen zählen"], ["Adjektiv", "zählbar zahlreich unzählig zahllos"]] },
};
const merkThemen = () => Object.values(AB.WORT.themen).filter(t => /^merk-/.test(t.id) && t.id !== "merk-haeufig");
const merkName = t => t.name.replace(/^Merkwörter mit /, "");
const SORT_ANW = { silben: "Sortiere die Wörter.", muster: "Sortiere die Wörter.", nomen: "Nomen werden großgeschrieben. Für ein Nomen gibt es Beweise. Ich trage die Nomen in die passende Spalte ein.", plakat: "Ich schreibe die Lernwörter geordnet auf und hänge das Plakat gut sichtbar auf." };
function sortierGen(d) {
  if (!d.anw || Object.values(SORT_ANW).includes(d.anw) || Object.values(PLAKATE).some(p => p.anw === d.anw)) d.anw = d.art === "plakat" && PLAKATE[d.plakat || "dehnung"] ? PLAKATE[d.plakat || "dehnung"].anw : SORT_ANW[d.art] || SORT_ANW.silben;
  if (d.art === "nomen") {
    let wahl = []; const n = Math.max(4, Math.min(d.anzahl || 10, NOMEN_BEWEISE.length));
    for (let i = 0; i < 40; i++) { wahl = mischen(NOMEN_BEWEISE).slice(0, n); if (NB.every((_, k) => wahl.some(w => w.slice(1).includes(k)))) break; }
    d.kat = NB.map((name, k) => [name, wahl.filter(w => w.slice(1).includes(k)).map(w => w[0])]);
    d.mix = mischen(wahl.map(w => w[0]));
    return;
  }
  if (d.art === "plakat") {
    const pl = PLAKATE[d.plakat], je = d.je || 4;
    let sp;
    if (d.plakat === "merk") { const ids = (d.merk && d.merk.length ? d.merk : ["merk-ai", "merk-chs", "merk-doppelvokal"]); sp = ids.map(id => AB.WORT.themen[id]).filter(Boolean).map(t => [merkName(t), t.paare.map(p => p.w)]); }
    else sp = (pl || PLAKATE.dehnung).sp.map(([n, w]) => [n, w.split(" ")]);
    d.kat = sp.map(([n, ws]) => [n, mischen(ws).slice(0, je)]);
    d.mix = mischen(d.kat.flatMap(([, ws]) => ws));
    return;
  }
  if (d.art === "silben") {
    const ws = zeilen(String(d.woerter || "").replace(/,/g, "\n"));
    const gruppen = {}; for (const w of ws) { const n = AB.sprechsilben(w).length; (gruppen[n] ||= []).push(w.replace(/\|/g, "")); }
    const ks = Object.keys(gruppen).map(Number).sort((a, b) => a - b);
    d.kat = ks.map(k => [k === 1 ? "1 Silbe" : `${k} Silben`, gruppen[k]]);
  } else {
    const gew = (d.muster || ["ie", "ck", "tz"]).filter(m => MUSTER_WOERTER[m]);
    d.kat = gew.map(m => [m, mischen(MUSTER_WOERTER[m]).slice(0, d.je || 4)]);
  }
  d.mix = mischen(d.kat.flatMap(([, ws]) => ws));
}
baustein("sortieren", {
  name: "Wörter sortieren", kat: "deutsch", such: "silben sortieren rechtschreibmuster ie ck tz ß doppelkonsonant sammeln tabelle", ic: "M4 5h16v14H4zM10 5v14M15 5v14M6 9h2M12 12h1M17 15h1",
  neu: () => ({ anw: "Sortiere die Wörter.", art: "silben", woerter: "Hund, Katze, Elefant, Maus, Tomate, Banane, Ball, Krokodil, Sonne, Ameise, Tisch, Schokolade", muster: ["ie", "ck", "tz"], je: 4 }),
  anw: "Sortiere die Wörter.",
  f: [{ t: "wahl", k: "art", l: "Sortieren nach", o: [["silben", "Silbenzahl"], ["muster", "Rechtschreibmuster"], ["nomen", "Nomen-Beweise"], ["plakat", "Lernplakat (Merkwörter)"]], gen: true },
    { t: "wahl", k: "plakat", l: "Lernplakat", o: [["dehnung", "Dehnungs-h"], ["zahl", "Wortfamilie „Zahl“"], ["merk", "Merkwörter nach Schwierigkeit"]], std: "dehnung", gen: true, wenn: d => d.art === "plakat" },
    { t: "eigen", k: "merk", l: "Merkwörter", html: d => `<div class="ab-seg mehr" data-mehrliste="merk">${merkThemen().map(t => `<button data-v="${t.id}" class="${(d.merk || []).includes(t.id) ? "an" : ""}">${AB.x(merkName(t))}</button>`).join("")}</div>`, wenn: d => d.art === "plakat" && d.plakat === "merk", gen: true },
    { t: "zahl", k: "anzahl", l: "Anzahl Nomen", min: 4, max: 16, std: 10, gen: true, wenn: d => d.art === "nomen" },
    { t: "lang", k: "woerter", l: "Wörter (Trennung selbst festlegen: Ba|na|ne)", zeilen: 4, gen: true, wenn: d => d.art === "silben" },
    { t: "eigen", k: "muster", l: "Muster", html: d => `<div class="ab-seg mehr" data-mehrliste="muster">${Object.keys(MUSTER_WOERTER).map(m => `<button data-v="${m}" class="${(d.muster || []).includes(m) ? "an" : ""}">${m}</button>`).join("")}</div>`, wenn: d => d.art === "muster" },
    { t: "zahl", k: "je", l: "Wörter je Muster", min: 2, max: 8, gen: true, wenn: d => d.art === "muster" || d.art === "plakat" }, { t: "wuerfel", l: "Neu mischen" }],
  gen: sortierGen,
  render(d, c) {
    if (!d.kat) sortierGen(d);
    const o = { fam: c.fam, size: c.size }, lh = c.size * PT * 1.6;
    let xx = 3, zy = 3, inner = "";
    for (const w of d.mix) { const bw = txtBreite(w, o); if (xx + bw > c.w - 3 && xx > 3) { xx = 3; zy += lh; } inner += txt(xx, zy + lh * .7, w, o); xx += bw + 8; }
    const kh = zy + lh + 3;
    let svg = S.rect(.2, .2, c.w - .4, kh, { d: .35, rx: 2, strich: "1.6 1.1" }) + inner, y = kh + 5;
    const sp = d.kat.length, cw = c.w / sp, n = Math.max(...d.kat.map(k => k[1].length)), rz = c.size * PT * 2.2;
    const ko = { ...o, b: true, size: c.size * (d.art === "nomen" ? .8 : .95) }, kz = d.kat.map(([name]) => AB.umbrechen(name, cw - 4, ko)), kl = ko.size * PT * 1.25, kopf = Math.max(9, Math.max(...kz.map(z => z.length)) * kl + 3);
    svg += S.rect(0, y, c.w, kopf, { fill: "#eef1f4", farbe: "none" });
    d.kat.forEach(([name, ws], i) => {
      kz[i].forEach((t, j) => svg += txt(i * cw + cw / 2, y + (kopf - kz[i].length * kl) / 2 + kl * (j + .8), t, { ...ko, anchor: "mitte" }));
      for (let j = 0; j < n; j++) { const ly = y + kopf + (j + 1) * rz - 2; svg += S.linie(i * cw + 3, ly, (i + 1) * cw - 3, ly, { d: .25, farbe: "#9aa3ad" }); if (c.loes && ws[j]) svg += txt(i * cw + 4, ly - 1, ws[j], { ...o, size: o.size * Math.min(1, (cw - 7) / txtBreite(ws[j], o)), farbe: L }); }
    });
    const H = y + kopf + n * rz + 2;
    svg += S.rect(0, y, c.w, H - y, { d: .4 });
    for (let i = 1; i < sp; i++) svg += S.linie(i * cw, y, i * cw, H, { d: .3 });
    svg += S.linie(0, y + kopf, c.w, y + kopf, { d: .4 });
    return { h: H, svg };
  },
});

AB.B.sortieren.word = (d, c, W) => {
  if (!d.kat) sortierGen(d);
  const n = Math.max(...d.kat.map(k => k[1].length));
  return [W.kasten([W.p(d.mix.join("     "), { zeilenabstand: 1.6 })], { strich: true }), W.leer(3),
    W.tab([d.kat.map(([name]) => ({ inhalt: [W.p([{ t: name, b: true }], { align: "mitte" })], fill: "EEF1F4" })),
      ...Array.from({ length: n }, (_, j) => d.kat.map(([, ws]) => ({ inhalt: [W.p(c.loes && ws[j] ? [{ t: ws[j], farbe: L }] : "")] })))],
    { rahmen: true, breite: c.w, zeilenH: c.size * PT * 2.2 })];
};

/* ---------- Fehlertext: Fehler finden und verbessern ---------- */
function fehlerRuns(text) {
  const runs = []; let last = 0; const re = /\{([^|}]*)\|([^}]*)\}/g; let m;
  while ((m = re.exec(text))) { if (m.index > last) runs.push(...AB.parse(text.slice(last, m.index))); runs.push({ t: m[1], extra: { richtig: m[2] } }); last = re.lastIndex; }
  if (last < text.length) runs.push(...AB.parse(text.slice(last)));
  return runs;
}
baustein("fehlertext", {
  name: "Fehlertext", kat: "deutsch", such: "fehler finden korrigieren rechtschreibung fehlerdetektiv", ic: "M4 7h10M4 12h7M4 17h10M15 10l5 5M20 10l-5 5",
  neu: () => ({ anw: "In diesem Text sind Fehler. Finde sie und verbessere.", text: "Im {Winder|Winter} ist es draußen kalt. Die {kinder|Kinder} bauen einen großen Schneemann. Er bekommt eine Nase aus einer {möre|Möhre}. Danach trinken alle einen warmen {Tea|Tee}.", anzahl: true }),
  anw: "In diesem Text sind Fehler. Finde sie und verbessere.",
  f: [{ t: "lang", k: "text", l: "Text ({falsch|richtig} markiert einen Fehler)", zeilen: 7 }, { t: "an", k: "anzahl", l: "Anzahl der Fehler angeben" }],
  render(d, c) {
    const runs = fehlerRuns(d.text || ""), anzahl = runs.filter(r => r.extra).length;
    let y = 0, svg = "";
    if (d.anzahl) { svg += txt(0, c.size * PT, `Es sind ${anzahl} Fehler.`, { fam: c.fam, size: c.size * .85, farbe: FARBE.grau }); y = c.size * PT * 1.8; }
    const s = satz(runs, { w: c.w, size: c.size, fam: c.fam, lh: 2.3, y0: y,
      nachStueck: (st, x, bl, dd) => st.extra && c.loes ? `<line x1="${r2(x)}" y1="${r2(bl - dd * .3)}" x2="${r2(x + st.w)}" y2="${r2(bl - dd * .3)}" stroke="${L}" stroke-width=".35"/>` + txt(x, bl - dd * 1.05, st.extra.richtig, { fam: c.fam, size: c.size * .75, farbe: L }) : "" });
    svg += s.svg;
    return { h: y + s.h, svg, br: s.zeilen.map(zz => zz.y1) };
  },
});

/* Schwierigkeitsstufen für Rätsel */
AB.B.suchsel.stufen = {
  leicht: { groesse: 8, ri: ["→", "↓"], kreuzen: false, fuell: "zufall", lm: "woerter", zeigeRi: true, pfeil: true, start: true },
  mittel: { groesse: 10, ri: ["→", "↓", "↘"], kreuzen: true, fuell: "zufall", lm: "woerter", zeigeRi: true, pfeil: false, start: false },
  knifflig: { groesse: 13, ri: ["→", "↓", "↘", "↗", "←", "↑", "↖", "↙"], kreuzen: true, fuell: "woerter", lm: "luecke", zeigeRi: false, pfeil: false, start: false },
};
})();
