/* Jahresplanung (Unterricht gestalten → Jahresplan): Schuljahr als Wochenraster mit Ferien und Feiertagen des gewählten
   Bundeslands (daten/kalender.json, aus OpenHolidays). Themen je Fach als durchgehende Balken (ziehen = verschieben,
   unten ziehen = Dauer), Ablage mit noch nicht eingeplanten Themen und Lehrplan-Lücken, Lehrplan-Fortschritt im Spaltenkopf,
   Stunden je Thema aus dem Stundenplan der Klasse (js/planung-woche.js), Balken = Einheit mit ihren Stunden.
   Ein Plan je Klasse und Schuljahr. Gespeichert im Browser (localStorage „gsp.jahresplaene“). */
(() => {
  const LS = "gsp.jahresplaene";
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
  const IC = { idee: ic("M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"), plus: ic("M12 5v14M5 12h14"), weg: ic("M6 6l12 12M18 6L6 18"), druck: ic("M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z"),
    such: ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'), auf: ic("M7 17L17 7M9 7h8v8"), minus: ic("M5 12h14"), links: ic("M15 6l-6 6 6 6"),
    griff: ic('<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>'),
    haken: ic("M5 12.5l4.5 4.5L19 7"), einheit: ic('<path d="M12 3l9 4.5-9 4.5-9-4.5z"/><path d="M3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"/>'),
    hoch: ic("M6 15l6-6 6 6"), runter: ic("M6 9l6 6 6-6"), buch: ic("M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5") };
  const FACH_KURZ = { mathe: "Mathematik", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken" };
  const PORTAL_LAND = { HE: "he", TH: "th", ST: "lsa" };
  const WH = 40, BH = 30; // Zeilenhöhe Woche, Ferienband
  const tag = 864e5;
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const datum = s => new Date(s + "T12:00");
  const kurz = s => { const d = datum(s); return `${d.getDate()}.${d.getMonth() + 1}.`; };
  const montag = d => { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
  const kw = d => { const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const n = x.getUTCDay() || 7; x.setUTCDate(x.getUTCDate() + 4 - n); const j = new Date(Date.UTC(x.getUTCFullYear(), 0, 1)); return Math.ceil(((x - j) / tag + 1) / 7); };
  const WT = ["Mo", "Di", "Mi", "Do", "Fr"];
  const PK = () => window.PlanKlassen, PL = () => window.PL;

  let S; try { S = { einst: {}, plaene: {}, ...JSON.parse(localStorage.getItem(LS)) }; } catch { S = { einst: {}, plaene: {} }; }
  let st = 0; const speichern = () => { clearTimeout(st); st = setTimeout(() => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch { } }, 250); };
  addEventListener("pagehide", () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch { } });
  let C, K = null, el, gescrollt = false;

  function schuljahrJetzt() { const d = new Date(); return d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; }
  function einst() {
    const e = S.einst;
    if (!e.land) e.land = { he: "HE", th: "TH", lsa: "ST" }[C?.Z?.land] || "TH";
    if (!e.jahr) e.jahr = schuljahrJetzt();
    return e;
  }
  /* Plan einer Klasse (Land, Schuljahr). Ältere Pläne (je Klassenstufe, Parallelklassen mit „~“) werden einmalig zugeordnet:
     gleicher Name oder – bei nur einer Klasse dieser Stufe – der erste Plan der Stufe. */
  function planKey(e, k, jahr = e.jahr) {
    const pre = `${e.land}-${jahr}-`;
    let key = Object.keys(S.plaene).find(x => x.startsWith(pre) && S.plaene[x].kl === k.id);
    if (key) return key;
    if (k.stufe) {
      const b = pre + k.stufe, kand = Object.keys(S.plaene).filter(x => (x === b || x.startsWith(b + "~")) && !S.plaene[x].kl).sort((a, c) => (S.plaene[a].t || 0) - (S.plaene[c].t || 0));
      key = kand.find(x => (S.plaene[x].name || "").trim().toLowerCase() === k.name.trim().toLowerCase())
        || (PK().liste().filter(x => x.stufe === k.stufe).length <= 1 ? kand[0] : null);
    }
    if (key) { S.plaene[key].kl = k.id; speichern(); return key; }
    return pre + (k.stufe || "0") + "~" + k.id;
  }
  const planVon = (e, k, jahr) => { const key = planKey(e, k, jahr); return (S.plaene[key] ||= { name: k.name, t: Date.now(), eintraege: [], termine: {}, kl: k.id }); };
  const stufe = k => k?.stufe || "3";
  /* alle Stufen der Klasse (Jahrgangsmischung 1–3 → [1, 2, 3]) */
  const stufen = k => window.PlanKlassen?.stufenVon(stufe(k)) || [+stufe(k)];
  const fuerStufe = (t, k) => { const l = stufen(k); return !!t.klassen?.some(x => l.includes(+x)); };
  function faecher(e) { return ["mathe", "deutsch", "sachunterricht", ...(e.land === "TH" ? ["schulgarten", "werken"] : [])]; }
  const themen = () => new Map(C.Z.index.map(t => [t.fach + "/" + t.id, t]));
  const titelVon = (x, th = themen()) => th.get(x.thema)?.titel || x.text || "?";

  /* ---------- Kalender ---------- */
  function schuljahr(e, jahr = e.jahr) {
    const L = K.laender[e.land]; const fer = L?.ferien || [];
    const sommer = j => fer.find(f => /Sommerferien/.test(f[2]) && f[0].startsWith(String(j)));
    const s1 = sommer(jahr), s2 = sommer(jahr + 1);
    let start = s1 ? new Date(datum(s1[1]).getTime() + tag) : new Date(jahr, 7, 1, 12);
    while (start.getDay() === 0 || start.getDay() === 6) start = new Date(start.getTime() + tag);
    let ende = s2 ? new Date(datum(s2[0]).getTime() - tag) : new Date(jahr + 1, 6, 31, 12);
    while (ende.getDay() === 0 || ende.getDay() === 6) ende = new Date(ende.getTime() - tag);
    const feier = K.feiertage.filter(f => !f[2].length || f[2].includes(e.land));
    const wochen = [];
    for (let m = montag(start); m <= ende; m = new Date(m.getTime() + 7 * tag)) {
      const tage = WT.map((n, i) => {
        const d = new Date(m.getTime() + i * tag), s = iso(d);
        const ferien = fer.find(f => s >= f[0] && s <= f[1]);
        const feiertag = feier.find(f => f[0] === s);
        const ausserhalb = d < start || d > ende;
        return { s, n, ferien: ferien?.[2], feiertag: feiertag ? feiertag[1] + (feiertag[3] ? " (regional)" : "") : "", frei: !!(ferien || feiertag || ausserhalb) };
      });
      wochen.push({ mo: iso(m), kw: kw(m), tage, schultage: tage.filter(t => !t.frei).length });
    }
    /* Zeilen: Schulwochen und zusammengefasste Ferienbänder, mit y-Lage */
    const zeilen = [], fer2 = fer;
    const erste = wochen.findIndex(w => w.schultage > 0), letzte = wochen.length - 1 - [...wochen].reverse().findIndex(w => w.schultage > 0);
    let y = 0;
    for (const w of wochen.slice(erste, letzte + 1)) {
      if (w.schultage === 0) {
        const name = w.tage.find(t => t.ferien)?.ferien || w.tage.find(t => t.feiertag)?.feiertag || "schulfrei";
        const vor = zeilen[zeilen.length - 1];
        if (vor?.band && vor.name === name) { vor.bis = w; continue; }
        const f = fer2.find(x => x[2] === name && x[0] <= w.tage[4].s && x[1] >= w.mo);
        zeilen.push({ band: true, name, von: w, bis: w, zeit: f ? [f[0], f[1]] : null, y, h: BH }); y += BH;
      } else { zeilen.push({ w, y, h: WH }); y += WH; }
    }
    const schul = zeilen.filter(z => !z.band);
    return { start, ende, wochen, zeilen, schul, hoehe: y, quelle: K.quelle, stand: K.stand };
  }
  /* Index der Schulwoche, in der (oder nach der) ein Montag liegt */
  const wochenIndex = (sj, mo) => { const i = sj.schul.findIndex(z => z.w.mo >= mo); return i < 0 ? sj.schul.length - 1 : i; };
  const bereich = (sj, x) => { const a = wochenIndex(sj, x.woche), b = Math.min(sj.schul.length - 1, a + Math.max(1, x.wochen) - 1); return [a, b]; };

  /* Stunden eines Eintrags: Fachstunden im Stundenplan und geplante Stunden (Thema oder Einheit) im Zeitraum */
  function stundenInfo(k, x, sj) {
    const [a, b] = bereich(sj, x), von = sj.schul[a].w.mo, bis = sj.schul[b].w.tage[4].s;
    const plaetze = PK().fachStunden(k, x.fach, von, bis), ei = x.einheit && PL().E.find(y => y.id === x.einheit);
    const stunden = PK().stundenVon(k).filter(p => (ei && ei.stunden.includes(p.id)) || (x.thema && p.thema === x.thema && p.datum >= von && p.datum <= bis))
      .sort((p, q) => (p.datum || "9").localeCompare(q.datum || "9") || (p.std || 0) - (q.std || 0));
    return { von, bis, a, b, plaetze, stunden, ei, proWoche: PK().proWoche(k, x.fach, von) };
  }

  /* Lehrplan-Abdeckung je Fach: { alle, da, fehlt } */
  function abdeckung(e, p, f, k, th = themen()) {
    const pl = PORTAL_LAND[e.land]; if (!pl) return null;
    const kl = stufen(k), passtStufe = s => !/Grundlagen|Leistungseinsch/.test(s) && (pl !== "lsa" || (kl.some(x => x <= 2) && /Schuleingang/.test(s)) || (kl.some(x => x >= 3) && /3 und 4/.test(s)));
    const an = key => window.Portal?.planAn ? Portal.planAn(pl, key) : !key.includes("~");
    const keys = [...new Set(Object.values(C.Z.knoten).filter(r => r.land === pl && r.fach === f).map(r => r.key))].filter(an);
    const key = keys.find(x => !x.includes("~")) || keys[0];
    const alle = Object.entries(C.Z.knoten).filter(([, r]) => r.land === pl && r.fach === f && r.key === key && passtStufe(r.stufe));
    if (!alle.length) return null;
    const geplant = new Set(p.eintraege.filter(x => x.fach === f).flatMap(x => th.get(x.thema)?.lehrplan || []));
    return { alle, da: alle.filter(([id]) => geplant.has(id)), fehlt: alle.filter(([id]) => !geplant.has(id)), land: C.LAENDER[pl]?.[0] || "" };
  }

  /* ---------- Ansicht ---------- */
  function zeichne() {
    const e = einst(), k = PK().aktiv();
    if (!k) return PK().einrichten(el, zeichne);
    const p = planVon(e, k), sj = schuljahr(e), F = faecher(e), th = themen();
    const mf = F.includes(e.mFach) ? e.mFach : F[0];
    const heuteMo = iso(montag(new Date()));
    const hz = sj.zeilen.find(z => !z.band && z.w.mo === heuteMo);
    const ab = Object.fromEntries(F.map(f => [f, abdeckung(e, p, f, k, th)]));
    const schulwochen = sj.schul.length;
    const spalten = `128px repeat(${F.length},minmax(0,1fr)) 128px`;

    const balken = f => {
      const ls = p.eintraege.filter(x => x.fach === f).map(x => ({ x, r: bereich(sj, x) })).sort((a, b) => a.r[0] - b.r[0] || b.r[1] - a.r[1]);
      const bahnen = []; ls.forEach(o => { let b = bahnen.findIndex(end => end < o.r[0]); if (b < 0) { b = bahnen.length; bahnen.push(-1); } bahnen[b] = o.r[1]; o.bahn = b; });
      ls.forEach(o => { o.n = Math.max(...ls.filter(q => q.r[0] <= o.r[1] && q.r[1] >= o.r[0]).map(q => q.bahn)) + 1; });
      return ls.map(({ x, r, bahn, n }) => {
        const z0 = sj.schul[r[0]], z1 = sj.schul[r[1]], top = z0.y + 3, h = z1.y + WH - 3 - top;
        const info = stundenInfo(k, x, sj), ges = info.plaetze.length, gepl = info.stunden.length;
        const meta = [`${x.wochen} Wo.`, ges ? `${ges} Std.` : "", info.ei ? "Einheit" : ""].filter(Boolean).join(" · ");
        const punkte = ges && ges <= 24 && h > 100 ? `<span class="jp-pk">${Array.from({ length: ges }, (_, i) => `<i class="${i < gepl ? "da" : ""}"></i>`).join("")}</span>` : ges && h > 100 ? `<span class="jp-pk-z">${gepl}/${ges} geplant</span>` : "";
        return `<div class="jp-b ${h < 40 ? "eng" : ""} ${n > 1 ? "schmal" : ""}" data-id="${x.id}" style="top:${top}px;height:${h}px;left:calc(${bahn / n * 100}% + 4px);width:calc(${100 / n}% - 8px)" tabindex="0">
          <span class="jp-bk"><b>${esc(titelVon(x, th))}</b><small>${meta}</small></span>${punkte}<span class="jp-griff" data-griff aria-label="Dauer ändern"></span></div>`;
      }).join("");
    };
    const kopfZelle = f => {
      const a = ab[f], pz = a ? Math.round(a.da.length / a.alle.length * 100) : 0;
      return `<button class="jp-kz ${f === mf ? "an" : ""}" data-f="${f}" style="--f:var(--${f})"><b>${FACH_KURZ[f]}</b>${a ? `<span class="jp-kz-b" data-tip="Lehrplan ${esc(a.land)}: ${a.da.length} von ${a.alle.length} Punkten abgedeckt"><i><i style="width:${pz}%"></i></i>${a.da.length}/${a.alle.length}</span>` : ""}</button>`;
    };
    /* Vorschläge (nur eingeschaltet): in der ersten Schulwoche eines Monats ein kleiner Verweis auf Jahreskreis und Feste */
    const JK = { 1: "Winter", 2: "Winter", 3: "Frühling", 4: "Frühling", 5: "Frühling", 6: "Sommer", 7: "Sommer", 8: "Sommer", 9: "Herbst", 10: "Herbst", 11: "Herbst", 12: "Winter" };
    const zsJk = e.vorschlaege ? (window.Portal?.zsKlassenleben?.("jahreskreis") || []) : [];
    const klJk = e.vorschlaege ? (C.Z.kl?.eintraege || []).filter(x => x.kategorie === "jahreskreis" || x.auch?.some(a => a[0] === "jahreskreis")) : [];
    const ersteImMonat = new Set(); { let m = -1, erst = true; for (const z of sj.zeilen) { if (z.band) continue; const mm = +z.w.mo.slice(5, 7); if (mm !== m || erst) { m = mm; ersteImMonat.add(z.w.mo); if (erst) ersteImMonat.add("start:" + z.w.mo); erst = false; } } }
    const vorschlag = w => {
      if (!e.vorschlaege || !ersteImMonat.has(w.mo) || p.termine[w.mo]) return "";
      const u = ersteImMonat.has("start:" + w.mo) ? "Schulfeste" : JK[+w.mo.slice(5, 7)];
      const n = zsJk.filter(([x]) => x === u).length + klJk.filter(x => (x.kategorie === "jahreskreis" ? x.unter : x.auch.find(a => a[0] === "jahreskreis")[1]) === u).length;
      return n ? `<a class="jp-vs" href="#/gestalten/klassenleben/jahreskreis" data-tip="${n} Ideen unter Jahreskreis und Feste">${esc(u === "Schulfeste" ? "Schulstart" : u)} · ${n}</a>` : "";
    };
    const zeile = z => {
      if (z.band) return `<div class="jp-band" style="top:${z.y}px;height:${z.h}px"><b>${esc(z.name)}</b><span>${z.zeit ? (z.zeit[0] === z.zeit[1] ? kurz(z.zeit[0]) : `${kurz(z.zeit[0])} – ${kurz(z.zeit[1])}`) : `${kurz(z.von.mo)} – ${kurz(z.bis.tage[4].s)}`}</span></div>`;
      const w = z.w, frei = w.tage.filter(t => t.frei && (t.ferien || t.feiertag));
      return `<div class="jp-z ${w.mo === heuteMo ? "jetzt" : ""}" style="top:${z.y}px;height:${z.h}px" data-woche="${w.mo}">
        <button class="jp-w" data-wmenue="${w.mo}"><b>KW ${w.kw}</b><span>${w.mo === heuteMo ? "heute" : kurz(w.mo)}</span>${frei.length ? `<i class="jp-frei" data-tip="${esc(frei.map(t => `${t.n} ${kurz(t.s)}: ${t.feiertag || t.ferien}`).join(" · "))}">${frei.length === 1 ? frei[0].n : frei.length + " T."} frei</i>` : ""}</button>
        <div class="jp-t" contenteditable="plaintext-only" data-termin="${w.mo}" spellcheck="true">${esc(p.termine[w.mo] || "")}</div>${vorschlag(w)}</div>`;
    };
    /* Ablage: noch nicht eingeplante Themen des gewählten Fachs, Lehrplan-Lücken */
    const geplant = new Set(p.eintraege.map(x => x.thema));
    const offen = C.Z.index.filter(t => t.fach === mf && !geplant.has(t.fach + "/" + t.id));
    const eigene = offen.filter(t => fuerStufe(t, k)), andere = offen.filter(t => !fuerStufe(t, k));
    const themaZeile = t => `<div class="jp-ab-t" data-t="${t.fach}/${t.id}" data-such="${esc(t.titel.toLowerCase())}" style="--f:var(--${t.fach})">${IC.griff}<span>${esc(t.titel)}</span>${(t.lehrplan || []).length ? `<small data-tip="Lehrplanpunkte">${ab[mf] ? (t.lehrplan || []).filter(id => ab[mf].alle.some(([a]) => a === id)).length || "" : ""}</small>` : ""}</div>`;
    const lu = ab[mf]?.fehlt || [];
    const ablage = `<aside class="jp-ablage karte" style="--f:var(--${mf})">
      <div class="jp-ab-kopf"><span class="label">Noch nicht eingeplant</span><button class="jp-ab-zu" data-ablagezu data-tip="Einklappen">${IC.links}</button></div>
      <h3>${FACH_KURZ[mf]} · Kl. ${stufe(k)}</h3>
      <div class="jp-ab-such">${IC.such}<input placeholder="Thema suchen …" id="jpASuch"></div>
      <div class="jp-ab-liste">${eigene.map(themaZeile).join("") || `<div class="jp-hinweis">Alle Themen der Klasse ${stufe(k)} sind eingeplant.</div>`}
        ${andere.length ? `<details class="jp-ab-andere"><summary>Andere Klassenstufen<small>${andere.length}</small></summary>${andere.map(themaZeile).join("")}</details>` : ""}</div>
      ${ab[mf] ? `<div class="jp-ab-gruppe"><span class="label">Lehrplan-Lücken</span><span class="jp-ab-n">${lu.length}</span></div>
      <div class="jp-luecken">${lu.slice(0, 60).map(([id, r]) => { const pass = eigene.find(t => (t.lehrplan || []).includes(id)) || offen.find(t => (t.lehrplan || []).includes(id)); return `<a href="#/lehrplan/${r.key}/${r.land}/${r.k.id}"><i></i><span>${esc(r.k.titel)}<small>${esc(r.bereich || r.stufe || "")}${pass ? ` · passt: ${esc(pass.titel)}` : ""}</small></span></a>`; }).join("") || `<div class="jp-hinweis">Alles abgedeckt</div>`}</div>` : ""}
    </aside>`;

    el.innerHTML = `<div class="seite jp">
      <div class="jp-kopf">
        ${PK().chip(k)}
        <label class="jp-sel"><select id="jpJahr" aria-label="Schuljahr">${[2024, 2025, 2026, 2027, 2028, 2029, 2030].map(j => `<option value="${j}" ${j === e.jahr ? "selected" : ""}>${j}/${String(j + 1).slice(2)}</option>`).join("")}</select>${IC.runter}</label>
        <label class="jp-land"><select id="jpLand" aria-label="Bundesland">${Object.entries(K.laender).sort((a, b) => a[1].name.localeCompare(b[1].name, "de")).map(([x, l]) => `<option value="${x}" ${x === e.land ? "selected" : ""}>${esc(l.name)}</option>`).join("")}</select></label>
        <div class="jp-info"><b>${schulwochen}</b> Schulwochen · ${kurz(iso(sj.start))}${sj.start.getFullYear()} – ${kurz(iso(sj.ende))}${sj.ende.getFullYear()}</div>
        <a class="pl-s jp-s" href="#" data-buch="ref-hsk-planung-von-unterricht|20" data-tip="Langzeitplanung = Stoffverteilungsplan: Ferien, jahreszeitliche Abhängigkeiten, aufeinander aufbauende Themen, außerschulische Lernorte, Leistungsüberprüfung – ein Anstrich im Lehrplan ist nicht eine Stunde (Fachseminar HSK)">S. 20</a>
        ${hz ? `<button class="pl-knopf" id="jpHeute">Heute</button>` : ""}
        <button class="jp-rund ${e.vorschlaege ? "an" : ""}" id="jpVorschlag" data-tip="${e.vorschlaege ? "Vorschläge zur Jahreszeit ausblenden" : "Vorschläge zur Jahreszeit einblenden"}">${IC.idee}</button>
        <button class="jp-rund" id="jpDruck" data-tip="Drucken / PDF">${IC.druck}</button>
      </div>
      <h2 class="jp-drucktitel">Jahresplan ${esc(k.name)} · ${e.jahr}/${String(e.jahr + 1).slice(2)}</h2>
      <div class="jp-seg jp-mfach" id="jpMFach">${F.map(f => `<button data-f="${f}" class="${f === mf ? "an" : ""}" style="--f:var(--${f})">${FACH_KURZ[f]}</button>`).join("")}</div>
      <div class="jp-rumpf ${e.ablageZu ? "zu" : ""}">
        <div class="jp-tabelle" id="jpTab">
          <div class="jp-kopfzeile" style="grid-template-columns:${spalten}"><div class="jp-kz leer">Woche</div>${F.map(kopfZelle).join("")}<div class="jp-kz leer">Termine</div></div>
          <div class="jp-koerper" style="height:${sj.hoehe}px;grid-template-columns:${spalten}">
            ${sj.zeilen.map(zeile).join("")}
            ${F.map((f, i) => `<div class="jp-sp ${f === mf ? "zeige" : ""}" data-fach="${f}" style="grid-column:${i + 2};--f:var(--${f})">${balken(f)}<div class="jp-hover" hidden>${IC.plus}</div></div>`).join("")}
          </div>
        </div>
        ${ablage}
        <button class="jp-ab-auf" data-ablageauf data-tip="Ablage zeigen">${IC.links}</button>
      </div>
      <div class="jp-quelle">Ferien und Feiertage: ${esc(sj.quelle)}, Stand ${esc(sj.stand)} · ohne bewegliche Ferientage der Schule</div>
    </div>`;

    binden(e, k, p, sj, F, mf);
    titelMitziehen();
    if (!gescrollt && hz) { gescrollt = true; const tb = $("#jpTab", el); tb.scrollTop = Math.max(0, hz.y - WH * 2); }
  }

  function binden(e, k, p, sj, F, mf) {
    const tab = $("#jpTab", el), koerper = $(".jp-koerper", el);
    $(".jp-kopf", el).onclick = ev => { const b = ev.target.closest("[data-klassenmenue]"); if (b) PK().menue(b, zeichne); };
    $("#jpLand", el).onchange = ev => { e.land = ev.target.value; speichern(); zeichne(); };
    $("#jpJahr", el).onchange = ev => { e.jahr = +ev.target.value; gescrollt = false; speichern(); zeichne(); };
    $("#jpHeute", el)?.addEventListener("click", () => { const hz = sj.zeilen.find(z => !z.band && z.w.mo === iso(montag(new Date()))); if (hz) tab.scrollTo({ top: Math.max(0, hz.y - WH * 2), behavior: "smooth" }); });
    $("#jpVorschlag", el).onclick = async () => { e.vorschlaege = !e.vorschlaege; speichern(); if (e.vorschlaege && !C.Z.kl) { try { C.Z.kl = await fetch("daten/klassenleben.json").then(r => r.json()); } catch { } } const y = tab.scrollTop; zeichne(); $("#jpTab", el).scrollTop = y; };
    $("#jpDruck", el).onclick = () => { document.body.classList.add("jp-drucken"); const weg = () => { document.body.classList.remove("jp-drucken"); removeEventListener("afterprint", weg); }; addEventListener("afterprint", weg); setTimeout(() => print(), 50); };
    const fachWahl = f => { e.mFach = f; speichern(); const y = tab.scrollTop; zeichne(); $("#jpTab", el).scrollTop = y; };
    $("#jpMFach", el).onclick = ev => { const b = ev.target.closest("button"); if (b) fachWahl(b.dataset.f); };
    $(".jp-kopfzeile", el).onclick = ev => { const b = ev.target.closest("[data-f]"); if (b) fachWahl(b.dataset.f); };
    $(".jp-rumpf", el).addEventListener("click", ev => {
      if (ev.target.closest("[data-ablagezu]")) { e.ablageZu = true; speichern(); $(".jp-rumpf", el).classList.add("zu"); }
      if (ev.target.closest("[data-ablageauf]")) { e.ablageZu = false; speichern(); $(".jp-rumpf", el).classList.remove("zu"); }
    });
    /* Termine */
    koerper.addEventListener("input", ev => { const t = ev.target.closest("[data-termin]"); if (t) { const v = t.innerText.trim(); if (v) p.termine[t.dataset.termin] = v; else delete p.termine[t.dataset.termin]; speichern(); } });
    /* Woche: alles ab hier verschieben */
    koerper.addEventListener("click", ev => { const w = ev.target.closest("[data-wmenue]"); if (w) wochenMenue(w, p, sj, w.dataset.wmenue); });

    /* Fachspalten: Hover-Plus, Klick = Thema hinzufügen, Balken ziehen/Dauer ändern, Klick auf Balken = Pop-up */
    const zeileBei = (sp, y) => { const z = sj.zeilen.find(r => y >= r.y && y < r.y + r.h); if (!z) return null; return z.band ? sj.schul[wochenIndex(sj, z.bis.mo)] || null : z; };
    $$(".jp-sp", el).forEach(sp => {
      const hov = $(".jp-hover", sp), f = sp.dataset.fach;
      sp.onpointermove = ev => {
        if (ev.pointerType !== "mouse" || ev.target.closest(".jp-b") || document.body.classList.contains("jp-zieht")) { hov.hidden = true; return; }
        const z = zeileBei(sp, ev.clientY - sp.getBoundingClientRect().top); if (!z || z.band) { hov.hidden = true; return; }
        hov.hidden = false; hov.style.top = z.y + 3 + "px"; hov.style.height = WH - 6 + "px";
      };
      sp.onpointerleave = () => { hov.hidden = true; };
      sp.onclick = ev => {
        if (ev.target.closest(".jp-b")) return;
        const z = zeileBei(sp, ev.clientY - sp.getBoundingClientRect().top); if (!z) return;
        themaWaehlen(hov.hidden ? ev.target : hov, e, k, f, id => { const frei = id.startsWith("frei:"); p.eintraege.push({ id: uid(), fach: f, thema: frei ? "" : id, text: frei ? id.slice(5) : "", woche: z.w.mo, wochen: 1 }); speichern(); neuZeichnen(); });
      };
      sp.onpointerdown = ev => { const b = ev.target.closest(".jp-b"); if (b && ev.button === 0) balkenZiehen(ev, b, sp, p, sj); };
      sp.onkeydown = ev => { const b = ev.target.closest(".jp-b"); if (b && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); balkenPop(b, k, b.dataset.id, neuZeichnen); } };
    });
    /* Ablage: Themen in eine Woche ziehen; Klick plant sie in die nächste freie Woche ein */
    const ablage = $(".jp-ablage", el);
    $("#jpASuch", el).oninput = ev => { const q = ev.target.value.trim().toLowerCase(); $$("[data-such]", ablage).forEach(t => { t.hidden = q && !t.dataset.such.includes(q); }); if (q) $$("details", ablage).forEach(d => { d.open = true; }); };
    ablage.onpointerdown = ev => { const t = ev.target.closest("[data-t]"); if (t && ev.button === 0) ablageZiehen(ev, t, mf, p, sj); };
  }
  /* Titel langer Balken bleiben beim Scrollen oben sichtbar (wie „sticky“, das in Balken mit overflow nicht greift) */
  function titelMitziehen() {
    const tab = $("#jpTab", el); if (!tab) return;
    const kopfH = $(".jp-kopfzeile", el)?.offsetHeight || 56;
    const bars = $$(".jp-b:not(.eng)", el).map(b => [b, $(".jp-bk", b), b.offsetTop, b.offsetHeight - (($(".jp-pk, .jp-pk-z", b)?.offsetHeight || 0) + 4)]);
    let rf = 0;
    const lauf = () => { rf = 0; const y = tab.scrollTop + 6; for (const [b, k, top, h] of bars) { const d = Math.max(0, Math.min(y - top, h - k.offsetHeight - 10)); k.style.transform = d ? `translateY(${d}px)` : ""; } };
    tab.onscroll = () => { if (!rf) rf = requestAnimationFrame(lauf); };
    lauf();
  }
  const neuZeichnen = () => { const y = $("#jpTab", el)?.scrollTop || 0; zeichne(); const t = $("#jpTab", el); if (t) t.scrollTop = y; };

  /* Balken verschieben (ziehen) und Dauer ändern (unten ziehen); am Handy erst nach kurzem Halten */
  function balkenZiehen(ev, b, sp, p, sj) {
    const x = p.eintraege.find(y => y.id === b.dataset.id); if (!x) return;
    /* Handy/Tablet: Tippen öffnet das Pop-up (dort Dauer und Woche), Wischen scrollt */
    if (ev.pointerType !== "mouse") {
      const x0 = ev.clientX, y0 = ev.clientY;
      const auf = e2 => { weg(); if (Math.hypot(e2.clientX - x0, e2.clientY - y0) < 10) balkenPop(b, PK().aktiv(), x.id, neuZeichnen); };
      const weg = () => { removeEventListener("pointerup", auf); removeEventListener("pointercancel", weg); };
      addEventListener("pointerup", auf); addEventListener("pointercancel", weg); return;
    }
    ev.preventDefault();
    const griff = !!ev.target.closest("[data-griff]"), y0 = ev.clientY, x0 = ev.clientX, r0 = bereich(sj, x);
    let aktiv = false;
    const top0 = b.offsetTop;
    const zielIndex = clientY => { const y = clientY - sp.getBoundingClientRect().top; let best = 0, d = 1e9; sj.schul.forEach((z, i) => { const m = Math.abs(z.y + WH / 2 - y); if (m < d) { d = m; best = i; } }); return best; };
    const bewegen = e2 => {
      if (!aktiv) { if (Math.hypot(e2.clientX - x0, e2.clientY - y0) < 5) return; aktiv = true; b.classList.add("zieht"); document.body.classList.add("jp-zieht"); }
      if (griff) {
        const i = Math.max(r0[0], zielIndex(e2.clientY - WH / 2 + 4)), z = sj.schul[i];
        b.style.height = z.y + WH - 3 - top0 + "px"; b.dataset.neu = i - r0[0] + 1;
        b.querySelector("small").textContent = `${i - r0[0] + 1} Wo.`;
      } else {
        const d = e2.clientY - y0, i = zielIndex(top0 + d + WH / 2 - 3 + sp.getBoundingClientRect().top);
        b.style.top = top0 + d + "px"; b.dataset.neu = i;
      }
      const tb = $("#jpTab", el), r = tb.getBoundingClientRect(); if (e2.clientY > r.bottom - 30) tb.scrollTop += 10; if (e2.clientY < r.top + 60) tb.scrollTop -= 10;
    };
    const los = () => {
      removeEventListener("pointermove", bewegen); removeEventListener("pointerup", los); document.body.classList.remove("jp-zieht");
      if (!aktiv) { balkenPop(b, PK().aktiv(), x.id, neuZeichnen); return; }
      if (b.dataset.neu != null) {
        if (griff) x.wochen = Math.max(1, Math.min(30, +b.dataset.neu));
        else x.woche = sj.schul[+b.dataset.neu].w.mo;
        speichern();
      }
      neuZeichnen();
    };
    addEventListener("pointermove", bewegen); addEventListener("pointerup", los);
  }

  function ablageZiehen(ev, t, f, p, sj) {
    const x0 = ev.clientX, y0 = ev.clientY; let geist = null, ziel = null;
    if (ev.pointerType !== "mouse") {
      const auf = e2 => { weg(); if (Math.hypot(e2.clientX - x0, e2.clientY - y0) < 10) einplanen(t.dataset.t, f, p, sj); };
      const weg = () => { removeEventListener("pointerup", auf); removeEventListener("pointercancel", weg); };
      addEventListener("pointerup", auf); addEventListener("pointercancel", weg); return;
    }
    ev.preventDefault();
    const sp = $(`.jp-sp[data-fach="${f}"]`, el);
    const marke = document.createElement("div"); marke.className = "jp-ziel"; marke.hidden = true; sp.append(marke);
    const bewegen = e2 => {
      if (!geist && Math.hypot(e2.clientX - x0, e2.clientY - y0) < 6) return;
      if (!geist) { geist = t.cloneNode(true); geist.classList.add("jp-geist"); document.body.append(geist); t.classList.add("weg"); document.body.classList.add("jp-zieht"); }
      geist.style.left = e2.clientX - 16 + "px"; geist.style.top = e2.clientY - 16 + "px";
      const r = sp.getBoundingClientRect(); ziel = null;
      if (e2.clientX >= r.left && e2.clientX <= r.right && e2.clientY >= r.top && e2.clientY <= r.bottom) {
        const y = e2.clientY - r.top; const z = sj.zeilen.find(q => y >= q.y && y < q.y + q.h);
        if (z && !z.band) { ziel = z; marke.hidden = false; marke.style.top = z.y + 3 + "px"; marke.style.height = WH - 6 + "px"; }
      }
      if (!ziel) marke.hidden = true;
      /* am Rand mitscrollen */
      const tb = $("#jpTab", el).getBoundingClientRect(); if (e2.clientY > tb.bottom - 40) $("#jpTab", el).scrollTop += 12; if (e2.clientY < tb.top + 70) $("#jpTab", el).scrollTop -= 12;
    };
    const los = () => {
      removeEventListener("pointermove", bewegen); removeEventListener("pointerup", los); document.body.classList.remove("jp-zieht"); marke.remove();
      if (!geist) { einplanen(t.dataset.t, f, p, sj); return; }
      geist.remove(); t.classList.remove("weg");
      if (ziel) { p.eintraege.push({ id: uid(), fach: f, thema: t.dataset.t, text: "", woche: ziel.w.mo, wochen: 1 }); speichern(); neuZeichnen(); }
    };
    addEventListener("pointermove", bewegen); addEventListener("pointerup", los);
  }
  /* Klick in der Ablage: nächste Woche ab heute (bzw. Schuljahresbeginn), in der das Fach noch frei ist */
  function einplanen(thema, f, p, sj) {
    const ab = wochenIndex(sj, iso(montag(new Date())));
    const belegt = i => p.eintraege.some(x => x.fach === f && (r => i >= r[0] && i <= r[1])(bereich(sj, x)));
    let i = ab; while (i < sj.schul.length && belegt(i)) i++;
    if (i >= sj.schul.length) { i = 0; while (i < sj.schul.length && belegt(i)) i++; }
    if (i >= sj.schul.length) i = ab;
    const x = { id: uid(), fach: f, thema, text: "", woche: sj.schul[i].w.mo, wochen: 1 };
    p.eintraege.push(x); speichern(); neuZeichnen();
    PK().hinweis(`In KW ${sj.schul[i].w.kw} eingeplant`, () => { p.eintraege = p.eintraege.filter(y => y !== x); speichern(); neuZeichnen(); });
    const t = $("#jpTab", el), z = sj.schul[i]; if (t) t.scrollTo({ top: Math.max(0, z.y - WH * 2), behavior: "smooth" });
  }

  /* Woche: alles ab hier eine Woche später oder früher (z. B. Projektwoche, Ausfall) */
  function wochenMenue(knopf, p, sj, mo) {
    const i = wochenIndex(sj, mo), w = sj.schul[i].w;
    PL().pop(knopf, `<div class="pl-pop-titel">KW ${w.kw} · ${kurz(w.mo)} – ${kurz(w.tage[4].s)}</div>
      <button class="pl-pop-eintrag leise" data-sch="1">${IC.runter}<span><b>Ab hier alles eine Woche später</b><small>z. B. Projektwoche oder Ausfall</small></span></button>
      <button class="pl-pop-eintrag leise" data-sch="-1">${IC.hoch}<span><b>Ab hier alles eine Woche früher</b></span></button>`, pp => {
      pp.classList.add("jp-pop");
      pp.onclick = ev => {
        const b = ev.target.closest("[data-sch]"); if (!b) return; pp.remove();
        const d = +b.dataset.sch, alt = p.eintraege.map(x => [x, x.woche]);
        let n = 0;
        p.eintraege.forEach(x => { const j = wochenIndex(sj, x.woche); if (j < i) return; const z = sj.schul[Math.max(0, Math.min(sj.schul.length - 1, j + d))]; if (z.w.mo !== x.woche) { x.woche = z.w.mo; n++; } });
        speichern(); neuZeichnen();
        PK().hinweis(n === 1 ? "1 Thema verschoben" : `${n} Themen verschoben`, () => { alt.forEach(([x, wo]) => { x.woche = wo; }); speichern(); neuZeichnen(); });
      };
    });
  }

  /* ---------- Pop-up eines Balkens (auch aus der Wochenansicht) ---------- */
  async function balkenPop(knopf, k, id, nachher = neuZeichnen) {
    await kalLaden(); if (!C) C = { Z: PL().C.Z, LAENDER: PL().C.LAENDER };
    const e = einst(), fund = findeEintrag(e, k, id); if (!fund) return;
    const { x, p, sj } = fund, info = stundenInfo(k, x, sj), th = themen(), t = th.get(x.thema);
    const { reflektiert, datumDe, IC: PIC } = PL();
    const naechste = PK().naechsteFrei(k, x.fach, PK().heute() > info.von ? PK().heute() : info.von, 0);
    const imPlan = !!knopf.closest(".jp");
    const z0 = sj.schul[info.a].w, z1 = sj.schul[info.b].w, gus = ["sachunterricht", "schulgarten"].includes(x.fach);
    PL().pop(knopf, `<div class="jp-bp-kopf" style="--f:var(--${x.fach})"><i></i><b>${esc(titelVon(x, th))}</b></div>
      <div class="jp-bp-meta">KW ${z0.kw}${z1 !== z0 ? " – " + z1.kw : ""} · ${x.wochen} ${x.wochen === 1 ? "Woche" : "Wochen"}${info.plaetze.length ? ` · ${info.plaetze.length} Std. (${info.proWoche} je Woche)` : ""}</div>
      ${imPlan ? `<div class="jp-dauer"><span>Dauer</span><button data-d="-1" aria-label="Kürzer">${IC.minus}</button><b>${x.wochen} ${x.wochen === 1 ? "Woche" : "Wochen"}</b><button data-d="1" aria-label="Länger">${IC.plus}</button></div>
      <div class="jp-dauer"><span>Beginn</span><button data-v="-1" aria-label="Eine Woche früher">${IC.hoch}</button><b>KW ${z0.kw}</b><button data-v="1" aria-label="Eine Woche später">${IC.runter}</button></div>` : ""}
      <div class="label jp-bp-l">${info.ei ? "Stunden der Einheit" : "Geplante Stunden"}</div>
      <div class="jp-bp-st">${info.stunden.map(s => `<a href="#/gestalten/planung/${s.id}" class="${reflektiert(s) ? "ref" : ""}">${reflektiert(s) ? IC.haken : "<i></i>"}<span>${esc(s.titel || th.get(s.thema)?.titel || "Stunde")}</span><small>${s.datum ? esc(PK().WT[(datum(s.datum).getDay() + 6) % 7] + " " + kurz(s.datum)) : ""}</small></a>`).join("") || `<div class="jp-hinweis">Noch keine Stunde geplant</div>`}
        ${naechste ? `<button class="jp-bp-neu" data-neu><i></i><span>${PK().WT[(datum(naechste.datum).getDay() + 6) % 7]} ${kurz(naechste.datum)}, ${naechste.nr}. Std.</span><small>${IC.plus}planen</small></button>` : k && !PK().proWoche(k, x.fach) ? `<button class="jp-bp-neu" data-plan><i></i><span>Stundenplan eintragen</span><small>für freie Stunden</small></button>` : ""}</div>
      <div class="jp-bp-kn">${gus ? `<button class="pl-knopf" data-einheit>${IC.einheit}${info.ei ? "Einheit öffnen" : "Einheit anlegen"}</button>` : ""}${t ? `<a class="pl-knopf" href="#/thema/${t.fach}/${t.id}">${IC.buch}Thema</a>` : ""}</div>
      ${imPlan ? `<button class="pl-pop-eintrag leise jp-bp-weg" data-weg>${IC.weg}Aus dem Jahresplan entfernen</button>` : ""}`, pp => {
      pp.classList.add("jp-pop", "jp-bp");
      pp.onclick = ev => {
        const d = ev.target.closest("[data-d]");
        if (d) { x.wochen = Math.max(1, Math.min(30, x.wochen + +d.dataset.d)); speichern(); $(".jp-dauer b", pp).textContent = `${x.wochen} ${x.wochen === 1 ? "Woche" : "Wochen"}`; zeichneLeise(); return; }
        const v = ev.target.closest("[data-v]");
        if (v) { const j = Math.max(0, Math.min(sj.schul.length - 1, wochenIndex(sj, x.woche) + +v.dataset.v)); x.woche = sj.schul[j].w.mo; speichern(); $$(".jp-dauer b", pp)[1].textContent = `KW ${sj.schul[j].w.kw}`; zeichneLeise(); return; }
        if (ev.target.closest("[data-weg]")) {
          const w = ev.target.closest("[data-weg]"); if (!w.classList.contains("sicher")) { w.classList.add("sicher"); w.lastChild.textContent = "Wirklich entfernen?"; return; }
          p.eintraege = p.eintraege.filter(y => y !== x); speichern(); pp.remove(); nachher(); return;
        }
        if (ev.target.closest("[data-plan]")) { pp.remove(); PK().editor(k, nachher); return; }
        if (ev.target.closest("[data-neu]")) { pp.remove(); const s = PK().stundeNeu(k, naechste, { thema: x.thema, einheit: x.einheit }); location.hash = "#/gestalten/planung/" + s.id; return; }
        if (ev.target.closest("[data-einheit]")) {
          pp.remove();
          if (!info.ei) {
            const ne = window.PlanungEinheit.neu(); Object.assign(ne, { thema: x.thema, fach: x.fach, klasse: k.stufe || "", kl: k.id, titel: "" });
            info.stunden.forEach(s => { if (!s.einheit) { s.einheit = ne.id; ne.stunden.push(s.id); } });
            PL().E.push(ne); x.einheit = ne.id; speichern(); PL().speichern();
            location.hash = "#/gestalten/planung/" + ne.id;
          } else location.hash = "#/gestalten/planung/" + info.ei.id;
          return;
        }
        if (ev.target.closest("a")) pp.remove();
      };
    });
  }
  function zeichneLeise() { const pp = $(".pl-pop"); if (!el?.querySelector(".jp")) return; pp?.remove(); neuZeichnen(); if (pp) document.body.append(pp); }
  function findeEintrag(e, k, id) {
    for (const j of [e.jahr, schuljahrJetzt(), e.jahr - 1, e.jahr + 1]) {
      const key = Object.keys(S.plaene).find(x => x.startsWith(`${e.land}-${j}-`) && S.plaene[x].kl === k.id); if (!key) continue;
      const x = S.plaene[key].eintraege.find(y => y.id === id); if (x) return { x, p: S.plaene[key], sj: schuljahr(e, j) };
    }
    return null;
  }

  /* ---------- Themenauswahl ---------- */
  function themaWaehlen(knopf, e, k, fach, fertig) {
    const bereiche = C.FAECHER?.[fach]?.bereiche || [];
    const liste = C.Z.index.filter(t => t.fach === fach);
    /* Vorjahr: nur bei gemischter Klasse, nur als kleiner Zusatz in dieser Auswahl; ohne Plan im Vorjahr nichts (Plan wird nicht angelegt) */
    const vjKey = PK().gemischt?.(k) ? Object.keys(S.plaene).find(x => x.startsWith(`${e.land}-${e.jahr - 1}-`) && S.plaene[x].kl === k.id) : null;
    const vorjahr = new Set(vjKey ? S.plaene[vjKey].eintraege.map(x => x.thema).filter(Boolean) : []);
    PL().pop(knopf, `<div class="pl-pop-titel" style="color:var(--${fach})">${FACH_KURZ[fach]}</div>
      <div class="pl-pop-such">${IC.such}<input placeholder="Thema suchen …" id="jpSuch"></div><div id="jpListe"></div>
      <div class="pl-pop-neu"><input id="jpFrei" placeholder="Eigener Eintrag, z. B. Lernstandserhebung"><button class="pl-knopf haupt" data-frei>${IC.plus}</button></div>`, pp => {
      pp.classList.add("jp-pop");
      const zeichneL = q => {
        q = q.trim().toLowerCase();
        const passt = t => !q || t.titel.toLowerCase().includes(q);
        const kl = t => fuerStufe(t, k);
        $("#jpListe", pp).innerHTML = [["__kl", `Klasse ${stufe(k)}`, liste.filter(t => kl(t) && passt(t))], ...bereiche.map(([b, n]) => [b, n, liste.filter(t => t.bereich === b && passt(t))])]
          .filter(g => g[2].length).map(([b, n, l]) => `<details ${q || b === "__kl" ? "open" : ""}><summary>${esc(n)}<small>${l.length}</small></summary>${l.map(t => `<button class="pl-pop-eintrag" data-t="${t.fach}/${t.id}">${esc(t.titel)}<small>${[vorjahr.has(t.fach + "/" + t.id) ? "Vorjahr" : "", t.klassen?.length ? "Kl. " + t.klassen.join("/") : ""].filter(Boolean).join(" · ")}</small></button>`).join("")}</details>`).join("") || `<div class="jp-hinweis">Nichts gefunden</div>`;
      };
      zeichneL(""); const i = $("#jpSuch", pp); i.oninput = () => zeichneL(i.value); if (matchMedia("(pointer:fine)").matches) i.focus();
      const frei = () => { const v = $("#jpFrei", pp).value.trim(); if (v) { pp.remove(); fertig("frei:" + v); } };
      $("#jpFrei", pp).onkeydown = ev => { if (ev.key === "Enter") frei(); };
      pp.onclick = ev => { if (ev.target.closest("[data-frei]")) return frei(); const b = ev.target.closest("[data-t]"); if (b) { pp.remove(); fertig(b.dataset.t); } };
    });
  }

  /* ---------- für Stundenplanung und Einheit ---------- */
  let kLaden = null;
  const kalLaden = () => K ? Promise.resolve(K) : (kLaden ||= fetch("daten/kalender.json").then(r => r.json()).then(d => (K = d)));
  /* Einträge der Klasse, die in der Woche (Montag) laufen */
  async function laufend(k, mo) {
    try { await kalLaden(); } catch { return []; }
    if (!C) C = { Z: PL().C.Z, LAENDER: PL().C.LAENDER };
    const e = einst(), d = datum(mo), jahr = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1;
    const key = planKey(e, k, jahr); const p = S.plaene[key]; if (!p) return [];
    const sj = schuljahr(e, jahr), i = sj.schul.findIndex(z => z.w.mo === mo); if (i < 0) return [];
    const th = themen();
    return p.eintraege.filter(x => (r => i >= r[0] && i <= r[1])(bereich(sj, x))).map(x => {
      const info = stundenInfo(k, x, sj);
      return { id: x.id, fach: x.fach, thema: x.thema, titel: titelVon(x, th), einheit: x.einheit && info.ei ? x.einheit : "", kwVon: sj.schul[info.a].w.kw, kwBis: sj.schul[info.b].w.kw,
        stunden: info.stunden, gesamt: info.plaetze.length, naechste: PK().naechsteFrei(k, x.fach, PK().heute() > info.von ? PK().heute() : info.von) };
    }).sort((a, b) => Object.keys(FACH_KURZ).indexOf(a.fach) - Object.keys(FACH_KURZ).indexOf(b.fach));
  }
  /* Themen der Klasse zwischen zwei Tagen (für die Kalenderdatei): { id, fach, titel, von, bis } */
  async function themenFuer(k, von, bis) {
    try { await kalLaden(); } catch { return []; }
    if (!C) C = { Z: PL().C.Z, LAENDER: PL().C.LAENDER };
    const e = einst(), th = themen(), out = [], jahre = new Set([von, bis].map(s => { const d = datum(s); return d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; }));
    for (const j of jahre) {
      const key = Object.keys(S.plaene).find(x => x.startsWith(`${e.land}-${j}-`) && S.plaene[x].kl === k.id); if (!key) continue;
      const sj = schuljahr(e, j);
      for (const x of S.plaene[key].eintraege) { const [a, b] = bereich(sj, x), v = sj.schul[a].w.mo, bi = sj.schul[b].w.tage[4].s; if (bi < von || v > bis) continue; out.push({ id: x.id, fach: x.fach, titel: titelVon(x, th), von: v, bis: bi }); }
    }
    return out;
  }
  function termin(k, mo) { const e = einst(), d = datum(mo), j = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; const key = Object.keys(S.plaene).find(x => x.startsWith(`${e.land}-${j}-`) && S.plaene[x].kl === k.id); return key ? S.plaene[key].termine[mo] || "" : ""; }
  /* Zeitraum einer Einheit laut Jahresplan („KW 44 – 47“) */
  function zeitraumVon(einheitId) {
    if (!K) return "";
    const e = einst();
    for (const [key, p] of Object.entries(S.plaene)) {
      const x = p.eintraege.find(y => y.einheit === einheitId); if (!x) continue;
      const j = +key.split("-")[1], sj = schuljahr({ ...e, land: key.split("-")[0] }, j), r = bereich(sj, x);
      return `KW ${sj.schul[r[0]].w.kw}${r[1] !== r[0] ? " – " + sj.schul[r[1]].w.kw : ""}`;
    }
    return "";
  }

  window.Jahresplan = {
    async zeige(ziel, ctx) {
      C = ctx; el = ziel; gescrollt = false;
      try { await Promise.all([kalLaden(), PK().kalender()]); } catch { el.innerHTML = `<div class="seite leer">Der Ferienkalender konnte nicht geladen werden.</div>`; return; }
      zeichne();
    },
    laufend, termin, themenFuer, balkenPop, zeitraumVon, kalLaden,
  };
})();
