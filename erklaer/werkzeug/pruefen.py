#!/usr/bin/env python3
"""Prüft Erklärseiten-Daten (daten/<thema>.js) und schreibt daten/liste.js neu.

Aufruf (im Ordner erklaer/):   python3 werkzeug/pruefen.py
Optional einzelne Datei:        python3 werkzeug/pruefen.py daten/winkelsumme.js

Geprüft wird: gültiges Format, Niveaus, Bild-Befehle, Mitmach-Felder,
Wörter [[...]] im Wortspeicher (../daten/glossar.js), Kompetenz-Kennungen.
Nur Python-Standardbibliothek, läuft auch ohne Internet.
"""
import json, re, sys, pathlib

HIER = pathlib.Path(__file__).resolve().parent.parent
NIV = {"L", "B", "S", "E", "alle"}
BEFEHLE = {"zeige", "verstecke", "werte", "frage", "markiere", "abreissen", "lege", "zurueck",
           "halbkreis", "linie", "parallele", "wechsel", "diagonale", "summe", "ziehbar",
           "tafel", "tafel-leer", "puls", "form", "winkelform"}
SZENEN = {  # weitere Szenen in index.html (SZENEN.<typ>) mit ihren Bild-Befehlen
    "konstruktion": {"punkt", "strecke", "masz", "lineal", "zirkel", "bogen", "messen", "geodreieck", "strahl", "winkel",
                     "flaeche", "planfigur", "plan", "puls", "loesche", "tafel", "tafel-leer"},
    "zuordnung": {"dinge", "gruppen", "tabelle", "spalte", "frage", "markiere", "pfeil", "pfeil-weg", "quotient", "produkt", "zeile-weg",
                  "satz", "satzwert", "satzpfeil", "saetze-weg", "graph", "punkte", "gerade", "kurve", "linien-weg", "ablesen", "tafel", "tafel-leer"},
    "streifen": {"bild", "streifen", "felder", "prozent", "prozent-weg", "wert", "wert-weg", "faerbe", "frage", "frage-oben", "name", "name-weg",
                 "pfeil", "pfeil-weg", "satz", "satzwert", "satzpfeil", "saetze-weg", "tafel", "tafel-leer"},
    "waage": {"weg", "dazu", "teile", "gruppe", "gruppe-zurueck", "oeffne", "waage-weg", "zeile", "zeile-neu", "befehl", "zeilen-weg", "tafel", "tafel-leer"},
}
ZEIGE = {"figur", "ecken", "winkel", "werte", "griechisch"}
MITMACH = {"wahl": ["frage", "optionen", "richtig"], "zahl": ["frage", "loesung"],
           "ziehe": ["frage"], "tippe": ["frage"], "zirkel": ["frage", "soll", "weg"], "winkel": ["frage", "ecke", "soll", "weg"],
           "punkt": ["frage", "punkte", "richtig"], "ordne": ["frage", "schritte"],
           "setze": ["frage", "x", "y", "weg"], "faerbe": ["frage", "soll", "weg"], "nimm": ["frage", "l", "r"], "lege": ["frage", "n", "weg"]}


def lade_js(pfad, name):
    t = pathlib.Path(pfad).read_text(encoding="utf-8")
    i = t.index("window.%s" % name)
    t = t[t.index("=", i) + 1:].strip().rstrip(";").strip()
    return json.loads(t)


def glossar():
    p = HIER.parent / "daten" / "glossar.js"
    if not p.exists():
        return None
    t = p.read_text(encoding="utf-8")
    d = json.loads(t[t.index("["):t.rindex("]") + 1])
    s = set()
    for g in d:
        s.add(g["w"].lower()); s.add(g["w"].lower().split(" / ")[0])
    return s


def varianten(v):
    """alle Niveau-Varianten eines Wertes"""
    if isinstance(v, dict) and set(v) & NIV and set(v) <= NIV:
        return list(v.values())
    return [v]


def pruefe(pfad, gl, fehler):
    d = lade_js(pfad, "ERK")
    f = lambda m: fehler.append("%s: %s" % (pathlib.Path(pfad).name, m))
    for k in ("id", "titel", "schritte"):
        if k not in d: f("Feld '%s' fehlt" % k)
    for k in d.get("kompetenzen", []):
        if not re.match(r"^[A-Z0-9]+-[A-Z]{2}-\d\d(\.\d+)?$", k): f("Kompetenz-Kennung seltsam: %s" % k)
    texte = []
    szene = "figur"

    def saetze(v, wo):
        for var in varianten(v):
            if var is None: continue
            for s in (var if isinstance(var, list) else [var]):
                if isinstance(s, str): texte.append(s); continue
                if not isinstance(s, dict) or "t" not in s: f("%s: Satz ohne 't'" % wo); continue
                for t in varianten(s["t"]): texte.append(t)
                for c in s.get("do", []): befehl(c, wo)

    def befehl(c, wo):
        k, _, arg = c.partition(":")
        if k not in SZENEN.get(szene, BEFEHLE): f("%s: unbekannter Bild-Befehl '%s'" % (wo, c))
        if szene == "figur" and k in ("zeige", "verstecke"):
            for x in arg.split(","):
                if x not in ZEIGE: f("%s: zeige:%s unbekannt" % (wo, x))

    for i, st in enumerate(d.get("schritte", []), 1):
        wo = "Schritt %d" % i
        for n in st.get("nur", []):
            if n not in NIV: f("%s: Niveau '%s' unbekannt (L, B, S, E)" % (wo, n))
        sz = st.get("szene")
        if sz:
            szene = sz.get("typ", "figur")
            if szene != "figur" and szene not in SZENEN: f("%s: Szene '%s' unbekannt" % (wo, szene))
            for x in sz.get("zeige", []):
                if szene != "figur": befehl(x, wo)
                elif x not in ZEIGE: f("%s: szene zeige '%s' unbekannt" % (wo, x))
            if "winkel" in sz and sum(sz["winkel"]) >= 180: f("%s: Winkel bei A und B zusammen >= 180°" % wo)
        saetze(st.get("saetze"), wo)
        saetze(st.get("danach"), wo + " (danach)")
        for m in varianten(st.get("mitmach")):
            if m is None: continue
            typ = m.get("typ")
            if typ not in MITMACH: f("%s: Mitmach-Typ '%s' unbekannt" % (wo, typ)); continue
            for k in MITMACH[typ]:
                if k not in m: f("%s: Mitmach '%s' braucht '%s'" % (wo, typ, k))
            for c in m.get("ende", []): befehl(c, wo)
            for v in varianten(m.get("frage")): texte.append(v or "")
            if typ == "punkt" and m.get("richtig") not in m.get("punkte", []): f("%s: 'richtig' ist kein Punkt aus 'punkte' (unbekannt)" % wo)
            if typ == "ordne":
                for o in varianten(m.get("schritte")): texte += o or []
            if typ == "wahl":
                for o in varianten(m.get("optionen")):
                    if not isinstance(o, list) or not (0 <= m.get("richtig", -1) < len(o)):
                        f("%s: 'richtig' passt nicht zu den Optionen" % wo)
                    else: texte += o
    for v in varianten(d.get("zusammenfassung")): texte += v or []
    for v in varianten(d.get("ziel")): texte.append(v or "")
    if gl is not None:
        for t in texte:
            for m in re.finditer(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]", str(t)):
                w = (m.group(2) or m.group(1)).lower()
                if w not in gl:
                    f("Wort nicht im Wortspeicher (wird nur fett gezeigt): %s" % w)
    return d


def design():
    """gemeinsame Farben (Projektordner design/lernweg-design.css) in index.html übernehmen, falls die Datei da ist"""
    css, seite = HIER.parent / "design" / "lernweg-design.css", HIER / "index.html"
    if not css.exists(): return
    s = seite.read_text(encoding="utf-8")
    a = s.index("\n", s.index("/*DESIGN-ANFANG")) + 1
    neu = s[:a] + css.read_text(encoding="utf-8").strip() + s[s.index("\n/*DESIGN-ENDE*/"):]
    if neu != s:
        seite.write_text(neu, encoding="utf-8"); print("Design in index.html aktualisiert.")


def main():
    design()
    gl = glossar()
    dateien = sys.argv[1:] or sorted(str(p) for p in (HIER / "daten").glob("*.js") if p.name != "liste.js")
    fehler, liste = [], []
    for p in dateien:
        try:
            d = pruefe(p, gl, fehler)
            liste.append({"id": d["id"], "titel": d["titel"], "fach": d.get("fach", ""), "info": d.get("info", "Schritt für Schritt, mit Mitmach-Aufgaben")})
        except Exception as e:
            fehler.append("%s: kann nicht gelesen werden (%s)" % (p, e))
    if not sys.argv[1:]:
        (HIER / "daten" / "liste.js").write_text(
            "/* Liste aller Erklärseiten – wird von werkzeug/pruefen.py erzeugt. */\nwindow.ERK_LISTE = "
            + json.dumps(liste, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    for x in fehler: print("⚠", x)
    print("%d Thema/Themen geprüft, %d Hinweis(e)." % (len(dateien), len(fehler)))
    return 1 if any("kann nicht" in x or "unbekannt" in x or "braucht" in x for x in fehler) else 0


if __name__ == "__main__":
    sys.exit(main())
