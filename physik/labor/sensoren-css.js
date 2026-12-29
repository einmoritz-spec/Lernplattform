export const CSS = `
.werkzeug-seite:has(.sn) .gross { margin-bottom: 14px; font-size: clamp(24px, 4vw, 34px); }
.sn { font-size: 15px; line-height: 1.45; }
.sn [hidden] { display: none !important; }
.sn canvas { display: block; width: 100%; touch-action: pan-y; }
.sn-reiter { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 3px; margin-bottom: 10px; padding: 3px; border-radius: 14px; background: var(--hell); }
.sn-reiter button { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 4px; border-radius: 11px; font-weight: 650; color: var(--grau); }
.sn-reiter button[aria-selected="true"] { background: var(--flaeche); color: var(--text); box-shadow: 0 1px 4px rgba(15, 23, 42, .16); }
.sn-haupt { display: flex; flex-direction: column; border: 1px solid var(--linie-stark); border-radius: 18px; overflow: clip; background: var(--flaeche); }
.sn-kopf { display: flex; align-items: center; gap: 8px; padding: 8px 8px 8px 14px; border-bottom: 1px solid var(--linie); }
.sn-kopf .knopf { min-height: 40px; height: 40px; padding: 0 14px; font-size: 14px; }
.sn-quelle { display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 13.5px; font-weight: 650; }
.sn-platz { flex: 1; }
.sn-punkt { flex: none; width: 9px; height: 9px; border-radius: 50%; border: 2px solid var(--grau); }
.sn-punkt.an { border-color: var(--z-gruen); background: var(--z-gruen); }
.sn-gross { display: grid; place-items: center; flex: none; width: 40px; height: 40px; padding: 0; border-radius: 11px; color: var(--grau); }
.sn-gross:hover { background: var(--hell); color: var(--text); }
.sn-meldung { margin: 0; padding: 10px 14px; background: color-mix(in srgb, var(--z-orange) 14%, var(--flaeche)); font-size: 14px; font-weight: 600; }
.sn-mitte { display: flex; justify-content: center; padding: 8px 8px 0; }
.sn-seg { display: inline-flex; flex-wrap: wrap; gap: 2px; padding: 3px; border-radius: 12px; background: var(--hell); }
.sn-seg button { display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-height: 40px; min-width: 44px; padding: 0 11px; border-radius: 9px; font-size: 13.5px; font-weight: 650; color: var(--grau); }
.sn-seg button[aria-checked="true"] { background: var(--flaeche); color: var(--text); box-shadow: 0 1px 3px rgba(15, 23, 42, .16); }
.sn-aktion { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: auto; padding: 10px 12px; border-top: 1px solid var(--linie); position: sticky; bottom: 0; z-index: 3; background: var(--flaeche); }
.sn-aktion .knopf { min-height: 44px; height: 44px; }
.sn-aktion .sn-breit { flex: 1 1 140px; max-width: 320px; justify-content: center; }
.sn-aktion .sn-seg { margin-left: auto; }
.sn-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.sn-chips button { min-height: 40px; padding: 0 14px; border: 1.5px solid var(--linie-stark); border-radius: 20px; background: var(--flaeche); font-size: 14px; font-weight: 600; }
.sn-chips button[aria-pressed="true"] { border-color: var(--text); background: var(--text); color: var(--flaeche); }
.sn-erkl { min-height: 22px; margin: 10px 2px 0; max-width: 760px; }
.sn-zwei { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr)); gap: 12px; margin-top: 14px; align-items: start; }
.sn-karte { margin-top: 14px; padding: 16px 18px; border-radius: 16px; background: var(--flaeche); box-shadow: var(--schatten); min-width: 0; }
.sn-zwei > .sn-karte { margin-top: 0; }
.sn-karte h3 { margin: 0 0 8px; font-size: 16.5px; }
.sn-klein { margin: 6px 0; font-size: 13.5px; color: var(--grau); }
.sn-zeile { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.sn-zeile h3 { margin: 0; }
.sn-reihe { display: flex; flex-wrap: wrap; align-items: end; gap: 10px 14px; margin: 10px 0; }
.sn-schalter { display: flex; align-items: center; gap: 9px; min-height: 40px; font-size: 14px; font-weight: 600; cursor: pointer; }
.sn-schalter input { width: 20px; height: 20px; margin: 0; accent-color: var(--fach); }
.sn-feld > span:first-child { display: block; margin-bottom: 4px; font-size: 13px; font-weight: 600; }
.sn-feld > span + span, .sn-freq > span { display: flex; align-items: center; gap: 6px; }
.sn-feld input, .sn-freq input { width: 96px; height: 44px; padding: 0 10px; border: 1.5px solid var(--linie-stark); border-radius: 11px; background: var(--flaeche); color: var(--text); font: 650 17px Inter, sans-serif; font-variant-numeric: tabular-nums; text-align: right; }
.sn-feld i, .sn-freq i { font-style: normal; font-size: 14px; color: var(--grau); }
.sn-gross-wert { margin: 6px 0 0; font-size: 18px; font-variant-numeric: tabular-nums; }
.sn-gross-wert b { font-size: 24px; }
.sn-gruen { color: var(--z-gruen); } .sn-blau { color: var(--z-blau); }
.sn-ergebnis p:first-child { margin-top: 0; }
.sn-karte details summary { padding: 10px 0; justify-content: flex-start; gap: 6px; font-size: 14px; }
.sn-aufgaben ul { margin: 0; padding: 0; list-style: none; }
.sn-aufgaben li { display: flex; gap: 10px; padding: 7px 0; }
.sn-aufgaben li > i { display: grid; place-items: center; flex: none; width: 22px; height: 22px; border: 2px solid var(--linie-stark); border-radius: 50%; }
.sn-aufgaben li.ok > i { border-color: var(--z-gruen); background: var(--z-gruen); color: var(--flaeche); }
.sn-aufgaben li > i .ic { width: 14px; height: 14px; }
.sn-aufgaben small { display: block; margin-top: 2px; font-size: 13.5px; color: var(--grau); }
.sn-privat { margin: 18px 2px 0; font-size: 13px; color: var(--grau); }
.sn-tasten { margin: 12px 2px 0; font-size: 13px; color: var(--grau); }
@media (hover: none) { .sn-tasten, .sn-klavier kbd { display: none; } }
.sn-werte { display: flex; flex-wrap: wrap; gap: 4px 26px; min-height: 52px; padding: 8px 14px; border-top: 1px solid var(--linie); font-variant-numeric: tabular-nums; }
.sn-werte span { font-size: 13px; color: var(--grau); } .sn-werte b { display: block; font-size: 17px; color: var(--text); } .sn-werte b.sn-gruen { color: var(--z-gruen); }
.sn-regler-zeile { display: flex; flex-wrap: wrap; gap: 4px 18px; padding: 4px 14px 8px; }
.sn-regler-zeile label { flex: 1 1 150px; font-size: 13.5px; font-weight: 600; }
.sn-regler-zeile label > span b { float: right; font-variant-numeric: tabular-nums; }
.sn input[type="range"] { display: block; width: 100%; height: 40px; margin: 0; accent-color: var(--fach); }

/* Ton */
.sn-ton-raster { display: grid; grid-template-columns: minmax(0, 1fr) 280px; }
.sn-schirme { grid-row: 1; grid-column: 1; min-width: 0; }
.sn-stimm { grid-row: 1; grid-column: 2; display: flex; flex-direction: column; justify-content: center; gap: 10px; padding: 18px; border-left: 1px solid var(--linie); text-align: center; font-variant-numeric: tabular-nums; }
.sn-note b { display: block; font-size: 84px; font-weight: 800; letter-spacing: -.04em; line-height: 1.05; }
.sn-stimm.gut .sn-note b, .sn-stimm.gut .sn-hz span { color: var(--z-gruen); }
.sn-stimm.leer .sn-note b { color: var(--linie-stark); }
.sn-hz b { display: block; font-size: 22px; } .sn-hz span { font-size: 14px; font-weight: 650; color: var(--grau); }
.sn-cent { position: relative; height: 46px; margin: 4px 6px; }
.sn-cent::before { content: ''; position: absolute; left: 0; right: 0; top: 4px; height: 22px; background: repeating-linear-gradient(90deg, var(--linie-stark) 0 1.5px, transparent 1.5px calc(10% - .15px)); border-right: 1.5px solid var(--linie-stark); }
.sn-cent-mitte { position: absolute; left: 45%; width: 10%; top: 4px; height: 22px; border-radius: 4px; background: color-mix(in srgb, var(--z-gruen) 30%, transparent); }
.sn-cent-zeiger { position: absolute; top: 0; width: 5px; height: 30px; margin-left: -2.5px; border-radius: 3px; background: var(--text); transition: left .12s linear; }
.sn-stimm.gut .sn-cent-zeiger { background: var(--z-gruen); }
.sn-stimm.leer .sn-cent-zeiger { opacity: 0; }
.sn-cent span { position: absolute; bottom: 0; font-size: 11px; color: var(--grau); transform: translateX(-50%); }
.sn-cent span:nth-of-type(1) { left: 0; transform: none; } .sn-cent span:nth-of-type(2) { left: 50%; } .sn-cent span:nth-of-type(3) { right: 0; transform: none; }
.sn-pegel { text-align: left; font-size: 13.5px; font-weight: 600; }
.sn-pegel b { float: right; }
.sn-pegel > div { height: 8px; margin: 6px 0 4px; border-radius: 4px; overflow: hidden; background: var(--hell); }
.sn-pegel > div i { display: block; height: 100%; background: var(--z-tuerkis); }
.sn-pegel > div i.sn-voll-aus { background: var(--z-orange); }
.sn-pegel small { display: block; font-size: 11.5px; font-weight: 500; color: var(--grau); }
.sn-schirm { position: relative; }
.sn canvas.sn-scope { height: clamp(190px, 28vh, 300px); cursor: crosshair; }
.sn canvas.sn-spek { height: clamp(130px, 17vh, 190px); border-top: 1px solid var(--linie); }
.sn-trig { position: absolute; left: 0; width: 40px; height: 40px; margin-top: -20px; padding: 0; touch-action: none; cursor: ns-resize; }
.sn-trig i { position: absolute; left: 3px; top: 11px; border: 9px solid transparent; border-left: 13px solid var(--z-orange); border-right: 0; }
.sn-leiste { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; padding: 4px 8px 8px; }
.sn-leiste .knopf { min-height: 44px; height: 44px; padding: 0 12px; font-size: 14px; }
.sn-leise-text { padding-left: 6px; font-size: 13px; color: var(--grau); }
.sn-laut { flex: 1 1 140px; max-width: 280px; margin-left: auto; font-size: 12.5px; font-weight: 600; color: var(--grau); }
.sn .sn-laut input { height: 40px; }
.sn-gen h3 { margin: 0; }
.sn-toene { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 16px; margin-top: 8px; }
.sn-tonfeld { min-width: 0; margin: 0; padding: 0; border: 0; }
.sn-tonfeld legend { padding: 0; margin-bottom: 6px; }
.sn-tonfeld legend button { display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 12px 0 10px; border: 1.5px solid transparent; border-radius: 10px; font-weight: 700; }
.sn-tonfeld legend button[aria-pressed="true"] { border-color: var(--linie-stark); background: var(--hell); }
.sn-tonfeld legend i { width: 10px; height: 10px; border-radius: 50%; background: var(--z-blau); }
.sn-tonfeld[data-t="b"] legend i { background: var(--z-tuerkis); }
.sn-tonfeld legend span { font-weight: 600; color: var(--grau); }
.sn-formen { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.sn-formen button { flex-direction: column; gap: 0; min-height: 48px; padding: 3px; font-size: 12px; }
.sn-formen svg { width: 28px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; }
.sn-freq { display: flex; align-items: center; justify-content: space-between; gap: 4px; margin-top: 8px; }
.sn-freq > button { flex: 1; min-width: 40px; max-width: 60px; height: 44px; padding: 0; border-radius: 11px; background: var(--hell); font-weight: 700; font-variant-numeric: tabular-nums; touch-action: manipulation; }
.sn-freq input { width: 84px; }
.sn-schwebung { margin: 10px 0 0; padding: 10px 14px; border-radius: 12px; background: var(--hell); }
.sn-schwebung button { min-height: 36px; padding: 0; font-weight: 700; color: var(--fach); text-decoration: underline; }
.sn-klavier-kopf { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin: 14px 0 8px; font-size: 14px; }
.sn-okt { display: flex; align-items: center; gap: 8px; font-variant-numeric: tabular-nums; }
.sn-okt .knopf { min-height: 40px; height: 40px; min-width: 40px; padding: 0; justify-content: center; }
.sn-okt b { min-width: 86px; text-align: center; }
.sn-klavier { position: relative; display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); height: 148px; max-width: 640px; user-select: none; -webkit-user-select: none; }
.sn-klavier button { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 2px; padding: 0 0 8px; font-size: 13px; font-weight: 650; touch-action: manipulation; }
.sn-klavier .sn-weiss { grid-row: 1; grid-column: calc(var(--i) + 1); border: 1px solid var(--linie-stark); border-radius: 0 0 9px 9px; background: #fff; color: #0f172a; }
.sn-klavier .sn-schwarz { position: absolute; z-index: 1; top: 0; left: calc(var(--i) * 12.5% - 4.4%); width: 8.8%; height: 60%; padding-bottom: 6px; border-radius: 0 0 7px 7px; background: #1e293b; color: #fff; font-size: 10px; }
.sn-klavier button.an { background: var(--z-blau); color: #fff; }
.sn-klavier kbd { font: 600 10px Inter, sans-serif; opacity: .55; }

/* Bewegung, Neigung, Stoppuhr */
.sn canvas.sn-bild { height: 110px; border-bottom: 1px solid var(--linie); }
.sn canvas.sn-kurven { height: clamp(290px, 48vh, 460px); touch-action: pan-y; cursor: col-resize; }
.sn canvas.sn-neig { height: clamp(280px, 52vh, 460px); }
.sn-kipp { display: flex; align-items: center; gap: 12px; } .sn-kipp input { flex: 1; }
.sn-stoffe .sn-chips { margin-top: 14px; }
.sn-tab-mess { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.sn-tab-mess th, .sn-tab-mess td { padding: 5px 8px 5px 0; border-bottom: 1px solid var(--linie); text-align: left; }
.sn-tab-mess th { font-size: 13px; color: var(--grau); }
.sn-uhr { padding: 14px 8px 4px; text-align: center; font-size: clamp(64px, 19vw, 148px); font-weight: 750; letter-spacing: -.04em; line-height: 1.1; font-variant-numeric: tabular-nums; }
.sn canvas.sn-hoer { height: 80px; touch-action: none; cursor: ns-resize; border-block: 1px solid var(--linie); }
.sn canvas.sn-knall { height: 120px; border-top: 1px solid var(--linie); cursor: crosshair; }
.sn-tasten-gross { display: flex; justify-content: center; align-items: center; gap: clamp(12px, 5vw, 36px); margin-top: auto; padding: 14px 8px; }
.sn-rund { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; width: 88px; height: 88px; padding: 0; border-radius: 50%; font-size: 13.5px; font-weight: 700; touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
.sn-rund.leise { background: var(--hell); }
.sn-rund.haupt { width: 112px; height: 112px; background: var(--fach); color: #fff; font-size: 15px; }
.sn-rund:active:enabled { transform: scale(.96); }
.sn-rund:disabled { opacity: .4; }
.sn-rund .ic { width: 24px; height: 24px; }
.sn-blind { justify-content: center; }
.sn-runden { max-height: 220px; overflow: auto; margin: 0; padding: 0 16px; list-style: none; font-variant-numeric: tabular-nums; }
.sn-runden li { display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; padding: 8px 0; border-top: 1px solid var(--linie); }
.sn-runden li span { color: var(--grau); } .sn-runden li span:last-child { text-align: right; }
.sn-runden li.schnell b { color: var(--z-gruen); } .sn-runden li.langsam b { color: var(--z-rot); }

/* Vollbild */
.sn-haupt.sn-voll { position: fixed; inset: 0; z-index: 1500; overflow: auto; border: 0; border-radius: 0; padding-bottom: env(safe-area-inset-bottom); }
.sn-voll > * { flex: none; } .sn-voll > .sn-aktion, .sn-voll > .sn-tasten-gross { margin-top: auto; }
.sn-voll canvas.sn-kurven { flex: 1 0 300px; } .sn-voll canvas.sn-neig { flex: 1 0 280px; }
.sn-voll canvas.sn-scope { height: 44vh; } .sn-voll canvas.sn-spek { height: 22vh; }
.sn-voll .sn-uhr { font-size: clamp(72px, 20vw, 260px); margin-block: auto; }

@media (max-width: 760px) {
  .sn-ton-raster { grid-template-columns: minmax(0, 1fr); }
  .sn-stimm { grid-row: 1; grid-column: 1; display: grid; grid-template-columns: 112px minmax(0, 1fr); gap: 0 12px; padding: 8px 12px; border-left: 0; border-bottom: 1px solid var(--linie); text-align: left; }
  .sn-schirme { grid-row: 2; }
  .sn-note { grid-row: 1 / 3; align-self: center; text-align: center; } .sn-note b { font-size: 50px; }
  .sn-hz { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; } .sn-hz b { font-size: 18px; }
  .sn-cent { height: 34px; margin: 0; } .sn-cent::before, .sn-cent-mitte { height: 14px; } .sn-cent-zeiger { height: 22px; }
  .sn-pegel { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; margin-top: 6px; } .sn-pegel > span { min-width: 98px; } .sn-pegel b { float: none; margin-left: 4px; } .sn-pegel > div { flex: 1; margin: 0; } .sn-pegel small { display: none; }
  .sn canvas.sn-scope { height: max(170px, 24vh); } .sn canvas.sn-spek { height: max(120px, 15vh); }
  .sn-leiste { justify-content: center; }
  .sn canvas.sn-kurven { height: max(290px, 40vh); }
  .sn canvas.sn-neig { height: max(280px, 44vh); }
}
@media (max-width: 500px) {
  .sn-reiter button { flex-direction: column; gap: 1px; min-height: 50px; font-size: 12px; }
  .sn-kopf { padding-left: 12px; } .sn-kopf .knopf { padding: 0 11px; }
  .sn-seg button { padding: 0 8px; min-width: 40px; }
  .sn-aktion .sn-seg { margin: 0 auto; }
  .sn-karte { padding: 14px; }
  .sn-klavier { margin-inline: -10px; }
  .sn-rund { width: 80px; height: 80px; } .sn-rund.haupt { width: 104px; height: 104px; }
  .sn-freq input { width: 74px; padding: 0 6px; } .sn-freq > span i { display: none; }
}
`;
