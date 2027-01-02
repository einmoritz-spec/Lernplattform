/* Meine Fotos: Moritz' eigene Foto-Website („natur“) im Bildbrowser, im Arbeitsblatt und an der Tafel, mit Suche und Filtern.
   Verbunden wird einmal je Gerät mit dem Passwort der Foto-Website. Es geht über den Worker im privaten Repo (meinefotos.js dort)
   an die Foto-Website und wird nirgends gespeichert. Das Gerät merkt sich nur zwei Zufallswerte, mit denen sich die Fotos lesen
   lassen: v für die Liste, b in den Bildadressen. Sie bleiben auf dem Gerät (nicht in Sicherung und Sync, gemeinsam/sicherung.js).
   Zu sehen nur auf freigeschalteten Geräten (Hefte.frei). Aufs Blatt und an die Tafel kommt ein Foto eingebettet (js/fremdbild.js),
   als „Selbst gemacht“, also ohne Quellenzeile. Beschreibung: plan/MEDIATHEK.md, Test: tools/test/meinefotos_test.js */
window.MeineFotos = (() => {
"use strict";
const K = "lernplattform:meinefotos", PFAD = "grundschule/meinefotos", SEITE = "https://natur.einmoritz.workers.dev";
const IC = '<svg viewBox="0 0 24 24"><path d="M4 8.500A1.500 1.500 0 0 1 5.500 7H8l1.500-2.500h5L16 7h2.500A1.500 1.500 0 0 1 20 8.500v9a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 17.500z"/><circle cx="12" cy="12.800" r="3.400"/></svg>';
const frei = () => !!window.Hefte?.frei();
const lies = () => { try { const x = JSON.parse(localStorage.getItem(K)); return x?.v && x?.b ? x : null; } catch { return null; } };
let geholt = null, wann = 0, fehlt = false;
const vergessen = () => { try { localStorage.removeItem(K); } catch { /* privat */ } geholt = null; };
const verbunden = () => frei() && !!lies();

/* ---------- Fotos ---------- */
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const BEREICHE = ["Vögel", "Säugetiere", "Amphibien und Reptilien", "Insekten", "Spinnentiere", "Weitere Tiere", "Pflanzen", "Pilze", "Landschaften"];
const abc = (a, b) => a.localeCompare(b, "de"), nach = l => (a, b) => l.indexOf(a) - l.indexOf(b);
const SIEB = [{ id: "bereich", name: "Bereich", sort: nach(BEREICHE) }, { id: "gruppe", name: "Gruppe", sort: abc }, { id: "kat", name: "Kategorie", sort: abc },
  { id: "ort", name: "Ort", sort: abc }, { id: "jahr", name: "Jahr", sort: (a, b) => b - a }, { id: "monat", name: "Monat", sort: nach(MONATE) }];
const datum = z => { const [j, m, t] = z.split("-"); return m ? (t ? +t + ". " : "") + MONATE[m - 1] + " " + j : j || ""; };
function alsBild(f, kat, b) {
  const adresse = d => Hefte.adresse(`${PFAD}/bild/${f.id}/${d}`) + "?b=" + b, fest = `${SEITE}/bild/${f.id}/${f.gross}`, [jahr, m] = f.zeit.split("-"), monat = m ? MONATE[m - 1] : "", kats = f.kat.map(i => kat[i]).filter(Boolean);
  return { titel: f.name, kopf: f.name, lat: f.lat, kurz: [f.ort, datum(f.zeit)].filter(Boolean).join(", "), auch: [f.lat, f.auch, f.bereich, f.gruppe, ...kats, monat].join(" "), src: fest, klein: adresse(f.klein), gross: adresse(f.gross), zeit: f.zeit,
    f: { bereich: f.bereich, gruppe: f.gruppe, kat: kats, ort: f.ort || [], jahr: jahr || [], monat: monat || [] },
    fremd: () => ({ id: fest, titel: f.name, bq: { a: "eigen" }, hole: async () => { const r = await fetch(adresse(f.gross)); if (!r.ok) throw new Error(r.status); return r.blob(); } }) };
}
async function hole() {
  const x = lies(), r = await Hefte.holen(PFAD, { headers: { "X-Verbindung": x.v }, signal: AbortSignal.timeout?.(10000) });
  if (r.status === 403) { vergessen(); throw new Error("getrennt"); }
  if (!r.ok) throw new Error("nicht erreichbar");
  const d = await r.json();
  return d.fotos.map(f => alsBild(f, d.kat, x.b)).sort((a, b) => abc(a.kopf, b.kopf) || b.zeit.localeCompare(a.zeit));
}
/* neue Fotos sollen bald auftauchen, aber nicht jedes Öffnen fragt neu */
async function fotos() {
  if (!verbunden()) return { bilder: [] };
  if (!geholt || Date.now() - wann > 300000) { wann = Date.now(); geholt = hole(); }
  try { const bilder = await geholt; fehlt = false; return { bilder: bilder.map(b => ({ ...b })), sieb: SIEB }; } catch (e) { geholt = null; fehlt = true; throw e; }
}

/* ---------- Verbinden ---------- */
async function verbinde(passwort) {
  let r; try { r = await Hefte.holen(PFAD + "/zugang", { method: "POST", body: passwort }); } catch { return "Keine Verbindung"; }
  if (r.status === 429) return "Zu viele Versuche. Warte eine Minute.";
  if (r.status === 403) return (await r.json().catch(() => ({}))).fehler === "gast" ? "Das ist der Code für Gäste. Hier brauchst du dein eigenes Passwort." : "Das Passwort stimmt nicht";
  if (r.status === 401) return "Dieses Gerät ist nicht mehr freigeschaltet";
  if (!r.ok) return "Die Foto-Website ist gerade nicht erreichbar";
  const d = await r.json(); geholt = null; fehlt = false;
  try { localStorage.setItem(K, JSON.stringify({ v: d.verbindung, b: d.bild })); } catch { return "In diesem Browser nicht möglich"; }
  return "";
}
async function trennen() {
  const x = lies(); if (!x) return true;
  try { const r = await Hefte.holen(PFAD + "/trennen", { method: "POST", headers: { "X-Verbindung": x.v } }); if (!r.ok && r.status !== 403) return false; } catch { return false; }
  vergessen(); return true;
}
/* Fenster für das Passwort → true, wenn verbunden */
function fragen() {
  return new Promise(ok => {
    const ov = document.createElement("div"); ov.className = "overlay mf-fenster";
    ov.innerHTML = `<form class="mf-box" role="dialog" aria-modal="true" aria-label="Meine Fotos verbinden">${IC}<h2>Meine Fotos</h2><p>Passwort deiner Foto-Website</p>
      <input type="password" name="pw" autocomplete="current-password" aria-label="Passwort deiner Foto-Website" required><p class="mf-m" role="alert"></p>
      <div><button type="button" class="knopf">Abbrechen</button><button class="knopf haupt">Verbinden</button></div></form>`;
    document.body.append(ov); const f = ov.querySelector("form"), m = ov.querySelector(".mf-m");
    const zu = x => { ov.remove(); document.removeEventListener("keydown", taste, true); ok(x); };
    /* vor den Tasten des Editors dahinter */
    const taste = e => {
      if (e.key === "Escape") { e.preventDefault(); zu(false); }
      else if (e.key === "Tab") { const l = [f.pw, ...f.querySelectorAll("button")], i = l.indexOf(document.activeElement); e.preventDefault(); l[(i + (e.shiftKey ? -1 : 1) + l.length) % l.length].focus(); }
      e.stopImmediatePropagation();
    };
    document.addEventListener("keydown", taste, true);
    ov.addEventListener("pointerdown", e => { if (e.target === ov) zu(false); });
    f.querySelector("[type=button]").onclick = () => zu(false);
    f.onsubmit = async e => {
      e.preventDefault(); if (f.classList.contains("laeuft")) return;
      f.classList.add("laeuft"); m.textContent = ""; const x = await verbinde(f.pw.value); f.classList.remove("laeuft");
      if (!ov.isConnected) return; if (!x) return zu(true); m.textContent = x; f.pw.select();
    };
    f.pw.focus();
  });
}
/* Nur die eigenen Fotos zur Wahl, vorher verbinden, wenn nötig → Bild für js/fremdbild.js oder null */
async function waehlen() {
  if (verbunden()) await fotos().catch(() => {});   // merkt, wenn das Passwort inzwischen geändert wurde
  if (!verbunden() && !await fragen()) return null;
  return new Promise(ok => window.Bildbrowser.oeffnen({ nur: "db-meine", fremd: ok, waehlen: () => ok(null), beiZu: () => ok(null) }));
}

window.Fremdbild.anmelden({ id: "meine", get name() { return verbunden() ? "Meine Fotos" : "Meine Fotos verbinden"; }, ic: IC, da: frei, drin: () => verbunden() && !fehlt, waehlen });
window.Mediathek.anmelden({ id: "meine", name: "Meine Fotos", titel: "Meine Fotos", ic: IC, da: () => false, eigen: true, fotos, trennen });
return { verbunden, waehlen, trennen, fotos };
})();
