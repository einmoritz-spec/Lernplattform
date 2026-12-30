/* Tag, Dämmerung (Sonne knapp über dem Horizont) und Nacht je Jahreszeit. Alpen: eigener Kalender (SzGrund.bergJahr) */
const ZEIT = { winter: ["2027-01-20", "12:20", "16:40", "21:30"], fruehling: ["2027-05-10", "11:00", "20:45", "23:40"], sommer: ["2027-07-12", "11:00", "21:10", "23:59"], herbst: ["2027-10-12", "11:30", "18:20", "22:00"] };
const LICHT = ["tag", "abend", "nacht"], FORMAT = { breit: [1760, 900], pc: [1440, 900], tab: [820, 1180], hy: [430, 932] };
module.exports = { ZEIT, LICHT, FORMAT };
