# Quellen „Erde und Mond“

Gerechnet mit `python3 grundschule/tools/modell_erde_mond.py <Ordner>` (braucht numpy, Pillow, tifffile, imagecodecs). Dateinamen im Ordner in Klammern. Abgerufen am 26.12.2026.

| Bild | Original | Nennung |
|---|---|---|
| Erde bei Tag (`erde.jpg`) | Blue Marble Next Generation, Juli 2004, mit Relief und Meeresboden: `assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-topography-bathymetry/july/world.topo.bathy.200407.3x21600x10800.jpg` | NASA Earth Observatory |
| Höhen (`hoehe.tif`), Meer (`tiefe.tif`) | `…/images/bmng/topography/gebco_08_rev_elev_21600x10800.tif`, `…/bathymetry/gebco_08_rev_bath_21600x10800.tif` | Jesse Allen, NASA Earth Observatory, Daten: GEBCO |
| Lichter bei Nacht (`nacht.jpg`) | Black Marble 2016: `…/images/imagerecords/144000/144897/BlackMarble_2016_3km_gray.jpg` | NASA Earth Observatory |
| Wolken (`wolken2k.jpg`) | Blue Marble 2002: `…/content-feature/bluemarble/images/cloud_combined_2048.jpg` | NASA Earth Observatory |
| feine Wolkenkanten (`wolken4k.png`) | `example/clouds/clouds.png` im npm-Paket `three-globe` (MIT). Mit der NASA-Karte verglichen: dieselben Wolken, feiner aufgelöst | |
| Mond (`mond-tag.tif`), Mondhöhen (`ldem_16.tif`) | CGI Moon Kit, svs.gsfc.nasa.gov/4720: `lroc_color_16bit_srgb_8k.tif`, `ldem_16.tif` | NASA's Scientific Visualization Studio |

NASA-Bilder sind für Bildungszwecke mit Quellenangabe frei nutzbar (nasa.gov/nasa-brand-center/images-and-media).

Gerendert wird mit three.js (`three-klein.js`, MIT). Sterne im Hintergrund sind zufällig verteilt, keine echten Sternbilder.

Das Gelände der Erde ist in der Beleuchtung neunfach überhöht, das des Mondes 1,5-fach, damit man es sieht.
