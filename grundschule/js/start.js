/* Startseite: ohne Widgets Datum, Suche, „Weiterarbeiten“ und Fächer als Symbole mittig; mit Widgets das Raster und die Fächer als schwebende Leiste unten.
   Widgets: Kalender (Woche, Monat, Agenda), Als Nächstes, Weiterarbeiten, Gerade dran, Zu erledigen, Idee für zwischendurch,
   Bis zu den Ferien, Arbeitsblätter (Stapel), Zettel, Schnellstart, Merkliste. Größe S/M/L (4/8/12 Spalten), Reihenfolge per Ziehen, Einstellungen je Widget
   (z. B. Kalender-Ansicht) werden gemerkt: localStorage „gsp.start“. Daten aus Stunden- und Jahresplanung (js/planung*.js, jahr.js). */
(() => {
  const LS = "gsp.start";
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
  const IC = {
    such: ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'), plus: ic("M12 5v14M5 12h14"), links: ic("M15 6l-6 6 6 6"), rechts: ic("M9 6l6 6-6 6"),
    haken: ic("M5 12.5l4.5 4.5L19 7"), play: ic("M8 5.5v13l10.5-6.5z"), regler: ic('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M18 18h2"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>'),
    kal: ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'), blatt: ic("M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6"),
    wuerfel: ic('<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/>'),
    sonne: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>'),
    griff: ic('<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>'),
    weg: ic("M6 6l12 12M18 6L6 18"), mehr: ic('<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>'),
    merk: ic("M6 3h12v18l-6-4-6 4z"), ordner: ic("M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"),
    tafel: ic('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20l4-4 4 4M7 9h6M7 12h4"/>'),
    liste: ic("M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"), zettel: ic('<path d="M5 4h14v10l-6 6H5z"/><path d="M19 14h-6v6"/>'), blitz: ic("M13 3L5 13.5h6L10 21l8-10.5h-6z"),
    druck: ic('<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>'), stift: ic("M4 20h4L19 9l-4-4L4 16zM14 6l4 4"), bild: ic('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 15c3-3 5.5-3.5 8-1.5s5 1.5 10-3"/>'), baustein: ic('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/><path d="M16.5 4v7M13 7.5h7"/>'), stern: ic("M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"),
  };
  const FN = { mathe: "Mathe", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken" };
  const WT = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"], WT_L = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  const MON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const datum = s => new Date(s + "T12:00");
  const plus = (s, n) => iso(new Date(datum(s).getTime() + n * 864e5));
  const montag = s => { const d = datum(s); return plus(s, -((d.getDay() + 6) % 7)); };
  const kurz = s => { const d = datum(s); return `${d.getDate()}.${d.getMonth() + 1}.`; };
  const min = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ""); return m ? +m[1] * 60 + +m[2] : null; };
  const jetztMin = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); };
  const heute = () => iso(new Date());

  let S = { w: [] };
  const laden = () => { try { S = { w: [], ...JSON.parse(localStorage.getItem(LS)) }; } catch { S = { w: [] }; }
    /* „Weiterarbeiten“ ist von Anfang an aus. Bis 29.12.2026 kam es ungefragt vorn dazu (weiter: 1): das einmal zurücknehmen */
    if (S.weiter === 1) { const [a, ...r] = S.w; if (a?.id === "weiter" && a.g === W.weiter.std && r.length) S.w = r; S.weiter = 2; S.reihe = S.w.some(w => w.id === "weiter"); speichern(); } };
  const speichern = () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch { } };
  let C, el, bearbeiten = false, plan = null;
  const sitzung = {}; // Blättern im Kalender (nicht gespeichert)

  /* ---------- Planung im Hintergrund laden (nur wenn ein Widget sie braucht) ---------- */
  async function planungBereit() {
    if (!plan) plan = (async () => { await C.planungLaden(); window.Planung.init({ Z: C.Z, LAENDER: C.LAENDER, thema: C.thema }); await window.PlanKlassen.kalender(); await window.Jahresplan.kalLaden();
      const k = window.PlanKlassen.aktiv(); if (k) await window.Jahresplan.laufend(k, montag(heute())); /* ordnet ältere Jahrespläne der Klasse zu (Termine) */ })();
    return plan;
  }
  const PK = () => window.PlanKlassen, PL = () => window.PL;
  const GK = () => window.GKal || { aktiv: () => false, tag: () => [], bereit() { }, abgelaufen: () => false, einstHtml: () => "", einstBinden() { }, G: "" };

  /* ---------- Widgets ---------- */
  const W = {
    kalender: { name: "Kalender", klein: "Woche, Monat oder Agenda", icon: IC.kal, std: "M", planung: true, zeichne: kalender },
    naechstes: { name: "Als Nächstes", klein: "die nächste Stunde", icon: IC.play, std: "S", planung: true, zeichne: naechstes },
    weiter: { name: "Weiterarbeiten", klein: "zuletzt Stunden, Blätter, Themen", icon: IC.blatt, std: "S", planung: true, zeichne: weiter },
    dran: { name: "Gerade dran", klein: "Themen aus dem Jahresplan", icon: IC.liste, std: "S", planung: true, zeichne: dran },
    todo: { name: "Zu erledigen", klein: "Reflexionen, ungeplante Stunden", icon: IC.haken, std: "S", planung: true, zeichne: todo },
    idee: { name: "Idee für zwischendurch", klein: "aus dem Klassenleben", icon: IC.wuerfel, std: "S", zeichne: idee },
    ferien: { name: "Bis zu den Ferien", klein: "Schultage bis zu den nächsten Ferien", icon: IC.sonne, std: "S", planung: true, zeichne: ferien },
    blaetter: { name: "Arbeitsblätter", klein: "zuletzt bearbeitet, als Stapel", icon: IC.ordner, std: "S", zeichne: blaetter },
    zettel: { name: "Zettel", klein: "deine Zettel mit Herkunft", icon: IC.zettel, std: "S", zeichne: zettel },
    schnell: { name: "Schnellstart", klein: "Blatt, Tafel, Stunde, Baustein", icon: IC.blitz, std: "S", zeichne: schnell },
    merk: { name: "Merkliste", klein: "Themen, Stunden, Blätter, Ideen", icon: IC.merk, std: "S", zeichne: merk },
  };
  const kopfW = (titel, rechts = "") => `<div class="stw-k"><h3>${titel}</h3>${rechts ? `<div class="stw-r">${rechts}</div>` : ""}</div>`;
  const ohneKlasse = () => `<a class="stw-leer" href="#/gestalten/planung">${IC.kal}<span>Klasse und Stundenplan in der Stundenplanung anlegen</span></a>`;
  const fachVon = p => PL().themaVon(p)?.fach || p.fach || "";
  const seg = (wahl, an, data) => `<div class="stw-seg">${wahl.map(([k, n]) => `<button data-${data}="${k}" class="${k === an ? "an" : ""}">${n}</button>`).join("")}</div>`;

  /* Kalender */
  async function kalender(box, w) {
    const k = PK().aktiv(), ansicht = w.ansicht || "woche";
    const schmal = matchMedia("(max-width:560px)").matches; /* am Handy: Wochentage zum Antippen, darunter die Stunden des Tages */
    const anzeige = ansicht === "woche" && schmal ? "tage" : w.g === "S" && ansicht === "woche" ? "agenda" : ansicht;
    const rechts = seg(w.g === "S" && !schmal ? [["agenda", "Agenda"], ["monat", "Monat"]] : [["woche", "Woche"], ["monat", "Monat"], ["agenda", "Agenda"]], anzeige === "tage" ? "woche" : anzeige, "ansicht") + (anzeige !== "agenda" ? `<button class="stw-p" data-blaettern="-1" aria-label="Zurück">${IC.links}</button><button class="stw-p" data-blaettern="1" aria-label="Weiter">${IC.rechts}</button>` : "") + (GK().abgelaufen() ? `<button class="stw-p gk-auf" data-gkauf aria-label="Google Kalender aktualisieren">${GK().G}</button>` : "") + `<button class="stw-p" data-kaleinst aria-label="Einstellungen">${IC.mehr}</button>`;
    if (!k) { box.innerHTML = kopfW("Kalender", rechts) + ohneKlasse(); return; }
    const alle = PK().stundenVon(k), hh = heute(), jm = jetztMin();
    const morgen = (() => { let s = plus(hh, 1); for (let i = 0; i < 30 && PK().frei(s); i++) s = plus(s, 1); return s; })();
    const zeigen = x => x.fach && (PK().istPortal(x.fach) || w.andere);
    const pill = (s, x, kurzform) => {
      const p = alle.find(q => q.datum === s && PK().nrVon(q, k) === x.nr), f = (p && fachVon(p)) || x.fach, portal = PK().istPortal(f);
      const stil = `--f:${portal ? `var(--${f})` : "#b5aea2"}`;
      if (p) {
        const vorbei = s < hh || (s === hh && min(x.bis) <= jm), jetzt = s === hh && min(x.von) <= jm && jm < min(x.bis), ref = PL().reflektiert(p);
        const t = PL().themaVon(p);
        return `<a class="stw-st ${jetzt ? "jetzt" : ""} ${portal ? "" : "andere"}" href="#/gestalten/planung/${esc(p.id)}" style="${stil}">${kurzform ? "" : `<small>${esc(x.von)}</small>`}<b>${esc(p.titel || t?.titel || PK().fachName(f))}</b>${ref ? `<i class="ok">${IC.haken}</i>` : vorbei ? `<i class="of"></i>` : ""}</a>`;
      }
      if (!portal) return `<span class="stw-st andere leer" style="${stil}">${kurzform ? "" : `<small>${esc(x.von)}</small>`}<b>${esc(PK().fachName(f))}</b></span>`;
      return `<button class="stw-st leer" data-slot="${s}|${x.nr}" style="${stil}">${kurzform ? "" : `<small>${esc(x.von)}</small>`}<b>+ ${esc(PK().fachName(f))}</b></button>`;
    };
    /* Google-Termine (nur lesen): kleine Karten im Kalender-Ton, Klick öffnet den Termin bei Google */
    const gl = (e, art) => `<a class="${art}" href="${esc(e.link)}" target="_blank" rel="noopener" style="--t:${esc(e.ton)}" data-tip="${esc([e.kal, e.ort].filter(Boolean).join(" · "))}">${art === "stw-gt" ? `${e.ganz ? "" : `<small>${esc(e.von)}</small>`}<b>${esc(e.titel)}</b>` : `<time>${e.ganz ? "ganzt." : esc(e.von)}</time><span><b>${esc(e.titel)}</b>${e.kal || e.ort ? `<small>${esc([e.kal, e.ort].filter(Boolean).join(" · "))}</small>` : ""}</span>`}</a>`;
    const gv = e => e.ganz ? -1 : (min(e.von) ?? 0);
    const neu = () => { if (box.isConnected) kalender(box, w); };
    const tag = (s, name) => { const fr = PK().frei(s), l = fr ? [] : PK().tagesStunden(k, s).filter(zeigen), g = GK().tag(s);
        return `<div class="stw-ag-h">${[name, fr ? esc(fr) : ""].filter(Boolean).join(" · ")}</div>${[...l.map(x => [min(x.von) ?? 0, x]), ...g.map(e => [gv(e), e])].sort((a, b) => a[0] - b[0]).map(([, x]) => { if (x.titel !== undefined && x.ton) return gl(x, "stw-ag gk"); const p = alle.find(q => q.datum === s && PK().nrVon(q, k) === x.nr), f = (p && fachVon(p)) || x.fach, portal = PK().istPortal(f);
          const vorbei = s === hh && min(x.bis) <= jm, jetzt = s === hh && min(x.von) <= jm && jm < min(x.bis), bald = s === hh && !jetzt && min(x.von) > jm && min(x.von) - jm <= 60;
          const t = p && PL().themaVon(p);
          return `<${p ? `a href="#/gestalten/planung/${esc(p.id)}"` : portal ? `button data-slot="${s}|${x.nr}"` : "div"} class="stw-ag ${vorbei ? "vorbei" : ""} ${jetzt || bald ? "jetzt" : ""}" style="--f:${portal ? `var(--${f})` : "#b5aea2"}"><time>${esc(x.von)}</time><span><b>${esc(p ? p.titel || t?.titel || PK().fachName(f) : PK().fachName(f))}</b><small>${esc([PK().fachName(f) !== (p?.titel || t?.titel) && p ? PK().fachName(f) : "", x.nr + ". Std."].filter(Boolean).join(" · "))}</small></span>${jetzt ? `<em>läuft</em>` : bald ? `<em>in ${min(x.von) - jm} Min.</em>` : !p && portal ? `<i class="pl">+ planen</i>` : p && PL().reflektiert(p) ? `<i class="ok">${IC.haken}</i>` : ""}</${p ? "a" : portal ? "button" : "div"}>`; }).join("") || `<div class="stw-ag-leer">${fr ? "" : "Keine Stunden"}</div>`}`; };
    let inhalt = "", titel = "";
    if (anzeige === "tage") {
      const mo = plus(montag(hh), 7 * (sitzung.kal || 0)), tage = [0, 1, 2, 3, 4].map(i => plus(mo, i));
      const wahl = [sitzung.tag, hh, morgen].find(x => tage.includes(x)) || tage[0];
      GK().bereit(mo, plus(mo, 4), neu);
      titel = `KW ${PK().kw(mo)}`;
      inhalt = `<div class="stw-tage">${tage.map(s => { const d = datum(s), n = PK().frei(s) ? 0 : PK().tagesStunden(k, s).filter(zeigen).length + GK().tag(s).length;
        return `<button data-wahl="${s}" class="${s === wahl ? "an" : ""} ${s === hh ? "heute" : ""}"><small>${WT[d.getDay()]}</small><b>${d.getDate()}</b><i class="${n ? "" : "leer"}"></i></button>`; }).join("")}</div>` + tag(wahl, "");
    } else if (anzeige === "woche") {
      const mo = plus(montag(hh), 7 * (sitzung.kal || 0)), tage = [0, 1, 2, 3, 4].map(i => plus(mo, i));
      const termin = window.Jahresplan?.termin?.(k, mo) || "";
      GK().bereit(mo, plus(mo, 4), neu);
      titel = `${datum(mo).getMonth() === datum(tage[4]).getMonth() ? datum(mo).getDate() + "." : kurz(mo)}–${datum(tage[4]).getDate()}. ${MON[datum(tage[4]).getMonth()]}${sitzung.kal ? ` · KW ${PK().kw(mo)}` : ""}`;
      inhalt = `${termin ? `<span class="stw-termin">${esc(termin)}</span>` : ""}<div class="stw-woche">${tage.map(s => {
        const fr = PK().frei(s), d = datum(s);
        return `<div class="stw-tag ${s === hh ? "heute" : s < hh ? "vorbei" : ""}" ><button class="stw-tk" data-tag="${s}"><b>${WT[d.getDay()]}</b><span>${d.getDate()}.</span>${s === hh ? "<em>heute</em>" : s === morgen ? "<em class=m>morgen</em>" : ""}</button>
          ${fr ? `<div class="stw-frei">${esc(fr)}</div>` + GK().tag(s).map(e => gl(e, "stw-gt")).join("") : [...PK().tagesStunden(k, s).filter(zeigen).map(x => [min(x.von) ?? 0, pill(s, x)]), ...GK().tag(s).map(e => [gv(e), gl(e, "stw-gt")])].sort((a, b) => a[0] - b[0]).map(x => x[1]).join("")}</div>`;
      }).join("")}</div>`;
    } else if (anzeige === "monat") {
      const b = new Date(); b.setDate(1); b.setMonth(b.getMonth() + (sitzung.kal || 0));
      const erster = iso(b), start = montag(erster), monat = b.getMonth();
      titel = `${MON[monat]} ${b.getFullYear()}`;
      GK().bereit(start, plus(start, 41), neu);
      const zellen = [];
      for (let i = 0; i < 42; i++) {
        const s = plus(start, i), d = datum(s); if (i >= 35 && d.getMonth() !== monat) break;
        const we = d.getDay() === 0 || d.getDay() === 6, fr = !we && PK().frei(s);
        const f = [...new Set(alle.filter(p => p.datum === s).map(fachVon).filter(Boolean))].slice(0, 4);
        const g = GK().tag(s);
        zellen.push(`<button class="stw-d ${d.getMonth() !== monat ? "aus" : ""} ${we ? "we" : ""} ${fr ? "fer" : ""} ${s === hh ? "heute" : ""} ${s === morgen ? "morgen" : ""} ${g.length ? "gk" : ""}" data-tag="${s}" ${fr ? `data-tip="${esc(fr)}"` : ""}><b>${d.getDate()}</b>${g.length ? `<span class="stw-gm" style="--t:${g[0].ton}"><span>${g[0].ganz ? "" : `<small>${esc(g[0].von)}</small> `}${esc(g[0].titel)}</span>${g.length > 1 ? `<em>+${g.length - 1}</em>` : ""}</span>` : ""}<span class="stw-pk">${f.map(x => `<i style="--f:var(--${x})"></i>`).join("")}${g.slice(0, 3).map(e => `<i class="gk" style="--f:${esc(e.ton)}"></i>`).join("")}</span></button>`);
      }
      inhalt = `<div class="stw-mon ${GK().aktiv() && zellen.some(z => z.includes("stw-gm")) ? "gkm" : ""}">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map(x => `<div class="stw-wd">${x}</div>`).join("")}${zellen.join("")}</div>`;
    } else {
      const erster = PK().frei(hh) ? morgen : hh;
      GK().bereit(hh, morgen, neu);
      titel = "Kalender";
      inhalt = tag(erster, erster === hh ? `Heute · ${WT[datum(hh).getDay()]} ${kurz(hh)}` : `${WT_L[datum(erster).getDay()]} · ${kurz(erster)}`) + (erster === hh ? tag(morgen, `${morgen === plus(hh, 1) ? "Morgen" : WT_L[datum(morgen).getDay()]} · ${kurz(morgen)}`) : "");
    }
    box.innerHTML = kopfW(titel, rechts) + `<div class="stw-kal ${anzeige}">${inhalt}</div>`;
    box.onclick = async e => {
      const a = e.target.closest("[data-ansicht]"); if (a) { w.ansicht = a.dataset.ansicht; sitzung.kal = 0; speichern(); return kalender(box, w); }
      const wl = e.target.closest("[data-wahl]"); if (wl) { sitzung.tag = wl.dataset.wahl; return kalender(box, w); }
      const b = e.target.closest("[data-blaettern]"); if (b) { sitzung.kal = (sitzung.kal || 0) + +b.dataset.blaettern; return kalender(box, w); }
      if (e.target.closest("[data-kaleinst]")) return kalEinst(e.target.closest("[data-kaleinst]"), box, w);
      if (e.target.closest("[data-gkauf]")) { if (await GK().auffrischen()) kalender(box, w); return; }
      const sl = e.target.closest("[data-slot]"); if (sl) { const [s, nr] = sl.dataset.slot.split("|"), x = PK().tagesStunden(k, s).find(y => y.nr === +nr); const lauf = (await window.Jahresplan.laufend(k, montag(s))).filter(y => y.fach === x.fach); return PK().neueStunde(sl, k, { datum: s, ...x }, lauf); }
      const t = e.target.closest("[data-tag]"); if (t) return tagPop(t, k, t.dataset.tag, w);
    };
  }
  function kalEinst(knopf, box, w) {
    const sch = (k, n) => `<label class="sv-sch"><input type="checkbox" data-e="${k}" ${w[k] ? "checked" : ""}><span></span>${n}</label>`;
    PL().pop(knopf, `<div class="pl-pop-titel">Kalender</div>${sch("andere", "Englisch, Sport, Musik …")}<div class="gk-bereich">${GK().einstHtml()}</div>`, pp => {
      pp.classList.add("gk-pop");
      pp.onchange = e => { const c = e.target.closest("[data-e]"); if (!c) return; w[c.dataset.e] = c.checked; speichern(); kalender(box, w); };
      GK().einstBinden(pp, () => kalender(box, w));
    });
  }
  /* Tag antippen: seine Stunden, freie Stunden planen, Woche öffnen */
  async function tagPop(knopf, k, s, w) {
    const alle = PK().stundenVon(k), fr = PK().frei(s), d = datum(s);
    const l = fr ? [] : PK().tagesStunden(k, s).filter(x => x.fach && (PK().istPortal(x.fach) || w.andere));
    const lauf = await window.Jahresplan.laufend(k, montag(s));
    PL().pop(knopf, `<div class="stw-tp-k"><b>${WT_L[d.getDay()]}, ${d.getDate()}. ${MON[d.getMonth()]}</b><small>${[s === heute() ? "heute" : "", fr].filter(Boolean).join(" · ")}</small></div>
      ${GK().tag(s).map(e => `<a class="stw-tp-z gk" href="${esc(e.link)}" target="_blank" rel="noopener" style="--f:${esc(e.ton)}"><small>${e.ganz ? "" : esc(e.von)}</small><b>${esc(e.titel)}${e.ort ? ` · <span>${esc(e.ort)}</span>` : ""}</b></a>`).join("")}
      ${l.map(x => { const p = alle.find(q => q.datum === s && PK().nrVon(q, k) === x.nr), f = (p && fachVon(p)) || x.fach, t = p && PL().themaVon(p), th = lauf.find(y => y.fach === x.fach);
        return p ? `<a class="stw-tp-z" href="#/gestalten/planung/${esc(p.id)}" style="--f:var(--${f})"><small>${x.nr}.</small><b>${esc(p.titel || t?.titel || PK().fachName(f))}</b>${PL().reflektiert(p) ? `<i class="ok">${IC.haken}</i>` : ""}</a>`
          : PK().istPortal(f) ? `<button class="stw-tp-z leer" data-slot="${x.nr}" style="--f:var(--${f})"><small>${x.nr}.</small><b>${esc(PK().fachName(f))}${th ? ` · <span>${esc(th.titel)}</span>` : ""}</b><i class="pl">+ planen</i></button>`
          : `<div class="stw-tp-z andere"><small>${x.nr}.</small><b>${esc(PK().fachName(f))}</b></div>`; }).join("") || (fr ? "" : `<div class="pl-hinweis">Keine Stunden laut Stundenplan</div>`)}
      <button class="pl-knopf stw-tp-w" data-woche>${IC.kal}Woche öffnen</button>`, pp => {
      pp.classList.add("stw-tp");
      pp.onclick = e => {
        const sl = e.target.closest("[data-slot]");
        if (sl) { const x = PK().tagesStunden(k, s).find(y => y.nr === +sl.dataset.slot); pp.remove(); PK().neueStunde(knopf, k, { datum: s, ...x }, lauf.filter(y => y.fach === x.fach)); }
        if (e.target.closest("[data-woche]")) { pp.remove(); window.PlanWoche.setzeWoche(montag(s)); location.hash = "#/gestalten/planung"; }
      };
    });
  }

  /* Als Nächstes: nächste geplante Stunde (heute läuft oder kommt, sonst die nächste an einem späteren Tag) */
  async function naechstes(box, w) {
    const k = PK().aktiv(); if (!k) { box.innerHTML = kopfW("Als Nächstes") + ohneKlasse(); return; }
    const hh = heute(), jm = jetztMin();
    const ende = p => (min(p.beginn) ?? 0) + (+p.dauer || 45);
    const l = PK().stundenVon(k).filter(p => p.datum && (p.datum > hh || (p.datum === hh && ende(p) > jm))).sort((a, b) => a.datum.localeCompare(b.datum) || (min(a.beginn) ?? 0) - (min(b.beginn) ?? 0));
    const p = l[0];
    box.closest(".stw")?.classList.remove("farbig");
    if (!p) {
      const z = ["mathe", "deutsch", "sachunterricht", "schulgarten", "werken"].map(f => PK().naechsteFrei(k, f, hh, PK().tagesStunden(k, hh).filter(x => min(x.von) <= jm).length, 14)).filter(Boolean).sort((a, b) => a.datum.localeCompare(b.datum) || a.nr - b.nr)[0];
      box.innerHTML = kopfW("Als Nächstes") + `<div class="stw-nx-leer">Keine Stunde geplant${z ? `<div class="stw-kn"><button class="stw-b h" data-plan>${IC.plus}${esc(PK().fachName(z.fach))} ${z.datum === plus(hh, 1) ? "morgen" : "am " + WT[datum(z.datum).getDay()] + " " + kurz(z.datum)} planen</button></div>` : ""}</div>`;
      box.onclick = e => { if (e.target.closest("[data-plan]") && z) PK().neueStunde(e.target.closest("[data-plan]"), k, z); };
      return;
    }
    const t = PL().themaVon(p), f = fachVon(p) || "akzent", nr = PK().nrVon(p, k), b = min(p.beginn) ?? 0;
    const laeuft = p.datum === hh && b <= jm, rest = ende(p) - jm;
    const wann = p.datum === hh ? `in ${b - jm < 60 ? (b - jm) + " Min." : String(Math.round((b - jm) / 6) / 10).replace(".", ",") + " Std."}` : p.datum === plus(hh, 1) ? "morgen" : WT_L[datum(p.datum).getDay()] + ", " + kurz(p.datum);
    /* Phasen als Leiste; läuft die Stunde, füllt sie sich, darunter die aktuelle Phase */
    let seit = 0; const ph = p.phasen.filter(x => +x.min).map(x => { const von = seit; seit += +x.min; return { x, von, voll: laeuft ? Math.max(0, Math.min(100, (jm - b - von) / x.min * 100)) : 0 }; });
    const akt = laeuft ? ph.find(q => jm - b < q.von + +q.x.min) || ph[ph.length - 1] : null;
    const dann = l[1] && l[1].datum === p.datum ? l[1] : null;
    const karte = box.closest(".stw"); karte?.classList.add("farbig"); karte?.style.setProperty("--f", `var(--${f})`);
    box.innerHTML = kopfW(laeuft ? "Jetzt" : "Als Nächstes", `<span class="stw-nx-r">${esc(laeuft ? `${p.beginn}–${PL().uhr(p.beginn, +p.dauer || 45)}` : wann)}</span>`) + `<div class="stw-nx">
      <div class="stw-nx-z">${laeuft ? `<small>noch</small><b>${rest}</b><small>Min.</small>` : `<b>${esc(p.beginn || "")}</b>${nr ? `<small>${nr}. Stunde</small>` : ""}`}</div>
      <a class="stw-nx-t" href="#/gestalten/planung/${esc(p.id)}">${esc(p.titel || t?.titel || "Stunde")}</a>
      <div class="stw-nx-m">${esc([FN[f] || "", t && p.titel ? t.titel : "", k.name].filter(Boolean).join(" · "))}</div>
      ${ph.length ? `<div class="stw-nx-ph">${ph.map(q => `<span style="flex:${q.x.min}" class="${q === akt ? "akt" : ""}" data-tip="${esc(q.x.phase)} · ${q.x.min} Min."><i style="--v:${q.voll}%"></i>${q === akt || q.x.min / seit * (box.clientWidth || 300) > (q.x.phase || "").length * 6.6 + 4 ? `<small>${esc(q.x.phase)}</small>` : ""}</span>`).join("")}</div>` : ""}
      <div class="stw-kn"><button class="stw-b h" data-halten>${IC.play}An der Tafel halten</button><a class="stw-b" href="#/gestalten/planung/${esc(p.id)}">Öffnen</a></div>
      ${dann ? `<a class="stw-nx-d" href="#/gestalten/planung/${esc(dann.id)}"><small>Danach</small><b>${esc(dann.titel || PL().themaVon(dann)?.titel || "Stunde")}</b><small>${esc(dann.beginn || "")}</small></a>` : ""}</div>`;
    box.onclick = async e => { if (!e.target.closest("[data-halten]")) return; if (!window.PlanungHalten) await C.ladeSkript("js/planung-halten.js"); window.PlanungHalten.start(p, t); };
  }

  /* Weiterarbeiten: zuletzt bearbeitete Stunden und Blätter, zuletzt angesehene Themen, das Neueste zuerst.
     Von jeder Art bleibt das Neueste immer dabei, damit angesehene Themen die eigene Arbeit nicht verdrängen.
     Liest die Stunden notfalls direkt aus dem Speicher: ohne Widgets wird die Planung nicht geladen. */
  const lies = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  async function zuletzt(n, ohneBlaetter) {
    try { await ABSpeicher.init(); } catch { }
    const themaZu = key => C.Z.index.find(t => t.fach + "/" + t.id === key), zeiten = lies("gsp.zuletztZeit", {});
    const stunden = [...(window.PL?.P || lies("gsp.planungen", []))].map(p => { const t = p.thema ? themaZu(p.thema) : null; return { zeit: p.geaendert || 0, href: `#/gestalten/planung/${p.id}`, f: t?.fach || (FN[p.fach] ? p.fach : "akzent"), bild: `<span class="stw-ic">${IC.kal}</span>`, titel: p.titel || t?.titel || "Stunde", art: "Stunde", zusatz: p.datum ? WT[datum(p.datum).getDay()] + " " + kurz(p.datum) : "" }; });
    const blaetter = ohneBlaetter ? [] : (window.ABSpeicher?.liste() || []).filter(d => d.bs?.length).map(d => ({ d, zeit: blattZeit(d), href: `#/arbeitsblatt/${d.id}`, f: "akzent", bild: `<span class="stw-ic blatt"><span class="stw-sp-papier" data-vs="${esc(d.id)}"></span></span>`, titel: d.name || "Arbeitsblatt", art: "Arbeitsblatt", zusatz: d.s?.klasse ? "Kl. " + d.s.klasse : "" }));
    const themen = C.Z.zuletzt.map(key => [key, themaZu(key)]).filter(x => x[1]).map(([key, t]) => ({ zeit: +zeiten[key] || 0, href: `#/thema/${t.fach}/${t.id}`, f: t.fach, bild: themaBild(t), titel: t.titel, art: "Thema", zusatz: FN[t.fach] || "" }));
    const neu = (a, b) => b.zeit - a.zeit, arten = [stunden, blaetter, themen].map(l => l.sort(neu));
    const erste = arten.flatMap(l => l.slice(0, 1)), rest = arten.flatMap(l => l.slice(1)).sort(neu);
    return [...erste, ...rest].slice(0, n).sort(neu);
  }
  async function weiter(box, w) {
    const l = await zuletzt(w.g === "S" ? 5 : w.g === "M" ? 8 : 9, S.w.some(x => x.id === "blaetter")); /* Blätter nicht doppelt, wenn der Stapel schon da ist */
    box.innerHTML = kopfW("Weiterarbeiten") + (l.length ? `<div class="stw-li">${l.map(x => `<a href="${esc(x.href)}" style="--f:var(--${x.f})">${x.bild}<span><b>${esc(x.titel)}</b><small>${esc([x.art, x.zusatz].filter(Boolean).join(" · "))}</small></span>${x.zeit ? `<time>${esc(vorStd(x.zeit).replace("vor ", ""))}</time>` : ""}</a>`).join("")}</div>` : `<div class="stw-hin">Noch nichts geöffnet</div>`);
    vorschauenFuellen(box, l.filter(x => x.d).map(x => x.d));
  }
  /* Ohne Widgets: dieselbe Liste als schmale Reihe unter der Suche, wenn sie eingeschaltet ist (S.reihe) und schon etwas geöffnet war */
  async function weiterReihe() {
    const box = $("#stWeiter", el); if (!box || !S.reihe) return;
    const l = await zuletzt(matchMedia("(max-width:560px)").matches ? 3 : 4); if (!l.length || !box.isConnected) return;
    box.innerHTML = `<h2>Weiterarbeiten</h2><div class="st-wk">${l.map(x => `<a href="${esc(x.href)}" style="--f:var(--${x.f})">${x.bild}<span><b>${esc(x.titel)}</b><small>${esc([x.art, x.zeit ? vorStd(x.zeit) : x.zusatz].filter(Boolean).join(" · "))}</small></span></a>`).join("")}</div>`;
    box.hidden = false;
    vorschauenFuellen(box, l.filter(x => x.d).map(x => x.d));
  }
  const themaBild = t => { const il = window.Themenbild?.von(t); return il ? `<span class="stw-ic bild"><img src="${esc(il.src)}" alt="" class="foto"></span>` : altesBild(t); };
  const altesBild = t => `<span class="stw-ic bild"><img src="${esc(window.kleinBild?.(t.bild) || t.bild)}" alt="" class="${/\.svg$/.test(t.bild) ? "" : "foto"}"></span>`;

  /* Gerade dran: Themen des Jahresplans in dieser Woche */
  async function dran(box) {
    const k = PK().aktiv(); if (!k) { box.innerHTML = kopfW("Gerade dran") + ohneKlasse(); return; }
    const l = await window.Jahresplan.laufend(k, montag(heute()));
    box.innerHTML = kopfW("Gerade dran", `<a class="stw-mehr" href="#/gestalten/jahr">Jahresplan${IC.rechts}</a>`) + (l.length ? `<div class="stw-dran">${l.map(x => `<button class="stw-dz" data-lauf="${esc(x.id)}" data-tip="${FN[x.fach]}${x.einheit ? " · Einheit" : ""}" style="--f:var(--${esc(x.fach)});--p:${x.gesamt ? Math.min(100, Math.round(x.stunden.length / x.gesamt * 100)) : 0}%">${symbol({ id: x.fach })}<span class="t"><b>${esc(x.titel)}</b>${x.gesamt ? `<span class="z" data-tip="${x.stunden.length} von ${x.gesamt} Stunden geplant"><b>${x.stunden.length}</b>/${x.gesamt}</span><i></i>` : ""}</span></button>`).join("")}</div>` : `<a class="stw-leer" href="#/gestalten/jahr">${IC.liste}<span>In dieser Woche ist im Jahresplan nichts eingetragen</span></a>`);
    box.onclick = e => { const b = e.target.closest("[data-lauf]"); if (b) window.Jahresplan.balkenPop(b, k, b.dataset.lauf, () => dran(box)); };
  }

  /* Zu erledigen: offene Reflexionen (14 Tage), ungeplante Stunden der nächsten Schultage */
  async function todo(box) {
    const k = PK().aktiv(); if (!k) { box.innerHTML = kopfW("Zu erledigen") + ohneKlasse(); return; }
    const hh = heute(), jm = jetztMin(), alle = PK().stundenVon(k);
    const offen = alle.filter(p => p.datum && p.datum >= plus(hh, -14) && (p.datum < hh || (p.datum === hh && (min(p.beginn) ?? 0) + (+p.dauer || 45) <= jm)) && !PL().reflektiert(p)).sort((a, b) => a.datum.localeCompare(b.datum));
    const z = [], tagName = s => s === hh ? "Heute" : s === plus(hh, 1) ? "Morgen" : WT_L[datum(s).getDay()];
    if (offen.length) z.push(`<div class="stw-tz o"><span><b>Reflektieren</b><small>${offen.length === 1 ? "1 Stunde" : offen.length + " Stunden"}</small></span><div>${offen.slice(-4).map(p => `<a class="stw-ch" href="#/gestalten/planung/${esc(p.id)}" style="--f:var(--${fachVon(p) || "akzent"})" data-tip="${esc(p.titel || PL().themaVon(p)?.titel || "Stunde")}">${WT[datum(p.datum).getDay()]} · ${esc(FN[fachVon(p)] || "Stunde")}</a>`).join("")}</div></div>`);
    let s = hh, tage = 0;
    while (tage < 5) {
      if (!PK().frei(s)) {
        const frei = PK().tagesStunden(k, s).filter(x => PK().istPortal(x.fach) && !alle.some(p => p.datum === s && PK().nrVon(p, k) === x.nr) && !(s === hh && min(x.von) <= jm));
        if (frei.length) z.push(`<div class="stw-tz"><button data-tag="${s}"><b>${tagName(s)}</b><small>${kurz(s)}</small></button><div>${frei.map(x => `<button class="stw-ch leer" data-slot="${s}|${x.nr}" style="--f:var(--${esc(x.fach)})" data-tip="${x.nr}. Stunde planen">${IC.plus}${esc(FN[x.fach])}</button>`).join("")}</div></div>`);
        tage++;
      }
      s = plus(s, 1);
    }
    box.innerHTML = kopfW("Zu erledigen") + (z.length ? `<div class="stw-todo">${z.join("")}</div>` : `<div class="stw-hin ok">${IC.haken}Alles erledigt</div>`);
    box.onclick = async e => {
      const sl = e.target.closest("[data-slot]"); if (sl) { const [d, nr] = sl.dataset.slot.split("|"), x = PK().tagesStunden(k, d).find(y => y.nr === +nr); const lauf = (await window.Jahresplan.laufend(k, montag(d))).filter(y => y.fach === x.fach); return PK().neueStunde(sl, k, { datum: d, ...x }, lauf); }
      const t = e.target.closest("[data-tag]"); if (t) tagPop(t, k, t.dataset.tag, {});
    };
  }

  /* Idee für zwischendurch (Klassenleben) */
  async function idee(box, w) {
    const kl = await C.klassenleben(); const l = kl.eintraege.filter(e => !e.sammlung && e.art !== "wissen" && (!w.kat || e.kategorie === w.kat));
    if (!l.length) { box.innerHTML = kopfW("Idee für zwischendurch") + `<div class="stw-hin">Keine Ideen</div>`; return; }
    const e = l.find(x => x.id === sitzung.idee) || l[Math.floor(Math.random() * l.length)]; sitzung.idee = e.id;
    const kat = kl.kategorien.find(x => x.id === e.kategorie);
    const tafel = !!(e.tafel || e.kinder?.length), ziel = `#/gestalten/klassenleben/${e.kategorie}/${e.id}`;
    box.innerHTML = kopfW("Idee für zwischendurch", `<button class="stw-p" data-neu data-tip="Andere Idee" aria-label="Andere Idee">${IC.wuerfel}</button>`) + `<div class="stw-idee" style="--k:${kat?.farbe || "#e0901a"}"><a class="b" href="${ziel}" tabindex="-1"><img src="${esc(window.Themenbild?.von({ fach: "gestalten", id: e.kategorie })?.src || "")}" alt=""></a><div>
      <a class="t" href="${ziel}"><small>${esc(kat?.name || "")}</small><b>${esc(e.titel)}</b><span>${esc(e.kurz || "")}</span></a>
      <div class="stw-kn">${tafel ? `<button class="stw-b" data-tafel>${IC.tafel}An die Tafel</button>` : `<a class="stw-b" href="${ziel}">Öffnen</a>`}${e.dauer ? `<span class="d">${esc(e.dauer)} Min.</span>` : ""}</div></div></div>`;
    box.onclick = x => {
      if (x.target.closest("[data-neu]")) { x.preventDefault(); const alt = e.id; do sitzung.idee = l[Math.floor(Math.random() * l.length)].id; while (l.length > 1 && sitzung.idee === alt); idee(box, w); }
      if (x.target.closest("[data-tafel]")) { try { localStorage.setItem("gsp.kl.zurTafel", e.id); } catch { } location.hash = "#/klasse/aktiv"; }
    };
  }

  /* Bis zu den Ferien */
  async function ferien(box, w) {
    const K = await window.Jahresplan.kalLaden(), land = PK().land(), hh = heute();
    const alleF = (K.laender[land]?.ferien || []).filter(x => !/Schulfreier Tag|beweglich/i.test(x[2])).sort((a, b) => a[0].localeCompare(b[0])), kommt = alleF.filter(x => x[1] >= hh), f = kommt[0];
    if (!f) { box.innerHTML = kopfW("Bis zu den Ferien") + `<div class="stw-hin">Keine Ferien eingetragen</div>`; return; }
    if (f[0] <= hh) { box.innerHTML = kopfW("Ferien") + `<div class="stw-fer"><span class="n">${IC.sonne}</span><span><b>${esc(f[2])}</b><small>bis ${kurz(f[1])}</small></span></div>`; return; }
    const schultage = (a, b) => { let n = 0; for (let s = a; s < b; s = plus(s, 1)) if (!PK().frei(s)) n++; return n; };
    const n = schultage(hh, f[0]), vor = alleF.filter(x => x[1] < hh).pop();
    /* Punkte: je Woche seit den letzten Ferien eine Spalte Mo–Fr; vergangene gefüllt, heute hervorgehoben */
    let punkte = ""; if (vor && (datum(f[0]) - datum(vor[1])) / 864e5 < 190) for (let m = montag(plus(vor[1], 1)); m < f[0]; m = plus(m, 7)) { const t = [0, 1, 2, 3, 4].map(i => plus(m, i)); if (t.every(s => PK().frei(s))) continue; punkte += `<span>${t.map(s => `<i class="${s <= vor[1] || s >= f[0] ? "aus" : PK().frei(s) ? "frei" : s < hh ? "war" : s === hh ? "heute" : ""}"></i>`).join("")}</span>`; }
    const danach = w.g !== "S" ? kommt.slice(1, 4) : [];
    box.innerHTML = kopfW("Bis zu den Ferien") + `<div class="stw-fer"><span class="n">${n}</span><span class="t"><b>${n === 1 ? "Schultag" : "Schultage"}</b><small>${esc(f[2])} ab ${WT[datum(f[0]).getDay()]} ${kurz(f[0])}</small></span>${punkte ? `<span class="stw-fp" aria-hidden="true">${punkte}</span>` : ""}
      ${danach.length ? `<span class="stw-fd">${danach.map(x => `<span><b>${esc(x[2])}</b><small>${kurz(x[0])}–${kurz(x[1])}</small></span>`).join("")}</span>` : ""}</div>`;
  }

  /* Arbeitsblätter: die zuletzt bearbeiteten als Stapel mit echter Vorschau der ersten Seite; blättern mit Pfeilen oder Wischen.
     M/L: daneben alle als kleine Blätter zum Auswählen. Vorschauen kommen aus ABSpeicher.vorschau (eigene Datenbank);
     fehlt eine oder ist sie veraltet, wird sie im Leerlauf mit dem Blatt-Kern erzeugt. */
  const vsCache = new Map(); // id → { k, svg }
  const vorStd = t => { const m = Math.max(0, Math.round((Date.now() - t) / 6e4)); if (m < 1) return "gerade eben"; if (m < 60) return `vor ${m} Min.`; const h = Math.round(m / 60); if (h < 24) return `vor ${h} Std.`; const d = Math.round(h / 24); return d === 1 ? "gestern" : d < 31 ? `vor ${d} Tagen` : kurz(iso(new Date(t))); };
  const blattZeit = d => d.geoeffnet || d.geaendert || 0;
  async function vorschauenFuellen(box, docs) {
    const fehlt = [];
    const setze = (id, svg) => $$(`[data-vs="${id}"]`, box).forEach(x => { x.innerHTML = LPPruefen.svg(svg); x.classList.add("da"); });
    for (const d of docs) {
      let v = vsCache.get(d.id);
      if (!v) { try { v = await ABSpeicher.vorschau(d.id); } catch { v = null; } if (v) vsCache.set(d.id, v); }
      if (v?.svg) setze(d.id, v.svg);
      if (!v || v.k !== (d.geaendert || 0)) fehlt.push(d);
    }
    if (!fehlt.length || !window.Portal?.blattKern) return;
    const los = async () => {
      try { await window.Portal.blattKern(); } catch { return; }
      for (const d of fehlt) { if (!box.isConnected) return; const v = await ABSpeicher.vorschauErzeugen(d); if (v) { vsCache.set(d.id, v); setze(d.id, v.svg); } await new Promise(r => setTimeout(r, 30)); }
    };
    window.requestIdleCallback ? requestIdleCallback(los, { timeout: 3000 }) : setTimeout(los, 600);
  }
  async function blaetter(box, w) {
    try { await ABSpeicher.init(); } catch { }
    const g = w.g || "S", docs = (window.ABSpeicher?.liste() || []).filter(d => d.bs?.length).sort((a, b) => blattZeit(b) - blattZeit(a)).slice(0, g === "S" ? 5 : g === "M" ? 10 : 14);
    const kopf = kopfW("Arbeitsblätter", `<a class="stw-p" href="#/arbeitsblatt/neu/leer" data-tip="Neues Blatt" aria-label="Neues Blatt">${IC.plus}</a><a class="stw-mehr" href="#/arbeitsblatt/alle">Alle${IC.rechts}</a>`);
    if (!docs.length) { box.innerHTML = kopf + `<a class="stw-sp-neu" href="#/arbeitsblatt/neu/leer"><span class="stw-sp-papier leer">${IC.plus}</span><b>Neues Blatt</b></a>`; return; }
    const n = docs.length;
    let cur = Math.min(sitzung.blatt || 0, n - 1);
    const leer = d => `<span class="stw-sp-ph"><b>${esc(d.name || "Arbeitsblatt")}</b><i></i><i></i><i class="k"></i><i></i><i class="k"></i></span>`;
    const papier = (d, cls = "") => `<span class="stw-sp-papier ${cls}" data-vs="${esc(d.id)}">${leer(d)}</span>`;
    box.innerHTML = kopf + `<div class="stw-sp">
      <div class="stw-sp-links">
        <div class="stw-sp-fl" tabindex="0" aria-label="Arbeitsblätter, mit Pfeiltasten blättern">${docs.map((d, i) => `<a class="stw-sp-blatt" data-i="${i}" href="#/arbeitsblatt/${esc(d.id)}" draggable="false">${papier(d)}</a>`).join("")}
          ${n > 1 ? `<button class="stw-sp-pf l" data-sp="-1" aria-label="Vorheriges Blatt">${IC.links}</button><button class="stw-sp-pf r" data-sp="1" aria-label="Nächstes Blatt">${IC.rechts}</button>` : ""}</div>
        <div class="stw-sp-t"><b></b><small></small></div>
        ${n > 1 ? `<div class="stw-sp-pkt">${docs.map((d, i) => `<button data-wahl="${i}" aria-label="${esc(d.name || "Arbeitsblatt")}"></button>`).join("")}</div>` : ""}
        <div class="stw-kn stw-sp-kn"><a class="stw-b h" data-weiter>${IC.stift}Weiter</a><a class="stw-b" data-drucken>${IC.druck}Drucken</a></div>
      </div>
      ${g !== "S" ? `<div class="stw-sp-alle">${docs.map((d, i) => `<button class="stw-sp-mini" data-wahl="${i}">${papier(d, "kopf")}<b>${esc(d.name || "Arbeitsblatt")}</b><small>${esc(vorStd(blattZeit(d)))}</small></button>`).join("")}</div>` : ""}
    </div>`;
    const stellen = () => {
      sitzung.blatt = cur; const d = docs[cur];
      $$(".stw-sp-blatt", box).forEach(a => { const p = (+a.dataset.i - cur + n) % n; a.dataset.pos = p < 3 ? (p === 2 && n === 2 ? 1 : p) : 3; a.tabIndex = p ? -1 : 0; });
      $(".stw-sp-t b", box).textContent = d.name || "Arbeitsblatt";
      $(".stw-sp-t small", box).textContent = [vorStd(blattZeit(d)), d.s?.klasse ? "Kl. " + d.s.klasse : ""].filter(Boolean).join(" · ");
      $$("[data-wahl]", box).forEach(b => b.classList.toggle("an", +b.dataset.wahl === cur));
      $("[data-weiter]", box).href = "#/arbeitsblatt/" + d.id; $("[data-drucken]", box).href = "#/arbeitsblatt/" + d.id + "/drucken";
    };
    const geh = x => { cur = (cur + x + n) % n; stellen(); };
    stellen();
    box.onclick = e => {
      const sp = e.target.closest("[data-sp]"); if (sp) { e.preventDefault(); return geh(+sp.dataset.sp); }
      const wa = e.target.closest("[data-wahl]"); if (wa) { cur = +wa.dataset.wahl; return stellen(); }
      const bl = e.target.closest(".stw-sp-blatt"); if (bl && bl.dataset.pos !== "0") { e.preventDefault(); cur = +bl.dataset.i; stellen(); }
    };
    const fl = $(".stw-sp-fl", box);
    fl.onkeydown = e => { if (e.key === "ArrowRight") { e.preventDefault(); geh(1); } if (e.key === "ArrowLeft") { e.preventDefault(); geh(-1); } };
    /* Wischen (Touch und Stift); ein Wisch öffnet das Blatt nicht */
    let x0 = null, gewischt = false;
    fl.onpointerdown = e => { if (e.pointerType === "mouse") return; x0 = e.clientX; gewischt = false; };
    fl.onpointerup = e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 36 && n > 1) { gewischt = true; geh(dx < 0 ? 1 : -1); } };
    fl.onpointercancel = () => { x0 = null; };
    fl.addEventListener("click", e => { if (gewischt) { e.preventDefault(); e.stopPropagation(); gewischt = false; } }, true);
    vorschauenFuellen(box, docs);
  }

  /* Zettel: die zuletzt geklebten, Kästchen abhakbar, Klick springt zur Stelle */
  async function zettel(box, w) {
    const Zt = window.Zettel, g = w.g || "S";
    const l = Zt?.alle ? Zt.alle().sort((a, b) => (b.at || 0) - (a.at || 0)) : [];
    const n = g === "S" ? 4 : g === "M" ? 6 : 8;
    box.innerHTML = kopfW("Zettel", `<button class="stw-p" data-zneu data-tip="Zettel aufkleben" aria-label="Zettel aufkleben">${IC.plus}</button>` + (l.length ? `<a class="stw-mehr" href="#/zettel">Alle ${l.length}${IC.rechts}</a>` : ""))
      + (l.length ? `<div class="stw-zt">${l.slice(0, n).map(z => `<div class="stw-zk" data-zid="${esc(z.id)}" role="link" tabindex="0"><div class="stw-zk-b" style="--c:${Zt.farbe(z)}"><div class="stw-zk-t">${(z.t || "").trim() ? Zt.ansicht(z) : "<i>leer</i>"}</div></div><small>${esc(z.fest ? "in allen Fächern" : z.wo?.d || z.wo?.g || "")}</small></div>`).join("")}</div>`
        : `<div class="stw-hin">Noch keine Zettel</div>`);
    $$(".stw-zk-t", box).forEach(t => t.classList.toggle("lang", t.scrollHeight > t.clientHeight + 1));
    box.onclick = e => {
      if (e.target.closest("[data-zneu]")) return Zt.start();
      const cb = e.target.closest(".zt-cb[data-l]"), k = e.target.closest("[data-zid]"); if (!k) return;
      if (cb) { e.stopPropagation(); Zt.abhaken(k.dataset.zid, +cb.dataset.l); return; }
      Zt.springe(k.dataset.zid);
    };
    box.onkeydown = e => { const k = e.target.closest?.("[data-zid]"); if (k && e.key === "Enter") Zt.springe(k.dataset.zid); };
  }
  { let t = 0; addEventListener("zettel-neu", () => { clearTimeout(t); t = setTimeout(() => { if (!el?.isConnected || bearbeiten) return; $$('.stw[data-id="zettel"]', el).forEach(s => { const w = S.w.filter(x => W[x.id])[+s.dataset.i]; if (w) zettel($(".stw-in", s), w); }); }, 250); }); }

  /* Schnellstart */
  async function schnell(box, w) {
    const k = (href, f, icon, name, extra = "") => `<a class="stw-sch" ${href ? `href="${href}"` : `role="button" tabindex="0"`} ${extra} style="--f:var(--${f})"><span class="stw-sch-ic">${icon}</span><b>${name}</b></a>`;
    box.innerHTML = kopfW("Schnellstart") + `<div class="stw-schn">${k("#/arbeitsblatt/neu/leer", "akzent", IC.blatt, "Neues Blatt")}${k("", "sachunterricht", IC.tafel, "Tafel öffnen", "data-tafel")}${k("#/gestalten/planung", "zs-fm", IC.kal, "Stunde planen")}${k("#/arbeitsblatt/bausteine", "werken", IC.baustein, "Baustein suchen")}</div>`;
    box.onclick = e => { if (e.target.closest("[data-tafel]")) document.querySelector("#kKlasse")?.click(); };
    box.onkeydown = e => { if (e.key === "Enter" && e.target.closest?.("[data-tafel]")) document.querySelector("#kKlasse")?.click(); };
  }

  /* Merkliste (js/merkliste.js), in der Reihenfolge des Merkens; ein Blatt öffnet sich gleich hier groß */
  async function merk(box, w) {
    const l = (await window.Merk.eintraege(C)).map(({ key, art, t, s, b, e, kat }) =>
      art === "kl" ? { href: `#/gestalten/klassenleben/${e.kategorie}/${e.id}`, f: kat?.farbe, fach: "gestalten", id: e.kategorie, titel: e.titel }
        : { f: `var(--${t.fach})`, bild: t.bild, ...(art === "thema" ? { href: `#/thema/${t.fach}/${t.id}`, titel: t.titel }
          : art === "stunde" ? { href: `#/gestalten/planung/beispiele/${s.id}`, titel: s.titel, art: "Beispielstunde" } : { href: "#/merkliste", blatt: key, titel: b.name, art: "Arbeitsblatt" }) });
    box.innerHTML = kopfW("Merkliste", l.length ? `<a class="stw-mehr" href="#/merkliste">Alle${IC.rechts}</a>` : "") + (l.length ? `<div class="stw-mk" style="--n:${w.g === "S" ? 2 : l.length < 5 || l.length > 6 && (w.g === "M" || l.length < 9) ? 4 : l.length < 7 ? 3 : 6}">${l.slice(0, w.g === "S" ? 4 : w.g === "M" ? 8 : 12).map(x => `<a href="${x.href}"${x.blatt ? ` data-mzblatt="${esc(x.blatt)}"` : ""} style="--f:${x.f}">${themaBild(x)}<b>${esc(x.titel)}</b>${x.art ? `<small>${x.art}</small>` : ""}</a>`).join("")}</div>` : `<div class="stw-hin">Mit dem Lesezeichen merken</div>`);
  }

  /* ---------- Seite ---------- */
  function zeige(ziel, ctx) { C = ctx; el = ziel; bearbeiten = false; laden(); seite(); }
  /* helles und dunkles Symbol; css/start.css blendet je nach Modus eines aus */
  const symbol = f => `<img class="sym-h" src="bilder/symbol-${f.id}.svg" alt=""><img class="sym-d" src="bilder/symbol-${f.id}-dunkel.svg" alt="" loading="lazy">`;
  /* Ohne Widgets: Datum, Suche und Fächer mittig. Mit Widgets: Raster, die Fächer als schwebende Leiste unten. */
  function seite() {
    const d = new Date(), kwN = (() => { const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const n = x.getUTCDay() || 7; x.setUTCDate(x.getUTCDate() + 4 - n); return Math.ceil(((x - new Date(Date.UTC(x.getUTCFullYear(), 0, 1))) / 864e5 + 1) / 7); })();
    const tag = `${WT_L[d.getDay()]}, ${d.getDate()}. ${MON[d.getMonth()]}`, leer = !bearbeiten && !S.w.some(w => W[w.id]);
    const such = `<button class="st-such" id="suchStart">${IC.such}<span>${leer ? "Thema, Baustein oder Idee suchen" : "Suchen"}</span><kbd>f</kbd></button>`;
    if (leer) el.innerHTML = `<div class="st-seite st-ohne"><div class="st-mitte"><span class="st-kw">KW ${kwN}<span class="st-fest"></span></span><h1>${tag}</h1>${such}
        <section class="st-weiter" id="stWeiter" aria-label="Weiterarbeiten" hidden></section>
        <nav class="st-apps">${C.faecher.map(f => `${f.id === "gestalten" ? `<i class="st-trenn"></i>` : ""}<a href="#/${f.ziel || f.id}" class="st-app">${symbol(f)}<b>${esc(f.name)}</b></a>`).join("")}</nav>
        <div class="st-akt"><a href="#/arbeitsblatt/neu/leer">${IC.blatt}<span>Neues Arbeitsblatt</span>${IC.rechts}</a><button data-tafel-auf>${IC.tafel}<span>Tafel öffnen</span>${IC.rechts}</button><a href="#/gestalten/planung">${IC.kal}<span>Stunde planen</span>${IC.rechts}</a><button class="st-wplus" id="stAnpassen">${IC.plus}<span>Widgets hinzufügen</span></button></div>
      </div></div>`;
    else el.innerHTML = `<div class="st-seite">
        <div class="st-kopf"><div><h1>${tag}</h1><p>KW ${kwN}<span class="st-fest"></span></p></div>${such}
          <button class="st-anpassen ${bearbeiten ? "an" : ""}" id="stAnpassen" data-tip="Widgets hinzufügen, anordnen, Größe">${bearbeiten ? IC.haken : IC.regler}<span>${bearbeiten ? "Fertig" : "Anpassen"}</span></button></div>
        <div class="st-raster" id="stRaster"></div>
        <nav class="st-dock">${C.faecher.map(f => `${f.id === "gestalten" ? "<i></i>" : ""}<a href="#/${f.ziel || f.id}" data-name="${esc(f.name)}" aria-label="${esc(f.name)}">${symbol(f)}</a>`).join("")}</nav></div>`;
    $("#suchStart", el).onclick = C.sucheAuf;
    $("#stAnpassen", el).onclick = () => modus(!bearbeiten);
    const ta = $("[data-tafel-auf]", el); if (ta) ta.onclick = () => document.querySelector("#kKlasse")?.click();
    dockBinden(); raster(); weiterReihe();
  }
  /* Leiste am Handy: langer Druck zeigt den Namen, ohne das Fach zu öffnen */
  function dockBinden() {
    const dk = $(".st-dock", el); if (!dk) return; let t = 0, lang = false;
    dk.addEventListener("pointerdown", e => { const a = e.target.closest("a"); if (!a || e.pointerType === "mouse") return; lang = false; clearTimeout(t); t = setTimeout(() => { lang = true; a.classList.add("zeig"); }, 420); });
    const los = () => { clearTimeout(t); setTimeout(() => $$(".zeig", dk).forEach(x => x.classList.remove("zeig")), 900); };
    dk.addEventListener("pointerup", los); dk.addEventListener("pointercancel", los);
    dk.addEventListener("click", e => { if (lang) { e.preventDefault(); lang = false; } });
    dk.addEventListener("contextmenu", e => e.preventDefault());
  }
  function raster() {
    const r = $("#stRaster", el); if (!r) return;
    const aktiv = S.w.filter(w => W[w.id]);
    r.onclick = null;
    if (!aktiv.length) { r.innerHTML = `<div class="st-leer"><div class="st-leer-t">Rechts Widgets einschalten</div></div>`; return; }
    r.innerHTML = aktiv.map((w, i) => `<section class="stw g${w.g || W[w.id].std}" data-i="${i}" data-id="${esc(w.id)}">
      ${bearbeiten ? `<div class="stw-bearb"><button class="stw-griff" data-griff aria-label="Verschieben">${IC.griff}</button><span class="stw-gr">${["S", "M", "L"].map(g => `<button data-g="${g}" class="${(w.g || W[w.id].std) === g ? "an" : ""}">${g}</button>`).join("")}</span><button class="stw-x" data-weg data-tip="Entfernen">${IC.weg}</button></div>` : ""}
      <div class="stw-in"><div class="stw-lade"></div></div></section>`).join("");
    const braucht = aktiv.some(w => W[w.id].planung);
    const fuellen = () => $$(".stw", r).forEach(s => { const w = aktiv[+s.dataset.i]; W[w.id].zeichne($(".stw-in", s), w).catch(e => { $(".stw-in", s).innerHTML = kopfW(W[w.id].name) + `<div class="stw-hin">Konnte nicht geladen werden</div>`; console.error(e); }); });
    (braucht ? planungBereit() : Promise.resolve()).then(fuellen).catch(() => $$(".stw-in", r).forEach(x => { x.innerHTML = `<div class="stw-hin">Die Planung konnte nicht geladen werden</div>`; }));
    if (bearbeiten) bearbBinden(r, aktiv);
    window.StartRaster?.an(r);
  }
  /* Erstes Widget: „Weiterarbeiten“ zieht aus der Reihe unter der Suche mit ins Raster um */
  const hinzu = id => { if (id === "weiter") S.reihe = true; else if (!S.w.length && S.reihe) S.w.push({ id: "weiter", g: W.weiter.std }); S.weiter = 2; if (!S.w.some(w => w.id === id)) S.w.push({ id, g: W[id].std }); speichern(); };
  const weg = id => { S.w = S.w.filter(w => w.id !== id); if (id === "weiter") S.reihe = false; speichern(); };
  /* Schalter in den Einstellungen: ohne Wert nur nachsehen */
  function weiterAn(an) {
    if (!bearbeiten) laden(); if (an === undefined) return !!S.reihe || S.w.some(w => w.id === "weiter");
    if (!an) weg("weiter"); else if (S.w.some(w => W[w.id])) hinzu("weiter"); else { S.reihe = true; S.weiter = 2; speichern(); }
    if (el?.isConnected && $(".st-seite", el)) seite();
  }
  function bearbBinden(r, aktiv) {
    r.onclick = e => {
      const s = e.target.closest(".stw"); if (!s) return; const w = aktiv[+s.dataset.i];
      const g = e.target.closest("[data-g]"); if (g) { w.g = g.dataset.g; speichern(); raster(); return; }
      if (e.target.closest("[data-weg]")) { weg(w.id); raster(); schubNeu(); }
    };
    r.onpointerdown = e => {
      const h = e.target.closest("[data-griff]"); if (!h) return; e.preventDefault();
      const s = h.closest(".stw"); s.classList.add("zieht"); r.classList.add("ordnen");
      const bewegen = ev => {
        const ziel = document.elementsFromPoint(ev.clientX, ev.clientY).map(x => x.closest?.(".stw")).find(x => x && x !== s); if (!ziel) return;
        const b = ziel.getBoundingClientRect(), nach = ev.clientY > b.top + b.height / 2 || (ev.clientX > b.left + b.width / 2 && ev.clientY > b.top + b.height * .25);
        ziel[nach ? "after" : "before"](s);
      };
      const los = () => { removeEventListener("pointermove", bewegen); removeEventListener("pointerup", los); s.classList.remove("zieht"); r.classList.remove("ordnen");
        const ids = $$(".stw", r).map(x => x.dataset.id); S.w.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)); speichern(); raster(); };
      addEventListener("pointermove", bewegen); addEventListener("pointerup", los);
    };
  }
  /* Anpassen: Rahmen um die Widgets, rechts die Liste zum Ein- und Ausschalten */
  function modus(an) {
    bearbeiten = an; document.body.classList.toggle("st-bearb", an); seite();
    $(".st-schub")?.remove();
    if (an) {
      const sb = document.createElement("aside"); sb.className = "st-schub"; document.body.append(sb); schubNeu();
      sb.onchange = e => { const c = e.target.closest("[data-w]"); if (!c) return; if (c.checked) hinzu(c.dataset.w); else weg(c.dataset.w); raster(); schubNeu(); };
      sb.onclick = e => {
        if (e.target.closest("[data-zu]")) return modus(false);
        if (e.target.closest("[data-hg]")) { modus(false); window.GSHg?.auf(); return; }
        if (e.target.closest("[data-auf]")) { sb.classList.toggle("offen"); return; }
        const t = e.target.closest("[data-wt]"); if (!t) return; const id = t.dataset.wt;
        if (S.w.some(w => w.id === id)) weg(id); else hinzu(id);
        raster(); schubNeu();
        if (!t.classList.contains("an")) return; /* frisch eingeschaltet: zum neuen Widget scrollen */
        setTimeout(() => $(`.stw[data-id="${id}"]`, el)?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
      };
      const esc2 = e => { if (e.key === "Escape" && bearbeiten && !document.querySelector(".pl-pop")) { e.stopPropagation(); modus(false); } if (!bearbeiten) removeEventListener("keydown", esc2, true); };
      addEventListener("keydown", esc2, true);
    }
  }
  function schubNeu() {
    const sb = $(".st-schub"); if (!sb) return;
    const an = id => S.w.some(w => w.id === id);
    /* Handy/Tablet: Griff zum Aufklappen, schmale Symbolreihe; die volle Liste nur aufgeklappt */
    sb.innerHTML = `<button class="st-schub-griff" data-auf aria-label="Liste auf- oder zuklappen"><i></i></button>
      <div class="st-schub-k"><b>Widgets</b><button class="st-hg-k" data-hg>${IC.bild}Hintergrund</button><button class="stw-x" data-zu aria-label="Fertig">${IC.weg}</button></div>
      <div class="st-schub-reihe">${Object.entries(W).map(([id, x]) => `<button class="st-wt ${an(id) ? "an" : ""}" data-wt="${id}" aria-pressed="${an(id)}"><span class="st-wi-ic">${x.icon}</span><span>${esc(x.name)}</span></button>`).join("")}</div>
      ${Object.entries(W).map(([id, x]) => `<label class="st-wi"><span class="st-wi-ic">${x.icon}</span><span><b>${esc(x.name)}</b><small>${esc(x.klein)}</small></span><input type="checkbox" data-w="${id}" ${S.w.some(w => w.id === id) ? "checked" : ""}><i></i></label>`).join("")}`;
  }
  /* Beim Verlassen der Startseite aufräumen */
  addEventListener("hashchange", () => { if (bearbeiten && location.hash && location.hash !== "#/") { bearbeiten = false; document.body.classList.remove("st-bearb"); $(".st-schub")?.remove(); } });
  /* Minütlich auffrischen (Uhrzeit, „läuft“), wenn die Startseite offen ist */
  setInterval(() => { if (el?.isConnected && $(".st-seite", el) && !bearbeiten && !document.querySelector(".pl-pop") && document.visibilityState === "visible") $$(".stw", el).forEach(s => { const w = S.w.filter(x => W[x.id])[+s.dataset.i]; if (w && ["kalender", "naechstes", "todo", "ferien"].includes(w.id) && plan) W[w.id].zeichne($(".stw-in", s), w).catch(() => { }); }); }, 60000);

  window.Start = { zeige, weiter: weiterAn };
})();
