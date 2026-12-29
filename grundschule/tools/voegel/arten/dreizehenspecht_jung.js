/* braucht: dreizehenspecht buntspecht_jung */
/* Junger Dreizehenspecht (beide Geschlechter): kleiner, matter gelber Scheitel, das Schwarz bräunlich, das Weiß schmutzig, die Unterseite dichter dunkel gezeichnet */
{
  const A = ARTEN.dreizehenspecht, matt = Vogel.jung.matt;
  art("dreizehenspecht-jung", Vogel.jung(A, { name: "Dreizehenspecht, Jungvogel",
    schnabel: { ...A.schnabel, laenge: 2.25 }, auge: { ...A.auge, farbe: "#35241c", pupille: .5 },
    farbe: Vogel.dreizehenJung,
    schwinge(gr, i, n, seite) { const o = A.schwinge.call(this, gr, i, n, seite); return seite === "u" ? o : matt(o); },
  }));
}
