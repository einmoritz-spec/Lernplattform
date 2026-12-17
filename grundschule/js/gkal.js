/* Google Kalender im Startseiten-Kalender (nur lesen).
   Anmeldung direkt im Browser über Google Identity Services – die Termine gehen von Google direkt in diesen Browser, kein Server dazwischen.
   Gespeichert: localStorage „gsp.gcal“ (an/aus, ausgeblendete Kalender, Kalenderliste, Termin-Zwischenspeicher je Monat),
   Zugangsschlüssel (1 Std. gültig) in „gcal.token“ – nicht in Sicherungen (gemeinsam/sicherung.js). */
(() => {
  const CLIENT_ID = "";   /* OAuth-Client-ID (Web) aus der Google Cloud Console; leer = im Kalender-Menü eintragbar */
  const LS = "gsp.gcal", TK = "gcal.token", SCOPE = "https://www.googleapis.com/auth/calendar.readonly", API = "https://www.googleapis.com/calendar/v3";
  const FRISCH = 15 * 60e3;
  /* Töne einer Farbfamilie (Schiefer-Blau), je Kalender einer */
  const TOENE = ["#5f82a6", "#8aa6c2", "#46647f", "#7690ad", "#a3b7cc", "#56708a", "#6d93b5", "#93a9bd"];

  let S;
  const laden = () => { try { S = { an: false, aus: [], kal: [], ev: {}, ...JSON.parse(localStorage.getItem(LS)) }; } catch { S = { an: false, aus: [], kal: [], ev: {} }; } };
  const speichern = () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch { /* voll: Zwischenspeicher kürzen */ S.ev = {}; try { localStorage.setItem(LS, JSON.stringify(S)); } catch { } } };
  laden();
  const cid = () => CLIENT_ID || S.cid || "";
  const token = () => { try { const t = JSON.parse(localStorage.getItem(TK)); return t && t.bis > Date.now() + 30e3 ? t.wert : null; } catch { return null; } };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const hhmm = d => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  const monat = s => s.slice(0, 7);

  /* ---------- Anmeldung ---------- */
  let gisLaden = null, client = null, warten = [];
  function gis() {
    if (window.google?.accounts?.oauth2) return Promise.resolve();
    if (!gisLaden) gisLaden = new Promise((ok, nein) => { const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.onload = ok; s.onerror = () => { gisLaden = null; nein(new Error("Google nicht erreichbar")); }; document.head.appendChild(s); });
    return gisLaden;
  }
  async function anmelden(still) {
    if (!cid()) throw new Error("Keine Client-ID");
    await gis();
    if (!client || client._cid !== cid()) {
      client = google.accounts.oauth2.initTokenClient({ client_id: cid(), scope: SCOPE, callback: r => {
        const w = warten; warten = [];
        if (r.error || !r.access_token) return w.forEach(x => x.nein(new Error(r.error || "abgebrochen")));
        try { localStorage.setItem(TK, JSON.stringify({ wert: r.access_token, bis: Date.now() + (+r.expires_in || 3600) * 1e3 })); } catch { }
        w.forEach(x => x.ok(r.access_token));
      }, error_callback: e => { const w = warten; warten = []; w.forEach(x => x.nein(new Error(e?.type || "abgebrochen"))); } });
      client._cid = cid();
    }
    return new Promise((ok, nein) => { warten.push({ ok, nein }); client.requestAccessToken({ prompt: still ? "" : "consent" }); });
  }

  async function holen(pfad) {
    const t = token(); if (!t) throw Object.assign(new Error("abgelaufen"), { abgelaufen: true });
    const r = await fetch(API + pfad, { headers: { Authorization: "Bearer " + t } });
    if (r.status === 401) { try { localStorage.removeItem(TK); } catch { } throw Object.assign(new Error("abgelaufen"), { abgelaufen: true }); }
    if (!r.ok) throw new Error("Google: " + r.status);
    return r.json();
  }
  async function kalenderListe() {
    const d = await holen("/users/me/calendarList?minAccessRole=reader&maxResults=250");
    const alt = new Map(S.kal.map(k => [k.id, k]));
    S.kal = (d.items || []).filter(k => !k.deleted).sort((a, b) => (b.primary ? 1 : 0) - (a.primary ? 1 : 0) || String(a.summaryOverride || a.summary).localeCompare(String(b.summaryOverride || b.summary), "de"))
      .map((k, i) => ({ id: k.id, name: k.primary ? "Mein Kalender" : (k.summaryOverride || k.summary || "Kalender"), ton: alt.get(k.id)?.ton || TOENE[i % TOENE.length] }));
    /* neu dazugekommene Kalender, die Google selbst nicht anzeigt, standardmäßig aus */
    for (const k of d.items || []) if (!alt.has(k.id) && alt.size && k.selected === false && !S.aus.includes(k.id)) S.aus.push(k.id);
    if (!alt.size) S.aus = (d.items || []).filter(k => k.selected === false).map(k => k.id);
    S.kalT = Date.now(); speichern();
  }

  /* Termine eines Monats (alle Kalender; ein-/ausblenden geht ohne neues Laden) */
  async function monatLaden(m) {
    const [j, mo] = m.split("-").map(Number);
    const von = new Date(j, mo - 1, 1).toISOString(), bis = new Date(j, mo, 1).toISOString();
    const l = [];
    for (const k of S.kal) {
      let seite = "";
      do {
        const d = await holen(`/calendars/${encodeURIComponent(k.id)}/events?singleEvents=true&orderBy=startTime&maxResults=250&timeMin=${encodeURIComponent(von)}&timeMax=${encodeURIComponent(bis)}${seite ? "&pageToken=" + seite : ""}`);
        for (const e of d.items || []) if (e.status !== "cancelled") l.push({ k: k.id, t: e.summary || "(ohne Titel)", o: e.location || "", u: e.htmlLink || "",
          s: e.start?.dateTime || e.start?.date, e: e.end?.dateTime || e.end?.date, g: !!e.start?.date });
        seite = d.nextPageToken || "";
      } while (seite);
    }
    S.ev[m] = { t: Date.now(), l };
    const alle = Object.keys(S.ev).sort(); while (alle.length > 8) { const weg = alle.shift(); if (weg !== m) delete S.ev[weg]; }
    speichern();
  }

  let lauf = null;
  /* Lädt fehlende/alte Monate nach; meldet sich mit fertig(), wenn sich etwas geändert hat */
  function bereit(vonIso, bisIso, fertig) {
    if (!aktiv() || !token()) return;
    const ms = []; for (let s = vonIso.slice(0, 7) + "-01"; s <= bisIso; ) { ms.push(monat(s)); const d = new Date(s + "T12:00"); d.setMonth(d.getMonth() + 1); s = iso(d); }
    const fehlt = ms.filter(m => !S.ev[m] || Date.now() - S.ev[m].t > FRISCH);
    if (!fehlt.length || lauf) return;
    lauf = (async () => {
      try { if (!S.kal.length || Date.now() - (S.kalT || 0) > 864e5) await kalenderListe(); for (const m of fehlt) await monatLaden(m); fertig?.(); }
      catch (e) { if (e.abgelaufen) fertig?.(); else console.warn(e); }
      finally { lauf = null; }
    })();
  }

  /* ---------- Abfragen ---------- */
  const aktiv = () => !!(S.an && cid());
  const ton = id => S.kal.find(k => k.id === id)?.ton || TOENE[0];
  const sichtbar = id => !S.aus.includes(id);
  /* Termine eines Tages: ganztägige zuerst, dann nach Uhrzeit */
  function tag(s) {
    if (!aktiv()) return [];
    const l = [], gesehen = new Set();
    for (const m of [monat(s), (() => { const d = new Date(s + "T12:00"); d.setDate(0); return iso(d).slice(0, 7); })()]) {
      for (const e of S.ev[m]?.l || []) {
        if (!sichtbar(e.k)) continue;
        const key = e.k + e.s + e.t; if (gesehen.has(key)) continue;
        let von, bis, ganz = e.g;
        if (e.g) { von = e.s; bis = e.e; if (!(von <= s && s < bis)) continue; }
        else { const a = new Date(e.s), b = new Date(e.e), sa = iso(a), sb = iso(new Date(b.getTime() - 1));
          if (!(sa <= s && s <= sb)) continue;
          if (sa !== s || sb !== s) ganz = sa !== s && sb !== s; von = sa === s ? hhmm(a) : "00:00"; bis = sb === s ? hhmm(b) : "24:00"; }
        gesehen.add(key);
        l.push({ titel: e.t, ort: e.o, link: e.u, ganz, von: ganz ? "" : von, bis: ganz ? "" : bis, ton: ton(e.k), kal: S.kal.find(k => k.id === e.k)?.name || "" });
      }
    }
    return l.sort((a, b) => (b.ganz - a.ganz) || a.von.localeCompare(b.von) || a.titel.localeCompare(b.titel, "de"));
  }
  /* braucht es eine neue Anmeldung? (verbunden, aber Schlüssel abgelaufen) */
  const abgelaufen = () => aktiv() && !!S.kal.length && !token();

  /* ---------- Einstellungen im Kalender-Menü ---------- */
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sch = (attr, an, inhalt) => `<label class="sv-sch"><input type="checkbox" ${attr} ${an ? "checked" : ""}><span></span>${inhalt}</label>`;
  function einstHtml() {
    let h = `<div class="pl-pop-titel gk-titel">Google Kalender</div>` + sch("data-gk-an", S.an, "Anzeigen");
    if (!S.an) return h;
    if (!S.kal.length) return h + (CLIENT_ID ? "" : `<div class="gk-cid"><input data-gk-cid placeholder="Client-ID einfügen" spellcheck="false" value="${esc(S.cid || "")}"></div>`)
      + `<button class="pl-knopf gk-verb" data-gk-verbinden>${G}Mit Google verbinden</button><div class="gk-fehler" hidden></div>`;
    return h + `<div class="gk-liste">${S.kal.map(k => sch(`data-gk-kal="${esc(k.id)}"`, sichtbar(k.id), `<i class="gk-ton" style="--t:${k.ton}"></i><em>${esc(k.name)}</em>`)).join("")}</div>`
      + `<button class="gk-trennen" data-gk-trennen>Trennen</button>`;
  }
  /* bindet das Menü; neu() zeichnet den Kalender neu */
  function einstBinden(pp, neu) {
    const auf = () => { const z = pp.querySelector(".gk-bereich"); if (z) z.innerHTML = einstHtml(); };
    pp.addEventListener("change", e => {
      const c = e.target;
      if (c.matches("[data-gk-an]")) { S.an = c.checked; speichern(); auf(); neu(); }
      else if (c.matches("[data-gk-kal]")) { const id = c.dataset.gkKal; S.aus = S.aus.filter(x => x !== id); if (!c.checked) S.aus.push(id); speichern(); neu(); }
    });
    pp.addEventListener("click", async e => {
      if (e.target.closest("[data-gk-verbinden]")) {
        const b = e.target.closest("button"), feld = pp.querySelector("[data-gk-cid]"), fehler = pp.querySelector(".gk-fehler");
        const zeig = t => { fehler.textContent = t; fehler.hidden = !t; };
        if (feld) {
          /* nur die eigentliche ID übernehmen (Leerzeichen, Anführungszeichen, eingefügter Text drumherum) */
          const v = (/[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com/i.exec(feld.value) || [])[0] || "";
          feld.classList.toggle("falsch", !v);
          if (!v) return zeig(/GOCSPX-/i.test(feld.value) ? "Das ist das Client-Secret – gebraucht wird die Client-ID (endet auf .apps.googleusercontent.com)" : "Client-ID endet auf .apps.googleusercontent.com");
          feld.value = v; S.cid = v; speichern(); client = null;
        }
        zeig(""); b.disabled = true;
        try { await anmelden(false); await kalenderListe(); auf(); neu(); }
        catch (f) { b.disabled = false; console.warn(f); if (/403/.test(f.message)) zeig("Google Calendar API im Cloud-Projekt aktivieren"); }
      }
      if (e.target.closest("[data-gk-trennen]")) {
        const t = token(); if (t && window.google?.accounts?.oauth2) try { google.accounts.oauth2.revoke(t, () => { }); } catch { }
        try { localStorage.removeItem(TK); } catch { }
        S.kal = []; S.ev = {}; S.aus = []; S.an = false; delete S.cid; client = null; speichern(); auf(); neu();
      }
    });
  }
  /* Knopf „neu anmelden“ in der Kalender-Kopfzeile (nur wenn der Schlüssel abgelaufen ist) */
  async function auffrischen() { try { await anmelden(true); return true; } catch (e) { console.warn(e); return false; } }

  const G = `<svg class="gk-g" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 12.2c0-.6 0-1.1-.1-1.7H12v3.3h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.6-3.9 2.6-6.5z"/><path d="M12 21c2.4 0 4.4-.8 5.9-2.2L15 16.5c-.8.5-1.8.9-3 .9-2.3 0-4.3-1.6-5-3.7H4v2.3A9 9 0 0 0 12 21z"/><path d="M7 13.7a5.4 5.4 0 0 1 0-3.4V8H4a9 9 0 0 0 0 8z"/><path d="M12 6.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 4 8l3 2.3c.7-2.1 2.7-3.7 5-3.7z"/></svg>`;

  window.GKal = { aktiv, tag, bereit, abgelaufen, auffrischen, einstHtml, einstBinden, G };
})();
