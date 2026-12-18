/* Zurück-Taste (Android-Geste, Maus-Zurücktaste, Browser-Pfeil) = Esc
   Über jeder Seite liegt ein unsichtbarer Wächter-Eintrag im Verlauf. Wird er mit „Zurück“ verlassen,
   bekommt die Seite ein Esc: offenes Fenster, Popover, Zoom usw. gehen zu. Ist nichts offen,
   geht es wirklich eine Seite zurück – aus der Tafel also zur Seite davor.
   Werkzeugwechsel innerhalb der Tafel ersetzen den Verlaufseintrag, damit die Tafel nur ein Schritt ist.
   Verlaufsstand: gi = Nummer der Seite, w = Wächter. */
window.GSP_ZURUECK = (() => {
  "use strict";
  const H = history, pushO = H.pushState.bind(H), replO = H.replaceState.bind(H);
  let cur = 0, wacheOben = false, wacheGi = -1, wacheUrl = "", ersetzen = false, nachPop = null, schluckUrl = null, imZurueck = false, navDa = false;
  const st = () => H.state || {};
  /* fremde replaceState-Aufrufe (oft mit null) dürfen Seitennummer und Wächter-Kennung nicht löschen */
  H.replaceState = function (s, t, u) {
    const alt = st(), neu = (s && typeof s === "object") ? { ...s } : {};
    if (alt.gi != null && neu.gi == null) neu.gi = alt.gi;
    if (alt.w && neu.w == null) neu.w = 1;
    const r = replO(neu, t, u);
    if (neu.w && wacheOben) wacheUrl = location.href;
    return r;
  };
  function wacheSetzen() {
    if (st().w) { wacheOben = true; wacheGi = st().gi ?? cur; wacheUrl = location.href; return; }
    try { pushO({ ...st(), gi: cur, w: 1 }, ""); wacheOben = true; wacheGi = cur; wacheUrl = location.href; } catch { }
  }
  /* erst den Wächter wegnehmen (falls er oben liegt), dann fn auf dem eigentlichen Seiteneintrag ausführen */
  function aufSeite(fn) {
    if (wacheOben && st().w) { nachPop = fn; H.back(); } else fn();
  }
  function ersetze(h) {
    if (h === location.hash) { wacheSetzen(); return; }
    ersetzen = true; location.replace(h);
  }
  /* eine Seite zurück: im Verlauf, wenn es eine Seite davor gibt; sonst (App frisch geöffnet) zum Ziel */
  function seiteZurueck(ziel) {
    navDa = true;
    aufSeite(() => {
      if (cur > 0) H.back();
      else if (ziel && ziel !== location.hash) ersetze(ziel);
      else H.back();   // ganz am Anfang: App verlassen
    });
  }
  /* Wechsel innerhalb der Tafel: kein neuer Verlaufsschritt */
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
    try { (document.activeElement && document.activeElement !== document.body ? document.activeElement : document).dispatchEvent(ev); } catch { }
    imZurueck = false;
    removeEventListener("keydown", ende);
    // Klassen an <html>/<body> (Leisten einblenden, Ruhemodus …) zählen nicht als „etwas geschlossen“
    const echt = mo.takeRecords().filter(r => !(r.type === "attributes" && (r.target === document.body || r.target === document.documentElement)));
    mo.disconnect();
    if (navDa) return;                                   // die Seite hat selbst zurückgeführt
    if (!durch || ev.defaultPrevented || echt.length) { wacheSetzen(); return; }
    H.back();                                            // nichts offen: eine Seite zurück
  }

  addEventListener("popstate", () => {
    const s = st();
    if (wacheOben && !s.w && s.gi === wacheGi) {          // der Wächter wurde verlassen
      wacheOben = false;
      if (location.href !== wacheUrl) { schluckUrl = location.href; replO(s, "", wacheUrl); }   // Seite hatte inzwischen eine andere Adresse
      if (nachPop) { const f = nachPop; nachPop = null; f(); return; }
      zurueck(); return;
    }
    wacheOben = !!s.w;
    if (s.gi != null) cur = s.gi;
    if (s.w) { wacheGi = s.gi; wacheUrl = location.href; }
  });
  addEventListener("hashchange", e => {
    if (schluckUrl && e.newURL === schluckUrl) { schluckUrl = null; e.stopImmediatePropagation(); return; }
    schluckUrl = null;
    const s = st();
    if (s.w) { wacheOben = true; wacheGi = s.gi ?? cur; wacheUrl = location.href; cur = wacheGi; return; }
    if (s.gi == null) { if (!ersetzen) cur++; replO({ ...s, gi: cur }, ""); }
    else cur = s.gi;
    ersetzen = false;
    wacheSetzen();
  }, true);

  function start() {
    const s = st();
    if (s.gi == null) replO({ ...s, gi: 0 }, "");
    cur = st().gi;
    wacheSetzen();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  return { get aktiv() { return imZurueck; }, seiteZurueck, tafelGehe };
})();
