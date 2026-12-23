/* Suche in den Zeitschriften: eine Liste statt Heft für Heft.
   Oben Hefte, deren Titel passt, darunter die passenden Beiträge nach Rubrik (Unterrichtsideen zuerst) mit festen Spalten:
   Titel · worum es geht · Zeitschrift · Klasse · Seiten · Material. Der gesuchte Begriff ist markiert; kommt er weder im Titel
   noch im Kurztext vor, steht dort das Thema, über das der Beitrag gefunden wurde. */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const UML = { "ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss" };
  const glatt = s => " " + String(s ?? "").toLowerCase().replace(/[äöüß]/g, c => UML[c]).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const worte = q => glatt(q).trim().split(" ").filter(Boolean);
  const klassen = a => { const m = String(a.klassen || "").match(/(\d)(?:\s*[–-]\s*(\d))?/); return m ? [+m[1], +(m[2] || m[1])] : null; };
  const KURZ_ZEIGEN = 8;   // je Rubrik, solange es mehrere gibt

  /* → { hefte: [Heft], beitraege: [{ a, h, rang }] }, das Beste zuerst: Begriff im Titel, dann über ein Thema, dann im Kurztext */
  function suchen(D, { q, kl }, themaName, neueste) {
    const w = worte(q), alle = s => w.every(x => s.includes(x)), b = [];
    const klOk = a => { const k = klassen(a); return !kl || k && kl >= k[0] && kl <= k[1]; };
    D.forEach(h => h.artikel.forEach(a => {
      if (!klOk(a)) return;
      if (!w.length) { b.push({ a, h, rang: 0 }); return; }
      a._s ??= glatt([a.titel, a.ut].join(" ")); a._th ??= glatt((a.themen || []).map(themaName).join(" ")); a._t ??= glatt([a.text, a.material, a.autor].join(" "));
      const rang = alle(a._s) ? 0 : alle(a._s + a._th) ? 1 : alle(a._s + a._th + a._t) ? 2 : -1;
      if (rang >= 0) b.push({ a, h, rang });
    }));
    b.sort((x, y) => x.rang - y.rang || neueste(x.h, y.h) || x.a.seite - y.a.seite);
    const hefte = w.length ? D.filter(h => alle(h._h ??= glatt(h.titel)) && h.artikel.some(klOk)).sort(neueste) : [];
    return { hefte, beitraege: b };
  }

  /* Begriff markieren, nur im Text, nie in HTML-Auszeichnungen */
  function marke(html, q) {
    const w = String(q).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean); if (!w.length) return html;
    const re = new RegExp("(" + w.sort((a, b) => b.length - a.length).map(x => x.replace(/ä|ae/g, "(?:ä|ae)").replace(/ö|oe/g, "(?:ö|oe)").replace(/ü|ue/g, "(?:ü|ue)").replace(/ß|ss/g, "(?:ß|ss)")).join("|") + ")", "gi");
    return html.split(/(<[^>]*>|&\w+;)/).map((t, i) => i % 2 ? t : t.replace(re, "<mark>$1</mark>")).join("");
  }

  function zeile({ a, h }, q, themaName) {
    const Z = window.ZSStart, w = worte(q), titel = marke(esc(a.titel), q);
    let text = glatt(a.text) === glatt(a.titel) ? "" : marke(a.text || "", q);
    if (w.length && !titel.includes("<mark>") && !text.includes("<mark>")) {
      const t = [a.ut, ...(a.themen || []).map(themaName), ...String(a.material || "").split(/[;,] |: /), a.autor].find(t => t && w.some(x => glatt(t).includes(x)));
      if (t) text = `<b>${marke(esc(t), q)}</b> ${text}`;
    }
    const n = Z.nr(h), kl = a.klassen ? `Kl. ${esc(a.klassen.replace(/\s*[–-]\s*/, "–"))}` : "";
    return `<div class="zs-tr" data-zs="${h.id}|${a.seite}"><a class="zfu-c" href="#/zeitschriften/${h.id}" tabindex="-1" aria-hidden="true">${Z.cover(h)}</a>
      <a class="zfu-t" href="#" data-zs="${h.id}|${a.seite}" lang="de">${titel}</a><p>${text}</p>
      <a class="zfu-h" href="#/zeitschriften/${h.id}">${esc(h.reihenname)}<small>${n ? n + ", " : ""}${esc(h.jahr)}</small></a>
      <span class="zfu-k">${kl}</span><span class="zfu-s">${Z.seiten(a)}</span><span class="zfu-m">${h.mat?.[a.seite] ? HeftMaterial.knopfHtml(h.id, a.seite, h.mat[a.seite]) : ""}</span></div>`;
  }

  /* offen: Rubriken, die ganz gezeigt werden */
  function html({ hefte, beitraege }, { q, offen }, themaName) {
    const Z = window.ZSStart, gruppen = Z.ARTEN.map(([art, name]) => [name || art, beitraege.filter(b => b.a.art === art)]).filter(g => g[1].length);
    const kopf = (name, n, knopf = "") => `<header class="zr-kopf"><h2>${esc(name)}</h2><span>${n}</span></header>${knopf}`;
    return `${hefte.length ? `<section class="zfu">${kopf("Hefte", hefte.length)}<div class="zfu-hefte">${hefte.map(h => `<a href="#/zeitschriften/${h.id}">${Z.cover(h)}<span><b lang="de">${marke(esc(h.titel), q)}</b><small>${esc(h.reihenname)} <span>${Z.nr(h) ? Z.nr(h) + ", " : ""}${esc(h.jahr)}</span></small></span></a>`).join("")}</div></section>` : ""}
      ${gruppen.map(([name, l]) => {
        const kurz = gruppen.length > 1 && l.length > KURZ_ZEIGEN + 2 && !offen.has(name);
        return `<section class="zfu">${kopf(name, l.length, kurz ? `<button class="zr-alle" data-rubrik="${esc(name)}" aria-label="Alle ansehen: ${esc(name)}">Alle ansehen</button>` : "")}<div class="zfu-l">${(kurz ? l.slice(0, KURZ_ZEIGEN) : l).map(b => zeile(b, q, themaName)).join("")}</div></section>`;
      }).join("")}`;
  }
  window.ZSSuche = { suchen, html };
})();
