/* Beispielstunden: zu jedem Thema fertig geplante Stunden (daten/beispielstunden/<fach>/<id>.json, weitere <id>-2.json usw., Verzeichnis daten/beispielstunden.json).
   Kennung einer Stunde = Pfad ohne Endung („mathe/geld“, „mathe/geld-2“); b.thema ist immer das Thema.
   Fundorte: Themenseite (Reiter „Unterricht“), Stundenplanung (Knopf „Beispielstunden“, Fenster „Neue Stunde“, leere Stunde mit Thema), Suche.
   Übernehmen legt immer eine eigene Kopie an: neue Kennungen, die Arbeitsblätter landen unter „Meine Blätter“ in einem Ordner mit dem Namen der Stunde.
   Quellen stehen in den Texten als [[kennung Seiten]] und werden beim Übernehmen zu Kurzbelegen in der gewählten Zitierweise;
   p.belege merkt sich, welcher Kurzbeleg zu welcher Quelle gehört (Literaturverzeichnis im Entwurf, js/planung-entwurf.js).
   Aufbau, Regeln und Prüfung: plan/BEISPIELSTUNDEN_PLAN.md, tools/beispielstunden/ */
(() => {
  const L = () => window.PL;
  const lade = u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); });
  let IDX = null;
  const verzeichnis = () => IDX ||= lade("daten/beispielstunden.json").catch(() => { IDX = null; return []; });
  const HOL = new Map();
  const holen = id => { if (!HOL.has(id)) HOL.set(id, lade(`daten/beispielstunden/${id}.json`).then(b => ({ ...b, id })).catch(e => { HOL.delete(id); throw e; })); return HOL.get(id); };
  const eintraege = async thema => (await verzeichnis()).filter(x => x.thema === thema).sort((a, b) => a.klasse - b.klasse);
  const ladeSkript = src => new Promise((ok, f) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = f; document.head.append(s); });
  const FARBEN = { einstieg: "#e0a400", erarbeitung: "#2d6cdf", sicherung: "#23935a", uebung: "#7a55c7", reflexion: "#c2567a", bewegung: "#d9772b", sonst: "#8a93a0" };

  /* ---------- Quellen ---------- */
  const MARKE = /[ \t]*((?:\[\[[^\]]+\]\][ \t]*)+)/g;
  function belegText(Q, liste) {
    const l = liste.map(([id, s]) => Q.buch(id, s)).filter(Boolean).map(x => x.replace(/^\(|\)$/g, ""));
    return l.length ? `(${[...new Set(l)].join("; ")})` : "";
  }
  const paare = s => [...s.matchAll(/\[\[([\w-]+)(?:\s+([^\]]+))?\]\]/g)].map(m => [m[1], m[2] ? m[2].trim() : ""]);
  /* Marken im Text durch Kurzbelege ersetzen; belege sammelt { t, q } */
  function aufloesen(text, Q, belege) {
    return String(text || "").replace(MARKE, (m, gruppe, pos, ganz) => {
      const q = paare(gruppe), t = belegText(Q, q); if (!t) return "";
      if (!belege.some(b => b.t === t)) belege.push({ t, q });
      return " " + t + (/^[\p{L}\d(„]/u.test(ganz.slice(pos + m.length)) ? " " : "");
    }).trim();
  }

  /* ---------- Übernehmen ---------- */
  async function blaetterAnlegen(b, titel) {
    const map = new Map(); if (!b.blaetter?.length) return map;
    await ABSpeicher.init(); const vorher = ABSpeicher.aktuell()?.id;
    for (const x of b.blaetter) {
      const inhalt = JSON.stringify([x.s, x.bs]);
      const da = ABSpeicher.liste().find(d => d.bsp === b.id + "|" + x.id && d.bspInhalt === inhalt && JSON.stringify([ohneOrdner(d.s), ohneId(d.bs)]) === JSON.stringify([{ ...ABSpeicher.leer().s, ...x.s }, x.bs]));
      if (da) { map.set(x.id, da); continue; }
      const d = ABSpeicher.leer(x.name);
      Object.assign(d.s, structuredClone(x.s || {}), { ordner: titel });
      d.bs = structuredClone(x.bs).map(y => ({ ...y, id: L().uid() })); d.bsp = b.id + "|" + x.id; d.bspInhalt = inhalt;
      map.set(x.id, await ABSpeicher.neu(d));
    }
    if (vorher) ABSpeicher.setze(vorher);
    return map;
  }
  const ohneOrdner = s => { const { ordner, ...r } = s; return r; }, ohneId = bs => (bs || []).map(({ id, ...r }) => r);

  /* Inhalt der Planung aus einer Beispielstunde; blatt: Kennung im Beispiel → { id, name } */
  async function inhalt(b, blatt = new Map()) {
    const { uid, C } = L(); await window.LernVoraussetzungen.laden();
    if (!window.APA) await ladeSkript("js/apa.js");
    const Q = window.PlanungEntwurf.quellen(C), belege = [], t = s => aufloesen(s, Q, belege), pl = b.plan;
    const zieleMeta = (pl.zieleMeta || []).map(m => ({ ...structuredClone(m), id: uid() })), tz = l => (l || []).map(n => zieleMeta[n - 1]?.id).filter(Boolean);
    const karten = new Map((pl.karten || []).map(k => [k.id, uid()]));
    const p = {
      titel: b.titel, thema: b.thema, fach: b.thema.split("/")[0], klasse: String(b.klasse), dauer: b.dauer, funktion: b.funktion || "",
      grobziel: pl.grobziel, grobMeta: structuredClone(pl.grobMeta || {}), kinderziel: pl.kinderziel || "", ziele: [...pl.ziele], zieleMeta,
      phasen: pl.phasen.map(x => ({ ...window.PlanungVerlauf.neuePhase(x.phase, x.min), lehrer: t(x.lehrer), kinder: t(x.kinder), soz: [...(x.soz || [])], ort: x.ort || "", methoden: [...(x.methoden || [])],
        medien: (x.medien || []).map(m => m.typ === "karten" ? { typ: "karten", ref: karten.get(m.ref) || "", name: (pl.karten || []).find(y => y.id === m.ref)?.name || m.name } : m.typ === "blatt" ? { typ: "blatt", ref: blatt.get(m.ref)?.id || "", name: b.blaetter.find(y => y.id === m.ref)?.name || m.name } : { typ: m.typ, ref: m.ref || "", name: m.name }),
        kommentar: t(x.kommentar), kommentarAp: t(x.kommentarAp), tz: tz(x.tz), auftrag: [...(x.auftrag || [])], ...(x.teile?.length ? { teile: x.teile.map(y => ({ n: y.n, t: t(y.t) })) } : {}) })),
      vorlage: "beispiel", material: pl.material || "", notizen: t(pl.notizen), sachanalyse: t(pl.sachanalyse), lernvoraussetzungen: t(pl.lernvoraussetzungen), bsp: b.id || b.thema,
    };
    if (pl.grobziel2) { p.grobziel2 = pl.grobziel2; p.grobMeta2 = structuredClone(pl.grobMeta2 || {}); }
    if (pl.vorher?.length) p.vorher = pl.vorher.map(x => ({ id: uid(), t: t(x.t), tage: +x.tage || 0 }));
    if (pl.karten?.length) p.karten = pl.karten.map(k => ({ ...structuredClone(k), id: karten.get(k.id) }));
    if (pl.phasen.some(x => x.kommentar || x.kommentarAp)) p.spalten = { kommentar: true };
    if (pl.amk?.length) p.amk = [...pl.amk];
    if (pl.bezugAus?.length) p.bezugAus = [...pl.bezugAus];
    const v = pl.lv || {};
    p.lv = { lg: "", ag: {}, vst: {}, er: [...(v.er || [])], erT: t(v.erT), heute: "", ich: "", blick: {}, rast: {},
      vw: (v.vw || []).map(x => ({ id: uid(), t: x.t, s: "", tz: tz(x.tz), ...(x.kb && x.kb !== "sach" ? { kb: x.kb } : {}) })),
      kons: (v.kons || []).map(x => ({ id: uid(), t: x.t, art: x.art || "diff", von: "" })) };
    (v.vst || []).forEach(x => { p.lv.vst["e:" + uid()] = { t: x.t, s: "erwartet", b: x.b ? { id: x.b[0], seite: x.b[1] || "" } : null }; });
    if (belege.length) p.belege = belege;
    return p;
  }
  /* Noch nichts eingetragen? Dann darf die Beispielstunde direkt in diese Stunde */
  const leer = p => !p.titel && !p.grobziel && !(p.ziele || []).some(Boolean) && !p.sachanalyse && !p.notizen && !p.material && !p.phasen.some(x => x.lehrer || x.kinder || x.medien?.length || x.methoden?.length);

  /* Platz im Stundenplan, für den gerade eine Beispielstunde gesucht wird: { k, slot } */
  let ZIEL = null;
  /* in: leere Stunde füllen; sonst neue Stunde (im gemerkten Platz oder ohne Termin) */
  async function uebernehmen(id, o = {}) {
    const b = await holen(id), map = await blaetterAnlegen(b, b.titel), neu = await inhalt(b, map), { P, speichern } = L();
    let p = o.in;
    if (p) { const { klasse, ...rest } = neu; Object.assign(p, rest); if (!p.klasse) p.klasse = klasse; delete p.sachTeile; p.geaendert = Date.now(); }
    else {
      p = Object.assign(L().neu(), neu); const z = o.ziel || ZIEL, k = z?.k || null;
      if (z?.slot) Object.assign(p, { datum: z.slot.datum, std: z.slot.nr, beginn: z.slot.von || p.beginn }); else p.datum = "";
      if (k) { p.kl = k.id; p.klasse = k.stufe || p.klasse; }
      P.push(p); ZIEL = null;
    }
    window.PlanungVerlauf.migrieren(p); speichern(); window.Portal?.zaehler?.();
    return p;
  }

  /* Datenschutz beim Export: Vornamen werden dort zu Anfangsbuchstaben. In unveränderten Sätzen einer Beispielstunde stehen aber
     nur erfundene oder geschichtliche Namen („Pauls Entwurf“, „Carl Benz“) – die bleiben. Schon ein geändertes Wort hebt das auf. */
  const TEXTE = new Map(), glatt = s => String(s ?? "").replace(/\s+/g, " ").replace(/ ([.,;:!?])/g, "$1").trim();
  async function merken(thema) {
    if (!thema || TEXTE.has(thema)) return;
    const b = await holen(thema).catch(() => null); if (!b) return;
    const l = [b.titel, ...(b.blaetter || []).map(x => x.name)], geh = x => { if (typeof x === "string") l.push(...x.replace(/\[\[[^\]]*\]\]/g, "").replace(/\*\*/g, "").split("\n")); else if (x && typeof x === "object") Object.values(x).forEach(geh); };
    geh(b.plan); TEXTE.set(thema, l.map(glatt).filter(Boolean).join("\n"));
  }
  function original(text) {
    if (!TEXTE.size) return false;
    let s = String(text ?? ""); for (const p of L()?.P || []) for (const b of p.belege || []) s = s.split(b.t).join("");
    s = glatt(s.replace(/\*\*/g, "").replace(/^\s*[–•-]\s+/, "")); return s.length > 9 && s.includes(" ") && [...TEXTE.values()].some(t => t.includes(s));
  }

  /* ---------- Darstellung ---------- */
  const zeitband = ph => { const g = ph.reduce((a, x) => a + x[1], 0) || 1; return `<span class="pb-band" aria-hidden="true">${ph.map(([n, m], i) => { const a = artVon(n); return `<i style="flex:${m / g};background:${FARBEN[a !== "sonst" ? a : i ? "erarbeitung" : "einstieg"]}"></i>`; }).join("")}</span>`; };
  const artVon = n => window.PlanungVerlauf?.art(n) || (/einstieg|hinführ|ziel|motiv|vorphase|aktivier/i.test(n) ? "einstieg" : /reflexion|abschluss|ausblick/i.test(n) ? "reflexion" : /sicher|präsent|auswert/i.test(n) ? "sicherung" : /übung|transfer|anwend/i.test(n) ? "uebung" : /pause|beweg/i.test(n) ? "bewegung" : "erarbeitung");
  const escH = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const adresse = id => `#/gestalten/planung/beispiele/${id}`;
  const FACHNAME = { mathe: "Mathematik", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken" };
  const karte = (x, thematitel) => `<a class="pb-karte" href="${adresse(x.id)}" style="--f:var(--${x.thema.split("/")[0]})">
      <small>${escH(thematitel || "")}</small><b>${escH(x.titel)}</b><span class="pb-kurz">${escH(x.kurz)}</span>${zeitband(x.phasen)}
      <span class="pb-fuss"><i>Klasse ${escH(x.klasse)}</i><i>${x.dauer} Min.</i>${x.blaetter ? `<i>${x.blaetter} ${x.blaetter === 1 ? "Arbeitsblatt" : "Arbeitsblätter"}</i>` : ""}</span></a>`;

  /* Themenseite: Karte im Reiter „Unterricht“ (ohne die Planung zu laden) */
  async function themenKarte(box, thema) {
    const l = await eintraege(thema); if (!box.isConnected) return; if (!l.length) { box.closest(".abschnitt")?.remove(); return; }
    box.innerHTML = `<div class="pb-raster">${l.map(x => karte(x, "Klasse " + x.klasse)).join("")}</div>`;
  }

  /* Alle Beispielstunden: Suche, Fach, Klasse, Dauer */
  const F = { q: "", fach: "", klasse: "", dauer: "" };
  async function galerie(el) {
    const { esc, IC, C, $, FACHNAME: FN } = L(), alle = await verzeichnis(), titel = new Map(C.Z.index.map(t => [t.fach + "/" + t.id, t]));
    if (ZIEL?.fach) F.fach = ZIEL.fach;
    const reihe = new Map(C.Z.index.map((t, i) => [t.fach + "/" + t.id, i])), sicht = alle.filter(x => titel.has(x.thema)).sort((a, b) => reihe.get(a.thema) - reihe.get(b.thema) || a.klasse - b.klasse);
    const seg = (k, l) => `<div class="pl-seg pb-seg" data-k="${k}">${l.map(([v, n]) => `<button data-v="${v}" class="${F[k] === v ? "an" : ""}">${n}</button>`).join("")}</div>`;
    el.innerHTML = `<div class="seite pb">
      <div class="pl-ue-kopf"><a class="pl-knopf pl-ue-woche" href="#/gestalten/planung">${IC.links}Meine Woche</a><h1 class="pb-h">Beispielstunden</h1></div>
      ${ZIEL?.slot ? `<div class="pb-ziel">${IC.kal}<span>Für ${esc(L().datumDe(ZIEL.slot.datum))}, ${ZIEL.slot.nr}. Stunde${ZIEL.k ? " · " + esc(ZIEL.k.name) : ""}</span><button data-zielweg aria-label="Ohne festen Platz">${IC.weg}</button></div>` : ""}
      <div class="pb-filter"><label class="pb-such">${IC.such}<input type="search" placeholder="Thema oder Stunde suchen …" value="${esc(F.q)}" aria-label="Beispielstunden durchsuchen"></label>
        ${seg("fach", [["", "Alle"], ...Object.keys(FN).filter(f => sicht.some(x => x.thema.startsWith(f + "/"))).map(f => [f, FN[f]])])}
        ${seg("klasse", [["", "Alle Klassen"], ...[1, 2, 3, 4].map(k => [String(k), String(k)])])}
        ${seg("dauer", [["", "Alle"], ["45", "45 Min."], ["90", "90 Min."]])}</div>
      <div class="pb-liste"></div></div>`;
    const zeichne = () => {
      const q = F.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const l = sicht.filter(x => (!F.fach || x.thema.startsWith(F.fach + "/")) && (!F.klasse || String(x.klasse) === F.klasse) && (!F.dauer || String(x.dauer) === F.dauer)
        && q.every(w => (x.titel + " " + x.kurz + " " + titel.get(x.thema).titel).toLowerCase().includes(w)));
      $(".pb-liste", el).innerHTML = l.length ? Object.keys(FN).map(f => { const m = l.filter(x => x.thema.startsWith(f + "/")); return m.length ? `<h3 class="pl-ue-h">${FN[f]}<small>${m.length}</small></h3><div class="pb-raster">${m.map(x => karte(x, titel.get(x.thema).titel)).join("")}</div>` : ""; }).join("") : `<div class="pl-hinweis">Keine Beispielstunde gefunden</div>`;
    };
    zeichne();
    $(".pb-such input", el).oninput = e => { F.q = e.target.value; zeichne(); };
    $(".pb", el).addEventListener("click", e => {
      if (e.target.closest("[data-zielweg]")) { ZIEL = null; galerie(el); return; }
      const b = e.target.closest(".pb-seg [data-v]"); if (!b) return; const s = b.closest(".pb-seg"); F[s.dataset.k] = b.dataset.v; [...s.children].forEach(x => x.classList.toggle("an", x === b)); zeichne();
    });
  }

  const AUFTRAG = ["Zeit?", "Wie?", "Mit wem?", "Welche Hilfe?", "Fertig, wenn …", "Ergebniskontrolle?", "Was?"]; // Reihenfolge wie phase.auftrag (js/planung-verlauf.js)
  /* Eine Beispielstunde ansehen: Ziele, Verlauf, Arbeitsblätter, Sachanalyse … und übernehmen */
  async function ansicht(el, id) {
    const { esc, IC, C, $, $$, FACHNAME: FN, absaetze, verlaufTabelle, bezuege } = L();
    let b; try { b = await holen(id); await window.ZielWerkstatt.laden(); } catch { el.innerHTML = `<div class="seite leer">Diese Beispielstunde gibt es nicht.</div>`; return; }
    const p = Object.assign(L().neu(), await inhalt(b)), t = L().themaVon(p), bz = bezuege(t).filter(x => L().bezugGilt(p, x.id)), ZW = window.ZielWerkstatt, thema = b.thema, andere = (await eintraege(thema)).filter(x => x.id !== id);
    const kz = m => { const k = ZW.kuerzel(m); return k ? ` <small>${esc(k)}</small>` : ""; };
    const diff = m => m?.diff?.an ? `<ul class="pb-diff">${m.diff.basis ? `<li><b>Basis</b> ${esc(m.diff.basis)}</li>` : ""}${m.diff.erw ? `<li><b>Erweitert</b> ${esc(m.diff.erw)}</li>` : ""}</ul>` : "";
    const kasten = (n, h, k = "") => h ? `<section class="pl-box pb-k ${k}"><h3>${n}</h3>${h}</section>` : "";
    const lv = [p.lv.vw.length ? `<p class="pb-lv">Das brauchen die Kinder</p><ul>${p.lv.vw.map(x => `<li>${esc(x.t)}</li>`).join("")}</ul>` : "", Object.values(p.lv.vst).length ? `<p class="pb-lv">Damit ist zu rechnen</p><ul>${Object.values(p.lv.vst).map(x => `<li>${esc(x.t)}</li>`).join("")}</ul>` : "",
      p.lv.kons.length ? `<p class="pb-lv">Folgen für die Planung</p><ul>${p.lv.kons.map(x => `<li>${esc(x.t)}</li>`).join("")}</ul>` : "", p.lernvoraussetzungen ? absaetze(p.lernvoraussetzungen) : ""].join("");
    el.innerHTML = `<div class="seite pb pb-an" style="--f:var(--${thema.split("/")[0]})">
      <div class="pl-ue-kopf"><a class="pl-knopf pl-ue-woche" href="#/gestalten/planung/beispiele">${IC.links}Beispielstunden</a><span style="flex:1"></span><button class="pl-knopf haupt" data-nimm>${IC.plus}In meine Planung</button></div>
      <header class="pb-kopf"><a href="#/thema/${thema}">${esc(FN[t?.fach] || "")} · ${esc(t?.titel || "")}</a><h1>${esc(b.titel)}</h1><p>${esc(b.kurz)}</p>
        <div class="pb-fuss"><i>Klasse ${esc(b.klasse)}</i><i>${b.dauer} Min.</i>${b.funktion ? `<i>${esc(b.funktion)}</i>` : ""}</div>
        <div class="pb-anderen">${andere.map(x => `<a class="pb-andere" href="${adresse(x.id)}"><small>Andere Stunde zum Thema · Klasse ${esc(x.klasse)}</small>${esc(x.titel)}</a>`).join("")}</div></header>
      <div class="pb-zwei">${kasten("Lernziele", `<p class="pb-hz">${esc(p.grobziel)}</p>${p.grobziel2 ? `<p class="pb-hz">${esc(p.grobziel2)}</p>` : ""}${p.kinderziel ? `<p class="pb-kz"><small>Für die Kinder</small>${esc(p.kinderziel)}</p>` : ""}<ol class="pb-tz">${p.ziele.map((z, i) => `<li>${esc(z)}${kz(p.zieleMeta[i])}${diff(p.zieleMeta[i])}</li>`).join("")}</ol>`)}
        ${kasten("Lernvoraussetzungen", lv)}</div>
      ${kasten("Verlauf", `<div class="pb-tab">${verlaufTabelle(p)}</div>`)}
      ${p.vorher?.length || p.karten?.length ? `<div class="pb-zwei">${kasten("Vorher erledigen", PlanKarten.vorherListe(p))}${kasten("Karten und Texte", p.karten?.length ? `<div class="pk-kacheln">${p.karten.map(PlanKarten.kachel).join("")}</div>` : "")}</div>` : ""}
      ${p.phasen.some(x => x.auftrag?.some(Boolean)) ? kasten("Arbeitsaufträge", `<div class="pb-auf">${p.phasen.filter(x => x.auftrag?.some(Boolean)).map(x => `<div><b>${esc(x.phase)}</b><dl>${[6, 0, 1, 2, 3, 4, 5].filter(i => x.auftrag[i]).map(i => `<dt>${AUFTRAG[i]}</dt><dd>${esc(x.auftrag[i])}</dd>`).join("")}</dl></div>`).join("")}</div>`) : ""}
      ${b.blaetter?.length ? kasten("Arbeitsblätter", `<div class="pb-blaetter">${b.blaetter.map((x, i) => `<button class="pb-blatt" data-bl="${i}"><span class="pb-seite"></span><b>${esc(x.name)}</b></button>`).join("")}</div>`) : ""}
      <div class="pb-zwei">${kasten("Sachanalyse", p.sachanalyse ? absaetze(p.sachanalyse) : "")}<div>${kasten("Didaktische Überlegungen und Differenzierung", p.notizen ? absaetze(p.notizen) : "")}
        ${kasten("Weiteres Material", p.material ? absaetze(p.material) : "")}${kasten("Lehrplanbezug", bz.length ? `<ul>${bz.map(x => `<li><a href="${x.href}">${esc(x.kurz)} ${esc(x.titel)}</a></li>`).join("")}</ul>` : "")}</div></div></div>`;
    $("[data-nimm]", el).onclick = async e => {
      const k = e.currentTarget; k.disabled = true;
      try { const q = await uebernehmen(id); location.hash = "#/gestalten/planung/" + q.id; window.PlanKlassen?.hinweis(b.blaetter?.length ? "Übernommen, die Blätter liegen unter „Meine Blätter“" : "Übernommen"); } catch (err) { console.error(err); k.disabled = false; window.PlanKlassen?.hinweis("Das Übernehmen hat nicht geklappt"); }
    };
    el.querySelector(".pb-an").addEventListener("click", e => { const k = e.target.closest("[data-karten]"); if (k) PlanKarten.oeffnen(p.karten.find(x => x.id === k.dataset.karten)); });
    if (!b.blaetter?.length) return;
    const docs = (async () => { await window.Portal.blattKern(); const l = b.blaetter.map(x => blattDoc(x)); for (const d of l) try { await AB.sprachenBereit?.(d); } catch { } return l; })();
    const bearbeiten = async x => { const m = await blaetterAnlegen({ ...b, blaetter: [x] }, b.titel); location.hash = "#/arbeitsblatt/" + m.get(x.id).id; };
    /* gleich bedienbar: Wer tippt, bevor die Vorschau steht, bekommt das Blatt, sobald es geladen ist */
    $$(".pb-blatt", el).forEach((k, i) => { k.onclick = async () => { try { const l = await docs; if (k.isConnected) gross(l[i], b.blaetter[i].name, () => bearbeiten(b.blaetter[i])); } catch { window.PlanKlassen?.hinweis("Das Blatt konnte nicht geladen werden"); } }; });
    try { const l = await docs; $$(".pb-blatt", el).forEach((k, i) => { k.querySelector(".pb-seite").innerHTML = seiten(l[i], "pb" + i)[0] || ""; }); } catch (e) { console.error(e); }
  }
  const blattDoc = x => { const d = ABSpeicher.leer(x.name); Object.assign(d.s, structuredClone(x.s || {})); d.bs = structuredClone(x.bs).map((y, i) => ({ ...y, id: "b" + i })); return d; };
  function seiten(d, id, loes = false) { try { const Lx = AB.layout(d, { loes }); return Lx.seiten.map((s, i) => AB.seiteSvg(Lx, s, d, { id: id + "s" + i })); } catch (e) { console.error(e); return []; } }
  function gross(d, name, bearbeiten) {
    const { esc, IC } = L(), h = document.createElement("div"); h.className = "pb-gross";
    h.innerHTML = `<div class="pb-gross-k"><b>${esc(name)}</b><div class="pl-seg"><button data-l="0" class="an">Blatt</button><button data-l="1">Lösung</button></div><button class="pl-knopf haupt" data-bearbeiten>Bearbeiten</button><button class="pl-rund" data-zu aria-label="Schließen">${IC.weg}</button></div><div class="pb-gross-s"></div>`;
    const zeig = l => { h.querySelector(".pb-gross-s").innerHTML = seiten(d, "pg" + l, !!l).map(s => `<div class="pb-seite">${s}</div>`).join(""); };
    const zu = () => { h.remove(); removeEventListener("keydown", taste, true); }, taste = e => { if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); zu(); } };
    h.onclick = e => { const bb = e.target.closest("[data-bearbeiten]"); if (bb) { bb.disabled = true; bearbeiten().then(zu, err => { console.error(err); bb.disabled = false; window.PlanKlassen?.hinweis("Das Blatt ließ sich nicht öffnen"); }); return; }
      const l = e.target.closest("[data-l]"); if (l) { h.querySelectorAll("[data-l]").forEach(x => x.classList.toggle("an", x === l)); zeig(+l.dataset.l); } else if (e.target === h || e.target.closest("[data-zu]")) zu(); };
    addEventListener("keydown", taste, true); document.body.append(h); zeig(0);
  }

  window.Beispielstunden = { merken, original, verzeichnis, holen, eintraege, uebernehmen, inhalt, leer, galerie, ansicht, themenKarte, adresse, aufloesen, belegText, paare,
    ziel: z => { ZIEL = z; }, zeige: (el, id) => id ? ansicht(el, id) : galerie(el) };
})();
