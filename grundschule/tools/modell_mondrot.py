"""Farbe und Helligkeit des Mondes im Erdschatten, für grundschule/modelle/mondfinsternis/.

Sonnenstrahlen streifen die Lufthülle in der Höhe h. Gerechnet wird, wie stark sie abgelenkt werden (Brechung),
wie viel von jeder Wellenlänge durchkommt (Streuung an Luftteilchen, Ozon, Dunst, Wolken) und wo sie auf Höhe des Mondes ankommen.
Danach wird über die ganze Sonnenscheibe summiert und in Bildschirmfarben umgerechnet (Sonnenlicht = weiß = 1).

  python3 tools/modell_mondrot.py            schreibt modelle/mondfinsternis/licht.js
Annahmen: Standardatmosphäre 1976; Brechzahl am Boden 1,000277 (Schneegans u. a. 2025); 300 DU Ozon um 22 km;
mäßiger Dunst; Wolken nehmen unterhalb von 12 km zunehmend Licht weg. Wolken, Dunst und Ozon schwanken in echt stark."""
import json, os, sys
import numpy as np

RE = 6371.0                                   # km
D = 59.2                                      # Abstand Erde-Mond am 31.12.2028 in Erdradien (aus modell_finsternis.py)
SONNE = 0.27740                               # Halbmesser der Sonnenscheibe, durch die Erde auf die Mondebene projiziert (1 - Kernschatten 0,7226)
LAM = np.arange(400, 701, 10.0)               # nm

def dichte(h):
    """Luftdichte relativ zum Boden, US-Standardatmosphäre 1976 (Stützstellen in km)"""
    H = [0, 2, 4, 6, 8, 10, 12, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 100, 130]
    R = [1.225, 1.0066, .81935, .66011, .52579, .41351, .31194, .19476, .08891, .04008, .01841, .008463, .003996, .001966, .001027, .0003097, 8.283e-5, 1.846e-5, 5.6e-7, 1e-9]
    return np.exp(np.interp(h, H, np.log(R))) / 1.225

def ozon(h):                                  # Teilchen je m³, Säule 300 DU = 8,07e22 je m²
    return 8.07e22 / (6.5e3 * np.sqrt(2 * np.pi)) * np.exp(-.5 * ((h - 22) / 6.5) ** 2)

RAY = 4.51e-31 * (550 / LAM) ** 4.08 * 2.547e25                                   # Streuung je m am Boden
O3 = np.interp(LAM, [400, 425, 450, 475, 500, 525, 550, 575, 600, 625, 650, 675, 700],
               np.array([.01, .05, .17, .43, 1.2, 2.1, 3.3, 4.7, 5.1, 3.9, 2.5, 1.45, .87]) * 1e-25)   # Chappuis-Banden, m²
DUNST = (550 / LAM) ** 1.3
def dunst(h): return .08 / 1.5e3 * np.exp(-h / 1.5) + .03 / 4e3 * np.exp(-h / 4) + .004 / 6e3 * np.exp(-.5 * ((h - 19) / 3) ** 2)   # je m, bei 550 nm

def strahl(h0):
    """Ablenkwinkel (rad) und Durchlässigkeit je Wellenlänge für einen Strahl, dessen tiefster Punkt in der Höhe h0 (km) liegt"""
    # gekrümmter Strahl: n·r·cos(Winkel) bleibt gleich (Bouguer); r = r0 + t² nimmt die Nullstelle am tiefsten Punkt heraus
    N0 = 2.77e-4; t = np.linspace(0, np.sqrt(135 - min(h0, 134)), 3001); t = (t[1:] + t[:-1]) / 2; dt = t[1] - t[0]; h = h0 + t * t; r = RE + h
    q = dichte(h); n = 1 + N0 * q; dn = N0 * (dichte(h) - dichte(h + .01)) / .01; a = (1 + N0 * dichte(h0)) * (RE + h0)
    w = np.sqrt((n * r - a) * (n * r + a)); ds = n * r / w * 2 * t * dt                       # Wegstück in km, eine Seite
    alpha = 2 * np.sum(dn * a / n / w * 2 * t * dt)
    säule = lambda f: 2 * np.sum(f * ds) * 1e3
    tau = säule(q) * RAY + säule(ozon(h)) * O3 + säule(dunst(h)) * DUNST
    wolken = np.clip(h0 / 12, 0, 1) ** 1.2                                      # freier Anteil des Erdrands
    return alpha, np.exp(-tau) * wolken, tau

HOEHEN = np.concatenate([np.arange(0, 30, .05), np.arange(30, 130, .25)])
A = [strahl(h) for h in HOEHEN]
ABL = np.array([a[0] for a in A]); DURCH = np.array([a[1] for a in A]); TAU = np.array([a[2] for a in A])
ZIEL = (1 + 2.77e-4 * dichte(HOEHEN)) * (1 + HOEHEN / RE) - D * ABL                                                  # Ankunft auf der Mondebene, Abstand von der Achse (Erdradien)

# ---- Farben ----
def cie(l):                                   # Wyman, Sloan, Shirley 2013
    g = lambda m, a, b: np.exp(-.5 * ((l - m) * np.where(l < m, a, b)) ** 2)
    return np.array([.362 * g(442, .0624, .0374) + 1.056 * g(599.8, .0264, .0323) - .065 * g(501.1, .0490, .0382),
                     .821 * g(568.8, .0213, .0247) + .286 * g(530.9, .0613, .0322), 1.217 * g(437, .0845, .0278) + .681 * g(459, .0385, .0725)])
PLANCK = lambda l, T=5772: 1 / l ** 5 / (np.exp(1.4388e7 / (l * T)) - 1)
CMF = cie(LAM) * PLANCK(LAM); CMF /= CMF[1].sum()
XYZ2RGB = np.array([[3.2406, -1.5372, -.4986], [-.9689, 1.8758, .0415], [.0557, -.2040, 1.0570]])
WEISS = XYZ2RGB @ CMF.sum(1)
farbe = lambda spek: np.maximum((spek @ CMF.T) @ XYZ2RGB.T / WEISS, 0)
hell = lambda spek: spek @ CMF[1]

# ---- Licht auf der Mondebene ----
def schatten(durch=DURCH, ziel=ZIEL):
    """Radialer Verlauf 0 bis 1,4 Erdradien: jeder Ring der Lufthülle verteilt seine Energie auf einen Ring der Mondebene, dann Summe über die Sonnenscheibe"""
    dx = .01; n = 401; m = n // 2; achse = (np.arange(n) - m) * dx; X, Y = np.meshgrid(achse, achse); rr = np.hypot(X, Y)
    kanten = np.arange(0, 2.9, dx); summe = np.zeros((len(kanten) - 1, len(LAM)))
    b = 1 + HOEHEN / RE; fein = np.linspace(0, len(b) - 1, 200000); i = np.arange(len(b))
    bf, zf = np.interp(fein, i, b), np.abs(np.interp(fein, i, ziel)); df = np.array([np.interp(fein, i, durch[:, k]) for k in range(len(LAM))]).T
    e = 2 * np.pi * bf * np.gradient(bf); k = np.digitize(zf, kanten) - 1; ok = k < len(summe)
    for j in range(len(LAM)): summe[:, j] = np.bincount(k[ok], (e * df[:, j])[ok], len(summe))
    mitte = (kanten[:-1] + kanten[1:]) / 2; dicht = summe / (2 * np.pi * mitte * dx)[:, None]
    dicht[mitte > ziel[-1]] = 1                                                   # weiter außen: Licht ohne Umweg
    # Sonnenscheibe mit Randverdunkelung (u = 0,6)
    R = SONNE; sy = np.linspace(-R, R, 111); SX, SY = np.meshgrid(sy, sy); q = np.hypot(SX, SY) / R; w = np.where(q < 1, 1 - .6 * (1 - np.sqrt(np.clip(1 - q * q, 0, 1))), 0); w /= w.sum()
    d = np.linspace(0, 1.4, 71); aus = np.zeros((len(d), len(LAM)))
    for a, x in enumerate(d):
        s = np.hypot(x + SX, SY)
        for j in range(len(LAM)): aus[a, j] = (np.interp(s, mitte, dicht[:, j]) * w).sum()
    return d, aus

if __name__ == "__main__":
    d, I = schatten(); rgb = farbe(I); L = hell(I)
    print("Ablenkung am Boden", round(np.degrees(ABL[0]) * 60, 1), "Bogenminuten (Mallama 2022: etwa 70)")
    print("in 50 km Höhe:", round(ABL[np.argmin(np.abs(HOEHEN - 50))] * D * RE, 1), "km Versatz am Mond (Mallama: etwa 8)")
    for h in (0, 2, 5, 8, 10, 12, 15, 20, 25, 30): k = np.argmin(np.abs(HOEHEN - h)); print(f"h={h:3} km Ziel {ZIEL[k]:+.2f}  450nm {np.exp(-TAU[k][5]):.1e} 550nm {np.exp(-TAU[k][15]):.1e} 650nm {np.exp(-TAU[k][25]):.1e}  Farbe", (farbe(DURCH[k]) / max(farbe(DURCH[k]).max(), 1e-12)).round(2))
    for x in range(0, 71, 5): print(f"Abstand {d[x]:.2f}  Helligkeit {L[x]:.1e} ({-2.5 * np.log10(L[x]):4.1f} mag)  Farbe", (rgb[x] / rgb[x].max()).round(2), "B/R", f"{rgb[x][2] / rgb[x][0]:.3f}")
    if "--nur" in sys.argv: sys.exit()
    k = [int(np.argmin(np.abs(HOEHEN - h))) for h in np.arange(0, 64, 1.0)]
    lg = lambda a: [round(float(v), 3) for v in np.log10(np.maximum(a, 1e-9)).ravel()]
    ziel = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../modelle/mondfinsternis/licht.js"); os.makedirs(os.path.dirname(ziel), exist_ok=True)
    wl = [10 * round(v / 10) for v in (450, 490, 530, 580, 620, 660)]
    with open(ziel, "w") as f:
        f.write("/* Gerechnet mit tools/modell_mondrot.py, nicht von Hand ändern. Logarithmen zur Basis 10, Sonnenlicht = 0. */\n")
        f.write("/* Licht auf der Mondebene: Rot, Grün, Blau (linear) je Abstand von der Schattenachse, 0 bis 1,4 Erdradien in 71 Schritten */\nexport const SCHATTEN = " + json.dumps(lg(rgb)) + ";\n")
        f.write("/* Strahlen nach Höhe ihres tiefsten Punkts, 0 bis 63 km: Ankunft auf der Mondebene (Erdradien), Durchlässigkeit Rot, Grün, Blau */\nexport const ZIEL = " + json.dumps([round(float(ZIEL[i]), 4) for i in k]) + ";\nexport const DURCH = " + json.dumps(lg(farbe(DURCH[k]))) + ";\n")
        f.write("/* Anteil, der ungestreut durchkommt, je Höhe für die Wellenlängen WELLEN (nm), ohne Wolken */\nexport const WELLEN = " + json.dumps(wl) + ";\nexport const KOMMT = " + json.dumps([[round(float(np.exp(-TAU[i][(w - 400) // 10])), 4) for w in wl] for i in k]) + ";\n")
