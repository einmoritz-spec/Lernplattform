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
