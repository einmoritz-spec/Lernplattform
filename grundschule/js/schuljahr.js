/* Schuljahr und Aufrücken der Kinder (Tafeltool, Lernvoraussetzungen). Plan: plan/JAHRGANG_PLAN.md, Abschnitt „Aufrücken“.
   Am Kind: c.j = Jahrgang (1–4) und optional c.js = Schuljahr (Startjahr, wie schuljahrJetzt() in jahr.js: 2026 = 26/27), in dem c.j
   eingetragen oder zuletzt von Hand gesetzt wurde. Aktueller Jahrgang = c.j + Zahl der seither begonnenen Schuljahre (Beginn = erster
   Schultag nach den Sommerferien des Landes, daten/kalender.json); über 4 = 5 („weitere Schule“). Ohne c.js bleibt c.j fest. */
(() => {
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const plus = (s, n) => { const d = new Date(s + "T12:00"); d.setDate(d.getDate() + n); return iso(d); };
  let K = null, lade = null;
  const laden = () => lade ||= fetch("daten/kalender.json").then(r => r.json()).then(d => (K = d)).catch(() => { lade = null; return null; });
  const heute = () => iso(new Date());
  function land() {
    try { const l = window.PlanKlassen?.land?.(); if (l) return l; } catch { }
    try { const l = JSON.parse(localStorage.getItem("gsp.jahresplaene") || "{}").einst?.land; if (l) return l; } catch { }
    try { if (typeof Z !== "undefined") return { he: "HE", th: "TH", lsa: "ST" }[Z.land] || "TH"; } catch { }
    return "TH";
  }
  function frei(s, ld) {
    const w = new Date(s + "T12:00").getDay(); if (w === 0 || w === 6) return true;
    if (!K) return false;
    if ((K.laender[ld]?.ferien || []).some(x => s >= x[0] && s <= x[1])) return true;
    return K.feiertage.some(x => x[0] === s && (!x[2].length || x[2].includes(ld)));
  }
  /* erster Schultag des Schuljahres jahr/jahr+1: der erste freie Tag nach den Sommerferien, die im Jahr beginnen; ohne Kalender 1. August */
  function beginn(jahr, ld = land()) {
    const f = (K?.laender[ld]?.ferien || []).find(x => /sommer/i.test(x[2]) && x[0].slice(0, 4) === String(jahr));
    if (!f) return `${jahr}-08-01`;
    let d = plus(f[1], 1); for (let i = 0; i < 14 && frei(d, ld); i++) d = plus(d, 1); return d;
  }
  /* Schuljahr (Startjahr) eines Tages */
  function von(datum = heute(), ld = land()) { const y = +String(datum).slice(0, 4); return datum >= beginn(y, ld) ? y : y - 1; }
  const gueltig = js => Number.isInteger(js) && js >= 2000 && js <= 2099;
  const norm = j => { const n = typeof j === "number" || (typeof j === "string" && j.trim() !== "") ? +j : NaN; return Number.isInteger(n) && n >= 1 && n <= 4 ? n : undefined; };
  /* Jahrgang eines Kindes am Tag datum: 1–4, 5 = weitere Schule, undefined = nicht angegeben */
  function jahrgang(c, datum, ld) {
    const j = norm(c?.j); if (!j) return undefined;
    if (!gueltig(c.js)) return j;
    return Math.min(5, j + Math.max(0, von(datum || heute(), ld) - c.js));
  }
  /* Jahrgang von Hand setzen (Sitzenbleiben, Überspringen, Eintragen): merkt sich das aktuelle Schuljahr */
  function setze(c, n, datum) { c.j = n; c.js = von(datum || heute()); }
  function loesche(c) { delete c.j; delete c.js; }
  /* Kind aus gespeicherten/geteilten Daten bereinigen: gültiges j, js nur mit j */
  function bereinige(c) { const j = norm(c.j); if (j) { c.j = j; if (!gueltig(c.js)) delete c.js; } else { delete c.j; delete c.js; } return c; }
  window.Schuljahr = { laden, beginn, von, jetzt: () => von(heute()), land, jahrgang, setze, loesche, bereinige, norm, gueltig, heute };
})();
