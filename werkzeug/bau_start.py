"""Baut start.html (Startseite des LernWeg) aus werkzeug/start-vorlage.html.
Die Themenliste aller Klassen (PKA, ORDERS) und die Klassenwahl werden aus index.html gelesen: eine Quelle, keine Doppelpflege.
Aufruf (aus dem Repo-Ordner):  py werkzeug/bau_start.py   bzw.  python3 werkzeug/bau_start.py
"""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[1]
src = (ROOT / "index.html").read_text(encoding="utf-8")
i = src.index("const PKA=") + len("const PKA=")
pk, _ = json.JSONDecoder().raw_decode(src[i:])
orders = json.JSONDecoder().raw_decode(src[src.index("ORDERS=") + len("ORDERS="):])[0]
klasse = re.search(r"/\*KLASSE>\*/(.*?)/\*<KLASSE\*/", src, re.S).group(1).strip()
klein = [{"id": p["id"], "reihe": p["reihe"], "titel": p["titel"], "ich": p["ich"],
          "frei0": p.get("frei0", False), "tz": [t["id"] for t in p["tz"]], "kl": p.get("kl", 7), "L": bool(p["n"].get("L") or p["n"].get("LE"))} for p in pk]
vorlage = (ROOT / "werkzeug" / "start-vorlage.html").read_text(encoding="utf-8")
out = vorlage.replace("/*PK*/[]", json.dumps(klein, ensure_ascii=False)).replace("/*ORDERS*/{}", json.dumps(orders)).replace("/*KLASSE_JS*/", klasse)
(ROOT / "start.html").write_text(out, encoding="utf-8")
print(f"start.html gebaut: {len(klein)} Themen")
