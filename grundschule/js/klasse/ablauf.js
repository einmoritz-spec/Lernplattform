/* Klassenwerkzeug Ablauf: Tagesplan aus Symbolkarten. Vorlagen je Wochentag, heute veränderbar, aktuelle Karte nach Uhrzeit oder per Antippen. */
(() => {
  const { D, $, $$, ic, esc, heute, speichern } = KL;
  /* Symbolkarten: [Name, Farbe, Pfad(e) im 24er-Raster] */
  const S = {
    ankommen: ["Ankommen", "#7c8db5", "M4 21V4h11v17M15 21h5M11 12h1M2 21h20"],
    morgenkreis: ["Morgenkreis", "#e0901a", '<circle cx="12" cy="12" r="3.5"/><circle cx="12" cy="3.8" r="1.8"/><circle cx="12" cy="20.2" r="1.8"/><circle cx="3.8" cy="12" r="1.8"/><circle cx="20.2" cy="12" r="1.8"/><circle cx="6.2" cy="6.2" r="1.8"/><circle cx="17.8" cy="17.8" r="1.8"/><circle cx="17.8" cy="6.2" r="1.8"/><circle cx="6.2" cy="17.8" r="1.8"/>'],
    mathe: ["Mathematik", "#2d6cdf", "M7 3v8M3 7h8M14 7h7M15 15l5 5M20 15l-5 5M3 17.5h8M7 14.5v.1M7 20.5v.1"],
    deutsch: ["Deutsch", "#e2513b", "M3 19l5-14 5 14M5 14h6M15 13.5a3 3 0 1 1 3 3h3v-6"],
    sachunterricht: ["Sachunterricht", "#23935a", '<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21M7.5 10.5c1-2.5 3-3 5-3"/>'],
    englisch: ["Englisch", "#c2412d", "M4 5h16v11H10l-5 4v-4H4zM8 9v4M8 11h3M11 9v4M14 9v4"],
    kunst: ["Kunst", "#9a4ec9", '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H18a3 3 0 0 0 3-3c0-5.5-4-10.5-9-10.5z"/><circle cx="7.5" cy="11" r="1.3"/><circle cx="10.5" cy="7" r="1.3"/><circle cx="15" cy="7.5" r="1.3"/>'],
    musik: ["Musik", "#d9729c", '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'],
    sport: ["Sport", "#1f8fbf", '<circle cx="12" cy="12" r="9"/><path d="M12 3c-3 3-3 15 0 18M12 3c3 3 3 15 0 18M3.5 9h17M3.5 15h17"/>'],
    religion: ["Religion / Ethik", "#b07a2c", "M12 20s-8-4.5-8-10.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8 3.5C20 15.5 12 20 12 20z"],
    werken: ["Werken", "#a0742c", "M14 4l6 6-3 3-6-6zM11 7l-8 8 3 3 8-8M3 21h7"],
    schulgarten: ["Schulgarten", "#5c9e2e", "M12 21v-9M12 12c0-4 3-7 8-7 0 4-3 7-8 7zM12 15c0-3-2.5-5-7-5 0 3 2.5 5 7 5zM5 21h14"],
    lesen: ["Lesezeit", "#3a5fc0", "M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14"],
    fruehstueck: ["Frühstück", "#d9533b", "M12 7c-1.5-1.5-6-2-7 2.5S7 20 9.5 20c1.2 0 1.6-.7 2.5-.7s1.3.7 2.5.7C17 20 20 14 19 9.5S13.5 5.5 12 7zM12 7c0-2 1-3.5 3-4"],
    pause: ["Hofpause", "#2f8a5f", '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'],
    mittag: ["Mittagessen", "#c98a4c", '<circle cx="13" cy="13" r="7"/><circle cx="13" cy="13" r="3.5"/><path d="M3 3v6a2 2 0 0 0 2 2v10M5 3v5M3 8h4"/>'],
    freiarbeit: ["Freiarbeit", "#4aa3c4", "M4 9h4a2 2 0 1 1 4 0h4v4a2 2 0 1 0 0 4v4H4v-4a2 2 0 1 1 0-4z"],
    wochenplan: ["Wochenplan", "#7c4ee0", "M5 3h14v18H5zM8 8l1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8h2M14 14h2"],
    projekt: ["Projekt", "#e0761a", "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"],
    computer: ["Computer", "#5a6b8c", "M3 4h18v12H3zM8 20h8M12 16v4"],
    schwimmen: ["Schwimmen", "#1f8fbf", "M2 17c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 21c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M8 13l4-6 4 3M16.5 6.5a1.5 1.5 0 1 0 0-.1"],
    ausflug: ["Ausflug", "#c2412d", '<path d="M4 17V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11zM4 11h16M8 4v7"/><circle cx="7.5" cy="18.5" r="1.8"/><circle cx="16.5" cy="18.5" r="1.8"/>'],
    foerder: ["Förderstunde", "#3a8f7d", "M4 20h4v-5h4v-5h4V5h4"],
    aufraeumen: ["Aufräumen", "#8a7a5c", "M4 10h16l-1.5 10h-13zM3 7h18M9 13v4M15 13v4"],
    hausaufgaben: ["Hausaufgaben", "#6a7fbf", "M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-5h4v5"],
    abschluss: ["Abschlusskreis", "#e0901a", "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"],
    eigen: ["Eigene Karte", "#7c8db5", '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12h8M12 8v8"/>'],
  };
  const svgS = k => { const d = S[k]?.[2] || S.eigen[2]; return `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`; };
  const WT = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  let el, uhrT, bearbeiten = false;

  const tagNr = () => new Date().getDay();
  /* Analoguhr: Stunden- und Minutenzeiger, feiner Sekundenzeiger */
  function analog(d) {
    const h = d.getHours() % 12, m = d.getMinutes(), s = d.getSeconds();
    const zeiger = (grad, l, kl) => `<line x1="50" y1="50" x2="${(50 + l * Math.sin(grad * Math.PI / 180)).toFixed(1)}" y2="${(50 - l * Math.cos(grad * Math.PI / 180)).toFixed(1)}" class="${kl}"/>`;
    let striche = ""; for (let i = 0; i < 60; i++) { const g = i * 6 * Math.PI / 180, l = i % 5 ? 3 : 7; striche += `<line x1="${(50 + 44 * Math.sin(g)).toFixed(1)}" y1="${(50 - 44 * Math.cos(g)).toFixed(1)}" x2="${(50 + (44 - l) * Math.sin(g)).toFixed(1)}" y2="${(50 - (44 - l) * Math.cos(g)).toFixed(1)}" class="${i % 5 ? "k" : "g"}"/>`; }
    return `<svg viewBox="0 0 100 100" class="kw-ab-analog" aria-hidden="true"><circle cx="50" cy="50" r="48" class="blatt"/>${striche}
      ${zeiger((h + m / 60) * 30, 25, "std")}${zeiger((m + s / 60) * 6, 36, "min")}${zeiger(s * 6, 38, "sek")}<circle cx="50" cy="50" r="3.2" class="mitte"/></svg>`;
  }
  function uhr() { const d = new Date(); return analog(d) + `<span>${d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}</span>`; }
  function plan() {
    const t = D.ablauf.tage[heute()];
    if (t) return t;
    return { karten: structuredClone(D.ablauf.vorlagen[tagNr()] || []), jetzt: -1, eigen: false };
  }
  function planSpeichern(p) {
    p.eigen = true; D.ablauf.tage = Object.fromEntries(Object.entries(D.ablauf.tage).filter(([d]) => d >= heute())); // alte Tage aufräumen
    D.ablauf.tage[heute()] = p; speichern();
  }
  const min = s => { if (!/^\d{1,2}:\d{2}$/.test(s || "")) return null; const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  function jetztIndex(p) {
    const n = new Date(), jetzt = n.getHours() * 60 + n.getMinutes();
    const mitZeit = p.karten.map((k, i) => [i, min(k.von), min(k.bis)]).filter(x => x[1] != null);
    if (mitZeit.length) {
      let best = -1;
      for (const [i, von, bis] of mitZeit) if (jetzt >= von && (bis == null || jetzt < bis)) best = i;
      if (best < 0) { // in einer Lücke: die nächste Karte ist dran; nach der letzten ist alles erledigt
        const vorher = mitZeit.filter(x => x[1] <= jetzt).pop();
        best = vorher ? (vorher[2] != null && jetzt >= vorher[2] ? vorher[0] + 1 : vorher[0]) : -1;
      }
      if (p.jetzt == null || p.jetzt < 0) return best;
    }
    return p.jetzt ?? -1;
  }

  /* aktuelle Karte: wie viel ist schon vorbei, wie lange noch */
  function rest(k) {
    const von = min(k.von), bis = min(k.bis); if (von == null || bis == null || bis <= von) return "";
    const n = new Date(), jetzt = n.getHours() * 60 + n.getMinutes() + n.getSeconds() / 60;
    if (jetzt < von || jetzt >= bis) return "";
    const noch = Math.ceil(bis - jetzt);
    return `<div class="kw-ab-rest"><div class="kw-ab-fort"><i style="width:${((jetzt - von) / (bis - von) * 100).toFixed(1)}%"></i></div><span>noch ${noch} Min.</span></div>`;
  }
  function zeichne() {
    if (!el) return;
    const p = plan(), j = jetztIndex(p), d = new Date();
    el.innerHTML = `<div class="kw-werk kw-ablauf ${bearbeiten ? "bearbeiten" : ""}">
      <div class="kw-ab-kopf">
        <div><b>${WT[d.getDay()]}</b><span>${d.toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" })}</span></div>
        <div class="kw-ab-uhr" id="kwUhr">${uhr()}</div>
        <div class="kw-ab-werkz">
          ${bearbeiten ? `<button class="kw-knopf" id="kwAbVorlage" data-tip="Diesen Plan für jeden ${WT[d.getDay()]} merken">${ic("M6 3h12v18l-6-4-6 4z")}Als ${WT[d.getDay()]}-Vorlage</button>` : ""}
          ${p.eigen && D.ablauf.vorlagen[d.getDay()]?.length ? `<button class="kw-rund" id="kwAbZurueck" data-tip="Vorlage für ${WT[d.getDay()]} wieder laden">${ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4")}</button>` : ""}
          <button class="kw-rund ${bearbeiten ? "an" : ""}" id="kwAbEdit" data-tip="${bearbeiten ? "Fertig" : "Plan bearbeiten"}">${bearbeiten ? ic("M5 12l5 5 9-10") : ic("M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4")}</button>
        </div>
      </div>
      <div class="kw-ab-karten">${p.karten.map((k, i) => `
        <div class="kw-ab-karte ${i === j ? "jetzt" : i < j ? "vorbei" : ""}" data-i="${i}" style="--f:${S[k.s]?.[1] || S.eigen[1]}">
          <div class="kw-ab-sym">${svgS(k.s)}</div>
          <b ${bearbeiten && k.s === "eigen" ? `contenteditable="plaintext-only" data-text="${i}"` : ""}>${esc(k.text || S[k.s]?.[0] || "")}</b>
          ${bearbeiten ? `<div class="kw-ab-zeit"><input type="time" value="${esc(k.von || "")}" data-von="${i}" aria-label="von"><span>–</span><input type="time" value="${esc(k.bis || "")}" data-bis="${i}" aria-label="bis"></div>
            <div class="kw-ab-bed"><button data-links="${i}" data-tip="Nach vorn">${ic("M15 6l-6 6 6 6")}</button><button data-weg="${i}" data-tip="Entfernen">${ic("M6 6l12 12M18 6L6 18")}</button><button data-rechts="${i}" data-tip="Nach hinten">${ic("M9 6l6 6-6 6")}</button></div>`
            : (k.von ? `<small>${esc(k.von)}${k.bis ? "–" + esc(k.bis) : ""}</small>` : "") + (i === j ? rest(k) : "")}
          ${i < j && !bearbeiten ? `<i class="kw-ab-haken">${ic("M5 12l5 5 9-10")}</i>` : ""}
        </div>`).join("")}
        ${!p.karten.length && !bearbeiten ? `<button class="kw-ab-neu" id="kwAbErste">${ic("M12 5v14M5 12h14")}Tagesplan anlegen</button>` : ""}
      </div>
      ${bearbeiten ? `<div class="kw-ab-palette">${Object.entries(S).map(([k, s]) => `<button data-neu="${k}" style="--f:${s[1]}">${svgS(k)}<small>${s[0]}</small></button>`).join("")}</div>` : ""}
    </div>`;
    const ae = (sel, f) => { const x = $(sel, el); if (x) x.onclick = f; };
    ae("#kwAbEdit", () => { bearbeiten = !bearbeiten; zeichne(); });
    ae("#kwAbErste", () => { bearbeiten = true; zeichne(); });
    ae("#kwAbVorlage", () => { D.ablauf.vorlagen[new Date().getDay()] = structuredClone(plan().karten); speichern(); const b = $("#kwAbVorlage", el); b.classList.add("gemerkt"); b.innerHTML = ic("M5 12l5 5 9-10") + "Gemerkt"; });
    ae("#kwAbZurueck", () => { delete D.ablauf.tage[heute()]; speichern(); zeichne(); });
    $(".kw-ab-karten", el).onclick = ev => {
      const t = ev.target, p2 = plan();
      const nimm = a => t.closest(`[data-${a}]`)?.dataset[a];
      let i;
      if ((i = nimm("weg")) != null) { p2.karten.splice(+i, 1); planSpeichern(p2); zeichne(); return; }
      if ((i = nimm("links")) != null) { i = +i; if (i > 0) [p2.karten[i - 1], p2.karten[i]] = [p2.karten[i], p2.karten[i - 1]]; planSpeichern(p2); zeichne(); return; }
      if ((i = nimm("rechts")) != null) { i = +i; if (i < p2.karten.length - 1) [p2.karten[i + 1], p2.karten[i]] = [p2.karten[i], p2.karten[i + 1]]; planSpeichern(p2); zeichne(); return; }
      if (bearbeiten) return;
      const k = t.closest(".kw-ab-karte"); if (!k) return;
      p2.jetzt = +k.dataset.i === jetztIndex(p2) ? +k.dataset.i + 1 : +k.dataset.i; planSpeichern(p2); zeichne();
    };
    $(".kw-ab-karten", el).onchange = ev => {
      const t = ev.target, p2 = plan();
      if (t.dataset.von != null) p2.karten[+t.dataset.von].von = t.value;
      if (t.dataset.bis != null) p2.karten[+t.dataset.bis].bis = t.value;
      p2.jetzt = -1; planSpeichern(p2);
    };
    $$("[data-text]", el).forEach(b => b.onblur = () => { const p2 = plan(); p2.karten[+b.dataset.text].text = b.innerText.trim() || "Eigene Karte"; planSpeichern(p2); });
    $(".kw-ab-palette", el)?.addEventListener("click", ev => {
      const b = ev.target.closest("[data-neu]"); if (!b) return;
      const p2 = plan(), letzte = p2.karten[p2.karten.length - 1];
      p2.karten.push({ s: b.dataset.neu, von: letzte?.bis || "", bis: "", text: b.dataset.neu === "eigen" ? "Eigene Karte" : "" });
      planSpeichern(p2); zeichne();
      $(".kw-ab-karten", el).lastElementChild?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  KL.werkzeug("ablauf", {
    name: "Ablauf", ic: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h4M7 17h7"/>',
    zeige(seite) {
      el = seite; bearbeiten = false; zeichne();
      clearInterval(uhrT);
      let letzteMin = new Date().getMinutes();
      uhrT = setInterval(() => {
        const n = new Date(); const u = $("#kwUhr", el); if (u) u.innerHTML = uhr();
        if (n.getMinutes() !== letzteMin && !bearbeiten) { letzteMin = n.getMinutes(); zeichne(); }
      }, 1000);
    },
    weg() { clearInterval(uhrT); el = null; },
  });
})();
