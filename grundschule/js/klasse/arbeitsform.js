/* Klassenwerkzeug Arbeitsform: Symbolkarten für Sozialform, Lautstärke und Weiteres, groß an der Tafel, dazu der Auftrag. */
(() => {
  const { $, $$, ic, esc, einst, speichern, T, zeit } = KL;
  const INK = "#1e2633";
  const st = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const kopfK = (x, y, f = "#f6d2b0", h = "#6b4a32") => `<circle cx="${x}" cy="${y}" r="10.5" fill="${f}" ${st}/><path d="M${x - 10.5} ${y - 1} C${x - 11} ${y - 15} ${x + 11} ${y - 15} ${x + 10.5} ${y - 1} C${x + 4} ${y - 7} ${x - 4} ${y - 8} ${x - 10.5} ${y - 1}Z" fill="${h}" ${st}/>`;
  const person = (x, y, shirt, haut, haar, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 0 Q-19 -22 0 -22 Q19 -22 19 0Z" fill="${shirt}" ${st}/>${kopfK(0, -34, haut, haar)}</g>`;
  const tisch = (x1, x2, y) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="11" rx="3" fill="#d9a66e" ${st}/>`;
  const gesicht = (mund, f = "#ffe08a") => `<circle cx="60" cy="62" r="38" fill="${f}" ${st}/><circle cx="47" cy="54" r="4" fill="${INK}"/><circle cx="73" cy="54" r="4" fill="${INK}"/><ellipse cx="40" cy="68" rx="6" ry="3.5" fill="#f2a7a0" opacity=".7"/><ellipse cx="80" cy="68" rx="6" ry="3.5" fill="#f2a7a0" opacity=".7"/>${mund}`;
  const svg = i => `<svg viewBox="0 0 120 120" aria-hidden="true">${i}</svg>`;

  const SYM = {
    einzel: ["Einzel\u00adarbeit", "sozial", svg(person(60, 88, "#7fa8ef", "#f6d2b0", "#6b4a32") + tisch(22, 98, 86) + `<path d="M54 84 l26 -3 1 5 -26 3z" fill="#fff" ${st} stroke-width="2.4"/><path d="M74 80 l14 -16" stroke="${INK}" stroke-width="7.5" stroke-linecap="round"/><path d="M74 80 l14 -16" stroke="#f6c445" stroke-width="4" stroke-linecap="round"/>`)],
    partner: ["Partner\u00adarbeit", "sozial", svg(person(38, 88, "#7fa8ef", "#e8b48a", "#2b211c") + person(82, 88, "#f29a7f", "#f6d2b0", "#c9822e") + tisch(10, 110, 86))],
    gruppe: ["Gruppen\u00adarbeit", "sozial", svg(person(35, 70, "#8fd0a4", "#c68c5a", "#2b211c", .8) + person(85, 70, "#f2c45a", "#f6d2b0", "#7a3a1e", .8) + person(60, 92, "#7fa8ef", "#e8b48a", "#4a3020") + person(18, 100, "#f29a7f", "#f6d2b0", "#e8c26a", .9) + person(102, 100, "#b49be8", "#8d5a3b", "#2b211c", .9) + tisch(8, 112, 99))],
    kreis: ["Sitzkreis", "sozial", svg(`<circle cx="60" cy="62" r="24" fill="#f4e3c3" ${st} stroke-dasharray="2 7"/>` + Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2, x = 60 + Math.cos(a) * 40, y = 62 + Math.sin(a) * 40; const f = ["#7fa8ef", "#f29a7f", "#8fd0a4", "#f2c45a"][i % 4]; return `<circle cx="${(x + Math.cos(a) * 5).toFixed(1)}" cy="${(y + Math.sin(a) * 5).toFixed(1)}" r="12" fill="${f}" ${st}/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8.5" fill="${["#6b4a32", "#2b211c", "#c9822e", "#e8c26a"][i % 4]}" ${st} stroke-width="2.4"/>`; }).join(""))],
    stille: ["Stille", "laut", svg(gesicht(`<path d="M44 78 H76" ${st} stroke-width="3.4"/>` + [48, 55, 62, 69].map(x => `<path d="M${x} 74 v8" stroke="${INK}" stroke-width="2.2"/>`).join("")) + `<path d="M98 24 l10 10 M108 24 l-10 10" stroke="#d9533b" stroke-width="4" stroke-linecap="round"/>`)],
    fluestern: ["Flüstern", "laut", svg(gesicht(`<ellipse cx="60" cy="78" rx="5" ry="4" fill="${INK}"/>`) + `<path d="M76 32 h30 a6 6 0 0 1 6 6 v12 a6 6 0 0 1 -6 6 h-18 l-8 7 v-7 h-4 a6 6 0 0 1 -6 -6 v-12 a6 6 0 0 1 6 -6z" fill="#fff" ${st} stroke-width="2.6"/><circle cx="84" cy="44" r="2.4" fill="${INK}"/><circle cx="91" cy="44" r="2.4" fill="${INK}"/><circle cx="98" cy="44" r="2.4" fill="${INK}"/>`)],
    leise: ["Leise sprechen", "laut", svg(gesicht(`<path d="M48 74 Q60 88 72 74Z" fill="#b23a27" ${st} stroke-width="2.6"/>`) + `<path d="M100 48 q8 14 0 28 M108 42 q12 20 0 40" fill="none" stroke="#4f86e8" stroke-width="4" stroke-linecap="round"/>`)],
    melden: ["Melden", "weiter", svg(`<path d="M44 112 V60 a7 7 0 0 1 14 0 V48 a7 7 0 0 1 14 0 V52 a7 7 0 0 1 14 0 V60 a7 7 0 0 1 14 0 V84 a28 28 0 0 1 -28 28z" fill="#f6d2b0" ${st}/><path d="M44 78 L30 64 a7 7 0 0 0 -10 10 L44 100" fill="#f6d2b0" ${st}/><path d="M58 60 v20 M72 52 v28 M86 60 v20" ${st} stroke-width="2.2"/><path d="M14 24 l8 8 M28 14 l3 11 M42 12 l-1 11" stroke="#f0a01c" stroke-width="4" stroke-linecap="round"/>`)],
    zuhoeren: ["Zuhören", "weiter", svg(`<path d="M52 98 C66 104 72 92 70 84 C68 76 80 72 84 58 C90 36 72 18 54 22 C38 26 32 40 34 54" fill="#f6d2b0" ${st}/><path d="M46 54 C46 40 62 36 68 46 C72 54 62 58 62 66 C62 74 54 76 52 70" fill="none" ${st}/><path d="M24 70 q-8 10 0 20 M14 62 q-14 18 0 36" fill="none" stroke="#4f86e8" stroke-width="4" stroke-linecap="round"/>`)],
    aufraeumen: ["Aufräumen", "weiter", svg(`<rect x="22" y="58" width="76" height="46" rx="6" fill="#d9a66e" ${st}/><path d="M22 70 h76" ${st}/><rect x="34" y="34" width="22" height="30" rx="3" fill="#7fa8ef" ${st} transform="rotate(-12 45 49)"/><circle cx="74" cy="48" r="13" fill="#f29a7f" ${st}/><path d="M61 48 h26 M74 35 v26" stroke="#fff" stroke-width="2.4"/><path d="M100 22 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#ffd45c" ${st} stroke-width="2"/>`)],
  };
  const GRUPPEN = [["sozial", "Sozialform"], ["laut", "Lautstärke"], ["weiter", "Weiteres"]];
  let el, hoerer;
  const E = () => einst("arbeitsform", { sozial: "einzel", laut: "fluestern", weiter: "", auftrag: "", leiste: true });

  function zeichne() {
    const e = E(), gew = GRUPPEN.map(([g]) => e[g]).filter(Boolean);
    el.innerHTML = `<div class="kw-arbeit">
      <div class="kw-a-buehne n${gew.length}">${gew.map(k => `<div class="kw-a-karte k-${SYM[k][1]}">${SYM[k][2]}<b>${SYM[k][0]}</b></div>`).join("") || `<div class="kw-a-leer">Arbeitsform wählen</div>`}</div>
      <div class="kw-a-auftrag" contenteditable="plaintext-only" spellcheck="false" data-leer="Auftrag …">${esc(e.auftrag)}</div>
      <div class="kw-a-mini" hidden></div>
      <div class="kw-a-leiste ${e.leiste ? "" : "zu"}">
        <button class="kw-a-klapp" data-tip="${e.leiste ? "Auswahl ausblenden" : "Auswahl zeigen"}">${ic(e.leiste ? "M6 9l6 6 6-6" : "M6 15l6-6 6 6")}</button>
        ${GRUPPEN.map(([g, n]) => `<div class="kw-a-gruppe"><span>${n}</span><div>${Object.entries(SYM).filter(([, s]) => s[1] === g).map(([k, s]) =>
          `<button data-k="${k}" data-g="${g}" class="${e[g] === k ? "an" : ""}">${s[2]}<small>${s[0]}</small></button>`).join("")}</div></div>`).join("")}
      </div></div>`;
    $(".kw-a-leiste", el).onclick = ev => {
      if (ev.target.closest(".kw-a-klapp")) { E().leiste = !E().leiste; speichern(); zeichne(); return; }
      const b = ev.target.closest("button[data-k]"); if (!b) return;
      E()[b.dataset.g] = E()[b.dataset.g] === b.dataset.k ? "" : b.dataset.k; speichern(); zeichne();
    };
    const a = $(".kw-a-auftrag", el);
    a.oninput = () => { E().auftrag = a.innerText.trim(); speichern(); };
    a.onkeydown = ev => { if (ev.key === "Escape") { ev.stopPropagation(); a.blur(); } };
    mini();
  }
  function mini() {
    const m = el && $(".kw-a-mini", el); if (!m) return;
    const an = T.laeuft || T.fertig;
    m.hidden = !an;
    if (an) m.innerHTML = `<a href="#/klasse/timer">${ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>')}<b>${T.fertig ? "0:00" : zeit(T.modus === "ab" ? T.rest : T.gelaufen)}</b></a>`;
  }

  KL.werkzeug("arbeit", {
    name: "Arbeitsform",
    zeige(seite) { el = seite; zeichne(); hoerer = () => mini(); T.hoerer.add(hoerer); },
    weg() { T.hoerer.delete(hoerer); el = null; },
  });
  KL.SYM_ARBEIT = SYM;
})();
