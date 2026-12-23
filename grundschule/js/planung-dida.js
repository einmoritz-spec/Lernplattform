/* Stundenplanung: „Didaktische Überlegungen“ (p.dida = { feld: Text }) und „Arbeitsblätter“ (Vorschauen).
   Bedeutung des Themas nach Klafkis Fragen (Studienseminar bzw. Tänzer u. a.), dazu die Entscheidungen für die Stunde.
   Sachunterricht und Schulgarten zusätzlich mit den Feldern des GUS-Modells (Bildungsinhalt, Lernaufgabe, Momente evaluativer Aufmerksamkeit).
   Leere Felder erscheinen nur als Knopf. Der Entwurf übernimmt die Texte (js/planung-entwurf.js) über liste(). */
window.PlanDida = (() => {
  const L = () => window.PL, GUS = ["sachunterricht", "schulgarten"];
  /* [id, Name, Frage, Gruppe, Buch, Seite, nur GUS] */
  function felder(fach) {
    const LZ = window.ZielWerkstatt?.LZ, SK = window.ZielWerkstatt?.sem?.() && LZ?.seminar?.einheit?.klafki, gus = GUS.includes(fach);
    const kl = SK ? SK.fragen.map(([id, n, t]) => [id, n, t, "bedeutung", SK.buch, SK.seite])
      : [["gegenwart", "Gegenwartsbedeutung"], ["zukunft", "Zukunftsbedeutung"], ["struktur", "Sachstruktur"], ["exemplar", "Exemplarität"], ["zugang", "Zugänglichkeit"]].map(([id, n]) => [id, n, "", "bedeutung", "tlgus", "138"]);
    return [...kl,
      ...(gus ? [["bildung", "Bildungsinhalt und Bildungsziel", "Was sollen die Kinder an dieser Sache über die Welt und sich selbst erfahren?", "bedeutung", "tlgus", "141"]] : []),
      ["reduktion", "Didaktische Reduktion", "Was ist ausgewählt, was bleibt weg und warum?", "reduktion"],
      ...(gus ? [["lernaufgabe", "Lernaufgabe", "Welche Aufgabe bringt die Kinder zum eigenen Fragen, Denken und Handeln?", "methodik", "tlgus", "241"]] : []),
      ["methodik", "Methodische Entscheidungen", "Warum diese Phasen, Sozialformen und Medien?", "methodik"],
      ["diff", "Differenzierung", "Wer bekommt welche Hilfe, wer welche Herausforderung und woran wird das entschieden?", "methodik"],
      ["schwierig", "Mögliche Schwierigkeiten", "Was kann haken und wie reagiere ich?", "methodik"],
      ...(gus ? [["momente", "Momente evaluativer Aufmerksamkeit", "Woran wird in der Stunde sichtbar, was die Kinder lernen?", "methodik", "tlgus", "263"]] : [])];
  }
  /* Ausgefüllte Felder als [Name, Text]; gruppe: bedeutung | reduktion | methodik | entscheidung (= reduktion + methodik) */
  const liste = (p, fach, gruppe) => felder(fach).filter(f => p.dida?.[f[0]] && (!gruppe || f[3] === gruppe || (gruppe === "entscheidung" && f[3] !== "bedeutung"))).map(f => [f[1], p.dida[f[0]]]);
  const feld = ([id, n, t, , buch, seite], p) => { const { esc, sLink } = L(); return `<div class="pd-f" data-df="${id}"><h4>${esc(n)}${buch ? sLink(buch, seite, n) : ""}</h4><div contenteditable="plaintext-only" class="pl-frei" data-dt="${id}" data-leer="${esc(t || n + " …")}">${esc(p.dida?.[id] || "")}</div></div>`; };
  const inhalt = (p, fach) => { const { esc, IC } = L(), l = felder(fach), offen = x => p.dida && x[0] in p.dida, neu = l.filter(x => !offen(x));
    return `<div class="pd-felder">${l.filter(offen).map(x => feld(x, p)).join("")}</div>${neu.length ? `<div class="pd-neu">${neu.map(x => `<button class="pl-klein" data-dneu="${x[0]}">${IC.plus}${esc(x[1])}</button>`).join("")}</div>` : ""}`; };
  const box = (p, fach) => `<section class="pl-box" id="plDidaBox"><h3>Didaktische Überlegungen${GUS.includes(fach) ? `<small class="pd-gus">nach GUS ${L().sLink("tlgus", "53", "Prozessmodell Generativer Unterrichtsplanung Sachunterricht (GUS)")}</small>` : ""}</h3><div class="pd">${inhalt(p, fach)}</div></section>`;
  function binden(el, p, fach, { aendern }) {
    const b = el.querySelector("#plDidaBox .pd"); if (!b) return;
    b.oninput = e => { const d = e.target.closest("[data-dt]"); if (!d) return; (p.dida ||= {})[d.dataset.dt] = d.innerText.trim(); aendern(); };
    b.onclick = e => { const k = e.target.closest("[data-dneu]"); if (!k) return; (p.dida ||= {})[k.dataset.dneu] = ""; b.innerHTML = inhalt(p, fach); b.querySelector(`[data-dt="${k.dataset.dneu}"]`)?.focus(); };
    /* leer verlassene Felder werden wieder zum Knopf */
    b.addEventListener("focusout", e => { const d = e.target.closest("[data-dt]"); if (!d || d.innerText.trim() || !p.dida) return; delete p.dida[d.dataset.dt]; if (!Object.keys(p.dida).length) delete p.dida; aendern();
      setTimeout(() => { if (d.isConnected && !b.contains(document.activeElement)) b.innerHTML = inhalt(p, fach); }, 150); });
  }

  /* ---------- Arbeitsblätter der Stunde als Vorschau ---------- */
  const blaetter = p => [...new Map(L().alleMedien(p).filter(m => m.typ === "blatt" && m.ref).map(m => [m.ref, m])).values()];
  const blaetterBox = p => { const l = blaetter(p), { esc } = L(); return l.length ? `<section class="pl-box" id="plBlattBox"><h3>Arbeitsblätter</h3><div class="pl-abl">${l.map(m => `<button class="pl-ab" data-ab="${esc(m.ref)}"><span class="pl-ab-s"></span><b>${esc(m.name)}</b></button>`).join("")}</div></section>` : ""; };
  const BILD = new Map();
  async function blaetterZeichnen(el, holen, oeffnen) {
    const k = [...el.querySelectorAll(".pl-ab")]; if (!k.length) return;
    k.forEach(b => { b.onclick = () => oeffnen(b.dataset.ab); });
    const zeig = (b, s) => { b.querySelector(".pl-ab-s").innerHTML = s; };
    /* schon Gezeichnetes sofort, sonst flackert es bei jedem Neuzeichnen der Seite */
    const rest = k.filter(b => { const d = holen(b.dataset.ab), s = d && BILD.get(d); if (s && s[0] === d.geaendert) zeig(b, s[1]); return !(s && s[0] === d.geaendert); });
    if (!rest.length) return;
    try { await window.ABSpeicher.init(); await window.Portal.blattKern(); } catch (e) { console.error(e); return; }
    for (const b of rest) {
      if (!b.isConnected) return; const d = holen(b.dataset.ab); if (!d) { b.classList.add("weg"); zeig(b, "<i>gelöscht</i>"); continue; }
      try { await AB.sprachenBereit?.(d); } catch { }
      try { const Lx = AB.layout(d, { loes: false }), s = Lx.seiten.length ? AB.seiteSvg(Lx, Lx.seiten[0], d, { id: "ab" + b.dataset.ab.replace(/\W/g, "") }) : ""; BILD.set(d, [d.geaendert, s]); zeig(b, s); } catch (e) { console.error(e); }
    }
  }
  return { GUS, felder, liste, box, binden, blaetterBox, blaetterZeichnen };
})();
