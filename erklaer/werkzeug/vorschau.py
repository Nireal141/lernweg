#!/usr/bin/env python3
"""Baut die private Vorschau eines Themas (zwei Dateien ohne Verweise auf andere Ordner).

  python3 werkzeug/vorschau.py winkelsumme ZIELORDNER

Schreibt ZIELORDNER/index.html (Seite, Thema und Wortspeicher in einem) und ZIELORDNER/ton.js (alle Tondateien).
"""
import base64, json, pathlib, re, sys

HIER = pathlib.Path(__file__).resolve().parent.parent
LERNWEG = "https://nireal141.github.io/lernweg/"
thema, ziel = sys.argv[1], pathlib.Path(sys.argv[2])
lies = lambda p: p.read_text(encoding="utf-8")
s = lies(HIER / "index.html")


def ersetze(alt, neu):
    global s
    assert s.count(alt) == 1, (s.count(alt), alt[:80])
    s = s.replace(alt, neu)


inhalt = lies(HIER / "daten" / (thema + ".js"))
titel = re.search(r'"titel":\s*"([^"]+)"', inhalt).group(1)
glossar = next(p for p in (HIER.parent / "daten/glossar.js", HIER.parent / "mathe7/lernzeit/site/daten/glossar.js") if p.exists())
ton = lies(HIER / "ton" / thema / "ton.js")
plan = json.loads(ton[ton.index("{"):ton.rindex("}") + 1])

ersetze("<title>LernWeg · Erklärung</title>", '<title>Erklärseite %s (Vorschau)</title>\n<meta name="claude:search" content="Interaktive '
        "Erklärseite zum Thema %s. Man geht Schritt für Schritt wie in einem Mitmach-Video durch das Thema, mit Animation, Vorlesestimme "
        'und kleinen Aufgaben. Vier Niveaus von Lernen bis Schwer, Wortspeicher mit Übersetzungen.">' % (titel, titel))
ersetze('\n<link rel="icon" href="../icons/icon-192.png">', "")
ersetze('href="../start.html"', 'href="%sstart.html" target="_blank" rel="noopener"' % LERNWEG)
ersetze('<a href="index.html"><button>Andere Erklärung</button></a>', "")
s = re.sub(r"^const T=\(P\.get.*$", lambda m: "const T='%s';" % thema, s, count=1, flags=re.M)
s, n = re.subn(r"^else\{Promise\.all\(\[.*?\]\)\.then\(init\)", "else{loadJS('ton.js').catch(()=>{window.ERK_TON=null}).then(init)", s, count=1, flags=re.M)
assert n == 1
s, n = re.subn(r"^function tonFile\(text\)\{.*$", lambda m: "const BL={};function tonFile(text){const t=TON();if(!t)return null;const f=t.saetze[text];if(!f)return null;"
               "const k=stimme().id+f;return BL[k]||(BL[k]=URL.createObjectURL(new Blob([Uint8Array.from(atob(window.TONPACK[stimme().id][f]),"
               "c=>c.charCodeAt(0))],{type:'audio/mpeg'})))}", s, count=1, flags=re.M)
assert n == 1
i = s.index("<script>")
s = s[:i] + "<script>\n%s\n</script>\n<script>\n%s\n</script>\n" % (lies(glossar), inhalt.replace('"../index.html', '"%sindex.html' % LERNWEG)) + s[i:]
ziel.mkdir(parents=True, exist_ok=True)
(ziel / "index.html").write_text(s, encoding="utf-8")
pack = {v["id"]: {f: base64.b64encode((HIER / plan["pfad"] / v["id"] / (f + ".mp3")).read_bytes()).decode() for f in plan["saetze"].values()} for v in plan["stimmen"]}
(ziel / "ton.js").write_text("window.ERK_TON=%s;\nwindow.TONPACK=%s;\n" % (json.dumps(plan, ensure_ascii=False), json.dumps(pack)), encoding="utf-8")
print(ziel, len(plan["saetze"]), "Sätze")
