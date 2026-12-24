/* Seitenrichtlinie: Skripte nur aus eigenen Dateien (blob: siehe ladeSkript in js/app.js; Google: Kalender-Anmeldung, js/gkal.js).
   Wird hier gesetzt statt fest in index.html, denn dort würde sie das Vorausladen der Skripte abschalten (Start doppelt so langsam). */
(()=>{const m=document.createElement("meta");m.httpEquiv="Content-Security-Policy";m.content="script-src 'self' app: blob: 'wasm-unsafe-eval' https://accounts.google.com/gsi/; object-src 'none'; base-uri 'self'";document.head.prepend(m)})();
/* Sofort beim Start, vor dem ersten Bild (im Kopf der Seite geladen) */
/* Desktop-Ansicht am Handy */
try{if(localStorage.getItem("gsp.desktop")==="1"&&!/^#\/arbeitsblatt/.test(location.hash))document.querySelector('meta[name="viewport"]').content="width=1280"}catch(e){}
/* Darstellung sofort setzen (kein helles Aufblitzen): dunkler Modus, Akzentfarbe */try{const d=document.documentElement,a=localStorage.getItem("gsp.akzent");if(localStorage.getItem("gsp.dunkel")==="1"){d.classList.add("gs-dunkel");document.querySelector('meta[name="theme-color"]').content="#1b1d20"}if(/^#[0-9a-f]{6}$/i.test(a||"")){d.dataset.akzent="frei";d.style.setProperty("--akzent-wahl",a)}}catch{}
