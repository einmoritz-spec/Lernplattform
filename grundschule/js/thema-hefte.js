/* Themenseite, Reiter „Zeitschriften“: alle Heftbeiträge zu einem Thema an einer Stelle (Plan: plan/THEMA_ZEITSCHRIFTEN_PLAN.md)
   – nach Zweck gruppiert (Unterrichtsideen, Arbeitsblätter, Leistung …); je Gruppe zuerst nur die passendsten, „Alle ansehen“ zeigt den Rest
   – oben Rubrik, „Mit Material“ und Suche; die Klasse kommt aus der Auswahl in der Unterleiste
   – Klick auf einen Beitrag klappt ihn auf (Beschreibung, Heft lesen), der Material-Knopf sitzt schon in der Zeile
   – Unterrichtsideen im Thementext, die nur einen Heftbeitrag beschreiben, wandern beim Anzeigen zu diesem Beitrag (trennen);
     die Themendateien bleiben dabei unverändert. */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const LUPE = svg('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'), KREUZ = svg('<path d="M7 7l10 10M17 7 7 17"/>'), PFEIL = svg('<path d="M9 6l6 6-6 6"/>');
  const RUBRIKEN = [["Unterrichtsidee", "Unterrichtsideen"], ["Material", "Arbeitsblätter"], ["Leistung & Beurteilung", "Leistung & Beurteilung"], ["Knobelei", "Knobelei"],
    ["Grundlagen", "Zur Sache"], ["Magazin", "Magazin"], ["Eltern", "Eltern"]];
  const LEISTE_AB = 8;      // darunter braucht es weder Suche noch Filter
  const glatt = s => String(s ?? "").toLowerCase().replace(/<[^>]*>/g, " ").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const schluessel = a => a.heft.id + "|" + a.seite;
  const klassen = a => { const m = String(a.klassen || "").match(/(ab\s*)?(\d)(?:\s*[–-]\s*(\d))?/); return m ? [+m[2], m[1] ? 9 : +(m[3] || m[2])] : null; };
  const klasseText = a => a.klassen ? `Kl. ${esc(a.klassen.replace(/\s*[–-]\s*/, "–"))}` : "";
  const nurText = html => { const d = document.createElement("template"); d.innerHTML = html; return d.content.textContent.replace(/\s+/g, " ").trim(); };

  /* ---------- Ideen aus dem Thementext ihrem Heftbeitrag zuordnen ----------
     → { rest: HTML ohne diese Ideen, ideen: Map(Beitrag → [{ titel, html }]) }.
     Belegt eine Idee mehrere Beiträge, ein Buch oder einen Beitrag, der hier nicht steht, bleibt sie im Text. */
  function trennen(html, liste) {
    const ideen = new Map(), t = document.createElement("template"); t.innerHTML = html;
    const beitrag = q => { const [id, s] = (q.dataset.buch || "").split("|"), n = parseInt(s, 10); return liste.find(a => a.heft.id === id && a.seite <= n && n <= (a.bis || a.seite)); };
    const weg = new Set();
    for (const li of t.content.querySelectorAll("ul > li, ol > li")) {
      if (li.parentElement.parentNode !== t.content) continue;
      let h = li.parentElement.previousElementSibling; while (h && h.tagName !== "H4") h = h.previousElementSibling;
      const b = li.dataset.b, kopfBelege = h && b ? [...h.querySelectorAll(".quelle")].filter(q => (q.dataset.ziele || "").split(" ").includes(b)) : [];
      const eigene = [...li.querySelectorAll(".quelle")], belege = [...eigene, ...kopfBelege];
      if (!belege.length || li.querySelector(".ohnebeleg")) continue;
      const zu = new Set(belege.map(beitrag)); if (zu.size !== 1 || zu.has(undefined)) continue;
      const k = schluessel([...zu][0]);
      eigene.forEach(q => { const p = q.parentElement; q.remove(); if (p !== li && !p.textContent.trim() && !p.children.length) p.remove(); });
      const st = li.firstElementChild?.tagName === "STRONG" && li.firstChild === li.firstElementChild ? li.firstElementChild : null;
      const titel = st ? st.textContent.replace(/\s*:\s*$/, "").trim() : ""; st?.remove();
      (ideen.get(k) || ideen.set(k, []).get(k)).push({ titel, html: li.innerHTML.replace(/^\s*:?\s*/, "").replace(/^\((?:ab )?Kl\. [\d–-]+\):?\s*/, "").trim() });   // die Klasse steht schon in der Zeile
      weg.add(b); li.remove();
    }
    if (!ideen.size) return { rest: html, ideen };
    /* leere Listen und Überschriften ohne Inhalt entfernen, Belege an der Überschrift nur behalten, wenn ihr Absatz noch da ist */
    t.content.querySelectorAll("ul, ol").forEach(l => l.children.length || l.remove());
    t.content.querySelectorAll("h4 .quelle").forEach(q => { const z = (q.dataset.ziele || "").split(" ").filter(Boolean); if (z.length && z.every(x => weg.has(x))) q.remove(); });
    [...t.content.children].filter(h => h.tagName === "H4").forEach(h => { if (!h.nextElementSibling || h.nextElementSibling.tagName === "H4") h.remove(); });
    const d = document.createElement("div"); d.append(t.content);
    return { rest: d.textContent.trim() ? d.innerHTML : "", ideen };
  }

  /* ---------- Reihenfolge ----------
     Zuerst Beiträge, die im Thementext beschrieben sind, dann die, bei denen das Thema an erster Stelle steht, dann der Rest; jeweils neueste zuerst. */
  function ordnen(liste, thema, ideen) {
    const rang = a => ideen.has(schluessel(a)) ? 0 : a.themen.find(t => !t.startsWith("didaktik:")) === thema ? 1 : 2;
    return liste.map(a => [rang(a), a]).sort(([r, a], [s, b]) => r - s || String(b.heft.jahr).localeCompare(String(a.heft.jahr)) || String(b.heft.nr).localeCompare(String(a.heft.nr), "de", { numeric: true }) || a.seite - b.seite).map(x => x[1]);
  }

  /* ---------- Eine Zeile ---------- */
  const heftName = h => { const n = h.heftnr || h.nr; return `${h.reihenname} ${n}${/\/\d\d(\d\d)?$/.test(n) || n === h.jahr ? "" : ", " + h.jahr}`; };
  const seiten = a => a.os ? "" : a.bis > a.seite ? `S. ${a.seite}–${a.bis}` : `S. ${a.seite}`;
  /* Liegen die Blätter hinter dem Knopf, bleibt nur stehen, was man sonst noch braucht */
  const noetig = (a, dateien) => { const t = a.material || ""; return dateien ? ((t.match(/zusätzlich (?:benötigt:?\s*)?(.+)$/s) || [])[1] || "").trim() : t.trim(); };

  function zeile(a, S) {
    const h = a.heft, k = schluessel(a), dateien = h.mat?.[a.seite], offen = !h.nur && S.offen.has(k), id = S.ideen.get(k) || [];
    const idee = i => (i.titel && glatt(i.titel) !== glatt(a.titel) ? `<strong>${esc(i.titel)}${/^\(/.test(i.html) || /[.!?:…]$/.test(i.titel) ? "" : ":"}</strong> ` : "") + i.html;
    const text = glatt(a.text) === glatt(a.titel) ? "" : a.text || "";
    const kurz = esc(nurText(id.length ? id.map(idee).join(" ") : text));
    const fuss = [klasseText(a), esc(heftName(h)), seiten(a)].filter(Boolean).map(x => `<span>${x.replace(/^(Kl\.|S\.) /, "$1&nbsp;").replace(/ (\S+)$/, "&nbsp;$1")}</span>`).join(" ");
    let mehr = "";
    if (offen) {
      const m = noetig(a, dateien), chips = S.chips(a);
      /* die Kurzfassung aus dem Heft nur dazu, wenn sie etwas anderes sagt als die Idee */
      const wi = new Set(glatt(id.map(i => i.titel + " " + i.html).join(" ")).split(" ")), wt = glatt(text).split(" ").filter(x => x.length > 3);
      const auch = id.length && wt.filter(x => wi.has(x)).length < wt.length * .5 ? `<p>${text}</p>` : "";
      mehr = `<div class="th-mehr">${id.length ? id.map(i => `<p>${idee(i)}</p>`).join("") + auch : text ? `<p>${text}</p>` : ""}
        ${m ? `<p class="th-noetig"><b>${dateien ? "Außerdem nötig" : "Material"}:</b> ${esc(m)}</p>` : ""}
        <div class="th-tun"><button class="knopf primaer" data-zs="${esc(k)}">Beitrag lesen</button><a class="knopf leise" href="#/zeitschriften/${esc(h.id)}">Zum Heft</a></div>
        ${chips ? `<div class="th-auch"><span>Auch in</span>${chips}</div>` : ""}</div>`;
    }
    return `<li class="th-z ${offen ? "offen" : ""} ${h.nur ? "nur" : ""}" data-k="${esc(k)}" ${h.nur ? `data-zs="${esc(k)}"` : ""} style="--zs:var(--zs-${esc(h.reihe)})">
      <span class="th-c" aria-hidden="true"><img src="${esc(window.kleinBild(`bilder/zeitschriften/cover/${h.id}.webp`))}" alt="" loading="lazy" decoding="async" onerror="this.remove()"></span>
      <div class="th-t"><button class="th-titel" ${h.nur ? "" : `aria-expanded="${offen}"`} lang="de">${esc(a.titel)}</button>${kurz && !offen ? `<p class="th-kurz">${kurz}</p>` : ""}${mehr}<div class="th-fuss">${fuss}</div></div>
      <div class="th-r">${dateien ? window.HeftMaterial.knopfHtml(h.id, a.seite, dateien) : ""}${h.nur ? "" : `<span class="th-pfeil">${PFEIL}</span>`}</div></li>`;
  }

  /* ---------- Bereich ---------- */
  const stand = new Map();   // je Thema: gewählte Rubrik, Suche, aufgeklappte Beiträge – bleibt beim Wechsel der Klasse und beim Zurückkommen
  function zeige(el, { thema, liste, ideen, klassenwahl, chips, neu }) {
    const S = stand.get(thema) || { art: "", q: "", mat: false, ganz: new Set(), offen: new Set() }; stand.set(thema, S);
    Object.assign(S, { ideen, chips });
    const alle = ordnen(liste, thema, ideen), kl = [...klassenwahl].sort();
    const suchtext = a => a._thSuche ??= glatt([a.titel, a.ut, a.text, a.autor, a.material, a.heft.titel, a.heft.reihenname].join(" "));
    const ideeText = a => glatt((ideen.get(schluessel(a)) || []).map(i => i.titel + " " + i.html).join(" "));
    const klOk = a => { const k = klassen(a); return !kl.length || !k || kl.some(x => x >= k[0] && x <= k[1]); };
    const vorhanden = RUBRIKEN.filter(([art]) => alle.some(a => a.art === art)), mitLeiste = alle.length >= LEISTE_AB;
    if (S.art && !vorhanden.some(([art]) => art === S.art)) S.art = "";
    const matN = alle.filter(a => a.heft.mat?.[a.seite]).length;

    el.innerHTML = `${mitLeiste ? `<div class="th-leiste">
        <div class="th-rubriken" role="group" aria-label="Rubrik"></div>
        <div class="th-suchen">${matN && matN < alle.length ? `<button class="th-mat" aria-pressed="${S.mat}"><span></span>Mit Material</button>` : ""}
          <label class="th-such">${LUPE}<input type="text" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="Suchen" aria-label="Beiträge durchsuchen" value="${esc(S.q)}"><button class="th-weg" aria-label="Suche leeren">${KREUZ}</button></label></div></div>` : ""}
      <p class="th-stand" aria-live="polite"></p><div class="th-gruppen"></div>`;
    const $ = s => el.querySelector(s), feld = $(".th-gruppen"), info = $(".th-stand");

    function zeichnen() {
      const w = glatt(S.q).split(" ").filter(Boolean);
      const passt = alle.filter(a => klOk(a) && (!S.mat || a.heft.mat?.[a.seite]) && w.every(x => (suchtext(a) + " " + ideeText(a)).includes(x)));
      const n = art => passt.filter(a => a.art === art).length;
      if (mitLeiste) {
        $(".th-rubriken").innerHTML = `<button data-art="" aria-pressed="${!S.art}">Alle<small>${passt.length}</small></button>` + vorhanden.map(([art, name]) => `<button data-art="${esc(art)}" aria-pressed="${S.art === art}" ${n(art) || S.art === art ? "" : "disabled"}>${esc(name)}<small>${n(art)}</small></button>`).join("");
        $(".th-mat")?.setAttribute("aria-pressed", S.mat); $(".th-weg").hidden = !S.q;
      }
      const ohne = alle.length - alle.filter(klOk).length;
      info.innerHTML = ohne ? `Nur Klasse ${kl.join(", ").replace(/, (\d)$/, " und $1")}, ${ohne} ${ohne === 1 ? "Beitrag" : "Beiträge"} ausgeblendet` : ""; info.hidden = !ohne;
      const gruppen = vorhanden.filter(([art]) => !S.art || art === S.art).map(([art, name]) => [art, name, passt.filter(a => a.art === art)]).filter(g => g[2].length);
      const zuerst = innerWidth > 1000 ? 6 : innerWidth > 700 ? 4 : 3;
      feld.innerHTML = gruppen.map(([art, name, l]) => {
        const kurz = gruppen.length > 1 && !w.length && !S.ganz.has(art) && l.length > zuerst + 1;
        return `<section class="th-g" data-gruppe="${esc(art)}"><h4>${esc(name)}<small class="h-q">${l.length}</small></h4>
          <ul class="th-l">${(kurz ? l.slice(0, zuerst) : l).map(a => zeile(a, S)).join("")}</ul>
          ${kurz ? `<button class="th-alle" data-ganz="${esc(art)}">Alle ${l.length} ansehen</button>` : gruppen.length > 1 && S.ganz.has(art) && !w.length && l.length > zuerst + 1 ? `<button class="th-alle" data-ganz="${esc(art)}">Weniger zeigen</button>` : ""}</section>`;
      }).join("") || `<p class="th-leer">Kein Beitrag gefunden</p>`;
      neu?.();
    }

    if (mitLeiste) {
      const i = $(".th-such input"); let t = 0;
      i.oninput = () => { S.q = i.value; clearTimeout(t); t = setTimeout(zeichnen, 90); };
      i.onkeydown = e => { if (e.key === "Escape" && S.q) { e.preventDefault(); e.stopPropagation(); i.value = S.q = ""; zeichnen(); } else if (e.key === "Enter") i.blur(); };
      $(".th-weg").onclick = e => { e.preventDefault(); i.value = S.q = ""; zeichnen(); i.focus(); };
    }
    el.onclick = e => {
      const r = e.target.closest("[data-art]"), g = e.target.closest("[data-ganz]");
      if (r) { S.art = r.dataset.art === S.art ? "" : r.dataset.art; zeichnen(); $(`[data-art="${CSS.escape(S.art)}"]`)?.focus({ preventScroll: true }); return; }
      if (e.target.closest(".th-mat")) { S.mat = !S.mat; zeichnen(); return; }
      if (g) {
        const zu = S.ganz.has(g.dataset.ganz); zu ? S.ganz.delete(g.dataset.ganz) : S.ganz.add(g.dataset.ganz); zeichnen();
        const s = $(`[data-gruppe="${CSS.escape(g.dataset.ganz)}"]`); if (zu) s?.scrollIntoView({ block: "start" }); s?.querySelector(".th-alle")?.focus({ preventScroll: true });
        return;
      }
      const z = e.target.closest(".th-z:not(.nur)");
      if (!z || e.target.closest("a, .hm-knopf, .th-tun") || (e.target.closest(".th-mehr")) || getSelection().toString()) return;
      const k = z.dataset.k; S.offen.has(k) ? S.offen.delete(k) : S.offen.add(k);
      const t = document.createElement("template"); t.innerHTML = zeile(alle.find(a => schluessel(a) === k), S); const n = t.content.firstElementChild;
      z.replaceWith(n); n.querySelector(".th-titel").focus({ preventScroll: true });
    };
    zeichnen();
  }
  const rubrik = (thema, art) => { const S = stand.get(thema); if (S) Object.assign(S, { art, q: "", mat: false }); };

  window.ThemaHefte = { trennen, zeige, rubrik };
})();
