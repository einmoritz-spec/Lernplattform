/* Beobachtungen je Kind (Unterricht gestalten › Beobachtungen): Klassenübersicht, Verlauf übers Schuljahr, Erfassen für ein Kind
   oder die ganze Klasse, Zusammenstellung für Elterngespräch und Zeugnis (nur Anfangsbuchstabe).
   Einträge: js/beobachtung/tresor.js (verschlüsselt, nur auf diesem Gerät). Dazu kommt, nur gelesen, der Lernstand je Kind aus den
   geplanten Stunden (Kompetenzraster der Lernvoraussetzungen, p.lv.rast). Kinder: Klassen des Tafeltools.
   Eintrag: { id, k: Kind, kn: Name, kl: Klasse, d: Datum, b: Bereich, w: Thema, s: "" | n | t | s, x: Text }.
   Stufen wie im Kompetenzraster: s sicher, t teilweise, n noch nicht – als Füllung eines Kreises, ohne Ampelfarben. */
window.Beobachtungen = (() => {
  "use strict";
  const T = window.BeobTresor;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
  const IC = {
    schloss: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>', links: "M15 6l-6 6 6 6", rechts: "M9 6l6 6-6 6", runter: "M7 10l5 5 5-5", plus: "M12 5v14M5 12h14", ok: "M5 12.5l4.5 4.5L19 7",
    mehr: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>', stift: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4", muell: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
    blatt: "M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6", druck: "M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z", kopie: "M8 8h12v12H8zM4 16V4h12", klasse: "M4 20v-1a5 5 0 0 1 10 0v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M17 20v-1a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6",
    ab: "M12 4v12M7 11l5 5 5-5M5 21h14", auf: "M12 20V8M7 13l5-5 5 5M5 3h14", schluessel: '<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8L20 3M16 7l3 3"/>', auge: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', augeZu: "M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.2 6.3C3.6 8 2 12 2 12s3.5 7 10 7a9.6 9.6 0 0 0 4.4-1M9.9 9.9a3 3 0 0 0 4.2 4.2",
    kal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  };
  const STUFEN = [["n", "noch nicht"], ["t", "teilweise"], ["s", "sicher"]], STUFE = Object.fromEntries(STUFEN);
  /* Kreis je Stufe: leer, halb, voll; ohne Stufe ein kleiner Punkt */
  const kreis = (s, t) => `<svg class="bo-k k-${esc(s || "o")}" viewBox="0 0 16 16"${t ? ` role="img" aria-label="${esc(t)}"` : ' aria-hidden="true"'}>${s ? `<circle class="r" cx="8" cy="8" r="6.2"/>${s === "s" ? '<circle class="f" cx="8" cy="8" r="6.2"/>' : s === "t" ? '<path class="f" d="M8 1.8a6.2 6.2 0 0 1 0 12.4z"/>' : ""}` : '<circle class="f" cx="8" cy="8" r="3"/>'}</svg>`;

  const legende = `<div class="bo-leg">${STUFEN.map(([s, n]) => `<span>${kreis(s)}${n}</span>`).join("")}</div>`;

  /* Bereiche: Fächer des Portals und die Kompetenzbereiche der Seminar-Unterlagen (daten/lernvoraussetzungen.json); weitere Fächer auf Wunsch */
  const FACH = [["mathe", "Mathematik", "Mathe"], ["deutsch", "Deutsch"], ["sachunterricht", "Sachunterricht", "HSK"], ["schulgarten", "Schulgarten", "Garten"], ["werken", "Werken"], ...Faecher.ids.filter(f => Faecher.F[f].spaeter && Faecher.an(f)).map(f => [f, Faecher.F[f].name])];
  const KOMP = [["methode", "Methodenkompetenz", "Methoden"], ["selbst", "Selbst- und Sozialkompetenz", "Selbst/Sozial"]];
  const ANDERE = [["englisch", "Englisch"], ["sport", "Sport"], ["musik", "Musik"], ["kunst", "Kunst"], ["religion", "Religion / Ethik", "Reli/Ethik"]].filter(x => !FACH.some(y => y[0] === x[0]));
  const ALLE = [...FACH, ...ANDERE, ...KOMP], FARBE = { methode: "#3f8f9b", selbst: "var(--zs-fm)" };
  const bName = b => ALLE.find(x => x[0] === b)?.[1] || "Weiteres", bKurz = b => { const x = ALLE.find(y => y[0] === b); return x ? x[2] || x[1] : "Weiteres"; }, bFarbe = b => FARBE[b] || (FACH.some(x => x[0] === b) ? `var(--${b})` : "var(--grau)");

  let C, el, teil, unter, klId = null, zeit = "jahr", sj = null, sortiert = "name", entwurf = null, bearb = null, filter = new Set();
  let weitere = false, blattOhne = new Set(), blattStunden = true, blattDaten = true, fehler = 0;
  const S = () => window.Schuljahr, heute = () => S().heute();
  const lies = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const klassen = () => (lies("gsp.klassenwerkzeuge", {})?.klassen || []).filter(k => k.kinder?.length);
  const klasse = () => { const l = klassen(); return l.find(k => k.id === klId) || l.find(k => k.id === lies("gsp.klassenwerkzeuge", {}).aktiv) || l[0] || null; };
  const klName = k => /^klasse\b/i.test(k.name) ? k.name : "Klasse " + k.name;
  const tag = d => { const [y, m, t] = d.split("-"); return `${+t}.${+m}.`; }, tagLang = d => new Date(d + "T12:00").toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
  const norm = s => String(s || "").replace(/\s+/g, " ").trim(), gleich = s => norm(s).toLowerCase().replace(/[.!]$/, "");

  /* ---------- Daten ---------- */
  /* Lernstand aus geplanten Stunden: nur Tage, die schon waren */
  function ausStunden(kind) {
    const out = [], h = heute();
    for (const p of window.PL?.P || []) {
      if (!p.lv?.rast || !p.datum || p.datum > h) continue;
      for (const v of p.lv.vw || []) { const s = p.lv.rast[v.id]?.[kind], w = norm(v.t); if (!STUFE[s] || !w) continue;
        const kb = v.kb === "methode" || v.kb === "selbst" ? v.kb : ""; out.push({ id: "p:" + p.id + ":" + v.id, k: kind, d: p.datum, b: kb || window.PL.fachVon(p) || "weiteres", w, s, x: "", stunde: p.id, titel: p.titel || window.PL.themaVon(p)?.titel || "Stunde" }); }
    }
    return out;
  }
  const eigene = kind => T.alle().filter(e => e.k === kind);
  const alle = kind => [...eigene(kind), ...ausStunden(kind)].sort((a, b) => a.d.localeCompare(b.d) || (a.t || 0) - (b.t || 0));
  const jahrVon = d => S().von(d), jahr = () => sj ?? S().jetzt(), sjName = j => `${j}/${String(j + 1).slice(2)}`;
  function zeitraum(z = zeit) { const j = jahr(), a = S().beginn(j), e = S().beginn(j + 1), m = `${j + 1}-02-01`; return z === "1" ? [a, m] : z === "2" ? [m, e] : [a, e]; }
  const imZeitraum = (l, z) => { const [a, e] = zeitraum(z); return l.filter(x => x.d >= a && x.d < e); };
  const jahre = () => [...new Set([S().jetzt(), ...T.alle().map(e => jahrVon(e.d))])].sort((a, b) => b - a);
  const bereiche = l => { const da = new Set(l.map(e => e.b)); return [...FACH.filter(x => da.has(x[0]) || C.fachAn(x[0])), ...ANDERE.filter(x => da.has(x[0])), ...KOMP, ...(da.has("weiteres") ? [["weiteres", "Weiteres"]] : [])].map(x => x[0]); };
  const seit = d => { const n = Math.round((new Date(heute() + "T12:00") - new Date(d + "T12:00")) / 864e5); return n <= 0 ? "heute" : n === 1 ? "gestern" : n < 14 ? `vor ${n} Tagen` : n < 70 ? `vor ${Math.round(n / 7)} Wo.` : `vor ${Math.round(n / 30.4)} Mon.`; };
  const lange = d => !d || new Date(heute()) - new Date(d) > 42 * 864e5;
  /* kurze Meldung unten; mit zurueck: Knopf „Rückgängig“ (js/blatt/frage.js) */
  function meldung(t, zurueck) { if (zurueck) return ABFrage.rueckgaengig(t, zurueck); $(".ab-meldung")?.remove(); const m = document.createElement("div"); m.className = "ab-meldung"; m.textContent = t; document.body.append(m); setTimeout(() => m.remove(), 2600); }
  async function sichern(e) { try { return await T.speichern(e); } catch (x) { if (T.stand() === "offen") alert("Der Speicher dieses Browsers ist voll – der Eintrag wurde nicht gespeichert."); return null; } }

  /* ---------- Rahmen ---------- */
  async function zeige(ziel, t, u, ctx) {
    C = ctx; el = ziel; teil = t || ""; unter = u || ""; window.Planung.init(ctx);
    T.beiSchloss(() => { if (el?.isConnected && /^#\/gestalten\/beobachtungen/.test(location.hash)) zeichne(); });
    await Promise.all([S().laden(), window.LernVoraussetzungen.laden(), window.PlanKlassen.kalender()].map(p => Promise.resolve(p).catch(() => { })));
    zeichne();
  }
  function zeichne() {
    $(".pl-pop")?.remove();
    if (!T.kann()) { el.innerHTML = `<div class="seite leer">Dieser Browser kann nicht verschlüsseln – Beobachtungen sind hier nicht möglich.</div>`; return; }
    if (T.stand() !== "offen") return schloss();
    if (!klasse()) { el.innerHTML = `<div class="seite bo"><div class="bo-tor"><div class="gest-start il">${window.Gestalten?.bild("beobachtungen") || ""}</div><h2>Noch keine Klasse</h2><a class="pl-knopf haupt" href="#/klasse/liste">Klassenliste anlegen</a></div></div>`; return; }
    if (teil === "erfassen") return erfassen();
    if (teil) { const k = klassen().find(x => x.kinder.some(c => c.id === teil) && (!klId || x.id === klId)) || klassen().find(x => x.kinder.some(c => c.id === teil)), c = k?.kinder.find(x => x.id === teil) || waisen().find(x => x.id === teil);
      if (c) { if (k) klId = k.id; return unter === "blatt" ? blatt(k, c) : kindSeite(k, c); } }
    uebersicht();
  }

  /* ---------- Schloss ---------- */
  function schloss() {
    const neu = T.stand() === "neu";
    el.innerHTML = `<div class="seite bo"><form class="bo-tor" autocomplete="off"><div class="gest-start il">${window.Gestalten?.bild("beobachtungen") || ""}</div><h2>Beobachtungen</h2>
      <input type="password" id="boPw" autocomplete="${neu ? "new-password" : "current-password"}" autocapitalize="off" spellcheck="false" placeholder="${neu ? "Passwort festlegen (mind. 8 Zeichen)" : "Passwort"}" aria-label="Passwort">
      ${neu ? `<input type="password" id="boPw2" autocomplete="new-password" autocapitalize="off" spellcheck="false" placeholder="Passwort wiederholen" aria-label="Passwort wiederholen">` : ""}
      <button class="pl-knopf haupt">${neu ? "Einrichten" : "Öffnen"}</button><p class="bo-tor-f" role="alert" hidden></p>
      ${neu ? `<p class="bo-tor-h">Alles wird mit diesem Passwort verschlüsselt und bleibt auf diesem Gerät. Vergisst du es, sind die Einträge verloren.</p><button type="button" class="bo-tor-l" data-laden>Datei von einem anderen Gerät laden</button><input type="file" accept=".json,application/json" hidden>` : ""}</form></div>`;
    const f = $("form", el), i = $("#boPw", f), f_ = $(".bo-tor-f", f), kn = $(".haupt", f), sag = t => { f_.textContent = t; f_.hidden = false; };
    f.onsubmit = async e => {
      e.preventDefault(); const pw = i.value;
      if (neu) { if (pw.length < 8) return sag("Mindestens 8 Zeichen."); if (pw !== $("#boPw2", f).value) return sag("Die Passwörter sind verschieden."); }
      if (!pw) return; kn.disabled = true; f.classList.add("laeuft");
      try { if (neu) await T.anlegen(pw); else { await T.oeffnen(pw); fehler = 0; } zeichne(); }
      catch { await new Promise(ok => setTimeout(ok, Math.min(8000, 400 * 2 ** fehler++))); kn.disabled = false; f.classList.remove("laeuft"); sag("Das Passwort stimmt nicht."); i.select(); }
    };
    $("[data-laden]", f)?.addEventListener("click", () => $("input[type=file]", f).click());
    $("input[type=file]", f)?.addEventListener("change", e => e.target.files[0] && dateiLaden(e.target.files[0], $("[data-laden]", f)));
    i.focus();
  }

  /* ---------- Klassenübersicht ---------- */
  const waisen = () => { const da = new Set(klassen().flatMap(k => k.kinder.map(c => c.id))), m = new Map(); T.alle().forEach(e => { if (!da.has(e.k)) m.set(e.k, { id: e.k, name: e.kn || "?", kl: e.kl || "" }); }); return [...m.values()]; };
  const zeitWahl = () => `<div class="pl-seg bo-zeit" role="group">${[["jahr", "Schuljahr"], ["1", "1. Halbjahr"], ["2", "2. Halbjahr"]].map(([v, n]) => `<button data-zeit="${v}" class="${zeit === v ? "an" : ""}">${n}</button>`).join("")}</div>${jahre().length > 1 ? `<button class="pl-knopf bo-jahr" data-jahr>${sjName(jahr())}${ic(IC.runter)}</button>` : ""}`;
  function zeitBinden() {
    $(".bo-zeit", el)?.addEventListener("click", e => { const b = e.target.closest("[data-zeit]"); if (b) { zeit = b.dataset.zeit; zeichne(); } });
    $("[data-jahr]", el)?.addEventListener("click", e => PL.pop(e.currentTarget, jahre().map(j => `<button class="pl-pop-eintrag leise" data-j="${j}">Schuljahr ${sjName(j)}${j === jahr() ? ic(IC.ok) : ""}</button>`).join(""), p => { p.onclick = x => { const b = x.target.closest("[data-j]"); if (b) { sj = +b.dataset.j; p.remove(); zeichne(); } }; }));
    $("[data-zu]", el)?.addEventListener("click", () => T.schliessen());
  }
  function uebersicht() {
    const k = klasse(), kl = klassen(), daten = k.kinder.map(c => { const l = alle(c.id); return { c, l: imZeitraum(l), letzt: l.at(-1)?.d || "" }; }), bs = bereiche(daten.flatMap(x => x.l));
    const reihe = [...daten]; if (sortiert === "zeit") reihe.sort((a, b) => a.letzt.localeCompare(b.letzt) || a.c.name.localeCompare(b.c.name, "de")); else reihe.sort((a, b) => a.c.name.localeCompare(b.c.name, "de"));
    const zelle = l => { const n = l.length, z = l.slice(-3); return n ? `<span class="bo-z" title="${n} ${n === 1 ? "Eintrag" : "Einträge"}">${z.map(e => kreis(e.s)).join("")}${n > 3 ? `<i>${n}</i>` : ""}</span>` : ""; };
    const w = waisen();
    el.innerHTML = `<div class="seite bo"><div class="bo-kopf">
        ${kl.length > 1 ? `<button class="pl-knopf bo-kl" data-kl>${esc(klName(k))}${ic(IC.runter)}</button>` : `<h2>${esc(klName(k))}</h2>`}${zeitWahl()}<span class="bo-luft"></span>
        <a class="pl-knopf haupt" href="#/gestalten/beobachtungen/erfassen">${ic(IC.plus)}Ganze Klasse</a><button class="pl-rund" data-mehr data-tip="Mehr" aria-label="Mehr">${ic(IC.mehr)}</button><button class="pl-rund" data-zu data-tip="Sperren" aria-label="Sperren">${ic(IC.schloss)}</button></div>
      <div class="bo-tab-r"><table class="bo-tab"><thead><tr><th class="n"><button data-sort="name" class="${sortiert === "name" ? "an" : ""}">${k.kinder.length} Kinder</button></th>${bs.map(b => `<th style="--f:${bFarbe(b)}"><span>${esc(bKurz(b))}</span></th>`).join("")}<th class="alle"></th><th class="z"><button data-sort="zeit" class="${sortiert === "zeit" ? "an" : ""}" data-tip="Wer am längsten nichts hat, zuerst">Zuletzt</button></th></tr></thead>
        <tbody>${reihe.map(({ c, l, letzt }) => `<tr data-kind="${esc(c.id)}"><th class="n"><a href="#/gestalten/beobachtungen/${esc(c.id)}">${esc(c.name)}</a></th>${bs.map(b => `<td style="--f:${bFarbe(b)}">${zelle(l.filter(e => e.b === b))}</td>`).join("")}<td class="alle">${l.slice(-5).map(e => `<span style="--f:${bFarbe(e.b)}">${kreis(e.s)}</span>`).join("")}</td><td class="z ${lange(letzt) ? "lang" : ""}">${letzt ? seit(letzt) : "–"}</td></tr>`).join("")}</tbody></table></div>
      ${legende.replace("</div>", `<span>${kreis("")}Notiz</span></div>`)}
      ${w.length ? `<h3 class="bo-h">Nicht mehr in einer Klasse</h3><div class="bo-waisen">${w.map(c => `<span><a href="#/gestalten/beobachtungen/${esc(c.id)}">${esc(c.name)}<small>${esc(c.kl)} · ${eigene(c.id).length}</small></a><button data-waise="${esc(c.id)}" data-tip="Einträge löschen" aria-label="Einträge löschen">${ic(IC.muell)}</button></span>`).join("")}</div>` : ""}</div>`;
    zeitBinden();
    $("[data-kl]", el)?.addEventListener("click", e => PL.pop(e.currentTarget, kl.map(x => `<button class="pl-pop-eintrag leise" data-k="${esc(x.id)}">${esc(klName(x))}<small>${x.kinder.length}</small></button>`).join(""), p => { p.onclick = y => { const b = y.target.closest("[data-k]"); if (b) { klId = b.dataset.k; p.remove(); zeichne(); } }; }));
    $(".bo-tab", el).onclick = e => { const s = e.target.closest("[data-sort]"); if (s) { sortiert = s.dataset.sort; zeichne(); return; } const r = e.target.closest("[data-kind]"); if (r && !e.target.closest("a")) location.hash = "#/gestalten/beobachtungen/" + r.dataset.kind; };
    $("[data-mehr]", el).onclick = e => mehr(e.currentTarget);
    $(".bo-waisen", el)?.addEventListener("click", async e => { const b = e.target.closest("[data-waise]"); if (!b) return; const l = eigene(b.dataset.waise); if (await ABFrage.frage({ titel: `${l.length} ${l.length === 1 ? "Eintrag" : "Einträge"} löschen?`, text: l[0]?.kn || "", ja: "Löschen" })) { T.loeschen(l.map(x => x.id)); zeichne(); } });
  }
  function mehr(knopf) {
    const alt = jahre().filter(j => T.alle().some(e => jahrVon(e.d) === j));
    PL.pop(knopf, `<button class="pl-pop-eintrag leise" data-t="mit">${ic(IC.ab)}Auf ein anderes Gerät mitnehmen</button><button class="pl-pop-eintrag leise" data-t="laden">${ic(IC.auf)}Datei von einem anderen Gerät</button>
      <button class="pl-pop-eintrag leise" data-t="pw">${ic(IC.schluessel)}Passwort ändern</button>${alt.map(j => `<button class="pl-pop-eintrag leise gefahr" data-j="${j}">${ic(IC.muell)}Schuljahr ${sjName(j)} löschen<small>${T.alle().filter(e => jahrVon(e.d) === j).length}</small></button>`).join("")}
      <button class="pl-pop-eintrag leise gefahr" data-t="alles">${ic(IC.muell)}Alles löschen</button><input type="file" accept=".json,application/json" hidden>`, p => {
      const f = $("input", p); f.onchange = () => { if (f.files[0]) dateiLaden(f.files[0], knopf); };
      p.onclick = async e => {
        const b = e.target.closest("[data-t],[data-j]"); if (!b) return; const t = b.dataset.t;
        if (t === "laden") return f.click(); p.remove();
        if (t === "mit") { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(T.exportieren())], { type: "application/json" })); a.download = `Beobachtungen ${heute()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
        if (t === "pw") passwortPop(knopf);
        if (t === "alles" && await ABFrage.frage({ titel: "Alle Beobachtungen löschen?", text: "Auf diesem Gerät, samt Passwort. Das lässt sich nicht rückgängig machen.", ja: "Löschen" })) T.allesLoeschen();
        if (b.dataset.j) { const l = T.alle().filter(x => jahrVon(x.d) === +b.dataset.j); if (await ABFrage.frage({ titel: `Schuljahr ${sjName(+b.dataset.j)} löschen?`, text: `${l.length} Einträge. Das lässt sich nicht rückgängig machen.`, ja: "Löschen" })) { T.loeschen(l.map(x => x.id)); sj = null; zeichne(); } }
      };
    });
  }
  function passwortPop(knopf) {
    PL.pop(knopf, `<div class="pl-pop-titel">Passwort ändern</div><form class="bo-pwf"><input type="password" autocomplete="current-password" placeholder="Jetziges Passwort"><input type="password" autocomplete="new-password" placeholder="Neues Passwort (mind. 8 Zeichen)"><button class="pl-knopf haupt">Ändern</button><p class="bo-tor-f" hidden></p></form>`, p => {
      const [a, n] = $$("input", p), f = $("p", p); $("form", p).onsubmit = async e => { e.preventDefault(); if (n.value.length < 8) { f.textContent = "Mindestens 8 Zeichen."; f.hidden = false; return; } try { await T.passwortAendern(a.value, n.value); p.remove(); meldung("Passwort geändert"); } catch { f.textContent = "Das jetzige Passwort stimmt nicht."; f.hidden = false; } };
    });
  }
  async function dateiLaden(datei, knopf) {
    let d; try { d = JSON.parse(await datei.text()); if (d.art !== "beobachtungen") throw 0; } catch { alert("Das ist keine Datei mit Beobachtungen."); return; }
    PL.pop(knopf, `<div class="pl-pop-titel">Passwort der Datei</div><form class="bo-pwf"><input type="password" autocomplete="off" placeholder="Passwort"><button class="pl-knopf haupt">Laden</button><p class="bo-tor-f" hidden></p></form>`, p => {
      $("form", p).onsubmit = async e => {
        e.preventDefault();
        /* Kind auf diesem Gerät unter anderer Kennung: gleicher Name in gleichnamiger Klasse */
        const ids = new Set(klassen().flatMap(k => k.kinder.map(c => c.id))), passend = x => { if (ids.has(x.k)) return; const c = klassen().filter(k => k.name === x.kl).flatMap(k => k.kinder).filter(c => c.name === x.kn); if (c.length === 1) x.k = c[0].id; };
        try { const n = await T.importieren(d, $("input", p).value, passend); p.remove(); zeichne(); meldung(n ? `${n} ${n === 1 ? "Eintrag" : "Einträge"} übernommen` : "Nichts Neues in der Datei"); }
        catch { const f = $("p", p); f.textContent = "Das Passwort stimmt nicht."; f.hidden = false; }
      };
    });
  }

  /* ---------- Verlauf übers Schuljahr ---------- */
  function verlauf(l, bs) {
    const W = Math.max(300, ($(".bo-verlauf", el)?.clientWidth || 800)), schmal = W < 560, L = schmal ? 90 : 128, R = 14, ZH = 42, O = 26, H = O + bs.length * ZH + 4;
    let [a, e] = zeitraum(); if (e > `${jahr() + 1}-08-01`) e = `${jahr() + 1}-08-01`; const t0 = +new Date(a + "T00:00"), t1 = +new Date(e + "T00:00"), X = d => L + Math.min(1, (new Date(d + "T12:00") - t0) / (t1 - t0)) * (W - L - R);
    let s = ""; const K = window.PlanKlassen, land = K?.land?.();
    (kal?.laender?.[land]?.ferien || []).forEach(f => { if (f[1] < a || f[0] >= e || f[0] === f[1]) return; const x = Math.max(L, X(f[0])), x2 = Math.min(W - R, X(f[1])); if (x2 - x > 1) s += `<rect class="fe" x="${x.toFixed(1)}" y="${O}" width="${(x2 - x).toFixed(1)}" height="${H - O - 4}"><title>${esc(f[2])}</title></rect>`; });
    const M = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
    for (let d = new Date(+a.slice(0, 4), +a.slice(5, 7) - 1, 1); d < t1; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) { const x0 = Math.max(L, X(iso(d))), x1 = Math.min(W - R, X(iso(new Date(d.getFullYear(), d.getMonth() + 1, 1)))); if (d > t0) s += `<path class="mo" d="M${x0.toFixed(1)} ${O}V${H - 4}"/>`; if (x1 - x0 > 20) s += `<text class="mt" x="${((x0 + x1) / 2).toFixed(1)}" y="15">${schmal && x1 - x0 < 30 ? M[d.getMonth()][0] : M[d.getMonth()]}</text>`; }
    bs.forEach((b, i) => {
      const y = O + i * ZH + ZH / 2, le = l.filter(x => x.b === b); s += `<text class="be" x="0" y="${y + 4.5}">${esc(schmal ? bKurz(b) : W > 700 && bName(b).length < 17 ? bName(b) : bKurz(b))}</text><path class="li" d="M${L} ${y}H${W - R}"/>`;
      /* liegen Punkte zu dicht, weichen sie nach oben und unten aus – das Datum auf der Achse bleibt möglichst genau */
      const reihen = [[0, -99], [-11.5, -99], [11.5, -99]], pos = new Map(), py = new Map();
      le.forEach(x => { const px = X(x.d), z = reihen.find(q => q[1] + 13 <= px) || reihen.reduce((m, q) => q[1] < m[1] ? q : m); z[1] = Math.min(W - R, Math.max(px, z[1] + 7)); pos.set(x.id, z[1]); py.set(x.id, y + z[0]); });
      /* gleiches Thema: verbunden */
      const nach = new Map(); le.filter(x => x.w && x.s).forEach(x => { const v = nach.get(gleich(x.w)); if (v) s += `<path class="vb" style="--f:${bFarbe(b)}" d="M${pos.get(v).toFixed(1)} ${py.get(v)}Q${((pos.get(v) + pos.get(x.id)) / 2).toFixed(1)} ${Math.min(py.get(v), py.get(x.id)) - 13} ${pos.get(x.id).toFixed(1)} ${py.get(x.id)}"/>`; nach.set(gleich(x.w), x.id); });
      le.forEach(x => { s += `<g class="pt" tabindex="0" role="button" data-e="${esc(x.id)}" style="--f:${bFarbe(b)}" transform="translate(${pos.get(x.id).toFixed(1)} ${py.get(x.id)})"><title>${esc([tag(x.d), x.w, STUFE[x.s], x.x].filter(Boolean).join(" · ").slice(0, 200))}</title><circle class="tf" r="${schmal ? 11 : 9}"/><circle class="bg" r="6.3"/>${x.s ? `<circle class="r" r="5"/>${x.s === "s" ? '<circle class="f" r="5"/>' : x.s === "t" ? '<path class="f" d="M0-5a5 5 0 0 1 0 10z"/>' : ""}` : '<circle class="f" r="3"/>'}</g>`; });
    });
    const h = heute(); if (h >= a && h < e) s += `<path class="he" d="M${X(h).toFixed(1)} ${O - 5}V${H - 4}"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${s}</svg>`;
  }
  let kal = null; const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  function kindSeite(k, c) {
    const l = imZeitraum(alle(c.id)), bs = bereiche(l).filter(b => l.some(e => e.b === b)), reihe = k ? [...k.kinder].sort((a, b) => a.name.localeCompare(b.name, "de")) : [c], i = reihe.findIndex(x => x.id === c.id), nb = n => reihe.length > 1 ? reihe[(i + n + reihe.length) % reihe.length] : null;
    filter = new Set([...filter].filter(b => bs.includes(b)));
    if (bearb && bearb.k !== c.id) bearb = null; if (entwurf && entwurf.k !== c.id) entwurf = null;
    el.innerHTML = `<div class="seite bo bo-kind"><div class="bo-kopf"><a class="pl-rund" href="#/gestalten/beobachtungen" data-tip="Zur Klasse" aria-label="Zur Klasse">${ic(IC.links)}</a><h2>${esc(c.name)}</h2>
        ${nb(1) ? `<span class="bo-blaettern"><a href="#/gestalten/beobachtungen/${nb(-1).id}" data-tip="${esc(nb(-1).name)}" aria-label="Voriges Kind">${ic(IC.links)}</a><a href="#/gestalten/beobachtungen/${nb(1).id}" data-tip="${esc(nb(1).name)}" aria-label="Nächstes Kind">${ic(IC.rechts)}</a></span>` : ""}${zeitWahl()}<span class="bo-luft"></span>
        ${l.length ? `<a class="pl-knopf" href="#/gestalten/beobachtungen/${esc(c.id)}/blatt">${ic(IC.blatt)}Für Gespräch und Zeugnis</a>` : ""}<button class="pl-rund" data-zu data-tip="Sperren" aria-label="Sperren">${ic(IC.schloss)}</button></div>
      <div class="bo-raster"><div class="bo-haupt"><div class="bo-oben">${l.length ? `<div class="bo-karte bo-verlauf-k"><div class="bo-verlauf"></div></div>` : ""}
        ${bs.length > 1 ? `<div class="bo-filter"><button data-b="" class="${filter.size ? "" : "an"}">Alle</button>${bs.map(b => `<button data-b="${b}" class="${filter.has(b) ? "an" : ""}" style="--f:${bFarbe(b)}"><i></i>${esc(bKurz(b))}</button>`).join("")}</div>` : ""}</div>
        <div class="bo-liste"></div></div>
        ${k ? `<div class="bo-neben"><div class="bo-karte bo-neu"></div></div>` : ""}</div></div>`;
    zeitBinden(); listeZeichnen(l); if (k) eingabe(k, c);
    const v = $(".bo-verlauf", el); if (v) { const male = () => { if (v.isConnected && v.clientWidth) v.innerHTML = verlauf(l, bs); }; window.PlanKlassen.kalender().then(x => { kal = x; male(); }); male(); let bw = v.clientWidth; new ResizeObserver(() => { if (v.clientWidth !== bw) { bw = v.clientWidth; male(); } }).observe(v);
      const hin = e => { const p = e.target.closest(".pt"); if (!p) return; if (filter.size && !filter.has(l.find(x => x.id === p.dataset.e)?.b)) { filter.clear(); $$(".bo-filter button", el).forEach(b => b.classList.toggle("an", !b.dataset.b)); listeZeichnen(l); }
        const z = $(`.bo-e[data-e="${CSS.escape(p.dataset.e)}"]`, el); if (!z) return; z.scrollIntoView({ block: "center", behavior: "smooth" }); $$(".bo-e.da", el).forEach(x => x.classList.remove("da")); void z.offsetWidth; z.classList.add("da"); };
      v.onclick = hin; v.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hin(e); } }; }
    $(".bo-filter", el)?.addEventListener("click", e => { const b = e.target.closest("[data-b]"); if (!b) return; const x = b.dataset.b; if (!x) filter.clear(); else filter.has(x) ? filter.delete(x) : filter.add(x); $$(".bo-filter button", el).forEach(y => y.classList.toggle("an", y.dataset.b ? filter.has(y.dataset.b) : !filter.size)); listeZeichnen(l); });
    $(".bo-liste", el).onclick = async e => {
      const z = e.target.closest(".bo-e"); if (!z) return; const x = T.alle().find(y => y.id === z.dataset.e); if (!x) return;
      if (e.target.closest("[data-weg]")) { const alt = { ...x }; T.loeschen(x.id); if (bearb?.id === x.id) bearb = null; zeichne(); meldung("Eintrag gelöscht", async () => { if (await sichern(alt)) zeichne(); }); }
      if (e.target.closest("[data-aendern]")) { bearb = { ...x }; eingabe(k, c); $(".bo-neu", el).classList.add("offen"); $(".bo-neu", el).scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    };
  }
  function listeZeichnen(l) {
    const z = $(".bo-liste", el), f = l.filter(e => !filter.size || filter.has(e.b)).reverse(); let mon = "";
    z.innerHTML = f.map(e => { const m = new Date(e.d + "T12:00").toLocaleDateString("de-DE", { month: "long", year: "numeric" }), h = m !== mon ? `<h3 class="bo-h">${m}</h3>` : ""; mon = m;
      return `${h}<article class="bo-e" data-e="${esc(e.id)}" style="--f:${bFarbe(e.b)}"><time>${tag(e.d)}</time><div><span class="bo-e-b">${esc(bName(e.b))}</span>${e.w ? `<b>${esc(e.w)}</b>` : ""}${e.x ? `<p>${esc(e.x)}</p>` : ""}${e.stunde ? `<a class="bo-e-s" href="#/gestalten/planung/${esc(e.stunde)}">${ic(IC.kal)}${esc(e.titel)}</a>` : ""}</div>${e.s ? `<span class="bo-e-st">${kreis(e.s)}${STUFE[e.s]}</span>` : ""}${e.stunde ? "" : `<span class="bo-e-k"><button data-aendern data-tip="Ändern" aria-label="Ändern">${ic(IC.stift)}</button><button data-weg data-tip="Löschen" aria-label="Löschen">${ic(IC.muell)}</button></span>`}</article>`; }).join("") || `<div class="bo-leer">Noch keine Einträge in diesem Zeitraum</div>`;
  }

  /* ---------- Eingabe für ein Kind ---------- */
  const bereichChips = (b, mitWeiteren) => `<div class="bo-chips" role="group" aria-label="Bereich">${[...FACH.filter(x => C.fachAn(x[0])), ...KOMP, ...ANDERE.filter(x => mitWeiteren || x[0] === b)].map(x => `<button type="button" data-b="${x[0]}" class="${x[0] === b ? "an" : ""}" style="--f:${bFarbe(x[0])}">${esc(x[2] || x[1])}</button>`).join("")}${mitWeiteren ? "" : `<button type="button" class="mehr" data-weitere aria-label="Weitere Fächer" data-tip="Weitere Fächer">${ic(IC.plus)}</button>`}</div>`;
  const stufenWahl = s => `<div class="bo-stufen" role="group" aria-label="Stand">${STUFEN.map(([v, n]) => `<button type="button" data-s="${v}" class="${s === v ? "an" : ""}">${kreis(v)}${n}</button>`).join("")}</div>`;
  /* schon benutzte Themen eines Bereichs, neueste zuerst: gleiche Schreibweise = zusammenhängender Verlauf */
  const themenListe = (b, kind) => { const m = new Map(); [...T.alle(), ...(kind ? ausStunden(kind) : klasse().kinder.slice(0, 3).flatMap(c => ausStunden(c.id)))].filter(e => e.b === b && e.w).sort((x, y) => y.d.localeCompare(x.d)).forEach(e => { if (!m.has(gleich(e.w))) m.set(gleich(e.w), e.w); }); return [...m.values()].slice(0, 30); };
  function eingabe(k, c) {
    const box = $(".bo-neu", el), e = bearb || (entwurf ||= { k: c.id, d: heute(), b: letzterBereich, w: "", s: "", x: "" });
    const zeig = () => {
      box.innerHTML = `<button class="bo-neu-auf" type="button">${ic(IC.plus)}Beobachtung</button><form><div class="bo-neu-k"><b>${bearb ? "Eintrag ändern" : "Neue Beobachtung"}</b><label class="bo-datum"><input type="date" value="${esc(e.d)}" max="${heute()}" aria-label="Datum"></label></div>
        ${bereichChips(e.b, weitere)}<input class="bo-w" list="boThemen" placeholder="Thema" value="${esc(e.w)}" maxlength="120" autocomplete="off" aria-label="Thema"><datalist id="boThemen">${themenListe(e.b, c.id).map(t => `<option value="${esc(t)}">`).join("")}</datalist>
        ${stufenWahl(e.s)}<textarea rows="4" placeholder="Was hast du beobachtet?" aria-label="Beobachtung">${esc(e.x)}</textarea><div class="bo-neu-f"><span class="bo-hinweis" role="status"></span>${bearb ? `<button type="button" class="pl-knopf" data-ab>Abbrechen</button>` : ""}<button class="pl-knopf haupt">Speichern</button></div></form>`;
      const f = $("form", box), kn = $(".haupt", f), ok = () => {
        const x = norm(e.x), w = norm(e.w), datum = e.d && e.d <= heute(); kn.disabled = !(x || w && e.s) || !datum;
        sperrHinweis(f, $(".bo-hinweis", f), !x && !w && e.s ? "Thema fehlt" : !x && w && !e.s ? "Stand oder Notiz fehlt" : !datum && (x || w) ? "Datum prüfen" : "");
      }; ok();
      $(".bo-neu-auf", box).onclick = () => box.classList.add("offen");
      f.oninput = () => { e.d = $("[type=date]", f).value; e.w = $(".bo-w", f).value; e.x = $("textarea", f).value; ok(); };
      f.onclick = ev => { const b = ev.target.closest("[data-b]"), s = ev.target.closest("[data-s]");
        if (b) { e.b = letzterBereich = b.dataset.b; zeig(); } else if (s) { e.s = e.s === s.dataset.s ? "" : s.dataset.s; $$("[data-s]", f).forEach(x => x.classList.toggle("an", x.dataset.s === e.s)); ok(); } else if (ev.target.closest("[data-weitere]")) { weitere = true; zeig(); } else if (ev.target.closest("[data-ab]")) { bearb = null; box.classList.remove("offen"); eingabe(k, c); } };
      f.onsubmit = async ev => { ev.preventDefault(); if (kn.disabled) return; kn.disabled = true;
        const neu = await sichern({ ...e, k: c.id, kn: c.name, kl: k.name, w: norm(e.w), x: e.x.trim() }); if (!neu) { kn.disabled = false; return; } bearb ? bearb = null : entwurf = null;
        if (jahrVon(neu.d) !== jahr()) sj = jahrVon(neu.d); const [a, z] = zeitraum(); if (neu.d < a || neu.d >= z) zeit = "jahr"; if (filter.size && !filter.has(neu.b)) filter.clear();
        const y = scrollY; zeichne(); scrollTo(0, y); $(`.bo-e[data-e="${CSS.escape(neu.id)}"]`, el)?.classList.add("da"); };
    };
    zeig();
  }
  /* sagt, warum „Speichern“ noch grau ist; fehlt das Thema, wird das Feld markiert */
  function sperrHinweis(wurzel, ort, text) { ort.textContent = text; $(".bo-w", wurzel).classList.toggle("fehlt", text === "Thema fehlt"); }
  let letzterBereich = "mathe";

  /* ---------- Ganze Klasse: ein Thema, je Kind ein Stand ---------- */
  let kE = null;
  function erfassen() {
    const k = klasse(); if (!kE || kE.kl !== k.id) kE = { kl: k.id, b: letzterBereich, w: "", d: heute(), st: {}, x: {} };
    const ks = [...k.kinder].sort((a, b) => a.name.localeCompare(b.name, "de")), n = () => ks.filter(c => kE.st[c.id] || norm(kE.x[c.id])).length;
    el.innerHTML = `<div class="seite bo bo-erf"><div class="bo-kopf"><a class="pl-rund" href="#/gestalten/beobachtungen" data-tip="Zur Klasse" aria-label="Zur Klasse">${ic(IC.links)}</a><h2>${esc(klName(k))}</h2><span class="bo-luft"></span><span class="bo-hinweis" role="status"></span><button class="pl-knopf haupt" data-sichern></button><button class="pl-rund" data-zu data-tip="Sperren" aria-label="Sperren">${ic(IC.schloss)}</button></div>
      <div class="bo-karte bo-erf-k">${bereichChips(kE.b, weitere)}<div class="bo-erf-z"><input class="bo-w" list="boThemen" placeholder="Thema, z. B. Uhrzeiten ablesen" value="${esc(kE.w)}" maxlength="120" autocomplete="off" aria-label="Thema"><datalist id="boThemen">${themenListe(kE.b).map(t => `<option value="${esc(t)}">`).join("")}</datalist><label class="bo-datum"><input type="date" value="${kE.d}" max="${heute()}" aria-label="Datum"></label></div></div>
      ${legende}<div class="bo-karte bo-erf-l"><div class="bo-erf-r kopf"><span>Alle übrigen</span><div class="bo-stufen">${STUFEN.map(([v, nm]) => `<button type="button" data-alle="${v}" data-tip="Alle übrigen: ${nm}">${kreis(v)}${nm}</button>`).join("")}</div></div>
        ${ks.map(c => `<div class="bo-erf-r" data-kind="${esc(c.id)}"><b>${esc(c.name)}</b>${stufenWahl(kE.st[c.id])}<input placeholder="Notiz" value="${esc(kE.x[c.id] || "")}" aria-label="Notiz zu ${esc(c.name)}"></div>`).join("")}</div></div>`;
    const kn = $("[data-sichern]", el), ok = () => { const z = n(); kn.textContent = z ? `${z} ${z === 1 ? "Kind" : "Kinder"} speichern` : "Speichern"; const datum = kE.d && kE.d <= heute(), thema = !norm(kE.w) && ks.some(c => kE.st[c.id] && !norm(kE.x[c.id])); /* wie beim einzelnen Kind: eine Notiz reicht auch ohne Thema */ kn.disabled = !z || thema || !datum; sperrHinweis(el, $(".bo-hinweis", el), thema ? "Thema fehlt" : z && !datum ? "Datum prüfen" : ""); }; ok(); zeitBinden();
    const S_ = (r, v) => $$("[data-s]", r).forEach(x => x.classList.toggle("an", x.dataset.s === v));
    $(".bo-erf-k", el).onclick = e => { const b = e.target.closest("[data-b]"); if (b) { kE.b = letzterBereich = b.dataset.b; erfassen(); } else if (e.target.closest("[data-weitere]")) { weitere = true; erfassen(); } };
    $(".bo-erf-k", el).oninput = () => { kE.w = $(".bo-w", el).value; kE.d = $("[type=date]", el).value; ok(); };
    $(".bo-erf-l", el).onclick = e => { const a = e.target.closest("[data-alle]"), s = e.target.closest("[data-s]"), r = e.target.closest("[data-kind]");
      if (a) $$(".bo-erf-r[data-kind]", el).forEach(z => { if (!kE.st[z.dataset.kind]) { kE.st[z.dataset.kind] = a.dataset.alle; S_(z, a.dataset.alle); } });
      else if (s && r) { const i = r.dataset.kind; kE.st[i] = kE.st[i] === s.dataset.s ? "" : s.dataset.s; S_(r, kE.st[i]); } ok(); };
    $(".bo-erf-l", el).oninput = e => { const r = e.target.closest("[data-kind]"); if (r) { kE.x[r.dataset.kind] = e.target.value; ok(); } };
    kn.onclick = async () => { kn.disabled = true; const z = []; for (const c of ks) { const s = kE.st[c.id] || "", x = (kE.x[c.id] || "").trim(); if (!s && !x) continue; const e = await sichern({ k: c.id, kn: c.name, kl: k.name, d: kE.d, b: kE.b, w: norm(kE.w), s, x }); if (!e) return ok(); z.push(e.id); }
      kE = null; location.hash = "#/gestalten/beobachtungen"; setTimeout(() => meldung(`${z.length} Einträge gespeichert`, () => { T.loeschen(z); zeichne(); }), 300); };
  }

  /* ---------- Zusammenstellung für Gespräch und Zeugnis: immer nur der Anfangsbuchstabe, Namen im Text ebenso ---------- */
  const an = t => window.LernVoraussetzungen.anonym(t), initial = n => (norm(n).match(/\p{L}/u)?.[0] || "K").toUpperCase() + ".";
  function gliederung(c) {
    const l = imZeitraum(alle(c.id)).filter(e => blattStunden || !e.stunde);
    return bereiche(l).map(b => { const lb = l.filter(e => e.b === b), m = new Map(); lb.filter(e => e.s && e.w).forEach(e => { const g = gleich(e.w); (m.get(g) || m.set(g, []).get(g)).push(e); });
      return { b, stand: [...m.values()].map(v => ({ id: v.map(e => e.id).join("|"), w: v.at(-1).w, v: v.filter((e, i) => i === 0 || e.s !== v[i - 1].s) })), text: lb.filter(e => e.x) }; }).filter(x => x.stand.length || x.text.length);
  }
  function blatt(k, c) {
    const G = gliederung(c), [a] = zeitraum(), zr = (zeit === "jahr" ? "Schuljahr " : zeit + ". Halbjahr ") + sjName(jahr()), ohne = id => blattOhne.has(id) ? " aus" : "", kl = k ? klName(k) : c.kl;
    const zeileW = (id, html) => `<li class="bo-bz${ohne(id)}" data-id="${esc(id)}">${html}<button data-aus aria-label="Ein- oder ausblenden">${ic(blattOhne.has(id) ? IC.augeZu : IC.auge)}</button></li>`;
    el.innerHTML = `<div class="seite bo bo-blattseite"><div class="bo-kopf"><a class="pl-rund" href="#/gestalten/beobachtungen/${esc(c.id)}" data-tip="Zurück" aria-label="Zurück">${ic(IC.links)}</a>${zeitWahl()}<label class="bo-schalter"><input type="checkbox" data-stunden ${blattStunden ? "checked" : ""}><i></i>Lernstand aus Stunden</label><label class="bo-schalter"><input type="checkbox" data-daten ${blattDaten ? "checked" : ""}><i></i>Datum</label><span class="bo-luft"></span>
        <button class="pl-knopf" data-kopie>${ic(IC.kopie)}<span>Text kopieren</span></button><button class="pl-knopf haupt" data-druck>${ic(IC.druck)}Drucken</button><button class="pl-rund" data-zu data-tip="Sperren" aria-label="Sperren">${ic(IC.schloss)}</button></div>
      <div class="bo-papier${blattDaten ? "" : " ohne-d"}"><header><h1>${initial(c.name)}<span>${esc(kl)}</span></h1><p>${zr}</p></header>
        ${G.map(g => `<section style="--f:${bFarbe(g.b)}"><h2>${esc(bName(g.b))}</h2>${g.stand.length ? `<ul class="st">${g.stand.map(s => zeileW(s.id, `<span class="w">${esc(an(s.w))}</span><span class="v">${s.v.map(e => `<span>${kreis(e.s)}${STUFE[e.s]}<time>${tag(e.d)}</time></span>`).join('<i class="pf">→</i>')}</span>`)).join("")}</ul>` : ""}
          ${g.text.length ? `<ul class="tx">${g.text.map(e => zeileW("x" + e.id, `<span class="w">${e.w && !e.s ? `<b>${esc(an(e.w))}:</b> ` : ""}${esc(an(e.x))} <time>${tag(e.d)}</time></span>`)).join("")}</ul>` : ""}</section>`).join("") || `<div class="bo-leer">Keine Einträge in diesem Zeitraum</div>`}</div></div>`;
    zeitBinden();
    $("[data-stunden]", el).onchange = e => { blattStunden = e.target.checked; blatt(k, c); }; $("[data-daten]", el).onchange = e => { blattDaten = e.target.checked; $(".bo-papier", el).classList.toggle("ohne-d", !blattDaten); };
    $(".bo-papier", el).onclick = e => { const b = e.target.closest("[data-aus]"); if (!b) return; const z = b.closest("[data-id]"), id = z.dataset.id; blattOhne.has(id) ? blattOhne.delete(id) : blattOhne.add(id); z.classList.toggle("aus", blattOhne.has(id)); b.innerHTML = ic(blattOhne.has(id) ? IC.augeZu : IC.auge); };
    $("[data-kopie]", el).onclick = async e => {
      const d = x => blattDaten ? ` (${tag(x.d)})` : "", t = G.map(g => { const z = [...g.stand.filter(s => !blattOhne.has(s.id)).map(s => `- ${an(s.w)}: ${s.v.map(x => STUFE[x.s] + d(x)).join(" → ")}`), ...g.text.filter(x => !blattOhne.has("x" + x.id)).map(x => `- ${x.w && !x.s ? an(x.w) + ": " : ""}${an(x.x)}${d(x)}`)]; return z.length ? `${bName(g.b)}\n${z.join("\n")}` : ""; }).filter(Boolean).join("\n\n");
      const s = $("span", e.currentTarget); try { await navigator.clipboard.writeText(`${initial(c.name)} · ${kl} · ${zr}\n\n${t}`); s.textContent = "Kopiert"; } catch { s.textContent = "Nicht möglich"; } setTimeout(() => { s.textContent = "Text kopieren"; }, 1600);
    };
    $("[data-druck]", el).onclick = () => drucken($(".bo-papier", el), `Beobachtungen ${initial(c.name).slice(0, 1)} ${zr.replace("/", "-")}`);
  }
  /* Druck mit Rand 0 und eigenem Abstand, damit der Browser keine Kopf- und Fußzeile druckt; Abstand auf Folgeseiten über Tabellenkopf und -fuß */
  function drucken(papier, titel) {
    const q = papier.cloneNode(true); $$(".aus, button", q).forEach(x => x.remove()); $$("ul:empty", q).forEach(x => x.remove()); $$("section", q).forEach(x => { if (!$("li", x)) x.remove(); });
    const f = document.createElement("iframe"); f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
    f.srcdoc = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><base href="${esc(new URL(".", location.href).href)}"><title>${esc(titel)}</title><link rel="stylesheet" href="css/beobachtung-druck.css"></head><body><table><thead><tr><td></td></tr></thead><tfoot><tr><td></td></tr></tfoot><tbody><tr><td>${q.outerHTML}</td></tr></tbody></table></body></html>`;
    f.onload = async () => { const w = f.contentWindow; try { await f.contentDocument.fonts?.ready; } catch { } const alt = document.title; document.title = titel; try { w.focus(); w.print(); } finally { document.title = alt; } setTimeout(() => f.remove(), 3000); };
    document.body.append(f);
  }
  return { zeige };
})();
