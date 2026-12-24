/* Zurück-Taste (Android-Geste, Maus-Zurücktaste, Browser-Pfeil) – gleich in Mathe, Englisch und Grundschule.
   Reihenfolge wie im Bildarchiv:
     1. Erst schließt Zurück, was offen ist (Fenster, Popover, Zoom …) – die Seite bekommt dafür ein Esc.
     2. Ist nichts offen, entscheidet das Fach mit LP_ZURUECK.eltern, wohin es geht:
        Mathe und Englisch: eine Ebene höher (Thema → Bereich → Startseite).
        Grundschule: dorthin, wo man herkam (herkunft()) – aus der Planung auf ein Arbeitsblatt und zurück
        zur Planung. Reine Reiterwechsel zählen nicht als eigener Schritt. Nur wer mitten in der App
        anfängt (Link, Lesezeichen), geht eine Ebene höher.
     3. Erst auf der Startseite schließt Zurück die App.
   Dafür liegt die Startseite immer ganz unten im Verlauf (auch wenn die App mitten in einem Thema
   geöffnet wird), und über jeder Seite liegt ein unsichtbarer Wächter-Eintrag.
   Die übergeordnete Seite liefert das Fach: <script src="../gemeinsam/zurueck.js"></script> und
   später window.LP_ZURUECK.eltern = () => "#/…".
   Verlaufsstand: gi = Nummer der Seite, w = Wächter. */
window.LP_ZURUECK = window.GSP_ZURUECK = (() => {
  "use strict";
  const H = history, pushO = H.pushState.bind(H), replO = H.replaceState.bind(H);
  const START = "#/";
  const istStart = h => !h || h === "#" || h === START;
  const q = new URLSearchParams(location.search);
  /* geteilte Einzelwerkzeuge (Tafel, Arbeitsblatt, Planung …) haben keine Startseite darunter */
  const ohneStart = ["tafel", "arbeitsblatt", "planung", "nur"].some(k => q.has(k));
  const SCHL = "lp.zurueck:" + location.pathname;
  let histLen = 0, cur = 0, wacheOben = false, wacheGi = -1, wacheUrl = "", ersetzen = false, nachPop = null, schluckUrl = null, imZurueck = false, navDa = false, zurStart = false, nachSprung = null, unten = null, verlassen = false, nebenbei = false, gelandet = null;
  /* stapel[gi] = Adresse der Seite, wauf[gi] = über dieser Seite liegt noch ihr Wächter im Verlauf,
     neben[gi] = die Seite davor zählt nicht als Herkunft (Reiterwechsel, Weiterleitung),
     platz[gi] = Schlüssel des Verlaufseintrags (Navigation API), hoehe[gi] = Scrollhöhe beim Weggehen,
     kalt = mitten in der App gestartet: die Startseite darunter ist nur eingeschoben */
  let stapel = [], wauf = [], neben = [], platz = [], hoehe = [], kalt = false;
  try { ({ stapel = [], wauf = [], neben = [], platz = [], hoehe = [], kalt = false } = JSON.parse(sessionStorage.getItem(SCHL)) || {}); } catch { }
  const merken = () => { try { sessionStorage.setItem(SCHL, JSON.stringify({ stapel, wauf, neben, platz, hoehe, kalt })); } catch { } };
  const kuerzen = () => { for (const l of [stapel, wauf, neben, platz, hoehe]) l.length = Math.min(l.length, cur + 1); };
  /* Navigation API (Chrome, neue Safari und Firefox): kennt die Verlaufseinträge wirklich. Ohne sie wird gezählt –
     das stimmt nicht mehr, sobald der Browser unten Einträge wegwirft (Chrome hebt 50 auf). */
  const N = window.navigation?.entries && window.navigation.currentEntry !== undefined ? window.navigation : null;
  const platzHier = () => { platz[cur] = N?.currentEntry?.key ?? null; };
  let navArt = null;   // „push“ oder „replace“ beim letzten Adresswechsel
  N?.addEventListener("currententrychange", e => { if (e.navigationType && e.from?.url !== N.currentEntry?.url) navArt = e.navigationType; });
  /* Schritte im Verlauf von der aktuellen Seite (ohne Wächter oben) hinunter zu Seite j; null = Eintrag gibt es nicht mehr */
  const schritte = j => {
    if (N && platz[j]) { const i = N.entries().findIndex(x => x.key === platz[j]); return i < 0 ? null : N.currentEntry.index - i; }
    let n = 0; for (let i = j; i < cur; i++) n += 1 + (wauf[i] ? 1 : 0); return n;
  };
  const hashVon = url => { try { return new URL(url).hash; } catch { return ""; } };
  const st = () => H.state || {};
  /* zur Seite j im Verlauf springen; hat der Browser ihren Eintrag weggeworfen, ganz nach unten und dort ersetzen */
  function springe(j) {
    const n = schritte(j), ziel = stapel[j];
    if (n > 0) { H.go(-n); return; }
    const tun = () => { cur = j; kuerzen(); wacheOben = false; ersetze(ziel || START); };
    const rest = N?.currentEntry?.index || 0;
    if (rest) { unten = tun; H.go(-rest); } else tun();
  }
  /* fremde replaceState-Aufrufe (oft mit null) dürfen Seitennummer und Wächter-Kennung nicht löschen */
  H.replaceState = function (s, t, u) {
    const alt = st(), neu = (s && typeof s === "object") ? { ...s } : {};
    if (alt.gi != null && neu.gi == null) neu.gi = alt.gi;
    if (alt.w && neu.w == null) neu.w = 1;
    const r = replO(neu, t, u);
    if (neu.w && wacheOben) wacheUrl = location.href;
    if (neu.gi != null) { stapel[neu.gi] = location.hash; merken(); }
    return r;
  };
  function wacheSetzen() {
    if (verlassen) return;   // Fachwechsel läuft: nichts mehr obendrauf legen
    if (st().w) { wacheOben = true; wacheGi = st().gi ?? cur; wacheUrl = location.href; return; }
    /* Zurück auf den Wächter darf die Seite nicht verschieben (sonst springt sie beim Schließen eines Fensters an den Anfang):
       der Eintrag darunter bekommt „manual“, der Wächter selbst bleibt beim Üblichen */
    const halten = window.LP_ZURUECK.scrollHalten && H.scrollRestoration;
    try { if (halten) H.scrollRestoration = "manual"; pushO({ ...st(), gi: cur, w: 1 }, ""); if (halten) H.scrollRestoration = halten; wacheOben = true; wacheGi = cur; wacheUrl = location.href; wauf[cur] = 1; wauf.length = cur + 1; merken(); histLen = H.length; } catch { }
  }
  /* erst den Wächter wegnehmen (falls er oben liegt), dann fn auf dem eigentlichen Seiteneintrag ausführen */
  function aufSeite(fn) {
    if (wacheOben && st().w) { nachPop = fn; H.back(); } else fn();
  }
  function ersetze(h) {
    if (h === location.hash) { wacheSetzen(); return; }
    ersetzen = true; location.replace(h);
  }
  const eltern = () => {
    try { const f = window.LP_ZURUECK.eltern; if (typeof f === "function") return f(location.hash); } catch { }
    return START;
  };
  /* Seite, von der man kam (null: keine, z. B. App mitten in einem Thema geöffnet). passt: nur solche Seiten zählen */
  function herkunft(passt) {
    let j = cur;
    do { while (j > 0 && neben[j]) j--; j--; } while (j >= 0 && passt && !passt(stapel[j] || START));
    if (j < 0 || (j === 0 && kalt)) return null;
    return stapel[j] || START;
  }
  /* Der nächste Seitenwechsel ist ein Reiterwechsel: Zurück überspringt die jetzige Seite */
  function reiter(h) { nebenbei = true; setTimeout(() => { nebenbei = false; }, 300); if (h != null) location.hash = h; }

  /* Zum Ziel: liegt die Zielseite schon weiter unten im Verlauf, dorthin springen (alles
     dazwischen fällt weg); sonst die aktuelle Seite durch die Zielseite ersetzen. Auf der Startseite: App verlassen. */
  function hoch(ziel) {
    if (istStart(location.hash)) {
      if (cur > 0 && istStart(stapel[0])) { zurStart = true; springe(0); } else H.back();
      return;
    }
    if (!ziel || ziel === location.hash) ziel = START;
    for (let j = cur - 1; j >= 0; j--) {
      if (stapel[j] === ziel || (istStart(ziel) && istStart(stapel[j]))) {
        springe(j); return;
      }
    }
    ersetze(ziel);
  }
  /* in ein anderes Fach wechseln: erst ganz nach unten im Verlauf, dann die Seite ersetzen –
     so liegt im neuen Fach nichts vom alten darunter und Zurück schließt dort die App */
  function wechseln(url) {
    const los = () => { verlassen = true; location.replace(url); };
    aufSeite(() => { const n = cur > 0 ? schritte(0) ?? (N.currentEntry.index || 0) : 0; if (n > 0) { verlassen = true; nachSprung = los; H.go(-n); } else los(); });
  }
  /* eine Ebene hoch (Esc bzw. Zurück auf einer Seite, auf der nichts offen ist) */
  function seiteZurueck(ziel) {
    navDa = true;
    aufSeite(() => hoch(ziel || eltern()));
  }
  /* Wechsel innerhalb der Tafel (Grundschule): kein neuer Verlaufsschritt */
  const istTafel = h => /^#\/klasse\//.test(h || "");
  function tafelGehe(h) {
    if (!istTafel(location.hash)) { location.hash = h; return; }
    aufSeite(() => ersetze(h));
  }
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.("a[href^='#/klasse/']");
    if (!a || a.target || !istTafel(location.hash)) return;
    e.preventDefault(); tafelGehe(a.getAttribute("href"));
  });

  /* „Zurück“ gedrückt: wie Esc. Hat Esc etwas bewirkt, kommt der Wächter wieder drauf. */
  function zurueck() {
    let durch = false; navDa = false;
    const ende = () => { durch = true; };
    const mo = new MutationObserver(() => { });
    mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
    addEventListener("keydown", ende);
    const ev = new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, which: 27, bubbles: true, cancelable: true, composed: true });
    imZurueck = true;
    try { (document.activeElement && document.activeElement !== document.body ? document.activeElement : document.body || document).dispatchEvent(ev); } catch { }
    imZurueck = false;
    removeEventListener("keydown", ende);
    // Klassen an <html>/<body> (Leisten einblenden, Ruhemodus …) zählen nicht als „etwas geschlossen“
    const echt = mo.takeRecords().filter(r => !(r.type === "attributes" && (r.target === document.body || r.target === document.documentElement)));
    mo.disconnect();
    if (navDa) return;                                   // die Seite hat selbst eine Ebene hoch geführt
    if (!durch || ev.defaultPrevented || echt.length) { wacheSetzen(); return; }
    hoch(eltern());                                      // nichts offen: eine Ebene höher
  }

  addEventListener("popstate", () => {
    let s = st();
    if (unten) { const f = unten; unten = null; if (location.href !== wacheUrl) schluckUrl = location.href; setTimeout(f, 0); return; }
    if (s.gi == null) return;   // neue Adresse (Link, location.hash): das erledigt gleich hashchange
    if (nachSprung && (N ? N.currentEntry.key === platz[0] || !N.currentEntry.index : s.gi === 0 && !s.w)) { const f = nachSprung; nachSprung = null; setTimeout(f, 0); return; }
    if (zurStart && s.gi === 0 && !s.w) { zurStart = false; cur = 0; wacheOben = false; wacheSetzen(); return; }
    zurStart = false;
    if (wacheOben && !s.w && s.gi === wacheGi) {          // der Wächter wurde verlassen
      wacheOben = false;
      if (location.href !== wacheUrl) { schluckUrl = location.href; replO(s, "", wacheUrl); }   // Seite hatte inzwischen eine andere Adresse
      if (nachPop) { const f = nachPop; nachPop = null; f(); return; }
      zurueck(); return;
    }
    /* Chrome auf Android überspringt beim Zurück Einträge, auf denen niemand getippt hat, und landet gleich auf dem Wächter
       der Seite davor. War das nur ein Reiter oder eine Weiterleitung, weiter zur eigentlichen Herkunft. */
    if (s.w && s.gi < cur && neben[cur] && window.LP_ZURUECK.gleich) {
      const ziel = herkunft(); cur = s.gi; wacheOben = true; wacheGi = cur; wacheUrl = location.href;
      if (ziel && ziel !== stapel[cur]) { aufSeite(() => hoch(ziel)); return; }
    }
    if (s.gi !== cur) gelandet = s.gi;
    /* Die Seite hatte zuletzt eine andere Adresse als ihr Eintrag (z. B. neues Blatt: …/neu/leer → …/<id>): die letzte gilt */
    if (!s.w && stapel[s.gi] != null && stapel[s.gi] !== location.hash && !(istStart(stapel[s.gi]) && istStart(location.hash))) {
      const vorher = wacheUrl, ohne = location.href === vorher; replO(s, "", stapel[s.gi]);
      if (ohne) setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange", { oldURL: vorher, newURL: location.href })), 0);   // der Browser meldet hier keinen Wechsel
    }
    wacheOben = !!s.w;
    if (s.gi != null) cur = s.gi;
    if (s.w) { wacheGi = s.gi; wacheUrl = location.href; }
    // auf einer Seite gelandet (z. B. nach dem Sprung eine Ebene höher): Wächter wieder drauf,
    // auch wenn sich die Adresse nicht ändert und deshalb kein hashchange kommt
    else if (s.gi != null) setTimeout(() => { if (!st().w && st().gi === cur) { wauf[cur] = 0; kuerzen(); wacheSetzen(); } }, 0);
  });
  addEventListener("hashchange", e => {
    if (schluckUrl && e.newURL === schluckUrl) { schluckUrl = null; e.stopImmediatePropagation(); return; }
    schluckUrl = null;
    const s = st();
    if (s.w) { wacheOben = true; wacheGi = s.gi ?? cur; wacheUrl = location.href; cur = wacheGi; return; }
    const neu = s.gi == null;
    if (neu) {
      gelandet = null;
      /* neue Seite oder nur ersetzt (location.replace, z. B. Weiterleitung auf den ersten Bereich)?
         Ersetzt wurde dann entweder die Seite selbst oder ihr Wächter obendrauf. */
      const gepusht = N && navArt ? navArt === "push" : H.length > histLen, alt = hashVon(e.oldURL), neuH = location.hash;
      let gleich = nebenbei; try { gleich ||= !!window.LP_ZURUECK.gleich?.(alt, neuH); } catch { }
      if (ersetzen) { }
      else if (gepusht) {
        if (stapel[cur] != null && stapel[cur] !== alt) stapel[cur] = alt;
        hoehe[cur] = Math.round(scrollY); wauf[cur] = wacheOben ? 1 : 0; cur++; neben[cur] = gleich ? 1 : 0;
        if (cur === 1) kalt = false;
      }
      else if (wacheOben) { wauf[cur] = 0; cur++; neben[cur] = 1; }
      wacheOben = false; wauf[cur] = 0; hoehe[cur] = 0; platzHier();
      replO({ ...s, gi: cur }, "");
    }
    else cur = s.gi;
    ersetzen = false; nebenbei = false; navArt = null;
    stapel[cur] = location.hash;
    if (neu) kuerzen();
    merken();
    /* zurück zur Startseite (Logo, Startseiten-Link): nicht obendrauf legen, sondern zum untersten
       Eintrag springen – dann schließt das nächste Zurück die App */
    histLen = H.length;
    if (neu && istStart(location.hash) && cur > 0 && istStart(stapel[0])) { zurStart = true; springe(0); return; }
    /* von einer Seite wieder hinauf zu der, von der man kam (Thema → sein Bereich): dorthin zurückspringen statt obendrauf */
    if (neu && cur > 1 && stapel[cur - 2] === location.hash && !neben[cur] && !neben[cur - 1]) {
      let hoeher = false; try { hoeher = !!window.LP_ZURUECK.hinauf?.(stapel[cur - 1], location.hash); } catch { }
      if (hoeher) { springe(cur - 2); return; }
    }
    wacheSetzen();
  }, true);

  function start() {
    const s = st();
    if (s.gi == null) {
      // frisch geöffnet: Startseite unten einschieben, damit Zurück dorthin führt und erst dort die App schließt
      if (!ohneStart && !istStart(location.hash)) {
        const hier = location.href;
        replO({ gi: 0 }, "", location.pathname + location.search + START);
        pushO({ gi: 1 }, "", hier);
        stapel = [START, location.hash]; wauf = [0, 0]; neben = []; hoehe = []; kalt = true;
        platz = N ? [N.entries()[N.currentEntry.index - 1]?.key ?? null] : [];
      } else { replO({ ...s, gi: 0 }, ""); stapel = [location.hash]; wauf = [0]; neben = []; hoehe = []; platz = []; kalt = false; }
      cur = st().gi; platzHier(); merken();
    }
    cur = st().gi;
    if (stapel[cur] == null) { stapel[cur] = location.hash; merken(); }
    histLen = H.length;
    wacheSetzen();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  return { get aktiv() { return imZurueck; }, seiteZurueck, tafelGehe, wechseln, herkunft, reiter, eltern: null, gleich: null, hinauf: null, scrollHalten: false,
    /* Scrollhöhe der Seite, auf die man gerade zurückgekommen ist (einmal abholen), sonst 0 */
    scrollHolen() { const y = gelandet === cur ? hoehe[cur] || 0 : 0; gelandet = null; return y; }, get _stand() { return { cur, stapel: stapel.slice() }; } };
})();
