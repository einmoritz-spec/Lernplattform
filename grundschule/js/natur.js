/* „Natur in Bildern und Tönen“: ein Abschnitt je Themenseite für alle Natursammlungen, mit einem Reiter je Sammlung.
   Die Sammlungen bleiben eigene Dateien: Pflanzen aus js/pflanzenfotos.js, alles Weitere aus SAMMLUNG in js/artenstimmen.js.
   Eine neue Sammlung dort erscheint hier von selbst, sobald sie „reiter“ und „themen“ hat. Gibt es zu einem Thema nur eine,
   steht sie ohne Reiter unter ihrem eigenen Namen. Beschreibung: plan/NATUR.md */
window.Natur = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PFLANZE = '<svg viewBox="0 0 24 24"><path d="M12 21v-9"/><path d="M12 13c0-4.2-2.8-6.6-7.5-6.8C4.5 10.6 7.2 13 12 13z"/><path d="M12 10.5c0-3.6 2.5-6.2 7.5-6.5 0 4.6-2.7 6.9-7.5 6.5z"/></svg>';

const REIHE = ["pflanzen", "tiere", "voegel", "spuren", "pilze"];
/* Themen, bei denen etwas anderes vorn steht. Der erste Reiter ist beim Öffnen zu sehen, nicht Genanntes folgt in der Reihe oben. */
const VORN = {
  "sachunterricht/tiere-winter": ["spuren", "tiere", "voegel"],
  "sachunterricht/voegel": ["voegel"], "sachunterricht/wasservoegel": ["voegel"],
  "sachunterricht/gewaesser": ["tiere"], "sachunterricht/gewaesser-erkunden": ["tiere"],
  "sachunterricht/teich-see": ["tiere"], "sachunterricht/bach-fluss": ["tiere"], "sachunterricht/meer-kueste": ["tiere", "voegel"],
  "sachunterricht/insekten-bienen": ["tiere"], "sachunterricht/landwirtschaft": ["tiere"],
  "schulgarten/bienenfreundlich": ["tiere"], "schulgarten/lebensraeume-biotope": ["tiere"], "schulgarten/boden-kompost": ["tiere"],
};

/* Sammlungen zu einem Thema in der Reihenfolge der Reiter: { id, reiter, name, kurz, ic, ton } */
function fuer(thema) {
  const l = [];
  if (window.Pflanzenfotos?.THEMEN[thema]) l.push({ id: "pflanzen", reiter: "Pflanzen", name: "Pflanzenfotos", kurz: "Pflanzenfotos", ic: PFLANZE });
  for (const S of Object.values(window.Artenstimmen?.SAMMLUNG || {})) if (S.reiter && thema in S.themen) l.push({ id: S.id, reiter: S.reiter, name: S.knopf, kurz: S.kurz, ic: S.zeichen, ton: S.ton });
  const r = [...(VORN[thema] || []), ...REIHE], rang = x => { const i = r.indexOf(x.id); return i < 0 ? r.length : i; };
  return l.sort((a, b) => rang(a) - rang(b));
}
const titel = l => l.length === 1 ? l[0].name : l.some(x => x.ton) ? "Natur in Bildern und Tönen" : "Natur in Bildern";
const kurz = l => l.length === 1 ? l[0].kurz : l.some(x => x.ton) ? "Bilder und Töne" : "Naturbilder";

/* zuletzt gewählter Reiter je Thema, bis der Tab geschlossen wird */
const merker = thema => "gsp.natur." + thema;
const gemerkt = thema => { try { return sessionStorage.getItem(merker(thema)); } catch { return null; } };
let da = null;   // { el, thema, l } der offenen Themenseite

function einbau(el, thema) {
  const l = fuer(thema); da = { el, thema, l };
  const mehrere = l.length > 1;
  el.innerHTML = (mehrere ? `<div class="nat-reiter" role="tablist" aria-label="Sammlungen">${l.map(x =>
      `<button type="button" role="tab" id="nat-r-${x.id}" aria-controls="nat-${x.id}" data-nat="${x.id}">${x.ic}<span>${esc(x.reiter)}</span></button>`).join("")}</div>` : "")
    + l.map(x => `<div class="nat-flaeche" id="nat-${x.id}" data-sammlung="${x.id}"${mehrere ? ` role="tabpanel" aria-labelledby="nat-r-${x.id}"` : ""}></div>`).join("");
  const m = gemerkt(thema);
  wechsle(l.some(x => x.id === m) ? m : l[0].id, false);
  /* Verborgene Flächen laden nichts: Jede Sammlung wartet, bis sie in Sicht kommt */
  for (const x of l) (x.id === "pflanzen" ? window.Pflanzenfotos : window.Artenstimmen).einbau(el.querySelector("#nat-" + x.id), thema);
  const leiste = el.querySelector(".nat-reiter");
  leiste?.addEventListener("click", e => { const k = e.target.closest("[data-nat]"); if (k) wechsle(k.dataset.nat); });
  leiste?.addEventListener("keydown", e => {
    const i = l.findIndex(x => x.id === e.target.closest("[data-nat]")?.dataset.nat), n = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: l.length - 1 }[e.key];
    if (i < 0 || n === undefined) return;
    e.preventDefault(); e.stopPropagation();
    const x = l[(n + l.length) % l.length]; wechsle(x.id); leiste.querySelector(`[data-nat="${x.id}"]`).focus();
  });
  /* Handy: Dort gibt es keine Seitenleiste, der Knopf bei „Sachinfo“ springt nach unten */
  const h = document.querySelector('.abschnitt[data-key="sachinfo"]>h2');
  if (h) { const k = document.createElement("button"); k.type = "button"; k.className = "knopf pfo-hin"; k.innerHTML = l[0].ic + `<span>${esc(kurz(l))}</span>`; k.onclick = () => el.closest(".abschnitt").scrollIntoView({ behavior: "smooth" }); h.appendChild(k); }
}

function wechsle(id, merken = true) {
  const { el, thema, l } = da;
  window.Artenstimmen?.still();
  for (const x of l) {
    const an = x.id === id, k = el.querySelector(`[data-nat="${x.id}"]`);
    el.querySelector("#nat-" + x.id).hidden = !an;
    if (k) { k.classList.toggle("an", an); k.setAttribute("aria-selected", an); k.tabIndex = an ? 0 : -1; }
  }
  if (merken) try { sessionStorage.setItem(merker(thema), id); } catch { }
}

/* Von einer Sammlung zur anderen, z. B. vom Reh zur Rehspur. o wie bei start() in js/artenstimmen.js.
   false, wenn es den Reiter auf dieser Seite nicht gibt */
function zeige(id, o) {
  if (!da?.el.isConnected || !da.l.some(x => x.id === id)) return false;
  wechsle(id); window.Artenstimmen.zeige(da.el.querySelector("#nat-" + id), { ...o, thema: da.thema });
  return true;
}
return { fuer, titel, einbau, zeige };
})();
