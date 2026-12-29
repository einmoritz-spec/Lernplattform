/* Einheitenplanung nach dem Prozessmodell Generativer Unterrichtsplanung Sachunterricht (GUS)
   Tänzer, Lauterbach u. a. (2020): Sachunterricht begründet planen, Abb. 8 (S. 53) und Kap. 9–17.
   Nur Sachunterricht und Schulgarten. Gespeichert in localStorage „gsp.einheiten“ (js/planung.js).
   Texte (Reflexionsfragen, Klafkis Grundfragen, Kahlert-Module): daten/planung-literatur.json. Plan: plan/PLANUNG_LITERATUR_PLAN.md */
(() => {
  const L = () => window.PL;
  const FAECHER = ["sachunterricht", "schulgarten"];
  const PERSP = [
    ["kinder", "Kinder", '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 20c0-3 2.2-5.5 5-5.5s5 2.5 5 5.5M13 20c.3-2.6 1.8-4.5 3.5-4.5S20.7 17.4 21 20"/>', "Schüler*innen"],
    ["sache", "Sache", '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5s1.1-5.9 3.6-8.5z"/>', "Sache"],
    ["dinge", "Dinge", '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>', "Dinge und Materialien"],
    ["ich", "Ich", '<circle cx="9" cy="7" r="3"/><path d="M4 20c0-3.2 2.2-6 5-6s5 2.8 5 6M15 4h6v7h-6"/>', "Lehrperson"],
  ];
  const KURZ = { 9: "Sachen", 10: "Bildungsinhalte", 11: "Ziele", 12: "Themen", 13: "Methoden", 14: "Medien", 15: "Situationen", 16: "Lernaufgaben", 17: "Auswerten" };
  /* Kurze Namen für die Seitenleiste; der Begriff aus Tänzer u. a. (2020, Abb. 8) steht klein darunter */
  const KURZNAME = { 2: "Inhalte und Ziele", 3: "Methoden und Organisation", 4: "Struktur der Einheit", 5: "Evaluation" };
  let perspektive = "kinder", kapitel = {}; // Auswahl im Reflexionsfeld, je Phase gemerkt

  function neu() {
    const { uid } = L();
    return { id: "e" + uid(), titel: "", thema: "", fach: "", klasse: "", zeitraum: "", phase: 1, nav: true,
      felder: {}, anlass: [], klafki: {}, kompetenzen: [], module: [], fragen: {}, stunden: [], geaendert: Date.now() };
  }

  /* ---------- Editor ---------- */
  async function editor(el, e) {
    const { esc, IC, $, $$, C, LIT, themaVon, sLink, FACHNAME, speichern } = L();
    const G = LIT.gus, t = themaVon(e), fach = t?.fach || e.fach || "";
    let td = null; if (t) { try { td = await C.thema(t.fach, t.id); } catch { } }
    const ZW = window.ZielWerkstatt; await ZW.laden();
    /* Ansicht: Studienseminar (alle Fächer) oder GUS (nur Sachunterricht/Schulgarten) */
    const gusOk = FAECHER.includes(fach), semAnsicht = !gusOk || (e.ansicht ? e.ansicht === "sem" : ZW.sem());
    const ph = G.phasen.find(x => x.nr === e.phase) || G.phasen[0];
    const boxen = ph.boxen.map(k => G.boxen.find(b => b.kap === k)).filter(Boolean);
    const stunden = (e.stunden || []).map(L().fuer).filter(Boolean);
    const aendern = neuZeichnen => { e.geaendert = Date.now(); speichern(); return neuZeichnen ? editor(el, e) : Promise.resolve(); };
    try { await window.Jahresplan?.kalLaden?.(); } catch { }
    const zr = window.Jahresplan?.zeitraumVon?.(e.id) || "";

    const nav = G.phasen.map(x => {
      const [vorne, ...rest] = KURZNAME[x.nr] ? [KURZNAME[x.nr], x.name] : x.name.split(" – ");
      const erledigt = x.felder.some(f => gefuellt(e, f));
      return `<a href="#" data-ph="${x.nr}" class="${x.nr === ph.nr ? "an" : ""} ${erledigt ? "ok" : ""}"><b>${x.nr}</b><span>${esc(vorne)}${rest.length ? `<small>${esc(rest.join(" – "))}</small>` : ""}</span></a>`;
    }).join("");

    el.innerHTML = `<div class="seite pl-e" style="--f:var(--${fach || "zs-fm"})">
      <div class="pl-kopf">
        <div class="pl-titelzeile">
          <h1 contenteditable="plaintext-only" spellcheck="true" data-leer="${esc(t?.titel || "Titel der Einheit")}" id="peTitel">${esc(e.titel)}</h1>
          ${gusOk ? `<span class="pl-seg zw-seg pe-ans">${[["sem", "Studienseminar"], ["gus", "GUS"]].map(([k, n]) => `<button data-ans="${k}" class="${(semAnsicht ? "sem" : "gus") === k ? "an" : ""}">${n}</button>`).join("")}</span>` : ""}
          <div class="pl-export"><button class="pl-rund" id="peUeber" data-tip="Übersicht als PDF">${IC.ueber}</button></div>
        </div>
        <div class="pl-meta">
          <button class="pl-thema ${t ? "da" : ""}" id="peThema">${IC.buch}${t ? `<span><small>${esc(FACHNAME[t.fach])}</small>${esc(t.titel)}</span>` : "<span>Thema wählen</span>"}${IC.zu}</button>
          ${t ? "" : `<button class="pl-mchip ${fach ? "" : "leer"}" id="peFach" data-l="Fach"><span>${esc(FACHNAME[fach] || "Fach wählen")}</span>${IC.zu}</button>`}
          <button class="pl-mchip" id="peKlasse" data-l="Klasse"><span>${esc((e.kl && window.PlanKlassen?.fuer(e.kl)?.name) || (e.klasse ? (window.PlanKlassen?.anzeige(e, true) || "Klasse " + e.klasse) : "Klasse wählen"))}</span>${IC.zu}</button>
          ${zr ? `<a class="pl-mchip pe-zr" href="#/gestalten/jahr" data-tip="Aus dem Jahresplan">${IC.tabelle}<span>${esc(zr)}</span></a>` : `<label class="pl-mchip pe-zr-in" data-l="Zeitraum">${IC.tabelle}<input id="peZeit" value="${esc(e.zeitraum)}" placeholder="Zeitraum, z. B. Januar"></label>`}
        </div>
      </div>
      ${semAnsicht ? semRumpf(e, { t, td, stunden, fach }) : `
      <div class="pl-e-rumpf ${boxen.length ? "" : "ohne"} ${e.nav === false ? "nav-zu" : ""}">
        <nav class="pl-e-nav"><button class="pl-e-zu" id="peNavZu" data-tip="${e.nav === false ? "Aufklappen" : "Einklappen"}">${IC.links}</button>${nav}<div class="pl-e-nav-fuss">Prozessmodell GUS ${sLink("tlgus", G.modell_seite, "Tänzer u. a. (2020), Abb. 8")}</div></nav>
        <div class="pl-e-felder">${ph.felder.map(f => feld(e, f, { t, td, stunden })).join("")}</div>
        ${boxen.length ? `<aside class="pl-e-ref" id="peRef">${refFeld(e, ph, boxen)}</aside>` : ""}
      </div>`}
    </div>`;

    /* Kopf */
    const t1 = $("#peTitel", el); t1.oninput = () => { e.titel = t1.innerText.trim(); aendern(); }; t1.onkeydown = x => { if (x.key === "Enter") { x.preventDefault(); t1.blur(); } };
    $("#peKlasse", el).onclick = x => L().klasseWaehlen(x.currentTarget, e, () => aendern(true));
    $("#peZeit", el)?.addEventListener("input", x => { e.zeitraum = x.target.value; aendern(); });
    $("#peThema", el).onclick = x => L().themaWaehlen(x.currentTarget, e, () => { const tt = themaVon(e); if (tt) e.fach = tt.fach; aendern(true); });
    $("#peUeber", el).onclick = () => semAnsicht ? semDrucken(e) : uebersichtDrucken(e);
    $$("[data-ans]", el).forEach(b => b.onclick = () => { e.ansicht = b.dataset.ans; aendern(true); });
    $("#peFach", el)?.addEventListener("click", x => L().pop(x.currentTarget, `<div class="pl-pop-titel">Fach</div>${Object.entries(FACHNAME).filter(([k]) => Faecher.an(k)).map(([k, n]) => `<button class="pl-pop-eintrag ${e.fach === k ? "an" : ""}" data-fach="${k}">${esc(n)}</button>`).join("")}`, pp => {
      pp.onclick = y => { const b = y.target.closest("[data-fach]"); if (!b) return; e.fach = b.dataset.fach; pp.remove(); aendern(true); };
    }));
    if (semAnsicht) { semBinden(el, e, { aendern, fach }); return; }
    $("#peNavZu", el).onclick = () => { e.nav = e.nav === false; aendern(true); };
    $(".pl-e-nav", el).onclick = x => { const a = x.target.closest("[data-ph]"); if (!a) return; x.preventDefault(); e.phase = +a.dataset.ph; aendern(true); scrollTo(0, 0); };

    /* Felder */
    const felder = $(".pl-e-felder", el);
    felder.oninput = x => {
      const f = x.target.closest("[data-feld]"); if (f) { e.felder[f.dataset.feld] = f.innerText.trim(); aendern(); return; }
      const k = x.target.closest("[data-klafki]"); if (k) { (e.klafki[k.dataset.klafki] ||= {}).text = k.innerText.trim(); aendern(); return; }
      const zb = x.target.closest("[data-zeb]"); if (zb) { (e.zielebenen ||= {})[zb.dataset.zeb] = zb.innerText.trim(); aendern(); return; }
      const li = x.target.closest("[data-li]"); if (li) { const [id, i] = li.dataset.li.split("|"); liste(e, id)[+i] = li.innerText.trim(); if (id === "lernziele") { const r = li.parentElement.querySelector(".pl-lz-r"); if (r) r.innerHTML = window.ZielWerkstatt.ring(li.innerText, fach); } aendern(); }
    };
    felder.onkeydown = x => {
      const li = x.target.closest("[data-li]"); if (!li) return;
      const [id, i] = li.dataset.li.split("|"), l = liste(e, id);
      const lm = id === "lernziele" ? ((e.listenMeta ||= {}).lernziele ||= []) : null;
      if (x.key === "Enter") { x.preventDefault(); l.splice(+i + 1, 0, ""); lm?.splice(+i + 1, 0, {}); aendern(true).then(() => $$(`[data-li^="${id}|"]`, el)[+i + 1]?.focus()); }
      if (x.key === "Backspace" && !li.innerText.trim() && l.length > 1) { x.preventDefault(); l.splice(+i, 1); lm?.splice(+i, 1); aendern(true).then(() => $$(`[data-li^="${id}|"]`, el)[Math.max(0, +i - 1)]?.focus()); }
    };
    felder.onclick = x => {
      const nimm = a => x.target.closest(`[data-${a}]`);
      let b;
      if ((b = nimm("anlass"))) { const a = b.dataset.anlass; e.anlass = e.anlass.includes(a) ? e.anlass.filter(y => y !== a) : [...e.anlass, a]; aendern(true); }
      else if ((b = nimm("haken"))) { const k = b.dataset.haken; (e.klafki[k] ||= {}).ok = !e.klafki[k].ok; aendern(true); }
      else if ((b = nimm("linew"))) { liste(e, b.dataset.linew).push(""); aendern(true).then(() => $$(`[data-li^="${b.dataset.linew}|"]`, el).pop()?.focus()); }
      else if ((b = nimm("kompweg"))) { e.kompetenzen = e.kompetenzen.filter(y => y !== b.dataset.kompweg); aendern(true); }
      else if ((b = nimm("kompvor"))) { e.kompetenzen.push(b.dataset.kompvor); aendern(true); }
      else if ((b = nimm("kompneu"))) kompetenzWaehlen(b, e, () => aendern(true));
      else if ((b = nimm("modul"))) { const m = b.dataset.modul; e.module = e.module.includes(m) ? e.module.filter(y => y !== m) : [...e.module, m].sort(); aendern(true); }
      else if ((b = nimm("stneu"))) { stundeAnlegen(e); aendern(true); }
      else if ((b = nimm("stvor"))) vorhandeneWaehlen(b, e, () => aendern(true));
      else if ((b = nimm("zwl"))) {
        const i = +b.dataset.zwl, l = liste(e, "lernziele"), lm = ((e.listenMeta ||= {}).lernziele ||= []);
        window.ZielWerkstatt.oeffnen({ titel: `Lernziel ${i + 1}`, text: l[i], meta: lm[i], fach, td, klasse: e.klasse, speichern: (txt, m) => { l[i] = txt; lm[i] = m; aendern(true); } });
      }
      else if ((b = nimm("sthoch")) && +b.dataset.sthoch > 0) { const i = +b.dataset.sthoch; tauschen(e, i, i - 1); aendern(true); }
      else if ((b = nimm("strunter")) && +b.dataset.strunter < e.stunden.length - 1) { const i = +b.dataset.strunter; tauschen(e, i, i + 1); aendern(true); }
      else if ((b = nimm("stlos"))) { x.preventDefault(); const id = b.dataset.stlos; e.stunden = e.stunden.filter(y => y !== id); const p = L().fuer(id); if (p) p.einheit = ""; aendern(true); }
    };

    /* Reflexionsfeld */
    const ref = $("#peRef", el);
    if (ref) ref.onclick = x => {
      const p = x.target.closest("[data-persp]"), k = x.target.closest("[data-kap]"), q = x.target.closest("[data-frage]");
      if (p) { perspektive = p.dataset.persp; ref.innerHTML = refFeld(e, ph, boxen); }
      else if (k) { kapitel[ph.nr] = +k.dataset.kap; ref.innerHTML = refFeld(e, ph, boxen); }
      else if (q) { const id = q.dataset.frage; e.fragen[id] = !e.fragen[id]; q.classList.toggle("ok", !!e.fragen[id]); e.geaendert = Date.now(); speichern(); }
    };
  }

  /* ---------- Ansicht Studienseminar: Tabelle der Einheit, Didaktische Reduktion (Klafki), Mehrperspektivität ---------- */
  const SE = () => window.ZielWerkstatt.LZ.seminar.einheit;
  const kurzDatum = d => d ? new Date(d + "T12:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" }).replace(",", "") : "";
  function semRumpf(e, { t, td, stunden, fach }) {
    const { esc, IC, sLink, C } = L(), X = SE();
    const lp = (td?.lehrplan || t?.lehrplan || []).map(id => C.Z.knoten[id]).filter(r => r && r.land === "th" && !String(r.key).includes("~"));
    const zeilen = stunden.map((p, i) => { const tt = L().themaVon(p), pr = e.pruefung === p.id;
      return `<tr class="${pr ? "pr" : ""}" data-st="${p.id}"><td class="pe-nr">${i + 1}</td><td class="pe-dat">${esc(kurzDatum(p.datum)) || "–"}</td>
        <td class="pe-th"><span contenteditable="plaintext-only" data-sttitel="${p.id}" data-leer="${esc(tt?.titel || "Thema der Stunde")} …">${esc(p.titel || "")}</span><button class="pe-fk ${p.funktion ? "" : "leer"}" data-fk="${p.id}" data-tip="${esc(X.funktionTip)}">${esc(p.funktion || "Funktion")}</button></td>
        <td class="pe-ln"><a href="#/gestalten/planung/${p.id}">${L().reflektiert(p) ? "Reflektiert" : "Verlaufsplan"} ›</a></td>
        <td class="pe-ak"><button data-sthoch="${i}" data-tip="Nach oben">${IC.hoch}</button><button data-strunter="${i}" data-tip="Nach unten">${IC.runter}</button><button data-stlos="${p.id}" data-tip="Aus der Einheit lösen">${IC.weg}</button></td>
        <td class="pe-pr"><button class="pe-stern ${pr ? "an" : ""}" data-pr="${p.id}" data-tip="Lehrprobe / Prüfungsstunde">${pr ? "★" : "☆"}</button></td></tr>`; }).join("");
    const kl = X.klafki.fragen.map(([id, n, q]) => `<div class="z"><b>${esc(n)}</b><div contenteditable="plaintext-only" class="pl-frei" data-klafki="${id}" data-leer="${esc(q)}">${esc(e.klafki?.[id]?.text || "")}</div></div>`).join("");
    let pv = "";
    if (FAECHER.includes(fach)) {
      const P = X.perspektiven, M = X.mittelfristig, box = ([k, n]) => `<div><h6>${esc(n)}</h6><div contenteditable="plaintext-only" class="pe-pv-t" data-pv="${k}" data-leer="Inhalte …">${esc(e.perspektiven?.[k] || "")}</div></div>`;
      const [soz, geo, nat, hist, tech] = P.liste;
      pv = `<section class="pl-box pe-voll"><h3 class="pe-h">Mehrperspektivität${sLink(P.buch, P.seite, P.tip)}</h3>
        <div class="pe-pv">${box(soz)}${box(geo)}${box(nat)}${box(hist)}<div class="pe-sache"><span><small>Sache</small>${esc(e.titel || t?.titel || "")}</span></div>${box(tech)}</div>
        <div class="pe-mf">${(M.chips[fach] || []).map(([k, n]) => `<button class="${(e.mittelfristig || []).includes(k) ? "an" : ""}" data-mf="${k}"><i></i>${esc(n)}</button>`).join("")}${sLink(M.buch, M.seite, M.tip)}</div></section>`;
    }
    return `<div class="pe-sem">
      <section class="pl-box"><h3 class="pe-h">Unterrichtseinheit${sLink(X.planung.buch, X.planung.seite, X.planung.tip)}</h3>
        ${lp.length ? `<div class="pe-lp">${lp.map(r => `<a class="pl-e-chip an" href="#/lehrplan/${r.key}/th/${r.k.id}"><i>TH</i>${esc(r.k.titel)}</a>`).join("")}</div>` : ""}
        ${stunden.length ? `<table class="pe-tab"><thead><tr><th></th><th>Datum</th><th>Thema und Funktion</th><th></th><th></th><th></th></tr></thead><tbody>${zeilen}</tbody></table>` : ""}
        <button class="pl-klein" data-stneu>${IC.plus}Stunde</button>${vorhandenKnopf(e)}</section>
      <section class="pl-box pe-kl"><h3 class="pe-h">Didaktische Reduktion<small>Fünf Fragen nach Klafki</small>${sLink(X.klafki.buch, X.klafki.seite, X.klafki.titel)}</h3>${kl}</section>
      ${pv}</div>`;
  }
  function semBinden(el, e, { aendern, fach }) {
    const { $, esc } = L(), X = SE(), r = $(".pe-sem", el);
    r.oninput = x => {
      const k = x.target.closest("[data-klafki]"); if (k) { (e.klafki[k.dataset.klafki] ||= {}).text = k.innerText.trim(); aendern(); return; }
      const v = x.target.closest("[data-pv]"); if (v) { (e.perspektiven ||= {})[v.dataset.pv] = v.innerText.trim(); aendern(); return; }
      const st = x.target.closest("[data-sttitel]"); if (st) { const p = L().fuer(st.dataset.sttitel); if (p) { p.titel = st.innerText.trim(); p.geaendert = Date.now(); aendern(); } }
    };
    r.onkeydown = x => { if (x.key === "Enter" && x.target.closest("[data-sttitel]")) { x.preventDefault(); x.target.blur(); } };
    r.onclick = x => {
      const nimm = a => x.target.closest(`[data-${a}]`); let b;
      if ((b = nimm("stneu"))) { stundeAnlegen(e); aendern(true); }
      else if ((b = nimm("stvor"))) vorhandeneWaehlen(b, e, () => aendern(true));
      else if ((b = nimm("pr"))) { e.pruefung = e.pruefung === b.dataset.pr ? "" : b.dataset.pr; aendern(true); }
      else if ((b = nimm("mf"))) { const l = e.mittelfristig || []; e.mittelfristig = l.includes(b.dataset.mf) ? l.filter(y => y !== b.dataset.mf) : [...l, b.dataset.mf]; aendern(true); }
      else if ((b = nimm("sthoch")) && +b.dataset.sthoch > 0) { const i = +b.dataset.sthoch; tauschen(e, i, i - 1); aendern(true); }
      else if ((b = nimm("strunter")) && +b.dataset.strunter < e.stunden.length - 1) { const i = +b.dataset.strunter; tauschen(e, i, i + 1); aendern(true); }
      else if ((b = nimm("stlos"))) { const id = b.dataset.stlos; e.stunden = e.stunden.filter(y => y !== id); const p = L().fuer(id); if (p) p.einheit = ""; if (e.pruefung === id) e.pruefung = ""; aendern(true); }
      else if ((b = nimm("fk"))) {
        const p = L().fuer(b.dataset.fk); if (!p) return;
        L().pop(b, `<div class="pl-pop-titel">Funktion</div>${X.funktionen.map(n => `<button class="pl-pop-eintrag ${p.funktion === n ? "an" : ""}" data-fw="${esc(n)}">${esc(n)}</button>`).join("")}
          <div class="pe-fk-frei"><input placeholder="Eigene …" value="${X.funktionen.includes(p.funktion || "") ? "" : esc(p.funktion || "")}"></div>
          ${p.funktion ? `<button class="pl-pop-eintrag leise" data-fw="">Entfernen</button>` : ""}`, pp => {
          const setz = w => { p.funktion = w; p.geaendert = Date.now(); pp.remove(); aendern(true); };
          pp.onclick = y => { const c = y.target.closest("[data-fw]"); if (c) setz(c.dataset.fw); };
          const i = pp.querySelector("input"); i.onkeydown = y => { if (y.key === "Enter") setz(i.value.trim()); };
        });
      }
    };
  }
  /* Übersicht als PDF in der Seminar-Ansicht */
  function semDrucken(e) {
    const { esc, themaVon, FACHNAME, absaetze } = L(), X = SE(), t = themaVon(e), fach = t?.fach || e.fach;
    const st = (e.stunden || []).map(L().fuer).filter(Boolean);
    const kl = X.klafki.fragen.filter(([id]) => e.klafki?.[id]?.text);
    const pv = FAECHER.includes(fach) ? X.perspektiven.liste.filter(([k]) => e.perspektiven?.[k]) : [];
    L().druckeHtml(`<div class="pl-u" style="--f:var(--${fach})">
      <header class="pl-u-kopf"><div class="pl-u-ober">${esc(["Unterrichtseinheit", FACHNAME[fach] || "", e.klasse ? (window.PlanKlassen?.anzeige(e, true) || "Klasse " + e.klasse) : "", e.zeitraum].filter(Boolean).join(" · "))}</div><h1>${esc(e.titel || t?.titel || "Unterrichtseinheit")}</h1></header>
      ${st.length ? `<section class="pl-u-k"><h2>Unterrichtseinheit</h2><table class="pl-d-verlauf pl-u-st"><thead><tr><th>Stunde</th><th>Thema und Funktion</th></tr></thead><tbody>${st.map((p, i) => `<tr${e.pruefung === p.id ? ' class="pr"' : ""}><td>${i + 1}. Stunde${p.datum ? "<br>" + esc(kurzDatum(p.datum)) : ""}</td><td>${e.pruefung === p.id ? "<b>" : ""}${esc([p.titel || themaVon(p)?.titel || "", p.funktion].filter(Boolean).join(" – "))}${e.pruefung === p.id ? "</b>" : ""}</td></tr>`).join("")}</tbody></table></section>` : ""}
      ${kl.length ? `<section class="pl-u-k"><h2>Didaktische Reduktion</h2><dl class="pl-u-dl">${kl.map(([id, n]) => `<dt>${esc(n)}</dt><dd>${esc(e.klafki[id].text)}</dd>`).join("")}</dl></section>` : ""}
      ${pv.length ? `<section class="pl-u-k"><h2>Mehrperspektivität</h2><dl class="pl-u-dl">${pv.map(([k, n]) => `<dt>${esc(n)}</dt><dd>${esc(e.perspektiven[k])}</dd>`).join("")}</dl></section>` : ""}
    </div>`, true);
  }

  /* Zwei Stunden der Einheit tauschen: die Termine bleiben an ihrem Platz, damit die Reihenfolge zum Kalender passt */
  function tauschen(e, i, j) {
    const a = L().fuer(e.stunden[i]), b = L().fuer(e.stunden[j]);
    [e.stunden[i], e.stunden[j]] = [e.stunden[j], e.stunden[i]];
    if (!a?.datum || !b?.datum || (a.kl || "") !== (b.kl || "")) return;
    const t = x => ({ datum: x.datum, std: x.std, beginn: x.beginn }), ta = t(a); Object.assign(a, t(b), { geaendert: Date.now() }); Object.assign(b, ta, { geaendert: Date.now() });
  }
  const liste = (e, id) => { const l = (e.listen ||= {})[id] ||= [""]; return l; };
  function gefuellt(e, f) {
    if (f.art === "anlass") return e.anlass.length > 0;
    if (f.art === "klafki") return Object.values(e.klafki).some(k => k.ok || k.text);
    if (f.art === "kompetenzen") return e.kompetenzen.length > 0 || !!e.felder[f.id];
    if (f.art === "liste") return (e.listen?.[f.id] || []).some(Boolean);
    if (f.art === "zielebenen") return Object.values(e.zielebenen || {}).some(Boolean);
    if (f.art === "stunden") return e.stunden.length > 0;
    if (f.art === "module") return e.module.length > 0;
    return !!e.felder[f.id];
  }

  /* Ein Planungsfeld; Kopf mit dezenter Seitenangabe */
  function feld(e, f, { t, td, stunden }) {
    const { esc, IC, sLink, C, LIT } = L();
    const G = LIT.gus;
    const s = f.seite ? sLink(f.quelle || "tlgus", f.seite, f.kap ? `Kap. ${f.kap}` : f.quelle === "kahlert" ? "Kahlert: Beobachtungs- und Reflexionshilfen" : "Prozessmodell GUS") : "";
    const kopf = `<h3>${esc(f.name)}${s}</h3>`;
    const frei = (ph = "…", gross) => `<div contenteditable="plaintext-only" class="pl-frei ${gross ? "gross" : ""}" data-feld="${f.id}" data-leer="${esc(ph)}">${esc(e.felder[f.id] || "")}</div>`;
    switch (f.art) {
      case "anlass": return `<section class="pl-box">${kopf}<div class="pl-e-chips">${G.anlaesse.map(a => `<button class="pl-e-chip ${e.anlass.includes(a) ? "an" : ""}" data-anlass="${esc(a)}">${esc(a)}</button>`).join("")}</div>${frei("Begründung …")}</section>`;
      case "klafki": return `<section class="pl-box">${kopf}<div class="pl-e-klafki">${G.klafki.fragen.map(q => { const k = e.klafki[q.id] || {}; return `
          <div class="z"><button class="pl-e-haken ${k.ok ? "an" : ""}" data-haken="${q.id}" aria-label="${esc(q.name)} bedacht"></button><b data-tip="${esc(q.t)}">${esc(q.name)}</b>
          <div contenteditable="plaintext-only" class="pl-frei" data-klafki="${q.id}" data-leer="${esc(q.t)}">${esc(k.text || "")}</div></div>`; }).join("")}</div></section>`;
      case "sach": {
        const sach = td ? (td.abschnitte.find(a => a.key === "sachinfo" && (!a.land || C.Z.land === "alle" || a.land === C.Z.land))?.html || "") : "";
        return `<section class="pl-box">${kopf}${sach ? `<details class="pl-sach"><summary>Sachinformation aus dem Thema „${esc(t.titel)}“</summary><div class="text">${sach}</div></details>` : ""}${frei("Sachklärung …", true)}</section>`;
      }
      case "kompetenzen": {
        const vor = (td?.lehrplan || t?.lehrplan || []).filter(id => id.startsWith("pr-") && C.Z.knoten[id] && !e.kompetenzen.includes(id));
        return `<section class="pl-box">${kopf}<div class="pl-e-chips">${e.kompetenzen.map(id => { const r = C.Z.knoten[id]; return r ? `<span class="pl-e-chip an"><a href="#/lehrplan/${r.key}/pr/${id}"><i>PR</i>${esc(r.k.titel)}</a><button data-kompweg="${id}" aria-label="Entfernen">${IC.weg}</button></span>` : ""; }).join("")}
          ${vor.map(id => `<button class="pl-e-chip vor" data-kompvor="${id}" data-tip="Aus dem Thema übernehmen">${IC.plus}${esc(C.Z.knoten[id].k.titel)}</button>`).join("")}
          <button class="pl-plus" data-kompneu data-tip="Kompetenz aus dem Perspektivrahmen">${IC.plus}</button></div>${frei("Kompetenzen …")}</section>`;
      }
      case "zielebenen": { const ZL = window.ZielWerkstatt.LZ.zielebenen; return `<section class="pl-box pl-zeb">${kopf}${ZL.liste.map(z => `<div class="pl-zeb-z"><span data-tip="${esc(z.name + ": " + z.def + " (Glossar, S. " + z.defSeite + ")")}">${esc(z.name)}</span>
          <div contenteditable="plaintext-only" class="pl-frei" data-zeb="${z.id}" data-leer="${esc("z. B. " + z.bsp)}">${esc(e.zielebenen?.[z.id] || "")}</div></div>`).join("")}</section>`; }
      case "liste": { const l = liste(e, f.id), lz = f.id === "lernziele", ZW = window.ZielWerkstatt, fach = L().themaVon(e)?.fach || e.fach, lm = e.listenMeta?.lernziele || []; return `<section class="pl-box pl-lz">${kopf}<div class="pl-ziele">${l.map((z, i) => `<div class="pl-ziel"><span>${lz ? i + 1 : "•"}</span><div contenteditable="plaintext-only" data-li="${f.id}|${i}" data-leer="${lz ? (fach === "sachunterricht" || fach === "schulgarten" ? "Die Kinder kennen/verstehen/können …" : "Die Kinder können …") : "…"}">${esc(z)}</div>${lz ? `<span class="pl-lz-r" data-r="${i}">${ZW.ring(z, fach)}</span><button class="pl-zw" data-zwl="${i}" data-tip="Lernziel-Werkstatt">${IC.zauber}</button>` : ""}</div>`).join("")}</div><div class="pl-lz-fuss"><button class="pl-klein" data-linew="${f.id}">${IC.plus}${f.id === "lernziele" ? "Ziel" : "Aufgabe"}</button>${lz ? ZW.abdeckung(l.map((z, i) => ({ text: z, meta: lm[i] })), fach) : ""}</div></section>`; }
      case "stunden": return `<section class="pl-box">${kopf}${stunden.length ? `<div class="pl-e-st">${stunden.map((p, i) => {
          const tt = L().themaVon(p), ref = L().reflektiert(p);
          return `<div class="z"><span class="nr">${i + 1}</span><a href="#/gestalten/planung/${p.id}"><b>${esc(p.titel || tt?.titel || "Stunde " + (i + 1))}</b><small>${esc(p.ziele.find(Boolean) || "")}</small></a>
            <span class="d">${esc(L().datumDe(p.datum))}</span><a class="pl-e-st-s ${ref ? "ref" : ""}" href="#/gestalten/planung/${p.id}">${ref ? "Reflektiert" : "Verlaufsplan"} ›</a>
            <span class="ak"><button data-sthoch="${i}" data-tip="Nach oben">${IC.hoch}</button><button data-strunter="${i}" data-tip="Nach unten">${IC.runter}</button><button data-stlos="${p.id}" data-tip="Aus der Einheit lösen">${IC.weg}</button></span></div>`; }).join("")}</div>` : ""}
          <button class="pl-klein" data-stneu>${IC.plus}Stunde</button>${vorhandenKnopf(e)}${frei("Begründung der Artikulation …")}</section>`;
      case "module": return `<section class="pl-box">${kopf}<div class="pl-e-chips">${LIT.kahlert.module.map(m => `<button class="pl-e-chip ${e.module.includes(m.id) ? "an" : ""}" data-modul="${m.id}">${m.id} · ${esc(m.name)}</button>`).join("")}</div></section>`;
      default: return `<section class="pl-box">${kopf}${frei("…", f.id === "sachauslese" || f.id === "bildungsinhalte")}</section>`;
    }
  }

  /* Impulse und Fragen zur Reflexion (Kap. 9–17), vier Perspektiven */
  function refFeld(e, ph, boxen) {
    const { esc, sLink, ic } = L();
    const box = boxen.find(b => b.kap === kapitel[ph.nr]) || boxen[0];
    const fragen = box[perspektive] || [];
    const frage = (q, i, j) => { const id = `${box.kap}-${perspektive}-${i}${j != null ? "-" + j : ""}`; return `<li class="${e.fragen[id] ? "ok" : ""}" data-frage="${id}"><i></i><span>${esc(q)}</span></li>`; };
    return `<h3>Impulse und Fragen zur Reflexion${sLink("tlgus", String(box.seite), box.titel)}</h3>
      ${boxen.length > 1 ? `<div class="pl-e-kap">${boxen.map(b => `<button data-kap="${b.kap}" class="${b === box ? "an" : ""}" data-tip="${esc(b.titel)}">${KURZ[b.kap]}</button>`).join("")}</div>` : ""}
      <div class="pl-e-persp">${PERSP.map(([k, n, svg, lang]) => `<button data-persp="${k}" class="${k === perspektive ? "an" : ""}" data-tip="${lang}">${ic(svg)}${n}</button>`).join("")}</div>
      <ul class="pl-e-fragen">${fragen.map((q, i) => typeof q === "string" ? frage(q, i) : `${frage(q.t, i)}<li class="unter"><ul>${q.unter.map((u, j) => `<li>${esc(u)}</li>`).join("")}</ul></li>`).join("")}</ul>`;
  }

  /* Kompetenzen aus dem Perspektivrahmen: Bereiche zugeklappt, Suche über alle */
  function kompetenzWaehlen(knopf, e, fertig) {
    const { esc, IC, C, $, pop } = L();
    const pr = C.Z.lp?.pr?.sachunterricht;
    const gruppen = (pr?.gruppen || []).filter(g => /Perspektiv|Vernetzend/.test(g.stufe)).flatMap(g => g.bereiche.filter(b => !/Überblick/.test(b.titel)).map(b => ({ name: b.titel.split(" | ")[0], knoten: b.knoten })));
    pop(knopf, `<div class="pl-pop-such">${IC.such}<input placeholder="Kompetenz suchen …" id="peKSuch"></div><div class="pl-pop-liste" id="peKListe"></div>`, pp => {
      const zeichne = q => {
        q = q.trim().toLowerCase();
        $("#peKListe", pp).innerHTML = gruppen.map(g => {
          const l = g.knoten.filter(k => !e.kompetenzen.includes(k.id) && (!q || k.titel.toLowerCase().includes(q)));
          return l.length ? `<details ${q ? "open" : ""}><summary>${esc(g.name)}<small>${l.length}</small></summary>${l.map(k => `<button class="pl-pop-eintrag" data-k="${k.id}">${esc(k.titel)}<small>${k.seite ? "S. " + esc(k.seite) : ""}</small></button>`).join("")}</details>` : "";
        }).join("") || `<div class="pl-hinweis">Nichts gefunden</div>`;
      };
      zeichne(""); const i = $("#peKSuch", pp); i.oninput = () => zeichne(i.value);
      pp.onclick = x => { const b = x.target.closest("[data-k]"); if (!b) return; e.kompetenzen.push(b.dataset.k); pp.remove(); fertig(); };
    });
  }

  /* Vorhandene Stunden, die noch in keiner Einheit liegen: gleiches Fach, die zum Thema zuerst */
  function freieStunden(e) {
    const fach = L().themaVon(e)?.fach || e.fach;
    return L().P.filter(p => !L().einheitVon(p) && !e.stunden.includes(p.id) && (!fach || !L().fachVon(p) || L().fachVon(p) === fach))
      .sort((a, b) => (b.thema === e.thema) - (a.thema === e.thema) || b.geaendert - a.geaendert);
  }
  const vorhandenKnopf = e => freieStunden(e).length ? `<button class="pl-klein" data-stvor>${L().IC.kopie}Vorhandene Stunde</button>` : "";
  function vorhandeneWaehlen(knopf, e, fertig) {
    const { esc, IC, pop, themaVon, datumDe, $$ } = L(), l = freieStunden(e);
    pop(knopf, `<div class="pl-pop-such">${IC.such}<input placeholder="Stunde suchen …"></div><div class="pl-pop-liste">${l.map(p => { const t = themaVon(p), name = p.titel || t?.titel || "Stunde"; return `<button class="pl-pop-eintrag" data-st="${p.id}" data-such="${esc((name + " " + (t?.titel || "")).toLowerCase())}"><span>${esc(name)}</span><small>${esc(datumDe(p.datum) || "ohne Termin")}</small></button>`; }).join("")}</div>`, pp => {
      pp.querySelector("input").oninput = x => { const q = x.target.value.trim().toLowerCase(); $$("[data-such]", pp).forEach(b => { b.hidden = !!q && !b.dataset.such.includes(q); }); };
      pp.onclick = x => {
        const b = x.target.closest("[data-st]"), p = b && L().fuer(b.dataset.st); if (!p) return;
        /* nach Termin einsortieren, ohne Termin ans Ende */
        const i = p.datum ? e.stunden.findIndex(id => L().fuer(id)?.datum > p.datum) : -1;
        e.stunden.splice(i < 0 ? e.stunden.length : i, 0, p.id); p.einheit = e.id; p.geaendert = Date.now(); pp.remove(); fertig();
      };
    });
  }

  /* Neue Stunde der Einheit: bringt Thema, Klasse und Einheit mit */
  function stundeAnlegen(e) {
    const KL = window.PlanKlassen, k = e.kl && KL?.fuer(e.kl), fach = L().themaVon(e)?.fach || e.fach;
    const letzte = (e.stunden || []).map(L().fuer).filter(x => x?.datum).sort((a, b) => b.datum.localeCompare(a.datum) || (b.std || 0) - (a.std || 0))[0];
    const platz = k ? KL.naechsteFrei(k, fach, letzte ? letzte.datum : KL.heute(), letzte ? KL.nrVon(letzte, k) || 0 : 0) : null;
    if (platz) { const p = KL.stundeNeu(k, platz, { thema: e.thema, einheit: e.id }); p.titel = ""; return p; }
    const p = L().neu(); p.einheit = e.id; p.thema = e.thema; p.klasse = e.klasse; p.fach = fach || ""; if (k) p.kl = k.id;
    p.titel = ""; L().P.push(p); e.stunden.push(p.id); return p;
  }

  /* ---------- Übersicht der Einheit als PDF (A4 hoch) ---------- */
  function uebersichtDrucken(e) {
    const { esc, LIT, C, themaVon, FACHNAME, absaetze, datumDe } = L();
    const G = LIT.gus, t = themaVon(e), fach = t?.fach || e.fach;
    const kasten = (titel, inhalt) => inhalt ? `<section class="pl-u-k"><h2>${esc(titel)}</h2>${inhalt}</section>` : "";
    const stunden = e.stunden.map(L().fuer).filter(Boolean);
    const inhalt = f => {
      switch (f.art) {
        case "anlass": return (e.anlass.length ? `<ul>${e.anlass.map(a => `<li>${esc(a)}</li>`).join("")}</ul>` : "") + (e.felder.anlass ? absaetze(e.felder.anlass) : "");
        case "klafki": { const z = G.klafki.fragen.filter(q => e.klafki[q.id]?.text); return z.length ? `<dl class="pl-u-dl">${z.map(q => `<dt>${esc(q.name)}</dt><dd>${esc(e.klafki[q.id].text)}</dd>`).join("")}</dl>` : ""; }
        case "kompetenzen": return (e.kompetenzen.length ? `<ul class="pl-u-bezug">${e.kompetenzen.map(id => C.Z.knoten[id]).filter(Boolean).map(r => `<li><i>PR</i> ${esc(r.k.titel)}</li>`).join("")}</ul>` : "") + (e.felder.kompetenzen ? absaetze(e.felder.kompetenzen) : "");
        case "liste": { const l = (e.listen?.[f.id] || []).filter(Boolean); return l.length ? `<ul>${l.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : ""; }
        case "zielebenen": { const z = (window.ZielWerkstatt.LZ?.zielebenen?.liste || []).filter(x => e.zielebenen?.[x.id]); return z.length ? `<dl class="pl-u-dl">${z.map(x => `<dt>${esc(x.name)}</dt><dd>${esc(e.zielebenen[x.id])}</dd>`).join("")}</dl>` : ""; }
        case "stunden": return (stunden.length ? `<table class="pl-d-verlauf pl-u-st"><thead><tr><th>Nr.</th><th>Datum</th><th>Stunde</th><th>Lernziele</th></tr></thead><tbody>${stunden.map((p, i) => { const tt = themaVon(p); return `<tr><td>${i + 1}</td><td>${esc(datumDe(p.datum))}</td><td><b>${esc(p.titel || tt?.titel || "")}</b></td><td>${p.ziele.filter(Boolean).map(esc).join("<br>")}</td></tr>`; }).join("")}</tbody></table>` : "") + (e.felder.artikulation ? absaetze(e.felder.artikulation) : "");
        case "module": return e.module.length ? `<p>${LIT.kahlert.module.filter(m => e.module.includes(m.id)).map(m => esc(m.id + " · " + m.name)).join(" · ")}</p>` : "";
        default: return e.felder[f.id] ? absaetze(e.felder[f.id]) : "";
      }
    };
    L().druckeHtml(`<div class="pl-u" style="--f:var(--${fach})">
      <header class="pl-u-kopf"><div class="pl-u-ober">${esc(["Unterrichtseinheit", FACHNAME[fach] || "", e.klasse ? (window.PlanKlassen?.anzeige(e, true) || "Klasse " + e.klasse) : "", e.zeitraum].filter(Boolean).join(" · "))}</div>
        <h1>${esc(e.titel || t?.titel || "Unterrichtseinheit")}</h1>
        <div class="pl-u-meta">${esc([t && e.titel ? t.titel : "", stunden.length ? stunden.length + (stunden.length === 1 ? " Stunde" : " Stunden") : ""].filter(Boolean).join(" · "))}</div></header>
      ${G.phasen.map(ph => { const teile = ph.felder.map(f => kasten(f.name, inhalt(f))).join(""); return teile ? `<div class="pl-u-phase"><div class="pl-u-ph">${ph.nr} · ${esc(ph.name)}</div>${teile}</div>` : ""; }).join("")}
      <footer class="pl-u-fuss">Planung nach dem Prozessmodell Generativer Unterrichtsplanung Sachunterricht (Tänzer u. a., 2020)</footer>
    </div>`, true);
  }

  window.PlanungEinheit = { neu, editor };
})();
