// Aussehen der Formelsammlung (Klassen mit fsm-), nur Farbvariablen
export const STIL = `
.fsm { --fsm-kopf: 60px; font-size: 15.5px; line-height: 1.45; }
.fsm [hidden] { display: none !important; }
.fsm-leiste { position: sticky; top: var(--fsm-kopf); z-index: 20; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin: 0 -8px 12px; padding: 8px; background: var(--hell); border-radius: 0 0 16px 16px; }
.fsm-leiste .stufen { flex-wrap: nowrap; max-width: 100%; overflow-x: auto; scrollbar-width: none; background: var(--linie); }
.fsm-tabs > * { white-space: nowrap; min-height: 40px; }
.fsm-suchzeile { flex: 1 1 280px; }
.fsm-suche { display: flex; align-items: center; gap: 10px; height: 46px; padding: 0 6px 0 14px; border-radius: 13px; background: var(--flaeche); border: 1.5px solid var(--linie-stark); color: var(--grau); }
.fsm-suche:focus-within { border-color: var(--fach); }
.fsm-suche .ic { flex: none; width: 19px; height: 19px; }
.fsm-suche input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; color: var(--text); font: 550 16px Inter, sans-serif; }
.fsm-suche input::-webkit-search-cancel-button { display: none; }
.fsm-leer { display: grid; place-items: center; width: 40px; height: 40px; padding: 0; color: var(--grau); }
.fsm-griech { display: flex; flex-basis: 100%; gap: 6px; overflow-x: auto; }
.fsm-griech button { flex: 1 0 40px; max-width: 56px; height: 40px; border-radius: 10px; background: var(--flaeche); color: var(--text); font: 600 18px Inter, serif; }
.fsm-filter { min-width: 0; margin: -6px 0 14px; }
.lpt-offen .fsm-leiste { position: static; }
.fsm-chips { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; }
.fsm-chips.frei { flex-wrap: wrap; overflow: visible; }
.fsm-chips button, .fsm-beispiele button, .fsm-sprung button { display: inline-flex; align-items: center; gap: 6px; flex: none; min-height: 40px; padding: 0 14px; border-radius: 11px; background: var(--flaeche); color: var(--text); font-weight: 600; font-size: 14px; white-space: nowrap; box-shadow: inset 0 0 0 1px var(--linie); }
.fsm-chips button[aria-pressed="true"] { background: var(--text); color: var(--flaeche); box-shadow: none; }
.fsm-chips .ic { width: 15px; height: 15px; }
.fsm-beispiele { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; margin-bottom: 12px; }
.fsm-oben { margin-bottom: 26px; }
.fsm-auftraege h2 { margin: 18px 0 6px; font-size: 16px; }
.fsm-auftraege ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(330px, 100%), 1fr)); gap: 4px 20px; margin: 0; padding: 0; list-style: none; font-size: 14.5px; }
.fsm-auftraege li { display: flex; gap: 10px; align-items: flex-start; padding: 5px 0; }
.fsm-haken { flex: none; display: grid; place-items: center; width: 20px; height: 20px; margin-top: 1px; border: 2px solid var(--linie-stark); border-radius: 6px; }
.fsm-auftraege li.ok .fsm-haken { border-color: var(--z-gruen); background: var(--z-gruen); color: var(--flaeche); }
.fsm-haken .ic { width: 15px; height: 15px; }
.fsm-auftraege li.ok > span:last-child { color: var(--grau); text-decoration: line-through; }
.fsm-sprung { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; margin-bottom: 4px; }
.fsm-sprung button::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--b); }
.fsm-gruppe h2 { display: flex; align-items: baseline; gap: 10px; margin: 26px 0 10px; font-size: 19px; }
.fsm-gruppe h2::before { content: ''; align-self: center; width: 10px; height: 10px; border-radius: 3px; background: var(--b); }
.fsm-gruppe h2 small { font-size: 13px; font-weight: 600; color: var(--grau); }
.fsm-raster { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr)); gap: 10px; grid-auto-flow: dense; align-items: stretch; }
.fsm-karte { min-width: 0; border-radius: 16px; background: var(--flaeche); box-shadow: var(--schatten); }
.fsm-karte.offen { grid-column: 1 / -1; box-shadow: 0 0 0 2px var(--fach), var(--schatten); }
.fsm-kopf { display: flex; flex-direction: column; justify-content: space-between; gap: 6px; width: 100%; height: 100%; padding: 13px 16px; text-align: left; border-radius: 16px; color: var(--text); }
.fsm-kopf:hover { background: var(--hell); }
.offen > .fsm-kopf { height: auto; flex-direction: row; flex-wrap: wrap; align-items: center; gap: 4px 22px; }
.fsm-titel { font-weight: 700; font-size: 15.5px; line-height: 1.3; }
.offen .fsm-titel { font-size: 19px; }
.fsm-titel .ea { margin-left: 8px; }
.fsm-tex { display: block; max-width: 100%; overflow-x: auto; overflow-y: hidden; padding: 3px 0; scrollbar-width: thin; font-size: 1.05em; }
.offen .fsm-tex { font-size: 1.3em; }
.fsm-meta { font-size: 12.5px; color: var(--grau); }
.offen .fsm-meta { flex-basis: 100%; }
.fsm-innen { padding: 4px 16px 14px; border-top: 1px solid var(--linie); }
.fsm-detail { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); grid-template-areas: "r w" "d w"; grid-template-rows: auto 1fr; gap: 6px 32px; padding-top: 10px; }
.fsm-rechner { grid-area: r; min-width: 0; } .fsm-weg { grid-area: w; min-width: 0; } .fsm-diagramm { grid-area: d; min-width: 0; }
.fsm-gesucht { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 8px; }
.fsm-gesucht > span { margin-right: 4px; font-size: 13px; font-weight: 700; color: var(--grau); }
.fsm-gesucht button, .fsm-xwahl button { min-width: 44px; min-height: 40px; padding: 0 11px; border-radius: 11px; background: var(--hell); color: var(--text); font-size: 15px; }
.fsm-gesucht button[aria-checked="true"] { background: color-mix(in srgb, var(--v) 16%, var(--flaeche)); box-shadow: inset 0 0 0 2px var(--v); }
.fsm-zeile { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 230px); align-items: center; gap: 4px 12px; padding: 7px 0; border-bottom: 1px solid var(--linie); }
.fsm-name { display: flex; align-items: center; gap: 10px; min-width: 0; line-height: 1.25; }
.fsm-name b { flex: none; min-width: 34px; font-weight: 600; color: color-mix(in srgb, var(--v) 75%, var(--text)); }
.fsm-name > span { font-size: 13.5px; color: var(--grau); overflow-wrap: anywhere; }
.fsm-eingabe { display: flex; gap: 6px; min-width: 0; }
.fsm-eingabe input, .fsm-eingabe output, .fsm-eingabe select, .fsm-umfeld input, .fsm-umfeld output, .fsm-umfeld select, .fsm-selbst input { height: 44px; border: 1.5px solid var(--linie-stark); border-radius: 11px; background: var(--flaeche); color: var(--text); font: 600 16px Inter, sans-serif; font-variant-numeric: tabular-nums; }
.fsm-eingabe input, .fsm-eingabe output { flex: 1; min-width: 0; width: 100%; padding: 0 11px; }
.fsm-eingabe input:focus, .fsm-umfeld input:focus, .fsm-selbst input:focus { border-color: var(--fach); outline: 0; }
.fsm-eingabe input.falsch { border-color: var(--z-rot); background: color-mix(in srgb, var(--z-rot) 9%, var(--flaeche)); }
.fsm-eingabe output { display: flex; align-items: center; overflow: hidden; white-space: nowrap; border-color: transparent; background: var(--hell); }
.fsm-zeile.ziel output { border-color: var(--v); background: color-mix(in srgb, var(--v) 11%, var(--flaeche)); font-weight: 800; }
.fsm-zeile.ziel output.leer { color: var(--grau); }
.fsm-eingabe select, .fsm-fix { flex: none; width: 96px; }
.fsm-eingabe select, .fsm-umfeld select, .fsm-stoff { padding: 0 6px; }
.fsm-fix { display: flex; align-items: center; padding-left: 4px; font-size: 14px; color: var(--grau); white-space: nowrap; }
.fsm-zeile > .fsm-stoff, .fsm-zeile > .fsm-orte { grid-column: 2; }
.fsm-stoff { width: 100%; min-width: 0; height: 40px; border: 0; border-radius: 10px; background: var(--hell); color: var(--grau); font: 600 13.5px Inter, sans-serif; }
.fsm-orte { display: flex; flex-wrap: wrap; gap: 4px; }
.fsm-orte button { min-height: 40px; padding: 0 9px; border-radius: 9px; background: var(--hell); color: var(--grau); font-size: 13px; font-weight: 600; }
.fsm-hinweis { margin: 8px 0 0; font-size: 13.5px; color: var(--grau); }
.fsm-knoepfe, .fsm-aktion { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.fsm-knoepfe .knopf, .fsm-aktion .knopf { min-height: 42px; }
.fsm .knopf[aria-pressed="true"] { background: color-mix(in srgb, var(--fach) 14%, var(--flaeche)); color: var(--fach); }
.fsm-aktion { justify-content: flex-end; border-top: 1px solid var(--linie); margin-top: 14px; padding-top: 8px; }
.fsm-schritte { margin: 0; padding: 0; list-style: none; counter-reset: s; }
.fsm-schritte li { position: relative; padding: 0 0 12px 34px; counter-increment: s; }
.fsm-schritte li::before { content: counter(s); position: absolute; left: 0; top: 0; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: var(--hell); color: var(--grau); font-size: 12px; font-weight: 700; }
.fsm-schritte li:not(:last-child)::after { content: ''; position: absolute; left: 10px; top: 26px; bottom: 4px; width: 2px; background: var(--linie); }
.fsm-schritte h4 { margin: 1px 0 3px; font-size: 13px; font-weight: 700; color: var(--grau); }
.fsm-schritte li.erg::before { background: var(--fach); color: var(--flaeche); }
.fsm-mathe { max-width: 100%; overflow-x: auto; overflow-y: hidden; padding: 3px 0; scrollbar-width: thin; font-size: 1.04em; }
.fsm-ergebnis { display: inline-block; max-width: 100%; padding: 9px 14px; border-radius: 12px; background: color-mix(in srgb, var(--fach) 12%, var(--flaeche)); font-size: 1.15em; font-weight: 700; }
.fsm-grau { font-size: 13.5px; color: var(--grau); }
.fsm-ziffern { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; margin-left: 34px; }
.fsm-ziffern span { margin-right: 6px; font-size: 13px; font-weight: 700; color: var(--grau); }
.fsm-ziffern button { min-width: 40px; min-height: 40px; border-radius: 9px; font-size: 14px; font-weight: 600; color: var(--grau); }
.fsm-ziffern button[aria-pressed="true"] { background: var(--hell); color: var(--text); }
.fsm-weg > p { margin: 4px 0 0 34px; }
.fsm-weg > .fsm-fehler { display: flex; gap: 10px; margin: 4px 0; padding: 12px 14px; border-radius: 12px; background: color-mix(in srgb, var(--z-orange) 13%, var(--flaeche)); font-weight: 600; }
.fsm-fehler .ic { flex: none; width: 20px; height: 20px; color: var(--z-orange); }
.fsm-selbst { margin-left: 34px; } .fsm-selbst label { display: block; font-weight: 700; font-size: 14px; }
.fsm-selbst label span { display: flex; align-items: center; gap: 8px; margin: 4px 0 8px; } .fsm-selbst input { width: min(220px, 100%); padding: 0 12px; }
.fsm-selbst div { display: flex; flex-wrap: wrap; gap: 8px; } .fsm-rueck { margin: 8px 0 0; min-height: 22px; font-weight: 600; }
.fsm-dkopf { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin: 16px 0 4px; }
.fsm-dkopf h4 { margin: 0; font-size: 13px; color: var(--grau); }
.fsm-xwahl { display: flex; flex-wrap: wrap; gap: 4px; }
.fsm-xwahl button[aria-pressed="true"] { background: var(--flaeche); box-shadow: inset 0 0 0 2px var(--fach); }
.fsm-diagramm svg { display: block; max-width: 100%; height: auto; touch-action: pan-y; cursor: ew-resize; user-select: none; }
.fsm-diagramm text { fill: var(--grau); font: 550 12px Inter, sans-serif; }
.fsm-diagramm .fsm-achsname { fill: var(--text); font-weight: 700; }
.fsm-gitter { stroke: var(--linie); stroke-width: 1; }
.fsm-achse { stroke: var(--linie-stark); stroke-width: 1.5; }
.fsm-lot { fill: none; stroke: var(--grau); stroke-width: 1; stroke-dasharray: 3 4; }
.fsm-satz { margin: 4px 0 0; font-size: 14.5px; }
.fsm-info-tex { overflow-x: auto; margin: 8px 0; }
.fsm-anzahl { margin: 0 0 8px; font-size: 13.5px; color: var(--grau); }
.fsm-nichts { padding: 20px 0; color: var(--grau); }
.fsm-um { max-width: 760px; } .fsm-um.breit { max-width: none; }
.fsm-um h2 { margin: 22px 0 6px; font-size: 19px; } .fsm-um h2:first-child { margin-top: 0; }
.fsm-umfeld { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 10px; margin-top: 16px; padding: 16px; border-radius: 16px; background: var(--flaeche); box-shadow: var(--schatten); }
.fsm-umfeld > div { display: grid; gap: 8px; min-width: 0; }
.fsm-umfeld input, .fsm-umfeld output { width: 100%; min-width: 0; height: 58px; padding: 0 14px; font-size: 24px; }
.fsm-umfeld output { display: flex; align-items: center; overflow-x: auto; white-space: nowrap; border-color: transparent; background: color-mix(in srgb, var(--fach) 11%, var(--flaeche)); font-weight: 800; }
.fsm-umfeld select { width: 100%; min-width: 0; }
.fsm-tausch { width: 48px; height: 48px; border-radius: 50%; background: var(--hell); color: var(--text); font-size: 22px; }
.fsm-umweg { min-height: 24px; margin: 10px 2px; font-weight: 600; }
.fsm-umtab, .fsm-tabellen table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.fsm-umtab th { width: 130px; padding: 0; text-align: left; border-bottom: 1px solid var(--linie); }
.fsm-umtab th button { min-height: 40px; width: 100%; text-align: left; color: var(--text); font-weight: 700; }
.fsm-umtab td { padding: 6px 0; border-bottom: 1px solid var(--linie); overflow-wrap: anywhere; }
.fsm-umtab tr.an td { font-weight: 800; color: var(--fach); }
.fsm-basis { align-self: center; }
.fsm-umfeld.vor > select { width: 80px; }
.fsm-leiter { display: grid; gap: 4px; }
.fsm-leiter button { display: grid; grid-template-columns: 34px 78px 56px minmax(0, 1fr); align-items: center; gap: 8px; min-height: 44px; padding: 4px 12px; border-radius: 11px; background: var(--flaeche); color: var(--text); text-align: left; }
.fsm-leiter em { font-style: normal; } .fsm-leiter small { font-size: 13px; color: var(--grau); line-height: 1.3; }
.fsm-leiter b { font-size: 17px; } .fsm-leiter .von { box-shadow: inset 0 0 0 2px var(--linie-stark); } .fsm-leiter .an { box-shadow: inset 0 0 0 2px var(--fach); background: color-mix(in srgb, var(--fach) 9%, var(--flaeche)); }
.fsm-konst { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr)); gap: 0 28px; margin: 0; padding: 0; list-style: none; }
.fsm-konst li { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--linie); min-width: 0; }
.fsm-konst li > div { min-width: 0; } .fsm-konst small { font-size: 12.5px; color: var(--grau); }
.fsm-konst .knopf { flex: none; min-height: 40px; }
.fsm-tabellen { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(330px, 100%), 1fr)); gap: 8px 32px; align-items: start; }
.fsm-tabellen h2 { margin: 14px 0 4px !important; font-size: 17px !important; }
.fsm-tabellen th { text-align: left; font-size: 13px; color: var(--grau); }
.fsm-tabellen td, .fsm-tabellen th { padding: 2px 6px 2px 0; border-bottom: 1px solid var(--linie); }
.fsm-tabellen td:last-child { text-align: right; padding-right: 0; }
.fsm-tabellen td .knopf { min-height: 40px; }
.fsm-tabellen a { font-size: 13px; color: var(--grau); text-decoration: underline; }
@media (min-width: 900px) { .fsm-sprung { flex-wrap: wrap; } }
@media (max-width: 800px) {
  .fsm-detail { grid-template-columns: minmax(0, 1fr); grid-template-areas: "r" "w" "d"; grid-template-rows: none; gap: 14px; }
}
@media (max-width: 640px) {
  .fsm-leiste { margin: 0 -10px 12px; padding: 6px 10px; gap: 6px; }
  .fsm-leiste .stufen { display: flex; width: 100%; }
  .fsm-tabs > * { flex: 1 0 auto; padding: 0 3px; font-size: 12px; }
  .fsm-suchzeile { flex-basis: 100%; }
  .fsm-raster { gap: 8px; }
  .fsm-innen { padding: 4px 12px 12px; }
  .fsm-zeile { grid-template-columns: minmax(0, 1fr); }
  .fsm-zeile > .fsm-stoff, .fsm-zeile > .fsm-orte { grid-column: 1; }
  .fsm-eingabe select, .fsm-fix { width: 110px; }
  .fsm-umfeld { grid-template-columns: minmax(0, 1fr); justify-items: center; }
  .fsm-umfeld > div { width: 100%; }
  .fsm-tausch { transform: rotate(90deg); }
  .fsm-leiter button { grid-template-columns: 26px 62px 44px minmax(0, 1fr); gap: 6px; padding: 4px 8px; }
  .fsm-ziffern, .fsm-selbst, .fsm-weg > p { margin-left: 0; }
}
`;
