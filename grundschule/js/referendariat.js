/* Referendariat (Burger-Menü): Begleiter durch den Vorbereitungsdienst (Lehramt Grundschule, Thüringen).
   Aufbau nach Stationen statt nach Dateien: Überblick mit Fahrplan · Bewerbung · Ausbildung · Unterrichtsbesuch · Entwurf ·
   Lehrprobe · Praktische Prüfung · Mündliche Prüfung · Unterlagen (alle Dateien, mit Suche im Text).
   Inhalte mit Seitenbeleg: daten/referendariat-wege.json; Dateiliste: daten/referendariat.json; aus den PDFs gebaut
   (tools/referendariat.py): referendariat-bilder.json (Leistungsbilder), -fragen.json (Erschließungsfragen), -text*.json (Seitentexte).
   Jede Unterlage ist ein Literatur-Eintrag „ref-<id>“, deshalb öffnet data-buch den eingebauten Leser auf der Seite.
   Eigene Angaben (Einstellungstermin, Prüfungstage, Häkchen, Notizen) liegen nur in localStorage „gsp.ref“.
   Plan: plan/REFERENDARIAT_PLAN.md */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const svg = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
  const DOK = '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/>';
  const SVG = {
    lupe: svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    dok: svg(DOK + '<path d="M8.5 13h7M8.5 16.5h5"/>'),
    form: svg(DOK + '<path d="M8 17l1-3 5.5-5.5 2 2L11 16z"/>'),
    word: svg(DOK + '<path d="M8 12l1.3 5 1.7-4 1.7 4L14 12"/>'),
    stift: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
    runter: svg('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),
    link: svg('<path d="M9 5H5.5A1.5 1.5 0 0 0 4 6.5v12A1.5 1.5 0 0 0 5.5 20h12a1.5 1.5 0 0 0 1.5-1.5V15"/><path d="M13 4h7v7M20 4l-9 9"/>'),
    weiter: svg('<path d="M9 5l7 7-7 7"/>'),
    haken: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    kopie: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
  };
  const NAV = [["", "Überblick"], ["bewerbung", "Bewerbung"], ["ausbildung", "Ausbildung"], ["besuch", "Unterrichtsbesuch"], ["entwurf", "Entwurf"], ["lehrprobe", "Lehrprobe"],
    ["pruefung", "Praktische Prüfung"], ["muendlich", "Mündliche Prüfung"], ["unterlagen", "Unterlagen"]];
  /* Farbe je Station (Karte, Seite, Fahrplan), Bild: bilder/themen/referendariat/<id>.svg */
  const FARBE = { bewerbung: "#a86c00", ausbildung: "#c4532f", besuch: "#2c7d56", entwurf: "#2c5fb5", lehrprobe: "#b3323a", pruefung: "#0f7a80", muendlich: "#8a4a9e", unterlagen: "#4b6186" };
  const GRUPPEN = [["Ankommen", ["bewerbung", "ausbildung"]], ["Unterricht planen und zeigen", ["besuch", "entwurf"]], ["Lehrproben und Prüfungen", ["lehrprobe", "pruefung", "muendlich"]], ["Nachschlagen", ["unterlagen"]]];
  const ALT = { planung: "unterlagen", fach: "unterlagen", grundlagen: "unterlagen" };   // Adressen aus der alten Gliederung
  const TERMIN_NAMEN = { blp: "Tag der Lehrprobe", plp1: "1. Prüfungslehrprobe", plp2: "2. Prüfungslehrprobe", mp: "Mündliche Prüfung" };
  const NOTEN = ["", "sehr gut", "gut", "befriedigend", "ausreichend", "mangelhaft", "ungenügend"];

  /* ---------- Daten ---------- */
  let D = null, W = null, FREI = null;
  const json = {};
  const hole = n => json[n] ||= fetch(`daten/${n}.json`).then(r => { if (!r.ok) throw new Error(n); return r.json(); }).catch(e => { delete json[n]; throw e; });
  const laden = async () => {
    if (D) return D;
    const [d, w, k] = await Promise.all([hole("referendariat"), hole("referendariat-wege"), hole("kalender")]);
    FREI = new Set(k.feiertage.filter(f => !f[3] && (!f[2].length || f[2].includes("TH"))).map(f => f[0]));
    W = w; return D = d;
  };
  const dokVon = id => D.eintraege.find(e => e.id === id);
  const S = {
    lies() { try { return JSON.parse(localStorage.getItem("gsp.ref")) || {}; } catch { return {}; } },
    aendere(f) { const z = S.lies(); f(z); try { localStorage.setItem("gsp.ref", JSON.stringify(z)); } catch { } return z; },
  };

  /* ---------- Daten und Fristen ---------- */
  const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const TAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  const datum = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ""); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const plusTage = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const heute = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const tagText = d => `${TAGE[d.getDay()]}, ${d.getDate()}. ${MONATE[d.getMonth()]} ${d.getFullYear()}`;
  /* n-ter Werktag vor dem Tag: ohne Wochenenden (§ 24 Abs. 7: Samstage zählen nicht) und ohne gesetzliche Feiertage in Thüringen */
  function werktageVor(d, n) { while (n > 0) { d = plusTage(d, -1); if (d.getDay() % 6 && !FREI.has(iso(d))) n--; } return d; }
  const monatsBeginn = (start, n) => new Date(start.getFullYear(), start.getMonth() + n - 1, 1);
  function monateText(start, [a, b]) {
    if (!start) return a === b ? `${a}. Monat` : `${a}. bis ${b}. Monat`;
    const v = monatsBeginn(start, a), n = monatsBeginn(start, b), j = v.getFullYear() !== n.getFullYear();
    return a === b ? `${MONATE[v.getMonth()]} ${v.getFullYear()}` : `${MONATE[v.getMonth()]}${j ? " " + v.getFullYear() : ""} bis ${MONATE[n.getMonth()]} ${n.getFullYear()}`;
  }
  /* Ohne Termin gilt die Spanne, die alle Einstellungstermine abdeckt */
  function jeStart(x, start) {
    if (!x || Array.isArray(x) || typeof x === "string") return x;
    if (start) return x[start.getMonth() + 1];
    const w = Object.values(x); return typeof w[0] === "string" ? w[0] : [Math.min(...w.map(v => v[0])), Math.max(...w.map(v => v[1]))];
  }
  /* Zeitangabe eines Schritts: { text, tage:[Date], von, bis } */
  function zeitVon(s, z) {
    const start = datum(z.start), T = k => datum(z.termine?.[k]);
    if (s.tag) {
      const t = (s.tag === "plp1" ? ["plp1", "plp2"] : [s.tag]).map(T).filter(Boolean);
      return { text: s.zeit, tage: eindeutig(t) };
    }
    if (s.vor) {
      const [k, art, n] = s.vor, t = (k === "plp" ? ["plp1", "plp2"] : [k]).map(T).filter(Boolean);
      return { text: s.zeit, tage: eindeutig(t.map(d => art === "tage" ? plusTage(d, -n) : werktageVor(d, n))) };
    }
    if (s.vorThema) {
      const a = T("plp1"), b = T("plp2"); if (!a || !b) return { text: s.zeit, tage: [] };
      return +a === +b ? { text: "10 Werktage vorher", tage: [werktageVor(a, 10)] } : { text: "5 Werktage vorher", tage: [a, b].map(d => werktageVor(d, 5)) };
    }
    const m = s.frist ? jeStart(W.fristen.find(f => f.id === s.frist).m, start) : s.m;
    if (!m) return { text: s.zeit || "", tage: [] };
    return { text: start || !s.zeit ? monateText(start, m) : s.zeit, tage: [], von: start && monatsBeginn(start, m[0]), bis: start && plusTage(monatsBeginn(start, m[1] + 1), -1) };
  }
  const eindeutig = l => [...new Map(l.map(d => [+d, d])).values()].sort((a, b) => a - b);

  /* ---------- Bausteine ---------- */
  const beleg = q => { const [id, s, t] = q.split("|"); return `<a class="rf-s" href="#" data-buch="ref-${esc(id)}|${esc(s)}" data-tip="${esc(dokVon(id)?.titel)}">${t ? esc(t) + ", " : ""}S. ${esc(s)}</a>`; };
  const belege = l => (l || []).length ? `<span class="rf-belege">${l.map(beleg).join("")}</span>` : "";
  const dokAttr = e => e.word ? `href="${esc(e.word)}" download` : `href="#" data-buch="ref-${esc(e.id)}|${e.start || 1}"`;
  const dokChip = id => { const e = dokVon(id); return e ? `<a class="rf-dok" ${dokAttr(e)}>${e.word ? SVG.word : e.form ? SVG.form : SVG.dok}<span>${esc(e.titel)}${D.eintraege.some(x => x !== e && x.titel === e.titel) ? ` · ${esc(D.kategorien.find(k => k.id === e.kat).name.replace("Fachseminar ", ""))}` : ""}</span></a>` : ""; };
  const appChip = ([t, h]) => h === "suche" ? `<button type="button" class="rf-app" data-suche-auf>${SVG.lupe}<span>${esc(t)}</span></button>` : `<a class="rf-app" href="${esc(h)}"><span>${esc(t)}</span>${SVG.weiter}</a>`;
  const linkChip = ([t, u]) => `<a class="rf-app aussen" href="${esc(u)}" target="_blank" rel="noopener"><span>${esc(t)}</span>${SVG.link}</a>`;
  const chips = s => { const h = (s.app || []).map(appChip).join("") + (s.links || []).map(linkChip).join("") + (s.dok || []).map(dokChip).join(""); return h ? `<div class="rf-chips">${h}</div>` : ""; };
  const zeile = e => {
    const meta = e.word ? "Word-Vorlage" : `${e.seiten} S.${e.form ? " · ausfüllbar" : ""}`;
    const extra = e.form ? `<a class="rf-k" href="referendariat/${esc(e.id)}.pdf" target="_blank" rel="noopener" aria-label="Ausfüllen" data-tip="Im PDF-Betrachter ausfüllen">${SVG.stift}</a>`
      : e.word ? "" : `<a class="rf-k" href="referendariat/${esc(e.id)}.pdf" download aria-label="Herunterladen" data-tip="Herunterladen">${SVG.runter}</a>`;
    return `<div class="rf-zeile"><a class="rf-z" ${dokAttr(e)}><span class="rf-i">${e.word ? SVG.word : e.form ? SVG.form : SVG.dok}</span><span class="rf-t"><b>${esc(e.titel)}</b><small>${meta}</small></span></a>${extra}</div>`;
  };
  const kasten = (id, an, name) => `<button type="button" class="rf-haken" role="checkbox" aria-checked="${!!an}" aria-label="${esc(name)}" data-an="${esc(id)}">${SVG.haken}</button>`;
  const suchfeld = (wert, platz) => `<label class="rf-such">${SVG.lupe}<input type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" aria-label="${platz}" placeholder="${platz}" value="${esc(wert || "")}"></label>`;
  /* art: "" breites Bild, "q" kleiner Ausschnitt, "karte" am Handy der Ausschnitt */
  const bild = (id, art = "") => { const il = window.Themenbild?.von({ fach: "referendariat", id }); return !il ? "" : art === "karte" ? `<picture><source media="(max-width:700px)" srcset="${il.q}"><img src="${il.src}" alt=""></picture>` : `<img src="${art === "q" ? il.q : il.src}" alt=""${art === "q" ? ' loading="lazy"' : ""}>`; };
  const farbe = id => `style="--k:${FARBE[id]}"`;
  const bildkopf = (id, innen, klasse = "") => `<header class="gk rf-f ${klasse}" ${farbe(id)}><div class="gk-text">${innen}</div><div class="gk-bild il">${bild(id)}</div></header>`;
  const balken = (n, von) => `<span class="rf-balken"><i style="width:${100 * n / von}%"></i></span>`;
  const stationskopf = (id, satz, mehr = "") => bildkopf(id, `<h1>${esc(NAV.find(n => n[0] === id)[1])}</h1><p>${esc(satz)}</p>${mehr}`);
  /* Kennungen der Schritte zum Abhaken; was regelmäßig wiederkehrt (immer), zählt nicht mit */
  const kennungen = id => id === "entwurf" ? W.entwurf.teile.map(t => "entwurf/" + t.id) : (W.stationen.find(s => s.id === id)?.schritte || []).filter(s => !s.immer).map(s => `${id}/${s.id}`);
  /* Stand im Seitenkopf und „Jetzt dran“ am ersten offenen Schritt, sobald etwas erledigt ist */
  function stand(haupt, id) {
    const an = S.lies().an || {}, alle = kennungen(id), n = alle.filter(k => an[k]).length, dran = n ? alle.find(k => !an[k]) : null;
    haupt.querySelector(".rf-stand b").textContent = n === alle.length ? "Alles erledigt" : `${n} von ${alle.length} erledigt`;
    haupt.querySelector(".rf-stand i").style.width = 100 * n / alle.length + "%";
    haupt.querySelectorAll(".dran").forEach(e => { e.classList.remove("dran"); e.querySelector(".rf-dran").remove(); });
    const e = dran && haupt.querySelector("#rf-" + CSS.escape(dran.split("/")[1])); if (!e) return n;
    e.classList.add("dran"); e.lastElementChild.insertAdjacentHTML("afterbegin", `<span class="rf-dran">Jetzt dran</span>`); return n;
  }
  const STAND = `<div class="rf-stand"><b></b>${balken(0, 1)}</div>`;
  function weiter(id) {
    const l = GRUPPEN.flatMap(g => g[1]), i = l.indexOf(id), k = (x, wort, kl) => x ? `<a class="${kl}" href="#/referendariat/${x}">${bild(x)}<span>${wort}<b>${esc(NAV.find(n => n[0] === x)[1])}</b></span></a>` : "";
    return `<nav class="rf-weiter" aria-label="Weitere Stationen">${k(l[i - 1], "Davor", "vor")}${k(l[i + 1], "Weiter mit", "nach")}</nav>`;
  }

  function haken(wurzel) {
    wurzel.addEventListener("click", e => {
      const b = e.target.closest("[data-an]"); if (!b) return;
      const an = b.getAttribute("aria-checked") !== "true";
      S.aendere(z => { z.an ||= {}; if (an) z.an[b.dataset.an] = 1; else delete z.an[b.dataset.an]; });
      b.setAttribute("aria-checked", an); b.closest(".rf-schritt, .rf-teil")?.classList.toggle("fertig", an && !b.closest(".rf-punkte"));
      wurzel.dispatchEvent(new CustomEvent("rf-haken"));
    });
  }

  /* ---------- Überblick ---------- */
  function starts() {
    const h = heute(), l = [];
    for (let j = h.getFullYear() - 2; j <= h.getFullYear() + 3; j++) for (const m of [2, 5, 8, 11]) {
      const d = new Date(j, m - 1, 1); if (d > plusTage(h, -550) && d < plusTage(h, 900)) l.push(d);
    }
    return l;
  }
  function standText(start) {
    const h = heute();
    if (h < start) { const t = Math.round((start - h) / 864e5), m = (start.getFullYear() - h.getFullYear()) * 12 + start.getMonth() - h.getMonth(); return t < 60 ? `noch ${t} ${t === 1 ? "Tag" : "Tage"} bis zum Start` : `noch ${m} Monate bis zum Start`; }
    const n = monatNr(start); return n <= 12 ? `${n}. Monat von 12` : "Die zwölf Monate sind vorbei";
  }
  const monatNr = start => { const h = heute(); return (h.getFullYear() - start.getFullYear()) * 12 + h.getMonth() - start.getMonth() + 1; };

  /* Offene Schritte mit Datum, dazu vor dem Start die Bewerbung */
  function naechste(z) {
    const start = datum(z.start), h = heute(), l = [], an = z.an || {};
    if (!start) return l;
    if (h < start) return W.stationen[0].schritte.filter(s => !an["bewerbung/" + s.id]).slice(0, 3).map(s => ({ titel: s.titel, zeit: "", zu: "bewerbung", h: `#/referendariat/bewerbung/${s.id}` }));
    for (const st of W.stationen) for (const s of st.schritte) {
      if (an[`${st.id}/${s.id}`] || s.immer) continue;
      const t = zeitVon(s, z), f = W.fristen.find(x => x.zu === st.id && x.schritt === s.id), m = f && jeStart(f.m, start);
      const tag = t.tage.find(d => d >= h);
      const bis = tag || (t.tage.length ? null : t.bis || (m && plusTage(monatsBeginn(start, m[1] + 1), -1)));
      const von = tag || t.von || (m && monatsBeginn(start, m[0]));
      if (!bis || bis < h) continue;
      l.push({ titel: s.tag ? f?.name || s.titel : s.titel, zeit: tag ? tagText(tag) : monateText(start, m || s.m), von, bis, zu: st.id, h: `#/referendariat/${st.id}/${s.id}` });
    }
    return l.sort((a, b) => (a.von > h ? a.von : h) - (b.von > h ? b.von : h) || a.bis - b.bis).slice(0, 3);
  }

  function fahrplan(z) {
    const start = datum(z.start), n = start ? monatNr(start) : 0;
    const spalten = [...Array(12)].map((_, i) => { const d = start && monatsBeginn(start, i + 1); return `<span class="${n === i + 1 ? "jetzt" : ""}">${start ? MONATE[d.getMonth()].slice(0, 3) : i + 1}</span>`; }).join("");
    const STD = ["Hospitation", "angeleitet", "selbstständig"];
    const phasen = W.phasen.map(p => `<div class="rf-phase" style="grid-column:${p.m[0]}/${p.m[1] + 1}">${p.h.map((x, i) => x ? `<span class="p${i}" style="flex-grow:${(x[0] + x[1]) / 2}"><b>${x[0]}–${x[1]}</b><i>${STD[i]}</i></span>` : "").join("")}</div>`).join("");
    const reihen = W.fristen.map(f => { const m = jeStart(f.m, start);
      return `<a class="rf-bahn rf-f ${f.gross ? "gross" : ""}" ${farbe(f.zu)} href="#/referendariat/${f.zu}/${f.schritt}"><span class="rf-bn">${bild(f.zu, "q")}<span>${esc(f.kurz || f.name)}</span><small>${monateText(start, m)}</small></span><span class="rf-bz"><i style="grid-column:${m[0]}/${m[1] + 1}"></i></span></a>`; }).join("");
    return `<section class="rf-plan" ${n > 0 && n <= 12 ? `style="--jetzt:${n - 1}"` : ""}>
      <div class="rf-ph"><h2>Fahrplan</h2>${belege([...W.phasenQ, "terminkette|2"])}</div>
      <p class="rf-klein">Für zwölf Monate${start ? "" : ". Die Zahlen sind die Monate des Vorbereitungsdienstes"}. Den genauen Kalender gibt das Seminar vor.</p>
      <div class="rf-gitter ${n > 0 && n <= 12 ? "laeuft" : ""}"><div class="rf-bahn kopf"><span class="rf-bn">${start ? `Ab ${MONATE[start.getMonth()]} ${start.getFullYear()}` : "Monat"}</span><span class="rf-bz">${spalten}</span></div>
      <div class="rf-bahn std"><span class="rf-bn">Stunden je Woche<small>zusammen 15 mit Hospitation</small></span><span class="rf-bz">${phasen}</span></div>${reihen}</div>
      <p class="rf-legende"><span class="p0">Hospitation</span><span class="p1">angeleiteter Unterricht</span><span class="p2">selbstständiger Unterricht</span></p></section>`;
  }

  function ueberblick(haupt) {
    const z = S.lies(), start = datum(z.start), an = z.an || {}, nl = naechste(z);
    const wahl = `<label class="rf-start"><span>Einstellungstermin</span><select><option value="">noch offen</option>${[...new Set([...starts().map(iso), ...(start ? [z.start] : [])])].sort().map(d => `<option value="${d}" ${d === z.start ? "selected" : ""}>${MONATE[datum(d).getMonth()]} ${datum(d).getFullYear()}</option>`).join("")}</select></label>`;
    const karte = (id, breit) => {
      const st = W.stationen.find(x => x.id === id), alle = kennungen(id), n = alle.filter(k => an[k]).length;
      const satz = id === "entwurf" ? "Elf Teile mit Leitfragen und Vorgaben" : id === "unterlagen" ? "Formulare, Vorgaben, Recht und Beispiele" : st.satz;
      const fuss = !alle.length ? `<span class="gest-zahl">${D.eintraege.length} Dateien</span>` : !n ? `<span class="gest-zahl">${alle.length} ${id === "entwurf" ? "Teile" : "Schritte"}</span>`
        : n === alle.length ? `<span class="gest-zahl rf-ganz">${SVG.haken}Alles erledigt</span>` : `${balken(n, alle.length)}<span class="gest-zahl" aria-label="${n} von ${alle.length} erledigt">${n} von ${alle.length}</span>`;
      return `<a class="karte gest-karte rf-karte-st rf-f${breit ? " breit" : ""}" ${farbe(id)} href="#/referendariat/${id}"><div class="kbild il">${bild(id, breit ? "" : "karte")}</div><div class="kinhalt"><h3>${esc(NAV.find(x => x[0] === id)[1])}</h3><p>${esc(satz)}</p><div class="fuss">${fuss}</div></div></a>`;
    };
    /* am Handy (zwei Spalten) füllt die erste Karte einer ungeraden Gruppe die ganze Zeile */
    const gruppen = GRUPPEN.map(([name, ids]) => `<section class="rf-grp" style="--n:${ids.length}"><h2>${esc(name)}</h2><div>${ids.map((id, i) => karte(id, ids.length % 2 && !i)).join("")}</div></section>`).join("");
    const [erst, ...dann] = nl;
    haupt.innerHTML = `<div class="seite rf-seite"><header class="rf-kopf"><div><h1>Referendariat</h1><p>${esc(start ? standText(start) : "Mit dem Einstellungstermin werden aus Monaten echte Daten.")}</p></div>${suchfeld("", "In allen Unterlagen suchen")}${wahl}</header>
      ${erst ? bildkopf(erst.zu, `<p class="rf-als">Als Nächstes</p><h2><a href="${erst.h}">${esc(erst.titel)}</a></h2>${erst.zeit ? `<p>${esc(erst.zeit)}</p>` : ""}${dann.length ? `<div class="rf-dann">${dann.map(x => `<a class="rf-f" ${farbe(x.zu)} href="${x.h}">${bild(x.zu, "q")}<span><b>${esc(x.titel)}</b>${x.zeit ? `<small>${esc(x.zeit)}</small>` : ""}</span></a>`).join("")}</div>` : ""}`, "rf-next") : ""}
      <nav class="rf-gruppen" aria-label="Stationen">${gruppen}</nav>${fahrplan(z)}</div>`;
    haupt.querySelector(".rf-start select").onchange = e => { S.aendere(x => { if (e.target.value) x.start = e.target.value; else delete x.start; }); ueberblick(haupt); };
    const f = haupt.querySelector(".rf-such input");
    f.onkeydown = e => { if (e.key === "Enter" && f.value.trim()) { suchwort = f.value.trim(); location.hash = "#/referendariat/unterlagen"; } };
  }

  /* ---------- Station ---------- */
  function schrittHtml(st, s, z) {
    const id = `${st.id}/${s.id}`, an = z.an || {}, t = zeitVon(s, z);
    const li = s.liste ? s.abhaken && !s.mehrfach ? `<ul class="rf-punkte">${s.liste.map((x, i) => `<li>${kasten(`${id}/${i}`, an[`${id}/${i}`], x)}<span>${esc(x)}</span></li>`).join("")}</ul>`
      : `<${s.nummern ? "ol" : "ul"} class="rf-liste">${s.liste.map(x => `<li>${esc(x)}</li>`).join("")}</${s.nummern ? "ol" : "ul"}>` : "";
    const zeit = t.text || t.tage.length ? `<p class="rf-zeit">${esc(t.text)}${t.tage.length ? `<b>${t.tage.map(tagText).join(" und ")}</b>` : ""}</p>` : "";
    return `<li class="rf-schritt ${an[id] ? "fertig" : ""} ${s.immer ? "immer" : ""}" id="rf-${esc(s.id)}">${s.immer ? `<span class="rf-punkt"></span>` : kasten(id, an[id], s.titel + " erledigt")}
      <div>${zeit}<h3>${esc(s.titel)}</h3><p>${esc(s.text)}</p>${li}${s.tabelle ? tabelle(W[s.tabelle]) : ""}${belege(s.q)}${chips(s)}</div></li>`;
  }
  const tabelle = t => `<div class="rf-tab"><b>${esc(t.titel)}</b><table><thead><tr>${t.kopf.map(k => `<th>${esc(k)}</th>`).join("")}</tr></thead><tbody>${t.zeilen.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table><small>${esc(t.fuss)} <a href="${esc(t.url)}" target="_blank" rel="noopener">Folien öffnen</a></small></div>`;

  function station(haupt, st, ziel) {
    const z = S.lies();
    const termine = st.termine ? `<div class="rf-termine">${st.termine.map(k => `<label><span>${TERMIN_NAMEN[k]}</span><input type="date" data-termin="${k}" value="${esc(z.termine?.[k] || "")}"></label>`).join("")}</div>` : "";
    haupt.innerHTML = `<div class="seite rf-seite rf-f" ${farbe(st.id)}>${stationskopf(st.id, st.satz, STAND + termine)}
      <div class="rf-zwei"><div class="rf-haupt"><ol class="rf-schritte"></ol></div>
      <aside class="rf-seitlich"><section><h2>Gut zu wissen</h2><dl>${st.wissen.map((w, i) => `<div id="rf-w${i}"><dt>${esc(w.titel)}</dt><dd>${esc(w.text)}${belege(w.q)}</dd></div>`).join("")}</dl></section>
      <section><h2>Unterlagen</h2><div class="rf-dokliste">${st.dok.map(dokChip).join("")}${st.id === "ausbildung" ? ratgeber().map(h => `<a class="rf-dok" href="#/zeitschriften/${esc(h.id)}">${SVG.dok}<span>${esc(h.titel)}</span></a>`).join("") : ""}</div></section></aside>
      ${st.werkzeuge ? `<div class="rf-werke">${st.werkzeuge.map(w => `<section class="rf-werk" id="rf-${w}" data-werk="${w}"></section>`).join("")}</div>` : ""}</div>${weiter(st.id)}</div>`;
    const ol = haupt.querySelector(".rf-schritte"), male = () => { const n = S.lies(); ol.innerHTML = st.schritte.map(s => schrittHtml(st, s, n)).join(""); stand(haupt, st.id); };
    male(); haken(haupt); haupt.addEventListener("rf-haken", () => stand(haupt, st.id));
    haupt.querySelectorAll("[data-termin]").forEach(i => i.onchange = () => {
      S.aendere(x => { x.termine ||= {}; if (datum(i.value)) x.termine[i.dataset.termin] = i.value; else delete x.termine[i.dataset.termin]; }); male();
    });
    const WERK = { ablauf, bild: e => leistungsbild(e, st.bild || "praktisch"), note: notenrechner, fragen: uebung };
    haupt.querySelectorAll("[data-werk]").forEach(e => WERK[e.dataset.werk](e));
    zeigeStelle(haupt, ziel);
  }
  const ratgeber = () => (window.Portal?.hefte() || []).filter(h => h.reihe === "bp" && /referendar/i.test(h.titel));   // nur mit Code geladen
  function zeigeStelle(haupt, ziel) {
    const e = ziel && haupt.querySelector("#rf-" + CSS.escape(ziel)); if (!e) return;
    requestAnimationFrame(() => { e.scrollIntoView({ block: "center" }); e.classList.add("blitz"); setTimeout(() => e.classList.remove("blitz"), 1800); });
  }

  /* ---------- Entwurf ---------- */
  function entwurf(haupt, ziel) {
    const E = W.entwurf, z = S.lies(), an = z.an || {};
    const teil = (t, i) => { const id = "entwurf/" + t.id;
      return `<li class="rf-teil ${an[id] ? "fertig" : ""}" id="rf-${t.id}">${kasten(id, an[id], t.name + " fertig")}<div><h3><i>${i + 1}</i>${esc(t.name)}</h3><p>${esc(t.text)}</p>
        ${t.zitat ? `<blockquote>${esc(t.zitat)}</blockquote><button type="button" class="rf-app" data-kopie>${SVG.kopie}<span>Wortlaut kopieren</span></button>` : ""}
        ${t.liste ? `<ul class="rf-liste">${t.liste.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${belege(t.q)}${chips(t)}</div></li>`; };
    haupt.innerHTML = `<div class="seite rf-seite rf-f" ${farbe("entwurf")}>${stationskopf("entwurf", "Für Lehrprobe und praktische Prüfung gelten dieselben Vorgaben.", STAND + `<button type="button" class="rf-neu" data-neu>Neu beginnen</button>`)}
      <div class="rf-zwei"><div class="rf-haupt"><ol class="rf-schritte rf-teile">${E.teile.map(teil).join("")}</ol></div>
      <aside class="rf-seitlich"><section><h2>Form</h2><dl class="rf-form">${E.form.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>${belege(E.formQ)}</section>
      <section><h2>In der App schreiben</h2><p class="rf-klein">Die Stundenplanung gibt einen Word-Entwurf nach der Gliederung des Studienseminars aus.</p><div class="rf-chips">${appChip(["Stunde planen", "#/gestalten/planung"])}</div></section>
      <section><h2>Beispiele und Vorgaben</h2><div class="rf-dokliste">${E.beispiele.map(dokChip).join("")}</div></section></aside></div>${weiter("entwurf")}</div>`;
    haken(haupt);
    const zeigeStand = () => { haupt.querySelector("[data-neu]").hidden = !stand(haupt, "entwurf"); };
    zeigeStand(); haupt.addEventListener("rf-haken", zeigeStand);
    haupt.querySelector("[data-neu]").onclick = () => { S.aendere(x => { for (const t of E.teile) delete x.an["entwurf/" + t.id]; }); haupt.querySelectorAll(".rf-teil").forEach(e => { e.classList.remove("fertig"); e.querySelector(".rf-haken").setAttribute("aria-checked", "false"); }); zeigeStand(); };
    const k = haupt.querySelector("[data-kopie]");
    k.onclick = async () => { try { await navigator.clipboard.writeText(E.teile.find(t => t.zitat).zitat); k.lastElementChild.textContent = "Kopiert"; } catch { k.lastElementChild.textContent = "Kopieren nicht möglich"; } setTimeout(() => k.lastElementChild.textContent = "Wortlaut kopieren", 1800); };
    zeigeStelle(haupt, ziel);
  }

  /* ---------- Werkzeuge ---------- */
  function ablauf(e) {
    const uhr = m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`, min = s => { const [h, m] = (s || "").split(":").map(Number); return Number.isFinite(h + m) ? h * 60 + m : null; };
    const a = S.lies().ablauf || {};
    e.innerHTML = `<div class="rf-wk"><div><h2>Ablauf des Tages</h2><p>Zeiten nach dem Zeitplan des Seminars, mit der vollen Besprechungszeit gerechnet. ${belege(W.ablauf.q)}</p></div>
      <div class="rf-termine"><label><span>Beginn Fach 1</span><input type="time" value="${esc(a.f1 || "08:00")}"></label><label><span>Beginn Fach 2</span><input type="time" value="${esc(a.f2 || "08:45")}"></label></div></div><ol class="rf-uhr"></ol>`;
    const [i1, i2] = e.querySelectorAll("input");
    const male = () => {
      const s1 = min(i1.value), s2 = min(i2.value); if (s1 == null || s2 == null) return;
      const eng = s2 < s1 + 45; let t = s1;
      e.querySelector(".rf-uhr").innerHTML = (eng ? `<li class="rf-warn">Fach 2 beginnt, bevor die 45 Minuten von Fach 1 vorbei sind.</li>` : "") + W.ablauf.zeilen.map(([n, d, art], i) => { if (i === 1) t = s2; const v = t; t += d; return `<li class="${art === "p" ? "pause" : ""}"><b>${uhr(v)}</b><span>${esc(n)}</span><small>${art === "max" ? "höchstens " : ""}${d} min</small></li>`; }).join("") + `<li class="ende"><b>${uhr(t)}</b><span>Spätestes Ende nach diesem Plan</span></li>`;
    };
    i1.onchange = i2.onchange = () => { S.aendere(z => z.ablauf = { f1: i1.value, f2: i2.value }); male(); }; male();
  }

  async function leistungsbild(e, art) {
    e.innerHTML = `<h2>Woran die Note hängt</h2>`;
    let B; try { B = (await hole("referendariat-bilder"))[art]; } catch { e.innerHTML += `<p class="rf-klein">Das Leistungsbild lässt sich gerade nicht laden.</p>`; return; }
    let n = 1;
    const male = () => {
      e.innerHTML = `<div class="rf-wk"><div><h2>Woran die Note hängt</h2><p>Wortlaut der Leistungsbilder. Eine Note wählen und lesen, was dafür erwartet wird. ${belege([`leistungsbilder-${art}|1`])}</p></div>
        <div class="rf-noten" role="group" aria-label="Note">${NOTEN.slice(1).map((x, i) => `<button type="button" aria-pressed="${n === i + 1}" data-n="${i + 1}"><b>${i + 1}</b><small>${x}</small></button>`).join("")}</div></div>
        <div class="rf-bild">${B.map(t => `<section><h3>${esc(t.name)}</h3><dl>${t.zeilen.map(z => z.gruppe ? `<h4>${esc(z.gruppe[0].toUpperCase() + z.gruppe.slice(1))}</h4>` : `<div><dt>${esc(z.i)}</dt><dd>${esc(z.n[n - 1])}</dd></div>`).join("")}</dl></section>`).join("")}</div>`;
      e.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { n = +b.dataset.n; male(); e.querySelector(`[data-n="${n}"]`).focus({ preventScroll: true }); });
    };
    male();
  }

  /* § 27: (5 × Vornote + 3 × Ø der Prüfungslehrproben + beide mündlichen Teilprüfungen) / 10; zweite Dezimale fällt weg, bis ,5 schlechter, ab ,6 besser */
  const noteAus = p => p >= 14 ? 1 : p >= 11 ? 2 : p >= 8 ? 3 : p >= 5 ? 4 : p >= 2 ? 5 : 6;
  function gesamt({ v, p1, p2, m1, m2 }) {
    const zehntel = Math.floor((10 * v + 3 * (p1 + p2) + 2 * (m1 + m2)) / 2), punkte = Math.floor(zehntel / 10) + (zehntel % 10 >= 6 ? 1 : 0), note = noteAus(punkte);
    const N = { v: noteAus(v), p: [p1, p2].map(noteAus), m: [m1, m2].map(noteAus) }, gruende = [];
    const andereSchwach = i => N.p[1 - i] >= 4;
    if (note >= 5) gruende.push("Die Gesamtnote ist schlechter als ausreichend.");
    if (N.p.concat(N.m).includes(6)) gruende.push("Eine Prüfungslehrprobe oder mündliche Teilprüfung ist ungenügend.");
    if (N.v === 5 && [0, 1].some(i => N.p[i] === 5 && andereSchwach(i))) gruende.push("Vornote und eine Prüfungslehrprobe sind mangelhaft und die andere ist nicht besser als ausreichend.");
    if (N.m.includes(5) && [0, 1].some(i => N.p[i] === 5 && andereSchwach(i))) gruende.push("Eine Prüfungslehrprobe und eine mündliche Teilprüfung sind mangelhaft und die andere Prüfungslehrprobe ist nicht besser als ausreichend.");
    return { zehntel, punkte, note, gruende };
  }
  function notenrechner(e) {
    const F = [["v", "Vornote", "zählt fünffach"], ["p1", "1. Prüfungslehrprobe", "zusammen dreifach"], ["p2", "2. Prüfungslehrprobe", "zusammen dreifach"], ["m1", "1. mündliche Teilprüfung", "einfach"], ["m2", "2. mündliche Teilprüfung", "einfach"]];
    const w = { ...(S.lies().note || {}) };
    e.innerHTML = `<div class="rf-wk"><div><h2>Gesamtnote ausrechnen</h2><p>Punkte von 0 bis 15 eintragen. ${belege(W.note.q)}</p></div></div><div class="rf-rechner"><div class="rf-felder">${F.map(([k, n, g]) => `<label><span>${n}<small>${g}</small></span><select data-k="${k}"><option value="">–</option>${[...Array(16)].map((_, i) => 15 - i).map(p => `<option value="${p}" ${w[k] === p ? "selected" : ""}>${p} · ${NOTEN[noteAus(p)]}</option>`).join("")}</select></label>`).join("")}</div><output class="rf-erg" aria-live="polite"></output></div>`;
    const male = () => {
      const o = e.querySelector("output"), fehlt = F.filter(([k]) => w[k] == null).length;
      if (fehlt) { o.className = "rf-erg leer"; o.innerHTML = `<span>${fehlt === 5 ? "Alle fünf Werte eintragen" : `Noch ${fehlt} ${fehlt === 1 ? "Wert" : "Werte"}`}</span>`; return; }
      const g = gesamt(w); o.className = "rf-erg " + (g.gruende.length ? "nein" : "ja");
      o.innerHTML = `<b>${NOTEN[g.note]}</b><span>${g.punkte} Punkte, Durchschnitt ${Math.floor(g.zehntel / 10)},${g.zehntel % 10}</span>${g.gruende.length ? `<strong>Nicht bestanden</strong><small>${g.gruende.join(" ")}</small>` : `<strong>Bestanden</strong>`}`;
    };
    e.querySelectorAll("select").forEach(s => s.onchange = () => { if (s.value === "") delete w[s.dataset.k]; else w[s.dataset.k] = +s.value; S.aendere(z => z.note = { ...w }); male(); }); male();
  }

  /* Übungsfragen: Erschließungsfragen der inhaltlichen Schwerpunkte. Gleiche Fragen stehen in mehreren Fächern, deshalb zählt der Wortlaut. */
  const kennung = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  async function uebung(e) {
    e.innerHTML = `<h2>Fragen üben</h2>`;
    let Q; try { Q = await hole("referendariat-fragen"); } catch { e.innerHTML += `<p class="rf-klein">Die Fragen lassen sich gerade nicht laden.</p>`; return; }
    const z = S.lies().uebung || {}, w = { fach: Q.some(f => f.id === z.fach) ? z.fach : Q[0].id, feld: z.feld || 0 };
    let akt = null;
    e.innerHTML = `<div class="rf-wk"><div><h2>Fragen üben</h2><p>Erschließungsfragen des Seminars zu den Handlungsfeldern. Laut antworten, danach mit den inhaltlichen Bezügen vergleichen.</p></div>
      <div class="rf-termine"><label><span>Fach</span><select data-w="fach">${Q.map(f => `<option value="${esc(f.id)}">${esc(f.fach)}</option>`).join("")}</select></label><label><span>Handlungsfeld</span><select data-w="feld"></select></label></div></div><div class="rf-karte"></div>`;
    const [sf, sh] = e.querySelectorAll("select"), karte = e.querySelector(".rf-karte");
    const F = () => Q.find(f => f.id === w.fach), pool = () => F().felder.filter(h => !w.feld || h.nr === w.feld).flatMap(h => h.fragen.map(([t, s]) => ({ t, s, h, k: kennung(t) })));
    const felder = () => { if (w.feld && !F().felder.some(h => h.nr === w.feld)) w.feld = 0; sf.value = w.fach; sh.innerHTML = `<option value="0">Alle Handlungsfelder</option>` + F().felder.map(h => `<option value="${h.nr}" ${h.nr === w.feld ? "selected" : ""}>${h.nr}. ${esc(h.titel)}</option>`).join(""); };
    const sitzt = () => S.lies().uebung?.sitzt || {};
    const neu = () => { const p = pool(), ok = sitzt(), offen = p.filter(x => !ok[x.k] && x.k !== akt?.k), l = offen.length ? offen : p.filter(x => x.k !== akt?.k); akt = l[Math.floor(Math.random() * l.length)] || p[0]; male(); };
    const male = () => {
      const p = pool(), ok = sitzt(), n = p.filter(x => ok[x.k]).length, notiz = S.lies().uebung?.notiz?.[akt.k] || "";
      karte.innerHTML = `<p class="rf-kf">Handlungsfeld ${akt.h.nr} · ${esc(akt.h.titel)}${belege([`${w.fach}|${akt.s}`])}</p><h3>${esc(akt.t)}</h3>
        <details><summary>Inhaltliche Bezüge zum Handlungsfeld</summary><ul class="rf-liste">${akt.h.bezuege.map(b => `<li>${esc(b)}</li>`).join("")}</ul></details>
        <label class="rf-notiz"><span>Eigene Stichpunkte</span><textarea rows="3">${esc(notiz)}</textarea></label>
        <div class="rf-kn"><button type="button" class="rf-knopf" data-k="weiter">Nächste Frage</button><button type="button" class="rf-knopf leise" data-k="sitzt" aria-pressed="${!!ok[akt.k]}">${SVG.haken}<span>Sitzt</span></button><small>${n} von ${p.length} sitzen</small></div>`;
      karte.querySelector('[data-k="weiter"]').onclick = neu;
      karte.querySelector('[data-k="sitzt"]').onclick = () => { const an = !sitzt()[akt.k]; S.aendere(x => { const u = x.uebung ||= {}; u.sitzt ||= {}; if (an) u.sitzt[akt.k] = 1; else delete u.sitzt[akt.k]; }); if (an) neu(); else male(); };
      karte.querySelector("textarea").oninput = ev => S.aendere(x => { const u = x.uebung ||= {}; u.notiz ||= {}; if (ev.target.value.trim()) u.notiz[akt.k] = ev.target.value; else delete u.notiz[akt.k]; });
    };
    const merke = () => S.aendere(x => Object.assign(x.uebung ||= {}, w));
    sf.onchange = () => { w.fach = sf.value; felder(); merke(); akt = null; neu(); };
    sh.onchange = () => { w.feld = +sh.value; merke(); akt = null; neu(); };
    felder(); neu();
  }

  /* ---------- Unterlagen ---------- */
  let suchwort = "";
  const glatt = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss");
  let seiten = null;   // [{ id, s, roh, n }] – erst beim ersten Suchen geladen, der große Bildungsplan danach
  const seitenListe = d => Object.entries(d).flatMap(([id, t]) => t.map((roh, i) => ({ id, s: i + 1, roh, n: glatt(roh) })).filter(x => x.n));
  function seitenLaden(fertig) {
    if (seiten) return;
    seiten = { l: [], da: 0 };
    ["referendariat-text", "referendariat-text-bildungsplan"].reduce((v, n) => v.then(() => hole(n)).then(d => { seiten.l = seiten.l.concat(seitenListe(d)); seiten.da++; fertig(); }), Promise.resolve())
      .catch(() => { seiten.fehler = true; fertig(); });
  }
  /* Die geglättete Fassung kann kürzer oder länger sein als das Original (ß → ss), deshalb wird die Stelle im Original gesucht */
  function ausschnitt(roh, w) {
    const klein = [...roh].map(glatt), pos = []; let g = ""; klein.forEach((c, i) => { for (let k = 0; k < c.length; k++) pos.push(i); g += c; });
    const zeichen = [...roh], treffer = w.map(x => g.indexOf(x)).filter(i => i >= 0), mitte = pos[Math.min(...treffer)] || 0;
    let a = Math.max(0, mitte - 60), b = Math.min(zeichen.length, mitte + 130);   // an Wortgrenzen schneiden
    while (a > 0 && a < mitte && zeichen[a - 1] !== " ") a++;
    while (b < zeichen.length && b > mitte + 90 && zeichen[b] !== " ") b--;
    const an = new Uint8Array(zeichen.length);
    for (const x of w) for (let i = g.indexOf(x); i >= 0; i = g.indexOf(x, i + x.length)) for (let k = i; k < i + x.length; k++) an[pos[k]] = 1;
    let h = ""; for (let i = a; i < b; i++) { if (an[i] && (i === a || !an[i - 1])) h += "<mark>"; h += esc(zeichen[i]); if (an[i] && (i === b - 1 || !an[i + 1])) h += "</mark>"; }
    return (a ? "… " : "") + h + (b < zeichen.length ? " …" : "");
  }

  function unterlagen(haupt, kat) {
    const name = e => e.gruppe ? `${e.gruppe} ${e.kurz}` : e.titel;
    const inKat = k => [...D.eintraege.filter(e => e.kat === k), ...(D.auch || []).filter(a => a.kat === k).map(a => dokVon(a.id)).filter(Boolean)];
    const kats = D.kategorien.filter(k => inKat(k.id).length), akt = kats.find(k => k.id === kat);
    haupt.innerHTML = `<div class="seite rf-seite rf-f" ${farbe("unterlagen")}>${stationskopf("unterlagen", "Dateien des Studienseminars Erfurt, Recht und Bildungspläne", suchfeld(suchwort, "In Titeln und im Text suchen"))}
      <div class="rf-ablage"><nav class="rf-kats" aria-label="Bereiche"><a href="#/referendariat/unterlagen" class="${akt ? "" : "aktiv"}">Alle<small>${D.eintraege.length}</small></a>${kats.map(k => `<a href="#/referendariat/unterlagen/${k.id}" class="${k === akt ? "aktiv" : ""}">${esc(k.name)}<small>${inKat(k.id).length}</small></a>`).join("")}</nav><div class="rf-funde"></div></div></div>`;
    const ziel = haupt.querySelector(".rf-funde"), feld = haupt.querySelector(".rf-such input");
    const liste = () => (akt ? [akt] : kats).map(k => {
      const es = inKat(k.id), gr = new Map(); es.filter(e => e.gruppe).forEach(e => gr.set(e.gruppe, [...(gr.get(e.gruppe) || []), e]));
      const links = D.links?.[k.id] || [], hinweis = D.hinweise?.[k.id];
      return `<section class="rf-kat"><h2>${esc(k.name)}</h2>${hinweis || links.length ? `<p class="rf-klein">${esc(hinweis || "")}</p>${links.length ? `<div class="rf-chips">${links.map(l => linkChip([l.text, l.url])).join("")}</div>` : ""}` : ""}
        <div class="rf-dateien">${es.filter(e => !e.gruppe).map(zeile).join("")}</div>${[...gr].map(([n, l]) => `<div class="rf-gruppe"><b>${esc(n)}</b><div class="rf-chips">${l.map(e => `<a class="rf-dok" ${dokAttr(e)}><span>${esc(e.kurz)}</span></a>`).join("")}</div></div>`).join("")}</section>`;
    }).join("");
    const offen = new Set();
    const suche = () => {
      const w = [...new Set(glatt(feld.value).split(/\s+/).filter(x => x.length > 1))]; suchwort = feld.value.trim();
      if (!w.length) { ziel.innerHTML = liste(); return; }
      const katName = e => D.kategorien.find(k => k.id === e.kat).name, erlaubt = akt ? new Set(inKat(akt.id)) : null;
      const titel = D.eintraege.filter(e => (!erlaubt || erlaubt.has(e)) && (t => w.every(x => t.includes(x)))(glatt(name(e) + " " + katName(e))));
      seitenLaden(() => { if (feld.isConnected && suchwort) suche(); });
      const je = new Map();
      for (const p of seiten.l) if (w.every(x => p.n.includes(x)) && (!erlaubt || erlaubt.has(dokVon(p.id)))) je.set(p.id, [...(je.get(p.id) || []), p]);
      const treffer = p => `<a class="rf-fund" href="#" data-buch="ref-${p.id}|${p.s}"><b>S. ${p.s}</b><span>${ausschnitt(p.roh, w)}</span></a>`;
      /* kurze Unterlagen mit vielen Treffern zuerst: Anteil der Seiten mit Treffer, Titel zählt extra */
      const text = [...je].map(([id, l]) => ({ e: dokVon(id), l, g: l.length / Math.sqrt(dokVon(id).seiten) + (titel.includes(dokVon(id)) ? 5 : 0) })).sort((a, b) => b.g - a.g);
      const n = text.reduce((s, x) => s + x.l.length, 0);
      const laedt = seiten.fehler ? "Die Suche im Text ist gerade nicht möglich." : seiten.da < 1 ? "Die Texte werden geladen …" : seiten.da < 2 ? "Der Bildungsplan wird noch geladen …" : "";
      ziel.innerHTML = `${titel.length ? `<section class="rf-kat"><h2>Im Titel</h2><div class="rf-dateien">${titel.map(e => zeile({ ...e, titel: name(e) })).join("")}</div></section>` : ""}
        ${text.length ? `<section class="rf-kat"><h2>Im Text <small>${n} ${n === 1 ? "Seite" : "Seiten"}</small></h2>${text.map(x => `<div class="rf-fd"><h3>${esc(name(x.e))}</h3>${x.l.slice(0, offen.has(x.e.id) ? 200 : 3).map(treffer).join("")}${x.l.length > 3 && !offen.has(x.e.id) ? `<button type="button" class="rf-mehr" data-mehr="${x.e.id}">${x.l.length === 4 ? "1 weitere Seite" : `${x.l.length - 3} weitere Seiten`}</button>` : ""}</div>`).join("")}</section>` : ""}
        ${laedt ? `<p class="rf-klein">${laedt}</p>` : !titel.length && !text.length ? `<p class="rf-klein">Nichts gefunden${akt ? ` in „${esc(akt.name)}“` : ""}.</p>` : ""}`;
    };
    ziel.onclick = e => { const b = e.target.closest("[data-mehr]"); if (b) { offen.add(b.dataset.mehr); suche(); } };
    let t; feld.oninput = () => { clearTimeout(t); offen.clear(); t = setTimeout(suche, 160); };
    suche();
  }

  /* ---------- Einstieg ---------- */
  async function zeige(haupt, unterleiste, seite = "", ziel = "") {
    await laden();
    seite = ALT[seite] || seite; if (!NAV.some(n => n[0] === seite)) seite = "";
    unterleiste(NAV.map(([id, n]) => `<a href="#/referendariat${id ? "/" + id : ""}" class="ul-l ${id === seite ? "aktiv" : ""}">${esc(n)}</a>`).join(""));
    if (seite !== "unterlagen") suchwort = "";
    const wurzel = document.createElement("div"); haupt.replaceChildren(wurzel);   // eigener Knoten, damit Ereignisse mit der Seite verschwinden
    if (!seite) ueberblick(wurzel);
    else if (seite === "entwurf") entwurf(wurzel, ziel);
    else if (seite === "unterlagen") unterlagen(wurzel, ziel);
    else station(wurzel, W.stationen.find(s => s.id === seite), ziel);
    wurzel.addEventListener("click", e => { if (e.target.closest("[data-suche-auf]")) document.querySelector("#kSuche")?.click(); });
  }

  window.Referendariat = { zeige, laden, gesamt, werktageVor: (d, n) => iso(werktageVor(datum(d), n)) };
})();
