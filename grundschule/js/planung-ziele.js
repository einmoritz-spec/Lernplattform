/* Lernziel-Werkstatt: Lernziele aus Bausteinen formulieren, prüfen, einordnen und aus dem Lehrplan ableiten.
   Grundlagen (daten/lernziele.json): Blumberg in Tänzer et al. (2020), Kap. 11 – Inhalts- und Verhaltenskomponente, „indem“,
   Mager (Tätigkeit, Bedingungen, Beurteilungsmaßstab), Lernzielebenen, Taxonomie, Kompetenzfaktoren nach Lauterbach;
   KMK-Bildungsstandards Primarbereich (Anforderungsbereiche, Kompetenzbereiche); Operatoren Grundschule (LI Hamburg 2012).
   Genutzt in der Stunde (Stundenziel, Teilziele) und in der Einheit (Phase 2, Lernziele). */
(() => {
  const L = () => window.PL;
  let LZ = null;
  const laden = () => LZ ? Promise.resolve(LZ) : fetch("daten/lernziele.json").then(r => r.json()).then(d => (LZ = d));
  const FACHART = f => f === "mathe" || f === "deutsch" ? "md" : "su";   // Mathe/Deutsch: Anforderungsbereiche; sonst Kompetenzfaktoren
  const SUBJ = /^(die kinder|die schülerinnen und schüler|die schüler\*innen|die schüler:innen|die sus|die schüler|einige kinder|alle kinder|sie)\b(\s+können)?\s*/i;
  const norm = s => String(s || "").replace(/\s+/g, " ").trim();
  const enthaelt = (t, w) => new RegExp(`(^|[\\s,(„"])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[\\s,.;:!?)“"])`, "i").test(t);

  /* ---------- Zerlegen und Zusammensetzen ---------- */
  function zerlegen(text) {
    let t = norm(text).replace(/[.!]$/, "");
    const teile = { subj: "Die Kinder", bed: "", mass: "", inhalt: "", op: "", nach: "", indem: "" };
    const m = t.match(SUBJ); if (m) { teile.subj = m[1][0].toUpperCase() + m[1].slice(1); t = t.slice(m[0].length); }
    const i = t.search(/,?\s+indem\s+sie\s+/i);
    if (i >= 0) { teile.indem = t.slice(i).replace(/^,?\s+indem\s+sie\s+/i, ""); t = t.slice(0, i); }
    /* Nebensatz nach dem Operator: „erklären, warum …“, „beschreiben, wie …“ */
    const ns = t.search(/,\s+(warum|wie|dass|was|welche[rsnm]?|wo|weshalb|wieso|ob|wofür|womit|wozu|wann)\s/i);
    if (ns > 0) { teile.nach = t.slice(ns + 1).trim(); t = t.slice(0, ns); }
    const w = t.split(" ");
    const zwei = w.length > 3 && /^(und|oder)$/.test(w[w.length - 2]);
    const n = zwei ? 3 : 1;
    teile.op = w.slice(-n).join(" "); teile.inhalt = w.slice(0, -n).join(" ");
    return teile;
  }
  function satz(t) {
    const kopf = /können$/i.test(t.subj) ? t.subj : (t.subj || "Die Kinder") + " können";
    const haupt = [kopf, t.bed, t.mass, t.inhalt, t.op].map(norm).filter(Boolean).join(" ");
    return haupt + (norm(t.nach) ? ", " + norm(t.nach).replace(/^,\s*/, "") : "") + (norm(t.indem) ? ", indem sie " + norm(t.indem).replace(/[.]$/, "") : "") + ".";
  }

  /* ---------- Prüfung (Heuristik; ersetzt kein eigenes Urteil) ---------- */
  function pruefen(text, fach) {
    const P = LZ?.pruefung; if (!P) return [];
    const t = norm(text), klein = t.toLowerCase();
    const m = t.match(SUBJ), rest = m ? t.slice(m[0].length) : t;
    const indem = /\bindem\b/i.test(t);
    const ops = [...(LZ.operatoren.I || []), ...(LZ.operatoren.II || []), ...(LZ.operatoren.III || [])].map(o => o[0]);
    const beobachtbar = ops.some(o => enthaelt(t, o)) || /\b\w+(en|ern|eln)\.?$/.test(t.replace(/[.!]$/, "")) && !P.unbeobachtbar.some(u => klein.replace(/[.!]$/, "").endsWith(u.toLowerCase()));
    const unbeob = P.unbeobachtbar.some(u => enthaelt(t, u));
    const taetig = P.taetigkeit.some(u => enthaelt(t, u)) && !/\bkönnen\b/i.test(t);
    const lehr = /^(die lehrkraft|die lehrerin|der lehrer|l\b|ich\b)/i.test(t);
    const S = LZ.mager.seite;
    return [
      { id: "lern", name: "Aus Sicht der Kinder", ok: !!m && !lehr, tip: lehr ? "Das ist ein Lehrziel (Absicht der Lehrperson), kein Lernziel" : "Lernziele beziehen sich auf die Ebene der Schüler*innen", seite: "166" },
      { id: "inhalt", name: "Inhalt", ok: rest.split(" ").filter(Boolean).length >= 3, tip: "Inhaltskomponente: was gelernt werden soll", seite: "177" },
      { id: "verhalten", name: "Beobachtbar", ok: (beobachtbar && !unbeob) || (unbeob && indem && beobachtbar) || (indem && beobachtbar), tip: unbeob && !indem ? "„verstehen“, „kennen“ o. Ä. sind nicht direkt beobachtbar – mit „indem“ zeigen, woran man es erkennt" : "Verhaltenskomponente: beobachtbares Verhalten, aktives Verb im Infinitiv", seite: "178" },
      { id: "ergebnis", name: "Lernergebnis", ok: !taetig, tip: taetig ? "Beschreibt eine Tätigkeit im Unterricht, keinen Soll-Zustand" : "Soll-Zustand des Lernzuwachses, keine bloße Handlungsbeschreibung", seite: "178" },
      { id: "bedingung", name: "Bedingung", ok: P.bedingung.some(b => enthaelt(t, b)), opt: true, tip: LZ.mager.fragen[1], seite: S },
      { id: "massstab", name: "Maßstab", ok: P.massstab.some(b => enthaelt(t, b)) || /\b\d+\b/.test(t), opt: true, tip: LZ.mager.fragen[2], seite: S },
    ];
  }
  const kernOk = c => c.filter(x => !x.opt).every(x => x.ok);
  /* kleiner Prüfring: vier Kernkriterien, Bedingung und Maßstab als äußerer Ring */
  function ring(text, fach) {
    const c = pruefen(text, fach); if (!c.length || !norm(text)) return "";
    const kern = c.filter(x => !x.opt), n = kern.filter(x => x.ok).length, opt = c.filter(x => x.opt && x.ok).length;
    const fehlt = c.filter(x => !x.ok).map(x => x.name + (x.opt ? " (optional)" : "")).join(", ");
    const r = 7, u = 2 * Math.PI * r, anteil = n / kern.length;
    return `<span class="zw-ring ${n === kern.length ? "gut" : n >= 2 ? "mittel" : "schwach"}" data-tip="${fehlt ? "Fehlt: " + L().esc(fehlt) : "Vollständig formuliert"}">
      <svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="${r}" class="bg"/><circle cx="10" cy="10" r="${r}" class="v" stroke-dasharray="${u * anteil} ${u}" transform="rotate(-90 10 10)"/>
      ${opt ? `<circle cx="10" cy="10" r="9.3" class="o" stroke-dasharray="${2 * Math.PI * 9.3 * opt / 2} 99" transform="rotate(-90 10 10)"/>` : ""}</svg></span>`;
  }

  /* Vorschlag für die Einordnung aus dem Verb */
  function einordnen(op, fach) {
    const o = norm(op).toLowerCase(); const erg = {};
    for (const s of ["I", "II", "III"]) if ((LZ.operatoren[s] || []).some(x => o.includes(x[0].toLowerCase()))) erg.ab = s;
    const f = LZ.faktoren.liste.find(f => f.verbenIntern.some(v => o.includes(v.toLowerCase()))); if (f) erg.faktor = f.id;
    erg.dim = /äußern|wollen|empfinden|achtung|einsetzen|beteiligen/.test(o) ? "affektiv" : /bauen|herstellen|zeichnen|abzeichnen|schneiden|säen|pflanzen|messen|sägen|falten|nähen|schreiben/.test(o) ? "psychomotorisch" : "kognitiv";
    return erg;
  }

  /* Kompetenzen aus dem Lehrplan des Themas (Thüringen aktuell, KMK, Perspektivrahmen-DAH) – Satzenden zerlegen */
  function lehrplanVorschlaege(td, C) {
    const out = [];
    for (const id of td?.lehrplan || []) {
      const r = C.Z.knoten[id];
      if (!r || !((r.land === "th" && !String(r.key).includes("~")) || r.land === "kmk" || r.land === "pr")) continue;
      const items = (r.k.bloecke || []).flatMap(b => (b.l || []).map(x => ({ t: x, gruppe: b.t })));
      if (!items.length) continue;
      out.push({ r, items: items.map(x => ({ ...x, t: norm(x.t).replace(/[,;.]$/, "") })) });
    }
    return out;
  }

  /* ---------- Werkstatt (Seitenfenster) ---------- */
  async function oeffnen(o) {
    await laden();
    const { esc, IC, $, $$, sLink, C } = L();
    document.querySelector(".zw")?.remove();
    const fach = o.fach || "sachunterricht", art = FACHART(fach);
    const meta = structuredClone(o.meta || {});
    const teile = meta.teile ? { ...meta.teile } : zerlegen(o.text || "");
    if (!o.text && !meta.teile) Object.assign(teile, { subj: (() => { try { return JSON.parse(localStorage.getItem("gsp.planung.subj")) || "Die Kinder"; } catch { return "Die Kinder"; } })() });
    meta.diff ||= {};
    const vor = lehrplanVorschlaege(o.td, C);
    const el = document.createElement("div"); el.className = "zw"; el.style.setProperty("--f", `var(--${fach})`);
    el.innerHTML = `<div class="zw-grund"></div><aside class="zw-feld" role="dialog" aria-label="Lernziel-Werkstatt"><div class="zw-kopf"><b>${esc(o.titel || "Lernziel")}</b><button class="zw-x" data-tip="Schließen">${IC.weg}</button></div><div class="zw-rumpf"></div>
      <div class="zw-fuss"><button class="pl-knopf" data-zu>Abbrechen</button><button class="pl-knopf haupt" data-ok>Übernehmen</button></div></aside>`;
    document.body.append(el);
    requestAnimationFrame(() => el.classList.add("auf"));
    const rumpf = $(".zw-rumpf", el);
    const chips = (liste, wert, attr, extra = "") => liste.map(([id, n, tip]) => `<button class="zw-chip ${wert === id ? "an" : ""}" data-${attr}="${esc(id)}" ${tip ? `data-tip="${esc(tip)}"` : ""} ${extra}>${esc(n)}</button>`).join("");
    const feld = (key, ph, gross) => `<div contenteditable="plaintext-only" class="zw-ein ${gross ? "gross" : ""}" data-k="${key}" data-leer="${esc(ph)}">${esc(teile[key] || "")}</div>`;
    const quelleChip = () => meta.quelle ? (() => { const r = C.Z.knoten[meta.quelle.id]; return r ? `<span class="zw-quelle">${IC.buch}${esc(r.land === "th" ? "Lehrplan Thüringen" : r.land === "kmk" ? "KMK" : "Perspektivrahmen")} · S. ${esc(r.k.seite)}<button data-qweg data-tip="Bezug lösen">${IC.weg}</button></span>` : ""; })() : "";

    const zeichne = () => {
      const s = satz(teile), c = pruefen(s, fach);
      const abs = art === "md" ? LZ.ab[fach] : null;
      rumpf.innerHTML = `
        <div class="zw-satz">${vorschau(teile)}</div>
        <div class="zw-pruef">${c.map(x => `<span class="zw-p ${x.ok ? "ok" : ""} ${x.opt ? "opt" : ""}" data-tip="${esc(x.tip)}">${x.ok ? "✓" : x.opt ? "○" : "!"} ${esc(x.name)}</span>`).join("")}${sLink("tlgus", "176", "Mager: Tätigkeit, Bedingungen, Beurteilungsmaßstab")}</div>
        ${quelleChip()}
        <section class="zw-b"><h4>Wer</h4><div class="zw-chips">${chips(LZ.satzanfang.map(x => [x.replace(/ können$/, ""), x.replace(/ können$/, "")]), teile.subj.replace(/ können$/, ""), "subj")}</div></section>
        <section class="zw-b"><h4>Was <small>Inhalt</small></h4>${feld("inhalt", "z. B. drei Überwinterungsformen", false)}${norm(teile.nach) ? `<div class="zw-nach"><span>nach dem Operator</span>${feld("nach", ", warum …")}</div>` : ""}</section>
        <section class="zw-b"><h4>Tun <small>Operator</small></h4>${feld("op", "z. B. unterscheiden")}
          <div class="zw-ops">${art === "md"
            ? ["I", "II", "III"].map(s => `<div class="zw-op-g"><span data-tip="${esc(abs.liste.find(a => a.id === s).t)}">${s}</span>${LZ.operatoren[s].map(([v]) => `<button class="zw-op" data-op="${esc(v)}">${esc(v)}</button>`).join("")}</div>`).join("")
            : `<div class="zw-op-g"><span data-tip="Verben aus den Beispielen bei Blumberg (S. ${LZ.blumbergVerben.seite})">Ziel</span>${LZ.blumbergVerben.liste.map(v => `<button class="zw-op ${LZ.pruefung.unbeobachtbar.includes(v) ? "un" : ""}" data-op="${esc(v)}" ${LZ.pruefung.unbeobachtbar.includes(v) ? 'data-tip="mit „indem“ beobachtbar machen"' : ""}>${esc(v)}</button>`).join("")}</div>
               <div class="zw-op-g"><span data-tip="${esc(LZ.operatoren.hinweis)}">Tun</span>${[...LZ.operatoren.I, ...LZ.operatoren.II, ...LZ.operatoren.III].map(([v]) => `<button class="zw-op" data-op="${esc(v)}">${esc(v)}</button>`).join("")}</div>`}</div></section>
        <section class="zw-b"><h4>Woran man es sieht <small>, indem sie …</small></h4>${feld("indem", "z. B. die Tiere den Formen zuordnen und ihre Wahl begründen")}</section>
        <div class="zw-zwei">
          <section class="zw-b"><h4>Bedingung <small>Mager</small></h4>${feld("bed", "z. B. mithilfe von Bildkarten")}
            <div class="zw-chips klein">${["mithilfe von", "anhand", "in Partnerarbeit", "ohne Hilfe", "nach Anleitung"].map(b => `<button class="zw-chip" data-plus="bed" data-wert="${esc(b)}">${esc(b)}</button>`).join("")}</div></section>
          <section class="zw-b"><h4>Maßstab <small>Mager</small></h4>${feld("mass", "z. B. mindestens drei")}
            <div class="zw-chips klein">${["mindestens", "fehlerfrei", "vollständig", "selbstständig", "in eigenen Worten"].map(b => `<button class="zw-chip" data-plus="mass" data-wert="${esc(b)}">${esc(b)}</button>`).join("")}</div></section>
        </div>
        <section class="zw-b"><h4>Einordnung</h4>
          <div class="zw-ein-z"><span>Dimension</span><div class="zw-chips">${chips(LZ.taxonomie.bereiche.map(b => [b.id, b.name, b.kriterium + ": " + b.stufen.join(" · ")]), meta.dim, "dim")}</div>${sLink("tlgus", LZ.taxonomie.seite, "Taxonomie von Lernzielen (Tab. 2)")}</div>
          ${art === "md"
            ? `<div class="zw-ein-z"><span>Anforderungsbereich</span><div class="zw-chips">${chips(abs.liste.map(a => [a.id, a.id + " · " + (fach === "mathe" ? a.name : ["Wiedergeben", "Zusammenhänge", "Reflektieren"][["I", "II", "III"].indexOf(a.id)]), a.t]), meta.ab, "ab")}</div><a class="pl-s" href="#" data-pdf="${LZ.ab[fach].lp.replace("/", "|")}|${abs.seite}" data-tip="KMK-Bildungsstandards">S. ${abs.seite}</a></div>
               <div class="zw-ein-z"><span>Kompetenzbereich</span><div class="zw-chips">${chips(LZ.kompetenzbereiche[fach].liste.map(k => [k, k]), meta.kb, "kb")}</div><a class="pl-s" href="#" data-pdf="${LZ.kompetenzbereiche[fach].lp.replace("/", "|")}|${LZ.kompetenzbereiche[fach].seite}" data-tip="KMK-Bildungsstandards">S. ${LZ.kompetenzbereiche[fach].seite}</a></div>`
            : `<div class="zw-ein-z"><span>Kompetenzfaktor</span><div class="zw-chips">${chips(LZ.faktoren.liste.map(f => [f.id, f.name, f.t]), meta.faktor, "faktor")}</div>${sLink("tlgus", LZ.faktoren.seite, "Kompetenzfaktoren nach Lauterbach")}</div>
               ${fach === "sachunterricht" || fach === "schulgarten" ? `<div class="zw-ein-z"><span>Denk-, Arbeits- und Handlungsweise</span><div class="zw-chips">${chips(LZ.kompetenzbereiche.sachunterricht.knoten.map(id => C.Z.knoten[id]).filter(Boolean).map(r => [r.k.id, r.k.titel.replace("/ ", "/")]), meta.dah, "dah")}</div><a class="pl-s" href="#" data-pdf="pr|sachunterricht|20" data-tip="Perspektivrahmen: perspektivenübergreifende DAH">S. 20</a></div>` : ""}`}
          ${meta.faktor && art !== "md" ? `<div class="zw-bsp"><i>Beispiel bei Blumberg:</i> ${esc(LZ.faktoren.liste.find(f => f.id === meta.faktor).bsp)}</div>` : ""}
        </section>
        <section class="zw-b"><h4>Differenzierung ${sLink("tlgus", "175", "zielgleich/zieldifferent")}</h4>
          <div class="pl-seg zw-seg"><button data-diff="0" class="${meta.diff.an ? "" : "an"}">zielgleich</button><button data-diff="1" class="${meta.diff.an ? "an" : ""}">zieldifferent</button></div>
          ${meta.diff.an ? `<div class="zw-diff"><span>Basis</span><div contenteditable="plaintext-only" class="zw-ein" data-d="basis" data-leer="Die Kinder können …">${esc(meta.diff.basis || "")}</div>
            <span>Erweitert</span><div contenteditable="plaintext-only" class="zw-ein" data-d="erw" data-leer="Die Kinder können …">${esc(meta.diff.erw || "")}</div></div>` : ""}
        </section>
        ${vor.length ? `<section class="zw-b"><h4>Aus dem Lehrplan</h4><div class="zw-lp">${vor.map(({ r, items }) => `<details><summary><i>${r.land === "th" ? "TH" : r.land === "kmk" ? "KMK" : "PR"}</i>${esc(r.k.titel)}<small>S. ${esc(r.k.seite)}</small></summary>
            ${items.map((x, j) => `<button class="zw-lp-e" data-lp="${esc(r.k.id)}|${j}"><small>${esc(x.gruppe || "")}</small>${esc(x.t)}</button>`).join("")}</details>`).join("")}</div></section>` : ""}`;
    };
    const vorschau = t => {
      const teil = (k, s) => norm(s) ? `<span class="t-${k}">${esc(norm(s))}</span>` : `<span class="t-${k} leer">${{ inhalt: "Inhalt", op: "Operator" }[k] || ""}</span>`;
      const kopf = /können$/i.test(t.subj) ? t.subj : t.subj + " können";
      return `${esc(kopf)} ${norm(t.bed) ? teil("bed", t.bed) + " " : ""}${norm(t.mass) ? teil("mass", t.mass) + " " : ""}${norm(t.inhalt) || !norm(t.nach) ? teil("inhalt", t.inhalt) + " " : ""}${teil("op", t.op)}${norm(t.nach) ? `, <span class="t-inhalt">${esc(norm(t.nach))}</span>` : ""}${norm(t.indem) ? `, <span class="t-indem">indem sie ${esc(norm(t.indem))}</span>` : ""}.`;
    };
    const vorschauNeu = () => { $(".zw-satz", el).innerHTML = vorschau(teile); const c = pruefen(satz(teile), fach); $$(".zw-p", el).forEach((p, i) => { p.classList.toggle("ok", c[i].ok); p.firstChild.textContent = (c[i].ok ? "✓" : c[i].opt ? "○" : "!") + " "; p.dataset.tip = c[i].tip; }); };
    zeichne();
    const zu = () => { el.classList.remove("auf"); setTimeout(() => el.remove(), 180); document.removeEventListener("keydown", taste, true); };
    const taste = e => { if (e.key === "Escape" && !document.querySelector(".pdl-pop")) { e.stopPropagation(); zu(); } };
    document.addEventListener("keydown", taste, true);
    el.addEventListener("input", e => {
      const k = e.target.closest("[data-k]"); if (k) { teile[k.dataset.k] = k.innerText.trim(); if (k.dataset.k === "op" && !meta.dimFest) Object.assign(meta, einordnen(teile.op, fach)); vorschauNeu(); return; }
      const d = e.target.closest("[data-d]"); if (d) meta.diff[d.dataset.d] = d.innerText.trim();
    });
    el.addEventListener("click", e => {
      const z = e.target.closest("[data-subj],[data-op],[data-plus],[data-dim],[data-ab],[data-kb],[data-faktor],[data-dah],[data-diff],[data-lp],[data-qweg],[data-zu],[data-ok],.zw-x,.zw-grund");
      if (!z) return;
      const d = z.dataset;
      if (z.matches(".zw-x,.zw-grund,[data-zu]")) { zu(); return; }
      if ("ok" in d) {
        const s = satz(teile); meta.teile = { ...teile };
        try { localStorage.setItem("gsp.planung.subj", JSON.stringify(teile.subj)); } catch { }
        o.speichern(s, meta); zu(); return;
      }
      if (d.subj) teile.subj = d.subj;
      else if (d.op) { teile.op = d.op; Object.assign(meta, einordnen(d.op, fach)); }
      else if (d.plus) { const feldK = d.plus; teile[feldK] = norm((teile[feldK] ? teile[feldK] + " " : "") + d.wert); }
      else if (d.dim) { meta.dim = meta.dim === d.dim ? "" : d.dim; meta.dimFest = true; }
      else if (d.ab) meta.ab = meta.ab === d.ab ? "" : d.ab;
      else if (d.kb) meta.kb = meta.kb === d.kb ? "" : d.kb;
      else if (d.faktor) meta.faktor = meta.faktor === d.faktor ? "" : d.faktor;
      else if (d.dah) meta.dah = meta.dah === d.dah ? "" : d.dah;
      else if (d.diff) meta.diff.an = d.diff === "1";
      else if ("qweg" in d) delete meta.quelle;
      else if (d.lp) {
        const [id, j] = d.lp.split("|"); const grp = vor.find(v => v.r.k.id === id); const x = grp.items[+j];
        const zt = zerlegen("Die Kinder können " + x.t);
        Object.assign(teile, { inhalt: zt.inhalt, op: zt.op, nach: zt.nach, bed: zt.bed || teile.bed, mass: zt.mass || teile.mass }); Object.assign(meta, einordnen(zt.op, fach));
        meta.quelle = { id, t: x.t };
      }
      else return;
      const scroll = rumpf.scrollTop; zeichne(); rumpf.scrollTop = scroll;
      if (d.plus) { const f = $(`[data-k="${d.plus}"]`, el); f?.focus(); const r = document.createRange(); r.selectNodeContents(f); r.collapse(false); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
    });
    if (!o.text) setTimeout(() => $('[data-k="inhalt"]', el)?.focus(), 200);
  }

  /* Kurzform der Einordnung für Exporte: „AB II · Mathematisch argumentieren“ bzw. „Verstehen“ */
  function etikett(meta, fach) {
    if (!LZ || !meta) return "";
    const t = [];
    if (FACHART(fach) === "md") { if (meta.ab) t.push("AB " + meta.ab); if (meta.kb) t.push(meta.kb); }
    else { const f = LZ.faktoren.liste.find(x => x.id === meta.faktor); if (f) t.push(f.name); }
    return t.join(" · ");
  }

  window.ZielWerkstatt = { laden, oeffnen, pruefen, ring, kernOk, zerlegen, satz, etikett, get LZ() { return LZ; } };
})();
