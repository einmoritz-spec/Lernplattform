/* Die lebendige Landschaft (js/szene-kueste.js bis js/szene-tiere.js, rund 1 MB ungepackt) kommt nur, wenn sie gebraucht wird: im Kopf von index.html steht sie
   als type="text/landschaft", das Heranzoomen dazu als "text/landschaft-nah". Auf der schlichten Startseite, in den stehenden Stilen und auf allen anderen Seiten lädt davon nichts.
   holen()  Landschaft und Tiere; js/szene.js wartet darauf, bevor es malt. Startet die Seite mit ihr, kommen die Dateien sofort
   alles()  dazu das Heranzoomen: nach dem Aufblenden (js/szene.js) und für die Sammlung */
window.Landschaft = (() => {
  "use strict";
  const teil = art => [...document.querySelectorAll(`script[type="${art}"]`)];
  const lade = art => Promise.all(teil(art).map(s => new Promise(ok => { const e = document.createElement("script"); e.async = false; e.onload = e.onerror = ok; e.src = s.getAttribute("src"); document.head.append(e); })));
  const einmal = f => { let p = null; return () => p ||= f(); };
  let da = false;
  const holen = einmal(() => lade("text/landschaft").then(() => { da = true; })), alles = einmal(() => holen().then(() => lade("text/landschaft-nah")));
  return { holen, alles, get da() { return da; } };
})();
/* Was die Startseite nicht braucht, kommt erst danach: Skripte mit type="text/nachher" und Stylesheets mit rel="nachher" im Kopf von index.html.
   Führt der Start auf die Startseite, holt app.js sie, sobald sie aufgeblendet ist (danach()), bei jedem anderen Ziel sofort. Jede andere Seite wartet auf
   holen(), bevor sie erscheint (routeZeigen in app.js). Wer eins davon schon auf der Startseite benutzt, wartet ebenfalls: Nachher.holen().then(…).
   Die Reihenfolge der Skripte bleibt die aus index.html, die Stylesheets behalten ihren Platz in der Rangfolge. Fehlt eine Datei, geht es ohne sie weiter. */
window.Nachher = (() => {
  "use strict";
  const skripte = [...document.querySelectorAll('script[type="text/nachher"]')], stile = [...document.querySelectorAll('link[rel="nachher"]')];
  let lauf = null, da = false;
  const warte = e => new Promise(ok => { e.onload = e.onerror = ok; });
  const stil = () => stile.splice(0).map(l => { const p = warte(l); l.rel = "stylesheet"; return p; });
  let farben = [];
  function holen() {
    return lauf ||= Promise.all([...farben, ...stil(), ...skripte.map(s => { const e = document.createElement("script"), p = warte(e); e.async = false; e.src = s.getAttribute("src"); document.head.append(e); return p; })]).then(() => { da = true; });
  }
  /* Ziel ist nicht die Startseite: Stile sofort, Skripte schon herunterladen. Ausgeführt werden sie nach app.js */
  if (!StartVorab.laeuft()) { farben = stil(); for (const s of skripte) { const l = document.createElement("link"); l.rel = "preload"; l.as = "script"; l.href = s.getAttribute("src"); document.head.append(l); } }
  return { holen, get da() { return da; } };
})();
