"""Erzeugt karten.json für die Bundesland-Karten (einmalig ausführen, braucht shapely).
Quellen: Ländergrenzen github.com/isellsoap/deutschlandGeoJSON (gemeinfrei),
Flüsse Natural Earth 10m (gemeinfrei) via github.com/martynafford/natural-earth-geojson."""
import json, math, sys
from shapely.geometry import shape, box, mapping
from shapely.ops import polylabel, unary_union
from shapely import affinity

LAENDER = sys.argv[1]   # 3_mittel.geo.json
FL1, FL2 = sys.argv[2], sys.argv[3]  # rivers_europe, rivers_lake_centerlines
W = H = 420
KONF = {
    "TH": dict(fluesse=["Saale", "Weisse Elster"], stadt=("Erfurt", 11.029, 50.978), berg=("Großer Beerberg", 10.746, 50.659, "983 m")),
    "HE": dict(fluesse=["Rhine", "Main"], stadt=("Wiesbaden", 8.240, 50.083), berg=("Wasserkuppe", 9.938, 50.498, "950 m")),
    "ST": dict(fluesse=["Elbe", "Saale"], stadt=("Magdeburg", 11.628, 52.121), berg=("Brocken", 10.616, 51.799, "1141 m")),
}
laender = {f["properties"]["id"][3:]: (f["properties"]["name"], shape(f["geometry"])) for f in json.load(open(LAENDER))["features"]}
fl = []
for p in (FL1, FL2):
    for f in json.load(open(p))["features"]:
        if f["geometry"]:
            fl.append((f["properties"].get("name"), shape(f["geometry"])))


def pfad(g):
    polys = [g] if g.geom_type == "Polygon" else list(getattr(g, "geoms", []))
    d = ""
    for p in polys:
        if p.geom_type != "Polygon" or p.area < 2:
            continue
        for ring in [p.exterior] + list(p.interiors):
            c = list(ring.coords)
            d += "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in c) + "Z"
    return d


def linie(g):
    ls = [g] if g.geom_type == "LineString" else [x for x in getattr(g, "geoms", []) if x.geom_type == "LineString"]
    return "".join("M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in l.coords) for l in ls if l.length > 3)


# Prüfung: Jeder Fluss muss an bekannten Orten vorbeifließen (Abstand < 3 km), sonst sind die Daten falsch.
PRUEF = {"Saale": [(11.59, 50.93), (11.97, 51.48), (11.74, 51.79)], "Weisse Elster": [(12.08, 50.88), (12.14, 51.05)],
         "Rhine": [(8.27, 50.0), (7.92, 49.98), (8.46, 49.49)], "Main": [(8.68, 50.11), (8.92, 50.13)],
         "Elbe": [(12.65, 51.87), (11.63, 52.12), (11.97, 52.54)]}
from shapely.geometry import Point
for n, orte in PRUEF.items():
    u = unary_union([g for nm, g in fl if nm == n])
    for x, y in orte:
        assert u.distance(Point(x, y)) * 70 < 3, (n, x, y)

out = {}
for code, k in KONF.items():
    s = laender[code][1]
    x0, y0, x1, y1 = s.bounds
    cy = (y0 + y1) / 2
    kx = math.cos(math.radians(cy))
    bw, bh = (x1 - x0) * kx, (y1 - y0)
    sc = min(W * .78 / bw, H * .78 / bh)
    mx, my = (x0 + x1) / 2, cy

    def proj(g):
        g = affinity.translate(g, -mx, -my)
        g = affinity.scale(g, kx * sc, -sc, origin=(0, 0))
        return affinity.translate(g, W / 2, H / 2)

    def pt(lon, lat):
        return round(W / 2 + (lon - mx) * kx * sc, 1), round(H / 2 - (lat - my) * sc, 1)
    rahmen = box(-5, -5, W + 5, H + 5)
    nach = []
    for c2, (name, g) in laender.items():
        if c2 == code:
            continue
        pg = proj(g).intersection(rahmen)
        if pg.is_empty or pg.area < 40:
            continue
        pg = pg.simplify(.4)
        big = max(getattr(pg, "geoms", [pg]), key=lambda q: q.area)
        lab = polylabel(big, 1) if big.geom_type == "Polygon" else big.representative_point()
        nach.append(dict(name=name, d=pfad(pg), lx=round(lab.x, 1), ly=round(lab.y, 1), area=round(big.area)))
    land = proj(s).simplify(.4)
    flu = []
    for n in k["fluesse"]:
        gs = [proj(g) for nm, g in fl if nm == n]
        if not gs:
            continue
        g = unary_union(gs).intersection(rahmen)
        flu.append(dict(name=n.replace("Weisse", "Weiße").replace("Rhine", "Rhein"), d=linie(g.simplify(.4)), innen=linie(g.intersection(land.buffer(0)).simplify(.4))))
    # Deutschland-Übersicht
    de = unary_union([g for _, g in laender.values()])
    dx0, dy0, dx1, dy1 = de.bounds
    dk = math.cos(math.radians(51))
    ds = 96 / (dy1 - dy0)

    def pd(g):
        g = affinity.translate(g, -dx0, -dy1)
        return affinity.scale(g, dk * ds, -ds, origin=(0, 0))
    out[code] = dict(name=laender[code][0], land=pfad(land), nachbarn=nach, fluesse=flu,
                     stadt=[k["stadt"][0], *pt(*k["stadt"][1:])], berg=[k["berg"][0], *pt(*k["berg"][1:3]), k["berg"][3]],
                     de=pfad(pd(de).simplify(.25)), de_land=pfad(pd(s).simplify(.25)), de_w=round((dx1 - dx0) * dk * ds, 1))
json.dump(out, open("karten.json", "w"), ensure_ascii=False)
print({c: [n["name"] for n in v["nachbarn"]] + [f["name"] for f in v["fluesse"]] for c, v in out.items()})
