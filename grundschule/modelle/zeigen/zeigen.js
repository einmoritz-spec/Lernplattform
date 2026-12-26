/* Geteiltes 3D-Modell, bildschirmfüllend, ohne App, Tafel und Anmeldung. Den Link baut Modelle.teilen (js/modelle.js):
     ?m=koerpernetze               ganzes Modell
     ?m=koerpernetze&nur=gegen     nur eine Aufgabe
     ?m=erde-mond&s=ansicht:mond,…  ganzes Modell, beginnt mit dieser Ansicht */
const M = window.Modelle, q = new URLSearchParams(location.search), m = M.modell(q.get("m")), nur = m?.aufgaben?.find(a => a.id === q.get("nur")), feld = document.getElementById("modell"), voll = document.getElementById("voll");

function hinweis(text, nochmal) {
  feld.innerHTML = `<div class="hinweis"><span>${text}</span>${nochmal ? "<button>Noch einmal versuchen</button>" : ""}</div>`;
  feld.querySelector("button")?.addEventListener("click", () => location.reload());
}
if (!m) hinweis("Dieses Modell gibt es nicht. Ist der Link vollständig?");
else {
  document.body.classList.toggle("nur", !!nur); document.title = nur?.t || m.t;
  try {
    const lauf = await M.starte(feld, m, { stand: M.standLesen(q.get("s")), nur: nur?.id || "" });
    if (lauf?.fehler) hinweis("Dieses Gerät kann keine 3D-Modelle zeigen."); else window.modell = lauf;   // für tools/test/modelle_test.js
  } catch (e) { console.error(e); hinweis(navigator.onLine === false ? "Ohne Internet lässt sich das Modell nicht laden." : "Das Modell lässt sich hier nicht öffnen.", true); }
}

/* Ganzer Bildschirm geht nur auf Antippen und nicht auf dem iPhone, dort bleibt der Knopf weg */
const w = document.documentElement, an = w.requestFullscreen || w.webkitRequestFullscreen, ist = () => document.fullscreenElement || document.webkitFullscreenElement;
if (m && an && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
  const zeige = () => { voll.hidden = !!ist(); }; zeige();
  voll.onclick = () => Promise.resolve(an.call(w)).catch(e => console.warn(e));
  for (const e of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(e, zeige);
}
