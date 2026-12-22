"""Baut start.html (Startseite des LernWeg) aus werkzeug/start-vorlage.html.
Die Themenliste (PK, ORDER) wird aus index.html gelesen: eine Quelle, keine Doppelpflege.
Aufruf (aus dem Repo-Ordner):  py werkzeug/bau_start.py   bzw.  python3 werkzeug/bau_start.py
"""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[1]
src = (ROOT / "index.html").read_text(encoding="utf-8")
i = src.index("const PK=") + len("const PK=")
pk, _ = json.JSONDecoder().raw_decode(src[i:])
order = json.loads(re.search(r"ORDER=(\[[^\]]*\])", src).group(1))
klein = [{"id": p["id"], "reihe": p["reihe"], "titel": p["titel"], "ich": p["ich"],
          "frei0": p.get("frei0", False), "tz": [t["id"] for t in p["tz"]]} for p in pk]
vorlage = (ROOT / "werkzeug" / "start-vorlage.html").read_text(encoding="utf-8")
out = vorlage.replace("/*PK*/[]", json.dumps(klein, ensure_ascii=False)).replace("/*ORDER*/[]", json.dumps(order))
(ROOT / "start.html").write_text(out, encoding="utf-8")
print(f"start.html gebaut: {len(klein)} Themen")
