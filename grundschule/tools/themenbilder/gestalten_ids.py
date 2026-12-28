"""Kennungen der Bilder für „Unterricht gestalten“: Kategorien des Klassenlebens (daten/klassenleben.json),
Schlüssel der Didaktik mit Vorsatz did- (ZS_DIDAKTIK in js/app.js) und die drei Startseiten der Planung."""
KLASSENLEBEN = "begruessung tagesrituale einstieg ruhe bewegung spiele klassenfuehrung gruppen kooperativ abschluss jahreskreis vertretung".split()
DIDAKTIK = ["did-" + k for k in "aktivierung methoden kooperativ gespraech darstellungen lernstrategien sichern differenzierung inklusion diagnose daz sprache uebergaenge digital ki bilderbuch ausserschulisch bewegung spiele bne schulrecht elternarbeit begabung".split()]
IDS = KLASSENLEBEN + DIDAKTIK + ["planung", "jahr", "beobachtungen"]
