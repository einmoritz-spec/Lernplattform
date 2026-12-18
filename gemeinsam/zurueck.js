/* Zurück-Taste (Android-Geste, Maus-Zurücktaste, Browser-Pfeil) – gleich in Mathe, Englisch und Grundschule.
   Reihenfolge wie im Bildarchiv:
     1. Erst schließt Zurück, was offen ist (Fenster, Popover, Zoom …) – die Seite bekommt dafür ein Esc.
     2. Ist nichts offen, geht es eine Ebene höher (Thema → Bereich → Startseite), nicht einfach eine
        Seite im Verlauf zurück. Wer von Reiter zu Reiter gesprungen ist, landet trotzdem direkt auf der
        Startseite.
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
  let histLen = 0, cur = 0, wacheOben = false, wacheGi = -1, wacheUrl = "", ersetzen = false, nachPop = null, schluckUrl = null, imZurueck = false, navDa = false, zurStart = false, nachSprung = null, verlassen = false;
  /* stapel[gi] = Adresse der Seite, wauf[gi] = über dieser Seite liegt noch ihr Wächter im Verlauf */
  let stapel = [], wauf = [];
  try { ({ stapel = [], wauf = [] } = JSON.parse(sessionStorage.getItem(SCHL)) || {}); } catch { }
  const merken = () => { try { sessionStorage.setItem(SCHL, JSON.stringify({ stapel, wauf })); } catch { } };
  /* Schritte im Verlauf von der aktuellen Seite (ohne Wächter oben) hinunter zu Seite j */
  const schritte = j => { let n = 0; for (let i = j; i < cur; i++) n += 1 + (wauf[i] ? 1 : 0); return n; };
  const st = () => H.state || {};
  /* fremde replaceState-Aufrufe (oft mit null) dürfen Seitennummer und Wächter-Kennung nicht löschen */
  H.replaceState = function (s, t, u) {
    const alt = st(), neu = (s && typeof s === "object") ? { ...s } : {};
    if (alt.gi != null && neu.gi == null) neu.gi = alt.gi;
    if (alt.w && neu.w == null) neu.w = 1;
    const r = replO(neu, t, u);
    if (neu.w && wacheOben) wacheUrl = location.href;
    else if (!neu.w && neu.gi != null) { stapel[neu.gi] = location.hash; merken(); }
    return r;
  };
  function wacheSetzen() {
    if (verlassen) return;   // Fachwechsel läuft: nichts mehr obendrauf legen
    if (st().w) { wacheOben = true; wacheGi = st().gi ?? cur; wacheUrl = location.href; return; }
    try { pushO({ ...st(), gi: cur, w: 1 }, ""); wacheOben = true; wacheGi = cur; wacheUrl = location.href; wauf[cur] = 1; wauf.length = cur + 1; merken(); histLen = H.length; } catch { }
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
  /* Eine Ebene höher: liegt die Zielseite schon weiter unten im Verlauf, dorthin springen (alles
     dazwischen fällt weg); sonst die aktuelle Seite durch die Zielseite ersetzen. Auf der Startseite: App verlassen. */
  function hoch(ziel) {
    if (istStart(location.hash)) {
      if (cur > 0 && istStart(stapel[0])) { zurStart = true; H.go(-schritte(0)); } else H.back();
      return;
    }
    if (!ziel || ziel === location.hash) ziel = START;
    for (let j = cur - 1; j >= 0; j--) {
      if (stapel[j] === ziel || (istStart(ziel) && istStart(stapel[j]))) {
        H.go(-schritte(j)); return;
      }
    }
    ersetze(ziel);
  }
  /* in ein anderes Fach wechseln: erst ganz nach unten im Verlauf, dann die Seite ersetzen –
     so liegt im neuen Fach nichts vom alten darunter und Zurück schließt dort die App */
  function wechseln(url) {
    const los = () => { verlassen = true; location.replace(url); };
    aufSeite(() => { if (cur > 0) { verlassen = true; nachSprung = los; H.go(-schritte(0)); } else los(); });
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
    const s = st();
    if (s.gi == null) return;   // neue Adresse (Link, location.hash): das erledigt gleich hashchange
    if (nachSprung && s.gi === 0 && !s.w) { const f = nachSprung; nachSprung = null; setTimeout(f, 0); return; }
    if (zurStart && s.gi === 0 && !s.w) { zurStart = false; cur = 0; wacheOben = false; wacheSetzen(); return; }
    zurStart = false;
    if (wacheOben && !s.w && s.gi === wacheGi) {          // der Wächter wurde verlassen
      wacheOben = false;
      if (location.href !== wacheUrl) { schluckUrl = location.href; replO(s, "", wacheUrl); }   // Seite hatte inzwischen eine andere Adresse
      if (nachPop) { const f = nachPop; nachPop = null; f(); return; }
      zurueck(); return;
    }
    wacheOben = !!s.w;
    if (s.gi != null) cur = s.gi;
    if (s.w) { wacheGi = s.gi; wacheUrl = location.href; }
    // auf einer Seite gelandet (z. B. nach dem Sprung eine Ebene höher): Wächter wieder drauf,
    // auch wenn sich die Adresse nicht ändert und deshalb kein hashchange kommt
    else if (s.gi != null) setTimeout(() => { if (!st().w && st().gi === cur) { wauf[cur] = 0; wacheSetzen(); } }, 0);
  });
  addEventListener("hashchange", e => {
    if (schluckUrl && e.newURL === schluckUrl) { schluckUrl = null; e.stopImmediatePropagation(); return; }
    schluckUrl = null;
    const s = st();
    if (s.w) { wacheOben = true; wacheGi = s.gi ?? cur; wacheUrl = location.href; cur = wacheGi; return; }
    const neu = s.gi == null;
    if (neu) {
      /* neue Seite oder nur ersetzt (location.replace, z. B. Weiterleitung auf den ersten Bereich)?
         Ersetzt wurde dann entweder die Seite selbst oder ihr Wächter obendrauf. */
      const gepusht = H.length > histLen;
      if (ersetzen) { }
      else if (gepusht) { wauf[cur] = wacheOben ? 1 : 0; cur++; }
      else if (wacheOben) { wauf[cur] = 0; cur++; }
      wacheOben = false; wauf[cur] = 0;
      replO({ ...s, gi: cur }, "");
    }
    else cur = s.gi;
    ersetzen = false;
    stapel[cur] = location.hash;
    if (neu) { stapel.length = cur + 1; wauf.length = cur + 1; }
    merken();
    /* zurück zur Startseite (Logo, Startseiten-Link): nicht obendrauf legen, sondern zum untersten
       Eintrag springen – dann schließt das nächste Zurück die App */
    histLen = H.length;
    if (neu && istStart(location.hash) && cur > 0 && istStart(stapel[0])) { zurStart = true; H.go(-schritte(0)); return; }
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
        stapel = [START, location.hash]; wauf = [0, 0];
      } else { replO({ ...s, gi: 0 }, ""); stapel = [location.hash]; wauf = [0]; }
      merken();
    }
    cur = st().gi;
    if (stapel[cur] == null) { stapel[cur] = location.hash; merken(); }
    histLen = H.length;
    wacheSetzen();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  return { get aktiv() { return imZurueck; }, seiteZurueck, tafelGehe, wechseln, eltern: null, get _stand() { return { cur, stapel: stapel.slice() }; } };
})();
