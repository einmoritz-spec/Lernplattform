/* „An die Tafel“ auf der Themenseite: öffnet das Tafeltool-Werkzeug „Thema“ (js/klasse/thema.js) mit diesem Thema.
   Das Werkzeug zeigt nur Belegtes: Quellenbilder, Spiele aus dem Klassenleben und eigene, dem Thema zugeordnete Arbeitsblätter.
   Plan: plan/TAFEL_THEMA_PLAN.md. */
(() => {
  /* Quellenbilder eines Themas: nur Bilder aus Büchern, Fibeln usw. (WebP) – nie die selbst gezeichneten SVG */
  const quellBilder = t => {
    const gesehen = new Set();
    return (t.bilder || []).filter(b => b.src && /\.webp$/i.test(b.src) && !gesehen.has(b.src) && gesehen.add(b.src));
  };
  function insTafeltool(t) {
    const neu = { fach: t.fach, id: t.id, reiter: "", i: -1, blatt: "", spiel: "" };
    if (window.KL?.einst) { Object.assign(KL.einst("thema", {}), neu); KL.speichern(); }
    else try {
      const D = JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}"), k = (D.klassen || []).find(x => x.id === D.aktiv), ort = k ? (k.einst ||= {}) : (D.einst ||= {});
      ort.thema = { ...(ort.thema || {}), ...neu }; localStorage.setItem("gsp.klassenwerkzeuge", JSON.stringify(D));
    } catch (e) { console.error(e); }
    location.hash = "#/klasse/thema";
  }
  window.Tafel = { insTafeltool, quellBilder };
})();
