from kit import *

@bild("great-britain", "lila")
def _():
    kr = "M22 88L16 46L38 62L60 34L82 62L104 46L98 88Z"
    juw = "".join(K(x, y, 5, "gelb") + K(x - 1.500, y - 1.500, 1.500, "#fff", 'opacity=".8"') for x, y in ((16, 44), (104, 44)))
    return hof(60, 60, 46, .22) + boden(60, 101, 46, 6, .5) + P("M30 74C28 50 44 42 60 40C76 42 92 50 90 74Z", "rot~") + S(P(kr, "gelb"), 200) + in_(P(kr, "#000"), P("M60 34L82 62L104 46V90H72C76 74 72 56 60 34Z", "gelb-", 'opacity=".45"')) + juw + R(56.800, 14, 6.400, 20, "gelb", 1) + R(50, 20.500, 20, 6.400, "gelb", 1) + K(60, 23.700, 2.600, "rot.") + K(60, 37, 5.500, "gelb") + P("M20 84H100V94C100 97 98 98 95 98H25C22 98 20 97 20 94Z", "creme") + in_(P("M20 84H100V94C100 97 98 98 95 98H25C22 98 20 97 20 94Z", "#000"), "".join(E(x, 91 + (i % 2) * 2, 1.200, 2.400, "navy-") for i, x in enumerate(range(26, 98, 8)))) \
        + P("M60 62L67 71L60 80L53 71Z", "blau") + P("M60 62L67 71L60 71Z", "eis+", 'opacity=".5"') + K(36, 74, 4, "rot") + K(84, 74, 4, "rot")

@bild("american-way-of-life", "eis")
def _():
    fl = "M26 22C42 14 56 28 74 22C88 17 98 18 106 22V74C98 70 88 69 74 74C56 80 42 66 26 74Z"
    def wel(y, h): return f"M26 {z(22+y)}C42 {z(14+y)} 56 {z(28+y)} 74 {z(22+y)}C88 {z(17+y)} 98 {z(18+y)} 106 {z(22+y)}V{z(22+y+h)}C98 {z(18+y+h)} 88 {z(17+y+h)} 74 {z(22+y+h)}C56 {z(28+y+h)} 42 {z(14+y+h)} 26 {z(22+y+h)}Z"
    st = "".join(P(wel(i * 4, 4), "rot." if i % 2 == 0 else "weiss+") for i in range(13))
    kanton = "M26 22C36 17 48 20 60 23.500V51.500C48 48 36 45 26 50Z"
    sterne = "".join(K(z0, 25.300 + r * 2.550 + 1.600 * sin((z0 - 34) / 7.500), .72, "#fff") for r in range(9) for c in range(6 - r % 2) for z0 in [29.300 + c * 5.400 + (r % 2) * 2.700])   # 50 Sterne
    return hof(60, 56, 46, .4) + boden(30, 106, 22, 4, .4) + in_(P(fl, "#000"), st + P(kanton, "navy") + P("M40 10C50 30 46 60 38 90H52C62 60 60 40 54 10ZM88 10C96 30 94 60 86 90H110V10Z", "#0F1B33", 'opacity=".12"') + P("M62 10C72 30 68 60 62 90H74C82 60 82 30 74 10Z", "#fff", 'opacity=".14"')) + sterne + S(R(21, 14, 5, 92, "stahl", 2), 23.500, .25) + K(23.500, 12, 4.500, "gelb") + K(22, 10.500, 1.300, "#fff", 'opacity=".8"')

@bild("textanalyse", "gruen")
def _():
    return hof(60, 58, 46, .22) + boden(60, 98, 52, 7, .5) + P("M10 36L60 42L110 36V92L60 98L10 92Z", "navy") + P("M60 42C48 30 28 28 14 32V88C28 84 48 86 60 96Z", "creme") + P("M60 42C72 30 92 28 106 32V88C92 84 72 86 60 96Z", "creme~") + P("M60 42C56 38 52 36 48 34.500V88C53 90 57 92.500 60 96Z", "#0F1B33", 'opacity=".09"') + L("M21 51C31 48.500 42 50 52 55", "gelb.", 7, 'opacity=".85"') + "".join(L(f"M21 {y}C31 {y-2.500} 42 {y-1} 52 {y+4}", "stahl.", 1.900) for y in (42, 51, 60, 69)) + L("M21 78C28 76.500 33 77 38 78", "stahl.", 1.900) \
        + L("M68 64C78 59 89 57.500 99 60", "rosa.", 7, 'opacity=".95"') + "".join(L(f"M68 {y+4}C78 {y-1} 89 {y-2.500} 99 {y}", "stahl.", 1.900) for y in (42, 51, 60, 69)) + T(P("M0 0L-4 -9H4Z", "creme.") + P("M0 0L-1.500 -3.500H1.500Z", "navy-") + S(R(-4, -44, 8, 35, "rot"), .5, .2) + R(-4, -48, 8, 5, "grau") + R(-4, -54, 8, 7, "rosa", 2), 82, 80, 34)

@bild("human-experience", "nacht")
def _():
    k = "M38 107C39 95 34 87 28 77C17 58 21 34 41 24C62 14 87 21 92 41C93 47 92 51 94 55L102 67C103.500 69.500 102 71.500 99 72L96 72.500C95.500 74 98 75.500 97.500 77.500C97 79 95.500 79.500 95 80C96.500 81 97 83 95.500 85C94 87 95 89 93.500 92C91 97 84 96.500 77 94.500L75 107Z"
    return hof(58, 58, 48, .07) + in_(P(k, "#000"), R(0, 0, 120, 120, verlauf("#F9AE6B", "#E2513F", 90)) + K(62, 58, 15, "gelb+") + K(62, 58, 23, "gelb+", 'opacity=".28"') + P("M10 72L34 50L48 64L66 50L86 70L110 60V120H10Z", "lila") + P("M34 50L48 64L40 66L34 60L26 64L22 61ZM66 50L77 61L70 63L64 58L57 62L54 59.500Z", "rosa+", 'opacity=".75"') + P("M10 84C40 70 70 78 110 76V120H10Z", "petrol") + P("M54 120C58 106 72 100 60 92C54 88 60 84 66 80C62 86 70 88 74 94C80 104 68 110 70 120Z", "eis+", 'opacity=".85"') + "".join(P(f"M{x} {y}L{x+4} {y+11}H{x-4}Z", "petrol-") for x, y in ((38, 82), (45, 85), (82, 80)))) + "".join(K(x, y, r, "gelb+") for x, y, r in ((18, 24, 1.500), (104, 22, 1.800), (110, 48, 1.200), (12, 58, 1.200), (90, 12, 1.200), (30, 12, 1.200)))

@bild("medien-manipulation", "rot")
def _():
    fa = "M42 27L36 56M60 29V50M78 27L84 56"
    return hof(60, 70, 40, .16) + L(fa, "creme+", 1.500) + T(S(R(-30, -4, 60, 8, "holz", 3), 200) + R(-4, -13, 8, 26, "holz~", 3), 60, 23, 0) + boden(60, 105, 38, 5, .45) \
        + S(R(20, 50, 80, 50, "navy", 6), 200) + R(25, 55, 70, 40, "eis", 3) + in_(R(25, 55, 70, 40, "#000", 3), P("M25 55H70L40 95H25Z", "#fff", 'opacity=".3"')) + P("M36 75C46 61 74 61 84 75C74 89 46 89 36 75Z", "weiss+") + K(60, 75, 10.500, "petrol") + K(60, 75, 5, "navy-") + K(56.500, 71.500, 2.200, "#fff") + L("M36 75C46 61 74 61 84 75", "navy.", 2.600) + P("M50 100H70L74 106H46Z", "navy-") + K(36, 52, 2, "gelb.") + K(60, 51.500, 2, "gelb.") + K(84, 52, 2, "gelb.")

@bild("politik-vertieft", "blau")
def _():
    s = "".join(R(x, 66, 4, 24, "creme") + R(x + 2.500, 66, 1.500, 24, "sand-", 0, 'opacity=".7"') for x in (44.500, 53.300, 62.700, 71.500))
    fl = "".join(R(x, 72, 4, 9, "stahl.", 1) for x in (16, 24, 32, 84, 92, 100))
    return hof(60, 54, 46, .28) + P("M0 98C30 92 90 92 120 98V120H0Z", "gruen") + R(10, 66, 100, 26, "weiss") + R(8, 63, 104, 4, "grau") + fl + R(40, 62, 40, 30, "grau~") + s + P("M38 64L60 54L82 64Z", "weiss") + P("M46 62L60 56L74 62Z", "grau") + R(38, 63, 44, 3.500, "creme") + R(44, 46, 32, 10, "weiss") + "".join(R(x, 47.500, 2.600, 8, "stahl+") for x in (47, 52, 57, 62, 67, 72)) + R(42, 43.500, 36, 3.500, "grau") + S(P("M44 44C44 28 52 21 60 21S76 28 76 44Z", "weiss"), 66, .13) + L("M52 43C52 33 55 26 58 22M68 43C68 33 65 26 62 22M60 43V22", "grau.", 1.100) + R(56, 14.500, 8, 7, "weiss~", 1) + P("M57 15C57 11 63 11 63 15Z", "grau") + L("M60 11V7", "gelb.", 1.800) + R(8, 90, 104, 4, "grau") + P("M44 94H76L82 102H38Z", "weiss") + L("M42.500 96.700H77.500M40.500 99.400H79.500", "grau.", 1)

@bild("world-of-work", "salbei")
def _():
    return L("M40 0L57 36M80 0L63 36", "rot-", 6) + L("M40 0L57 36", "rot.", 6) + R(34, 42, 58, 68, "#0F1B33", 7, 'opacity=".16"') + S(R(30, 39, 60, 68, "weiss", 7), 200) + P("M30 58V46C30 42 33 39 37 39H83C87 39 90 42 90 46V58Z", "navy") + R(52, 43, 16, 4, "navy-", 2) + R(56.500, 32, 7, 13, "stahl", 2.500) + K(60, 35, 1.800, "eis+") \
        + K(60, 69, 16.500, "weiss+") + in_(K(60, 69, 15, "#000"), R(40, 50, 40, 40, "gelb+") + P("M44 90C44 78 52 76 60 76S76 78 76 90Z", "petrol") + R(56, 70, 8, 9, "haut2-", 3) + E(60, 65, 7.500, 8.800, "haut2") + P("M51 66C48 52 56 51 61 51.500C70 51.500 72 58 69 66C68 61 66 59 62 58C58 61 54 61 51 66Z", "schwarz") + K(65, 53, 4, "schwarz.")) + R(43, 90, 34, 4, "navy.", 2) + R(49, 97.500, 22, 3, "stahl+", 1.500)

@bild("diversity-equality", "navy")
def _():
    def p(hz, kl, hinten, haar, mund="M-4 9.500C-2 12.500 2 12.500 4 9.500"):
        return hinten + P("M-19 40C-19 24 -11 21 0 21S19 24 19 40Z", kl) + R(-4.500, 11, 9, 13, hz + "-", 4) + E(0, 3, 10, 12, hz) + haar + K(-3.800, 3, 1.300, "navy-") + K(3.800, 3, 1.300, "navy-") + L(mund, "navy-", 1.500)
    def feld(x, y, g, s): r = R(x, y, 42, 42, "#000", 9); return R(x + 1.500, y + 2.500, 42, 42, "#0F1B33", 9, 'opacity=".3"') + in_(r, R(x, y, 42, 42, g) + T(s, x + 21, y + 17))
    afro = "".join(K(a, b, c, "schwarz.") for a, b, c in ((-11, 0, 6), (-10, -7, 7), (0, -9, 8), (10, -7, 7), (11, 0, 6)))
    kurz = P("M-10 2C-13 -12 -5 -14 1 -13C10 -14 13 -8 10 2C9 -4 6 -6 2 -7C-3 -3 -8 -3 -10 2Z", "orange~")
    tuch = P("M-13 6C-14 -11 -7 -14 0 -14S14 -11 13 6C14 15 12 22 0 26C-12 22 -14 15 -13 6ZM0 -7.500C-7 -7.500 -8.500 -2 -8.500 3.500C-8.500 10 -5 15 0 15S8.500 10 8.500 3.500C8.500 -2 7 -7.500 0 -7.500Z", "petrol", 'fill-rule="evenodd"')
    alt = P("M-10.500 3C-13 -11 -5 -13 0 -13S13 -11 10.500 3C9 -5 -9 -5 -10.500 3Z", "weiss~") + "".join(K(a, 3, 3.500, "none", f'stroke="{F["navy"][2]}" stroke-width="1.200"') for a in (-4, 4)) + L("M-.500 3H.500", "navy-", 1.200)
    return feld(15, 15, "rosa", p("haut3", "gelb", afro, P("M-9.500 0C-9 -8 9 -8 9.500 0C6 -5 -6 -5 -9.500 0Z", "schwarz."))) + feld(63, 15, "gelb", p("haut1", "blau", "", kurz)) + feld(15, 63, "eis", p("haut2", "rot", "", tuch)) + feld(63, 63, "salbei", p("haut2", "lila", "", alt))

@bild("challenges-of-our-time", "nacht")
def _():
    glas = "M36 22H84C84 42 70 50 66 60C70 70 84 78 84 98H36C36 78 50 70 54 60C50 50 36 42 36 22Z"
    erde = K(60, 38, 13, "blau") + in_(K(60, 38, 13, "#000"), P("M46 34C52 28 58 30 58 34C56 40 50 38 50 44C46 42 44 38 46 34ZM62 30C68 26 76 32 74 40C70 42 70 48 65 48C64 44 60 42 60 38C60 34 60 32 62 30Z", "salbei") + P("M66 22C76 36 68 50 54 54L80 56V24Z", "#0F1B33", 'opacity=".25"'))
    return hof(60, 60, 48, .08) + boden(60, 108, 36, 5, .9) + P(glas, "eis", 'opacity=".28"') + in_(P(glas, "#000"), P("M30 100V94C44 92 52 80 60 80S76 92 90 94V100Z", "gelb") + R(59.200, 54, 1.700, 30, "gelb+") + P("M40 34H80C78 44 68 50 64 58H56C52 50 42 44 40 34Z", "gelb", 'opacity=".28"')) + erde + glanz("M42 28C43 36 48 42 52 47M42 92C43 84 47 78 52 73", 2.200, .5) + S(R(30, 13, 60, 9, "holz", 3), 74, .2) + S(R(30, 98, 60, 9, "holz", 3), 74, .2) + R(33, 22, 3.500, 76, "holz~") + R(83.500, 22, 3.500, 76, "holz-")

@bild("globalisierung-wirtschaft", "eis")
def _():
    cs = ["rot", "gelb", "petrol", "orange", "blau", "gruen", "lila", "rot", "salbei", "petrol", "gelb", "rot"]
    co = "".join(R(x, y, 13.500, 9, cs[i], .8) + "".join(R(x + 2.500 + 3 * j, y + 1.800, 1, 5.400, "#0F1B33", 0, 'opacity=".2"') for j in range(4)) for i, (x, y) in enumerate([(38 + 14 * c, 61) for c in range(5)] + [(38 + 14 * c, 51.500) for c in range(4)] + [(52 + 14 * c, 42) for c in range(2)]))
    rumpf = "M10 71H112C110 82 106 90 100 96H20C15 90 11 82 10 71Z"
    return K(86, 30, 11, "gelb+") + hof(56, 50, 44, .35) + co + S(R(16, 42, 18, 30, "weiss", 1.500), 27, .12) + R(14, 38, 22, 5, "navy", 1) + "".join(R(x, y, 4, 3.500, "blau~", .6) for x in (18.500, 25.500) for y in (47, 54, 61)) + R(20, 28, 8, 10, "rot") + R(20, 31, 8, 2.500, "creme.") + S(P(rumpf, "navy"), 200) + in_(P(rumpf, "#000"), R(0, 71, 120, 4, "navy+") + R(0, 88, 120, 10, "rot~")) + P("M0 93C10 89 20 89 30 93S50 97 60 93S80 89 90 93S110 97 120 93V120H0Z", "blau") + P("M0 103C10 99 20 99 30 103S50 107 60 103S80 99 90 103S110 107 120 103V120H0Z", "blau~")

@bild("wissenschaft-ethik", "petrol")
def _():
    n = 13; a = []; b = []
    for i in range(n * 2 + 1): y = 8 + i * 104 / (2 * n); w = i / (2 * n) * 2 * pi * 1.25 + .5; a.append((60 + 23 * sin(w), y, cos(w))); b.append((60 - 23 * sin(w), y, -cos(w)))
    st = lambda p, vorn: "".join(L(f"M{p[i][0]:.1f} {p[i][1]:.1f}L{p[i+1][0]:.1f} {p[i+1][1]:.1f}", c, 7) for i in range(len(p) - 1) if (p[i][2] >= 0) == vorn for c in [("rot." if vorn else "rot-") if p is a else ("gelb." if vorn else "gelb-")])
    sp = "".join(L(f"M{a[i][0]:.1f} {a[i][1]:.1f}H{60:.0f}", ["blau+", "salbei+", "rosa."][i // 2 % 3], 3.600) + L(f"M60 {a[i][1]:.1f}H{b[i][0]:.1f}", ["creme.", "orange+", "eis."][i // 2 % 3], 3.600) for i in range(1, len(a) - 1, 2) if abs(a[i][0] - 60) > 6)
    gl = "".join(L(f"M{p[i][0]-1.8:.1f} {p[i][1]-.6:.1f}L{p[i+1][0]-1.8:.1f} {p[i+1][1]-.6:.1f}", "#fff", 1.500, 'opacity=".35"') for p in (a, b) for i in range(len(p) - 1) if p[i][2] > .3)
    return hof(60, 60, 46, .14) + T(st(a, False) + st(b, False) + sp + st(a, True) + st(b, True) + gl, 60, 60, 24, .9).replace("translate(60 60) rotate(24) scale(0.9 0.9)", "translate(60 60) rotate(24) scale(.92) translate(-60 -60)")

@bild("stadt-land", "salbei")
def _():
    def haus(x, y, b, c, fc="gelb+"): return S(R(x, y, b, 104 - y, c), x + b * .66, .16) + "".join(R(x + 3 + 5 * i, yy, 2.600, 3.600, fc, .4) for i in range(int((b - 3) // 5)) for yy in range(y + 5, 92, 8) if (i * 3 + yy) % 5)
    return R(0, 0, 60, 120, verlauf("#33487B", "#7560AB", 90)) + K(24, 24, 8, "creme+") + K(28, 22, 7, "#3A4F83") + haus(6, 52, 18, "blau~") + haus(38, 44, 22, "petrol") + haus(20, 30, 20, "navy") + R(29.500, 18, 1.600, 12, "stahl+") + R(0, 104, 60, 16, "schwarz") + "".join(R(x, 111, 8, 1.800, "gelb.", .8) for x in (4, 20, 36, 52)) \
        + in_(R(60, 0, 60, 120, "#000"), K(96, 28, 10, "gelb") + K(96, 28, 16, "gelb+", 'opacity=".4"') + P("M50 78C76 60 100 64 130 74V120H50Z", "gruen+") + P("M50 98C80 84 100 88 130 96V120H50Z", "gruen") + P("M74 72L85 61L96 72V90H74Z", "rot") + P("M71 73L85 59L99 73L96.500 75.500L85 64L73.500 75.500Z", "creme+") + R(80, 77, 10, 13, "creme") + L("M80 77L90 90M90 77L80 90", "rot.", 1.300) + R(108, 78, 3, 14, "holz-") + K(109.500, 70, 9, "gruen~") + K(107, 67, 5, "gruen.") + L("M62 100V92M70 98V90M78 97V89M62 95L70 93L78 92", "holz-", 1.800)) + R(58.800, 0, 2.400, 120, "#fff")

@bild("utopia-dystopia", "abend")
def _():
    return P("M56 64L2 120H86Z", verlauf("#FFF3C9", "#FFF3C9", 90, .7, 0)) + P("M0 104H12V92H22V100H32V84H44V104H58V94H70V104H82V88H94V98H106V90H120V120H0Z", "navy-", 'opacity=".85"') + R(98, 14, 14, 40, "stahl", 3) + R(105, 14, 7, 40, "stahl-", 2, 'opacity=".6"') + L("M100 34H84V46", "stahl-", 6) \
        + T(R(-34, -11, 60, 24, "#0F1B33", 5, 'opacity=".2" transform="translate(2 4)"') + S(R(-34, -13, 60, 25, "weiss", 5), 200) + R(-34, 3, 60, 9, "grau~", 4, 'opacity=".7"') + P("M-40 -18H22C25 -18 27 -16 27 -13H-42C-42 -16 -42 -18 -40 -18Z", "navy") + R(-41, -11, 11, 21, "schwarz", 4) + K(-36, -.500, 7.500, "navy-") + K(-36, -.500, 4.500, "rot") + K(-37.500, -2, 1.500, "#fff") + K(14, -3, 2, "rot.") + R(-18, -5, 20, 2.400, "stahl+", 1), 70, 56, -22)
