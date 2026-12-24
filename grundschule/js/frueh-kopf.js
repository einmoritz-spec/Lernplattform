/* Sofort beim Start, vor dem ersten Bild (im Kopf der Seite geladen) */
/* Desktop-Ansicht am Handy */
try{if(localStorage.getItem("gsp.desktop")==="1"&&!/^#\/arbeitsblatt/.test(location.hash))document.querySelector('meta[name="viewport"]').content="width=1280"}catch(e){}
/* Darstellung sofort setzen (kein helles Aufblitzen): dunkler Modus, Akzentfarbe */try{const d=document.documentElement,a=localStorage.getItem("gsp.akzent");if(localStorage.getItem("gsp.dunkel")==="1"){d.classList.add("gs-dunkel");document.querySelector('meta[name="theme-color"]').content="#1b1d20"}if(/^#[0-9a-f]{6}$/i.test(a||"")){d.dataset.akzent="frei";d.style.setProperty("--akzent-wahl",a)}}catch{}
